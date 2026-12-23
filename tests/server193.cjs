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
 sql.prepare('INSERT INTO orsa117_access VALUES(?)').run(crew)
 require('../public/workshop172.js')
 globalThis.activeMarket141=fieldScene172
 const {room}=await import('../public/room127.js')
 const {fieldStore}=await import('../public/fieldStore193.js')
 const scene='arrival'
 assert.equal(await request('p','sceneLoad',{scene}),403)
 assert.equal(await request('p','sceneWrite',{scene}),403)
 const send=async(action,data)=>{
  const result=await request('gm',action,data)
  if(typeof result==='number')throw Object.assign(Error(),{status:result})
  return result
 }
 const load=()=>send('sceneLoad',{scene})
 const original=await load()
 const store=fieldStore(scene,original,send)
 const previous=()=>JSON.stringify({version:115,profiles:[['gm-local',{berth:{x:0,y:0,deck:2},bag:{parts:3},x:1710,y:620}]],tractor:{x:1710,engine:0}})
 const w=room({...store,previous})
 let state
 const gm=w.join(s=>state=s,true)
 w.persist()
 assert.ok(await store.flush(true))
 const first=await load(),saved=JSON.parse(first.raw)
 assert.equal(saved.waitingForCrew,true)
 assert.equal(saved.tractor.x,870)
 assert.equal(saved.tractor.engine,3)
 assert.ok(saved.tractor.trailer.attached&&saved.tractor.kit.every(a=>a.loc==='rack'))
 assert.equal(saved.tractor.water,0)
 assert.equal(state.players[0].bag.parts,3)
 assert.equal(state.players[0].deck,0)
 assert.ok(state.grid.day)
 assert.equal(state.grid.temp,21)
 for(let i=1;i<=4;i++)w.join(()=>{},false,'person'+i)
 assert.equal(state.desk.units.length,5)
 const r=fieldScene172.tractor
 for(const a of state.desk.units){
  assert.ok(!r.inside(state.tractor,a,10))
  assert.ok(state.desk.units.every(b=>a===b||Math.hypot(a.x-b.x,a.y-b.y)>23))
 }
 gm.receive({cmd:'desk',op:'sky175',temp:13})
 gm.receive({cmd:'desk',op:'checkpoint193'})
 assert.ok(await store.flush(true))
 const second=await load()
 const next=fieldStore(scene,second,send)
 const resumed=room({...next,previous:()=>{throw Error('Must not load legacy twice')}})
 resumed.join(d=>state=d,true)
 assert.equal(state.grid.temp,13)
 assert.ok(state.desk.hasCheckpoint)
 assert.equal((await send('sceneLoad',{scene:'market'})).version,0)
 const stale=fieldStore(scene,first,send)
 stale.write(first.raw+' ')
 assert.equal(await stale.flush(true),false)
 assert.match(stale.status(),/conflict/)
 assert.equal((await load()).raw,second.raw)
 let lost=true
 const retry=fieldStore(scene,second,async(...args)=>{
  const result=await send(...args)
  if(lost){lost=false;throw Error('Lost reply')}
  return result
 })
 retry.write(second.raw+' ')
 assert.equal(await retry.flush(true),false)
 retry.write(second.raw+'  ')
 assert.ok(await retry.close())
 assert.equal((await load()).version,second.version+2)
 assert.equal((await load()).raw,second.raw+'  ')
 console.log('Server saves, five arrival spots, layout, migration, stale tab and lost response passed')
})().catch(e=>{console.error(e);process.exitCode=1})
