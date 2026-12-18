# Wonder Atlas

[Open the app](https://phelineg.github.io/tchou-rex/wonder-atlas/)

Serve `app/` with a local HTTP server and open `/wonder-atlas/`. No build step is needed. The Pages workflow publishes this subdirectory with the rest of the site. Update the version in the scoped service worker when changing the files. A separate cache and prefixed local settings keep the two apps independent.

## Science references

The short reading prompts are original summaries. For more detail see the [Royal Society of Chemistry periodic table](https://periodic-table.rsc.org/), [Swedish element list](https://periodiskasystemet.nu/grundamnen), [French element list](https://fr.wikipedia.org/wiki/Tableau_p%C3%A9riodique_des_%C3%A9l%C3%A9ments), [PubChem](https://pubchem.ncbi.nlm.nih.gov/periodic-table/), [Natural History Museum Dino Directory](https://www.nhm.ac.uk/discover/dino-directory.html) and [USGS volcano explanations](https://www.usgs.gov/faqs/how-do-volcanoes-erupt). Dinosaur lengths are estimates. Colours and landscapes are reconstructions. The volcano shows one possible eruption in a simplified cone. Hazard icons highlight selected properties of pure substances and do not provide handling guidance.

## Solar System, Weather and Life Cycles

The new sections use 37 photographs, scientific composites and observation images. The [image register](../app/wonder-atlas/credits.js) supplies the in-app photo credits, source titles, authors and individual licences. Open any enlarged photograph or the photo credits at the bottom of a section for links to the source files and terms. Files are resized and converted to WebP for offline use. The water cycle uses an animated teaching model over Krzysztof Golik’s Lake Tekapo photograph.

- [NASA Solar System overview](https://science.nasa.gov/learn/basics-of-space-flight/chapter1-2/) and [planetary ratios](https://nssdc.gsfc.nasa.gov/planetary/factsheet/planet_table_ratio.html) inform the planet comparisons. The comparison uses approximate equatorial diameter, compensating for photo margins and excluding rings. Distances and thumbnail sizes are illustrative. The Sun is an ultraviolet observation shown in false colour.
- Weather explanations draw on the [USGS water cycle](https://water.usgs.gov/edu/watercycle-kids-adv.html), [National Weather Service lightning science](https://www.weather.gov/safety/lightning-science-overview) and [Met Office fog guide](https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/fog).
- Life cycle sequences show different individuals at successive stages. See [National Park Service monarchs](https://home.nps.gov/articles/000/monarch-butterfly-featured-creature.htm), [Natural History Museum frog development](https://www.nhm.ac.uk/discover/frogspawn-tadpoles-and-froglets.html), [Exploratorium chicken development](https://www.exploratorium.edu/exhibits/live-chicken-embryos) and [Clemson Extension sunflowers](https://hgic.clemson.edu/lets-grow-sunflowers/).

Run `node tests/atlas.cjs` with playwright-core and Chrome installed. Pass a deployed URL as the first argument and optionally `webkit` as the second argument. Tests load the site, disconnect the browser from the network and exercise all six sections.

## Elements, volcanoes and dinosaurs

The 17 illustrated elements use photographs of familiar objects, materials or scientific observations. The cover is a bismuth crystal photographed by [Chad Ajamian](https://commons.wikimedia.org/wiki/File:Rainbow_Bismuth_%28198159087%29.jpeg). The volcano gallery shows seven real landscapes and eruption details. The interactive cross-section is a schematic drawing. It illustrates the underground features that are hidden in a photograph.

The dinosaur plates pair nine life reconstructions with photographs of museum displays or skull casts. The illustrations are interpretations based on fossil evidence. Colours are conjectural. The skeletons can include casts, reconstructed parts and material from other specimens. See the [complete image register](../app/wonder-atlas/credits.js) for the corresponding creators, filenames and reuse terms. The cover shows the Los Angeles Natural History Museum display photographed by Matthew Dillon.

The globe mark, controls and geological section are original SVG drawings. The local Source Serif 4 and Source Sans 3 fonts include their SIL Open Font Licences in the art directory.
