import { begin, expect, expectGoodScreen, speedUp, test } from './helpers.ts';
import { fight } from './tale.ts';

test('a scene can be paused, left, and found again', async ({ page }) => {
  await begin(page);
  await page.getByRole('button', { name: 'Pause' }).click();
  await expect(page.getByRole('dialog', { name: 'Pause' })).toBeVisible();
  await expect(page.getByText('Tu reviendras à cette scène')).toBeVisible();
  await expectGoodScreen(page);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);

  await page.getByRole('button', { name: 'Attacher le fil' }).click();
  await page.getByRole('button', { name: 'Pause' }).click();
  await page.getByRole('button', { name: 'Quitter le conte' }).click();
  await page.getByRole('button', { name: 'Reprendre' }).click();
  await expect(page.getByRole('heading', { name: 'Dans le Labyrinthe' })).toBeFocused();
});

test('pausing a duel stops time', async ({ page }) => {
  await begin(page);
  await page.getByRole('button', { name: 'Attacher le fil' }).click();
  await page.getByRole('button', { name: 'Marcher vers le bruit' }).click();
  await page.getByRole('button', { name: 'Combattre' }).click();
  await page.getByText('À toi, Thésée').waitFor();
  await page.getByRole('button', { name: 'Attaquer' }).click();
  // Once the blow is over, the bars fill again
  await expect(page.locator('.effect')).toHaveCount(0);
  await page.getByRole('button', { name: 'Pause' }).click();
  await expect(page.getByText('Tu reviendras au début de ce duel')).toBeVisible();
  await expectGoodScreen(page);

  const bars = () =>
    page
      .locator('.energy i')
      .evaluateAll((all) => all.map((bar) => getComputedStyle(bar).transform));
  const before = await bars();
  await page.waitForTimeout(800);
  expect(await bars()).toEqual(before);
  await page.getByRole('button', { name: 'Reprendre' }).click();
  await expect.poll(bars).not.toEqual(before);
  // The Minotaur's bar is almost full, so he acts first: his blow, or his preparation, then the
  // rest of the hero's bar take 4 to 5 seconds. More than the usual wait on a slow machine
  await expect(page.getByText('À toi, Thésée')).toBeVisible({ timeout: 15_000 });
});

test('pausing after a victory leaves the beaten opponent down', async ({ page }) => {
  // Sometimes several duels
  test.slow();
  await speedUp(page);
  await begin(page, 1, 'in-the-dark');
  await page.getByRole('button', { name: 'Combattre' }).click();
  // Each defeat in Easy gives a little more health
  while ((await fight(page)) === 'lost')
    await page.getByRole('button', { name: 'Reprendre le duel' }).click();
  const falls = () =>
    page
      .locator('.arena-fighters > .fighter')
      .first()
      .evaluate((opponent) => opponent.getAnimations().map(({ startTime }) => startTime));
  const before = await falls();
  expect(before).toHaveLength(1);
  await page.getByRole('button', { name: 'Pause' }).click();
  await page.getByRole('button', { name: 'Reprendre' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.waitForTimeout(200);
  expect(await falls()).toEqual(before);
});
