import { begin, expect, expectGoodScreen, jump, test } from './helpers.ts';

test('from the poster to the door, and into the Labyrinth', async ({ page }) => {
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
    labels: { hero: [], opponent: ['Il agit en premier', 'Fatigué − 20 %'] },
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

/** The other scenes, in groups that run at the same time */
const scenes = [
  ['tribute', 'promise', 'pilot-talks', 'deck-training'],
  ['knossos', 'taurus', 'crowd-quiet', 'taurus-enraged'],
  ['ariadne', 'daedalus-secret', 'dawn-together', 'way-out'],
  ['flight', 'hulls', 'captives', 'naxos', 'delos'],
];
for (const group of scenes)
  test(`these scenes fit, with their answers: ${group.join(', ')}`, async ({ page }) => {
    await begin(page);
    for (const scene of group) {
      await jump(page, scene);
      await expect(page.locator('.scene h1')).toBeFocused();
      await expectGoodScreen(page);
      await expect(page.locator('.choice').last()).toBeInViewport({ ratio: 1 });
    }
  });

test('the tale can be played up to the first duel, and Taurus strikes', async ({ page }) => {
  await begin(page, 1, 'promise');
  for (const name of ['Répéter la promesse', 'Continuer', 'Continuer', 'Répondre à Taurus'])
    await page.getByRole('button', { name }).click();
  await page.getByRole('button', { name: 'Combattre' }).click();
  await expect(page.locator('.life.opponent .label')).toHaveText([
    'Grands coups annoncés',
    'Furieux, il se garde mal',
  ]);
  await expect(page.getByText('À toi, Thésée')).toBeVisible();
  await expectGoodScreen(page);
});
