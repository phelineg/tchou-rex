// Atomic-number order. Each row has a symbol, three names and three reading prompts.
const rows = `H Hydrogen Hydrogène Väte|The Sun turns hydrogen into helium and shines.|Le Soleil transforme l’hydrogène en hélium et brille.|Solen omvandlar väte till helium och lyser.
He Helium Hélium Helium|A helium balloon floats because helium is lighter than air.|Un ballon d’hélium monte car ce gaz est plus léger que l’air.|En heliumballong stiger för att helium är lättare än luft.
Li Lithium Lithium Litium|Lithium helps rechargeable batteries store energy.|Le lithium aide les batteries à stocker de l’énergie.|Litium hjälper laddbara batterier att lagra energi.
Be Beryllium Béryllium Beryllium|The Webb space telescope has mirrors made of beryllium coated in gold.|Les miroirs du télescope Webb sont en béryllium recouvert d’or.|Webbteleskopets speglar är av beryllium med ett lager guld.
B Boron Bore Bor|Boron helps some glass stand up to heat.|Le bore aide certains verres à résister à la chaleur.|Bor gör att vissa sorters glas tål värme.
C Carbon Carbone Kol|Pencil graphite and sparkling diamonds are both made of carbon!|La mine en graphite et le diamant sont tous les deux faits de carbone !|Grafiten i en penna och en glittrande diamant består båda av kol!
N Nitrogen Azote Kväve|Most of the air around you is nitrogen.|L’air qui t’entoure contient surtout de l’azote.|Det mesta av luften omkring dig är kväve.
O Oxygen Oxygène Syre|Divers carry air with oxygen so they can breathe underwater.|Les plongeurs emportent de l’air qui contient de l’oxygène pour respirer sous l’eau.|Dykare har med sig luft med syre för att kunna andas under vatten.
F Fluorine Fluor Fluor|Fluoride in toothpaste helps protect teeth. Pure fluorine is a dangerous gas.|Le fluorure du dentifrice protège les dents. Le fluor pur est un gaz dangereux.|Fluorid i tandkräm skyddar tänderna. Rent fluor är en farlig gas.
Ne Neon Néon Neon|Electricity makes neon glow red-orange in a glass tube.|Dans un tube, l’électricité fait briller le néon en rouge orangé.|Ström får neon att lysa orangerött i ett glasrör.
Na Sodium Sodium Natrium|Sodium and chlorine combine to make salt. Sodium metal reacts fiercely with water.|Le sodium et le chlore forment le sel. Le sodium métal réagit très fort avec l’eau.|Natrium och klor bildar salt. Metallen natrium reagerar kraftigt med vatten.
Mg Magnesium Magnésium Magnesium|Magnesium helps leaves catch sunlight.|Le magnésium aide les feuilles à capter la lumière du Soleil.|Magnesium hjälper blad att fånga solljus.
Al Aluminium Aluminium Aluminium|Light aluminium can be rolled into very thin foil.|On peut aplatir l’aluminium pour en faire une feuille très fine.|Lätt aluminium kan plattas till mycket tunn folie.
Si Silicon Silicium Kisel|Tiny computer chips are made with silicon.|On utilise le silicium pour fabriquer de minuscules puces électroniques.|Kisel används i små datorchip.
P Phosphorus Phosphore Fosfor|Your bones contain phosphorus and calcium.|Tes os contiennent du phosphore et du calcium.|Ditt skelett innehåller fosfor och kalcium.
S Sulfur Soufre Svavel|Bright yellow sulfur crystals can grow near volcanoes.|Des cristaux de soufre jaune peuvent se former près des volcans.|Gula svavelkristaller kan bildas vid vulkaner.
Cl Chlorine Chlore Klor|Chlorine compounds help keep pools clean. Chlorine gas is harmful.|Des composés du chlore nettoient l’eau des piscines. Le chlore gazeux est dangereux.|Klorföreningar håller pooler rena. Klorgas är farlig.
Ar Argon Argon Argon|Some light bulbs are filled with argon gas.|Certaines ampoules sont remplies d’argon.|Vissa glödlampor är fyllda med argon.
K Potassium Potassium Kalium|Bananas contain potassium that helps your muscles work.|Les bananes contiennent du potassium qui aide tes muscles à travailler.|Bananer innehåller kalium som hjälper dina muskler att arbeta.
Ca Calcium Calcium Kalcium|Milk contains calcium. Your body uses it to build strong teeth and bones.|Le lait contient du calcium. Il aide à former des dents et des os solides.|Mjölk innehåller kalcium. Det hjälper dig att bygga starka tänder och ben.
Sc Scandium Scandium Skandium|A little scandium strengthens aluminium in some bicycle frames.|Un peu de scandium renforce l’aluminium de certains vélos.|Lite skandium gör aluminium i vissa cyklar starkare.
Ti Titanium Titane Titan|Titanium is light and strong. It helps aeroplanes fly.|Le titane est léger et solide. On en fait des pièces d’avion.|Titan är lätt och starkt. Det används i flygplan.
V Vanadium Vanadium Vanadin|Vanadium makes steel tools stronger.|Le vanadium renforce l’acier des outils.|Vanadin gör stål i verktyg starkare.
Cr Chromium Chrome Krom|Chromium helps stop steel spoons from rusting.|Le chrome empêche les cuillères en acier de rouiller.|Krom hjälper stålskedar att hålla sig rostfria.
Mn Manganese Manganèse Mangan|Some small batteries use manganese compounds.|Certaines piles contiennent des composés du manganèse.|Vissa batterier innehåller manganföreningar.
Fe Iron Fer Järn|Water and oxygen can turn the surface of an iron chain into rust.|L’eau et l’oxygène peuvent faire rouiller une chaîne en fer.|Vatten och syre kan få en järnkedja att rosta.
Co Cobalt Cobalt Kobolt|Cobalt compounds can turn glass deep blue.|Des composés de cobalt colorent le verre en bleu foncé.|Koboltföreningar kan färga glas mörkblått.
Ni Nickel Nickel Nickel|Many shiny coins contain nickel.|Beaucoup de pièces brillantes contiennent du nickel.|Många blanka mynt innehåller nickel.
Cu Copper Cuivre Koppar|Electricity travels easily through copper wires.|Le courant électrique passe facilement dans les fils de cuivre.|Ström går lätt genom koppartrådar.
Zn Zinc Zinc Zink|A thin coat of zinc protects iron from rust.|Une fine couche de zinc protège le fer de la rouille.|Ett tunt lager zink skyddar järn mot rost.
Ga Gallium Gallium Gallium|Gallium melts on a hot summer day, at about 30 degrees Celsius.|Le gallium fond vers 30 degrés, comme en plein été.|Gallium smälter vid ungefär 30 grader, som en het sommardag.
Ge Germanium Germanium Germanium|Germanium helps some cameras see heat.|Le germanium aide certaines caméras à voir la chaleur.|Germanium hjälper vissa kameror att se värme.
As Arsenic Arsenic Arsenik|Some rocks contain arsenic. Many arsenic compounds are poisonous.|Des roches contiennent de l’arsenic. Beaucoup de ses composés sont toxiques.|Arsenik finns i vissa stenar. Många arsenikföreningar är giftiga.
Se Selenium Sélénium Selen|Your body needs a tiny bit of selenium. Eggs contain some.|Ton corps a besoin d’un tout petit peu de sélénium. Les œufs en contiennent.|Din kropp behöver pyttelite selen. Det finns i ägg.
Br Bromine Brome Brom|Bromine is a red-brown liquid at room temperature.|Le brome est un liquide brun rouge à température ambiante.|Brom är en rödbrun vätska vid rumstemperatur.
Kr Krypton Krypton Krypton|Some camera flashes use krypton.|Certains flashs utilisent du krypton.|Krypton finns i vissa kamerablixtar.
Rb Rubidium Rubidium Rubidium|Some very accurate clocks count vibrations using rubidium atoms.|Des horloges très précises utilisent des atomes de rubidium.|Vissa mycket exakta klockor använder rubidiumatomer.
Sr Strontium Strontium Strontium|Strontium salts give fireworks a bright red colour.|Les sels de strontium donnent un rouge vif aux feux d’artifice.|Strontiumsalter ger fyrverkerier en klarröd färg.
Y Yttrium Yttrium Yttrium|Yttrium is named after Ytterby, a village in Sweden.|Son nom vient d’Ytterby, un village en Suède.|Yttrium har fått sitt namn från Ytterby i Sverige.
Zr Zirconium Zirconium Zirkonium|Zirconium oxide is used to make strong white teeth.|On fabrique des dents solides et blanches avec de l’oxyde de zirconium.|Zirkoniumoxid används för att göra starka vita tänder.
Nb Niobium Niobium Niob|Niobium helps make powerful magnets in hospital scanners.|Le niobium aide à fabriquer les aimants des appareils d’IRM.|Niob används i starka magneter i magnetkameror.
Mo Molybdenum Molybdène Molybden|Molybdenum helps steel stay strong when hot.|Il aide l’acier à rester solide à haute température.|Molybden hjälper stål att hålla sig starkt i värme.
Tc Technetium Technétium Teknetium|Doctors use tiny amounts to take pictures inside the body.|Les médecins en utilisent un tout petit peu pour voir dans le corps.|Läkare använder små mängder för att ta bilder inuti kroppen.
Ru Ruthenium Ruthénium Rutenium|Ruthenium helps make hard-wearing electrical contacts.|Il rend certains contacts électriques plus résistants.|Rutenium gör elektriska kontakter tåliga.
Rh Rhodium Rhodium Rodium|Rhodium helps clean car exhaust gases.|Le rhodium aide à nettoyer les gaz d’échappement.|Rodium hjälper till att rena bilavgaser.
Pd Palladium Palladium Palladium|Palladium metal can soak up hydrogen gas.|Le palladium peut absorber de l’hydrogène.|Palladium kan suga upp vätgas.
Ag Silver Argent Silver|Polished silver reflects light like a mirror.|L’argent poli reflète la lumière comme un miroir.|Putsat silver speglar ljuset som en spegel.
Cd Cadmium Cadmium Kadmium|Some older rechargeable batteries contain toxic cadmium.|Certaines anciennes piles rechargeables contiennent du cadmium toxique.|En del äldre laddbara batterier innehåller giftigt kadmium.
In Indium Indium Indium|A clear layer containing indium helps touchscreens sense your finger.|Une couche transparente avec de l’indium aide les écrans à détecter ton doigt.|Ett genomskinligt lager med indium hjälper pekskärmar att känna ditt finger.
Sn Tin Étain Tenn|A thin layer of tin protects the steel in some food cans.|Une fine couche d’étain protège l’acier de certaines conserves.|Tenn skyddar stålet i vissa konservburkar.
Sb Antimony Antimoine Antimon|Antimony can make soft lead harder.|L’antimoine peut durcir le plomb.|Antimon kan göra mjukt bly hårdare.
Te Tellurium Tellure Tellur|Some solar panels use tellurium compounds to make electricity.|Des panneaux solaires utilisent des composés du tellure pour produire du courant.|Vissa solceller använder tellurföreningar för att skapa el.
I Iodine Iode Jod|A little iodine is added to some table salt for our bodies.|On ajoute un peu d’iode à certains sels de table pour notre corps.|Lite jod tillsätts i vissa sorters salt för kroppens skull.
Xe Xenon Xénon Xenon|Some very bright car headlights use xenon.|Certains phares très brillants utilisent du xénon.|Xenon används i vissa starka bilstrålkastare.
Cs Caesium Césium Cesium|We use caesium atoms to define one second.|Les atomes de césium servent à définir une seconde.|Cesiumatomer används för att bestämma hur lång en sekund är.
Ba Barium Baryum Barium|Barium salts can colour fireworks green.|Les sels de baryum peuvent colorer les feux d’artifice en vert.|Bariumsalter kan färga fyrverkerier gröna.
La Lanthanum Lanthane Lantan|Some special camera lenses contain lanthanum.|Certains objectifs photo contiennent du lanthane.|Lantan finns i vissa kameralinser.
Ce Cerium Cérium Cerium|Cerium oxide is a powder that polishes glass.|L’oxyde de cérium sert à polir le verre.|Ceriumoxid är ett pulver som polerar glas.
Pr Praseodymium Praséodyme Praseodym|Its compounds can tint glass yellow-green.|Ses composés peuvent teinter le verre en jaune-vert.|Dess föreningar kan färga glas gulgrönt.
Nd Neodymium Néodyme Neodym|Tiny strong magnets in headphones often contain neodymium.|Les petits aimants puissants des écouteurs contiennent souvent du néodyme.|Små starka magneter i hörlurar innehåller ofta neodym.
Pm Promethium Prométhium Prometium|This rare element gets its name from Prometheus, a character in a Greek story.|Son nom vient de Prométhée, un personnage d’une histoire grecque.|Namnet kommer från Prometheus i en grekisk saga.
Sm Samarium Samarium Samarium|Samarium helps magnets stay strong even when hot.|Le samarium aide les aimants à rester forts même quand il fait chaud.|Samarium hjälper magneter att vara starka även i värme.
Eu Europium Europium Europium|Europium helps some screens glow red.|L’europium aide certains écrans à briller en rouge.|Europium hjälper vissa skärmar att lysa rött.
Gd Gadolinium Gadolinium Gadolinium|Doctors use special gadolinium compounds to make MRI pictures clearer.|Des composés du gadolinium rendent les images d’IRM plus nettes.|Gadoliniumföreningar kan göra bilder från magnetkameror tydligare.
Tb Terbium Terbium Terbium|Terbium helps some lamps make green light.|Le terbium aide certaines lampes à produire de la lumière verte.|Terbium hjälper vissa lampor att ge grönt ljus.
Dy Dysprosium Dysprosium Dysprosium|Some electric cars use magnets with dysprosium.|Certaines voitures électriques utilisent des aimants au dysprosium.|Vissa elbilar har magneter med dysprosium.
Ho Holmium Holmium Holmium|Holmium is named after Stockholm in Sweden.|Son nom vient de Stockholm, en Suède.|Holmium har fått sitt namn från Stockholm.
Er Erbium Erbium Erbium|Erbium compounds can make glass pink.|Des composés de l’erbium colorent le verre en rose.|Erbiumföreningar kan färga glas rosa.
Tm Thulium Thulium Tulium|Some medical lasers use thulium.|Certains lasers médicaux utilisent du thulium.|Vissa medicinska lasrar använder tulium.
Yb Ytterbium Ytterbium Ytterbium|Ytterbium is another element named after Ytterby in Sweden.|L’ytterbium porte aussi le nom d’Ytterby en Suède.|Även ytterbium har fått sitt namn från Ytterby i Sverige.
Lu Lutetium Lutécium Lutetium|Its name comes from Lutetia, an old name for Paris.|Son nom vient de Lutèce, l’ancien nom de Paris.|Namnet kommer från Lutetia, ett gammalt namn på Paris.
Hf Hafnium Hafnium Hafnium|Its name comes from an old name for Copenhagen.|Son nom vient d’un ancien nom de Copenhague.|Namnet kommer från ett gammalt namn på Köpenhamn.
Ta Tantalum Tantale Tantal|Tantalum helps tiny parts in phones store electric charge.|Le tantale aide des pièces de téléphone à stocker des charges électriques.|Tantal hjälper små delar i mobiler att lagra elektrisk laddning.
W Tungsten Tungstène Volfram|A thin tungsten wire glows inside old-fashioned light bulbs.|Un fil de tungstène brille dans les anciennes ampoules.|En tunn volframtråd lyser i gamla glödlampor.
Re Rhenium Rhénium Rhenium|Rhenium helps jet engines stand up to heat.|Le rhénium aide les moteurs d’avion à résister à la chaleur.|Rhenium hjälper jetmotorer att tåla värme.
Os Osmium Osmium Osmium|A little cube of osmium weighs more than the same size cube of gold!|Un cube d’osmium pèse plus qu’un cube d’or de même taille !|En kub av osmium väger mer än en lika stor kub av guld!
Ir Iridium Iridium Iridium|A thin layer rich in iridium is a clue to the asteroid that hit Earth 66 million years ago.|Une couche riche en iridium est un indice du choc d’un astéroïde il y a 66 millions d’années.|Ett lager med mycket iridium är ett spår efter asteroiden som slog ner för 66 miljoner år sedan.
Pt Platinum Platine Platina|Platinum is a shiny metal used for jewellery.|Le platine est un métal brillant utilisé en bijouterie.|Platina är en blank metall som används i smycken.
Au Gold Or Guld|Gold is so soft that jewellers mix it with other metals to make rings stronger.|L’or est si tendre qu’on le mélange à d’autres métaux pour renforcer les bagues.|Guld är så mjukt att man blandar det med andra metaller för att göra ringar starkare.
Hg Mercury Mercure Kvicksilver|Mercury is a liquid metal at room temperature. It is poisonous.|Le mercure est un métal liquide à température ambiante. Il est toxique.|Kvicksilver är en flytande metall vid rumstemperatur. Den är giftig.
Tl Thallium Thallium Tallium|Its name comes from a green line scientists saw in its light.|Son nom évoque une ligne verte observée dans sa lumière.|Namnet syftar på en grön linje som forskare såg i ljuset från ämnet.
Pb Lead Plomb Bly|Heavy lead helps block X-rays. Lead is poisonous.|Le plomb est lourd et bloque les rayons X. Il est toxique.|Tungt bly skyddar mot röntgenstrålar. Bly är giftigt.
Bi Bismuth Bismuth Vismut|Bismuth crystals can look like tiny rainbow stairs.|Les cristaux de bismuth ressemblent parfois à des escaliers arc-en-ciel.|Vismutkristaller kan se ut som små regnbågstrappor.
Po Polonium Polonium Polonium|Marie Curie named polonium after Poland, where she was born.|Marie Curie a nommé le polonium en souvenir de la Pologne, son pays natal.|Marie Curie gav polonium namn efter Polen där hon föddes.
At Astatine Astate Astat|Only tiny traces of astatine occur in Earth’s crust.|La croûte terrestre ne contient que des traces d’astate.|Det finns bara pyttelite astat i jordskorpan.
Rn Radon Radon Radon|Radon is an invisible gas that can come from rocks.|Le radon est un gaz invisible qui peut venir des roches.|Radon är en osynlig gas som kan komma från berg.
Fr Francium Francium Francium|Marguerite Perey discovered it and named it after France.|Marguerite Perey l’a découvert et lui a donné le nom de la France.|Marguerite Perey upptäckte det och gav det namn efter Frankrike.
Ra Radium Radium Radium|Old clocks once used dangerous radium paint to glow in the dark.|Des horloges brillaient autrefois grâce à une peinture dangereuse au radium.|Förr fick farlig radiumfärg klockor att lysa i mörkret.
Ac Actinium Actinium Aktinium|Its name comes from a Greek word for ray.|Son nom vient d’un mot grec qui veut dire rayon.|Namnet kommer från ett grekiskt ord för stråle.
Th Thorium Thorium Torium|Thorium is named after Thor, the god of thunder in old stories.|Son nom vient de Thor, dieu du tonnerre dans les légendes.|Torium har fått sitt namn från åskguden Tor.
Pa Protactinium Protactinium Protaktinium|An atom of protactinium can change into actinium.|Un atome de protactinium peut devenir de l’actinium.|En protaktiniumatom kan bli aktinium.
U Uranium Uranium Uran|Splitting uranium atoms releases heat in nuclear power stations.|Dans les centrales nucléaires, casser des noyaux d’uranium libère de la chaleur.|I kärnkraftverk frigörs värme när urankärnor delas.
Np Neptunium Neptunium Neptunium|Its name comes from the planet Neptune.|Son nom vient de la planète Neptune.|Namnet kommer från planeten Neptunus.
Pu Plutonium Plutonium Plutonium|Heat from plutonium helps power some Mars rovers.|La chaleur du plutonium donne de l’énergie à des robots sur Mars.|Värme från plutonium ger energi till vissa robotar på Mars.
Am Americium Américium Americium|Some smoke alarms use a tiny speck of americium.|Certains détecteurs de fumée contiennent un tout petit peu d’américium.|Vissa brandvarnare använder pyttelite americium.
Cm Curium Curium Curium|Curium honours two scientists, Marie and Pierre Curie.|Son nom rend hommage à Marie et Pierre Curie.|Curium har fått sitt namn efter Marie och Pierre Curie.
Bk Berkelium Berkélium Berkelium|Its name comes from Berkeley, a city in California.|Son nom vient de Berkeley, une ville de Californie.|Namnet kommer från staden Berkeley i Kalifornien.
Cf Californium Californium Californium|Scientists first made it in California.|Des scientifiques l’ont créé en Californie.|Forskare skapade det först i Kalifornien.
Es Einsteinium Einsteinium Einsteinium|Its name honours the scientist Albert Einstein.|Son nom rend hommage au scientifique Albert Einstein.|Namnet hedrar forskaren Albert Einstein.
Fm Fermium Fermium Fermium|It is named after the physicist Enrico Fermi.|Son nom vient du physicien Enrico Fermi.|Namnet kommer från fysikern Enrico Fermi.
Md Mendelevium Mendélévium Mendelevium|Mendeleev helped create the periodic table you see here.|Mendeleïev a aidé à créer le tableau périodique que tu vois ici.|Mendelejev var med och skapade det periodiska systemet som du ser här.
No Nobelium Nobélium Nobelium|It is named after Alfred Nobel, who started the Nobel Prizes.|Son nom vient d’Alfred Nobel, à l’origine des prix Nobel.|Namnet kommer från Alfred Nobel som instiftade Nobelprisen.
Lr Lawrencium Lawrencium Lawrencium|Lawrence invented a machine that speeds up tiny particles.|Lawrence a inventé une machine qui accélère de petites particules.|Lawrence uppfann en maskin som ger små partiklar fart.
Rf Rutherfordium Rutherfordium Rutherfordium|Rutherford showed that atoms have a tiny centre called a nucleus.|Rutherford a montré que les atomes ont un tout petit centre, le noyau.|Rutherford visade att atomer har en liten kärna.
Db Dubnium Dubnium Dubnium|Its name comes from Dubna, a town in Russia.|Son nom vient de Doubna, une ville de Russie.|Namnet kommer från staden Dubna i Ryssland.
Sg Seaborgium Seaborgium Seaborgium|Glenn Seaborg helped discover many heavy elements.|Glenn Seaborg a aidé à découvrir de nombreux éléments lourds.|Glenn Seaborg var med och upptäckte många tunga grundämnen.
Bh Bohrium Bohrium Bohrium|Niels Bohr studied how atoms work.|Niels Bohr a étudié le fonctionnement des atomes.|Niels Bohr undersökte hur atomer fungerar.
Hs Hassium Hassium Hassium|Its name comes from Hesse, a region of Germany.|Son nom vient de la Hesse, une région d’Allemagne.|Namnet kommer från Hessen i Tyskland.
Mt Meitnerium Meitnérium Meitnerium|Lise Meitner helped explain how atomic nuclei split.|Lise Meitner a aidé à expliquer comment les noyaux se divisent.|Lise Meitner hjälpte till att förklara hur atomkärnor delas.
Ds Darmstadtium Darmstadtium Darmstadtium|Scientists first made it in Darmstadt in Germany.|Des scientifiques l’ont créé à Darmstadt en Allemagne.|Forskare skapade det först i Darmstadt i Tyskland.
Rg Roentgenium Roentgenium Röntgenium|Röntgen discovered the X-rays that let us see bones.|Röntgen a découvert les rayons X qui nous permettent de voir les os.|Röntgen upptäckte strålarna som låter oss se skelettet.
Cn Copernicium Copernicium Copernicium|Copernicus explained how Earth goes around the Sun.|Copernic a expliqué comment la Terre tourne autour du Soleil.|Kopernikus förklarade hur jorden rör sig runt solen.
Nh Nihonium Nihonium Nihonium|Nihon means Japan in Japanese.|Nihon signifie Japon en japonais.|Nihon betyder Japan på japanska.
Fl Flerovium Flérovium Flerovium|Its name honours the Flerov laboratory where it was made.|Son nom vient du laboratoire Flerov où il a été créé.|Namnet kommer från Flerovlaboratoriet där det skapades.
Mc Moscovium Moscovium Moskovium|It is named after the region of Moscow.|Son nom vient de la région de Moscou.|Namnet kommer från Moskvaområdet.
Lv Livermorium Livermorium Livermorium|A laboratory in Livermore helped discover it.|Un laboratoire de Livermore a aidé à le découvrir.|Ett laboratorium i Livermore hjälpte till att upptäcka det.
Ts Tennessine Tennesse Tenness|Its name honours research in Tennessee in the USA.|Son nom célèbre la recherche au Tennessee, aux États-Unis.|Namnet hedrar forskning i Tennessee i USA.
Og Oganesson Oganesson Oganesson|At the end of our table, each oganesson atom has 118 protons!|Tout au bout du tableau, chaque atome d’oganesson a 118 protons !|Sist i vårt system har varje oganessonatom 118 protoner!`

const photos = {
  1:'sun',2:'balloons',6:'pencils',8:'diver',10:'neon',11:'salt',13:'foil',14:'chip',
  16:'sulfur',19:'bananas',20:'milk',26:'chain',29:'wire',47:'spoon',74:'filament',
  79:'ring',83:'bismuth'
}

function position(n) {
  if (n >= 57 && n <= 71) return [8,n-54]
  if (n >= 89 && n <= 103) return [9,n-86]
  const row = [2,10,18,36,54,86,118].findIndex(end => n <= end)
  let col = n - [0,2,10,18,36,54,86][row]
  if (row === 0 && col === 2) col = 18
  if ((row === 1 || row === 2) && col > 2) col += 10
  if (row > 4 && col > 2) col -= 14
  return [row+1,col]
}

export const elements = rows.split('\n').map((line,i) => {
  const [head,...facts] = line.split('|')
  const [symbol,...names] = head.split(' ')
  const n = i+1
  const [row,col] = position(n)
  const family = n >= 109 ? 'unknown' :
    col === 18 ? 'noble' : [5,14,32,33,51,52].includes(n) ? 'semi' :
    [1,6,7,8,9,15,16,17,34,35,53,85].includes(n) ? 'other' : 'metal'
  const state = n >= 104 || n === 85 || n === 87 ? 'unknown' :
    [1,2,7,8,9,10,17,18,36,54,86].includes(n) ? 'gas' :
    [35,80].includes(n) ? 'liquid' : 'solid'
  const traits = [state]
  if ([1,3,11,12,16,19,37,55].includes(n)) traits.push('fire')
  if ([3,4,9,11,15,17,19,33,35,37,48,55,80,81,82].includes(n)) traits.push('danger')
  if ([43,61].includes(n) || n >= 84) traits.push('radio')
  if ([44,45,46,75,76,77,78,79,85,87].includes(n)) traits.push('rare')
  if (n >= 95) traits.push('lab')
  const photo = photos[n]
  return {symbol,n,names,facts,row,col,family,traits,photo}
})
