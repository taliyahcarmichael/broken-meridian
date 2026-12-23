// Replay a quarter second of pending inputs against delayed server snapshots.
const assert=require('node:assert/strict')
require('../public/workshop172.js')
const {tractor:rig,walls,props}=fieldScene172
const blocks=[...walls,...props]
const src=require('node:fs').readFileSync('public/client127.js','utf8')
const client=new Function('rig173','he','let truck173;'+src.slice(src.indexOf('let crew195='),src.indexOf('function Hn('))+
 ';return (f,p,steps)=>{truck173=restore195(f,p);for(const u of steps)predict195(p,u,-1);return truck173}')(rig,blocks)
const truck=rig.create(),driver={id:1},passenger={id:2}
truck.running=true
truck.seats=[1,2]
const crew=[driver,passenger]
for(const input of [[0,-1],[1,-1],[0,0],[-1,1],[0,1],[0,0]]){
 const frame=structuredClone({tractor:truck,players:crew}),before=structuredClone(frame)
 const steps=Array.from({length:30},(_,i)=>[...input,88,i+1])
 const predicted=client(frame,{...driver},steps)
 assert.deepEqual(frame,before)
 for(const u of steps){
  rig.drive(truck,driver,u,crew,blocks,-1)
  const speed=truck.speed
  rig.drive(truck,passenger,[0,0,88],crew,blocks,-1)
  assert.equal(truck.speed,speed)
 }
 assert.deepEqual(predicted,truck)
}
console.log('Prediction matched server driving, turns, braking and reverse with passenger')
