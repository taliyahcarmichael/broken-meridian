// Bridge a planner export to the same scene interface as workshop172 and highway-stop.
function fieldScene(plan){
 const {width,height,walls,props,utilities,loot}=plan
 const doors=utilities.doors.map(({id,rect:[x,y,w,h]})=>({id,name:id+' door',x,y,w,h}))
 const y=plan.road[1]+72
 const vehicleStart={x:510,y,a:0,loose:[],radMode:'none',airMode:'none',swift:{x:width-158,y,a:Math.PI,camper:true}}
 const crewStarts=Array.from({length:5},(_,i)=>[534+i*32,y-54])
 const initialDoors=utilities.doors.reduce((m,d,i)=>d.open?m|1<<i:m,0)
 return {width,height,vehicleStart,crewStarts,initialDoors,layoutKey:'generated-'+[plan.type,plan.requestedSeed,plan.shape,plan.density,plan.growth,plan.motion].join('-'),title:plan.type,
 walls:[...walls,utilities.generator],props,doors,encounter:[],loot,panels:[],
 lights:utilities.lights.map(([x,y,r])=>[x,y,r,0,0]),
 build(w,p){this.walls.forEach(a=>w(...a));props.forEach(a=>p(...a))}}
}
function startField(plan,scene,engine){
 const rig=scene.tractor,s=plan.utilities
 const v=engine.vehicle(scene.vehicleStart)
 const p=engine.player()
 Object.assign(p,{id:1,x:scene.crewStarts[0][0],y:scene.crewStarts[0][1],a:-Math.PI/2,deck:0,sprite:'natasha',name:fieldOperator.name,grades:fieldOperator,strDie:({A:12,B:10,C:8,D:6})[fieldOperator.STR],holstered:true,bag:{...plan.salvage.bag}})
 const people=[p],blocks=engine.blocks
 function update(){engine.doors(s.doors.reduce((m,d,i)=>d.open?m|1<<i:m,0))}
 update()
 const seated=()=>v.seats[0]===1?v:v.swift.seats[0]===1?v.swift:null
 function step(dx,dy,sprint=false){
  const cab=seated(),input=[dx,dy,sprint?148:88]
  if(cab){
   rig.drive(v,p,input,people,blocks,-1,()=>{})
   Object.assign(p,rig.transform(cab,20,-18),{a:cab.a})
  }else{
   if(dx||dy)p.a=Math.atan2(dy,dx)
   engine.move(p,input,-1)
  }
 }
 const clear=(x,y)=>x>=24&&y>=24&&x<=plan.width-24&&y<=plan.height-24&&!rig.inside(v,{x,y})&&!blocks.some(b=>engine.blocked(b,x,y,190))
 function use(k){return rig.use(v,p,k,people,clear,blocks)}
 function cabAction(){
  if(seated()){
   if(seated()===v.swift){
    if(v.swift.running)use('swiftStop')
    return use('swiftExit')
   }
   if(v.running)use('start')
   if(!v.doors[0])use('door0')
   return use('exit')
  }
  const keys=rig.options(v,p).map(o=>o.key)
  if(keys.includes('swiftSit0')){use('swiftSit0');return use('swiftStart')}
  if(keys.includes('door0')||keys.includes('sit0')){
   if(!v.doors[0])use('door0')
   use('sit0')
   if(seated()){use('door0');return use('start')}
  }
  return 'Move closer to the driver door'
 }
 const gap=([x,y,w,h])=>Math.hypot(Math.max(0,x-p.x,p.x-x-w),Math.max(0,y-p.y,p.y-y-h))
 const close=b=>gap(b)<=24&&engine.clear(p.x,p.y,{x:Math.min(b[0]+b[2],Math.max(b[0],p.x)),y:Math.min(b[1]+b[3],Math.max(b[1],p.y))})
 function choices(){
  if(seated())return [{label:'Stop and exit',action:'cab'}]
  const out=[]
  if(rig.options(v,p).some(o=>['swiftSit0','door0','sit0'].includes(o.key)))out.push({action:'cab',label:'Enter and start',d:0})
  function add(rect,label,action,i){if(close(rect))out.push({rect,label,action,i,d:gap(rect)})}
  s.doors.forEach((d,i)=>add(d.rect,(d.open?'Close ':'Open ')+d.id+' door','door',i))
  s.circuits.forEach((c,i)=>{
   add(c.switch,c.id+' light switch','on',i)
   add(c.window,c.id+' shutter','shutter',i)
  })
  add(s.generator,s.running?'Stop generator':'Start generator','engine')
  add(s.panel,'Toggle breaker','breaker')
  plan.loot.forEach((a,i)=>add(a.slice(1,5),'Search '+a[5],'loot',i))
  return out.sort((a,b)=>a.d-b.d)
 }
 function toggle(action,i){
  if(action==='door'&&s.doors[i].open&&gap(s.doors[i].rect)<12)return false
  Utilities.act(plan,action,i);update();return true
 }
 return {p,v,scene,rig,blocks,seated,step,cabAction,choices,toggle,update,clear,use}
}
