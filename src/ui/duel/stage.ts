// The movements of a duel, ported from docs/art/mockups/full-path.html, « The duel, in motion ».
// Everything runs on Web Animations, including the waits: pausing them all stops time.
import { iconLine } from '../../art/icons.tsx';
import type { TechniqueId } from '../../rules/constants.ts';
import type { AidEffect, BlowKind, DuelEvent, Side, WeaponSign } from '../../rules/duel.ts';

export interface StageElements {
  /** Everything that shakes */
  shake: HTMLElement;
  hero: SVGGElement;
  opponent: SVGGElement;
  /** Where the effects are drawn, over the fighters */
  effects: SVGGElement;
  flash: SVGRectElement;
}

export interface Anchor {
  /** Middle of a fighter's chest, where blows land */
  x: number;
  y: number;
  /** Where the damage appears, over the head */
  top: number;
}

interface Timing {
  /** When the blow lands: health changes then */
  impact: number;
  /** When the next move may start. Numbers may still be fading */
  end: number;
}

/** How this duel is played on the screen */
interface Ways {
  /** Reduced motion: only numbers and bars */
  calm: boolean;
  /** The opponent strikes from afar, with a look */
  gaze?: boolean | undefined;
  /** The hero walks up to the opponent: what a number of steps reads like */
  steps?: ((steps: number) => string) | undefined;
  /** The name of what a weapon does in a blow */
  signs: (sign: WeaponSign) => string;
}

const SVG = 'http://www.w3.org/2000/svg';
const GOLD = '#ffd35c';
const PALE = '#fff0d6';
const RED = '#ff8a70';
const FIRE = '#ff7a4a';
const SKY = '#bfe6ff';

const move = (x: number, y = 0, scale = 1, turn = 0): Keyframe => ({
  transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${scale})`,
});

export class Stage {
  private readonly running = new Set<Animation>();
  private paused = false;
  private readonly calm: boolean;
  private readonly gaze: boolean;
  private readonly steps: Ways['steps'];
  private readonly signs: Ways['signs'];

  constructor(
    private readonly on: StageElements,
    /** Follows the shape of the window */
    private readonly place: () => Record<Side, Anchor>,
    { calm, gaze = false, steps, signs }: Ways,
  ) {
    this.calm = calm;
    this.gaze = gaze;
    this.steps = steps;
    this.signs = signs;
  }

  private get anchors() {
    return this.place();
  }

  pause() {
    this.paused = true;
    // A finished movement is left alone: played again, it would start over
    for (const animation of this.running) if (animation.playState === 'running') animation.pause();
  }

  resume() {
    this.paused = false;
    for (const animation of this.running) if (animation.playState === 'paused') animation.play();
  }

  clear() {
    for (const animation of this.running) animation.cancel();
    this.running.clear();
    this.on.effects.replaceChildren();
  }

  /** A wait that stops with the rest. It never ends once the stage is cleared */
  wait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => {
      const clock = this.track(this.on.shake.animate([], { duration: milliseconds }));
      clock.addEventListener('finish', () => resolve());
    });
  }

  /** Fills an energy bar at a steady pace. A bar that starts late begins under 0 and stays empty */
  fill(bar: HTMLElement, from: number, to: number, milliseconds: number) {
    const width = (share: number) => ({ transform: `scaleX(${Math.max(0, share)})` });
    bar.style.transform = width(to).transform;
    const late = from < 0 && to > 0 ? [{ ...width(0), offset: -from / (to - from) }] : [];
    this.track(bar.animate([width(from), ...late, width(to)], { duration: milliseconds }));
  }

  /** `steps`: how many are made, or lost */
  blow(
    {
      from,
      kind,
      damage,
      softened,
      broke,
      pushed,
      technique,
      failed,
      signs = [],
    }: Extract<DuelEvent, { type: 'blow' }>,
    steps = 0,
  ): Timing {
    if (technique) return this.technique(technique, damage, failed, this.steps?.(steps));
    this.tell(signs.map(this.signs));
    if (from === 'hero' && this.steps) return this.walk(kind, this.steps(steps), broke);
    if (pushed && this.steps) this.number('opponent', `+${this.steps(steps)}`, RED, 50, 600);
    if (this.calm) return this.still(from === 'hero' ? 'opponent' : 'hero', damage);
    if (from === 'hero')
      return kind === 'ability' ? this.giveBack(damage) : this.strike(kind, damage, broke);
    return kind === 'big' ? this.charge(damage, softened) : this.hit(damage, softened);
  }

  trick(): Timing {
    if (this.calm) return { impact: 0, end: 500 };
    const { x, y } = this.anchors.hero;
    this.go(this.on.hero, [move(0), move(-46, 0, 0.97, -3), move(0)], 0, 900, {
      easing: 'ease-in-out',
    });
    for (let index = 0; index < 3; index++)
      this.draw(
        `<path d="M${x - 96} ${y - 10}a96 96 0 0 1 160 -70" fill="none" stroke="${GOLD}" stroke-width="${8 - index * 2}" stroke-linecap="round"/>`,
        index * 90,
        [
          { transform: 'rotate(0deg) scale(1.25)', opacity: 0 },
          { transform: 'rotate(200deg) scale(1.05)', opacity: 1, offset: 0.5 },
          { transform: 'rotate(420deg) scale(.6)', opacity: 0 },
        ],
        900,
      );
    return { impact: 400, end: 950 };
  }

  protect(who: Side): Timing {
    if (this.calm) return { impact: 0, end: 500 };
    const { x, y } = this.anchors[who];
    this.ring(who === 'hero' ? x + 140 : x - 140, y, 60, SKY, 7);
    return { impact: 0, end: 500 };
  }

  /** Wings open: the next blow will miss */
  poise(): Timing {
    if (this.calm) return { impact: 0, end: 500 };
    const { x, y } = this.anchors.hero;
    this.go(this.on.hero, [move(0), move(0, -34, 1.02), move(0)], 0, 900, {
      easing: 'ease-in-out',
    });
    this.ring(x, y, 60, GOLD, 7);
    this.sparks(x, y + 120, 120, PALE, 12, 1.1);
    return { impact: 300, end: 900 };
  }

  /** The blow comes, and finds no one */
  dodge(kind: BlowKind): Timing {
    if (this.calm) {
      this.number('hero', '0', SKY, 58, 0);
      return { impact: 100, end: 800 };
    }
    const { x, y } = this.anchors.hero;
    const big = kind === 'big';
    if (this.gaze) this.beam(300, big);
    else this.lunge(this.on.opponent, big ? -210 : -170);
    this.go(
      this.on.hero,
      [
        move(0),
        { ...move(-70, -150, 0.96, -8), offset: 0.35 },
        { ...move(-60, -140, 0.96, -6), offset: 0.6 },
        move(0),
      ],
      180,
      900,
      { easing: 'ease-in-out' },
    );
    this.sparks(x - 40, y + 60, 300, PALE, 14, 1.2);
    this.number('hero', '0', SKY, 58, 420);
    return { impact: 480, end: 1100 };
  }

  prepare(): Timing {
    if (this.calm) return { impact: 0, end: 700 };
    const { opponent } = this.on;
    const { x } = this.anchors.opponent;
    const steps = [move(0), move(10, 6, 1.02), move(-6), move(12, 8, 1.03), move(-4), move(0)];
    this.go(opponent, steps, 0, 1300, { easing: 'linear' });
    for (let index = 0; index < 9; index++)
      this.draw(
        `<circle cx="${x + 40 + index * 17}" cy="${545 - (index % 3) * 12}" r="${15 + (index % 4) * 6}" fill="#b98a66"/>`,
        150 + index * 110,
        [
          { transform: 'translate(0, 0)', opacity: 0.55 },
          { transform: `translate(${50 + index * 7}px, -${40 + index * 6}px)`, opacity: 0 },
        ],
        700,
      );
    return { impact: 0, end: 1300 };
  }

  aid(effect: AidEffect, healed: number): Timing {
    const { x, y } = this.anchors.hero;
    if (healed > 0) this.number('hero', `+${healed}`, '#b9e59a', 58, 200);
    if (!this.calm) {
      const target = effect === 'cancel' ? this.anchors.opponent : this.anchors.hero;
      const color = {
        heal: '#b9e59a',
        recover: '#efe3c8',
        strengthen: '#e06a86',
        cancel: '#f0f4ff',
      };
      this.ring(target.x, target.y, 100, color[effect], 9);
      if (effect === 'recover')
        this.draw(
          `<path d="M-60 560C40 470 90 610 ${x} ${y + 60}" fill="none" stroke="#ffe3b0" stroke-width="6" stroke-linecap="round"/>`,
          0,
          [
            { clipPath: 'inset(-20% 100% -20% 0)', opacity: 1 },
            { clipPath: 'inset(-20% 0 -20% 0)', opacity: 1, offset: 0.6 },
            { clipPath: 'inset(-20% 0 -20% 0)', opacity: 0 },
          ],
          800,
        );
      else this.sparks(target.x, target.y, 100, color[effect], 16, 1.1);
    }
    return { impact: 250, end: 900 };
  }

  /** The loser falls, and stays down */
  end(winner: Side): Timing {
    if (winner === 'hero' && this.steps) return this.arrive();
    const loser = winner === 'hero' ? this.on.opponent : this.on.hero;
    if (this.calm) {
      this.go(loser, [{ opacity: 1 }, { opacity: 0.25 }], 0, 1, { fill: 'forwards' });
      return { impact: 0, end: 1400 };
    }
    const side = winner === 'hero' ? 1 : -1;
    const fall = [
      { ...move(0), filter: 'none', opacity: 1 },
      {
        ...move(16 * side, 30, 1, 5 * side),
        filter: 'brightness(.45) saturate(.3)',
        opacity: 1,
        offset: 0.55,
      },
      { ...move(26 * side, 250, 1, 8 * side), filter: 'brightness(.1)', opacity: 0 },
    ];
    this.go(loser, fall, 0, 1900, { easing: 'ease-in', fill: 'forwards' });
    if (winner === 'hero')
      for (let index = 0; index < 22; index++)
        this.draw(
          `<circle cx="${380 + ((index * 37) % 290)}" cy="${520 - ((index * 53) % 200)}" r="${3 + (index % 4)}" fill="#ffc06a"/>`,
          600 + index * 50,
          [
            { transform: 'translate(0, 40px)', opacity: 0 },
            { opacity: 1, offset: 0.3 },
            { transform: 'translate(20px, -220px)', opacity: 0 },
          ],
          1700,
        );
    return { impact: 0, end: winner === 'hero' ? 3200 : 2100 };
  }

  /** The song: waves that leave the hero. The opponent stops, unless they are deaf to it */
  sing(failed = false): Timing {
    if (this.calm) return { impact: 0, end: 700 };
    const { hero } = this.anchors;
    this.go(this.on.hero, [move(0), move(0, -16, 1.02), move(0)], 0, 900, {
      easing: 'ease-in-out',
    });
    for (let index = 0; index < 4; index++)
      this.ring(hero.x + 70 + index * 46, hero.y - 30, index * 130, GOLD, 6);
    this.stamp('song', 420, failed);
    return { impact: 450, end: 1150 };
  }

  /** Each technique has its own short movement, and its sign on the opponent */
  private technique(id: TechniqueId, damage: number, failed = false, steps?: string): Timing {
    const number = `−${steps ?? damage}`;
    if (this.calm) {
      this.number('opponent', number, GOLD, 58, 0);
      return { impact: 100, end: 800 };
    }
    const { x, y } = this.anchors.opponent;
    const hit = 395;
    const { hero, opponent } = this.on;
    const walks = steps !== undefined;
    if (id === 'gaze') {
      const from = this.anchors.hero;
      const [eyeX, eyeY] = [from.x + 14, from.y - 26];
      this.draw(
        `<path d="M${eyeX} ${eyeY - 6}L${x} ${y - 60}V${y + 50}L${eyeX} ${eyeY + 6}Z" fill="#e6f2b8" opacity=".6"/>`,
        80,
        [
          { clipPath: 'inset(-20% 100% -20% 0)', opacity: 1 },
          { clipPath: 'inset(-20% 0 -20% 0)', opacity: 1, offset: 0.4 },
          { clipPath: 'inset(-20% 0 -20% 0)', opacity: 0 },
        ],
        760,
      );
    } else if (walks) this.go(hero, [move(0), move(50, -14), move(100), move(0)], 0, 800);
    else if (id === 'kick')
      this.go(
        hero,
        [
          move(0),
          { ...move(-30, 0, 1, -8), offset: 0.28, easing: 'cubic-bezier(.7, 0, 1, .5)' },
          { ...move(185, -20, 1, -16), offset: 0.5 },
          { ...move(185, -20, 1, -16), offset: 0.64 },
          move(0),
        ],
        0,
        780,
      );
    else this.lunge(hero, id === 'charge' ? 240 : 190);

    if (!walks) {
      if (id === 'hold' && !failed)
        this.go(opponent, [move(0), move(20, -46, 1, 7), move(0, -40, 1, -4), move(0)], hit, 620);
      else if (id === 'hammer' && !failed)
        this.go(
          opponent,
          [-7, 6, -4, 3, 0].map((turn) => move(0, 0, 1, turn)),
          hit,
          620,
        );
      else this.struck('opponent', hit + 30, id === 'charge' && !failed ? 60 : 20, 0.4);
    }
    const strong = id === 'charge' && !failed;
    this.sparks(x - 20, y, hit + 30, GOLD, strong ? 24 : 12, strong ? 1.6 : 1);
    this.shake(hit + 30, strong ? 14 : 6);
    this.stamp(id, hit, failed);
    this.number('opponent', number, GOLD, strong ? 74 : 56, hit + 60);
    return { impact: hit + 60, end: hit + 850 };
  }

  /** The sign of a technique over the chest of the opponent, crossed out when it did nothing */
  private stamp(id: TechniqueId, at: number, failed: boolean) {
    const { x, y } = this.anchors.opponent;
    const line = (path: string, color: string, width: number) =>
      `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const sign = iconLine(id);
    const cross = failed
      ? line(iconLine('cross'), '#120504', 5) + line(iconLine('cross'), RED, 2.6)
      : '';
    this.draw(
      `<g transform="translate(${x - 48} ${y + 10}) scale(4)"><circle cx="12" cy="12" r="16" fill="#1b0f09" opacity=".72"/>${line(sign, failed ? '#b9a48d' : GOLD, 2)}${cross}</g>`,
      at,
      [
        { transform: 'scale(.4)', opacity: 0 },
        { transform: 'scale(1.1)', opacity: 1, offset: 0.2 },
        { transform: 'scale(1)', opacity: 1, offset: 0.75 },
        { transform: 'scale(1)', opacity: 0 },
      ],
      850,
    );
  }

  /** A few steps towards the opponent, who comes closer. Longer after a trick */
  private walk(kind: BlowKind, made: string, broke = false): Timing {
    const strong = kind === 'tricked';
    const say = (at: number) =>
      this.number('opponent', `−${made}`, strong ? GOLD : PALE, strong ? 62 : 50, at);
    if (this.calm) {
      say(0);
      return { impact: 100, end: 800 };
    }
    const far = strong ? 120 : 80;
    this.go(
      this.on.hero,
      [
        move(0),
        move(far * 0.3, -14),
        move(far * 0.55),
        move(far * 0.85, -14),
        { ...move(far), offset: 0.7 },
        move(0),
      ],
      0,
      900,
      { easing: 'ease-in-out' },
    );
    const { x } = this.anchors.hero;
    for (let index = 0; index < (strong ? 9 : 6); index++)
      this.draw(
        `<circle cx="${x - 60 + index * 26}" cy="${560 - (index % 2) * 10}" r="${10 + (index % 3) * 5}" fill="#b98a96"/>`,
        index * 70,
        [
          { transform: 'translate(0, 0)', opacity: 0.5 },
          { transform: 'translate(-26px, -34px)', opacity: 0 },
        ],
        600,
      );
    const there = this.anchors.opponent;
    if (broke) this.ring(there.x, there.y, 460, '#f0f4ff', 14);
    say(420);
    return { impact: 400, end: 1100 };
  }

  /** In front of them at last: one flash in the shield, and nothing more is shown */
  private arrive(): Timing {
    const { opponent, hero, flash } = this.on;
    if (this.calm) {
      this.go(opponent, [{ opacity: 1 }, { opacity: 0 }], 0, 1, { fill: 'forwards' });
      return { impact: 0, end: 1400 };
    }
    const { x, y } = this.anchors.hero;
    this.ring(x + 40, y, 250, '#fff6dc', 12);
    this.go(flash, [{ opacity: 0 }, { opacity: 0.7, offset: 0.25 }, { opacity: 0 }], 300, 1100);
    this.go(
      hero,
      [{ filter: 'none' }, { filter: 'brightness(1.7)', offset: 0.25 }, { filter: 'none' }],
      300,
      1100,
    );
    const dark = { filter: 'brightness(0)', opacity: 0 };
    this.go(opponent, [{ filter: 'none', opacity: 1 }, dark], 500, 900, { fill: 'forwards' });
    return { impact: 0, end: 2200 };
  }

  /** The hero's blow: larger after a trick */
  private strike(kind: BlowKind, damage: number, broke = false): Timing {
    const { x, y } = this.anchors.opponent;
    const strong = kind === 'tricked';
    this.lunge(this.on.hero, 195);
    const weapon = this.on.hero.querySelector('.weapon');
    if (weapon) this.swing(weapon);
    const hit = 395;
    this.slash(x - 40, y, hit, strong ? '#ffe39a' : '#fff6dc', strong ? 1.35 : 1);
    if (strong) {
      this.slash(x - 20, y + 20, hit + 80, '#fff', 1.1);
      this.ring(x - 20, y, hit + 30, '#ffc65c', 9);
    }
    // The big blow being prepared is stopped, as with the moly
    if (broke) this.ring(x, y, hit + 60, '#f0f4ff', 14);
    this.struck('opponent', hit + 30, strong ? 44 : 26, strong ? 0.7 : 0.35);
    this.sparks(x - 20, y, hit + 30, GOLD, strong ? 22 : 14, strong ? 1.5 : 1);
    this.shake(hit + 30, strong ? 12 : 6);
    this.number('opponent', `−${damage}`, strong ? GOLD : PALE, strong ? 78 : 58, hit + 60);
    return { impact: hit + 60, end: hit + 700 };
  }

  /** A normal blow of the opponent */
  private hit(damage: number, softened: boolean): Timing {
    const { x, y } = this.anchors.hero;
    this.lunge(this.on.opponent, this.gaze ? -46 : softened ? -110 : -190);
    const hit = 395;
    if (softened) this.blocked(hit, damage);
    else {
      this.slash(x + 20, y - 20, hit, RED);
      this.struck('hero', hit + 30, 26, 0.35);
      this.shake(hit + 30, 8);
      this.number('hero', `−${damage}`, RED, 58, hit + 60);
    }
    return { impact: hit + 60, end: hit + 700 };
  }

  /** The big blow, announced a turn before */
  private charge(damage: number, softened: boolean): Timing {
    if (this.gaze) return this.stare(damage, softened);
    const { x, y } = this.anchors.hero;
    const there = move(softened ? -150 : -250, 16, 1.24, -5);
    this.go(
      this.on.opponent,
      [
        { ...move(34, 10, 1.05, 3), easing: 'cubic-bezier(.7, 0, 1, .5)' },
        { ...there, offset: 0.4, easing: 'ease-out' },
        { ...there, offset: 0.55 },
        move(0),
      ],
      0,
      1100,
      { easing: 'linear' },
    );
    const hit = 440;
    if (softened) {
      this.blocked(hit, damage);
      return { impact: hit + 60, end: 1150 };
    }
    this.flash(hit, 0.9);
    this.whiten(this.on.hero, hit);
    this.go(
      this.on.hero,
      [
        move(0),
        { ...move(-120, 10, 0.96, -13), offset: 0.18 },
        { ...move(-90, 6, 0.97, -9), offset: 0.6 },
        move(0),
      ],
      hit,
      1100,
    );
    this.sparks(x + 30, y, hit, FIRE, 26, 1.8);
    this.ring(x + 20, y, hit, '#ff9d57', 16);
    this.ring(x + 20, y, hit + 90, '#ffe0b0', 7);
    this.shake(hit, 20, 640);
    this.number('hero', `−${damage}`, FIRE, 84, hit + 60);
    return { impact: hit + 60, end: hit + 1150 };
  }

  /** The big blow of an opponent whose look turns to stone */
  private stare(damage: number, softened: boolean): Timing {
    const { x, y } = this.anchors.hero;
    const hit = 420;
    this.beam(120, true);
    if (softened) {
      this.blocked(hit, damage);
      return { impact: hit + 60, end: 1150 };
    }
    this.flash(hit, 0.5);
    const stone = 'grayscale(1) brightness(1.25)';
    this.go(
      this.on.hero,
      [
        { filter: 'none' },
        { filter: stone, offset: 0.2 },
        { filter: stone, offset: 0.7 },
        { filter: 'none' },
      ],
      hit,
      1000,
    );
    this.ring(x, y, hit, '#d7e6c0', 14);
    this.shake(hit, 12, 500);
    this.number('hero', `−${damage}`, FIRE, 84, hit + 60);
    return { impact: hit + 60, end: hit + 1150 };
  }

  /** From the eyes of the opponent to the hero, wide for a big blow */
  private beam(at: number, wide: boolean) {
    const { x, y } = this.anchors.hero;
    const from = this.anchors.opponent;
    const [eyeX, eyeY, half] = [from.x - 10, from.y - 26, wide ? 74 : 26];
    const eyes = this.on.opponent.querySelector('.open-eyes');
    if (eyes && wide)
      this.go(eyes, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], at, 900);
    this.draw(
      `<path d="M${eyeX} ${eyeY - 7}L${x - 30} ${y - half}V${y + half}L${eyeX} ${eyeY + 7}Z" fill="#e6f2b8" opacity=".55"/><path d="M${eyeX} ${eyeY - 3}L${x - 10} ${y - half * 0.4}V${y + half * 0.4}L${eyeX} ${eyeY + 3}Z" fill="#fffbe0"/>`,
      at,
      [
        { clipPath: 'inset(-20% 0 -20% 100%)', opacity: 1 },
        { clipPath: 'inset(-20% 0 -20% 0)', opacity: 1, offset: 0.4 },
        { clipPath: 'inset(-20% 0 -20% 0)', opacity: 0 },
      ],
      760,
    );
  }

  /** Coup pour coup: the light goes back along an arc */
  private giveBack(damage: number): Timing {
    const { x: fromX, y: fromY } = this.anchors.hero;
    const { x, y } = this.anchors.opponent;
    this.go(
      this.on.hero,
      [
        { filter: 'none' },
        { filter: 'drop-shadow(0 0 18px #ffd35c) brightness(1.25)' },
        { filter: 'none' },
      ],
      0,
      900,
    );
    const arc = `M${fromX + 40} ${fromY - 20}C${fromX + 130} ${fromY - 150} ${x - 130} ${y - 130} ${x - 10} ${y}`;
    this.draw(
      `<path d="${arc}" fill="none" stroke="${GOLD}" stroke-width="20" stroke-linecap="round" opacity=".35"/><path d="${arc}" fill="none" stroke="#fff6dc" stroke-width="8" stroke-linecap="round"/>`,
      250,
      [
        { clipPath: 'inset(-20% 100% -20% 0)', opacity: 1 },
        { clipPath: 'inset(-20% 0 -20% 0)', opacity: 1, offset: 0.45 },
        { clipPath: 'inset(-20% 0 -20% 100%)', opacity: 1 },
      ],
      520,
      { easing: 'linear' },
    );
    const hit = 490;
    this.struck('opponent', hit, 36, 0.5);
    this.sparks(x - 10, y, hit, GOLD, 20, 1.3);
    this.ring(x - 10, y, hit, GOLD);
    this.shake(hit, 9);
    this.number('opponent', `−${damage}`, GOLD, 66, hit + 40);
    return { impact: hit + 40, end: hit + 750 };
  }

  private blocked(at: number, damage: number) {
    const { x, y } = this.anchors.hero;
    this.ring(x + 140, y, at, SKY, 12);
    this.sparks(x + 140, y, at, '#cfe9ff', 14);
    this.shake(at, 5);
    this.go(this.on.hero, [move(0), move(-16), move(0)], at, 320);
    this.number('hero', `−${damage}`, SKY, 48, at + 60);
  }

  private still(target: Side, damage: number): Timing {
    this.number(target, `−${damage}`, target === 'hero' ? RED : PALE, 58, 0);
    return { impact: 100, end: 800 };
  }

  private struck(who: Side, at: number, push: number, light: number) {
    const side = who === 'hero' ? -1 : 1;
    this.flash(at, light);
    this.whiten(this.on[who], at);
    const back = { ...move(push * side, 0, 1, 3 * side), offset: 0.2 };
    this.go(this.on[who], [move(0), back, move(0)], at, 420);
  }

  private lunge(who: Element, distance: number) {
    this.go(
      who,
      [
        move(0),
        { ...move(-distance * 0.16), offset: 0.26, easing: 'cubic-bezier(.7, 0, 1, .5)' },
        { ...move(distance), offset: 0.5 },
        { ...move(distance), offset: 0.64 },
        move(0),
      ],
      0,
      780,
      { easing: 'ease-in-out' },
    );
  }

  /** Raised, then down on the opponent when the blow lands */
  private swing(weapon: Element) {
    const turn = (degrees: number) => ({ transform: `rotate(${degrees}deg)` });
    this.go(
      weapon,
      [
        turn(0),
        { ...turn(-24), offset: 0.3, easing: 'cubic-bezier(.7, 0, 1, .5)' },
        { ...turn(62), offset: 0.52 },
        { ...turn(62), offset: 0.64 },
        turn(0),
      ],
      0,
      780,
      { easing: 'ease-in-out' },
    );
  }

  private slash(x: number, y: number, at: number, color: string, scale = 1) {
    this.draw(
      `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-118 62C-40 40 60 -30 112 -104C82 -8 -20 74 -118 62Z" fill="${color}"/><path d="M-96 58C-30 34 50 -24 98 -84" fill="none" stroke="#ffb648" stroke-width="5"/></g>`,
      at,
      [
        { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
        { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: 0.35 },
        { clipPath: 'inset(0 0 0 0)', opacity: 0 },
      ],
      380,
    );
  }

  private sparks(x: number, y: number, at: number, color: string, count: number, power = 1) {
    for (let index = 0; index < count; index++) {
      const angle = (index / count) * 2 * Math.PI + (index % 3) * 0.3;
      const far = (60 + ((index * 37) % 70)) * power;
      const [toX, toY] = [Math.cos(angle) * far, Math.sin(angle) * far + 30];
      this.draw(
        `<path d="M-9 0L0 -3.5L9 0L0 3.5Z" fill="${color}" transform="translate(${x} ${y}) rotate(${(angle * 180) / Math.PI})"/>`,
        at,
        [
          { transform: 'translate(0, 0)', opacity: 1 },
          { transform: `translate(${toX}px, ${toY}px)`, opacity: 0 },
        ],
        520,
      );
    }
  }

  private ring(x: number, y: number, at: number, color: string, width = 9) {
    this.draw(
      `<circle cx="${x}" cy="${y}" r="70" fill="none" stroke="${color}" stroke-width="${width}"/>`,
      at,
      [
        { transform: 'scale(.15)', opacity: 1 },
        { transform: 'scale(1.7)', opacity: 0 },
      ],
      460,
    );
  }

  /** Names over the number of a blow, one line each */
  private tell(names: string[]) {
    const at = this.calm ? 0 : 455;
    for (const [index, name] of names.entries())
      this.number('opponent', name, GOLD, 30, at, 64 + 34 * index);
  }

  private number(who: Side, text: string, color: string, size: number, at: number, above = 0) {
    const { x, top } = this.anchors[who];
    const y = top - above;
    const steps: Keyframe[] = this.calm
      ? [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }]
      : [
          { transform: 'translate(0, 26px) scale(.5)', opacity: 0 },
          { transform: 'translate(0, -6px) scale(1.18)', opacity: 1, offset: 0.18 },
          { transform: 'translate(0, -14px) scale(1)', opacity: 1, offset: 0.7 },
          { transform: 'translate(0, -46px) scale(1)', opacity: 0 },
        ];
    this.draw(
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="Cinzel, serif" font-weight="600" font-size="${size}" fill="${color}" stroke="#120504" stroke-width="9" paint-order="stroke">${text}</text>`,
      at,
      steps,
      1150,
    );
  }

  private shake(at: number, power: number, duration = 360) {
    const steps = [0, 1, -1, 0.7, -0.6, 0.3, 0].map((share, index) => {
      const down = (index % 2 ? -0.5 : 0.5) * share * power;
      return { transform: `scale(1.03) translate(${share * power}px, ${down}px)` };
    });
    this.go(this.on.shake, steps, at, duration, { easing: 'linear' });
  }

  private flash(at: number, light: number) {
    const steps = [{ opacity: Math.min(light * 0.5, 0.3) }, { opacity: 0 }];
    this.go(this.on.flash, steps, at, 170);
  }

  private whiten(who: Element, at: number) {
    this.go(who, [{ filter: 'brightness(3.2) saturate(.2)' }, { filter: 'none' }], at, 220);
  }

  /** Adds a drawing for the time of its movement. Only called with the game's own numbers and colours */
  private draw(
    svg: string,
    at: number,
    steps: Keyframe[],
    duration: number,
    options: KeyframeAnimationOptions = {},
  ) {
    const group = document.createElementNS(SVG, 'g');
    group.innerHTML = svg;
    group.setAttribute('class', 'effect');
    this.on.effects.append(group);
    const animation = this.go(group, steps, at, duration, options);
    animation.addEventListener('finish', () => group.remove());
  }

  private go(
    element: Element,
    steps: Keyframe[],
    at: number,
    duration: number,
    options: KeyframeAnimationOptions = {},
  ) {
    return this.track(
      element.animate(steps, { delay: at, duration, easing: 'ease-out', ...options }),
    );
  }

  private track(animation: Animation) {
    this.running.add(animation);
    // A fallen fighter stays in the set, so that clearing the stage lifts them again
    animation.addEventListener('finish', () => {
      if (animation.effect?.getTiming().fill !== 'forwards') this.running.delete(animation);
    });
    if (this.paused) animation.pause();
    return animation;
  }
}
