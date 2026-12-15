# Game sounds

- `cuts.js` says which part of which recording the game uses. It writes `public/sounds/effects.aac`
  and `web/effectClips.ts`. Volumes, layers and timing are in `web/audio.ts` and `web/game.ts`.
- `listen.html` plays every moment, old (synth) and new. Open it through the dev server:
  `/tools/sounds/listen.html`.
- The meows are separate (`public/sounds/meows.wav`, `web/meows.ts`): CC0 recordings, kept in the repo.

## The recordings are not in this repo

They come from the Sonniss #GameAudioGDC bundles. The licence (https://sonniss.com/gdc-bundle-license/)
allows them inside a game, also a sold one, but not as sound files in a public repo. So `src/` and
`effects.aac` are git-ignored. Without them the game still runs, with the synth sounds instead.

To get them back on another computer:

1. `python "<sonniss-sfx skill>/sfx.py" fetch ...` with the ids in `sfx-manifest.json`, into `tools/sounds/src`
   (or copy the manifest into `src/` and run `sfx.py restore tools/sounds/src`).
2. `node tools/sounds/lab.mjs <empty temp folder> tools/sounds/cuts.js` (needs Chrome).

`npm.cmd run deploy` builds from this computer, so it needs `effects.aac` to be here.
