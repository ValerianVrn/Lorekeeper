import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { parse } from 'yaml';
import type { Texts } from '../../content/schema.ts';
import { ui } from '../../src/content.ts';
import { reader } from '../../src/texts.ts';

test('every name between braces is replaced, with a hyphen or not', () => {
  const text = reader({ life: '{hero} : {opponent-health} sur {most}' });
  expect(text('life', { hero: 'Thésée', 'opponent-health': 12, most: 30 })).toBe(
    'Thésée\u00a0: 12 sur 30',
  );
  const lives = { hero: 'A', health: 1, most: 2, opponent: 'B' };
  const said = ui('duel.lives', { ...lives, 'opponent-health': 3, 'opponent-most': 4 });
  expect(said).not.toContain('{');
});

/** Every text of a tree, with its key */
const leaves = (node: Texts | string | string[], key = ''): [string, string][] =>
  typeof node === 'string'
    ? [[key, node]]
    : Object.entries(node).flatMap(([name, child]) => leaves(child, key ? `${key}.${name}` : name));

test('only the narrator says « tu », in the menus as in the shared texts', () => {
  const read = (file: string) => parse(readFileSync(`content/${file}`, 'utf8')) as Texts;
  const texts = [
    ...leaves(read('interface.fr.yaml')),
    ...leaves(read('greek/texts.fr.yaml'), 'greek'),
  ];
  expect(texts.length).toBeGreaterThan(200);
  const familiar = /(?<!\p{L})(?:(?:tu|te|ton|ta|tes|toi)(?!\p{L})|t[’'])/iu;
  for (const text of ['À toi', 'Tes cartes', 'Il t’aide']) expect(text).toMatch(familiar);
  for (const text of ['Attaquer', 'Votre tour', 'Toits', 'c’est tout'])
    expect(text).not.toMatch(familiar);
  /** The duel's own lines, and the defeat (intent.md, « Speaking to the player ») */
  const narrator = [
    'defeat.title',
    'duel.advance.done',
    'duel.attack.broke',
    'duel.attack.done',
    'duel.dodged',
    'duel.fallen',
    'duel.protect.done',
    'duel.pushed',
    'duel.trick.done',
    'duel.turn',
    'greek.aids.ambrosia.used',
    'greek.aids.ariadne-thread.used',
    'greek.aids.maron-wine.used',
    'greek.opponents.deucalion.fails',
    'greek.opponents.sciron.fails',
    'greek.opponents.taurus.fails',
    'greek.techniques.charge.used',
    'greek.techniques.hold.used',
    'greek.techniques.kick.used',
    'greek.techniques.song.used',
  ];
  const found = texts.filter(([, text]) => familiar.test(text)).map(([key]) => key);
  expect(found.sort()).toEqual(narrator);
});
