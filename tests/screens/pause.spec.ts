import { begin, expect, expectGoodScreen, test } from './helpers.ts';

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
  await page.getByRole('button', { name: 'Reprendre le conte' }).click();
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
  await expect(page.getByText('À toi, Thésée')).toBeVisible();
});
