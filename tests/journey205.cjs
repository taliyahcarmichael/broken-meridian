// Run with Node 24 from the repository root.
const fs=require('node:fs')
;(async()=>{
const {DatabaseSync}=require('node:sqlite'),sql=new DatabaseSync(':memory:')
sql.exec('create table seats(id,crew,token)')
const db={prepare(s){const q=sql.prepare(s);let params=[];return {bind(...args){params=args;return this},first:()=>q.get(...params),run:()=>q.run(...params)}}}
for(const id of ['a','b'])sql.prepare("insert into seats values(?,'crew',?)").run(id,Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id.repeat(32))))).join('-'))
const source=fs.readFileSync('public/_worker.js','utf8')
const api=eval('('+source.slice(source.lastIndexOf('async function journey205'))+')')
const call=(id,method='GET',body,path='')=>api(new Request('https://test/api/journey'+path,{method,body,headers:{Authorization:'Bearer '+id.repeat(32),Origin:'https://test'}}),db,'https://test')
const assert=require('assert')
assert.equal((await call('b','PUT','{}')).status,403)

const trips=[{date:'0218-10-18',day:1,phase:1,temp:-9,season:'Autumn',sky:'Snow',progress:0,history:[],tasks:[],stops:[{},{}]}]
const save=rev=>call('a','PUT',JSON.stringify({rev,trips}))
assert.equal((await save(0)).status,200)
assert.equal((await save(0)).status,409)
assert.equal((await save(1)).status,200)
assert.equal((await save(1)).status,409)
assert.equal((await call('b')).status,403)
assert.deepEqual(await (await call('b','GET',undefined,'?conditions')).json(),{rev:2,gm:false,trip:{},conditions:{date:'0218-10-18',day:1,time:'12:00',temp:-9,season:'Autumn',weather:'Snow'}})
assert.deepEqual((await (await call('a')).json()).trips,trips)
console.log('Journey access, conditions, persistence and revision checks passed')
})()
