import type { LoadedEpisode } from '../../content.ts';
import { ui } from '../../content.ts';
import { Poster } from '../Poster.tsx';
import { useTitleFocus } from '../use.ts';

/** The end of the story, alone: the rewards come after */
export function EndingScreen(props: { episode: LoadedEpisode; onContinue: () => void }) {
  const { text, ending } = props.episode;
  const title = useTitleFocus();
  return (
    <Poster art={ending} kind="ending" label={text('ending.picture')}>
      <h1 ref={title} tabIndex={-1}>
        {text('ending.title')}
      </h1>
      {text.all('ending.text').map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <button type="button" class="button main" onClick={props.onContinue}>
        {ui('scene.continue')}
      </button>
    </Poster>
  );
}
