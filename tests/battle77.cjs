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
 assert.equal(await run('start','player',options),400)
 assert.equal(await run('start','gm',options),200)
 const seq=read().ops.seq
 assert.equal(await run('move','other',{row:0,col:13}),403)
 assert.equal(await run('move','player',{row:0,col:16}),400)
 rolls=[2600000000,0,0,4000000000]
 assert.equal(await run('aim','player',{target:'b'}),200)
 assert.equal(read().ops.units[1].damage,2)
 assert.equal(file().arms[0][3],0)
 assert.equal(await run('end','player',{seq}),409)
 assert.equal(await run('fast'),400)
 assert.equal(await run('end'),200)
 assert.equal(await run('end'),403)
 rolls=[3500000000,0,0,4000000000]
 assert.equal(await run('aim','gm',{target:'a'}),200)
 assert.equal(file().damage,2)
 assert.equal(await run('end','gm'),200)
 assert.equal(read().ops.round,2)
 assert.equal(await run('reload'),200)
 assert.equal(file().arms[0][3],10)
 assert.equal(file().gear[0][1],0)
 assert.equal(await run('move','player',{row:0,col:13}),200)
 assert.equal(await run('stop','gm'),200)
 options.grid='#'.repeat(14)+String.fromCharCode(35+32)+'#'.repeat(1885)
 assert.equal(await run('start','gm',options),200)
 const s=read(),visible=s.tokens.filter(battle.allowed(s,t=>t.id==='a'))
 assert.equal(visible.length,1)
 assert.equal(await run('fire','player',{target:'b'}),400)
 assert.equal(battle.view(s,visible).units[1].id,undefined)
 console.log('Combat checks passed')
})()
