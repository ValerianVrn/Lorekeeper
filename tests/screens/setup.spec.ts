import { expect, expectGoodScreen, test } from './helpers.ts';

test('points are placed, explained, and taken back', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Niveau 4' }).click();
  await expect(page.getByRole('heading', { name: 'Thésée' })).toBeFocused();
  await expect(page.getByText('Points à placer : 20')).toBeAttached();
  await expect(page.getByRole('button', { name: 'Moyen' })).toHaveAttribute('aria-pressed', 'true');
  await expectGoodScreen(page);

  const add = page.getByRole('button', { name: 'Ajouter un point en Force' });
  // Fifteen points at most in one stat at level 4
  for (let click = 0; click < 15; click++) await add.click();
  await expect(add).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByText('Points à placer : 5')).toBeAttached();
  await expect(page.locator('output').nth(1)).toHaveText('270');

  await page.getByRole('button', { name: 'Ruse', exact: true }).click();
  await expect(page.getByText('Après une ruse, ton attaque frappe × 2,4.')).toBeVisible();
  await expect(page.getByText('Avec 1 point de plus : × 2,4.')).toBeVisible();
  await expectGoodScreen(page);

  await page.getByRole('button', { name: 'Retirer un point en Force' }).click();
  await expect(page.locator('output').nth(1)).toHaveText('265');
  await page.getByRole('button', { name: 'Retirer tous les points' }).click();
  await expect(page.getByText('Points à placer : 20')).toBeAttached();
});

test('every difficulty can be chosen, and the setup is what the duel uses', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Niveau 6' }).click();
  await page.getByRole('button', { name: 'Ajouter un point en Vie' }).click();
  await page.getByRole('button', { name: 'Facile' }).click();
  await expect(page.getByRole('button', { name: 'Facile' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByRole('button', { name: 'Commencer' }).click();
  await page.getByRole('button', { name: 'Attacher le fil' }).click();
  await page.getByRole('button', { name: 'Éteindre la torche' }).click();
  await page.getByRole('button', { name: 'Combattre' }).click();
  await expect(page.locator('.life.hero')).toContainText('230/230');
});
