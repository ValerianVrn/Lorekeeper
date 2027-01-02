import { useEffect, useRef, useState } from 'preact/hooks';
import { Icon, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { STALLS } from '../../art/registry.tsx';
import { type Mythology, type Shown, ui } from '../../content.ts';
import {
  buyConsumable,
  buyItem,
  type Goods,
  goodsOf,
  priceOf,
  seeGoods,
  worldOf,
} from '../../game.ts';
import { MOST_OWNED } from '../../rules/constants.ts';
import { itemBonus } from '../../rules/stats.ts';
import { useGame } from '../game.tsx';
import { Laurels } from '../Laurels.tsx';
import { isCalm, useTitleFocus } from '../use.ts';
import { Keeper, Price } from './Keeper.tsx';

interface Props {
  mythology: Shown;
  content: Mythology;
  onBack: () => void;
}

/** Objects put on sale by wins in Medium and Hard, then the consumables */
export function MarketScreen({ mythology, content, onBack }: Props) {
  const { save, update } = useGame();
  const title = useTitleFocus();
  const Drawing = STALLS[mythology.market ?? ''];
  if (!Drawing) throw new Error(`Unknown stall: ${mythology.market}`);
  const picture = useRef<SVGSVGElement>(null);
  const world = worldOf(save, content);
  /** Said as long as the market is open, and no more */
  const [fresh] = useState(world.newGoods);
  useEffect(() => update((last) => seeGoods(last, content)), []);
  /** The last thing bought, for a screen reader */
  const [bought, tell] = useState('');
  const goods = goodsOf(save, content);
  const consumables = Object.keys(content.aids).filter((id) => content.aids[id]?.consumable);

  const lift = (id: string) => {
    if (isCalm()) return;
    picture.current
      ?.querySelector(`[data-ware="${id}"]`)
      ?.animate(
        [
          { transform: 'none' },
          { transform: 'translateY(-26px) rotate(-4deg)', offset: 0.4 },
          { transform: 'none' },
        ],
        { duration: 480, easing: 'ease-in-out' },
      );
  };
  return (
    <Keeper content={content} Drawing={Drawing} picture={picture} onBack={onBack}>
      <h1 ref={title} tabIndex={-1}>
        {content.text('market-of')}
      </h1>
      {goods.length > 0 && (
        <>
          <h2>{ui('collection.items')}</h2>
          <ul class="stall">
            {goods.map((each) =>
              each.onSale ? (
                <ItemRow
                  key={each.id}
                  content={content}
                  id={each.id}
                  fresh={fresh.includes(each.id)}
                  onBuy={() => {
                    update((last) => buyItem(last, content, each.id));
                    tell(content.text(`items.${each.id}.name`));
                    // Its row is gone
                    title.current?.focus({ preventScroll: true });
                  }}
                />
              ) : (
                <ClosedRow key={each.id} content={content} goods={each} />
              ),
            )}
          </ul>
          <h2>{ui('collection.consumables')}</h2>
        </>
      )}
      <ul class="stall">
        {consumables.map((id) => {
          const Shape = OBJECTS[id as ObjectId];
          const owned = world.consumables[id] ?? 0;
          const name = content.text(`aids.${id}.name`);
          return (
            <li key={id}>
              <span class="goods">
                <Shape />
                {owned > 0 && (
                  <b>
                    <span class="hidden">{ui('market.owned')} </span>
                    {owned}
                  </b>
                )}
              </span>
              <span class="goods-words">
                <b>{name}</b>
                <small>{content.text(`aids.${id}.effect`)}</small>
              </span>
              {owned >= MOST_OWNED ? (
                <em class="full">{ui('market.full')}</em>
              ) : (
                <Buy
                  name={name}
                  price={priceOf(content, id)}
                  bronze={world.bronze}
                  onBuy={() => {
                    update((last) => buyConsumable(last, content, id));
                    tell(name);
                    lift(id);
                  }}
                />
              )}
            </li>
          );
        })}
      </ul>
      <p class="hidden" role="status">
        {bought && ui('market.bought', { name: bought })}
      </p>
    </Keeper>
  );
}

interface ItemRowProps {
  content: Mythology;
  id: string;
  fresh: boolean;
  onBuy: () => void;
}

function ItemRow({ content, id, fresh, onBuy }: ItemRowProps) {
  const world = worldOf(useGame().save, content);
  const item = content.items[id];
  if (!item) return null;
  const Shape = OBJECTS[id as ObjectId];
  const name = content.text(`items.${id}.name`);
  return (
    <li class={`rarity ${item.rarity}`}>
      <span class="goods">
        <Shape />
      </span>
      <span class="goods-words">
        <b>{name}</b>
        <small class="goods-stat">
          <Icon name={item.stat} />
          {ui('setup.bonus', {
            stat: ui(`stats.${item.stat}`),
            value: itemBonus(world.level, item.stat, [item]),
          })}{' '}
          <span>{ui(`rarity.${item.rarity}`)}</span>
        </small>
        {item.effect && <small>{ui(`market.effect.${item.effect}`)}</small>}
      </span>
      <Buy name={name} price={priceOf(content, id)} bronze={world.bronze} onBuy={onBuy} />
      {fresh && <em class="new">{ui('cycles.new')}</em>}
    </li>
  );
}

/** Not put on sale yet: where to win it */
function ClosedRow({ content, goods }: { content: Mythology; goods: Goods }) {
  const Shape = OBJECTS[goods.id as ObjectId];
  return (
    <li class="closed">
      <span class="goods">
        <Shape />
      </span>
      <span class="goods-words">
        <Icon name="lock" />
        {content.text(`tales.${goods.tale}`)}
        <Laurels difficulty={goods.difficulty} />
      </span>
    </li>
  );
}

interface BuyProps {
  name: string;
  price: number;
  bronze: number;
  onBuy: () => void;
}

function Buy({ name, price, bronze, onBuy }: BuyProps) {
  const short = price > bronze;
  return (
    <span class="buy">
      <Price of={price} short={short} />
      <button
        type="button"
        aria-label={ui('market.buy-this', { name })}
        disabled={short}
        onClick={onBuy}
      >
        {ui('market.buy')}
      </button>
    </span>
  );
}
