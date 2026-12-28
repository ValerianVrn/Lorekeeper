import type { ComponentChildren } from 'preact';
import type { Stat } from '../rules/constants.ts';

const LINES = {
  health: 'M12 20C4 14 3 9 5 6.5C7.5 4 11 5 12 8C13 5 16.5 4 19 6.5C21 9 20 14 12 20Z',
  strength: 'M5 19L16 8M13 5L19 11M19 5L16 8M4 16L8 20',
  defense: 'M12 3L20 6V12C20 16.5 16.5 19.5 12 21C7.5 19.5 4 16.5 4 12V6Z',
  cunning:
    'M13.5 12A1.5 1.5 0 1 1 12 10.5A3 3 0 0 1 15 13.5A4.5 4.5 0 0 1 10.5 18A6 6 0 0 1 4.5 12A7.5 7.5 0 0 1 12 4.5',
  divine:
    'M12 3V7M12 17V21M3 12H7M17 12H21M5.6 5.6L8 8M16 16L18.4 18.4M18.4 5.6L16 8M8 16L5.6 18.4M15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12Z',
  speed: 'M4 18C9 18 11 8 20 5C19 9 17 11 14 12C17 12 17 13 16 14C14 17 9 19 4 18Z',
  'juste-retour': 'M9 4L4 9L9 14M4 9H14A6 6 0 0 1 14 21H9',
  undo: 'M5 5V10H10M5 10A8 8 0 1 1 4 14',
  expand: 'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',
  shrink: 'M9 4V9H4M20 9H15V4M15 20V15H20M4 15H9V20',
  eye: 'M2 12C6 5 18 5 22 12C18 19 6 19 2 12ZM15.2 12A3.2 3.2 0 1 1 8.8 12A3.2 3.2 0 1 1 15.2 12Z',
  flag: 'M5 21V4C9 2 13 6 19 4V14C13 16 9 12 5 14',
  laurel:
    'M10 21C3 18 2 9 7 3M14 21C21 18 22 9 17 3M4 15L1.5 13M3.5 10L1.5 7.5M20 15L22.5 13M20.5 10L22.5 7.5M8 19L4.5 19.5M16 19L19.5 19.5',
} satisfies Record<Stat, string> & Record<string, string>;

export type IconName = keyof typeof LINES;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      class="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d={LINES[name]} />
    </svg>
  );
}

export function PauseIcon() {
  return (
    <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 4H10V20H6ZM14 4H18V20H14Z" />
    </svg>
  );
}

const object = (color: string, children: ComponentChildren) => () => (
  <svg
    class="object"
    viewBox="0 0 100 100"
    fill="currentColor"
    style={{ color }}
    aria-hidden="true"
  >
    {children}
  </svg>
);

/** What a hero carries: one shape each, readable at 24 px */
export const OBJECTS = {
  ambrosia: object(
    '#ffd35c',
    <path d="M10 44H90C90 66 76 80 60 82V88H72V95H28V88H40V82C24 80 10 66 10 44ZM22 38C24 24 36 20 42 26C46 14 62 16 62 27C72 22 80 30 78 38Z" />,
  ),
  'maron-wine': object(
    '#e06a86',
    <>
      <path d="M36 8H64V16H60C60 28 76 34 76 54C76 72 62 80 58 86H64V94H36V86H42C38 80 24 72 24 54C24 34 40 28 40 16H36Z" />
      <path
        d="M38 20C18 20 18 42 27 44M62 20C82 20 82 42 73 44"
        fill="none"
        stroke="currentColor"
        stroke-width="5"
      />
    </>,
  ),
  moly: object(
    '#f0f4ff',
    <>
      <path
        d="M50 52V96M50 80C38 80 30 72 28 62C42 62 50 70 50 80ZM50 88C62 88 70 80 72 70C58 70 50 78 50 88Z"
        stroke="currentColor"
        stroke-width="4"
      />
      <path d="M50 8C58 16 58 26 50 34C42 26 42 16 50 8ZM26 22C38 22 46 28 48 38C36 40 28 34 26 22ZM74 22C62 22 54 28 52 38C64 40 72 34 74 22ZM30 48C38 40 44 40 50 42C56 40 62 40 70 48C60 56 40 56 30 48Z" />
    </>,
  ),
  'ariadne-thread': object(
    '#efe3c8',
    <>
      <circle cx="46" cy="46" r="32" />
      <path
        d="M20 36C36 46 56 50 76 42M22 58C40 54 58 36 62 20M34 18C36 42 50 62 66 70"
        fill="none"
        stroke="#21140d"
        stroke-width="4"
      />
      <path
        d="M68 68C78 82 86 84 96 78"
        fill="none"
        stroke="currentColor"
        stroke-width="5"
        stroke-linecap="round"
      />
    </>,
  ),
};
export type ObjectId = keyof typeof OBJECTS;
