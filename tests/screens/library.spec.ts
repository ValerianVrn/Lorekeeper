import type { Page } from '@playwright/test';
import { expect, expectGoodScreen, leaveSetup, openSetup, test } from './helpers.ts';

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
  await expect(page.getByText('Cartes 0/10')).toBeVisible();
  await expect(page.getByText('Contes terminés 0/49')).toBeVisible();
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
  await expect(button(page, 'Le Minotaure')).toHaveAttribute('aria-pressed', 'true');
  await expect(button(page, 'Le Minotaure')).toContainText('Moyen');
  await expect(button(page, 'Le Minotaure')).toContainText('Cartes 3/9');
  // Every card of the chosen tale: the missing ones say how they are won
  const cards = page.locator('.tale-cards li');
  await expect(cards).toHaveCount(9);
  await expect(cards.first()).toContainText('Le Minotaure');
  await expect(page.locator('.tale-cards .missing')).toHaveCount(6);
  await expect(cards.nth(1)).toHaveText('Carte à gagner, Scénario');
  await expect(cards.last()).toHaveText('Carte à gagner, Difficile');
  await expect(cards.last()).toBeInViewport({ ratio: 1 });
  await expect(page.getByText('La route d’Athènes').locator('..')).toContainText('Bientôt');
  await expect(page.getByText('Cartes 3/10')).toBeVisible();
  await expectGoodScreen(page);
  for (let place = 2; place <= 4; place++) {
    await button(page, 'Suivant').click();
    await expect(page.getByText(`${place} sur 13`)).toBeAttached();
  }
  await expect(page.getByText('Contes à finir pour l’ouvrir 1/3')).toBeInViewport();
  await expect(page.getByRole('heading', { name: 'Orgueil et châtiments' })).toBeVisible();
  await expectGoodScreen(page);
});

test('a run that was left is offered again, or replaced after a warning', async ({ page }) => {
  await openSetup(page, 1);
  await leaveSetup(page);
  await button(page, 'Pause').click();
  await button(page, 'Quitter le conte').click();
  // With the laurels of its difficulty, which only a screen reader names
  await expect(button(page, 'Reprendre')).toHaveText(/^ReprendreFacile$/);
  await expect(button(page, 'Reprendre').locator('.wreaths .icon:visible')).toHaveCount(1);
  await expectGoodScreen(page);

  await button(page, 'Recommencer').click();
  await expect(page.getByRole('dialog')).toContainText('Tu perdras le conte en cours');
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
