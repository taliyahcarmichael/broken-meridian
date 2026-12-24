const assert=require('node:assert/strict')
require('../public/workshop172.js')
const {tractor:r,walls,props}=fieldScene172,blocks=[...walls,...props]
const v=r.create(),s=v.swift
const driver={id:1,health:4,bag:{parts:1},x:799,y:612},other={id:2,bag:{},x:799,y:699},truck={id:3,bag:{}}
const crew=[driver,other,truck]
function use(key,p=driver){
 const row=r.options(v,p).find(a=>a.key===key)
 assert.ok(row,key)
 assert.equal(r.use(v,p,key,crew,(x,y)=>!r.inside(v,{x,y}),blocks),row.label)
}
use('swiftSit0');use('swiftSit1',other)
use('swiftStart');use('swiftLights')
assert.equal(r.beams(v).length,6)
v.seats[0]=3;v.running=true
r.sync(v,crew)
for(let i=0;i<360;i++){
 r.drive(v,driver,[0,-1,88],crew,blocks,-1)
 r.drive(v,other,[0,0,88],crew,blocks,-1)
 r.drive(v,truck,[0,-1,88],crew,blocks,-1)
}
assert(s.x>1100&&v.x>1100)
assert(s.fuel<18&&v.fuel<9)
assert.equal(other.x,driver.x)
assert.equal(driver.y,s.y-10)
const saved=r.create(r.save(v))
assert.equal(saved.swift.x,s.x)
assert.deepEqual(saved.swift.seats,[null,null])
assert.equal(saved.swift.running,false)
r.release(v,other)
crew.splice(crew.indexOf(other),1)
assert(s.running)
for(let i=0;i<70;i++)r.drive(v,driver,[1,-1,88],crew,blocks,-1)
assert(s.a>0)
use('swiftStop');use('swiftExit')
assert(!r.seated(v,1))
assert(v.running)
const old=r.save(v);delete old.swift
assert(r.create(old).swift)
Object.assign(s,{x:774,y:655,a:0,engine:1})
Object.assign(driver,{x:849,y:655})
assert.match(r.use(v,driver,'swiftRepair',crew),/booked/)
r.shift200(v,crew,()=>({INT:'B'}),()=>10,()=>{})
assert.equal(s.engine,3)
Object.assign(driver,{x:734,y:696})
v.hose=1
use('swiftPlug');assert.equal(v.hose,'swift')
use('swiftCap');assert.equal(v.hose,1)
console.log('Swift and tanker simultaneous drive, seats, lights, fuel, save, repair and hose passed')
