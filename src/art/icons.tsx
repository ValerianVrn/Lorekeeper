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
  'winged-sandals':
    'M3 20H15C19 20 21 18.500 20 16.500L13 14.500L11 9H5L6 14.500L3 17ZM12.500 9.500C15 9.500 19 7.500 21 3C17 3.500 14 4 12 6M14 11.500C17 11.500 19.500 10 21 7',
  'big-blow':
    'M12 2L14.6 7.500L20.700 7L17.200 12L20.700 17L14.600 16.500L12 22L9.400 16.500L3.300 17L6.800 12L3.300 7L9.400 7.500Z',
  arrow: 'M4 12H20M14 6L20 12L14 18',
  undo: 'M5 5V10H10M5 10A8 8 0 1 1 4 14',
  'u-turn': 'M7 21V9A5 5 0 0 1 17 9V19M12.5 14.5L17 19L21.5 14.5',
  lethe:
    'M12 3C16 9 18.5 12 18.5 15A6.5 6.5 0 0 1 5.5 15C5.5 12 8 9 12 3ZM8 15.5C9.5 13.8 10.5 13.8 12 15.5C13.5 17.2 14.5 17.2 16 15.5',
  expand: 'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',
  shrink: 'M9 4V9H4M20 9H15V4M15 20V15H20M4 15H9V20',
  eye: 'M2 12C6 5 18 5 22 12C18 19 6 19 2 12ZM15.2 12A3.2 3.2 0 1 1 8.8 12A3.2 3.2 0 1 1 15.2 12Z',
  steps:
    'M7 3C10 3 11 6 10 9L9 12H5L4 9C3 6 4 3 7 3ZM5 15H9C9 18 5 18 5 15ZM17 7C20 7 21 10 20 13L19 16H15L14 13C13 10 14 7 17 7ZM15 19H19C19 22 15 22 15 19Z',
  kick: 'M4 4V13L8 16H14C17 16 17 20 14 20H4M17 5H21M17 9H21M15 12H20',
  hold: 'M2 8H10A4 4 0 0 1 10 16H8M22 16H14A4 4 0 0 1 14 8H16',
  hammer: 'M12 3L21 12L17 16L8 7ZM11.5 10.5L4 18L6 20L13.5 12.5',
  charge: 'M4 5C4 11 8 12 12 12C16 12 20 11 20 5M8 12C8 18 10 21 12 21C14 21 16 18 16 12',
  gaze: 'M5 12C7.5 7.5 16.5 7.5 19 12C16.5 16.5 7.5 16.5 5 12ZM13.8 12A1.8 1.8 0 1 1 10.2 12A1.8 1.8 0 1 1 13.8 12ZM12 5V2M6 6.5L4 4.5M18 6.5L20 4.5M12 19V22M6 17.5L4 19.5M18 17.5L20 19.5',
  song: 'M6 3C3 9 5 18 12 19C19 18 21 9 18 3M5 7H19M10 7V18M14 7V18M9 22H15',
  // What the weapons do
  'through-guard':
    'M9 4L12 3L19 5.5V9M19 15C17.5 18 15 20 12 21C8 19.5 5 16 5 15M5 9V5.5M1.5 12H21M17.5 8.5L21.5 12L17.5 15.5',
  slow: 'M7 3H17M7 21H17M8 3C8 9 16 9 16 12C16 15 8 15 8 21M16 3C16 9 8 9 8 12C8 15 16 15 16 21',
  finish:
    'M12 20C4 14 3 9 5 6.5C7.5 4 11 5 12 8C13 5 16.5 4 19 6.5C21 9 20 14 12 20ZM12 8L9.5 11.5L14 13.5L12 20',
  // Improvements of the weapons
  riposte:
    'M3 5V12C3 16 6 19 9 20M3 5L9 3L13 4.5M20 7H12C9 7 9 15 12 15H21M17.5 11.5L21 15L17.5 18.5',
  opening: 'M5 12H13M10 8L14 12L10 16M18 4V20',
  surge: 'M13 2L5 13H11L10 22L19 10H13Z',
  finesse:
    'M12 3L19 5.5V11C19 16 16 19.5 12 21C8 19.5 5 16 5 11V5.5ZM14.5 11A2.5 2.5 0 1 0 12 14C14 14 15 12.5 14.5 11',
  thrust: 'M4 20L16 8M12.5 8L19 5L16 11.5M4 15V20H9M19 5L22 2',
  composure: 'M3 12H7L10 5L14 19L17 12H21',
  jolt: 'M12 3L14 9H20L15 13L17 19L12 15L7 19L9 13L4 9H10Z',
  balance: 'M12 4V20M7 20H17M4 8H20M4 8L1.5 14H6.5ZM20 8L17.5 14H22.5Z',
  pounding: 'M4 20V16H7V20ZM10.5 20V11H13.5V20ZM17 20V4H20V20Z',
  breach: 'M12 3L19 5.5V11C19 16 16 19.5 12 21C8 19.5 5 16 5 11V5.5ZM12 3L9 10L14 13L11 21',
  hook: 'M7 21V9A5 5 0 0 1 17 9V11A3 3 0 0 1 11 11',
  check: 'M4 13L9 18L20 6',
  light: 'M5 20L14 10M19 4C12 4 8 8 8 14C14 15 19 11 19 4Z',
  techniques: 'M3 4H11V12H3ZM13 4H21V12H13ZM8 14H16V22H8Z',
  up: 'M12 20V5M5 12L12 5L19 12',
  cross: 'M6 6L18 18M18 6L6 18',
  flag: 'M5 21V4C9 2 13 6 19 4V14C13 16 9 12 5 14',
  book: 'M12 6C9 4 6 4 3 5V18C6 17 9 17 12 19C15 17 18 17 21 18V5C18 4 15 4 12 6ZM12 6V19',
  cards: 'M9 7H20V21H9ZM6 17H4V3H15V5',
  path: 'M12 21V14M12 14C12 9 5 11 5 4M12 14C12 9 19 11 19 4M2.5 6.5L5 4L7.5 6.5M16.5 6.5L19 4L21.5 6.5',
  cup: 'M7 5H17V10C17 14 14 15 12 15C10 15 7 14 7 10ZM7 7H3C3 11 5 12 7 12M17 7H21C21 11 19 12 17 12M12 15V19M8 20H16',
  flask:
    'M9 3H15M10 3V9L5.5 17C4.5 19.5 5.5 21 8 21H16C18.5 21 19.5 19.5 18.5 17L14 9V3M7.5 15H16.5',
  crown: 'M4 18L3 8L8 12L12 5L16 12L21 8L20 18ZM4 21H20',
  lock: 'M6 11H18V20H6ZM8.5 11V8C8.5 3 15.5 3 15.5 8V11',
  /** An ingot */
  bronze: 'M4 8L8 4H20L16 8ZM4 8V16H16V8M16 16L20 12V4',
  // The forge and the market of a mythology, in its place
  anvil: 'M3 7H8V5H21C21 9 18 11 15 11V15H18V19H7V15H10V11C6 11 4 10 3 7Z',
  stall:
    'M4 4H20L22 9C22 12 18 12 17 9.5C16 12 13 12 12 9.5C11 12 8 12 7 9.5C6 12 2 12 2 9ZM4 12V21H20V12M4 16H20',
  play: 'M7 4L20 12L7 20Z',
  settings:
    'M10.3 2.5H13.7L14.2 5.1L16.1 5.9L18.3 4.4L19.6 5.7L18.1 7.9L18.9 9.8L21.5 10.3V13.7L18.9 14.2L18.1 16.1L19.6 18.3L18.3 19.6L16.1 18.1L14.2 18.9L13.7 21.5H10.3L9.8 18.9L7.9 18.1L5.7 19.6L4.4 18.3L5.9 16.1L5.1 14.2L2.5 13.7V10.3L5.1 9.8L5.9 7.9L4.4 5.7L5.7 4.4L7.9 5.9L9.8 5.1ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12Z',
  add: 'M12 5V19M5 12H19',
  left: 'M15 5L8 12L15 19',
  right: 'M9 5L16 12L9 19',
  help: 'M8.5 9C8.5 4 16 4 16 9C16 12 12 12 12 15.500M12 19.500V20',
  laurel:
    'M10 21C3 18 2 9 7 3M14 21C21 18 22 9 17 3M4 15L1.5 13M3.5 10L1.5 7.5M20 15L22.5 13M20.5 10L22.5 7.5M8 19L4.5 19.5M16 19L19.5 19.5',
} satisfies Record<Stat, string> & Record<string, string>;

export type IconName = keyof typeof LINES;
export const ICON_NAMES = Object.keys(LINES) as IconName[];

/** The same line, for a drawing that is not in the page's own tree */
export const iconLine = (name: IconName) => LINES[name];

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

/** A star with four points, in a square of 24: what a level gives */
export const STAR =
  'M12 1.5C12.7 8.5 15.5 11.3 22.5 12C15.5 12.7 12.7 15.5 12 22.5C11.300 15.5 8.5 12.7 1.5 12C8.5 11.3 11.3 8.5 12 1.5Z';
export const StarGem = () => (
  <svg class="star-gem" viewBox="0 0 24 24" aria-hidden="true">
    <path d={STAR} />
  </svg>
);

export function PauseIcon() {
  return (
    <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 4H10V20H6ZM14 4H18V20H14Z" />
    </svg>
  );
}

const object = (color: string | undefined, children: ComponentChildren) => () => (
  <svg
    class="object"
    viewBox="0 0 100 100"
    fill="currentColor"
    style={color ? { color } : undefined}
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
  // A shallow drinking cup on its stem, and the last drop
  'maron-wine': object(
    '#e06a86',
    <>
      <path d="M18 42H82C80 62 68 70 54 72V84H70V92H30V84H46V72C32 70 20 62 18 42Z" />
      <path
        d="M20 56C0 58 -4 38 12 36M80 56C100 58 104 38 88 36"
        fill="none"
        stroke="currentColor"
        stroke-width="6"
        stroke-linecap="round"
      />
      <path d="M50 4C56 14 60 19 60 25A10 10 0 0 1 40 25C40 19 44 14 50 4Z" />
      <path d="M30 52C36 60 44 62 50 62" fill="none" stroke="#170e0a" stroke-width="4" />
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
  // Items take the colour of their rarity from the screen
  'aegeus-sandals': object(
    undefined,
    <>
      <path d="M18 66C30 74 58 78 84 74C92 72 92 82 84 84C58 90 28 86 16 78Z" />
      <path
        d="M26 66C30 44 34 30 44 18M44 18C50 36 60 56 78 74M34 44C44 48 54 48 60 46M28 58C42 64 58 64 68 62"
        fill="none"
        stroke="currentColor"
        stroke-width="6"
        stroke-linecap="round"
      />
    </>,
  ),
  'ariadne-crown': object(
    undefined,
    <path
      fill-rule="evenodd"
      d="M14 72L10 30L32 50L50 18L68 50L90 30L86 72ZM14 78H86V88H14ZM50 53A7 7 0 1 0 50 67A7 7 0 1 0 50 53ZM28 60A4 4 0 1 0 28 68A4 4 0 1 0 28 60ZM72 60A4 4 0 1 0 72 68A4 4 0 1 0 72 60Z"
    />,
  ),
  'keraton-horn': object(
    undefined,
    <>
      <path d="M12 82C44 88 78 70 84 34C85 24 82 14 76 8C74 30 58 48 34 54L20 58Z" />
      <path
        d="M30 58C36 66 38 74 36 82M46 50C54 58 58 66 56 76M60 40C68 46 74 54 74 62"
        fill="none"
        stroke="#170e0a"
        stroke-width="4"
      />
    </>,
  ),
  'turtle-shell': object(
    undefined,
    <>
      <path d="M50 10C74 10 88 32 88 54C88 76 72 92 50 92C28 92 12 76 12 54C12 32 26 10 50 10Z" />
      <path
        d="M50 28L68 40V62L50 74L32 62V40ZM50 28V10M68 40L84 32M68 62L82 74M50 74V92M32 62L18 74M32 40L16 32"
        fill="none"
        stroke="#170e0a"
        stroke-width="5"
        stroke-linejoin="round"
      />
    </>,
  ),
  // Wide and low, with the water he had his feet washed in
  'sciron-basin': object(
    undefined,
    <>
      <path
        fill-rule="evenodd"
        d="M50 30C78 30 94 37 94 48C94 68 78 80 62 82V90H38V82C22 80 6 68 6 48C6 37 22 30 50 30ZM50 37C28 37 15 42 15 48S28 59 50 59S85 54 85 48S72 37 50 37Z"
      />
      <path
        d="M24 48C29 44 33 44 38 48S47 52 52 48S61 44 66 48S74 51 77 48"
        fill="none"
        stroke="currentColor"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="M8 56C-4 56 -2 76 15 73M92 56C104 56 102 76 85 73"
        fill="none"
        stroke="currentColor"
        stroke-width="6"
      />
    </>,
  ),
  // Bent to the ground by a rope
  'sinis-pine': object(
    undefined,
    <>
      <path
        d="M14 94C8 22 52 -10 80 46"
        fill="none"
        stroke="currentColor"
        stroke-width="9"
        stroke-linecap="round"
      />
      <path
        d="M20 41L34 61M20 41L-3 46M30 25L36 48M30 25L8 22M43 18L36 38M43 18L27 4M56 19L42 30M56 19L52 2M68 29L55 31M68 29L71 15"
        fill="none"
        stroke="currentColor"
        stroke-width="7"
        stroke-linecap="round"
      />
      <path
        d="M80 52V84"
        fill="none"
        stroke="currentColor"
        stroke-width="5"
        stroke-dasharray="6 4"
      />
      <path d="M64 86H96V94H64Z" />
    </>,
  ),
  // Weapons, in the colour of the screen too
  'aegeus-sword': object(
    undefined,
    <>
      <path d="M88 6L92 10L88 30L44 72L28 56L70 14Z" />
      <path
        d="M20 50L50 80M30 70L14 86"
        fill="none"
        stroke="currentColor"
        stroke-width="10"
        stroke-linecap="round"
      />
      <circle cx="12" cy="88" r="8" />
      <path d="M84 14L40 58" fill="none" stroke="#170e0a" stroke-width="3.500" />
    </>,
  ),
  'bronze-mirror': object(
    '#e8b868',
    <>
      <path
        fill-rule="evenodd"
        d="M50 6A44 44 0 1 0 50 94A44 44 0 1 0 50 6ZM50 18A32 32 0 1 1 50 82A32 32 0 1 1 50 18Z"
      />
      <path
        d="M24 50Q50 24 76 50Q50 76 24 50ZM50 40A10 10 0 1 0 50 60A10 10 0 1 0 50 40Z"
        fill-rule="evenodd"
      />
    </>,
  ),
  kibisis: object(
    undefined,
    <>
      <path d="M28 34C6 54 10 92 50 92C90 92 94 54 72 34C60 42 40 42 28 34Z" />
      <path
        d="M30 28C42 36 58 36 70 28M34 26C30 16 36 8 44 12M66 26C70 16 64 8 56 12"
        fill="none"
        stroke="currentColor"
        stroke-width="7"
        stroke-linecap="round"
      />
      <path d="M26 58C40 66 60 66 74 58" fill="none" stroke="#170e0a" stroke-width="5" />
    </>,
  ),
  'hades-cap': object(
    undefined,
    <>
      <path d="M16 70C12 32 28 10 50 10C72 10 88 32 84 70C62 78 38 78 16 70Z" />
      <path d="M12 76C36 88 64 88 88 76V86C64 98 36 98 12 86Z" />
      <path
        d="M50 16V72M32 58C32 38 40 24 50 18M68 58C68 38 60 24 50 18"
        fill="none"
        stroke="#170e0a"
        stroke-width="4"
      />
    </>,
  ),
  // Smooth, with its light: neither the plates of the shell nor the eye of the reflection
  'mirror-shield': object(
    undefined,
    <>
      <path
        fill-rule="evenodd"
        d="M46 14A40 40 0 1 0 46 94A40 40 0 1 0 46 14ZM46 22A32 32 0 1 1 46 86A32 32 0 1 1 46 22Z"
      />
      <circle cx="46" cy="54" r="27" />
      <path
        d="M28 62L54 36M36 70L64 42"
        fill="none"
        stroke="#170e0a"
        stroke-width="6"
        stroke-linecap="round"
      />
      <path d="M82 0C84 14 86 16 100 18C86 20 84 22 82 36C80 22 78 20 64 18C78 16 80 14 82 0Z" />
    </>,
  ),
  'adamant-harpe': object(
    undefined,
    <>
      <path d="M28 60C14 36 30 8 60 8C80 8 92 22 92 38C82 24 64 22 54 34C46 44 48 54 44 66Z" />
      <path d="M24 58L48 70L36 94L14 84Z" />
      <path d="M22 72L40 80" fill="none" stroke="#170e0a" stroke-width="4" />
    </>,
  ),
  'orpheus-lyre': object(
    undefined,
    <>
      <path
        d="M30 58C8 38 16 16 30 6M70 58C92 38 84 16 70 6M20 18H80"
        fill="none"
        stroke="currentColor"
        stroke-width="7"
        stroke-linecap="round"
      />
      <path
        d="M41 18V60M50 18V60M59 18V60"
        fill="none"
        stroke="currentColor"
        stroke-width="3.500"
      />
      <path d="M50 50C74 50 84 60 84 72C84 88 70 96 50 96C30 96 16 88 16 72C16 60 26 50 50 50Z" />
      <path
        d="M50 58V88M28 72H72M36 62L64 84M64 62L36 84"
        fill="none"
        stroke="#170e0a"
        stroke-width="3.500"
      />
    </>,
  ),
  'periphetes-club': object(
    undefined,
    <>
      <path d="M60 10C76 2 98 22 90 40C84 54 62 62 48 66L20 94L6 80L34 52C38 38 46 18 60 10Z" />
      <g fill="#170e0a">
        <circle cx="62" cy="24" r="4.500" />
        <circle cx="78" cy="30" r="4.500" />
        <circle cx="56" cy="42" r="4.500" />
        <circle cx="72" cy="46" r="4.500" />
      </g>
      <path d="M20 66L34 80" fill="none" stroke="#170e0a" stroke-width="4" />
    </>,
  ),
};
export type ObjectId = keyof typeof OBJECTS;
