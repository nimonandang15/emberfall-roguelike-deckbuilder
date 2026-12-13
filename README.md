# Emberfall Deck — 36 Cards, 12 Relics, Branching Map Roguelike

[![Competition](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![Rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/nimonandang15/emberfall-roguelike-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![Reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/nimonandang15/emberfall-roguelike-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

A complete original roguelike deckbuilder for the
[make.fun](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
best roguelike deckbuilder game bounty. Climb a branching map of 13 floors,
draft from 36 cards, collect 12 relics, read every enemy intent before it
lands, and bring down The Ashen Colossus at the summit.

## What's inside

- **Branching map** — 13 floors of battle, elite, shop, rest, event and
  treasure rooms, every road ending at the boss.
- **36 cards** — attacks, skills and powers in four rarities, each with a
  permanent upgraded form forged at rest sites.
- **12 relics, 6 potions, 6 events** — build-defining passives, free-action
  flasks, and honest gambles.
- **11 foe kinds + 3 elites + 1 colossus** — every enemy shows its intent
  (attack, block, buff, hex, poison) with exact numbers before it acts.
- **Statuses that combine** — Poison ticks, Weak blunts, Vulnerable
  amplifies, Block absorbs, Strength and Thorns punish greed.
- **Seeded runs** — same seed, same map, same foes. Keyboard (1–9, E, D, M)
  and mouse, WebAudio sound with a toggle, no network, no assets: all art
  is CSS gradients and inline SVG drawn in code.

## Play

```sh
node serve.ts        # then open http://localhost:8080/
```

Or serve `game/` with any static HTTP server and open `game/index.html`.

## Hand-in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
kit's vendored `buildDossier`.

## Layout

- `game/index.html` + `game/style.css` — page shell and ember theme
- `game/src/data-cards.js` — the 36-card catalogue
- `game/src/data-world.js` — foes, elites, boss, relics, potions, events
- `game/src/engine.js` — run state, map generation, combat, rewards
- `game/src/render.js` — every screen: title, map, battle, shop, rest, event
- `game/src/art.js` — original inline-SVG creature art
- `game/src/audio.js` — WebAudio synth, no audio files
- `game/src/rng.js` — seeded randomness
- `game/src/main.js` — input, keyboard, screenshot setups
- `screenshots/` — battle, map, shop and boss, real browser renders

MIT licensed. Built for make.fun.
