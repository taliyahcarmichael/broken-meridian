const fs=require('node:fs')
const assert=require('node:assert/strict')
require('../public/workshop172.js')
const r=fieldScene172.tractor
let v=r.create()
const shot=(row,opts={})=>r.hit(v,{x:1000,y:449,a:Math.PI},300,130,null,{hits:1,base:2,die:n=>n===10?row:n,...opts}).label
assert.equal(shot(2,{hits:0}),'MISS')
assert.ok(!v.damage199)
assert.match(shot(2,{mod:3,hits:6}),/ARMOUR/)
assert.equal(v.damage199.tractor.rel,5)
v.fuel=280
shot(1)
assert.equal(v.fuel,150)
assert.equal(r.capacity199(r.create(r.save(v)),'tractor'),150)
v.running=true
shot(3,{hits:5})
assert.equal(v.running,false)
assert.ok(r.disabled(v,'tractor'))
v=r.create()
shot(2,{die:n=>n===10?2:1})
assert.equal(v.damage199.tractor.front,0)
assert.equal(v.damage199.tractor.rel,4)
const box={stock:{ak:10,parts:1},arms:{},version:0}
shot(4,{box,base:1})
assert.equal(box.stock.ak,5)
shot(5,{box,base:5})
assert.equal(box.stock.parts,undefined)
v.seats=[1,2]
const crew={people:[{id:1,health:4},{id:2,health:4}],check:(t,b)=>{t.bail=b},wound:(t,n)=>{t.health-=n}}
shot(7,crew)
assert.deepEqual(crew.people.map(p=>p.health),[4,2])
assert.ok(crew.people.every(p=>p.bail))
shot(6,crew)
assert.equal(crew.people[0].health,2)
const html=require('node:fs').readFileSync('public/chart.html','utf8')
const travel=Function(html.slice(html.indexOf('const profiles199'),html.indexOf('const defaults={party'))+';return travel199')()
const plan={vehicle:2,road:60,rough:10,burn:4}
assert.deepEqual(travel(plan,60,1,false,0),{speed:60,used:24,shifts:1,nights:0})
assert.equal(travel(plan,60,1,false,3).shifts,2)
plan.vehicle=3
assert.deepEqual(travel(plan,10,2,true,0),{speed:2.5,used:16,shifts:4,nights:1})
assert.equal(travel({...plan,alcohol:1,overload:1},10,2,true,0).used,64)
console.log('Armour, crew, gear, fuel leaks and route costs passed')
v=r.create()
const side={x:921,y:550,a:-Math.PI/2}
Object.assign(v.kit.find(a=>a.k==='plate'),{loc:'cab',x:51,y:38})
assert.match(r.hit(v,side,200,100,null,{hits:1,base:2,die:()=>5}).label,/PLATE/)
assert.equal(v.damage199.tractor.rel,5)
r.hit(v,side,200,100,null,{hits:2,base:2,die:n=>n===10?3:1})
assert.equal(v.kit.find(a=>a.loc==='cab').intact199,false)
const tech={id:77,health:4,...r.hatch(v,'tractor'),bag:{parts:2}}
for(let i=0;i<2;i++){assert.match(r.use(v,tech,"service199:tractor",[tech]),/booked/);r.shift200(v,[tech],()=>({INT:"B"}),()=>7,()=>{})}
assert.equal(v.damage199.tractor.rel,5)
assert.equal(v.kit.find(a=>a.loc==='cab').intact199,true)
assert.equal(tech.bag.parts,2)
const t=v.trailer
v.water=590
r.hit(v,{x:t.x,y:t.y+100,a:-Math.PI/2},150,100,null,{hits:1,die:()=>1})
assert.equal(v.water,300)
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
const a=field()
Object.assign(a.p,{x:990,y:449,a:Math.PI,slot:0,ammo:30,holstered:false})
const random=Math.random
try{
 Math.random=()=>.85
 a.send('fire',{a:Math.PI,distance:120})
 assert.equal(a.v.damage199.tractor.rel,2)
}finally{Math.random=random}
console.log('Physical plates, repair, tanker leaks and server shot passed')
