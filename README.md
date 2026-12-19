# Deep Time

An interactive timeline of Earth's history, from planetary formation to the present. Open [index.html](index.html) directly in a modern browser. The compiled script, illustrations and fonts are included, so the timeline works offline. External references require internet access.

## Exploring

Select a circular thumbnail, drag the row to browse, or swipe the main scene. The arrow keys move between events. Home and End jump to the beginning and end. Play advances every 8.5 seconds. Ambient audio is optional and starts muted.

The timeline includes 17 dated milestones and 18 concepts. At least one small circle appears between each pair of milestones. Select it and choose **Explore concept** for a labeled diagram, a question and two sources.

The colored overview measures elapsed time since Earth formed, with eon boundaries from the [International Commission on Stratigraphy](https://stratigraphy.org/chart/). Select an eon to jump to its first featured event. The position marker disappears for concepts. Their order is thematic. For example, the fire panel follows Homo sapiens even though earlier humans already tended fires.

## Concept guide

| After | Explore | Before |
| --- | --- | --- |
| Earth forms | [The Giant Impact](index.html#collision) | Moon forms |
| Moon forms | [A Cooling Planet](index.html#rain) | Early oceans |
| Early oceans | [Abiogenesis](index.html#abiogenesis) | Early life |
| Early life | [Photosynthesis](index.html#sunlight) | Oxygen rises |
| Oxygen rises | [Endosymbiosis](index.html#symbiosis) | Complex cells |
| Complex cells | [Multicellularity](index.html#manycells) | Snowball Earth |
| Snowball Earth | [The Great Thaw](index.html#thaw) | Ediacaran life |
| Ediacaran life | [Living Armor](index.html#shells) | Cambrian seas |
| Cambrian seas | [Early Vertebrates](index.html#fish) | Land plants |
| Land plants | [Vascular Plants](index.html#xylem) | Early forests |
| Early forests | [Coal Formation](index.html#coal) | Great Dying |
| Great Dying | [Life Rebounds](index.html#recovery) | Dinosaurs appear |
| Dinosaurs appear | [Before Flight](index.html#feathers) | Early birds |
| Early birds | [Flower Partners](index.html#pollination) | Asteroid impact |
| Asteroid impact | [Mammals Diversify](index.html#mammals) | Homo sapiens |
| Homo sapiens | [Control of Fire](index.html#fire), [Invention of Writing](index.html#writing) | Earth today |
| Earth today | [Rise of Artificial Intelligence](index.html#ai) | End of timeline |

## Running the Node.js app

Use Node.js 20 or newer with npm. The server uses built-in Node modules and the repository includes the compiled browser code. From the project directory, run

```sh
npm start
```

Open [the timeline](http://127.0.0.1:3000/) in your browser. Press Ctrl+C in the terminal to stop the server. Hosting platforms can supply `PORT`. When `PORT` is set or `NODE_ENV=production`, the server listens on all IPv4 interfaces.

## Hostinger

Deploy the repository root as a **Node.js Web App** with the **Other** framework preset. Choose `main`, set **Entry file** to `app.js`, select **None** for the build command and leave the output directory blank. If a start command is requested, use `npm start`. Leave the host's assigned port in place.

The Node server in `app.js` serves the site. Browsers load `timeline.js` from `index.html`. After editing TypeScript, run `npm run build` and include the updated `timeline.js` in the same commit as the source changes.

## Development

Run `npm ci` once to install the development tools.

- `npm run dev` starts esbuild on port 3000 for local editing. Stop the Node server first. Refresh the browser to see TypeScript changes.
- `npm run check` runs strict TypeScript checks.
- `npm run build` type-checks and regenerates the browser bundle, `timeline.js`.
- `npm test` builds the project and verifies the HTTP server, chronological order, concept coverage, eon boundaries, date formatting, assets and reference URLs.

For static hosting, copy `index.html`, `styles.css`, `timeline.js` and the `assets` directory together.

## Editing events

Edit [src/history.ts](src/history.ts). Ages are approximate and expressed in millions of years before the present. Keep the events in descending age order. Give each a unique lowercase ID and add matching WebP files under `assets/scenes` and `assets/thumbs`. Each event has a reference for further reading. The event controls, labels and positions are computed from the data.

Place concepts directly between the milestones in reading order. Set `age` to `null` and add the topic, diagram filename and description, explanation, question, answer and further reading. Keep the diagram SVG in `assets/`.

[Main interaction logic](src/main.ts) and [optional audio](src/audio.ts) use browser APIs. Only TypeScript and esbuild are needed for development. Rebuild after changing the TypeScript files. Avoid hand-editing the generated script.

## Artwork and credits

The illustrations are AI-generated interpretations. See the [artwork notes and prompts](docs/artwork.md). The bundled Newsreader and DM Sans fonts include their SIL Open Font Licenses in [assets/fonts](assets/fonts).
