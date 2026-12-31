import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';

const road = greece.episodes.find(({ id }) => id === 'road-to-athens');
if (!road) throw new Error('No tale');
const CLUB = 'theseus-club';
const held = road.scenes.flatMap(({ id, picture }) =>
  picture.figures.some((figure) => figure.id === CLUB) ? [id] : [],
);

test('Thésée holds the club from Périphétès to the river, and puts it down to wrestle', () => {
  const after = road.scenes.slice(road.scenes.findIndex(({ id }) => id === 'isthmus'));
  const present = after.flatMap(({ id, picture }) =>
    picture.figures.some((figure) => figure.id.startsWith('theseus')) ? [id] : [],
  );
  expect(present.filter((id) => !held.includes(id))).toEqual(['out-of-breath', 'off-the-ground']);
  expect(held.every((id) => after.some((scene) => scene.id === id))).toBe(true);
  expect(held).not.toContain('banquet');
});

test('the club is in the duels that follow, and in no other tale', () => {
  const armed = greece.episodes.flatMap(({ duels }) => duels.filter(({ figure }) => figure));
  expect(armed.map(({ id, figure }) => [id, figure])).toEqual([
    ['duel-sciron', CLUB],
    ['duel-procrustes', CLUB],
  ]);
});

test('the pictures say it to a screen reader', () => {
  for (const step of [...held, 'duel-sciron', 'duel-procrustes'])
    expect(road.text(`${step}.picture`), step).toContain('massue');
});
