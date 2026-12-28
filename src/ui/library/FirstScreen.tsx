import { MythologyRing } from '../../art/shared/emblems.tsx';
import { mythologies, ui } from '../../content.ts';
import { useGame } from '../game.tsx';
import { Poster } from '../Poster.tsx';

const RING = {
  Drawing: () => <MythologyRing symbols={mythologies} />,
  phone: '-196 -176 392 740',
  wide: '-520 -210 760 428',
};

/** Seen once: the sensitive content question. The answer can change in the settings */
export function FirstScreen() {
  const { update } = useGame();
  const answer = (sensitive: boolean) =>
    update((save) => ({ ...save, settings: { ...save.settings, sensitive } }));
  return (
    <Poster art={RING} kind="first">
      <h1>{ui('name')}</h1>
      <p>{ui('first.question')}</p>
      <button type="button" class="button main" onClick={() => answer(true)}>
        {ui('first.show')}
      </button>
      <button type="button" class="button" onClick={() => answer(false)}>
        {ui('first.hide')}
      </button>
      <p>
        <small>{ui('first.later')}</small>
      </p>
    </Poster>
  );
}
