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
