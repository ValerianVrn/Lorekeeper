import { useState } from 'preact/hooks';
import { HEAD } from '../../art/figure.ts';
import { Icon, OBJECTS, type ObjectId, StarGem } from '../../art/icons.tsx';
import { FIGURES, PLACES } from '../../art/registry.tsx';
import type { Preparation } from '../../battle.ts';
import { greece, type LoadedBattle, ui } from '../../content.ts';
import { levelOf, winsOf, worldOf } from '../../game.ts';
import {
  DIFFICULTIES,
  type Difficulty,
  STATS,
  type Stat,
  type Stats,
} from '../../rules/constants.ts';
import { isOpen } from '../../rules/progress.ts';
import { litPoints } from '../../rules/stars.ts';
import {
  fullGauge,
  power,
  recommendedPower,
  type StatParts,
  statParts,
} from '../../rules/stats.ts';
import { thousands } from '../../texts.ts';
import { useGame } from '../game.tsx';
import { Laurels } from '../Laurels.tsx';
import { PowerPage } from '../power/PowerPage.tsx';
import { PowerSteps } from '../power/PowerSteps.tsx';
import { MapButton } from '../stars/MapButton.tsx';
import { CollectionButton, LayerButton } from '../Tools.tsx';
import { useTitleFocus } from '../use.ts';
import { Slots } from './Slots.tsx';
import './setup.css';

interface Props {
  episode: LoadedBattle;
  preparation: Preparation;
  onChange: (preparation: Preparation) => void;
  /** After a defeat in Easy: the difficulty and its level stay, and the duel starts again */
  runLevel?: number | undefined;
  onBack: () => void;
  onCollection: () => void;
  /** Left out before the first finished tale, and during a run, which keeps its stars */
  onMap?: (() => void) | undefined;
  /** What the hero had before the map was opened: what has grown shines once */
  before?: Stats | undefined;
  onBegin: () => void;
}

export function SetupScreen(props: Props) {
  const { episode, preparation, onChange, runLevel, before } = props;
  const { onBack, onCollection, onMap, onBegin } = props;
  const { level, items, difficulty } = preparation;
  const title = useTitleFocus();
  const { save } = useGame();
  const wins = winsOf(save, episode.id);
  const resuming = runLevel !== undefined;
  const levelAt = (each: Difficulty) =>
    each === difficulty && resuming ? runLevel : levelOf(save, greece, episode.id, each);
  const [explaining, explain] = useState(false);
  const [reading, read] = useState(false);

  const hero = `heroes.${episode.hero}`;
  const ability = greece.text(`${hero}.ability`);
  const profile = greece.heroes[episode.hero]?.profile ?? 'balanced';
  const worn = items.flatMap((id) => greece.items[id] ?? []);
  const parts = (stat: Stat, stats = preparation.stats) =>
    statParts(profile, level, stats, worn, stat);
  const wornOn = (stat: Stat) => items.filter((id) => greece.items[id]?.stat === stat);
  const lit = litPoints(greece.constellations, worldOf(save, greece).stars);

  const full = fullGauge(level);
  const share = (value: number, of: number) => `${Math.min(100, (100 * value) / of)}%`;

  return (
    <main class="setup">
      <header class="setup-tools">
        <button type="button" class="pill" onClick={onBack}>
          {ui('setup.back')}
        </button>
        {onMap && <MapButton mythology={greece} onOpen={onMap} />}
        <CollectionButton onOpen={onCollection} />
        <LayerButton layer="guide" />
      </header>

      <div class="setup-hero">
        <Backdrop hero={episode.hero} />
        <div class="setup-name">
          <h1 ref={title} tabIndex={-1}>
            {greece.text(`${hero}.name`)}
          </h1>
          <button type="button" class="setup-power" onClick={() => read(true)}>
            <b>
              <span class="hidden">{ui('power.name')}</span> {ability}
              <Icon name="right" />
            </b>
            <PowerSteps hero={episode.hero} />
          </button>
        </div>
      </div>

      <section class="setup-stats">
        <button
          type="button"
          class="explain"
          aria-label={ui('setup.explain')}
          aria-expanded={explaining}
          onClick={() => explain(!explaining)}
        >
          <span class="info">i</span>
        </button>
        <dl class="six">
          {STATS.map((stat) => {
            const { stars, items: added, total } = parts(stat);
            const grown = before && preparation.stats[stat] > before[stat];
            const last = grown ? parts(stat, before) : undefined;
            return (
              <div key={stat} class={grown ? 'grown' : ''}>
                <dt>
                  <Icon name={stat} />
                  {ui(`stats.${stat}`)}
                  {added > 0 && <small> +{added}</small>}
                </dt>
                <dd>
                  <output>{total}</output>
                  <span class="gauge" aria-hidden="true">
                    <span
                      class="filled"
                      style={{
                        width: share(total, full),
                        '--last': last && share(last.total, full),
                      }}
                    >
                      <i class="own" />
                      {stars > 0 && (
                        <i
                          class="lit"
                          style={{
                            width: share(stars, total),
                            '--last': last && share(last.stars, last.total),
                          }}
                        />
                      )}
                      {added > 0 && <i class="added" style={{ width: share(added, total) }} />}
                    </span>
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
        {explaining && (
          <dl class="stat-help">
            {STATS.map((stat) => (
              <div key={stat}>
                <dt>
                  <Icon name={stat} />
                  {ui(`stats.${stat}`)}
                </dt>
                <dd class="amounts">
                  <Amounts hero={episode.hero} of={parts(stat)} items={wornOn(stat)} />
                </dd>
                <dd>{ui(`setup.help.${stat}`, { ability })}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <Slots episode={episode} preparation={preparation} onChange={onChange} />

      <div class="setup-low">
        <p class="setup-mine">
          <small>{ui('setup.power')}</small>{' '}
          <b>{thousands(Math.round(power(profile, level, lit, worn)))}</b>
        </p>
        <fieldset class="difficulties" disabled={resuming}>
          <legend>{ui('setup.recommended')}</legend>
          <div>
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
          </div>
        </fieldset>
        <div class="setup-begin">
          <button type="button" class="choice main" onClick={onBegin}>
            {ui(resuming ? 'setup.resume' : 'setup.begin')}
          </button>
        </div>
      </div>
      {reading && <PowerPage hero={episode.hero} onClose={() => read(false)} />}
    </main>
  );
}

interface AmountsProps {
  hero: string;
  of: StatParts;
  /** Those that add to this stat */
  items: readonly string[];
}

/** What makes a stat, each part with its picture and the colour it has in the gauge. Nothing for what adds nothing */
function Amounts({ hero, of: { hero: own, stars, items: added }, items }: AmountsProps) {
  const Hero = FIGURES[hero];
  return (
    <>
      <span class="own">
        <svg
          class="face"
          viewBox={`${HEAD.x} ${HEAD.y} ${HEAD.width} ${HEAD.height}`}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {Hero && <Hero expression="determined" />}
        </svg>
        {greece.text(`heroes.${hero}.name`)} <b>{own}</b>
      </span>{' '}
      {stars > 0 && (
        <span class="lit">
          <StarGem />
          <span class="hidden">{greece.text('map')}</span> <b>+{stars}</b>
        </span>
      )}{' '}
      {added > 0 && (
        <span class="added">
          {items.map((id) => {
            const Shape = OBJECTS[id as ObjectId];
            return <Shape key={id} />;
          })}
          <span class="hidden">{ui('collection.items')}</span> <b>+{added}</b>
        </span>
      )}
    </>
  );
}

/** The hero in front of the place, whole head and shoulders, whatever the size of the screen */
function Backdrop({ hero }: { hero: string }) {
  const Place = PLACES.palace;
  const Hero = FIGURES[hero];
  return (
    <div class="setup-back">
      <svg viewBox="60 40 640 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {Place && <Place />}
      </svg>
      <svg
        class="setup-figure"
        viewBox="30 40 260 300"
        preserveAspectRatio="xMaxYMax meet"
        aria-hidden="true"
      >
        {Hero && <Hero expression="determined" />}
      </svg>
    </div>
  );
}
