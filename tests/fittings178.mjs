import assert from 'node:assert/strict'
import '../public/workshop172.js'
const r=fieldScene172.tractor
let v=r.create(),p={id:1,...r.source},peer={id:2,...r.rack},crew=[p,peer]
const act=(key,who=p)=>r.use(v,who,key,crew,()=>true)
const move=q=>Object.assign(p,q)
const lift=k=>{move(r.rack);const item=v.kit.find(a=>a.k===k&&a.loc==='rack');act('lift:'+item.id);assert.equal(r.hand(v,p),item);return item.id}
const place=(id,l,x,y,rot=0)=>act(['place',id,l,x,y,rot].join(':'))
act('hoseWater');assert.equal(v.line,1)
act('connectWater');assert.equal(v.line,1)
move({x:463,y:508});act('connectWater');assert.equal(v.line,'tap')
r.tick(v,3);assert.equal(v.water,60)
act('reelWater');r.tick(v,10);assert.equal(v.water,60)
act('canteenWater');assert.equal(p.canteen,5);assert.equal(v.water,55)
const drum=lift('drum')
act('lift:'+drum,peer);assert(!r.hand(v,peer))
move(r.tap(v));act('drawWater');assert.equal(v.water,15);assert.equal(v.kit[drum].litres,40)
act('setDown');act('lift:'+drum);act('pourWater');assert.equal(v.water,55);act('storeKit')
const tank=lift('tank');move({x:550,y:510})
place(tank,'inside',-68,-14);assert(r.hand(v,p))
place(tank,'inside',11,13);assert.equal(r.capacity(v),720)
v.line='tap';r.tick(v,100);assert.equal(v.line,null);assert.equal(v.water,720);assert.equal(v.supply,1675)
act('lift:'+tank);assert(!r.hand(v,p))
const bed=lift('double');move({x:550,y:510})
for(const x of [-68,11,500]){place(bed,'inside',x,0);assert(r.hand(v,p))}
place(bed,'inside',80,0);assert(!r.hand(v,p))
const plate=lift('plate');move({x:870,y:510});place(plate,'cab',51,38)
assert.equal(r.burden(v),1)
assert.equal(r.hit(v,{x:921,y:550,a:-Math.PI/2},200,100).label,'ARMOUR')
const second=lift('plate');move({x:550,y:510});place(second,'side',51,36)
assert.equal(r.burden(v),2);v.trailer.attached=false;assert.equal(r.burden(v),1)
v.running=true;v.seats[0]=1
const before=v.fuel
const travelled=r.drive(v,p,[0,-1],crew,[],-1)
assert(Math.abs(before-v.fuel-travelled*1.03/1200)<1e-8)
v=r.create(JSON.parse(JSON.stringify(r.save(v))))
assert.equal(v.water,720);assert.equal(v.kit[bed].loc,'inside')
for(const k of Object.keys(r.catalog)){
 const a=r.create()
 const valid=Object.keys(r.bounds).some(loc=>(r.mounts(k,loc).length?r.mounts(k,loc):[{x:20,y:0}]).some(pos=>r.valid(a,{...pos,k,loc,rot:0})))
 assert(valid,k)
}
console.log('All equipment, water, armour and persistence checks passed')
globalThis.activeMarket141=fieldScene172
const {room}=await import('../public/room127.js')
const world=room()
let snap
const gm=world.join(()=>{},true),pl=world.join(s=>snap=s,false,'test')
const warp=(x,y)=>gm.receive({cmd:'desk',op:'move',n:1,x,y})
const use=key=>pl.receive({cmd:'tractor',key,epoch:snap.epoch})
warp(886,713);use('hoseWater');assert.equal(snap.tractor.line,1)
warp(465,510);use('connectWater');assert.equal(snap.tractor.line,'tap')
await new Promise(resolve=>setTimeout(resolve,150))
world.broadcast();assert(snap.tractor.water>=2);use('reelWater')
warp(765,720);use('lift:0');assert.equal(snap.tractor.kit[0].by,1)
warp(550,510);use('place:0:inside:-25:-13:0:-1');assert.equal(snap.tractor.kit[0].loc,'inside')
console.log('Room interaction checks passed')
