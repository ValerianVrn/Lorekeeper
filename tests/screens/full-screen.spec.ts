import type { Page } from '@playwright/test';
import { begin, expect, expectGoodScreen, test } from './helpers.ts';

const isFull = (page: Page) => page.evaluate(() => Boolean(document.fullscreenElement));

test('the game goes full screen, and comes back', async ({ page }) => {
  await page.goto('/?niveau=1');
  // Not on iPhone
  test.skip(!(await page.evaluate(() => document.fullscreenEnabled)), 'not allowed here');
  await page.getByRole('button', { name: 'Plein écran', exact: true }).click();
  await expect.poll(() => isFull(page)).toBe(true);
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Quitter le plein écran' }).click();
  await expect.poll(() => isFull(page)).toBe(false);
});

test('without full screen in the browser, there is no button', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(document, 'fullscreenEnabled', { value: false }),
  );
  await begin(page);
  await page.getByRole('button', { name: 'Pause' }).click();
  await expect(page.getByRole('button', { name: /plein écran/i })).toHaveCount(0);
});

test('full screen can be reached from the pause sheet', async ({ page }) => {
  await begin(page);
  test.skip(!(await page.evaluate(() => document.fullscreenEnabled)), 'not allowed here');
  await page.getByRole('button', { name: 'Pause' }).click();
  const sheet = page.getByRole('dialog');
  await sheet.getByRole('button', { name: 'Plein écran', exact: true }).click();
  await expect.poll(() => isFull(page)).toBe(true);
  await expect(sheet).toBeVisible();
});
