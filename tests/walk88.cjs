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
 assert.equal(await run('start','gm',options),200)
 const step=(trail,who='player')=>run('move',who,{trail})
 assert.equal(await step([[25.3,.5]],'other'),403)
 assert.equal(await step([[25.3,.5]]),200)
 assert.equal(read().tokens[0].x,25.3)
 const moved=read().ops.units[0]
 assert(!moved.fast&&moved.slow)
 assert(Math.abs(moved.walk88-(20-Math.hypot(1.44,1.6)))<.0001)
 assert.equal(await step([[26,.5],[26,1]]),200)
 assert(read().ops.units[0].slow)
 assert.equal(await step([[28,1],[26,1]]),400)
 assert.equal(await step([[26,-1]]),400)
 assert.equal(await step([[26,null]]),400)
 assert.equal(await step([]),400)
 assert.equal(await run('end'),200)
 assert(!read().ops.units[0].walk88)
 console.log('Free motion, path length, permissions, remaining distance and turn reset passed')
})().catch(e=>{console.error(e);process.exitCode=1})
