// The place of a mythology, where each destination is a part of the picture (spec.md, section 5, « The
// place »). Each mythology brings its own drawing and the places of its signs: the screen knows none.
import type { FunctionComponent } from 'preact';
import type { Constellations } from '../../content/schema.ts';

/** What can be chosen from a sign of the picture. « Contes » and « Reprendre » are always below */
export const LAND_SIGNS = ['constellations', 'collection', 'forge', 'market'] as const;
export type LandSign = (typeof LAND_SIGNS)[number];
/** What has its own movement. « Reprendre » leaves as « Contes » does */
export type LandChoice = LandSign | 'tales';

/** What a picture does before the next screen comes */
export interface Move {
  /** In milliseconds */
  duration: number;
  /** The colour it goes through at the end */
  veil: string;
  /** Starts it inside `root`. Nothing is left to do when it ends */
  play: (root: Element, duration: number) => Animation[];
}

/** A window wider than it is high, a tall phone, or a shorter one */
export type LandShape = 'wide' | 'tall' | 'short';

export interface LandFrame {
  width: number;
  height: number;
  /** The top of each sign, in the units of the drawing, and its middle, or its right edge */
  signs: Record<LandSign, { x: number; y: number; edge?: 'right' }>;
  /** The middle of « Contes » and « Reprendre » */
  below: number;
}

export interface LandArt {
  /** Draws past its frame on every side, for the windows of another shape */
  Drawing: FunctionComponent<{ shape: LandShape; constellations: Constellations }>;
  frames: Record<LandShape, LandFrame>;
  moves: Record<LandChoice, Move>;
}
