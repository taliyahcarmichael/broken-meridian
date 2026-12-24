// Render infected from the same north-facing, unarmed field animation as the crew.
globalThis.zombieArt=(()=>{
 const cache=new Map(),empty=document.createElement('canvas')
 empty.width=empty.height=64
 return {pose(actor,atlas,poses){
  if(!atlas?.naturalWidth)return empty
  const skin=Math.abs(actor.id||0)%5, speed=Math.hypot(actor.vx||0,actor.vy||0)
  const dead=actor.dead||actor.health===0||actor.hp===0, claw=actor.action?.name==='claw'
  const motion=dead?'idle':claw?'interact':speed>65?'run':speed>2?'walk':'idle'
  const row=poses.poses[skin][motion]
  const index=claw?Math.min(row.length-1,Math.floor((actor.action.progress||0)*row.length)):Math.floor((actor.distance||0)/(speed>65?4:3))%row.length
  const [x,y,w,h]=row[index],key=[skin,x,y,dead,claw].join('/')
  if(!cache.has(key)){
   const canvas=empty.cloneNode(),ctx=canvas.getContext('2d')
   ctx.imageSmoothingEnabled=false
   ctx.translate(32,32)
   if(dead&&globalThis.natashaPoses){ctx.rotate(.55);ctx.drawImage(globalThis.natashaPoses.frame("death",0),-32,-32)}
   else ctx.drawImage(atlas,x,y,w,h,-Math.round(w/2),7-h,w,h)
   const pixels=ctx.getImageData(0,0,64,64)
   for(let i=0;i<pixels.data.length;i+=4){
    const p=pixels.data,r=p[i],g=p[i+1],b=p[i+2]
    if(!p[i+3])continue
    const l=.32*r+.51*g+.17*b
    p[i]=l*.82+8;p[i+1]=l*.86+7;p[i+2]=l*.70+6
   }
   ctx.putImageData(pixels,0,0)
   if(!dead){
   ctx.fillStyle='#404337';ctx.fillRect(-4,-7,8,8)
   ctx.fillStyle='#868570';ctx.fillRect(-3,-7,6,6)
   ctx.fillStyle='#aaa38a';ctx.fillRect(-2,-7,3,2)
   ctx.fillStyle='#593b34';ctx.fillRect(1,-4,2,3);ctx.fillRect(7,-1,2,3)
   }
   cache.set(key,canvas)
  }
  return cache.get(key)
 }}
})()
