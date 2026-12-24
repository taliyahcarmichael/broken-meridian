const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync('public/room127.js','utf8').split('export {')[0]
const {worldLoot,trauma}=Function(src+';return {worldLoot,trauma}')()
const loot=worldLoot()
const unit=id=>({id,x:640,y:448,search:-1,bag:{},loaded:[0],slot:0,carrying:-1,rider:-1,health:4})
const p=unit(1),q=unit(2)
const options=()=>loot.snapshot(p,[],()=>true).options
assert(!options().some(o=>o.kind==='ground'),'21 units is beyond arm’s reach')
p.x=q.x=642
const pouch=options().find(o=>o.kind==='ground')
assert.ok(pouch.preview.some(i=>i.key==='med'))
const cmd={cmd:'quick',item:'med',source:pouch.id,version:pouch.version}
const take=(who=p,data={},see=true)=>loot.transfer(who,{...cmd,...data},[],()=>see)
take(p,{},false);take(p,{item:'all'});take({...p,x:980})
assert.deepEqual(p.bag,{})
take();assert.equal(p.bag.med,1)
take(q,{item:'helmet'});assert.deepEqual(q.bag,{})
assert.equal(p.search,-1)
p.x=705;p.y=455
const crate=options().find(o=>o.kind==='crate')
assert.equal(crate.preview,undefined)
take(p,{source:crate.id,item:'food',version:crate.version})
assert.equal(p.bag.food,undefined)
const medic=unit(3),ally=unit(4)
ally.health=0
trauma(new Map()).act({p:medic},ally,'carry',-1,100,()=>true)
assert.equal(medic.action.duration,680)
assert.equal(ally.rider,medic.id)
console.log('Pickup range, visibility, stock version, container privacy and lift passed')
