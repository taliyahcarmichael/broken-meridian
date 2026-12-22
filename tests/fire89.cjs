const assert=require('node:assert/strict')
const {DatabaseSync}=require('node:sqlite')
const fs=require('node:fs'),vm=require('node:vm')
const src=fs.readFileSync(__dirname+'/../public/_worker.js','utf8')
let rolls=[]
const battle=vm.runInNewContext(src.slice(src.lastIndexOf('const battle77='))+'\nbattle77',{crypto:{randomUUID:()=>crypto.randomUUID(),getRandomValues:()=>[rolls.shift()??0]}})
const db=new DatabaseSync(':memory:')
const q=(sql,...params)=>({first:()=>db.prepare(sql).get(...params),all:()=>({results:db.prepare(sql).all(...params)})})
db.exec(`CREATE TABLE stage(id INTEGER,version INTEGER,data TEXT);
CREATE TABLE live(id INTEGER,status TEXT,round INTEGER);
CREATE TABLE files(id TEXT,data TEXT,version INTEGER,updated INTEGER);
CREATE TABLE bm_links(crew TEXT,file TEXT,seat TEXT);
INSERT INTO live VALUES(1,'Live',1);
INSERT INTO bm_links VALUES('c','pc','player');`)
db.prepare('INSERT INTO files VALUES(?,?,1,0)').run('pc',JSON.stringify({AGL:'B',STR:'C','Ranged Combat':'B',arms:[['Carbine','Rifle','Ball',1,10,4,1,2,3,'',5,0]],gear:[['Spare magazine',1]]}))
const scene={id:'a',feetWide:480/.3048,tokens:[{id:'a',name:'Player',x:25,y:0,hero:'pc',kind:'Ally'},{id:'b',name:'Enemy',x:31.25,y:0,hero:'',kind:'Enemy'}]}
db.prepare('INSERT INTO stage VALUES(1,1,?)').run(JSON.stringify({active:'a',scenes:[scene],mode:'Tactical'}))
const read=()=>JSON.parse(q('SELECT data FROM stage').first().data).scenes[0]
const file=()=>JSON.parse(q('SELECT data FROM files').first().data)
const run=(cmd,who='player',extra={})=>battle.act({batch:items=>items.map(i=>i.all())},q,'',{gm:who==='gm',crew:'c',id:who},{scene:'a',seq:read().ops?.seq,cmd,...extra},()=>200,(e,s=400)=>s)
;(async()=>{
 const options={grid:'#'.repeat(50*38),terrain:'[]'}
 const initial=JSON.stringify({active:'a',scenes:[scene],mode:'Tactical'})
 const inventory=JSON.stringify(file())
 for(const [pushMiss,values,pushed,damage] of [
  [false,[1200000000,1200000000],false,null],
  [true,[1200000000,1200000000,3000000000,0],true,2],
  [true,[3000000000,0],false,2],
  [true,[0,0],false,null],
  [true,[1200000000,1200000000,0,0],true,null]
 ]){
  db.prepare("UPDATE stage SET data=?").run(initial)
  db.prepare("UPDATE files SET data=?").run(inventory)
  rolls=[]
  assert.equal(await run('start','gm',options),200)
  rolls=values
  assert.equal(await run('aim','player',{target:'b',preview:false,pushMiss}),200)
  const c=read().ops
  assert(!c.shot)
  assert.equal(c.log[0].pushed,pushed)
  assert.equal(c.log[0].impacts[0][1],damage)
  assert.equal(file().arms[0][3],0)
  assert.equal(!!file().jam79,pushed&&damage===null)
 }
 console.log('One-step attacks, miss-only pushes, ammo and jam checks passed')
})()
const fx=fs.readFileSync(__dirname+'/../public/combat89.js','utf8')
const map={clip87:()=>1}
const trajectory=vm.runInNewContext(fx.slice(fx.indexOf(' function trajectory89'),fx.indexOf(' function fire(volley,now)'))+'\ntrajectory89',{map})
const origin={x:0,y:0},miss={x:400,y:0,radius:28,damage:null}
const path=trajectory(origin,miss,0)
assert(path.dx>miss.x)
assert(Math.abs(path.dy*miss.x/path.dx)>miss.radius)
map.clip87=()=>.4
assert.equal(trajectory(origin,miss,0).dx,path.dx*.4)
assert.equal(trajectory(origin,{...miss,damage:2},0).dx,miss.x)
