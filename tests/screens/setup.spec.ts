import type { Page } from '@playwright/test';
import { expect, expectGoodScreen, jump, leaveSetup, openSetup, play, test } from './helpers.ts';

const button = (page: Page, name: string) =>
  page.getByRole('button', { name: new RegExp(`^${name}`) });
/** No word of the setup is cut, leaves the window or covers another one */
async function expectNothingCut(page: Page) {
  const wrong = await page.evaluate(() => {
    const words = [
      ...document.querySelectorAll(
        '.setup-tools > *, .six :is(small, output), .gear-words > *, .difficulty, .setup-mine > *',
      ),
    ].filter((word) => word.getBoundingClientRect().width > 1);
    // The letters alone: a font keeps empty room above and under them
    const boxes = words.map((word) => {
      const { x, y, width, height } = word.getBoundingClientRect();
      return new DOMRect(x, y + 0.2 * height, width, 0.6 * height);
    });
    return words.flatMap((word, index) => {
      const { left, right, top, bottom } = boxes[index] as DOMRect;
      const covers = boxes.some(
        (other, at) =>
          at > index &&
          Math.min(right, other.right) - Math.max(left, other.left) > 1 &&
          Math.min(bottom, other.bottom) - Math.max(top, other.top) > 1,
      );
      const cut = left < 0 || right > innerWidth || word.scrollWidth > word.clientWidth + 1;
      // What is written in a line has no width of its own
      const inline = getComputedStyle(word).display === 'inline';
      return covers || (cut && !inline) ? [word.textContent] : [];
    });
  });
  expect(wrong).toEqual([]);
}
const stat = (page: Page, name: string) => page.locator('.six > div').filter({ hasText: name });

test('the hero, six stats, the map, what is carried, the difficulties: everything in one screen', async ({
  page,
}) => {
  await openSetup(page, 6);
  await expect(page.getByRole('heading', { name: 'Thésée' })).toBeFocused();
  // What the items add is in blue, beside the value
  await expect(stat(page, 'Divin')).toHaveText('Divin +45195');
  await expect(stat(page, 'Vitesse')).toHaveText('Vitesse +10165');
  await expect(stat(page, 'Vie')).toHaveText('Vie250');
  await expect(button(page, 'Commencer')).toHaveText('Commencer');
  await expect(page.locator('.setup-mine')).toHaveText('Puissance 1\u00a0405');
  for (const text of ['normal', 'large']) {
    await page.evaluate((size) => {
      document.documentElement.dataset.text = size;
    }, text);
    await expectGoodScreen(page);
    await expectNothingCut(page);
    await expect(button(page, 'Commencer')).toBeInViewport({ ratio: 1 });
  }
  await page.evaluate(() => {
    document.documentElement.dataset.text = 'normal';
  });
  for (const name of ['Retour', 'Collection', 'Constellations', 'Couronne d’Ariane', 'Difficile'])
    await expect(button(page, name)).toBeInViewport({ ratio: 1 });
  await expect(button(page, 'Commencer')).toBeInViewport({ ratio: 1 });
});

test('the power and the gauge follow the items, and everything fits in one screen', async ({
  page,
}) => {
  await openSetup(page, 6);
  const fits = () =>
    page.evaluate(
      () => document.documentElement.scrollHeight <= document.documentElement.clientHeight,
    );
  expect(await fits()).toBe(true);
  const added = stat(page, 'Divin').locator('.gauge .added');
  expect((await added.boundingBox())?.width).toBeGreaterThan(5);
  await button(page, 'Couronne d’Ariane').click();
  await button(page, 'Laisser la place libre').click();
  await expect(page.locator('.setup-mine')).toHaveText('Puissance 1\u00a0360');
  // A part that adds nothing is not drawn
  await expect(added).toHaveCount(0);
  // The gauge has no words: the value beside it is enough
  await expect(page.locator('.gauge').first()).toHaveAttribute('aria-hidden', 'true');
  // A free place that can be filled is a button, one with nothing to put in it is not
  await expect(page.locator('.gear.empty')).toHaveCount(2);
  await expect(page.locator('.gear.locked')).toHaveText(/niveau 10/);
  await expectNothingCut(page);
});

test('the map is there once a tale is finished, and beginning with stars that wait asks nothing', async ({
  page,
}) => {
  await openSetup(page, 4);
  await expect(button(page, 'Constellations')).toContainText('6 étoiles à allumer');
  await button(page, 'Commencer').click();
  await expect(page.getByRole('heading', { name: 'Le tribut' })).toBeVisible();
});

test.describe('a new player', () => {
  test.use({ player: 'game' });

  test('sees no map before the first tale is finished', async ({ page }) => {
    await page.goto('/?niveau=1');
    await button(page, 'Entrer').click();
    await expect(page.locator('.land-sign.locked').first()).toHaveText(
      'ConstellationsAprès un conte',
    );
    await button(page, 'Mythologies').click();
    await play(page, 'Jouer', 'La route d’Athènes');
    await expect(page.getByRole('heading', { name: 'Thésée' })).toBeVisible();
    await expect(page.locator('.map-button')).toHaveCount(0);
    await expectGoodScreen(page);
  });
});

test('the « i » describes every stat, and says where its number comes from', async ({ page }) => {
  await openSetup(page, 6);
  const info = button(page, 'Les caractéristiques');
  await info.click();
  const help = page.locator('.stat-help');
  await expect(help.locator('dt')).toHaveCount(6);
  await expect(help).toContainText('Plus elle est haute, plus les coups blessent.');
  // No star is lit yet, and what adds nothing is left out
  await expect(help.locator('.amounts')).toHaveText([
    'Thésée 250',
    'Thésée 245',
    'Thésée 245',
    'Thésée 305',
    'Thésée 150 Objets +45',
    'Thésée 155 Objets +10',
  ]);
  await expectGoodScreen(page);
  await info.click();
  await expect(help).toHaveCount(0);
});

test('the lit stars have their own part in the gauges, which grows after the map', async ({
  page,
}) => {
  await openSetup(page, 6);
  const gold = page.locator('.gauge .lit');
  await expect(gold).toHaveCount(0);
  await button(page, 'Constellations').click();
  const ready = page.getByRole('button', { name: /à allumer$/ });
  const star =
    (await ready.first().getAttribute('aria-label')) ?? (await ready.first().innerText());
  const [, name = '', value = ''] = star.match(/(\S+) \+(\d+)/) ?? [];
  await ready.first().click();
  await button(page, 'Retour').click();
  const row = stat(page, name);
  await expect(row).toHaveClass('grown');
  await expect(gold).toHaveCount(1);
  await expectGoodScreen(page);
  // As small as it is, it is seen, between the hero and the items
  expect((await row.locator('.lit').boundingBox())?.width).toBeGreaterThanOrEqual(6);
  await expect(row.locator('.filled > i').nth(1)).toHaveClass('lit');
  await button(page, 'Les caractéristiques').click();
  await expect(
    page.locator('.stat-help > div').filter({ hasText: name }).locator('.amounts'),
  ).toContainText(`Constellations +${value}`);
  await expectGoodScreen(page);
});

test('every difficulty can be chosen, and the setup is what the duel uses', async ({ page }) => {
  await openSetup(page, 6);
  await button(page, 'Facile').click();
  await expect(button(page, 'Facile')).toHaveAttribute('aria-pressed', 'true');
  await leaveSetup(page);
  await jump(page, 'gate');
  await button(page, 'Attacher le fil').click();
  await button(page, 'Éteindre la torche').click();
  await button(page, 'Combattre').click();
  await expect(page.locator('.life.hero .health')).toHaveText('250');
});

test('a difficulty that is not open yet is locked, and says what opens it', async ({ page }) => {
  await openSetup(page, 1);
  await expect(button(page, 'Facile')).toBeEnabled();
  await expect(button(page, 'Moyen')).toBeDisabled();
  await expect(button(page, 'Moyen')).toContainText('après Facile');
  await expect(button(page, 'Difficile')).toContainText('après Moyen');
});

test('items and consumables are taken, seen, and taken off', async ({ page }) => {
  await openSetup(page, 6);
  await button(page, 'Couronne d’Ariane').click();
  const sheet = page.getByRole('dialog', { name: 'Choisir un objet' });
  await expect(sheet).toContainText('Première ruse');
  await expect(sheet).toContainText('Rare');
  await expectGoodScreen(page);
  await button(page, 'Laisser la place libre').click();
  await expect(stat(page, 'Divin').locator('output')).toHaveText('150');

  await button(page, 'Choisir un objet').click();
  await expect(sheet).toContainText('150 → 195');
  await button(page, 'Prendre').click();
  await expect(sheet).toHaveCount(0);
  await expect(stat(page, 'Divin').locator('output')).toHaveText('195');

  await button(page, 'Choisir un consommable').click();
  await expect(button(page, 'Moly')).toBeVisible();
  await expectGoodScreen(page);
  await button(page, 'Moly').click();
  await button(page, 'Prendre').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expectGoodScreen(page);

  // The hero finds the same outfit next time
  await page.reload();
  await play(page);
  await expect(button(page, 'Couronne d’Ariane')).toBeVisible();
  await expect(button(page, 'Moly')).toBeVisible();
});

test('the collection opens from the setup, and comes back with nothing lost', async ({ page }) => {
  await openSetup(page, 6);
  await button(page, 'Facile').click();
  await button(page, 'Couronne d’Ariane').click();
  await button(page, 'Laisser la place libre').click();
  await button(page, 'Choisir un consommable').click();
  await button(page, 'Moly').click();
  await button(page, 'Prendre').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);

  await button(page, 'Collection').click();
  await expect(page.getByRole('heading', { name: 'Collection' })).toBeFocused();
  await button(page, 'Objets').click();
  await button(page, 'Retour').click();

  await expect(page.getByRole('heading', { name: 'Thésée' })).toBeFocused();
  await expect(button(page, 'Facile')).toHaveAttribute('aria-pressed', 'true');
  await expect(button(page, 'Couronne d’Ariane')).toHaveCount(0);
  await expect(button(page, 'Moly')).toBeVisible();
});
