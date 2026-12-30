import type { Page } from '@playwright/test';
import { expect, expectGoodScreen, jump, leaveSetup, openSetup, play, test } from './helpers.ts';

const button = (page: Page, name: string) =>
  page.getByRole('button', { name: new RegExp(`^${name}`) });
const tile = (page: Page, name: string) => page.locator('.tile').filter({ hasText: name });
const pointsLeft = (page: Page, points: number) =>
  expect(page.getByText(`Points à placer : ${points}`, { exact: true })).toBeAttached();

test('points are placed on tiles, which say what they change, and taken back', async ({ page }) => {
  await openSetup(page, 4);
  await expect(page.getByRole('heading', { name: 'Thésée' })).toBeFocused();
  await pointsLeft(page, 20);
  // Medium is open, but asks for a higher level
  await expect(button(page, 'Moyen')).toBeEnabled();
  await expect(button(page, 'Facile')).toHaveAttribute('aria-pressed', 'true');
  // The sandals already make the wait shorter
  await expect(tile(page, 'Vitesse')).toContainText('Attente −6 %');
  await expectGoodScreen(page);

  const add = button(page, 'Ajouter un point en Force');
  // Fifteen points at most in one stat at level 4
  for (let click = 0; click < 15; click++) await add.click();
  await expect(add).toHaveAttribute('aria-disabled', 'true');
  await pointsLeft(page, 5);
  await expect(tile(page, 'Force').locator('output')).toHaveText('270');
  await expect(tile(page, 'Force')).toContainText('Dégâts +38 %');
  await expectGoodScreen(page);

  await button(page, 'Retirer un point en Force').click();
  await expect(tile(page, 'Force').locator('output')).toHaveText('265');
  await button(page, 'Retirer tous les points').click();
  await pointsLeft(page, 20);
  await expect(button(page, 'Retirer un point en Force')).toHaveCount(0);
});

test('holding a tile adds many points, and stops at the limit', async ({ page }) => {
  await openSetup(page, 4);
  await button(page, 'Ajouter un point en Vie').hover();
  await page.mouse.down();
  await pointsLeft(page, 5);
  await page.waitForTimeout(300);
  await page.mouse.up();
  await pointsLeft(page, 5);
  await button(page, 'Ajouter un point en Vie').click({ force: true });
  await pointsLeft(page, 5);
});

test('sliding on a tile fills it in one gesture, and empties it', async ({ page }) => {
  await openSetup(page, 9);
  await expect(page.getByText('Glisser pour remplir')).toBeVisible();
  const add = button(page, 'Ajouter un point en Force');
  const box = await add.boundingBox();
  if (!box) throw new Error('No tile');
  const y = box.y + box.height / 2;
  const slide = async (from: number, to: number) => {
    await page.mouse.move(box.x + box.width * from, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * to, y, { steps: 8 });
    // Staying there does not add more
    await page.waitForTimeout(500);
    await page.mouse.up();
  };
  // Half the width is half of the 25 points a stat can take at level 9
  await slide(0.1, 0.6);
  await expect(tile(page, 'Force').locator('.tile-placed')).toHaveText(/^1[23]$/);
  await expect(page.getByText('Glisser pour remplir')).toHaveCount(0);
  await slide(0.1, 0.95);
  await expect(tile(page, 'Force').locator('.tile-placed')).toHaveText('25');
  await pointsLeft(page, 20);
  await expectGoodScreen(page);
  // A tap after a slide still adds one point, and the keyboard too
  await slide(0.5, 0.42);
  const placed = Number(await tile(page, 'Force').locator('.tile-placed').innerText());
  expect(placed).toBeLessThan(25);
  await add.click();
  await pointsLeft(page, 45 - placed - 1);
  await add.press('Enter');
  await pointsLeft(page, 45 - placed - 2);
  await slide(0.95, -0.1);
  await expect(tile(page, 'Force').locator('.tile-placed')).toHaveCount(0);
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

test('beginning with points left asks first', async ({ page }) => {
  await openSetup(page, 1);
  for (let click = 0; click < 3; click++) await button(page, 'Ajouter un point en Vie').click();
  await button(page, 'Commencer').click();
  await expect(page.getByRole('dialog', { name: '2 points à placer' })).toBeVisible();
  await expectGoodScreen(page);
  await button(page, 'Les placer').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);

  await button(page, 'Ajouter un point en Vie').click();
  await button(page, 'Commencer').click();
  await expect(page.getByRole('dialog', { name: '1 point à placer' })).toBeVisible();
  await page.keyboard.press('Escape');

  await button(page, 'Ajouter un point en Force').click();
  await button(page, 'Commencer').click();
  await expect(page.getByRole('heading', { name: 'Le tribut' })).toBeVisible();
});

test('every difficulty can be chosen, and the setup is what the duel uses', async ({ page }) => {
  await openSetup(page, 6);
  await button(page, 'Ajouter un point en Vie').click();
  await button(page, 'Facile').click();
  await expect(button(page, 'Facile')).toHaveAttribute('aria-pressed', 'true');
  await leaveSetup(page);
  await jump(page, 'gate');
  await button(page, 'Attacher le fil').click();
  await button(page, 'Éteindre la torche').click();
  await button(page, 'Combattre').click();
  await expect(page.locator('.life.hero .health')).toHaveText('230');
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
  await expect(tile(page, 'Divin').locator('output')).toHaveText('145');

  await button(page, 'Choisir un objet').click();
  await expect(sheet).toContainText('145 → 190');
  await button(page, 'Prendre').click();
  await expect(sheet).toHaveCount(0);
  await expect(tile(page, 'Divin').locator('output')).toHaveText('190');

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
  await button(page, 'Ajouter un point en Force').click();
  await button(page, 'Ajouter un point en Force').click();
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
  await expect(tile(page, 'Force').locator('.tile-placed')).toHaveText('2');
  await expect(button(page, 'Couronne d’Ariane')).toHaveCount(0);
  await expect(button(page, 'Moly')).toBeVisible();
});
