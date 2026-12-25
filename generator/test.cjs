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
const p=g.build(reg,32);p.walls.push([0,240,576,8]);assert(!g.validate(p))
console.log('1000 seeds passed, regenerated',retries)
