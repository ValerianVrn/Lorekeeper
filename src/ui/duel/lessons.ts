// The first duel introduces the actions one at a time, each when it becomes useful. Nothing is locked.
// The ability has a page of its own (src/ui/power).
import type { AbilityId, Goal } from '../../rules/constants.ts';
import {
  type AidAction,
  canAct,
  type DuelState,
  type HeroAction,
  isAid,
} from '../../rules/duel.ts';

/** The first ability ever learnt is « ability », as in older saves; the others have their own id */
/** The goal of a duel won by reaching the opponent comes first, and stands for « attack » there */
export type Lesson =
  'reach' | Exclude<HeroAction, object> | AidAction | Exclude<AbilityId, 'juste-retour'>;

export const abilityLesson = (ability: AbilityId): Lesson =>
  ability === 'juste-retour' ? 'ability' : ability;

/** The page of the power opens the first time it can be used, whatever else is still to learn */
export const powerIsNew = (state: DuelState, known: readonly Lesson[]) =>
  canAct(state, 'ability') && !known.includes(abilityLesson(state.setup.ability));

/** The button a lesson is about */
export function actionOf(lesson: Lesson) {
  if (lesson === 'reach') return 'attack';
  return lesson === 'winged-sandals' ? 'ability' : lesson;
}

export const sameLesson = (a: Lesson | HeroAction, b: Lesson | HeroAction) =>
  isAid(a) && isAid(b) ? a.use === b.use : a === b;

export function nextLesson(
  state: DuelState,
  known: readonly Lesson[],
  goal: Goal = 'beat',
): Lesson | undefined {
  const { hero, opponent } = state;
  const isNew = (lesson: Lesson) =>
    canAct(state, actionOf(lesson)) && !known.some((other) => sameLesson(other, lesson));
  const first = goal === 'reach' ? 'reach' : 'attack';
  if (first === 'reach' && isNew(first)) return first;
  if (opponent.preparing) return isNew('protect') ? 'protect' : undefined;
  if (isNew(first)) return first;
  if (isNew('trick')) return 'trick';
  // An object that heals is shown once it would give back something worth a turn
  const helps = hero.aids.find(
    ({ id, effect }) =>
      isNew({ use: id }) &&
      (effect === 'recover' ? hero.lastLoss >= hero.most / 5 : hero.health <= hero.most / 2),
  );
  return helps && { use: helps.id };
}
