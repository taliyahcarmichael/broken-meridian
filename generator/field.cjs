const fs=require('node:fs'),assert=require('node:assert/strict')
const g=require('./rooms'),reg=g.registry(require(require('node:path').resolve(process.argv[2]||'registry.json'))),salvage=require('./salvage')
global.Utilities=require('./utilities')
const launch=Function(fs.readFileSync('field-runtime.js','utf8')+';return launchField')()
let doors=0,loot=0
for(const type of Object.keys(g.types))for(let seed=0;seed<12;seed++){
 const plan=g.dress(reg,g.site(reg,seed,1,['linear','cross','offset'][seed%3],type))
 salvage.open(plan,'Standard');Utilities.install(plan)
 const f=launch(plan),{p,v}=f
 const file=__dirname+'/../public/room127.js'
 if(fs.existsSync(file)){
  global.activeMarket141=global.fieldScene172=f.scene
  const sim=Function(fs.readFileSync(file,'utf8').split('export {')[0]+';return room')()()
  let gm,player
  sim.join(packet=>gm=packet,true)
  sim.join(packet=>player=packet,false,'test',{id:'test',name:'Natalia Dmitrievna',sprite:'natasha'})
  sim.broadcast()
  for(const packet of [gm,player]){
   assert.equal(packet.tractor.x,510);assert.equal(packet.doors,f.scene.initialDoors)
   assert(packet.players.some(t=>t.x===566&&t.y===plan.road[1]+18))
  }
 }
 assert(f.clear(p.x,p.y)&&v.trailer.attached)
 const drive=(body,dx)=>{
  const fuel=body.fuel,x=body.x
  assert(f.choices().some(o=>o.action==='cab'))
  f.cabAction();assert.equal(f.seated(),body);assert(body.running)
  for(let i=0;i<120;i++)f.step(0,-1)
  assert((body.x-x)*dx>30&&body.fuel<fuel)
  f.cabAction();assert(!f.seated()&&!body.running)
 }
 const tx=v.trailer.x
 drive(v,1);assert(v.trailer.x>tx)
 Object.assign(p,{x:v.swift.x-31,y:v.swift.y+49})
 drive(v.swift,-1)
 for(const [i,d] of plan.utilities.doors.entries()){
  if(d.open)continue
  const [x,y,w,h]=d.rect
  const vx=w===8?1:0,vy=1-vx
  let n=0
  for(const side of [-1,1]){
   const ax=x+w/2+side*vx*22,ay=y+h/2+side*vy*22
   if(!f.clear(ax,ay))continue
   Object.assign(p,{x:ax,y:ay,vx:0,vy:0})
   if(!f.choices().some(o=>o.action==='door'&&o.i===i))continue
   for(let j=0;j<30;j++)f.step(-vx*side,-vy*side)
   assert(((p.x-x-w/2)*vx+(p.y-y-h/2)*vy)*side>8)
   f.toggle('door',i)
   for(let j=0;j<36;j++)f.step(-vx*side,-vy*side)
   assert(((p.x-x-w/2)*vx+(p.y-y-h/2)*vy)*side<0)
   n++;doors++;break
  }
  assert(n,'missing door '+[type,seed,d.id])
 }
 for(const [i,row] of plan.loot.entries()){
  const [,x,y,w,h]=row
  let found=false
  for(let j=-10;j<=w+10&&!found;j+=4)for(const k of [-12,h+12]){
   if(!f.clear(x+j,y+k))continue
   Object.assign(p,{x:x+j,y:y+k})
   if(f.choices().some(o=>o.action==='loot'&&o.i===i)){found=true;break}
  }
  for(let j=0;j<=h&&!found;j+=4)for(const k of [-12,w+12]){
   if(!f.clear(x+k,y+j))continue
   Object.assign(p,{x:x+k,y:y+j})
   if(f.choices().some(o=>o.action==='loot'&&o.i===i)){found=true;break}
  }
  assert(found,[type,seed,row[5]].join(' '))
  loot++
 }
}
console.log('48 field runs, 96 drives,',doors,'doors,',loot,'reachable loot points')
