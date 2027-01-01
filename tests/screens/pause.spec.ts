import { begin, expect, expectGoodScreen, heroTurn, jump, speedUp, test } from './helpers.ts';
import { fight } from './tale.ts';

test('a scene can be paused, left, and found again', async ({ page }) => {
  await begin(page);
  await page.getByRole('button', { name: 'Pause' }).click();
  await expect(page.getByRole('dialog', { name: 'Pause' })).toBeVisible();
  await expect(page.getByText('Le conte reprendra à cette scène')).toBeVisible();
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
  await expect(page.getByText('Le conte reprendra au début de ce duel')).toBeVisible();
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
  await heroTurn(page);
});

test('pausing after a victory leaves the beaten opponent down', async ({ page }) => {
  test.slow();
  await speedUp(page);
  // Strong enough to win at the first try, however slow the machine is
  await begin(page, 30, 'gate');
  await page.evaluate(() => {
    const key = 'lorekeeper-trial-30';
    const save = JSON.parse(localStorage.getItem(key) ?? '');
    const stats = {
      health: 900,
      strength: 950,
      defense: 900,
      cunning: 1300,
      divine: 400,
      speed: 200,
    };
    for (const saved of Object.values<{ preparation: object }>(save.runs))
      Object.assign(saved.preparation, { difficulty: 'easy', stats });
    localStorage.setItem(key, JSON.stringify(save));
  });
  await jump(page, 'in-the-dark');
  await page.getByRole('button', { name: 'Combattre' }).click();
  expect(await fight(page)).toBe('won');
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
