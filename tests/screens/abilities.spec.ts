// What each whole constellation gives, on the screens.
import type { Page } from '@playwright/test';
import {
  begin,
  expect,
  expectGoodScreen,
  heroTurn,
  jump,
  openSetup,
  play,
  speedUp,
  test,
} from './helpers.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });
/** The stars of L’Agenouillé */
const ALL = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const TECHNIQUES = ['hammer', 'hold', 'gaze', 'charge', 'kick', 'song'];

/** Changes what the player of that level has in Greece, and in the run that was left */
async function patch(page: Page, level: number, greek: object, preparation: object = {}, run = {}) {
  await page.evaluate(
    ([key, more, prepared, step]) => {
      const save = JSON.parse(localStorage.getItem(key as string) ?? '');
      Object.assign(save.worlds.greek, more);
      for (const left of Object.values<{ preparation: object; run: object }>(save.runs)) {
        Object.assign(left.preparation ?? {}, prepared);
        Object.assign(left.run, step);
      }
      localStorage.setItem(key as string, JSON.stringify(save));
    },
    [`lorekeeper-trial-${level}`, greek, preparation, run] as const,
  );
}
const enlarge = (page: Page, size: string) =>
  page.evaluate((text) => {
    document.documentElement.dataset.text = text;
  }, size);

test('« Rocher de Trézène »: four items and two consumables in one screen', async ({ page }) => {
  await page.goto('/?niveau=12');
  // The first change keeps the save in its present format
  await page.locator('.map-button').click();
  const items = ['aegeus-sandals', 'ariadne-crown', 'hades-cap', 'turtle-shell'];
  const stars = { kneeler: ALL };
  await patch(page, 12, { items, stars });
  await page.evaluate((worn) => {
    const save = JSON.parse(localStorage.getItem('lorekeeper-trial-12') ?? '');
    save.outfits.theseus = { items: worn, consumables: ['moly', 'ambrosia'] };
    localStorage.setItem('lorekeeper-trial-12', JSON.stringify(save));
  }, items);
  await page.reload();
  await play(page);
  const slots = page.locator('.slots > li');
  await expect(slots).toHaveCount(6);
  await expect(page.locator('.slots .rarity')).toHaveCount(4);
  const wide = (page.viewportSize()?.width ?? 0) >= 900;
  for (const text of ['normal', 'large']) {
    await enlarge(page, text);
    const tops = await slots.evaluateAll(
      (all) => new Set(all.map((slot) => Math.round(slot.getBoundingClientRect().top))).size,
    );
    // One row on a phone. On a computer, four tiles one under the other, then the consumables
    expect(tops).toBe(wide ? 5 : 1);
    // What each item adds is always there
    for (const added of await page.locator('.slots .rarity small').all())
      await expect(added).toBeVisible();
    if (wide || text === 'normal') {
      const fits = await page.evaluate(
        () => document.documentElement.scrollHeight <= document.documentElement.clientHeight,
      );
      expect(fits).toBe(true);
    }
    await expectGoodScreen(page);
  }
});

test('« Troisième technique »: three tiles beside the hero, and six in the row of a duel', async ({
  page,
}) => {
  await speedUp(page);
  await begin(page, 6, 'duel-medusa', 'Méduse');
  await patch(
    page,
    6,
    { techniques: { learned: TECHNIQUES, taken: [], tried: {}, met: [] } },
    { consumables: ['ambrosia', 'maron-wine'], abilities: ['third-technique'] },
  );
  for (const text of ['normal', 'large']) {
    await page.evaluate((size) => {
      const save = JSON.parse(localStorage.getItem('lorekeeper-trial-6') ?? '');
      save.settings.text = size;
      localStorage.setItem('lorekeeper-trial-6', JSON.stringify(save));
    }, text);
    await jump(page, 'duel-medusa');
    await heroTurn(page);
    const tiles = page.locator('.belt').getByRole('button');
    await expect(tiles).toHaveText(['Marteau', 'Prise', 'Regard', 'Ambroisie', 'Vin', 'Miroir']);
    const row = await tiles.evaluateAll((all) => ({
      rows: new Set(all.map((tile) => Math.round(tile.getBoundingClientRect().top))).size,
      cut: all.filter((tile) => tile.scrollWidth > tile.clientWidth + 1).length,
    }));
    expect(row).toEqual({ rows: 1, cut: 0 });
    // The actions keep their whole names beside them
    const actions = page.locator('.actions .action');
    expect(
      await actions.evaluateAll(
        (all) => all.filter((action) => action.scrollWidth > action.clientWidth + 1).length,
      ),
    ).toBe(0);
    await expectGoodScreen(page);
  }
});

test.describe('before a duel', () => {
  test.use({ pace: 'real', contextOptions: { reducedMotion: 'reduce' } });

  for (const text of ['normal', 'large'])
    test(`three techniques, and « Œil des Grées », in ${text} text`, async ({ page }) => {
      await begin(page, 6, 'duel-minotaur');
      const techniques = { learned: TECHNIQUES, taken: [], tried: {}, met: [] };
      await patch(page, 6, { techniques }, { abilities: ['third-technique', 'known-styles'] });
      await page.reload();
      await play(page, 'Reprendre');
      await enlarge(page, text);
      await expect(page.locator('.kit-tile')).toHaveCount(3);
      // Never met yet, and known all the same
      await expect(page.locator('.revealed')).toContainText('Style révélé : Grand coup double');
      await expectGoodScreen(page);
      // Nothing lies over the face, the words or the button
      const clear = await page.evaluate(() => {
        const tiles = [...document.querySelectorAll('.kit-tile')].map((tile) =>
          tile.getBoundingClientRect(),
        );
        const words = [...document.querySelectorAll('.versus-low > *')].map((word) =>
          word.getBoundingClientRect(),
        );
        // The line between the two halves cuts what goes under it
        const shown = (x: number, y: number) =>
          document.elementFromPoint(x, y)?.closest('.kit-tile') !== null;
        return tiles.every(
          ({ top, bottom, left, right }) =>
            top >= 0 &&
            right <= innerWidth &&
            shown(left + 12, bottom - 4) &&
            shown(right - 12, bottom - 4) &&
            words.every((word) => bottom <= word.top || right <= word.left || left >= word.right),
        );
      });
      expect(clear).toBe(true);
      await button(page, 'Remplacer Prise du lutteur').click();
      const sheet = page.getByRole('dialog', { name: 'Remplacer Prise du lutteur' });
      await expect(sheet).toContainText('Grand coup double');
      await expect(sheet.locator('.habit.locked')).toHaveCount(0);
      await expectGoodScreen(page);
    });
});

test('« Demi-tour »: a choice is made again, once, and its effect is gone', async ({ page }) => {
  await begin(page, 6, 'labyrinth');
  await patch(page, 6, {}, { abilities: ['choose-again'] }, { thread: true });
  await page.reload();
  await play(page, 'Reprendre');
  await button(page, 'Marcher vers le bruit').click();
  const again = button(page, 'Refaire ce choix');
  await expect(again).toBeVisible();
  await expect(again).toBeInViewport({ ratio: 1 });
  await expect(again).toContainText('Demi-tour');
  await expectGoodScreen(page);
  await again.click();
  await expect(page.getByRole('heading', { name: 'Dans le Labyrinthe' })).toBeFocused();
  await button(page, 'Éteindre la torche').click();
  await expect(button(page, 'Combattre')).toBeVisible();
  await expect(again).toHaveCount(0);
  await button(page, 'Combattre').click();
  await expect(page.locator('.label')).toHaveText(['Tu agis en premier']);
});

test('without the ability, no choice is made again', async ({ page }) => {
  await openSetup(page, 6);
  await begin(page, 6, 'labyrinth');
  await button(page, 'Marcher vers le bruit').click();
  await expect(button(page, 'Combattre')).toBeVisible();
  await expect(button(page, 'Refaire ce choix')).toHaveCount(0);
});
