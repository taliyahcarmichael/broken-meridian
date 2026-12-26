const assert=require('node:assert/strict'),fs=require('node:fs'),{performance}=require('node:perf_hooks')
const shared=fs.readFileSync('public/forest-stream.js','utf8')
const {forestPlan,makeForest}=Function(shared+';return {forestPlan,makeForest}')()
for(const tiles of [256,512,1024,2048]){
 const start=performance.now(),plan=forestPlan({seed:175,clutter:75,mapSize:tiles})
 const w=makeForest(plan),client=makeForest(JSON.parse(JSON.stringify(plan))),n=plan.width/512
 assert.equal(w.stats().geometry,0)
 assert.equal(w.stats().total,n*n)
 assert(JSON.stringify(plan).length<500)
 const first=JSON.stringify(w.chunk(0,0))
 for(let i=0;i<Math.min(160,n*n);i++)w.chunk(i%n,Math.floor(i/n))
 assert(w.stats().geometry<=96);assert.equal(JSON.stringify(w.chunk(0,0)),first)
 assert.equal(JSON.stringify(client.chunk(n-1,n-1)),JSON.stringify(w.chunk(n-1,n-1)))
 for(const [x,y] of w.crewStarts)assert.equal(w.nearby(x-12,y-12,x+12,y+12).length,0)
 assert.equal(w.chunk(-1,0),null);assert.equal(w.chunk(n,0),null)
 // Deterministic collision across a chunk boundary, both query directions.
 for(let cy=0;cy<n;cy+=Math.max(1,Math.floor(n/4))){
  const a=w.nearby(507,cy*512+5,517,cy*512+507)
  const b=client.nearby(507,cy*512+5,517,cy*512+507)
  assert.deepEqual(a,b)
 }
 console.log(tiles+'² tiles:',n*n,'chunks, recipe',JSON.stringify(plan).length+' B, bounded geometry',w.stats().geometry,'sample',Math.round(performance.now()-start)+' ms')
}
assert.throws(()=>forestPlan({seed:2,mapSize:4096,clutter:80}))
const plan=forestPlan({seed:156,clutter:85,mapSize:2048}),terrain=makeForest(plan)
const workerFile=process.argv[2]||require('node:path').join(require('node:os').tmpdir(),'meridian-forest-worker-'+process.pid+'.mjs')
if(!process.argv[2])require('node:child_process').execFileSync(process.execPath,['server/deploy.mjs',workerFile])
const worker=fs.readFileSync(workerFile,'utf8').split('// Bundled field runtime')[1]
if(!process.argv[2])fs.unlinkSync(workerFile)
const {createSite,fieldRoom194}=Function(worker+';return {createSite,fieldRoom194}')()
assert.deepEqual(createSite({type:'Forest',seed:156,clutter:85,mapSize:2048}),plan)
let raw,gm,player,report,now=1000
function boot(){
 const sim=fieldRoom194('gen-test',now,{generated:plan,flush:true,read:()=>raw,write:v=>raw=v,status:()=>''},[])
 const host=sim.join(d=>{if(d.desk)gm=d;if(d.placement)report=d},true,'referee',{id:'referee',name:'Referee'})
 const guest=sim.join(d=>player=d,false,'guest',{id:'guest',name:'Guest'})
 return {sim,host,guest}
}
let {sim,host,guest}=boot();sim.broadcast()
assert(gm.desk&&player.players)
const me=player.players.find(p=>p.id===player.id)
assert(Math.abs(me.x-plan.width/2)<200)
const tree=terrain.chunk(0,0).blocks.find(b=>b[0]>35&&b[1]>35)
assert(tree)
const place=(x,y)=>{report=null;host.receive({cmd:'desk',op:'place',type:'Lurker',x,y,mode:'Manual',side:'Enemy',epoch:gm.epoch});return report}
assert.match(place(tree[0]+tree[2]/2,tree[1]+tree[3]/2).report,/blocked/i)
const x=plan.width-200,y=terrain.road(x)
assert(place(x,y).placement.ok)
const actor=gm.desk.units.find(t=>t.type==='Lurker')
assert(actor&&actor.x===x)
sim.persist()
;({sim,host,guest}=boot());sim.broadcast()
assert(gm.desk.units.some(t=>t.id===actor.id&&t.x===x&&t.y===y))
console.log('GM and player loaded 2048 map; remote chunk placement, tree collision, save and reload passed.')

// Test the real movement and ray functions without vehicle fixtures.
const roomSource=fs.readFileSync('public/room127.js','utf8').split('export {')[0]
const simTerrain=makeForest(plan)
const engine=Function('world','const globalThis={activeMarket141:world};\n'+roomSource+';return {step,ray,nearBlocks}') (simTerrain)
const [bx,by,bw,bh]=tree
const yTree=by+bh/2
const from={x:bx-25,y:yTree,vx:0,vy:0,distance:0}
assert(engine.ray(from.x,from.y,0,60,160)<60,'trunk occludes a ray')
for(let i=0;i<130;i++)engine.step(from,1,0,88)
assert(from.x<bx,'movement must stop at the trunk')
const roadX=512-25,walker={x:roadX,y:terrain.road(512),vx:0,vy:0,distance:0}
for(let i=0;i<120;i++)engine.step(walker,1,0,88)
assert(walker.x>512,'walk crosses chunk seam without a collision artifact')
const diag=terrain.rayNearby(25,25,Math.SQRT1_2,Math.SQRT1_2,plan.width)
assert(diag.length>0&&terrain.stats().geometry<=96,'long ray uses bounded geometry')
console.log('Movement across a chunk boundary, trunk collision, line-of-sight and long-ray cache passed.')
