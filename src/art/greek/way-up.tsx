// The strong moment of Orphée aux Enfers: the walk back up. He walks in front, she follows, and he turns round.
import type { MomentArt, MomentNow } from '../moment.ts';
import { EurydiceShade, PaleHand } from './eurydice.tsx';
import { Orpheus, OrpheusBack } from './orpheus.tsx';

const ARCH =
  'M-190 900V330C-214 150 -196 -40 -128 -130C-96 -182 -40 -172 -8 -196C40 -214 98 -186 134 -126C190 -40 212 140 190 330V900H420V-520H-420V900Z';
const ARCHES = 6;

function WayUp() {
  return (
    <g>
      <defs>
        <radialGradient id="way-up-cold">
          <stop offset="0" stop-color="#6f8f9c" stop-opacity=".55" />
          <stop offset="1" stop-color="#6f8f9c" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="way-up-day" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffe2a0" stop-opacity=".75" />
          <stop offset=".6" stop-color="#ffb45e" stop-opacity=".12" />
          <stop offset="1" stop-color="#ffb45e" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="way-up-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".55" stop-color="#fff" />
          <stop offset=".95" stop-color="#000" />
        </linearGradient>
        <mask id="way-up-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="440">
          <rect width="320" height="440" fill="url(#way-up-fade)" />
        </mask>
      </defs>
      <rect x="-800" y="-100" width="2000" height="900" fill="#070809" />
      <ellipse cx="214" cy="270" rx="170" ry="210" fill="url(#way-up-cold)" />
      <g data-part="arches">
        {Array.from({ length: ARCHES }, (_, index) => (
          <path key={index} d={ARCH} />
        ))}
      </g>
      <g data-part="eurydice">
        <g mask="url(#way-up-mask)">
          <g data-part="follows">
            <EurydiceShade expression="neutral" />
          </g>
          <g data-part="leaves">
            <EurydiceShade expression="worried" />
            <g transform="translate(262 196) rotate(12)">
              <PaleHand />
            </g>
          </g>
        </g>
      </g>
      <g data-part="orpheus">
        <g data-part="walks">
          <Orpheus expression="worried" />
        </g>
        <g data-part="turned">
          <OrpheusBack />
        </g>
      </g>
      <rect data-part="day" x="-800" y="-100" width="2000" height="900" fill="url(#way-up-day)" />
    </g>
  );
}

/** Seconds of the end: he turns, then she goes away until the last one */
const TURN = 0.5;
const LEAVE = 3.7;
/** With reduced motion, the walk is five stills */
const STILLS = [0.96, 0.74, 0.52, 0.27, 0];

function move(drawing: SVGSVGElement, now: MomentNow) {
  const { calm, last, seconds } = now;
  const part = (name: string) => drawing.querySelector<SVGGElement>(`[data-part="${name}"]`);
  const place = (name: string, x: number, y: number, scale: number) =>
    part(name)?.setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
  const show = (name: string, seen: boolean) => {
    const found = part(name);
    if (found) found.style.display = seen ? '' : 'none';
  };
  const light = (name: string, value: number) =>
    part(name)?.setAttribute('opacity', value.toFixed(3));

  const step = STILLS.find((from) => now.progress >= from) ?? 0;
  const p = calm ? step : now.progress;
  // Each still stands at another place of the tunnel
  const walked = calm ? step * 14 : now.walked;
  const arches = part('arches');
  const deep = (index: number) => (((index - walked * 0.9) % ARCHES) + ARCHES) % ARCHES;
  if (arches)
    // The nearest arch is drawn last, over the others
    [...arches.children]
      .map((arch, index) => ({
        arch,
        depth: deep(Number(arch.getAttribute('data-at') ?? index)),
        index,
      }))
      .sort((a, b) => a.depth - b.depth)
      .forEach(({ arch, depth, index }, order) => {
        if (!arch.hasAttribute('data-at')) arch.setAttribute('data-at', String(index));
        const scale = 0.42 * 1.62 ** depth;
        const lit = Math.min(1, 0.16 + depth * 0.12 + p * 0.25);
        const rgb = (...parts: [number, number][]) =>
          `rgb(${parts.map(([own, day]) => Math.round(own * lit + p * day)).join(',')})`;
        arch.setAttribute('transform', `translate(206 316) scale(${scale})`);
        arch.setAttribute('fill', rgb([62, 38], [40, 20], [32, 6]));
        arch.setAttribute('stroke', rgb([150, 50], [84, 30], [52, 0]));
        arch.setAttribute('stroke-width', String(3 / Math.sqrt(scale)));
        if (arches.children[order] !== arch)
          arches.insertBefore(arch, arches.children[order] ?? null);
      });

  const turned = last !== undefined && last >= TURN;
  show('walks', !turned);
  show('turned', turned);
  show('follows', !turned);
  show('leaves', turned);
  const orpheus = part('orpheus');
  if (orpheus) orpheus.style.filter = `brightness(${0.5 + p * 0.6})`;
  if (!turned) {
    const sway = calm ? 0 : Math.sin(walked * 7.5);
    // Her wound makes her limp
    const limp = calm ? 0 : Math.sin(walked * 7.5 + 1.2) + 0.5 * Math.sin(walked * 15);
    place('orpheus', -44 + sway * 2, 232 + Math.abs(sway) * 5, 0.94);
    place('eurydice', 166 + limp * 2, 126 + Math.abs(limp) * 4, 0.56);
    light('eurydice', 0.62 + p * 0.25);
    light('day', p * p * 0.65);
    return;
  }
  const gone = Math.min(1, Math.max(0, (last - LEAVE) / (seconds - LEAVE)));
  const far = calm ? (gone > 0.28 ? 0.62 : 0) : gone;
  const scale = 0.72 - 0.42 * far * far;
  place('orpheus', -92, 292, 0.94);
  place('eurydice', 206 - (114 * scale) / 0.72, 262 - (166 * scale) / 0.72, scale);
  light('eurydice', 1 - far * far);
  light('day', 0.65 * (1 - far));
}

export const WAY_UP: MomentArt = {
  Drawing: WayUp,
  move,
  phone: '0 0 362 704',
  wide: '-310 60 960 540',
};
