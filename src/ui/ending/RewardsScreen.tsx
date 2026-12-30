import { useEffect, useRef, useState } from 'preact/hooks';
import { OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { allCards } from '../../cards.ts';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
import type { Rewards } from '../../game.ts';
import { levelCost, type Progress } from '../../rules/progress.ts';
import { itemBonus } from '../../rules/stats.ts';
import { play } from '../../sound.ts';
import { thousands } from '../../texts.ts';
import { CardScreen } from '../collection/CardScreen.tsx';
import { FADE_IN, useFlow, useTap } from '../flow.ts';
import { useGame } from '../game.tsx';
import { Laurels } from '../Laurels.tsx';
import { MythCard } from '../MythCard.tsx';
import { isCalm, useTitleFocus } from '../use.ts';
import { Gifts } from './Gifts.tsx';
import './rewards.css';

interface Props {
  episode: LoadedEpisode;
  rewards: Rewards;
  onContinue: () => void;
}

/** Milliseconds: to fill the bar, for a level to ring, between two stats, and between two cards */
const FILL = 2600;
const RING = 550;
const STAT = 130;
const CARD = 560;

const POP: Keyframe[] = [
  { opacity: 0, transform: 'scale(.6)' },
  { opacity: 1, transform: 'none' },
];

/** What is already there, in this order */
const TURNS = ['level', 'stats', 'cards', 'item', 'end'] as const;
type Turn = (typeof TURNS)[number];

/** The level and what it takes to fill it, from one level to the next */
function stretches(
  before: Progress,
  after: Progress,
): { level: number; from: number; to: number }[] {
  return Array.from({ length: after.level - before.level + 1 }, (_, index) => {
    const level = before.level + index;
    return {
      level,
      from: index === 0 ? before.xp : 0,
      to: level === after.level ? after.xp : levelCost(level),
    };
  });
}

/** Everything that was won, one thing after the other. It is already saved */
export function RewardsScreen({ episode, rewards, onContinue }: Props) {
  const title = useTitleFocus();
  const { save } = useGame();
  useEffect(() => play('reward', 300), []);
  const [gifts] = useState(save.gifts);
  const [reading, read] = useState<string>();
  const card = allCards(greece).find(({ id }) => id === reading);
  const { before, after, stats, points, cards, item, opened } = rewards;
  const grown = after.level > before.level;

  const flow = useFlow();
  const [turn, setTurn] = useState<Turn>(isCalm() ? 'end' : 'level');
  const [level, setLevel] = useState(turn === 'end' ? after.level : before.level);
  const [turned, turnCard] = useState(turn === 'end' ? cards.length : 0);
  const bar = useRef<HTMLElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const gained = useRef<HTMLElement>(null);
  const grownList = useRef<HTMLUListElement>(null);
  const cardList = useRef<HTMLUListElement>(null);
  const wonList = useRef<HTMLUListElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const has = (wanted: Turn) => TURNS.indexOf(turn) >= TURNS.indexOf(wanted);
  const seen = (wanted: Turn) => (has(wanted) ? '' : ' unseen');

  /** The numbers follow the bar */
  const tell = (now: Progress, xp: number) => {
    if (count.current)
      count.current.textContent = `${thousands(now.xp)} / ${thousands(levelCost(now.level))}`;
    if (gained.current) gained.current.textContent = ui('rewards.xp', { xp: thousands(xp) });
  };
  const fill = async () => {
    if (!bar.current) return;
    let earlier = 0;
    for (const { level: now, from, to } of stretches(before, after)) {
      if (now > before.level) {
        setLevel(now);
        tell({ level: now, xp: 0 }, earlier);
        bar.current.style.transform = 'scaleX(0)';
        await flow.wait(document.body, RING);
      }
      const share = (xp: number) => ({ transform: `scaleX(${xp / levelCost(now)})` });
      const element = bar.current;
      element.style.transform = share(to).transform;
      let filling = true;
      const follow = () => {
        if (!filling) return;
        const { a: part } = new DOMMatrix(getComputedStyle(element).transform);
        const xp = Math.round(part * levelCost(now));
        tell({ level: now, xp }, earlier + xp - from);
        requestAnimationFrame(follow);
      };
      follow();
      const time = (FILL * (to - from)) / rewards.xp;
      await flow.play(element, [share(from), share(to)], time, { easing: 'linear' });
      filling = false;
      earlier += to - from;
      tell({ level: now, xp: to }, earlier);
    }
  };
  /** What comes under the edge of a small screen is brought up, unless the player has skipped */
  const skipped = useRef(false);
  const reveal = (what: Element | null | undefined) => {
    if (!skipped.current) what?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  const showAll = async () => {
    await flow.wait(document.body, 500);
    await fill();
    await flow.wait(document.body, 300);
    setTurn('stats');
    await Promise.all(
      [...(grownList.current?.children ?? [])].map((stat, index) =>
        flow.play(stat, POP, 300, { delay: STAT * index }),
      ),
    );
    setTurn('cards');
    for (const [index] of cards.entries()) {
      turnCard(index + 1);
      reveal(cardList.current?.children[index]);
      await flow.wait(document.body, CARD);
    }
    setTurn('item');
    reveal(wonList.current);
    if (wonList.current) await flow.play(wonList.current, POP, 500);
    setTurn('end');
    if (end.current) flow.play(end.current, FADE_IN, 400);
  };
  useEffect(() => {
    if (turn !== 'end') showAll();
  }, []);
  useTap(turn !== 'end', () => {
    skipped.current = true;
    flow.skip();
  });

  if (card)
    return <CardScreen card={card} back={ui('collection.back')} onBack={() => read(undefined)} />;
  const start = turn === 'end' ? after : before;
  return (
    <main class="rewards">
      <h1 ref={title} tabIndex={-1}>
        {episode.text('title')}
      </h1>
      <Laurels difficulty={rewards.difficulty} />

      <div class="level">
        <span key={level} class={level > before.level ? 'medal rung' : 'medal'}>
          <span class="hidden">{ui('level')} </span>
          {level}
        </span>
        <span class="level-bar">
          <i ref={bar} style={{ transform: `scaleX(${start.xp / levelCost(start.level)})` }} />
        </span>
        <p class="level-count">
          <span ref={count}>
            {thousands(start.xp)} / {thousands(levelCost(start.level))}
          </span>
          <b ref={gained}>{ui('rewards.xp', { xp: turn === 'end' ? thousands(rewards.xp) : 0 })}</b>
        </p>
      </div>

      {grown && (
        <ul
          class={`grown${seen('stats')}`}
          ref={grownList}
          aria-label={ui('rewards.level', { level: after.level })}
        >
          {stats.map(({ stat, before: old, after: now }) => (
            <li key={stat}>
              {ui(`stats.${stat}`)} <b>+{now - old}</b>
            </li>
          ))}
          <li>
            {ui('rewards.points')} <b>+{points}</b>
          </li>
        </ul>
      )}

      {cards.length > 0 && (
        <ul class="won-cards" ref={cardList} aria-label={ui('rewards.cards')}>
          {cards.map((id, index) => (
            <li key={id} class={index >= turned ? 'unseen' : turn === 'end' ? undefined : 'turned'}>
              <button type="button" class="card" onClick={() => read(id)}>
                <MythCard id={id} />
              </button>
              <span class="card-back" aria-hidden="true" />
            </li>
          ))}
        </ul>
      )}

      {(item || opened) && (
        <ul class={`won${seen('item')}`} ref={wonList}>
          {item && <WonItem id={item} />}
          {opened && (
            <li class={`won-tile ${opened}`}>
              <Laurels difficulty={opened} />
              <small>{ui('rewards.opened')}</small>
            </li>
          )}
        </ul>
      )}

      {gifts > 0 && (
        <div class={`given${seen('end')}`}>
          <Gifts />
        </div>
      )}

      <div class={`rewards-end${seen('end')}`} ref={end}>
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
