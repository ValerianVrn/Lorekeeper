// Offers to install the game once, after the first finished tale (spec.md, section 5).

/** Chrome and Edge ask the page to choose the moment */
interface InstallPrompt extends Event {
  prompt: () => Promise<unknown>;
}

let waiting: InstallPrompt | undefined;
addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  waiting = event as InstallPrompt;
});

export const isInstalled = () => matchMedia('(display-mode: standalone)').matches;

/** iPhone and iPad install from their own menu: the player can only be told where */
const isApple = () =>
  /iPhone|iPad/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function installWay(): 'accept' | 'iphone' | undefined {
  if (isInstalled()) return undefined;
  if (waiting) return 'accept';
  return isApple() ? 'iphone' : undefined;
}

export function install() {
  waiting?.prompt().catch(() => undefined);
  waiting = undefined;
}

/** Asks the browser not to erase the progress when it needs room. It may refuse, silently */
export function keepProgress() {
  navigator.storage?.persist?.().catch(() => undefined);
}

/** Lets the game open without a connection. Refused by some private windows: the game goes on */
export function workOffline() {
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return;
  addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => undefined);
  });
}
