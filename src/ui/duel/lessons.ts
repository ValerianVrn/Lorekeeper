// The first duel introduces the actions one at a time, each when it becomes useful. Nothing is locked.
import { canAct, type DuelState, type HeroAction } from '../../rules/duel.ts';

export type Lesson = HeroAction;

export const sameLesson = (a: Lesson, b: Lesson) =>
  typeof a === 'object' && typeof b === 'object' ? a.use === b.use : a === b;

export function nextLesson(state: DuelState, known: readonly Lesson[]): Lesson | undefined {
  const { hero, opponent } = state;
  const isNew = (lesson: Lesson) =>
    canAct(state, lesson) && !known.some((other) => sameLesson(other, lesson));
  if (opponent.preparing) return isNew('protect') ? 'protect' : undefined;
  if (isNew('attack')) return 'attack';
  if (isNew('trick')) return 'trick';
  if (isNew('ability')) return 'ability';
  // An object that heals is shown once it would give back something worth a turn
  const helps = hero.aids.find(
    ({ id, effect }) =>
      isNew({ use: id }) &&
      (effect === 'recover' ? hero.lastLoss >= hero.most / 5 : hero.health <= hero.most / 2),
  );
  return helps && { use: helps.id };
}
