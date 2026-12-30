import { createHash } from 'node:crypto';
import { globSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

test('the iPhone icon is made from the present drawing, and is the only bitmap (ADR 0011)', () => {
  const png = readFileSync('public/apple-touch-icon.png');
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([180, 180]);
  const drawing = readFileSync('docs/art/icon.svg', 'utf8');
  // Otherwise: npm run icon
  expect(png.toString('latin1')).toContain(createHash('sha256').update(drawing).digest('hex'));
  expect(readFileSync('index.html', 'utf8')).toContain(
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
  );
  const bitmaps = globSync('{public,src,content}/**/*.{png,jpg,jpeg,webp,gif,avif}')
    // Windows writes its paths with another separator
    .map((path) => path.replaceAll('\\', '/'));
  expect(bitmaps).toEqual(['public/apple-touch-icon.png']);
});
