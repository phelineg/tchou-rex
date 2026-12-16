'use strict';
const languages = ['fr-FR','sv-SE','en-GB'];
const names = ['Français','Svenska','English'];
const copy = [
  {
    place:'La gare', daily:'L’aventure du jour', go:'En route !', resume:'Continuer', album:'Mon carnet',
    free:'Mes activités', subjects:['Lire','Écrire','Compter','Logique'], back:'Accueil',
    hello:'Coucou, c’est Tchou-Rex ! En route pour la gare !', voice:'Activer le son', mute:'Couper le son',
    repeat:'Écouter', language:'Langue', close:'Fermer', next:'Suite', retry:'Recommencer',
    read:'Trouve le bon mot.', write:'Trace le mot.', count:'Combien de wagons ?',
    add:'Combien de valises en tout ?', pattern:'Et après ?', shapes:'Trouve la même forme.',
    hint:'Regarde bien. On essaie ensemble ?', help:'Suis le point doré avec ton doigt.',
    yes:['Bravo !','Tu as trouvé !','Super !'], award:'Choisis ton autocollant !', done:'Ton carnet est complet !',
    empty:'Une aventure et tu pourras choisir ton premier autocollant !', drag:'Déplace tes autocollants avec ton doigt.',
    speechError:'La voix française est indisponible sur cet appareil.',saveError:'La progression ne peut pas être enregistrée ici.',
    upper:'Majuscules',lower:'Minuscules', finish:'Finir', see:'Mon carnet'
  },
  {
    place:'Stationen', daily:'Dagens äventyr', go:'Nu kör vi!', resume:'Fortsätt', album:'Min bok',
    free:'Mina aktiviteter', subjects:['Läsa','Skriva','Räkna','Logik'], back:'Hem',
    hello:'Hej, det är jag, Tchou-Rex! Nu åker vi till stationen!', voice:'Slå på ljudet', mute:'Stäng av ljudet',
    repeat:'Lyssna', language:'Språk', close:'Stäng', next:'Nästa', retry:'Börja om',
    read:'Hitta rätt ord.', write:'Spåra ordet.', count:'Hur många vagnar?',
    add:'Hur många väskor är det totalt?', pattern:'Vad kommer sedan?', shapes:'Hitta samma form.',
    hint:'Titta noga. Ska vi försöka tillsammans?', help:'Följ den gula pricken med fingret.',
    yes:['Bra jobbat!','Du hittade rätt!','Toppen!'], award:'Välj ett klistermärke!', done:'Din bok är full!',
    empty:'Gör ett äventyr så får du välja ditt första klistermärke!', drag:'Flytta dina klistermärken med fingret.',
    speechError:'Svensk röst är inte tillgänglig på enheten.',saveError:'Det går inte att spara här.',
    upper:'Stora bokstäver',lower:'Små bokstäver', finish:'Klar', see:'Min bok'
  },
  {
    place:'The station', daily:'Today’s adventure', go:'Let’s go!', resume:'Continue', album:'My album',
    free:'My activities', subjects:['Read','Write','Count','Logic'], back:'Home',
    hello:'Hi, it’s Tchou-Rex! Let’s go to the station!', voice:'Sound on', mute:'Sound off',
    repeat:'Listen', language:'Language', close:'Close', next:'Next', retry:'Start again',
    read:'Find the right word.', write:'Trace the word.', count:'How many carriages?',
    add:'How many suitcases altogether?', pattern:'What comes next?', shapes:'Find the same shape.',
    hint:'Look closely. Shall we try together?', help:'Follow the golden dot with your finger.',
    yes:['Well done!','You found it!','Brilliant!'], award:'Choose a sticker!', done:'Your album is full!',
    empty:'Finish an adventure to choose your first sticker!', drag:'Move your stickers with your finger.',
    speechError:'A British English voice is unavailable on this device.', saveError:'Progress cannot be saved here.',
    upper:'Capital letters',lower:'Small letters', finish:'Finish', see:'My album'
  }
];
const siteCopy = [
  {
    place:'Le chantier', hello:'Coucou ! C’est Tchou-Rex. On construit ensemble ?',
    count:'Combien de cônes ?',add:'Combien de briques en tout ?',take:'Combien de briques reste-t-il ?',
    build:['Construis le château !','Construis la maison !','Construis le camion !'],
    fit:'Choisis la forme qui va dans le contour doré.',done:'La page du chantier est complète !'
  },
  {
    place:'Bygget', hello:'Hej! Det är jag, Tchou-Rex. Ska vi bygga tillsammans?',
    count:'Hur många koner?',add:'Hur många tegelstenar är det totalt?',take:'Hur många tegelstenar är kvar?',
    build:['Bygg slottet!','Bygg huset!','Bygg lastbilen!'],
    fit:'Välj formen som passar i den gula ramen.',done:'Byggsidan är full!'
  },
  {
    place:'Building site', hello:'Hi, it’s Tchou-Rex! Let’s build together!',
    count:'How many cones?',add:'How many bricks altogether?',take:'How many bricks are left?',
    build:['Build the castle!','Build the house!','Build the lorry!'],
    fit:'Choose the shape that fits the golden outline.',done:'Your building site page is complete!'
  }
];
const stationDone=['La page de la gare est complète !','Stationssidan är full!','Your station page is complete!'];
// Separators mark spoken syllables for the reveal, never split words mechanically.
const vocabulary = [
  ['toy5','train','tåg','train'], ['prize5','gare','sta|tion','sta|tion'],
  ['prize7','bus','buss','bus'], ['toy7','va|lise','väs|ka','suit|case'],
  ['toy8','wa|gon','vagn','car|riage'], ['toy6','hor|loge','kloc|ka','clock'],
  ['prize2','a|vion','flyg|plan','plane'], ['prize4','ba|teau','båt','boat'],
  ['toy0','livre','bok','book'], ['toy1','cra|yon','pen|na','pen|cil'],
  ['prize8','gâ|teau','tår|ta','cake'], ['prize3','pel|le|teuse','gräv|ma|skin','dig|ger'],
  ['prize6','bal|lon','bal|long','bal|loon'], ['prize1','di|no|saure','di|no|sau|rie','di|no|saur'],
  ['prize9','grue','kran','crane'], ['prize10','ca|mion','last|bil','lor|ry'],
  ['prize15','mai|son','hus','house'], ['prize11','brique','te|gel|sten','brick'],
  ['prize12','casque','hjälm','hel|met'], ['prize14','cône','kon','cone'],
  ['prize16','mail|let','klub|ba','mal|let'], ['prize13','brou|ette','skott|kär|ra','wheel|bar|row'],
  ['prize17','bé|ton|nière','be|tong|bil','mix|er']
];
const stickerNames = [
  ['Train en or','Guldtåg','Golden train'],['Tchou-Rex','Tchou-Rex','Tchou-Rex'],
  ['Avion','Flygplan','Plane'],['Pelleteuse','Grävmaskin','Digger'],['Bateau','Båt','Boat'],
  ['Gare','Station','Station'],['Montgolfière','Luftballong','Hot-air balloon'],
  ['Bus','Buss','Bus'],['Gâteau','Tårta','Cake'],
  ['Grue','Kran','Crane'],['Camion','Lastbil','Lorry'],['Brique','Tegelsten','Brick'],
  ['Casque','Hjälm','Hard hat'],['Brouette','Skottkärra','Wheelbarrow'],['Cône','Kon','Cone'],
  ['Maison','Hus','House'],['Maillet','Klubba','Mallet'],['Bétonnière','Betongbil','Concrete mixer']
];
const shapeNames = [
  ['cercle','carré','triangle'],['cirkel','kvadrat','triangel'],['circle','square','triangle']
];
function activity(mode,step,round,world,original){
  const site=world.id==='site';
  const finale=world.finale||(site?'build':'pattern');
  const puzzles=[finale,...['pairs','pictures','difference','order','shapes','pattern'].filter(t=>t!==finale)];
  if(original){
    const cycle=puzzles.slice(0,world.finale==='build'?5:4);
    if(mode===-1)return ['read','write','count',site&&round%2?'take':'add',world.finale?cycle[round%cycle.length]:finale][step];
    if(mode===0)return step%2?'match':'read';
    if(mode===1)return 'write';
    if(mode===2)return ['count','add','count',site?'take':'add','add'][step];
    if(site)return ['build','pattern','build','shapes','build'][step];
    return world.finale?cycle[(step+round)%cycle.length]:step%2?'shapes':'pattern';
  }
  const rotation=sets=>sets[round%sets.length][step];
  switch(mode){
    case 0:return rotation([
      ['read','match','initial','chunks','read'],
      ['chunks','read','match','twins','initial']
    ]);
    case 1:return rotation([
      ['write','write','twins','spell','write'],
      ['spell','write','initial','write','twins']
    ]);
    case 2:
      if(site&&!round)return ['count','add','count','take','add'][step];
      return rotation([
        ['count','compare','add','line','collect'],
        ['take','line','compare','collect','add'],
        ['collect','take','count','compare','line']
      ]);
    case 3:{
      if(site&&!round)return ['build','pattern','build','shapes','build'][step];
      const puzzle=i=>puzzles[(round*2+i)%puzzles.length];
      return [puzzle(0),'position',puzzle(1),'mosaic','size'][step];
    }
    default:return rotation([
      ['read','write','count','add',puzzles[Math.floor(round/4)%puzzles.length]],
      ['read','write','collect','take','position'],
      ['initial','spell','compare','line','mosaic'],
      ['chunks','write','count','add','size']
    ]);
  }
}
function lesson(mode,step,round,world,legacyLevel=0,skills={},original=false,manual=-1) {
  const site=world.id==='site';
  const type=activity(mode,step,round,world,original);
  const numeric=['count','add','take','order'].includes(type);
  const level=manual>=0?manual:skills[Learning.skillFor(type)]?.level??(numeric?legacyLevel:0);
  const n = mode===-1 ? round : round*5+step;
  const project=world.id==='castle'?0:(mode===3?round+Math.floor(step/2):round)%3;
  const {offset,size}=world;
  const word = offset+n%size;
  const a = type==='take'?4+n%3+level:Math.min(5,(site?2:3)+n%3+level);
  const b = type==='take'?1+Math.floor(n/3)%3:Math.min(5,2+Math.floor(n/3)%3+level);
  const count = Math.min(10,4+(mode===2?round+step:n)%5+level);
  const base = [[0,1],[1,1,0],[0,2,1],[2,0,0,1]][level+n%(4-level)];
  const pattern = Array.from({length:6},(_,i)=>base[i%base.length]);
  const next=pattern.pop();
  const solution = {read:word,match:word,write:word,add:a+b,take:a-b,count,shapes:n%3,pattern:next,pictures:next}[type];
  const pictures=[word,offset+(n+3)%size,offset+(n+7)%size];
  const answers = ['read','match'].includes(type) ? pictures :
    ['add','count','take'].includes(type) ? [solution,solution-1,solution+1] : [0,1,2];
  const shift = (step+round+2)%3;
  return {type,n,level,word,a,b,count,pattern,solution,project,pictures,answers:answers.slice(shift).concat(answers.slice(0,shift))};
}
