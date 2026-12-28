import type { Page } from '@playwright/test';
import { expect, expectGoodScreen, leaveSetup, test } from './helpers.ts';

const button = (page: Page, name: string) => page.getByRole('button', { name });
const tile = (page: Page, name: string) => page.locator('.tile').filter({ hasText: name });
const pointsLeft = (page: Page, points: number) =>
  expect(page.getByText(`Points à placer : ${points}`, { exact: true })).toBeAttached();

async function openSetup(page: Page, level: number) {
  await page.goto('/');
  await button(page, `Niveau ${level}`).click();
}

test('points are placed on tiles, which say what they change, and taken back', async ({ page }) => {
  await openSetup(page, 4);
  await expect(page.getByRole('heading', { name: 'Thésée' })).toBeFocused();
  await pointsLeft(page, 20);
  await expect(button(page, 'Moyen')).toHaveAttribute('aria-pressed', 'true');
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

test('the « i » describes every stat, without numbers', async ({ page }) => {
  await openSetup(page, 4);
  const info = button(page, 'Les caractéristiques');
  await info.click();
  const help = page.locator('.stat-help');
  await expect(help.locator('dt')).toHaveCount(6);
  await expect(help).toContainText('Plus elle est haute, plus tes coups blessent.');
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
  await expect(page.getByRole('heading', { name: 'Le seuil' })).toBeVisible();
});

test('every difficulty can be chosen, and the setup is what the duel uses', async ({ page }) => {
  await openSetup(page, 6);
  await button(page, 'Ajouter un point en Vie').click();
  await button(page, 'Facile').click();
  await expect(button(page, 'Facile')).toHaveAttribute('aria-pressed', 'true');
  await leaveSetup(page);
  await button(page, 'Attacher le fil').click();
  await button(page, 'Éteindre la torche').click();
  await button(page, 'Combattre').click();
  await expect(page.locator('.life.hero .health')).toHaveText('230');
});
