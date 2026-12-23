import assert from 'node:assert/strict'
import '../public/workshop172.js'
globalThis.activeMarket141=fieldScene172
const {room}=await import('../public/room127.js')
const r=fieldScene172.tractor,world=room()
let snap,desk
const gm=world.join(d=>desk=d,true),pl=world.join(s=>snap=s,false,'test')
gm.receive({cmd:'desk',op:'move',n:1,x:811,y:144})
const player=()=>snap.players.find(o=>o.id===1)
const send=(cmd,extra)=>pl.receive({cmd,epoch:snap.epoch,...extra})
const wear=key=>send('tractor',{key:'wear:outer:'+key})
wear(2)
assert.ok(!player().outfit?.outer)
const locker=snap.loot.options.find(o=>o.name==='Crew lockers')
send('search',{source:locker.id})
assert.equal(snap.loot.stock.outer2,1)
send('take',{source:locker.id,item:'outer2',version:locker.version})
assert.equal(player().bag.outer2,1)
wear(2)
assert.ok(!player().bag.outer2)
assert.equal(player().outfit.outer,2)
gm.receive({cmd:'desk',op:'move',n:0,x:788,y:144})
assert.equal(desk.players.find(p=>p.id===1).outfit.outer,2)
wear(0)
assert.equal(player().bag.outer2,1)
wear(0)
assert.equal(player().bag.outer2,1)
const old=[{name:'Crew lockers',stock:{med:1}}]
r.seedGarments(old)
delete old[0].stock.outer2
r.seedGarments(old)
assert.equal(old[0].stock.outer2,undefined)
const p={id:1,bag:{parts:12},outfit:{outer:1}}
assert.equal(r.action(r.create(),p,'wear:outer:0'),'Pack full')
assert.equal(p.outfit.outer,1)
console.log('Locker, pack, equipped clothing, peer sync and save migration passed')
