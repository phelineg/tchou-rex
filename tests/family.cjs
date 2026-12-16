const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
  const page=await browser.newPage({hasTouch:true,viewport:{width:1024,height:768},acceptDownloads:true});
  page.setDefaultTimeout(5000);
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  const tap=selector=>page.locator(selector).tap();
  const act=id=>tap('[data-act="'+id+'"]');
  const family=(name,i)=>tap('[data-family="'+name+'"]'+(i===undefined?'':'[data-id="'+i+'"]'));
  const tab=i=>family('tab',i);
  const choose=(key,value)=>page.selectOption('[data-option="'+key+'"]',String(value));
  const saved=()=>page.evaluate(()=>localStorage.getItem('tchou-rex-v1'));
  const gate=async()=>{
    const nums=(await page.locator('.question-code').textContent()).match(/\d+/g);
    await page.fill('#adult-answer',String(nums.reduce((a,b)=>a+Number(b),0)));
    await tap('#adult button[type=submit]');
  };
  const enter=async()=>{await act('parents');await gate()};
  const add=async word=>{await page.fill('#new-word input',word);await tap('#new-word .accent')};
  const upload=data=>page.locator('#backup-file').setInputFiles({name:'saved.json',mimeType:'application/json',buffer:Buffer.from(data)});
  fs.mkdirSync('.qa',{recursive:true});
  const snap=async label=>{
   await page.evaluate(()=>document.fonts.ready);
   await page.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())));
   await page.screenshot({path:'.qa/family-'+label+'.jpg',quality:90,fullPage:true});
  };
  await page.goto(process.argv[2]||'http://127.0.0.1:4188/');
  await page.waitForFunction(()=>navigator.serviceWorker.controller!==null,null,{timeout:30000});
  await act('sound');
  await page.evaluate(()=>{
    // Simulate an existing profile at step two, before settings were introduced.
    const old=JSON.parse(localStorage.getItem(key));delete old.options;
    old.steps[2]=1;old.stickers.push({id:0,x:29,y:52});
    localStorage.setItem(key,JSON.stringify(old));
    localStorage.setItem('unrelated','stay');
  });
  await page.reload();await enter();
  assert.ok(await page.locator('.home-tip').textContent());
  await tab(1);await snap('settings');
  await choose('level',2);await choose('length',3);await choose('small',1);
  await tap('[data-subject="3"]');await tap('[data-subject="4"]');
  await page.locator('#speed').press('ArrowRight');
  await page.evaluate(()=>{
    window.SpeechSynthesisUtterance=class {constructor(text){this.text=text}};
    synth.getVoices=()=>[{voiceURI:'test',name:'Test voice',lang:'sv-SE',localService:true}];
    synth.speak=u=>window.sample=[u.text,u.rate,u.lang];
    synth.dispatchEvent(new Event('voiceschanged'));
  });
  await page.selectOption('[data-voice="1"]','test');
  await family('listen',1);
  assert.deepEqual(await page.evaluate(()=>window.sample.slice(1)),[.85,'sv-SE']);
  await tab(2);
  await add('<b>Test</b>');assert.ok(await page.locator('.form-error').textContent());
  await add('Léo');await add('LÉO');assert.equal(await page.locator('.word-item').count(),1);
  await add('Lou');await family('edit',1);await add('Zoë');
  await add('Jean-Luc');await snap('words');
  await family('remove',2);await family('remove',2);
  await family('lang',1);await add('Åsa');
  await family('lang',2);await add("O’Neil");
  assert.deepEqual(JSON.parse(await saved()).options.words,[['Léo','Zoë'],['Åsa'],["O'Neil"]]);
  await act('atlas');await act('place-0');await snap('home');
  assert.equal(await page.locator('.tile').count(),3);
  await act('practice-2');
  assert.deepEqual(await page.evaluate(()=>[ex.level,document.querySelectorAll('.dots i').length]),[2,5]);
  await act('home');await act('practice-5');
  assert.equal(await page.locator('.personal-model').textContent(),'léo');
  assert.equal(await page.locator('.dots i').count(),3);
  await act('answer-'+await page.evaluate(()=>ex.solution));await act('next');
  await snap('trace');
  const paths=await page.locator('.guide').evaluateAll(nodes=>nodes.map(el=>{
    const len=el.getTotalLength(),count=Math.ceil(len/9);
    return Array.from({length:count+1},(_,i)=>{
      const p=el.getPointAtLength(i*len/count).matrixTransform(el.getScreenCTM());return [p.x,p.y];
    });
  }));
  assert.ok(paths.length>=4);
  for(const path of paths){
    await page.mouse.move(...path[0]);await page.mouse.down();
    for(const point of path)await page.mouse.move(...point);
    await page.mouse.up();
  }
  await act('next');
  assert.equal(await page.locator('.personal-model').textContent(),'zoë');
  await act('answer-'+await page.evaluate(()=>ex.solution));await act('next');
  await act('prize-1');await act('home');await act('atlas');
  await enter();await tab(3);
  const downloading=page.waitForEvent('download');await family('download');
  const file=await downloading;
  const text=fs.readFileSync(await file.path(),'utf8');
  const exported=JSON.parse(text);
  assert.equal(exported.save.learning.languages[0].write.léo.total,1);
  assert.equal(exported.save.stickers.length,2);
  assert.equal(exported.save.rounds[5],1);
  await act('erase');await gate();
  assert.equal(await saved(),null);
  await enter();await tab(3);
  for(const invalid of ['not json',{...exported,version:99},{...exported,save:{...exported.save,lang:7}},
     {...exported,save:{...exported.save,stickers:[{id:234,x:1,y:3}]}},
     {...exported,save:{...exported.save,options:{...exported.save.options,words:[['<test>'],[],[]]}}}]){
    await upload(typeof invalid==='string'?invalid:JSON.stringify(invalid));
    await page.locator('.form-error:not(:empty)').waitFor();
    assert.equal(await saved(),null);
  }
  // Simulate the OS hiding the app while a parent selects a backup in Files.
  await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')));
  await upload(text);await page.locator('#adult[open]').waitFor();await gate();
  await page.locator('.restore-preview').waitFor();await snap('backup');
  await family('restore');await tap('#adult .cancel');
  assert.equal(await saved(),null);
  await family('restore');await page.fill('#adult-answer','0');await tap('#adult button[type=submit]');
  assert.equal(await saved(),null);
  await gate();await page.reload();
  const restored=JSON.parse(await saved());
  delete restored.restoredAt;
  assert.deepEqual(restored,exported.save);
  assert.equal(await page.evaluate(()=>localStorage.getItem('unrelated')),'stay');
  await enter();await tab(1);
  assert.equal(await page.locator('[data-voice="1"]').inputValue(),'');
  await act('atlas');
  await page.context().setOffline(true);await page.reload();
  await enter();await tab(1);await choose('length',7);
  await tap('[data-subject="0"]');await tap('[data-subject="1"]');await tap('[data-subject="2"]');
  assert.ok(await page.locator('[data-subject="2"]').isChecked());
  await act('atlas');await act('place-1');await act('start');
  for(let i=0;i<7;i++){
    assert.equal(await page.locator('.dots i').count(),7);
    const task=await page.evaluate(()=>({type:ex.type,solution:ex.solution,target:ex.target}));
    assert.ok(['count','take','add','compare','line','collect'].includes(task.type));
    if(task.type==='collect'){
      for(let j=0;j<task.target;j++)await act('gather-'+j);
      await act('verify');
    }else await act('answer-'+task.solution);
    await act('next');
  }
  await page.locator('.rewards').waitFor();
  await page.reload();await enter();
  for(const [width,height] of [[768,1024],[390,844],[1024,768]]){
    await page.setViewportSize({width,height});
    for(let i=0;i<4;i++){
      await tab(i);
      assert.ok(await page.evaluate(()=>document.querySelector('.report').scrollWidth<=document.querySelector('.report').clientWidth+2),'overflow '+width+' '+i);
    }
  }
  await tab(2);await family('remove',0);await family('remove',0);
  assert.ok(!(await page.evaluate(()=>Backup.encode())).toLowerCase().includes('léo'));
  await act('atlas');
  for(const lang of [1,2]){
    await act('language');await act('pick-'+lang);await enter();
    for(let i=0;i<4;i++){
      await tab(i);assert.ok(!(await page.locator('.report').textContent()).includes('undefined'));
    }
    await act('atlas');
  }
  assert.deepEqual(errors,[]);
  console.log('Passed favourites, tracing, voice preview, level, subjects, 3/5/7 sessions, backup download, invalid files, cancel, restore and offline settings');
 }finally{await browser.close()}
})();
