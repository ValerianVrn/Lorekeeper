// What the player owns, and what a run changes in it. Pure: each function gives a new save.
import type { Preparation } from './battle.ts';
import type { LoadedBattle, LoadedEpisode, LoadedStory, Mythology } from './content.ts';
import {
  CLUES,
  CONSUMABLES_PER_RUN,
  type ConstellationAbility,
  DIFFICULTIES,
  type Difficulty,
  MOST_OWNED,
  STARS_PER_LEVEL,
  STATS,
  type Stat,
  TECHNIQUES_PER_DUEL,
  type TechniqueId,
  type WeaponEffect,
} from './rules/constants.ts';
import {
  addXp,
  isOpen,
  nextDifficulty,
  noStory,
  noticedXp,
  type Progress,
  type StoryProgress,
  storyGains,
  type Wins,
  winXp,
} from './rules/progress.ts';
import {
  abilitiesOf,
  light,
  litIn,
  putOut,
  starStats,
  unlight,
  waitingStars,
} from './rules/stars.ts';
import { heroStats, itemSlots, profileStat, startingLevel } from './rules/stats.ts';
import { answered, type Run } from './run.ts';
import { newWorld, type PreparedRun, type Save, type SavedRun, type World } from './save/save.ts';
import { cycleCards, cycleStates, isFinished } from './unlocks.ts';

const without = <Entry>(table: Record<string, Entry>, id: string) => {
  const { [id]: _, ...others } = table;
  return others;
};

/** What the player has in a mythology: nothing yet, before its first tale */
export const worldOf = (save: Pick<Save, 'worlds'>, { id }: Pick<Mythology, 'id'>): World =>
  save.worlds[id] ?? newWorld();
const inWorld = (save: Save, { id }: Pick<Mythology, 'id'>, change: Partial<World>): Save => ({
  ...save,
  worlds: { ...save.worlds, [id]: { ...worldOf(save, { id }), ...change } },
});

export const winsOf = (save: Save, episode: string): Wins => save.wins[episode] ?? {};

/** Tales finished, replays included */
export const totalWins = ({ wins, stories }: Pick<Save, 'wins' | 'stories'>) =>
  [
    ...Object.values(wins).flatMap((each) => Object.values(each)),
    ...Object.values(stories).map(({ finished }) => finished),
  ].reduce((sum, count) => sum + count, 0);

export const storyOf = (save: Save, episode: string): StoryProgress =>
  save.stories[episode] ?? noStory();

/** Does this item work for this hero? */
export const suits = ({ items }: Pick<Mythology, 'items'>, id: string, hero: string) => {
  const item = items[id];
  return Boolean(item) && (!item?.heroes || item.heroes.includes(hero));
};

type Tales = Pick<Mythology, 'id' | 'cycles'>;

/** Other tales of the same mythology finished, battle or story, at any difficulty */
const otherTales = (save: Save, { cycles }: Tales, episode: string) =>
  cycles
    .flatMap(({ episodes }) => episodes)
    .filter(({ id }) => id !== episode && isFinished(save, id)).length;

/** The level of a difficulty: fixed by its first win, or the one it would have if the tale started now */
export const levelOf = (
  save: Save,
  mythology: Tales,
  episode: string,
  difficulty: Difficulty,
): number =>
  save.levels[episode]?.[difficulty] ??
  startingLevel(otherTales(save, mythology, episode), difficulty, worldOf(save, mythology).level);

/** The hardest difficulty that is open and suits the player's level */
export function suggestedDifficulty(
  save: Save,
  mythology: Tales,
  { id }: Pick<LoadedBattle, 'id'>,
): Difficulty {
  const wins = winsOf(save, id);
  const { level } = worldOf(save, mythology);
  const ready = DIFFICULTIES.filter(
    (difficulty) => isOpen(wins, difficulty) && levelOf(save, mythology, id, difficulty) <= level,
  );
  return ready.at(-1) ?? 'easy';
}

/** The constellations whose tale is finished */
export const openConstellations = (
  save: Pick<Save, 'wins' | 'stories'>,
  { constellations }: Pick<Mythology, 'constellations'>,
) => constellations.filter(({ tale }) => isFinished(save, tale));

/** The map is there from the first finished tale on */
export const hasMap = (save: Save, { cycles }: Pick<Mythology, 'cycles'>) =>
  cycles.some(({ episodes }) => episodes.some(({ id }) => isFinished(save, id)));

export const starsWaiting = (save: Save, mythology: Pick<Mythology, 'id'>) => {
  const { level, stars } = worldOf(save, mythology);
  return waitingStars(level, stars);
};

/** A star that waits is lit, if its constellation is open and it touches a lit one */
export function lightStar(
  save: Save,
  mythology: Pick<Mythology, 'id' | 'constellations'>,
  constellation: string,
  place: number,
): Save {
  const found = openConstellations(save, mythology).find(({ id }) => id === constellation);
  if (!found || starsWaiting(save, mythology) === 0) return save;
  const { stars } = worldOf(save, mythology);
  const lit = light(found, stars, place);
  return lit === stars ? save : inWorld(save, mythology, { stars: lit });
}

/** The last star lit in this constellation waits again */
export const takeBackStar = (
  save: Save,
  mythology: Pick<Mythology, 'id'>,
  constellation: string,
): Save =>
  inWorld(save, mythology, {
    stars: unlight({ id: constellation }, worldOf(save, mythology).stars),
  });

/** One Eau du Léthé puts out a whole constellation: its stars wait again, and what it gave stops */
export function pourLethe(
  save: Save,
  mythology: Pick<Mythology, 'id'>,
  constellation: string,
): Save {
  const { stars, lethe } = worldOf(save, mythology);
  const dark = { id: constellation };
  if (lethe === 0 || litIn(stars, dark).length === 0) return save;
  return inWorld(save, mythology, { stars: putOut(dark, stars), lethe: lethe - 1 });
}

export const seeMap = (save: Save, mythology: Pick<Mythology, 'id'>): Save =>
  worldOf(save, mythology).mapSeen ? save : inWorld(save, mythology, { mapSeen: true });

/** What the whole constellations of a mythology give now. A run keeps those it began with */
export const abilitiesNow = (
  save: Save,
  mythology: Pick<Mythology, 'id' | 'constellations'>,
): ConstellationAbility[] => abilitiesOf(mythology.constellations, worldOf(save, mythology).stars);

/**
 * The hero as they are now, with the stars lit since. What is worn too is checked again: a slot can be
 * gone. Only before a run: one that has begun keeps what it began with
 */
export function readied(
  save: Save,
  mythology: Pick<Mythology, 'id' | 'heroes' | 'constellations'>,
  { hero }: Pick<LoadedBattle, 'hero'>,
  preparation: Pick<Preparation, 'difficulty' | 'items' | 'consumables'>,
): Preparation {
  const { level, stars } = worldOf(save, mythology);
  const { heroes, constellations } = mythology;
  const abilities = abilitiesNow(save, mythology);
  return {
    ...preparation,
    level,
    stats: heroStats(heroes[hero]?.profile ?? 'balanced', level, starStats(constellations, stars)),
    abilities,
    forged: forgedNow(save, mythology),
    items: preparation.items.slice(0, itemSlots(level, abilities)),
  };
}

type Armed = Pick<Mythology, 'id' | 'weapons'>;

/** Won by finishing their tale, at any difficulty. The first one is there from the start */
export const ownedWeapons = (
  save: Pick<Save, 'wins' | 'stories'>,
  { weapons }: Pick<Mythology, 'weapons'>,
): string[] =>
  Object.keys(weapons).filter((id) => {
    const { tale } = weapons[id] ?? {};
    return !tale || isFinished(save, tale);
  });

/** One is always carried: the last one chosen, whoever the hero was */
export function carriedWeapon(save: Save, mythology: Armed): string {
  const owned = ownedWeapons(save, mythology);
  const { weapon = '' } = worldOf(save, mythology);
  return owned.includes(weapon) ? weapon : (owned[0] ?? '');
}

/** For this duel, and the next ones */
export const carry = (save: Save, mythology: Armed, weapon: string): Save =>
  ownedWeapons(save, mythology).includes(weapon) ? inWorld(save, mythology, { weapon }) : save;

/** The steps of a weapon already paid, each with its effect, or none yet */
export const stepsOf = (save: Save, mythology: Pick<Mythology, 'id'>, weapon: string) =>
  worldOf(save, mythology).forged[weapon] ?? [];

/** By weapon, the effects that work. A run keeps those it began with */
export const forgedNow = (
  save: Save,
  mythology: Pick<Mythology, 'id'>,
): Record<string, WeaponEffect[]> =>
  Object.fromEntries(
    Object.entries(worldOf(save, mythology).forged).map(([weapon, steps]) => [
      weapon,
      steps.filter((effect) => effect !== null),
    ]),
  );

/** What the next step of a weapon costs. Nothing once it is finished */
export const improvementPrice = (
  save: Save,
  mythology: Pick<Mythology, 'id' | 'trade'>,
  weapon: string,
): number | undefined => mythology.trade.improvements[stepsOf(save, mythology, weapon).length];

/** The next step is paid. Its effect is still to choose */
export function improve(save: Save, mythology: Mythology, weapon: string): Save {
  const { bronze, forged } = worldOf(save, mythology);
  const price = improvementPrice(save, mythology, weapon);
  const owned = ownedWeapons(save, mythology).includes(weapon);
  if (!owned || price === undefined || bronze < price) return save;
  const steps = [...stepsOf(save, mythology, weapon), null];
  return inWorld(save, mythology, {
    bronze: bronze - price,
    forged: { ...forged, [weapon]: steps },
  });
}

/** One effect of a step that is paid. Changing it is free */
export function chooseEffect(
  save: Save,
  mythology: Pick<Mythology, 'id' | 'weapons'>,
  weapon: string,
  step: number,
  effect: WeaponEffect,
): Save {
  const steps = stepsOf(save, mythology, weapon);
  const offered: readonly WeaponEffect[] = mythology.weapons[weapon]?.improvements[step] ?? [];
  if (step >= steps.length || !offered.includes(effect)) return save;
  const { forged } = worldOf(save, mythology);
  const next = steps.map((each, at) => (at === step ? effect : each));
  return inWorld(save, mythology, { forged: { ...forged, [weapon]: next } });
}

/** The list has been opened: nothing in it is new any more */
export const seeWeapons = (save: Save, mythology: Pick<Mythology, 'id'>): Save =>
  worldOf(save, mythology).newWeapons.length > 0
    ? inWorld(save, mythology, { newWeapons: [] })
    : save;

/** What a tale can put on sale: its items of Medium and of Hard */
export interface Goods {
  id: string;
  tale: string;
  difficulty: Difficulty;
  /** Won, and not bought yet */
  onSale: boolean;
}

/** Everything of the market that is not owned, on sale first */
export function goodsOf(save: Save, mythology: Pick<Mythology, 'id' | 'episodes'>): Goods[] {
  const { items } = worldOf(save, mythology);
  return mythology.episodes
    .flatMap((episode) =>
      episode.kind === 'battle'
        ? (['medium', 'hard'] as const).map((difficulty) => ({
            id: episode.items[difficulty],
            tale: episode.id,
            difficulty,
            onSale: Boolean(winsOf(save, episode.id)[difficulty]),
          }))
        : [],
    )
    .filter(({ id }) => !items.includes(id))
    .sort((a, b) => Number(b.onSale) - Number(a.onSale));
}

/** An item by its rarity, a consumable always the same */
export function priceOf({ items, trade }: Pick<Mythology, 'items' | 'trade'>, id: string): number {
  const { rarity } = items[id] ?? {};
  return rarity === 'rare' || rarity === 'unique' ? trade.items[rarity] : trade.consumable;
}

export function buyItem(save: Save, mythology: Mythology, id: string): Save {
  const { bronze, items } = worldOf(save, mythology);
  const left = bronze - priceOf(mythology, id);
  const onSale = goodsOf(save, mythology).some((goods) => goods.id === id && goods.onSale);
  return onSale && left >= 0
    ? inWorld(save, mythology, { bronze: left, items: [...items, id] })
    : save;
}

export function buyConsumable(save: Save, mythology: Mythology, id: string): Save {
  const { bronze, consumables } = worldOf(save, mythology);
  const left = bronze - priceOf(mythology, id);
  const owned = consumables[id] ?? 0;
  if (!mythology.aids[id]?.consumable || owned >= MOST_OWNED || left < 0) return save;
  return inWorld(save, mythology, {
    bronze: left,
    consumables: { ...consumables, [id]: owned + 1 },
  });
}

/** The market has been opened: nothing in it is new any more */
export const seeGoods = (save: Save, mythology: Pick<Mythology, 'id'>): Save =>
  worldOf(save, mythology).newGoods.length > 0 ? inWorld(save, mythology, { newGoods: [] }) : save;

/** What this hero wore last, as far as the player still can */
export function preparationFor(
  save: Save,
  mythology: Mythology,
  episode: LoadedBattle,
): Preparation {
  const world = worldOf(save, mythology);
  const last = save.outfits[episode.hero] ?? { items: [], consumables: [] };
  const left = { ...world.consumables };
  return readied(save, mythology, episode, {
    difficulty: suggestedDifficulty(save, mythology, episode),
    items: last.items.filter(
      (id) => world.items.includes(id) && suits(mythology, id, episode.hero),
    ),
    consumables: last.consumables
      .filter((id) => {
        left[id] = (left[id] ?? 0) - 1;
        return left[id] >= 0;
      })
      .slice(0, CONSUMABLES_PER_RUN),
  });
}

/** The one played last comes last, and the save keeps that order */
export const keepRun = (save: Save, episode: string, saved: SavedRun): Save => ({
  ...save,
  runs: { ...without(save.runs, episode), [episode]: saved },
});
/** A tale begins, or goes on: « Reprendre » and the first page will lead back to it */
export function enterTale(save: Save, { id }: Pick<Mythology, 'id'>, episode: string): Save {
  const run = save.runs[episode];
  return { ...(run ? keepRun(save, episode, run) : save), played: id };
}
/** The tale left last in this mythology, among those the player sees, and its cycle */
export function lastLeft(
  save: Save,
  mythology: Pick<Mythology, 'cycles' | 'episodes'>,
): { episode: LoadedEpisode; cycle: string } | undefined {
  const left = cycleStates(save, mythology).flatMap(({ cycle, tales }) =>
    tales.flatMap(({ id, episode }) =>
      episode && save.runs[id] ? { episode, cycle: cycle.id } : [],
    ),
  );
  const order = Object.keys(save.runs);
  return left.sort((a, b) => order.indexOf(a.episode.id) - order.indexOf(b.episode.id)).at(-1);
}
export const dropRun = (save: Save, episode: string): Save => ({
  ...save,
  runs: without(save.runs, episode),
});

/** The hero will find the same outfit next time */
export function keepOutfit(save: Save, hero: string, { items, consumables }: Preparation): Save {
  const outfit = { items: [...items], consumables: [...consumables] };
  return { ...save, outfits: { ...save.outfits, [hero]: outfit } };
}

/** Consumables leave the stock when the duel that used them is over for good: a retry gives them back */
export function spend(
  save: Save,
  mythology: Pick<Mythology, 'id'>,
  saved: PreparedRun,
  left: readonly string[],
): [Save, PreparedRun] {
  const remaining = [...left];
  const consumables = { ...worldOf(save, mythology).consumables };
  const kept = saved.preparation.consumables.filter((id) => {
    const index = remaining.indexOf(id);
    if (index >= 0) {
      remaining.splice(index, 1);
      return true;
    }
    consumables[id] = Math.max(0, (consumables[id] ?? 0) - 1);
    return false;
  });
  return [
    inWorld(save, mythology, { consumables }),
    { ...saved, preparation: { ...saved.preparation, consumables: kept } },
  ];
}

export const markRead = (save: Save, episode: string, scene: string): Save => {
  const read = save.read[episode] ?? [];
  if (read.includes(scene)) return save;
  return { ...save, read: { ...save.read, [episode]: [...read, scene] } };
};

/** One part of the XP won, and what earned it. Without an answer or clues, it is for finishing the tale */
export interface XpReason {
  xp: number;
  answer?: { scene: string; choice: string };
  /** New clues noticed in a story episode */
  clues?: number;
}

/** Kept apart from the texts and drawings of the rewards screen, which shows all of it */
export interface Rewards {
  /** Of a battle episode */
  difficulty?: Difficulty;
  /** Of a story episode: clues noticed before this run, then with it */
  clues?: { before: number; now: number };
  /** The tale had already been finished, at this difficulty if it has one */
  replayed: boolean;
  /** The XP won is their sum */
  reasons: XpReason[];
  before: Progress;
  after: Progress;
  /** What the hero gained by rising in level, before stars and items */
  stats: { stat: Stat; before: number; after: number }[];
  /** New stars to light */
  stars: number;
  /** Opened on the map by this tale */
  constellation?: string;
  cards: string[];
  /** Won by finishing this tale for the first time */
  weapon?: string;
  item?: string;
  /** An item that this win puts on sale at the market */
  sale?: string;
  /** For the whole tale */
  bronze: number;
  /** One Eau du Léthé: the first victory in Hard of a tale */
  lethe?: true;
  /** Learned by finishing a story episode */
  technique?: TechniqueId;
  /** Difficulty opened by this win */
  opened?: Difficulty;
  /** Consumables won, to choose */
  gifts: number;
}

function cardsWon(episode: LoadedEpisode, run: Run, difficulty?: Difficulty): string[] {
  const chosen = answered(episode, run).flatMap(({ choice }) => choice.card ?? []);
  const reached: string[] = difficulty
    ? DIFFICULTIES.slice(0, DIFFICULTIES.indexOf(difficulty) + 1)
    : [];
  return episode.cards
    .filter(({ id, kind }) => {
      if (kind === 'story') return true;
      return kind === 'scenario' ? chosen.includes(id) : reached.includes(kind);
    })
    .map(({ id }) => id);
}

const addReasons = (before: Progress, reasons: readonly XpReason[]) =>
  addXp(
    before,
    reasons.reduce((sum, { xp }) => sum + xp, 0),
  );

const unique = <Entry>(list: readonly Entry[]) => [...new Set(list)];

/** Every technique a tale teaches, in the order of the tale */
export const techniquesOf = (episode: LoadedEpisode): TechniqueId[] => {
  const end = episode.kind === 'story' ? [episode] : [];
  const reached = [...episode.scenes, ...episode.duels];
  const order = (id: TechniqueId) =>
    reached.find(({ technique }) => technique === id)?.part ?? Number.POSITIVE_INFINITY;
  return unique([...reached, ...end].flatMap(({ technique }) => technique ?? [])).sort(
    (a, b) => order(a) - order(b),
  );
};

/** Techniques taken into a duel */
export const techniqueSlots = (abilities: readonly ConstellationAbility[] = []) =>
  TECHNIQUES_PER_DUEL + (abilities.includes('third-technique') ? 1 : 0);

/** Kept whatever happens next. It fills a free place by itself */
export function learn(
  save: Save,
  mythology: Pick<Mythology, 'id'>,
  technique: TechniqueId | undefined,
): Save {
  const { techniques } = worldOf(save, mythology);
  if (!technique || techniques.learned.includes(technique)) return save;
  return inWorld(save, mythology, {
    techniques: { ...techniques, learned: [...techniques.learned, technique] },
  });
}

/** Those of the next duel: the ones chosen last, then the first learned while there is room */
export const takenTechniques = (
  { techniques: { learned, taken } }: Pick<World, 'techniques'>,
  abilities: readonly ConstellationAbility[] = [],
): TechniqueId[] => unique([...taken, ...learned]).slice(0, techniqueSlots(abilities));

/** Those that could take the place of another */
export const otherTechniques = (
  world: Pick<World, 'techniques'>,
  abilities: readonly ConstellationAbility[] = [],
) => {
  const taken = takenTechniques(world, abilities);
  return world.techniques.learned.filter((id) => !taken.includes(id));
};

/** One takes the place of another, for this duel and the next ones */
export function swap(
  save: Save,
  mythology: Pick<Mythology, 'id'>,
  [out, technique]: [TechniqueId, TechniqueId],
  abilities: readonly ConstellationAbility[] = [],
): Save {
  const world = worldOf(save, mythology);
  if (!otherTechniques(world, abilities).includes(technique)) return save;
  const taken = takenTechniques(world, abilities).map((id) => (id === out ? technique : id));
  return inWorld(save, mythology, { techniques: { ...world.techniques, taken } });
}

export function tryOn(
  save: Save,
  mythology: Pick<Mythology, 'id'>,
  opponent: string,
  technique: TechniqueId,
): Save {
  const { techniques } = worldOf(save, mythology);
  const known = techniques.tried[opponent] ?? [];
  const tried = { ...techniques.tried, [opponent]: unique([...known, technique]) };
  return inWorld(save, mythology, { techniques: { ...techniques, tried } });
}

export function meet(save: Save, mythology: Pick<Mythology, 'id'>, opponent: string): Save {
  const { techniques } = worldOf(save, mythology);
  const met = unique([...techniques.met, opponent]);
  return inWorld(save, mythology, { techniques: { ...techniques, met } });
}

/** The constellation that a tale opens, the first time it is finished */
function opens(save: Save, { constellations }: Mythology, { id }: LoadedEpisode) {
  const found = constellations.find(({ tale }) => tale === id);
  return found && !isFinished(save, id) ? { constellation: found.id } : {};
}

/** The weapon that a tale gives, the first time it is finished */
const weaponOf = (save: Save, { weapons }: Mythology, { id }: LoadedEpisode) =>
  isFinished(save, id)
    ? undefined
    : Object.keys(weapons).find((each) => weapons[each]?.tale === id);

/** Everything a finished battle episode gives, in one step: closing the game on the next screen loses nothing */
export function finishRun(
  save: Save,
  mythology: Mythology,
  episode: LoadedBattle,
  { run, preparation, level: recommended }: PreparedRun,
): [Save, Rewards] {
  const { difficulty } = preparation;
  const world = worldOf(save, mythology);
  const wins = winsOf(save, episode.id);
  const earlierWins = wins[difficulty] ?? 0;
  const before = { level: world.level, xp: world.xp };
  const reasons: XpReason[] = [
    { xp: winXp(difficulty, { earlierWins, levelsAbove: world.level - recommended }) },
    ...answered(episode, run)
      .filter(({ choice }) => choice.noticed)
      .map(({ scene, choice }) => ({
        xp: noticedXp(difficulty),
        answer: { scene, choice: choice.id },
      })),
  ];
  const after = addReasons(before, reasons);

  const played: Save = {
    ...dropRun(save, episode.id),
    wins: { ...save.wins, [episode.id]: { ...wins, [difficulty]: earlierWins + 1 } },
    // The first win fixes the level for good
    levels: {
      ...save.levels,
      [episode.id]: { [difficulty]: recommended, ...save.levels[episode.id] },
    },
  };
  const earned = [...cardsWon(episode, run, difficulty), ...cycleCards(played, mythology)];
  const cards = earned.filter((id) => !save.cards.includes(id));
  const first = earlierWins === 0;
  const item = episode.items[difficulty];
  // The one of Easy is given, the others are sold
  const isNew = first && !world.items.includes(item);
  const gives = isNew && difficulty === 'easy';
  const sells = isNew && !gives;
  const pay = mythology.trade.duels[difficulty];
  const bronze = episode.duels.length * (first ? pay.first : pay.later);
  const weapon = weaponOf(save, mythology, episode);
  const lethe = first && difficulty === 'hard';
  const next = nextDifficulty(difficulty);
  const profile = mythology.heroes[episode.hero]?.profile ?? 'balanced';
  return [
    inWorld({ ...played, cards: [...save.cards, ...cards] }, mythology, {
      ...after,
      newWeapons: [...world.newWeapons, ...(weapon ? [weapon] : [])],
      items: gives ? [...world.items, item] : world.items,
      newGoods: sells ? [...world.newGoods, item] : world.newGoods,
      bronze: world.bronze + bronze,
      gifts: world.gifts + (first ? 0 : 1),
      lethe: world.lethe + (lethe ? 1 : 0),
    }),
    {
      difficulty,
      replayed: !first,
      reasons,
      before,
      after,
      stats: STATS.map((stat) => ({
        stat,
        before: profileStat(profile, before.level, stat),
        after: profileStat(profile, after.level, stat),
      })).filter((gain) => gain.after > gain.before),
      stars: STARS_PER_LEVEL * (after.level - before.level),
      ...opens(save, mythology, episode),
      cards,
      ...(weapon && { weapon }),
      ...(gives && { item }),
      ...(sells && { sale: item }),
      bronze,
      ...(lethe && { lethe: true as const }),
      ...(first && next && { opened: next }),
      gifts: first ? 0 : 1,
    },
  ];
}

/** The scenes of a run where the answer used the clue */
export const cluesIn = (episode: LoadedStory, run: Run): string[] =>
  answered(episode, run).flatMap(({ scene, choice }) => (choice.noticed ? [scene] : []));

/** The same for a story episode: only what was never reached before pays */
export function finishStory(
  save: Save,
  mythology: Mythology,
  episode: LoadedStory,
  run: Run,
): [Save, Rewards] {
  const known = storyOf(save, episode.id);
  const reached: StoryProgress = {
    finished: known.finished + 1,
    clues: [...new Set([...known.clues, ...cluesIn(episode, run)])],
  };
  const gains = storyGains(known, reached);
  const found = reached.clues.length - known.clues.length;
  const reasons: XpReason[] = [
    ...(gains.finished ? [{ xp: gains.finished }] : []),
    ...(gains.clues ? [{ xp: gains.clues, clues: found }] : []),
  ];
  const world = worldOf(save, mythology);
  const before = { level: world.level, xp: world.xp };
  const after = addReasons(before, reasons);
  const played: Save = {
    ...dropRun(save, episode.id),
    stories: { ...save.stories, [episode.id]: reached },
  };
  const earned = [...cardsWon(episode, run), ...cycleCards(played, mythology)];
  const cards = earned.filter((id) => !save.cards.includes(id));
  const { item } = episode;
  const { technique } = episode;
  const learns = technique && !world.techniques.learned.includes(technique);
  const weapon = weaponOf(save, mythology, episode);
  const bronze = known.finished > 0 ? 0 : mythology.trade.story;
  const wins = item && reached.clues.length === CLUES && !world.items.includes(item);
  return [
    inWorld(
      learn({ ...played, cards: [...save.cards, ...cards] }, mythology, technique),
      mythology,
      {
        ...after,
        newWeapons: [...world.newWeapons, ...(weapon ? [weapon] : [])],
        items: wins ? [...world.items, item] : world.items,
        gifts: world.gifts + gains.gifts,
        bronze: world.bronze + bronze,
      },
    ),
    {
      clues: { before: known.clues.length, now: reached.clues.length },
      replayed: known.finished > 0,
      reasons,
      before,
      after,
      // They belong to a hero who fights
      stats: [],
      stars: STARS_PER_LEVEL * (after.level - before.level),
      ...opens(save, mythology, episode),
      cards,
      ...(weapon && { weapon }),
      ...(wins && { item }),
      bronze,
      ...(learns && { technique }),
      gifts: gains.gifts,
    },
  ];
}

export const canTakeGift = ({ gifts, consumables }: World, id: string) =>
  gifts > 0 && (consumables[id] ?? 0) < MOST_OWNED;

export function takeGift(save: Save, mythology: Pick<Mythology, 'id'>, id: string): Save {
  const world = worldOf(save, mythology);
  if (!canTakeGift(world, id)) return save;
  return inWorld(save, mythology, {
    gifts: world.gifts - 1,
    consumables: { ...world.consumables, [id]: (world.consumables[id] ?? 0) + 1 },
  });
}
