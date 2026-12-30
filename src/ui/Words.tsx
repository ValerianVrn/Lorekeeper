import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { FADE_IN, type Flow } from './flow.ts';

/** Milliseconds between two words, and the words' worth of silence after a paragraph */
const PACE = 48;
const BREATH = 5;

interface Props {
  paragraphs: string[];
  /** Before its turn, a text already takes all its room, so that nothing moves */
  when: 'later' | 'now' | 'at-once';
  flow: Flow;
  /** The last word is there */
  onSaid?: () => void;
}

/** Paragraphs that appear word by word. A screen reader gets them whole, from the start */
export function Words({ paragraphs, when, flow, onSaid }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [split] = useState(when !== 'at-once');
  useLayoutEffect(() => {
    if (when !== 'now' || !box.current) return;
    const words: Promise<void>[] = [];
    let turn = 0;
    for (const paragraph of box.current.children) {
      for (const word of paragraph.querySelectorAll('.word'))
        words.push(flow.play(word, FADE_IN, 700, { delay: PACE * turn++ }));
      turn += BREATH;
    }
    Promise.all(words).then(onSaid);
  }, [when]);

  return (
    <div class={when === 'later' ? 'words unsaid' : 'words'} ref={box}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} class={paragraph.startsWith('«') ? 'speech' : undefined}>
          {split ? <Split text={paragraph} /> : paragraph}
        </p>
      ))}
    </div>
  );
}

function Split({ text }: { text: string }) {
  return (
    <>
      <span class="hidden">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').flatMap((word, index) => [
          index > 0 && ' ',
          <span key={index} class="word">
            {word}
          </span>,
        ])}
      </span>
    </>
  );
}
