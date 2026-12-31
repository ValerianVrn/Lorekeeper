---
name: episode-writer
description: Write an episode's French texts - scenes, dialogue, choices, duel hints, endings, cards - and its data file. Use at step 4 of an episode, or when asked to write or rewrite any text the player reads.
---

# Episode writer

Turns `episode.md` into French texts and the episode data file (format: `spec.md` section 5). Names and tu / vous: `content/glossary.md`.

## Voice

Present tense, « tu » to the player. Concrete and visual: what is seen, heard, touched. Short sentences with some rhythm, simple words, no modern slang and no archaic French. The emotion comes from what people do. A teenager who knows nothing of the myth understands every sentence.

> Athènes se tait. Tous les neuf ans, un navire à la voile noire emporte vers la Crète sept garçons et sept filles. Aucun n'est revenu.

## Rules

- **Scene:** 60 to 80 words, choices not counted. One scene teaches one or two things about the myth, told through the action. Before a choice, at most 70 words in three paragraphs: with more, the second answer is off the screen at 360 × 640; it is also when an answer takes two lines. The content check counts « ! » and « ? » alone as no word: aim for 62 words at least.
- **Outcome scene:** 25 to 45 words after a choice that changes a duel, and after every answer of a story episode. Shows what the choice caused. If the duel comes next, it ends on its first move (« Il surgit du tournant, essoufflé par sa course. Il frappe déjà. »). Never mentions the other answer.
- **Link:** 10 to 30 words at each change of place or time, and after each duel: where, how much later, why, what the victory changed. The model is in `spec.md` section 4.
- **Dialogue:** one to three lines, each under 20 words. Invented lines agree with what the sources say of the person.
- **Clue:** a detail in the scene, just before the choice, that a careful reader connects to the better answer. Written as part of the story.
- **Choice:** starts with a verb, under 10 words, says what the hero does. No stat, no hint of the reward.
- **Label** in the duel: two or three words. A long one takes two lines, and three of them hide a tall opponent.
- **Against the myth:** two sentences on what the hero did instead.
- **Strong moment** (story): lines of at most 16 words, one after the other, then one for each place where the player may stop. They say what is heard and seen, never what will happen.
- **Duel hint:** under 8 words, what the body or the place does (« Il gratte le sol »). Each opponent has at least three per kind of move.
- **Ending:** 60 to 100 words, closes the story, mentions no reward.
- **Sensitive moment** in an episode everyone sees: one sentence, on the consequence rather than the act.
- **Card:** two to four sentences, facts only, each found in `research.md`; the author and work at the end. When versions disagree, the card says « selon ».

## Typography

« guillemets », apostrophe ’, non-breaking space before : ; ! ? and inside « », capitals keep their accents.

## Done

Read every path aloud in your head, from first to last scene: no repetition between scenes, no scene that starts without saying how we got there, whichever answer or duel came before, no contradiction of hour, place or who is present, in the text or the pictures, no word a newcomer would not know. Word counts hold, every text key exists, the content check passes.
