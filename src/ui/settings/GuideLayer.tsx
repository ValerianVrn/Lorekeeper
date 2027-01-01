import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { Icon, OBJECTS, PauseIcon, StarGem } from '../../art/icons.tsx';
import { greece, ui } from '../../content.ts';
import { openConstellations, worldOf } from '../../game.ts';
import { RARITIES } from '../../rules/constants.ts';
import { useGame } from '../game.tsx';
import { Laurels } from '../Laurels.tsx';
import { Layer } from '../Layer.tsx';
import { PowerSteps } from '../power/PowerSteps.tsx';
import { abilityText } from '../stars/abilities.ts';
import { LittleConstellation } from '../stars/Little.tsx';
import { type Entry, GUIDE, GUIDE_TABS, type GuideTab } from './guide.ts';
import './settings.css';

/** Every stat, action and icon of the game, in one line each */
export function GuideLayer({ tab: first, onClose }: { tab: GuideTab; onClose: () => void }) {
  const [tab, setTab] = useState(first);
  const { save } = useGame();
  const { items, techniques } = worldOf(save, greece);
  const open = openConstellations(save, greece);
  return (
    <Layer title={ui('guide.title')} onClose={onClose}>
      <nav class="tabs">
        {GUIDE_TABS.map((each) => (
          <button
            key={each}
            type="button"
            aria-current={each === tab ? 'page' : undefined}
            onClick={() => setTab(each)}
          >
            {ui(`guide.${each}.tab`)}
          </button>
        ))}
      </nav>
      <dl class="talk guide">
        {GUIDE[tab].map((entry) => {
          const item = entry.object && greece.items[entry.object];
          // An item not won yet stays a surprise
          if (item && !items.includes(entry.id)) return null;
          if (entry.technique && !techniques.learned.some((id) => id === entry.id)) return null;
          if (entry.ability && !open.some(({ ability }) => ability === entry.ability)) return null;
          const [name, text] = words(tab, entry);
          return (
            <div key={entry.id}>
              <dt>
                <span class={item ? `sign rarity ${item.rarity}` : 'sign'}>
                  <Sign {...entry} />
                </span>
                {name}
              </dt>
              <dd>{entry.hero ? <PowerSteps hero={entry.id} /> : text}</dd>
            </div>
          );
        })}
      </dl>
    </Layer>
  );
}

function words(tab: GuideTab, { id, object, hero, technique, ability }: Entry): [string, string] {
  if (ability) return [abilityText(ability, 'ability'), abilityText(ability, 'effect')];
  if (technique)
    return [greece.text(`techniques.${id}.name`), greece.text(`techniques.${id}.effect`)];
  if (hero)
    return [`${greece.text(`heroes.${id}.name`)} : ${greece.text(`heroes.${id}.ability`)}`, ''];
  if (object && greece.items[object]) {
    const { stat = 'health', effect } = greece.items[object] ?? {};
    const does = effect ? ui(`setup.item-effect.${effect}`) : ui(`stats.${stat}`);
    return [greece.text(`items.${id}.name`), does];
  }
  if (object) return [greece.text(`aids.${object}.name`), greece.text(`aids.${object}.effect`)];
  return [ui(`guide.${tab}.${id}.name`), ui(`guide.${tab}.${id}.text`)];
}

const SHAPES: Record<NonNullable<Entry['shape']>, () => ComponentChildren> = {
  star: () => <StarGem />,
  constellation: () => <LittleConstellation of={greece.constellations[0]} />,
  power: () => <i class="sample power-sample" />,
  health: () => (
    <span class="life-sample">
      <i class="sample" />
      <i />
      <i />
    </span>
  ),
  energy: () => <i class="sample energy-sample" />,
  words: () => '« »',
  laurels: () => <Laurels difficulty="medium" silent />,
  pause: () => <PauseIcon />,
  rarities: () => RARITIES.map((rarity) => <i key={rarity} class={`frame rarity ${rarity}`} />),
};

function Sign({ icon, object, shape }: Entry) {
  if (shape) return <>{SHAPES[shape]()}</>;
  if (icon) return <Icon name={icon} />;
  const Shape = OBJECTS[object ?? 'ambrosia'];
  return <Shape />;
}
