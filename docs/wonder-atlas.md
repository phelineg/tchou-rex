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

## Original artwork

Original planet logo and interface symbols drawn in SVG. Local Nunito fonts include their OFL licence. The built-in image generator produced the following illustrations in `app/wonder-atlas/art/`, encoded as WebP. The two grids use individual frames selected in CSS.

### elements.webp

Portrait orientation 2:3 aspect ratio, full bleed photorealistic cover photograph for a children's museum. A stunning museum mineral photography close-up of a large cluster of sculptural translucent rich violet AMETHYST crystal points with luminous lavender tips surrounded by chunky irregular bright raw metallic gold nuggets and tiny clear quartz crystals, sparkling on a deep saturated midnight blue mineral bed. Center cluster, points upward, lots of depth, luminous cyan blue bokeh backdrop. A little warm sunlight shines from the top left refracting inside crystal. Absolutely dazzling, realistic, tangible. Main subject centered vertically near 45% height. Keep bottom quarter naturally darker for copy added later. Vibrant cinematic color grading, very high quality, no text, no lettering, no icons or graphics or framing.

### volcano.webp

Portrait orientation 2:3 aspect ratio, full bleed photorealistic cover photograph for a children's museum. A magnificent symmetrical steep conical stratovolcano in full eruption from a slight distance, the whole cone and both slopes visible in frame, dramatic brilliant scarlet molten lava rivers down dark basalt slopes and a spectacular bright orange burst of sparks shooting up at summit with glowing billowing smoke against twilight violet blue sky, shadowy forest down below. Place the summit at 40% height. Warm bright sunset horizon. Main subject centered vertically near 45% height. Keep bottom quarter naturally darker for copy added later. Vibrant cinematic color grading, very high quality, no text, no lettering, no icons or graphics or framing.

### dinos.webp

Portrait orientation 2:3 aspect ratio, full bleed photorealistic cover photograph for a children's museum. A beautiful natural history documentary wildlife portrait of a scientifically plausible Tyrannosaurus rex, close up three-quarter profile facing LEFT, very detailed olive moss green and umber pebbled skin, amber eye, powerful jaws slightly open revealing teeth, alert, majestic but calm and friendly for a young child. Huge head fully visible filling center width of frame with snout on left and neck leading out on right. Blurred luminous lush vivid emerald green Cretaceous forest with soft sunbeams through tree ferns behind and fronds around edges, warm rim light. Main subject centered vertically near 45% height. Keep bottom quarter naturally darker for copy added later. Vibrant cinematic color grading, very high quality, no text, no lettering, no icons or graphics or framing.

### inside.webp

Landscape 3:2 scientific museum-quality 3D geological cutaway diorama of a QUIET dormant stratovolcano centered with a flat vertical cross-section across the whole mountain and underground, perfectly FRONT ON. Blue daytime sky, distant hazy hills. Symmetric dark brown rocky triangular cone, small flat crater at precisely horizontal center 23% down image height, flanks reach leafy forest at 64% height. Lower 36% image is solid underground bands of brown rock. Clearly show thin alternating sloping ochre and charcoal layers of lava and ash inside the mountain, parallel to slopes. A SINGLE narrow dark vertical pipe dead center connects crater to the single wide irregular oval shaped glowing orange magma chamber centered at 82% image height beneath mountain. Show no lava above ground, no smoke, no eruption. Clean realistic educational illustration, textures of real rocks, easy to read. Edge-to-edge full bleed, no diagram markings, no labels, no numbers, no text, no lines, no borders.

### gallery.webp

A single 1:1 square natural history paleoart photo atlas contact sheet, exactly 3 columns by 3 rows, NINE EQUAL SQUARE photographs, edge to edge, absolutely NO borders, NO text. Each square shows one realistic living dinosaur's WHOLE BODY in SIDE PROFILE from head to tail against a different sunlit prehistoric natural habitat, centered with margin above and below, very accurate scientific reconstructions. Bright, cinematic, crisp, lush atmospheric landscapes. NO special effects. Strict reading order: TOP LEFT olive Tyrannosaurus rex walking, TOP CENTER Triceratops with 3 horns and frill, TOP RIGHT Stegosaurus red plates and tail spikes. MIDDLE LEFT tall long neck Brachiosaurus reaching up, MIDDLE CENTER tiny feathered Velociraptor running on sandy desert, MIDDLE RIGHT Ankylosaurus armored with club tail. BOTTOM LEFT Spinosaurus in shallow river with tall red sail and crocodilian snout, BOTTOM CENTER Parasaurolophus long curved back crest by a stream, BOTTOM RIGHT Diplodocus slender horizontal long neck and long whip tail. Nine separate perfectly aligned equally sized square photos.

### uses.webp

A square photographic contact sheet of exactly 4 columns by 4 rows, SIXTEEN separate equal square photos in a strict perfectly aligned grid, no borders or gaps, no writing or letters. Striking clear realistic colorful children's science encyclopedia photography. One subject per photo, large close-up centered, softly blurred natural background. Left to right, row one: the Sun in space; colorful floating helium balloons; a pencil drawing on paper; a person swimming underwater with scuba tank. Row two: pink glowing neon tube curved into heart shape; white salt in wooden spoon; silver aluminium foil roll; a microchip. Row three: yellow sulfur crystals; rusty old iron chain; coil of shiny copper wire; bunch of yellow bananas. Row four: glass of milk; a plain gold wedding ring; a shining silver spoon; an incandescent glowing lightbulb. No text anywhere.
