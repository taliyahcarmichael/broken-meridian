const assert=require('node:assert/strict')
require('../public/workshop172.js')
const r=fieldScene172.tractor
let v=r.create()
const k='tractor',d=r.condition(v,k)
const tech={id:41,file200:'Iris',health:4,bag:{parts:2},...r.hatch(v,k)}
const work=()=>r.use(v,tech,'service199:tractor',[tech])
const end=n=>r.shift200(v,[tech],()=>({Tech:'B',INT:'B'}),()=>n,()=>{})
assert.equal(r.capacity199(v,k),300)
assert.equal(r.capacity199(v,'swift'),100)
assert.equal(v.fuel,9)
assert.equal(v.swift.fuel,18)
d.rel=0
assert.match(work(),/booked/)
assert.match(end(2),/retry/)
assert.equal(tech.bag.parts,2)
work();end(7)
assert.equal(d.rel,2)
assert.equal(tech.bag.parts,1)
work();end(10)
assert.equal(d.rel,5)
assert.equal(tech.bag.parts,1)
d.driven=true
v.shift200=27
end(2)
assert.equal(d.rel,4)
d.driven=true
v.shift200=55
assert.match(r.use(v,tech,'maintain:tractor',[tech]),/booked/)
end(7)
assert.equal(d.rel,4)
d.rel=5
r.mishap200(v,k,5,false,()=>6)
assert.ok(r.disabled(v,k))
work();end(1)
assert.equal(v.fuel,0)
assert.equal(d.fault,null)
r.mishap200(v,k,9,false,()=>6)
assert.ok(r.disabled(v,k))
end(1)
assert.ok(!r.disabled(v,k))
for(let n=2;n<=12;n++){
 const rig=r.create()
 assert.match(r.mishap200(rig,k,n,false,()=>6,x=>'impact '+x),new RegExp('2D6 '+n+' · '))
}
const shot=(row,blast=0)=>r.hit(v,{x:v.x+120,y:v.y,a:Math.PI},180,120,null,{hits:2,base:3,blast,die:n=>n===10?row:n})
v.fuel=90
assert.match(shot(1,2).label,/FUEL FIRE/)
assert.ok(d.wreck&&d.fire)
assert.ok(r.disabled(r.create(r.save(v)),k))
assert.equal(v.fuel,0)
end(6)
work();end(7)
assert.equal(tech.bag.parts,2)
assert.ok(d.stripped)
assert.equal(work(),'Out of reach')
v=r.create()
r.condition(v,k).heavy=3
assert.match(shot(4).label,/AMMO EXPLOSION/)
assert.equal(v.damage199.tractor.rel,0)
assert.ok(v.damage199.tractor.wreck)
console.log('Tank migration, repair parts, weekly upkeep, driving table, wrecks, fire, explosions and single salvage passed')
v=r.create()
r.condition(v,k).rel=0
tech.bag.parts=2
work()
tech.x+=60
assert.match(end(10),/interrupted/)
assert.equal(tech.bag.parts,2)
assert.equal(v.damage199.tractor.rel,0)
assert.equal(r.rating200({AGL:'C',Driving:'B'},'Driving',0,()=>1,true).wear,2)
