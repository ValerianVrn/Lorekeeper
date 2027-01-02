import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { parse } from 'yaml';
import {
  aidsSchema,
  cyclesSchema,
  type Episode,
  episodeSchema,
  heroesSchema,
  itemsSchema,
  mythologySchema,
  opponentsSchema,
  textsSchema,
  tradeSchema,
  weaponsSchema,
} from '../../content/schema.ts';
import { ICON_NAMES, OBJECTS } from '../../src/art/icons.tsx';
import {
  CARDS,
  FIGURES,
  FORGES,
  LANDS,
  MOMENTS,
  PLACES,
  POSTERS,
  STALLS,
  WEAPONS,
} from '../../src/art/registry.tsx';
import { EMBLEMS } from '../../src/art/shared/emblems.tsx';
import { greece, type Mythology, mythologies } from '../../src/content.ts';
import { IMPROVEMENTS, TECHNIQUE_IDS, WEAPON_EFFECTS } from '../../src/rules/constants.ts';

const file = (path: string) => parse(readFileSync(`content/${path}`, 'utf8'));
const MYTHOLOGIES: [string, Mythology][] = [['greek', greece]];
const words = (text: string) => text.split(/\s+/).filter((word) => /\p{L}/u.test(word)).length;

test('every mythology has a name, a symbol, and a poster and a place once it is made', () => {
  expect(mythologies.length).toBeGreaterThan(1);
  for (const { id, emblem, poster, land, market, forge, content } of mythologies) {
    mythologySchema.parse(file(`${id}/mythology.yaml`));
    expect(EMBLEMS).toHaveProperty(emblem);
    expect(Boolean(poster)).toBe(Boolean(content));
    if (poster) expect(POSTERS).toHaveProperty(poster);
    expect(Boolean(land)).toBe(Boolean(content));
    if (land) expect(LANDS).toHaveProperty(land);
    expect(Boolean(market)).toBe(Boolean(content));
    if (market) expect(STALLS).toHaveProperty(market);
    expect(Boolean(forge)).toBe(Boolean(content));
    if (forge) expect(FORGES).toHaveProperty(forge);
    for (const sign of ['map', 'forge', 'market', 'market-of', 'bronze']) content?.text(sign);
  }
});

describe.each(MYTHOLOGIES)('%s', (name, mythology) => {
  test('the numbers of the forge are those of the rules', () => {
    const E = WEAPON_EFFECTS;
    const percent = (share: number) => (Math.round(share * 1000) / 10).toLocaleString('fr');
    const said: [string, string][] = [
      ['riposte', `+${percent(E.riposte.blow - 1)}`],
      ['opening', `+${percent(E.opening.blow - 1)}`],
      ['surge', `+${percent(E.surge.power)}`],
      ['thrust', `+${percent(E.thrust.blow - 1)}`],
      ['composure', `+${percent(E.composure.speed - 1)}`],
      ['balance', `−${percent(1 - E.balance.slow)}`],
      ['pounding', `+${percent(E.pounding.blow - 1)}`],
      ['breach', `−${percent(E.breach.defense)}`],
      ['hook', `−${percent(1 - E.hook.left)}`],
    ];
    for (const [effect, number] of said)
      expect(mythology.text(`effects.${effect}.what`).replace(/\s/g, ' ')).toContain(`${number} %`);
  });

  test('shared files follow the format, and everything has a name', () => {
    heroesSchema.parse(file(`${name}/heroes.yaml`));
    opponentsSchema.parse(file(`${name}/opponents.yaml`));
    itemsSchema.parse(file(`${name}/items.yaml`));
    aidsSchema.parse(file(`${name}/aids.yaml`));
    textsSchema.parse(file(`${name}/texts.fr.yaml`));
    const { text } = mythology;
    for (const id in mythology.heroes)
      for (const key of [
        'name',
        'ability',
        'ability-used',
        'power.title',
        'power.why',
        'power.when',
        'power.does',
      ])
        text(`heroes.${id}.${key}`);
    for (const { power } of Object.values(mythology.heroes)) {
      expect(PLACES).toHaveProperty(power.place);
      expect(ICON_NAMES).toContain(power.when);
    }
    for (const [id, { fails }] of Object.entries(mythology.opponents))
      for (const key of ['name', 'habit', ...(fails ? ['fails'] : [])])
        text(`opponents.${id}.${key}`);
    for (const id of TECHNIQUE_IDS)
      for (const key of ['name', 'short', 'effect', 'used']) text(`techniques.${id}.${key}`);
    for (const id in mythology.items)
      for (const key of ['name', 'short']) text(`items.${id}.${key}`);
    tradeSchema.parse(file(`${name}/trade.yaml`));
    weaponsSchema.parse(file(`${name}/weapons.yaml`));
    for (const [id, { tale, traits, improvements }] of Object.entries(mythology.weapons)) {
      for (const key of ['name', 'short']) text(`weapons.${id}.${key}`);
      for (const trait of traits)
        for (const key of ['name', 'guide']) text(`traits.${trait}.${key}`);
      expect(WEAPONS).toHaveProperty(id);
      // Three steps, each with two effects, and never the same one twice in a weapon
      expect(new Set(improvements.flat()).size).toBe(2 * IMPROVEMENTS);
      for (const effect of improvements.flat())
        for (const key of ['name', 'when', 'what']) text(`effects.${effect}.${key}`);
      if (tale) expect(mythology.episodes.map((episode) => episode.id)).toContain(tale);
    }
    // One shape each, and never the same thing under two names
    const things = [mythology.weapons, mythology.items, mythology.aids].flatMap(Object.keys);
    for (const id of things) expect(OBJECTS).toHaveProperty(id);
    expect(new Set(things).size).toBe(things.length);
    const names = [
      ...Object.keys(mythology.weapons).map((id) => text(`weapons.${id}.name`)),
      ...Object.keys(mythology.items).map((id) => text(`items.${id}.name`)),
      ...Object.keys(mythology.aids).map((id) => text(`aids.${id}.name`)),
    ];
    expect(new Set(names).size).toBe(names.length);
    for (const id in mythology.aids)
      for (const key of ['name', 'short', 'effect', 'used']) text(`aids.${id}.${key}`);
  });

  test('every cycle and tale has a name, and every made episode is in a cycle', () => {
    cyclesSchema.parse(file(`${name}/cycles.yaml`));
    const { text, cycles } = mythology;
    const tales = cycles.flatMap(({ episodes }) => episodes.map(({ id }) => id));
    expect(new Set(tales).size).toBe(tales.length);
    for (const id of tales) text(`tales.${id}`);
    for (const { id, card, poster } of cycles) {
      text(`cycles.${id}`);
      if (poster) expect(POSTERS).toHaveProperty(poster);
      if (!card) continue;
      expect(CARDS).toHaveProperty(card);
      for (const key of ['name', 'text', 'source']) text(`cards.${card}.${key}`);
    }
    for (const { poster } of Object.values(mythology.opponents))
      if (poster) expect(POSTERS).toHaveProperty(poster);
    for (const { id, ending, text: own } of mythology.episodes) {
      expect(POSTERS).toHaveProperty(ending);
      expect(tales).toContain(id);
      expect(text(`tales.${id}`)).toBe(own('title'));
    }
  });

  describe.each(mythology.episodes.map((episode) => [episode.id, episode] as const))(
    '%s',
    (id, episode) => {
      const { text } = episode;

      test('the files follow the format', () => {
        episodeSchema.parse(file(`${episode.folder}/episode.yaml`));
        textsSchema.parse(file(`${episode.folder}/texts.fr.yaml`));
        expect(episode.folder.endsWith(id)).toBe(true);
        // Only a hero who fights has a profile and an ability
        if (episode.kind === 'battle') expect(mythology.heroes).toHaveProperty(episode.hero);
        mythology.text(`heroes.${episode.hero}.name`);
      });

      test('every path reaches the end, and every step can be reached', () => {
        const reached = new Set<string>();
        const follow = (step: string, path: string[]) => {
          if (step === 'end') return;
          expect(path, 'a path that turns in circles').not.toContain(step);
          reached.add(step);
          for (const next of nextSteps(episode, step)) follow(next, [...path, step]);
        };
        follow(episode.start, []);
        expect([...reached].sort()).toEqual(
          stepsOf(episode)
            .map((step) => step.id)
            .sort(),
        );
      });

      test('every drawing exists', () => {
        for (const { picture, choices } of episode.scenes) {
          const others = (choices ?? []).flatMap((c) => ('against' in c ? [c.picture] : []));
          for (const { place, figures } of [picture, ...others]) {
            expect(PLACES).toHaveProperty(place);
            for (const figure of figures) expect(FIGURES).toHaveProperty(figure.id);
          }
        }
        for (const duel of episode.duels) {
          expect(PLACES).toHaveProperty(duel.place);
          expect(FIGURES).toHaveProperty(duel.opponent);
        }
        if (episode.kind === 'story') expect(MOMENTS).toHaveProperty(episode.moment.drawing);
      });

      test('scenes have 60 to 80 words, outcome scenes 25 to 45, every choice a text and a clue', () => {
        for (const { id: scene, outcome, choices = [] } of episode.scenes) {
          text(`${scene}.title`);
          text(`${scene}.picture`);
          const length = text.all(`${scene}.text`).reduce((sum, line) => sum + words(line), 0);
          expect(length, scene).toBeGreaterThanOrEqual(outcome ? 25 : 60);
          expect(length, scene).toBeLessThanOrEqual(outcome ? 45 : 80);
          for (const choice of choices) {
            expect(words(text(`${scene}.${choice.id}.choice`))).toBeLessThan(10);
            text.all(choice.clue);
            if ('against' in choice)
              for (const key of ['chosen', 'against']) text(`${scene}.${choice.id}.${key}`);
          }
        }
      });

      test('each answer that changes a duel, or any of a story episode, has its own outcome scene, and one label per effect', () => {
        const outcomes: string[] = [];
        for (const { id: scene, choices = [] } of episode.scenes)
          for (const choice of choices) {
            if ('against' in choice) continue;
            if (episode.kind === 'story' || choice.effects) outcomes.push(choice.next);
            if (!choice.effects) continue;
            const labels = text.all(`${scene}.${choice.id}.labels`);
            expect(labels).toHaveLength(choice.effects.length);
            for (const label of labels) expect(words(label)).toBeLessThan(6);
          }
        const told = episode.scenes.filter(({ outcome }) => outcome).map((scene) => scene.id);
        expect(outcomes.sort()).toEqual(told.sort());
      });

      test('at most two choices contradict the myth, and never both answers of one scene', () => {
        const against = episode.scenes.map(
          ({ choices = [] }) => choices.filter((choice) => 'against' in choice).length,
        );
        expect(against.reduce((sum, count) => sum + count, 0)).toBeLessThanOrEqual(2);
        episode.scenes.forEach(({ choices }, index) => {
          if (choices) expect(against[index]).toBeLessThan(choices.length);
        });
      });

      test('a new place, and what follows a duel, say how we got there in 10 to 30 words', () => {
        const places = new Map(episode.scenes.map((scene) => [scene.id, scene.picture.place]));
        const steps = stepsOf(episode);
        const moment = episode.kind === 'story' ? [episode.moment.id] : [];
        for (const step of [...episode.scenes.map((scene) => scene.id), ...moment, 'end']) {
          const key = `${step === 'end' ? 'ending' : step}.opening`;
          if (step === episode.start) {
            text(`${key}.name`);
            continue;
          }
          const before = steps.filter(({ id: other }) => nextSteps(episode, other).includes(step));
          const place = places.get(step);
          const moves = before.some(({ id: other }) => places.get(other) !== place);
          if (moves || step === 'end') text(`${key}.link`);
          if (!text.has(key)) continue;
          expect(words(text(`${key}.name`)), step).toBeLessThan(6);
          const length = words(text(`${key}.link`));
          expect(length, step).toBeGreaterThanOrEqual(10);
          expect(length, step).toBeLessThanOrEqual(30);
        }
      });

      test('the story ends with 60 to 100 words', () => {
        for (const key of ['title', 'picture']) text(`ending.${key}`);
        const length = text.all('ending.text').reduce((sum, line) => sum + words(line), 0);
        expect(length).toBeGreaterThanOrEqual(60);
        expect(length).toBeLessThanOrEqual(100);
      });

      test('every card and every item can be won, and every card has facts and a source', () => {
        const cards = episode.cards.map((card) => card.id);
        expect(new Set(cards).size).toBe(cards.length);
        const kinds = episode.cards.map(({ kind }) => kind);
        const wanted = episode.kind === 'story' ? ['story'] : ['story', 'medium', 'hard'];
        for (const kind of wanted) expect(kinds).toContain(kind);
        const chosen = episode.scenes.flatMap(({ choices = [] }) =>
          choices.flatMap((choice) => ('card' in choice && choice.card ? [choice.card] : [])),
        );
        const scenario = episode.cards.flatMap(({ id: card, kind }) =>
          kind === 'scenario' ? [card] : [],
        );
        expect(chosen.sort()).toEqual(scenario.sort());
        for (const card of cards) {
          expect(CARDS).toHaveProperty(card);
          text(`cards.${card}.name`);
          text(`cards.${card}.source`);
          const sentences = text(`cards.${card}.text`).split(/[.!?](?:\s|$)/).length - 1;
          expect(sentences, card).toBeGreaterThanOrEqual(2);
          expect(sentences, card).toBeLessThanOrEqual(4);
        }
        if (episode.kind === 'story') {
          if (episode.item) expect(mythology.items[episode.item]?.rarity).toBe('unique');
          return;
        }
        const { easy, medium, hard } = episode.items;
        const rarities = [easy, medium, hard].map((item) => mythology.items[item]?.rarity);
        expect(rarities).toEqual(['common', 'rare', 'unique']);
      });

      test.runIf(episode.kind === 'story')('the strong moment has its few words, in order', () => {
        if (episode.kind !== 'story') return;
        const { id: moment, words: times, last } = episode.moment;
        for (const key of ['title', 'picture', 'hold']) text(`${moment}.${key}`);
        const [said, stopped, end] = ['words', 'pauses', 'last'].map((key) =>
          text.all(`${moment}.${key}`),
        );
        expect(said).toHaveLength(times.length);
        // Stopping at the last words brings the end
        expect(stopped).toHaveLength(times.length - 1);
        expect(end).toHaveLength(last.length);
        for (const line of [said, stopped, end].flat())
          expect(words(line ?? '')).toBeLessThanOrEqual(16);
      });

      test('duels have an opponent, their objects and enough short hints', () => {
        for (const duel of episode.duels) {
          expect(mythology.opponents).toHaveProperty(duel.opponent);
          for (const aid of duel.aids) expect(mythology.aids).toHaveProperty(aid);
          const { style, habit } = mythology.opponents[duel.opponent] ?? {};
          for (const kind of habit === 'charges-again' ? ['hints', 'again'] : ['hints']) {
            const lines = text.all(`${duel.id}.${kind}`);
            expect(lines.length).toBeGreaterThanOrEqual(3);
            for (const line of lines) expect(words(line)).toBeLessThan(8);
          }
          const keys = ['title', 'picture', 'announce', 'victory', 'attack', 'big'];
          if (habit === 'strikes-twice') keys.push('second', 'second-softened');
          if (style === 'guarded') keys.push('protect');
          if (habit === 'thorny-guard') keys.push('answer', 'answer-softened');
          for (const key of [...keys, 'attack-softened', 'big-softened']) text(`${duel.id}.${key}`);
        }
      });
    },
  );
});

test('a content folder without its files is noticed', () => {
  for (const { folder } of greece.episodes) {
    expect(existsSync(`content/${folder}/research.md`)).toBe(true);
    expect(existsSync(`content/${folder}/episode.md`)).toBe(true);
  }
});

const stepsOf = (episode: Episode) => [
  ...episode.scenes,
  ...episode.duels,
  ...(episode.kind === 'story' ? [episode.moment] : []),
];

function nextSteps(episode: Episode, id: string): string[] {
  const scene = episode.scenes.find((candidate) => candidate.id === id);
  if (scene?.choices) return scene.choices.flatMap((c) => ('next' in c ? [c.next] : []));
  const step = stepsOf(episode).find((candidate) => candidate.id === id);
  if (!step?.next) throw new Error(`${id} does not exist, or leads nowhere`);
  return [step.next];
}
