let clock=10000
const assert=require('node:assert/strict'),fs=require('node:fs')
require('../public/workshop172.js')
const r=fieldScene172.tractor
const code=fs.readFileSync('public/room127.js','utf8').split('export {')[0]
function field(save){
 const host={agents:new Map(),sender:()=>()=>{}}
 const store={host,read:()=>save,write:v=>save=v,previous:()=>null,flush:true}
 const w=new Function('globalThis','performance',code+';return room')({activeMarket141:fieldScene172},{now:()=>clock})(store)
 let d
 const agent=w.join(x=>d=x,false,'a',{id:'a',name:'Iris',version:1})
 const state=host.dump()
 const p=state.seats.find(s=>s.file==='a').p,v=state.truck173
 const send=(cmd,m)=>{agent.receive({cmd,epoch:d.epoch,...m});w.broadcast();return d}
 return {p,v,w,send,save:()=>{w.persist();return save},get:()=>{w.broadcast();return d}}
}
let a=field(),{p,v,send}=a
function open(a,key){
 const {v,p}=a,base=key==='tanker'?v.trailer:key==='tractor'?v:v.swift
 const pos=r.hatch(v,key),q=r.transform({...pos,a:base.a},key==='swift'?-17:0,key==='swift'?0:17)
 Object.assign(p,q)
 const option=a.get().loot.options.find(o=>o.bay===key)
 assert.ok(option,key+' accessible')
 a.send('search',{source:option.id})
 return option
}
p.bag.expeditionPack=1
send('swapPack',{item:'expeditionPack'})
assert.equal(p.packType,'expeditionPack')
assert.equal(p.bag.fieldPack,1)
Object.assign(p,{holstered:false,ammo:7})
p.loaded[0]=7
p.mags[0]=[11,30]
p.reserve[0]=41
send('reload',{weapon:0,mag:1})
clock+=4000
a.get()
assert.equal(p.loaded[0],30)
assert.equal(p.reserve[0],18)
assert.deepEqual(p.mags[0],[11,7])
send('emptyMag',{weapon:0,mag:0})
assert.equal(p.mags[0][0],0)
send('loadMag',{weapon:0,mag:0})
assert.equal(p.mags[0][0],11)
const o=open(a,'swift')
const loot=send('store',{source:o.id,item:'mag0_0',version:o.version}).loot
assert.equal(loot.mags[0][0],11)
assert.equal(p.reserve[0],7)
send('take',{source:o.id,item:'mag0_0',version:loot.options.find(x=>x.id===o.id).version})
assert.equal(p.reserve[0],18)
p.bag.parts=150
p.bag.scoutPack=1
send('swapPack',{item:'scoutPack'})
assert.equal(p.packType,'expeditionPack')
console.log('Pack and magazine checks passed')
const b=field(),q=b.p
q.packType="expeditionPack"
q.bag={face1:1,helmet:1,flak:1}
Object.assign(q,{vest:1,plate:true,helmet:0,outfit:{face:0},filterLife:55})
b.send('wear',{item:'face1'})
assert.equal(q.outfit.face,1)
b.send('unwear',{item:'face1',group:2,cell:0})
assert.equal(q.bag.face1,1)
assert.equal(q.outfit.face,0)
b.send('tractor',{key:'wear:face:1'})
assert.equal(q.outfit.face,1)
assert.equal(q.filterLife,55)
b.send('wear',{item:'flak'})
assert.equal(q.bag.damagedVest,1)
b.send('wear',{item:'damagedVest'})
assert.equal(q.plate,true)
assert.equal(q.vest,1)
assert.equal(q.bag.flak,1)
b.send('wear',{item:'helmet'})
assert.equal(q.helmet,1)
const bay=open(b,'swift')
const box={source:bay.id,version:bay.version,item:'helmet'}
const cargo=b.send('unwear',box).loot
assert.equal(cargo.stock.helmet,1)
assert.equal(q.helmet,0)
b.send('wear',box)
assert.equal(q.helmet,0)
b.send('wear',{...box,version:cargo.options.find(x=>x.id===bay.id).version})
assert.equal(q.helmet,1)
q.bag.parts=100
b.send('unwear',{item:'helmet'})
assert.equal(q.helmet,1)
assert.ok(!q.bag.helmet)
console.log('Gear swap, condition, cargo and rollback passed')
const patient=field(),actor=patient.p
actor.health=2
actor.bag.med=2
patient.send('use',{item:'med'})
assert.equal(actor.action.name,'bandage')
patient.send('use',{item:'med'})
assert.equal(actor.bag.med,2)
clock+=3200
patient.get()
assert.equal(actor.health,3)
assert.equal(actor.bag.med,1)
actor.health=4
patient.send('use',{item:'med'})
assert.ok(!actor.action)
assert.equal(actor.bag.med,1)
console.log('Timed dressing, repeated presses and full health passed')
const starter=field()
assert.deepEqual(r.comfort(starter.p.outfit),{low:11,high:29,rain:15})
starter.p.packType='expeditionPack'
const original=r.loadout(starter.v,starter.p).kg
for(const slot of ['feet','torso','legs']){
  starter.send('unwear',{item:slot+'3'})
  assert.equal(starter.p.outfit[slot],0)
  assert.equal(starter.p.bag[slot+'3'],1)
}
assert.equal(r.loadout(starter.v,starter.p).kg,original)
const restored=field(starter.save())
assert.deepEqual(r.comfort(restored.p.outfit),{low:19,high:28,rain:0})
for(const slot of ['feet','torso','legs']){
  restored.send('wear',{item:slot+'3'})
  assert.equal(restored.p.outfit[slot],3)
  assert.ok(!restored.p.bag[slot+'3'])
}
console.log('Starter clothing removal, weight, climate, reload and re-equip passed')
