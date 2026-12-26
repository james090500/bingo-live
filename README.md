# Bingo Live

A 90-ball bingo caller built with Vue 3, Bootstrap 6 (alpha.2), Vite and Bun.

## Run locally

```sh
bun install
bun run dev
```

Draw numbers one by one. Each number is selected randomly from those that have not already been called. Open **View called numbers** to check a claim against the full board, then return to the caller to continue the game.

The current game is saved in browser local storage so that refreshing the page does not reset the game. Select **New game** to clear the draw history.

## Build and test

```sh
bun test
bun run build
bun run preview
```

## Source structure

- `src/views/BingoLive.vue`: game state, instant draws, claim flow and persistence.
- `src/components/`: header, progress, ball, history, UK number board, controls and celebration. Components receive props and emit user actions.
- `src/utils/bingo.js`: number selection, columns and saved game history.
- `src/utils/audio.js`: sound loading and playback.
- `src/sass/app.scss`: Bootstrap and shared application styles.
- `public/sounds/`: selection and claim sound effects.
