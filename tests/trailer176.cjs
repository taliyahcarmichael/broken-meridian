const assert=require('node:assert/strict')
require('../public/workshop172.js')
const {tractor:r,walls,props}=fieldScene172
const p={id:0,x:682,y:494}, crew=[p], blocks=[...walls,...props]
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
Object.assign(p,{x:682,y:494})
assert.equal(use('attach'),'Hitch trailer')
v.seats[0]=0;v.running=true
assert.equal(drive(0,1,[[parked-69,445,1,8]]),0)
for(let i=0;i<480;i++)assert(drive(0,-1))
for(let i=0;i<60;i++)assert(drive(1,-1,[]))
assert(v.trailer.a<v.a)
const pin=r.point(v,-68,0),t=v.trailer
assert(Math.abs(Math.hypot(t.x-pin.x,t.y-pin.y)-110)<1e-6)
assert.deepEqual(r.create(r.save(v)).trailer,t)
console.log('Flatbed checks passed')
