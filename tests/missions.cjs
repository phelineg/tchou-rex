const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
  const page=await browser.newPage({hasTouch:true,viewport:{width:1024,height:768},reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  const act=id=>page.locator('[data-act="'+id+'"]').tap();
  const turn=i=>act('turn-'+i);
  require('fs').mkdirSync('.qa',{recursive:true});
  await page.goto(process.argv[2]||'http://127.0.0.1:4188/');
  await act('sound');
  await page.waitForFunction(()=>navigator.serviceWorker.controller!==null,null,{timeout:30000});
  const audit=await page.evaluate(()=>{
    const failures=[];
    for(const w of worlds)for(let level=0;level<3;level++)for(let n=0;n<40;n++){
      const e=Missions.make(w,n,{},{level});
      const problem=msg=>failures.push([e.type,n,level,msg]);
      if(e.links){
        const route=Routes.path(e,e.start);
        if(!route?.length)problem('unreachable');
        if(e.type==='flight'&&e.route.reduce((cell,d)=>Routes.move(e,cell,d),e.start)!==e.end)problem('wrong destination');
        if(e.type==='rover'){
          e.program=route.slice();
          if(e.route.length!==route.length)problem('wrong length');
          for(const d of route)Routes.tick(e);
          if(e.current!==e.end)problem('alternate programme failed');
        }
      }
      if(e.plan&&!e.plan.every(([id])=>e.choices.includes(id)))problem('missing block');
      if(e.racks&&!e.order.every((v,i)=>e.racks[i].includes(v)))problem('missing bone');
      if(e.train&&(!e.order.every(v=>e.choices.includes(v))||e.order.at(-1)>30))problem('incorrect numbers');
      if(e.type==='cargo'&&(!e.choices.includes(e.total-e.base)||e.total>12))problem('cargo');
      if(e.type==='tracks'&&!e.choices.includes(e.animal))problem('tracks');
    }
    return failures.slice(0,20);
  });
  assert.deepEqual(audit,[]);
  for(const [width,height] of [[1024,768],[768,1024],[1180,820],[390,844]]){
   await page.setViewportSize({width,height});
   const issues=await page.evaluate(()=>{
    const problems=[];
    for(world of worlds)for(state.lang=0;state.lang<3;state.lang++){
      mode=4;page='home';render();
      const check=type=>{
        if(document.body.scrollHeight>innerHeight+2||Array.from(document.querySelectorAll('button,.route-list b,.route-map'))
          .some(b=>b.getBoundingClientRect().right>innerWidth+2||b.getBoundingClientRect().left< -2))
          problems.push([type,world.id,state.lang,innerWidth,document.body.scrollHeight]);
      };
      check('menu');
      page='exercise';solved=false;
      for(let level=0;level<3;level++){
        ex=Missions.make(world,level===2?3:0,{},{level});render();check(ex.type);
        if(document.body.textContent.includes('undefined'))problems.push([ex.type,'missing translation']);
      }
    }
    state.lang=0;world=worlds[0];page='atlas';render();
    return problems.slice(0,12);
   });
   assert.deepEqual(issues,[]);
  }
  await page.setViewportSize({width:1024,height:768});
  const drag=async(source,target)=>{
   const a=await page.locator(source).boundingBox(),b=await page.locator(target).boundingBox();
   await page.mouse.move(a.x+a.width/2,a.y+a.height/2);await page.mouse.down();
   await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:10});await page.mouse.up();
  };
  const solve=async()=>{
    for(let i=0;i<50;i++){
      const value=await page.evaluate(()=>{
        if(solved)return 'done';
        if(ex.type==='rail')return ex.order[ex.at];
        if(ex.type==='plans')return ex.plan[ex.at][0];
        if(ex.type==='maze')return Routes.move(ex,ex.current,Routes.path(ex,ex.current)[0]);
        if(ex.type==='fossil')return ex.order[ex.at];
        if(ex.type==='cargo')return ex.total-ex.base;
        if(ex.type==='flight')return ex.route[ex.at];
        if(ex.type==='tracks')return ex.animal;
        if(ex.type==='feed')return ex.bowls.findIndex(x=>x<ex.share);
        if(ex.type==='rover')return ex.program.length<ex.route.length?ex.route[ex.program.length]:5;
      });
      if(value==='done')return;
      await page.locator('[data-act="turn-'+value+'"]').click();
      if(value===5)await page.waitForFunction(()=>!ex.running);
    }
    throw new Error('Unsolved '+await page.evaluate(()=>ex.type));
  };
  for(let i=0;i<9;i++){
   await act('place-'+i);await act('practice-4');
   for(let j=0;j<5;j++){
    await page.locator('.mission-board').waitFor();
    if(j===0){
     await page.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())));
     await page.screenshot({path:'.qa/challenge-'+i+'.jpg',quality:90});
     if(i===0){
      await turn(3);await turn(3);
      assert.equal(await page.locator('.suggested').count(),1);
      await drag('[data-act=turn-2]','.drop-area');
      assert.equal(await page.evaluate(()=>ex.at),1);
     }
     if(i===1||i===3||i===4){
      const id=await page.evaluate(()=>ex.type==='plans'?ex.plan[0][0]:ex.type==='cargo'?ex.load:ex.order[0]);
      await drag('[data-act="turn-'+id+'"]','.drop-area');
      assert.equal(await page.evaluate(()=>ex.at),1);
     }
     if(i===7){
      await drag('.harvest','[data-act=turn-0]');
      assert.equal(await page.evaluate(()=>ex.bowls[0]),1);
     }
     if(i===8){
      await turn(3);await turn(4);
      assert.equal(await page.evaluate(()=>ex.program.length),0);
      await turn(3);await turn(5);
      await page.waitForFunction(()=>!ex.running);
      assert.deepEqual(await page.evaluate(()=>[ex.errors,ex.program.length]),[1,0]);
     }
     await act('language');await act('pick-'+(i+1)%3);
    }
    await solve();
    assert.equal(await page.evaluate(()=>state.learning.total),i*5+j+1);
    if(!i&&!j){
     await page.reload();await act('place-0');await act('practice-4');await solve();
     assert.equal(await page.evaluate(()=>state.learning.total),1);
    }
    await act('next');
   }
   await act('prize-'+(9*i));await act('home');await act('atlas');
  }
  await page.context().setOffline(true);await page.reload();
  const saved=await page.evaluate(()=>Missions.kinds.map((kind,i)=>[state.learning.skills[kind].total,
    trip(worlds[i]).rounds[4],trip(worlds[i]).stickers.length]));
  assert.deepEqual(saved,Array(9).fill([5,1,1]));
  assert.equal(await page.evaluate(()=>Backup.decode(Backup.encode()).save.learning.total),45);
  await act('parents');
  const nums=(await page.locator('.question-code').textContent()).match(/\d+/g);
  await page.fill('#adult-answer',String(Number(nums[0])+Number(nums[1])));
  await page.locator('#adult button[type=submit]').tap();
  assert.equal(await page.locator('.mission-report tbody tr').count(),9);
  assert.ok(!(await page.locator('.report').textContent()).includes('undefined'));
  await act('atlas');await act('place-8');await act('practice-4');
  await page.locator('.rover').waitFor();
  assert.deepEqual(errors,[]);
  console.log('Passed 45 destination puzzles, 1,080 generated boards, three languages, tablet layouts, drag, rewards, parent report and offline reload');
 }finally{await browser.close()}
})();
