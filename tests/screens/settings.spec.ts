import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { begin, expect, expectGoodScreen, openSetup, test, toTales } from './helpers.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });
const toggle = (page: Page, name: string) => page.getByRole('switch', { name });

test('settings are kept, and change the game at once', async ({ page }) => {
  await page.goto('/?niveau=3');
  await button(page, 'Réglages').click();
  await expect(page.getByRole('dialog', { name: 'Réglages' })).toBeVisible();
  await expect(page.getByRole('switch')).toHaveCount(2);
  await expectGoodScreen(page);

  await toggle(page, 'Réduire les animations').click();
  await button(page, 'Grande').click();
  await expectGoodScreen(page);
  await page.reload();
  await expect(page.locator('html')).toHaveClass('calm');
  await expect(page.locator('html')).toHaveCSS('font-size', '19px');
  await button(page, 'Réglages').click();
  await expect(toggle(page, 'Réduire les animations')).toBeChecked();
  await expect(toggle(page, 'Contes sensibles')).toBeChecked();
  await button(page, 'Fermer').click();
  await expect(button(page, 'Entrer')).toBeVisible();
});

test('a save of another version is set aside, and the game starts again', async ({ page }) => {
  await page.goto('/');
  const old = readFileSync('tests/save/version-7.json', 'utf8');
  await page.evaluate((save) => localStorage.setItem('lorekeeper', save), old);
  await page.reload();
  await expect(page.getByRole('dialog', { name: 'Sauvegarde illisible' })).toBeVisible();
  await button(page, 'Continuer').click();
  await expect(button(page, 'Oui, tout afficher')).toBeVisible();
  expect(await page.evaluate(() => Object.values({ ...localStorage }))).toContain(old);
});

test('a lent player of another version is lent again', async ({ page }) => {
  await page.goto('/?niveau=6');
  const old = readFileSync('tests/save/version-1.json', 'utf8');
  await page.evaluate((save) => localStorage.setItem('lorekeeper-trial-6', save), old);
  await page.reload();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await toTales(page);
  await expect(button(page, /^Jouer/).first()).toBeVisible();
});

test('erasing asks first, and the safe answer changes nothing', async ({ page }) => {
  await page.goto('/?niveau=6');
  await toTales(page);
  await button(page, 'Réglages').click();
  await button(page, 'Effacer ma progression').click();
  await expect(page.getByText('C’est définitif')).toBeVisible();
  await button(page, 'Garder ma progression').click();
  await button(page, 'Fermer').click();
  await expect(button(page, /^Cartes 3\//)).toBeVisible();

  await button(page, 'Réglages').click();
  await button(page, 'Effacer ma progression').click();
  await button(page, 'Tout effacer').click();
  await expect(toggle(page, 'Contes sensibles')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Lorekeeper' })).toBeVisible();
});

test('the guide explains the stats, the duel and the symbols', async ({ page }) => {
  await openSetup(page, 1);
  await button(page, 'Comment jouer').click();
  await expect(page.getByText('Les attaques font plus de dégâts')).toBeVisible();
  await expectGoodScreen(page);
  await button(page, 'Duel').click();
  await expect(page.getByText('Pleine, c’est au héros d’agir')).toBeVisible();
  await expectGoodScreen(page);
  await button(page, 'Symboles').click();
  await expect(page.getByText('Un : Facile. Deux : Moyen. Trois : Difficile')).toBeVisible();
  await expectGoodScreen(page);
  await page.keyboard.press('Escape');
  await expect(button(page, 'Commencer')).toBeVisible();
});

test('a duel waits behind the settings and the guide', async ({ page }) => {
  await begin(page, 1, 'duel-minotaur');
  await page.getByText('À toi, Thésée').waitFor();
  await button(page, 'Attaquer').click();
  await expect(page.locator('.effect')).toHaveCount(0);
  await button(page, 'Pause').click();
  await button(page, 'Réglages').click();
  await page.locator('.settings').getByRole('button', { name: 'Comment jouer' }).click();
  await expect(page.getByText('Les attaques font plus de dégâts')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Réglages' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Pause' })).toBeVisible();
  await page.getByRole('dialog').getByRole('button', { name: 'Comment jouer' }).click();
  await expect(page.getByText('Pleine, c’est au héros d’agir')).toBeVisible();
  const bars = () =>
    page
      .locator('.energy i')
      .evaluateAll((all) => all.map((bar) => getComputedStyle(bar).transform));
  const before = await bars();
  await page.waitForTimeout(500);
  expect(await bars()).toEqual(before);
  await page.keyboard.press('Escape');
  await button(page, 'Reprendre').click();
  await expect.poll(bars).not.toEqual(before);
});

test('scenes already read can be skipped, up to the next choice', async ({ page }) => {
  await begin(page, 1, 'pilot-talks');
  const skip = button(page, /^Passer/);
  await expect(skip).toHaveCount(0);
  await page.evaluate(() => {
    const key = 'lorekeeper-trial-1';
    const save = JSON.parse(localStorage.getItem(key) ?? '');
    const [tale = ''] = Object.keys(save.runs);
    save.read[tale] = ['pilot-talks', 'knossos', 'taurus'];
    localStorage.setItem(key, JSON.stringify(save));
  });
  await page.reload();
  await toTales(page);
  await button(page, 'Reprendre').click();
  await expect(skip).toBeVisible();
  await expectGoodScreen(page);
  await skip.click();
  await expect(page.locator('.choice')).toHaveCount(2);
});

test('an unreadable save is told, and kept aside', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('lorekeeper', '{broken'));
  await page.reload();
  await expect(page.getByRole('dialog', { name: 'Sauvegarde illisible' })).toBeVisible();
  const kept = await page.evaluate(() => Object.values({ ...localStorage }));
  expect(kept).toContain('{broken');
});

test('the largest text fits every screen', async ({ page }) => {
  await begin(page, 6, 'duel-minotaur');
  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem('lorekeeper-trial-6') ?? '');
    save.settings.text = 'large';
    localStorage.setItem('lorekeeper-trial-6', JSON.stringify(save));
  });
  await page.reload();
  await expectGoodScreen(page);
  await button(page, 'Entrer').click();
  await expectGoodScreen(page);
  await button(page, 'Collection').click();
  await expectGoodScreen(page);
  await button(page, 'Grèce').click();
  await page.getByRole('button', { name: 'Contes', exact: true }).click();
  await expectGoodScreen(page);
  await button(page, 'Reprendre').click();
  await page.getByText('À toi, Thésée').waitFor();
  for (const action of ['Attaquer', 'Ruser', 'Se protéger', 'Coup pour coup'])
    await expect(button(page, action)).toBeInViewport({ ratio: 1 });
  await expectGoodScreen(page);
});
