# Le Minotaure: episode design

What happens, what the player chooses and what they win. The French texts below are samples of tone; the script is `texts.fr.yaml`. Rules are in `intent.md`.

- Cycle: Thésée, second episode, after *La route d'Athènes*. It is built first, so in lots 1a and 1b it also has to teach the game.
- Kind: battle, three duels, about 25 to 30 minutes the first time (to check in lot 1b)
- Protagonist: Thésée. Ability: **Juste retour**, sends part of the last blow he took back to his opponent
- Sensitive: no. The two dark moments, the tribute and Égée's death, are always told briefly

## Scenes

| # | Scene | What happens | What the player learns | Source |
|---|---|---|---|---|
| 1 | Athènes | The third tribute is due. Thésée offers himself without waiting for the lot. Égée gives the white sail | Why Athens pays; the promise of the sail | Plutarch 15, 17 |
| 2 | Cnossos | Minos holds games in memory of his son Androgée. Thésée asks to compete. **Duel: Taurus** | Who Androgée was; that some Cretans said the Labyrinth was a prison and the captives were prizes | Plutarch 16, 19 |
| 3 | Ariane | She saw him win. Thésée swears to take her to Athens; she brings the thread, on Dédale's advice | The oath; who built the Labyrinth | Apollodorus, *Epitome* 1.8, 1.9 |
| 4 | Le Labyrinthe | He ties the thread to the door and goes in. **Duel: the Minotaur**, beaten with bare fists | The Minotaur's name, Astérion | Apollodorus, *Library* 3.1.4, *Epitome* 1.9 |
| 5 | La fuite | The thread leads out, but Deucalion, son of Minos, waits at the gate with his guards. **Duel: Deucalion**. Escape by night | Cretan power at sea | Plutarch 19 |
| 6 | Naxos et Délos | Dionysos takes Ariane. On Délos, the survivors dance the turns of the Labyrinth | The dance of the Crane | *Epitome* 1.9; Plutarch 21 |
| 7 | La voile noire | Thésée forgets the sail. Égée sees it, and does not survive it. Thésée becomes king | Where the Aegean Sea gets its name; the ship kept for centuries | *Epitome* 1.10; Plutarch 22, 23; Hyginus |

This follows several versions at once, as `intent.md` allows. The card texts say which version each fact comes from.

## Choices

Each choice has a clue in the text just before it. Both answers can win; one suits the next duel better.

| Scene | Clue | Choice | Effect |
|---|---|---|---|
| 1 | The pilot says that no one has ever thrown Taurus, the general who wins every game | « Répéter la promesse devant le pilote » | He goes on talking: Taurus's big blows are announced clearly. Card: La voile blanche |
| | | « T'entraîner à la lutte sur le pont » | Thésée starts the duel with a full energy bar |
| 2 | Minos looks at a vase painted with his son's name. Taurus laughs at the captives | « Demander à Minos qui était Androgée » | Minos quiets the crowd: Taurus starts with less energy. Card: Androgée |
| | | « Répondre à Taurus » | Taurus is enraged: he hits harder and protects himself less |
| 3 | Ariane's hands shake. She says Dédale is the only one who knows the way | « Jurer, et demander ce qui t'attend » | She tells what Dédale knows: the Minotaur always scrapes the ground before charging. His big blows are announced clearly. Card: Dédale |
| | | « Jurer, sans rien montrer de ta peur » | She trusts him: Thésée enters the duel with more health. Card: Ariane |
| 4, the gate | Ariane holds out the thread again | « Partir sans le fil » | **Against the myth**: short message, back to the choice |
| | | « Attacher le fil à la porte » | The story goes on |
| 4, inside | The breathing stops each time the torch crackles | « Éteindre la torche et écouter » | Outcome scene: the Minotaur passes in the dark without seeing him. Thésée acts first |
| | | « Marcher vers le bruit » | Outcome scene: he hears the steps, runs and comes out of the corridor, out of breath. The Minotaur acts first, but he is tired: less health |
| 5 | The captives are free. The Cretan ships are close, and badly guarded | « Percer la coque des navires » (Pherecydes, in Plutarch 19) | Some guards run to the ships: Deucalion has less protection |
| | | « Faire sortir les captifs d'abord » | They help him up: Thésée enters the duel with more health |
| 6, Naxos | A smell of grapes on the wind, and a stranger crowned with ivy beside Ariane (without the vine over the ship, which belongs to the pirates' story) | « Défier Dionysos » | **Against the myth**: short message, back to the choice |
| | | « Reprendre la mer sans elle » | The story goes on |
| 6, Délos | The young people walk in single file, like in the corridors | « Mener la danse » | Card: La danse de la Grue |
| | | « Les regarder, puis danser avec eux » | Extra XP |

Some of these scenes are split on screen, so that no text goes over 80 words: a place first, then the choice. Each answer that changes a duel has its own outcome scene.

Scene 7 has no choice: the player cannot save Égée, and the text never suggests they could have.

## Duels

What a blow does depends on stats; formulas are in `spec.md`, section 3; Taurus is swift, the Minotaur heavy, Deucalion guarded. This table fixes what each duel asks of the player.

| | Taurus | The Minotaur | Deucalion |
|---|---|---|---|
| Style | Fast, regular blows, few big ones | Slow. Huge blows after a preparatory turn | Protects himself often, with his guards |
| What it teaches | Attack, and protect at the right time | Read the hint, then protect or finish him first | Prepare a trick, and keep it until the shields part |
| Best use of Juste retour | On his regular blows | On a charge the player survived | When his protection is up: it ignores it |
| Hints | « Il baisse les épaules » | « Il gratte le sol », « Son souffle s'accélère » | « Les boucliers se resserrent » |
| Added in Hard | Two quick blows in a row | A second charge just after the first | He sends back a badly prepared attack |
| How it ends | Thrown to the ground, in front of Crete. He is not killed | Killed; the text stays on the silence that follows | Killed at the gate; one sentence |

**The thread** is not an item with a slot. Ariane always gives it, and it can be used once in the Minotaur duel: Thésée finds his way back to a safe corridor and recovers the health lost to the last blow.

## Rewards

| Difficulty | Item | Effect | Works for | Link with the myth |
|---|---|---|---|---|
| Easy, common | Sandales d'Égée | Vitesse +10 | Thésée | Left under a rock by his father, to be recognised (Plutarch 3) |
| Medium, rare | Couronne d'Ariane | Divin +40; the first trick of each duel is not weakened by a blow | Every Greek episode | Dionysos's gift, whose gems lit the Labyrinth, set among the stars (Hyginus, *Astronomica* 2.5) |
| Hard, unique | Corne du Kératon | Force +20; the first guard of each duel takes no time | Every Greek episode | The altar on Délos built of horns, around which they danced (Plutarch 21) |

Values are for a level 4 player. Each item comes with the first win at its difficulty; replaying gives a consumable.

| Card | Kind | Won by |
|---|---|---|
| Le Minotaure | Story | Finishing the episode |
| La voile blanche, Androgée, Dédale, Ariane, La danse de la Grue | Scenario | The choices above. Dédale and Ariane need two runs |
| Taurus, Dionysos | Medium | Finishing in Medium |
| Astérion | Hard | Finishing in Hard |
| Thésée | Cycle | Finishing the three episodes of the cycle |

## Drawings needed

- **Characters:** Thésée and Ariane (approved), the Minotaur (approved in the duel), Égée, Minos, Taurus, Deucalion, Dionysos, two or three captives
- **Places:** the port of Athens, the games at Cnossos, the palace at night (approved), the Labyrinth, its gate, the deck and vines at Naxos, Délos, the black sail (drawn)
- **Cards:** nine in the vase style, plus the Theseus cycle card; the Minotaur is drawn
- **Items:** three

## Source check

All sources were read on 2026-12-26 and 2026-12-27; the list, with addresses, is in `research.md`.

- Taurus is beaten at wrestling and disgraced (Philochorus, in Plutarch 19). In another version he dies in the harbour (Demon).
- Deucalion is killed with his bodyguard at the gate of the Labyrinth (Cleidemus, in Plutarch 19), in a version where Thésée comes back with a fleet. We only borrow that fight.
- The vine that covers the ship on Naxos is borrowed from another story of Dionysos, the pirates (*Homeric Hymn* 7). No source read tells it of Ariane.
- On Délos, Thésée dances with the young people on both paths, as in Plutarch 21.
- Plutarch says joy made Thésée forget the sail; Apollodorus says grief for Ariane. We follow Apollodorus.
- The name of the Aegean Sea comes from Hyginus, where Égée throws himself into the sea. No card uses it; the ending says « On raconte ».
