// Checks that every document link and every `path` named in a document exists.
import { existsSync, globSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

const documents = globSync(['*.md', 'docs/**/*.md', 'content/**/*.md', '.claude/**/*.md'])
  .map((file) => file.replaceAll('\\', '/'))
  .filter((file) => !file.startsWith('docs/archive/'));

const problems = [];

for (const file of documents) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, index) => {
      const report = (target) => problems.push(`${file}:${index + 1} -> ${target}`);

      // Links, relative to the document
      for (const [, target] of line.matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^(https?:|mailto:|#)/.test(target)) continue;
        const path = normalize(join(dirname(file), decodeURI(target.split('#')[0])));
        if (!existsSync(path)) report(target);
      }

      // Paths between backquotes, relative to the repository
      for (const [, target] of line.matchAll(
        /`((?:docs|content|scripts|\.claude|\.github)\/[\w./-]+)`/g,
      )) {
        if (!existsSync(target)) report(target);
      }
    });
}

if (problems.length > 0) {
  console.error(`Missing targets:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`${documents.length} documents checked, every target exists.`);
