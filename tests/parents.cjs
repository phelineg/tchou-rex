const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
  const p=await browser.newPage({hasTouch:true,viewport:{width:1024,height:768}});
  p.setDefaultTimeout(5000);
  const errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  const act=id=>p.locator('[data-act="'+id+'"]').tap();
  const saved=()=>p.evaluate(()=>localStorage.getItem('tchou-rex-v1'));
  const submit=async value=>{
   await p.fill('#adult-answer',String(value));
   await p.locator('#adult button[type=submit]').tap();
  };
  const enter=async()=>{
   await act('parents');
   await submit('0');
   assert.ok(await p.locator('#adult small').textContent());
   assert.equal(await p.locator('.report').count(),0);
   const nums=(await p.locator('.question-code').textContent()).match(/\d+/g);
   await submit(Number(nums[0])+Number(nums[1]));
   await p.locator('.report').waitFor();
  };
  require('fs').mkdirSync('.qa',{recursive:true});
  await p.goto(process.argv[2]||'http://127.0.0.1:4188/');
  await act('sound');
  await act('place-0');await act('start');await act('answer-3');await act('answer-0');
  await p.reload();await act('place-0');await act('start');await act('answer-0');
  await act('home');await act('atlas');
  const first=JSON.parse(await saved()).learning;
  assert.equal(first.total,1);
  assert.equal(first.languages[0].read.train.streak,0);
  for(const lang of [1,2]){
   await act('language');await act('pick-'+lang);
   await act('place-0');await act('practice-0');await act('answer-'+(lang-1));await act('next');
   await act('home');await act('atlas');
   await enter();
   assert.equal(await p.locator('.parents header h2').textContent(),lang===1?'Föräldrazon':'Parent zone');
   await act('atlas');
  }
  await act('language');await act('pick-0');
  assert.equal(JSON.parse(await saved()).learning.languages[1].read.tåg.streak,1);
  assert.equal(JSON.parse(await saved()).learning.languages[2].read.station.streak,1);

  // Simulate repeat visits using the production learning rules in an isolated profile.
  const result=await p.evaluate(()=>{
   const profile=state.learning,station=worlds[0],castle=worlds[2];
   const now=Date.now();
   const trace={type:'write',word:0,errors:1,trouble:new Set(['R'])};
   Learning.record(profile,trace,0,false,station,now);
   const word=Learning.selectWord(profile,lesson(-1,1,1,castle),castle,0,false,now);
   const guided=lesson(-1,0,1,castle);
   Learning.adapt(profile,guided,castle,0,false,undefined,true);
   const letters=profile.languages[0].letters;
   for(let i=0;i<3;i++){
    Learning.record(profile,{...trace,errors:0,trouble:new Set()},0,true,station,now);
    Learning.record(profile,{type:'add',errors:0,level:0,a:i+2,b:2,solution:i+4},i,false,station,now);
   }
   const level=profile.skills.add.level;
   Learning.record(profile,{type:'add',errors:2,level:1,a:4,b:3,solution:7},0,false,station,now);
   state.stickers.push({id:0,x:12,y:14});state.rounds[1]=1;
   localStorage.setItem('test-other','keep');
   save();
   return [Learning.stage(letters.R),Learning.stage(letters.A),Learning.stage(letters.r),
    wordAt(word).includes('r'),guided.word===word,new Set(guided.answers).size,guided.answers.includes(word),
    Learning.due(letters.r,profile.total,now),Learning.due(letters.r,profile.total,now+7*86400000),
    level,profile.skills.add.level,profile.skills.add.clean];
  });
  assert.deepEqual(result,['review','practising','familiar',true,true,3,true,false,true,1,0,3]);
  await p.reload();await enter();
  assert.deepEqual(await p.locator('.metrics b').allTextContents(),['11','1','1']);
  assert.equal(await p.locator('.letters .review').textContent(),'R');
  assert.match(await p.locator('.review-plan').textContent(),/train/);
  assert.equal(await p.locator('.recent-row').count(),11);
  await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:'.qa/parent.jpg',quality:90});
  await act('profile-1');
  await p.locator('.word-list summary').first().tap();
  assert.equal(await p.locator('.word-list[open] .tag').textContent(),'tåg');
  await act('profile-2');
  assert.equal(await p.evaluate(()=>state.lang),0);
  for(const [width,height] of [[768,1024],[390,844],[1024,768]]){
   await p.setViewportSize({width,height});
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  }
  const before=await saved();
  await act('erase');await p.locator('#adult .cancel').tap();
  assert.equal(await saved(),before);
  await act('erase');await submit(0);
  assert.equal(await saved(),before);
  const code=await p.locator('.question-code').textContent();
  await submit(code);
  await p.locator('.atlas').waitFor();
  assert.equal(await saved(),null);
  assert.deepEqual(await p.evaluate(()=>[state.learning.total,state.stickers.length,state.sound,localStorage.getItem('test-other')]),[0,0,true,'keep']);
  await p.reload();await enter();
  assert.deepEqual(await p.locator('.metrics b').allTextContents(),['0','0','0']);
  assert.deepEqual(errors,[]);
  console.log('Passed parent gate, languages, learning, reviews, retries, deduplication and scoped reset');
 }finally{await browser.close()}
})()
