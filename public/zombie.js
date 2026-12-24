// Four four-frame rows: breathing, shambling, running, and attack/fall.
globalThis.zombieArt=(()=>{
 const frames=[]
 const atlas=new Image()
 const loading=document.createElement('canvas')
 loading.width=loading.height=64
 atlas.onload=()=>{
  for(let index=0;index<16;index++){
   const frame=document.createElement('canvas')
   frame.width=frame.height=64
   const ctx=frame.getContext('2d')
   // Source faces down. Align the atlas with the field's north-facing artwork.
   ctx.translate(64,64);ctx.rotate(Math.PI)
   ctx.drawImage(atlas,(index%4)*64,Math.floor(index/4)*64,64,64,0,0,64,64)
   frames.push(frame)
  }
 }
 atlas.src=location.origin+'/zombie-atlas.png'
 return {pose(actor){
  const speed=Math.hypot(actor.vx||0,actor.vy||0)
  let index
  if(actor.dead||actor.health===0)index=15
  else if(actor.action?.name==='claw')index=actor.action.progress<.45?12:13
  else if(actor.suppressed)index=14
  else if(speed>2)index=(speed>65?8:4)+Math.floor((actor.distance||0)/(speed>65?7:5))%4
  else index=Math.floor(performance.now()/310)%4
  return frames[index]||loading
 }}
})()
