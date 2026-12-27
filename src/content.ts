// Loads the content files. A new episode or mythology is found by its folder, without a change here.
import type { Aids, Episode, Heroes, Items, Opponents, Texts } from '../content/schema.ts';
import { reader } from './texts.ts';

const files = import.meta.glob<unknown>('../content/**/*.yaml', { eager: true, import: 'default' });

/** `path` is relative to `content/`. The format of every file is checked by the tests */
const read = <Content>(path: string) => {
  const content = files[`../content/${path}`];
  if (!content) throw new Error(`Missing content file: ${path}`);
  return content as Content;
};

function loadMythology(name: string) {
  const texts = read<Texts>(`${name}/texts.fr.yaml`);
  const episodes = Object.keys(files)
    .filter((path) => path.startsWith(`../content/${name}/`) && path.endsWith('/episode.yaml'))
    .sort()
    .map((path) => {
      const folder = path.slice('../content/'.length, -'/episode.yaml'.length);
      const own = read<Texts>(`${folder}/texts.fr.yaml`);
      return {
        ...read<Episode>(`${folder}/episode.yaml`),
        folder,
        /** The episode's own texts */
        text: reader(own),
      };
    });
  return {
    heroes: read<Heroes>(`${name}/heroes.yaml`),
    opponents: read<Opponents>(`${name}/opponents.yaml`),
    items: read<Items>(`${name}/items.yaml`),
    aids: read<Aids>(`${name}/aids.yaml`),
    /** Names and descriptions shared by the mythology */
    text: reader(texts),
    episodes,
  };
}

export type Mythology = ReturnType<typeof loadMythology>;
export type LoadedEpisode = Mythology['episodes'][number];

export const greece = loadMythology('greek');
/** Texts of the interface */
export const ui = reader(read<Texts>('interface.fr.yaml'));
