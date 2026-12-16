'use strict';
const navigation = [
  {where:'Où allons-nous ?',map:'Carte',pages:'Choisis une page',done:'Cette page est complète !',
   pairs:'Retrouve les paires.', order:'Touche les nombres dans l’ordre.', pictures:'Quelle image vient après ?',
   difference:'Trouve l’intrus.', match:'Trouve la bonne image.',card:'Carte'},
  {where:'Vart ska vi åka?',map:'Karta',pages:'Välj en sida',done:'Sidan är full!',
   pairs:'Hitta paren.', order:'Tryck på talen i rätt ordning.', pictures:'Vilken bild kommer sedan?',
   difference:'Vilken är annorlunda?', match:'Hitta rätt bild.',card:'Kort'},
  {where:'Where shall we go?',map:'Map',pages:'Choose a page',done:'This page is complete!',
   pairs:'Find the pairs.', order:'Tap the numbers in order.', pictures:'Which picture comes next?',
   difference:'Find the odd one out.', match:'Find the right picture.',card:'Card'}
];

// Marker centres as percentages of the two paintings. Keep the album order
// independent of geography so a new illustration never changes a saved trip.
const locations={
  station:{art:'toy5',wide:[46,53],tall:[60,51]},
  site:{art:'prize3',wide:[37,85],tall:[32,59]},
  castle:{art:'prize25',wide:[43,13],tall:[47,21]},
  valley:{art:'prize1',wide:[20,16],tall:[23,14]},
  port:{art:'prize4',wide:[89,71],tall:[86,77]},
  airport:{art:'prize2',wide:[76,33],tall:[85,38]},
  forest:{art:'prize55',wide:[25,41],tall:[13,44]},
  farm:{art:'prize66',wide:[12,85],tall:[13,80]},
  space:{art:'prize76',wide:[71,12],tall:[69,11]}
};

// The order of each word list follows the illustration sheet. Keep IDs stable for saved albums.
const worlds = [
  {id:'station',names:copy.map(c=>c.place),offset:0,size:14,items:['toy8','toy7']},
  {id:'site',names:siteCopy.map(c=>c.place),offset:14,size:9,items:['prize14','prize11']},
  {
    id:'castle',names:['Le château','Slottet','The castle'],finale:'build',
    welcome:['Le pont est baissé. Entrons dans le château !','Bron är nere. Nu går vi in i slottet!','The bridge is down. Let’s visit the castle!'],
    count:['Combien de drapeaux ?','Hur många flaggor?','How many flags?'],
    add:['Combien de clés en tout ?','Hur många nycklar totalt?','How many keys altogether?'],
    objects:[4,3],words:[
      ['tour','torn','tow|er'],['che|val','häst','horse'],['cou|ronne','kro|na','crown'],
      ['clé','nyc|kel','key'],['dra|peau','flag|ga','flag'],['dra|gon','dra|ke','drag|on'],
      ['roi','kung','king'],['che|va|lier','rid|da|re','knight'],['châ|teau','slott','cas|tle']
    ]
  },
  {
    id:'valley',names:['Les dinos','Dinosaurier','Dino valley'],finale:'pairs',
    welcome:['Regarde ces traces ! Suivons les dinos !','Titta på spåren! Vi följer dinosaurierna!','Look at those footprints! Let’s follow the dinosaurs!'],
    count:['Combien d’œufs ?','Hur många ägg?','How many eggs?'],
    add:['Combien de feuilles en tout ?','Hur många blad totalt?','How many leaves altogether?'],
    objects:[0,4],words:[
      ['œuf','ägg','egg'],['vol|can','vul|kan','vol|ca|no'],['pal|mier','palm','palm'],
      ['fos|sile','fos|sil','fos|sil'],['feuille','blad','leaf'],['trace','spår','track'],
      ['di|no|saure','di|no|sau|rie','di|no|saur'],['ro|cher','sten','rock'],['nid','bo','nest']
    ]
  },
  {
    id:'port',names:['Le port','Hamnen','The harbour'],finale:'pictures',
    welcome:['Bienvenue à bord ! On part en mer !','Välkommen ombord! Nu åker vi ut på havet!','Welcome aboard! Let’s sail out to sea!'],
    count:['Combien de crabes ?','Hur många krabbor?','How many crabs?'],
    add:['Combien de poissons en tout ?','Hur många fiskar totalt?','How many fish altogether?'],
    objects:[2,1],words:[
      ['voi|lier','se|gel|båt','sail|boat'],['pois|son','fisk','fish'],['crabe','krab|ba','crab'],
      ['phare','fyr','light|house'],['co|quil|lage','skal','shell'],['vague','våg','wave'],
      ['ancre','an|ka|re','an|chor'],['ba|leine','val','whale'],['bou|ée','liv|boj','life|buoy']
    ]
  },
  {
    id:'airport',names:['L’aéroport','Flygplatsen','The airport'],finale:'order',
    welcome:['Prêt pour le décollage ? Envolons-nous !','Redo att lyfta? Nu flyger vi!','Ready for take-off? Let’s fly!'],
    count:['Combien de nuages ?','Hur många moln?','How many clouds?'],
    add:['Combien de billets en tout ?','Hur många biljetter totalt?','How many tickets altogether?'],
    objects:[2,5],words:[
      ['va|lise','väs|ka','suit|case'],['a|vion','flyg|plan','plane'],['nu|age','moln','cloud'],
      ['pi|lote','pi|lot','pi|lot'],['hé|li|co|ptère','he|li|kop|ter','hel|i|cop|ter'],['bil|let','bil|jett','tick|et'],
      ['plume','fjä|der','feath|er'],['roue','hjul','wheel'],['bal|lon','bal|long','bal|loon']
    ]
  },
  {
    id:'forest',names:['La forêt','Skogen','The forest'],finale:'difference',
    welcome:['Tout doucement, les animaux sont là !','Smyg försiktigt, här finns djur!','Let’s tiptoe. The animals are here!'],
    count:['Combien de hiboux ?','Hur många ugglor?','How many owls?'],
    add:['Combien de glands en tout ?','Hur många ekollon totalt?','How many acorns altogether?'],
    objects:[2,3],words:[
      ['arbre','träd','tree'],['re|nard','räv','fox'],['hi|bou','ugg|la','owl'],
      ['gland','ek|ol|lon','a|corn'],['hé|ris|son','igel|kott','hedge|hog'],['é|cu|reuil','ek|or|re','squir|rel'],
      ['cham|pi|gnon','svamp','mush|room'],['pomme de pin','kot|te','pine cone'],['ours','björn','bear']
    ]
  },
  {
    id:'farm',names:['La ferme','Gården','The farm'],finale:'pairs',
    welcome:['Montons dans le tracteur !','Hoppa upp i traktorn!','Hop into the tractor!'],
    count:['Combien de canards ?','Hur många ankor?','How many ducks?'],
    add:['Combien de moutons en tout ?','Hur många får totalt?','How many sheep altogether?'],
    objects:[8,5],words:[
      ['vache','ko','cow'],['co|chon','gris','pig'],['chèvre','get','goat'],
      ['trac|teur','trak|tor','trac|tor'],['poule','hö|na','hen'],['mou|ton','får','sheep'],
      ['grange','la|da','barn'],['la|pin','ka|nin','rab|bit'],['ca|nard','an|ka','duck']
    ]
  },
  {
    id:'space',names:['L’espace','Rymden','Space'],finale:'order',
    welcome:['Trois, deux, un, décollage !','Tre, två, ett, nu lyfter vi!','Three, two, one, blast off!'],
    count:['Combien d’étoiles ?','Hur många stjärnor?','How many stars?'],
    add:['Combien de fusées en tout ?','Hur många raketer totalt?','How many rockets altogether?'],
    objects:[1,4],words:[
      ['lune','må|ne','moon'],['é|toile','stjär|na','star'],['so|leil','sol','sun'],
      ['Terre','jor|den','Earth'],['fu|sée','ra|ket','rock|et'],['co|mète','ko|met','com|et'],
      ['Sa|turne','Sa|tur|nus','Sat|urn'],['as|tro|naute','as|tro|naut','as|tro|naut'],['ro|bot','ro|bot','ro|bot']
    ]
  }
];
for(const world of worlds){
  world.firstPrize=world.words?stickerNames.length:world.id==='site'?9:0;
  if(!world.words)continue;
  world.offset=vocabulary.length;
  world.size=world.words.length;
  world.items=world.objects.map(i=>'prize'+(world.firstPrize+i));
  for(const entry of world.words){
    vocabulary.push(['prize'+stickerNames.length,...entry]);
    stickerNames.push(entry.map(w=>w.replaceAll('|','')));
  }
}
function translation(world,lang){
  const {build,fit}=siteCopy[lang];
  const base={...copy[lang],...navigation[lang],build,fit};
  if(world.id==='station')return {...base,done:stationDone[lang]};
  if(world.id==='site')return {...base,...siteCopy[lang]};
  return {...base,place:world.names[lang],hello:world.welcome[lang],count:world.count[lang],
    add:world.add[lang],done:navigation[lang].done};
}
