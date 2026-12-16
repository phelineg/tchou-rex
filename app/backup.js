'use strict';
// A backup is plain data. Reconstruct the save from known fields before it
// reaches the app, including strings which may appear in the parent report.
const Backup=(()=>{
  const maxBytes=3*1024*1024;
  function check(ok){if(!ok)throw new Error('Invalid Tchou-Rex backup')}
  function object(o){check(o&&typeof o==='object'&&!Array.isArray(o));return o}
  function int(n,max=1e9){check(Number.isSafeInteger(n)&&n>=0&&n<=max);return n}
  function bool(b){check(typeof b==='boolean');return b}
  function list(a,max){check(Array.isArray(a)&&a.length<=max);return a}
  function date(n){return int(n,8640000000000000)}
  function word(s){check(Preferences.validWord(s));return s}
  function table(source,allowed,read){
    return Object.fromEntries(Object.entries(object(source)).map(([id,v])=>{
      check(allowed(id));return [id,read(v,id)];
    }));
  }
  function options(o){
    object(o);
    check([3,5,7].includes(o.length)&&[-1,0,1,2].includes(o.level));
    check(typeof o.rate==='number'&&o.rate>=.55&&o.rate<=1.2);
    const subjects=list(o.subjects,5).map(bool);
    check(subjects.length===5&&subjects.slice(0,4).some(Boolean));
    const voices=list(o.voices,3).map(v=>{check(typeof v==='string'&&v.length<2048);return v});
    const words=list(o.words,3).map(group=>{
      const clean=list(group,100).map(word);
      check(new Set(clean.map(s=>s.toLowerCase())).size===clean.length);return clean;
    });
    check(voices.length===3&&words.length===3);
    return {length:o.length,level:o.level,rate:o.rate,subjects,voices,words};
  }
  function progress(p,w){
    const mode=k=>['-1','0','1','2','3','4','5'].includes(k);
    const vocab=id=>{
      int(id,vocabulary.length-1);
      check(id>=w.offset&&id<w.offset+w.size);
      return id;
    };
    const result={
      rounds:table(p.rounds,mode,x=>int(x)),
      steps:table(p.steps,mode,x=>int(x,6)),
      stickers:list(p.stickers,9).map(({id,x,y})=>{
        int(id,80);check(id>=w.firstPrize&&id<w.firstPrize+9);
        check([x,y].every(n=>Number.isFinite(n)&&n>=0&&n<=100));
        return {id,x,y};
      }),
      pending:bool(p.pending)
    };
    check(new Set(result.stickers.map(s=>s.id)).size===result.stickers.length);
    check(!result.pending||result.stickers.length<9);
    if(p.lengths)result.lengths=table(p.lengths,mode,n=>{check([3,5,7].includes(n));return n});
    for(const [k,n] of Object.entries(result.steps))check(n<(result.lengths?.[k]||5));
    if(p.offsets)result.offsets=table(p.offsets,mode,n=>int(n));
    if(p.original)result.original=table(p.original,mode,bool);
    if(p.pairedWord!==undefined)result.pairedWord=vocab(p.pairedWord);
    if(p.logged)result.logged=table(p.logged,mode,(v,k)=>{
      object(v);
      return k==='4'?{level:int(v.level,2)}:v.word===undefined?{}:{word:vocab(v.word)};
    });
    return result;
  }
  function profile(p,settings){
    const total=int(p.total);
    const skills=[...Learning.skills,...Missions.kinds];
    const literacy=['read','write',...Activities.literacy];
    function row(v){
      const r={total:int(v.total,total),clean:int(v.clean,v.total),streak:int(v.streak,v.clean),last:int(v.last,total),time:date(v.time)};
      if(v.best!==undefined)r.best=int(v.best,100);
      if(v.level!==undefined)r.level=int(v.level,2);
      return r;
    }
    const records=table(p.skills,id=>skills.includes(id),row);
    const data=list(p.languages,3).map((lang,index)=>{
      const known=new Set([...vocabulary.map(v=>v[index+1].replaceAll('|','').toLowerCase()),
        ...settings.words[index].map(w=>w.toLowerCase())]);
      const letter=k=>k.length===1&&Object.hasOwn(strokes,k);
      const result={letters:table(lang.letters,letter,row)};
      for(const kind of literacy){
        if(lang[kind]===undefined&&Activities.literacy.includes(kind))continue;
        result[kind]=table(lang[kind],k=>kind==='twins'?letter(k):known.has(k),row);
      }
      if(lang.activities)result.activities=table(lang.activities,k=>Activities.literacy.includes(k),row);
      return result;
    });
    check(data.length===3);
    const recent=list(p.recent,12).map(v=>{
      check(worlds.some(w=>w.id===v.place));
      check(skills.includes(v.skill)||literacy.includes(v.skill));
      const entry={skill:v.skill,place:v.place,lang:int(v.lang,2),time:date(v.time),assisted:bool(v.assisted)};
      if(literacy.includes(v.skill)){
        entry.small=bool(v.small);
        if(v.personal!==undefined){
          check(['read','write'].includes(v.skill)&&settings.words[v.lang].includes(v.personal));
          entry.personal=word(v.personal);
        }else entry.word=int(v.word,vocabulary.length-1);
      }
      if(v.detail!==undefined){
        check(typeof v.detail==='string'&&/^[0-9 +−=]{1,32}$/.test(v.detail));entry.detail=v.detail;
      }
      return entry;
    });
    return {total,languages:data,skills:records,recent};
  }
  function clean(raw){
    object(raw);
    const settings=options(raw.options);
    const result={...freshState(),...progress(raw,worlds[0]),options:settings,
      lang:int(raw.lang,2),sound:bool(raw.sound),small:bool(raw.small),numberLevel:int(raw.numberLevel,2),
      building:progress(raw.building,worlds[1]),learning:profile(raw.learning,settings)};
    object(raw.trips);
    for(const w of worlds.slice(2))result.trips[w.id]=progress(raw.trips[w.id],w);
    if(raw.lastPlace!==undefined){
      check(worlds.some(w=>w.id===raw.lastPlace));result.lastPlace=raw.lastPlace;
    }
    return result;
  }
  function encode(){
    return JSON.stringify({app:'Tchou-Rex',version:1,created:Date.now(),save:clean(state)});
  }
  function decode(text){
    check(typeof text==='string'&&text.length<=maxBytes);
    const file=JSON.parse(text);
    check(file.app==='Tchou-Rex'&&file.version===1);
    return {created:date(file.created),save:clean(file.save)};
  }
  function download(){
    const file=new Blob([encode()],{type:'application/json'});
    const url=URL.createObjectURL(file);
    const link=document.createElement('a');
    link.href=url;link.download='Tchou-Rex-'+new Date().toISOString().slice(0,19).replaceAll(':','-')+'.json';
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  function restore(backup){
    // One storage write. Quota errors leave both the old save and memory intact.
    const next=clean(backup.save);
    next.restoredAt=Date.now();
    localStorage.setItem(key,JSON.stringify(next));
    state=next;
    world=worlds.find(w=>w.id===state.lastPlace)||worlds[0];
    mode=-1;ex=undefined;solved=false;misses=0;
  }
  return {download,decode,restore,encode,maxBytes};
})();
