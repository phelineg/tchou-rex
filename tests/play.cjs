const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
 const context=await browser.newContext({hasTouch:true,viewport:{width:1024,height:768}});
 const p=await context.newPage()
 const errors=[];
 p.on('pageerror',e=>errors.push(String(e)));
 p.setDefaultTimeout(4500);
 const act=id=>p.locator('[data-act="'+id+'"]').tap()
 const snap=async n=>{await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())));await p.screenshot({path:'.qa/'+n+'.jpg',quality:90,fullPage:true})}
 const check=async()=>assert.ok(await p.evaluate(()=>document.body.scrollHeight<=innerHeight+1))
 require('fs').mkdirSync('.qa',{recursive:true});
 const url=process.argv[2]||'http://127.0.0.1:4188/';
 await p.goto(url);await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await snap('home');
 await act('sound');
 await act('start');await snap('read');
 await act('answer-3');await act('answer-7');await act('answer-0');await snap('correct');
 await act('next');await snap('write');
 const trace=async()=>{
   const paths=await p.locator('.guide').evaluateAll(els=>els.map(el=>{
      const len=el.getTotalLength(), steps=Math.ceil(len/9)
      return Array.from({length:steps+1},(_,i)=>{const {x,y}=el.getPointAtLength(i*len/steps).matrixTransform(el.getScreenCTM());return {x,y}})
   }))
   for(const points of paths){
    await p.mouse.move(points[0].x,points[0].y);await p.mouse.down()
    for(const {x,y} of points)await p.mouse.move(x,y)
    await p.mouse.up()
   }
   await p.locator('[data-act=next]').waitFor()
 }
 await trace();await snap('traced');await act('next');await act('count-0');await act('count-1');await snap('count');await act('answer-4');
 await act('next');await snap('add');await act('answer-5');await act('next');await snap('logic');await act('answer-1');await act('next');await snap('reward');
 await act('prize-0');await snap('album');
 const box=await p.locator('.sticker').boundingBox();
 await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();await p.mouse.move(650,400,{steps:10});await p.mouse.up()
 await context.setOffline(true);await p.reload();await act('album');const newBox=await p.locator('.sticker').boundingBox();assert.ok(newBox.x>box.x+100);
 await act('home');
 for(const i of [1,2,0]){
   await act('language');await act('pick-'+i);await snap('lang'+i)
   await act('practice-1');
   if(i===1){await trace();await act('next');await act('case');await trace();await act('next');await act('case');}
   await act('home');
 }
 const issues=await p.evaluate(()=>{
   const seen=new Set(),problems=[];
   state.sound=false;page='exercise';solved=false;
   for(state.lang=0;state.lang<3;state.lang++)for(const small of [true,false]){
     state.small=small;
     for(let round=0;round<14;round++)for(const step of [0,1]){
       ex=lesson(-1,step,round);render();
       for(const el of document.querySelectorAll('.option'))if(el.scrollWidth>el.clientWidth+1&&!seen.has(el.textContent)){
         seen.add(el.textContent);problems.push(el.textContent);
       }
     }
   }
   return problems
 })
 assert.deepEqual(issues,[]);
 await p.reload();await act('practice-3');await check();
 await act('home');await act('practice-2');await check();
 await act('home');await act('practice-0');await check();
 assert.equal(errors.length,0);
 console.log('Passed playthrough, drag, persistence, offline, switch, Swedish tracing, alphabet')
 }finally{await browser.close()}
})()
