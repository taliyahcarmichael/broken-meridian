// node --experimental-sqlite tests/orsa127.cjs (Node 22+)
const assert=require('node:assert/strict'),fs=require('node:fs'),{DatabaseSync}=require('node:sqlite')
const sql=new DatabaseSync(':memory:'),crew='1234567890abcdef'
sql.exec(`CREATE TABLE bm_${crew}_vtt_live(id,status,round TEXT);
 INSERT INTO bm_${crew}_vtt_live VALUES(1,'Live','one');
 CREATE TABLE bm_${crew}_vtt_seats(hero,round);
 INSERT INTO bm_${crew}_vtt_seats VALUES('file1','one');
 CREATE TABLE bm_links(file,seat,crew);
 INSERT INTO bm_links VALUES('file1','p','${crew}');
 CREATE TABLE orsa117_access(crew TEXT PRIMARY KEY); CREATE TABLE orsa117_pack(part INTEGER PRIMARY KEY,bytes BLOB); INSERT INTO orsa117_pack VALUES(0,x'010203'); CREATE TABLE files(id,name,data,version,updated);
 INSERT INTO files VALUES('file1','Kestrel','{"damage":1,"stress":2,"arms":[["AK","Rifle","ball",19,30]]}',1,0);`)
const db={prepare(s){
 const st=sql.prepare(s);let args=[]
 return {bind(...v){args=v;return this},async first(){return st.get(...args)},async all(){return {results:st.all(...args)}},async run(){return {meta:st.run(...args)}}}
}}
const src=fs.readFileSync('public/_worker.js','utf8')
const handler=new Function(src.slice(src.lastIndexOf('async function orsa116('))+';return orsa116')()
const scope=crew+'/one',key=crypto.randomUUID()
const request=(id,action,data={})=>handler(db,(s,...a)=>db.prepare(s).bind(...a),{crew,id,gm:id==='gm'}, {scope,key,action,...data},r=>r,(_,status)=>status)
;(async()=>{
 assert.equal(await request('other','enter'),403)
 assert.equal(await request('gm','pack',{part:0}),403)
 assert.equal(await request('p','enter'),403)
 sql.prepare('INSERT INTO orsa117_access VALUES(?)').run(crew)
 assert.equal(await request('other','pack',{part:0}),403)
 assert.equal(await request('p','pack',{part:0,scope:'old'}),403)
 const chunk=await request('p','pack',{part:0})
 assert.deepEqual([...new Uint8Array(await chunk.arrayBuffer())],[1,2,3])
 assert.equal((await request('p','enter')).actor.name,'Kestrel')
 assert.equal(await request('p','answer',{sdp:'v=0 test'}),403)
 await request('p','offer',{sdp:'v=0 test'})
 const {offers}=await request('gm','poll')
 assert.equal(offers.length,1)
 assert.equal(offers[0].actor.id,'file1')
 assert.equal((await request('p','poll')).offers,undefined)
 await request('gm','answer',{sdp:'v=0 gm'})
 assert.equal((await request('p','poll')).answer,'v=0 gm')



 const {room}=await import('data:text/javascript;base64,'+fs.readFileSync('public/room127.js').toString('base64'))
 const world=room()
 let gm,p
 const host=world.join(d=>gm=d,true,'',{name:'Raven'})
 const guest=world.join(d=>p=d,false,'file1',offers[0].actor)
 assert.equal(p.calls[p.id],'Kestrel')
 const me=p.players.find(t=>t.id===p.id)
 assert.equal(me.health,3);assert.equal(me.stress,2)
 assert.equal(world.join(()=>{},false,'file1'),null)
 guest.receive({cmd:'mode',epoch:p.epoch});assert.equal(p.turn,-1)

 assert.equal(me.ammo,19)
 assert.equal(gm.desk.overview,true)
 assert.equal(p.desk,null)
 const cmd=(cmd,m={})=>host.receive({cmd,epoch:gm.epoch,...m})
 const desk=(op,m={})=>cmd('desk',{op,...m})
 const base=gm.desk.units.length
 guest.receive({cmd:'desk',op:'place',x:709,y:435,type:'Scout',epoch:p.epoch})
 assert.equal(gm.desk.units.length,base)
 desk('place',{x:709,y:435,type:'Scout',name:'Patrol'})
 assert.equal(gm.desk.units.length,base+1)
 const n=gm.desk.units.at(-1).id
 desk('select',{n:p.id});assert.equal(gm.id,0)
 desk('select',{n:p.id,watch:true});assert.equal(gm.id,p.id)
 cmd('fire',{a:1});assert.equal(p.players.find(t=>t.id===p.id).ammo,19)
 desk('select',{n});assert.equal(gm.id,n)
 cmd('fire',{a:-1.5});assert.equal(gm.players.find(t=>t.id===n).ammo,29)
 desk('select',{n:0,top:true})
 desk('paint',{type:'mud',x:655,y:469})
 assert.equal(gm.layout.length,1);assert.deepEqual(gm.layout,p.layout)
 desk('undo');assert.equal(p.layout.length,0)
 desk('pause');cmd('mode');assert.equal(gm.turn,-1);desk('pause')
 cmd('mode')
 assert.equal(gm.order.length,base+1)
 const current=gm.turn;cmd('end');assert.notEqual(gm.turn,current)
 while(gm.turn!==n)cmd('end')
 desk('select',{n})
 cmd('watch',{a:0});const active=gm.players.find(t=>t.id===n)
 assert(active.watch);assert(!active.fast&&!active.slow)
 cmd('mode');desk('select',{n:0,top:true});desk('remove',{n});assert.equal(gm.desk.units.length,base)
 const record={...world.records().find(r=>r.file==='file1'),version:1}
 assert.equal(await request('p','sync127',record),403)
 assert.equal((await request('gm','sync127',record)).version,2)
 assert.equal(await request('gm','sync127',record),409)
 assert.equal((await request('p','enter')).actor.gear.loaded[0],19)
 sql.exec("UPDATE bm_"+crew+"_vtt_live SET status='Offline'")
 assert.equal(await request('p','poll'),403)
 assert.equal(await request('gm','poll'),409)
 console.log('Director, control, actors, layout, fog, initiative, action use, sheet sync and version conflicts passed')
})().catch(e=>{console.error(e.stack.slice(-600));process.exitCode=1})
