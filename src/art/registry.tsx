// Finds a drawing by the id used in the content files. A new drawing is added here, never in a screen.
import type { FunctionComponent } from 'preact';
import type { Figure } from './figure.ts';
import { Aegeus } from './greek/aegeus.tsx';
import { Ariadne } from './greek/ariadne.tsx';
import { Deck } from './greek/deck.tsx';
import { Delos } from './greek/delos.tsx';
import { Deucalion } from './greek/deucalion.tsx';
import { Dionysus } from './greek/dionysus.tsx';
import { Games } from './greek/games.tsx';
import { Gate } from './greek/gate.tsx';
import { Harbour } from './greek/harbour.tsx';
import { Labyrinth } from './greek/labyrinth.tsx';
import { Minos } from './greek/minos.tsx';
import { Minotaur } from './greek/minotaur.tsx';
import { Naxos } from './greek/naxos.tsx';
import { Palace } from './greek/palace.tsx';
import { AthenianBoy, AthenianGirl, Pilot } from './greek/people.tsx';
import { Taurus } from './greek/taurus.tsx';
import { Theseus } from './greek/theseus.tsx';
import { Torch } from './greek/torch.tsx';

export const FIGURES: Record<string, Figure> = {
  aegeus: Aegeus,
  ariadne: Ariadne,
  'athenian-boy': AthenianBoy,
  'athenian-girl': AthenianGirl,
  deucalion: Deucalion,
  dionysus: Dionysus,
  minos: Minos,
  minotaur: Minotaur,
  pilot: Pilot,
  taurus: Taurus,
  theseus: Theseus,
  torch: Torch,
};

export const PLACES: Record<string, FunctionComponent> = {
  deck: Deck,
  delos: Delos,
  games: Games,
  gate: Gate,
  harbour: Harbour,
  labyrinth: Labyrinth,
  naxos: Naxos,
  palace: Palace,
};
