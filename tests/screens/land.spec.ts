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
    ['Marché', 'Après un conte'],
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

test.describe('the movement of a choice', () => {
  test.use({ pace: 'real' });
  const veil = (page: Page) => page.locator('.veil');
  const sign = (page: Page, name: string) => page.locator('.land-sign').filter({ hasText: name });
  const greece = async (page: Page) => {
    await page.goto('/?niveau=9');
    // Straight to the place
    await enter(page);
    await inGreece(page);
    await expect(veil(page)).toHaveCount(0);
  };

  test('plays, then opens the next screen with the focus on its title', async ({ page }) => {
    await greece(page);
    for (const [name, title, back] of [
      ['Constellations', 'Constellations', 'Retour'],
      ['Collection', 'Collection', 'Grèce'],
      ['Marché', 'Marché d’Hermès', 'Retour'],
      ['Contes', 'Grèce', 'Grèce'],
    ] as const) {
      await sign(page, name).click();
      await expect(veil(page)).toHaveCount(1);
      await expect(page.locator('.land')).toBeVisible();
      await expect(page.locator('.land')).toHaveCount(0);
      await expect(page.getByRole('heading', { name: title, level: 1 })).toBeFocused();
      await expect(veil(page)).toHaveCount(0);
      await button(page, back).click();
      await inGreece(page);
    }
  });

  for (const how of ['tap', 'key'] as const)
    test(`a ${how} goes straight to the next screen`, async ({ page }) => {
      await greece(page);
      // Slow enough to be sure that it did not end by itself
      await page.evaluate(() => {
        const { animate } = Element.prototype;
        Element.prototype.animate = function (...values) {
          const animation = animate.apply(this, values);
          if (this.closest('.land, .veil')) animation.playbackRate = 0.02;
          return animation;
        };
      });
      await sign(page, 'Collection').click();
      await expect(veil(page)).toHaveCount(1);
      if (how === 'tap') await page.mouse.click(150, 150);
      else await page.keyboard.press('Enter');
      await expect(page.getByRole('heading', { name: 'Collection' })).toBeFocused();
      // The veil that opens takes no tap
      await button(page, 'Grèce').click();
      await inGreece(page);
    });

  test('the lanterns of the market light up, and the forge has its own behind its closed sign', async ({
    page,
  }) => {
    await greece(page);
    const opacity = (light: string) =>
      page
        .locator(light)
        .last()
        .evaluate((one) => Number(getComputedStyle(one).opacity));
    const before = await opacity('.coast-pours');
    await expect(sign(page, 'Forge')).toBeDisabled();
    await sign(page, 'Forge').evaluate((closed: HTMLButtonElement) => {
      closed.disabled = false;
      closed.click();
      closed.disabled = true;
    });
    await expect.poll(() => opacity('.coast-pours')).toBeGreaterThan(0.9);
    // It leads nowhere yet: everything is as it was
    await expect(veil(page)).toHaveCount(0);
    expect(await opacity('.coast-pours')).toBe(before);
    await expect(sign(page, 'Forge')).toBeVisible();

    await sign(page, 'Marché').click();
    await expect.poll(() => opacity('.coast-wick')).toBeGreaterThan(0.9);
    await expect(page.locator('.keeper')).toBeVisible();
  });

  test('everything waits under a sheet', async ({ page }) => {
    await greece(page);
    const moving = () =>
      page.evaluate(
        () =>
          document
            .getAnimations()
            .filter(
              ({ effect, playState }) =>
                playState === 'running' &&
                (effect as KeyframeEffect).target?.closest('.land-picture'),
            ).length,
      );
    expect(await moving()).toBeGreaterThan(10);
    await button(page, 'Réglages').click();
    await expect.poll(moving).toBe(0);
    await button(page, 'Fermer').click();
    await expect.poll(moving).toBeGreaterThan(10);
  });
});

test.describe('with reduced motion', () => {
  const still = (page: Page) =>
    page.evaluate(() => document.getAnimations().every(({ playState }) => playState !== 'running'));

  test('from the device, nothing moves and a choice opens at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/?niveau=9');
    await enter(page);
    await inGreece(page);
    expect(await still(page)).toBe(true);
    await button(page, 'Collection').click();
    await expect(page.getByRole('heading', { name: 'Collection' })).toBeFocused({ timeout: 500 });
    await expect(page.locator('.veil')).toHaveCount(0);
  });

  test('from the settings too', async ({ page }) => {
    await page.goto('/?niveau=9');
    await button(page, 'Réglages').click();
    await page.getByRole('switch', { name: 'Réduire les animations' }).click();
    await button(page, 'Fermer').click();
    await enter(page);
    await inGreece(page);
    expect(await still(page)).toBe(true);
    await button(page, 'Contes').click();
    await expect(page.locator('.tales').first()).toBeVisible({ timeout: 500 });
    await expect(page.locator('.veil')).toHaveCount(0);
  });
});
