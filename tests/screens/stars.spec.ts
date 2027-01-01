import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { parse } from 'yaml';
import type { Constellations } from '../../content/schema.ts';
import { expect, expectGoodScreen, play, test } from './helpers.ts';

const read = (file: string) => parse(readFileSync(`content/greek/${file}.yaml`, 'utf8'));
const CONSTELLATIONS = read('constellations') as Constellations;
const NAMES = read('texts.fr').constellations as Record<string, { name: string }>;

const button = (page: Page, name: string | RegExp) =>
  page.getByRole('button', { name, exact: typeof name === 'string' });
/** The stars of the constellation on the screen */
const star = (page: Page, name: RegExp) =>
  page.locator('.constellation:not(.away)').getByRole('button', { name });
const title = (page: Page) => page.locator('.star-name h2');
const waiting = (page: Page, text: string) =>
  expect(page.locator('.star-bar .stars-waiting')).toContainText(text);
const total = (page: Page, stat: string) => page.locator(`.star-totals .stat-${stat} dd`);

/** From the first page, with a player lent by the tests: the road to Athens is finished */
async function openMap(page: Page, level: number) {
  await page.goto(`/?niveau=${level}`);
  await page.locator('.map-button').click();
  await expect(page.locator('.star-map')).toBeVisible();
}
/** Goes to a constellation through the whole map */
async function turnTo(page: Page, name: string) {
  await button(page, 'Voir toutes les constellations').click();
  await button(page, new RegExp(`^${name}`)).click();
  await expect(title(page)).toHaveText(name);
}

test('a star is lit by a tap, gives its stat, and can be taken back until the map is left', async ({
  page,
}) => {
  await openMap(page, 4);
  await turnTo(page, 'L’Agenouillé');
  // The ancient name, then the one of today
  await expect(page.locator('.star-name p')).toHaveText([
    'Hercule aujourd’hui',
    'La route d’Athènes',
  ]);
  await waiting(page, '6 étoiles à allumer');
  await expectGoodScreen(page);
  // One end of the figure first: the others touch no lit star yet
  await expect(star(page, /à allumer$/)).toHaveCount(1);
  await expect(star(page, /pas encore reliée$/)).toHaveCount(8);

  await star(page, /^Force \+5, à allumer$/).click();
  await expect(star(page, /^Force \+5, allumée$/)).toHaveCount(1);
  await expect(total(page, 'strength')).toHaveText('+5');
  await waiting(page, '5 étoiles à allumer');
  await expect(page.locator('.star-count')).toHaveText('1 / 9');
  await star(page, /^Vitesse \+2, à allumer$/).click();
  await expect(total(page, 'speed')).toHaveText('+2');

  await button(page, 'Annuler').click();
  await expect(total(page, 'speed')).toHaveText('+0');
  await expect(star(page, /^Vitesse \+2, à allumer$/)).toHaveCount(1);
  await button(page, 'Annuler').click();
  await expect(button(page, 'Annuler')).toHaveCount(0);
  await waiting(page, '6 étoiles à allumer');

  // Left, it stays lit for good
  await star(page, /^Force \+5, à allumer$/).click();
  await expect(total(page, 'strength')).toHaveText('+5');
  await button(page, 'Retour').click();
  await expect(page.locator('.map-button')).toContainText('5 étoiles à allumer');
  await page.reload();
  await page.locator('.map-button').click();
  await expect(star(page, /^Force \+5, allumée$/)).toHaveCount(1);
  await expect(button(page, 'Annuler')).toHaveCount(0);
});

test('a whole constellation gives its ability, and no star is left to light', async ({ page }) => {
  await openMap(page, 5);
  await turnTo(page, 'L’Agenouillé');
  for (let left = 8; left > 0; left--) {
    await star(page, /, à allumer$/)
      .first()
      .click();
    await waiting(
      page,
      left === 1 ? 'Aucune étoile' : left === 2 ? '1 étoile' : `${left - 1} étoiles`,
    );
  }
  await expect(star(page, /aucune étoile à allumer$/)).toHaveCount(1);
  await expect(page.locator('.star-count')).toHaveText('8 / 9');
  await expect(page.locator('.star-gift.whole')).toHaveCount(0);
  // One more level
  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem('lorekeeper-trial-5') ?? '');
    save.worlds.greek.level = 6;
    localStorage.setItem('lorekeeper-trial-5', JSON.stringify(save));
  });
  await page.reload();
  await page.locator('.map-button').click();
  await turnTo(page, 'L’Agenouillé');
  await star(page, /, à allumer$/).click();
  await expect(page.locator('.star-gift.whole')).toContainText('Rocher de Trézène');
  await expect(page.locator('.star-gift.whole')).toContainText('+1 objet');
  await expectGoodScreen(page);
});

test('the pages turn with the arrows, the keys and a swipe; a closed one says its tale', async ({
  page,
}) => {
  await openMap(page, 1);
  await expect(title(page)).toHaveText('L’Agenouillé');
  await button(page, 'Constellation suivante').click();
  await expect(title(page)).toHaveText('La Couronne boréale');
  await expect(page.locator('.star-gift')).toHaveText('FerméeConte : Le Minotaure');
  await expect(star(page, /./)).toHaveCount(0);
  await expectGoodScreen(page);
  await page.keyboard.press('ArrowLeft');
  await expect(title(page)).toHaveText('L’Agenouillé');
  await page.keyboard.press('ArrowLeft');
  await expect(title(page)).toHaveText('Le Capricorne');
  const { width = 0, height = 0 } = page.viewportSize() ?? {};
  await page.mouse.move(0.7 * width, 0.4 * height);
  await page.mouse.down();
  await page.mouse.move(0.4 * width, 0.4 * height, { steps: 5 });
  await page.mouse.up();
  await expect(title(page)).toHaveText('L’Agenouillé');

  // The whole map names the twelve
  await button(page, 'Voir toutes les constellations').click();
  await expect(page.locator('.constellation-name')).toHaveCount(12);
  await expect(button(page, 'Cassiopée, Fermée')).toBeVisible();
  await expectGoodScreen(page);
  await button(page, 'Rapprocher').click();
  await expect(title(page)).toHaveText('L’Agenouillé');
});

test('on the whole map, a tap in the middle of a figure opens it, and no name is cut or covers a star', async ({
  page,
}) => {
  // Every tap goes at once
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openMap(page, 1);
  const names = CONSTELLATIONS.map(({ id }) => NAMES[id]?.name ?? '');
  await button(page, 'Voir toutes les constellations').click();
  const wrong = await page.evaluate(() => {
    const box = (element: Element | null) => element?.getBoundingClientRect() ?? new DOMRect();
    const low = box(document.querySelector('.star-low')).top;
    const stars = [...document.querySelectorAll('.star-dot, .closed-star')].map(box);
    return [...document.querySelectorAll('.constellation-name tspan')].flatMap((line) => {
      const { left, right, top: above, bottom: under, height } = box(line);
      // The letters alone: a font keeps empty room above and under them, not the same in every engine
      const [top, bottom] = [above + 0.2 * height, under - 0.2 * height];
      const cut = left < 0 || right > innerWidth || top < 0 || bottom > low;
      const covers = stars.some(
        (star) => star.left < right && star.right > left && star.top < bottom && star.bottom > top,
      );
      return cut || covers ? [line.textContent] : [];
    });
  });
  expect(wrong).toEqual([]);
  for (const [place, { id }] of CONSTELLATIONS.entries()) {
    const figure = await page.locator(`[data-constellation="${id}"] .star-lines`).boundingBox();
    if (!figure) throw new Error(`No figure: ${id}`);
    await page.mouse.click(figure.x + figure.width / 2, figure.y + figure.height / 2);
    await expect(title(page)).toHaveText(names[place] ?? '');
    await button(page, 'Voir toutes les constellations').click();
  }
});

test('the keyboard lights a star, and the hero setup shows what has grown', async ({ page }) => {
  await page.goto('/?niveau=4');
  await play(page);
  const force = page.locator('.six > div').filter({ hasText: 'Force' });
  await expect(force.locator('output')).toHaveText('210');
  await page.locator('.map-button').click();
  await turnTo(page, 'L’Agenouillé');
  await star(page, /^Force \+5, à allumer$/).focus();
  await page.keyboard.press('Enter');
  await expect(star(page, /^Force \+5, allumée$/)).toBeFocused();
  await button(page, 'Retour').click();
  await expect(force.locator('output')).toHaveText('215');
  await expect(force).toHaveClass(/grown/);
  await expectGoodScreen(page);
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  for (const text of ['normal', 'large'])
    test(`everything changes at once, and nothing is cut, in ${text} text`, async ({ page }) => {
      await page.goto('/?niveau=12');
      await page.evaluate((size) => {
        document.documentElement.dataset.text = size;
      }, text);
      await page.locator('.map-button').click();
      await star(page, /, à allumer$/)
        .first()
        .click();
      // The total and the star, without a wait
      await expect(page.locator('.star-count')).toHaveText('1 / 7', { timeout: 300 });
      expect(
        await page.evaluate(
          () => document.getAnimations().filter(({ playState }) => playState === 'running').length,
        ),
      ).toBe(0);
      const inside = () =>
        page.evaluate(() => {
          const low = document.querySelector('.star-low')?.getBoundingClientRect();
          const stars = [
            ...document.querySelectorAll(
              '.constellation:not(.away) :is(.star-hit, .star-gives, .closed-star)',
            ),
          ].map((element) => element.getBoundingClientRect());
          const top = document.querySelector('.star-name')?.getBoundingClientRect().bottom ?? 0;
          return stars.every(
            ({ left, right, bottom, top: high }) =>
              left >= 0 && right <= innerWidth && bottom <= (low?.top ?? 0) + 1 && high >= top - 40,
          );
        });
      for (let turn = 0; turn < 12; turn++) {
        expect(await inside(), await title(page).innerText()).toBe(true);
        await button(page, 'Constellation suivante').click();
      }
      await expectGoodScreen(page);
    });
});

test('« Eau du Léthé » puts out a constellation after a question, and its stars come back', async ({
  page,
}) => {
  await openMap(page, 9);
  // None yet: nothing says that it exists
  await expect(button(page, /^Eau du Léthé/)).toHaveCount(0);
  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem('lorekeeper-trial-9') ?? '');
    Object.assign(save.worlds.greek, { lethe: 1, stars: { kneeler: [0, 1, 2, 3, 4, 5, 6, 7, 8] } });
    localStorage.setItem('lorekeeper-trial-9', JSON.stringify(save));
  });
  await page.reload();
  await page.locator('.map-button').click();
  await turnTo(page, 'La Couronne boréale');
  // Nothing is lit there
  await expect(button(page, 'Eau du Léthé : 1')).toBeDisabled();
  await turnTo(page, 'L’Agenouillé');
  await waiting(page, '7 étoiles à allumer');
  await expectGoodScreen(page);

  const sheet = page.getByRole('dialog', { name: 'Eau du Léthé' });
  await button(page, 'Eau du Léthé : 1').click();
  for (const text of ['L’Agenouillé', '+9 étoiles rendues', 'Perte : Rocher de Trézène'])
    await expect(sheet).toContainText(text);
  await expectGoodScreen(page);
  await button(page, 'Garder').click();
  await expect(sheet).toHaveCount(0);
  await expect(page.locator('.star-gift.whole')).toHaveCount(1);

  await button(page, 'Eau du Léthé : 1').click();
  await button(page, 'Utiliser').click();
  await expect(sheet).toHaveCount(0);
  await waiting(page, '16 étoiles à allumer');
  await expect(page.locator('.star-gift.whole')).toHaveCount(0);
  await expect(page.locator('.star-count')).toHaveText('0 / 9');
  await expect(total(page, 'strength')).toHaveText('+0');
  // The last one is used, and nothing is left to take back
  await expect(button(page, /^Eau du Léthé/)).toHaveCount(0);
  await expect(button(page, 'Annuler')).toHaveCount(0);
  await expect(star(page, /^Force \+5, à allumer$/)).toHaveCount(1);
});
