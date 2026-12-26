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
