import {space,sky,water,cycles} from './field-notes.js'
import {reconstructions} from './topics.js'
import {credits} from './credits.js'
import {icon} from './icons.js'
import {lakeEffect} from './lake.js'

export const covers = {solar:'saturn',weather:'storm',life:'monarch'}
export const labels = {
  solar:'Solar System|Système solaire|Solsystemet',weather:'Weather|Météo|Väder',life:'Life Cycles|Cycles de vie|Livscykler',
  explore:'Explore|Explorer|Utforska',compare:'Compare|Comparer|Jämför',makeRain:'Make rain|Faire pleuvoir|Skapa regn',
  nextPhoto:'What comes next?|Et après ?|Vad kommer sen?',again:'Try again|Essaie encore|Försök igen',
  rightAnswer:'That’s right!|Bravo !|Rätt!',cycle:'Life cycle|Cycle de vie|Livscykel',
  credit:'Image credits|Crédits des images|Bildkällor',full:'See the whole photo|Voir toute la photo|Visa hela bilden',
  terms:'Photographs and scientific reconstructions via Wikimedia Commons. Images are resized, converted to WebP and cropped for display. Each retains its listed licence. The lake animation is an illustration.|Photos et reconstitutions scientifiques de Wikimedia Commons redimensionnées, converties en WebP et recadrées à l’écran. Chaque photo conserve sa licence. L’animation du lac est une illustration.|Foton och vetenskapliga rekonstruktioner från Wikimedia Commons. Bilderna har skalats om, konverterats till WebP och beskurits för visning. Varje bild behåller sin angivna licens. Sjöns animering är en illustration.',
  scale:'Globe widths to scale, without counting rings. The gap is imaginary.|Largeurs à la même échelle, sans les anneaux. L’espace entre les deux est imaginaire.|Klotens bredd visas i samma skala, utan ringarna. Avståndet är påhittat.',
  star:'Our star|Notre étoile|Vår stjärna',satellite:'Earth’s moon|Satellite de la Terre|Jordens måne',
  planet:'Planet|Planète|Planet',same:'Nearly the same width!|Presque la même largeur !|Nästan lika breda!',
  times:'times as wide as|fois la largeur de|gånger så bred som',
  pictureQuiz:'Tap the next picture.|Touche l’image suivante.|Tryck på nästa bild.'
}
const records = [
  ...space.map(row=>['solar',row]), ...sky.map(row=>['weather',row]),
  ...cycles.flatMap(([label,rows],group)=>rows.map(row=>['life',row,group,label]))
]
const lookup = new Map(records.map(record=>[record[1][0],record]))
const photo = (id,alt='')=>`<img src="art/${id}.webp" alt="${alt}">`
const creditFor = id=>credits.find(row=>row[0]===id)

export function createGuide({t,button,listen,read,render,openDialog,saved,save}) {
  let section, group, index, mode, answers, feedback
  const rows = ()=>section==='solar'?space:section==='weather'?sky:cycles[group][1]
  function enter(page,id) {
    section=page
    group=lookup.get(id)?.[2]??0
    mode='explore'
    const match=rows().findIndex(row=>row[0]===id)
    index=match>=0?match:section==='solar'?3:0
    answers=null
    feedback=''
  }
  function selected() {
    return mode==='makeRain'?water[index]:rows()[index].slice(1,3)
  }
  function speech() {
    if (mode==='compare') return comparison().text
    const [name,info]=selected().map(t)
    return name+'. '+(answers?t('nextPhoto'):info)
  }
  function refresh() {
    render()
    read(speech())
  }
  function savedTile(key) {
    const [page,[id,name],,label]=lookup.get(key.slice(1))
    return `<a class="specimen field-link ${page}" href="#${page}/${id}">${photo(id)}<span>${label?t(label)+' · ':''}${t(name)}</span></a>`
  }
  const action=(key,title,active=false,content=t(title))=>
    `<button data-guide="${key}" aria-label="${t(title)}" aria-pressed="${active}">${content}</button>`
  function header() {
    const options=section==='solar'?['explore','compare']:section==='weather'?['explore','makeRain']:['explore','nextPhoto']
    return `<div class="heading"><h1>${t(section)}</h1><div class="tabs">${options.map(k=>action(k,k,k===mode)).join('')}</div></div>
      ${section==='life'?`<div class="families">${cycles.map(([name],i)=>action('group'+i,name,group===i,photo(['monarch','frog','chicks','flower'][i])+'<span>'+t(name)+'</span>')).join('')}</div>`:''}`
  }
  function rail() {
    return `<div class="rail ${section}" style="--count:${rows().length}">${rows().map(([id,name],i)=>
      action('item'+i,name,index===i,`${photo(id)}<span>${t(name)}</span>`)
    ).join('')}</div>`
  }
  function toolbar() {
    const id=rows()[index][0], favourite=saved.has('@'+id)
    return `<div class="on-photo">${button('whole','zoom','full')}${button('keep','heart','favourites',`aria-pressed="${favourite}"`,favourite)}</div>`
  }
  function pager() {
    return `<div class="pager">${button('earlier','left','back')}${listen()}${button('later','right','next')}</div>`
  }
  function comparison() {
    const selected=space[index], reference=index===3?space[9]:space[3]
    const [big,small]=[selected,reference].sort((a,b)=>b[3]-a[3])
    const ratio=big[3]/small[3]
    const value=Number(ratio.toPrecision(3)).toLocaleString(document.documentElement.lang)
    const text=ratio<1.1?t('same'):`${t(big[1])} ≈ ${value} ${t('times')} ${t(small[1]).replace(/^(Terre|Lune)$/,'la $1')}`
    // Allow room for the rings and for the black margins in the original exposures.
    const pair=[reference,selected]
    const scale=80/Math.max(...pair.map(p=>p[3]/p[4]))
    const image=pair.map(([id,name,,diameter,fraction])=>
      `<div><div class="globe">${'<img src="art/'+id+'.webp" alt="" style="width:'+diameter*scale/fraction+'%">'}</div><b>${t(name)}</b></div>`).join('')
    return {image,text}
  }
  function spread() {
    const [id,name,info]=rows()[index]
    const badge=section==='solar'?index===0?t('star'):index===9?t('satellite'):t('planet')+' '+index:
      section==='life'?t(cycles[group][0])+' · '+(index+1)+' / '+rows().length:''
    const compare=mode==='compare'?comparison():null
    return `<div class="spread">
      ${compare?`<div class="duo">${compare.image}</div>`:
        `<div class="exposure ${section} shot-${id}">${photo(id,t(name))}${toolbar()}</div>`}
      <section aria-live="polite">
        ${badge?`<b class="kicker">${badge}</b>`:''}
        <h2>${t(name)}</h2>
        ${compare?`<p>${compare.text}</p><small>${t('scale')}</small>`:`<p>${t(info)}</p>`}
        ${pager()}
      </section></div>${rail()}`
  }
  function rain() {
    const [title,text,next]=water[index].map(t)
    return `<div class="spread rain-lab"><div class="exposure">${photo('lake','Lake Tekapo')}<canvas width="960" height="640"></canvas></div>
      <section aria-live="polite"><div class="numbers">${water.map(([label],i)=>action('drop'+i,label,index===i,i+1)).join('')}</div>
      <h2>${title}</h2><p>${text}</p>
      <div class="weather-actions">${listen()}<button class="primary" data-guide="drop${(index+1)%water.length}">${next}${icon(index===3?'repeat':'right')}</button></div></section></div>`
  }
  function ask() {
    const n=rows().length
    const right=(index+1)%n
    const pool=rows().map((_,i)=>i).filter(i=>i!==index&&i!==right)
    answers=[right]
    while(answers.length<3) answers.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
    for(let i=2;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1))
      ;[answers[i],answers[j]]=[answers[j],answers[i]]
    }
    feedback=''
  }
  function challenge() {
    const [id,name]=rows()[index]
    return `<div class="spread quiz"><div class="exposure shot-${id}">${photo(id,t(name))}<b>${t(name)}</b></div>
      <section aria-live="polite"><h2>${t('nextPhoto')}</h2>
      <div class="options">${answers.map(i=>action('guess'+i,rows()[i][1],false,photo(rows()[i][0])+'<span>'+t(rows()[i][1])+'</span>')).join('')}</div>
      <div class="hint">${listen()}<strong>${t(feedback||'pictureQuiz')}</strong></div></section></div>`
  }
  function view() {
    return `<main class="guide">${header()}${mode==='makeRain'?rain():answers?challenge():spread()}
      ${mode==='nextPhoto'&&!answers?`<button class="primary success" data-guide="nextPhoto">${icon('check')}${t('rightAnswer')} ${t('nextPhoto')}${icon('right')}</button>`:''}
      <footer><button data-do="credits">${t('credit')}</button></footer></main>`
  }
  function source([id,file,author,licence,url]) {
    const link='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file)
    return `<div class="source">${photo(id)}<div><a href="${link}" target="_blank" rel="noopener noreferrer">${file.replaceAll('_',' ')}</a><br>${author} · ${url?`<a href="${url}" target="_blank" rel="noopener noreferrer">${licence}</a>`:licence}</div></div>`
  }
  function enlarged(id,title,back='') {
    openDialog(`<div class="toolbar">${back}<h2>${title}</h2>${button('close','close','close')}</div><div class="whole ${reconstructions.includes(id)||id.startsWith('bones')?'plate':''}">${photo(id,title)}</div>${source(creditFor(id))}`)
  }
  function showCredits() {
    openDialog(`<div class="toolbar"><h2>${t('credit')}</h2>${button('close','close','close')}</div><p>${t('terms')}</p>${credits.map(source).join('')}`)
  }
  function handle(key) {
    if (key==='credits') {showCredits();return true}
    if (!covers[section]) return false
    if (key==='whole') {
      const [id,name]=rows()[index]
      enlarged(id,t(name))
      return true
    }
    if (key==='keep') {
      const id='@'+rows()[index][0]
      if(saved.has(id)) saved.delete(id)
      else saved.add(id)
      save('favourites',[...saved])
      render()
      return true
    }
    if (key==='listen') {read(speech(),true);return true}
    if (key==='later'||key==='earlier') index=(index+(key==='later'?1:-1)+rows().length)%rows().length
    else if(key.startsWith('item')||key.startsWith('drop')) index=+key.slice(4)
    else if(key.startsWith('group')) {group=+key.slice(5);index=0}
    else if(key.startsWith('guess')) {
      if(+key.slice(5)!==(index+1)%rows().length) {
        feedback='again'
        render()
        read(t(feedback))
      } else {
        index=+key.slice(5)
        answers=null
        render()
        read(t('rightAnswer')+' '+speech())
      }
      return true
    } else if (['makeRain','explore','compare','nextPhoto'].includes(key)) {
      if(mode==='makeRain'||key==='makeRain') index=0
      mode=key
    } else return false
    if(mode==='nextPhoto') ask()
    else answers=null
    refresh()
    return true
  }
  return {enter,view,speech,savedTile,handle,enlarged,
    effect:canvas=>mode==='makeRain'?lakeEffect(canvas,index):undefined}
}
