'use strict';
const Activities=(()=>{
  const literacy=['initial','twins','chunks','spell'];
  const shared=['compare','line','collect','position','mosaic','size'];
  const names={
    initial:['Lettre manquante','Saknad bokstav','Missing letter'],
    twins:['Majuscules et minuscules','Stora och små bokstäver','Letter pairs'],
    chunks:['Syllabes','Stavelser','Syllables'],
    spell:['Mots à composer','Bygga ord','Word building'],
    compare:['Comparer des quantités','Jämföra antal','Comparing groups'],
    line:['Nombre manquant','Saknat tal','Missing number'],
    collect:['Former une collection','Samla rätt antal','Making a set'],
    position:['Position','Läge','Position'],
    mosaic:['Mosaïques','Mosaiker','Mosaics'],
    size:['Comparer les tailles','Jämföra storlek','Comparing sizes']
  };
  const prompts={
    initial:['Quelle lettre manque ?','Vilken bokstav saknas?','Which letter is missing?'],
    twins:['Trouve la même lettre.','Hitta samma bokstav.','Find the matching letter.'],
    chunks:['Remets les syllabes dans l’ordre.','Sätt stavelserna i rätt ordning.','Put the syllables in order.'],
    spell:['Compose le mot.','Bygg ordet.','Build the word.'],
    more:['Où y en a-t-il le plus ?','Var finns det flest?','Which group has the most?'],
    fewer:['Où y en a-t-il le moins ?','Var finns det färst?','Which group has the fewest?'],
    line:['Quel nombre manque ?','Vilket tal saknas?','Which number is missing?'],
    collect:['Choisis-en #, puis touche ✓.','Välj # och tryck på ✓.','Pick #, then tap ✓.'],
    check:['Valider','Kontrollera','Check'],
    need:['Encore un peu !','Några till!','Pick a few more!'],
    remove:['Enlève quelques images.','Ta bort några bilder.','Take some away.'],
    above:['Place l’image au-dessus de l’étoile.','Sätt bilden ovanför stjärnan.','Put the picture above the star.'],
    below:['Place l’image sous l’étoile.','Sätt bilden under stjärnan.','Put the picture below the star.'],
    left:['Place l’image à gauche de l’étoile.','Sätt bilden till vänster om stjärnan.','Put the picture to the left of the star.'],
    right:['Place l’image à droite de l’étoile.','Sätt bilden till höger om stjärnan.','Put the picture to the right of the star.'],
    mosaic:['Recopie le modèle.','Gör likadant.','Copy the pattern.'],
    big:['Trouve la plus grande image.','Hitta den största bilden.','Find the biggest picture.'],
    little:['Trouve la plus petite image.','Hitta den minsta bilden.','Find the smallest picture.'],
    take:['Combien en reste-t-il ?','Hur många är kvar?','How many are left?']
  };
  const directions=['above','below','left','right'];
  const text=id=>prompts[id][state.lang];
  function title(e){
    return text(e.prompt).replace('#',e.target);
  }
  function say(e){
    const words=['initial','chunks','spell'].includes(e.type);
    return (words?wordAt(e.word)+'. ':'')+title(e).replace('✓',['la coche','bocken','the tick'][state.lang]);
  }
  function eligible(e,raw){
    if(e.type==='chunks')return raw.includes('|')&&raw.split('|').length<=2+e.level;
    if(e.type==='spell')return !raw.includes(' ')&&raw.replaceAll('|','').length<=5+e.level;
    if(e.type==='initial')return !raw.includes(' ')&&raw.replaceAll('|','').length<=(e.maxLetters??7+e.level);
    return true;
  }
  // Keep the choices stable if a child reopens a step. Each new round and
  // destination has a different starting order, including for repeated letters.
  function shuffle(items,seed){
    const a=items.slice();
    for(let i=a.length-1;i>0;i--){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const j=seed%(i+1);
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function setup(e,destination,lang,small){
    const {type,n,level}=e;
    if(!names[type]&&type!=='take')return;
    e.prompt=type;
    const seed=n+destination.offset+level*13;
    const random=values=>shuffle(values,seed);
    const indices=values=>values.map((_,i)=>i);
    const lower=s=>small?s.toLowerCase():s.toUpperCase();
    if(literacy.includes(type)){
      const raw=lower(vocabulary[e.word][lang+1]);
      e.model=raw.replaceAll('|','');
      if(type==='spell'||type==='chunks'){
        e.parts=type==='spell'?[...e.model]:raw.split('|');
        e.tiles=random(e.parts);
        // Two syllables can start either way so the right-hand tile isn't
        // always the answer. Longer words should require rearrangement.
        if(e.parts.length>2&&e.parts.every((part,i)=>part===e.tiles[i]))e.tiles.push(e.tiles.shift());
        e.used=[];
        e.answers=indices(e.tiles);
        e.solution=e.tiles.indexOf(e.parts[0]);
      }else{
        e.gap=type==='twins'||!level?0:level===1?e.model.length-1:seed%e.model.length;
        const letter=e.model[e.gap];
        const alphabet=Array.from(new Set(vocabulary.flatMap(v=>[...lower(v[lang+1].replace(/[| ]/g,''))])));
        const others=random(alphabet.filter(c=>c!==letter));
        const letters=random([letter,...others.slice(0,2)]);
        e.choices=type==='twins'?letters.map(c=>small?c.toUpperCase():c.toLowerCase()):letters;
        e.answers=indices(letters);
        e.solution=letters.indexOf(letter);
      }
    }
    if(type==='compare'||type==='size'){
      const high=Math.floor(seed/2)%2===0;
      e.prompt=type==='size'?(high?'big':'little'):(high?'more':'fewer');
      const start=1+level+seed%2;
      const values=type==='size'?[42+level*9,70+level*5,100]:[start,start+1,start+(level?2:3)];
      e.choices=random(values);
      e.answers=indices(e.choices);
      e.solution=e.choices.indexOf(values[high?2:0]);
    }
    if(type==='line'){
      const first=1+(seed*7)%[6,16,26][level];
      e.gap=level?1+seed%3:seed%2?2:4;
      e.target=e.solution=first+e.gap;
      e.sequence=Array.from({length:5},(_,i)=>first+i);
      e.answers=random([e.target,e.target-1,e.target+1]);
    }
    if(type==='collect'){
      e.target=2+level*2+seed%3;
      e.selected=new Set();
      e.pool=[6,8,10][level];
    }
    if(type==='position'){
      e.solution=seed%4;
      e.prompt=directions[e.solution];
    }
    if(type==='mosaic'){
      const count=[4,6,9][level];
      e.pattern=random(Array.from({length:count},(_,i)=>(i+seed)%3));
      e.placed=0;
      e.solution=e.pattern[0];
      e.answers=[0,1,2];
    }
  }
  const pic=e=>art(vocabulary[e.word][0],'sample');
  function question(e,done){
    const sample=pic(e);
    switch(e.type){
      case 'twins':return '<div class="big-letter">'+e.model[0]+'</div>';
      case 'initial':return sample+'<div class="letter-strip">'+[...e.model].map((c,i)=>
        i===e.gap?'<b class="slot '+(done?'filled':'')+'">'+(done?c:'?')+'</b>':'<b>'+c+'</b>').join('')+'</div>';
      case 'spell':case 'chunks':
        return sample+'<div class="assembly" style="--units:'+e.model.length+'">'+e.parts.map((part,i)=>{
          const placed=i<e.used.length;
          const guide=!e.level||e.errors||e.level===1&&i===e.used.length;
          return '<b class="slot '+(placed?'filled':i===e.used.length?'current':'')+'">'+
            (placed||guide?part:'·'.repeat(part.length))+'</b>';
        }).join('')+'</div>';
      case 'compare':case 'size':return '';
      case 'line':return '<div class="number-line">'+e.sequence.map((v,i)=>
        '<b class="slot '+(i===e.gap?(done?'filled':'current'):'')+'">'+(i===e.gap&&!done?'?':v)+'</b>').join('')+'</div>';
      case 'collect':
        return '<div class="target-count">'+e.target+'</div><div class="pool" style="--columns:'+e.pool/2+'">'+
          Array.from({length:e.pool},(_,i)=>'<button data-act="gather-'+i+'" aria-label="'+(i+1)+'" aria-pressed="'+
            e.selected.has(i)+'" '+(done?'disabled':'')+'>'+art(world.items[0])+'<b>'+icon('check')+'</b></button>').join('')+'</div>';
      case 'position':
        return '<div class="position-board">'+art('prize73','centre-star')+directions.map((d,i)=>
          btn('answer-'+i,done&&i===e.solution?art(world.items[1]):'','slot option '+d,text(d))).join('')+'</div>';
      case 'mosaic':{
        const grid=model=>'<div class="mosaic-grid" style="--columns:'+(e.pattern.length===4?2:3)+'">'+
          e.pattern.map((v,i)=>'<div class="slot '+(i===e.placed?'current':'')+'">'+(model||i<e.placed?shape(v):'')+'</div>').join('')+'</div>';
        return '<div class="mosaic-pair">'+grid(true)+icon('next')+grid(false)+'</div>';
      }
    }
  }
  function options(e){
    const button=(i,body,extra='',label='')=>btn('answer-'+i,body,'option '+extra,label);
    const group=items=>'<div class="options">'+items.join('')+'</div>';
    switch(e.type){
      case 'initial':case 'twins':return group(e.choices.map((c,i)=>button(i,c)));
      case 'spell':case 'chunks':return group(e.tiles.map((c,i)=>button(i,c,e.used.includes(i)?'used':'')));
      case 'size':return group(e.choices.map((v,i)=>button(i,'<span style="height:'+v+'%">'+pic(e)+'</span>','',v+'%')));
      case 'compare':return group(e.choices.map((v,i)=>button(i,'<span class="pile">'+art(world.items[0]).repeat(v)+'</span>','',String(v))));
      case 'mosaic':return group(e.answers.map(i=>button(i,shape(i))));
      case 'collect':return btn('verify',icon('check'),'primary verify',text('check'));
      case 'position':return '<div class="moving-piece">'+art(world.items[1])+'</div>';
    }
  }
  // An exercise can have several correct taps. Only the completed puzzle
  // contributes to the profile and sticker progress.
  function advance(e,value){
    if(e.parts){
      if(e.used.includes(value))return 'ignore';
      if(e.tiles[value]!==e.parts[e.used.length])return 'retry';
      e.used.push(value);
      if(e.used.length<e.parts.length){
        e.solution=e.tiles.findIndex((v,i)=>!e.used.includes(i)&&v===e.parts[e.used.length]);
        return 'continue';
      }
      e.solution=value;
      return 'done';
    }
    if(e.type==='mosaic'){
      if(value!==e.solution)return 'retry';
      e.placed++;
      if(e.placed===e.pattern.length)return 'done';
      e.solution=e.pattern[e.placed];
      return 'continue';
    }
  }
  function enablePositionDrag(root){
    const piece=root.querySelector('.moving-piece');
    const targets=[...root.querySelectorAll('.position-board button')];
    let start;
    function targetAt(event){
      return targets.find(button=>{
        const rect=button.getBoundingClientRect();
        return event.clientX>=rect.left-6&&event.clientX<=rect.right+6&&
          event.clientY>=rect.top-6&&event.clientY<=rect.bottom+6;
      });
    }
    function clear(){
      start=null;
      piece.style.transform='';
      targets.forEach(button=>button.classList.remove('over'));
    }
    piece.onpointerdown=event=>{
      if(!event.isPrimary)return;
      piece.setPointerCapture(event.pointerId);
      start=event;
    };
    piece.onpointermove=event=>{
      if(start?.pointerId!==event.pointerId)return;
      piece.style.transform='translate('+(event.clientX-start.clientX)+'px,'+(event.clientY-start.clientY)+'px)';
      const over=targetAt(event);
      targets.forEach(button=>button.classList.toggle('over',button===over));
    };
    piece.onpointerup=event=>{
      if(start?.pointerId!==event.pointerId)return;
      clear();
      targetAt(event)?.click();
    };
    piece.onlostpointercapture=clear;
  }
  return {literacy,shared,names,eligible,setup,title,say,question,options,advance,text,enablePositionDrag};
})();
