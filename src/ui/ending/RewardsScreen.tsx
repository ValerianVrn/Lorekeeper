import { useEffect, useState } from 'preact/hooks';
import { Icon, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { allCards } from '../../cards.ts';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
import type { Rewards } from '../../game.ts';
import { levelCost } from '../../rules/progress.ts';
import { itemBonus } from '../../rules/stats.ts';
import { play } from '../../sound.ts';
import { thousands } from '../../texts.ts';
import { CardScreen } from '../collection/CardScreen.tsx';
import { useGame } from '../game.tsx';
import { Laurels } from '../Laurels.tsx';
import { MythCard } from '../MythCard.tsx';
import { useTitleFocus } from '../use.ts';
import { Gifts } from './Gifts.tsx';
import './rewards.css';

interface Props {
  episode: LoadedEpisode;
  rewards: Rewards;
  onContinue: () => void;
}

/** Everything that was won, as pictures. It is already saved */
export function RewardsScreen({ episode, rewards, onContinue }: Props) {
  const title = useTitleFocus();
  const { save } = useGame();
  useEffect(() => play('reward', 300), []);
  const [gifts] = useState(save.gifts);
  const [reading, read] = useState<string>();
  const card = allCards(greece).find(({ id }) => id === reading);
  const { before, after, stats, points, cards, item, opened } = rewards;
  const grown = after.level > before.level;
  const filled = (100 * after.xp) / levelCost(after.level);
  if (card)
    return <CardScreen card={card} back={ui('collection.back')} onBack={() => read(undefined)} />;
  return (
    <main class="rewards">
      <h1 ref={title} tabIndex={-1}>
        {episode.text('title')}
      </h1>
      <Laurels difficulty={rewards.difficulty} />

      <div class="level">
        <span class="medal">
          <span class="hidden">{ui('level')} </span>
          {after.level}
        </span>
        <span class="level-bar">
          <i
            style={{
              width: `${filled}%`,
              '--from': grown ? 0 : before.xp / Math.max(1, after.xp),
            }}
          />
        </span>
        <b>{ui('rewards.xp', { xp: thousands(rewards.xp) })}</b>
      </div>

      {grown && (
        <ul class="grown" aria-label={ui('rewards.level', { level: after.level })}>
          {stats.map(({ stat, before: old, after: now }) => (
            <li key={stat}>
              <Icon name={stat} />
              <span class="hidden">{ui(`stats.${stat}`)}</span>+{now - old}
            </li>
          ))}
          <li class="grown-points">
            <span class="gem" />+{points}
            <span class="hidden"> {ui('rewards.points')}</span>
          </li>
        </ul>
      )}

      {cards.length > 0 && (
        <ul class="won-cards" aria-label={ui('rewards.cards')}>
          {cards.map((id) => (
            <li key={id}>
              <button type="button" class="card" onClick={() => read(id)}>
                <MythCard id={id} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {(item || opened) && (
        <ul class="won">
          {item && <WonItem id={item} />}
          {opened && (
            <li class={`won-tile ${opened}`}>
              <Laurels difficulty={opened} />
              <small>{ui('rewards.opened')}</small>
            </li>
          )}
        </ul>
      )}

      {gifts > 0 && <Gifts />}

      <div class="rewards-end">
        <button type="button" class="button main" onClick={onContinue}>
          {ui('scene.continue')}
        </button>
      </div>
    </main>
  );
}

function WonItem({ id }: { id: string }) {
  const { save } = useGame();
  const item = greece.items[id];
  if (!item) return null;
  const Shape = OBJECTS[id as ObjectId];
  const value = itemBonus(save.level, item.stat, [item]);
  return (
    <li class={`won-tile rarity ${item.rarity}`}>
      <Shape />
      <b>{greece.text(`items.${id}.name`)}</b>
      <span>
        {ui('setup.bonus', { stat: ui(`stats.${item.stat}`), value })} ·{' '}
        {ui(`rarity.${item.rarity}`)}
      </span>
      {item.effect && <small>{ui(`setup.item-effect.${item.effect}`)}</small>}
    </li>
  );
}
