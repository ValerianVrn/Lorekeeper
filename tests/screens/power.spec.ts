import type { Page } from '@playwright/test';
import {
  begin,
  expect,
  expectGoodScreen,
  heroTurn,
  jump,
  leaveSetup,
  openSetup,
  speedUp,
  test,
} from './helpers.ts';

const button = (page: Page, name: string) => page.getByRole('button', { name });
/** A player who has learnt nothing yet, in the middle of a tale */
async function forget(page: Page, level: number) {
  await page.addInitScript((key) => {
    const save = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (!save || sessionStorage.getItem('forgotten')) return;
    sessionStorage.setItem('forgotten', 'yes');
    localStorage.setItem(key, JSON.stringify({ ...save, lessons: [] }));
  }, `lorekeeper-trial-${level}`);
}

test('the power opens its page before the first turn it can be used, once', async ({ page }) => {
  await speedUp(page);
  await forget(page, 4);
  await begin(page, 4, 'duel-medusa', 'Méduse');
  const power = page.getByRole('dialog', { name: 'Pouvoir de Persée Les sandales ailées' });
  await expect(power).toBeVisible({ timeout: 15_000 });
  await expect(power).toContainText('les nymphes ont donné à Persée des sandales ailées');
  await expect(power).toContainText('Un grand coup va tomber sur Persée');
  await expectGoodScreen(page);
  await expect(button(page, 'Compris')).toBeInViewport({ ratio: 1 });
  const lives = await page.locator('.lives').innerHTML();
  await page.waitForTimeout(500);
  expect(await page.locator('.lives').innerHTML()).toBe(lives);
  await button(page, 'Compris').click();
  // A closed dialog is hidden just before the game keeps that it was read: gone, it is kept
  await expect(page.locator('.power-page')).toHaveCount(0);
  // Then the first lesson on the other actions
  await expect(page.getByText('But : Atteindre Méduse')).toBeVisible();
  await page.reload();
  await button(page, 'Entrer').click();
  await button(page, 'Reprendre').click();
  await heroTurn(page);
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('the power can be read again from the hero setup and from the pause of a duel', async ({
  page,
}) => {
  await openSetup(page, 1);
  const power = page.getByRole('dialog', { name: 'Pouvoir de Thésée Coup pour coup' });
  await button(page, 'Coup pour coup').click();
  await expect(power).toContainText('Thésée punit les brigands par leur propre violence');
  await expectGoodScreen(page);
  await button(page, 'Compris').click();
  await expect(power).toHaveCount(0);
  await leaveSetup(page);
  await jump(page, 'gate');
  await button(page, 'Attacher le fil').click();
  await button(page, 'Pause').click();
  // Nothing about a duel in a scene
  await expect(button(page, 'Pouvoir de Thésée')).toHaveCount(0);
  await button(page, 'Reprendre').click();
  await button(page, 'Éteindre la torche').click();
  await button(page, 'Combattre').click();
  await heroTurn(page);
  await button(page, 'Pause').click();
  await button(page, 'Pouvoir de Thésée').click();
  await expect(power).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(power).toHaveCount(0);
  await expect(page.getByRole('dialog', { name: 'Pause' })).toBeVisible();
});

test('the button of the power says when it rests, when it is ready, and its best moment', async ({
  page,
}) => {
  await speedUp(page);
  await begin(page, 4, 'duel-medusa', 'Méduse');
  await heroTurn(page);
  const power = button(page, 'Les sandales ailées');
  await expect(power).toContainText('Pouvoir');
  const border = () => power.evaluate((it) => Number.parseFloat(getComputedStyle(it).borderWidth));
  const seen: Record<string, number> = {};
  const over = page.locator('.duel-panel.won').or(page.getByRole('heading', { name: 'Tu tombes' }));
  for (let turn = 0; turn < 80 && Object.keys(seen).length < 3; turn++) {
    await over.or(page.locator('.duel.choosing')).first().waitFor();
    if (await over.count()) {
      await page.reload();
      await button(page, 'Entrer').click();
      await button(page, 'Reprendre').click();
      continue;
    }
    const kind = /\b(rest|ready|best)\b/.exec((await power.getAttribute('class')) ?? '')?.[1] ?? '';
    seen[kind] = await border();
    if (kind === 'best') await expect(power).toContainText('c’est le meilleur moment');
    // Used once to see it rest, then kept: its best moment comes with the next big blow, whatever the draw
    if (kind === 'rest' || (kind === 'ready' && seen.rest !== undefined))
      await button(page, 'Se protéger').click();
    else await power.click();
    await page
      .locator('.duel:not(.choosing)')
      .waitFor({ timeout: 1000 })
      .catch(() => undefined);
  }
  expect(seen.rest).toBeLessThan(seen.ready ?? 0);
  expect(seen.ready).toBeLessThan(seen.best ?? 0);
});
