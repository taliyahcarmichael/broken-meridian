const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const src=fs.readFileSync(__dirname+'/../public/_worker.js','utf8')
const art=fs.readFileSync(__dirname+'/../public/pixel84.js','utf8')
const code=src.slice(src.indexOf('const hardCover86='),src.indexOf('function sight(s,a,b)'))
const blocked=vm.runInNewContext(code+'\nyardBlocked86')
const scene={terrain:[{tool:28,seed:-8401}]}
const p=(x,y)=>({x:x/9.6,y:y/6.4})
for(const [x,y,v] of JSON.parse(art.split('for(const args of ')[1].split(')box(')[0])){
 const a=p(x-4,y+20),b=p(x+(v?46:112)+4,y+20)
 assert(blocked(scene,a,b)&&blocked(scene,b,a))
 assert(!blocked({},a,b))
}
assert(blocked(scene,p(43,564),p(43,583)))
assert(!blocked(scene,p(73,564),p(73,583)))
assert(!blocked(scene,p(300,312),p(660,312)))
console.log('Yard walls, containers and clear lanes passed')
