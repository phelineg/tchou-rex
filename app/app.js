'use strict';
const app=document.querySelector('#app'), menu=document.querySelector('#languages');
const key='tchou-rex-v1';
let state={lang:0,sound:true,small:false,rounds:{},steps:{},stickers:[],pending:false};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
let page='home',mode=-1,ex,solved=false,misses=0,noticeTimer;
const t=()=>copy[state.lang];
const wordAt=i=>vocabulary[i][state.lang+1].replaceAll('|','');
const display=i=>state.small?wordAt(i):wordAt(i).toUpperCase();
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
function speak(message,explicit=false){
  hush();
  if(!state.sound&&!explicit)return;
  if(!synth){notice(t().speechError);return;}
  const u=new SpeechSynthesisUtterance(message);
  const lang=languages[state.lang];
  u.lang=lang;
  const voices=synth.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase()===lang.toLowerCase());
  const voice=voices.find(v=>v.localService)||voices[0];
  if(voice)u.voice=voice;
  u.rate=.84;u.pitch=1.09;
  u.onerror=()=>{if(utterance===u)notice(t().speechError)};
  utterance=u;
  synth.speak(u);
}
synth?.getVoices();
const icons={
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
function header(title=''){
  const c=t();
  const left=page==='home'?'<div class="brand">'+art('toy5')+'<span>Tchou<span>-Rex</span></span></div>':
    btn('home',icon('back'),'round',c.back)+'<h2>'+title+'</h2>';
  return '<header>'+left+'<div class="tools">'+
    (page==='home'?btn('album',art('toy4')+'<span>'+c.album+'</span>','journal',c.album):'')+
    btn('sound',icon(state.sound?'sound':'silent'),'round',state.sound?c.mute:c.voice)+
    btn('language',flag(state.lang)+icon('down'),'lang',c.language)+'</div></header>';
}
function home(){
  const c=t();
  return header()+'<section class="hero"><div class="scene"></div>'+btn('hello','','greet','Tchou-Rex')+'<div class="departure">'+
    '<div class="eyebrow">'+icon('pin')+c.daily+'</div><h1>'+c.place+'</h1>'+
    btn('start',icon('play')+(state.pending?c.album:state.steps[-1]?c.resume:c.go),'primary departure-btn')+
    '</div></section><section class="practice"><h2><i></i>'+c.free+'<i></i></h2><div class="tiles">'+
    c.subjects.map((text,i)=>btn('practice-'+i,art('toy'+i)+'<span>'+text+'</span>','tile')).join('')+'</div></section>';
}
function dots(){
  return '<div class="dots">'+Array.from({length:5},(_,i)=>'<i class="'+(i<(state.steps[mode]||0)?'past':i===(state.steps[mode]||0)?'now':'')+'"></i>').join('')+'</div>';
}
const shape=i=>'<span role="img" aria-label="'+shapeNames[state.lang][i]+'" class="shape s'+i+'"></span>';
function promptText(){
  const c=t();
  const word=wordAt(ex.word);
  if(ex.type==='read')return ['Montre-moi le mot ','Hitta ordet ','Show me the word '][state.lang]+word+'.';
  if(ex.type==='write')return ['Trace le mot ','Spåra ordet ','Trace the word '][state.lang]+word+'.';
  return c[ex.type];
}
function promptView(){
  const {type,word,a,b,count,pattern,solution}=ex;
  const pieces=n=>'<div class="pieces">'+Array.from({length:n},()=>art('toy7')).join('')+'</div>';
  switch(type){
    case 'read':case 'write':return art(vocabulary[word][0],'object');
    case 'count':return '<div class="pieces carriages">'+Array.from({length:count},(_,i)=>btn('count-'+i,art('toy8'),'carriage',String(i+1))).join('')+'</div>';
    case 'add':return '<div class="addition">'+pieces(a)+'<b>+</b>'+pieces(b)+'</div><div class="sum">'+a+' + '+b+' = ?</div>';
    case 'pattern':return '<div class="pattern">'+pattern.map(shape).join('')+'<b>?</b></div>';
    case 'shapes':return '<div class="example">'+shape(solution)+'</div>';
  }
}
function answersView(){
  const {type,word,answers}=ex;
  if(type==='write')return '<svg id="trace" role="img" aria-label="'+display(word)+'"></svg>'+
    '<div class="trace-actions">'+btn('case',state.small?'ABC':'abc','small',state.small?t().upper:t().lower)+btn('reset',icon('reset'),'round',t().retry)+'</div>';
  const cls=type==='read'&&answers.some(i=>display(i).length>8)?'option long':'option';
  return '<div class="options">'+answers.map(a=>btn('answer-'+a,type==='read'?display(a):['pattern','shapes'].includes(type)?shape(a):a,cls)).join('')+'</div>';
}
function exercise(){
  const c=t();
  return header(mode<0?c.place:c.subjects[mode])+'<section class="lesson '+ex.type+'">'+dots()+
    '<div class="request">'+btn('repeat',icon('sound'),'round listen',c.repeat)+'<h1>'+c[ex.type]+'</h1></div>'+
    '<div class="question">'+promptView()+'</div><div class="response">'+answersView()+'</div>'+
    '<div class="feedback" aria-live="polite"></div></section>';
}
function showSuccess(){
  const c=t();
  const good=c.yes[ex.n%3];
  const final=(state.steps[mode]||0)===4;
  const feedback=app.querySelector('.feedback');
  app.querySelector('.lesson').classList.add('success');
  let label=good;
  if(ex.type==='read'){
    label=vocabulary[ex.word][state.lang+1].split('|').map(s=>state.small?s:s.toUpperCase()).join(' · ');
  }
  feedback.innerHTML='<span>'+icon('check')+label+'</span>'+btn('next',(final?c.finish:c.next)+icon('next'),'primary');
  app.querySelectorAll('.option').forEach(el=>{
    el.disabled=true;
    if(el.dataset.act==='answer-'+ex.solution)el.classList.add('correct');
  });
  const sum=app.querySelector('.sum');
  if(sum)sum.textContent=ex.a+' + '+ex.b+' = '+ex.solution;
}
function win(){
  if(solved)return;
  solved=true;
  showSuccess();
  const extra=['write','read'].includes(ex.type)?wordAt(ex.word):
    ['pattern','shapes'].includes(ex.type)?shapeNames[state.lang][ex.solution]:String(ex.solution);
  speak(t().yes[ex.n%3]+' '+extra+'.');
}
function hint(){
  const msg=ex.type==='write'?t().help:t().hint;
  app.querySelector('.feedback').textContent=msg;
  speak(msg);
}
function answer(value,button){
  if(solved)return;
  if(value===ex.solution){win();return}
  button.classList.add('tried');hint();
  if(++misses>=2)app.querySelector('[data-act="answer-'+ex.solution+'"]').classList.add('suggest');
}
function reward(){
  const available=stickerNames.map((_,i)=>i).filter(i=>!state.stickers.some(s=>s.id===i));
  return header(t().album)+'<section class="rewards"><h1>'+t().award+'</h1><div class="gifts">'+
    available.slice(0,3).map(i=>btn('prize-'+i,art('prize'+i),'gift',stickerNames[i][state.lang])).join('')+'</div></section>';
}
function album(){
  const c=t(), n=state.stickers.length;
  return header(c.album)+'<section class="collection"><h2>'+(n===9?c.done:n?c.drag:c.empty)+'</h2>'+
    '<div class="book">'+(n?state.stickers.map(({id,x,y})=>
    '<button data-id="'+id+'" class="sticker" aria-label="'+stickerNames[id][state.lang]+'" style="left:'+x+'%;top:'+y+'%">'+art('prize'+id)+'</button>').join(''):
    '<div class="unfilled">'+art('toy4')+btn('start',icon('play')+c.go,'primary')+'</div>')+'</div>'+
    '<span>'+n+' / 9</span></section>';
}
function dragStickers(){
  const book=app.querySelector('.book');
  book.querySelectorAll('.sticker').forEach(el=>{
    const item=state.stickers.find(s=>s.id===Number(el.dataset.id));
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
  app.innerHTML=({home,exercise,reward,album})[page]();
  if(page==='exercise'){
    if(ex.type==='write'&&!solved)traceWord(app.querySelector('#trace'),display(ex.word),win,hint);
    if(solved)showSuccess();
  }
  if(page==='album')dragStickers();
}
function begin(){
  solved=false;misses=0;page='exercise';
  ex=lesson(mode,state.steps[mode]||0,state.rounds[mode]||0);
  const welcome=mode<0&&!state.steps[mode]?t().hello+' ':'';
  render();speak(welcome+promptText());
}
function next(){
  const step=(state.steps[mode]||0)+1;
  state.steps[mode]=step%5;
  if(step<5){save();begin();return;}
  state.rounds[mode]=(state.rounds[mode]||0)+1;
  state.pending=state.stickers.length<9;
  save();
  page=state.pending?'reward':'album';render();speak(state.pending?t().award:t().done);
}
function chooseSticker(id){
  const n=state.stickers.length;
  const occupied=state.stickers;
  const places=Array.from({length:9},(_,i)=>({x:17+33*(i%3),y:18+32*Math.floor(i/3)}));
  const dist=p=>Math.min(...occupied.map(s=>Math.hypot(s.x-p.x,s.y-p.y)));
  const pos=places.find(p=>dist(p)>21)||places.sort((a,b)=>dist(b)-dist(a))[0];
  if(n<9&&!occupied.some(s=>s.id===id))state.stickers.push({id,...pos});
  state.pending=false;save();page='album';render();speak(stickerNames[id][state.lang]);
}
function sayPage(){
  speak(page==='exercise'?promptText():page==='home'?t().hello:page==='reward'?t().award:state.stickers.length?t().drag:t().empty);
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
    case 'home':hush();page='home';render();break;
    case 'album':page=state.pending?'reward':'album';render();sayPage();break;
    case 'language':languageMenu();break;
    case 'close':menu.close();break;
    case 'pick':
      menu.close();
      if(state.lang===i)return;
      state.lang=i;save();
      if(page==='exercise'&&ex.type==='write')solved=false;
      render();sayPage();break;
    case 'sound':
      state.sound=!state.sound;save();
      button.innerHTML=icon(state.sound?'sound':'silent');
      button.setAttribute('aria-label',state.sound?t().mute:t().voice);
      sayPage();break;
    case 'practice':case 'start':
      if(state.pending){page='reward';render();sayPage();break}
      mode=action==='start'?-1:i;begin();break;
    case 'hello':speak(t().hello,true);break;
    case 'repeat':speak(promptText(),true);break;
    case 'case':state.small=!state.small;save();begin();break;
    case 'reset':begin();break;
    case 'count':
      if(!button.classList.contains('counted')){
        button.classList.add('counted');
        const n=app.querySelectorAll('.counted').length;
        button.insertAdjacentHTML('beforeend','<b>'+n+'</b>');speak(String(n));
      }
      break;
    case 'answer':answer(i,button);break;
    case 'next':if(solved)next();break;
    case 'prize':chooseSticker(i);break;
  }
});
menu.addEventListener('click',e=>{if(e.target===menu)menu.close()});
render();
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  navigator.serviceWorker.register('./worker.js').catch(()=>{});
}
