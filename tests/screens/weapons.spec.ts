// The weapon: won with a tale, carried by every hero, and shown by what it does in a duel
import type { Page } from '@playwright/test';
import {
  acted,
  begin,
  expect,
  expectGoodScreen,
  heroTurn,
  openSetup,
  speedUp,
  test,
} from './helpers.ts';

const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });
const arm = (page: Page) => page.locator('.gear.arm');
const list = (page: Page) => page.getByRole('dialog', { name: 'Choisir une arme' });

test('a tale finished for the first time gives its weapon, which the next setup calls new', async ({
  page,
}) => {
  await begin(page, 4, 'end', 'Méduse');
  await button(page, 'Continuer').click();
  await expect(page.locator('.new-weapon')).toHaveText(
    /Nouvelle arme\s*Harpè d’adamant.*Achève.*Coups légers/,
  );
  await expectGoodScreen(page);
  await button(page, 'Continuer').click();
  await page
    .locator('.shelf > div:not([inert])')
    .getByRole('button', { name: /^Jouer/ })
    .click();
  // Not carried by itself
  await expect(arm(page)).toContainText('Épée');
  await expect(arm(page)).toContainText('Nouveau');
  await expectGoodScreen(page);
  await arm(page).click();
  const fresh = list(page).getByRole('button', { name: /Harpè/ });
  await expect(fresh).toContainText('Nouveau');
  await expect(list(page).getByRole('button', { name: /Massue/ })).not.toContainText('Nouveau');
  await expectGoodScreen(page);
  await fresh.click();
  await expect(list(page)).toHaveCount(0);
  await expect(arm(page)).toContainText('Harpè');
  await expect(arm(page)).not.toContainText('Nouveau');
});

test('a weapon not won yet is closed, with the name of its tale', async ({ page }) => {
  await openSetup(page, 1);
  await arm(page).click();
  const closed = list(page).locator('.weapon-line.locked');
  await expect(closed).toHaveText(/Harpè d’adamant.*Méduse/);
  await expect(closed.getByRole('button')).toHaveCount(0);
  await expectGoodScreen(page);
});

test('the one chosen stays from a hero to another, and changes before a duel', async ({ page }) => {
  await openSetup(page, 6);
  const power = await page.locator('.setup-mine').innerText();
  await arm(page).click();
  await button(page, /^Massue/).click();
  // Like the techniques, it does not count in the power
  await expect(page.locator('.setup-mine')).toHaveText(power.replace('\n', ' '));
  await begin(page, 6, 'duel-medusa', 'Méduse');
  await heroTurn(page);
  await expect(button(page, /^Avancer/)).toContainText('Lente');
});

test.describe('in the announcement of a duel', () => {
  test.use({ pace: 'real', contextOptions: { reducedMotion: 'reduce' } });

  test('a tap changes it, and « Attaquer » says what the next blow does', async ({ page }) => {
    await begin(page, 6, 'duel-procrustes', 'La route d’Athènes');
    await expect(button(page, 'Arme : Épée d’Égée')).toBeVisible();
    await button(page, 'Arme : Épée d’Égée').click();
    await button(page, /^Massue/).click();
    await expect(button(page, 'Arme : Massue de Périphétès')).toHaveText('Massue');
    await expectGoodScreen(page);
    await button(page, 'Combattre').click();
    await heroTurn(page);
    await expect(button(page, /^Attaquer/)).toHaveText(/Attaquer\s*Lente/);
    await expectGoodScreen(page);
  });
});

test('a blow through a guard says so, over the opponent', async ({ page }) => {
  await speedUp(page, 20);
  await openSetup(page, 6);
  await arm(page).click();
  await button(page, /^Massue/).click();
  await begin(page, 6, 'duel-procrustes', 'La route d’Athènes');
  const attack = button(page, /^Attaquer/);
  const over = page.locator('.duel-panel.won').or(page.getByRole('heading', { name: 'Tu tombes' }));
  for (let turn = 0; turn < 60; turn++) {
    await over.or(page.locator('.duel.choosing')).first().waitFor();
    if (await over.count()) break;
    if ((await attack.innerText()).includes('Traverse la garde')) {
      await expectGoodScreen(page);
      await attack.click();
      await expect(page.locator('.effect text', { hasText: 'Traverse la garde' })).toHaveCount(1);
      return;
    }
    await button(page, 'Se protéger').click();
    await acted(page, over);
  }
  throw new Error('He never took his guard');
});
