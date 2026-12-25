const g=require('./rooms'),assert=require('node:assert/strict'),r=g.registry(require(require('node:path').resolve(process.argv[2]||'registry.json')))
for(const type in g.types)for(let i=0;i<100;i++){
 const p=g.site(r,i,[1,.5,.75][i%3],'auto',type),base=JSON.stringify(p.props)
 const set=(clutter,wear)=>g.dress(r,p,{clutter,wear,history:['Abandoned','Occupied','Ransacked','Siege'][i%4]}).details
 assert.equal(set(0,0).length,0)
 const mid=set(50,50),full=set(100,100)
 const ids=new Set(full.map(a=>JSON.stringify(a)))
 assert(mid.length<full.length&&mid.every(a=>ids.has(JSON.stringify(a))))
 assert.deepEqual(set(50,50),mid)
 assert.equal(base,JSON.stringify(p.props))
 for(const a of full){
  const [x,y,w,h]=a.rect
  assert(r.ids.has(a.id))
  assert(![p.drive,p.road,...p.walls,...p.openings].some(b=>g.hits(a.rect,b)))
  if(a.slot){
   const t=p.rooms.flatMap(r=>r.props).find(t=>t.slot===a.slot)
   assert(x>=t.x&&y>=t.y&&x+w<=t.x+t.w&&y+h<=t.y+t.h)
  }else if(a.layer!=='under')assert(!p.props.some(b=>g.hits(a.rect,b)))
 }
}
console.log('400 dressed sites passed')
