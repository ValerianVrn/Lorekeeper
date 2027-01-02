import type { Page } from '@playwright/test';
import {
  acted,
  begin,
  expect,
  expectGoodScreen,
  heroTurn,
  speedUp,
  test,
  toTales,
} from './helpers.ts';

async function openDuel(page: Page) {
  await begin(page);
  for (const name of ['Attacher le fil à la porte', 'Éteindre la torche et écouter', 'Combattre'])
    await page.getByRole('button', { name }).click();
}
const button = (page: Page, name: string) => page.getByRole('button', { name });

test('the first turn waits for the player, with buttons that say no number', async ({ page }) => {
  await openDuel(page);
  await expect(page.getByRole('heading', { name: 'Le Minotaure', exact: true })).toBeFocused();
  await heroTurn(page);
  await expect(page.getByText('Attaquer enlève de la vie')).toBeVisible();
  for (const action of await page.locator('.actions button').allInnerTexts())
    expect(action).not.toMatch(/\d/);
  await expect(button(page, 'Coup pour coup')).toHaveAttribute('aria-disabled', 'true');
  await expectGoodScreen(page);
  for (const name of ['Attaquer', 'Coup pour coup'])
    await expect(button(page, name)).toBeInViewport({ ratio: 1 });

  // Nothing moves while the player thinks
  const lives = await page.locator('.lives').innerHTML();
  await page.waitForTimeout(1500);
  expect(await page.locator('.lives').innerHTML()).toBe(lives);
});

test('both fighters have the same room for their bars, on each side of the pause', async ({
  page,
}) => {
  await openDuel(page);
  await heroTurn(page);
  const box = async (selector: string) => {
    const found = await page.locator(selector).boundingBox();
    if (!found) throw new Error(`Not on the screen: ${selector}`);
    return found;
  };
  const [hero, opponent, pause] = [
    await box('.life.hero'),
    await box('.life.opponent'),
    await box('.duel-tools'),
  ];
  const { width } = page.viewportSize() ?? { width: 0 };
  expect(Math.abs(hero.width - opponent.width)).toBeLessThan(1.5);
  expect(Math.abs(hero.x - (width - opponent.x - opponent.width))).toBeLessThan(1.5);
  expect(pause.x).toBeGreaterThanOrEqual(hero.x + hero.width - 1);
  expect(pause.x + pause.width).toBeLessThanOrEqual(opponent.x + 1);
});

test('a duel goes on until one side falls', async ({ page }) => {
  await speedUp(page);
  await openDuel(page);
  const over = page
    .getByRole('button', { name: 'Continuer' })
    .or(page.getByRole('heading', { name: 'Tu tombes' }));
  const names = ['Ruser', 'Attaquer', 'Se protéger'];
  for (let turn = 0; turn < 60; turn++) {
    await over.or(page.getByText('À toi, Thésée')).waitFor();
    if (await over.isVisible()) break;
    const name = names.find((_, index) => index >= turn % names.length) ?? 'Attaquer';
    const chosen = (await button(page, name).getAttribute('aria-disabled')) === 'true';
    await button(page, chosen ? 'Attaquer' : name).click();
    await acted(page, over);
  }
  await expect(over).toBeVisible();
});

test('against Medusa, the winged sandals are kept for the blow that comes', async ({ page }) => {
  await speedUp(page);
  await begin(page, 4, 'duel-medusa', 'Méduse');
  await heroTurn(page);
  const sandals = button(page, 'Les sandales ailées');
  await expect(sandals).toBeInViewport({ ratio: 1 });
  await expect(button(page, 'Reflet de bronze')).toBeVisible();
  await expectGoodScreen(page);
  const over = page.locator('.duel-panel.won').or(page.getByRole('heading', { name: 'Tu tombes' }));
  for (let turn = 0; turn < 60 && (await sandals.getAttribute('data-off')); turn++) {
    await button(page, 'Avancer').click();
    await acted(page, over);
    await over.or(page.locator('.duel.choosing')).waitFor();
  }
  await sandals.click();
  await expect(sandals).toContainText('se recharge');
});

test('Medusa is reached step by step: the goal is explained, and she comes closer', async ({
  page,
}) => {
  await speedUp(page);
  await begin(page, 4, 'duel-medusa', 'Méduse');
  await heroTurn(page);
  await expect(page.getByText('But : Atteindre Méduse')).toBeVisible();
  await expect(button(page, 'Attaquer')).toHaveCount(0);
  await expectGoodScreen(page);
  const way = page.locator('.life.opponent .health');
  const steps = async () => Number((await way.innerText()).replace(/\D/g, ''));
  const size = async () => (await page.locator('.fighter .near').boundingBox())?.height ?? 0;
  const left = await steps();
  const far = await size();
  expect(left).toBeGreaterThan(40);
  expect(left).toBeLessThanOrEqual(60);
  await button(page, 'Avancer').click();
  await expect.poll(steps).toBeLessThan(left);
  // The goal was said once
  await expect(page.getByText('But : Atteindre Méduse')).toHaveCount(0);
  await expect.poll(size).toBeGreaterThan(far);
  // To the end: nothing is said of a health that she would lose
  const over = page.locator('.duel-panel.won').or(page.getByRole('heading', { name: 'Tu tombes' }));
  for (let turn = 0; turn < 60; turn++) {
    await over.or(page.locator('.duel.choosing')).first().waitFor();
    if (await over.count()) break;
    await expect(page.getByRole('status')).toContainText(/encore \d+ pas/);
    await button(
      page,
      (await page.locator('.hint span').count()) ? 'Se protéger' : 'Avancer',
    ).click();
    await acted(page, over);
  }
  await expect(over).toBeVisible();
});

test('an object says its name, then what it does, before it is used', async ({ page }) => {
  await speedUp(page);
  await openDuel(page);
  await heroTurn(page);
  const thread = button(page, 'Fil d’Ariane');
  await expect(thread).toHaveText('Fil');
  await thread.click();
  const sheet = page.getByRole('dialog', { name: 'Fil d’Ariane' });
  await expect(sheet).toContainText('Rend la vie perdue au dernier coup');
  await expectGoodScreen(page);
  // Nothing was lost yet, so it cannot be used
  await expect(button(page, 'Utiliser')).toHaveAttribute('aria-disabled', 'true');
  await button(page, 'Garder').click();
  await expect(sheet).toHaveCount(0);
  await heroTurn(page);

  const use = button(page, 'Utiliser');
  for (let turn = 0; turn < 20; turn++) {
    await button(page, 'Attaquer').click();
    await acted(page);
    await heroTurn(page);
    await thread.click();
    if ((await use.getAttribute('aria-disabled')) === 'false') break;
    await button(page, 'Garder').click();
  }
  await use.click();
  await expect(sheet).toHaveCount(0);
  // It stays at its place, and does nothing more
  await expect(thread).toHaveAccessibleName('Fil d’Ariane, déjà utilisé');
  await expect(thread).toHaveClass(/used/);
  // The duel goes on
  await heroTurn(page);
});

test('an object can be read while the opponent acts, and time stops', async ({ page }) => {
  await openDuel(page);
  await heroTurn(page);
  await button(page, 'Attaquer').click();
  await acted(page);
  await button(page, 'Fil d’Ariane').click();
  const lives = await page.locator('.lives').innerText();
  await page.waitForTimeout(3500);
  expect(await page.locator('.lives').innerText()).toBe(lives);
  await expect(page.locator('.duel.choosing')).toHaveCount(0);
  await button(page, 'Garder').click();
  await heroTurn(page);
});

test('a duel with reduced motion shows numbers and bars, and nothing moves', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openDuel(page);
  await heroTurn(page);
  await button(page, 'Attaquer').click();
  await expect(page.locator('.effect text')).toBeVisible();
  const moving = await page.evaluate(() =>
    document
      .getAnimations()
      .flatMap((animation) => (animation.effect as KeyframeEffect).getKeyframes())
      .filter((step) => step.transform && !String(step.transform).startsWith('scaleX')),
  );
  expect(moving).toEqual([]);
  await expectGoodScreen(page);
});

test('a hint shows while a big blow is being prepared, and only then', async ({ page }) => {
  await speedUp(page);
  await openDuel(page);
  const over = page.getByRole('heading', { name: 'Tu tombes' });
  const hint = page.locator('.hint span');
  const seen = { hint: 0, none: 0 };
  for (let turn = 0; turn < 30 && !(seen.hint && seen.none); turn++) {
    await over.or(page.locator('.duel.choosing')).waitFor();
    if (await over.isVisible()) break;
    const preparing = await page.locator('.fighter.preparing').count();
    await expect(hint).toHaveCount(preparing);
    if (preparing) {
      await expect(hint).toBeInViewport({ ratio: 1 });
      seen.hint++;
    } else seen.none++;
    await button(page, 'Se protéger').click();
    await acted(page, over);
  }
  expect(seen.hint).toBeGreaterThan(0);
  expect(seen.none).toBeGreaterThan(0);
});

test('a duel can be played with the keyboard', async ({ page, isMobile }) => {
  test.skip(isMobile, 'no keyboard on a phone');
  await speedUp(page);
  await openDuel(page);
  await heroTurn(page);
  // Full screen, guide, pause, then the actions
  for (let press = 0; press < 4; press++) await page.keyboard.press('Tab');
  await expect(button(page, 'Attaquer')).toBeFocused();
  const health = page.locator('.life.opponent .health');
  const before = await health.innerText();
  await page.keyboard.press('Enter');
  await expect(health).not.toHaveText(before);
  await heroTurn(page);
  await expect(button(page, 'Attaquer')).toBeFocused();
});

test('health is shown as stacked bars of 250, with one square per full bar left', async ({
  page,
}) => {
  await begin(page, 9);
  for (const name of ['Attacher le fil', 'Éteindre la torche', 'Combattre'])
    await button(page, name).click();
  await heroTurn(page);
  for (const side of ['hero', 'opponent']) {
    const life = page.locator(`.life.${side}`);
    const bars = Math.ceil(Number(await life.locator('.health').innerText()) / 250);
    await expect(life.locator('.life-bar .held')).toHaveCount(bars);
    await expect(life.locator('.life-left i')).toHaveCount(bars - 1);
    await expect(life.locator('.life-left .reached')).toHaveCount(0);
  }
  // The same colour is worth as much on both sides
  const colours = (side: string) =>
    page
      .locator(`.life.${side} .life-bar .held`)
      .evaluateAll((all) => all.map((bar) => getComputedStyle(bar).backgroundColor));
  const [hero, opponent] = [await colours('hero'), await colours('opponent')];
  expect(opponent.slice(0, hero.length)).toEqual(hero.slice(0, opponent.length));
  await expectGoodScreen(page);
});

test('a blow leaves a white trace, and empties the square of the bar it reaches', async ({
  page,
}) => {
  await begin(page, 9);
  for (const name of ['Attacher le fil', 'Éteindre la torche', 'Combattre'])
    await button(page, name).click();
  await heroTurn(page);
  const life = page.locator('.life.opponent');
  // In the order they stop: the colour first, then the trace it leaves
  await page.evaluate(() => {
    const root = document.documentElement;
    addEventListener('transitionend', ({ target }) => {
      if (target instanceof Element && target.closest('.life.opponent .life-bar'))
        root.dataset.ended = `${root.dataset.ended ?? ''} ${target.classList[0]}`;
    });
  });
  const before = await life.locator('.health').innerText();
  await button(page, 'Attaquer').click();
  await expect(life.locator('.health')).not.toHaveText(before);
  await expect(page.locator('html')).toHaveAttribute('data-ended', / held.* lost/);
  const widths = (part: string) =>
    life
      .locator(part)
      .evaluateAll((all) => all.map((bar) => Math.round(bar.getBoundingClientRect().width)));
  expect(await widths('.lost')).toEqual(await widths('.held'));
  // A square is emptied when the bar it stands for is reached
  const health = Number(await life.locator('.health').innerText());
  const squares = await life.locator('.life-left i').count();
  await expect(life.locator('.life-left .reached')).toHaveCount(
    squares - Math.ceil(health / 250) + 1,
  );
});

test('a trick that is ready shows until an attack uses it, half empty once a blow weakens it', async ({
  page,
}) => {
  await speedUp(page);
  await openDuel(page);
  const sign = page.locator('.trick-sign');
  const attack = button(page, 'Attaquer');
  const seen = { whole: false, guarded: false, weakened: false };
  const over = page
    .getByRole('heading', { name: 'Tu tombes' })
    .or(page.getByRole('button', { name: 'Continuer' }));
  /** False when a blow has just ended the duel: it starts again */
  const nextTurn = async () => {
    await acted(page, over);
    await over.or(page.locator('.duel.choosing')).first().waitFor();
    if (!(await over.count())) return true;
    await page.reload();
    await toTales(page);
    await button(page, 'Reprendre').click();
    await heroTurn(page);
    return false;
  };
  await heroTurn(page);
  await expect(sign).toBeHidden();
  await expect(attack).not.toHaveClass(/ready/);
  for (let round = 0; round < 30 && !Object.values(seen).every(Boolean); round++) {
    await button(page, 'Ruser').click();
    if (!(await nextTurn())) continue;
    await expect(sign).toBeVisible();
    await expect(attack).toHaveClass(/ready/);
    const text = (await sign.innerText()) + (await sign.locator('.hidden').textContent());
    if (text.includes('affaibli')) {
      seen.weakened = true;
      await expect(sign.locator('.trick-dot')).toHaveAttribute('style', /50%/);
      await expect(page.getByRole('status')).toContainText('Un coup a affaibli la ruse');
      await expectGoodScreen(page);
    } else {
      seen.whole = true;
      expect(text).toContain('Une ruse est prête');
      await expect(sign.locator('.trick-dot')).toHaveAttribute('style', /100%/);
    }
    // A guard leaves it there, and protects it too
    await button(page, 'Se protéger').click();
    if (!(await nextTurn())) continue;
    await expect(sign).toBeVisible();
    expect(await sign.locator('.hidden').textContent()).toContain(
      text.includes('affaibli') ? 'affaibli' : 'prête',
    );
    seen.guarded = true;
    await attack.click();
    if (!(await nextTurn())) continue;
    await expect(sign).toBeHidden();
  }
  expect(seen).toEqual({ whole: true, guarded: true, weakened: true });
});
