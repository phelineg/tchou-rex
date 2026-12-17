'use strict';
const app=document.querySelector('#app'), menu=document.querySelector('#languages');
const key='tchou-rex-v1';
const emptyTrip=()=>({rounds:{},steps:{},stickers:[],pending:false});
function freshState(){
  return {lang:0,sound:true,small:false,building:emptyTrip(),trips:{},numberLevel:0,learning:Learning.create(),options:Preferences.defaults(),activitiesVersion:2,...emptyTrip()};
}
let state=freshState();
try{
  const saved=JSON.parse(localStorage.getItem(key));
  Object.assign(state,saved);
  if(saved&&!saved.activitiesVersion){
    // Finish any five-step set already underway with its original exercises.
    for(const w of worlds){
      const progress=trip(w);
      progress.original={};
      for(const id of [-1,0,1,2,3]){
        if(progress.steps[id]||progress.logged?.[id])progress.original[id]=true;
      }
    }
  }
}catch{}
let page='atlas',mode=-1,ex,solved=false,misses=0,noticeTimer;
let world=worlds.find(w=>w.id===state.lastPlace)||worlds[state.site?1:0];
// The two original destinations retain their storage layout across upgrades.
function trip(w=world){
  if(w.id==='station')return state;
  if(w.id==='site')return state.building;
  return state.trips[w.id]??=emptyTrip();
}
const t=()=>translation(world,state.lang);
const wordAt=i=>vocabulary[i][state.lang+1].replaceAll('|','');
const display=i=>state.small?wordAt(i).toLowerCase():wordAt(i).toUpperCase();
const art=(id,cls='')=>'<img draggable="false" alt="" class="'+cls+'" src="assets/'+id+'.webp">';
function notice(msg){
  const area=document.querySelector('#notice');
  area.textContent=msg;clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>area.textContent='',3600);
}
function save(){
  try{localStorage.setItem(key,JSON.stringify(state))}catch{notice(t().saveError)}
}
const synth=window.speechSynthesis;
let utterance;
function hush(){utterance=null;synth?.cancel()}
function speak(message,explicit=false,index=state.lang){
  hush();
  if(!state.sound&&!explicit)return;
  if(!synth){notice(t().speechError);return;}
  const u=new SpeechSynthesisUtterance(message);
  const lang=languages[index];
  u.lang=lang;
  const voices=Preferences.voices(index);
  const voice=voices.find(v=>v.voiceURI===state.options.voices[index])||voices.find(v=>v.localService)||voices[0];
  if(voice)u.voice=voice;
  u.rate=state.options.rate;u.pitch=1.09;
  u.onerror=()=>{if(utterance===u)notice(t().speechError)};
  utterance=u;
  synth.speak(u);
}
synth?.getVoices();
const icons={
  lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v2"/>',
  play:'<path fill="currentColor" stroke="none" d="M5 5Q5 1 9 3L21 10Q24 12 21 14L9 21Q5 23 5 19Z"/>',
  sound:'<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
  silent:'<path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
  back:'<path d="M20 12H4m7-7-7 7 7 7"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  down:'<path d="m6 9 6 6 6-6"/>', check:'<path d="m4 12 5 5L20 6"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',reset:'<path d="M4 11a8 8 0 1 1 2 7M4 5v6h6"/>',
  pin:'<path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z" fill="currentColor"/><circle cx="12" cy="10" r="3" fill="ivory" stroke="none"/>'
};
const icon=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="icon">'+icons[id]+'</svg>';
const btn=(action,body,cls='',label='')=>'<button type="button" class="'+cls+'" data-act="'+action+'"'+(label?' aria-label="'+label+'"':'')+'>'+body+'</button>';
const flag=i=>'<span aria-hidden="true" class="flag f'+i+'"></span>';
function atlas(){
  const c=t();
  if(page==='atlas'){
    const pins=worlds.map((w,i)=>{
      const {art:picture,wide,tall}=locations[w.id];
      const progress=trip(w);
      const badge=progress.pending?art('toy4'):progress.steps[-1]?icon('play'):'';
      const name=w.names[state.lang];
      const label=badge?name+' · '+(progress.pending?c.album:c.resume):name;
      return `<button type="button" class="map-stop" data-act="place-${i}" aria-label="${label}"
        style="--x:${wide[0]}%;--y:${wide[1]}%;--tx:${tall[0]}%;--ty:${tall[1]}%">
        ${art(picture,'stop-art')}<span class="stop-name">${name}</span>
        ${badge?'<span class="stop-badge">'+badge+'</span>':''}</button>`;
    }).join('');
    return header()+'<nav class="world-map" aria-label="'+c.map+'">'+
      '<picture><source media="(max-aspect-ratio:1/1)" srcset="assets/atlas-tall.webp">'+
      '<img src="assets/atlas-wide.webp" alt="" draggable="false" fetchpriority="high"></picture>'+pins+'</nav>';
  }
  return header()+'<section class="atlas-body"><h1>'+art('toy4')+c.pages+'</h1>'+
    '<nav class="places">'+worlds.map((w,i)=>{
      const progress=trip(w);
      const marker='<small>'+progress.stickers.length+' / 9</small>';
      return btn('place-'+i,'<span class="postcard">'+art(w.id)+'</span><span class="caption">'+w.names[state.lang]+marker+'</span>','destination');
    }).join('')+'</nav></section>';
}
function header(title=''){
  const c=t();
  const main=page==='atlas'||page==='home';
  const left=main?'<div class="brand">'+art('toy5')+'<span>Tchou<span>-Rex</span></span></div>':
    btn(page==='pages'?'atlas':'home',icon('back'),'round',c.back)+'<h2>'+title+'</h2>';
  const tabs=page==='atlas'?'<h1>'+c.where+'</h1>':
    page==='home'||page==='album'?btn('atlas',art('map')+'<span>'+c.map+'</span>','journal map',c.map):'';
  return '<header>'+left+tabs+'<div class="tools">'+
    (main||page==='album'?btn(page==='home'?'album':'pages',art('toy4')+'<span>'+c.album+'</span>','journal',c.album):'')+
    btn('sound',icon(state.sound?'sound':'silent'),'round',state.sound?c.mute:c.voice)+
    btn('language',flag(state.lang)+icon('down'),'lang',c.language)+
    (page==='atlas'?btn('parents',icon('lock'),'round parent-entry',Parents.title()):'')+'</div></header>';
}
function home(){
  const c=t();
  const optional=Preferences.showWords()?btn('practice-5',art('toy1')+Family.wordTitle(),'journal my-words'):'';
  const enabled=state.options.subjects;
  const size=c.place.length>10?'long':c.place.length>7?'medium':'short';
  return header()+'<section class="hero '+size+'"><div class="scene" style="background-image:url(assets/'+world.id+'.webp)"></div>'+btn('hello','','greet','Tchou-Rex')+'<div class="departure">'+
    '<div class="eyebrow">'+icon('pin')+c.daily+'</div><h1>'+c.place+'</h1>'+
    btn('start',icon('play')+(trip().pending?c.album:trip().steps[-1]?c.resume:c.go),'primary departure-btn')+
    '</div></section><section class="practice"><h2>'+(optional?c.free+optional:'<i></i>'+c.free+'<i></i>')+'</h2><div class="tiles tiles-'+enabled.filter(Boolean).length+'">'+
    c.subjects.map((text,i)=>enabled[i]?btn('practice-'+i,art('toy'+i)+'<span>'+text+'</span>','tile'):'').join('')+
    (enabled[4]?Missions.tile(world):'')+'</div></section>';
}
function dots(){
  const step=trip().steps[mode]||0;
  return '<div class="dots">'+Array.from({length:Preferences.length(trip(),mode)},(_,i)=>'<i class="'+(i<step?'past':i===step?'now':'')+'"></i>').join('')+'</div>';
}
const shape=i=>'<span role="img" aria-label="'+shapeNames[state.lang][i]+'" class="shape s'+i+'"></span>';
function promptText(){
  const c=t();
  if(ex.mission)return Missions.voice(ex);
  if(ex.prompt)return Activities.say(ex);
  if(ex.type==='build')return c.build[ex.project]+' '+c.fit;
  const word=ex.personal||wordAt(ex.word);
  if(ex.type==='read')return ['Montre-moi le mot ','Hitta ordet ','Show me the word '][state.lang]+word+'.';
  if(ex.type==='match')return c.match+' '+word+'.';
  if(ex.type==='write')return ['Trace le mot ','Spåra ordet ','Trace the word '][state.lang]+word+'.';
  return c[ex.type];
}
function promptView(){
  if(ex.personal)return Preferences.model(ex);
  const {type,word,a,b,count,pattern,solution}=ex;
  if(Activities.names[type])return Activities.question(ex,solved);
  const pieces=(n,start=0)=>'<div class="pieces">'+Array.from({length:n},(_,i)=>
    btn('count-'+(start+i),art(world.items[1]),'countable',String(start+i+1))).join('')+'</div>';
  switch(type){
    case 'read':case 'write':return art(vocabulary[word][0],'object');
    case 'match':return '<strong class="word">'+display(word)+'</strong>';
    case 'count':return '<div class="pieces carriages">'+Array.from({length:count},(_,i)=>btn('count-'+i,art(world.items[0]),'carriage countable',String(i+1))).join('')+'</div>';
    case 'add':return '<div class="addition">'+pieces(a)+'<b>+</b>'+pieces(b,a)+'</div><div class="sum">'+a+' + '+b+' = ?</div>';
    case 'take':return '<div class="addition">'+pieces(a-b)+'<div class="removed">'+(world.id==='site'?art('prize13','cart'):'')+
      Array.from({length:b},()=>art(world.items[1])).join('')+'</div></div><div class="sum">'+a+' − '+b+' = ?</div>';
    case 'build':return blueprint(ex.project,ex.placed);
    case 'pattern':case 'pictures':return '<div class="pattern">'+pattern.map(i=>type==='pictures'?art(vocabulary[ex.pictures[i]][0]):shape(i)).join('')+'<b>?</b></div>';
    case 'order':case 'pairs':case 'difference':return gameView();
    case 'shapes':return '<div class="example">'+shape(solution)+'</div>';
  }
}
function answersView(){
  const {type,word,answers}=ex;
  if(ex.personal&&type==='read')return Preferences.answers(ex);
  const custom=Activities.options(ex);
  if(custom!==undefined)return custom;
  if(ex.deck)return '';
  if(type==='pictures'||type==='match')return '<div class="options">'+answers.map(a=>{
    const id=type==='match'?a:ex.pictures[a];
    return btn('answer-'+a,art(vocabulary[id][0]),'option image-choice',wordAt(id));
  }).join('')+'</div>';
  if(type==='write')return '<svg id="trace" role="img" aria-label="'+(ex.personal?Preferences.format(ex.personal):display(word))+'"></svg>'+
    '<div class="trace-actions">'+btn('case',state.small?'ABC':'abc','small',state.small?t().upper:t().lower)+btn('reset',icon('reset'),'round',t().retry)+'</div>';
  const cls=type==='read'&&answers.some(i=>display(i).length>8)?'option long':'option';
  return '<div class="options">'+answers.map(a=>btn('answer-'+a,type==='read'?display(a):['pattern','shapes','build'].includes(type)?shape(a):a,cls)).join('')+'</div>';
}
function exercise(){
  const c=t();
  if(ex.mission)return header(Missions.title(world))+'<section class="lesson mission '+ex.type+'">'+dots()+
    '<div class="request">'+btn('repeat',icon('sound'),'round listen',c.repeat)+'<h1>'+Missions.prompt(ex)+'</h1></div>'+
    '<div class="mission-board">'+Missions.view(ex)+'</div><div class="feedback" aria-live="polite"></div></section>';
  return header(mode===5?Family.wordTitle():mode<0?c.place:c.subjects[mode])+'<section class="lesson '+ex.type+(ex.personal?' personal':'')+'">'+dots()+
    '<div class="request">'+btn('repeat',icon('sound'),'round listen',c.repeat)+'<h1>'+(ex.prompt?Activities.title(ex):ex.type==='build'?c.build[ex.project]:c[ex.type])+'</h1></div>'+
    '<div class="question">'+promptView()+'</div><div class="response">'+answersView()+'</div>'+
    '<div class="feedback" aria-live="polite"></div></section>';
}
function showSuccess(){
  const c=t();
  const good=c.yes[ex.n%3];
  const final=(trip().steps[mode]||0)===Preferences.length(trip(),mode)-1;
  const feedback=app.querySelector('.feedback');
  app.querySelector('.lesson').classList.add('success');
  if(Activities.names[ex.type])refreshPuzzle();
  let label=good;
  if(['read','match','initial','chunks','spell'].includes(ex.type)){
    label=(ex.personal||vocabulary[ex.word][state.lang+1]).split('|').map(Preferences.format).join(' · ');
  }
  feedback.innerHTML='<span>'+icon('check')+label+'</span>'+btn('next',(final?c.finish:c.next)+icon('next'),'primary');
  app.querySelectorAll('.option').forEach(el=>{
    el.disabled=true;
    if(el.dataset.act==='answer-'+ex.solution)el.classList.add('correct');
  });
  const sum=app.querySelector('.sum');
  if(sum)sum.textContent=sum.textContent.replace('?',ex.solution);
}
function win(){
  if(solved)return;
  solved=true;
  // Persist when the activity is solved, even before the next button is tapped.
  // Reopening that same step must not turn it into additional evidence.
  const current=trip();
  current.logged??={};
  if(!current.logged[mode]){
    current.lengths??={};
    current.lengths[mode]=Preferences.length(current,mode);
    Learning.record(state.learning,ex,state.lang,state.small,world);
    current.logged[mode]=ex.mission?{level:ex.level}:{word:ex.word};
    if(mode===-1&&['read','initial','chunks'].includes(ex.type))current.pairedWord=ex.word;
    save();
  }
  showSuccess();
  const extra=ex.personal?ex.personal:ex.mission?Missions.answerName(ex):['write','read','match','initial','chunks','spell'].includes(ex.type)?wordAt(ex.word):
    ['compare','size','position','mosaic'].includes(ex.type)?'':
    ex.type==='twins'?ex.model[0]:ex.type==='collect'?String(ex.target):
    ['pattern','shapes','build'].includes(ex.type)?shapeNames[state.lang][ex.solution]:
    ex.type==='pictures'?wordAt(ex.pictures[ex.solution]):ex.deck?'':String(ex.solution);
  speak(t().yes[ex.n%3]+(extra?' '+extra+'.':''));
}
function hint(){
  const msg=ex.type==='write'?t().help:ex.type==='build'?t().fit:t().hint;
  app.querySelector('.feedback').textContent=msg;
  speak(msg);
}
function prepareGame(){
  const {type,pictures,n}=ex;
  const icon=world.offset+(n+1)%world.size;
  if(type==='pairs'){
    const cards=ex.level?[...pictures,world.offset+(n+2)%world.size]:pictures;
    ex.deck=[...cards,...cards];
  }
  if(type==='difference')ex.deck=[...Array(ex.level?7:5).fill(icon),ex.word];
  if(type==='order')ex.deck=Array.from({length:5+ex.level},(_,i)=>i+1);
  if(!ex.deck)return;
  for(let i=ex.deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [ex.deck[i],ex.deck[j]]=[ex.deck[j],ex.deck[i]];
  }
  ex.open=[];
  ex.matched=new Set();
}
function gameView(){
  const {deck,type,matched,open}=ex;
  return '<div class="deck">'+deck.map((id,i)=>{
    const done=matched.has(i),hidden=type==='pairs'&&!done&&!open.includes(i);
    const label=hidden?t().card+' '+(i+1):type==='order'?String(id):wordAt(id);
    const face=hidden?'?':type==='order'?art(world.items[0])+'<b>'+id+'</b>':art(vocabulary[id][0]);
    return btn('card-'+i,face,'tile card'+(hidden?' covered':'')+(done?' found':''),label);
  }).join('')+'</div>';
}
function playCard(i){
  if(solved||ex.matched.has(i)||ex.open.includes(i))return;
  const {deck,type,matched,open}=ex;
  const value=deck[i];
  const refresh=()=>app.querySelector('.question').innerHTML=gameView();
  if(type==='pairs'){
    if(open.length===2)return;
    open.push(i);
    speak(wordAt(value));
    if(open.length===2){
      if(deck[open[0]]===value){
        open.forEach(k=>matched.add(k));open.length=0;
      }else{
        // Discovering an unseen card is part of the game. Count a mismatch
        // only if both cards have been revealed before.
        ex.seen??=new Set();
        if(open.every(k=>ex.seen.has(k)))ex.errors++;
        open.forEach(k=>ex.seen.add(k));
        // Never redraw an old board after the player changes activities.
        const current=ex;
        setTimeout(()=>{
          open.length=0;
          if(page==='exercise'&&ex===current)refresh();
        },1050);
      }
    }
  }else if(type==='order'){
    if(value!==matched.size+1){
      ex.errors++;
      speak(String(matched.size+1));
      app.querySelector('[data-act="card-'+deck.indexOf(matched.size+1)+'"]').classList.add('suggest');
      return;
    }
    matched.add(i);speak(String(value));
  }else{
    if(value!==ex.word){
      ex.errors++;
      hint();
      if(++misses>=2)app.querySelector('[data-act="card-'+deck.indexOf(ex.word)+'"]').classList.add('suggest');
      return;
    }
    matched.add(i);
  }
  refresh();
  if(type==='difference'||matched.size===deck.length)win();
}
function refreshPuzzle(){
  app.querySelector('.question').innerHTML=promptView();
  app.querySelector('.response').innerHTML=answersView();
  for(const used of app.querySelectorAll('.used'))used.disabled=true;
}
function gather(i,button){
  if(solved||ex.type!=='collect')return;
  if(ex.selected.has(i))ex.selected.delete(i);
  else ex.selected.add(i);
  button.setAttribute('aria-pressed',String(ex.selected.has(i)));
  button.classList.remove('suggest');
  if(ex.selected.size===ex.target)app.querySelectorAll('.pool .suggest').forEach(el=>el.classList.remove('suggest'));
  app.querySelector('.feedback').textContent='';
  speak(String(ex.selected.size));
}
function verify(){
  if(solved||ex.type!=='collect')return;
  if(ex.selected.size===ex.target){win();return}
  ex.errors++;
  const msg=Activities.text(ex.selected.size<ex.target?'need':'remove');
  app.querySelector('.feedback').textContent=msg;
  speak(msg);
  if(ex.errors>=2){
    const needed=ex.target-ex.selected.size;
    const pool=app.querySelectorAll('.pool button[aria-pressed="'+(needed<0)+'"]');
    app.querySelectorAll('.pool .suggest').forEach(el=>el.classList.remove('suggest'));
    [...pool].slice(0,Math.abs(needed)).forEach(el=>el.classList.add('suggest'));
  }
}
function answer(value,button){
  if(solved)return;
  const progress=Activities.advance(ex,value);
  if(progress==='ignore')return;
  if(progress==='done'){win();return}
  if(progress==='continue'){
    misses=0;
    refreshPuzzle();
    app.querySelector('.feedback').textContent='';
    if(ex.type==='spell')speak(ex.tiles[value]);
    return;
  }
  if(ex.type==='build'&&value===ex.solution){
    const plan=plans[ex.project];
    ex.placed++;
    app.querySelector('.question').innerHTML=blueprint(ex.project,ex.placed);
    app.querySelectorAll('.option').forEach(el=>el.classList.remove('tried','suggest'));
    if(ex.placed<plan.slots.length){
      misses=0;
      ex.solution=plan.slots[ex.placed][0];
      app.querySelector('.feedback').textContent=shapeNames[state.lang][value];
      speak(shapeNames[state.lang][value]);return;
    }
  }
  if(value===ex.solution){win();return}
  ex.errors++;
  if(ex.parts)app.querySelector('.question').innerHTML=promptView();
  button.classList.add('tried');hint();
  if(++misses>=2)app.querySelector('[data-act="answer-'+ex.solution+'"]').classList.add('suggest');
}
function reward(){
  const available=Array.from({length:9},(_,i)=>i+world.firstPrize).filter(i=>!trip().stickers.some(s=>s.id===i));
  return header(t().album)+'<section class="rewards"><h1>'+t().award+'</h1><div class="gifts">'+
    available.slice(0,3).map(i=>btn('prize-'+i,art('prize'+i),'gift',stickerNames[i][state.lang])).join('')+'</div></section>';
}
function album(){
  const c=t(), n=trip().stickers.length;
  return header(c.place)+'<section class="collection"><h2>'+(n===9?c.done:n?c.drag:c.empty)+'</h2>'+
    '<div class="book">'+(n?trip().stickers.map(({id,x,y})=>
    '<button data-id="'+id+'" class="sticker" aria-label="'+stickerNames[id][state.lang]+'" style="left:'+x+'%;top:'+y+'%">'+art('prize'+id)+'</button>').join(''):
    '<div class="unfilled">'+art('toy4')+btn('start',icon('play')+c.go,'primary')+'</div>')+'</div>'+
    '<span>'+n+' / 9</span></section>';
}
function dragStickers(){
  const book=app.querySelector('.book');
  book.querySelectorAll('.sticker').forEach(el=>{
    const item=trip().stickers.find(s=>s.id===Number(el.dataset.id));
    let drag;
    el.onpointerdown=e=>{
      if(drag)return;
      el.setPointerCapture(e.pointerId);
      drag={x:e.clientX,y:e.clientY,startX:item.x,startY:item.y,id:e.pointerId};
      el.classList.add('held');
    };
    el.onpointermove=e=>{
      if(e.pointerId!==drag?.id)return;
      const clamp=(a,b)=>Math.max(b,Math.min(100-b,a));
      const rect=book.getBoundingClientRect();
      item.x=clamp(drag.startX+(e.clientX-drag.x)*100/rect.width,el.offsetWidth*50/rect.width);
      item.y=clamp(drag.startY+(e.clientY-drag.y)*100/rect.height,el.offsetHeight*50/rect.height);
      el.style.left=item.x+'%';el.style.top=item.y+'%';
    };
    el.onlostpointercapture=()=>{drag=null;el.classList.remove('held');save()};
    el.onclick=()=>speak(stickerNames[item.id][state.lang]);
  });
}
function render(){
  document.documentElement.lang=languages[state.lang];
  app.className=page;
  app.innerHTML=({atlas,pages:atlas,home,exercise,reward,album,parents:Parents.view})[page]();
  if(page==='parents')Family.fillVoices();
  window.scrollTo(0,0);
  if(page==='exercise'){
    if(ex.mission)Missions.bind(app.querySelector('.mission-board'),ex);
    if(ex.type==='write'&&!solved)traceWord(app.querySelector('#trace'),ex.personal?Preferences.format(ex.personal):display(ex.word),win,letter=>{
      ex.errors++;
      if(letter)ex.trouble.add(letter);
      hint();
    });
    if(ex.type==='build'&&!solved)enableBlockDrag(app,button=>answer(Number(button.dataset.act.split('-')[1]),button));
    if(ex.type==='position'&&!solved)Activities.enablePositionDrag(app);
    if(solved)showSuccess();
  }
  if(page==='album')dragStickers();
}
function begin(){
  solved=false;misses=0;page='exercise';
  const current=trip();
  const plan=Preferences.schedule(current,mode);
  const manual=state.options.level;
  if(mode===5){
    if(!Preferences.showWords()){page='home';render();sayPage();return}
    ex=Preferences.personal(plan.n,current.steps[mode]||0);
    render();speak(promptText());return;
  }
  if(mode===4){
    ex=Missions.make(world,plan.n,state.learning.skills,current.logged?.[mode]??(manual>=0?{level:manual}:null));
    render();speak(promptText());return;
  }
  ex=lesson(plan.id,plan.step,plan.round,world,state.numberLevel,state.learning.skills,current.original?.[mode],manual);
  const previous=current.logged?.[mode]?.word;
  const paired=mode===-1&&['write','spell'].includes(ex.type)?current.pairedWord:undefined;
  Learning.adapt(state.learning,ex,world,state.lang,state.small,previous??paired,plan.id===-1,manual);
  Activities.setup(ex,world,state.lang,state.small);
  prepareGame();
  if(ex.type==='build'){
    ex.placed=0;
    ex.solution=plans[ex.project].slots[0][0];
  }
  const welcome=mode<0&&!current.steps[mode]?t().hello+' ':'';
  render();speak(welcome+promptText());
}
function next(){
  const current=trip();
  const step=(current.steps[mode]||0)+1;
  const size=Preferences.length(current,mode);
  current.steps[mode]=step%size;
  delete current.logged[mode];
  if(mode===-1&&['write','spell'].includes(ex.type))delete current.pairedWord;
  if(step<size){save();begin();return;}
  if(current.lengths)delete current.lengths[mode];
  current.offsets??={};
  current.offsets[mode]=(current.offsets[mode]??(current.rounds[mode]||0)*5)+size;
  if(mode===-1)delete current.pairedWord;
  if(current.original)delete current.original[mode];
  current.rounds[mode]=(current.rounds[mode]||0)+1;
  current.pending=current.stickers.length<9;
  save();
  page=current.pending?'reward':'album';render();speak(current.pending?t().award:t().done);
}
function chooseSticker(id){
  const occupied=trip().stickers;
  const n=occupied.length;
  const places=Array.from({length:9},(_,i)=>({x:17+33*(i%3),y:18+32*Math.floor(i/3)}));
  const dist=p=>Math.min(...occupied.map(s=>Math.hypot(s.x-p.x,s.y-p.y)));
  const pos=places.find(p=>dist(p)>21)||places.sort((a,b)=>dist(b)-dist(a))[0];
  if(n<9&&!occupied.some(s=>s.id===id))occupied.push({id,...pos});
  trip().pending=false;save();page='album';render();speak(stickerNames[id][state.lang]);
}
function sayPage(){
  if(page==='atlas'||page==='pages'){speak(page==='atlas'?t().where:t().pages);return;}
  speak(page==='exercise'?promptText():page==='home'?t().hello:page==='reward'?t().award:trip().stickers.length?t().drag:t().empty);
}
function languageMenu(){
  menu.innerHTML='<div class="dialog-title"><h2>'+t().language+'</h2>'+btn('close',icon('close'),'round',t().close)+'</div>'+
    names.map((name,i)=>btn('pick-'+i,flag(i)+name+(i===state.lang?icon('check'):''),'choice')).join('');
  menu.showModal();
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-act]');
  if(!button)return;
  const [action,id]=button.dataset.act.split('-'), i=Number(id);
  switch(action){
    case 'parents':hush();Parents.open();break;
    case 'profile':Parents.change(i);break;
    case 'erase':Parents.confirmReset();break;
    case 'atlas':case 'pages':
      if(page==='parents')Family.reset();
      page=action;render();sayPage();break;
    case 'home':hush();page='home';render();break;
    case 'place':
      world=worlds[i];
      state.lastPlace=world.id;
      page=page==='pages'?(trip().pending?'reward':'album'):'home';
      save();render();speak(page==='reward'?t().award:t().place);break;
    case 'album':page=trip().pending?'reward':'album';render();sayPage();break;
    case 'language':languageMenu();break;
    case 'close':menu.close();break;
    case 'pick':
      menu.close();
      if(state.lang===i)return;
      state.lang=i;save();
      if(page==='exercise'&&mode===5){begin();break;}
      if(page==='exercise'&&Activities.literacy.includes(ex.type)){
        begin();break;
      }
      if(page==='exercise'&&['read','match','write'].includes(ex.type)&&!solved){
        ex.errors=0;ex.trouble.clear();misses=0;
      }
      if(page==='exercise'&&ex.type==='write'&&solved){
        begin();break;
      }
      render();sayPage();break;
    case 'sound':
      state.sound=!state.sound;save();
      button.innerHTML=icon(state.sound?'sound':'silent');
      button.setAttribute('aria-label',state.sound?t().mute:t().voice);
      sayPage();break;
    case 'practice':case 'start':
      if(trip().pending){page='reward';render();sayPage();break}
      mode=action==='start'?-1:i;begin();break;
    case 'hello':speak(t().hello,true);break;
    case 'repeat':speak(promptText(),true);break;
    case 'case':state.small=!state.small;save();begin();break;
    case 'reset':solved=false;render();sayPage();break;
    case 'count':
      if(!button.classList.contains('counted')){
        button.classList.add('counted');
        const n=app.querySelectorAll('.counted').length;
        button.insertAdjacentHTML('beforeend','<b>'+n+'</b>');speak(String(n));
      }
      break;
    case 'card':playCard(i);break;
    case 'turn':Missions.play(i);break;
    case 'gather':gather(i,button);break;
    case 'verify':verify();break;
    case 'answer':answer(i,button);break;
    case 'next':if(solved)next();break;
    case 'prize':chooseSticker(i);break;
  }
});
menu.addEventListener('click',e=>{if(e.target===menu)menu.close()});
// Leave tall layouts scrollable. If a parent zoomed in, let them zoom back out.
function fitPlayArea(){
  app.toggleAttribute('data-still',app.offsetHeight<=document.documentElement.clientHeight+1);
  app.toggleAttribute('data-magnified',window.visualViewport?.scale>1.01);
}
new ResizeObserver(fitPlayArea).observe(app);
window.addEventListener('resize',fitPlayArea);
window.visualViewport?.addEventListener('resize',fitPlayArea);

// Safari also sends gesture events for pinches, including over the map margins.
const adultGate=document.querySelector('#adult');
const playing=()=>page!=='parents'&&!adultGate.open&&!app.hasAttribute('data-magnified');
function blockPinch(event){
  if(playing()&&event.cancelable)event.preventDefault();
}
document.addEventListener('gesturestart',blockPinch,{passive:false});
document.addEventListener('gesturechange',blockPinch,{passive:false});

// Keep native taps. Recover a small finger slip only on the original button.
let tap;
document.addEventListener('touchstart',event=>{
  tap=null;
  if(event.touches.length>1){blockPinch(event);return}
  if(!playing()||!app.hasAttribute('data-still'))return;
  const button=event.target.closest('button[data-act]:enabled');
  if(!button||!app.contains(button)||button.matches('.grab,.build .option'))return;
  const {clientX:x,clientY:y}=event.touches[0];
  tap={button,x,y,time:event.timeStamp};
},{passive:false});
const withinTap=(start,point)=>Math.hypot(point.clientX-start.x,point.clientY-start.y)<=24;
document.addEventListener('touchmove',event=>{
  if(event.touches.length>1){tap=null;blockPinch(event);return}
  // Tracing, stickers and puzzle pieces handle their own pointer streams.
  if(!tap)return;
  if(!withinTap(tap,event.touches[0])){tap=null;return}
  if(event.cancelable)event.preventDefault();
  tap.moved=true;
},{passive:false});
app.addEventListener('touchcancel',()=>{tap=null});
app.addEventListener('touchend',event=>{
  const candidate=tap;
  tap=null;
  if(!candidate?.moved||event.timeStamp-candidate.time>650||event.touches.length)return;
  const end=event.changedTouches[0];
  const {button}=candidate;
  if(!withinTap(candidate,end)||!button.contains(document.elementFromPoint(end.clientX,end.clientY)))return;
  if(event.cancelable)event.preventDefault();
  button.click();
},{passive:false});
// Other open copies must not overwrite a newly restored or reset profile.
window.addEventListener('storage',e=>{
  if(e.key!==key)return;
  if(e.newValue===null||JSON.parse(e.newValue).restoredAt!==state.restoredAt)location.reload();
});
render();
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  navigator.serviceWorker.register('./worker.js').catch(()=>{});
}
