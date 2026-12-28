import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';
import { parse } from 'yaml';
import { offline } from './scripts/offline.ts';

/** Content files become plain data at build time: the game never reads YAML */
const yaml = {
  name: 'yaml',
  transform: (code: string, id: string) =>
    id.endsWith('.yaml')
      ? {
          code: `export default ${JSON.stringify(parse(code))}`,
          map: null,
          moduleType: 'js' as const,
        }
      : undefined,
};

// The preview, used by the screen tests, answers with the same headers as Azure
const { globalHeaders } = JSON.parse(readFileSync('public/staticwebapp.config.json', 'utf8'));

export default defineConfig({
  plugins: [yaml, offline()],
  build: {
    // Older browsers named in spec.md, section 6
    target: ['chrome120', 'edge120', 'firefox121', 'safari17'],
    // Fonts and drawings stay files: the security policy refuses inlined ones
    assetsInlineLimit: 0,
  },
  preview: { headers: globalHeaders },
  test: { include: ['tests/**/*.test.ts'] },
});
