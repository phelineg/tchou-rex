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
// Separators mark spoken syllables for the reveal, never split words mechanically.
const vocabulary = [
  ['toy5','train','tåg','train'], ['prize5','gare','sta|tion','sta|tion'],
  ['prize7','bus','buss','bus'], ['toy7','va|lise','väs|ka','suit|case'],
  ['toy8','wa|gon','vagn','car|riage'], ['toy6','hor|loge','kloc|ka','clock'],
  ['prize2','a|vion','flyg|plan','plane'], ['prize4','ba|teau','båt','boat'],
  ['toy0','livre','bok','book'], ['toy1','cra|yon','pen|na','pen|cil'],
  ['prize8','gâ|teau','tår|ta','cake'], ['prize3','pel|le|teuse','gräv|ma|skin','dig|ger'],
  ['prize6','bal|lon','bal|long','bal|loon'], ['prize1','di|no|saure','di|no|sau|rie','di|no|saur']
];
const stickerNames = [
  ['Train en or','Guldtåg','Golden train'],['Tchou-Rex','Tchou-Rex','Tchou-Rex'],
  ['Avion','Flygplan','Plane'],['Pelleteuse','Grävmaskin','Digger'],['Bateau','Båt','Boat'],
  ['Gare','Station','Station'],['Montgolfière','Luftballong','Hot-air balloon'],
  ['Bus','Buss','Bus'],['Gâteau','Tårta','Cake']
];
const shapeNames = [
  ['cercle','carré','triangle'],['cirkel','kvadrat','triangel'],['circle','square','triangle']
];
const practice = [
  ['read','read','read','read','read'],['write','write','write','write','write'],
  ['count','add','count','add','add'],['pattern','shapes','pattern','shapes','pattern']
];
function lesson(mode,step,round) {
  const type = (practice[mode] || ['read','write','count','add','pattern'])[step];
  const n = mode===-1 ? round : round*5+step;
  const word = n % vocabulary.length;
  const a = 3 + n%3, b = 2 + Math.floor(n/3)%4;
  const count = 4 + n%5;
  const base = [[0,1],[1,1,0],[0,2,1],[2,0,0,1]][n%4];
  const pattern = Array.from({length:6},(_,i)=>base[i%base.length]);
  const solution = {read:word,write:word,add:a+b,count,shapes:n%3,pattern:pattern.pop()}[type];
  const answers = type==='read' ? [word,(word+3)%14,(word+7)%14] :
    ['add','count'].includes(type) ? [solution,solution-1,solution+1] : [0,1,2];
  const shift = (step+round+2)%3;
  return {type,n,word,a,b,count,pattern,solution,answers:answers.slice(shift).concat(answers.slice(0,shift))};
}
