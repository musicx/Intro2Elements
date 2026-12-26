# Intro2Elements

An interactive, kid-friendly Periodic Table website designed for a 7-year-old learning English. Live at: <https://elements.mxquant.duckdns.org>

## Features

- **Periodic Table Entry Page**: All 118 elements arranged in the real 18-column Periodic Table (with Lanthanides and Actinides neatly below), plus a **Big Cards** view for small screens.
- **Lively English Stories for Every Element**: Clicking any element opens an illustrated explorer card with:
  - Pronunciation helper + **Say Name** and **Read to Me** English voice read-aloud (Web Speech API).
  - A warm 7-year-old-friendly intro, 3 real-world places to find it, a **"Whoa! Fun Fact"**, and **"How It Got Its Name"**.
  - An interactive **"Peek Inside an Atom!"** Bohr-shell animation showing exact protons and electron rings.
  - Friendly safety badges and clickable **Element Buddies** + Previous/Next navigation.
- **Discovery & Play**:
  - Golden star stickers (`⭐ X / 118 Discovered`) and favorite hearts (`❤️`) saved locally in `localStorage`.
  - Search by element name, symbol, number, or everyday clues (like `banana`, `balloon`, `dinosaur`, `diamond`).
  - Kid-friendly family filters, state-of-matter filters (`Solid`, `Liquid`, `Gas`, `Lab-Made`), **Kid Favorites** starter filter, and **Surprise Me!**.
  - Built-in **Element Detective** 3-choice riddle game.

## Development

```bash
npm install
npm run dev     # Local dev server (accessible on LAN / iPad via Network URL)
npm test        # Dataset integrity, electron shells, search, and quiz tests
npm run build   # TypeScript type-check + Vite production build
```

## Deployment

`deploy/deploy.sh` runs tests, builds `dist/`, syncs to `oracle:/srv/intro2elements/`, and verifies `https://elements.mxquant.duckdns.org/`.

Caddy config in `deploy/Caddyfile` is mirrored in `/etc/caddy/Caddyfile` on `oracle`.
