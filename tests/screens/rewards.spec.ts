import { begin, expect, expectGoodScreen, openSetup, test } from './helpers.ts';

test('the first win: the end of the story, then everything it gives', async ({ page }) => {
  await begin(page, 1, 'end');
  await expect(page.getByRole('heading', { name: 'La voile noire' })).toBeFocused();
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Continuer' }).click();

  await expect(page.getByRole('heading', { name: 'Le Minotaure' })).toBeFocused();
  const rewards = page.locator('main');
  for (const text of ['+600 XP', '+45', '+15', 'Sandales d’Égée', 'Moyen', 'Débloqué'])
    await expect(rewards).toContainText(text);
  await expect(page.locator('.medal')).toHaveText(/4$/);
  await expect(page.locator('.myth-card')).toHaveText(['Le Minotaure']);
  await expectGoodScreen(page);

  // Everything is already saved
  await page.reload();
  await page.getByRole('button', { name: 'Jouer' }).click();
  await expect(page.getByRole('button', { name: /^Moyen/ })).toBeEnabled();
  await expect(page.getByText('Points à placer : 20', { exact: true })).toBeAttached();
});

test('a replay gives a consumable to choose', async ({ page }) => {
  await openSetup(page, 9);
  await page.getByRole('button', { name: 'Facile' }).click();
  await page.getByRole('button', { name: 'Commencer' }).click();
  await page.getByRole('button', { name: 'Commencer quand même' }).click();
  await page.evaluate(() => {
    for (const key of Object.keys(localStorage)) {
      const text = localStorage.getItem(key) ?? '';
      localStorage.setItem(key, text.replace('"step":"tribute"', '"step":"end"'));
    }
  });
  await page.reload();
  await page.getByRole('button', { name: 'Reprendre' }).click();
  await page.getByRole('button', { name: 'Continuer' }).click();
  await expect(page.getByRole('heading', { name: 'Choisis un consommable' })).toBeVisible();
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Moly' }).click();
  await expect(page.getByRole('button', { name: 'Moly' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Continuer' }).click();

  await page.getByRole('button', { name: 'Jouer' }).click();
  await page.getByRole('button', { name: 'Choisis un consommable' }).click();
  await expect(page.getByRole('button', { name: 'Moly' })).toContainText('×3');
});
