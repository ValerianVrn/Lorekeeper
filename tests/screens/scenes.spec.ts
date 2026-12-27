import { expect, expectGoodScreen, test } from './helpers.ts';

test('from the poster to the end of the gate scene', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Thésée' })).toBeVisible();
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Jouer' }).click();

  await expect(page.getByRole('heading', { name: 'Le seuil' })).toBeFocused();
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Partir sans le fil' }).click();
  await expect(page.getByRole('heading', { name: 'Ce n’est pas ce que fit Thésée' })).toBeVisible();
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Revenir au choix' }).click();
  await page.getByRole('button', { name: 'Attacher le fil à la porte' }).click();

  await expect(page.getByRole('heading', { name: 'Dans le Labyrinthe' })).toBeFocused();
  await expectGoodScreen(page);
  await expect(page.getByRole('button', { name: 'Marcher vers le bruit' })).toBeInViewport({
    ratio: 1,
  });
});
