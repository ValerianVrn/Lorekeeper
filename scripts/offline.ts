// The files that let the game open without a connection: a service worker that keeps every built file,
// and the icon of the installed game.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';

/** Runs in the browser, apart from the page. A new version of the game replaces the kept files at once */
const worker = (version: string, files: string[]) => `const KEPT = 'lorekeeper-${version}';
const FILES = ${JSON.stringify(files)};
// The files are the same whoever asks: scripts and fonts are asked for in another way than they were kept
const ANY = { ignoreVary: true };
addEventListener('install', (event) => {
  const keep = async () => {
    const kept = await caches.open(KEPT);
    await kept.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })));
    await skipWaiting();
  };
  event.waitUntil(keep());
});
addEventListener('activate', (event) => {
  const clean = async () => {
    for (const name of await caches.keys()) if (name !== KEPT) await caches.delete(name);
    await clients.claim();
  };
  event.waitUntil(clean());
});
addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  // The page itself comes from the network when it can: a new version shows at the next opening
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => (await caches.match('/', ANY)) ?? Response.error()));
    return;
  }
  event.respondWith(caches.match(request, ANY).then((found) => found ?? fetch(request)));
});
`;

export const offline = (): Plugin => ({
  name: 'offline',
  apply: 'build',
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      const icon = readFileSync('docs/art/icon.svg', 'utf8');
      const manifest = readFileSync('public/manifest.webmanifest', 'utf8');
      this.emitFile({ type: 'asset', fileName: 'icon.svg', source: icon });
      const built = Object.values(bundle).filter(({ fileName }) => fileName !== 'index.html');
      const files = built.map(({ fileName }) => `/${fileName}`).sort();
      const page = bundle['index.html'];
      const version = createHash('sha256')
        .update([files, icon, manifest, page?.type === 'asset' ? page.source : ''].join())
        .digest('hex')
        .slice(0, 12);
      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: worker(version, ['/', '/manifest.webmanifest', '/icon.svg', ...files]),
      });
    },
  },
});
