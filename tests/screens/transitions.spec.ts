// The pace of the story: black screens, crossfades and words. Every other test plays it faster
import type { Locator, Page } from '@playwright/test';
import {
  begin,
  expect,
  expectGoodScreen,
  heroTurn,
  jump,
  openSetup,
  TALES,
  test,
} from './helpers.ts';

test.use({ pace: 'real' });

const curtain = (page: Page) => page.locator('.curtain');
const button = (page: Page, name: string) => page.getByRole('button', { name });
/** Somewhere without a button */
const tap = (page: Page) =>
  page.locator('body').click({ position: { x: 40, y: 130 }, force: true });
/**
 * Taps, or presses Enter, until something shows: a new screen listens once it is drawn. Never again once
 * it is there, nor before a slow engine has drawn it: on a black screen, a second tap goes on
 */
const skipTo = (page: Page, shown: Locator, how: 'tap' | 'Enter' = 'tap') =>
  expect(async () => {
    if (await shown.isVisible()) return;
    if (how === 'tap') await tap(page);
    else await page.keyboard.press(how);
    await expect(shown).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 3000 });
/** Words that can already be read */
const said = (page: Page) =>
  page
    .locator('.scene .word')
    .evaluateAll(
      (all) => all.filter((word) => Number(getComputedStyle(word).opacity) > 0.9).length,
    );

test('a new place shows its name on black, then its words one by one, then the button', async ({
  page,
}) => {
  await openSetup(page, 1);
  await button(page, 'Commencer').click();
  await expect(curtain(page).getByRole('heading', { name: 'Athènes' })).toBeFocused();
  // Even without a link, it stays until the player goes on
  const goOn = curtain(page).getByRole('button', { name: 'Continuer' });
  await expect(goOn).toBeVisible();
  await page.waitForTimeout(3000);
  await goOn.click();
  await expect(curtain(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Le tribut' })).toBeFocused();
  // A screen reader has the whole text at once
  await expect(page.locator('.scene .words p').last()).toContainText('« Je pars avec eux. »');
  await expect(button(page, 'Continuer')).toBeHidden();
  const height = () =>
    page.locator('.scene .words p').evaluateAll((all) => all.map((one) => one.clientHeight));
  const [early, room] = [await said(page), await height()];
  await page.waitForTimeout(700);
  const later = await said(page);
  expect(later).toBeGreaterThan(early);
  expect(later).toBeLessThan(await page.locator('.scene .word').count());
  // A tap shows the rest, and nothing has moved
  await skipTo(page, button(page, 'Continuer'));
  expect(await said(page)).toBe(await page.locator('.scene .word').count());
  expect(await height()).toEqual(room);
  await expectGoodScreen(page);
});

test('the link between two scenes is told word by word, and waits for a tap', async ({ page }) => {
  await begin(page, 1, 'knossos');
  await expect(curtain(page).getByRole('heading', { name: 'Cnossos' })).toBeFocused();
  await expect(curtain(page)).toContainText('au palais du roi Minos');
  const goOn = curtain(page).getByRole('button', { name: 'Continuer' });
  await expect(goOn).toBeHidden();
  // Once the first words are there, one tap shows them all
  await page.waitForTimeout(1200);
  await tap(page);
  await expect(goOn).toBeVisible({ timeout: 1000 });
  await expectGoodScreen(page);
  // Longer than a name alone would last
  await page.waitForTimeout(2500);
  await expect(goOn).toBeVisible();
  await tap(page);
  await expect(curtain(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Les jeux de Cnossos' })).toBeFocused();

  // The keyboard goes past the link and the words too
  await jump(page, 'naxos');
  await expect(curtain(page)).toBeVisible();
  await skipTo(page, button(page, 'Défier Dionysos'), 'Enter');
});

test('in the same place, the picture stays, the answer stays lit, and the figures change', async ({
  page,
}) => {
  await begin(page, 1, 'taurus');
  await skipTo(page, button(page, 'Demander à Minos'));
  const place = await page.locator('.picture > :first-child').elementHandle();
  const answer = button(page, 'Demander à Minos');
  // The other figures leave while these come, for less than a second
  await page.evaluate(() => {
    new MutationObserver(() => {
      if (document.querySelector('.entering')) document.documentElement.dataset.faded = 'yes';
    }).observe(document.body, { subtree: true, childList: true, attributes: true });
  });
  await answer.click();
  await expect(answer).toHaveClass(/lit/);
  await expect(button(page, 'Répondre à Taurus')).toHaveClass(/unlit/);
  await expect(page.locator('html')).toHaveAttribute('data-faded', 'yes');
  await expect(page.getByRole('heading', { name: 'Le silence du roi' })).toBeFocused();
  await expect(page.locator('.entering, .leaving')).toHaveCount(0);
  expect(await place?.evaluate((drawing) => drawing.isConnected)).toBe(true);
  await expect(page.locator('.picture .entering, .picture > g > .rush')).toHaveCount(0);
});

test('a pause just after an answer holds the story, and keeps the answer', async ({ page }) => {
  await begin(page, 1, 'gate');
  await skipTo(page, button(page, 'Attacher le fil'));
  await button(page, 'Attacher le fil').click();
  await button(page, 'Pause').click();
  const sheet = page.getByRole('dialog', { name: 'Pause' });
  await page.waitForTimeout(1500);
  await expect(sheet).toBeVisible();
  await expect(page.locator('.scene h1')).toHaveText('Le seuil');
  await button(page, 'Quitter le conte').click();
  await button(page, 'Reprendre').click();
  await expect(curtain(page).getByRole('heading', { name: 'Le Labyrinthe' })).toBeVisible();
});

test('a duel is announced with both names, and time waits', async ({ page }) => {
  await begin(page, 1, 'crowd-quiet');
  await skipTo(page, button(page, 'Combattre'));
  await button(page, 'Combattre').click();
  const names = curtain(page).getByRole('heading', { name: 'Thésée, Taurus' });
  await expect(names).toBeVisible();
  await expect(curtain(page)).toContainText('jamais vaincu à la lutte');
  await expect(page.locator('.duel')).toBeAttached();
  await expect(curtain(page).locator('.choice.main')).toBeVisible();
  const energy = () =>
    page
      .locator('.energy i')
      .evaluateAll((all) => all.map((bar) => getComputedStyle(bar).transform));
  const before = await energy();
  // Longer than a name used to stay
  await page.waitForTimeout(3000);
  expect(await energy()).toEqual(before);
  await curtain(page).locator('.choice.main').click();
  await expect(curtain(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Taurus' })).toBeFocused();
  await heroTurn(page);
});

test('a scene already read comes word by word too, and a tap shows it at once', async ({
  page,
}) => {
  await begin(page, 1, 'crowd-quiet');
  await page.evaluate(() => {
    const key = 'lorekeeper-trial-1';
    const save = JSON.parse(localStorage.getItem(key) ?? '');
    const [tale = ''] = Object.keys(save.runs);
    save.read[tale] = ['crowd-quiet', 'knossos'];
    localStorage.setItem(key, JSON.stringify(save));
  });
  await jump(page, 'crowd-quiet');
  await expect(page.getByRole('heading', { name: 'Le silence du roi' })).toBeFocused();
  await expect(button(page, 'Combattre')).toBeHidden();
  expect(await said(page)).toBeLessThan(await page.locator('.scene .word').count());
  await skipTo(page, button(page, 'Combattre'));
  expect(await said(page)).toBe(await page.locator('.scene .word').count());

  // Its black screen waits too
  await jump(page, 'knossos');
  await expect(curtain(page).getByRole('button', { name: 'Continuer' })).toBeHidden();
  await skipTo(page, curtain(page).getByRole('button', { name: 'Continuer' }));
});

test('the first new word comes less than a second after an answer', async ({ page }) => {
  await begin(page, 1, 'taurus');
  /** Milliseconds between the tap and the first word of the next scene */
  const wait = async () => {
    await jump(page, 'taurus');
    await skipTo(page, button(page, 'Demander à Minos'));
    await page.evaluate(() => {
      document.addEventListener(
        'click',
        () => {
          const tapped = performance.now();
          const look = () => {
            const title = document.querySelector('.scene h1')?.textContent;
            const word = title === 'Le silence du roi' && document.querySelector('.scene .word');
            if (word && Number(getComputedStyle(word).opacity) > 0)
              document.documentElement.dataset.waited = String(performance.now() - tapped);
            else requestAnimationFrame(look);
          };
          look();
        },
        { once: true, capture: true },
      );
    });
    await button(page, 'Demander à Minos').click();
    const root = page.locator('html');
    await expect(root).toHaveAttribute('data-waited', /./);
    return Number(await root.getAttribute('data-waited'));
  };
  // A slow machine can add to it, never take away: one good time is enough
  await expect(async () => expect(await wait()).toBeLessThan(1000)).toPass({ timeout: 25_000 });
});

test('speech is as large as the rest of the text', async ({ page }) => {
  await begin(page, 1, 'tribute');
  await skipTo(page, page.locator('.scene').getByRole('button', { name: 'Continuer' }));
  const sizes = await page
    .locator('.scene .words p')
    .evaluateAll((all) => all.map((one) => getComputedStyle(one).fontSize));
  expect(sizes).toHaveLength(3);
  expect(new Set(sizes).size).toBe(1);
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  for (const [{ title, duels }, text] of TALES.filter(({ kind }) => kind === 'battle').flatMap(
    (tale) => ['normal', 'large'].map((size) => [tale, size] as const),
  ))
    test(`${title}: both fighters face each other, whole and still, in ${text} text`, async ({
      page,
    }) => {
      await begin(page, 6, duels[0]?.id, title);
      await page.evaluate((size) => {
        const save = JSON.parse(localStorage.getItem('lorekeeper-trial-6') ?? '');
        save.settings.text = size;
        localStorage.setItem('lorekeeper-trial-6', JSON.stringify(save));
      }, text);
      for (const { id } of duels) {
        await jump(page, id);
        await expect(curtain(page).getByRole('button', { name: 'Combattre' })).toBeInViewport({
          ratio: 1,
        });
        // Each head has its room, on its side of the line, without a word over it
        const heads = await page.evaluate(() => {
          const line = document.querySelector<SVGPathElement>('.cut path');
          const frame = document.querySelector('.versus')?.getBoundingClientRect();
          if (!line || !frame) return [];
          const [from, to] = [
            line.getPointAtLength(0),
            line.getPointAtLength(line.getTotalLength()),
          ];
          return [...document.querySelectorAll<SVGSVGElement>('.fighter-side')].map((drawing) => {
            const { x, y, width, height } = drawing.viewBox.baseVal;
            const matrix = drawing.getScreenCTM();
            const at = (across: number, down: number) =>
              new DOMPoint(x + width * across, y + height * down).matrixTransform(
                matrix ?? undefined,
              );
            /** Above 0 on the hero's side. The corners by the neck are empty */
            const side = (point: DOMPoint) => {
              const [across, down] = [point.x / frame.width, point.y / frame.height];
              const [a, b] = [(to.x - from.x) / 100, (to.y - from.y) / 100];
              return a * (from.y / 100 - down) - b * (from.x / 100 - across);
            };
            const corners = [
              at(0.03, 0.06),
              at(0.97, 0.06),
              at(0.5, 1),
              at(0.32, 0.8),
              at(0.68, 0.8),
            ];
            const head = { top: at(0, 0).y, bottom: at(0, 1).y, size: at(0, 1).y - at(0, 0).y };
            return {
              sides: corners.map(side),
              head,
              inside: head.top >= 0 && at(0, 0).x >= 0 && at(1, 1).x <= frame.width,
              covered: [...(drawing.parentElement?.querySelectorAll('.fighter-name') ?? [])].some(
                (name) => {
                  const { top, bottom } = name.getBoundingClientRect();
                  return bottom > head.top + 1 && top < head.bottom - 1;
                },
              ),
            };
          });
        });
        expect(heads).toHaveLength(2);
        for (const [index, { sides, inside, covered, head }] of heads.entries()) {
          for (const side of sides) expect(index ? -side : side, id).toBeGreaterThan(0);
          expect({ inside, covered }, id).toEqual({ inside: true, covered: false });
          expect(head.size, id).toBeGreaterThan(90);
        }
        expect(
          await page.evaluate(
            () =>
              document
                .getAnimations()
                .filter((one) => (one.effect as KeyframeEffect).target?.closest('.versus')).length,
          ),
        ).toBe(0);
      }
      await expectGoodScreen(page);
    });

  test('everything is shown at once, but a new place still says its name', async ({ page }) => {
    await begin(page, 1, 'knossos');
    await expect(curtain(page).getByRole('heading', { name: 'Cnossos' })).toBeVisible();
    await curtain(page).getByRole('button', { name: 'Continuer' }).click({ timeout: 2000 });
    await expect(curtain(page)).toHaveCount(0);
    await expect(button(page, 'Continuer')).toBeVisible({ timeout: 2000 });
    await button(page, 'Continuer').click();
    await expect(button(page, 'Demander à Minos')).toBeVisible({ timeout: 2000 });
    await button(page, 'Demander à Minos').click();
    await expect(button(page, 'Combattre')).toBeVisible({ timeout: 2000 });
  });
});
