'use strict';
// A separate viewBox per fossil lets the same outline serve as a loose piece
// and as a precise fit in the reconstructed skeleton.
const MissionArt=(()=>{
  const svg=(box,body,cls='')=>'<svg class="'+cls+'" aria-hidden="true" viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
  const bones=[
    ['302 6 120 86','<path fill-rule="evenodd" d="M309 52Q304 21 333 14Q368 7 383 29L409 40L413 57L381 56L361 51L385 69L407 65L396 80L366 79L337 61L321 68Z M329 37a11 11 0 1 0 22 0a11 11 0 1 0-22 0M386 42a4 4 0 1 0 8 0a4 4 0 1 0-8 0"/><path d="M375 55l5 8 4-7m8 1 4 6 4-6"/>'],
    ['6 69 168 75','<path d="M166 78Q92 126 13 123Q67 148 169 99Z"/><path fill="none" d="M147 88l4 17m-27-6 4 14m-27-5 4 13m-26-6 3 12m-27-6 1 8"/>'],
    ['156 42 160 60','<path d="M162 80Q203 49 267 68Q288 75 307 49L310 67Q294 95 264 86Q207 69 168 97Z"/><path fill="none" d="M183 65l5 19m14-25 2 17m17-18v19m20-17-2 18m23-14-4 18m21-11-3 15m18-22 5 15"/>'],
    ['175 77 103 83','<path d="M189 88Q171 126 221 150Q187 119 199 84ZM210 84Q194 121 235 151Q207 118 221 84ZM230 84Q219 116 242 144Q230 112 240 85ZM250 87Q256 120 243 143Q270 119 260 90Z"/>'],
    ['117 90 83 152','<path d="M158 99Q182 86 183 111L154 158Q144 168 134 153ZM138 167L152 166L169 210L153 218ZM153 224L167 217L189 225L193 234H149Z"/>'],
    ['252 90 86 152','<path d="M267 99Q289 84 292 109L304 153Q294 165 282 150ZM282 164L302 162L297 213L284 213ZM284 220H299L322 226L327 234H278Z"/>']
  ];
  const fragment=(i,flip)=>'<g '+(flip?'transform="translate(430 0) scale(-1 1)"':'')+'>'+bones[i][1]+'</g>';
  function bone(i,flip){
    const box=bones[i][0].split(' ').map(Number);
    if(flip)box[0]=430-box[0]-box[2];
    return svg(box.join(' '),fragment(i,flip),'bone');
  }
  function skeleton(e){
    return svg('0 0 430 250','<ellipse cx="227" cy="236" rx="159" ry="7" fill="#b9a982" opacity=".27"/>'+
      bones.map((_,i)=>'<g class="bone '+status(e,i)+'">'+fragment(i,e.n%2)+'</g>').join(''),'skeleton');
  }
  function status(e,i){
    return i===e.order[e.at]?'socket-now':e.order.slice(e.at).includes(i)?'socket-later':'socket-done';
  }
  const blocks=[
    '<rect x="4" y="4" width="72" height="72" rx="6" fill="#7397af"/><rect x="22" y="20" width="36" height="39" rx="3" fill="#fff3ba"/><path d="M40 20V59M22 39H58"/>',
    '<path d="M4 76V4H76V76H56V42a16 16 0 0 0-32 0V76Z" fill="#dcab58"/><circle cx="66" cy="52" r="2"/>',
    '<path d="M3 75L40 5L77 75Z" fill="#d26949"/><path d="M24 50H56M16 65H64"/>',
    '<path d="M5 76V6H20V23H32V6H48V23H60V6H75V76Z" fill="#98ad7e"/><rect x="32" y="36" width="16" height="27" rx="7" fill="#fff2b0"/>'
  ];
  const block=i=>svg('0 0 80 80',blocks[i],'block');
  function building(e,model){
    return svg('0 0 260 245','<path d="M12 234H248" stroke="#99a576" stroke-width="8" stroke-linecap="round"/>'+
      e.plan.map(([id,x,y],i)=>'<g transform="translate('+(10+x*80)+' '+(155-y*75)+')" class="block '+
        (model?'':status(e,i))+'">'+blocks[id]+'</g>').join(''),'structure');
  }
  function wagon(number){
    return svg('0 0 112 100','<g stroke="#354d5b" stroke-width="3"><path d="M0 75H112" stroke-width="6"/>'+
      '<rect x="8" y="12" rx="7" width="96" height="64" fill="#699893"/><rect x="3" y="6" rx="5" width="106" height="13" fill="#c65336"/>'+
      '<rect x="17" y="23" width="78" height="46" rx="6" fill="#fff3cd"/>'+
      [27,85].map(x=>'<circle cx="'+x+'" cy="85" r="12" fill="#526578"/><circle cx="'+x+'" cy="85" r="5" fill="#f3c364"/>').join('')+
      '</g><text x="56" y="61" fill="#203e56" font-size="41" text-anchor="middle">'+number+'</text>','wagon');
  }
  const crate=()=>svg('0 0 54 54','<g stroke="#825537" stroke-width="3" stroke-linejoin="round"><rect x="3" y="3" width="48" height="48" rx="4" fill="#eaba73"/><rect x="9" y="9" width="36" height="36" fill="#c38449"/><path d="M5 11L11 5L49 43L43 49Z" fill="#ffe2a6"/></g>','crate');
  function ship(e){
    const loaded=e.at?e.total:e.base;
    const boxes=Array.from({length:e.total},(_,i)=>'<g transform="translate('+(175+(i%6)*52)+' '+(86-52*Math.floor(i/6))+')">'+
      (i<loaded?crate().replace('class="crate"','width="52" height="52"'):'<rect x="4" y="4" width="44" height="44" rx="4" stroke="#9e8251" stroke-width="3" stroke-dasharray="6 4" fill="#fdf2d2"/>')+'</g>').join('');
    return svg('0 0 570 239','<g stroke="#324c63" stroke-width="4" stroke-linejoin="round">'+
      '<path d="M93 85V26h29v59" fill="#c95539"/><path d="M93 39h29M142 69V11l32 11-32 10" fill="#dcb752"/>'+
      '<rect x="64" y="66" width="95" height="85" rx="6" fill="#fbf1d8"/><path d="M51 67H169" stroke-width="10"/>'+
      '<path d="M76 87h16v16H76Zm29 0h16v16h-16Zm29 0h13v16h-13Z" fill="#89b6bf"/>'+
      '<path d="M30 140H470l69-27q-7 54-63 95H89Z" fill="#457895"/><path d="M60 175H508l-32 33H89Z" fill="#c95539"/>'+
      '<path d="M465 157h17m-51 0h17m-51 0h17" stroke="#ffeabe" stroke-width="8"/></g>'+boxes+
      '<path d="M6 203q30-20 62 0t62 0t62 0t62 0t62 0t62 0t62 0t62 0t62 0" fill="none" stroke="#72acaf" stroke-width="12" stroke-linecap="round"/>','ship');
  }
  // Schematic bird toes, fox pads, bear paw and squirrel bounding pattern.
  const prints=[
    '<path d="M50 86V12M50 62L13 28M50 62L87 28" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>',
    '<path d="M25 71Q48 28 75 71Q85 92 50 83Q15 92 25 71"/><ellipse cx="17" cy="46" rx="10" ry="14"/><ellipse cx="38" cy="24" rx="10" ry="16"/><ellipse cx="63" cy="24" rx="10" ry="16"/><ellipse cx="84" cy="46" rx="10" ry="14"/>',
    '<path d="M12 53Q41 29 85 43Q99 65 76 82Q40 99 15 77Z"/>'+[12,30,49,68,87].map((x,i)=>'<ellipse cx="'+x+'" cy="'+(15+(4-i)**2*1.35)+'" rx="8" ry="12"/>').join(''),
    '<ellipse cx="20" cy="31" rx="12" ry="25" transform="rotate(-16 20 31)"/><ellipse cx="80" cy="31" rx="12" ry="25" transform="rotate(16 80 31)"/><ellipse cx="39" cy="75" rx="9" ry="15"/><ellipse cx="61" cy="75" rx="9" ry="15"/>'
  ];
  const print=i=>svg('0 0 100 100',prints[i],'footprint');
  const rover=()=>svg('0 0 96 80','<g stroke="#2f4657" stroke-width="4" stroke-linejoin="round"><path d="M50 49V15H22" fill="none"/><rect x="23" y="7" width="38" height="19" rx="7" fill="#ffefcb"/><circle cx="36" cy="16" r="4"/><circle cx="49" cy="16" r="4"/><path d="M17 37H79L72 61H25Z" fill="#df8c33"/>'+[18,48,78].map(x=>'<circle cx="'+x+'" cy="63" r="12" fill="#405769"/><circle cx="'+x+'" cy="63" r="6" fill="#eee7da"/>').join('')+'</g>');
  const ration=()=>svg('0 0 80 80','<path d="M43 40Q20 5 34 4Q45 0 49 21Q65 1 72 8Q79 17 61 26Q84 25 74 40Z" fill="#648a4d"/><path d="M6 74Q23 19 39 22Q65 28 57 45Q48 60 6 74Z" fill="#ed9041" stroke="#aa5627" stroke-width="3"/><path d="M22 43l9 5m5 7 4 6M33 29l8 6" stroke="#ba5929" stroke-width="4"/>','ration');
  const rock=()=>svg('0 0 90 90','<ellipse cx="46" cy="73" rx="39" ry="8" fill="#24374c"/>'+
    '<path d="M7 64L14 38L34 16L55 13L78 36L84 64L59 75L25 74Z" fill="#9aa7b7" stroke="#283c54" stroke-width="3"/>'+
    '<path d="M15 38L35 17L54 15L42 34L22 48Z" fill="#d0d5d9"/><path d="M43 35L54 15L76 37L62 43Z" fill="#b9c3cf"/>'+
    '<path d="M83 63L77 37L62 43L46 69L25 73L59 74Z" fill="#768597"/>'+
    '<ellipse cx="31" cy="55" rx="10" ry="7" fill="#667a91"/><circle cx="50" cy="45" r="4" fill="#778698"/>');
  return {skeleton,bone,block,building,wagon,crate,ship,print,rover,ration,rock};
})();
