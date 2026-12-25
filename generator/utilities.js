const Utilities=(()=>{
 function install(p,saved={}){
  const doors=p.openings.map((rect,i)=>({id:p.rooms[i].name,rect,open:false}))
  for(const e of p.exits)doors.push({id:e.side,rect:e.rect,open:e.side==='south'})
  const circuits=p.rooms.map((r,i)=>{
   const [x,y]=p.openings[i],west=x===r.x
   const wallX=west?r.x+r.w-8:r.x
   return {id:r.name,on:true,shutter:false,window:[wallX,r.y+r.h/2-24,8,48],
    switch:[x+2,y-14,4,8],lamp:[Math.round(r.x+r.w/2),r.y+r.h/2-16]}
  })
  const [x,y,w]=p.shell
  let generator
  for(let j=0;j<6&&!generator;j++)for(let i=0;i<w-100;i+=16){
   const rect=[x+20+i,y-54-j*12,65,32]
   if([...p.props,...p.exits.map(e=>e.rect)]
    .every(([u,v,a,b])=>u+a+8<=rect[0]||u>=rect[0]+73||v+b+8<=rect[1]||v>=rect[1]+40)&&
    !p.exits.some(e=>e.side==='north'&&Math.abs(rect[0]+32-e.point[0])<=95)){generator=rect;break}
  }
  if(!generator)throw Error('No clear generator pad')
  p.details=p.details.filter(({rect:[u,v,a,b]})=>u+a<=generator[0]||u>=generator[0]+65||v+b<=generator[1]||v>=generator[1]+32)
  const s=p.utilities={generator,panel:[p.spawn[0]-48,y+p.shell[3]-11,21,14],doors,circuits,
   running:true,breaker:true,hall:true,fuel:6,time:'Dusk'}
  for(const k of ['running','breaker','hall'])if(typeof saved[k]==='boolean')s[k]=saved[k]
  if(Number.isInteger(saved.fuel)&&saved.fuel>=0&&saved.fuel<=8)s.fuel=saved.fuel
  if(!s.fuel)s.running=false
  if(['Day','Dusk','Night'].includes(saved.time))s.time=saved.time
  for(const d of doors){
   const old=saved.doors?.find(a=>a.id===d.id)
   if(old)d.open=!!old.open
  }
  for(const c of circuits){
   const old=saved.circuits?.find(a=>a.id===c.id)
   if(old){c.on=!!old.on;c.shutter=!!old.shutter}
  }
  sync(p);return s
 }
 function powered(s){return s.running&&s.fuel>0&&s.breaker}
 function sync(p){
  const s=p.utilities
  p.version=7
  s.solids=[s.generator,...s.doors.filter(d=>!d.open).map(d=>d.rect)]
  s.obstacles=p.walls.flatMap(w=>{
   const [x,y,b,h]=w,c=s.circuits.find(c=>!c.shutter&&x===c.window[0]&&b===8&&y<=c.window[1]&&y+h>=c.window[1]+48)
   if(!c)return [w]
   const top=c.window[1]
   return [[x,y,b,top-y],[x,top+48,b,y+h-top-48]]
  }).concat(s.solids)
  s.lights=[]
  for(const c of s.circuits){
   if(powered(s)&&c.on)s.lights.push([...c.lamp,204,.95,'lamp'])
   const [x,y]=c.window
   if(!c.shutter&&s.time!=='Night')s.lights.push([x+4,y+24,144,s.time==='Day'?.89:.45,'sky'])
  }
  if(powered(s)&&s.hall)for(const [x,y,w,h] of p.corridors)s.lights.push([x+w/2,y+h/2,155,.93,'hall'])
 }
 function act(p,action,index){
  const s=p.utilities
  switch(action){
   case 'engine':s.running=!!s.fuel&&!s.running;break
   case 'hour':if(s.running){s.fuel--;if(!s.fuel)s.running=false}break
   case 'fill':s.fuel=8;break
   case 'breaker':case 'hall':s[action]=!s[action];break
   case 'time':if(['Day','Dusk','Night'].includes(index))s.time=index;break
   case 'door':s.doors[index].open=!s.doors[index].open;break
   case 'on':case 'shutter':s.circuits[index][action]=!s.circuits[index][action];break
   default:throw Error('Unknown control')
  }
  sync(p)
 }
 // Intersect each light ray with its nearest opaque rectangle.
 function distance(x,y,angle,radius,blocks){
  const dx=Math.cos(angle)||1e-12,dy=Math.sin(angle)||1e-12
  for(const [u,v,w,h] of blocks){
   const a=(u-x)/dx,b=(u+w-x)/dx,c=(v-y)/dy,d=(v+h-y)/dy
   const enter=Math.max(0,Math.min(a,b),Math.min(c,d))
   if(enter<radius&&enter<=Math.min(Math.max(a,b),Math.max(c,d)))radius=enter
  }
  return radius
 }
 function polygon([x,y,r],blocks){
  const near=blocks.filter(([u,v,w,h])=>u<=x+r&&v<=y+r&&u+w>=x-r&&v+h>=y-r)
  const angles=Array.from({length:80},(_,i)=>i*Math.PI/40)
  for(const [u,v,w,h] of near)for(const a of [u,u+w])for(const b of [v,v+h]){
   const t=Math.atan2(b-y,a-x)
   for(const offset of [-.0001,0,.0001])angles.push((t+offset+2*Math.PI)%(2*Math.PI))
  }
  return angles.sort((a,b)=>a-b).map(t=>{
   const k=distance(x,y,t,r,near)
   return [x+k*Math.cos(t),y+k*Math.sin(t)]
  })
 }
 return {install,sync,act,powered,distance,polygon}
})()
if(typeof module!=='undefined')module.exports=Utilities
