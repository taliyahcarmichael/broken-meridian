const assert=require('node:assert/strict')
require('../public/workshop172.js')
const r=fieldScene172.tractor,v=r.create(),p={id:1,deck:1,...r.transform(v.trailer,0,0)}
const act=key=>r.use(v,p,key,[p],()=>true)
for(const k of ['kitchen','shower','boiler','gas','drum','filter','solar','cell']){
 const a=v.kit.find(a=>a.k===k)
 Object.assign(a,{loc:k==='solar'?'roof':'inside',x:0,y:0})
}
const ports=r.terminals(v,a=>a)
assert.equal(ports.length,14)
for(const a of ports)for(const b of ports)if(a!==b)assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>11.99)
const get=(k,type)=>ports.find(a=>a.k===k&&a.type===type)
const sink=get('kitchen','water'),drum=get('drum','water')
assert.equal(r.connection(v,sink,get('boiler','power')),undefined)
assert.equal(r.connection(v,sink,get('shower','water')),undefined)
assert.equal(act(r.connection(v,sink,drum)),'Water connected')
assert.equal(v.kit[sink.id].source,drum.id)
assert.equal(act(r.connection(v,drum,{...sink,source:drum.id})),'Water disconnected')
assert.equal(v.kit[sink.id].source,null)
assert.equal(act('pipe:'+sink.id+':'+get('gas','gas').id),'Invalid source')
for(const [type,k,field] of [['hot','boiler','hot'],['gas','gas','gas']]){
 act(r.connection(v,get('kitchen',type),get(k,type)))
 assert.equal(v.kit[sink.id][field],false)
}
console.log('Socket spacing, compatibility and manual plumbing passed')
