import type { Page } from '@playwright/test';
import {
  acted,
  begin,
  expect,
  expectGoodScreen,
  heroTurn,
  jump,
  speedUp,
  TALES,
  test,
} from './helpers.ts';
import { fight } from './tale.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });
const tiles = (page: Page) => page.locator('.belt');

/** Changes what the player of that level has kept */
async function patch(page: Page, level: number, change: object, preparation: object = {}) {
  await page.evaluate(
    ([key, more, prepared]) => {
      const save = JSON.parse(localStorage.getItem(key as string) ?? '');
      Object.assign(save.worlds.greek.techniques, more);
      for (const run of Object.values<{ preparation: object }>(save.runs))
        run.preparation = { ...run.preparation, ...(prepared as object) };
      localStorage.setItem(key as string, JSON.stringify(save));
    },
    [`lorekeeper-trial-${level}`, change, preparation] as const,
  );
}
const ALL = ['hammer', 'hold', 'kick', 'charge', 'gaze', 'song'];

test.describe('before a duel', () => {
  // The announcement stays until the test closes it
  test.use({ pace: 'real', contextOptions: { reducedMotion: 'reduce' } });

  test('a tap starts with the last techniques, and one can be replaced', async ({ page }) => {
    await begin(page, 6, 'duel-minotaur');
    const kit = page.locator('.kit');
    await expect(kit.locator('.kit-tile:not(.kit-arm)')).toHaveText([/Ruade/, /Prise du lutteur/]);
    await expectGoodScreen(page);
    await button(page, 'Remplacer Ruade').click();
    const list = page.getByRole('dialog', { name: 'Remplacer Ruade' });
    await expect(list).toContainText('Le MinotaureStyle inconnu');
    // What it does, before it is replaced
    await expect(list.locator('.taken')).toHaveText(/Ruade.*Vide sa barre/);
    await expect(list.getByRole('button').and(list.locator('.technique-line'))).toHaveText([
      /Marteau de Procuste.*moins vite/,
      /Charge/,
    ]);
    await expect(list).not.toContainText(/Efficace|Sans effet/);
    await expectGoodScreen(page);
    await button(page, 'Fermer').click();
    await expect(list).toHaveCount(0);
    await button(page, 'Remplacer Ruade').click();
    await button(page, /Charge/).click();
    await expect(list).toHaveCount(0);
    await expect(kit.locator('.kit-tile:not(.kit-arm)')).toHaveText([/Charge/, /Prise du lutteur/]);
    await button(page, 'Combattre').click();
    await heroTurn(page);
    await expect(tiles(page).locator('.technique')).toHaveText(['Charge', 'Prise']);
  });

  test('the list says how the opponent fights, and what was already seen', async ({ page }) => {
    await begin(page, 6, 'duel-minotaur');
    await patch(page, 6, {
      learned: ALL,
      taken: ['hold', 'charge'],
      met: ['minotaur'],
      tried: { minotaur: ['kick', 'song', 'hammer'] },
    });
    await jump(page, 'duel-minotaur');
    await button(page, 'Remplacer Charge').click();
    const list = page.getByRole('dialog', { name: 'Remplacer Charge' });
    await expect(list).not.toContainText('Style inconnu');
    await expect(list).toContainText('Le MinotaureGrand coup double');
    // Tried without being an answer: nothing. Never tried: nothing either
    await expect(list.locator('.technique-line', { hasText: 'Ruade' })).toContainText('Sans effet');
    await expect(list.locator('.technique-line', { hasText: 'Chant' })).toContainText('Efficace');
    await expect(list.locator('em')).toHaveCount(2);
    await expectGoodScreen(page);
  });

  test('with nothing to choose from, a tile only says what it does, and a new player has none', async ({
    page,
  }) => {
    await begin(page, 6, 'duel-minotaur');
    await patch(page, 6, { learned: ['kick'], taken: ['kick'] });
    await jump(page, 'duel-minotaur');
    await expect(page.locator('.kit-tile:not(.kit-arm)')).toHaveText(['Ruade']);
    await page.locator('.kit-tile:not(.kit-arm)').click();
    const sheet = page.getByRole('dialog', { name: 'Techniques' });
    await expect(sheet.locator('.technique-line')).toHaveText([/Ruade.*Vide sa barre/]);
    await expect(sheet.getByRole('button')).toHaveText(['Fermer']);
    await expectGoodScreen(page);
    await patch(page, 6, { learned: [], taken: [] });
    await jump(page, 'duel-minotaur');
    await expect(button(page, 'Combattre')).toBeVisible();
    await expect(page.locator('.kit-tile:not(.kit-arm)')).toHaveCount(0);
    // The weapon is always there
    await expect(page.locator('.kit')).toHaveText('ArmeÉpée');
  });

  const battles = TALES.filter(({ kind }) => kind === 'battle');
  for (const [{ title, duels }, text] of battles.flatMap((tale) =>
    ['normal', 'large'].map((size) => [tale, size] as const),
  ))
    test(`${title}: the longest names leave every head clear, in ${text} text`, async ({
      page,
    }) => {
      await begin(page, 6, duels[0]?.id, title);
      await patch(page, 6, { learned: ALL, taken: ['hammer', 'hold'] });
      await page.evaluate((size) => {
        const save = JSON.parse(localStorage.getItem('lorekeeper-trial-6') ?? '');
        save.settings.text = size;
        localStorage.setItem('lorekeeper-trial-6', JSON.stringify(save));
      }, text);
      for (const { id } of duels) {
        await jump(page, id);
        await expect(button(page, 'Remplacer Marteau de Procuste')).toBeInViewport({ ratio: 1 });
        const room = await page.evaluate(() => {
          const box = (selector: string) =>
            [...document.querySelectorAll(selector)].map((one) => one.getBoundingClientRect());
          const kit = document.querySelector('.kit')?.getBoundingClientRect();
          const [hero] = [...document.querySelectorAll<SVGSVGElement>('.fighter-side')];
          const view = hero?.viewBox.baseVal;
          const matrix = hero?.getScreenCTM();
          if (!kit || !view || !matrix) return undefined;
          // The face and the hair are in the middle two thirds of the box
          const at = (share: number) =>
            new DOMPoint(view.x + view.width * share, view.y).matrixTransform(matrix).x;
          return {
            left: at(0.18) >= kit.right - 1 || at(0.82) <= kit.left + 1,
            cut: box('.kit-tile').filter(({ height }) => height < 44).length,
            wide: [...document.querySelectorAll('.kit-tile')].filter(
              (tile) => tile.scrollWidth > tile.clientWidth + 1,
            ).length,
          };
        });
        expect(room, id).toEqual({ left: true, cut: 0, wide: 0 });
      }
    });
});

test('a technique acts at once, works once, and one that fails says why', async ({ page }) => {
  await speedUp(page);
  await begin(page, 6, 'duel-minotaur');
  await heroTurn(page);
  const kick = button(page, 'Ruade : Vide sa barre');
  await expect(kick).not.toHaveAttribute('aria-disabled', 'true');
  await kick.click();
  await expect(page.locator('.told-why')).toHaveText('Autant frapper un mur : il ne recule pas.');
  await expect(kick).toHaveClass(/used/);
  await expect(kick).toHaveAccessibleName(/déjà utilisé/);
  await heroTurn(page);
  // Still there while the player thinks, until the next action
  await expect(page.locator('.told-why')).toBeVisible();
  await expectGoodScreen(page);
  await button(page, 'Prise du lutteur : Brise sa garde').click();
  await expect(page.locator('.told-why')).toHaveCount(0);
  const tried = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem('lorekeeper-trial-6') ?? '').worlds.greek.techniques.tried,
  );
  expect(tried).toEqual({ minotaur: ['kick', 'hold'] });
});

test('what lasts is shown under the bars', async ({ page }) => {
  await speedUp(page);
  await begin(page, 6, 'duel-deucalion');
  await patch(page, 6, { learned: ALL, taken: ['hammer', 'charge'] });
  await jump(page, 'duel-deucalion');
  await heroTurn(page);
  const gone = page.getByRole('heading', { name: 'Tu tombes' });
  await button(page, /^Marteau/).click();
  await expect(page.locator('.life.opponent .state')).toHaveCount(1);
  await acted(page, gone);
  await gone.or(page.locator('.duel.choosing')).waitFor();
  await button(page, /^Charge/).click();
  await expect(page.locator('.life.hero .state')).toHaveCount(1);
});

test('five tiles hold in one row, with their whole names', async ({ page }) => {
  await speedUp(page);
  await begin(page, 6, 'duel-medusa', 'Méduse');
  await patch(
    page,
    6,
    { learned: ALL, taken: ['hammer', 'gaze'] },
    { consumables: ['ambrosia', 'maron-wine'] },
  );
  for (const text of ['normal', 'large']) {
    await page.evaluate((size) => {
      const save = JSON.parse(localStorage.getItem('lorekeeper-trial-6') ?? '');
      save.settings.text = size;
      localStorage.setItem('lorekeeper-trial-6', JSON.stringify(save));
    }, text);
    await jump(page, 'duel-medusa');
    await heroTurn(page);
    await expect(tiles(page).getByRole('button')).toHaveText([
      'Marteau',
      'Regard',
      'Ambroisie',
      'Vin',
      'Reflet',
    ]);
    const row = await tiles(page)
      .getByRole('button')
      .evaluateAll((all) => ({
        rows: new Set(all.map((tile) => Math.round(tile.getBoundingClientRect().top))).size,
        cut: all.filter((tile) => tile.scrollWidth > tile.clientWidth + 1).length,
      }));
    expect(row).toEqual({ rows: 1, cut: 0 });
    for (const name of ['Marteau', 'Reflet', 'Avancer', 'Les sandales ailées'])
      await expect(button(page, name)).toBeInViewport({ ratio: 1 });
    await expectGoodScreen(page);
  }
});

test.describe('in the tales', () => {
  // Nothing won yet
  test.use({ player: 'game' });

  test('a scene teaches its technique when it is left, and the guide then has it', async ({
    page,
  }) => {
    await begin(page, 1, 'out-of-breath', 'La route d’Athènes');
    const card = page.locator('.new-technique');
    await expect(card).toContainText('Nouvelle technique');
    await expect(card).toContainText('Prise du lutteur');
    await expect(button(page, 'Continuer')).toBeInViewport({ ratio: 1 });
    await expectGoodScreen(page);
    await button(page, 'Continuer').click();
    await expect(button(page, 'Demander où dorment les autres')).toBeVisible();
    await button(page, 'Pause').click();
    await button(page, 'Comment jouer').click();
    await button(page, 'Duel').click();
    await expect(page.locator('.guide')).toContainText('Prise du lutteur');
    await expect(page.locator('.guide')).not.toContainText('Ruade');
  });

  test('a duel won teaches its technique', async ({ page }) => {
    await speedUp(page);
    await begin(page, 1, 'duel-sciron', 'La route d’Athènes');
    // Much stronger than him
    const stats = {
      ...{ health: 1100, strength: 1100, defense: 1100 },
      ...{ cunning: 1100, divine: 500, speed: 190 },
    };
    await patch(page, 1, {}, { level: 40, stats });
    await jump(page, 'duel-sciron');
    expect(await fight(page)).toBe('won');
    const won = page.locator('.duel-panel.won');
    await expect(won.locator('.new-technique')).toContainText('Ruade');
    await expect(button(page, 'Continuer')).toBeInViewport({ ratio: 1 });
    await expectGoodScreen(page);
  });
});
