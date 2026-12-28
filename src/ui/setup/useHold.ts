import { useEffect, useRef } from 'preact/hooks';

const HOLD = 350;
const REPEAT = 70;

/** A press does something once; holding does it again and again. The keyboard already repeats by itself */
export function useHold(action: () => void) {
  const latest = useRef(action);
  latest.current = action;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** The click that ends a hold does nothing more */
  const held = useRef(false);

  const stop = () => clearTimeout(timer.current);
  useEffect(() => stop, []);
  const repeat = () => {
    held.current = true;
    latest.current();
    timer.current = setTimeout(repeat, REPEAT);
  };
  return {
    onPointerDown: (event: PointerEvent) => {
      stop();
      held.current = false;
      if (event.button === 0) timer.current = setTimeout(repeat, HOLD);
    },
    onPointerUp: stop,
    onPointerLeave: stop,
    onPointerCancel: stop,
    // A long press on a phone would open a menu
    onContextMenu: (event: Event) => event.preventDefault(),
    onClick: () => {
      if (!held.current) latest.current();
      held.current = false;
    },
  };
}
