import { useState } from 'preact/hooks';
import { type LoadedEpisode, mythologies } from '../content.ts';
import { totalWins } from '../game.ts';
import { keepProgress } from '../install.ts';
import { CollectionScreen } from './collection/CollectionScreen.tsx';
import { GameProvider, useGame } from './game.tsx';
import { InstallSheet } from './InstallSheet.tsx';
import { CyclesScreen } from './library/CyclesScreen.tsx';
import { FirstScreen } from './library/FirstScreen.tsx';
import { MythologiesScreen } from './library/MythologiesScreen.tsx';
import { Play } from './Play.tsx';
import { MapScreen } from './stars/MapScreen.tsx';

export const App = () => (
  <GameProvider>
    <Screens />
  </GameProvider>
);

/** Where the player is, from docs/screens.md. Only the way back is remembered */
interface Place {
  screen: 'mythologies' | 'cycles' | 'play' | 'collection' | 'map';
  /** Where the collection was opened */
  from?: 'mythologies' | 'cycles';
  mythology?: string;
  cycle?: string;
  episode?: LoadedEpisode;
}

function Screens() {
  const { save } = useGame();
  const [place, setPlace] = useState<Place>({ screen: 'mythologies' });
  const [offering, offer] = useState(false);
  const go = (next: Partial<Place>) => setPlace((last) => ({ ...last, ...next }));

  if (save.settings.sensitive === undefined) return <FirstScreen />;
  const { screen, episode } = place;
  const mythology = mythologies.find(({ id }) => id === place.mythology);
  const content = mythology?.content;
  if (screen === 'play' && episode)
    return (
      <Play
        episode={episode}
        cycle={place.cycle}
        onLeave={(finished) => {
          go({ screen: 'cycles' });
          if (!finished || totalWins(save) !== 1) return;
          keepProgress();
          offer(true);
        }}
      />
    );
  if (screen === 'collection' && mythology && content)
    return (
      <CollectionScreen
        back={mythology.name}
        content={content}
        cycle={place.cycle}
        onBack={() => go({ screen: place.from ?? 'cycles' })}
      />
    );
  if (screen === 'map' && content)
    return <MapScreen mythology={content} onBack={() => go({ screen: 'mythologies' })} />;
  if (screen === 'cycles' && mythology && content)
    return (
      <>
        <CyclesScreen
          mythology={mythology}
          content={content}
          at={place.cycle}
          onMove={(cycle) => go({ cycle })}
          onBack={() => go({ screen: 'mythologies' })}
          onCards={() => go({ screen: 'collection', from: 'cycles' })}
          onPlay={(next) => go({ screen: 'play', episode: next })}
        />
        {offering && <InstallSheet onClose={() => offer(false)} />}
      </>
    );
  return (
    <MythologiesScreen
      at={place.mythology}
      onMove={(id) => setPlace({ screen: 'mythologies', mythology: id })}
      onCards={(id) => go({ screen: 'collection', mythology: id, from: 'mythologies' })}
      onMap={(id) => go({ screen: 'map', mythology: id })}
      onEnter={(id) => go({ screen: 'cycles', mythology: id })}
    />
  );
}
