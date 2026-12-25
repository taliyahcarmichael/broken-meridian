const fs=require('fs'),assert=require('node:assert/strict'),sqlite=new(require('node:sqlite').DatabaseSync)(':memory:')
const source=fs.readFileSync(process.argv[2],'utf8').split('// Bundled field runtime')[1]
const {manageSites,fieldRoom194,makeGenerated,createSite,MeridianRooms}=Function(source+';return {manageSites,fieldRoom194,makeGenerated,createSite,MeridianRooms}')()
const q=(sql,...params)=>{const s=sqlite.prepare(sql);return{run:()=>({meta:s.run(...params)}),first:()=>s.get(...params),all:()=>({results:s.all(...params)})}}
const db={prepare:sql=>({...q(sql),bind:(...args)=>q(sql,...args)})}
const call=(body,gm=true,crew='a')=>manageSites(db,q,body,crew,gm,a=>a,(msg,status)=>status)
;(async()=>{
for(const type of ['Farmhouse','Warehouse','Petrol station','Roadside store','Motel','Roadside diner']){
for(const history of ['Occupied','Abandoned','Siege','Ransacked']){
 for(const clutter of [0,100]){
  const options={type,history,clutter,wear:clutter,seed:824+clutter,supplies:'Scarce'}
  const sample=createSite(options)
  assert(MeridianRooms.validate(sample),type+' '+history+' inaccessible')
  assert.equal(sample.details.length>0,clutter>0)
  assert.deepEqual(sample.props,createSite(options).props,'Unstable site seed')
  const baths=sample.rooms.filter(r=>(r.kind||r.name)==='Washroom')
  if(type==='Motel'){
   assert.equal(baths.length,4)
   assert.equal(sample.buildings.length,3)
   assert.equal(sample.utilities.doors.length,10)
   assert.equal(sample.bays.length,4)
   assert(sample.rooms.filter(r=>r.kind==='Bedroom').every(r=>r.props.some(a=>a.role==='bed')))
  }
  const commercial=type==='Petrol station'||type==='Roadside store'||type==='Roadside diner'
  if(type==='Roadside diner'){
   assert.equal(sample.rooms.find(r=>r.name==='Dining room').props.filter(a=>a.role==='table').length>=2,true)
   assert(sample.rooms.some(r=>r.name==='Pantry'))
   assert(sample.rooms.find(r=>r.name==='Lunch counter').props.some(a=>a.role==='cold'))
  }
  if(type==='Petrol station')assert(sample.rooms.some(r=>r.name==='Stockroom'))
  const view=makeGenerated(sample)
  if(type==='Motel'){
   for(const [i,a] of view.props.entries()){
    assert(![...view.props.slice(i+1),...view.walls].some(b=>MeridianRooms.hits(a,b)),'Overlapping motel fixtures')
   }
   for(const d of view.doors){
    assert(!view.props.some(a=>MeridianRooms.hits(a,[d.x,d.y-24,d.w,d.h+48])),'Blocked motel threshold')
   }
  }
  for(const bathroom of baths){
   assert.equal(bathroom.props.filter(p=>p.role==='wc').length,commercial?2:1)
   assert(bathroom.props.some(p=>p.role==='sink'&&p.key==='site_basin'))
   for(const f of bathroom.props.filter(p=>['sink','wc','shower'].includes(p.role))){
    const actor={x:f.x+f.w/2,y:f.y<bathroom.y+bathroom.h/2?f.y+f.h+13:f.y-13}
    assert.equal(view.fixtureNear(actor)?.role,f.role)
    assert(!view.fixtureNear({...actor,deck:1}))
    assert(!view.fixtureNear({...actor,x:bathroom.x-2}))
   }
  }
  for(const room of sample.rooms){
   assert(room.props.length>=6)
   if((room.kind||room.name)==='Washroom')assert(!room.props.some(a=>a.role==='food'))
  }
 }
}
for(const encounter of ['Empty','By history','Infected','Raiders','Survivors']){
 const site=createSite({type,seed:51,supplies:'Standard',history:'Siege',encounter})
 assert(site.windows.length>0)
 assert.equal(site.encounter.length===0,encounter==='Empty')
 const field=fieldRoom194('gen-test',1,{generated:site,read:()=>null,write:()=>{},status:()=>''},[])
 let desk
 field.join(packet=>{if(packet.desk)desk=packet.desk},true)
 field.broadcast()
 assert.equal(desk.units.filter(a=>a.npc).length,site.encounter.length)
}
const create={type,name:type,seed:55,supplies:'Standard'}
assert.equal(await call({create},false),403)
const {created:scene}=await call({create});assert(scene)
assert.equal(await call({scene},true,'b'),404)
assert.equal(await call({readSite:scene},false),404)
assert.equal((await call({scene})).scene,scene)
const {plan}=await call({readSite:scene},false)
assert.equal(await call({remove:scene}),409)
assert.equal(plan.furnishing,2)
assert(plan.rooms.every(r=>r.props.length>=6))
const view=makeGenerated(plan),bits=new Set(view.panels.map(p=>p.bit))
assert.equal(bits.size,plan.rooms.length+2)
assert(bits.has(16))
for(const {x,y} of view.panels){
 assert(view.doors.every(d=>x+7<=d.x||x-7>=d.x+d.w||y+11<=d.y||y-11>=d.y+d.h),'Switch covers door')
}
for(const [x,y] of view.crewStarts){
 assert([...view.walls,...view.props].every(([u,v,w,h])=>x+8<=u||x-8>=u+w||y+8<=v||y-8>=v+h),'Blocked player spawn')
}
assert(plan.outside.some(a=>['Harvest','Service','Seating','Loading'].includes(a.role)))
assert(view.lights.every(l=>bits.has(1<<l[4])))
const sim=fieldRoom194(scene,1,{generated:plan,read:()=>null,write:()=>{},status:()=>''},[])
let packet
sim.join(()=>{},true)
sim.join(p=>packet=p,false,'test',{id:'test',name:'Natalia',sprite:'natasha'})
sim.broadcast()
console.log(type,packet.players.map(p=>[p.x,p.y]),plan.drive,packet.tractor.x)
assert.equal(packet.grid.air,'clear')
assert.equal(packet.grid.radiation,'clear')
assert(packet.players.some(p=>p.y===plan.drive[1]+36))
await call({scene:'theatre'})
assert.equal(await call({remove:scene},false),403)
assert.equal((await call({remove:scene})).sites.length,0)
assert.equal(await call({scene}),404)
}
})()
