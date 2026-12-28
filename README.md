# Lorekeeper

A free web RPG to learn the world's mythologies by playing them: illustrated scenes, choices, duels, items and a card collection. The game is in French first. *Lorekeeper* is a working name.

**Status:** lot 1b, one whole tale to play: the Minotaur, from the first launch to the rewards. The other tales are designed, not built yet.

The latest version of `develop`: https://brave-tree-00dbbaf03-develop.westeurope.5.azurestaticapps.net

## Run it

With the Node version of `.nvmrc`:

```bash
npm ci
npm run dev
```

`npm run check` runs everything that is checked before a merge. The screen tests need a browser once: `npx playwright install chromium`.

## Where to look

- [intent.md](intent.md): what the game is
- [spec.md](spec.md): what gets built, and how
- [docs/roadmap.md](docs/roadmap.md): where the project stands
- [docs/screens.md](docs/screens.md): every screen. To see them drawn, download [full-path.html](docs/art/mockups/full-path.html) and open it in a browser
- [docs/greek-cycles.md](docs/greek-cycles.md): the Greek tales

The game is developed largely by AI agents, from the author's design. Everything visual is drawn in code, without image generation. Facts on the cards are checked against ancient sources.

## Licences

- Code: [MIT](LICENSE)
- Texts, drawings and other content (`content/`, `docs/`, the drawings in the code and the documents at the root): [CC BY-NC-SA 4.0](LICENSE-CONTENT.md)
- Fonts: EB Garamond and Cinzel, [SIL Open Font License](public/fonts-licence.txt)
