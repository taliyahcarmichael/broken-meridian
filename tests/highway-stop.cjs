const assert=require('node:assert/strict')
const fs=require('node:fs')
require('../public/highway-stop.js')
const map=globalThis.fieldScene172
globalThis.activeMarket141=map
const src=fs.readFileSync('public/room127.js','utf8').split('export {')[0]
const world=Function(src+';return room')()()
let gm,player
world.join(f=>gm=f,true)
world.join(f=>player=f,false,'mile-player',{id:'mile-player',name:'Traveller'})
world.broadcast()
assert.equal(gm.desk.units.filter(n=>n.type==='Zombie').length,22)
assert(player.players.length)
const blocked=(x,y)=>[...map.walls,...map.props].some(([a,b,w,h])=>x+8>a&&x-8<a+w&&y+8>b&&y-8<b+h)
const seen=new Set(),queue=[[144,464]]
for(let i=0;i<queue.length;i++){
 const [x,y]=queue[i]
 for(const [a,b] of [[x-16,y],[x+16,y],[x,y-16],[x,y+16]]){
  const key=a+','+b
  if(a<8||a>=map.width-8||b<8||b>=map.height-8||seen.has(key)||blocked(a,b))continue
  seen.add(key);queue.push([a,b])
 }
}
for(const p of [[608,192],[1120,192],[1376,192],[800,800],...map.encounter.map(z=>[Math.round(z.x/16)*16,Math.round(z.y/16)*16])])assert(seen.has(p.join(',')),p.join(','))
console.log('Two seats joined Mile 47. All 22 zombies and both interiors reachable with grocery doors open.')
