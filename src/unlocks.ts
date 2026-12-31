// What is open, from intent.md, « Locked content ». Hidden sensitive episodes and episodes that are not made yet never block anything.
import type { Cycle } from '../content/schema.ts';
import type { LoadedEpisode, Mythology } from './content.ts';
import type { Save } from './save/save.ts';

type Finished = Pick<Save, 'wins' | 'stories'>;
type Progress = Finished & Pick<Save, 'settings'> & Partial<Pick<Save, 'runs'>>;
type Tales = Pick<Mythology, 'cycles' | 'episodes'>;

export type TaleState = 'soon' | 'locked' | 'open';
export interface Tale {
  id: string;
  state: TaleState;
  /** Missing while the state is « soon » */
  episode?: LoadedEpisode;
}

export interface CycleState {
  cycle: Cycle;
  open: boolean;
  tales: Tale[];
  finished: number;
}

export const isFinished = ({ wins, stories }: Finished, episode: string) =>
  (stories[episode]?.finished ?? 0) > 0 ||
  Object.values(wins[episode] ?? {}).some((count) => count > 0);

/** Finished episodes of the mythology, whichever they are */
export const finishedTales = (save: Finished, { cycles }: Tales) =>
  cycles.flatMap(({ episodes }) => episodes).filter(({ id }) => isFinished(save, id)).length;

export const allTales = ({ cycles }: Tales) => cycles.flatMap(({ episodes }) => episodes).length;

const visible = (cycle: Cycle, { settings }: Progress) =>
  cycle.episodes.filter(({ sensitive }) => settings.sensitive || !sensitive);

/** The episodes of a cycle the player sees, in order: finishing one opens the next */
export function talesOf(cycle: Cycle, save: Progress, { episodes }: Tales): Tale[] {
  let open = true;
  return visible(cycle, save).map(({ id }) => {
    const episode = episodes.find((each) => each.id === id);
    if (!episode) return { id, state: 'soon' };
    // Once finished, or begun, a tale never closes again, even when another comes before it later
    const state = open || isFinished(save, id) || save.runs?.[id] ? 'open' : 'locked';
    open &&= isFinished(save, id);
    return { id, state, episode };
  });
}

export function cycleStates(save: Progress, mythology: Tales): CycleState[] {
  const done = finishedTales(save, mythology);
  return mythology.cycles.map((cycle) => {
    const tales = talesOf(cycle, save, mythology);
    return {
      cycle,
      tales,
      open: done >= (cycle.opensAt ?? 0),
      finished: tales.filter(({ id }) => isFinished(save, id)).length,
    };
  });
}

/** Cards of cycles with every episode finished */
export const cycleCards = (save: Progress, mythology: Tales): string[] =>
  cycleStates(save, mythology).flatMap(({ cycle, tales, finished }) =>
    cycle.card && tales.length > 0 && finished === tales.length ? [cycle.card] : [],
  );
