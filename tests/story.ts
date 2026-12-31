// A small invented story episode, for the rules of story episodes: five choices, then the strong moment.
import type { Story } from '../content/schema.ts';
import type { LoadedStory } from '../src/content.ts';
import { type Run, startRun } from '../src/run.ts';

const picture = { place: 'naxos', figures: [] };
const COUNT = 5;

export const story: Story = {
  id: 'invented',
  kind: 'story',
  hero: 'nobody',
  parts: 6,
  start: 'scene-1',
  scenes: Array.from({ length: COUNT }, (_, index) => ({
    id: `scene-${index + 1}`,
    part: index + 1,
    picture,
    choices: ['look', 'leave'].map((id) => ({
      id,
      clue: `scene-${index + 1}.text`,
      ...(id === 'look' && { noticed: true as const }),
      ...(id === 'look' && index === 0 && { card: 'chosen' }),
      next: index + 1 < COUNT ? `scene-${index + 2}` : 'climb',
    })),
  })),
  duels: [],
  moment: {
    id: 'climb',
    part: 6,
    drawing: 'climb',
    words: [0, 0.5, 0.9],
    last: [0, 2],
    seconds: 5,
    next: 'end',
  },
  ending: 'black-sail',
  item: 'keraton-horn',
  cards: [
    { id: 'finished', kind: 'story' },
    { id: 'chosen', kind: 'scenario' },
  ],
};

export const loaded = { ...story, folder: 'greek/invented' } as LoadedStory;

/** A whole run where the clues of these scenes were used, and no other */
export const runWith = (...clues: number[]): Run => ({
  ...startRun(story),
  step: 'end',
  answers: story.scenes.map(({ id }, index) => ({
    scene: id,
    choice: clues.includes(index + 1) ? 'look' : 'leave',
  })),
});
