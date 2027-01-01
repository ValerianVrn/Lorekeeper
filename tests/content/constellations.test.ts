import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { parse } from 'yaml';
import { constellationsSchema } from '../../content/schema.ts';
import { FIGURES } from '../../src/art/registry.tsx';
import { greece } from '../../src/content.ts';
import { STATS, TECHNIQUE_IDS } from '../../src/rules/constants.ts';
import { light } from '../../src/rules/stars.ts';

const { constellations, cycles, episodes } = greece;
const tales = cycles.flatMap((cycle) => cycle.episodes.map(({ id }) => id));

test('the map follows the format: twelve constellations, one for each tale, and 93 stars', () => {
  constellationsSchema.parse(parse(readFileSync('content/greek/constellations.yaml', 'utf8')));
  expect(constellations).toHaveLength(12);
  expect(new Set(constellations.map(({ id }) => id)).size).toBe(12);
  expect(new Set(constellations.map(({ tale }) => tale)).size).toBe(12);
  for (const { tale } of constellations) expect(tales).toContain(tale);
  // What a figure needs is free; what the whole map gives is not
  for (const { id, stars } of constellations) {
    expect(stars.length, id).toBeGreaterThanOrEqual(5);
    expect(stars.length, id).toBeLessThanOrEqual(12);
  }
  expect(constellations.flatMap(({ stars }) => stars)).toHaveLength(93);
});

test('each stat is the main one of two constellations', () => {
  const main = constellations.map(({ id, stars }) => {
    const counts = STATS.map((stat) => stars.filter((star) => star.stat === stat).length);
    // About half of the main stat, then the second, then the third
    const [first = 0, second = 0, third = 0, ...none] = [...counts].sort((a, b) => b - a);
    expect(none, id).toEqual([0, 0, 0]);
    expect(first, id).toBeGreaterThan(second);
    expect(Math.abs(first - stars.length / 2), id).toBeLessThanOrEqual(1);
    expect(second, id).toBeGreaterThanOrEqual(third);
    expect(third, id).toBeGreaterThanOrEqual(1);
    return STATS[counts.indexOf(first)];
  });
  for (const stat of STATS) expect(main.filter((each) => each === stat)).toHaveLength(2);
});

test('an ability comes with its tale, neither before nor after', () => {
  for (const { id, tale, ability, figure } of constellations) {
    const made = episodes.some((episode) => episode.id === tale);
    expect(Boolean(ability), tale).toBe(made);
    expect(Boolean(figure), tale).toBe(made);
    if (figure) expect(FIGURES).toHaveProperty(figure);
    for (const key of made ? ['name', 'ability', 'effect'] : ['name'])
      greece.text(`constellations.${id}.${key}`);
  }
  const abilities = constellations.flatMap(({ ability }) => ability ?? []);
  expect(new Set(abilities).size).toBe(abilities.length);
});

test('the name of an ability belongs to nothing else, not even those still to come', () => {
  const rows = readFileSync('docs/greek-cycles.md', 'utf8').split('\n## ');
  const map = rows.find((part) => part.startsWith('Constellations\n'))?.split('\n') ?? [];
  const planned = map
    .filter((line) => /^\| .+ \| \d+ \|/.test(line))
    .map((line) => line.split(' | ')[4]?.replaceAll("'", '’') ?? '');
  expect(planned).toHaveLength(12);
  const shown = constellations
    .filter(({ ability }) => ability)
    .map(({ id }) => greece.text(`constellations.${id}.ability`));
  for (const name of shown) expect(planned).toContain(name);
  const names = (kind: string, ids: object, key = 'name') =>
    Object.keys(ids).map((id) => greece.text(`${kind}.${id}.${key}`));
  const fighters = Object.entries(greece.heroes).filter(([, { ability }]) => ability);
  const others = [
    ...names('items', greece.items),
    ...names('aids', greece.aids),
    ...TECHNIQUE_IDS.map((id) => greece.text(`techniques.${id}.name`)),
    ...names('heroes', Object.fromEntries(fighters), 'ability'),
    ...names('opponents', greece.opponents, 'habit'),
  ];
  expect(others.length).toBeGreaterThan(25);
  for (const name of new Set([...planned, ...shown])) expect(others).not.toContain(name);
  expect(new Set(planned).size).toBe(planned.length);
});

describe.each(constellations)('$id', (constellation) => {
  const { stars, lines } = constellation;

  test('begins at one end, and every star can be reached', () => {
    expect(lines.filter((line) => line.includes(0))).toHaveLength(1);
    let lit = {};
    for (let turn = 0; turn < stars.length; turn++)
      for (const place of stars.keys()) lit = light(constellation, lit, place);
    expect(Object.values(lit).flat()).toHaveLength(stars.length);
  });

  test('has lines between its own stars, each once', () => {
    const named = lines.map(([a, b]) => [Math.min(a, b), Math.max(a, b)].join());
    expect(new Set(named).size).toBe(lines.length);
    for (const [a, b] of lines) {
      expect(a).not.toBe(b);
      expect(stars[a] && stars[b]).toBeTruthy();
    }
  });

  test('leaves room for a thumb around each star, and keeps away from the others', () => {
    const others = constellations.filter((each) => each !== constellation);
    for (const [index, { x, y }] of stars.entries()) {
      for (const near of stars.slice(index + 1))
        expect(Math.hypot(near.x - x, near.y - y)).toBeGreaterThanOrEqual(55);
      for (const near of others.flatMap((each) => each.stars))
        expect(Math.hypot(near.x - x, near.y - y)).toBeGreaterThanOrEqual(45);
    }
  });
});
