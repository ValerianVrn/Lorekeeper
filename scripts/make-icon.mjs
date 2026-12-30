// Makes the icon of the installed game on iPhone, which only accepts a PNG (ADR 0011), from
// docs/art/icon.svg. Run `npm run icon` again after any change of the drawing: a test compares them.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { crc32 } from 'node:zlib';
import { chromium } from '@playwright/test';

const SIZE = 180;
const svg = readFileSync('docs/art/icon.svg', 'utf8');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE } });
await page.setContent(`<style>body{margin:0}svg{display:block;width:100vw}</style>${svg}`);
const png = await page.screenshot();
await browser.close();

/** A text part of a PNG: which drawing it was made from */
function note(text) {
  const body = Buffer.from(`tEXtSource\0${text}`, 'latin1');
  const length = Buffer.alloc(4);
  length.writeUInt32BE(body.length - 4);
  const check = Buffer.alloc(4);
  check.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, check]);
}
/** After the signature and the header, which always comes first */
const HEADER_END = 33;
const source = createHash('sha256').update(svg).digest('hex');
writeFileSync(
  'public/apple-touch-icon.png',
  Buffer.concat([png.subarray(0, HEADER_END), note(source), png.subarray(HEADER_END)]),
);
console.log(`public/apple-touch-icon.png, ${SIZE} by ${SIZE}`);
