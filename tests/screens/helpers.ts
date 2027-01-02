import { globSync, readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { test as base, expect, type Locator, type Page } from '@playwright/test';
import { parse } from 'yaml';
import type { Episode } from '../../content/schema.ts';
import { newSave, newWorld } from '../../src/save/save.ts';

/** Every tale that is made, with its title */
export const TALES = globSync('content/*/*/episode.yaml')
  .sort()
  .map((path) => ({
    ...(parse(readFileSync(path, 'utf8')) as Episode),
    title: parse(readFileSync(path.replace('episode.yaml', 'texts.fr.yaml'), 'utf8'))
      .title as string,
  }));

const cycles = parse(readFileSync('content/greek/cycles.yaml', 'utf8')) as {
  episodes: { id: string }[];
}[];

/** The black screens, fades and words of the story, and the movements of the places, forty times faster */
const hurryStory = () => {
  const { animate } = Element.prototype;
  Element.prototype.animate = function (...values) {
    const animation = animate.apply(this, values);
    if (
      this === document.body ||
      this.closest('.scene, .curtain, .ending, .rewards, .land, .poster, .veil')
    )
      animation.playbackRate = 40;
    return animation;
  };
};

/**
 * A player who has finished the road to Athens, and owns what the Minotaur tale gives up to that
 * level: most tests play that tale. The players lent by the game itself are in src/save/trial.ts
 */
const lendPlayer = ([blank, world]: [object, object]) => {
  const level = Number(new URLSearchParams(location.search).get('niveau'));
  const key = `lorekeeper-trial-${level}`;
  if (!level || localStorage.getItem(key)) return;
  const [medium, hard] = [level >= 4, level >= 6];
  const items = [...(medium ? ['aegeus-sandals'] : []), ...(hard ? ['ariadne-crown'] : [])];
  const learned = ['kick', 'hold', 'hammer', ...(medium ? ['charge'] : [])];
  const save = {
    ...blank,
    worlds: {
      greek: {
        ...{ ...world, level, items },
        techniques: { learned, taken: learned.slice(0, 2), tried: {}, met: [] },
        consumables: medium ? { ambrosia: 2, 'maron-wine': 2, moly: 2 } : {},
      },
    },
    outfits: { theseus: { items, consumables: [] } },
    cards: [...(medium ? ['minotaur'] : []), ...(hard ? ['taurus', 'dionysus'] : [])],
    wins: {
      'road-to-athens': { easy: 1 },
      ...(medium && { 'theseus-minotaur': { easy: 1, ...(hard && { medium: 1 }) } }),
    },
    levels: {
      'road-to-athens': { easy: 1 },
      ...(medium && { 'theseus-minotaur': { easy: 3, ...(hard && { medium: 6 }) } }),
    },
    // The powers are known: a test of their page starts without them
    lessons: ['ability', 'winged-sandals'],
    settings: { calm: false, text: 'normal', sensitive: true },
  };
  localStorage.setItem(key, JSON.stringify(save));
};

/**
 * Every test also fails on an error in the console, or a request to another site. The story goes
 * fast, unless a test asks for its real pace
 */
export const test = base.extend<{
  quiet: undefined;
  pace: 'fast' | 'real';
  /** Whether the tests lend their own player, or leave that to the game */
  player: 'tests' | 'game';
  story: undefined;
}>({
  pace: ['fast', { option: true }],
  player: ['tests', { option: true }],
  story: [
    async ({ page, pace, player }, use) => {
      if (player === 'tests')
        await page.addInitScript(lendPlayer, [newSave(), newWorld()] as [object, object]);
      if (pace === 'fast') {
        await page.addInitScript(hurryStory);
        // Whatever comes next waits behind the link between two scenes
        await page.addLocatorHandler(page.locator('.curtain .choice.main'), (goOn) => goOn.click());
      }
      await use(undefined);
    },
    { auto: true },
  ],
  quiet: [
    async ({ page, baseURL }, use) => {
      const problems: string[] = [];
      page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('request', (request) => {
        if (!request.url().startsWith(baseURL ?? '')) problems.push(request.url());
      });
      await use(undefined);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

/** Leaves the hero setup: stars that wait ask nothing */
export const leaveSetup = (page: Page, name = 'Commencer') =>
  page.getByRole('button', { name }).click();

/** Goes on from another scene or duel of the tale, as if the player had left there */
export async function jump(page: Page, step: string) {
  await page.evaluate((to) => {
    for (const key of Object.keys(localStorage)) {
      const save = JSON.parse(localStorage.getItem(key) ?? '');
      for (const { run } of Object.values<{ run: { step: string } }>(save.runs)) run.step = to;
      localStorage.setItem(key, JSON.stringify(save));
    }
  }, step);
  await page.reload();
  await play(page, 'Reprendre');
}

/** The poster of the cycle that holds a tale. The posters beside it have their own « Jouer » */
export const poster = (page: Page, tale = 'Le Minotaure') =>
  page.locator('.shelf > div').filter({ hasText: tale });

/** From the first page to the posters of the cycles, through the place of the mythology */
export async function toTales(page: Page) {
  await page.getByRole('button', { name: 'Entrer' }).click();
  await page.getByRole('button', { name: 'Contes', exact: true }).click();
  // Once the ship has left
  await expect(page.locator('.tales').first()).toBeAttached();
}

/** From the first page to the map of stars */
export async function toMap(page: Page) {
  await page.getByRole('button', { name: 'Entrer' }).click();
  await page.locator('.land-sign.night').click();
  await expect(page.locator('.star-map')).toBeVisible();
}

/** From the poster of the cycle */
export async function play(
  page: Page,
  name: 'Jouer' | 'Reprendre' = 'Jouer',
  tale = 'Le Minotaure',
) {
  await toTales(page);
  // The cycle that holds the tale is so many posters away. The tale left in the middle is already chosen
  const id = TALES.find(({ title }) => title === tale)?.id;
  const away = cycles.findIndex(({ episodes }) => episodes.some((episode) => episode.id === id));
  for (let place = 1; name === 'Jouer' && place <= away; place++) {
    await page.getByRole('button', { name: 'Suivant' }).click();
    await expect(page.getByText(`${place + 1} sur ${cycles.length}`)).toBeAttached();
  }
  if (name === 'Jouer') await page.locator('.tale').filter({ hasText: tale }).click();
  await (name === 'Jouer' ? poster(page, tale) : page)
    .getByRole('button', { name: new RegExp(`^${name}`) })
    .click();
}

/** Opens the hero setup, with a player of that level (src/save/trial.ts) */
export async function openSetup(page: Page, level: number, tale?: string) {
  await page.goto(`/?niveau=${level}`);
  await play(page, 'Jouer', tale);
}

/** From the setup, if the tale has one, to the door of the Labyrinth or to another step, with a player of that level */
export async function begin(page: Page, level = 1, step = 'gate', tale?: string) {
  await openSetup(page, level, tale);
  const story = TALES.some(({ kind, title }) => kind === 'story' && title === tale);
  if (story) await expect(page.locator('.scene')).toBeVisible();
  else await leaveSetup(page);
  await jump(page, step);
}

/**
 * The game waits for the player. Time runs for real in a duel: a first turn takes 4 seconds, and
 * more when the opponent acts before, or on a slow machine
 */
export const heroTurn = (page: Page) =>
  expect(page.getByText(/^À toi, /)).toBeVisible({ timeout: 15_000 });

/**
 * The action has begun, or the duel is `over`. At the speed of the tests, the next turn can already
 * be there: then there is nothing left to wait for
 */
export async function acted(page: Page, over?: Locator) {
  const moving = page.locator('.duel:not(.choosing)');
  await (over ? moving.or(over) : moving)
    .first()
    .waitFor({ timeout: 1000 })
    .catch(() => undefined);
}

/** Plays movements and waits faster, to reach the end of a duel in a few seconds */
export const speedUp = (page: Page, rate = 40) =>
  page.addInitScript((faster) => {
    const { animate } = Element.prototype;
    Element.prototype.animate = function (...values) {
      const animation = animate.apply(this, values);
      animation.playbackRate = faster;
      return animation;
    };
  }, rate);

/** Keeps every text that a part of the screen shows, however briefly, for a test to read later */
export async function remember(page: Page, part: string) {
  await page.evaluate((selector) => {
    const seen: string[] = [];
    const look = () => {
      const text = document.querySelector(selector)?.textContent;
      if (text !== undefined && text !== null && text !== seen.at(-1)) seen.push(text);
      document.documentElement.dataset.seen = JSON.stringify(seen);
    };
    look();
    new MutationObserver(look).observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  }, part);
  return () =>
    page.evaluate(() => JSON.parse(document.documentElement.dataset.seen ?? '[]') as string[]);
}

/** Accessible, nothing wider than the screen, every button at least 44 px high */
export async function expectGoodScreen(page: Page) {
  await page.evaluate(async () => {
    // Safari's engine starts the animations of a new screen only once it is drawn
    const drawn = () =>
      new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    // Neither the endless ones nor those a pause has stopped
    const moving = () =>
      document
        .getAnimations()
        .filter(
          (animation) =>
            animation.playState === 'running' &&
            animation.effect?.getComputedTiming().iterations !== Infinity,
        );
    await drawn();
    // One movement leads to the next: the figures, then the words, then the buttons
    while (moving().length > 0) {
      await Promise.all(moving().map((animation) => animation.finished.catch(() => undefined)));
      await drawn();
    }
  });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  const layout = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    small: [...document.querySelectorAll('button')]
      .filter((button) => button.getBoundingClientRect().height < 43.9)
      .map((button) => button.textContent),
  }));
  expect(layout).toEqual({ overflow: 0, small: [] });
}

export { expect };
