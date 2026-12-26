const assert=require('node:assert/strict')
const fs=require('node:fs')
const source=fs.readFileSync('public/room127.js','utf8').split('export {')[0]
const mapSource=fs.readFileSync('public/highway-stop.js','utf8')
const sheet={id:'test-actor',name:'Placement test actor',version:1}
let raw=null
function fixture(){
 let gm,report,now=1000
 // Fresh map and engine on each load, like the deployed shared room.
 const create=Function('storage','directory','performance','const globalThis={};\n'+mapSource+'\nglobalThis.activeMarket141=globalThis.fieldScene172;\n'+source+';return room(storage,false,directory)')
 const host={agents:new Map(),sender:()=>()=>{}}
 const world=create({host,flush:true,read:()=>raw,write:v=>raw=v},[sheet],{now:()=>now})
 const director=world.join(packet=>{if(packet.desk)gm=packet;if(packet.placement)report=packet},true,'referee',{id:'referee',name:'Referee'})
 const desk=(op,extra={})=>{report=null;director.receive({cmd:'desk',op,n:0,...extra});return report}
 const units=()=>gm.desk.units.filter(t=>t.npc)
 return {desk,units,save:()=>world.persist(),get gm(){return gm}}
}
let f=fixture()
const place=(x,y,type='Rifle',extra={})=>f.desk('place',{x,y,type,mode:'Manual',side:'Enemy',...extra})
assert.equal(f.gm.desk.npcLimit,40)
assert.match(place(0,0).report,/blocked/i)
assert.match(place(100,100,'Invalid').report,/unknown/i)
const candidates=[]
for(let y=48;y<850;y+=40)for(let x=48;x<1550;x+=40)candidates.push([x,y])
function fill(target){
 for(const [x,y] of candidates){
  if(f.units().length>=target)break
  place(x,y)
 }
 assert.equal(f.units().length,target)
}
fill(24)
f.save()
f=fixture()
assert.equal(f.units().length,24,'Legacy filled Mile 47 save must not lose NPCs')
let added=null
for(const [x,y] of candidates){
 const result=place(x,y,'Ravager')
 if(result.placement.ok){added=f.units().find(t=>t.type==='Ravager');break}
}
assert(added,'Ravager placement works beyond the old limit')
assert.match(place(added.x,added.y).report,/too close/i)
let linked
for(const [x,y] of candidates){
 const result=place(x,y,'Rifle',{sourceFile:sheet.id})
 if(result.placement.ok){linked=f.units().find(t=>t.file===sheet.id);break}
}
assert(linked)
assert.match(place(80,80,'Rifle',{sourceFile:sheet.id}).report,/already in the field/i)
assert.match(place(80,80,'Rifle',{sourceFile:'missing'}).report,/unavailable/i)
const before=f.units().length
let group
for(const [x,y] of candidates){
 group=f.desk('placeGroup',{x,y,type:'Lurker',count:3,mode:'Manual',side:'Enemy'})
 if(group.placement.ok)break
}
assert(group.placement.ok)
assert.equal(f.units().length,before+group.placement.placed)
fill(40)
assert.match(place(100,100).report,/limit reached \(40 NPCs\)/i)
const ids=f.units().map(t=>t.id)
assert.equal(new Set(ids).size,40)
f.save()
f=fixture()
assert.deepEqual(f.units().map(t=>t.id),ids,'All 40 tokens must survive a reload')
const staged=ids.find(id=>f.units().find(t=>t.id===id&&!t.file))
f.desk('hideTokens',{ids:[staged]})
assert.equal(f.units().length,39)
f.desk('revealToken',{n:staged})
assert.equal(f.units().length,40)
console.log('Mile 47: saved 24-token scene, Ravager, linked actors, duplicate rejection, blocked/occupied ground, batch placement, 40-token cap, reload, staging and reveal passed.')
