import { useId, useLayoutEffect, useRef } from 'preact/hooks';
import { FIGURES, PLACES } from '../../art/registry.tsx';
import { greece, ui } from '../../content.ts';
import { PowerSteps } from './PowerSteps.tsx';

/** Why this hero has this power, when to use it and what it does. A whole screen, over the one being played */
export function PowerPage({ hero, onClose }: { hero: string; onClose: () => void }) {
  const page = useRef<HTMLDialogElement>(null);
  const id = useId();
  // Before anything under it can be pressed
  useLayoutEffect(() => page.current?.showModal(), []);
  const text = (key: string) => greece.text(`heroes.${hero}.${key}`);
  const Place = PLACES[greece.heroes[hero]?.power.place ?? ''];
  const Hero = FIGURES[hero];
  return (
    <dialog ref={page} class="power-page" aria-labelledby={id} onClose={onClose}>
      <div class="power-picture">
        <svg viewBox="60 40 560 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {Place && <Place />}
        </svg>
        <svg viewBox="0 30 320 340" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          {Hero && <Hero expression="determined" />}
        </svg>
      </div>
      <div class="power-words">
        <h1 id={id}>
          <small>{text('power.title')}</small> <span>{text('ability')}</span>
        </h1>
        <p>{text('power.why')}</p>
        <PowerSteps hero={hero} />
        <button type="button" class="button main" onClick={() => page.current?.close()}>
          {ui('power.understood')}
        </button>
      </div>
    </dialog>
  );
}
