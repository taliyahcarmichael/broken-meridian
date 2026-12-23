const assert=require('node:assert/strict'),fs=require('node:fs')
require('../public/workshop172.js')
const r=fieldScene172.tractor
const v=r.create(),p={id:0,x:1953,y:521,energy:60,bag:{outer3:1}}
const use=key=>r.use(v,p,key,[p],()=>true)
use('wear:outer:3')
assert.equal(p.outfit.outer,3)
r.simulate(v,16,{temp:20,air:'toxic'},[p])
assert.equal(p.radRate,2)
assert.equal(p.dose,6.4)
assert.ok(p.conditions.air)
use('wear:outer:0')
r.simulate(v,16,{temp:20},[p])
assert.equal(p.dose,38.4)
assert.equal(p.bag.outer3,1)
const client=fs.readFileSync('public/client127.js','utf8')
let count=0
const O={sampleRate:48000,state:'running',createBuffer:()=>({getChannelData:()=>new Float32Array(768)}),
 createBufferSource:()=>({connect(){},start(){count++}})}
const sample=Function('O','F','T','truck173','document','let motor179={last:Infinity};'+client.slice(client.indexOf('function ambience179'),client.indexOf(' if(time-audio.last'))+'}return ambience179')(O,{},p,v,{})
function clicks(rate){
 count=0;p.radRate=rate
 for(let i=0;i<5000;i+=10)sample(i,false)
 sample(5000,true)
 return count
}
assert.equal(clicks(2),0)
p.bag.geiger=1
assert.equal(clicks(0),0)
assert.ok(clicks(2)>clicks(.25)*3)
const cab=r.create({x:1280,y:780,a:.48})
cab.trailer=r.tanker(cab,0)
cab.running=true;cab.seats[0]=0
for(let j=0;j<240;j++)assert.ok(r.drive(cab,p,[0,1,88],[p],[],-1)>0)
assert.ok(Math.abs(cab.a-cab.trailer.a)<.3)
for(const mode of [42,88,148]){
 const truck=r.create()
 truck.running=true;truck.seats[0]=0
 for(let i=0;i<180;i++)r.drive(truck,p,[0,-1,mode],[p],[],-1)
 assert.equal(truck.speed,mode===42?26:mode===148?152:114)
}
console.log('Suit attenuation, independent air risk, Geiger cadence, reverse alignment and speeds passed')
