import { useState } from 'preact/hooks';
import { Icon } from '../../art/icons.tsx';
import { FIGURES, PLACES } from '../../art/registry.tsx';
import type { Preparation } from '../../battle.ts';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
import { DIFFICULTIES, POINT_VALUE, SLOT_LEVELS, STATS, type Stat } from '../../rules/constants.ts';
import {
  canAddPoint,
  itemBonus,
  mostPoints,
  placedPoints,
  pointsAt,
  power,
  profileStat,
  recommendedLevel,
  recommendedPower,
  type StatItem,
  taleLevel,
} from '../../rules/stats.ts';
import { thousands } from '../../texts.ts';
import { Laurels } from '../Laurels.tsx';
import { useTitleFocus, useWide } from '../use.ts';
import { statHelp } from './help.ts';
import './setup.css';

interface Props {
  episode: LoadedEpisode;
  preparation: Preparation;
  onChange: (preparation: Preparation) => void;
  /** After a defeat in Easy: the difficulty stays, and the duel starts again */
  resuming?: boolean;
  onBack: () => void;
  onBegin: () => void;
}

export function SetupScreen(props: Props) {
  const { episode, preparation, onChange, resuming = false, onBack, onBegin } = props;
  const { level, points, items, difficulty } = preparation;
  const title = useTitleFocus();
  const [explained, explain] = useState<Stat>();

  const hero = `heroes.${episode.hero}`;
  const profile = greece.heroes[episode.hero]?.profile ?? 'balanced';
  const worn = items.flatMap((id): StatItem[] => {
    const item = greece.items[id];
    return item ? [item] : [];
  });
  const left = pointsAt(level) - placedPoints(points);
  const tale = taleLevel(episode.episodesBefore);
  // Bars share one scale, wide enough for the highest value a stat can reach
  const full = Math.max(
    ...STATS.map(
      (stat) =>
        profileStat(profile, level, stat) +
        mostPoints(level, stat) * POINT_VALUE[stat] +
        itemBonus(level, stat, worn),
    ),
  );
  const place = (stat: Stat, change: number) =>
    onChange({ ...preparation, points: { ...points, [stat]: (points[stat] ?? 0) + change } });

  return (
    <main class="column setup">
      <header class="banner">
        <Banner hero={episode.hero} />
        <div class="banner-text">
          <h1 ref={title} tabIndex={-1}>
            {greece.text(`${hero}.name`)}
          </h1>
          <p class="ability">{greece.text(`${hero}.ability`)}</p>
          <p class="muted">{greece.text(`${hero}.ability-effect`)}</p>
        </div>
        <button type="button" class="pill" onClick={onBack}>
          {ui('setup.back')}
        </button>
      </header>

      <div class="setup-body">
        <div class="points">
          <h2>{ui('setup.points')}</h2>
          <span class={left ? 'orb' : 'orb used'} aria-hidden="true">
            {left}
          </span>
          <span class="hidden" role="status">
            {ui('setup.points-left', { points: left })}
          </span>
          <button
            type="button"
            class="round"
            aria-label={ui('setup.undo')}
            title={ui('setup.undo')}
            aria-disabled={left === pointsAt(level)}
            onClick={() => onChange({ ...preparation, points: {} })}
          >
            <Icon name="undo" />
          </button>
        </div>

        {STATS.map((stat) => {
          const start = profileStat(profile, level, stat);
          const placed = (points[stat] ?? 0) * POINT_VALUE[stat];
          const bonus = itemBonus(level, stat, worn);
          const name = ui(`stats.${stat}`);
          const duel = episode.duels[0];
          const help = explained === stat && duel && statHelp(episode, duel, preparation, stat);
          const canAdd = canAddPoint(level, points, stat);
          const share = (value: number) => ({ width: `${(100 * value) / full}%` });
          return (
            <div key={stat}>
              <div class="stat">
                <button
                  type="button"
                  class="stat-name"
                  aria-expanded={explained === stat}
                  title={ui('setup.explain', { stat: name })}
                  onClick={() => explain(explained === stat ? undefined : stat)}
                >
                  <Icon name={stat} />
                  {name}
                </button>
                <span class="stat-bar" aria-hidden="true">
                  <i style={share(start)} />
                  <i class="from-points" style={share(placed)} />
                  <i class="from-items" style={share(bonus)} />
                </span>
                <button
                  type="button"
                  class="step"
                  aria-label={ui('setup.remove', { stat: name })}
                  aria-disabled={!points[stat]}
                  onClick={() => points[stat] && place(stat, -1)}
                >
                  <span>−</span>
                </button>
                <output class={placed ? 'from-points' : bonus ? 'from-items' : ''}>
                  {start + placed + bonus}
                </output>
                <button
                  type="button"
                  class="step plus"
                  aria-label={ui('setup.add', { stat: name })}
                  aria-disabled={!canAdd}
                  onClick={() => canAdd && place(stat, 1)}
                >
                  <span>+</span>
                </button>
              </div>
              {help && (
                <p class="stat-help" role="status">
                  <b>{help.now}</b> {help.more}
                </p>
              )}
            </div>
          );
        })}

        <ul class="slots">
          {SLOT_LEVELS.map((from, index) => (
            <Slot key={from} from={from} level={level} id={items[index]} />
          ))}
        </ul>

        <fieldset class="difficulties" disabled={resuming}>
          <legend class="hidden">{ui('setup.recommended')}</legend>
          {DIFFICULTIES.map((each) => (
            <button
              key={each}
              type="button"
              class={`difficulty ${each}`}
              aria-pressed={each === difficulty}
              onClick={() => onChange({ ...preparation, difficulty: each })}
            >
              <Laurels difficulty={each} />
              <small>{thousands(recommendedPower(recommendedLevel(tale, each)))}</small>
            </button>
          ))}
        </fieldset>
      </div>

      <div class="setup-begin">
        <button type="button" class="choice main" onClick={onBegin}>
          {resuming
            ? ui('setup.resume')
            : ui('setup.begin', { power: thousands(power(profile, level, points, worn)) })}
        </button>
      </div>
    </main>
  );
}

function Banner({ hero }: { hero: string }) {
  const Place = PLACES.palace;
  const Hero = FIGURES[hero];
  return (
    <svg
      viewBox="-40 150 640 262"
      preserveAspectRatio={useWide() ? 'xMaxYMid meet' : 'xMidYMid slice'}
      aria-hidden="true"
    >
      {Place && <Place />}
      <g transform="translate(250 160)">{Hero && <Hero expression="determined" />}</g>
    </svg>
  );
}

function Slot({ from, level, id }: { from: number; level: number; id: string | undefined }) {
  const item = id ? greece.items[id] : undefined;
  if (level < from) return <li class="slot locked">{ui('setup.slot-locked', { level: from })}</li>;
  if (!id || !item) return <li class="slot">{ui('setup.slot-empty')}</li>;
  const stat = ui(`stats.${item.stat}`);
  return (
    <li class={`slot worn ${item.rarity}`}>
      {greece.text(`items.${id}.short`)}
      <small>{ui('setup.bonus', { stat, value: itemBonus(level, item.stat, [item]) })}</small>
    </li>
  );
}
