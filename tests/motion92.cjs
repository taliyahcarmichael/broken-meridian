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
 const reset=()=>{
  db.prepare('UPDATE stage SET data=?').run(JSON.stringify({active:'a',scenes:[scene],mode:'Tactical'}))
  return run('start','gm',options)
 }
 const move=(metres,extend92=false)=>run('move','player',{trail:[[25,metres/3.2]],extend92})
 const active=()=>read().ops.units[0]
 await reset()
 assert.equal(await move(6),200)
 assert.equal(await run('fire','player',{target:'b'}),200)
 assert.equal(active().walk88,14)
 assert.equal(await move(20),200)
 assert.equal(active().walk88,0)
 assert.equal(await move(21,true),400)
 await reset()
 const path=[[25,6.25],[25,12.5]]
 assert.equal(await run('move','player',{trail:path}),400)
 assert.equal(await run('move','player',{trail:path,extend92:true}),200)
 assert(!active().fast&&!active().slow&&!active().walk88)
 await reset()
 assert.equal(await move(10,true),200)
 assert(active().slow)
 assert.equal(await run('move','player',{trail:[[25,6.25],[25,8]],extend92:true}),200)
 assert(!active().slow)
 assert(Math.abs(active().walk88-14.4)<.001)
 const code=fs.readFileSync(__dirname+'/../public/combat92.js','utf8')
 const record=vm.runInNewContext(code.slice(code.indexOf(' function record92'),code.indexOf(' function advance85'))+'\nrecord92')
 for(const fps of [60,144,240,360]){
  const r={trail:[]}
  for(let i=1;i<=fps*5;i++)record(r,{x:25,y:i*8/fps/3.2},0,1,8/fps,8/fps)
  assert(r.trail.length<180)
  await reset()
  assert.equal(await run('move','player',{trail:r.trail,extend92:true}),200)
  assert.equal(read().tokens[0].y,12.5)
 }
 options.run92=40
 await reset()
 assert.equal(battle.view(read(),[{id:'a',own:true}]).run92,40)
 assert.equal(await run('move','player',{trail:path}),200)
 assert(active().slow&&!active().walk88)
 assert.equal(await run('move','player',{trail:[[25,18.75],[25,25]]}),200)
 assert(!active().slow&&!active().walk88)
 await reset()
 for(let i=1;i<=20;i++)assert.equal(await move(i*4,true),200)
 assert.equal(read().tokens[0].y,25)
 assert(!active().slow&&!active().walk88)
 await reset()
 assert.equal(await run('prone'),200)
 assert.equal(await move(20),200)
 assert(!active().walk88&&active().slow)
 console.log('Split movement, second action and 60–360 Hz path sampling passed')
})()
