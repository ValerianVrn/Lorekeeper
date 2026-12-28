import { useState } from 'preact/hooks';
import { greece, ui } from '../content.ts';
import { FullScreenButton } from './FullScreen.tsx';
import { GameProvider, useGame } from './game.tsx';
import { Play } from './Play.tsx';
import { Poster } from './Poster.tsx';

export const App = () => (
  <GameProvider>
    <Screens />
  </GameProvider>
);

/** Stands for the mythology and cycle screens, which come next */
function Screens() {
  const { save } = useGame();
  const [playing, play] = useState(false);
  const [episode] = greece.episodes;
  if (!episode) return null;
  if (playing) return <Play episode={episode} onLeave={() => play(false)} />;
  return (
    <Poster
      art="theseus"
      top={
        <>
          <span>{ui('name')}</span>
          <FullScreenButton />
        </>
      }
    >
      <h1>{greece.text(`heroes.${episode.hero}.name`)}</h1>
      <p>{episode.text('title')}</p>
      <button type="button" class="button main" onClick={() => play(true)}>
        {ui(save.runs[episode.id] ? 'cycles.resume' : 'cycles.play')}
      </button>
    </Poster>
  );
}
