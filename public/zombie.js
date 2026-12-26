// Overhead Lurker frames, facing north. Shadows are drawn by the field renderer.
globalThis.zombieArt=(()=>{
 const cache=new Map()
 const runSheet = new Image(), deathSprite = new Image();
 const base = new URL('assets/', document.currentScript?.src || location.href);
 runSheet.onload = deathSprite.onload = () => cache.clear();
 runSheet.src = new URL('Lurker_Run_Sheet.png', base).href;
 deathSprite.src = new URL('Lurker_Death.png', base).href;
 return {pose(actor){
  const fallen=actor.dead||actor.health===0, running=Math.hypot(actor.vx||0,actor.vy||0)>75
  const claw=actor.action?.name==='claw'
  const frame=claw?Math.min(7,Math.floor(actor.action.progress*8)):Math.floor((actor.distance||0)/3)%8
  const image = fallen ? deathSprite : runSheet;
  if (image.complete && image.naturalWidth) { const index = Math.floor(frame / 2), spriteKey = fallen ? 'sprite:dead' : 'sprite:' + index; if (cache.has(spriteKey)) return cache.get(spriteKey); const sprite = document.createElement('canvas'); sprite.width = sprite.height = 64; const ctx = sprite.getContext('2d'); if (fallen) ctx.drawImage(image, 32 - 17 * image.naturalWidth / image.naturalHeight, 15, 34 * image.naturalWidth / image.naturalHeight, 34); else { const w = image.naturalWidth / 2, h = image.naturalHeight / 2; ctx.drawImage(image, (index % 2) * w, Math.floor(index / 2) * h, w, h, 15, 15, 34, 34); } cache.set(spriteKey, sprite); return sprite; }
  const key=[fallen,running,claw,frame].join('/')
  if(cache.has(key))return cache.get(key)
  const canvas=document.createElement('canvas');canvas.width=canvas.height=64
  const c=canvas.getContext('2d');c.translate(32,32)
  if(fallen){c.rotate(.8);c.scale(1.2,.7)}
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  const step=Math.round(Math.sin(frame*Math.PI/4)*2)
  for(const side of [-1,1]){
   rect(side*5-2,3+side*step,4,6,'#554e43')
   rect(side*7-1,-5-side*step-(claw?2:0),3,8,'#796e60')
  }
  rect(-4,-5,9,13,'#514a40');rect(-5,-4,11,7,'#74695a')
  rect(-2,-2,3,10,'#897a64');rect(-4,-9,8,7,'#9d8e77')
  for(const side of [-1,1]){
   rect(side*5-1,running?-5:-10,3,5,'#65594f')
   rect(side*5,running?-4:-9,2,3,'#d0bba0')
  }
  rect(-2,-11,4,3,'#847560')
  cache.set(key,canvas);return canvas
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

// Ravager: original north-facing heavy predator atlas. Each rectangle includes
// transparent padding; pivot is the torso/hip anchor, not the changing silhouette.
globalThis.ravagerArt=(()=>{
 const atlas=new Image(),cache=new Map(),base=new URL('assets/',document.currentScript?.src||location.href)
 atlas.onload=()=>cache.clear()
 atlas.src=new URL('Ravager_Sheet.png',base).href
 // [left,top,right,bottom,pivotX,pivotY] in the source atlas.
 const frames=[
  [35,9,285,274,160,141],[365,12,595,295,480,143],[683,14,918,302,800,145],[996,9,1235,304,1118,143],
  [40,327,282,568,160,450],[368,313,581,603,478,443],[705,310,900,600,800,443],[1012,320,1221,599,1116,445],
  [43,690,278,890,161,791],[377,649,585,904,480,776],[707,602,887,921,800,769],[1013,678,1229,900,1119,784],
  [35,949,284,1203,160,1080],[354,921,598,1220,478,1080],[680,957,911,1210,800,1080],[992,942,1244,1221,1117,1080]
 ]
 function fallback(c,index){
  c.translate(40,40)
  const dead=index===15,crouched=index===8,stride=index<8?Math.sin(index*Math.PI/2)*5:0,reach=index===10?11:index===13?9:0
  c.fillStyle='#45413a'
  c.fillRect(-6,-7,12,26);c.fillRect(-4,11,8,12);c.fillRect(-2,21,4,8)
  for(const side of [-1,1]){
   const step=side*stride
   c.fillStyle='#3b3834';c.fillRect(side*15-6,-9,12,18);c.fillRect(side*17-4,-21-step-reach,8,19)
   c.fillStyle='#736c5e';c.fillRect(side*9-5,8,10,12+step);c.fillRect(side*12-4,16,8,10+step)
   if(dead)c.fillRect(side*18-5,19,10,8)
  }
  c.fillStyle='#6c6457';c.fillRect(-15,-10,30,17);c.fillRect(-10,3,20,12)
  c.fillStyle='#a59b86';c.fillRect(-5,-20+(crouched?6:0),10,12);c.fillRect(-13,-9,7,7)
  for(let i=0;i<5;i++){c.fillStyle='#7b5f4d';c.fillRect(-5,-7+i*4,10-i,3)}
 }
 return {pose(actor){
  const a=actor.action,p=Math.max(0,Math.min(1,a?.progress||0)),speed=Math.hypot(actor.vx||0,actor.vy||0)
  const index=actor.dead||actor.health===0?15:a?.name==='pounce'?(p<.28?8:p<.43?9:p<.60?10:11):a?.name==='claw'?(p<.35?12:p<.65?13:14):speed>2?(speed>80?4+Math.floor((actor.distance||0)/7)%4:Math.floor((actor.distance||0)/6)%4):0
  if(cache.has(index))return cache.get(index)
  const canvas=document.createElement('canvas');canvas.width=canvas.height=80
  const c=canvas.getContext('2d');c.imageSmoothingEnabled=true
  if(atlas.complete&&atlas.naturalWidth){
   const [x,y,right,bottom,px,py]=frames[index],scale=.215
   c.drawImage(atlas,x,y,right-x,bottom-y,40+(x-px)*scale,40+(y-py)*scale,(right-x)*scale,(bottom-y)*scale)
  }else fallback(c,index)
  cache.set(index,canvas)
  return canvas
 }}
})()
