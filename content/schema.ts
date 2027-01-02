// The format of the content files. Checked by tests/content; the game itself only uses the types.
import { z } from 'zod';
import {
  ABILITIES,
  type AbilityId,
  CLUES,
  CONSTELLATION_ABILITIES,
  GOALS,
  HABITS,
  type HabitId,
  IMPROVEMENTS,
  ITEM_EFFECTS,
  LEAST_STARS,
  type Nature,
  PROFILES,
  type Profile,
  RARITIES,
  RESISTANCES,
  STATS,
  STYLES,
  type Style,
  TECHNIQUES,
  type TechniqueId,
  WEAPON_EFFECTS,
  WEAPON_TRAITS,
  type WeaponEffect,
  type WeaponTrait,
} from '../src/rules/constants.ts';

const id = z.string().regex(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/);
const keysOf = <Key extends string>(table: Record<Key, unknown>) =>
  z.enum(Object.keys(table) as [Key, ...Key[]]);

const technique = keysOf<TechniqueId>(TECHNIQUES);

const side = z.enum(['hero', 'opponent']);
const effect = z.union([
  z.strictObject({
    kind: z.enum(['full-bar', 'less-energy', 'more-health', 'less-health']),
    who: side,
  }),
  z.strictObject({ kind: z.literal('less-defense'), who: z.literal('opponent') }),
  z.strictObject({ kind: z.enum(['enraged', 'plain-hints']) }),
]);

/** From 0, as drawn, to 1, black */
const darkness = z.number().min(0).max(1).optional();

const picture = z.strictObject({
  place: id,
  /** Another light on the place, behind the figures */
  dark: darkness,
  figures: z.array(
    z.strictObject({
      id,
      expression: z.enum(['neutral', 'worried', 'determined', 'surprised']),
      x: z.number(),
      y: z.number(),
      /** 1 when left out */
      scale: z.number().positive().optional(),
      dark: darkness,
      /** Rushes towards the player when the scene opens */
      rush: z.literal(true).optional(),
    }),
  ),
});

const choice = z.union([
  z.strictObject({
    id,
    /** The text that hints at the better answer */
    clue: z.string(),
    effects: z.array(effect).optional(),
    /** Scenario card won by this answer, when the episode is finished */
    card: id.optional(),
    /**
     * Looks closer instead of changing a duel: a little more XP at the end. In a story episode, the
     * answer that uses a clue
     */
    noticed: z.literal(true).optional(),
    next: id,
  }),
  /** A choice that contradicts the myth: a short message, then back to the choice */
  z.strictObject({ id, clue: z.string(), against: z.literal(true), picture }),
]);

const scene = z
  .strictObject({
    id,
    part: z.number().int().positive(),
    /** Short scene that shows what a choice caused: a changed duel, or any answer of a story episode */
    outcome: z.literal(true).optional(),
    picture,
    choices: z.array(choice).min(2).optional(),
    /** Learned when the scene is left */
    technique: technique.optional(),
    next: id.optional(),
  })
  .refine((value) => Boolean(value.choices) !== Boolean(value.next), {
    message: 'A scene has either choices or a next step',
  });

const tuning = z.strictObject({
  health: z.number(),
  strength: z.number(),
  /** Share of turns spent preparing a big blow, when the style's own does not suit the duel */
  prepare: z.number().optional(),
});

const duel = z.strictObject({
  id,
  part: z.number().int().positive(),
  opponent: id,
  /** Another drawing of the hero in the duel, when he holds something he had not at the start */
  figure: id.optional(),
  place: id,
  /** What wins it: beating the opponent when left out, or reaching them, step by step */
  goal: z.enum(GOALS).optional(),
  /** Objects given for this duel only */
  aids: z.array(id),
  /** Learned when the duel is won */
  technique: technique.optional(),
  tuning: z.strictObject({ easy: tuning, medium: tuning, hard: tuning }),
  next: id,
});

/** One drawn moment that moves while a button is held. Its words are under its id, in the texts */
const moment = z
  .strictObject({
    id,
    part: z.number().int().positive(),
    /** Drawing that moves, from the registry */
    drawing: id,
    /** Where each of its `words` comes, from 0 to 1. At the last one, everything goes slower */
    words: z.array(z.number().min(0).max(1)).min(2),
    /** What happens at the end, whatever the player does: when each of its `last` words comes, and how long it takes, in seconds */
    last: z.array(z.number().nonnegative()).min(1),
    seconds: z.number().positive(),
    next: id,
  })
  .refine(({ words, last, seconds }) => rises(words) && rises([...last, seconds]), {
    message: 'Words come one after the other',
  });
const rises = ([first = 0, ...others]: number[]) =>
  first === 0 && others.every((value, index) => value > (others[index - 1] ?? first));

const shared = {
  id,
  hero: id,
  parts: z.number().int().positive(),
  start: id,
  scenes: z.array(scene).min(1),
  /** Drawing of the end of the story */
  ending: id,
};
const battle = z.strictObject({
  ...shared,
  kind: z.literal('battle'),
  /** Tales finished when a new player meets it: the balance is checked further there. The game itself counts those of the player */
  episodesBefore: z.number().int().nonnegative(),
  duels: z.array(duel).min(1),
  /** Item given by the first win at each difficulty */
  items: z.strictObject({ easy: id, medium: id, hard: id }),
  /** In the order of the collection. The cycle's own card is in cycles.yaml */
  cards: z.array(z.strictObject({ id, kind: z.enum(['story', 'scenario', 'medium', 'hard']) })),
});
const story = z
  .strictObject({
    ...shared,
    kind: z.literal('story'),
    duels: z.array(duel).max(0),
    moment,
    /** Unique item given by all the clues, when the myth has a famous one */
    item: id.optional(),
    /** Learned when the tale is finished */
    technique: technique.optional(),
    cards: z.array(z.strictObject({ id, kind: z.enum(['story', 'scenario']) })),
  })
  .refine(
    ({ scenes }) => {
      const clues = scenes.map(
        ({ choices = [] }) => choices.filter((each) => 'noticed' in each && each.noticed).length,
      );
      return Math.max(...clues) === 1 && clues.filter(Boolean).length === CLUES;
    },
    { message: `A story episode has ${CLUES} clues, in as many choices` },
  )
  .refine(
    ({ scenes }) =>
      scenes.every(({ choices = [] }) => choices.every((each) => !('effects' in each))),
    { message: 'A story episode has no duel to change' },
  );
export const episodeSchema = z.discriminatedUnion('kind', [battle, story]);

export const heroesSchema = z.record(
  id,
  z.strictObject({
    profile: keysOf<Profile>(PROFILES),
    ability: keysOf<AbilityId>(ABILITIES),
    /** The page that explains it: the place behind the hero, and the icon of when to use it */
    power: z.strictObject({ place: id, when: id }),
  }),
);
export const opponentsSchema = z.record(
  id,
  z
    .strictObject({
      style: keysOf<Style>(STYLES),
      /** How well they resist each blow: a human has about the hero's health, a monster more */
      nature: keysOf<Nature>(RESISTANCES),
      /** The way they fight, the techniques that answer it, and the one that does nothing to them */
      habit: keysOf<HabitId>(HABITS).optional(),
      answers: z.array(technique).min(1).optional(),
      fails: technique.optional(),
      /** Where and how large the opponent stands in a duel, in a place drawn in 690 by 600 */
      stand: z.strictObject({ x: z.number(), y: z.number(), scale: z.number().positive() }),
      /** Where they are at the start of the way, when the duel is won by reaching them, and what they sit on */
      far: z
        .strictObject({ x: z.number(), y: z.number(), scale: z.number().positive(), seat: id })
        .optional(),
      /** Strikes from afar: a look for the big blow, and no body that rushes forward */
      gaze: z.literal(true).optional(),
      /** Shown greyed after a defeat, instead of the opponent in the place of the duel */
      poster: id.optional(),
    })
    .refine(
      ({ habit, answers, fails }) =>
        Boolean(habit) === Boolean(answers) && Boolean(habit) === Boolean(fails),
      { message: 'A habit comes with the techniques that answer it, and the one that fails' },
    )
    .refine(({ answers = [], fails }) => !fails || !answers.includes(fails), {
      message: 'A technique cannot both answer a habit and fail',
    }),
);
export const itemsSchema = z.record(
  id,
  z
    .strictObject({
      stat: z.enum(STATS),
      rarity: z.enum(RARITIES),
      /** Replaces the share of its rarity (spec.md, section 3.6) */
      share: z.number().positive().optional(),
      effect: z.enum(ITEM_EFFECTS).optional(),
      heroes: z.array(id).optional(),
    })
    .refine((item) => Boolean(item.effect) === (item.rarity !== 'common'), {
      message: 'Rare and unique items have an effect, common ones do not',
    }),
);
const weaponEffect = keysOf<WeaponEffect>(WEAPON_EFFECTS);
/** In the order the game shows them: the first one is there from the start */
export const weaponsSchema = z
  .record(
    id,
    z.strictObject({
      /** Finishing it for the first time wins the weapon */
      tale: id.optional(),
      traits: z.array(keysOf<WeaponTrait>(WEAPON_TRAITS)).max(2),
      /** One step of the forge after the other: one effect or the other */
      improvements: z.array(z.tuple([weaponEffect, weaponEffect])).length(IMPROVEMENTS),
    }),
  )
  .refine((weapons) => Object.values(weapons).every(({ tale }, index) => !tale === (index === 0)), {
    message: 'Only the first weapon is there from the start',
  });
const wins = z.strictObject({ first: z.number().int(), later: z.number().int() });
const price = z.number().int().positive();
/** What bronze is won for, and what it pays for */
export const tradeSchema = z.strictObject({
  /** Each duel of a tale, when it is won */
  duels: z.strictObject({ easy: wins, medium: wins, hard: wins }),
  /** A story tale, the first time */
  story: z.number().int().nonnegative(),
  /** Each step of a weapon at the forge */
  improvements: z.array(price).length(IMPROVEMENTS),
  items: z.strictObject({ rare: price, unique: price }),
  consumable: price,
});
export const aidsSchema = z.record(
  id,
  z.strictObject({
    effect: z.enum(['heal', 'strengthen', 'cancel', 'recover']),
    consumable: z.boolean(),
  }),
);

export const mythologySchema = z.strictObject({
  /** Place in the list of mythologies */
  order: z.number().int().positive(),
  /** Its symbol, and the colour of its symbol */
  emblem: id,
  colour: z.string().regex(/^#[0-9a-f]{6}$/),
  /** Left out until the mythology is made: only its symbol is shown */
  poster: id.optional(),
  /** The drawing of its place, where « Entrer » leads. It comes with the poster */
  land: id.optional(),
  /** Who keeps its market, drawn. It comes with the poster */
  market: id.optional(),
  /** And its forge */
  forge: id.optional(),
});

export const cyclesSchema = z.array(
  z.strictObject({
    id,
    /** Episodes of the mythology to finish first, whichever they are. Open from the start when left out */
    opensAt: z.number().int().positive().optional(),
    /** The poster of the mythology when left out */
    poster: id.optional(),
    /** Card won by finishing every episode of the cycle */
    card: id.optional(),
    episodes: z.array(z.strictObject({ id, sensitive: z.literal(true).optional() })).min(1),
  }),
);

/** The map of a mythology, in the order the player turns its pages */
export const constellationsSchema = z.array(
  z.strictObject({
    id,
    /** The tale that opens it */
    tale: id,
    /** Given once every star is lit. Left out until the tale is made */
    ability: z.enum(CONSTELLATION_ABILITIES).optional(),
    /** Who stands behind the stars, from the registry. It comes with the ability */
    figure: id.optional(),
    /** Moves its name sideways on the whole map, when another one is near */
    'name-shift': z.number().optional(),
    /** In their order: the first can be lit at once */
    stars: z
      .array(z.strictObject({ stat: z.enum(STATS), x: z.number(), y: z.number() }))
      .min(LEAST_STARS),
    /** Pairs of places in `stars` */
    lines: z.array(z.tuple([z.number().int(), z.number().int()])).min(1),
  }),
);

/** A tree of texts: a leaf is one text, or a list of paragraphs or variants */
export interface Texts {
  [key: string]: string | string[] | Texts;
}
export const textsSchema: z.ZodType<Texts> = z.lazy(() =>
  z.record(z.string(), z.union([z.string(), z.array(z.string()), textsSchema])),
);

export type Battle = z.infer<typeof battle>;
export type Story = z.infer<typeof story>;
export type Episode = Battle | Story;
export type Moment = z.infer<typeof moment>;
export type Scene = z.infer<typeof scene>;
export type Choice = z.infer<typeof choice>;
export type Duel = z.infer<typeof duel>;
export type Picture = z.infer<typeof picture>;
export type Heroes = z.infer<typeof heroesSchema>;
export type Opponents = z.infer<typeof opponentsSchema>;
export type Items = z.infer<typeof itemsSchema>;
export type MythologyFile = z.infer<typeof mythologySchema>;
export type Cycles = z.infer<typeof cyclesSchema>;
export type Cycle = Cycles[number];
export type Constellations = z.infer<typeof constellationsSchema>;
export type Constellation = Constellations[number];
export type Weapons = z.infer<typeof weaponsSchema>;
export type Trade = z.infer<typeof tradeSchema>;
export type Aids = z.infer<typeof aidsSchema>;
