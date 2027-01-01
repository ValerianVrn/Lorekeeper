import type { ComponentChildren, Ref } from 'preact';
import type { Duel } from '../../content/schema.ts';
import { HEAD } from '../art/figure.ts';
import { Icon } from '../art/icons.tsx';
import { FIGURES } from '../art/registry.tsx';
import { greece, type LoadedEpisode } from '../content.ts';
import './face-to-face.css';
import { useWide } from './use.ts';

interface Props {
  episode: LoadedEpisode;
  duel: Duel;
  title: Ref<HTMLHeadingElement>;
  /** The button that begins the duel */
  children: ComponentChildren;
}

/** A duel, never announced like a place: the screen is cut in two, the hero above, the opponent below */
export function FaceToFace({ episode, duel, title, children }: Props) {
  const [hero, opponent] = [
    greece.text(`heroes.${episode.hero}.name`),
    greece.text(`opponents.${duel.opponent}.name`),
  ];
  return (
    <>
      <h2 id="curtain-name" class="hidden" ref={title} tabIndex={-1}>
        {hero}, {opponent}
      </h2>
      <div class="half hero-half">
        <p class="fighter-name" aria-hidden="true">
          {hero}
        </p>
        <Fighter id={episode.hero} />
      </div>
      <div class="half opponent-half">
        <Fighter id={duel.opponent} />
        <div class="versus-low">
          <p class="fighter-name" aria-hidden="true">
            {opponent}
          </p>
          <p>{episode.text(`${duel.id}.announce`)}</p>
          {duel.goal === 'reach' && (
            <p class="aim">
              <Icon name="steps" />
              {episode.text(`${duel.id}.goal`)}
            </p>
          )}
          {children}
        </div>
      </div>
      <svg class="cut" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={useWide() ? 'M36 100L64 0' : 'M0 54L100 38'} vector-effect="non-scaling-stroke" />
      </svg>
    </>
  );
}

/** The whole head always fits its room; the body goes on below, up to the edge of its half */
function Fighter({ id }: { id: string }) {
  const Figure = FIGURES[id];
  const { x, y, width, height } = HEAD;
  return (
    <svg
      class="fighter-side"
      viewBox={`${x} ${y} ${width} ${height}`}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      {Figure && <Figure expression="determined" />}
    </svg>
  );
}
