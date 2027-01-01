import type { Page } from '@playwright/test';
import { acted, expect } from './helpers.ts';

/** Plays one duel as an attentive player: a guard when a big blow comes, otherwise tricks and blows */
export async function fight(page: Page): Promise<'won' | 'lost'> {
  const won = page.locator('.duel-panel.won');
  const lost = page.getByRole('heading', { name: 'Tu tombes' });
  const press = (name: string) => page.locator('.actions').getByRole('button', { name }).click();
  const off = (name: string) =>
    page.locator('.actions').getByRole('button', { name }).getAttribute('data-off');
  // Theseus strikes back as soon as he can; Perseus keeps his dodge for the big blow
  const ability = await page.locator('.actions button').last().innerText();
  const dodges = ability.includes('sandales');
  const reaches = (await page.locator('.way-bar').count()) > 0;
  // What the choices changed is said in full
  const cut = await page
    .locator('.label')
    .evaluateAll((all) => all.filter((label) => label.scrollWidth > label.clientWidth + 1).length);
  expect(cut).toBe(0);
  for (let turn = 0; turn < 150; turn++) {
    await won.or(lost).or(page.locator('.duel.choosing')).waitFor();
    const understood = page.getByRole('button', { name: 'Compris' });
    if (await understood.isVisible()) await understood.click();
    if (await won.isVisible()) return 'won';
    if (await lost.isVisible()) return 'lost';
    const warned = (await page.locator('.hint span').count()) > 0;
    if (warned && dodges && !(await off(ability))) await press(ability);
    else if (warned && !(await off('Se protéger'))) await press('Se protéger');
    else if (!dodges && !(await off(ability))) await press(ability);
    else if (turn % 2 === 0 && !(await off('Ruser'))) await press('Ruser');
    else await press(reaches ? 'Avancer' : 'Attaquer');
    await acted(page, won.or(lost));
  }
  throw new Error('The duel never ends');
}

interface Way {
  /** Which answer to take in each scene, by its title. The first one otherwise */
  answers?: Record<string, number>;
  /** Called on every screen, before anything is pressed */
  look?: (title: string) => Promise<void>;
}

/** From the first scene to the end of the story. Gives the titles that were seen, and the defeats */
export async function playTale(page: Page, { answers = {}, look }: Way = {}) {
  const seen: string[] = [];
  let defeats = 0;
  /** Behind no black screen, with its buttons */
  const settled = async () => {
    await expect(page.locator('.curtain')).toHaveCount(0);
    await page.locator('.choices:not(.unseen), .duel, .poster.ending').first().waitFor();
  };
  for (let step = 0; step < 60; step++) {
    await settled();
    const title = (await page.locator('h1').first().innerText()).trim();
    if (await page.locator('.poster.ending').count()) return { seen, defeats };
    seen.push(title);
    await look?.(title);
    if (await page.locator('.duel').count()) {
      if ((await fight(page)) === 'lost') {
        defeats++;
        const again = page.getByRole('button', { name: /^Reprendre le duel|^Avec un peu/ });
        // In Hard, the tale starts again, with the same setup
        if (!(await again.count())) {
          await page.getByRole('button', { name: 'Recommencer le conte' }).click();
          await page.getByRole('button', { name: /^Commencer/ }).click();
        } else await again.first().click();
        continue;
      }
      await page.getByRole('button', { name: 'Continuer' }).click();
    } else {
      const choices = page.locator('.choices button');
      const count = await choices.count();
      await choices.nth(Math.min(answers[title] ?? 0, count - 1)).click();
      const back = page.getByRole('button', { name: 'Revenir au choix' });
      const moved = async () =>
        (await back.count()) > 0 || (await page.locator('h1').first().innerText()) !== title;
      await expect.poll(moved).toBe(true);
      if (await back.count()) {
        await look?.(`${title}, contre le mythe`);
        await back.click();
        await back.waitFor({ state: 'detached' });
        answers[title] = (answers[title] ?? 0) + 1;
        continue;
      }
    }
    await expect(page.locator('h1').first()).not.toHaveText(title);
  }
  throw new Error('The tale never ends');
}
