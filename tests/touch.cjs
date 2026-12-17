const {chromium,webkit}=require('playwright-core');
const assert=require('node:assert/strict');

(async()=>{
 const safari=process.argv.includes('--webkit');
 const browser=safari?await webkit.launch():await chromium.launch({channel:'chrome'});
 try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:1024,height:768}});
  p.setDefaultTimeout(5000);
  const errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  const act=id=>p.locator('[data-act="'+id+'"]').tap();
  const centre=async selector=>{
    const r=await p.locator(selector).boundingBox();
    return {x:r.x+r.width/2,y:r.y+r.height/2};
  };
  const still=async()=>p.waitForFunction(()=>getComputedStyle(app).touchAction==='none');
  const scale=()=>p.evaluate(()=>visualViewport.scale);
  await p.goto(process.argv.find(arg=>arg.startsWith('http'))||'http://127.0.0.1:4188/');
  await p.evaluate(()=>document.fonts.ready);
  await still();
  await act('sound');
  await p.evaluate(()=>{
    window.taps=[];
    document.addEventListener('click',e=>taps.push(e.target.closest('button')?.dataset.act),true);
  });
  const blocked=()=>p.evaluate(()=>['gesturestart','gesturechange'].every(type=>
    !app.dispatchEvent(new Event(type,{bubbles:true,cancelable:true}))));
  assert.ok(await blocked());
  // Chromium accepts actual touch paths. Playwright WebKit exposes native taps
  // only, so also exercise its DOM gesture handlers with touch events.
  const c=safari?null:await p.context().newCDPSession(p);
  async function send(type,...points){
    if(c)return c.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(({x,y},id)=>({x,y,id}))});
    return p.evaluate(({type,points})=>{
      const first=points[0];
      if(type==='touchStart')window.originNode=document.elementFromPoint(first.x,first.y);
      const touches=points.map(({x,y},identifier)=>({identifier,target:originNode,clientX:x,clientY:y}));
      const event=new Event(type.toLowerCase(),{bubbles:true,cancelable:true});
      Object.assign(event,{touches,changedTouches:touches.length?touches:window.lastPoints});
      window.lastPoints=touches;
      return originNode.dispatchEvent(event);
    },{type,points});
  }
  async function slide(selector,dy){
    const {x,y}=await centre(selector);
    await send('touchStart',{x,y});
    for(const fraction of [.5,1])await send('touchMove',{x,y:y+dy*fraction});
    await send('touchEnd');
  }
  async function pinch(){
    await send('touchStart',{x:460,y:360},{x:560,y:360});
    for(let n=1;n<=6;n++)await send('touchMove',{x:460-n*24,y:360},{x:560+n*24,y:360});
    await send('touchEnd');
    await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  }
  await pinch();
  assert.equal(await scale(),1);
  await slide('[data-act=place-0]',90);
  assert.deepEqual(await p.evaluate(()=>[page,scrollY,taps]),['atlas',0,[]]);
  await slide('[data-act=place-0]',20);
  assert.deepEqual(await p.evaluate(()=>[page,taps]),['home',['place-0']]);
  await act('start');
  await still();
  const a=await centre('[data-act=answer-0]');
  await send('touchStart',a,{x:a.x+90,y:a.y});
  await send('touchEnd');
  await send('touchStart',a);
  await send('touchStart',a,{x:a.x+90,y:a.y});
  await send('touchMove',{x:a.x-20,y:a.y},{x:a.x+120,y:a.y});
  await send('touchEnd');
  assert.deepEqual(await p.evaluate(()=>[solved,ex.errors,scrollY,visualViewport.scale]),[false,0,0,1]);
  await slide('[data-act=answer-0]',18);
  assert.deepEqual(await p.evaluate(()=>[solved,taps.filter(id=>id==='answer-0').length]),[true,1]);
  await act('next');
  await p.setViewportSize({width:768,height:1024});
  await still();
  {
    const stroke=await p.locator('.guide').first().evaluate(path=>Array.from({length:10},(_,i)=>{
      const {x,y}=path.getPointAtLength(path.getTotalLength()*i/9).matrixTransform(path.getScreenCTM());
      return {x,y};
    }));
    if(c){
      await send('touchStart',stroke[0]);
      for(const point of stroke.slice(1))await send('touchMove',point);
      await send('touchEnd');
    }else{
      await p.mouse.move(stroke[0].x,stroke[0].y);
      await p.mouse.down();
      for(const point of stroke.slice(1))await p.mouse.move(point.x,point.y);
      await p.mouse.up();
    }
    assert.ok(await p.locator('.ink').first().getAttribute('d'));
  }
  await pinch();
  assert.deepEqual(await p.evaluate(()=>[page,scrollY,visualViewport.scale]),['exercise',0,1]);
  await act('home');
  await p.evaluate(()=>chooseSticker(0));
  await still();
  {
    const before=await centre('.sticker');
    if(c)await slide('.sticker',125);
    else{
      await p.mouse.move(before.x,before.y);
      await p.mouse.down();
      await p.mouse.move(before.x,before.y+125,{steps:5});
      await p.mouse.up();
    }
    assert.ok((await centre('.sticker')).y>before.y+100);
  }
  await act('atlas');
  await p.setViewportSize({width:375,height:550});
  await act('pages');
  await p.waitForFunction(()=>getComputedStyle(app).touchAction==='pan-y'&&app.offsetHeight>innerHeight);
  if(c){
    await slide('[data-act=place-3]',-120);
    await p.waitForFunction(()=>scrollY>0);
  }
  await p.setViewportSize({width:1024,height:768});
  await still();
  await act('atlas');
  await act('parents');
  const [x,y]=(await p.locator('.question-code').textContent()).match(/\d+/g).map(Number);
  await p.fill('#adult-answer',String(x+y));
  await p.locator('#adult button[type=submit]').tap();
  await p.locator('.report').waitFor();
  assert.equal(await blocked(),false);
  assert.equal(await p.evaluate(()=>getComputedStyle(app).touchAction),'auto');
  if(c){
    await send('touchStart',{x:320,y:615});
    for(let y=600;y>=300;y-=50)await send('touchMove',{x:320,y});
    await send('touchEnd');
    await p.waitForFunction(()=>scrollY>0);
    await pinch();
    await p.waitForFunction(()=>visualViewport.scale>1);
    await p.evaluate(()=>document.querySelector('[data-act=atlas]').click());
    await p.waitForFunction(()=>getComputedStyle(app).touchAction==='auto');
    await c.send('Emulation.setPageScaleFactor',{pageScaleFactor:1});
    await still();
    assert.ok(await blocked());
  }
  assert.deepEqual(errors,[]);
  console.log('Passed '+(safari?'WebKit taps and DOM gesture checks':'Chrome touch paths, drag, trace, pinch, scroll and tap checks'));
 }finally{await browser.close()}
})();
