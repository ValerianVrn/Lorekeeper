import { createHash } from 'node:crypto';
import { globSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';

/** Changes with any word the player reads in the tale, or on the card of its cycle */
function fingerprint(folder: string, texts: string): string {
  const mythology = dirname(folder);
  const id = /\d+-(.+)$/.exec(folder)?.[1];
  const cycles: { card?: string; episodes: { id: string }[] }[] = parse(
    readFileSync(`${mythology}/cycles.yaml`, 'utf8'),
  );
  const card = cycles.find(({ episodes }) => episodes.some((episode) => episode.id === id))?.card;
  const { cards } = parse(readFileSync(`${mythology}/texts.fr.yaml`, 'utf8'));
  const read = JSON.stringify([parse(texts), card && cards[card]]);
  return createHash('sha256').update(read).digest('hex').slice(0, 12);
}

describe('facts checked', () => {
  for (const path of globSync('content/*/*/texts.fr.yaml')) {
    const folder = dirname(path);
    it(`${folder}: factcheck.md covers its present texts`, () => {
      expect(readFileSync(`${folder}/factcheck.md`, 'utf8')).toContain(
        fingerprint(folder, readFileSync(path, 'utf8')),
      );
    });
  }
});
