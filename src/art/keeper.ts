// Those who keep the forge of a mythology. Each one brings its drawing and its blow: the screen knows none.
import type { ComponentChildren, FunctionComponent } from 'preact';

/** The forge, in 800 by 700, with the weapon that lies on the anvil */
export interface ForgeArt {
  Drawing: FunctionComponent<{ children?: ComponentChildren }>;
  /** One blow on the anvil, with its sparks. Nothing is left to do when they end */
  strike: (root: Element, duration: number) => Animation[];
}
