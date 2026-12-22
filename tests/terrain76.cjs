const assert=require('node:assert/strict')
const vm=require('node:vm')
const rules={window:{}}
vm.runInNewContext(require('node:fs').readFileSync(__dirname+'/../public/rules76.js','utf8'),rules)
const {hex76,trace76,distance76,evaluate76,window:{tactical76}}=rules
const run=(ids,opt={sight:true})=>evaluate76(ids.map((id,i)=>({...hex76(i,0),id,type:tactical76.types[id]})),opt)
assert.equal(run([4,4,4,4]).at,-1)
assert.equal(run([4,4,4,4,4]).at,3)
assert.equal(run([0,5,0]).at,1)
assert.equal(run([0,4],{sight:true,face:3,cover:2}).at,1)
assert.equal(run([0,4],{sight:true,face:0,cover:2}).at,-1)
assert.equal(run([0,7],{prone:true}).at,1)
assert.equal(run([0,7],{}).costs[1],2)
for(let i=-35;i<=35;i++)for(let j=-35;j<=35;j++){
 const a=hex76(0,0),b=hex76(i,j),path=trace76(a,b,false)
 assert.equal(path.length,distance76(a,b)+1)
 const key=c=>c.col+','+c.row
 assert.deepEqual(trace76(a,b,true).map(key).sort(),trace76(b,a,true).map(key).sort())
}
const field=i=>({...hex76(i,0),id:0,type:tactical76.types[0]})
const ridge=[field(0),{...field(1),high:true},field(2)]
assert.equal(evaluate76(ridge,{sight:true}).at,1)
assert.equal(evaluate76(ridge,{}).costs[2],3)
assert.equal(evaluate76([{...field(0),smoke:true},field(1)],{sight:true}).at,0)
assert.match(run([4,0,0],{pack:true}).lines[1],/Mobility -3/)
assert.match(run([0,4],{sight:true,cover:1,face:3}).lines[2],/Partial/)
