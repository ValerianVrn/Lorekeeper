---
name: episode-design
description: Design an episode from its research - scenes, choices, duels, rewards, cards, drawings needed - in episode.md. Use at step 2 of an episode, or when asked to change its scenes, choices, items or cards.
---

# Episode design

Writes `content/<mythology>/<episode-id>/episode.md` from `research.md`. Model, already approved: `content/greek/02-theseus-minotaur/episode.md`. Rules: `intent.md`. Effects available: `spec.md` 3.6.

## Steps

1. **Scenes**, 6 to 9. For each: what happens, what the player learns, its source. Every fixed point of the research has its scene, in order.
   Between two scenes, write what links them: time passed, journey, reason. If the reason is hard to find, the design has a hole: settle it here.
2. **Choices**, one in most scenes. For each: the clue placed in the text just before, both answers, the effect of each.
   - Battle episode: both answers can win; each suits a different way of fighting the next duel.
   - Battle episode: the two answers of a choice help about as much. *Enraged* against *full bar* does not fit any duel in Hard (`spec.md` 3.7).
   - Battle episode: each answer that changes a duel leads to its own outcome scene (`spec.md` section 4). Say what it shows, and why the duel starts that way.
   - Story episode: exactly 5 clues, in five different choices. Each clue is a detail that a newcomer can use: ask what the answer would be for someone who does not know the myth. Each answer, with a clue or not, leads to its own outcome scene; a card can only come with the answer that uses the clue, since the other one shows no sign. What they earn is fixed (`spec.md` 3.6); the unique item exists only if the list gives one. Add one strong moment, played by holding a button (`spec.md` section 5, "Story episodes"): say what moves, the few words that come with it, and how it ends in the myth.
   - An answer against the myth sends back to the choice, twice per episode at most.
   - A choice never lets the player hope to change a fixed point.
3. **Duels** (battle), 1 to 3. For each: opponent, style from `spec.md` 3.4, the one thing it teaches, its hints in French, what is added in Hard, how it ends in the myth. Two duels in a row have different styles.
4. **Hero** (battle). Existing hero: same profile and ability. New hero: profile from `spec.md` 3.1, ability from the list.
5. **Rewards.** Items: common in Easy, rare in Medium, unique in Hard, each an object from the myth, with stat, reach (hero or mythology) and source. Rare and unique ones also have a small effect in duels that comes from the myth. Look at the items already made: every stat should stay useful, and no item repeats another.
6. **Cards.** One story card, two to five scenario cards, at least one Medium and one Hard. A story episode has no Medium or Hard card, and may have two story cards. Each has facts found in the research.
7. **Drawings needed:** poster, places, characters, cards, items. Mark what already exists.

## Done

Every scene, item and card names its source; every card can be won and says how; every choice has its clue; the list of drawings covers every scene. Anything the rules do not cover is under "Questions".
