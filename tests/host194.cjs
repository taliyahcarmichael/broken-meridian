// node server/deploy.mjs /tmp/field.mjs && node tests/host194.cjs /tmp/field.mjs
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
const src=fs.readFileSync(process.argv[2],'utf8')
const handler=new Function('"use strict";'+src.slice(src.lastIndexOf('async function orsa116('))+';return orsa116')()
const scope=crew+'/one',key=crypto.randomUUID()
const request=(id,action,data={})=>handler(db,(s,...a)=>db.prepare(s).bind(...a),{crew,id,gm:id==='gm'}, {scope,key,action,...data},r=>r,(_,status)=>status)
;(async()=>{
 sql.prepare('INSERT INTO orsa117_access VALUES(?)').run(crew)
 sql.exec("UPDATE bm_"+crew+"_vtt_live SET status='Offline'")
 assert.equal(await request('unlinked','fieldEnter'),403)
 assert.equal((await request('p','fieldEnter')).gm,false)
 for(const scene of ['market','yard','workshop'])assert.equal(await request('gm','fieldFrame',{scene}),403)
 for(const scene of ['arrival']){
 const tokens={p:crypto.randomUUID(),gm:crypto.randomUUID()}
 const run=(id,seq,commands=[],leave=false)=>request(id,'fieldFrame',{scene,session:tokens[id],seq,start:seq===1,commands,leave})
 const first=await run('p',1)
 assert.equal(first.packet.online,1)
 if(scene==='arrival')assert.deepEqual((await request('p','fieldFleet')).cars.map(c=>c.tank),[100,300])
 const {epoch}=first.packet
 const step={cmd:'input',epoch,steps:[[1,0,88,1]]}
 const advance={cmd:'desk',op:'fleet200',task:'end',vehicle:'tractor',shift:0}
 const next=await run('p',2,[step,advance])
 if(scene==='arrival')assert.equal(next.packet.tractor.shift200,undefined)
 const replay=await run('p',2,[{...step,steps:[[1,0,88,2]]}])
 assert.equal(replay.packet.players.find(p=>p.id===1).ack,1)
 assert.equal(replay.packet.desk,null)
 assert.equal(next.packet.players.find(p=>p.id===1).ack,1)
 assert.equal((await run('gm',1)).packet.online,2)
 const [p,g]=await Promise.all([run('p',3,[{cmd:'say',text:'Ready'}]),run('gm',2,[advance,advance,{cmd:'desk',op:'pause'}])])
 if(scene==='arrival')assert.equal(g.packet.tractor.shift200,1)
 assert.equal(g.packet.paused,true)
 assert.ok((await run('gm',3)).messages.concat(g.messages).some(d=>d.chat?.text==='Ready'))
 await run('gm',4,[],true)
 const after=await run('p',4)
 assert.equal(after.packet.paused,false)
 assert.equal(after.packet.online,1)
 await run('p',5,[],true)
 const row=sql.prepare('SELECT raw FROM field193 WHERE scene=?').get(scene)
 assert.ok(!JSON.parse(row.raw).runtime194)
 assert.equal(await request('gm','sceneWrite',{scope:crew+'/practice',scene,raw:row.raw,version:sql.prepare('SELECT version FROM field193 WHERE scene=?').get(scene).version,writeId:crypto.randomUUID()}),409)
 tokens.p=crypto.randomUUID()
 const rejoin=await run('p',1)
 assert.equal(rejoin.packet.players.find(p=>p.id===1).x,next.packet.players.find(p=>p.id===1).x)
 await run('p',2,[],true)
 console.log(scene,row.raw.length)
 }
})().catch(e=>{console.error(e);process.exitCode=1})
