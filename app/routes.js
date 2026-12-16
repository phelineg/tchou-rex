'use strict';
const Routes=(()=>{
  // Directions are always relative to the screen, including after rotating the iPad.
  const deltas=[[0,-1],[1,0],[0,1],[-1,0]];
  const labels=[['Haut','Droite','Bas','Gauche'],['Upp','Höger','Ned','Vänster'],['Up','Right','Down','Left']];
  const arrow=d=>'<span class="direction dir-'+d+'">'+icon('next')+'</span>';
  function neighbour(e,cell,d){
    const x=cell%e.cols+deltas[d][0],y=Math.floor(cell/e.cols)+deltas[d][1];
    return x>=0&&x<e.cols&&y>=0&&y<e.rows?y*e.cols+x:-1;
  }
  function move(e,cell,d){
    const next=neighbour(e,cell,d);
    return e.links[cell].includes(next)?next:-1;
  }
  function path(e,from){
    const queue=[{cell:from,steps:[]}],seen=new Set([from]);
    for(const {cell,steps} of queue){
      if(cell===e.end)return steps;
      for(let d=0;d<4;d++){
        const next=move(e,cell,d);
        if(next===-1||seen.has(next))continue;
        queue.push({cell:next,steps:[...steps,d]});
        seen.add(next);
      }
    }
  }
  function setup(e,shuffle){
    const maze=e.type==='maze',level=e.level;
    e.cols=(maze?5:3)+level;
    e.rows=3+(maze?level:level>0?1:0);
    const count=e.cols*e.rows;
    const base=Array.from({length:count},(_,i)=>i);
    const reverse=e.n%2===1;
    e.start=e.current=e.cols*(e.n%e.rows)+(reverse?e.cols-1:0);
    e.end=e.cols*((e.n+1+level)%e.rows)+(reverse?0:e.cols-1);
    e.links=base.map(()=>[]);
    if(maze){
      // A spanning tree connects every square, with real forks and dead ends.
      const seen=new Set([e.start]);
      while(seen.size<count){
        const edge=shuffle([...seen]).map(cell=>[cell,shuffle([0,1,2,3]).map(d=>neighbour(e,cell,d))
          .find(next=>next>=0&&!seen.has(next))]).find(([,next])=>next!==undefined);
        const [a,b]=edge;
        e.links[a].push(b);e.links[b].push(a);seen.add(b);
      }
      e.trail=new Set([e.start]);
    }else{
      // Reserve a walkable corridor, then scatter rocks or clouds outside it.
      const vertical=Math.floor(e.end/e.cols)-Math.floor(e.start/e.cols);
      const route=shuffle([...Array(e.cols-1).fill(reverse?3:1),...Array(Math.abs(vertical)).fill(vertical>0?2:0)]);
      const safe=new Set([e.start]);
      let cursor=e.start;
      for(const d of route){cursor=neighbour(e,cursor,d);safe.add(cursor)}
      e.blocked=shuffle(base.filter(i=>!safe.has(i))).slice(0,1+level*2);
      e.links=base.map(cell=>e.blocked.includes(cell)?[]:[0,1,2,3].map(d=>neighbour(e,cell,d))
        .filter(i=>i>=0&&!e.blocked.includes(i)));
      e.route=route;
      e.program=[];
    }
    e.goal=maze?'prize26':e.type==='rover'?'prize22':['prize26','prize54','prize69','prize5'][e.n%4];
  }
  function view(e){
    const maze=e.type==='maze',rover=e.type==='rover';
    const guide=e.misses>=2&&!e.running;
    const best=guide?path(e,e.current):null;
    const next=best?.length?move(e,e.current,best[0]):-1;
    const cells=e.links.map((links,i)=>{
      const actor=i===e.current,end=i===e.end,blocked=e.blocked?.includes(i);
      const content=actor?(rover?MissionArt.rover():art(maze?'prize19':'prize2',e.n%2?'facing-left':'')):
        end?art(e.goal):blocked?(rover?MissionArt.rock():art('prize47')):'';
      const walls=maze?[0,1,2,3].map(d=>move(e,i,d)<0?' wall-'+d:'').join(''):'';
      const cls='map-square'+walls+(actor?' traveller':'')+(end?' goal':'')+(e.trail?.has(i)?' trail':'')+
        (maze&&e.links[e.current].includes(i)?' neighbour':'')+
        (maze&&next===i?' suggested':'')+(blocked?' blocked':'');
      return maze?btn('turn-'+i,content,cls,String(i+1)):'<div class="'+cls+'">'+content+'</div>';
    }).join('');
    const grid='<div class="route-map" style="--cols:'+e.cols+';--rows:'+e.rows+'">'+cells+'</div>';
    if(maze)return grid;
    const list=rover?e.program:e.route;
    const sequence='<div class="route-list">'+e.route.map((_,i)=>'<b class="'+(i<e.at?'travelled':i===(rover&&!e.running?list.length:e.at)?'active-step':'')+'">'+
      (list[i]===undefined?'':arrow(list[i]))+'</b>').join('')+'</div>';
    const suggested=rover?(e.program.length===e.at?best?.[0]:undefined):e.route[e.at];
    const controls=[0,3,2,1].map(d=>btn('turn-'+d,arrow(d),'piece steer turn-'+d+
      (guide&&d===suggested?' suggested':''),labels[state.lang][d])).join('');
    const edit=rover?'<button class="round undo" data-act="turn-4" aria-label="'+
      ['Retirer la dernière flèche','Ta bort sista pilen','Remove last arrow'][state.lang]+'" '+(!list.length?'disabled':'')+'>'+icon('back')+'</button>'+
      '<button class="primary run" data-act="turn-5" aria-label="'+['Démarrer','Kör','Run'][state.lang]+'" '+
      (!list.length?'disabled':'')+'>'+icon('play')+'</button>':'';
    return '<div class="route-layout">'+grid+'<div class="route-console">'+sequence+'<div class="directions">'+controls+'</div>'+
      (edit?'<div class="run-controls">'+edit+'</div>':'')+'</div></div>';
  }
  function turn(e,value){
    if(e.type==='maze'){
      if(!e.links[e.current].includes(value))return value===e.current?'ignore':'retry';
      e.current=value;e.trail.add(value);
      return value===e.end?'done':'more';
    }
    if(e.type==='flight'){
      if(e.route[e.at]!==value)return 'retry';
      e.at++;
      e.current=move(e,e.current,value);
      return e.current===e.end?'done':'more';
    }
    if(value===4){e.program.pop();e.at=0;e.current=e.start;return 'edit'}
    if(value===5){
      if(!e.program.length)return 'ignore';
      e.at=0;e.current=e.start;e.running=true;
      return 'run';
    }
    if(e.program.length<e.route.length)e.program.push(value);
    return 'edit';
  }
  function tick(e){
    const next=move(e,e.current,e.program[e.at]);
    const remaining=next===-1?null:path(e,next);
    // Keep every useful instruction. Stop before a rock or a detour that
    // cannot reach the flag in the available spaces, even on alternate routes.
    if(!remaining||remaining.length>e.route.length-e.at-1){
      e.program.length=e.at;e.running=false;
      return 'retry';
    }
    e.at++;e.current=next;
    if(next===e.end){e.running=false;return 'done'}
    if(e.at===e.program.length){e.running=false;return 'more'}
    return 'run';
  }
  return {setup,view,turn,tick,path,move};
})();
