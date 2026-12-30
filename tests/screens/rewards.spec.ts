import {
  begin,
  expect,
  expectGoodScreen,
  jump,
  leaveSetup,
  openSetup,
  play,
  remember,
  test,
} from './helpers.ts';

test('the first win: the end of the story, then everything it gives', async ({ page }) => {
  await begin(page, 1, 'end');
  await expect(page.getByRole('heading', { name: 'La voile noire' })).toBeFocused();
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Continuer' }).click();

  await expect(page.getByRole('heading', { name: 'Le Minotaure' })).toBeFocused();
  const rewards = page.locator('main');
  for (const text of ['+600 XP', '+45', '+15', 'Sandales d’Égée', 'Moyen', 'Débloqué'])
    await expect(rewards).toContainText(text);
  await expect(page.locator('.medal')).toHaveText(/4$/);
  await expect(page.locator('.myth-card')).toHaveText(['Le Minotaure']);
  await expectGoodScreen(page);

  // Everything is already saved
  await page.reload();
  await play(page);
  await expect(page.getByRole('button', { name: /^Moyen/ })).toBeEnabled();
  await expect(page.getByText('Points à placer : 20', { exact: true })).toBeAttached();
});

test.describe('at their real pace', () => {
  test.use({ pace: 'real' });

  test('rewards come one after the other, and a tap shows them all', async ({ page }) => {
    await begin(page, 1, 'end');
    const goOn = page.getByRole('button', { name: 'Continuer' });
    for (let screen = 0; screen < 2; screen++) {
      const here = page.locator(screen ? '.ending' : '.curtain');
      await here.waitFor();
      if (screen) await expect(page.locator('.curtain')).toHaveCount(0);
      // Shows every word, then goes on
      await page.locator('body').click({ position: { x: 40, y: 100 }, force: true });
      await here.getByRole('button', { name: 'Continuer' }).click();
    }
    const medal = page.locator('.medal');
    await expect(medal).toHaveText(/1$/);
    const levels = await remember(page, '.medal');
    await expect(page.locator('.grown')).toBeHidden();
    await expect(goOn).toBeHidden();
    await expect(medal).toHaveText(/4$/, { timeout: 15_000 });
    // Each level rang on the way
    expect((await levels()).map((text) => text.slice(-1))).toEqual(['1', '2', '3', '4']);
    await expect(page.locator('.myth-card')).toBeHidden();
    await expect(page.locator('.grown')).toBeVisible();
    await page.locator('body').click({ position: { x: 20, y: 200 }, force: true });
    await expect(goOn).toBeVisible({ timeout: 1000 });
    await expect(page.locator('.myth-card')).toBeVisible();
    await expect(page.locator('.rewards')).toContainText('+600 XP');
    await expectGoodScreen(page);
  });

  test('with reduced motion, they are all there at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await begin(page, 1, 'end');
    for (const screen of ['.curtain', '.ending'])
      await page.locator(screen).getByRole('button', { name: 'Continuer' }).click();
    await expect(page.locator('.medal')).toHaveText(/4$/);
    await expect(page.locator('.won')).toBeVisible({ timeout: 300 });
    await expect(page.getByRole('button', { name: 'Continuer' })).toBeVisible({ timeout: 300 });
  });
});

test('a replay gives a consumable to choose', async ({ page }) => {
  await openSetup(page, 9);
  await page.getByRole('button', { name: 'Facile' }).click();
  await leaveSetup(page);
  await jump(page, 'end');
  await page.getByRole('button', { name: 'Continuer' }).click();
  await expect(page.getByRole('heading', { name: 'Choisis un consommable' })).toBeVisible();
  await expectGoodScreen(page);
  await page.getByRole('button', { name: 'Moly' }).click();
  await expect(page.getByRole('button', { name: 'Moly' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Continuer' }).click();

  await page.getByRole('button', { name: 'Jouer' }).click();
  await page.getByRole('button', { name: 'Choisis un consommable' }).click();
  await expect(page.getByRole('button', { name: 'Moly' })).toContainText('×3');
});
