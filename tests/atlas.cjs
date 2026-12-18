const assert = require('node:assert/strict')
const fs = require('node:fs')
const {chromium,webkit} = require('playwright-core')
const http = require('node:http')
const path = require('node:path')
const base = process.argv[2] || 'http://127.0.0.1:4217/wonder-atlas/'
const types = {js:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',webmanifest:'application/manifest+json',woff2:'font/woff2',webp:'image/webp',png:'image/png'}
const local = http.createServer((req,res)=>{
 const file = req.url==='/wonder-atlas/'?'/wonder-atlas/index.html':req.url
 const type = types[path.extname(file).slice(1)]
 if(!type || !/^\/wonder-atlas\/(art\/)?[\w-]+\.\w+$/.test(file)) return res.writeHead(404).end()
 fs.readFile(path.join(__dirname,'../app',file),(err,data)=>{
  if(err) return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':type}).end(data)
 })
})
const engine = process.argv[3] || 'chromium'

async function run(){
 if(!process.argv[2]) await new Promise(resolve=>local.listen(4217,'127.0.0.1',resolve))
 const browser = engine==='webkit'? await webkit.launch():await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage({viewport:{width:1024,height:768},hasTouch:true})
  const errors=[]
  page.setDefaultTimeout(6000)
  page.on('pageerror',e=>errors.push(String(e)))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  const tap=key=>page.locator('[data-do="'+key+'"]').first().tap()
  const go=async key=>{
    await page.locator('[href="#'+key+'"]').first().tap()
    await page.locator({home:'.covers',elements:'.table',dinos:'.specimen',volcano:'.mountain',favourites:'.grid'}[key]).first().waitFor()
  }
  const snap=async(name)=>{
    await page.evaluate(()=>document.fonts.ready)
    await page.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())))
    await page.evaluate(()=>Promise.all([...new Set(Array.from(document.querySelectorAll('.picture'),el=>getComputedStyle(el).backgroundImage.slice(5,-2)))].map(src=>{
      const img=new Image()
      img.src=src
      return img.decode()
    })))
    await page.screenshot({path:'.qa/atlas-'+engine+'-'+name+'.jpg',quality:90})
    assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth),'overflow '+name)
  }
  fs.mkdirSync('.qa',{recursive:true})
  await page.goto(base)
  await page.waitForSelector('.covers')
  await snap('home')
  await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.includes('wonder-atlas'),null,{timeout:30000})
  await page.context().setOffline(true)
  await page.reload()
  await page.waitForSelector('.covers')
  if(await page.locator('[data-do=sound]').count()) await tap('sound')
  await tap('shuffle')
  await go('elements')
  await page.waitForSelector('.table')
  assert.equal(await page.locator('.tile').count(),118)
  await snap('table')
  await tap('explain')
  await tap('close')
  for (const language of ['1','2','0']) {
    await page.locator('select').selectOption(language)
    const data=await page.evaluate(()=>{
      const tiles=[...document.querySelectorAll('.table .tile')]
      const bad=[]
      for (const tile of tiles) {
        tile.click()
        const heading=document.querySelector('dialog h2')
        if (heading.textContent!==tile.getAttribute('aria-label') ||
            heading.clientHeight>parseFloat(getComputedStyle(heading).lineHeight)*1.5 ||
            document.querySelector('dialog').textContent.includes('undefined')) bad.push(heading.textContent)
      }
      return bad
    })
    assert.deepEqual(data,[])
    await tap('close')
  }
  await tap('e78')
  await snap('gold')
  await tap('save')
  await tap('next')
  assert.equal(await page.locator('dialog h2').textContent(),'Mercury')
  await tap('close')
  await tap('zoom')
  await tap('e117')
  await tap('close')
  await tap('photos')
  await snap('photos')
  await page.locator('dialog [data-do=e5]').tap()
  await tap('close')
  await go('home')
  await go('volcano')
  await tap('step2')
  await snap('volcano')
  await tap('eruption')
  await tap('play')
  await tap('pause')
  await tap('advance')
  await tap('advance')
  await page.waitForTimeout(1000)
  await snap('eruption')
  await tap('step4')
  await tap('repeat')
  await go('home')
  await page.locator('select').selectOption('1')
  await go('dinos')
  await snap('dinos')
  await tap('meat')
  assert.equal(await page.locator('.specimen').count(),3)
  await tap('d6')
  await tap('save')
  await snap('spino')
  await tap('close')
  await go('favourites')
  await page.waitForSelector('.tile')
  await page.reload()
  await page.waitForSelector('.specimen')
  assert.equal(await page.locator('.grid button').count(),2)
  assert.equal(await page.locator('h1').textContent(),'Favoris')
  await page.locator('select').selectOption('2')
  await page.setViewportSize({width:768,height:1024})
  await go('home')
  await snap('portrait')
  await go('volcano')
  await snap('portrait-inside')
  await go('home')
  await go('elements')
  await snap('portrait-table')
  await tap('e117')
  await snap('portrait-element')
  await tap('close')
  await go('home')
  await page.setViewportSize({width:390,height:844})
  await snap('mobile')
  await go('dinos')
  await tap('d7')
  await snap('mobile-dino')
  assert.deepEqual(errors,[])
  console.log(engine,'passed',base)
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>local.close())
