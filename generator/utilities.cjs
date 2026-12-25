const g=require('./rooms'),u=require('./utilities'),assert=require('node:assert/strict'),r=g.registry(require(require('node:path').resolve(process.argv[2]||'registry.json')))
for(const type of Object.keys(g.types))for(let seed=0;seed<100;seed++){
 const p=g.dress(r,g.site(r,seed,1,'auto',type,2),{wear:100,clutter:100})
 const s=u.install(p)
 assert(!p.details.some(a=>g.hits(a.rect,s.generator)))
 const restored=u.install(g.dress(r,p,{wear:0,clutter:0}),s)
 assert.deepEqual(restored.generator,s.generator)
 p.utilities=s
 if(seed<2)for(const light of s.lights)assert(u.polygon(light,s.obstacles).every(pt=>pt.every(Number.isFinite)))
 assert(!p.props.some(a=>g.hits(a,s.generator)))
 assert(g.validate({...p,props:[...p.props,s.generator]}))
 const c=s.circuits[0],[x,y]=c.window
 assert(u.distance(x-12,y+24,0,32,s.obstacles)===32)
 u.act(p,'shutter',0);assert.equal(u.distance(x-12,y+24,0,32,s.obstacles),12)
 const [dx,dy]=s.doors[0].rect
 assert.equal(u.distance(dx-12,dy+24,0,32,s.obstacles),12)
 u.act(p,'door',0);assert.equal(u.distance(dx-12,dy+24,0,32,s.obstacles),32)
 u.act(p,'time','Night');u.act(p,'breaker');assert.equal(s.lights.length,0)
 u.act(p,'breaker');u.act(p,'hall');assert.equal(s.lights.length,p.rooms.length)
 u.act(p,'on',0);assert.equal(s.lights.length,p.rooms.length-1)
 for(let i=0;i<6;i++)u.act(p,'hour')
 assert(!s.running&&!s.fuel&&!s.lights.length)
 u.act(p,'engine');assert(!s.running);u.act(p,'fill');u.act(p,'engine');assert(u.powered(s))
 assert.deepEqual(u.install(p,JSON.parse(JSON.stringify(s))),s)
}
console.log('400 utility plans passed')
