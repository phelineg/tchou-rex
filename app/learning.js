'use strict';
// A single local profile. Sequences count completed exercises, never elapsed screen time.
const Learning=(()=>{
  const day=86400000;
  const skills=['count','add','take','order','shapes','pattern','build','pairs','difference',...Activities.shared];
  const skillFor=type=>({match:'read',pictures:'pattern'})[type]||type;
  function create(){
    return {total:0,skills:{},recent:[],languages:languages.map(()=>({read:{},write:{},letters:{}}))};
  }
  function stage(record){
    if(!record)return 'new';
    if(record.streak===0)return 'review';
    return record.streak>=3?'familiar':'practising';
  }
  function due(record,sequence,now){
    if(!record)return false;
    const i=Math.min(4,record.streak);
    return sequence-record.last>=[2,5,12,30,60][i] ||
      now-record.time>=[.1,1,3,7,14][i]*day;
  }
  function mark(table,id,assisted,seq,time){
    const row=table[id]??={total:0,clean:0,streak:0};
    row.total++;
    if(!assisted)row.clean++;
    row.streak=assisted?0:row.streak+1;
    row.last=seq;
    row.time=time;
    return row;
  }
  function record(profile,exercise,lang,small,destination,now=Date.now()){
    const seq=++profile.total;
    const skill=skillFor(exercise.type);
    const assisted=exercise.errors>0;
    const language=profile.languages[lang];
    const entry={skill,lang,assisted,place:destination.id,time:now};
    const literacy=Activities.literacy.includes(skill);
    if(skill==='read'||skill==='write'||literacy){
      const word=(exercise.personal||vocabulary[exercise.word][lang+1]).replaceAll('|','').toLowerCase();
      if(exercise.personal)entry.personal=exercise.personal;
      else entry.word=exercise.word;
      entry.small=small;
      // Only a single letter is displayed in a case-matching question.
      mark(language[skill]??={},skill==='twins'?word[0]:word,assisted,seq,now);
      if(literacy)advance(language.activities??={},skill,exercise,seq,now);
      if(skill==='write'){
        // A repeated letter in one word counts once. Help on R shouldn't count against A.
        for(const letter of new Set(small?word:word.toUpperCase())){
          if(!" -'".includes(letter))mark(language.letters,letter,exercise.trouble.has(letter),seq,now);
        }
      }
    }else{
      const row=advance(profile.skills,skill,exercise,seq,now);
      const upper=skill==='count'?exercise.count:skill==='add'?exercise.solution:
        skill==='take'?exercise.a:skill==='order'?exercise.deck.length:
        skill==='collect'||skill==='line'?exercise.target:0;
      if(upper&&!assisted)row.best=Math.max(upper,row.best||0);
      if(['count','order','line','collect'].includes(skill))entry.detail=String(upper);
      if(skill==='add'||skill==='take'){
        entry.detail=exercise.a+(skill==='add'?' + ':' − ')+exercise.b+' = '+exercise.solution;
      }
    }
    profile.recent.unshift(entry);
    profile.recent.length=Math.min(12,profile.recent.length);
  }
  function advance(table,skill,exercise,seq,now){
    const row=mark(table,skill,exercise.errors>0,seq,now);
    row.level??=exercise.level;
    if(exercise.errors>=2)row.level=Math.max(0,row.level-1);
    else if(row.streak&&row.streak%3===0)row.level=Math.min(2,row.level+1);
    return row;
  }

  // Keep the destination's pictures and ordinary order as tie breakers. Every
  // third opportunity reserves space for discovery, even with many due reviews.
  function selectWord(profile,exercise,destination,lang,small,now=Date.now(),guided=false){
    const skill=skillFor(exercise.type);
    const language=profile.languages[lang];
    const {size,offset}=destination;
    const choices=[];
    for(let i=0;i<size;i++){
      const index=offset+(exercise.word-offset+i)%size;
      const word=vocabulary[index][lang+1].replaceAll('|','').toLowerCase();
      if(!Activities.eligible(exercise,vocabulary[index][lang+1]))continue;
      const row=language[skill]?.[skill==='twins'?word[0]:word];
      const ready=due(row,profile.total,now);
      const newWord=!row;
      let rank=newWord?4:ready?(row.streak===0?8:row.streak<3?6:5):0;
      if(newWord && exercise.n%3===2)rank=12;
      if((skill==='write'||skill==='spell'||guided)&&(newWord||ready)){
        const letters=small?word:word.toUpperCase();
        if([...letters].some(ch=>stage(language.letters[ch])==='review'))rank+=3;
      }
      choices.push({index,rank,last:row?.last||0});
    }
    choices.sort((a,b)=>b.rank-a.rank||a.last-b.last);
    return choices[0].index;
  }
  function adapt(profile,exercise,destination,lang,small,pairedWord,guided=false,manual=-1){
    const skill=skillFor(exercise.type);
    exercise.trouble=new Set();
    exercise.errors=0;
    const literacy=Activities.literacy.includes(skill);
    if(literacy)exercise.level=manual>=0?manual:profile.languages[lang].activities?.[skill]?.level||0;
    if(guided&&skill==='initial'){
      // The next activity spells this same word using individual tiles.
      exercise.maxLetters=5+(manual>=0?manual:profile.languages[lang].activities?.spell?.level||0);
    }
    if(skill!=='read'&&skill!=='write'&&!literacy)return;
    const {offset,size}=destination;
    const word=pairedWord>=offset&&pairedWord<offset+size&&Activities.eligible(exercise,vocabulary[pairedWord][lang+1])?pairedWord:
      selectWord(profile,exercise,destination,lang,small,Date.now(),guided);
    // Rotate the distractors with the target so all three remain different.
    const delta=word-exercise.word;
    if(skill==='read')exercise.answers=exercise.answers.map(id=>offset+(id-offset+delta+size)%size);
    exercise.word=exercise.solution=word;
  }
  return {create,record,stage,due,selectWord,adapt,skillFor,skills};
})();
