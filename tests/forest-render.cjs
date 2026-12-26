// Headless Canvas 2D test; uses native canvas rather than the proprietary field art pack.
const assert=require('node:assert/strict'),fs=require('node:fs'),{createCanvas}=require('@napi-rs/canvas'),{performance}=require('node:perf_hooks')
const document={createElement:()=>createCanvas(1,1)}
const {makeForest,forestPlan}=Function('document',fs.readFileSync('public/forest-stream.js','utf8')+';return {makeForest,forestPlan}')(document)
const c=createCanvas(1200,800),ctx=c.getContext('2d'),w=makeForest(forestPlan({seed:175,mapSize:2048,clutter:90}))
function render(x,y,q){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,c.width,c.height);ctx.setTransform(q,0,0,q,600-x*q,400-y*q);w.paint(ctx,x-600/q,y-400/q,x+600/q,y+400/q,q);ctx.setTransform(1,0,0,1,0,0)}
const start=performance.now()
for(let i=0;i<12;i++)render(w.width/2,w.road(w.width/2)-110,1.3)
const loaded=w.stats()
const near=ctx.getImageData(300,300,1,1).data
const deterministic=Buffer.from(ctx.getImageData(0,0,1200,800).data)
for(let i=0;i<35;i++)for(let j=0;j<3;j++)render(1000+i*750,1000+i*750,1.3)
const far=w.stats()
for(let i=0;i<12;i++)render(w.width/2,w.road(w.width/2)-110,1.3)
const reloaded=Buffer.from(ctx.getImageData(0,0,1200,800).data)
render(w.width/2,w.height/2,.023)
const overview=w.stats()
for(let i=0;i<12;i++)render(w.width/2,w.road(w.width/2)-110,1.3)
assert(loaded.visible>0&&loaded.textures<=32)
assert(far.evicted>0&&far.textures<=32&&far.geometry<=96)
assert(overview.overview&&overview.visible===0)
assert(deterministic.equals(reloaded)&&near[3]===255)
console.log({loaded,far,overview,elapsed:Math.round(performance.now()-start)})
if(process.env.FOREST_SCREENSHOT)fs.writeFileSync(process.env.FOREST_SCREENSHOT,c.toBuffer('image/png'))
