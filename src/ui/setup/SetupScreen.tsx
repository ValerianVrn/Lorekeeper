import { useState } from 'preact/hooks';
import { Icon } from '../../art/icons.tsx';
import { FIGURES, PLACES } from '../../art/registry.tsx';
import type { Preparation } from '../../battle.ts';
import { greece, type LoadedBattle, ui } from '../../content.ts';
import { levelOf, winsOf } from '../../game.ts';
import { DIFFICULTIES, type Difficulty, STATS, type Stat } from '../../rules/constants.ts';
import { isOpen } from '../../rules/progress.ts';
import {
  canAddPoint,
  heroStats,
  mostPoints,
  placedPoints,
  pointsAt,
  power,
  reachablePoints,
  recommendedPower,
  type StatItem,
} from '../../rules/stats.ts';
import { thousands } from '../../texts.ts';
import { useGame } from '../game.tsx';
import { Laurels } from '../Laurels.tsx';
import { PowerPage } from '../power/PowerPage.tsx';
import { PowerSteps } from '../power/PowerSteps.tsx';
import { CollectionButton, LayerButton } from '../Tools.tsx';
import { useTitleFocus } from '../use.ts';
import { statGains } from './gains.ts';
import { Slots } from './Slots.tsx';
import { StatTile } from './StatTile.tsx';
import { UnusedSheet } from './UnusedSheet.tsx';
import './setup.css';

interface Props {
  episode: LoadedBattle;
  preparation: Preparation;
  onChange: (preparation: Preparation) => void;
  /** After a defeat in Easy: the difficulty and its level stay, and the duel starts again */
  runLevel?: number | undefined;
  onBack: () => void;
  onCollection: () => void;
  onBegin: () => void;
}

export function SetupScreen(props: Props) {
  const { episode, preparation, onChange, runLevel, onBack, onCollection, onBegin } = props;
  const { level, points, items, difficulty } = preparation;
  const title = useTitleFocus();
  const { save } = useGame();
  const wins = winsOf(save, episode.id);
  const resuming = runLevel !== undefined;
  const levelAt = (each: Difficulty) =>
    each === difficulty && resuming ? runLevel : levelOf(save, episode.id, each);
  const [explaining, explain] = useState(false);
  const [warning, warn] = useState(false);
  const [reading, read] = useState(false);

  const hero = `heroes.${episode.hero}`;
  const ability = greece.text(`${hero}.ability`);
  const profile = greece.heroes[episode.hero]?.profile ?? 'balanced';
  const worn = items.flatMap((id): StatItem[] => {
    const item = greece.items[id];
    return item ? [item] : [];
  });
  const stats = heroStats(profile, level, points, worn);
  const left = pointsAt(level) - placedPoints(points);
  const [duel] = episode.duels;
  const place = (stat: Stat, wanted: number) => {
    const placed = Math.max(0, Math.min(wanted, reachablePoints(level, points, stat)));
    if (placed !== (points[stat] ?? 0))
      onChange({ ...preparation, points: { ...points, [stat]: placed } });
  };

  return (
    <main class="setup">
      <header class="banner">
        <Banner hero={episode.hero} />
        <div class="banner-text">
          <h1 ref={title} tabIndex={-1}>
            {greece.text(`${hero}.name`)}
          </h1>
          <button type="button" class="banner-power" onClick={() => read(true)}>
            <b>
              <span class="hidden">{ui('power.name')}</span> {ability}
              <Icon name="right" />
            </b>
            <PowerSteps hero={episode.hero} />
          </button>
        </div>
        <div class="banner-tools">
          <button type="button" class="pill" onClick={onBack}>
            {ui('setup.back')}
          </button>
          <CollectionButton onOpen={onCollection} />
          <LayerButton layer="guide" />
        </div>
      </header>

      <section class="setup-points" aria-labelledby="points-title">
        <div class="points">
          <h2 id="points-title">{ui('setup.points')}</h2>
          <span class={left ? 'gem' : 'gem used'} />
          <span class="points-left" aria-hidden="true">
            {left}
          </span>
          <span class="hidden" role="status">
            {ui('setup.points-left', { points: left })}
          </span>
          <button
            type="button"
            class="round"
            aria-label={ui('setup.explain')}
            aria-expanded={explaining}
            onClick={() => explain(!explaining)}
          >
            <span class="info">i</span>
          </button>
          {left === pointsAt(level) && <span class="points-tip">{ui('setup.slide')}</span>}
          <button
            type="button"
            class="round undo"
            aria-label={ui('setup.undo')}
            title={ui('setup.undo')}
            aria-disabled={left === pointsAt(level)}
            onClick={() => onChange({ ...preparation, points: {} })}
          >
            <Icon name="undo" />
          </button>
        </div>
        {explaining && (
          <dl class="stat-help">
            {STATS.map((stat) => (
              <div key={stat}>
                <dt>
                  <Icon name={stat} />
                  {ui(`stats.${stat}`)}
                </dt>
                <dd>{ui(`setup.help.${stat}`, { ability })}</dd>
              </div>
            ))}
          </dl>
        )}
        <ul class="tiles">
          {STATS.map((stat) => (
            <StatTile
              key={stat}
              stat={stat}
              value={stats[stat]}
              placed={points[stat] ?? 0}
              most={mostPoints(level, stat)}
              canAdd={canAddPoint(level, points, stat)}
              gains={duel ? statGains(episode, duel, preparation, stat) : { points: 0, items: 0 }}
              effect={ui(`setup.effect.${stat}`, { ability })}
              onPlace={(wanted) => place(stat, wanted)}
            />
          ))}
        </ul>
      </section>

      <div class="setup-gear">
        <Slots episode={episode} preparation={preparation} onChange={onChange} />
        <fieldset class="difficulties" disabled={resuming}>
          <legend class="hidden">{ui('setup.recommended')}</legend>
          {DIFFICULTIES.map((each, index) => {
            const open = isOpen(wins, each);
            return (
              <button
                key={each}
                type="button"
                class={`difficulty ${each}`}
                aria-pressed={each === difficulty}
                disabled={!open}
                onClick={() => onChange({ ...preparation, difficulty: each })}
              >
                <Laurels difficulty={each} />
                {open ? (
                  <small>{thousands(recommendedPower(levelAt(each)))}</small>
                ) : (
                  <small class="shut">
                    <Icon name="lock" />
                    {ui('setup.after', {
                      difficulty: ui(`difficulty.${DIFFICULTIES[index - 1] ?? each}`),
                    })}
                  </small>
                )}
              </button>
            );
          })}
        </fieldset>
      </div>

      <div class="setup-begin">
        <button type="button" class="choice main" onClick={() => (left ? warn(true) : onBegin())}>
          {resuming
            ? ui('setup.resume')
            : ui('setup.begin', { power: thousands(power(profile, level, points, worn)) })}
        </button>
      </div>
      {reading && <PowerPage hero={episode.hero} onClose={() => read(false)} />}
      {warning && <UnusedSheet points={left} onStay={() => warn(false)} onBegin={onBegin} />}
    </main>
  );
}

/** The hero stands in front of the place, whole head and shoulders, whatever the size of the screen */
function Banner({ hero }: { hero: string }) {
  const Place = PLACES.palace;
  const Hero = FIGURES[hero];
  return (
    <>
      <svg viewBox="60 40 640 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Place && <Place />}
      </svg>
      <svg
        class="banner-hero"
        viewBox="30 56 260 274"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        {Hero && <Hero expression="determined" />}
      </svg>
    </>
  );
}
