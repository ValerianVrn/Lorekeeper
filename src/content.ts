// Loads the content files. A new episode or mythology is found by its folder, without a change here.
import type {
  Aids,
  Battle,
  Constellations,
  Cycles,
  Heroes,
  Items,
  MythologyFile,
  Opponents,
  Story,
  Texts,
  Trade,
  Weapons,
} from '../content/schema.ts';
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
        ...read<Battle | Story>(`${folder}/episode.yaml`),
        folder,
        /** The episode's own texts */
        text: reader(own),
      };
    });
  return {
    id: name,
    cycles: read<Cycles>(`${name}/cycles.yaml`),
    heroes: read<Heroes>(`${name}/heroes.yaml`),
    opponents: read<Opponents>(`${name}/opponents.yaml`),
    items: read<Items>(`${name}/items.yaml`),
    trade: read<Trade>(`${name}/trade.yaml`),
    weapons: read<Weapons>(`${name}/weapons.yaml`),
    aids: read<Aids>(`${name}/aids.yaml`),
    constellations: read<Constellations>(`${name}/constellations.yaml`),
    /** Names and descriptions shared by the mythology */
    text: reader(texts),
    episodes,
  };
}

export type Mythology = ReturnType<typeof loadMythology>;
export type LoadedEpisode = Mythology['episodes'][number];
export type LoadedBattle = Extract<LoadedEpisode, { kind: 'battle' }>;
export type LoadedStory = Extract<LoadedEpisode, { kind: 'story' }>;

export const greece = loadMythology('greek');
export interface Shown extends MythologyFile {
  id: string;
  name: string;
  /** Missing until the mythology is made */
  content?: Mythology;
}

/** Every mythology with a folder, made or not */
export const mythologies: Shown[] = Object.keys(files)
  .filter((path) => path.endsWith('/mythology.yaml'))
  .map((path) => path.slice('../content/'.length, -'/mythology.yaml'.length))
  .map((id) => {
    const name = reader(read<Texts>(`${id}/texts.fr.yaml`))('name');
    const shown = { id, name, ...read<MythologyFile>(`${id}/mythology.yaml`) };
    return id === 'greek' ? { ...shown, content: greece } : shown;
  })
  .sort((a, b) => a.order - b.order);

/** Texts of the interface */
export const ui = reader(read<Texts>('interface.fr.yaml'));
