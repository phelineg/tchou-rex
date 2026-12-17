# Tchou-Rex

[Play Tchou-Rex](https://phelineg.github.io/tchou-rex/)

Tap a circle on the map to play in French, Swedish or British English. The station, building site, castle, dinosaur valley, harbour, airport, forest, farm and space are all available from the start. The Gaulish village, town, garage and underwater world are scenery for future adventures.

Tap the folded map (**Carte**, **Karta** or **Map**) to switch destinations. A small play symbol marks a guided trip in progress. A little book marks a sticker waiting to be chosen. Turn the iPad to see the map in landscape or portrait.

At a destination, tap the dinosaur for a greeting, the red button for a five-activity trip, or a wooden tile for five practice tasks. A completed set earns a choice of stickers until all nine on that destination's page are collected. Tap a sticker to hear its name or drag it to move it. Open the album from the main menu to see all nine pages and their sticker counts.

## Destination challenges

Open a destination and tap the green tile with a gold star. Each game has its own set, three adaptive levels and a row in the parent report. A completed set earns the usual destination sticker while space remains in the album.

| Destination | How to play |
| --- | --- |
| La gare | Tap or drag numbered carriages to extend the train in order. |
| Le chantier | Use the plan to find each block for the highlighted space. |
| Le château | Tap the golden dots to move the horse through the maze, then tap the castle. |
| Les dinos | Match the loose bones to the highlighted parts of a dinosaur skeleton. |
| Le port | Add the right group of crates to reach the total on the ship. |
| L’aéroport | Follow the arrow sequence one step at a time to land the plane. |
| La forêt | Identify an animal by its illustrated tracks. Tap the book to see the key when it is hidden. |
| La ferme | Tap an animal or drag a carrot to its bowl until everyone has an equal share. |
| L’espace | Choose arrows to programme the rover. Undo removes one arrow. Play runs the route and keeps the useful steps if a turn needs changing. |

## Practice activities

The four wooden tiles rotate activities in sets of five by default. Each destination uses its own illustrations.

| Tile | Activities |
| --- | --- |
| Lire | Match words and pictures, find a missing letter and tap syllables in order. |
| Écrire | Trace a word with a finger, match uppercase and lowercase letters and spell words with tiles. Either copy of a repeated letter works. |
| Compter | Count, add, subtract, compare groups, find a missing number and select an exact quantity. Tap a selected object again to remove it, then use the tick to check. |
| Logique | Compare sizes, place a picture above, below or beside a star by tapping or dragging, copy a mosaic, and play the original puzzles. |

Guided trips pair a word activity with tracing or spelling, then mix in number games and a puzzle. After the first trip, new combinations rotate in. At the building site, the first maths and logic sets retain their original themes.

At the building site, try **Logique** to assemble the castle, house and lorry. Tap the matching shape or drag it into the golden outline. Under **Compter**, tap each object once to count aloud.

## Parent zone and adaptive practice

On the map, tap the padlock at the top right and solve the addition question. Use the three language tabs to review word recognition, tracing, and uppercase and lowercase letters. These tabs leave the child's chosen language unchanged. Expand either word total to see the words attempted. The totals count familiar items out of the vocabulary and letters available in each language.

- Three consecutive successes without retries turn an item green. Tracing measures how closely a finger follows the guides. It does not assess independent handwriting.
- A word that needed another attempt returns sooner. Spacing increases with success, using completed activities and time since practice. A difficult letter can influence the next word in another destination. Guided trips keep reading and tracing paired.
- Counting, addition, subtraction and number order adapt separately across languages. Three first-try successes move each skill up a level. Two retries in a single exercise move it down one level. Some puzzles also gain more cards or more complex patterns. Everyone earns the same stickers.
- The new language activities have separate results for each language. Word-building guides fade with practice and reappear after a retry. Number sequences can reach 30, and mosaics grow from four to nine spaces.
- The report includes shared maths and logic results, the last 12 completed exercises and an idea for practising together away from the screen.

### Settings and favourite words

In **Réglages** (Settings), choose automatic difficulty or fix a level for activities with three difficulty levels. Choose uppercase or lowercase print, enable subjects and select three, five or seven exercises per set. Keep at least one of the four core subjects enabled for guided trips. The length changes for new sets. Sets with recorded progress keep their length.

Select a voice for each language and preview the speech speed. The app falls back to an available voice if the chosen one is missing. Voice availability depends on the device.

In **Mes mots** (My words), choose a language and add up to 100 words or names per language. Each entry can contain up to 12 characters with supported letters, spaces, hyphens and apostrophes. Use the **Mes mots** button beside the practice heading in any destination for matching and tracing. The button appears when the current language has words and reading or writing is enabled. Removing a personal word clears its detailed history while keeping overall exercise totals and earned stickers.

### Backup and restore

1. Open **Sauvegarde** (Backup), tap **Exporter une copie**, and save the JSON file in Files. This unencrypted file includes personal words, learning records, settings, sticker positions and set progress. Keep it private.
2. To restore on this or another device, open Tchou-Rex in the installation you want to use. Choose **Sauvegarde → Choisir un fichier** and select that file.
3. Check the date and counts. Restoring replaces the current local save. Export it first if you want to keep it. Tap **Remplacer les données** and enter the displayed code to confirm. A cancelled restore or an invalid file leaves the current save unchanged.

To clear a test run, scroll to **Tout réinitialiser** (Reset everything), enter the four-digit number shown and confirm. This permanently deletes all Tchou-Rex learning records, trip progress, stickers and preferences in this installation. It leaves the offline files and other browser data in place.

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

During play, Tchou-Rex blocks pinch zoom and keeps the page still when everything fits. A small finger slip can still select the same button. Shorter screens can scroll to reach the remaining controls. The parent zone keeps normal scrolling and zoom.

## What this version remembers

The browser stores the language, sound and letter case preferences, completed steps and rounds per activity, and the sticker positions. The current unfinished drawing restarts when switching words or leaving the page. Progress belongs to this browser installation. Clearing site data or removing the app may erase it. There is no account, sync, microphone, tracking SDK or app server. The system speech service handles the supplied exercise text.

## Development

- The app uses plain JavaScript with no runtime dependencies. The release includes local copies of Nunito, Lilita One and Fraunces with licences in the assets folder.
- Pushing to `main` publishes the contents of the `app` folder via GitHub Actions.
- Destination data and translations are in `app/worlds.js`. The two original lessons and the activity generator are in `app/lessons.js`. Letter paths are in `app/trace.js`. Tracing checks 80% centreline coverage per letter, including at least 55% of each component. It accepts strokes in any order.
- Update the cache version in `app/worker.js` whenever changing a release and add new assets to its list. Reopen after closing earlier instances to pick up a waiting service worker.
- Run `node tests/touch.cjs` to check touch gestures in Chrome. With Playwright WebKit installed, `node tests/touch.cjs --webkit` also checks taps, pointer interactions and simulated gesture events.
- The tests need Node.js, Chrome and playwright-core. Install the test library with `npm install --no-save playwright-core`. With the server running, use `node tests/map.cjs`, `node tests/play.cjs`, `node tests/activities.cjs`, `node tests/missions.cjs`, `node tests/parents.cjs` and `node tests/family.cjs`. Each uses an isolated browser context and saves screenshots under `.qa`. Reset and restore tests use disposable data.

The nine destinations contain 86 illustrated vocabulary entries and 81 collectible stickers. Each saves its own progress and sticker positions. The original two destinations retain their storage layout from earlier releases.
