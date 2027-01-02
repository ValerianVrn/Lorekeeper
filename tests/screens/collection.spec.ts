import type { Page } from '@playwright/test';
import { begin, expect, expectGoodScreen, poster, test, toTales } from './helpers.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });

test('cards by kind: a won one opens, a missing one says how to win it', async ({ page }) => {
  await page.goto('/?niveau=6');
  await button(page, 'Entrer').click();
  await button(page, 'Collection').click();
  await expect(page.getByRole('heading', { name: 'Collection' })).toBeFocused();
  // The totals that the first page used to show
  await expect(button(page, /^Cartes 3\//)).toBeVisible();
  await expect(page.getByText('Contes terminés 2/49')).toBeVisible();
  await expect(page.locator('.card')).toHaveCount(19);
  await expect(page.locator('.card.missing')).toHaveCount(16);
  await expectGoodScreen(page);
  for (const [index, text] of [
    [1, 'Elle dépend d’un choix'],
    [13, 'Terminer le conte en Difficile'],
    [15, 'Terminer tous les contes du cycle'],
  ] as const) {
    await page.locator('.card.missing').nth(index).click();
    await expect(page.locator('.asked')).toContainText(text);
  }
  await expectGoodScreen(page);

  await button(page, 'Dionysos').click();
  await expect(page.getByRole('heading', { name: 'Carte de Moyen' })).toBeFocused();
  await expect(page.getByText('D’après')).toContainText('Apollodore');
  await expectGoodScreen(page);
  await button(page, 'Revenir à la collection').click();
  await button(page, 'Grèce').click();
  await expect(page.getByRole('heading', { name: 'Grèce' })).toBeFocused();
  await expect(button(page, 'Contes')).toBeVisible();
});

test('items: what is owned, and where the others are won', async ({ page }) => {
  await page.goto('/?niveau=6');
  await toTales(page);
  await button(page, /^Cartes 3\//).click();
  // Two items, and two weapons
  await button(page, /^Objets 4\//).click();
  await expect(page.locator('.thing.arm')).toHaveText([
    'Épée d’Égée',
    /^Massue de Périphétès.*Traverse la garde.*Lente$/,
  ]);
  await expect(page.locator('.thing.none').filter({ hasText: 'Méduse' })).toHaveCount(4);
  await expect(page.locator('.thing').filter({ hasText: 'Moly' })).toContainText('×2');
  await expect(page.locator('.thing').filter({ hasText: 'Couronne d’Ariane' })).toContainText(
    'Rare',
  );
  await expect(page.locator('.thing.none').filter({ hasText: 'Le Minotaure' })).toContainText(
    'Difficile',
  );
  await expectGoodScreen(page);
  await button(page, 'Grèce').click();
  await expect(poster(page).getByRole('button', { name: 'Jouer' })).toBeVisible();
});

test('a card can be read from the rewards', async ({ page }) => {
  await begin(page, 1, 'end');
  await button(page, 'Continuer').click();
  await button(page, 'Le Minotaure').click();
  await expect(page.getByRole('heading', { name: 'Carte d’histoire' })).toBeVisible();
  await button(page, 'Retour').click();
  await expect(page.getByText('+600 XP')).toBeVisible();
});
