import type { Page } from '@playwright/test';
import { begin, expect, expectGoodScreen, speedUp, test } from './helpers.ts';

async function openDuel(page: Page) {
  await begin(page);
  for (const name of ['Attacher le fil à la porte', 'Éteindre la torche et écouter', 'Combattre'])
    await page.getByRole('button', { name }).click();
}
const button = (page: Page, name: string) => page.getByRole('button', { name });
const myTurn = (page: Page) => expect(page.getByText('À toi, Thésée')).toBeVisible();

test('the first turn waits for the player, and shows what each action does', async ({ page }) => {
  await openDuel(page);
  await expect(page.getByRole('heading', { name: 'Le Minotaure' })).toBeFocused();
  await myTurn(page);
  await expect(page.getByText('Attaquer enlève de la vie')).toBeVisible();
  await expect(button(page, 'Attaquer')).toContainText(/\d+ dégâts/);
  await expect(button(page, 'Juste retour')).toHaveAttribute('aria-disabled', 'true');
  await expectGoodScreen(page);
  for (const name of ['Attaquer', 'Juste retour'])
    await expect(button(page, name)).toBeInViewport({ ratio: 1 });

  // Nothing moves while the player thinks
  const lives = await page.locator('.lives').innerHTML();
  await page.waitForTimeout(1500);
  expect(await page.locator('.lives').innerHTML()).toBe(lives);
});

test('a duel goes on until one side falls', async ({ page }) => {
  await speedUp(page);
  await openDuel(page);
  const over = page
    .getByRole('button', { name: 'Continuer' })
    .or(page.getByRole('heading', { name: 'Tu tombes' }));
  const names = ['Ruser', 'Attaquer', 'Se protéger'];
  for (let turn = 0; turn < 60; turn++) {
    await over.or(page.getByText('À toi, Thésée')).waitFor();
    if (await over.isVisible()) break;
    const name = names.find((_, index) => index >= turn % names.length) ?? 'Attaquer';
    const chosen = (await button(page, name).getAttribute('aria-disabled')) === 'true';
    await button(page, chosen ? 'Attaquer' : name).click();
    await page.locator('.duel:not(.choosing)').or(over).waitFor();
  }
  await expect(over).toBeVisible();
});

test('a duel with reduced motion shows numbers and bars, and nothing moves', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openDuel(page);
  await myTurn(page);
  await button(page, 'Attaquer').click();
  await expect(page.locator('.effect text')).toBeVisible();
  const moving = await page.evaluate(() =>
    document
      .getAnimations()
      .flatMap((animation) => (animation.effect as KeyframeEffect).getKeyframes())
      .filter((step) => step.transform && !String(step.transform).startsWith('scaleX')),
  );
  expect(moving).toEqual([]);
  await expectGoodScreen(page);
});

test('a duel can be played with the keyboard', async ({ page, isMobile }) => {
  test.skip(isMobile, 'no keyboard on a phone');
  await speedUp(page);
  await openDuel(page);
  await myTurn(page);
  // Pause, the thread, then the actions
  for (let press = 0; press < 3; press++) await page.keyboard.press('Tab');
  await expect(button(page, 'Attaquer')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('.choosing')).toHaveCount(0);
  await myTurn(page);
  await expect(button(page, 'Attaquer')).toBeFocused();
});
