// The market of a mythology: what wins put on sale, and the consumables
import type { Page } from '@playwright/test';
import { begin, expect, expectGoodScreen, test } from './helpers.ts';

test.use({ player: 'game' });
const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });
const row = (page: Page, name: string) => page.locator('.stall li').filter({ hasText: name });
const purse = (page: Page) => page.locator('.purse');

/** The market, with these parts of what the player has in Greece changed */
async function visit(page: Page, level: number, greek: object = {}, more: object = {}) {
  await page.goto('/?niveau=12');
  await button(page, 'Entrer').click();
  // Opening it once keeps the lent player
  await button(page, /^Marché/).click();
  await expect(page.locator('.keeper')).toBeVisible();
  await button(page, /^Acheter : Moly/).click();
  await page.evaluate(
    ([level, greek, more]) => {
      const key = 'lorekeeper-trial-12';
      const save = JSON.parse(localStorage.getItem(key) ?? '');
      Object.assign(save.worlds.greek, { level, bronze: 100, consumables: {} }, greek);
      localStorage.setItem(key, JSON.stringify({ ...save, ...(more as object) }));
    },
    [level, greek, more] as const,
  );
  await page.reload();
  await button(page, 'Entrer').click();
}
const enter = async (page: Page) => {
  await button(page, /^Marché/).click();
  await expect(page.getByRole('heading', { name: 'Marché d’Hermès' })).toBeFocused();
};

test('a win in Medium puts its item on sale, and the sign of the market says so', async ({
  page,
}) => {
  await begin(page, 1, 'end', 'La route d’Athènes');
  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem('lorekeeper-trial-1') ?? '');
    save.wins = { 'road-to-athens': { easy: 1 } };
    save.runs['road-to-athens'].preparation.difficulty = 'medium';
    localStorage.setItem('lorekeeper-trial-1', JSON.stringify(save));
  });
  await page.reload();
  await button(page, 'Entrer').click();
  await button(page, /^Reprendre/).click();
  await button(page, 'Continuer').click();
  await expect(page.locator('.reason.bronze')).toHaveText(/Bronze\s*\+60/);
  await expect(page.locator('.won-tile.sold')).toHaveText(
    /Nouveau au marché.*Bassine de Sciron.*Ruse.*30/,
  );
  await expectGoodScreen(page);
  await button(page, 'Continuer').click();
  await button(page, 'Grèce').click();
  await expect(button(page, /^Marché/)).toHaveText('MarchéNouveau');
  await expectGoodScreen(page);
  await enter(page);
  await expect(row(page, 'Bassine de Sciron')).toContainText('Nouveau');
  await expect(row(page, 'La route d’Athènes')).toHaveText(/Difficile$/);
  await button(page, 'Retour').click();
  await expect(button(page, /^Marché/)).toHaveText('Marché');
});

test('an item is bought once, a consumable up to five, and what is too dear is closed', async ({
  page,
}) => {
  await visit(page, 12, { consumables: { moly: 4 } });
  await enter(page);
  await expect(purse(page)).toHaveText(/100$/);
  await expect(page.locator('.stall .rarity')).toHaveCount(6);
  await expectGoodScreen(page);
  await button(page, 'Acheter : Casque d’Hadès').click();
  await expect(purse(page)).toHaveText(/70$/);
  await expect(row(page, 'Casque d’Hadès')).toHaveCount(0);
  await expect(page.getByRole('status')).toHaveText('Acheté : Casque d’Hadès');
  await button(page, 'Acheter : Moly').click();
  await expect(row(page, 'Moly')).toHaveText(/5.*Complet$/);
  await expect(button(page, 'Acheter : Moly')).toHaveCount(0);
  await button(page, 'Acheter : Ambroisie').click();
  await expect(purse(page)).toHaveText(/30$/);
  const dear = button(page, 'Acheter : Pin de Sinis');
  await expect(dear).toBeDisabled();
  await expect(row(page, 'Pin de Sinis').locator('.price')).toHaveClass(/short/);
  await expect(button(page, 'Acheter : Bassine de Sciron')).toBeEnabled();
  await expectGoodScreen(page);
  // It is there for the next tale
  await button(page, 'Retour').click();
  await button(page, 'Collection').click();
  await button(page, /^Objets/).click();
  await expect(page.locator('.thing.rarity').filter({ hasText: 'Casque d’Hadès' })).toBeVisible();
  await expect(page.locator('.thing.none').filter({ hasText: 'Pin de Sinis' })).toContainText(
    'Au marché',
  );
  await expectGoodScreen(page);
});

test('what no win has put on sale says where to win it, with no bronze at all', async ({
  page,
}) => {
  await visit(page, 2, { bronze: 0 }, { wins: { 'road-to-athens': { easy: 1 } } });
  await enter(page);
  await expect(page.locator('.stall .closed')).toHaveCount(6);
  await expect(page.locator('.stall .closed').last()).toHaveText('MéduseDifficile');
  for (const name of ['Ambroisie', 'Vin de Maron', 'Moly'])
    await expect(button(page, `Acheter : ${name}`)).toBeDisabled();
  await expectGoodScreen(page);
});

test('in large text, with everything on sale, nothing is cut', async ({ page }) => {
  await visit(page, 30, { bronze: 12_345 });
  await page.evaluate(() => {
    document.documentElement.dataset.text = 'large';
  });
  await enter(page);
  const cut = await page
    .locator('.stall :is(b, small, button, .price, .goods-words)')
    .evaluateAll(
      (all) =>
        all.filter((one) => one.scrollWidth > one.clientWidth + 1 && one.clientWidth > 1).length,
    );
  expect(cut).toBe(0);
  await expectGoodScreen(page);
});
