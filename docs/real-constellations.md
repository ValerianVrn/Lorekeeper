# Real figures for the constellations

Approved by the author on 2027-01-01. It corrects section 2 of `docs/lot-2e.md`, which limited every constellation to seven stars: the figures were poorer than the real ones, and the first four were drawn by eye. **Built**: its rules are in `spec.md`, 3.9, `docs/screens.md` and `docs/greek-cycles.md`. What was settled while building, and the results, are in `docs/roadmap.md`. Le Dragon and Le Navire Argo were defined again in `docs/lot-2e-corrections.md`, and are here as built.

Drawing: `docs/art/mockups/lot-2e/real-constellations.svg`. A filled circle is the first star, a large one is worth two points.

**Build it after the four abilities and Eau du Léthé are on `develop`**: it changes the numbers that their duels are tuned with.

## 1. Rules

1. A constellation has the name, the shape and the tale of a real one. Its stars are real stars, at their real places, seen from the ground: north above, east on the left. They are moved only to leave room for a thumb.
2. **The number of stars is free**, from five to about a dozen: what the figure needs to be recognised. What is limited is the whole map. A whole game gives 56 stars, which must light 60 to 70% of it: **93 stars** for Greece, so 60.2%.
3. The first star is at one end of the figure, and the last three are large, as before.
4. The main stat has about half of the stars, then the second, then the third. Each stat stays the main one of two constellations. Main stats, abilities and tales do not change.

| Constellation | Stars |
|---|---|
| L'Agenouillé | 9 |
| La Couronne boréale | 7 |
| La Lyre | 6 |
| Persée | 8 |
| Cassiopée | 5 |
| Le Lion | 9 |
| Le Dragon | 9 |
| Pégase | 11 |
| Le Navire Argo | 8 |
| Les Gémeaux | 7 |
| Le Verseau | 7 |
| Le Capricorne | 7 |

## 2. Names

1. « La Couronne » becomes « La Couronne boréale », and « Argo » becomes « Le Navire Argo »: their real names.
2. « L'Agenouillé » stays, the ancient name, since the tale is the one of Thésée. « Hercule aujourd'hui » is written small under it on the map, above the name of the tale.
3. On the whole map, a long name takes two lines. On a phone, « La Couronne boréale » on one line was cut at the edge, and took the taps meant for L'Agenouillé.
4. With large text on the small phone, the extra line of L'Agenouillé needs more room above its stars.

## 3. Stars

Places are in the units of `content/greek/constellations.yaml`. Right ascension and declination, in degrees, come from [d3-celestial](https://github.com/ofrohn/d3-celestial). Places may still move by a little, never the order of the stars of a figure from left to right or from top to bottom.

Les Gémeaux, Le Verseau and Le Capricorne already have real places: nothing changes. Le Dragon and Le Navire Argo were drawn again after the author played (`docs/lot-2e-corrections.md`).

### L'Agenouillé (`kneeler`, 9 stars)

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | θ | 269.06, +37.25 | Force | 352, 418 |
| 1 | π | 258.76, +36.81 | Vitesse | 462, 424 |
| 2 | ε | 255.07, +30.93 | Force | 499, 500 |
| 3 | ζ | 250.32, +31.60 | Vitesse | 556, 491 |
| 4 | η | 250.72, +38.92 | Force | 547, 399 |
| 5 | δ | 258.76, +24.84 | Force | 462, 579 |
| 6 | β | 247.56, +21.49 | Force | 582, 623 |
| 7 | σ | 248.53, +42.44 | Vitesse | 573, 347 |
| 8 | τ | 244.94, +46.31 | Vie | 610, 300 |

Vie and Force changed places between δ and τ while the duels were tuned (section 5, point 3).

Lines: 0-1, 1-2, 2-3, 3-4, 4-1, 2-5, 3-6, 4-7, 7-8

### La Couronne boréale (`crown`, 7 stars)

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | θ | 233.23, +31.36 | Ruse | 255, 295 |
| 1 | β | 231.96, +29.11 | Divin | 285, 356 |
| 2 | α | 233.67, +26.71 | Ruse | 257, 419 |
| 3 | γ | 235.69, +26.30 | Divin | 199, 427 |
| 4 | δ | 237.40, +26.07 | Ruse | 146, 449 |
| 5 | ε | 239.40, +26.88 | Défense | 102, 411 |
| 6 | ι | 240.36, +29.85 | Ruse | 85, 336 |

Lines: 0-1, 1-2, 2-3, 3-4, 4-5, 5-6

### La Lyre (`lyre`, 6 stars)

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | ε | 281.09, +39.61 | Divin | 733, 443 |
| 1 | α | 279.23, +38.78 | Ruse | 784, 470 |
| 2 | ζ | 281.19, +37.61 | Divin | 735, 501 |
| 3 | δ | 283.63, +36.90 | Ruse | 680, 521 |
| 4 | γ | 284.74, +32.69 | Vie | 653, 640 |
| 5 | β | 282.52, +33.36 | Divin | 707, 619 |

Lines: 0-1, 1-2, 2-3, 3-4, 4-5, 5-2

### Persée (`perseus`, 8 stars)

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | η | 42.67, +55.90 | Vitesse | 993, 470 |
| 1 | γ | 46.20, +53.51 | Défense | 947, 505 |
| 2 | α | 51.08, +49.86 | Vitesse | 914, 552 |
| 3 | δ | 55.73, +47.79 | Défense | 863, 580 |
| 4 | ε | 59.46, +40.01 | Vitesse | 845, 663 |
| 5 | κ | 47.37, +44.86 | Défense | 944, 602 |
| 6 | ζ | 58.53, +31.88 | Ruse | 852, 756 |
| 7 | β | 47.04, +40.96 | Vitesse | 945, 660 |

Lines: 0-1, 1-2, 2-3, 3-4, 4-6, 2-5, 5-7

### Cassiopée (`cassiopeia`, 5 stars)

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | β | 2.29, +59.15 | Défense | 1211, 336 |
| 1 | α | 10.13, +56.54 | Divin | 1141, 383 |
| 2 | γ | 14.18, +60.72 | Défense | 1105, 308 |
| 3 | δ | 21.45, +60.24 | Vie | 1039, 317 |
| 4 | ε | 28.60, +63.67 | Défense | 975, 255 |

Lines: 0-1, 1-2, 2-3, 3-4

### Le Lion (`lion`, 9 stars)

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | ε | 146.46, +23.77 | Force | 1202, 896 |
| 1 | μ | 148.19, +26.01 | Défense | 1168, 849 |
| 2 | ζ | 154.17, +23.42 | Force | 1114, 882 |
| 3 | γ | 154.99, +19.84 | Défense | 1093, 936 |
| 4 | η | 151.83, +16.76 | Force | 1142, 967 |
| 5 | α | 152.09, +11.97 | Défense | 1133, 1024 |
| 6 | θ | 168.56, +15.43 | Force | 955, 982 |
| 7 | δ | 168.53, +20.52 | Vie | 955, 923 |
| 8 | β | 177.26, +14.57 | Force | 860, 992 |

Lines: 0-1, 1-2, 2-3, 3-4, 4-5, 5-6, 6-7, 7-3, 6-8, 7-8

### Pégase (`pegasus`, 11 stars)

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | ε | 326.05, +9.88 | Vitesse | 893, 296 |
| 1 | θ | 332.55, +6.20 | Force | 826, 337 |
| 2 | ζ | 340.37, +10.83 | Vitesse | 746, 286 |
| 3 | α | 346.19, +15.21 | Force | 686, 238 |
| 4 | γ | 3.31, +15.18 | Vitesse | 510, 238 |
| 5 | α And | 2.10, +29.09 | Divin | 522, 85 |
| 6 | β | 345.94, +28.08 | Vitesse | 689, 96 |
| 7 | ι | 331.75, +25.35 | Force | 834, 126 |
| 8 | κ | 326.16, +25.65 | Vitesse | 892, 123 |
| 9 | η | 340.75, +30.22 | Divin | 742, 73 |
| 10 | π | 332.50, +33.18 | Vitesse | 827, 40 |

Lines: 0-1, 1-2, 2-3, 3-4, 4-5, 5-6, 6-3, 6-7, 7-8, 6-9, 9-10

### Le Dragon (`dragon`, 9 stars)

The head is now a triangle, and the body winds as the real one does. It is turned by 30°: it circles the pole all night and has no side that is always up.

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | λ | 172.85, +69.33 | Défense | 421, 102 |
| 1 | α | 211.10, +64.38 | Force | 336, 178 |
| 2 | ι | 231.23, +58.97 | Défense | 267, 214 |
| 3 | η | 246.00, +61.51 | Force | 220, 176 |
| 4 | ζ | 257.20, +65.71 | Défense | 205, 121 |
| 5 | δ | 288.14, +67.66 | Force | 162, 55 |
| 6 | ξ | 268.38, +56.87 | Défense | 139, 147 |
| 7 | β | 262.61, +52.30 | Divin | 137, 204 |
| 8 | γ | 269.15, +51.49 | Défense | 86, 180 |

Lines: 0-1, 1-2, 2-3, 3-4, 4-5, 5-6, 6-7, 7-8, 8-6

### Le Navire Argo (`argo`, 8 stars)

The real place of each star, north above: the keel and the rudder (Carène), the sails (Voiles), the stern (Poupe).

| Place | Star | Right ascension, declination | Stat | x, y |
|---|---|---|---|---|
| 0 | α of the Carène | 95.99, -52.70 | Vie | 1046, 1186 |
| 1 | ε of the Carène | 125.63, -59.51 | Force | 899, 1222 |
| 2 | ι of the Carène | 139.27, -59.28 | Vie | 846, 1241 |
| 3 | κ of the Voiles | 140.53, -55.01 | Force | 824, 1189 |
| 4 | λ of the Voiles | 137.00, -43.43 | Force | 822, 1093 |
| 5 | γ of the Voiles | 122.38, -47.34 | Vie | 914, 1119 |
| 6 | ζ of the Poupe | 120.90, -40.00 | Ruse | 924, 1057 |
| 7 | π of the Poupe | 109.29, -37.10 | Vie | 1004, 1040 |

Lines: 0-1, 1-2, 2-3, 3-4, 4-5, 5-6, 6-7, 5-1

In these two tables, η, ζ, β and γ of the dragon, and α, ι, κ and λ of the ship, are up to 5 units away from `docs/lot-2e-corrections.md`, so that every star keeps the real order.

## 4. Saves

The places of stars in their lists change, and saves refer to them. A new version of the format takes back the stars lit in Greece: they wait to be lit again, and nothing else is lost. A test reads a saved example of the version before.

## 5. Balance

1. The limits of `docs/lot-2e.md`, section 7, hold again, with the abilities, and never change. In a trial on `develop` before the abilities, 38 duel checks were out of their limits, mostly by a few points, in all seven duels: `npm run tune` is needed.
2. The simulation of a whole game expects 93 stars, 60 to 70% lit at the end, and never more than 6 waiting.
3. If a limit cannot hold, move a stat from one star to another in the constellations of the first tales before changing a duel much.

## 6. Work, in small pull requests

Everything that changes the numbers goes in one pull request, since each one must pass the checks.

1. **Names:** the three names, « Hercule aujourd'hui », and names on two lines
2. **Figures:** the format without a fixed number, the stars above, the save, the tuned duels, and the tests and documents that say seven or 84 (`GLOSSARY.md`, `spec.md` 3.9, `docs/greek-cycles.md`, `docs/lot-2e.md`, `docs/screens.md`, ADR 0014, the guide in `content/interface.fr.yaml`)
3. **Check:** `myth-fact-check` on names and stars, `content/greek/constellations.factcheck.md` updated, each figure compared with the real one, then the whole map looked at on the small phone, the phone and the computer

Done when `npm run check` passes, no name covers a figure or is cut, a tap in the middle of each figure opens it, and `docs/roadmap.md` says what to play.

**The author judges:** is each constellation recognised at once by someone who knows the real one?
