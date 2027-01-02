// The forge of a mythology: one weapon, its three steps, and one effect or the other
import type { Page } from '@playwright/test';
import { begin, expect, expectGoodScreen, heroTurn, jump, test } from './helpers.ts';

test.use({ player: 'game' });
const button = (page: Page, name: string | RegExp) =>
  page.getByRole('button', { name, exact: typeof name === 'string' });
const step = (page: Page, place: number) => page.locator('.forge-steps button').nth(place);
const card = (page: Page, name: string) => page.locator('.effect-card').filter({ hasText: name });
const purse = (page: Page) => page.locator('.purse');

/** The forge, with these parts of what the player has in Greece changed */
async function visit(page: Page, greek: object, more: object = {}) {
  await page.goto('/?niveau=12');
  await button(page, 'Entrer').click();
  // Buying something keeps the lent player
  await button(page, /^Marché/).click();
  await button(page, /^Acheter : Moly/).click();
  await page.evaluate(
    ([greek, more]) => {
      const key = 'lorekeeper-trial-12';
      const save = JSON.parse(localStorage.getItem(key) ?? '');
      Object.assign(save.worlds.greek, { weapon: 'aegeus-sword', forged: {} }, greek);
      localStorage.setItem(key, JSON.stringify({ ...save, ...more }));
    },
    [greek, more] as const,
  );
  await page.reload();
  await button(page, 'Entrer').click();
  await button(page, /^Forge/).click();
  await expect(page.getByRole('heading', { name: 'Épée d’Égée' })).toBeFocused();
}

/** Nothing of the screen is cut, and everything holds without scrolling */
async function expectWhole(page: Page) {
  const wrong = await page
    .locator('.keeper :is(h1, h2, b, small, strong, .price, .button)')
    .evaluateAll((all) =>
      all
        .filter((one) => {
          const { bottom, right, left } = one.getBoundingClientRect();
          const cut = one.scrollWidth > one.clientWidth + 1 && one.clientWidth > 1;
          return cut || bottom > innerHeight + 1 || right > innerWidth + 1 || left < -1;
        })
        .map((one) => one.textContent),
    );
  expect(wrong).toEqual([]);
  await expectGoodScreen(page);
}

test('an improvement is forged, one effect is chosen, and it is there in the next duel', async ({
  page,
}) => {
  await visit(page, { bronze: 430 });
  await expect(page.locator('.forge-steps li')).toHaveText([/120$/, /300$/, /600$/]);
  for (const name of ['Riposte', 'Ouverture']) await expect(card(page, name)).toBeDisabled();
  await expectWhole(page);
  await button(page, 'Forger').click();
  await expect(purse(page)).toHaveText(/310$/);
  await expect(page.getByText('1 effet au choix')).toBeVisible();
  // Nothing is chosen for the player
  await expect(page.locator('.effect-card[aria-pressed="true"]')).toHaveCount(0);
  await expect(card(page, 'Riposte')).toBeFocused();
  await expectWhole(page);
  await card(page, 'Riposte').click();
  await expect(card(page, 'Riposte')).toHaveAttribute('aria-pressed', 'true');
  // Changing is free
  await card(page, 'Ouverture').click();
  await expect(card(page, 'Ouverture')).toHaveAttribute('aria-pressed', 'true');
  await expect(card(page, 'Riposte')).toHaveAttribute('aria-pressed', 'false');
  await expect(purse(page)).toHaveText(/310$/);
  await button(page, 'Amélioration suivante').click();
  await expect(step(page, 1)).toHaveAttribute('aria-current', 'step');
  await expect(button(page, 'Forger')).toBeEnabled();
  await button(page, 'Forger').click();
  await card(page, 'Élan').click();
  // The third one is too dear
  await button(page, 'Amélioration suivante').click();
  await expect(button(page, 'Forger')).toBeDisabled();
  await expect(page.locator('.forge-steps .price').last()).toHaveClass(/short/);
  await expectWhole(page);

  await button(page, 'Retour').click();
  await button(page, 'Contes').click();
  await page
    .getByRole('button', { name: /^(Jouer|Rejouer)/ })
    .first()
    .click();
  await expect(page.locator('.gear.arm')).toContainText('Épée');
  await expect(page.locator('.gear.arm .forged svg')).toHaveCount(2);
  await expectGoodScreen(page);
});

test('a later step is closed, a weapon not won names its tale', async ({ page }) => {
  await visit(page, { bronze: 2000 }, { wins: { medusa: { easy: 1 } } });
  await step(page, 2).click();
  await expect(button(page, 'Forger')).toBeDisabled();
  await expect(card(page, 'Estocade')).toBeDisabled();
  await expectWhole(page);
  await button(page, 'Arme suivante').click();
  await expect(page.locator('.forge-closed')).toHaveText(/Conte\s:\sLa route d’Athènes/);
  await expect(button(page, 'Forger')).toHaveCount(0);
  await expectWhole(page);
});

test('a finished weapon, in large text, holds in the screen', async ({ page }) => {
  const forged = { 'aegeus-sword': ['riposte', 'surge', 'thrust'] };
  await visit(page, { bronze: 12_345, forged });
  await page.evaluate(() => {
    document.documentElement.dataset.text = 'large';
  });
  await expect(page.getByText('Arme achevée')).toBeVisible();
  await expect(page.locator('.forge-steps .price')).toHaveCount(0);
  await expectWhole(page);
  // One already made opens again
  await step(page, 0).click();
  await expect(card(page, 'Riposte')).toHaveAttribute('aria-pressed', 'true');
  await expectWhole(page);
});

test.describe('the blows of the hammer', () => {
  test.use({ pace: 'real' });
  const moving = (page: Page) =>
    page.evaluate(
      () =>
        document
          .getAnimations()
          .filter(
            ({ effect, playState }) =>
              playState === 'running' && (effect as KeyframeEffect).target?.closest('.keeper'),
          ).length,
    );

  test('three of them, then the cards come alive', async ({ page }) => {
    await visit(page, { bronze: 500 });
    await button(page, 'Forger').click();
    expect(await moving(page)).toBeGreaterThan(0);
    await expect(card(page, 'Riposte')).toBeDisabled();
    await expect(card(page, 'Riposte')).toBeEnabled();
  });

  test('with reduced motion nothing moves, and the cards are there at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await visit(page, { bronze: 500 });
    expect(await moving(page)).toBe(0);
    await button(page, 'Forger').click();
    await expect(card(page, 'Riposte')).toBeEnabled({ timeout: 500 });
    expect(await moving(page)).toBe(0);
  });
});

test('« Attaquer » shows what the next blow does, with the icon of the effect', async ({
  page,
}) => {
  await begin(page, 6, 'duel-procrustes', 'La route d’Athènes');
  await page.evaluate(() => {
    const key = 'lorekeeper-trial-6';
    const save = JSON.parse(localStorage.getItem(key) ?? '');
    save.worlds.greek.weapon = 'aegeus-sword';
    const forged = { 'aegeus-sword': ['opening', 'surge', 'thrust'] };
    save.runs['road-to-athens'].preparation.forged = forged;
    localStorage.setItem(key, JSON.stringify(save));
  });
  await jump(page, 'duel-procrustes');
  await heroTurn(page);
  await expect(button(page, /^Attaquer/)).toContainText('Ouverture');
  await expectGoodScreen(page);
});
