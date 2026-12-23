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
assert.ok(!sees(actor,{x:780,y:195,prone:true},[],[]))
for(let n=0;n<120;n++)step(actor,0,1,88)
assert.ok(actor.y<143)
const view=field.Oa(600,212,250,2048,true)
assert.ok(Math.abs(view.ends[1024]-114)<.1)
assert.ok(Math.abs(view[1024]-72)<.1)
console.log('Cover, collision, posture, shelf face and ray parity passed')

// Build 137. The near and far sides of the same desk give different sight angles.
const include='eye137,gun137,shot137,trace137,canPose137,propZ137'
const sim=Function(host+';return {room,vaultRoute,blocks,'+include+'}')()
const client=Function('var he=[];'+part('function Gn(','var Wr=')+part('var Wn=Math.PI*2,Hi=2048','function mp(')+';return {blocks:he,Oa,shade137,'+include+'}')()
assert.ok(sees({...actor,y:120},{x:780,y:230,prone:true},[],[]))
for(const env of [sim,client]){
 const {eye137,gun137,shot137,trace137,canPose137,propZ137,blocks}=env
 assert.equal(propZ137('table_office_1'),80.3)
 assert.equal(propZ137('shelves_2_2'),260)
 assert.equal(propZ137('pallet_5'),10)
 const shooter={id:0,x:550,y:450,a:0},target={id:1,x:670,y:450}
 const b=[595,444,12,12,4,120,0]
 blocks.push(b)
 assert.equal(eye137(shooter),190)
 assert.equal(gun137(shooter),160)
 assert.equal(shot137(shooter,0,300,[target]).target,target)
 assert.equal(shot137({...shooter,crouch:true},0,300,[target]).len,45)
 assert.equal(shot137({...shooter,prone:true},0,300,[target]).len,45)
 assert.equal(trace137(550,450,0,120,160,40),45)
 b[5]=110
 assert.equal(trace137(550,450,0,120,160,40),50)
 assert.equal(trace137(550,450,0,120,160,120),120)
 if(env.Oa){
  const fan=env.Oa(550,450,200,2048,160)
  assert.equal(env.shade137(fan,0,50),1)
  assert.ok(env.shade137(fan,0,80)<.2)
  assert.equal(env.shade137(fan,0,193),1)
 }
 if(env.vaultRoute)assert.equal(env.vaultRoute({...shooter,x:580}).rise,110)
 b[6]=60
 assert.equal(trace137(550,450,0,120,40),120)
 assert.equal(trace137(550,450,0,120,160),45)
 assert.equal(canPose137({x:600,y:450,prone:true},'prone'),false)
 blocks.pop()
}
let gm,player
const world=sim.room(),hostSeat=world.join(d=>gm=d,true),guest=world.join(d=>player=d,false,'guest137')
const desk=(op,data)=>hostSeat.receive({cmd:'desk',op,...data})
desk('paint',{x:476,y:445,type:'partition',height:93,base:55})
const item=gm.layout.at(-1)
assert.equal(item.height,93)
assert.equal(player.layout.at(-1).base,55)
guest.receive({...item,cmd:'desk',op:'height',height:400})
assert.equal(gm.layout.at(-1).height,93)
desk('height',{...item,height:138})
assert.equal(player.layout.at(-1).height,138)
desk('restore',{data:{units:[],layout:gm.layout}})
assert.equal(player.layout.at(-1).height,138)
assert.equal(player.layout.at(-1).base,55)
desk('undo',{})
guest.receive({cmd:'crouch',epoch:player.epoch})
assert.equal(player.players.find(t=>t.id===player.id).crouch,true)
console.log('Vertical trajectories, projected shadows, vaulting, stance and multiplayer editor passed')
