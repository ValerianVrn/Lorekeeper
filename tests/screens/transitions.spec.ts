// The pace of the story: black screens, crossfades and words. Every other test plays it faster
import type { Locator, Page } from '@playwright/test';
import { begin, expect, expectGoodScreen, heroTurn, jump, openSetup, test } from './helpers.ts';

test.use({ pace: 'real' });

const curtain = (page: Page) => page.locator('.curtain');
const button = (page: Page, name: string) => page.getByRole('button', { name });
/** Somewhere without a button */
const tap = (page: Page) =>
  page.locator('body').click({ position: { x: 40, y: 130 }, force: true });
/** Taps, or presses Enter, until something shows: a new screen listens once it is drawn */
const skipTo = (page: Page, shown: Locator, how: 'tap' | 'Enter' = 'tap') =>
  expect(async () => {
    if (how === 'tap') await tap(page);
    else await page.keyboard.press(how);
    await expect(shown).toBeVisible({ timeout: 300 });
  }).toPass({ timeout: 3000 });
/** Words that can already be read */
const said = (page: Page) =>
  page
    .locator('.scene .word')
    .evaluateAll(
      (all) => all.filter((word) => Number(getComputedStyle(word).opacity) > 0.9).length,
    );

test('a new place shows its name on black, then its words one by one, then the button', async ({
  page,
}) => {
  await openSetup(page, 1);
  await button(page, 'Commencer').click();
  await button(page, 'Commencer quand même').click();
  await expect(curtain(page).getByRole('heading', { name: 'Athènes' })).toBeFocused();
  await expect(curtain(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Le tribut' })).toBeFocused();
  // A screen reader has the whole text at once
  await expect(page.locator('.scene .words p').last()).toContainText('« Je pars avec eux. »');
  await expect(button(page, 'Continuer')).toBeHidden();
  const height = () =>
    page.locator('.scene .words p').evaluateAll((all) => all.map((one) => one.clientHeight));
  const [early, room] = [await said(page), await height()];
  await page.waitForTimeout(700);
  const later = await said(page);
  expect(later).toBeGreaterThan(early);
  expect(later).toBeLessThan(await page.locator('.scene .word').count());
  // A tap shows the rest, and nothing has moved
  await skipTo(page, button(page, 'Continuer'));
  expect(await said(page)).toBe(await page.locator('.scene .word').count());
  expect(await height()).toEqual(room);
  await expectGoodScreen(page);
});

test('the link between two scenes is told word by word, and waits for a tap', async ({ page }) => {
  await begin(page, 1, 'knossos');
  await expect(curtain(page).getByRole('heading', { name: 'Cnossos' })).toBeFocused();
  await expect(curtain(page)).toContainText('au palais du roi Minos');
  const goOn = curtain(page).getByRole('button', { name: 'Continuer' });
  await expect(goOn).toBeHidden();
  // Once the first words are there, one tap shows them all
  await page.waitForTimeout(1200);
  await tap(page);
  await expect(goOn).toBeVisible({ timeout: 1000 });
  await expectGoodScreen(page);
  // Longer than a name alone would last
  await page.waitForTimeout(2500);
  await expect(goOn).toBeVisible();
  await tap(page);
  await expect(curtain(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Les jeux de Cnossos' })).toBeFocused();

  // The keyboard goes past the link and the words too
  await jump(page, 'naxos');
  await expect(curtain(page)).toBeVisible();
  await skipTo(page, button(page, 'Défier Dionysos'), 'Enter');
});

test('in the same place, the picture stays, the answer stays lit, and the figures change', async ({
  page,
}) => {
  await begin(page, 1, 'taurus');
  await skipTo(page, button(page, 'Demander à Minos'));
  const place = await page.locator('.picture > :first-child').elementHandle();
  const answer = button(page, 'Demander à Minos');
  // The other figures leave while these come, for less than a second
  await page.evaluate(() => {
    new MutationObserver(() => {
      if (document.querySelector('.entering')) document.documentElement.dataset.faded = 'yes';
    }).observe(document.body, { subtree: true, childList: true, attributes: true });
  });
  await answer.click();
  await expect(answer).toHaveClass(/lit/);
  await expect(button(page, 'Répondre à Taurus')).toHaveClass(/unlit/);
  await expect(page.locator('html')).toHaveAttribute('data-faded', 'yes');
  await expect(page.getByRole('heading', { name: 'Le silence du roi' })).toBeFocused();
  await expect(page.locator('.entering, .leaving')).toHaveCount(0);
  expect(await place?.evaluate((drawing) => drawing.isConnected)).toBe(true);
  await expect(page.locator('.picture .entering, .picture > g > .rush')).toHaveCount(0);
});

test('a pause just after an answer holds the story, and keeps the answer', async ({ page }) => {
  await begin(page, 1, 'gate');
  await skipTo(page, button(page, 'Attacher le fil'));
  await button(page, 'Attacher le fil').click();
  await button(page, 'Pause').click();
  const sheet = page.getByRole('dialog', { name: 'Pause' });
  await page.waitForTimeout(1500);
  await expect(sheet).toBeVisible();
  await expect(page.locator('.scene h1')).toHaveText('Le seuil');
  await button(page, 'Quitter le conte').click();
  await expect(button(page, 'Reprendre')).toContainText('Dans le Labyrinthe');
});

test('a duel is announced with both names, and time waits', async ({ page }) => {
  await begin(page, 1, 'crowd-quiet');
  await skipTo(page, button(page, 'Combattre'));
  await button(page, 'Combattre').click();
  const names = curtain(page).getByRole('heading', { name: /Thésée\s*Taurus/ });
  await expect(names).toBeVisible();
  await expect(curtain(page)).toContainText('jamais vaincu à la lutte');
  await expect(page.locator('.duel')).toBeAttached();
  const energy = () =>
    page
      .locator('.energy i')
      .evaluateAll((all) => all.map((bar) => getComputedStyle(bar).transform));
  const before = await energy();
  await page.waitForTimeout(400);
  if (await curtain(page).count()) expect(await energy()).toEqual(before);
  await expect(curtain(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Taurus' })).toBeFocused();
  await heroTurn(page);
});

test('a scene already read shows its text at once', async ({ page }) => {
  await begin(page, 1, 'tribute');
  await skipTo(page, page.locator('.scene').getByRole('button', { name: 'Continuer' }));
  await button(page, 'Continuer').click();
  await expect(page.getByRole('heading', { name: 'La promesse' })).toBeFocused();
  await jump(page, 'tribute');
  await expect(curtain(page)).toHaveCount(0);
  await expect(button(page, 'Continuer')).toBeVisible({ timeout: 2000 });
  await expect(page.locator('.scene .word')).toHaveCount(0);
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('everything is shown at once, but a new place still says its name', async ({ page }) => {
    await begin(page, 1, 'knossos');
    await expect(curtain(page).getByRole('heading', { name: 'Cnossos' })).toBeVisible();
    await curtain(page).getByRole('button', { name: 'Continuer' }).click({ timeout: 2000 });
    await expect(curtain(page)).toHaveCount(0);
    await expect(button(page, 'Continuer')).toBeVisible({ timeout: 2000 });
    await button(page, 'Continuer').click();
    await expect(button(page, 'Demander à Minos')).toBeVisible({ timeout: 2000 });
    await button(page, 'Demander à Minos').click();
    await expect(button(page, 'Combattre')).toBeVisible({ timeout: 2000 });
  });
});
