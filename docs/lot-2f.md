# Lot 2f: a place for each mythology, weapons, a forge and a market

Approved by the author on 2027-01-01 (questions 238 to 263), from a drawing that can be played: `docs/art/mockups/lot-2f/place-forge-market.html` (after `npm install`; `#land`, `#forge`, `#setup` and `#duel` open a screen). The drawing is right for looks and movements, this file for rules. The numbers and prices in the drawing are examples.

Two parts, played by the author one after the other:

1. **The place**: built. Its rules are now in `spec.md`, section 5, and `docs/screens.md`; what was settled while building it is in `docs/roadmap.md`
2. **Weapons, forge and market**: the decisions are below, the definition is not finished. **Build nothing of it yet**

# Part 1: the place (built)

After choosing a mythology, the player arrives somewhere: Greece is a coast at sunset, and each destination is a part of it. Screens 2 and 3 of `docs/screens.md` change, and a new one, **2b**, comes between them.

## 1. The mythologies page (screen 2)

1. It keeps the poster, the name, the level of the mythology, « Entrer », the full screen and the settings buttons, the arrows and the dots. The card and tale counters, « Collection » and « Constellations » leave it: they are in the place.
2. **The storm is there from the start** on the poster of Greece: a darkened sky, lightning that strikes behind Zeus every few seconds, slow clouds, eyes that brighten with the lightning.
3. « Entrer »: the sky goes darker, much bigger lightning falls on both sides of Zeus, his eyes flare and the picture comes closer. About 1.1 second.
4. A mythology that is not made keeps « Bientôt », without storm or « Entrer ».
5. The game opens here, on the last mythology played.

## 2. The place (screen 2b)

1. At the top: « ‹ Mythologies », the name, the level, the settings button. On small phones, the name goes between the buttons when it fits, without touching anything.
2. Six signs, each beside what it names, with its icon:

| Sign | Where | Number shown | Leads to |
|---|---|---|---|
| Constellations | In the night sky, under L'Agenouillé | The stars that wait, none without any | 4b |
| Collection | The temple | None | 15 |
| Forge | The cave at the foot of the volcano | Bronze, in part 2 | Part 2 |
| Marché | The harbour, on the shore at the foot of the volcano | None | Part 2 |
| Contes | The ship | None | 3 |
| Reprendre | Beside « Contes », with the name of the tale | None | The tale left last, where it was left |

3. **Only what can be spent has a number.** The cards and tales won are counted in « Contes » and « Collection », as today. Nothing that was told only on the first page may be lost: if a total was only there, « Collection » shows it.
4. « Reprendre » is there when a run was left. It opens the same scene, or the start of the duel, as « Reprendre » of screen 3 does. With several, it is the one played last. It is then the orange button; without it, « Contes » is, alone.
5. What cannot be opened is grey with a padlock: « Constellations » before the first finished tale, with « Après un conte »; « Forge » and « Marché » until part 2, with « Bientôt ».
6. « Constellations » shines until the map has been opened once, as its button did.
7. Back from screens 3, 4b (when it was opened here) and 15 (the same) leads to the place.
8. The drawing is one picture, in the order of the mockup: the sky, the temple on its hill, the volcano, the shore with houses, cypresses and the stall, then the ship in front. Nothing looks pasted on: one light, one range of colours. The constellations use the real places of the stars of `content/greek/constellations.yaml`.
9. A mythology brings its drawing, the places of its signs and its movements with its content: the screen knows nothing of Greece. Its forge and market will have other names and keepers.

## 3. What moves

**Calm while it is looked at, one strong moment when something is chosen.**

| Choice | While it is looked at | When it is chosen | About |
|---|---|---|---|
| Constellations | Thin lines, small stars with a soft halo that twinkle | The land darkens, the halos brighten, the other real constellations draw themselves, line after line | 1.7 s |
| Collection | Nothing | Lamps light up between the columns one after the other, from the middle, then light falls on the steps | 1.5 s |
| Forge | Soft smoke, fine sparks, a slow glow along the lava | Bright lava runs down from the crater to the cave, which lights up, with a soft glow on the water. Nothing flies out of the volcano | 1.7 s |
| Marché | The awning and the goods, lanterns low | The lanterns of the stall light up one after the other, then the windows of the houses. No light from nowhere | 1.1 s |
| Contes, Reprendre | The ship rocks gently | The ship leaves to the right, in front of the harbour | 1.3 s |

1. **No zoom in the place**, for any choice. Only « Entrer » comes closer.
2. The signs fade first, then the movement plays, then the next screen appears through a short fade.
3. A tap, a click or a key during the movement goes straight to the next screen. The next screen gets the focus as it does today.
4. With reduced motion, on the device or in the settings, nothing moves, and a choice opens its screen at once. Everything stays drawn and readable.
5. Never more than three flashes in one second, and no flash over the whole screen.
6. Only what is on the screen moves: nothing runs on the other posters, under a sheet, or when the page is hidden.
7. It stays smooth on a phone: move and fade drawings, do not filter the whole picture. Measure it with a slowed processor (× 4) and write the result in the pull request.
8. In part 1, the movements of « Forge » and « Marché » are made and can be looked at in tests, but their signs are closed.

## 4. Work, in small pull requests

1. The place, still: the screen, the signs, the navigation, « Reprendre », the mythologies page without its counters
2. The movements of the place
3. The storm, and the movement of « Entrer »

Each one with its tests, `docs/screens.md`, `spec.md` and `CHANGELOG.md`. Look at every state at 360 × 640, 390 × 844, 1280 × 720, 1440 × 900 and 1920 × 1080, on a phone in large text too: a new player, one tale won, a run left, 16 stars waiting, and the middle and end of each movement. No sign may cover another, the title, or what it names.

Done when `npm run check` passes on `develop`, and `docs/roadmap.md` says what to play.

**The author judges:** is arriving in Greece a pleasure? Is it clear where everything is? Are the movements elegant, and still pleasant the tenth time?

# Part 2: weapons, forge and market (being finished)

Decided:

- **A weapon has its own place** in the hero setup, apart from the items, and can be changed before each duel; the last one is kept
- **Every hero of a mythology can use every weapon of it.** In scenes, each hero holds the one of their myth
- The story gives them, at any difficulty: Épée d'Égée, Massue de Périphétès, Harpè d'adamant. Three items, to find in the myths, replace them as rewards
- Each has a trait or two: the Massue goes through a guard but is slow, the Harpè finishes a weak opponent but its blows are light, the Épée has none
- **Three improvements for each weapon**, one after the other. Each opens two effects that change how a duel is played, never only a number. One is chosen, and changing is free
- **Bronze** pays for improvements and consumables. Every duel won gives some, more in Difficile, less again. It is never sold for real money
- **The forge of Héphaïstos**: one improvement at a time, two cards with a name, when it works and what it does (« Riposte », « Après une garde », « Coup +50 % »), the price under each step, and « Forger » alone
- **The market of Hermès** sells the consumables. Each mythology has its own smith and its own merchant
- Vin de Maron gets its own icon, a drinking cup: today it has the jar of Ambroisie

Still to do: the three items, the sources for the weapons and for Hermès, the list of effects checked against the techniques and abilities, the numbers and prices with automated duels, and the balance of Hard.
