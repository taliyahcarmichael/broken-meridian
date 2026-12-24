const assert=require('node:assert/strict')
const fs=require('node:fs')
require('../public/workshop172.js')
const rig=fieldScene172.tractor, v=rig.create()
const p={id:12,bag:{},bladder:60,bowel:40,x:100,y:100}
const use=key=>rig.use(v,p,key,[p],()=>true)
use('relieve:bladder')
assert.equal(v.waste[0].kind,'bladder')
const toilet=v.kit.find(a=>a.k==='toilet')
Object.assign(toilet,{loc:'floor',x:100,y:112})
assert.equal(use('relieve:bowel'),'Used toilet')
assert.equal(v.waste.length,1)
Object.assign(p,rig.hatch(v,'swift'))
Object.assign(toilet,{loc:'hand',by:p.id})
assert.match(use('place:'+toilet.id+':swiftInside:-20:0:0'),/installed/)
const crate=v.kit.find(a=>a.k==='crate')
Object.assign(crate,{loc:'hand',by:p.id})
assert.match(use('place:'+crate.id+':swiftRoof:-20:0:0'),/installed/)
assert.equal(use('swiftBoard'),'Enter cabin')
assert.equal(p.deck,3)
Object.assign(p,rig.transform(v.swift,-20,0))
p.bladder=30
assert.equal(use('relieve:bladder'),'Used toilet')
Object.assign(p,rig.transform(v.swift,-59,-15))
assert.equal(use('swiftRoof'),'Climb onto roof')
assert.equal(p.deck,4)
const driver={id:99,health:4}
v.swift.seats[0]=driver.id;v.swift.running=true
const before=rig.local(v.swift,p)
for(let i=0;i<50;i++)rig.drive(v,driver,[.5,-1,88],[p,driver],[],-1)
const after=rig.local(v.swift,p)
assert(Math.hypot(after.x-before.x,after.y-before.y)<1e-6)
v.swift.running=false;v.swift.seats[0]=null
assert.equal(use('swiftCabin'),'Descend into cabin')
Object.assign(p,rig.transform(v.swift,-69,0))
assert.equal(use('swiftGround'),'Step outside')
assert.equal(p.deck,0)
const restored=rig.create(rig.save(v))
assert.equal(restored.kit[toilet.id].loc,'swiftInside')
assert.equal(restored.kit[crate.id].loc,'swiftRoof')
assert.deepEqual(restored.waste,v.waste)
const src=fs.readFileSync('public/room127.js','utf8').split('export {')[0]
let now=1000,frame
const world=Function('performance',src+';return room')({now:()=>now})()
const gm=world.join(f=>frame=f,true)
gm.receive({cmd:'desk',op:'place',type:'Zombie',x:552,y:448,side:'Enemy',mode:'Hostile'})
gm.receive({cmd:'desk',op:'select',n:0,top:false})
gm.receive({cmd:'look',epoch:frame.epoch,a:.4})
let heard=false
for(let i=0;i<100&&!heard;i++){
 now+=55;world.broadcast()
 const z=frame.desk.units.find(q=>q.type==='Zombie')
 if(frame.footsteps.length&&!frame.players.some(q=>q.id===z.id&&!q.peripheral)){
  const step=frame.footsteps[0];assert(step.front<0&&step.side>0&&step.level>0)
  assert(!('x' in step));heard=true
 }
}
assert(heard,'rear-right step heard outside direct vision')
console.log('Rear sound, toilet use, floor mess, Swift fittings and saved state passed')

for(const [x,y] of [[-70,0],[42,0],[0,23],[0,-23]]){
 v.swift.a=0.78
 const jumper={id:83,deck:4,bag:{},...rig.transform(v.swift,x,y)}
 const edge=rig.options(v,jumper).find(o=>o.key==='leap')
 assert(edge)
 assert.equal(rig.use(v,jumper,'leap',[jumper,{id:84,...edge.obj}],()=>true),'Landing blocked')
 assert.equal(jumper.deck,4)
 assert.equal(rig.use(v,jumper,'leap',[jumper],()=>true),'Jump down')
 assert(jumper.action.leap);assert.equal(jumper.deck,0)
 assert(!rig.inside(v,{...edge.obj},9))
}
console.log('Swift rotated roof jumps on all four edges and occupied landings passed')
