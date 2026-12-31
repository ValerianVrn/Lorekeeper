# Screens

Every screen of the game and where each action leads. The drawings, with the same numbers, are in `docs/art/mockups/full-path.html`: open it in a browser. If the two disagree, this file is right. Screens 4, 6b and 9 were redrawn after the first test: `docs/art/mockups/duel-round-2.html`, where points and choices can be tried. Transitions, health bars, rewards and the cards of a tale were drawn after the second test: `docs/art/mockups/tale-round-2.html`, which can be played. The announcement of a duel, a trick that is ready, what an answer gives, the reasons of the rewards, the chosen difficulty and the cards of a tale come from the third test: `docs/art/mockups/tale-round-3.html`, playable too; it is the latest where they disagree. A clue noticed, screen 6c and screen 14 are in `docs/art/mockups/orpheus.html`, playable. Rules are in `intent.md`.

The game's icon, a circle of mythologies around a book, is `docs/art/icon.svg`.

Texts and numbers in the drawings are examples. Mythologies, cycles, episodes, cards and items must come from content files, so that adding one needs no change to a screen.

| # | Screen | Shows | Actions |
|---|---|---|---|
| 1 | First launch | Title, a ring with one symbol per mythology (any number), the sensitive content question | Either answer → 2. Seen once; after that the game opens on 2 |
| 2 | Mythologies | One poster per mythology, level, card counter, counter of finished episodes (open book). A mythology that is not playable shows « Bientôt » and no counters | Swipe, arrows or arrow keys; Entrer → 3; card counter or Collection → 15; settings icon → 18 |
| 3 | Cycle and episodes | One poster per cycle, card and finished episode counters, episodes with their best difficulty, or the clues noticed in a story episode (eye icon, 3/5), and their card count (cards icon, 3/9, small bar). Under them, always, every card of the chosen episode, large enough for a thumb, on two rows if needed: won ones in colour, missing ones as grey silhouettes with the icon of their kind, the same way for every episode. A locked cycle is darkened, with a lock inside the open book and the number of episodes finished out of the number needed; a locked episode shows a lock, and one that is not made yet « Bientôt »: it never blocks the next one | Swipe; pick an episode; Jouer → 4 (battle) or 6 (story); a card → a sheet over 3: a won one, with how it was won and « Lire la carte » → 17; a missing one, its silhouette and how to win it; Reprendre, with the laurels of its difficulty and no name, if a run was left → same scene, or start of the duel; Recommencer, beside it → a sheet that says what is lost, then 4; card counter or Collection → 15; back → 2; settings icon → 18 |
| 4 | Hero setup | Ability, points left, one tile per stat with its value, the points placed, a bar, and what they change in percent (gold for points, blue for items), one row for what the hero carries: item slots, then two consumables, by icon and number; three difficulties with their recommended power, or a lock and what opens them. The chosen one is filled with its colour, without a tick, and the others are dimmed | Tap a tile to add a point, slide sideways on it to add or take back many in one gesture (holding works too), − to take back, undo all; « i » → one description per stat, without numbers; ? → 22; a slot, empty or not → 5; Commencer → first scene, or, with points left, a sheet offering « Les placer » or « Commencer quand même »; Collection → 15, then back here with nothing lost; Retour → 3 |
| 5 | Choosing an item | A sheet over 4: items that work in this episode, with effect and rarity, and the resulting stat. The same sheet for consumables, with their number | Tap one to see what it changes; Prendre → 4; Laisser la place libre → 4; Fermer → 4 |
| 6 | Scene with a choice | Picture, 60 to 80 words, choices without any stat | A choice → next scene, or 6b if it changes a duel; a choice against the myth → 8; pause → 10 |
| 6b | Outcome scene | What the choice caused: its own picture and 25 to 45 words | Combattre → 9, or Continuer → next scene if the duel comes later |
| 6c | Strong moment (story) | One drawn moment that moves while a button is held, with a few words at a time | Hold, or tap to start and stop; at its end → next scene; Passer, when it was lived in an earlier run → next scene; pause → 10 |
| 7 | Scene already read | The scene, and « Passer » at every difficulty, when it goes further than « Continuer ». It never skips a scene not read yet | Continuer → next scene; Passer → next choice, duel or new scene |
| 8 | Choice against the myth | What the hero did instead | Back to the choice (6) |
| 9 | Duel | The scene, with each fighter's health and energy bars over it (the number inside the health bar; one bar is worth 250, more are stacked, with the same colours for both fighters and one small square per full bar left), a small label recalling what the choice changed, a « Ruse » sign under the hero's bar while a trick is ready, a hint beside the opponent only while they prepare something, with « Un grand coup ! » under it when a choice of the tale helps to read them, four actions with icon and name, the consumables carried with their names, the thread in the Minotaur duel | An object → a sheet saying what it does, with « Utiliser » and « Garder », while time stops; victory → next scene, or 12 after the last one; defeat → 11; pause → 10; ? → 22 |
| 10 | Pause | A sheet over the scene or duel: the same buttons, and a note saying where the player will come back | Reprendre; Réglages → 18; Comment jouer → 22; Signaler → 20; Quitter → 3 |
| 11 | Defeat | The opponent who won, greyed, and the difficulty | Easy: retry → 9, setup → 4, last choice → 6. Medium: retry → 9, restart → 4. Hard: restart → 4. Quitter → 3 |
| 12 | End of the story | Full-screen picture and closing text, no reward | Continuer → 13 (battle) or 14 (story) |
| 13 | Rewards, battle episode | One after the other: XP on the level bar, one line per reason, what each stat gained with the level, points to place, new cards, each with how it was won, new item with its effect, difficulty opened; for a replay, one consumable to choose among three, « 5/5 » on a full kind, and how many are kept for later | Continuer → 3; a card → 17 |
| 14 | Rewards, story episode | XP on the level bar, one line per reason, the row of five eyes with what they earn, the consumables won, to choose, new item, new cards with how each was won | Continuer → 3; a card → 17 |
| 15 | Collection: cards | One page per cycle, cards grouped by kind; a missing card shows its silhouette | Arrows change cycle; owned card → 17; missing card shows its kind below; Objets → 16 |
| 16 | Collection: items | Consumables with their number (« 5/5 » when full), and those still to choose, with how many wait; items for the whole mythology, then for one hero. A missing item shows its shape, and the tale and difficulty that give it | Cartes → 15 |
| 17 | Card in detail | Drawing, how it was won, facts, source | Back to 15, 3 or the rewards; flag → 20 |
| 18 | Settings | sensitive content, reduced motion, text size, language | Comment jouer → 22; Signaler → 20; Ma sauvegarde → 21; Effacer → 19; Fermer → previous screen |
| 19 | Erase progress | What will be lost | Keep → 18; erase → 1 |
| 20 | Report a problem (online lot) | Where the player was, filled in automatically; a reason: wrong information, missing information, sensitive content, text mistake, game problem; an optional detail | Envoyer → a short thank you, then where they were; Fermer → where they were |
| 21 | My save (online lot) | Create a save code or enter one. Without a code, nothing is sent online | Enter a code → choose which save to keep; Fermer → 18 |
| 22 | How to play | Three tabs: stats, duel, symbols. Every icon of the game | Tabs; Fermer → where they were, with time still frozen in a duel |

## Between screens

A new place or moment shows its name on black, with one or two sentences that link it to what came before; the same place keeps its picture. A duel is announced by both fighters face to face, so that the two never look alike. Each waits for its button.

Every menu page and the hero setup have the same **Collection** button at the top, for the cards, the items and the consumables. A card's name is written once: when it is read on the card, it is not repeated beside or under it; when the card is too small to read, the name is beside it and the card has none.

On a phone, a poster fills the whole width: nothing of the next one shows. Details in `spec.md`, section 5, "Transitions".

## On a computer

Same path and content. Posters fill the window, with arrows and keyboard keys to move between them. Scenes put the picture on the left and the text on the right. A duel fills the window: bars at the top, each on its fighter's side, actions and consumables in one row at the bottom. The hero setup uses the full width: the hero, ability, items and difficulties on the left, the stat tiles on the right. Other screens stay in a centred column.

A button puts the game in full screen, in browsers that allow it (not on iPhone, where installing the game does it). It is on the first poster and in the pause sheet, and on a computer beside the pause button.
