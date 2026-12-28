import AxeBuilder from '@axe-core/playwright';
import { test as base, expect, type Page } from '@playwright/test';

/** Every test also fails on an error in the console, or a request to another site */
export const test = base.extend<{ quiet: undefined }>({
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

/** Leaves the hero setup without placing every point */
export async function leaveSetup(page: Page, name = 'Commencer') {
  await page.getByRole('button', { name }).click();
  await page.getByRole('button', { name: 'Commencer quand même' }).click();
}

/** From the poster to the first scene, with an example player */
export async function begin(page: Page, level = 1) {
  await page.goto('/');
  await page.getByRole('button', { name: `Niveau ${level}` }).click();
  await leaveSetup(page);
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

/** Accessible, nothing wider than the screen, every button at least 44 px high */
export async function expectGoodScreen(page: Page) {
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        // Neither the endless ones nor those a pause has stopped
        .filter(
          (animation) =>
            animation.playState === 'running' &&
            animation.effect?.getComputedTiming().iterations !== Infinity,
        )
        .map((animation) => animation.finished.catch(() => undefined)),
    ),
  );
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
