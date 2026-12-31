import { begin, expect, expectGoodScreen, heroTurn, jump, TALES, test } from './helpers.ts';

test('the door, and into the Labyrinth', async ({ page }) => {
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
    labels: { hero: [], opponent: ['Il agit en premier', 'Fatigué − 25 %'] },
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

/** Every scene of every tale, in groups that run at the same time */
const PER_GROUP = 5;
for (const { title, scenes } of TALES)
  for (let from = 0; from < scenes.length; from += PER_GROUP) {
    const group = scenes.slice(from, from + PER_GROUP).map(({ id }) => id);
    test(`${title}, these scenes fit, with their answers: ${group.join(', ')}`, async ({
      page,
    }) => {
      // At this level, enough tales are finished to open every cycle that has one
      await begin(page, 4, group[0], title);
      for (const scene of group) {
        await jump(page, scene);
        await expect(page.locator('.scene h1')).toBeFocused();
        await expectGoodScreen(page);
        await expect(page.locator('.choice').last()).toBeInViewport({ ratio: 1 });
      }
    });
  }

test('the tale can be played up to the first duel, and Taurus strikes', async ({ page }) => {
  await begin(page, 1, 'promise');
  for (const name of ['Répéter la promesse', 'Continuer', 'Continuer', 'Répondre à Taurus'])
    await page.getByRole('button', { name }).click();
  await page.getByRole('button', { name: 'Combattre' }).click();
  await expect(page.locator('.life.opponent .label')).toHaveText([
    'Grands coups annoncés',
    'Furieux, il se garde mal',
  ]);
  await heroTurn(page);
  await expectGoodScreen(page);
});

test('an answer that gives a card or XP shows it just after, never before', async ({ page }) => {
  await begin(page, 4, 'ariadne');
  const gains = page.locator('.gains .gain.first');
  const given = [
    { scene: 'promise', answer: 'Répéter la promesse', gain: 'La voile blanche' },
    { scene: 'promise', answer: 'T’entraîner', gain: undefined },
    { scene: 'taurus', answer: 'Demander à Minos', gain: 'Androgée' },
    { scene: 'ariadne', answer: 'Jurer, et demander', gain: 'Dédale' },
    { scene: 'ariadne', answer: 'Jurer, sans rien', gain: 'Ariane' },
    { scene: 'delos', answer: 'Mener la danse', gain: 'La danse de la Grue' },
    { scene: 'delos', answer: 'Les regarder', gain: '+60 XP' },
  ];
  for (const { scene, answer, gain } of given) {
    await jump(page, scene);
    const button = page.getByRole('button', { name: answer });
    await expect(button).toBeVisible();
    await expect(gains).toHaveCount(0);
    await button.click();
    if (gain) await expect(gains).toContainText(gain);
    await expect(page.locator('.scene h1, .ending h1').first()).toBeFocused();
    if (!gain) await expect(gains).toHaveCount(0);
  }
  // It leaves by itself
  await expect(gains).toHaveCount(0);

  // A card already won says nothing
  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem('lorekeeper-trial-4') ?? '');
    save.cards.push('androgeus');
    localStorage.setItem('lorekeeper-trial-4', JSON.stringify(save));
  });
  await jump(page, 'taurus');
  await page.getByRole('button', { name: 'Demander à Minos' }).click();
  await expect(page.getByRole('heading', { name: 'Le silence du roi' })).toBeFocused();
  await expect(gains).toHaveCount(0);
});

test('what an answer gave never covers a duel', async ({ page }) => {
  await begin(page, 1, 'taurus');
  await page.getByRole('button', { name: 'Demander à Minos' }).click();
  await expect(page.locator('.gain')).toContainText('Androgée');
  await page.getByRole('button', { name: 'Combattre' }).click();
  await expect(page.locator('.duel')).toBeAttached();
  await expect(page.locator('.gain')).toHaveCount(0, { timeout: 500 });
});
