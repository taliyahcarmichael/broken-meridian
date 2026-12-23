const assert=require('node:assert/strict'),fs=require('fs')
const market=Function(fs.readFileSync('public/market141.js','utf8')+';return globalThis.market141')()
const {room,worldLoot,blocks,obstructs137,applyDoors}=Function('globalThis',fs.readFileSync('public/room127.js','utf8').split('export {')[0]+';return {room,worldLoot,blocks,obstructs137,applyDoors}')({activeMarket141:market})
let raw, d
const storage={read:()=>raw,write:v=>raw=v}
const w=room(storage),g=w.join(v=>d=v,true)
for(let id=1;id<5;id++)w.join(()=>{},false,'user'+id)
assert.equal(d.desk.units.length,5)
const desk=msg=>g.receive({cmd:'desk',epoch:d.epoch,...msg})
for(const u of d.desk.units)assert.ok(!blocks.some(b=>obstructs137(b,u.x,u.y,190)))
const loot=worldLoot()
function walk(){
 const seen=new Set(),queue=[[145,468]],found=new Set()
 for(const [x,y] of queue){
  let k=y*1280+x
  if(seen.has(k)||x<24||x>1256||y<24||y>872)continue
  seen.add(k)
  if(blocks.some(b=>obstructs137(b,x,y,190)))continue
  const p={x,y,search:-1}
  for(let o of loot.snapshot(p,[],()=>true).options)found.add(o.name)
  queue.push([x+6,y],[x-6,y],[x,y+6],[x,y-6])
 }
 return found
}
const shut=walk()
assert.ok(shut.has('Canned meat')&&!shut.has('Dispensary'))
applyDoors(3)
const open=walk()
assert.deepEqual(loot.list.filter(l=>!open.has(l.name)).map(o=>o.name),[])
applyDoors(0)
desk({op:'move',n:0,x:184,y:128})
desk({op:'select',n:0})
const source=loot.list.find(o=>o.name==='Preserves').id
for(const cmd of ['search','take'])g.receive({cmd,epoch:d.epoch,item:'all',source,version:0})
g.leave()
assert.equal(JSON.parse(raw).list[source].stock.food,undefined)
let next
room(storage).join(f=>next=f,true)
assert.equal(next.players.find(u=>u.id===0).bag.food,2)
console.log('Market Row: five clear spawns, locked pharmacy, alley, '+open.size+' searchable sites, loot and persistence passed')
