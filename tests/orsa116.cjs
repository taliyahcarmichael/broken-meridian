// node --experimental-sqlite tests/orsa116.cjs (Node 22+)
const assert=require('node:assert/strict'),fs=require('node:fs'),{DatabaseSync}=require('node:sqlite')
const sql=new DatabaseSync(':memory:'),crew='1234567890abcdef'
sql.exec(`CREATE TABLE bm_${crew}_vtt_live(id,status,round TEXT);
 INSERT INTO bm_${crew}_vtt_live VALUES(1,'Live','one');
 CREATE TABLE bm_${crew}_vtt_seats(hero,round);
 INSERT INTO bm_${crew}_vtt_seats VALUES('file1','one');
 CREATE TABLE bm_links(file,seat,crew);
 INSERT INTO bm_links VALUES('file1','p','${crew}');
 CREATE TABLE orsa117_access(crew TEXT PRIMARY KEY); CREATE TABLE orsa117_pack(part INTEGER PRIMARY KEY,bytes BLOB); INSERT INTO orsa117_pack VALUES(0,x'010203'); CREATE TABLE files(id,name,data,version,updated);
 INSERT INTO files VALUES('file1','Kestrel','{"damage":1,"stress":2}',1,0);`)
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
 sql.exec("UPDATE bm_"+crew+"_vtt_live SET status='Offline'")
 assert.equal(await request('p','poll'),403)
 assert.equal(await request('gm','poll'),409)
 const {room}=await import('data:text/javascript;base64,'+fs.readFileSync('public/room116.js').toString('base64'))
 const world=room()
 let gm,p
 const host=world.join(d=>gm=d,true,'',{name:'Raven'})
 const guest=world.join(d=>p=d,false,'file1',offers[0].actor)
 assert.equal(p.calls[p.id],'Kestrel')
 const me=p.players.find(t=>t.id===p.id)
 assert.equal(me.health,3);assert.equal(me.stress,2)
 assert.equal(world.join(()=>{},false,'file1'),null)
 guest.receive({cmd:'mode',epoch:p.epoch});assert.equal(p.turn,-1)
 host.receive({cmd:'mode',epoch:gm.epoch});assert.equal(p.turn,gm.id)
 host.receive({cmd:'end',epoch:gm.epoch});assert.equal(p.turn,p.id)
 console.log('Seat, actor, signaling, access and turns passed')
})().catch(e=>{console.error(e.message);process.exitCode=1})
