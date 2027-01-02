import { Icon, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { type Mythology, ui } from '../../content.ts';
import { goodsOf, ownedWeapons, worldOf } from '../../game.ts';
import { CLUES, DIFFICULTIES } from '../../rules/constants.ts';
import { itemBonus } from '../../rules/stats.ts';
import { LeftGifts, ownedText } from '../ending/Gifts.tsx';
import { useGame } from '../game.tsx';
import { Laurels } from '../Laurels.tsx';
import { Traits } from '../weapons/Traits.tsx';
import '../weapons/weapons.css';

/** Weapons first, then consumables, then items: for the whole mythology, then for one hero */
export function ItemsPage({ content }: { content: Mythology }) {
  const { save } = useGame();
  const world = worldOf(save, content);
  const ids = Object.keys(content.items);
  const heroes = Object.keys(content.heroes);
  return (
    <div class="talk">
      <LeftGifts />
      <Weapons content={content} />
      <h2>{ui('collection.consumables')}</h2>
      <ul class="things">
        {Object.entries(content.aids)
          .filter(([, { consumable }]) => consumable)
          .map(([id]) => {
            const Shape = OBJECTS[id as ObjectId];
            const count = world.consumables[id] ?? 0;
            return (
              <li key={id} class={count ? 'thing' : 'thing none'}>
                <Shape />
                <span>
                  {content.text(`aids.${id}.name`)}
                  <small>{content.text(`aids.${id}.effect`)}</small>
                </span>
                <em>{ownedText(count)}</em>
              </li>
            );
          })}
      </ul>
      <Items
        title={ui('collection.everywhere')}
        ids={ids.filter((id) => !content.items[id]?.heroes)}
        content={content}
      />
      {heroes.map((hero) => (
        <Items
          key={hero}
          title={ui('collection.only-with', { hero: content.text(`heroes.${hero}.name`) })}
          ids={ids.filter((id) => content.items[id]?.heroes?.includes(hero))}
          content={content}
        />
      ))}
    </div>
  );
}

/** A missing one says which tale gives it */
function Weapons({ content }: { content: Mythology }) {
  const owned = ownedWeapons(useGame().save, content);
  return (
    <>
      <h2>{ui('weapons.all')}</h2>
      <ul class="things">
        {Object.entries(content.weapons).map(([id, { tale }]) => {
          const Shape = OBJECTS[id as ObjectId];
          const has = owned.includes(id);
          return (
            <li key={id} class={has ? 'thing arm' : 'thing none'}>
              <Shape />
              <span>
                {content.text(has ? `weapons.${id}.name` : `tales.${tale}`)}
                {has && <Traits weapon={id} of={content} />}
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Items({ title, ids, content }: { title: string; ids: string[]; content: Mythology }) {
  const { save } = useGame();
  const world = worldOf(save, content);
  if (ids.length === 0) return null;
  return (
    <>
      <h2>{title}</h2>
      <ul class="things">
        {ids.map((id) => {
          const item = content.items[id];
          if (!item) return null;
          const Shape = OBJECTS[id as ObjectId];
          if (!world.items.includes(id))
            return (
              <li key={id} class="thing none">
                <Shape />
                <Where id={id} content={content} />
              </li>
            );
          const value = itemBonus(world.level, item.stat, [item]);
          return (
            <li key={id} class={`thing rarity ${item.rarity}`}>
              <Shape />
              <span>
                {content.text(`items.${id}.name`)}
                <small>{ui('setup.bonus', { stat: ui(`stats.${item.stat}`), value })}</small>
                {item.effect && <small>{ui(`setup.item-effect.${item.effect}`)}</small>}
              </span>
              <em>{ui(`rarity.${item.rarity}`)}</em>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** Where a missing item is: at the market, or the tale that gives it, with its difficulty or its clues */
function Where({ id, content }: { id: string; content: Mythology }) {
  const { save } = useGame();
  if (goodsOf(save, content).some((goods) => goods.id === id && goods.onSale))
    return (
      <span>
        {content.text(`items.${id}.name`)}
        <small class="all-clues">
          <Icon name="stall" /> {ui('market.there')}
        </small>
      </span>
    );
  for (const episode of content.episodes) {
    const title = episode.text('title');
    if (episode.kind === 'story') {
      if (episode.item !== id) continue;
      return (
        <span>
          {title}
          <small class="all-clues">
            <Icon name="eye" /> {ui('collection.all-clues', { count: CLUES })}
          </small>
        </span>
      );
    }
    for (const difficulty of DIFFICULTIES)
      if (episode.items[difficulty] === id)
        return (
          <span>
            {title}
            <Laurels difficulty={difficulty} />
          </span>
        );
  }
  return null;
}
