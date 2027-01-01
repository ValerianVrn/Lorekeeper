import type { Page } from '@playwright/test';
import { expect, expectGoodScreen, jump, leaveSetup, openSetup, play, test } from './helpers.ts';

const button = (page: Page, name: string) =>
  page.getByRole('button', { name: new RegExp(`^${name}`) });
const stat = (page: Page, name: string) => page.locator('.six > div').filter({ hasText: name });

test('the hero, six stats, the map, what is carried, the difficulties: everything in one screen', async ({
  page,
}) => {
  await openSetup(page, 6);
  await expect(page.getByRole('heading', { name: 'Thésée' })).toBeFocused();
  // What the items add is in blue, beside the value
  await expect(stat(page, 'Divin')).toHaveText('Divin +45190');
  await expect(stat(page, 'Vitesse')).toHaveText('Vitesse +10165');
  await expect(stat(page, 'Vie')).toHaveText('Vie255');
  await expect(button(page, 'Commencer')).toHaveText('Commencer puissance 1\u00a0405');
  for (const text of ['normal', 'large']) {
    await page.evaluate((size) => {
      document.documentElement.dataset.text = size;
    }, text);
    await expectGoodScreen(page);
  }
  await page.evaluate(() => {
    document.documentElement.dataset.text = 'normal';
  });
  for (const name of ['Retour', 'Collection', 'Constellations', 'Couronne d’Ariane', 'Difficile'])
    await expect(button(page, name)).toBeInViewport({ ratio: 1 });
  await expect(button(page, 'Commencer')).toBeInViewport({ ratio: 1 });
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
    await expect(page.locator('.map-button')).toHaveCount(0);
    await play(page, 'Jouer', 'La route d’Athènes');
    await expect(page.getByRole('heading', { name: 'Thésée' })).toBeVisible();
    await expect(page.locator('.map-button')).toHaveCount(0);
    await expectGoodScreen(page);
  });
});

test('the « i » describes every stat, without numbers', async ({ page }) => {
  await openSetup(page, 4);
  const info = button(page, 'Les caractéristiques');
  await info.click();
  const help = page.locator('.stat-help');
  await expect(help.locator('dt')).toHaveCount(6);
  await expect(help).toContainText('Plus elle est haute, plus les coups blessent.');
  expect(await help.innerText()).not.toMatch(/\d/);
  await expectGoodScreen(page);
  await info.click();
  await expect(help).toHaveCount(0);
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
  await expect(page.locator('.life.hero .health')).toHaveText('255');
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
  await expect(stat(page, 'Divin').locator('output')).toHaveText('145');

  await button(page, 'Choisir un objet').click();
  await expect(sheet).toContainText('145 → 190');
  await button(page, 'Prendre').click();
  await expect(sheet).toHaveCount(0);
  await expect(stat(page, 'Divin').locator('output')).toHaveText('190');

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
