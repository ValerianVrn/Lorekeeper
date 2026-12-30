import { useEffect, useRef, useState } from 'preact/hooks';
import { Icon, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { allCards, cardText, howWon } from '../../cards.ts';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
import { type Rewards, takeGift, type XpReason } from '../../game.ts';
import { addXp, levelCost, type Progress } from '../../rules/progress.ts';
import { itemBonus } from '../../rules/stats.ts';
import { thousands } from '../../texts.ts';
import { CardScreen } from '../collection/CardScreen.tsx';
import { FADE_IN, useFlow, useTap } from '../flow.ts';
import { useGame } from '../game.tsx';
import { Laurels } from '../Laurels.tsx';
import { KIND_ICONS, MythCard } from '../MythCard.tsx';
import { isCalm, useTitleFocus } from '../use.ts';
import { Gifts, mustChoose } from './Gifts.tsx';
import './rewards.css';

interface Props {
  episode: LoadedEpisode;
  rewards: Rewards;
  onContinue: () => void;
}

/** Milliseconds: to fill the bar with one XP, for a level to ring, between two lines, stats and cards */
const FILL = 2.5;
const RING = 550;
const LINE = 350;
const STAT = 130;
const CARD = 600;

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
  const { save, update } = useGame();
  const [gifts] = useState(save.gifts);
  const [reading, read] = useState<string>();
  const card = allCards(greece).find(({ id }) => id === reading);
  const [chosen, choose] = useState<string>();
  const { before, after, reasons, stats, points, item, opened } = rewards;
  const entries = allCards(greece);
  const cards = rewards.cards.flatMap((id) => entries.find((entry) => entry.id === id) ?? []);
  const grown = after.level > before.level;

  const flow = useFlow();
  const [turn, setTurn] = useState<Turn>(isCalm() ? 'end' : 'level');
  const [level, setLevel] = useState(turn === 'end' ? after.level : before.level);
  const [told, tellReason] = useState(turn === 'end' ? reasons.length : 0);
  const [won, winCard] = useState(turn === 'end' ? cards.length : 0);
  const bar = useRef<HTMLElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const grownList = useRef<HTMLUListElement>(null);
  const cardList = useRef<HTMLUListElement>(null);
  const wonList = useRef<HTMLUListElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const has = (wanted: Turn) => TURNS.indexOf(turn) >= TURNS.indexOf(wanted);
  const seen = (wanted: Turn) => (has(wanted) ? '' : ' unseen');

  /** The number follows the bar */
  const tell = (now: Progress) => {
    if (count.current)
      count.current.textContent = `${thousands(now.xp)} / ${thousands(levelCost(now.level))}`;
  };
  const fill = async (from: Progress, to: Progress) => {
    for (const { level: now, from: start, to: stop } of stretches(from, to)) {
      const element = bar.current;
      if (!element) return;
      if (now > from.level) {
        setLevel(now);
        tell({ level: now, xp: 0 });
        element.style.transform = 'scaleX(0)';
        await flow.wait(document.body, RING);
      }
      const share = (xp: number) => ({ transform: `scaleX(${xp / levelCost(now)})` });
      element.style.transform = share(stop).transform;
      let filling = true;
      const follow = () => {
        if (!filling) return;
        const { a: part } = new DOMMatrix(getComputedStyle(element).transform);
        tell({ level: now, xp: Math.round(part * levelCost(now)) });
        requestAnimationFrame(follow);
      };
      follow();
      await flow.play(element, [share(start), share(stop)], FILL * (stop - start), {
        easing: 'linear',
      });
      filling = false;
      tell({ level: now, xp: stop });
    }
  };
  /** What comes under the edge of a small screen is brought up, unless the player has skipped */
  const skipped = useRef(false);
  const reveal = (what: Element | null | undefined) => {
    if (!skipped.current) what?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  const showAll = async () => {
    await flow.wait(document.body, 500);
    let reached = before;
    for (const [index, { xp }] of reasons.entries()) {
      tellReason(index + 1);
      await flow.wait(document.body, LINE);
      const next = addXp(reached, xp);
      await fill(reached, next);
      reached = next;
      await flow.wait(document.body, 250);
    }
    setTurn('stats');
    await Promise.all(
      [...(grownList.current?.children ?? [])].map((stat, index) =>
        flow.play(stat, POP, 300, { delay: STAT * index }),
      ),
    );
    setTurn('cards');
    for (const [index] of cards.entries()) {
      winCard(index + 1);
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
        </p>
      </div>

      <ul class="reasons" aria-label={ui('rewards.reasons')}>
        {reasons.map((reason, index) => (
          <li key={index} class={index >= told ? 'unsaid' : undefined}>
            <Reason reason={reason} episode={episode} rewards={rewards} />
          </li>
        ))}
      </ul>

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
          {cards.map((entry, index) => (
            <li key={entry.id} class={index >= won ? 'unsaid' : undefined}>
              <button type="button" onClick={() => read(entry.id)}>
                <MythCard id={entry.id} bare />
                <span>
                  <strong>{cardText(entry.id, 'name')}</strong>
                  <span class="how">
                    <Icon name={KIND_ICONS[entry.kind]} />
                    {howWon(entry)}
                  </span>
                </span>
              </button>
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
          <Gifts chosen={chosen} onChoose={choose} />
        </div>
      )}

      <div class={`rewards-end${seen('end')}`} ref={end}>
        <button
          type="button"
          class="button main"
          disabled={gifts > 0 && mustChoose(save) && !chosen}
          onClick={() => {
            if (chosen) update((last) => takeGift(last, chosen));
            onContinue();
          }}
        >
          {ui('scene.continue')}
        </button>
      </div>
    </main>
  );
}

/** Laurels for the tale, or an eye and the answer that looked closer */
function Reason(props: { reason: XpReason; episode: LoadedEpisode; rewards: Rewards }) {
  const { reason, episode, rewards } = props;
  const { answer, xp } = reason;
  const difficulty = ui(`difficulty.${rewards.difficulty}`);
  return (
    <>
      {answer ? (
        <Icon name="eye" />
      ) : (
        // The words beside them say the difficulty
        <span class="reason-laurels" aria-hidden="true">
          <Laurels difficulty={rewards.difficulty} silent />
        </span>
      )}
      <span>
        {answer
          ? episode.text(`${answer.scene}.${answer.choice}.choice`)
          : ui(rewards.gift ? 'rewards.replayed' : 'rewards.finished', { difficulty })}
      </span>
      <b>{ui('rewards.xp', { xp: thousands(xp) })}</b>
    </>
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
