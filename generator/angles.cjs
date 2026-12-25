const g=require('./rooms'),assert=require('node:assert/strict'),reg=g.registry(require(require('node:path').resolve(process.argv[2]||'registry.json')))
for(const motion of [0,.45,1,1.5]){
 let rotated=0
 for(const type in g.types)for(let seed=0;seed<30;seed++){
  const p=g.dress(reg,g.site(reg,seed,1,'auto',type,1,motion),{clutter:100,wear:100})
  const props=p.rooms.flatMap(room=>room.props)
  for(const a of [...props,...p.outside,...p.details]){
   const b=a.rect||[a.x,a.y,a.w,a.h],asset=reg.ids.get(a.id)
   if(!motion||['sink','counter','wc','locker','Pump'].includes(a.role))assert.equal(Math.abs(a.angle),0)
   if(a.angle)rotated++
   assert.deepEqual(g.bounds(asset,a.angle),b.slice(2))
   const [w,h]=asset.rect.slice(2)
   assert(g.contains(b,a.angle,b[0]+b[2]/2,b[1]+b[3]/2,w,h))
   if(a.slot&&a.layer==='surface'){
    const t=props.find(o=>o.slot===a.slot)
    for(const x of [b[0],b[0]+b[2]])for(const y of [b[1],b[1]+b[3]])assert(g.contains([t.x,t.y,t.w,t.h],t.angle,x,y,...reg.ids.get(t.id).rect.slice(2)))
   }
  }
  for(const [i,b] of p.props.entries())assert(![...p.walls,...p.props.slice(i+1),p.road,p.drive].some(t=>g.hits(b,t)))
 }
 console.log(motion,rotated)
 if(motion)assert(rotated>0)
}
