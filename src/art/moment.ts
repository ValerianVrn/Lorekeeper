import type { FunctionComponent } from 'preact';

/** Where a strong moment is, given to its drawing at each frame */
export interface MomentNow {
  /** From 0 to 1, while the button is held */
  progress: number;
  /** Seconds the hero has walked: the drawing sways with it */
  walked: number;
  /** Seconds since the end began, out of `seconds`. Missing before */
  last?: number;
  seconds: number;
  /** Reduced motion: the picture changes, from one still to the next */
  calm: boolean;
}

/** A drawing that moves with a strong moment. It is drawn once; `move` only places its parts */
export interface MomentArt {
  Drawing: FunctionComponent;
  move: (drawing: SVGSVGElement, now: MomentNow) => void;
  phone: string;
  wide: string;
}
