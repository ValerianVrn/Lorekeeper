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
