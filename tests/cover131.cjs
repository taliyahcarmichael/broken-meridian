const fs=require('node:fs'),assert=require('node:assert/strict')
const host=fs.readFileSync('public/room127.js','utf8').split('export {')[0]
const {ray,step,blocks,sees}=Function(host+';return {ray,step,blocks,sees}')()
const src=fs.readFileSync('public/client127.js','utf8')
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
const field=Function('var he=[];'+part('function Gn(','function ke(')+part('function ke(','var Wr=')+part('var Wn=Math.PI*2,Hi=2048','function mp(')+';return {he,ke,Oa}')()
for(const [x,y] of [[759,143],[787,188],[688,468],[682,271],[525,341],[650,388]]){
 for(const set of [blocks,field.he])assert.equal(set.find(b=>b[0]===x&&b[1]===y)[4],6)
}
for(const cast of [ray,field.ke]){
 assert.equal(cast(780,120,Math.PI/2,110,true),110)
 assert.equal(cast(780,120,Math.PI/2,110,false),23)
 assert.equal(cast(600,212,Math.PI,100,true),72)
 assert.equal(cast(750,120,Math.PI,100,true),14)
}
const actor={x:780,y:120,vx:0,vy:0,a:Math.PI/2,nv:true}
assert.ok(sees(actor,{x:780,y:230},[],[]))
assert.ok(!sees(actor,{x:780,y:230,prone:true},[],[]))
for(let n=0;n<120;n++)step(actor,0,1,88)
assert.ok(actor.y<143)
const view=field.Oa(600,212,250,2048,true)
assert.ok(Math.abs(view.ends[1024]-114)<.1)
assert.ok(Math.abs(view[1024]-72)<.1)
console.log('Cover, collision, posture, shelf face and ray parity passed')
