import type { Page } from '@playwright/test';
import {
  begin,
  expect,
  expectGoodScreen,
  jump,
  leaveSetup,
  openSetup,
  play,
  poster,
  remember,
  test,
  toMap,
} from './helpers.ts';

test('the first win: the end of the story, then everything it gives', async ({ page }) => {
  await begin(page, 1, 'end');
  await expect(page.getByRole('heading', { name: 'La voile noire' })).toBeFocused();
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Continuer' }).click();

  await expect(page.getByRole('heading', { name: 'Le Minotaure' })).toBeFocused();
  const rewards = page.locator('main');
  for (const text of ['+600 XP', '+55', '+6', 'Sandales d’Égée', 'Moyen', 'Débloqué'])
    await expect(rewards).toContainText(text);
  await expect(page.locator('.medal')).toHaveText(/4$/);
  // Two stars for each level, and the part of the map that the tale opens
  await expect(page.locator('.grown-stars')).toHaveText(/^\+6 ?étoiles$/);
  await expect(page.locator('.new-constellation')).toHaveText(
    'Nouvelle constellationLa Couronne boréaleDemi-tour',
  );
  await expect(page.locator('.reasons li')).toHaveText([/Conte fini en Facile\+600 XP/]);
  await expect(page.locator('.won-cards li')).toHaveText([/^Le MinotaureConte terminé$/]);
  await expectGoodScreen(page);

  // Everything is already saved
  await page.reload();
  await play(page);
  await expect(page.getByRole('button', { name: /^Moyen/ })).toBeEnabled();
  await expect(page.locator('.map-button')).toContainText('6 étoiles à allumer');
});

test.describe('at their real pace', () => {
  test.use({ pace: 'real' });

  test('rewards come one after the other, and a tap shows them all', async ({ page }) => {
    await begin(page, 1, 'end');
    const goOn = page.getByRole('button', { name: 'Continuer' });
    for (let screen = 0; screen < 2; screen++) {
      const here = page.locator(screen ? '.ending' : '.curtain');
      await here.waitFor();
      if (screen) await expect(page.locator('.curtain')).toHaveCount(0);
      // Shows every word, then goes on
      await page.locator('body').click({ position: { x: 40, y: 100 }, force: true });
      await here.getByRole('button', { name: 'Continuer' }).click();
    }
    const medal = page.locator('.medal');
    await expect(medal).toHaveText(/1$/);
    const levels = await remember(page, '.medal');
    await expect(page.locator('.grown')).toBeHidden();
    await expect(goOn).toBeHidden();
    await expect(medal).toHaveText(/4$/, { timeout: 15_000 });
    // Each level rang on the way
    expect((await levels()).map((text) => text.slice(-1))).toEqual(['1', '2', '3', '4']);
    await expect(page.locator('.won-cards li')).toBeHidden();
    await expect(page.locator('.grown')).toBeVisible();
    await page.locator('body').click({ position: { x: 20, y: 200 }, force: true });
    await expect(goOn).toBeVisible({ timeout: 1000 });
    await expect(page.locator('.won-cards li')).toBeVisible();
    await expect(page.locator('.rewards')).toContainText('+600 XP');
    await expectGoodScreen(page);
  });

  test('with reduced motion, they are all there at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await begin(page, 1, 'end');
    for (const screen of ['.curtain', '.ending'])
      await page.locator(screen).getByRole('button', { name: 'Continuer' }).click();
    await expect(page.locator('.medal')).toHaveText(/4$/);
    await expect(page.locator('.won')).toBeVisible({ timeout: 300 });
    await expect(page.getByRole('button', { name: 'Continuer' })).toBeVisible({ timeout: 300 });
  });
});

test('a replay gives a consumable to choose', async ({ page }) => {
  await openSetup(page, 9);
  await page.getByRole('button', { name: 'Facile' }).click();
  await leaveSetup(page);
  await jump(page, 'end');
  await page.getByRole('button', { name: 'Continuer' }).click();
  await expect(page.getByRole('heading', { name: 'Un consommable au choix' })).toBeVisible();
  await expect(page.locator('.reasons li')).toHaveText([/Rejoué en Facile\+150 XP/]);
  const goOn = page.getByRole('button', { name: 'Continuer' });
  const gift = (name: string) => page.locator('.gift').filter({ hasText: name });
  await expect(goOn).toBeDisabled();
  await expectGoodScreen(page);
  // All of them stay, and the choice can change
  await gift('Ambroisie').click();
  await expect(gift('Ambroisie')).toHaveAttribute('aria-pressed', 'true');
  await expect(gift('Ambroisie')).toContainText('×3');
  await gift('Moly').click();
  await expect(gift('Moly')).toContainText('×3');
  await expect(gift('Moly').locator('.tick')).toBeVisible();
  await expect(gift('Ambroisie')).toHaveAttribute('aria-pressed', 'false');
  await expect(gift('Ambroisie')).toContainText('×2');
  await expect(page.locator('.gift')).toHaveCount(3);
  await expectGoodScreen(page);
  await goOn.click();

  await poster(page).getByRole('button', { name: 'Jouer' }).click();
  await page.getByRole('button', { name: 'Choisir un consommable' }).click();
  await expect(page.getByRole('button', { name: 'Moly' })).toContainText('×3');
});

test('each reason of the XP, and each card, says what earned it', async ({ page }) => {
  await begin(page, 4, 'end');
  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem('lorekeeper-trial-4') ?? '');
    for (const saved of Object.values<{
      run: { answers: object[] };
      preparation: { difficulty: string };
      level: number;
    }>(save.runs)) {
      const { run, preparation } = saved;
      preparation.difficulty = 'medium';
      saved.level = 6;
      run.answers = [
        { scene: 'promise', choice: 'repeat-promise' },
        { scene: 'delos', choice: 'watch-dance' },
      ];
    }
    localStorage.setItem('lorekeeper-trial-4', JSON.stringify(save));
  });
  await jump(page, 'end');
  await page.getByRole('button', { name: 'Continuer' }).click();
  await expect(page.locator('.reasons li')).toHaveText([
    /Conte fini en Moyen\+900 XP/,
    /^Les regarder, puis danser avec eux\+90 XP$/,
  ]);
  await expect(page.locator('.won-cards li')).toHaveText([
    /^La voile blancheRépéter la promesse devant le pilote$/,
    // After the name painted in its drawing
    /TaurusFini en Moyen$/,
    /^DionysosFini en Moyen$/,
  ]);
  // Level 4 with nothing: 990 XP lead to level 6, with 90 more
  await expect(page.locator('.level-count')).toHaveText('90 / 600');
  await expectGoodScreen(page);
});

test('the first victory in Hard gives one Eau du Léthé, which the map shows', async ({ page }) => {
  await begin(page, 9, 'end');
  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem('lorekeeper-trial-9') ?? '');
    save.wins['theseus-minotaur'] = { easy: 1, medium: 1 };
    save.worlds.greek.stars = { kneeler: [0] };
    for (const { preparation } of Object.values<{ preparation: { difficulty: string } }>(save.runs))
      preparation.difficulty = 'hard';
    localStorage.setItem('lorekeeper-trial-9', JSON.stringify(save));
  });
  await jump(page, 'end');
  await page.getByRole('button', { name: 'Continuer' }).click();
  await expect(page.locator('.won-tile.lethe')).toHaveText('Eau du LéthéPour la carte');
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Continuer' }).click();
  await page.goto('/?niveau=9');
  await toMap(page);
  await expect(page.getByRole('button', { name: 'Eau du Léthé : 1' })).toBeVisible();
});

test('a consumable that was not chosen waits in the collection', async ({ page }) => {
  await openSetup(page, 9);
  await page.getByRole('button', { name: 'Facile' }).click();
  await leaveSetup(page);
  await jump(page, 'end');
  await page.getByRole('button', { name: 'Continuer' }).click();
  await page.locator('.gift').filter({ hasText: 'Moly' }).click();
  // Closing the game before « Continuer » keeps the choice for later
  await page.reload();
  await page.getByRole('button', { name: 'Entrer' }).click();
  await page.getByRole('button', { name: 'Collection' }).click();
  await page.getByRole('button', { name: /^Objets/ }).click();
  await expect(page.getByRole('heading', { name: 'Un consommable au choix' })).toBeVisible();
  await page.locator('.gift').filter({ hasText: 'Ambroisie' }).click();
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Prendre' }).click();
  await expect(page.locator('.gift')).toHaveCount(0);
  await expect(page.locator('.thing').filter({ hasText: 'Ambroisie' })).toContainText('×3');
});

/** Finishes a replay in Easy, with these consumables owned and that many already kept for later */
async function replayWith(page: Page, consumables: Record<string, number>, gifts = 0) {
  await begin(page, 9, 'end');
  await page.evaluate(
    ([owned, kept]) => {
      const key = 'lorekeeper-trial-9';
      const save = JSON.parse(localStorage.getItem(key) ?? '');
      for (const { preparation } of Object.values<{ preparation: { difficulty: string } }>(
        save.runs,
      ))
        preparation.difficulty = 'easy';
      Object.assign(save.worlds.greek, { consumables: owned, gifts: kept });
      localStorage.setItem(key, JSON.stringify(save));
    },
    [consumables, gifts] as const,
  );
  await jump(page, 'end');
  await page.getByRole('button', { name: 'Continuer' }).click();
}

test('a kind that is full says 5/5, and the others can be taken', async ({ page }) => {
  await replayWith(page, { ambrosia: 5, 'maron-wine': 4, moly: 0 });
  const gift = (name: string) => page.locator('.gift').filter({ hasText: name });
  await expect(gift('Ambroisie')).toBeDisabled();
  await expect(gift('Ambroisie').locator('.owned')).toHaveText('5/5');
  await expect(gift('Vin de Maron').locator('.owned')).toHaveText('×4');
  await expect(page.locator('.kept')).toHaveCount(0);
  const goOn = page.getByRole('button', { name: 'Continuer' });
  await expect(goOn).toBeDisabled();
  await gift('Vin de Maron').click();
  await expect(gift('Vin de Maron').locator('.owned')).toHaveText('5/5');
  await expect(goOn).toBeEnabled();
  await expectGoodScreen(page);
});

test('when every kind is full, the consumable is kept for later', async ({ page }) => {
  const full = { ambrosia: 5, 'maron-wine': 5, moly: 5 };
  await replayWith(page, full);
  await expect(page.getByRole('heading', { name: 'Réserves pleines' })).toBeVisible();
  await expect(page.locator('.gift .owned')).toHaveText(['5/5', '5/5', '5/5']);
  await expect(page.locator('.kept')).toHaveText(
    'Un consommable est gardé pour plus tard, dans la collection.',
  );
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Continuer' }).click();
  await expect(poster(page).getByRole('button', { name: 'Jouer' })).toBeVisible();

  // However many replays are played, their number can be read
  await replayWith(page, full, 12_344);
  await expect(page.locator('.kept')).toContainText('12\u00a0345 consommables sont gardés');
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Continuer' }).click();
  await page.getByRole('button', { name: 'Collection' }).click();
  await page.getByRole('button', { name: /^Objets/ }).click();
  await expect(page.locator('.kept')).toHaveText('12\u00a0345 consommables gardés pour plus tard');
  await expect(page.locator('.thing').filter({ hasText: 'Moly' })).toContainText('5/5');
  await expectGoodScreen(page);
});
