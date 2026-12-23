const assert=require('node:assert/strict'),fs=require('node:fs')
require('../public/workshop172.js')
const r=fieldScene172.tractor
const code=fs.readFileSync('public/room127.js','utf8').split('export {')[0]
function field(save){
 const host={agents:new Map(),sender:()=>()=>{}}
 const store={host,read:()=>save,write:v=>save=v,previous:()=>null,flush:true}
 const w=new Function('globalThis',code+';return room')({activeMarket141:fieldScene172})(store)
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
for(const key of ['swift','tractor','tanker']){
 const o=open(a,key)
 p.bag.parts=4
 const msg={source:o.id,item:'parts',version:o.version,stack:true}
 assert.equal(send('store',msg).loot.stock.parts,4)
 assert.equal(r.cargoKg(v,key),12)
 assert.match(r.vehicleInfo(v,key==='swift'?key:key==='tractor'),/Cargo 12 /)
 send('take',msg)
 assert.equal(p.bag.parts,0)
 assert.equal(send('take',{...msg,version:o.version+1}).loot.stock.parts,undefined)
 assert.equal(p.bag.parts,4)
 send('store',{...msg,version:o.version+2,stack:false})
 assert.equal(r.cargoKg(v,key),3)
}
const o=open(a,'swift')
const plate=v.kit.find(i=>i.k==='plate')
Object.assign(plate,{loc:'hand',by:1})
send('tractor',{key:'stow:swift'})
assert.equal(plate.loc,'cargo')
assert.equal(r.cargoKg(v,'swift'),93)
p.bag.parts=9
send('search',{source:o.id})
send('store',{source:o.id,item:'parts',version:o.version,stack:true})
assert.equal(r.cargoKg(v,'swift'),105)
assert.equal(p.bag.parts,5)
v.swift.running=true
assert(!a.get().loot.options.some(o=>o.bay==='swift'))
v.swift.running=false
assert.equal(r.fuelFactor(v,'swift'),1.15)
v.trailer.attached=false
const fuel=r.fuelFactor(v,'tractor')
v.trailer.attached=true
assert(r.fuelFactor(v,'tractor')>fuel)
v.swift.x+=200
assert(!a.get().loot.options.some(o=>o.bay==='swift'))
a=field(a.save())
assert.equal(r.cargoKg(a.v,'swift'),105)
const next=open(a,'swift')
assert.equal(a.get().loot.stock.parts,5)
a.send('tractor',{key:'unload:'+plate.id})
assert.equal(r.hand(a.v,a.p).id,plate.id)
assert.equal(r.cargoKg(a.v,'swift'),15)
console.log('Three bays, stale writes, stacking, mass limits, fittings, towing, access and reload passed')
