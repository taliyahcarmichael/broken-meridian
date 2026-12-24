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

// Original north-facing mutant. Each motion has eight pixel poses.
globalThis.spitterArt=(()=>{
 const frames=new Map()
 return {pose(actor){
  const state=actor.dead||actor.health===0?'fallen':actor.action?.name||'walk'
  const frame=state==='fallen'?0:actor.action?Math.min(7,Math.floor(actor.action.progress*8)):Math.floor((actor.distance||0)/3)%8
  const key=state+frame
  if(frames.has(key))return frames.get(key)
  const canvas=document.createElement('canvas');canvas.width=canvas.height=64
  const c=canvas.getContext('2d');c.translate(32,32)
  const step=Math.round(3*Math.sin(frame*Math.PI/4)),brace=state==='spit',dead=state==='fallen'
  if(dead){c.rotate(.72);c.scale(1.25,.78)}
  function lump(x,y,w,h,color){c.fillStyle=color;c.fillRect(x+1,y,w-2,h);c.fillRect(x,y+2,w,h-4)}
  for(const sign of [-1,1]){
   const stride=dead?5:brace?0:step*sign
   lump(sign*5-3,4+stride,6,12,'#363d38')
   const reach=dead?2:state==='claw'?Math.round(6*Math.sin(frame*Math.PI/7)):stride
   const x=sign*(dead?15:11)
   lump(x-4,-6,8,12,'#59604d');lump(x-3,-12-reach,6,11+reach,'#777969')
   lump(x-3,-16-reach,sign===1?8:6,7,'#93917a')
   c.fillStyle='#c2b89a';c.fillRect(x-2,-17-reach,1,4);c.fillRect(x+1,-18-reach,1,4)
  }
  lump(-10,-9,20,21,'#343d34');lump(-9,-9,17,17,'#59634b')
  for(let i=0;i<4;i++)lump(-6+i*3,-6+i%2*2,4,8,'#747857')
  lump(-6,-14,12,10,'#828471');lump(-5,-16,10,6,brace&&frame>2?'#f4c364':'#af8646')
  frames.set(key,canvas);return canvas
 }}
})()
