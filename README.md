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
