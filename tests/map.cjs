const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
  const page=await browser.newPage({hasTouch:true,viewport:{width:1024,height:768}});
  page.setDefaultTimeout(5000);
  const errors=[];
  page.on('pageerror',err=>errors.push(String(err)));
  const act=id=>page.locator('[data-act="'+id+'"]').tap();
  async function snap(name){
    await page.evaluate(()=>document.fonts.ready);
    await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())));
    await page.screenshot({path:'.qa/map-'+name+'.jpg',quality:94});
  }
  fs.mkdirSync('.qa',{recursive:true});
  await page.goto(process.argv[2]||'http://127.0.0.1:4188/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller!==null,null,{timeout:30000});
  await page.context().setOffline(true);await page.reload();
  await snap('landscape');
  await act('sound');
  await page.evaluate(()=>{
    trip(worlds[0]).steps[-1]=2;
    trip(worlds[7]).pending=true;
    save();render();
  });
  const conflicts=[];
  for(const [lang,name] of ['Carte','Karta','Map'].entries()){
    await act('language');await act('pick-'+lang);
    assert.equal(await page.locator('.world-map').getAttribute('aria-label'),name);
    assert.equal(await page.locator('.map-stop').count(),9);
    assert.equal(await page.locator('.stop-badge').count(),2);
    for(const [width,height] of [[1024,768],[1180,820],[1366,1024],[768,1024],[820,1180],[1024,1366],[1440,900],[390,844],[375,667],[834,734],[844,390]]){
      await page.setViewportSize({width,height});
      const art=width>height?'wide':'tall';
      await page.waitForFunction(art=>document.querySelector('.world-map img').currentSrc.endsWith('atlas-'+art+'.webp'),art);
      if(!lang&&[768,1180,390,834].includes(width))await snap(width);
      const issues=await page.evaluate(()=>{
        const issues=[];
        const pins=Array.from(document.querySelectorAll('.map-stop'));
        const bounds=pins.map(pin=>{
          const circle=pin.getBoundingClientRect();
          const name=pin.querySelector('.stop-name').getBoundingClientRect();
          const x=circle.left+circle.width/2,y=circle.top+circle.height/2;
          if(!pin.contains(document.elementFromPoint(x,y)))issues.push('blocked '+pin.textContent.trim());
          if(circle.width<44||Math.abs(circle.width-circle.height)>1)issues.push('circle size');
          return {left:Math.min(circle.left,name.left),top:circle.top,right:Math.max(circle.right,name.right),bottom:name.bottom};
        });
        bounds.forEach((rect,i)=>{
          if(rect.left<0||rect.right>innerWidth||rect.top<0||rect.bottom>innerHeight)issues.push('clipped '+i);
          bounds.slice(0,i).forEach((other,j)=>{
            if(rect.left<other.right&&rect.right>other.left&&rect.top<other.bottom&&rect.bottom>other.top)issues.push('overlap '+i+' '+j);
          });
        });
        if(document.body.scrollHeight>innerHeight+1||document.querySelector('.tools').getBoundingClientRect().right>innerWidth)issues.push('overflow');
        return issues;
      });
      if(issues.length)conflicts.push([name,width,height,issues]);
    }
    await page.setViewportSize({width:1024,height:768});
    await act('place-7');
    assert.equal(await page.locator('.map').getAttribute('aria-label'),name);
    if(!lang)await snap('farm');
    await act('atlas');
    await act('pages');await act('place-0');
    assert.equal(await page.locator('.map').getAttribute('aria-label'),name);
    for(const [width,height] of [[1024,768],[768,1024],[375,667]]){
      await page.setViewportSize({width,height});
      if(await page.evaluate(()=>document.querySelector('.tools').getBoundingClientRect().right>innerWidth))conflicts.push([name,width,height,'album overflow']);
    }
    await act('atlas');
  }
  for(let i=0;i<9;i++){
    await page.setViewportSize(i%2?{width:768,height:1024}:{width:1024,height:768});
    await act('place-'+i);
    assert.equal(await page.evaluate(()=>worlds.indexOf(world)),i);
    await act('atlas');
  }
  assert.deepEqual(errors,[]);
  assert.deepEqual(conflicts,[]);
  console.log('Passed map artwork, touch targets, orientation, progress, all nine destinations, languages, album navigation and offline use');
 }finally{await browser.close()}
})();
