import type { FunctionComponent } from 'preact';

export const EXPRESSIONS = ['neutral', 'worried', 'determined', 'surprised'] as const;
export type Expression = (typeof EXPRESSIONS)[number];

export interface FigureProps {
  expression: Expression;
  talking?: boolean;
}
export type Figure = FunctionComponent<FigureProps>;

/** What changes with the expression; everything else stays identical */
export interface Look {
  browL: string;
  browR: string;
  mouth: string;
  mouthFill?: string;
  /** Height of the open eye */
  eye: number;
  /** Where the eyes look, sideways */
  dx: number;
}

/**
 * Where the whole head of a figure is, with its horns or helmet, in its drawing of 320 by 440. Only a
 * plume may rise above. A screen that shows this box never cuts a face
 */
export const HEAD = { x: 10, y: 26, width: 300, height: 236 };
