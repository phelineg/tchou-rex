'use strict';
const Missions=(()=>{
  // Each destination has an independent five-puzzle set and difficulty.
  const data={
    station:['rail','toy5',['Le train','Tåget','Train'],['Range les wagons dans l’ordre.','Sätt vagnarna i rätt ordning.','Put the carriages in order.']],
    site:['plans','prize16',['Les plans','Ritningar','Plans'],['Construis comme sur le plan.','Bygg som på ritningen.','Build it like the plan.']],
    castle:['maze','prize26',['Labyrinthe','Labyrint','Maze'],['Guide le cheval au château.','Led hästen till slottet.','Guide the horse to the castle.']],
    valley:['fossil','prize30',['Le squelette','Skelettet','Skeleton'],['Retrouve les os du dinosaure.','Hitta dinosauriens ben.','Put the dinosaur bones back.']],
    port:['cargo','prize36',['La cargaison','Lasten','Cargo'],['Charge # caisses en tout.','Lasta totalt # lådor.','Load # crates in total.']],
    airport:['flight','prize2',['En vol','Flygtur','Flight'],['Suis les flèches pour atterrir.','Följ pilarna för att landa.','Follow the arrows to land.']],
    forest:['tracks','prize55',['Les traces','Spåren','Tracks'],['Qui a laissé ces traces ?','Vem har lämnat spåren?','Who left these tracks?']],
    farm:['feed','prize70',['Le repas','Matdags','Feeding'],['Donne # carottes à chacun.','Ge varje djur # morötter.','Give each animal # carrots.']],
    space:['rover','prize76',['Le rover','Månbilen','Moon rover'],['Guide le rover au drapeau.','Styr månbilen till flaggan.','Guide the rover to the flag.']]
  };
  const names=Object.fromEntries(Object.values(data).map(([id,,name])=>[id,name]));
  const kinds=Object.keys(names);
  const title=w=>data[w.id][2][state.lang];
  function tile(w){
    return btn('practice-4',art(data[w.id][1])+'<span>'+title(w)+'</span><b aria-hidden="true">★</b>','tile special');
  }
  function prompt(e){
    return data[e.place][3][state.lang].replace('#',e.type==='feed'?e.share:e.total);
  }
  function voice(e){
    const extra={
      rover:['Choisis les flèches, puis appuie sur le bouton rouge.','Välj pilar och tryck på den röda knappen.','Choose the arrows, then press the red button.'],
      maze:['Touche les points dorés pour avancer.','Tryck på de gula prickarna för att gå vidare.','Tap the golden dots to move.'],
      feed:['Touche un animal pour lui donner une carotte.','Tryck på ett djur för att ge det en morot.','Tap an animal to give it a carrot.']
    };
    return prompt(e)+(extra[e.type]?' '+extra[e.type][state.lang]:'');
  }
  function make(w,n,skills,logged){
    const type=data[w.id][0],level=logged?.level??skills[type]?.level??0;
    const e={mission:true,type,place:w.id,n,level,errors:0,misses:0,at:0};
    let seed=(n+7)*8941+(level+1)*137+123;
    function shuffle(list){
      const out=list.slice();
      for(let i=out.length-1;i>0;i--){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const j=Math.floor(seed/4294967296*(i+1));
        [out[i],out[j]]=[out[j],out[i]];
      }
      return out;
    }
    switch(type){
      case 'rail':{
        const first=1+n*[1,3,7][level]%[4,11,26][level];
        e.train=Array.from({length:3+level},(_,i)=>first+i);
        e.order=e.train.slice(1);
        e.choices=shuffle(e.order);
        if(e.choices.length>2&&e.choices.every((v,i)=>e.order[i]===v))e.choices.push(e.choices.shift());
        break;
      }
      case 'plans':{
        // Blocks have a kind and a position on the plan measured in storeys.
        const roof=n%2?3:2;
        e.plan=level===0?[[1,1,0],[0,1,1],[roof,1,2]]:
          [[0,0,0],[1,1,0],[0,2,0],[roof,0,1],[roof,2,1]];
        if(level===2)e.plan.push([0,1,1],[roof===2?3:2,1,2]);
        e.order=e.plan.map((_,i)=>i);
        e.choices=shuffle([0,1,2,3].filter(id=>level||id!==5-roof));
        break;
      }
      case 'fossil':
        e.order=shuffle([0,1,2,3,4,5]).slice(0,2+level*2);
        e.racks=e.order.map(id=>shuffle([id,...shuffle([0,1,2,3,4,5].filter(x=>x!==id)).slice(0,2)]));
        break;
      case 'cargo':{
        e.base=1+level+n%[3,4,5][level];
        e.load=1+(n*3+1)%[2,4,5][level];
        e.total=e.base+e.load;
        const start=Math.max(1,e.load-1);
        e.choices=shuffle([start,start+1,start+2]);
        break;
      }
      case 'tracks':{
        e.animal=[0,1,2,3,1,3,0,2][n%8];
        e.choices=shuffle([e.animal,...shuffle([0,1,2,3].filter(i=>i!==e.animal)).slice(0,level===2?3:2)]);
        break;
      }
      case 'feed':
        e.share=2+level+n%2;
        e.bowls=Array(level?3:2).fill(0);
        e.animals=Array.from({length:e.bowls.length},(_,i)=>[70,19,63][(i+n)%3]);
        break;
      default:Routes.setup(e,shuffle);
    }
    return e;
  }
  const choice=(value,body,label,cls='')=>btn('turn-'+value,body,'piece '+cls,label);
  const row=items=>'<div class="supplies">'+items.join('')+'</div>';
  const drop=html=>'<div class="drop-area">'+html+'</div>';
  const draggable=(v,html,label,cls='')=>choice(v,html,label,'grab '+cls);
  const animalArt=[56,55,62,59];
  const animalNames=[
    ['Hibou','Renard','Ours','Écureuil'],
    ['Uggla','Räv','Björn','Ekorre'],
    ['Owl','Fox','Bear','Squirrel']
  ];
  function answerName(e){
    if(e.type==='tracks')return animalNames[state.lang][e.animal];
    if(e.type==='rail')return String(e.train.at(-1));
    if(e.type==='cargo')return String(e.total);
    return '';
  }
  function expected(e){
    switch(e.type){
      case 'rail':case 'fossil':return e.order[e.at];
      case 'plans':return e.plan[e.at]?.[0];
      case 'cargo':return e.load;
      case 'tracks':return e.animal;
      case 'feed':return e.bowls.findIndex(x=>x<e.share);
    }
  }
  function view(e){
    const a=MissionArt;
    switch(e.type){
      case 'rail':{
        const train=art('toy5','engine')+e.train.map((x,i)=>i<=e.at?a.wagon(x):
          '<b class="missing-car '+(i===e.at+1?'now':'')+'">'+(i===e.at+1?'?':'')+'</b>').join('');
        return drop('<div class="railway">'+train+'</div>')+row(e.choices.map(x=>
          draggable(x,a.wagon(x),String(x),e.order.indexOf(x)<e.at?'spent':'')));
      }
      case 'plans':return '<div class="workbench">'+a.building(e,true)+icon('next')+drop(a.building(e,false))+'</div>'+
        row(e.choices.map(i=>draggable(i,a.block(i),String(i+1))));
      case 'fossil':return drop(a.skeleton(e))+row((e.racks[e.at]||[]).map(i=>draggable(i,a.bone(i,e.n%2),String(i+1))));
      case 'cargo':return drop(a.ship(e))+'<div class="equation">'+e.base+' + <b>'+(e.at?e.load:'?')+'</b> = '+e.total+'</div>'+
        row(e.choices.map(v=>draggable(v,'<span class="freight">'+a.crate().repeat(v)+'</span><b>'+v+'</b>',String(v))));
      case 'tracks':{
        const guide=e.level===0||e.guide||e.misses>0;
        const label=['Voir les empreintes','Visa spåren','Show tracks'][state.lang];
        return '<div class="track-sample">'+a.print(e.animal).repeat(3)+'</div>'+row(e.choices.map(i=>
          choice(i,art('prize'+animalArt[i])+(guide||e.at?a.print(i):''),animalNames[state.lang][i],e.at&&i===e.animal?'matched':'')))+
          (guide||e.at?'':btn('turn-9',art('toy0')+label,'journal guide-book'));
      }
      case 'feed':{
        const left=e.share*e.bowls.length-e.bowls.reduce((sum,n)=>sum+n,0);
        return row(e.bowls.map((count,i)=>choice(i,art('prize'+e.animals[i])+
          '<span class="trough">'+Array.from({length:e.share},(_,j)=>j<count?a.ration():'<i></i>').join('')+'</span>'+
          '<strong>'+(count===e.share?icon('check'):count)+'</strong>',String(count)+' / '+e.share,count===e.share?'full':'')))+
          '<div class="feed-basket">'+(left?'<div class="grab harvest">'+a.ration()+'<b>× '+left+'</b></div>':icon('check'))+'</div>';
      }
      default:return Routes.view(e);
    }
  }
  function act(e,value){
    if(e.links)return Routes.turn(e,value);
    if(e.type==='feed'){
      if(e.bowls[value]>=e.share)return 'retry';
      e.bowls[value]++;
      return e.bowls.every(v=>v===e.share)?'done':'more';
    }
    if(e.type==='tracks'&&value===9){e.guide=true;return 'edit'}
    if(e.type==='rail'&&e.order.indexOf(value)<e.at)return 'ignore';
    if(value!==expected(e))return 'retry';
    e.at++;
    return !e.order||e.at===e.order.length?'done':'more';
  }
  function bind(board,e){
    const solvedNow=solved||e.running;
    for(const button of board.querySelectorAll('button')){
      if(solvedNow||button.classList.contains('spent'))button.disabled=true;
    }
    if(solvedNow)return;
    if(e.misses>=2&&!e.links)board.querySelector('[data-act="turn-'+expected(e)+'"]')?.classList.add('suggested');
    for(const source of board.querySelectorAll('.grab')){
      if(source.disabled)continue;
      let start;
      const feed=e.type==='feed';
      const zones=board.querySelectorAll(feed?'.piece':'.drop-area');
      function over(event){
        return [...zones].find(zone=>{
          const rect=zone.getBoundingClientRect();
          return event.clientX>=rect.left-8&&event.clientX<=rect.right+8&&
            event.clientY>=rect.top-10&&event.clientY<=rect.bottom+10;
        });
      }
      function clear(){
        start=null;
        source.style.transform='';
        source.classList.remove('dragging');
        zones.forEach(zone=>zone.classList.remove('over'));
      }
      source.onpointerdown=event=>{
        if(!event.isPrimary)return;
        source.onclick=null;
        source.setPointerCapture(event.pointerId);
        start={x:event.clientX,y:event.clientY,id:event.pointerId};
      };
      source.onpointermove=event=>{
        if(start?.id!==event.pointerId)return;
        const dx=event.clientX-start.x,dy=event.clientY-start.y;
        if(!start.moved&&Math.hypot(dx,dy)<10)return;
        start.moved=true;
        source.style.transform='translate('+dx+'px,'+dy+'px)';
        source.classList.add('dragging');
        const target=over(event);
        zones.forEach(zone=>zone.classList.toggle('over',zone===target));
      };
      source.onpointerup=event=>{
        if(start?.id!==event.pointerId)return;
        if(!start.moved){clear();return}
        clear();
        // Ignore the synthetic click which follows a captured pointer release.
        source.onclick=ev=>{ev.stopPropagation();source.onclick=null};
        setTimeout(()=>source.onclick=null,400);
        const target=over(event);
        if(target)play(Number((feed?target:source).dataset.act.split('-')[1]));
      };
      source.onlostpointercapture=clear;
    }
  }
  function paint(e){
    const board=app.querySelector('.mission-board');
    board.innerHTML=view(e);bind(board,e);
  }
  function update(e,result){
    if(result==='ignore')return;
    if(result==='retry'){e.errors++;e.misses++}
    if(result==='more'||result==='done')e.misses=0;
    paint(e);
    const feedback=app.querySelector('.feedback');
    feedback.textContent='';
    if(result==='done'){
      win();
      app.querySelectorAll('.mission-board button').forEach(button=>button.disabled=true);
    }else if(result==='retry')hint();
    else if(result==='run'){
      setTimeout(()=>{
        // A delayed movement must never finish a different puzzle after navigation.
        if(page==='exercise'&&ex===e&&e.running)update(e,Routes.tick(e));
      },matchMedia('(prefers-reduced-motion: reduce)').matches?80:490);
    }
  }
  function play(value){
    if(page!=='exercise'||!ex.mission||ex.running||solved)return;
    const result=act(ex,value);
    if(result==='more'&&ex.type==='rail')speak(String(value));
    if(result==='more'&&ex.type==='feed')speak(String(ex.bowls[value]));
    update(ex,result);
  }
  return {make,view,bind,play,prompt,voice,title,tile,names,kinds,answerName};
})();
