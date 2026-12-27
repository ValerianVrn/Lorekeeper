import { greece, type LoadedEpisode, ui } from '../content.ts';
import type { Difficulty } from '../rules/constants.ts';
import { Laurels } from './Laurels.tsx';
import { Poster } from './Poster.tsx';
import { useTitleFocus } from './use.ts';

interface Props {
  episode: LoadedEpisode;
  difficulty: Difficulty;
  /** The scene of the last choice, when there was one before the duel */
  lastChoice: string | undefined;
  onRetry: () => void;
  onChangeSetup: () => void;
  onLastChoice: () => void;
  onRestart: () => void;
  onQuit: () => void;
}

/** What a defeat costs depends on the difficulty (intent.md, « Duels ») */
export function DefeatScreen(props: Props) {
  const { episode, difficulty, lastChoice } = props;
  const title = useTitleFocus();
  const easy = difficulty === 'easy';
  const top = (
    <>
      <Laurels difficulty={difficulty} />
      <button type="button" class="plain" onClick={props.onQuit}>
        {ui('defeat.quit')}
      </button>
    </>
  );
  return (
    <Poster dim top={top}>
      <h1 ref={title} tabIndex={-1}>
        {ui('defeat.title')}
      </h1>
      <p>{ui('defeat.text', { hero: greece.text(`heroes.${episode.hero}.name`) })}</p>
      {difficulty !== 'hard' && (
        <button type="button" class="button main" onClick={props.onRetry}>
          {ui('defeat.retry')}
          <small>{ui(easy ? 'defeat.more-health' : 'defeat.same-setup')}</small>
        </button>
      )}
      {easy && (
        <button type="button" class="button" onClick={props.onChangeSetup}>
          {ui('defeat.change-setup')}
          <small>{ui('defeat.points')}</small>
        </button>
      )}
      {easy && lastChoice && (
        <button type="button" class="button" onClick={props.onLastChoice}>
          {ui('defeat.last-choice')}
          <small>{episode.text(`${lastChoice}.title`)}</small>
        </button>
      )}
      {!easy && (
        <button
          type="button"
          class={difficulty === 'hard' ? 'button main' : 'button'}
          onClick={props.onRestart}
        >
          {ui('defeat.restart')}
          <small>{ui('defeat.new-setup')}</small>
        </button>
      )}
    </Poster>
  );
}
