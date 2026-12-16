'use strict';
const Preferences=(()=>{
  function defaults(){
    return {length:5,level:-1,subjects:[true,true,true,true,true],
      rate:.84,voices:['','',''],words:[[],[],[]]};
  }
  const normalized=s=>s.normalize('NFC').trim().replace(/\s+/g,' ').replaceAll('’',"'");
  function validWord(s){
    return typeof s==='string'&&s===normalized(s)&&s.length>0&&s.length<=12&&
      /^[\p{L}]+(?:[- '][\p{L}]+)*$/u.test(s)&&
      [...s].every(c=>c===' '||Object.hasOwn(strokes,c.toLowerCase())&&Object.hasOwn(strokes,c.toUpperCase()))&&
      !Object.hasOwn(Object.prototype,s.toLowerCase());
  }
  const showWords=()=>state.options.words[state.lang].length>0&&state.options.subjects.slice(0,2).some(Boolean);
  function length(progress,id){
    if(progress.lengths?.[id])return progress.lengths[id];
    if(progress.steps[id]||progress.logged?.[id])return 5;
    return state.options.length;
  }
  // Existing lesson generators use a five-position sequence. The cursor keeps
  // rotating through that sequence even when a family prefers shorter sets.
  function schedule(progress,id){
    const step=progress.steps[id]||0,round=progress.rounds[id]||0;
    const size=length(progress,id);
    const n=(progress.offsets?.[id]??round*5)+step;
    const enabled=state.options.subjects.slice(0,4);
    if(id===-1){
      const index=(size===3?[0,1,2+round%3]:[0,1,2,3,4,0,1])[step];
      const subject=[0,1,2,2,3][index];
      if(enabled[subject]&&step<5)return {id,step:index,round,n};
      const alternatives=enabled.flatMap((on,i)=>on?[i]:[]);
      id=alternatives[n%alternatives.length];
    }
    return {id,step:n%5,round:Math.floor(n/5),n};
  }
  function personal(n,step){
    const {words,subjects}=state.options;
    const list=words[state.lang];
    const both=subjects[0]&&subjects[1];
    const write=subjects[1]&&(!both||step%2===1);
    const index=both?Math.ceil((n-step)/2)+Math.floor(step/2):n;
    const personal=list[index%list.length];
    const pool=list.concat(vocabulary.map(row=>row[state.lang+1].replaceAll('|','')));
    const choices=[personal];
    for(let i=0;i<pool.length&&choices.length<3;i++){
      const other=pool[(index+i+1)%pool.length];
      if(other.length<=12&&!choices.some(s=>s.toLowerCase()===other.toLowerCase()))choices.push(other);
    }
    const solution=(n*7+Math.floor(n/3)+1)%3;
    choices.unshift(...choices.splice(3-solution));
    return {type:write?'write':'read',personal,choices,solution,n,errors:0,trouble:new Set()};
  }
  const format=s=>state.small?s.toLowerCase():s.toUpperCase();
  const model=e=>'<strong class="personal-model">'+format(e.personal)+'</strong>';
  const answers=e=>'<div class="options">'+e.choices.map((s,i)=>btn('answer-'+i,format(s),'option personal-choice')).join('')+'</div>';
  function voices(index){
    return (synth?.getVoices()||[]).filter(v=>v.lang.replace('_','-').toLowerCase()===languages[index].toLowerCase());
  }
  return {defaults,validWord,normalized,showWords,length,schedule,personal,model,answers,format,voices};
})();
