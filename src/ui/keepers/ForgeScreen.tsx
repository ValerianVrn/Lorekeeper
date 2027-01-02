import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { FORGES, WEAPONS } from '../../art/registry.tsx';
import { type Mythology, type Shown, ui } from '../../content.ts';
import {
  carriedWeapon,
  chooseEffect,
  improve,
  ownedWeapons,
  stepsOf,
  worldOf,
} from '../../game.ts';
import { IMPROVEMENTS, type WeaponEffect } from '../../rules/constants.ts';
import { useGame } from '../game.tsx';
import { isCalm, useTitleFocus } from '../use.ts';
import { Traits } from '../weapons/Traits.tsx';
import '../weapons/weapons.css';
import { Keeper, Price } from './Keeper.tsx';

const NUMERALS = ['I', 'II', 'III'];
/** Milliseconds: a blow when something is forged, one from time to time, and between two of those */
const BLOW = 560;
const SLOW_BLOW = 1100;
const IDLE = 5000;
const BLOWS = 3;

interface Props {
  mythology: Shown;
  content: Mythology;
  onBack: () => void;
}

/** One weapon at a time, and one of its three steps: two effects, one or the other */
export function ForgeScreen({ mythology, content, onBack }: Props) {
  const { save, update, covered } = useGame();
  const art = FORGES[mythology.forge ?? ''];
  if (!art) throw new Error(`Unknown forge: ${mythology.forge}`);
  const ids = Object.keys(content.weapons);
  const owned = ownedWeapons(save, content);
  const [weapon, turnTo] = useState(() => carriedWeapon(save, content));
  const steps = stepsOf(save, content, weapon);
  /** The one being paid for, or the last of a finished weapon */
  const nextStep = (id: string) => Math.min(stepsOf(save, content, id).length, IMPROVEMENTS - 1);
  const [step, open] = useState(() => nextStep(weapon));
  const [working, work] = useState(false);
  const title = useTitleFocus();
  const picture = useRef<SVGSVGElement>(null);
  const cards = useRef<HTMLDivElement>(null);

  const strike = (duration: number) =>
    picture.current && !isCalm() ? art.strike(picture.current, duration) : [];
  // He never stops working, unless nothing may move or something covers him
  useEffect(() => {
    if (working || covered) return;
    const clock = setInterval(() => !document.hidden && strike(SLOW_BLOW), IDLE);
    return () => clearInterval(clock);
  }, [working, covered]);
  useEffect(
    () => () => {
      for (const animation of picture.current?.getAnimations({ subtree: true }) ?? [])
        animation.cancel();
    },
    [],
  );

  const turn = (by: number) => {
    const next = ids[(ids.indexOf(weapon) + by + ids.length) % ids.length] ?? weapon;
    turnTo(next);
    open(nextStep(next));
  };
  /** Paid before the first blow: leaving in the middle loses nothing */
  const [forged, celebrate] = useState(0);
  const forge = async () => {
    work(true);
    update((last) => improve(last, content, weapon));
    if (!isCalm())
      for (let blow = 0; blow < BLOWS; blow++) {
        strike(BLOW);
        await new Promise((resolve) => setTimeout(resolve, BLOW));
      }
    work(false);
    celebrate((count) => count + 1);
  };
  // The cards come alive, and take the focus the button had
  useLayoutEffect(() => {
    if (forged === 0) return;
    const both = [...(cards.current?.querySelectorAll('button') ?? [])];
    both[0]?.focus({ preventScroll: true });
    if (isCalm()) return;
    for (const card of both)
      card.animate(
        [
          { transform: 'scale(.94)', filter: 'brightness(2.4)' },
          { transform: 'scale(1.03)' },
          { transform: 'none', filter: 'none' },
        ],
        550,
      );
  }, [forged]);

  const Weapon = WEAPONS[weapon];
  const has = owned.includes(weapon);
  const { tale } = content.weapons[weapon] ?? {};
  return (
    <Keeper
      content={content}
      picture={picture}
      onBack={onBack}
      busy={working}
      Drawing={art.Drawing}
      inside={
        Weapon && (
          <g class={has ? undefined : 'weapon-unknown'}>
            <Weapon />
          </g>
        )
      }
    >
      <div class={has ? 'forge-weapon-name' : 'forge-weapon-name unknown'}>
        <Turn icon="left" label={ui('forge.before')} disabled={working} onTurn={() => turn(-1)} />
        <div>
          <h1 ref={title} tabIndex={-1}>
            {content.text(`weapons.${weapon}.name`)}
          </h1>
          <Traits weapon={weapon} of={content} />
        </div>
        <Turn icon="right" label={ui('forge.after')} disabled={working} onTurn={() => turn(1)} />
      </div>
      {has ? (
        <Improvement
          {...{ content, weapon, step, working, cards }}
          // It is only shown once it is made
          steps={working ? steps.slice(0, -1) : steps}
          bronze={worldOf(save, content).bronze}
          onOpen={open}
          onForge={forge}
          onChoose={(effect) => update((last) => chooseEffect(last, content, weapon, step, effect))}
        />
      ) : (
        <Closed weapon={weapon} tale={content.text(`tales.${tale}`)} />
      )}
    </Keeper>
  );
}

interface TurnProps {
  icon: 'left' | 'right';
  label: string;
  disabled: boolean;
  onTurn: () => void;
}
const Turn = ({ icon, label, disabled, onTurn }: TurnProps) => (
  <button type="button" class="tool" aria-label={label} disabled={disabled} onClick={onTurn}>
    <span>
      <Icon name={icon} />
    </span>
  </button>
);

/** Its shape, and the tale that gives it: where to go next */
function Closed({ weapon, tale }: { weapon: string; tale: string }) {
  const Shape = OBJECTS[weapon as ObjectId];
  return (
    <div class="forge-closed">
      <Shape />
      <p>
        <Icon name="lock" />
        {ui('forge.tale', { tale })}
      </p>
    </div>
  );
}

interface ImprovementProps {
  content: Mythology;
  weapon: string;
  steps: readonly (WeaponEffect | null)[];
  step: number;
  bronze: number;
  working: boolean;
  cards: { current: HTMLDivElement | null };
  onOpen: (step: number) => void;
  onForge: () => void;
  onChoose: (effect: WeaponEffect) => void;
}

function Improvement(props: ImprovementProps) {
  const { content, weapon, steps, step, bronze, working, cards } = props;
  const { onOpen, onForge, onChoose } = props;
  const prices = content.trade.improvements;
  const pair = content.weapons[weapon]?.improvements[step] ?? [];
  const stateOf = (place: number) =>
    place < steps.length ? 'paid' : place === steps.length ? 'next' : 'later';
  const state = stateOf(step);
  const chosen = steps[step];
  const short = (prices[step] ?? 0) > bronze;
  const last = step === prices.length - 1;
  return (
    <>
      <ol class="forge-steps">
        {prices.map((price, place) => {
          const at = stateOf(place);
          const effect = steps[place];
          return (
            <li key={place} class={at}>
              <button
                type="button"
                aria-current={place === step ? 'step' : undefined}
                aria-label={`${ui('forge.improvement', { step: NUMERALS[place] ?? '' })}, ${ui(`forge.state.${at}`)}`}
                disabled={working}
                onClick={() => onOpen(place)}
              >
                {at === 'later' ? (
                  <Icon name="lock" />
                ) : effect ? (
                  <Icon name={effect} />
                ) : (
                  NUMERALS[place]
                )}
              </button>
              {at !== 'paid' && <Price of={price} short={at === 'next' && price > bronze} />}
            </li>
          );
        })}
      </ol>
      <h2>{ui('forge.improvement', { step: NUMERALS[step] ?? '' })}</h2>
      <div class={`forge-pair ${state}${chosen ? ' chosen' : ''}`} ref={cards}>
        {pair.map((effect, place) => (
          <>
            {place > 0 && <em>{ui('forge.or')}</em>}
            <button
              key={effect}
              type="button"
              class="effect-card"
              aria-pressed={state === 'paid' ? effect === chosen : undefined}
              disabled={state !== 'paid' || working}
              onClick={() => onChoose(effect)}
            >
              <span class="effect-round">
                <Icon name={effect} />
              </span>
              <b>{content.text(`effects.${effect}.name`)}</b>
              <small>{content.text(`effects.${effect}.when`)}</small>
              <strong>{content.text(`effects.${effect}.what`)}</strong>
              {effect === chosen && (
                <i class="effect-chosen">
                  <Icon name="check" />
                </i>
              )}
            </button>
          </>
        ))}
      </div>
      <div class="forge-pay">
        {state !== 'paid' ? (
          <button
            type="button"
            class="button main"
            disabled={state === 'later' || short || working}
            onClick={onForge}
          >
            {state === 'later' && <Icon name="lock" />}
            {ui('forge.forge')}
          </button>
        ) : !chosen ? (
          <p role="status">{ui('forge.choose')}</p>
        ) : last ? (
          <p class="finished" role="status">
            {ui('forge.finished')}
          </p>
        ) : (
          <button type="button" class="button" onClick={() => onOpen(step + 1)}>
            {ui('forge.onward')}
            <Icon name="right" />
          </button>
        )}
      </div>
    </>
  );
}
