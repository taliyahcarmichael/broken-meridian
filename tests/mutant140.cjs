const assert=require('node:assert/strict'),fs=require('fs')
for(const dodge of [true,false]){
 let now=1000,d
 const {room}=Function('performance','Math',fs.readFileSync('public/room127.js','utf8').split('export {')[0]+';return {room}')({now:()=>now},Object.assign(Object.create(Math),{random:()=>.85}))
 const world=room(),seat=world.join(f=>d=f,true)
 const desk=m=>seat.receive({cmd:'desk',epoch:d.epoch,...m})
 desk({op:'place',type:'Cinderback',x:580,y:448,side:'Enemy',mode:'Hostile'})
 const beast=()=>d.desk.units.find(t=>t.type==='Cinderback')
 assert.equal(beast().ammo,0)
 for(let i=0;i<20&&!beast().action;i++){now+=55;world.broadcast()}
 assert.ok(beast().x>580)
 assert.equal(beast().action?.name,'claw')
 if(dodge)desk({op:'move',n:0,x:720,y:448})
 now+=380;world.broadcast()
 assert.equal(d.desk.units[0].health===4,dodge)
 now+=400;world.broadcast();assert.ok(!beast().action)
}
console.log('Passed Cinderback pursuit, claw wind-up, damage, dodge and recovery')
