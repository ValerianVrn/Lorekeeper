import type { Texts } from '../content/schema.ts';

type Values = Record<string, string | number>;

export interface Reader {
  /** One text. `{name}` in it is replaced by the value of that name. A number picks one of a list */
  (key: string, values?: Values): string;
  /** A list of paragraphs or variants */
  all: (key: string) => string[];
}

/** French spacing: no line break before : ; ! ? », after «, or inside a number */
export const spaced = (text: string) =>
  text
    .replace(/ ([:;!?»×%])/g, '\u00a0$1')
    .replace(/([«×+−]) /g, '$1\u00a0')
    .replace(/(\d) (?=\d{3})/g, '$1\u00a0');

/** French decimal: 2,3 */
export const decimal = (value: number) => value.toFixed(1).replace('.', ',').replace(',0', '');

/** French number: 1 225 */
export const thousands = (value: number) => String(value).replace(/\B(?=(\d{3})+$)/g, '\u00a0');

export function reader(texts: Texts): Reader {
  const find = (key: string) =>
    key.split('.').reduce<Texts[string] | undefined>((node, part) => {
      if (Array.isArray(node)) return node[Number(part)];
      return typeof node === 'object' ? node[part] : undefined;
    }, texts);

  const read = (key: string, values: Values = {}) => {
    const text = find(key);
    if (typeof text !== 'string') throw new Error(`Missing text: ${key}`);
    return spaced(text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name])));
  };
  const all = (key: string) => {
    const list = find(key);
    if (!Array.isArray(list)) throw new Error(`Missing list of texts: ${key}`);
    return list.map(spaced);
  };
  return Object.assign(read, { all });
}
