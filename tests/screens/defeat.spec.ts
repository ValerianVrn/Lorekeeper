import type { Page } from '@playwright/test';
import {
  acted,
  begin,
  expect,
  expectGoodScreen,
  heroTurn,
  leaveSetup,
  poster,
  speedUp,
  test,
} from './helpers.ts';

const press = (page: Page, name: string) => page.getByRole('button', { name }).click();

async function toDuel(page: Page) {
  await press(page, 'Attacher le fil');
  // The hero acts first: his health is still whole at his first turn
  await press(page, 'Éteindre la torche');
  await press(page, 'Combattre');
  await heroTurn(page);
}

// Several duels in a row: Safari's engine draws slowly on the machines of the check
test.slow();

/** Attacks without a guard, but stops before winning */
async function lose(page: Page) {
  const fallen = page.getByRole('heading', { name: 'Tu tombes' });
  const trick = page.getByRole('button', { name: 'Ruser' });
  for (let turn = 0; turn < 80; turn++) {
    await fallen.or(page.getByText('À toi, Thésée')).waitFor();
    if (await fallen.isVisible()) break;
    const left = Number(await page.locator('.life.opponent .health').innerText());
    const ready = (await trick.getAttribute('aria-disabled')) === 'false';
    await press(page, left > 150 ? 'Attaquer' : ready ? 'Ruser' : 'Se protéger');
    await acted(page, fallen);
  }
  await expect(fallen).toBeFocused();
}

/** At the start of a duel, before any blow */
const expectFullHealth = (page: Page, health: number) =>
  expect(page.locator('.life.hero .health')).toHaveText(String(health));

const choices = (page: Page) => page.locator('.poster-low button');

test('in Easy, a defeat leaves every way open, with a little more health', async ({ page }) => {
  await speedUp(page);
  await begin(page, 1);
  await toDuel(page);
  await expectFullHealth(page, 165);
  await lose(page);
  await expect(choices(page)).toHaveText([/Reprendre/, /Changer/, /dernier choix/]);
  await expectGoodScreen(page);

  await press(page, 'Reprendre le duel');
  await expectFullHealth(page, 182);
  await lose(page);
  await press(page, 'Revenir au dernier choix');
  await expect(page.getByRole('heading', { name: 'Dans le Labyrinthe' })).toBeFocused();
});

test('in Easy, the setup can change after a defeat, but not the difficulty', async ({ page }) => {
  await speedUp(page);
  await begin(page, 1);
  await toDuel(page);
  await lose(page);
  await press(page, 'Changer la préparation');
  await expect(page.getByRole('button', { name: /^Moyen/ })).toBeDisabled();
  // The run keeps its stars: none can be lit before it ends
  await expect(page.locator('.map-button')).toHaveCount(0);
  await leaveSetup(page, 'Reprendre le duel');
  await expectFullHealth(page, 182);
});

test('in Medium, the duel starts again as it was, or the tale does', async ({ page }) => {
  await speedUp(page);
  await begin(page, 6);
  await toDuel(page);
  await lose(page);
  await expect(choices(page)).toHaveText([/Reprendre/, /Recommencer/]);
  await press(page, 'Reprendre le duel');
  await expectFullHealth(page, 255);
  await lose(page);
  await press(page, 'Recommencer le conte');
  await expect(page.getByRole('button', { name: 'Commencer' })).toBeVisible();
});

test('in Hard, the tale starts again', async ({ page }) => {
  await speedUp(page);
  await begin(page, 11);
  await toDuel(page);
  await lose(page);
  await expect(choices(page)).toHaveText([/Recommencer/]);
  await expectGoodScreen(page);
  await press(page, 'Quitter');
  // The run has ended: even closing the game would not bring it back
  await expect(poster(page).getByRole('button', { name: 'Jouer' })).toBeVisible();
});
