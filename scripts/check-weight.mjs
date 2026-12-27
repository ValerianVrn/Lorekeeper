// Checks the first load of the built game: under 500 KB compressed, fonts included (spec.md, section 6).
import { globSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const LIMIT_KB = 500;
const files = globSync('dist/**/*.{html,js,css,svg,woff2}');
const total = files.reduce((sum, file) => {
  const content = readFileSync(file);
  return sum + (file.endsWith('.woff2') ? content.length : gzipSync(content).length);
}, 0);
const size = `${Math.round(total / 1024)} KB for ${files.length} files, limit ${LIMIT_KB} KB`;

if (files.length === 0 || total > LIMIT_KB * 1024) {
  console.error(`First load: ${size}`);
  process.exit(1);
}
console.log(`First load: ${size}`);
