import type { Page } from '@playwright/test';
import { newSave, newWorld } from '../../src/save/save.ts';
import { expect, expectGoodScreen, play, test, toTales } from './helpers.ts';

const TALE = 'Orphée aux Enfers';
const CHOICES = {
  torch: ['ask-torch', 'sing-again'],
  bitten: ['search-grass', 'hold-hand'],
  cape: ['enter-cold', 'pray'],
  hound: ['play-for-three', 'walk-softly'],
  throne: ['sing-love', 'sing-injustice'],
} as const;
type Clue = keyof typeof CHOICES;
const CLUES = Object.keys(CHOICES) as Clue[];
const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name });
const said = (page: Page) => page.locator('.moment-words');

interface Left {
  /** Where the run was left, with the clues it has used */
  step: string;
  used?: readonly Clue[];
  /** Parts of the save that differ from a new player's */
  save?: object;
  /** And of what they have in Greece */
  greek?: object;
}

/** Someone who left the tale there */
async function resume(page: Page, { step, used = [], save = {}, greek = {} }: Left) {
  const answers = CLUES.map((scene) => ({
    scene,
    choice: CHOICES[scene][used.includes(scene) ? 0 : 1],
  }));
  const kept = {
    ...newSave(),
    worlds: { greek: { ...newWorld(), ...greek } },
    settings: { calm: false, text: 'normal', sensitive: true },
    runs: { orpheus: { run: { step, answers, settled: 0, defeats: 0 } } },
    ...save,
  };
  await page.addInitScript((text) => {
    if (!localStorage.getItem('lorekeeper')) localStorage.setItem('lorekeeper', text);
  }, JSON.stringify(kept));
  await page.goto('/');
  // It is on the second poster
  await toTales(page);
  await button(page, 'Suivant').click();
  await expect(page.getByText(/^2 sur/)).toBeAttached();
  await page.locator('.shelf').getByRole('button', { name: 'Reprendre' }).click();
}
const kept = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem('lorekeeper') ?? '{}'));

/** From the end of the story to its rewards */
async function finish(page: Page, left: Omit<Left, 'step'>) {
  await resume(page, { step: 'end', ...left });
  await expect(page.getByRole('heading', { name: 'Orphée, seul' })).toBeFocused();
  await button(page, 'Continuer').click();
  await expect(page.getByRole('heading', { name: TALE })).toBeFocused();
  await expect(button(page, 'Continuer')).toBeVisible();
}

test('« Jouer » opens the first scene, and only the answer that uses the clue shows the eye', async ({
  page,
}) => {
  await page.goto('/');
  await button(page, 'Oui, tout afficher').click();
  await play(page, 'Jouer', TALE);
  await expect(page.getByRole('heading', { name: 'Le chanteur' })).toBeFocused();
  await button(page, 'Continuer').click();
  await button(page, 'Demander pourquoi la torche fume').click();
  const sign = page.locator('.gain');
  await expect(sign.first()).toHaveText(/\+20 XP/);
  await expect(page.getByRole('heading', { name: 'Un mauvais présage' })).toBeFocused();
  await button(page, 'Continuer').click();
  await expect(page.getByRole('heading', { name: 'Un cri' })).toBeFocused();
  await expect(sign).toHaveCount(0);
  await button(page, 'Lui prendre la main').click();
  await expect(page.getByRole('heading', { name: 'L’ombre' })).toBeFocused();
  await expect(sign).toHaveCount(0);

  // Left there, it is found again, without a difficulty
  await button(page, 'Pause').click();
  await button(page, 'Quitter le conte').click();
  await expect(button(page, /^Reprendre$/)).toBeVisible();
  await button(page, /^Reprendre$/).click();
  await expect(page.getByRole('heading', { name: 'L’ombre' })).toBeFocused();
});

test('the walk back up: a tap starts and stops it, holding and the keyboard work too', async ({
  page,
}) => {
  await resume(page, { step: 'climb' });
  const walk = button(page, 'Avancer');
  await expect(page.locator('.moment h1')).toBeFocused();
  await expect(said(page)).toContainText('Ne te retourne pas');
  await expectGoodScreen(page);
  await expect(button(page, 'Passer')).toHaveCount(0);

  await walk.click();
  await expect(walk).toHaveAttribute('aria-pressed', 'true');
  await expect(said(page)).toContainText('Un pas derrière toi', { timeout: 8000 });
  await walk.click();
  await expect(walk).toHaveAttribute('aria-pressed', 'false');
  await expect(said(page)).toContainText('Tu tends l’oreille');

  // Held, then let go
  await walk.hover();
  await page.mouse.down();
  await page.waitForTimeout(500);
  await expect(walk).toHaveAttribute('aria-pressed', 'true');
  await page.mouse.up();
  await expect(walk).toHaveAttribute('aria-pressed', 'false');

  // The same with the keyboard, and a pause makes him wait
  await walk.focus();
  await page.keyboard.press('Enter');
  await expect(walk).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press(' ');
  await expect(walk).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.down(' ');
  await page.waitForTimeout(400);
  await page.keyboard.up(' ');
  await expect(walk).toHaveAttribute('aria-pressed', 'false');
  await walk.click();
  await button(page, 'Pause').click();
  await button(page, 'Reprendre').click();
  await expect(walk).toHaveAttribute('aria-pressed', 'false');
});

for (const reducedMotion of ['no-preference', 'reduce'] as const)
  test(`he turns round whatever the player does, with motion: ${reducedMotion}`, async ({
    page,
  }) => {
    // About half a minute for real, and more where drawing is slow
    test.setTimeout(150_000);
    await page.emulateMedia({ reducedMotion });
    await resume(page, { step: 'climb' });
    const walk = button(page, 'Avancer');
    await walk.click();
    await expect(said(page)).toContainText('Un pas derrière toi', { timeout: 15_000 });
    const place = () => page.locator('[data-part="orpheus"]').getAttribute('transform');
    const before = await place();
    await page.waitForTimeout(350);
    if (reducedMotion === 'reduce') expect(await place()).toBe(before);
    else expect(await place()).not.toBe(before);
    await expect(said(page)).toContainText('plus aucun bruit', { timeout: 40_000 });
    // Stopping there changes nothing
    await walk.click();
    await expect(said(page)).toContainText('Tu te retournes');
    await expect(walk).toBeHidden();
    await expect(said(page)).toContainText('Adieu', { timeout: 20_000 });
    await expect(page.getByRole('heading', { name: 'Orphée, seul' })).toBeFocused({
      timeout: 20_000,
    });
    await expectGoodScreen(page);
  });

test('all five clues: every reward, and three consumables chosen one by one', async ({ page }) => {
  await finish(page, { used: CLUES });
  await expect(page.locator('.reasons li')).toHaveText([
    /Conte terminé\+200 XP/,
    /Détails remarqués\+100 XP/,
  ]);
  await expect(page.locator('.clues .lit')).toHaveCount(5);
  await expect(page.locator('.won')).toContainText('Lyre d’Orphée');
  await expect(page.locator('.won')).toContainText('Unique');
  await expect(page.locator('.won-cards li')).toHaveCount(6);
  await expectGoodScreen(page);

  const goOn = button(page, 'Continuer');
  const gift = (name: string) => page.locator('.gift').filter({ hasText: name });
  await expect(page.getByRole('heading', { name: '3 consommables au choix' })).toBeVisible();
  await expect(goOn).toBeDisabled();
  await gift('Moly').click();
  await gift('Moly').click();
  await expect(gift('Moly')).toContainText('×2');
  await gift('Ambroisie').click();
  await expect(gift('Vin de Maron')).toBeDisabled();
  await expect(goOn).toBeEnabled();
  // A tap on its circle gives it back
  await button(page, 'Rendre : Moly').first().click();
  await expect(gift('Moly')).toContainText('×1');
  await expect(goOn).toBeDisabled();
  await gift('Vin de Maron').click();
  await expectGoodScreen(page);
  await goOn.click();

  const tile = page.locator('.tale').filter({ hasText: TALE });
  await expect(tile).toContainText('Détails remarqués 5/5');
  await expectGoodScreen(page);
  const save = await kept(page);
  expect(save.worlds.greek).toMatchObject({
    level: 3,
    gifts: 0,
    consumables: { moly: 1, ambrosia: 1, 'maron-wine': 1 },
    items: ['orpheus-lyre'],
  });
  expect(save).toMatchObject({
    stories: { orpheus: { finished: 1, clues: CLUES } },
  });
});

test('no clue: the end still pays, and the eyes stay dark', async ({ page }) => {
  await finish(page, {});
  await expect(page.locator('.reasons li')).toHaveText([/Conte terminé\+200 XP/]);
  await expect(page.locator('.clues .lit')).toHaveCount(0);
  await expect(page.locator('.won-cards li')).toHaveCount(2);
  await expect(page.getByRole('heading', { name: 'Un consommable au choix' })).toBeVisible();
  await expectGoodScreen(page);
});

const played = {
  stories: { orpheus: { finished: 1, clues: ['torch', 'cape', 'throne'] } },
  cards: ['orpheus', 'lyre-in-the-sky', 'taenarum', 'still-wheel'],
  read: { orpheus: ['singer', 'torch', 'bad-omen', 'climb'] },
};

test('played again, a known clue is only recalled, and only the new ones pay', async ({ page }) => {
  await resume(page, { step: 'torch', save: played });
  await button(page, 'Demander pourquoi la torche fume').click();
  await expect(page.locator('.gain').first()).toHaveText('Déjà remarqué');
  await expect(page.locator('.gain').first()).not.toContainText('XP');
});

test('played again, the walk can be skipped, and the two last clues give the lyre', async ({
  page,
}) => {
  await resume(page, { step: 'climb', used: ['bitten', 'hound'], save: played });
  await button(page, 'Passer').click();
  await expect(page.getByRole('heading', { name: 'Orphée, seul' })).toBeFocused();
  await button(page, 'Continuer').click();
  await expect(page.locator('.reasons li')).toHaveText([/Nouveaux détails remarqués\+40 XP/]);
  await expect(page.locator('.clues .known')).toHaveCount(3);
  await expect(page.locator('.clues .lit')).toHaveCount(2);
  await expect(page.locator('.won')).toContainText('Lyre d’Orphée');
  await expect(page.getByRole('heading', { name: 'Un consommable au choix' })).toBeVisible();
  await expectGoodScreen(page);
});

test('played again without anything new, nothing is won, and nothing is asked', async ({
  page,
}) => {
  await finish(page, { used: ['torch'], save: played });
  await expect(page.locator('.reasons')).toHaveCount(0);
  await expect(page.locator('.gifts')).toHaveCount(0);
  await expectGoodScreen(page);
  await button(page, 'Continuer').click();
  await expect(page.locator('.tale').filter({ hasText: TALE })).toContainText('3/5');
});

test('with room for a single consumable, the others wait in the collection', async ({ page }) => {
  const consumables = { ambrosia: 5, 'maron-wine': 5, moly: 4 };
  await finish(page, { used: CLUES, greek: { consumables } });
  await expect(page.getByRole('heading', { name: 'Un consommable au choix' })).toBeVisible();
  await expect(page.locator('.kept')).toContainText('2 consommables sont gardés');
  await expect(page.locator('.gift').first()).toBeDisabled();
  await page.locator('.gift').filter({ hasText: 'Moly' }).click();
  await expect(page.locator('.gift').filter({ hasText: 'Moly' })).toContainText('5/5');
  await expectGoodScreen(page);
  await button(page, 'Continuer').click();
  expect((await kept(page)).worlds.greek).toMatchObject({ gifts: 2, consumables: { moly: 5 } });
});

test('with full reserves, everything is kept for later', async ({ page }) => {
  const consumables = { ambrosia: 5, 'maron-wine': 5, moly: 5 };
  await finish(page, { used: ['torch', 'cape'], greek: { consumables } });
  await expect(page.getByRole('heading', { name: 'Réserves pleines' })).toBeVisible();
  await expect(page.locator('.kept')).toContainText('2 consommables sont gardés');
  await expectGoodScreen(page);
  await button(page, 'Continuer').click();
  expect((await kept(page)).worlds.greek.gifts).toBe(2);
});

test('the lyre says where it is won, then what it does', async ({ page }) => {
  await page.goto('/?niveau=6');
  await button(page, 'Entrer').click();
  await page.getByRole('button', { name: 'Collection', exact: true }).click();
  await button(page, 'Objets').click();
  const where = page.locator('.thing.none').filter({ hasText: TALE });
  await expect(where).toContainText('Les 5 détails remarqués');
  await expectGoodScreen(page);
});
