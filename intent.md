# Intent: Lorekeeper

*Working name. Check for existing games of that name before any public announcement. Terms are defined in `GLOSSARY.md`, the order of work in `docs/roadmap.md`. The first design, now replaced, is in `docs/archive/first-design/`.*

## Vision

A free web RPG in which you **learn the world's mythologies by playing them**. Each episode tells one myth through illustrated scenes, choices and, when the myth has opponents, duels. You grow stronger, collect cards and items, and complete one mythology after another.

## Principles

1. **True to the myth, free in the telling.** Main events, characters and endings follow the myth. Dialogue, small scenes and minor characters may be invented. Cards are always factual.
2. **A real game.** Duels, preparation and collection must be fun on their own.
3. **Reading well makes you stronger.** What you notice in a scene helps you in the duel or improves your reward.
4. **One gameplay, many mythologies.** The rules are shared; the look, the protagonists and the items change.
5. **Free.** No paid tools, assets or services, no image generation, no payments in the game.

**Audience:** teenagers and adults. Episodes with sensitive content can be hidden.

## Structure

Mythology → **cycle** → **episode**.

- A cycle groups episodes around a hero (Theseus), a god (Zeus) or a theme (the birth of the gods).
- Four mythologies are planned: Greek, Norse, Egyptian, Celtic.

### Two kinds of episodes

| | Battle episode | Story episode |
|---|---|---|
| Gameplay | Scenes, choices, 1 to 3 duels | Scenes and choices |
| Difficulty | Easy, Medium, Hard; finishing one opens the next | None |
| Rewards | XP, cards, items | XP, cards, items |
| Replaying | Less XP each time at the same difficulty | Each XP reward counts once |

## Scenes

- Narration is long enough to teach the myth, about 60 to 80 words per screen. Dialogue is short. There is no storyteller character and no voice.
- Choices have no visible stat or label. In a battle episode they change the next duel: health, who starts, a weakened or enraged opponent, a hint, an item. In a story episode they change the reward: an answer that uses the clue counts as a clue noticed. The other answer goes on with the story, and nothing says that something was missed.
- When a choice changes the next duel, a short scene follows and shows what it caused: the opponent passes in the dark without seeing the protagonist, or hears them and charges. In the duel, a small label recalls it.
- The story never jumps: each change of place or time says in one or two sentences where we are, how much time has passed and why.
- Moving to a new place shows its name; in the same place, the picture stays. The text flows in without a jump, and a tap skips any wait.
- The text always contains a clue to the better choice. What an answer gave is shown just after it, never before.
- A choice that contradicts the myth gives a short message and returns to the choice, at most twice per episode.
- Scenes already read can be skipped, at every difficulty.
- Each story episode has one **strong moment**, played by holding a button, such as Orphée walking back up without turning round. It cannot be failed, earns nothing, and ends as the myth does. A short tap works as well as holding.

## Duels

- Each fighter has a health bar and an energy bar. Energy fills in real time, faster with more Vitesse. When the player's bar is full, the action freezes until they choose.
- Four actions: **Attack** (Force), **Trick** (Ruse: a stronger next attack; being hurt first halves the bonus), **Protect** (Défense) and the protagonist's **ability** (Divin), which must recharge.
- The opponent's moves are hidden. They spend a turn preparing a big blow, which the text hints at without naming it.
- A guard cancels the bonus of a trick: it is better to wait until it is lowered.
- **Techniques** are moves learned in the tales. They belong to the player, whoever the protagonist is: two are taken into a duel, three with a whole constellation, and each works once. They can change before each duel.
- Each opponent has a **habit**, which some techniques answer and one cannot.
- A duel can have another goal than beating the opponent, when the myth asks for it: Méduse is reached, asleep.
- Both fighters' health is shown with the same colours, so that they can be compared. Human opponents have about the hero's health and resist blows better; monsters have more.
- What a defeat costs depends on the difficulty:

| Easy | Medium | Hard |
|---|---|---|
| Retry the duel, change the items, or return to the choice before it; a little extra health after each defeat | Retry the duel with the same setup, or restart the episode with a new one | Restart the episode |

- In Medium and Hard, items are locked once the episode starts. Stars are lit between episodes only, at every difficulty.

- Each blow varies a little, on both sides, so that no fixed sequence wins.
- Buttons show an icon and a name, without numbers (an object says what it does before it is used): the damage depends on the opponent, and appears when the blow lands.
- Hard asks the player to train first, with other tales or by playing again.

## Speaking to the player

Menus, settings, rewards, « Comment jouer » and the hints of the first duel are neutral (« Réduit les dégâts reçus »), with « vous » where a person is needed. Only the story says « tu »: there, the narrator speaks to the hero, in the scenes, the links, the duel's own lines and the defeat.

Gameplay is told in a few words with an icon, as in most games, never in a sentence: « Double frappe », « Style inconnu ». What is locked or unknown is grey with a padlock.

## Explaining the game

In the hero setup, each stat shows in blue what the items add, its gauge shows what comes from the hero, the stars and the items, and a visible « i » describes the stats and gives these three amounts. On the map, each star says what it gives. A guide, « Comment jouer », lists every stat, action and icon; it opens from the hero setup, a duel and the settings. The first duel introduces the actions one at a time.

## Endings and rewards

The end of the story has its own full-screen picture and text. Rewards come on the next screen, as pictures with short labels, never as sentences: XP on the level bar, cards, item, difficulty opened, stars gained, constellation opened. Each XP gain and each card says what earned it. They come one after the other, and a tap shows them all. In a story episode, a bar shows what the noticed clues earn.

## Progression

- The **player** has a level in each mythology, shared by its protagonists. **Protagonists** have their own stats and one ability taken from their myth, the same in all their episodes.
- Six stats, in the hundreds: Vie, Force, Défense, Ruse, Divin, Vitesse. All grow with the level.
- Each level gives two **stars**, lit for good on a map whose **constellations** open with the episodes. Each gives a little of one stat, to every protagonist of the mythology; a whole constellation gives an ability, often for something else than duels. The map comes from the myths: twelve constellations for Greece. Values are in `spec.md`.
- Each mythology has its own level, map, techniques, weapons, items and consumables, which work only there.
- **Weapons** belong to a mythology: any of its heroes can carry each one, and it changes how they attack. They are won by finishing tales, one tale each.
- **Bronze** is won in duels and tales, and spent at the forge, to improve weapons, and at the market. A new tale pays well, the same one again pays little. It is never bought with real money.
- Items are carried in slots; more slots unlock with the level. An item works in one episode, or for a whole mythology.
- Items are chosen in the protagonist setup: tapping a slot lists the items that work in this episode, with picture, name and effect. All owned items are shown in the collection.
- Rarity is shown by a coloured frame and by its name, never by colour alone.
- Items are common, rare or unique. They are won by playing well, never by luck. Rare and unique ones also have a small effect in duels:

| | Common | Rare | Unique |
|---|---|---|---|
| Battle episode | Easy | Medium | Hard |
| Story episode | | | Noticing every clue, in some episodes |

## Consumables

- A **story episode** has five clues. Finishing it gives one consumable, two clues give a second one, four a third. Some also hold one famous unique item, such as the Lyre d'Orphée, won by noticing all five. When it is played again, only clues never noticed before count.
- A **battle episode** gives its item at the first win in Easy. Its items of Medium and Hard are put on sale at the market by the first win there. Each replay then gives one consumable. Easy never gives a unique item, and luck plays no part.
- The player carries two consumables in an episode and owns at most five of each. Using one takes the turn. They are kept for every tale of their mythology.
- Greece: **Ambroisie** (health), **Vin de Maron** (a much stronger next attack, but less protection), **Moly** (cancels the big blow being prepared). Each mythology has its own.

## Locked content

- **Episodes** of a cycle open in order: finishing one, at any difficulty, opens the next. Hidden sensitive episodes are skipped and never block anything.
- **Cycles** open when enough episodes of the mythology are finished, whichever they are. A locked cycle shows its poster darkened, a lock inside an open book and a counter such as « 3/5 ». The first cycles are open from the start. The numbers must stay reachable with sensitive content off.
- **Mythologies**: the first Greek episode teaches the game. Once it is finished, every available mythology is open.
- **Difficulties**: finishing Easy opens Medium, finishing Medium opens Hard.

## Collection

Cards are never used in play. Completing the collection is the 100% goal.

| Card | How it is won |
|---|---|
| Story | Finishing an episode for the first time: its main opponent or object |
| Scenario | A particular choice, at any difficulty |
| Medium, Hard | Finishing a battle episode at that difficulty |
| Cycle | Finishing every episode of a cycle: its hero, god or theme |
| Mythology | Finishing a whole mythology in Easy, in Medium and in Hard (three cards; only battle episodes count for Medium and Hard) |

The number of cards depends on the episode, with at least one Medium and one Hard card in every battle episode.

A missing card shows its silhouette and its kind (a choice, a difficulty), not where to find it. Before a tale, the player sees which of its cards are missing. A card that has been won also says how, for example « Gagnée en Difficile ». Each card has its own drawing, simpler than a poster and never reused from one, and a few factual sentences with their source.

## Sensitive content

Sensitive themes are suicide, sexual violence, incest, the killing or sacrifice of children, and graphic mutilation. Ordinary fights and deaths are not.

On the very first screen, before any mythology, a ring shows one symbol per mythology, whatever their number, and the game asks whether to show episodes with sensitive content. The answer can be changed in the settings. When the answer is no, episodes centred on a sensitive theme are hidden and do not count towards completion. In the others, brief sensitive moments are told more gently. Theseus and the Minotaur is one of these: it always stays visible.

## Settings

Language (French only at first), sensitive content, text size (three sizes), reduced motion, reset progress. Progress is saved automatically on the device; just before the public release, a save code brings it to another device (ADR 0009). Each episode keeps its own unfinished run; starting the same episode again replaces it, after a warning. A run that was left resumes at the same scene; a duel restarts from its beginning with the same setup, at every difficulty. Music and sound effects have their own lot, after lot 2, from real recordings with a free licence; the game is silent until then, and their settings come with them.

## Reporting a problem

Just before the public release, players will be able to report wrong or missing information, sensitive content, a text mistake or a game problem from the pause sheet, any card and the settings. No account is needed, and no name or email is asked.

## Look

- Each mythology keeps its own style (`docs/art-direction.md`), including its difficulty symbols: laurel wreaths, shields, scarabs, triskeles.
- Choosing a mythology, a cycle and an episode should feel **epic**: large illustrated scenes to swipe through, not lists with icons. Entering a mythology leads to a **place**, one picture where each destination is a part of it. The collection shows two counters out of the total: cards, and finished episodes. The open book always means tales, and the finished ones with a number, so a locked cycle shows a lock inside that book.
- Everything is drawn in code.

## Out of scope

- Changing how a myth ends
- Open world
- Card packs, payments
- AI running inside the game, image generation, paid assets
- Accounts, multiplayer

## Open questions

Tracked in `docs/roadmap.md`, lot 0.
