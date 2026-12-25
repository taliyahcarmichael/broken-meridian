const g=require('./rooms.js'),assert=require('node:assert/strict'),reg=g.registry(require(require('node:path').resolve(process.argv[2]||'registry.json')))
for(const name of ['highway-stop','workshop172']){
 if(require('fs').existsSync(__dirname+'/../public/'+name+'.js'))require('../public/'+name+'.js');else globalThis.fieldScene172={props:require('./'+name+'.json')}
 for(const p of fieldScene172.props)assert(reg.lookup(p[4]),p[4])
}
let retries=0
for(let i=0;i<1000;i++){
 const d=[.5,.75,1][i%3],p=g.build(reg,i,d)
 assert(g.validate(p));if(i!==p.seed)retries++
 if(i<10)assert.deepEqual(p,g.build(reg,i,d))
 for(const [j,a] of p.props.entries()){
   assert(![...p.walls,...p.openings,...p.props.slice(0,j)].some(b=>g.hits(a,b)))
   assert(reg.lookup(a[4]))
 }
 for(const r of p.rooms)assert.deepEqual(r.props.map(a=>a.role),g.recipes[r.name].slice(1,1+r.props.length))
}
const styles=['linear','cross','offset']
for(const style of styles){
 const sizes=new Set(),entries=new Set()
 for(let i=0;i<500;i++){
  const p=g.build(reg,i,1,style)
  assert(g.validate(p));assert.equal(p.shape,style)
  assert.equal(p.exits.length,{linear:2,cross:4,offset:3}[style])
  for(const e of p.exits)assert(!p.walls.some(w=>g.hits(w,e.rect)))
  for(const r of p.rooms){
   sizes.add(r.w+'x'+r.h)
   for(const a of r.props)assert(a.x>=r.x+8&&a.y>=r.y+8&&a.x+a.w<=r.x+r.w-8&&a.y+a.h<=r.y+r.h-8)
  }
  entries.add(p.entrance)
  if(i<10){
   const sparse=g.build(reg,i,.5,style)
   assert.deepEqual(sparse.walls,p.walls)
   for(const obstruction of [[0,240,p.width,8],...p.openings,...p.exits.map(e=>e.rect)]){
    p.walls.push(obstruction);assert(!g.validate(p));p.walls.pop()
   }
  }
 }
 console.log(style,sizes.size,'sizes',entries.size,'entrance sides')
}
console.log('2500 layouts passed')
