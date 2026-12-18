// Coordinates are in the 1536 by 1024 cutaway. The lava tracks follow its two ridges.
const ridges = [
  [[768,228],[717,222],[687,210],[650,209],[615,241],[586,262],[546,280],[513,308],[474,326],[426,366],[383,387],[354,406],[317,418],[284,441],[238,464],[207,493],[176,514],[144,525],[90,566]],
  [[768,228],[819,222],[854,212],[875,214],[914,232],[937,250],[966,265],[1001,285],[1041,314],[1088,337],[1122,366],[1177,391],[1195,405],[1248,428],[1279,449],[1341,484],[1361,501],[1402,524],[1431,552]]
]
export function animate(canvas,step) {
  const ctx=canvas.getContext('2d')
  ctx.scale(canvas.width/1536,canvas.height/1024)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let frame
  const start=performance.now()
  function circle(x,y,r,colour) {
    ctx.fillStyle=colour
    ctx.beginPath()
    ctx.arc(x,y,r,0,Math.PI*2)
    ctx.fill()
  }
  function draw(now) {
    const time=reduced?6:(now-start)/1000
    ctx.clearRect(0,0,1536,1024)
    if (step<4) {
      const top=step===0?654:step===1?650-380*Math.min(1,time/3):224
      const glow=ctx.createRadialGradient(768,830,0,768,830,410)
      glow.addColorStop(0,'rgba(255,230,62,'+(.34+.14*Math.sin(time*3))+')')
      glow.addColorStop(1,'#ff440000')
      ctx.fillStyle=glow
      ctx.fillRect(335,420,870,600)
      const core=ctx.createLinearGradient(754,0,782,0)
      for (const [pos,c] of [[0,'#ac2213'],[.25,'#fe6a08'],[.5,'#ffef63'],[.85,'#fa5200'],[1,'#a32a0f']]) core.addColorStop(pos,c)
      ctx.fillStyle=core
      ctx.shadowColor='#ff6c0a'
      ctx.shadowBlur=16
      ctx.fillRect(755,top,26,735-top)
      ctx.shadowBlur=0
      for(let i=0;i<42;i++){
        const f=(i*.618+time*.33)%1
        const y=890-f*(890-top)
        const x=768+Math.sin(i*81+time)*(y>740?215:7)
        circle(x,y,3+f*7,'#ad310593')
        circle(x-1,y-2,2+f*3,'#fff599')
      }
    }
    if (step===2 || step===3) {
      ctx.fillStyle=step===2?'#33283c55':'#36243520'
      ctx.fillRect(0,0,1536,1024)
      // Expanding ash, carried away by the wind.
      for(let i=0;i<165;i++) {
        const f=(i/165+time*.34)%1
        if(!reduced && f>time*.34) continue
        const x=768+f*(220*Math.sin(i*74)+120*f)
        const y=217-f*300
        const shade=40+Math.floor(58*(1+Math.sin(i*51))/2)
        circle(x,y,11+f*46,`rgba(${shade+32},${shade},${shade-3},${step===2?.67:.21})`)
      }
      // Ballistic arcs under constant downward acceleration.
      for(let i=0;i<(step===2?190:54);i++){
        const age=(time+i*.387)%1.3
        if(age>time) continue
        const x=768+Math.sin(i*51)*age*198
        const y=226-(305+222*Math.cos(i*3.47))*age+382*age*age
        if(y>226+Math.max(0,Math.abs(x-768)-94)*.6) continue
        const size=1+i%4
        const trailY=y+.022*(305+222*Math.cos(i*3.47)-764*age)
        ctx.beginPath()
        ctx.moveTo(x-4*Math.sin(i*51),trailY)
        ctx.lineTo(x,y)
        ctx.strokeStyle='#ff6c09'
        ctx.lineWidth=size
        ctx.stroke()
        circle(x,y,size,'#ffe584')
      }
    }
    if(step>=3) {
      for (const points of ridges){
        const length=(points.length-1)*(step===4?1:Math.min(1,time/4))
        ctx.beginPath()
        ctx.moveTo(...points[0])
        for(let i=1;i<=Math.ceil(length);i++) {
          const [x,y]=points[i-1]
          const f=Math.min(1,length-i+1)
          ctx.lineTo(x+(points[i][0]-x)*f,y+(points[i][1]-y)*f)
        }
        ctx.lineJoin=ctx.lineCap='round'
        const heat=step===3?1:Math.max(0,1-time/3)
        for(const [w,c] of [[21,'#332624'],[16,`rgba(255,61,0,${heat})`],[6,`rgba(255,211,42,${heat})`]]){
          ctx.strokeStyle=c
          ctx.lineWidth=w
          ctx.stroke()
        }
      }
    }
    if (!reduced && (step!==4 || time<3.1)) frame=requestAnimationFrame(draw)
  }
  draw(start)
  return ()=>cancelAnimationFrame(frame)
}
