const assert=require('node:assert/strict'),fs=require('node:fs')
require('../public/workshop172.js')
globalThis.activeMarket141=fieldScene172
const r=fieldScene172.tractor
const {soldier,trauma,move,v,worldLoot}=Function(fs.readFileSync('public/room127.js','utf8').split('export {')[0]+';truck173=rig173.create();return {soldier,trauma,move,v:truck173,worldLoot}')()
const a=soldier(0),b=soldier(1)
Object.assign(a,{x:1430,y:540,strDie:6})
Object.assign(b,{x:1450,y:540,npc:true})
const seats=new Map([[0,{p:a,key:'one',grades:{STR:'D',EMP:'A','Medical Aid':'B'}}],[1,{p:b,key:'two'}]])
const care=trauma(seats)
const sprint=()=>{a.vx=0;a.energy=60;let d=0;for(let i=0;i<60;i++)d+=move(a,[1,0,148],-1);return d}
const tick=(dt,air='clear')=>r.simulate(v,dt,{temp:20,day:true,air},[a])
const use=key=>r.use(v,a,key,[a],()=>true)
const kit=k=>v.kit.find(i=>i.k===k)
v.line='tap';r.tick(v,2);v.line=null
assert.equal(r.quality(v),'Contaminated')
Object.assign(a,r.tap(v))
assert.match(use('sipMain'),/Contaminated/)
assert.ok(a.conditions.water)
use('canteenWater');assert.ok(a.taint)
use('dumpWater');assert.equal(a.canteen,0);assert.equal(a.taint,0)
assert.equal(r.mix({taint:1},10,{},10),.5)
a.deck=1
for(const k of ['cell','water','clean','filter','fridge'])Object.assign(kit(k),{on:true,loc:'inside',source:-1})
tick(10);assert.equal(r.quality(v),'Contaminated')
for(const k of ['water','clean','filter','fridge'])use('wire:'+kit('cell').id+':'+kit(k).id)
tick(10);assert.equal(r.quality(v),'Clean')
a.bag.fresh=2;a.freshLife=10
tick(20,'toxic');assert.ok(a.airRisk>12);assert.equal(a.bag.fresh,2)
Object.assign(kit('clean'),{ventX:0,ventY:36})
Object.assign(kit('filter'),{ventX:24,ventY:36})
tick(30,'toxic');assert.ok(a.airRisk<12)
kit('fridge').on=false;tick(11);assert.equal(a.bag.spoiled,2)
a.deck=0;Object.assign(a,r.plume);tick(16,'local');assert.ok(a.conditions.air)
r.expose(a,'food')
const orig=Math.random
try{
 Math.random=()=>0
 care.exposure(a,50)
 assert.ok(Object.values(a.conditions).every(c=>c.active))
 care.exposure(a,1);assert.ok(a.energy<=25)
 Math.random=()=>.99
 a.bag.remedy=1
 for(const cmd of ['exam','treat']){
  care.act(seats.get(0),a,cmd,-1,0,()=>true)
  assert.equal(a.action.name,cmd)
  care.finish(a,a.action,()=>true);a.action=null
  if(cmd==='exam')assert.match(a.exam.infection,/Cistern fever/)
 }
 assert.ok(!a.bag.remedy&&!a.conditions.water)
 care.exposure(a,181);assert.deepEqual(a.conditions,{})
}finally{Math.random=orig}
assert.equal(worldLoot().list.find(t=>t.name==='Night shift provisions').stock.fresh,3)
console.log('Exposure, powered filtration, food storage, exams and recovery passed')
