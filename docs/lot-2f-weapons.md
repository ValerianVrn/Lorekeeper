# Lot 2f, part 2: weapons, a forge and a market

**Built.** The rules as they are now are in `spec.md` (3.10 to 3.12), `docs/screens.md` (5b, 16b, 16c), `docs/greek-cycles.md` and `GLOSSARY.md`. The numbers of the traits and effects changed with the automated duels: `spec.md` is right. `docs/roadmap.md` says what to play and what was settled.

Approved by the author on 2027-01-01 (questions 250 to 267), from `docs/art/mockups/lot-2f/place-forge-market.html` (`#forge`, `#setup`, `#duel`, and « Marché » in `#land`). It is built after part 1 (`docs/lot-2f.md`), whose place opens the two screens.

The drawing is right for looks and movements, this file for rules, names and amounts.

## 1. Weapons

1. A weapon changes « Attaquer », and only that: never a technique, the hero's power or an object. It adds to no stat, so it does not count in the power, as techniques do not.
2. It has its own place in the hero setup, apart from the items. One is always carried. The last one carried is kept, for every hero of the mythology.
3. It can change before each duel and after each defeat, like techniques.
4. Every hero of a mythology can carry every weapon of it. In scenes and on the stage of a duel, each hero is drawn with the one of their myth; the weapon carried is shown by its icon, on « Attaquer ».
5. **A weapon is won by finishing its tale for the first time**, at any difficulty, as its constellation is. The rewards screen shows it first, and the next hero setup says « Nouveau ». It is not carried by itself. So it is earned in one tale, and used in the others or in a harder try.

| Weapon | id | Won | Traits | Source |
|---|---|---|---|---|
| Épée d'Égée | `aegeus-sword` | From the start | None | Plutarch, *Theseus* 12 |
| Massue de Périphétès | `periphetes-club` | La route d'Athènes, finished | « Traverse la garde », « Lente » | Plutarch 8: "in his own hands it was invincible" |
| Harpè d'adamant | `adamant-harpe` | Méduse, finished | « Achève », « Coups légers » | Apollodorus 2.4.2: "from Hermes an adamantine sickle" |

- **Traverse la garde**: a normal attack is not softened by a guard, and Procuste gives nothing back. The bonus of a trick is lost all the same
- **Lente**: less Vitesse while it is carried. Start from − 10%
- **Achève**: an attack ends the duel when the opponent has 15% of their health or less. Today's effect of the item, at 20%
- **Coups légers**: a blow × 0.9

No weapon is the best one. In Hard, against each opponent, two weapons without improvement are at most 10 points apart for the careful player, and each one is the best against at least one opponent.

## 2. Three items instead of the weapons

The Sandales d'Égée stay an item. Three rewards become weapons, and are replaced by objects of the same tale. Two take over the effect that the weapon leaves:

| Reward | Was | Becomes | Stat | Effect, once in a duel | From the myth |
|---|---|---|---|---|---|
| La route d'Athènes, Medium, rare | Épée d'Égée | **Bassine de Sciron** `sciron-basin` | Ruse 20% | The first use of the power does not have to recharge (`ready-ability`) | He had strangers wash his feet, then kicked them into the sea. Thésée gave him back his own trick (Plutarch 10) |
| La route d'Athènes, Hard, unique | Massue de Périphétès | **Pin de Sinis** `sinis-pine` | Force 10% | The first attack on a big blow being prepared stops it (`charge-breaker`) | The pine he bent to the ground, which throws a man into the air when it is let go (Plutarch 8, Pausanias 2.1.4) |
| Méduse, Hard, unique | Harpè d'adamant | **Bouclier-miroir** `mirror-shield` | Divin, 20% to start from | The first big blow received under a guard fills the energy: the hero answers at once (new, `mirror-guard`) | Persée watches Méduse in the bronze shield, and strikes without looking at her (Apollodorus 2.4.2). Apollodorus gives back the sandals, the bag and the cap, and says nothing of the shield |

1. **Every Medium and Hard item, of every battle tale, is now bought at the market**, and the win puts it on sale: « Nouveau au marché » on the rewards screen, with the item and its price. The items of Easy and of story tales are still given at once.
2. Every Greek hero can carry these three.
3. Each needs an icon that cannot be taken for another: the basin is wide and low, with a handle on each side, and water; the pine is bent, with a rope; the shield is round and shines, unlike the shell.
4. In the setup, their effects are told as the others are. Check them as `spec.md`, 3.6, asks.
5. The guide and the collection keep the sword, the club and the harpè as what they are: weapons.

## 3. Improvements

1. Each weapon has three, in order. One improvement is paid once, and opens two effects. One works: a tap chooses it, and changing is free. Nothing is chosen for the player: after « Forger », the two cards wait.
2. A run keeps the effects it began with, like its stars. The weapon itself can change before each duel.
3. All the names, moments and results are below. Each one is written « name, when, result », with an icon, never a sentence.

| Weapon | I | II | III |
|---|---|---|---|
| Épée d'Égée | Riposte or Ouverture | Élan or Finesse | Estocade or Sang-froid |
| Massue de Périphétès | Secousse or Équilibre | Martèlement or Riposte | Ébranlement or Ouverture |
| Harpè d'adamant | Crochet or Ouverture | Élan or Sang-froid | Riposte or Finesse |

| Effect | id | When | Result | Rule, numbers to start from |
|---|---|---|---|---|
| Riposte | `riposte` | Après une garde | Coup +50 % | The first attack after the hero's guard took a blow |
| Ouverture | `opening` | Premier coup | Coup ×2 | The first attack of the duel. A trick or the wine adds to it, without going over × 3 in all |
| Élan | `surge` | Coup porté | Pouvoir +20 % | The power recharges a fifth faster for each attack that lands |
| Finesse | `finesse` | Garde adverse | Ruse conservée | A trick stopped by a guard stays ready. The attack is a normal blow |
| Estocade | `thrust` | Adversaire affaibli | Coup +50 % | 30% of their health or less |
| Sang-froid | `composure` | Héros affaibli | Vitesse +25 % | 30% of his health or less |
| Secousse | `jolt` | Coup porté | Adversaire retardé | Their energy goes back by 10 points |
| Équilibre | `balance` | En permanence | Lenteur −50 % | Half of « Lente » |
| Martèlement | `pounding` | Troisième coup | Coup ×2 | Each third attack that lands |
| Ébranlement | `breach` | Coup porté | Défense adverse −10 % | Until the end of the duel, three times at most |
| Crochet | `hook` | Première garde | Garde traversée | The first attack on a guard, which is removed |

- « Estocade » was « Achèvement » in the drawing: too close to « Achève », the trait of the Harpè.
- The same effect on two weapons has the same name, icon and rule.
- In a duel, « Attaquer » shows the effect that its next blow will have, and an effect used appears over the opponent, as in the drawing. What lasts, such as « Ébranlement », is beside the states.
- Against Méduse, « Coup » is a step forward: every rule stays the same.

## 4. Bronze

**It is earned.** A weapon and its improvements must make the player want to finish other tales: a new tale pays well, the same one again pays little.

1. Duels won and tales finished give bronze, which pays for the forge and the market. Never for real money. Each mythology has its own.
2. It is paid with the XP, on the rewards screen, for the whole tale. A run given up pays nothing.

| | Easy | Medium | Hard |
|---|---|---|---|
| Each duel, first win of the tale at this difficulty | 15 | 20 | 30 |
| Each duel, later wins | 4 | 5 | 8 |

A story tale gives 30 the first time, and nothing after.

| Improvement I | II | III | Rare item | Unique item | Consumable |
|---|---|---|---|---|---|
| 120 | 300 | 600 | 30 | 50 | 20 |

What it gives, if nothing else is bought:

| The player has | Bronze won | Which pays for |
|---|---|---|
| La route d'Athènes in Easy | 45 | Nothing at the forge: its prices are a goal |
| The two first battle tales in Easy, and Orphée | 120 | A first improvement |
| The four tales made, every difficulty won | 485 | The first two improvements of one weapon, or the first one and the six items on sale (240) |
| About 40 duels and 29 story tales, all of Greece | about 3,470 | About 1,600 of items, then nearly two finished weapons (1,020 each) |

- A third improvement cannot be reached by first wins with the four tales made: it waits for the next ones. Training pays a little, so nobody is ever stuck.
- Nothing is sold back, and no improvement can be lost.
- These amounts are content, in one file. A test plays the list of tales and checks the table above.

3. Anything that costs more than the player has shows its price in red, and its button is grey.
4. Story tales still give their consumables.

## 5. The forge (from « Forge », screen 16b)

As drawn: Héphaïstos at his anvil, the arrows between weapons, the three steps with the price under each, two cards « ou », and « Forger » alone.

1. Steps: done, next, or later. A later one is grey with a padlock. An improvement already made can be opened again, to change its effect.
2. « Forger » pays for the improvement shown. Three blows of the hammer, sparks at each blow, then the two cards come alive. « Amélioration suivante › » goes on, and a finished weapon says « Arme achevée ».
3. A weapon not owned yet is a grey shape with a padlock and the name of its tale: it says where to go next. Only tales that are made are named.
4. It opens with the first tale finished, like the constellations. Before, its sign says « Après un conte ».

## 6. The market (from « Marché », screen 16c)

As drawn: Hermès behind his stall, and two groups, « Objets » then « Consommables ». Rows with an icon, a name, a short effect, the number owned, the price and « Acheter ».

1. **Objets**: those put on sale by a win in Medium or Hard. The others are a grey shape with a padlock, the tale and the difficulty: « Méduse · Difficile ». One that is bought leaves the stall.
2. **Consommables**: at most five of each, as today. A full row says « Complet », in grey.
3. New goods are marked on the sign « Marché » of the place until they have been seen.
4. It opens with the forge.
5. Vin de Maron gets its own icon everywhere, a drinking cup. Today it has the jar of Ambroisie.

## 7. Balance

1. The limits of `spec.md`, 3.7 and 3.8, hold with the Épée and no improvement, as they hold without techniques.
2. **With a finished weapon**, careful player, Hard, after every path, at the tale level where the duel is met and at 20: each of the 24 sets of effects wins at most 95%, and at least as much as the same weapon without improvement, within 3 points.
3. **Each effect is worth choosing**: alone on its weapon, it adds 2 to 12 points on average over the duels, and in each pair, each of the two is the better one against at least one opponent.
4. The player who only attacks stays under 15% in Hard with any finished weapon.
5. Techniques, abilities and items are checked as they are today, without improvement. A finished weapon **with** the best pair of techniques is measured and written in the roadmap, without a limit: the author decides if Hard must be harder.
6. Before lot 2f, a fourth item already went over 95% at tale level 20 in some duels. Look at it again here.
7. Change the numbers of an effect first, a duel last. If an effect cannot fit, keep its name and idea, and say why in the roadmap.
8. The new checks are shared between the machines of the `build` check, which must not take longer than today by more than a minute.

## 8. Work, in small pull requests

1. **Weapons**: the three weapons and their traits, their place in the setup and in the duel, the three new items, with the balance of section 1
2. **Bronze and the market**, with the items on sale
3. **Improvements and the forge**, with the balance of section 7

Everything can be played after each one. « Forge » stays closed until the third. The screens of the forge and the market know nothing of Greece: weapons, effects, keepers and goods come with the content of a mythology, and `new-mythology` asks for them.

The save starts again from nothing: say so in the pull request. `?niveau=12` gives every weapon made, every item on sale and 2,500 bronze, so that everything can be judged; `?niveau=9`, two weapons and 200.

Facts to check with `myth-fact-check`, and where they were read on 2027-01-01 (Theoi; Plutarch at LacusCurtius):

| Fact | Source |
|---|---|
| The forge of Héphaïstos is inside a volcanic island | Virgil, *Aeneid* 8.416; Strabo 6.2.10 |
| He is shown bearded, with a cap, a hammer and tongs | Ancient Greek art, by the Theoi encyclopedia |
| Hermès watches over the market and trade | *Orphic Hymn* 28 |
| He gives moly to Ulysse: black root, flower white as milk | *Odyssey* 10.302 |
| Maron's wine: one cup for twenty of water | *Odyssey* 9.196 and after |

Hermès gave only the moly in the myth. The market is invented, like its prices: no text or card says otherwise.

Look at every screen at 360 × 640, 390 × 844, 1280 × 720, 1440 × 900 and 1920 × 1080, in large text on a phone too: no bronze, one improvement affordable, one made and not chosen, a finished weapon, a weapon not owned, an item on sale, one locked, a full row, and a setup with four items, two consumables and a weapon.

Done when `npm run check` passes on `develop`, the rules are in `spec.md`, `docs/screens.md`, `docs/greek-cycles.md` and `GLOSSARY.md` (Weapon, Trait, Improvement, Bronze, Forge, Market), a short decision record says why weapons are shared and why bronze exists, and `docs/roadmap.md` says what to play.

**The author judges:** does a weapon change how a duel is played? Is each pair a real choice? Is winning bronze a pleasure, and does it make them want to finish other tales? Is the forge clear at first sight?
