import type { Page } from '@playwright/test';
import { begin, expect, expectGoodScreen, leaveSetup, speedUp, test } from './helpers.ts';

const press = (page: Page, name: string) => page.getByRole('button', { name }).click();

async function toDuel(page: Page) {
  await press(page, 'Attacher le fil');
  await press(page, 'Marcher vers le bruit');
  await press(page, 'Combattre');
  await expect(page.getByText('À toi, Thésée')).toBeVisible();
}

// Several duels in a row: Safari's engine draws slowly on the machines of the check
test.slow();

/** Attacks without a guard, but stops before winning */
async function lose(page: Page) {
  const fallen = page.getByRole('heading', { name: 'Tu tombes' });
  const trick = page.getByRole('button', { name: 'Ruser' });
  for (let turn = 0; turn < 80; turn++) {
    await fallen.or(page.getByText('À toi, Thésée')).waitFor();
    if (await fallen.isVisible()) break;
    const health = await page.locator('.life.opponent').innerText();
    const [left = 0] = (health.match(/\d+(?=\/)/) ?? []).map(Number);
    const ready = (await trick.getAttribute('aria-disabled')) === 'false';
    await press(page, left > 150 ? 'Attaquer' : ready ? 'Ruser' : 'Se protéger');
    await page.locator('.duel:not(.choosing)').or(fallen).waitFor();
  }
  await expect(fallen).toBeFocused();
}

const choices = (page: Page) => page.locator('.poster-low button');

test('in Easy, a defeat leaves every way open, with a little more health', async ({ page }) => {
  await speedUp(page);
  await begin(page, 1);
  await toDuel(page);
  await expect(page.locator('.life.hero')).toContainText('/150');
  await lose(page);
  await expect(choices(page)).toHaveText([/Reprendre/, /Changer/, /dernier choix/]);
  await expectGoodScreen(page);

  await press(page, 'Reprendre le duel');
  await expect(page.locator('.life.hero')).toContainText('/165');
  await lose(page);
  await press(page, 'Revenir au dernier choix');
  await expect(page.getByRole('heading', { name: 'Dans le Labyrinthe' })).toBeFocused();
});

test('in Easy, the setup can change after a defeat, but not the difficulty', async ({ page }) => {
  await speedUp(page);
  await begin(page, 1);
  await toDuel(page);
  await lose(page);
  await press(page, 'Changer la préparation');
  await expect(page.getByRole('button', { name: 'Moyen' })).toBeDisabled();
  await press(page, 'Ajouter un point en Vie');
  await leaveSetup(page, 'Reprendre le duel');
  await expect(page.locator('.life.hero')).toContainText('/171');
});

test('in Medium, the duel starts again as it was, or the tale does', async ({ page }) => {
  await speedUp(page);
  await begin(page, 4);
  await toDuel(page);
  await lose(page);
  await expect(choices(page)).toHaveText([/Reprendre/, /Recommencer/]);
  await press(page, 'Reprendre le duel');
  await expect(page.locator('.life.hero')).toContainText('/195');
  await lose(page);
  await press(page, 'Recommencer le conte');
  await expect(page.getByRole('button', { name: 'Commencer' })).toBeVisible();
});

test('in Hard, the tale starts again', async ({ page }) => {
  await speedUp(page);
  await begin(page, 9);
  await toDuel(page);
  await lose(page);
  await expect(choices(page)).toHaveText([/Recommencer/]);
  await expectGoodScreen(page);
  await press(page, 'Quitter');
  await expect(page.getByRole('button', { name: 'Niveau 9' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Reprendre le conte' })).toHaveCount(0);
});
