import { expect, leaveSetup, poster, speedUp, test } from './helpers.ts';
import { playTale } from './tale.ts';

test('a new player goes from the first launch to the rewards', async ({ page }) => {
  // Three whole duels, and Safari’s engine draws slowly in the check
  test.setTimeout(360_000);
  await speedUp(page);
  await page.goto('/');
  await page.getByRole('button').first().click();
  await page.getByRole('button', { name: 'Entrer' }).click();
  await poster(page, 'La route d’Athènes').getByRole('button', { name: 'Jouer' }).click();
  await page.getByRole('button', { name: /^Facile/ }).click();
  await leaveSetup(page);
  const { seen } = await playTale(page);
  // The first tale is the road to Athens
  expect(seen[0]).toBe('Le rocher');
  expect(seen.length).toBeGreaterThan(12);

  await page.getByRole('button', { name: 'Continuer' }).click();
  await expect(page.getByText(/^\+\d+ XP$/)).toBeVisible();
  const cards = await page.locator('.myth-card').count();
  expect(cards).toBeGreaterThan(1);
  await page.getByRole('button', { name: 'Continuer' }).click();
  await expect(page.getByRole('button', { name: `Cartes ${cards}/19` })).toBeVisible();
});
