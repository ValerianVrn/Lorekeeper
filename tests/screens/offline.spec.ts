import { begin, expect, test } from './helpers.ts';

// Playwright's Safari cannot be cut from the network with a service worker
test.skip(({ browserName }) => browserName !== 'chromium');

test('the game opens and goes on without a connection', async ({ page, context }) => {
  await begin(page);
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await page.reload();
  await page.getByRole('button', { name: 'Entrer' }).click();
  await page.getByRole('button', { name: 'Reprendre' }).click();
  await expect(page.getByRole('button', { name: 'Attacher le fil' })).toBeVisible();
  const drawn = await page.evaluate(() => document.fonts.check('600 20px Cinzel'));
  expect(drawn).toBe(true);
  await context.setOffline(false);
});
