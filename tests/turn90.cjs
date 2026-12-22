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
const run=(cmd,who='player',extra={})=>battle.act({batch:items=>items.map(i=>i.all())},q,'',{gm:who==='gm',crew:'c',id:who},{scene:'a',seq:read().ops?.seq,cmd,...extra},data=>data,(e,s=400)=>s)
;(async()=>{
 const options={grid:'#'.repeat(50*38),terrain:'[]'}
 const stage=JSON.parse(q('SELECT data FROM stage').first().data)
 stage.scenes[0].lighting={darkness:90}
 db.prepare('UPDATE stage SET data=?').run(JSON.stringify(stage))
 const start=await run('start','gm',options)
 const one=await run('move','player',{trail:[[25.1,0]]})
 assert.equal(one.turn90.points.length,1)
 assert.equal(one.turn90.ops.units[1].id,undefined)
 assert.equal(one.turn90.ops.grid,undefined)
 assert.equal(one.turn90.points[0].x,25.1)
 assert.equal(one.turn90.ops.rev90,start.turn90.ops.rev90+1)
 const next=await run('end')
 assert.equal(next.turn90.ops.index,1)
 assert.equal(next.turn90.ops.rev90,read().ops.rev90)
 assert.equal(next.turn90.ops.seq,read().ops.seq)
 assert.equal(next.turn90.ops.units[1].id,undefined)
 console.log('Turn replies match persisted state, advance monotonically and respect fog')
})()
