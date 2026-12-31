import type { Page } from '@playwright/test';
import { expect, expectGoodScreen, leaveSetup, openSetup, poster, test } from './helpers.ts';

const button = (page: Page, name: string) => page.getByRole('button', { name });

test('the first launch asks once about sensitive tales', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Lorekeeper' })).toBeVisible();
  await expect(page.getByText('Certains mythes parlent de suicide')).toBeVisible();
  await expectGoodScreen(page);
  await button(page, 'Non, les masquer').click();
  await expect(page.getByRole('heading', { name: 'Grèce' })).toBeVisible();

  await page.reload();
  await button(page, 'Entrer').click();
  await expect(page.getByText('Le Minotaure')).toBeVisible();
  await expect(page.getByText('Phèdre et Hippolyte')).toHaveCount(0);
});

test('mythologies are turned with arrows and keys, and the last place is kept', async ({
  page,
}) => {
  await page.goto('/?niveau=1');
  await expect(page.getByText(/^Cartes 0\//)).toBeVisible();
  await expect(page.getByText('Contes terminés 1/49')).toBeVisible();
  await expectGoodScreen(page);
  await button(page, 'Suivant').click();
  await expect(page.getByText('2 sur 4')).toBeAttached();
  await expect(page.getByRole('heading', { name: 'Terres du Nord' })).toBeInViewport();
  await expect(button(page, 'Entrer')).not.toBeInViewport();
  await expectGoodScreen(page);
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByText('1 sur 4')).toBeAttached();

  await button(page, 'Entrer').click();
  await button(page, 'Suivant').click();
  await expect(page.getByText('2 sur 13')).toBeAttached();
  await button(page, 'Grèce').click();
  await expect(page.getByText('1 sur 4')).toBeAttached();
  await button(page, 'Entrer').click();
  await expect(page.getByText('2 sur 13')).toBeAttached();
});

test('a cycle shows its tales, and a locked one what it needs', async ({ page }) => {
  await page.goto('/?niveau=6');
  await button(page, 'Entrer').click();
  const tale = page.locator('.tale').filter({ hasText: 'Le Minotaure' });
  await tale.click();
  await expect(tale).toHaveAttribute('aria-pressed', 'true');
  await expect(tale).toContainText('Moyen');
  await expect(tale).toContainText('Cartes 3/9');
  // Every card of the chosen tale: the missing ones say how they are won
  const cards = poster(page).locator('.tale-cards li');
  await expect(cards).toHaveCount(9);
  await expect(cards.first()).toContainText('Le Minotaure');
  await expect(poster(page).locator('.tale-cards .missing')).toHaveCount(6);
  await expect(cards.nth(1)).toHaveText('Carte à gagner, Scénario');
  await expect(cards.last()).toHaveText('Carte à gagner, Difficile');
  await expect(cards.last()).toBeInViewport({ ratio: 1 });
  await expect(page.getByText('Phèdre et Hippolyte').locator('..')).toContainText('Bientôt');
  await expect(page.getByText('Cartes 3/19')).toBeVisible();
  await expectGoodScreen(page);
  for (let place = 2; place <= 4; place++) {
    await button(page, 'Suivant').click();
    await expect(page.getByText(`${place} sur 13`)).toBeAttached();
  }
  await expect(page.getByText('Contes à finir pour l’ouvrir 2/3')).toBeInViewport();
  await expect(page.getByRole('heading', { name: 'Orgueil et châtiments' })).toBeVisible();
  await expectGoodScreen(page);
});

test('a new player finds the road to Athens open, and the Minotaur behind it', async ({ page }) => {
  await page.goto('/');
  await button(page, 'Oui, tout afficher').click();
  await button(page, 'Entrer').click();
  const tale = (name: string) => page.locator('.tale').filter({ hasText: name });
  await expect(tale('La route d’Athènes')).toHaveAttribute('aria-pressed', 'true');
  await expect(tale('Le Minotaure')).toContainText('Le conte précédent est à finir d’abord');
  await expect(poster(page, 'La route d’Athènes').locator('.tale-cards li')).toHaveCount(9);
  await expectGoodScreen(page);
});

test('a run that was left is offered again, or replaced after a warning', async ({ page }) => {
  await openSetup(page, 1);
  await leaveSetup(page);
  await button(page, 'Pause').click();
  await button(page, 'Quitter le conte').click();
  // With the laurels of its difficulty, which only a screen reader names
  await expect(button(page, 'Reprendre')).toHaveText(/^ReprendreFacileniveau 1$/);
  await expect(button(page, 'Reprendre').locator('.wreaths .icon:visible')).toHaveCount(1);
  await expectGoodScreen(page);

  await button(page, 'Recommencer').click();
  await expect(page.getByRole('dialog')).toContainText('Le conte en cours sera perdu');
  await expectGoodScreen(page);
  await button(page, 'Garder le conte en cours').click();
  await button(page, 'Reprendre').click();
  await expect(page.getByRole('heading', { name: 'Le tribut' })).toBeVisible();

  await button(page, 'Pause').click();
  await button(page, 'Quitter le conte').click();
  await button(page, 'Recommencer').click();
  await page.getByRole('dialog').getByRole('button', { name: 'Recommencer' }).click();
  await expect(button(page, 'Commencer')).toBeVisible();
});

test('a card of the tale opens: a won one to be read, a missing one with how to win it', async ({
  page,
}) => {
  await page.goto('/?niveau=6');
  await button(page, 'Entrer').click();
  await page.locator('.tale').filter({ hasText: 'Le Minotaure' }).click();
  const cards = poster(page).locator('.tale-cards button');
  // Large enough for a thumb
  for (const box of await cards.evaluateAll((all) => all.map((one) => one.getBoundingClientRect())))
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);

  await cards.first().click();
  const sheet = page.getByRole('dialog');
  await expect(sheet).toContainText('Conte terminé');
  // Its name is written once, on the card
  await expect(sheet.locator('.myth-card b')).toHaveText('Le Minotaure');
  await expect(sheet.getByRole('heading')).toHaveClass('hidden');
  await expectGoodScreen(page);
  await sheet.getByRole('button', { name: 'Lire la carte' }).click();
  await expect(page.getByRole('heading', { name: 'Carte d’histoire' })).toBeFocused();
  await button(page, 'Retour').click();

  await cards.nth(1).click();
  await expect(sheet.getByRole('heading', { name: 'Carte à gagner' })).toBeVisible();
  await expect(sheet).toContainText('Elle dépend d’un choix');
  await expect(sheet).not.toContainText('voile');
  await expect(button(page, 'Lire la carte')).toHaveCount(0);
  await expectGoodScreen(page);
  await sheet.getByRole('button', { name: 'Fermer' }).click();
  await expect(sheet).toHaveCount(0);
});

test('the collection opens from every menu page, and leads back to it', async ({ page }) => {
  await page.goto('/?niveau=6');
  const collection = page.getByRole('button', { name: 'Collection', exact: true });
  const title = page.getByRole('heading', { name: 'Collection' });
  await collection.click();
  await expect(title).toBeFocused();
  await button(page, 'Grèce').click();
  // From a mythology that is not made yet too
  await button(page, 'Suivant').click();
  await expect(page.getByText('2 sur 4')).toBeAttached();
  await collection.click();
  await expect(title).toBeFocused();
  await button(page, 'Grèce').click();
  await button(page, 'Entrer').click();
  await collection.click();
  await expect(title).toBeFocused();
  await button(page, 'Grèce').click();
  await expect(poster(page).getByRole('button', { name: 'Jouer' })).toBeVisible();
});

test('a poster fills the width: nothing of the next one shows', async ({ page }) => {
  await page.goto('/?niveau=6');
  for (const next of ['Entrer', undefined]) {
    const pages = await page
      .locator('.shelf > div')
      .evaluateAll((all) => all.map((one) => one.getBoundingClientRect().left));
    expect(pages[0]).toBe(0);
    expect(pages[1]).toBeGreaterThanOrEqual(page.viewportSize()?.width ?? 0);
    if (next) await button(page, next).click();
  }
});

test('the level of a tale follows the tales finished, and stays the same once it has begun', async ({
  page,
}) => {
  // The road to Athens is finished: Le Minotaure is the second tale, of level 3
  await openSetup(page, 4);
  await expect(button(page, 'Facile')).toContainText('1 125');
  await button(page, 'Retour').click();
  const go = poster(page).locator('.button.main');
  await page.locator('.tale').filter({ hasText: 'Le Minotaure' }).click();
  // Medium is open too, but asks for more than the player has
  await expect(go).toHaveText(/^Jouer.*niveau 3$/);
  await go.click();
  await button(page, 'Facile').click();
  await leaveSetup(page);
  // Two more tales, finished in the meantime
  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem('lorekeeper-trial-4') ?? '');
    save.stories = { orpheus: { finished: 1, clues: [] }, echo: { finished: 1, clues: [] } };
    localStorage.setItem('lorekeeper-trial-4', JSON.stringify(save));
  });
  await page.reload();
  await button(page, 'Entrer').click();
  await expect(go).toHaveText(/^Reprendre.*niveau 3$/);
  // Easy is won: its level is fixed. Medium goes on
  await button(page, 'Recommencer').click();
  await page.getByRole('dialog').getByRole('button', { name: 'Recommencer' }).click();
  await expect(button(page, 'Facile')).toContainText('1 125');
  await expect(page.locator('.difficulty.medium')).toContainText('1 625');
});
