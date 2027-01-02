import { useState } from 'preact/hooks';
import { type LoadedEpisode, mythologies } from '../content.ts';
import { enterTale, totalWins } from '../game.ts';
import { keepProgress } from '../install.ts';
import { CollectionScreen } from './collection/CollectionScreen.tsx';
import { GameProvider, useGame } from './game.tsx';
import { InstallSheet } from './InstallSheet.tsx';
import { ForgeScreen } from './keepers/ForgeScreen.tsx';
import { MarketScreen } from './keepers/MarketScreen.tsx';
import { LandScreen } from './land/LandScreen.tsx';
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
  screen: 'mythologies' | 'land' | 'cycles' | 'play' | 'collection' | 'map' | 'market' | 'forge';
  /** Where the collection was opened */
  from?: 'land' | 'cycles';
  mythology?: string;
  cycle?: string;
  episode?: LoadedEpisode;
}

function Screens() {
  const { save, update } = useGame();
  const [place, setPlace] = useState<Place>({
    screen: 'mythologies',
    ...(save.played && { mythology: save.played }),
  });
  const [offering, offer] = useState(false);
  const go = (next: Partial<Place>) => setPlace((last) => ({ ...last, ...next }));

  if (save.settings.sensitive === undefined) return <FirstScreen />;
  const { screen, episode } = place;
  const mythology = mythologies.find(({ id }) => id === place.mythology);
  const content = mythology?.content;
  const play = (next: LoadedEpisode, cycle = place.cycle) => {
    if (content) update((last) => enterTale(last, content, next.id));
    go({ screen: 'play', episode: next, ...(cycle && { cycle }) });
  };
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
        onBack={() => go({ screen: place.from ?? 'land' })}
      />
    );
  if (screen === 'map' && content)
    return <MapScreen mythology={content} onBack={() => go({ screen: 'land' })} />;
  if (screen === 'forge' && mythology && content)
    return (
      <ForgeScreen mythology={mythology} content={content} onBack={() => go({ screen: 'land' })} />
    );
  if (screen === 'market' && mythology && content)
    return (
      <MarketScreen mythology={mythology} content={content} onBack={() => go({ screen: 'land' })} />
    );
  if (screen === 'land' && mythology && content)
    return (
      <LandScreen
        mythology={mythology}
        content={content}
        onBack={() => go({ screen: 'mythologies' })}
        onMap={() => go({ screen: 'map' })}
        onCards={() => go({ screen: 'collection', from: 'land' })}
        onForge={() => go({ screen: 'forge' })}
        onMarket={() => go({ screen: 'market' })}
        onTales={() => go({ screen: 'cycles' })}
        onResume={play}
      />
    );
  if (screen === 'cycles' && mythology && content)
    return (
      <>
        <CyclesScreen
          mythology={mythology}
          content={content}
          at={place.cycle}
          onMove={(cycle) => go({ cycle })}
          onBack={() => go({ screen: 'land' })}
          onCards={() => go({ screen: 'collection', from: 'cycles' })}
          onPlay={(next) => play(next)}
        />
        {offering && <InstallSheet onClose={() => offer(false)} />}
      </>
    );
  return (
    <MythologiesScreen
      at={place.mythology}
      onMove={(id) => setPlace({ screen: 'mythologies', mythology: id })}
      onEnter={(id) => go({ screen: 'land', mythology: id })}
    />
  );
}
