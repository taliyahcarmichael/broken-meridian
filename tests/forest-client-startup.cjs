// Run the real client bundle through synchronous initialization in a controlled
// JS context, replacing only the asynchronous UI/media bootstrap. Use native
// Canvas for the real Forest viewport functions after initialization.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const {createCanvas}=require('@napi-rs/canvas')
const source=fs.readFileSync('public/client127.js','utf8'),forest=fs.readFileSync('public/forest-stream.js','utf8')
const start=source.lastIndexOf('Iw().catch(error=>{')
const end=source.indexOf('});\n})();',start)
assert(start>0&&end>start,'Cannot locate asynchronous client bootstrap')
const instrumented=source.slice(0,start)+'globalThis.clientTest={Pr,rs,he,Cr,Zf,Qc,Li,forestStream,forestViewCanvas,forestDrawGround,forestTerrain,forestLightSystem,re,oe};'+source.slice(end+3)
function boot(tiles,doors,regionPlan){
 const messages=[]
 const ctx={console,performance,Image:class{},location:{origin:'http://test'},navigator:{userAgent:'test'},setTimeout,clearTimeout,addEventListener(){},innerWidth:1280,innerHeight:800,document:{querySelector:()=>null,createElement:()=>createCanvas(1,1)},parent:{postMessage:v=>messages.push(v)}}
 ctx.window=ctx;ctx.pack127={frames:{},iris:{},sound:{}}
 vm.createContext(ctx)
 vm.runInContext(forest,ctx)
 if(regionPlan){
  ctx.regionPlan=regionPlan
  vm.runInContext(fs.readFileSync('public/generated.js','utf8')+';globalThis.fieldScene172=makeGenerated(regionPlan)',ctx)
 }else vm.runInContext('globalThis.fieldScene172=makeForest(forestPlan({seed:15,mapSize:'+tiles+',clutter:85}));',ctx)
 if(doors)ctx.fieldScene172.doors=doors
 vm.runInContext(instrumented,ctx,{filename:'client127.js'})
 assert.equal(messages.length,0,'Client must not report initialization failure')
 assert(ctx.clientTest,'Synchronous client module must initialize')
 return {...ctx.clientTest,scene:ctx.fieldScene172}
}
for(const tiles of [256,512,1024,2048]){
 const client=boot(tiles),{scene}=client
 assert.equal(client.Pr.length,0);client.rs(0);client.rs(0xffffffff)
 assert.equal(client.he.length,0,'No doors means no phantom collision shapes')
 assert.equal(client.Cr({x:scene.width/2,y:scene.height/2}),-1)
 assert.equal(client.Zf(0,{x:scene.width/2,y:scene.height/2},[],0),0)
 assert.equal(client.Li().width,1,'Legacy full-map canvas not allocated')
 const [x,y]=scene.crewStarts[0],q=1.8,tx=640-x*q,ty=400-y*q
 const canvas=client.forestViewCanvas()
 for(let j=0;j<5;j++)client.forestDrawGround(canvas,tx,ty,q)
 assert.equal(canvas.width,1280);assert.equal(canvas.height,800)
 assert.equal(canvas.getContext('2d').getImageData(640,400,1,1).data[3],255)
 const light=client.forestLightSystem();light.draw(tx,ty,q,{x,y,a:0,light:true},[{x,y,a:0,light:true}],false)
 assert.equal(light.canvas.width,1280)
 const gm=createCanvas(1280,800),context=gm.getContext('2d')
 context.setTransform(q,0,0,q,tx,ty);client.forestTerrain(context,tx,ty,q)
 assert.equal(context.getImageData(640,400,1,1).data[3],255)
 console.log('Forest '+tiles+': real client module initialized, door sync, player/GM viewport and night light passed')
}
const doors=[
 {x:100,y:100,w:56,h:12,swing:{x:150,y:50,w:6,h:56}},
 {x:200,y:200,w:56,h:12},
 {x:300,y:300,w:56,h:12,swing:{x:350,y:250,w:6,h:56}}
]
for(const count of [1,2,3]){
 const c=boot(256,doors.slice(0,count));c.rs(0)
 assert.equal(c.he.length,count);assert(c.he.every(c.Qc))
 c.rs((1<<count)-1)
 assert.equal(c.he.length,count===3?2:1,'Open shape only where hinge geometry exists')
 c.rs(0);assert.equal(c.he.length,count);assert(c.he.every(c.Qc))
}
console.log('Variable door counts and swing collision geometry passed.')

// The live field art is private; test the same real rendering code with synthetic
// fixture tiles, not substitutes shipped to players.
const tmp=require('node:path').join(require('node:os').tmpdir(),'region-client-'+process.pid+'.mjs')
require('node:child_process').execFileSync(process.execPath,['server/deploy.mjs',tmp])
const {createSite}=Function(fs.readFileSync(tmp,'utf8').split('// Bundled field runtime')[1]+';return {createSite}')();fs.unlinkSync(tmp)
const regionPlan=createSite({type:'Region',seed:175,mapSize:2048,clutter:70,wear:40,history:'Abandoned',supplies:'Standard'})
const regionClient=boot(2048,null,regionPlan)
const {scene}=regionClient
assert(regionClient.Pr.length>20)
const tile=(color)=>{const c=createCanvas(16,16),ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,16,16);ctx.fillStyle='#99998855';ctx.fillRect(0,0,8,8);return c}
const floor=tile('#655944'),furniture=tile('#736655');const grass=tile('#4c5a3b'),asphalt=tile('#525653')
const art=regionClient.re
for(const [key] of JSON.parse(fs.readFileSync('server/site-data.json','utf8')))art[key]=furniture
for(const k of Object.keys(art))art[k.toLowerCase()]??=art[k]
for(const prefix of ['grass','wood_1','tile_8','tile_2','concrete','asphalt'])for(let i=1;i<=20;i++)art[prefix+'_'+i]=prefix==='grass'?grass:prefix==='asphalt'?asphalt:floor
for(const l of regionPlan.sites){for(const a of l.plan.props)art[a[4]]??=furniture;for(const a of l.plan.details)art[a.key]??=furniture}
for(const k of ['box_wood_1','kit_kitchen','site_basin','sink','generator_medium_1','sandbags_3_6','field_crate','lights_1_cold','lights_1_warm'])art[k]??=furniture
// Actual kit rendering is tested elsewhere; synthetic fixture images avoid requiring the private pack.
scene.tractor={catalog:new Proxy({}, {get:()=>['fixture',16,16]}),icon(c){c.fillStyle='#65795b';c.fillRect(-8,-8,16,16)}}
scene.furniture(regionClient.oe,art)
assert(scene.props.every((a,i)=>art[a[4]+'_site'+i]))
regionClient.rs(0);assert.equal(regionClient.he.filter(regionClient.Qc).length,scene.doors.length)
const canvas=regionClient.forestViewCanvas(),ctx=canvas.getContext('2d')
function render(x,y,q){for(let i=0;i<6;i++)regionClient.forestDrawGround(canvas,640-x*q+.37,400-y*q+.63,q)}
for(const p of scene.points){
 render(p.x,p.y,1.27)
 assert.equal(ctx.getImageData(640,400,1,1).data[3],255)
 assert(scene.stats().geometry<=96&&scene.stats().textures<=32)
}
const poi=scene.points[0]
render(poi.x,poi.y,1.27)
const snapshot=Buffer.from(ctx.getImageData(0,0,1280,800).data)
for(const p of scene.points.slice(1,3))render(p.x,p.y,1.27)
render(poi.x,poi.y,1.27)
assert(snapshot.equals(Buffer.from(ctx.getImageData(0,0,1280,800).data)),'Revisiting a plot renders identically after eviction')
const pixel=ctx.getImageData(640,400,1,1).data;assert(pixel[0]+pixel[1]+pixel[2]>40)
if(process.env.REGION_PREVIEW)fs.writeFileSync(process.env.REGION_PREVIEW,canvas.toBuffer('image/png'))
render(scene.width/2,scene.height/2,.035)
assert(scene.stats().overview)
if(process.env.REGION_OVERVIEW)fs.writeFileSync(process.env.REGION_OVERVIEW,canvas.toBuffer('image/png'))
const light=regionClient.forestLightSystem();light.draw(640-poi.x,400-poi.y,1,{x:poi.x,y:poi.y,a:0,light:true},[],false)
console.log('Real regional client initialization, unique site prop keys, fractional viewport, lot cache reload, overview, and night lights passed.')
