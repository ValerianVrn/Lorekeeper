// The place of a mythology, where each destination is a part of the picture
import type { Page } from '@playwright/test';
import { expect, expectGoodScreen, jump, leaveSetup, openSetup, play, test } from './helpers.ts';

const button = (page: Page, name: string | RegExp) =>
  page.getByRole('button', { name, exact: typeof name === 'string' });
const enter = (page: Page) => button(page, 'Entrer').click();
const inGreece = (page: Page) => expect(page.getByRole('heading', { name: 'Grèce' })).toBeFocused();
const quit = async (page: Page) => {
  await button(page, 'Pause').click();
  await button(page, /^Quitter le conte/).click();
};

/** Signs, title or buttons of the top that touch each other, or are cut */
const wrongSigns = (page: Page) =>
  page.evaluate(() => {
    const all = [
      ...document.querySelectorAll('.land-sign, .land h1, .land-top button, .land-level'),
    ];
    const boxes = all.map((one) => ({
      name: one.textContent,
      ...one.getBoundingClientRect().toJSON(),
    }));
    return boxes.flatMap((a, index) => [
      ...(a.left < 0 || a.top < 0 || a.right > innerWidth || a.bottom > innerHeight
        ? [`${a.name} is cut`]
        : []),
      ...boxes
        .slice(index + 1)
        .filter((b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)
        .map((b) => `${a.name} touches ${b.name}`),
    ]);
  });

test('a new player finds the tales, and what is not open yet is closed', async ({ page }) => {
  await page.goto('/');
  await button(page, 'Oui, tout afficher').click();
  await enter(page);
  await inGreece(page);
  await expect(page.locator('.land-level')).toHaveText('Niveau 1');
  for (const [name, why] of [
    ['Constellations', 'Après un conte'],
    ['Forge', 'Bientôt'],
    ['Marché', 'Bientôt'],
  ] as const) {
    const sign = page.locator('.land-sign').filter({ hasText: name });
    await expect(sign).toBeDisabled();
    await expect(sign).toHaveText(`${name}${why}`);
  }
  await expect(button(page, /^Reprendre/)).toHaveCount(0);
  await expect(button(page, 'Contes')).toHaveClass(/main/);
  expect(await wrongSigns(page)).toEqual([]);
  await expectGoodScreen(page);

  await button(page, 'Mythologies').click();
  await expect(button(page, 'Entrer')).toBeVisible();
});

test('each sign leads to its screen, which leads back to the place', async ({ page }) => {
  await page.goto('/?niveau=9');
  await enter(page);
  // Only what can be spent has a number
  const sky = page.locator('.land-sign.night');
  await expect(sky).toContainText('16 étoiles à allumer');
  await expect(button(page, 'Collection')).toHaveText('Collection');
  await expect(button(page, 'Contes')).toHaveText('Contes');
  // It shines until the map has been opened once
  await expect(sky).toHaveClass(/fresh/);
  await sky.click();
  await expect(page.locator('.star-map')).toBeVisible();
  await button(page, 'Retour').click();
  await inGreece(page);
  await expect(sky).not.toHaveClass(/fresh/);

  await button(page, 'Collection').click();
  await expect(page.getByRole('heading', { name: 'Collection' })).toBeFocused();
  await button(page, 'Grèce').click();
  await inGreece(page);
  await button(page, 'Contes').click();
  await expect(page.locator('.tales').first()).toBeVisible();
  await button(page, 'Grèce').click();
  await inGreece(page);
});

test('« Reprendre » goes back to the tale played last, where it was left', async ({ page }) => {
  await openSetup(page, 9);
  await leaveSetup(page);
  await jump(page, 'taurus');
  await quit(page);
  await button(page, 'Grèce').click();
  await expect(button(page, /^Reprendre/)).toHaveText('ReprendreLe Minotaure');
  await expect(button(page, /^Reprendre/)).toHaveClass(/main/);
  await expect(button(page, 'Contes')).not.toHaveClass(/main/);
  await expectGoodScreen(page);

  // Another one, left later
  await page.reload();
  await play(page, 'Jouer', 'La route d’Athènes');
  await leaveSetup(page);
  await expect(page.locator('.scene')).toBeVisible();
  await quit(page);
  await button(page, 'Grèce').click();
  await expect(button(page, /^Reprendre/)).toContainText('La route d’Athènes');
  expect(await wrongSigns(page)).toEqual([]);

  // The first one again: only opened, and it is the last
  await button(page, 'Contes').click();
  await page.locator('.tale').filter({ hasText: 'Le Minotaure' }).click();
  await page.locator('.button.main:visible').first().click();
  await expect(page.locator('.scene')).toBeVisible();
  await page.reload();
  await enter(page);
  await button(page, /^Reprendre/).click();
  await expect(button(page, /^Demander à Minos/)).toBeVisible();
  // Left from there, the list of tales is at its cycle
  await quit(page);
  await expect(page.locator('.tale[aria-pressed="true"]').first()).toContainText('Le Minotaure');
});

for (const text of ['normal', 'large'])
  test(`no sign is cut, or covers another or the title, in ${text} text`, async ({ page }) => {
    await openSetup(page, 9);
    await leaveSetup(page);
    await page.evaluate((size) => {
      const save = JSON.parse(localStorage.getItem('lorekeeper-trial-9') ?? '');
      save.settings.text = size;
      localStorage.setItem('lorekeeper-trial-9', JSON.stringify(save));
    }, text);
    await page.reload();
    await enter(page);
    const { width = 0, height = 0 } = page.viewportSize() ?? {};
    const others =
      width < 900
        ? []
        : [
            [1440, 900],
            [1920, 1080],
            [1024, 768],
          ];
    for (const [across = 0, down = 0] of [[width, height], ...others]) {
      await page.setViewportSize({ width: across, height: down });
      await expect.poll(() => wrongSigns(page), `${across} × ${down}`).toEqual([]);
    }
    await expectGoodScreen(page);
  });
