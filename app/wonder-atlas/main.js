import {elements} from './elements.js'
import {dinosaurs,layers,eruption,discoveries,reconstructions,volcanoPhotos} from './topics.js'
import {icon} from './icons.js'
import {animate} from './lava.js'
import {createGuide,covers,labels} from './guide.js'

const root = document.querySelector('#atlas')
const modal = document.querySelector('#detail')
const locales = ['en-GB','fr-FR','sv-SE']
const save = (k,v) => { try { localStorage.setItem('wonder-'+k,JSON.stringify(v)) } catch {} }
const load = (k,fallback) => {
  try { return JSON.parse(localStorage.getItem('wonder-'+k)) ?? fallback } catch { return fallback }
}
let lang = load('language',0)
let sound = load('sound',true)
const saved = new Set(load('favourites',[]))
let fact = 0, step = 0, mode = 'layers', timer, zoom = false, filter = 'all'
let showBones = false
let page, current, stopAnimation, utterance
const words = {
  ...labels,
  field:'Photos|Photos|Foton', animal:'Life reconstruction|Reconstitution|Rekonstruktion',
  skeleton:'Skeleton|Squelette|Skelett', skull:'Skull|Crâne|Skalle',
  museum:'Museum displays can include casts and reconstructed bones.|Les musées exposent aussi des moulages et des os reconstitués.|Museer visar även avgjutningar och rekonstruerade ben.',
  enlarge:'Enlarge image|Agrandir l’image|Förstora bilden',
  model:'Illustrated cross-section|Coupe illustrée|Illustration i genomskärning',
  home:'Home|Accueil|Hem', favourites:'Favourites|Favoris|Favoriter',
  empty:'Tap a heart to save a discovery here.|Touche un cœur pour garder ta découverte ici.|Tryck på ett hjärta för att spara din upptäckt här.',
  title:'What will we explore?|On explore quoi ?|Vad ska vi utforska?',
  elements:'Elements|Éléments|Grundämnen', volcano:'Volcanoes|Volcans|Vulkaner', dinos:'Dinosaurs|Dinosaures|Dinosaurier',
  table:'Periodic table|Tableau périodique|Periodiska systemet',
  question:'What is an element?|C’est quoi, un élément ?|Vad är ett grundämne?',
  explain:'Everything around you is made of tiny atoms. An element has just one kind of atom. Pure gold has only gold atoms. Water has two kinds of atoms, hydrogen and oxygen. Can you find H and O?|Tout autour de toi est fait de minuscules atomes. Un élément contient une seule sorte d’atomes. L’or pur ne contient que des atomes d’or. Dans l’eau, il y a deux sortes d’atomes, l’hydrogène et l’oxygène. Peux-tu trouver H et O ?|Allt omkring dig är gjort av små atomer. Ett grundämne har bara en sorts atomer. Rent guld har bara guldatomer. I vatten finns två sorters atomer, väte och syre. Kan du hitta H och O?',
  fact:'Did you know?|Le savais-tu ?|Visste du?',
  shuffle:'Another fact|Une autre idée|Nästa fakta', listen:'Listen|Écouter|Lyssna',
  sound:'Read aloud automatically|Lecture automatique|Läs upp automatiskt',
  lang:'Language|Langue|Språk',close:'Close|Fermer|Stäng', next:'Next|Suite|Nästa',back:'Previous|Précédent|Föregående',
  gas:'Gas|Gaz|Gas',solid:'Solid|Solide|Fast',liquid:'Liquid|Liquide|Flytande',unknown:'Uncertain|Incertain|Osäkert',
  fire:'Flammable|Inflammable|Brandfarligt',danger:'Danger|Danger|Fara',radio:'Radioactive|Radioactif|Radioaktivt',
  rare:'Rare|Rare|Sällsynt',lab:'Lab-made|En laboratoire|Framställt i labb',
  metal:'Metals|Métaux|Metaller',semi:'Metalloids|Métalloïdes|Halvmetaller',other:'Other nonmetals|Autres non-métaux|Övriga icke-metaller',noble:'Noble gases|Gaz nobles|Ädelgaser',
  zoom:'Larger squares|Agrandir|Förstora',small:'Smaller squares|Réduire|Förminska',
  photos:'In pictures|En images|I bilder',all:'All|Tous|Alla',leaf:'Herbivore|Herbivore|Växtätare',meat:'Carnivore|Carnivore|Köttätare',
  fish:'Fish eater|Piscivore|Fiskätare',america:'North America|Amérique du Nord|Nordamerika',west:'North America & Europe|Amérique du Nord et Europe|Nordamerika och Europa',
  asia:'Asia|Asie|Asien',africa:'North Africa|Afrique du Nord|Nordafrika',cret:'Cretaceous|Crétacé|Krita',jur:'Jurassic|Jurassique|Jura',
  layers:'Inside|À l’intérieur|Inuti',eruption:'Eruption|Éruption|Utbrott',
  play:'Play|Lecture|Spela',pause:'Pause|Pause|Paus',repeat:'Replay|Revoir|Igen',
  room:'At room temperature. Symbols show selected properties of pure elements.|À température ambiante. Les icônes indiquent certaines propriétés des éléments purs.|Vid rumstemperatur. Symbolerna visar några egenskaper hos rena grundämnen.',
  protons:'protons|protons|protoner',
  note:'The colours are imagined. Lengths are approximate.|Les couleurs sont imaginées. Les longueurs sont approximatives.|Färgerna är påhittade. Längderna är ungefärliga.'
}
const t = s => (words[s] || s).split('|')[lang] || s
const creditsLink = () => `<button class="credits-link" data-do="credits">${t('credit')}</button>`
const topics = ['elements','volcano','dinos',...Object.keys(covers)]
const button = (action,symbol,label,extra='',filled=false) =>
  `<button class="round" data-do="${action}" aria-label="${t(label)}" ${extra}>${icon(symbol,filled)}</button>`
const listen = () => 'speechSynthesis' in window ? button('listen','sound','listen') : ''
const guide = createGuide({t,button,listen,read,render,openDialog,saved,save})
function hush() {
  window.speechSynthesis?.cancel()
}
function read(text,manual=false) {
  hush()
  if ((!sound && !manual) || !window.speechSynthesis) return
  utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = locales[lang]
  const voices = speechSynthesis.getVoices()
  const matching = voices.filter(v => v.lang.startsWith(locales[lang].slice(0,2)))
  const voice = matching.find(v=>v.localService && v.lang===utterance.lang) || matching.find(v=>v.localService) || matching[0]
  if (voice) utterance.voice = voice
  utterance.rate = .87
  speechSynthesis.speak(utterance)
}
function header() {
  const logo = '<img src="art/planet.svg" alt=""><b>Wonder <span>Atlas</span></b>'
  return `<header>
    <a class="brand" href="#home" aria-label="Wonder Atlas, ${t('home')}">${page==='home'?logo:icon('left')+logo}</a>
    <nav>
      <a class="saved pill" href="#favourites" aria-label="${t('favourites')}">${icon('heart',saved.size>0)}<span>${t('favourites')}</span></a>
      <label class="pill">${icon('globe')}${['EN','FR','SV'][lang]}${icon('down')}
        <select aria-label="${t('lang')}">${['English','Français','Svenska'].map((l,i)=>`<option value="${i}" ${lang===i?'selected':''}>${l}</option>`).join('')}</select>
      </label>
      ${'speechSynthesis' in window?button('sound',sound?'sound':'muted','sound',`aria-pressed="${sound}"`):''}
    </nav></header>`
}
function home() {
  return `<main class="home">
    <h1>${t('title')}</h1>
    <div class="covers">${topics.map(k=>`<a class="cover ${k}" href="#${k}">
      <img src="art/${covers[k]||k}.webp" alt=""><div><span>${t(k)}</span><i>${icon('right')}</i></div></a>`).join('')}</div>
    <aside>${icon('spark')}<div aria-live="polite"><strong>${t('fact')}</strong><p>${t(discoveries[fact])}</p></div>
      ${listen()}${button('shuffle','shuffle','shuffle')}</aside>
  </main>`
}
function tile(e,grid=false) {
  return `<button data-do="e${e.n-1}" class="tile ${e.family}" aria-label="${e.names[lang]}" style="${grid?'grid-area:'+e.row+' / '+e.col:''}"><small>${e.n}</small>${e.symbol}${grid?'':`<span>${e.names[lang]}</span>`}</button>`
}
function table() {
  const action = zoom?'small':'zoom'
  return `<main class="chem"><div class="heading"><h1>${t('table')}</h1>
    <button class="pill" data-do="photos">${icon('rare')}${t('photos')}</button>${button('zoom',action,action)}</div>
    <div class="scroll"><div class="table ${zoom?'zoom':''}">
      <button class="pill explain" data-do="explain">${icon('lab')}${t('question')}</button>
      ${elements.map(e=>tile(e,true)).join('')}
      <span style="grid-area:6 / 3">57–71</span><span style="grid-area:7 / 3">89–103</span>
      <span style="grid-area:8 / 1 / 9 / 3">57–71 →</span><span style="grid-area:9 / 1 / 10 / 3">89–103 →</span>
    </div></div>
    <footer>${['metal','semi','other','noble','unknown'].map(k=>`<span><i class="${k}"></i>${t(k)}</span>`).join('')}${creditsLink()}</footer></main>`
}
function picture(id,kind='use',enlarge=false) {
  const img = `<img class="picture ${kind} pic-${id}" src="art/${id}.webp" alt="">`
  return enlarge ? `<button data-do="expand" class="expand" aria-label="${t('enlarge')}">${img}<i>${icon('zoom')}</i></button>` : img
}
function dinoTile(i) {
  return `<button class="specimen" data-do="d${i}">${picture(reconstructions[i],'animal')}<span>${dinosaurs[i][0]}</span></button>`
}
const filtered = () => dinosaurs.map((d,i)=>i).filter(i=>filter==='all' || (filter==='leaf') === (dinosaurs[i][2]==='leaf'))
function collection() {
  if (page==='favourites') return `<main><h1>${t(page)}</h1>${saved.size?
    `<div class="grid">${Array.from(saved,id=>id[0]==='@'?guide.savedTile(id):id[0]==='d'?dinoTile(+id.slice(1)):tile(elements[+id.slice(1)])).join('')}</div>`:
    `<div class="empty">${icon('heart')}<p>${t('empty')}</p><a class="pill" href="#home">${icon('left')}${t('home')}</a></div>`}</main>`
  return `<main><div class="heading"><h1>${t(page)}</h1><div class="tabs">${['all','leaf','meat'].map(k=>
    `<button aria-pressed="${filter===k}" data-do="${k}">${k==='all'?'':icon(k)}${t(k)}</button>`).join('')}</div></div>
    <div class="grid specimens">${filtered().map(dinoTile).join('')}</div><footer>${t('note')}${creditsLink()}</footer></main>`
}
function cardContent(id) {
  const i = +id.slice(1)
  if (id[0]==='d') {
    const [name,length,diet,place,period,...info] = dinosaurs[i]
    const size = length.toLocaleString(locales[lang])+' m'
    const traits = [[diet,t(diet)],['globe',t(place)],['ruler','≈ '+size],['clock',t(period)]]
    const asset = showBones?'bones'+i:reconstructions[i]
    const pic = picture(asset,showBones?'bones':'animal',true)
    const toggle = `<div class="tabs anatomy"><button data-do="alive" aria-pressed="${!showBones}">${t('animal')}</button><button data-do="bones" aria-pressed="${showBones}">${t(i===5?'skull':'skeleton')}</button></div>`
    return {name,pic,asset,toggle,traits,info:info[lang],audio:[name,t(diet),t(place),size,t(period),info[lang]].join('. ')}
  }
  const e = elements[i]
  const name = e.names[lang]
  const pic = e.photo?picture(e.photo,'use',true):`<div class="symbol ${e.family}">${e.symbol}<span>${e.n} ${t('protons')}</span></div>`
  const traits = e.traits.map(k=>[k,t(k)])
  return {name,pic,asset:e.photo,traits,info:e.facts[lang],audio:[name,...e.traits.map(t),e.facts[lang]].join('. '),
    badge:`<div class="mini ${e.family}">${e.n} <b>${e.symbol}</b></div>`}
}
function openDialog(html) {
  modal.innerHTML = html
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}
function showCard(id,voice=true) {
  if (!current || current[0]!==id[0]) showBones=false
  current = id
  const {name,pic,traits,info,audio,badge,toggle} = cardContent(id)
  const liked = saved.has(id)
  openDialog(`<div class="toolbar">${badge||toggle||''}
    ${button('save','heart','favourites',`aria-pressed="${liked}"`,liked)}${button('close','close','close')}</div>
    <div class="card ${toggle?'dino-detail':''}">${pic}<div><h2 class="${name.length>12?'long':''}">${name}</h2>
      <div class="traits">${traits.map(([k,label])=>`<span class="${k}">${icon(k)}${label}</span>`).join('')}</div>
      <p>${info}</p><small>${t(badge?'room':showBones?'museum':'note')}</small></div></div>
    <div class="pager">${button('prev','left','back')}${listen()}${button('next','right','next')}</div>`)
  if (voice) read(audio)
}
function turn(delta) {
  const i = +current.slice(1)
  const list = current[0]==='d'?(page==='dinos'?filtered():dinosaurs.map((_,j)=>j)):elements.map((_,j)=>j)
  showCard(current[0]+list[(list.indexOf(i)+delta+list.length)%list.length])
}
function photoList() {
  current = null
  openDialog(`<div class="toolbar"><h2>${t('photos')}</h2>${button('close','close','close')}</div><div class="grid photos">${elements.filter(e=>e.photo).map(e=>
    `<button class="specimen" data-do="e${e.n-1}">${picture(e.photo)}<span>${e.names[lang]}</span></button>`).join('')}</div>`)
}
function volcano() {
  const inside = mode==='layers'
  const heading = `<div class="heading"><h1>${t('volcano')}</h1><div class="tabs">${['layers','eruption','field'].map(k=>`<button data-do="${k}" aria-pressed="${mode===k}">${t(k)}</button>`).join('')}</div></div>`
  if (mode==='field') {
    const [image,title,place,text] = volcanoPhotos[step]
    return `<main class="guide">${heading}
      <div class="spread">
        <div class="exposure"><img src="art/${image}.webp" alt="${t(title)}"><div class="on-photo">${button('expand','zoom','enlarge')}</div></div>
        <section aria-live="polite"><b class="kicker">${t(place)}</b><h2>${t(title)}</h2><p>${t(text)}</p>
          <div class="pager">${button('previous','left','back')}${listen()}${button('advance','right','next')}</div></section>
      </div>
      <div class="rail weather" style="--count:${volcanoPhotos.length}">${volcanoPhotos.map(([asset,label],i)=>`<button data-do="step${i}" aria-pressed="${i===step}"><img src="art/${asset}.webp" alt=""><span>${t(label)}</span></button>`).join('')}</div>
      <footer>${creditsLink()}</footer></main>`
  }
  const items = inside ? layers.map(l=>l.slice(2)) : eruption
  const [name,info] = items[step].map(t)
  const action = timer?'pause':step===items.length-1?'repeat':'play'
  return `<main>${heading}
    <div class="lesson"><div class="mountain"><img src="art/cutaway.svg" alt="${t('model')}">
    ${inside?layers.map(([x,y],i)=>`<button class="pin" aria-pressed="${step===i}" data-do="step${i}" style="left:${x}%;top:${y}%">${i+1}</button>`).join(''):'<canvas width="1200" height="800"></canvas>'}</div>
    <section><div class="numbers">${items.map((item,i)=>`<button data-do="step${i}" aria-pressed="${step===i}">${i+1}</button>`).join('')}</div>
    <div aria-live="polite"><h2>${name}</h2><p>${info}</p></div>
    <div class="pager">${button('previous','left','back',step?'':'disabled')}${listen()}${button('advance','right','next',step===items.length-1?'disabled':'')}</div>
    <button class="primary" data-do="${inside?'eruption':action}">${icon(inside?'play':action,action!=='repeat')}${t(inside?'eruption':action)}</button>
    </section></div><footer>${t('model')}${creditsLink()}</footer></main>`
}
function stop() {
  clearTimeout(timer)
  timer = null
  hush()
}
function lessonText() {
  if (mode==='field') return volcanoPhotos[step].slice(1).map(t).join('. ')
  return (mode==='layers'?layers[step].slice(2):eruption[step]).map(t).join('. ')
}
function playStep(auto=false) {
  stop()
  if (auto && step<eruption.length-1) timer = setTimeout(()=>{step++;playStep(true)},8500)
  render()
  read(lessonText())
}
function render() {
  stopAnimation?.()
  document.documentElement.lang = locales[lang]
  const view = covers[page] ? guide.view : {home,volcano,elements:table,dinos:collection,favourites:collection}[page]
  root.innerHTML = header()+view()
  const canvas=root.querySelector('canvas')
  stopAnimation=canvas ? (page==='volcano'?animate(canvas,step):guide.effect(canvas)) : undefined
}
function route() {
  stop()
  if (modal.open) modal.close()
  const [chapter,id] = location.hash.slice(1).split('/')
  page = [...topics,'favourites'].find(k=>k===chapter) || 'home'
  guide.enter(page,id)
  step = 0
  mode = 'layers'
  filter = 'all'
  zoom = false
  render()
  window.scrollTo(0,0)
  if (covers[page]) read(guide.speech())
  else if (topics.includes(page)) read(page==='volcano'?lessonText():t(page==='elements'?'table':page))
}
modal.addEventListener('close',()=>{current=null;hush()})
modal.addEventListener('click',e=>{
  if (e.target===modal) {
    const r=modal.getBoundingClientRect()
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close()
  }
})
window.addEventListener('hashchange',route)
document.addEventListener('change',e=>{
  if (e.target.matches('select')) {
    lang = +e.target.value
    save('language',lang)
    stop()
    render()
    read(t(page==='home'?'title':page))
  }
})
document.addEventListener('click',event=>{
  const target = event.target.closest('[data-do],[data-guide]')
  const action = target?.dataset.do || target?.dataset.guide
  if (!action || guide.handle(action)) return
  if (/^[ed]\d+$/.test(action)) return showCard(action)
  if (action.startsWith('step')) {step=+action.slice(4);return playStep()}
  switch (action) {
    case 'alive': case 'bones':
      showBones=action==='bones'
      return showCard(current,false)
    case 'return-card': return showCard(current,false)
    case 'expand': {
      if (current) {
        const {name,asset}=cardContent(current)
        return guide.enlarged(asset,name,button('return-card','left','back'))
      }
      const [asset,label]=volcanoPhotos[step]
      return guide.enlarged(asset,t(label))
    }
    case 'listen': return read(current?cardContent(current).audio:page==='home'?t(discoveries[fact]):page==='elements'?t('explain'):lessonText(),true)
    case 'explain':
      openDialog(`<div class="toolbar"><h2>${t('question')}</h2>${button('close','close','close')}</div>
        <div class="card">${picture('ring')}<div><p>${t('explain')}</p><div class="pager">${listen()}</div></div></div>`)
      return read(t('explain'))
    case 'sound':
      sound=!sound
      save('sound',sound)
      read(page==='home'?t('title'):t(page))
      break
    case 'shuffle':
      fact=(fact+1)%discoveries.length
      read(t(discoveries[fact]))
      break
    case 'save':
      if (saved.has(current)) saved.delete(current)
      else saved.add(current)
      save('favourites',[...saved])
      render()
      return showCard(current,false)
    case 'next': return turn(1)
    case 'prev': return turn(-1)
    case 'close': return modal.close()
    case 'photos': return photoList()
    case 'zoom': zoom=!zoom;break
    case 'all': case 'leaf': case 'meat': filter=action;break
    case 'field': case 'layers': case 'eruption': mode=action;step=0;return playStep()
    case 'repeat': step=0;return playStep(true)
    case 'play': return playStep(true)
    case 'pause': {
      stop()
      stopAnimation?.()
      const control = root.querySelector('.primary')
      control.dataset.do = 'play'
      control.innerHTML = icon('play',true)+t('play')
      return
    }
    case 'previous': case 'advance':
      step+=action==='advance'?1:-1
      if (mode==='field') step=(step+volcanoPhotos.length)%volcanoPhotos.length
      return playStep()
  }
  render()
})
document.addEventListener('visibilitychange',()=>{
  if (document.hidden) {
    const playing=!!timer
    stop()
    if (playing) render()
  }
})
route()
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./worker.js').catch(console.warn)
