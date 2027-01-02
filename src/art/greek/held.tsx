import type { ComponentChildren, FunctionComponent } from 'preact';
import { Club } from './club.tsx';

/** Lying on the anvil of the forge, which is at 410, 508. Each is drawn upright, its middle at 280 */
const Lying = ({ x, y, children }: { x: number; y: number; children: ComponentChildren }) => (
  <g transform={`translate(${x} ${y}) rotate(90)`}>{children}</g>
);

const Sword = () => (
  <>
    <path d="M270 322L266 176Q280 128 294 176L290 322Z" fill="#c9924a" />
    <path d="M280 134Q291 152 294 176L290 322H280Z" fill="#9c6a30" />
    <path d="M280 160V318" stroke="#f0cf92" stroke-width="3" />
    <path d="M252 318H308L302 334H258Z" fill="#6d4a22" />
    <path d="M272 334H288V378H272Z" fill="#efe3c8" />
    <circle cx="280" cy="386" r="11" fill="#efe3c8" />
  </>
);

/** The sickle of adamant that Hermès gave to Persée (Apollodorus 2.4.2) */
const Harpe = () => (
  <>
    <path
      d="M270 322L268 262C232 200 262 128 326 128C358 128 374 152 376 176C356 156 328 156 314 178C300 200 304 236 294 264L290 322Z"
      fill="#aeb9c4"
    />
    <path
      d="M268 262C232 200 262 128 326 128C290 150 272 200 284 264L280 322H270Z"
      fill="#7c8894"
    />
    <path d="M268 318H292V384H268Z" fill="#6d3f22" />
  </>
);

/** The weapons of Greece, large, as the forge shows them */
export const GREEK_WEAPONS: Record<string, FunctionComponent> = {
  'aegeus-sword': () => (
    <Lying x={650} y={226}>
      <Sword />
    </Lying>
  ),
  'periphetes-club': () => (
    <Lying x={650} y={222}>
      <Club />
    </Lying>
  ),
  'adamant-harpe': () => (
    <Lying x={610} y={205}>
      <Harpe />
    </Lying>
  ),
};
