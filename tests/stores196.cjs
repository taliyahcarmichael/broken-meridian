const fs=require('node:fs'),assert=require('node:assert/strict'),{DatabaseSync}=require('node:sqlite')
const src=fs.readFileSync('public/_worker.js','utf8')
const lib=fs.readFileSync('public/stores196.js','utf8')
const {list,issue}=new Function(lib+';return stores196()')()
assert.equal(new Set(list.map(i=>i.id)).size,list.length)
const f={gear:[],arms:[]}
for(const i of list){
 const index=issue(f,i.id)
 assert.deepEqual(f[i.key][index],i.row)
 assert.equal(i.row.length,i.key==='gear'?5:15)
}
const digestStart=src.indexOf('async function seatDigest(')
const api=new Function(fs.readFileSync('server/office-register.mjs','utf8')+lib+src.slice(src.indexOf('async function campaignSeat('),src.indexOf('\n}',digestStart)+2)+src.slice(src.indexOf('async function personnel69('),src.indexOf('function portrait69('))+';return personnel69')()
const sql=new DatabaseSync(':memory:'),crew='1234567890abcdef',file=crypto.randomUUID()
sql.exec('CREATE TABLE seats(id,crew,token,name);CREATE TABLE files(id,name,data,updated,version);CREATE TABLE bm_links(crew,file,seat,controller);')
const db={prepare(s){const st=sql.prepare(s);return {bind(...a){return {async run(){return st.run(...a)},async first(){return st.get(...a)}}}}}}
const test=async()=>{
 for(const id of ['a','b','c']){
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id.repeat(32))))).join('-')
 sql.prepare('INSERT INTO seats VALUES(?,?,?,?)').run(id,crew,hash,id)
 }
 sql.prepare('INSERT INTO files VALUES(?,?,?,0,1)').run(file,'Raven',JSON.stringify({id:file,arms:[],gear:[],stress:2}))
 sql.prepare('INSERT INTO bm_links VALUES(?,?,?,?)').run(crew,file,'b','b')
 const origin='https://test.local'
 const call=(id,version,item,count=1)=>api(new Request(origin+'/api/actors',{method:'POST',headers:{Origin:origin,Authorization:'Bearer '+id.repeat(32)},body:JSON.stringify({op:'issue196',file,version,item,count})}),db,origin)
 assert.equal((await call('c',1,'arms-akm')).status,403)
 assert.equal((await call('a',1,'arms-akm')).status,200)
 assert.equal((await call('b',1,'gear-blanket')).status,409)
 assert.equal((await call('b',2,'invalid')).status,400)
 assert.equal((await call('b',2,'gear-blanket',-1)).status,400)
 assert.equal((await call('b',2,'gear-blanket',3)).status,200)
 assert.equal((await call('b',3,'gear-blanket',2)).status,200)
 assert.equal((await call('b',4,'gear-suppressor',2)).status,200)
 const saved=JSON.parse(sql.prepare('select data from files').get().data)
 assert.equal(saved.arms[0][0],'AKM')
 assert.equal(saved.gear[0][1],5)
 assert.equal(saved.gear.find(row=>row[0]==='Suppressor')[1],2)
 assert.equal(saved.stress,2)
 assert.equal(saved.fieldBase196,1)
 console.log(list.length,'entries, permissions, version conflicts, stock and stacking passed')
}
test().catch(e=>{console.error(e);process.exitCode=1})
const reloads=new Function(src.slice(src.indexOf('function reloads196'),src.indexOf('function refresh(u,f)'))+';return reloads196')()
for(const w of f.arms){
 const spares=reloads(f,{w})
 assert.equal(spares.length,1,w[0])
 assert.ok(spares[0][0].endsWith(' · '+w[0]))
}
