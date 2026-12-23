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
const use=key=>r.use(v,a,key,[a],()=>true)
const tick=(dt,air='toxic',radiation='clear')=>r.simulate(v,dt,{day:true,temp:20,air,radiation},[a])
a.bag={face1:1,cartridge:2}
use('wear:face:1')
assert.equal(a.filterLife,120)
assert.equal(a.bag.cartridge,1)
tick(60,'clear')
assert.equal(a.filterLife,120)
tick(40)
assert.equal(a.filterLife,80)
use('wear:face:0');tick(2);use('wear:face:1')
assert.equal(a.filterLife,80)
tick(82)
assert.equal(a.filterLife,0)
assert.equal(a.inhaled,2)
tick(13)
assert.ok(a.conditions.air)
use('wear:filter:1')
assert.equal(a.filterLife,120)
assert.ok(!a.bag.cartridge)
tick(45,'toxic','fallout')
assert.equal(a.dose,45)
assert.equal(a.filterLife,75)
assert.ok(a.energy<=40)
assert.equal(r.radiationAt('local',r.hotspot),2)
assert.equal(r.radiationAt('local',a),0)
b.bag={geiger:1,radmed:2};b.npc=false
const run=cmd=>{
 care.act(seats.get(1),a,cmd,-1,0,()=>true)
 assert.equal(b.action.name,cmd)
 care.finish(b,b.action,()=>true);b.action=null
}
const orig=Math.random
try{
 Math.random=()=>0
 run('exam');assert.equal(b.exam.rad,45)
 run('purge');assert.equal(a.dose,15)
 tick(10,'clear','fallout');assert.equal(a.dose,25)
 Math.random=()=>.99
 run('purge');assert.equal(a.dose,0)
 assert.ok(!b.bag.radmed)
}finally{Math.random=orig}
assert.equal(worldLoot().list.find(o=>o.name==='Crew lockers').stock.face1,2)
console.log('Mask, cartridge exhaustion, detection and patient treatment passed')
// Map-size substitutions once corrupted the base64 of the holstered frames.
const client=fs.readFileSync('public/client127.js','utf8')
const atlas=JSON.parse(client.split('const poses175=')[1].split(',art175=')[0])
const data=atlas.src.split(',')[1]
assert.equal(Buffer.from(data,'base64').toString('base64')===data,true)
