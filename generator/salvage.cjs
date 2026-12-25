const assert=require('node:assert/strict'),s=require('./salvage'),g=require('./rooms'),reg=g.registry(require(require('node:path').resolve(process.argv[2]||'registry.json')))
let tested=0
for(const type of Object.keys(g.types))for(let seed=0;seed<30;seed++){
 const p=g.site(reg,seed,1,'auto',type)
 for(const level of ['Scarce','Standard','Abundant']){
  const a=s.open(p,level)
  assert(a.entries.length);assert.equal(new Set(a.entries.map(e=>e.id)).size,a.entries.length)
  const before=JSON.stringify(p.loot)
  for(const e of a.entries){
   const list=Object.entries(e.items)
   if(list.length)assert(!a.take(e.id,list[0][0]))
   a.search(e.id)
   for(const [k,n] of list){
    assert(s.labels[k]);assert(!a.take(e.id,k,n+1));assert(a.take(e.id,k,n));assert(!a.take(e.id,k))
    tested++
   }
  }
  const b=s.open(p,level,JSON.parse(JSON.stringify(a.state)))
  assert.deepEqual(a.bag,b.bag)
  assert(b.entries.every(e=>b.state[e.id].searched&&!Object.keys(e.items).length))
  assert(p.loot.every(row=>!Object.keys(row[6]).length))
  s.open(p,level);assert.equal(JSON.stringify(p.loot),before)
 }
}
console.log('360 inventories passed;',tested,'withdrawals verified')
