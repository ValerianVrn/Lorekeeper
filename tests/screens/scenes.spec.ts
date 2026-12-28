import { begin, expect, expectGoodScreen, test } from './helpers.ts';

test('from the poster to the end of the gate scene', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Thésée' })).toBeVisible();
  await expectGoodScreen(page);
  await begin(page);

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

const answers = [
  {
    choice: 'Éteindre la torche',
    title: 'Dans le noir',
    labels: { hero: ['Tu agis en premier'], opponent: [] },
  },
  {
    choice: 'Marcher vers le bruit',
    title: 'Le bruit de tes pas',
    labels: { hero: [], opponent: ['Il agit en premier', 'Fatigué − 15 %'] },
  },
];
for (const { choice, title, labels } of answers)
  test(`« ${choice} » shows what it caused, and the duel recalls it`, async ({ page }) => {
    await begin(page);
    await page.getByRole('button', { name: 'Attacher le fil' }).click();
    await page.getByRole('button', { name: choice }).click();
    await expect(page.getByRole('heading', { name: title })).toBeFocused();
    await expectGoodScreen(page);
    const fight = page.getByRole('button', { name: 'Combattre' });
    await expect(fight).toBeInViewport({ ratio: 1 });
    await fight.click();
    await expect(page.locator('.life.hero .label')).toHaveText(labels.hero);
    await expect(page.locator('.life.opponent .label')).toHaveText(labels.opponent);
  });
