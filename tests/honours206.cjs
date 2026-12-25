// Run with Node 24 from the repository root.
const fs=require('node:fs')
;(async()=>{
const {DatabaseSync}=require('node:sqlite'),sql=new DatabaseSync(':memory:')
sql.exec("create table seats(id,name,crew,token);create table bm_links(crew,file,seat);create table files(id,name,data);insert into bm_links values('aaaaaaaaaaaaaaaa','abc','one');insert into files values('abc','Raven','{}')")
const db={prepare(s){const q=sql.prepare(s);let params=[];return {bind(...args){params=args;return this},first:()=>q.get(...params),all:()=>({results:q.all(...params)}),run:()=>q.run(...params)}}}
for(const id of ['a','b'])sql.prepare("insert into seats values(?,'name','aaaaaaaaaaaaaaaa',?)").run(id,Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id.repeat(32))))).join('-'))
const source=fs.readFileSync('public/_worker.js','utf8')
const api=eval(source.slice(source.indexOf('async function campaignSeat('),source.indexOf('const valoriaVerificationKey'))+'('+source.slice(source.indexOf('async function personnel69'),source.indexOf(" if(op==='list'",source.indexOf('async function personnel69')))+'})')
const call=(id,body)=>api(new Request('https://test/api/actors',{method:'POST',body:JSON.stringify(body),headers:{Authorization:'Bearer '+id.repeat(32),Origin:'https://test'}}),db,'https://test')
const assert=require('assert')
assert.equal((await call('b',{op:'honours',file:'abc',action:'remove'})).status,403)

const entry={op:'honours',action:'add',file:'abc',day:'0218-10-18',place:'Port Sava',note:'Remembered'}
assert.equal((await call('b',entry)).status,403)
assert.equal((await call('a',{...entry,file:'unknown'})).status,409)
assert.equal((await call('a',entry)).status,200)
assert.equal((await call('a',entry)).status,409)
sql.exec('delete from files')
assert.equal((await (await call('b',{op:'honours'})).json()).entries[0].name,'Raven')
assert.equal((await (await call('a',{...entry,action:'remove'})).json()).entries.length,0)
console.log('Memorial permissions, duplicates, retention and corrections passed')
})()
