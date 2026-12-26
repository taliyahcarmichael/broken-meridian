const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path')
const {execFileSync}=require('node:child_process')
const file=path.join(os.tmpdir(),'meridian-region-'+process.pid+'.mjs')
execFileSync(process.execPath,['server/deploy.mjs',file])
const src=fs.readFileSync(file,'utf8').split('// Bundled field runtime')[1];fs.unlinkSync(file)
const {createSite,makeGenerated,fieldRoom194,MeridianRooms}=Function(src+';return {createSite,makeGenerated,fieldRoom194,MeridianRooms}')()
const opts={type:'Region',seed:175,clutter:70,wear:40,history:'Abandoned',supplies:'Standard'}
function near(a,b,r=9){return a[0]+r>b[0]&&a[0]-r<b[0]+b[2]&&a[1]+r>b[1]&&a[1]-r<b[1]+b[3]}
for(const mapSize of [512,1024,2048])for(const seed of [0,175,4294967295]){
 const plan=createSite({...opts,seed,mapSize}),region=makeGenerated(plan)
 assert.deepEqual(createSite({...opts,seed,mapSize}),plan)
 assert(plan.sites.every(l=>MeridianRooms.validate(l.plan)))
 assert.equal(region.width,mapSize*16);assert.equal(region.stats().geometry,0)
 assert(region.doors.length>20&&region.doors.length<=31&&region.lights.length<=31)
 assert(region.loot.length>35&&region.diesel&&region.vehicleStart.stock===65)
 assert.equal(new Set(region.doors.map(d=>d.id)).size,region.doors.length)
 assert(region.lights.every(l=>region.panels.some(p=>p.bit===1<<l[4])))
 for(const [i,l] of plan.sites.entries()){
  assert(l.x>=0&&l.x+l.plan.width<region.width&&l.y>=0&&l.y+l.plan.height<region.height)
  assert.equal(region.road(l.x+l.plan.width/2),l.y+l.plan.road[1]+72)
  assert(plan.sites.slice(i+1).every(m=>l.x+l.plan.width<m.x))
 }
 for(const [x,y] of region.crewStarts){
  assert(!region.nearby(x-12,y-12,x+12,y+12).length)
  assert(![...region.walls,...region.props].some(b=>near([x,y],b)))
 }
 // A vehicle route is unobstructed through the bridge; off-road river is solid.
 const y=plan.height/2,x=region.river(y)
 assert(!region.nearby(x-20,y-20,x+20,y+20).length)
 const wy=y-400,wx=region.river(wy)
 assert(region.nearby(wx-10,wy-10,wx+10,wy+10).some(b=>b.regionWater))
 const copy=makeGenerated(JSON.parse(JSON.stringify(plan)))
 assert.deepEqual(copy.nearby(wx-10,wy-10,wx+10,wy+10),region.nearby(wx-10,wy-10,wx+10,wy+10))
 console.log(mapSize+'² / seed '+seed+': '+region.doors.length+' doors, '+region.loot.length+' containers; bridge and spawn clear')
}
assert.throws(()=>createSite({...opts,mapSize:256}))
const plan=createSite({...opts,mapSize:2048}),world=makeGenerated(plan)
let raw,gm,player,report
function boot(){
 const sim=fieldRoom194('gen-region',1000,{generated:plan,flush:true,read:()=>raw,write:v=>raw=v,status:()=>''},[])
 const host=sim.join(d=>{if(d.desk)gm=d;if(d.placement)report=d},true,'referee',{id:'referee',name:'Referee'})
 const guest=sim.join(d=>player=d,false,'guest',{id:'guest',name:'Guest'})
 sim.broadcast();return {sim,host,guest}
}
let {sim,host}=boot()
assert.equal(gm.desk.gates.length,world.doors.length)
assert.equal(player.tractor.stock,65)
const me=player.players.find(p=>p.id===player.id)
assert(Math.abs(me.x-world.crewStarts[0][0])<200)
const place=(x,y)=>{report=null;host.receive({cmd:'desk',op:'place',type:'Lurker',x,y,mode:'Manual',side:'Enemy',epoch:gm.epoch});return report}
let y=plan.height/2-400,x=world.river(y)
assert.match(place(x,y).report,/blocked/i)
const lot=plan.sites[2];x=lot.x+lot.plan.width/2;y=world.road(x)
assert(place(x,y).placement.ok)
const actor=gm.desk.units.find(t=>t.type==='Lurker');assert(actor)
sim.persist();({sim,host}=boot());assert(gm.desk.units.some(t=>t.id===actor.id))
const engine=Function('world','const globalThis={activeMarket141:world};\n'+fs.readFileSync('public/room127.js','utf8').split('export {')[0]+';return {step,ray,nearBlocks}') (world)
let bridge={x:world.river(plan.height/2)-100,y:plan.height/2,vx:0,vy:0,distance:0}
for(let i=0;i<520;i++)engine.step(bridge,1,0,88)
assert(bridge.x>world.river(bridge.y)+100)
let bank={x:world.river(plan.height/2-400)-115,y:plan.height/2-400,vx:0,vy:0,distance:0}
for(let i=0;i<400;i++)engine.step(bank,1,0,88)
assert(bank.x<world.river(bank.y)-50)
console.log('Authoritative GM/player load, fuel stock, NPC placement, persistence and bridge movement passed.')
