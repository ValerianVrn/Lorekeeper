// Finds a drawing by the id used in the content files. A new drawing is added here, never in a screen.
import type { FunctionComponent } from 'preact';
import type { Figure } from './figure.ts';
import { Ariadne } from './greek/ariadne.tsx';
import { Labyrinth } from './greek/labyrinth.tsx';
import { Minotaur } from './greek/minotaur.tsx';
import { Palace } from './greek/palace.tsx';
import { Theseus } from './greek/theseus.tsx';
import { Torch } from './greek/torch.tsx';

export const FIGURES: Record<string, Figure> = {
  ariadne: Ariadne,
  minotaur: Minotaur,
  theseus: Theseus,
  torch: Torch,
};

export const PLACES: Record<string, FunctionComponent> = {
  labyrinth: Labyrinth,
  palace: Palace,
};
