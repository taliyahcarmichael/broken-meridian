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
const light=sprint(),drain=60-a.energy
a.bag.parts=5;a.energy=60
assert.ok(sprint()<light)
assert.ok(60-a.energy>drain)
a.bag.parts=12;a.energy=60
assert.ok(r.loadout(v,a).over)
move(a,[1,0,88],-1);assert.ok(a.energy<60)
const drum=v.kit.find(i=>i.k==='drum')
Object.assign(drum,{loc:'hand',by:0,litres:40})
assert.ok(r.loadout(v,a).kg>90)
drum.loc='rack'
a.bag={scope:1,thermometer:1,medbag:1,splint:1,med:1}
const orig=Math.random
b.x=a.x+20
const run=cmd=>{
 const s=seats.get(0)
 care.act(s,b,cmd,-1,0,()=>true)
 assert.equal(a.action.name,cmd)
 care.finish(a,a.action,()=>true);a.action=null
}
try{
 care.hit(b,2,false,'Leg')
 Math.random=()=>0
 run('exam')
 assert.equal(a.exam.fracture,null)
 assert.ok(a.exam.pulse.endsWith('bpm'))
 care.exposure(b,301)
 assert.equal(b.illness,'Wound infection')
 Math.random=()=>.99
 run('exam')
 assert.match(a.exam.roll,/d12/)
 assert.equal(a.exam.fracture,'Leg · Fracture')
 assert.equal(a.exam.infection,'Wound infection')
 run('splint');assert.ok(b.splinted&&!a.bag.splint)
 run('dress');assert.ok(!b.illness&&!a.bag.med)
 b.x+=100
 care.act(seats.get(0),b,'exam',-1,0,()=>true);assert.ok(!a.action)
 const bench=worldLoot().list.find(t=>t.name==='First aid bench')
 assert.equal(bench.stock.scope,1)
}finally{Math.random=orig}
console.log('Encumbrance, fatigue, NPC exams, skill rolls, infection, splints and treatment passed')
