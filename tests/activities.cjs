const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
  const page=await browser.newPage({hasTouch:true,viewport:{width:1024,height:768}});
  page.setDefaultTimeout(4500);
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  const act=id=>page.locator('[data-act="'+id+'"]').tap();
  const snap=async type=>{
   await page.evaluate(()=>document.fonts.ready);
   await page.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())));
   await page.screenshot({path:'.qa/activity-'+type+'.jpg',quality:90});
  };
  require('fs').mkdirSync('.qa',{recursive:true});
  await page.goto(process.argv[2]||'http://127.0.0.1:4188/');
  await act('sound');
  const audit=await page.evaluate(()=>{
   const failures=[];
   for(const w of worlds){
    const types=new Set();
    for(let mode=-1;mode<=3;mode++)for(let r=0;r<8;r++)for(let step=0;step<5;step++)
      types.add(activity(mode,step,r,w));
    for(let lang=0;lang<3;lang++)for(let r=0;r<12;r++){
     const profile=Learning.create();
     const first=lesson(-1,0,r,w),second=lesson(-1,1,r,w);
     Learning.adapt(profile,first,w,lang,false,undefined,true);
     Learning.adapt(profile,second,w,lang,false,first.word,true);
     if(first.word!==second.word)failures.push([w.id,lang,r,'guided pair']);
    }
    for(const type of [...Activities.literacy,...Activities.shared,'take']){
     if(!types.has(type))failures.push([w.id,type,'unreachable']);
     for(let l=0;l<3;l++)for(const small of [true,false])for(let level=0;level<3;level++){
      const profile=Learning.create();
      profile.languages[l].activities={[type]:{level}};
      for(let n=0;n<12;n++){
       const e={type,n,level,word:w.offset+n%w.size};
       Learning.adapt(profile,e,w,l,small);
       Activities.setup(e,w,l,small);
       const problem=msg=>failures.push([w.id,l,type,level,n,msg]);
       if(Activities.literacy.includes(type)){
        if(!e.model||e.word<w.offset||e.word>=w.offset+w.size)problem('unknown word');
        if(e.parts){
         if(e.parts.join('')!==e.model||e.parts.length<2)problem('invalid parts');
         for(let j=0;j<e.parts.length;j++){
          if(Activities.advance(e,e.solution)!==(j===e.parts.length-1?'done':'continue'))problem('tile order');
         }
         if(e.used.map(i=>e.tiles[i]).join('')!==e.model)problem('wrong result');
        }else if(e.choices[e.solution].toLowerCase()!==e.model[e.gap].toLowerCase())problem('letter mismatch');
       }
       if(e.choices&&new Set(e.choices).size!==3)problem('duplicate answers');
       if(type==='line'&&(e.sequence[e.gap]!==e.solution||!e.answers.includes(e.solution)||e.sequence.at(-1)>30))problem('invalid line');
       if(type==='collect'&&e.target>=e.pool)problem('not enough objects');
       if(type==='compare'||type==='size'){
        const f=['big','more'].includes(e.prompt)?Math.max:Math.min;
        if(e.choices[e.solution]!==f(...e.choices))problem('wrong comparison');
       }
      }
     }
    }
   }
   return failures.slice(0,20);
  });
  assert.deepEqual(audit,[]);
  const start=async(type,lang=0,level=0,n=2)=>{
   await page.evaluate(({type,lang,level,n})=>{
    state.lang=lang;
    world=worlds[0];mode=['mosaic','position','size'].includes(type)?3:['line','collect','compare'].includes(type)?2:type==='spell'?1:0;
    solved=false;misses=0;page='exercise';
    delete trip().logged?.[mode];
    ex={type,n,level,word:n%world.size,answers:[0,1,2],errors:0,trouble:new Set()};
    Activities.setup(ex,world,lang,false);
    render();
   },{type,lang,level,n});
  };
  const solve=async()=>{
   for(let i=0;i<10;i++){
    const info=await page.evaluate(()=>({solved,solution:ex.solution}));
    if(info.solved)return;
    await act('answer-'+info.solution);
   }
   throw new Error('Unsolved puzzle');
  };
  for(const [type,level,n] of [['initial',0,0],['twins',1,1],['chunks',0,7],['spell',0,12],
   ['compare',2,2],['line',2,6],['collect',1,1],['position',0,3],['mosaic',2,0],['size',1,3]]){
   await start(type,0,level,n);await snap(type);
   if(type==='collect'){
    await act('verify');await act('verify');
    assert.equal(await page.locator('.pool .suggest').count(),6);
    for(let i=0;i<7;i++)await act('gather-'+i);
    await act('verify');await act('gather-6');await act('verify');
   }else{
    const wrong=await page.evaluate(()=>ex.answers.find(i=>ex.parts?ex.tiles[i]!==ex.parts[0]:i!==ex.solution));
    await act('answer-'+wrong);await act('answer-'+wrong);
    assert.ok(await page.locator('.suggest').count());
    if(type==='mosaic')assert.equal(await page.locator('.option .shape').count(),3);
    if(type==='position'){
     const from=await page.locator('.moving-piece').boundingBox();
     const to=await page.locator('.position-board .right').boundingBox();
     await page.mouse.move(from.x+from.width/2,from.y+from.height/2);
     await page.mouse.down();await page.mouse.move(to.x+to.width/2,to.y+to.height/2,{steps:10});await page.mouse.up();
    }else await solve();
   }
   await page.locator('[data-act=next]').waitFor();
   assert.equal(await page.evaluate(()=>state.learning.recent[0].skill),type);
   assert.ok(await page.evaluate(()=>state.learning.recent[0].assisted));
  }
  assert.equal(await page.evaluate(()=>state.learning.total),10);
  assert.deepEqual(await page.evaluate(()=>state.learning.languages[0].write),{});
  const report=await page.evaluate(()=>{
   page='parents';render();
   return [app.querySelector('.literacy table tbody').rows.length,app.querySelector('.numeracy tbody').rows.length,
     app.querySelector('.history').textContent.includes('G / g'),app.textContent.includes('undefined')];
  });
  assert.deepEqual(report,[4,15,true,false]);
  // Real sets through the menu, including a language change during assembly.
  await page.evaluate(()=>{state=freshState();state.sound=false;page='atlas';render()});
  await act('place-0');await act('practice-0');
  for(const type of ['read','match','initial','chunks','read']){
   await page.locator('.lesson.'+type).waitFor();
   if(type==='chunks'){
    await act('answer-'+await page.evaluate(()=>ex.solution));
    await act('language');await act('pick-1');
    assert.equal(await page.evaluate(()=>ex.used.length),0);
   }
   await solve();await act('next');
  }
  await act('prize-0');await act('home');await act('practice-2');
  for(const type of ['count','compare','add','line','collect']){
   await page.locator('.lesson.'+type).waitFor();
   if(type==='collect'){
    const target=await page.evaluate(()=>ex.target);
    for(let i=0;i<target;i++)await act('gather-'+i);
    await act('verify');
   }else await solve();
   await act('next');
  }
  await act('prize-1');
  await page.reload();
  assert.deepEqual(await page.evaluate(()=>[state.learning.languages[0].activities.initial.total,
    state.learning.languages[1].activities.chunks.total,state.learning.skills.collect.total,state.stickers.length]),[1,1,1,2]);
  for(const [width,height] of [[1024,768],[768,1024],[1180,820],[390,844]]){
   await page.setViewportSize({width,height});
   const issues=await page.evaluate(()=>{
    const problems=[];
    state.sound=false;page='exercise';solved=false;
    for(const type of [...Activities.literacy,...Activities.shared])for(state.lang=0;state.lang<3;state.lang++){
     world=worlds[0];
     ex={type,n:3,word:type==='spell'?12:13,level:2,answers:[0,1,2],errors:0};
     Activities.setup(ex,world,state.lang,false);
     render();
     const bounds=Array.from(document.querySelectorAll('.option,.slot,.pool button')).map(b=>b.getBoundingClientRect());
     if(document.body.scrollHeight>innerHeight+1||bounds.some(b=>b.left<-1||b.right>innerWidth+1))
       problems.push([innerWidth,type,state.lang,document.body.scrollHeight]);
    }
    return problems;
   });
   assert.deepEqual(issues,[]);
  }
  assert.deepEqual(errors,[]);
  console.log('Passed ten activities, all destinations and languages, assembly, retries, rewards, profile and layouts');
 }finally{await browser.close()}
})();
