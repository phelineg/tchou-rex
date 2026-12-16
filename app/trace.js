'use strict';
// School print centrelines. The capitals run from y=10 to the baseline at 90.
const strokes = {
 A:'M5 90L35 10 65 90 M17 59H53',B:'M10 10V90 M10 10H35C70 10 70 48 35 48H10 M10 48H37C74 48 74 90 37 90H10',
 C:'M61 21C44 0 7 8 7 50S44 100 61 79',D:'M10 10V90 M10 10H25C76 10 76 90 25 90H10',
 E:'M10 10V90 M10 10H62 M10 49H50 M10 90H62',F:'M10 10V90 M10 10H62 M10 49H49',
 G:'M61 22C42 0 7 8 7 50S44 100 61 79V54H38',H:'M9 10V90 M61 10V90 M9 49H61',
 I:'M35 10V90',J:'M56 10V68Q56 90 32 90T8 69',K:'M10 10V90 M61 10L10 54 M31 37L62 90',
 L:'M10 10V90H60',M:'M6 90V10L35 61 64 10V90',N:'M9 90V10L61 90V10',
 O:'M35 10C-4 10 -4 90 35 90S74 10 35 10',P:'M10 10V90 M10 10H36C71 10 71 52 36 52H10',
 Q:'M35 10C-4 10 -4 90 35 90S74 10 35 10 M40 68L65 95',
 R:'M10 10V90 M10 10H36C71 10 71 50 36 50H10 M32 50L63 90',
 S:'M59 21C42 0 5 10 10 32C15 52 61 43 61 70C61 94 23 98 7 78',
 T:'M5 10H65 M35 10V90',U:'M9 10V62C9 100 61 100 61 62V10',
 V:'M5 10L35 90 65 10',W:'M3 10L17 90 35 35 53 90 67 10',
 X:'M6 10L64 90 M64 10L6 90',Y:'M6 10L35 50 64 10 M35 50V90',Z:'M6 10H64L6 90H64',
 a:'M57 55C45 29 9 40 9 66S45 101 57 77 M57 41V90',b:'M12 10V90 M12 55C24 29 60 40 60 66S24 101 12 77',
 c:'M56 49C38 30 10 42 10 66S38 102 56 82',d:'M58 10V90 M58 55C46 29 10 40 10 66S46 101 58 77',
 e:'M11 64H59C59 32 10 31 10 65C10 90 36 98 56 82',f:'M56 17Q28 0 28 34V90 M10 43H51',
 g:'M57 54C45 29 9 40 9 65S45 100 57 76 M57 41V96C57 123 26 122 13 111',
 h:'M12 10V90 M12 59C20 33 58 34 58 60V90',i:'M35 18V19 M35 42V90',
 j:'M44 18V19 M44 42V97Q44 123 18 115',k:'M13 10V90 M56 40L13 71 M31 58L60 90',
 l:'M35 10V90',m:'M5 42V90 M5 56Q19 27 35 53V90 M35 56Q56 25 65 54V90',
 n:'M12 41V90 M12 59C20 33 58 34 58 60V90',o:'M35 41C1 41 1 90 35 90S69 41 35 41',
 p:'M12 41V118 M12 55C24 29 60 40 60 66S24 101 12 77',q:'M58 41V118 M58 55C46 29 10 40 10 66S46 101 58 77',
 r:'M18 42V90 M18 62Q27 36 54 42',s:'M54 48C37 31 8 45 16 58C24 71 56 61 56 78Q51 99 13 84',
 t:'M28 18V73Q28 97 55 86 M10 44H53',u:'M12 42V70C12 98 46 95 58 74 M58 42V90',
 v:'M9 42L35 90 61 42',w:'M3 42L18 90 35 57 52 90 67 42',
 x:'M12 42L58 90 M58 42L12 90',y:'M10 42L35 90 M60 42L20 118',z:'M12 42H58L12 90H58'
};
for(const [ch,accent] of Object.entries({Å:'M35 -18a8 8 0 1 0 .1 0',Ä:'M20 -8v1 M50 -8v1',Â:'M19 -6l16 -12 16 12',
 å:'M35 10a8 8 0 1 0 .1 0',ä:'M20 20v1 M50 20v1',â:'M19 24l16 -12 16 12'}))
  strokes[ch]=accent+' '+strokes[ch.normalize('NFD')[0]];

for(const [ch,accent] of Object.entries({Ô:'M19 -6l16 -12 16 12',É:'M26 -6l18 -13',È:'M26 -19l18 13',
 ô:'M19 24l16 -12 16 12',é:'M26 24l18 -14',è:'M26 10l18 14'}))
  strokes[ch]=accent+' '+strokes[ch.normalize('NFD')[0]];

strokes.Ö='M20 -8v1 M50 -8v1 '+strokes.O;
strokes.ö='M20 20v1 M50 20v1 '+strokes.o;
strokes.Œ='M35 10C-7 10 -7 90 35 90V10 M35 10H66 M35 49H61 M35 90H66';
strokes.œ='M35 65C35 32 3 32 3 65S35 98 35 65H67C67 32 35 32 35 65Q39 102 66 84';

for(const [chars,upper,lower] of [
  ['àù','M26 -19L44 -6','M26 10L44 24'],
  ['êîû','M19 -6L35 -18L51 -6','M19 24L35 12L51 24'],
  ['ëïüÿ','M20 -8v1 M50 -8v1','M20 20v1 M50 20v1']
]){
  for(const ch of chars){
    const base=ch.normalize('NFD')[0];
    strokes[ch]=lower+' '+(base==='i'?'M35 41V90':strokes[base]);
    strokes[ch.toUpperCase()]=upper+' '+strokes[base.toUpperCase()];
  }
}
strokes.ç=strokes.c+' M36 91L43 103Q45 115 26 113';
strokes.Ç=strokes.C+' M36 91L43 103Q45 115 26 113';
strokes['-']='M15 59H55';
strokes["'"]='M39 10L31 31';

function traceWord(svg,word,onComplete,onHint) {
  const width=word.length*88;
  svg.setAttribute('viewBox','-9 -32 '+width+' 164');
  const make=(tag,attrs,parent=svg)=>{
    const el=document.createElementNS(svg.namespaceURI,tag);
    for(const k in attrs) el.setAttribute(k,attrs[k]);
    parent.append(el);
    return el;
  };
  const letters=[...word].map((ch,i)=>{
    if(ch===' ')return null;
    const group=make('g',{transform:'translate('+i*88+' 0)'});
    const segments=strokes[ch].split(/ (?=M)/).map(d=>{
      make('path',{d,class:'track'},group);
      const guide=make('path',{d,class:'guide'},group);
      const length=guide.getTotalLength(), steps=Math.ceil(length/3);
      // Sample the centreline at equal distances, including both ends.
      return Array.from({length:steps+1},(_,j)=>{
        const {x,y}=guide.getPointAtLength(j*length/steps);
        return {x:x+i*88,y,hit:false};
      });
    });
    return {ch,group,segments,points:segments.flat(),done:false};
  }).filter(Boolean);
  const ink=make('path',{class:'ink'});
  const dot=make('circle',{r:5,class:'start'});
  let active,last,bad=0,line='',complete=false;
  let beforeStroke='', samples=0;
  const fresh=new Set();
  const refresh=()=>{
    for(const l of letters) {
      if(l.done) continue;
      const ratio=list=>list.filter(p=>p.hit).length/list.length;
      if(ratio(l.points)>=.8 && l.segments.every(s=>ratio(s)>=.55)){
        l.done=true;
        l.group.classList.add('filled');
      }
    }
    const next=letters.find(l=>!l.done);
    if(!next){complete=true;dot.remove();ink.remove();onComplete();return;}
    const p=next.points.find(p=>!p.hit);
    dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);
  };
  refresh();
  function sample(x,y) {
    samples++;
    let near=false;
    for(const l of letters) {
      if(l.done) continue;
      for(const p of l.points) if((p.x-x)**2+(p.y-y)**2<12**2) {
        near=true;
        if(!p.hit)fresh.add(p);
        p.hit=true;
      }
    }
    if(!near) bad++;
    return near;
  }
  function draw(event){
    if(complete||event.pointerId!==active) return;
    const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const from=last||point;
    const steps=Math.max(1,Math.ceil(Math.hypot(point.x-from.x,point.y-from.y)/4));
    let join=!!last;
    for(let i=1;i<=steps;i++){
      const x=from.x+(point.x-from.x)*i/steps, y=from.y+(point.y-from.y)*i/steps;
      if(sample(x,y)){
        const pos=x.toFixed(1)+' '+y.toFixed(1);
        line+=(join?'L':'M')+pos+(!join?'l0 .1':'');
        join=true;
      }else join=false;
    }
    ink.setAttribute('d',line);
    last=join?point:null;
  }
  svg.onpointerdown=e=>{
    if(active!==undefined||complete)return;
    svg.setPointerCapture(e.pointerId);
    beforeStroke=line;samples=0;bad=0;fresh.clear();
    active=e.pointerId;last=null;draw(e);
  };
  svg.onpointermove=draw;
  svg.onlostpointercapture=e=>{
    if(e.pointerId!==active)return;
    active=undefined;
    // A broad swipe across the page should never erase earlier good strokes.
    if(bad>samples*.55 && samples>6){
      for(const point of fresh)point.hit=false;
      line=beforeStroke;ink.setAttribute('d',line);
      const touched=letters.find(l=>l.points.some(p=>fresh.has(p)));
      onHint((touched||letters.find(l=>!l.done))?.ch);
    }
    refresh();
  };
}
