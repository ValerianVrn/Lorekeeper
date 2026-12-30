// The waits and fades of the story. A tap ends them all; with reduced motion there are none.
import { useEffect, useRef } from 'preact/hooks';
import { isCalm } from './use.ts';

export class Flow {
  private readonly running = new Set<Animation>();
  private skipped = false;
  private held = false;

  /** A new movement: a tap on the one before no longer counts */
  begin() {
    this.skipped = false;
  }

  /** Ends what runs, and whatever follows until the next movement */
  skip() {
    this.skipped = true;
    for (const animation of this.running) animation.finish();
  }

  /** The game is paused, or resumes */
  hold(held: boolean) {
    this.held = held;
    for (const animation of this.running) {
      if (held) animation.pause();
      else if (animation.playState === 'paused') animation.play();
    }
  }

  /** Never ends once the flow is stopped */
  play(
    element: Element,
    steps: Keyframe[],
    duration: number,
    options: KeyframeAnimationOptions = {},
  ): Promise<void> {
    if (isCalm()) return Promise.resolve();
    return this.run(element, steps, duration, options);
  }

  /** `always`: with reduced motion too, for something to read */
  wait(element: Element, duration: number, always = false): Promise<void> {
    return always ? this.run(element, [], duration) : this.play(element, [], duration);
  }

  stop() {
    for (const animation of this.running) animation.cancel();
    this.running.clear();
  }

  private run(
    element: Element,
    steps: Keyframe[],
    duration: number,
    options: KeyframeAnimationOptions = {},
  ): Promise<void> {
    return new Promise((resolve) => {
      const animation = element.animate(steps, {
        duration,
        easing: 'ease-out',
        fill: 'backwards',
        ...options,
      });
      this.running.add(animation);
      animation.addEventListener('finish', () => {
        this.running.delete(animation);
        resolve();
      });
      if (this.skipped) animation.finish();
      else if (this.held) animation.pause();
    });
  }
}

export const FADE_IN: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];
export const FADE_OUT: Keyframe[] = [{ opacity: 1 }, { opacity: 0 }];

/** The flow of one screen, stopped with it */
export function useFlow(): Flow {
  const flow = useRef<Flow>(null);
  flow.current ??= new Flow();
  useEffect(() => () => flow.current?.stop(), []);
  return flow.current;
}

/** A tap anywhere but on a button, or the same with the keyboard, while something can be skipped */
export function useTap(active: boolean, onTap: () => void) {
  const action = useRef(onTap);
  action.current = onTap;
  useEffect(() => {
    if (!active) return;
    const onButton = ({ target }: Event) =>
      target instanceof Element && target.closest('button, .sheet, .layer');
    const click = (event: Event) => {
      if (!onButton(event)) action.current();
    };
    const press = (event: KeyboardEvent) => {
      if (onButton(event) || !['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      action.current();
    };
    document.addEventListener('click', click);
    document.addEventListener('keydown', press);
    return () => {
      document.removeEventListener('click', click);
      document.removeEventListener('keydown', press);
    };
  }, [active]);
}
