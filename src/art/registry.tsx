// Finds a drawing by the id used in the content files. A new drawing is added here, never in a screen.
import type { FunctionComponent } from 'preact';
import type { Figure } from './figure.ts';
import { Aegeus } from './greek/aegeus.tsx';
import { Ariadne } from './greek/ariadne.tsx';
import { BlackSail } from './greek/black-sail.tsx';
import { GREEK_CARDS } from './greek/cards.tsx';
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
import { TheseusPoster } from './greek/theseus-poster.tsx';
import { Torch } from './greek/torch.tsx';
import { ZeusPoster } from './greek/zeus-poster.tsx';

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

/** A drawing that fills the screen, and the part of it to show */
export interface PosterArt {
  Drawing: FunctionComponent;
  phone: string;
  wide: string;
}
export const POSTERS: Record<string, PosterArt> = {
  'black-sail': { Drawing: BlackSail, phone: '-24 104 440 800', wide: '-640 -10 1100 619' },
  theseus: { Drawing: TheseusPoster, phone: '0 -62 1200 850', wide: '0 -14 1200 675' },
  zeus: { Drawing: ZeusPoster, phone: '0 -62 1200 850', wide: '0 -14 1200 675' },
};

export const CARDS = GREEK_CARDS;
