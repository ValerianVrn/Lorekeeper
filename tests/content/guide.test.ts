import { describe, expect, it } from 'vitest';
import { ICON_NAMES, OBJECTS } from '../../src/art/icons.tsx';
import { greece, ui } from '../../src/content.ts';
import { GUIDE } from '../../src/ui/settings/guide.ts';

describe('« Comment jouer »', () => {
  const entries = Object.values(GUIDE).flat();

  it('explains every icon of the game', () => {
    const icons = new Set(entries.map(({ icon }) => icon));
    expect(ICON_NAMES.filter((name) => !icons.has(name))).toEqual([]);
    const objects = new Set(entries.map(({ object }) => object));
    expect(Object.keys(OBJECTS).filter((id) => !objects.has(id as never))).toEqual([]);
  });

  it('explains the power of every hero', () => {
    const heroes = entries.filter(({ hero }) => hero);
    expect(heroes.map(({ id }) => id)).toEqual(Object.keys(greece.heroes));
    for (const { id, icon } of heroes) expect(icon).toBe(greece.heroes[id]?.ability);
  });

  it('has a name and one line for each', () => {
    for (const [tab, list] of Object.entries(GUIDE))
      for (const { id, object, hero, technique, ability, trait, effect } of list)
        if (!object && !hero && !technique && !ability && !trait && !effect)
          expect(ui(`guide.${tab}.${id}.name`) + ui(`guide.${tab}.${id}.text`)).toBeTruthy();
  });
});
