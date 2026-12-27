import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

// The preview, used by the screen tests, answers with the same headers as Azure
const { globalHeaders } = JSON.parse(readFileSync('public/staticwebapp.config.json', 'utf8'));

export default defineConfig({
  build: {
    // Older browsers named in spec.md, section 6
    target: ['chrome120', 'edge120', 'firefox121', 'safari17'],
    // Fonts and drawings stay files: the security policy refuses inlined ones
    assetsInlineLimit: 0,
  },
  preview: { headers: globalHeaders },
  test: { include: ['tests/**/*.test.ts'] },
});
