import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the game opens, without error or outside request', async ({ page, baseURL }) => {
  const problems: string[] = [];
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('request', (request) => {
    if (!request.url().startsWith(baseURL ?? '')) problems.push(request.url());
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Lorekeeper' })).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(problems).toEqual([]);
});
