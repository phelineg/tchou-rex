// A simple water-cycle model over Lake Tekapo. The photograph never moves.
export function lakeEffect(canvas,phase) {
  const ctx=canvas.getContext('2d')
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  let seed=812
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  const rain=Array.from({length:360},()=>[200+random()*580,random(),.5+random(),random()*120])
  const bank=document.createElement('canvas')
  bank.width=960
  bank.height=220
  const clouds=bank.getContext('2d')
  // Build once, using overlapping banks of droplets with soft sunlit edges.
  if(phase>1) {
    const noise=clouds.createImageData(960,220)
    const density=new Float32Array(960*220)
    // Successively smaller eddies break up the cloud edge.
    for (const size of [96,48,24,12,6,3,1]) {
      const cols=Math.ceil(960/size)+1
      const field=Float32Array.from({length:cols*(Math.ceil(220/size)+1)},()=>random()-.5)
      const weight=.52*Math.pow(size/96,.55)
      for (let y=0;y<220;y++) {
        const fy=(y%size)/size
        const row=Math.floor(y/size)*cols
        for(let x=0;x<960;x++){
          const fx=(x%size)/size
          const i=row+Math.floor(x/size)
          density[y*960+x]+=weight*((1-fy)*((1-fx)*field[i]+fx*field[i+1])+fy*((1-fx)*field[i+cols]+fx*field[i+cols+1]))
        }
      }
    }
    for (let y=0;y<220;y++) {
      for(let x=0;x<960;x++) {
        const i=y*960+x
        const h=65+16*Math.sin(x/47)+11*Math.cos(x/30)
        const depth=1-((x-480)/375)**2-((y-102)/(y<102?h:36))**2+density[i]*1.8
        const colour=269-y*.62+density[i]*65-(phase===3?y*.48:0)
        noise.data[i*4]=colour
        noise.data[i*4+1]=colour+4
        noise.data[i*4+2]=colour+14
        noise.data[i*4+3]=255*Math.min(1,depth*2.7)
      }
    }
    clouds.putImageData(noise,0,0)
  }
  let frame
  const start=performance.now()
  function draw(now) {
    const time=still?3:(now-start)/1000
    ctx.clearRect(0,0,960,640)
    if(phase<2) {
      const halo=ctx.createRadialGradient(122,76,23,122,76,166)
      halo.addColorStop(0,'#fffdf4')
      halo.addColorStop(.14,'#ffecaca8')
      halo.addColorStop(1,'#ffdc7100')
      ctx.fillStyle=halo
      ctx.fillRect(0,0,310,270)
      ctx.fillStyle='#ffedb9'
      for(const [x,y,v] of rain) {
        ctx.globalAlpha=.44*(1+Math.sin(y*200+time*4))
        ctx.fillRect(130+(x-490)*y*.7,266+y*330,10*v,2)
      }
      ctx.globalAlpha=1
    }
    if(phase===1){
      ctx.lineWidth=7
      ctx.strokeStyle='#fffbda'
      ctx.shadowColor='#20516f'
      ctx.shadowBlur=6
      ctx.lineCap='round'
      for(let i=0;i<5;i++){
        const x=215+i*131, y=180+32*Math.sin(time*2+i)
        ctx.beginPath()
        ctx.moveTo(x,425)
        ctx.bezierCurveTo(x-54,330,x+40,y+110,x,y)
        ctx.lineTo(x-15,y+45)
        ctx.moveTo(x,y)
        ctx.lineTo(x+36,y+32)
        ctx.stroke()
      }
      ctx.shadowBlur=0
    }
    if(phase===3) {
      ctx.fillStyle='#0f273c52'
      ctx.fillRect(0,0,960,640)
      ctx.lineWidth=2
      for(const [x,y,v,h] of rain){
        const f=(time*v*1.4+y)%1
        const base=(x<310?286:400)+h
        const height=115+Math.min(1,f/.8)*(base-115)
        ctx.strokeStyle='rgba(223,245,255,'+(.27*v)+')'
        ctx.beginPath()
        ctx.moveTo(x,height)
        ctx.lineTo(x+2,height-19*v)
        if(f<.8) ctx.stroke()
        else {
          ctx.beginPath()
          const radius=(f-.8)*65
          ctx.strokeStyle='rgba(223,245,255,'+((1-f)*3)+')'
          ctx.ellipse(x,base,radius,radius*.26,0,0,Math.PI*2)
          ctx.stroke()
        }
      }
    }
    if(phase>1){
      if(phase===2) ctx.globalAlpha=Math.min(1,time+.12)
      ctx.drawImage(bank,Math.sin(time*.4)*14,0)
      ctx.globalAlpha=1
    }
    if(!still) frame=requestAnimationFrame(draw)
  }
  draw(start)
  return ()=>cancelAnimationFrame(frame)
}
