const assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync('public/room127.js','utf8').split('export {')[0]
function fixture(){
 let now=1000,g,p
 const {room,blocks}=Function('performance','Math',src+';return {room,blocks}')({now:()=>now},Object.assign(Object.create(Math),{random:()=>.85}))
 const world=room()
 const gm=world.join(f=>{if(f.desk)g=f},true)
 const player=world.join(f=>{if(f.players)p=f},false,'mutant-test')
 // Isolate AI behaviour from unrelated furniture/terrain; introduce walls explicitly.
 blocks.splice(0)
 const desk=(m)=>gm.receive({cmd:'desk',epoch:g.epoch,...m})
 const tick=(count=1)=>{for(let i=0;i<count;i++){now+=55;world.broadcast()}}
 const move=(n,x,y)=>desk({op:'move',n,x,y})
 desk({op:'sky175',day:true})
 move(0,120,160);move(1,300,450)
 const place=(type,x,y)=>{desk({op:'place',type,x,y,mode:'Hostile',side:'Enemy'});return ()=>g.desk.units.find(q=>q.type===type)}
 const flash=(angle)=>player.receive({cmd:'lamp',a:angle,epoch:p.epoch})
 const gap=t=>Math.hypot(t.x-g.desk.units.find(q=>q.id===1).x,t.y-g.desk.units.find(q=>q.id===1).y)
 return {place,flash,tick,move,gap,desk,blocks,get gm(){return g},get player(){return p}}
}
{
 const f=fixture(),lurker=f.place('Lurker',550,450)
 f.tick(8)
 const initial=f.gap(lurker())
 assert(initial>240&&initial<280,'Lurker should observe from a distance')
 f.move(1,430,450)
 f.tick(24)
 assert(f.gap(lurker())>155,'Lurker retreats earlier from a nearby player even behind it')
}
for(const mode of ['beam','away','wall']){
 const f=fixture(),lurker=f.place('Lurker',550,450)
 if(mode==='wall')f.blocks.push([430,385,20,140,4,300,0])
 const before=f.gap(lurker())
 f.flash(mode==='away'?Math.PI:0)
 f.tick(22)
 const after=f.gap(lurker())
 if(mode==='beam')assert(after>before+50,'Actual beam must cause a sprint away')
 else assert(Math.abs(after-before)<12,'Facing away/blocked beam must not scare it')
 f.flash(0)
}
for(const variant of ['hit','dodge','wall','pause']){
 const f=fixture(),beast=f.place('Ravager',226,450)
 assert.equal(beast().ammo,0)
 f.tick(2)
 assert.equal(beast().action?.name,'pounce')
 const x=beast().x
 assert.equal(beast().health,4)
 if(variant==='dodge')f.move(1,300,520)
 if(variant==='wall')f.blocks.push([258,410,8,80,4,300,0])
 if(variant==='pause'){
  f.desk({op:'pause',paused:true})
  const frozen=beast().action.progress
  f.tick(35)
  assert.equal(beast().x,x);assert.equal(beast().action.progress,frozen)
  f.desk({op:'pause',paused:false})
 }
 f.tick(15)
 const victim=f.gm.desk.units.find(q=>q.id===1)
 if(variant==='dodge'||variant==='wall')assert.equal(victim.health,4)
 else assert(victim.health<4,'Pounce hits at landing')
 if(variant==='wall')assert(beast().x<258,'Pounce cannot cross a wall')
 if(variant!=='wall')assert(beast().x>x+30,'Pounce physically moves predator')
 f.tick(12)
 assert(!beast().action,'Pounce has a recovery and releases action')
}
{
 const f=fixture(),beast=f.place('Ravager',270,450)
 f.tick(2)
 assert.equal(beast().action?.name,'claw')
 f.tick(9)
 assert(f.gm.desk.units.find(q=>q.id===1).health<4,'Claw inflicts damage')
 f.desk({op:'condition',n:beast().id,hp:0})
 assert.equal(beast().health,0)
 f.desk({op:'condition',n:beast().id,hp:4,revive:true})
 assert.equal(beast().health,0,'No mutant revive')
}
console.log('Lurker stand-off, proximity, beam direction and cover; Ravager pounce, collision, dodge, pause, damage, recovery and claw passed.')
