# Tchou-Rex

[Play Tchou-Rex](https://phelineg.github.io/tchou-rex/)

Choose an illustrated destination to play in French, Swedish or British English. The station, building site, castle, dinosaur valley, harbour, airport, forest, farm and space are all available from the start. Tap the folded map to switch destinations. A small play symbol marks a guided trip in progress.

At a destination, tap the dinosaur for a greeting, the red button for a five-activity trip, or a wooden tile for five practice tasks. A completed set earns a choice of stickers until all nine on that destination's page are collected. Tap a sticker to hear its name or drag it to move it. Open the album from the main menu to see all nine pages and their sticker counts.

The new trips include picture sequences, matching pairs, spotting the odd picture and putting numbers in order. In reading practice, children can match a picture to a word and a word to a picture.

At the building site, try **Logique** to assemble the castle, house and lorry. Tap the matching shape or drag it into the golden outline. Under **Compter**, tap each object once to count aloud. Number exercises gradually use larger quantities after three unassisted answers and step back when a hint is needed twice. The sticker reward stays the same.

## Try it locally

Open [app/index.html](app/index.html) directly for a quick preview. For offline installation and stable storage, serve the app directory from a consistent address. No build or package manager is required.

```powershell
python -m http.server 4188 --bind 127.0.0.1 --directory app
```

Open [the local app](http://127.0.0.1:4188/). This address works only on the computer running the server.

## Put it on the iPad

1. Open [Tchou-Rex](https://phelineg.github.io/tchou-rex/) in iPad Safari. Use **Share → Add to Home Screen** and enable **Open as Web App** when available.
2. Launch from the new icon while connected. Allow the initial download to finish. Use this same icon for later sessions so that the local progress stays together.
3. Check the greeting in each language, then try another session in airplane mode. The device supplies the voices. Voice quality, availability and offline playback depend on the voices installed on the iPad. The app prefers a local voice matching the selected locale. Sound controls automatic prompts. The listen button explicitly requests playback.

## What this version remembers

The browser stores the language, sound and letter case preferences, completed steps and rounds per activity, and the sticker positions. The current unfinished drawing restarts when switching words or leaving the page. Progress belongs to this browser installation. Clearing site data or removing the app may erase it. There is no account, sync, microphone, tracking SDK or app server. The system speech service handles the supplied exercise text.

## Development

- The app uses plain JavaScript with no runtime dependencies. The release includes local copies of Nunito, Lilita One and Fraunces with licences in the assets folder.
- Pushing to `main` publishes the contents of the `app` folder via GitHub Actions.
- Destination data and translations are in `app/worlds.js`. The two original lessons and the activity generator are in `app/lessons.js`. Letter paths are in `app/trace.js`. Tracing checks 80% centreline coverage per letter, including at least 55% of each component. It accepts strokes in any order.
- Update the cache version in `app/worker.js` whenever changing a release and add new assets to its list. Reopen after closing earlier instances to pick up a waiting service worker.
- The smoke test needs Node.js, Chrome and playwright-core. Install the test library with `npm install --no-save playwright-core`. With the server running, use `node tests/play.cjs`. It creates an isolated browser context and saves screenshots under `.qa`.

The nine destinations contain 86 illustrated vocabulary entries and 81 collectible stickers. Each saves its own progress and sticker positions. The original two destinations retain their storage layout from earlier releases.
