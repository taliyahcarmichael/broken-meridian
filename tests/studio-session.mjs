import {DatabaseSync} from 'node:sqlite'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const {default:worker}=await import(pathToFileURL(process.argv[2]))
const db=new DatabaseSync(':memory:')
db.exec('CREATE TABLE seats(id TEXT,name TEXT,crew TEXT,token TEXT); CREATE TABLE orsa117_access(crew TEXT); INSERT INTO orsa117_access VALUES(1)')
const keys=['1','2','3'].map(x=>x.repeat(32))
keys.forEach((key,i)=>db.prepare('INSERT INTO seats VALUES(?,?,?,?)').run(String(i),'Test',i===2?'b':'1',Array.from(createHash('sha256').update(key).digest()).join('-')))
const DB={prepare(sql){
 const stmt=db.prepare(sql)
 let args=[]
 return {bind(...values){args=values;return this},first:()=>stmt.get(...args),run:()=>stmt.run(...args),all:()=>({results:stmt.all(...args)})}
}}
const origin='https://example.test'
const request=(op,key,source=origin)=>worker.fetch(new Request(origin+'/api/studio/'+op,{method:op==='live'?'GET':'POST',headers:{Origin:source,...key?{Authorization:'Bearer '+key}:{}},body:op==='live'?undefined:JSON.stringify({npc:'operator',voice:'af_test/1'})}),{DB},{})
for(const op of ['desk','cast','air','stop']){
 for(const [key,status] of [[null,401],['f'.repeat(32),401],[keys[1],403],[keys[2],403]])assert.equal((await request(op,key)).status,status,op)
 assert.equal((await request(op,keys[0],'https://other.test')).status,403)
}
assert.equal((await request('cast',keys[0])).status,200)
assert.equal((await (await request('desk',keys[0])).json()).casting[0].npc,'operator')
assert.equal((await request('live')).status,200)
db.exec('DELETE FROM orsa117_access')
assert.equal((await request('desk',keys[0])).status,403)
console.log('GM session, rejected roles, origins, revocation and public listening passed')
