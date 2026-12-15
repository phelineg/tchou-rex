'use strict';
// Each slot is [shape, centre x, centre y, width]. The same viewBox is used for
// hit testing and rendering so that rotating the tablet keeps drops aligned.
const plans = [
  {
    slots:[[2,103,71,90],[1,103,143,50],[0,220,86,52],[1,337,143,50],[2,337,71,90]],
    drawing:`
      <path d="M142 201V73h28V50h27v23h46V50h27v23h28v128" fill="#eabf77"/>
      <path d="M62 201V103h82v98m152 0v-98h82v98" fill="#e5a564"/>
      <path d="M60 103h86m148 0h86M62 180h82m152 0h82M144 121h152" />
      <path d="M184 201v-42a36 36 0 0 1 72 0v42" fill="#8f5840"/>
      <path d="M220 125v76m-17-69v69m34-69v69" stroke="#674638"/>
      <g fill="#f3c469"><circle cx="211" cy="169" r="4"/><circle cx="229" cy="169" r="4"/></g>
      <g fill="#cb4c32"><path d="M220 60V9l43 10-43 13M103 35V9l-32 10 32 9m234 7V9l32 10-32 9"/></g>`
  },
  {
    slots:[[1,148,150,60],[1,292,150,60],[2,220,58,100]],
    drawing:`
      <path d="M98 201V96h244v105Z" fill="#ffda91"/>
      <path d="M285 69V21h26v48" fill="#b7633b"/>
      <path d="M77 99l36-54h214l36 54Z" fill="#cb5939"/>
      <path d="M193 201v-58a27 27 0 0 1 54 0v58" fill="#659683"/>
      <circle cx="233" cy="170" r="4" fill="#f7db83"/>
      <path d="M40 204v-71m360 71v-71" stroke-width="8"/>
      <path d="M40 75l-32 79h64Zm360 0-32 79h64Z" fill="#87a869"/>`
  },
  {
    slots:[[1,116,91,62],[0,120,176,68],[0,303,176,68],[2,281,73,76]],
    drawing:`
      <path d="M43 165v-44l25-6V49h100v116Z" fill="#c75332"/>
      <path d="M63 47h112V34H63Z" fill="#8b3829"/>
      <path d="M169 147h209v26H169Z" fill="#47647a"/>
      <path d="M178 68h25v42h163V68h27l-21 77H183Z" fill="#efb43e"/>
      <path d="M203 127h147M37 158h39m281 0h33" stroke-width="8" />
      <rect x="41" y="126" width="17" height="17" rx="4" fill="#ffe89a"/>`
  }
];
function blueprint(project,placed){
  const plan=plans[project];
  const parts=plan.slots.map(([kind,x,y,d],i)=>{
    const shape=['<circle r="46"/>','<rect x="-45" y="-45" width="90" height="90" rx="6"/>',
      '<path d="M0 -46L48 44H-48Z"/>'][kind];
    const painted=i<placed;
    return `<g transform="translate(${x} ${y}) scale(${d/100})" class="socket ${painted?'fitted':i===placed?'target':'waiting'}"
      fill="${painted?['#c54d30','#32648d','#e4a032'][kind]:'#fff9e8'}">${shape}
      ${painted&&kind===0?'<circle r="15" fill="#ffe4a6"/>':''}
      ${painted&&kind===1?'<path d="M-42 0H42M0 -42V42" stroke="#f8d398"/>':''}</g>`;
  }).join('');
  return `<svg class="blueprint" viewBox="0 0 440 224" fill="none" stroke="#754629" stroke-linejoin="round" stroke-linecap="round" stroke-width="3">
    <ellipse cx="220" cy="204" rx="211" ry="12" fill="#ccd6a3" stroke="none"/>
    ${plan.drawing}${parts}</svg>`;
}
function enableBlockDrag(root,drop){
  for(const button of root.querySelectorAll('.option')){
    let drag;
    const block=button.querySelector('.shape');
    function release(){
      drag=null;
      block.style.transform='';
      button.classList.remove('moving');
    }
    button.onpointerdown=e=>{
      if(!e.isPrimary||button.disabled)return;
      button.onclick=null;
      button.setPointerCapture(e.pointerId);
      drag={x:e.clientX,y:e.clientY,id:e.pointerId};
    };
    button.onpointermove=e=>{
      if(drag?.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.moved && Math.hypot(dx,dy)<10)return;
      drag.moved=true;
      button.classList.add('moving');
      block.style.transform='translate('+dx+'px,'+dy+'px)';
    };
    button.onpointerup=e=>{
      if(drag?.id!==e.pointerId)return;
      if(!drag.moved){release();return;}
      const rect=root.querySelector('.target')?.getBoundingClientRect();
      release();
      // Pointer capture also dispatches a click on release. Consume only that click.
      button.onclick=event=>{event.stopPropagation();button.onclick=null};
      setTimeout(()=>button.onclick=null,400);
      if(!rect)return;
      const padding=Math.max(24,rect.width*.45);
      if(e.clientX>=rect.left-padding&&e.clientX<=rect.right+padding&&
         e.clientY>=rect.top-padding&&e.clientY<=rect.bottom+padding)drop(button);
    };
    button.onpointercancel=release;
  }
}
