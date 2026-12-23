const assert=require('node:assert/strict')
require('../public/workshop172.js')
const {tractor:r,walls,props}=fieldScene172
const p={id:0,x:792,y:494}, crew=[p], blocks=[...walls,...props]
let v=r.create()
const use=key=>r.use(v,p,key,crew,()=>true,blocks)
assert.equal(use('detach'),'Unhitch trailer')
v=r.create(JSON.parse(JSON.stringify(r.save(v))))
assert.equal(v.trailer.attached,false)
assert(r.inside(v,v.trailer))
const parked=v.trailer.x
const drive=(x,y,b=blocks)=>r.drive(v,p,[x,y],crew,b,-1)
v.seats[0]=0;v.running=true
for(let i=0;i<32;i++)assert(drive(0,-1))
assert.equal(v.trailer.x,parked)
for(let i=0;i<60;i++)assert(drive(0,1))
v.running=false;v.seats[0]=null
Object.assign(p,{x:792,y:494})
assert.equal(use('attach'),'Hitch trailer')
v.seats[0]=0;v.running=true
assert.equal(drive(0,1,[[parked-161,445,1,8]]),0)
for(let i=0;i<340;i++)assert(drive(0,-1))
for(let i=0;i<60;i++)assert(drive(1,-1,[]))
assert(v.trailer.a<v.a)
const pin=r.point(v,-38,0),t=v.trailer
assert(Math.abs(Math.hypot(t.x-pin.x,t.y-pin.y)-r.reach)<1e-6)
assert.deepEqual(r.create(r.save(v)).trailer,t)
console.log('Tanker checks passed')
v=r.create({x:760,y:449,a:0,trailer:{attached:true,x:573.5,y:449,a:0}})
assert.equal(v.trailer.kind,'tanker')
const rider={id:1,x:414,y:449},top={id:2,x:414,y:449}
crew.push(rider,top)
const act=(who,key)=>r.use(v,who,key,crew,()=>true,blocks)
assert.equal(act(rider,'climb'),'Climb onto tanker')
assert.equal(act(top,'climb'),'Ladder occupied')
Object.assign(rider,r.transform(v.trailer,-70,0))
assert.equal(act(rider,'enter'),'Enter tanker')
assert.equal(act(top,'climb'),'Climb onto tanker')
assert.equal(r.inside(v,{...rider,...r.transform(v.trailer,-117,0)}),true)
assert.equal(r.inside(v,top),false)
v.running=true;v.seats[0]=0
for(let i=0;i<110;i++)assert(drive(1,-1,[]))
assert(Math.abs(r.local(v.trailer,rider).x+68)<.001)
assert(Math.abs(r.local(v.trailer,top).x+133)<.001)
assert.equal(act(top,'ground'),'Out of reach')
v.running=false
assert.equal(act(top,'ground'),'Climb down')
assert.equal(act(rider,'roof'),'Climb to roof')
console.log('Both levels and towing passed')
