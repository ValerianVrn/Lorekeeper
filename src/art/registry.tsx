// Finds a drawing by the id used in the content files. A new drawing is added here, never in a screen.
import type { FunctionComponent } from 'preact';
import type { Figure } from './figure.ts';
import { Aegeus } from './greek/aegeus.tsx';
import { Aethra } from './greek/aethra.tsx';
import { Ariadne } from './greek/ariadne.tsx';
import { Banquet } from './greek/banquet.tsx';
import { BlackSail } from './greek/black-sail.tsx';
import { GREEK_CARDS } from './greek/cards.tsx';
import { Cephisus } from './greek/cephisus.tsx';
import { Cerberus } from './greek/cerberus.tsx';
import { Cercyon } from './greek/cercyon.tsx';
import { Cliffs } from './greek/cliffs.tsx';
import { COAST } from './greek/coast.tsx';
import { Cocytus } from './greek/cocytus.tsx';
import { Deck } from './greek/deck.tsx';
import { Delos } from './greek/delos.tsx';
import { Deucalion } from './greek/deucalion.tsx';
import { Dionysus } from './greek/dionysus.tsx';
import { Graea, Nymph, Pegasus } from './greek/edge-of-the-world.tsx';
import { Eleusis } from './greek/eleusis.tsx';
import { Eurydice, EurydiceShade } from './greek/eurydice.tsx';
import { Games } from './greek/games.tsx';
import { Gate } from './greek/gate.tsx';
import { Athena, Hermes } from './greek/gods.tsx';
import { GorgonRocks, GorgonSeat } from './greek/gorgon-rocks.tsx';
import { GorgonSister, Medusa } from './greek/gorgons.tsx';
import { GreyLand } from './greek/grey-land.tsx';
import { GuestRoom } from './greek/guest-room.tsx';
import { HadesHall } from './greek/hades-hall.tsx';
import { Harbour } from './greek/harbour.tsx';
import { GREEK_WEAPONS } from './greek/held.tsx';
import { HEPHAESTUS_FORGE } from './greek/hephaestus-forge.tsx';
import { HermesStall } from './greek/hermes-stall.tsx';
import { Isthmus } from './greek/isthmus.tsx';
import { KingAndSon } from './greek/king-and-son.tsx';
import { Labyrinth } from './greek/labyrinth.tsx';
import { Medea } from './greek/medea.tsx';
import { Minos } from './greek/minos.tsx';
import { Minotaur } from './greek/minotaur.tsx';
import { Naxos } from './greek/naxos.tsx';
import { NymphGarden } from './greek/nymph-garden.tsx';
import { Orpheus } from './greek/orpheus.tsx';
import { OrpheusHill, OrpheusPoster } from './greek/orpheus-posters.tsx';
import { Palace } from './greek/palace.tsx';
import { AthenianBoy, AthenianGirl, Pilot } from './greek/people.tsx';
import { Periphetes } from './greek/periphetes.tsx';
import { Perseus } from './greek/perseus.tsx';
import { PerseusDawn, PerseusPoster } from './greek/perseus-posters.tsx';
import { Procrustes } from './greek/procrustes.tsx';
import { Phytalid, Villager } from './greek/road-people.tsx';
import { Sciron } from './greek/sciron.tsx';
import { Seriphos } from './greek/seriphos.tsx';
import { Danae, Polydectes } from './greek/seriphos-people.tsx';
import { StoneField } from './greek/stone-field.tsx';
import { Taenarum } from './greek/taenarum.tsx';
import { Taurus } from './greek/taurus.tsx';
import { Theseus, TheseusWithClub } from './greek/theseus.tsx';
import { TheseusPoster } from './greek/theseus-poster.tsx';
import { ThracianMeadow } from './greek/thracian-meadow.tsx';
import { Torch } from './greek/torch.tsx';
import { Troezen } from './greek/troezen.tsx';
import { WAY_UP } from './greek/way-up.tsx';
import { GrassSnake, Hymenaeus, Naiad } from './greek/wedding-guests.tsx';
import { WoodRoad } from './greek/wood-road.tsx';
import { ZEUS_ENTER, ZeusGrain, ZeusPoster } from './greek/zeus-poster.tsx';
import type { ForgeArt } from './keeper.ts';
import type { LandArt, Move } from './land.ts';
import type { MomentArt } from './moment.ts';

export const FIGURES: Record<string, Figure> = {
  aegeus: Aegeus,
  aethra: Aethra,
  ariadne: Ariadne,
  athena: Athena,
  'athenian-boy': AthenianBoy,
  'athenian-girl': AthenianGirl,
  cerberus: Cerberus,
  cercyon: Cercyon,
  danae: Danae,
  deucalion: Deucalion,
  dionysus: Dionysus,
  eurydice: Eurydice,
  'eurydice-shade': EurydiceShade,
  'gorgon-seat': GorgonSeat,
  'gorgon-sister': GorgonSister,
  graea: Graea,
  'grass-snake': GrassSnake,
  hermes: Hermes,
  hymenaeus: Hymenaeus,
  medea: Medea,
  medusa: Medusa,
  minos: Minos,
  minotaur: Minotaur,
  naiad: Naiad,
  nymph: Nymph,
  orpheus: Orpheus,
  pegasus: Pegasus,
  periphetes: Periphetes,
  perseus: Perseus,
  phytalid: Phytalid,
  pilot: Pilot,
  polydectes: Polydectes,
  procrustes: Procrustes,
  sciron: Sciron,
  taurus: Taurus,
  theseus: Theseus,
  'theseus-club': TheseusWithClub,
  torch: Torch,
  villager: Villager,
};

export const PLACES: Record<string, FunctionComponent> = {
  banquet: Banquet,
  cephisus: Cephisus,
  cliffs: Cliffs,
  cocytus: Cocytus,
  deck: Deck,
  delos: Delos,
  eleusis: Eleusis,
  games: Games,
  gate: Gate,
  'gorgon-rocks': GorgonRocks,
  'grey-land': GreyLand,
  'guest-room': GuestRoom,
  'hades-hall': HadesHall,
  harbour: Harbour,
  isthmus: Isthmus,
  labyrinth: Labyrinth,
  naxos: Naxos,
  'nymph-garden': NymphGarden,
  palace: Palace,
  seriphos: Seriphos,
  'stone-field': StoneField,
  taenarum: Taenarum,
  'thracian-meadow': ThracianMeadow,
  troezen: Troezen,
  'wood-road': WoodRoad,
};

/** A drawing that fills the screen, and the part of it to show */
export interface PosterArt {
  Drawing: FunctionComponent;
  phone: string;
  wide: string;
  /** Drawn over it, and never moving by itself */
  Grain?: FunctionComponent;
  /** What a poster of a mythology does when « Entrer » is chosen */
  enter?: Move;
}
export const POSTERS: Record<string, PosterArt> = {
  'black-sail': { Drawing: BlackSail, phone: '-24 104 440 800', wide: '-640 -10 1100 619' },
  'king-and-son': { Drawing: KingAndSon, phone: '-24 104 440 800', wide: '-640 -10 1100 619' },
  orpheus: { Drawing: OrpheusPoster, phone: '0 -62 1200 850', wide: '0 -14 1200 675' },
  'orpheus-hill': { Drawing: OrpheusHill, phone: '-24 170 440 800', wide: '-640 -10 1100 619' },
  perseus: { Drawing: PerseusPoster, phone: '0 -62 1200 850', wide: '0 -14 1200 675' },
  'perseus-dawn': { Drawing: PerseusDawn, phone: '-24 104 440 800', wide: '-640 -10 1100 619' },
  theseus: { Drawing: TheseusPoster, phone: '0 -62 1200 850', wide: '0 -14 1200 675' },
  zeus: {
    Drawing: ZeusPoster,
    phone: '0 -62 1200 850',
    wide: '0 -14 1200 675',
    Grain: ZeusGrain,
    enter: ZEUS_ENTER,
  },
};

/** The places of the mythologies, where each destination is a part of the picture */
export const LANDS: Record<string, LandArt> = { coast: COAST };

/** Who keeps the market of a mythology, in 800 by 700. What is sold there has its id in `data-ware` */
export const STALLS: Record<string, FunctionComponent> = { 'hermes-stall': HermesStall };

/** Who keeps the forge of a mythology, and the weapons as they lie on its anvil */
export const FORGES: Record<string, ForgeArt> = { 'hephaestus-forge': HEPHAESTUS_FORGE };
export const WEAPONS: Record<string, FunctionComponent> = { ...GREEK_WEAPONS };

/** Drawings of the strong moments of story episodes */
export const MOMENTS: Record<string, MomentArt> = { 'way-up': WAY_UP };

export const CARDS = GREEK_CARDS;
