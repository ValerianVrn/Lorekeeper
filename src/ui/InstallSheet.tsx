import { ui } from '../content.ts';
import { install, installWay } from '../install.ts';
import { Sheet } from './Sheet.tsx';

/** Nothing where the game is installed already, or cannot be */
export function InstallSheet({ onClose }: { onClose: () => void }) {
  const way = installWay();
  if (!way) return null;
  return (
    <Sheet title={ui('install.title')} onClose={onClose}>
      {(close) => (
        <>
          <p>{ui(way === 'iphone' ? 'install.iphone' : 'install.text')}</p>
          {way === 'accept' && (
            <button
              type="button"
              class="button main"
              onClick={() => {
                install();
                close();
              }}
            >
              {ui('install.accept')}
            </button>
          )}
          <button type="button" class="button" onClick={close}>
            {ui('install.later')}
          </button>
        </>
      )}
    </Sheet>
  );
}
