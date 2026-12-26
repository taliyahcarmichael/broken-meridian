// Run the real client bundle through synchronous initialization in a controlled
// JS context, replacing only the asynchronous UI/media bootstrap. Use native
// Canvas for the real Forest viewport functions after initialization.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const {createCanvas}=require('@napi-rs/canvas')
const source=fs.readFileSync('public/client127.js','utf8'),forest=fs.readFileSync('public/forest-stream.js','utf8')
const start=source.lastIndexOf('Iw().catch(error=>{')
const end=source.indexOf('});\n})();',start)
assert(start>0&&end>start,'Cannot locate asynchronous client bootstrap')
const instrumented=source.slice(0,start)+'globalThis.clientTest={Pr,rs,he,Cr,Zf,Qc,Li,forestStream,forestViewCanvas,forestDrawGround,forestTerrain,forestLightSystem};'+source.slice(end+3)
function boot(tiles,doors){
 const messages=[]
 const ctx={console,performance,Image:class{},location:{origin:'http://test'},navigator:{userAgent:'test'},setTimeout,clearTimeout,addEventListener(){},innerWidth:1280,innerHeight:800,document:{querySelector:()=>null,createElement:()=>createCanvas(1,1)},parent:{postMessage:v=>messages.push(v)}}
 ctx.window=ctx;ctx.pack127={frames:{},iris:{},sound:{}}
 vm.createContext(ctx)
 vm.runInContext(forest+';globalThis.fieldScene172=makeForest(forestPlan({seed:15,mapSize:'+tiles+',clutter:85}));',ctx)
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
