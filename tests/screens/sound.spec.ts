import type { Page } from '@playwright/test';
import { begin, expect, speedUp, test } from './helpers.ts';

/** Counts the sounds that start, since a test cannot hear them */
const listen = (page: Page) =>
  page.addInitScript(() => {
    const { start } = AudioScheduledSourceNode.prototype;
    AudioScheduledSourceNode.prototype.start = function (...when) {
      document.documentElement.dataset.sounds = String(
        1 + Number(document.documentElement.dataset.sounds ?? 0),
      );
      start.apply(this, when);
    };
  });
const heard = (page: Page) =>
  page.evaluate(() => Number(document.documentElement.dataset.sounds ?? 0));

test('a blow is heard, unless sounds are off', async ({ page }) => {
  await listen(page);
  await speedUp(page, 10);
  await begin(page, 1, 'duel-minotaur');
  const attack = page.getByRole('button', { name: 'Attaquer' });
  await page.getByText('À toi, Thésée').waitFor();
  await attack.click();
  await expect.poll(() => heard(page)).toBeGreaterThan(3);

  await page.getByRole('button', { name: 'Pause' }).click();
  await page.getByRole('button', { name: 'Réglages' }).click();
  await page.getByRole('switch', { name: 'Effets sonores' }).click();
  await page.keyboard.press('Escape');
  const before = await heard(page);
  await page.getByRole('button', { name: 'Reprendre' }).click();
  await page.getByText('À toi, Thésée').waitFor();
  await attack.click();
  await page.getByText('À toi, Thésée').waitFor();
  expect(await heard(page)).toBe(before);
});
