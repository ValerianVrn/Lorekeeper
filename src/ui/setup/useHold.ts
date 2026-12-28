import { useEffect, useRef } from 'preact/hooks';

const HOLD = 350;
const REPEAT = 70;
/** Pixels before a press becomes a slide */
const SLIDE = 10;

interface Slide {
  /** Where the slide starts from */
  from: number;
  /** What sliding over the whole width adds */
  most: number;
  onSlide: (value: number) => void;
}

/**
 * A press does something once; holding does it again and again; sliding sideways sets a value.
 * The keyboard already repeats by itself
 */
export function useHold(action: () => void, slide?: Slide) {
  const latest = useRef({ action, slide });
  latest.current = { action, slide };
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** The click that ends a hold or a slide does nothing more */
  const held = useRef(false);
  const press = useRef<{ x: number; from: number; sliding: boolean }>(undefined);

  const stop = () => clearTimeout(timer.current);
  const end = () => {
    stop();
    press.current = undefined;
  };
  useEffect(() => stop, []);
  const repeat = () => {
    held.current = true;
    latest.current.action();
    timer.current = setTimeout(repeat, REPEAT);
  };
  return {
    onPointerDown: (event: PointerEvent) => {
      end();
      held.current = false;
      if (event.button !== 0) return;
      press.current = { x: event.clientX, from: latest.current.slide?.from ?? 0, sliding: false };
      timer.current = setTimeout(repeat, HOLD);
    },
    onPointerMove: (event: PointerEvent) => {
      const { slide } = latest.current;
      const from = press.current;
      // Once a hold has begun, a trembling finger does not turn it into a slide
      if (!slide || !from || (held.current && !from.sliding)) return;
      const moved = event.clientX - from.x;
      const target = event.currentTarget as HTMLElement;
      if (!from.sliding) {
        if (Math.abs(moved) < SLIDE) return;
        stop();
        from.sliding = true;
        held.current = true;
        target.setPointerCapture(event.pointerId);
      }
      slide.onSlide(from.from + Math.round((slide.most * moved) / target.clientWidth));
    },
    onPointerUp: end,
    onPointerLeave: end,
    onPointerCancel: end,
    // A long press on a phone would open a menu
    onContextMenu: (event: Event) => event.preventDefault(),
    onClick: (event: MouseEvent) => {
      // A click from the keyboard has no count, and never ends a hold
      if (!held.current || event.detail === 0) latest.current.action();
      held.current = false;
    },
  };
}
