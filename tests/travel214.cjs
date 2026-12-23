// node server/deploy.mjs /tmp/field.mjs && node tests/travel214.cjs /tmp/field.mjs
const {DatabaseSync}=require('node:sqlite'),fs=require('node:fs'),assert=require('node:assert/strict')
const source=fs.readFileSync(process.argv[2],'utf8')
const run=new Function(source.slice(source.indexOf("const stationTables219"),source.indexOf("async function personnel69"))+source.slice(source.indexOf('async function journey205('))+';return journey205')()
const sql=new DatabaseSync(':memory:')
sql.exec(`CREATE TABLE seats(id,crew,token);CREATE TABLE bm_links(file,crew,seat);CREATE TABLE files(id,name,data,version,updated);CREATE TABLE field193(crew,scene,version,raw,updated);
INSERT INTO bm_links VALUES('p','crew','a');INSERT INTO bm_links VALUES('d','crew','b');`)
let beforeBatch
const db={prepare(s){const st=sql.prepare(s);let args=[];return {bind(...a){args=a;return this},first(){return Promise.resolve(st.get(...args))},all(){return {results:st.all(...args)}},run(){return st.run(...args)}}},
 async batch(list){beforeBatch?.();beforeBatch=null;sql.exec('BEGIN');try{const results=list.map(q=>q.all());sql.exec('COMMIT');return results}catch(e){sql.exec('ROLLBACK');throw e}}}
async function call(method,body,id='a',path=''){
 return run(new Request('https://test/api/journey'+path,{method,headers:{Authorization:'Bearer '+id.repeat(32),Origin:'https://test'},body:JSON.stringify(body)}),db,'https://test')
}
async function seed(){
 for(const id of ['a','b'])sql.prepare("insert into seats values(?,'crew',?)").run(id,Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id.repeat(32))))).join('-'))
 const v={fuel:98,engine:3,swift:{fuel:82,engine:2},trailer:{attached:true},kit:[{loc:'cab',k:'plate'}]}
 sql.prepare("insert into field193 values('crew','arrival',1,?,0)").run(JSON.stringify({tractor:v,runtime194:{state:{truck173:v}}}))
 for(const id of ['p','d'])sql.prepare('insert into files values(?,?,?,1,0)').run(id,id==='p'?'Raven':'Moss',JSON.stringify({AGL:'A',Driving:'B',INT:'D',Recon:'F',gear:[['Food ration',2,.25,'Backpack'],['Water ration',2,.5,'Combat']]}))
}
const file=id=>JSON.parse(sql.prepare('select data from files where id=?').get(id).data)
const fleet=()=>JSON.parse(sql.prepare('select raw from field193').get().raw)
async function check(){
 await seed()
 // Exercise settlement retries with fixed accepted faces in the isolated database.
 let pass=true
 const post=async body=>{
  const r=await call('POST',body)
  if(!r.ok||!(await r.clone().json()).waiting)return r
  const stage=JSON.parse(sql.prepare('select data from bm_crew_vtt_station').get().data)
  stage.history=stage.road.checks.map(c=>({values:c.job==='Driving'?(pass?[12,10]:[1,1]):[6]}))
  stage.index=stage.history.length
  sql.prepare('update bm_crew_vtt_station set data=?').run(JSON.stringify(stage))
  return call('POST',body)
 }
 assert.equal((await call('POST',{op:'stores'},'b')).status,403)
 const stores=await (await post({op:'stores'})).json()
 assert.equal(stores.cars[1].burn,8.24)
 const trip={date:'0218-10-18',clock:'22:05',phase:2,day:3,temp:4,sky:'Rain',progress:0,tasks:['Driving','Watch'],history:[],stops:[0,10,20,30].map(km=>({name:'A',marks:[],km,terrain:'Road'}))}
 await call('PUT',{rev:0,trips:[trip]})
 const shift={op:'shift',rev:1,files:['p','d'],key:'tractor',cost:8.24,drive:true}
 beforeBatch=()=>sql.exec("UPDATE files SET version=version+1 WHERE id='p'")
 assert.equal((await post(shift)).status,409)
 assert.equal(file('d').gear[1][1],2)
 assert.equal(fleet().tractor.fuel,98)
 beforeBatch=()=>sql.exec("UPDATE field193 SET version=version+1,raw=json_set(raw,'$.runtime194.state.truck173.fuel',50)")
 assert.equal((await post(shift)).status,409)
 assert.equal(file('p').gear[1][1],2)
 sql.exec("UPDATE field193 SET raw=json_set(raw,'$.runtime194.state.truck173.fuel',98)")
 beforeBatch=()=>sql.exec("UPDATE field193 SET version=version+1,raw=json_set(raw,'$.other',42)")

 let outcome=await (await post(shift)).json()
 assert.equal(outcome.spent,8.24)
 assert.equal(outcome.trips[0].clock,'04:05')
 assert.equal(outcome.trips[0].day,4)
 assert.deepEqual(outcome.trips[0].stops[0].marks[0].dice,[12,10])
 assert.deepEqual(outcome.trips[0].stops[1].marks[0].dice,[6])
 assert.equal((await post(shift)).status,409)
 assert.equal(fleet().other,42)
 assert.equal(fleet().tractor.fuel,89.76)
 assert.equal(fleet().runtime194.state.truck173.fuel,89.76)
 assert.equal(file('p').gear[0][1],1)
 assert.equal(file('d').gear[1][1],1)
 Object.assign(shift,{key:'swift',cost:2,rev:2})
 await post(shift)
 assert.equal(fleet().tractor.swift.fuel,80)
 assert.equal(file('p').gear[0][1],1)
 pass=false
 await post({...shift,rev:3})
 assert.equal(fleet().tractor.swift.fuel,80)
 pass=true
 for(let rev=4;rev<=5;rev++)assert.equal((await post({...shift,rev,drive:false})).status,200)
 assert.equal(file('p').gear.length,0)
 for(let rev=6;rev<=8;rev++)assert.equal((await post({...shift,rev,drive:false})).status,200)
 assert.equal((await post({...shift,rev:9})).status,400)
 assert.equal(fleet().tractor.swift.fuel,80)
 console.log('Fleet, daily rations, duplicate requests, grades, failed driving and shortages passed')
}
if(require.main===module)check()
module.exports={seed,call,sql,file,fleet}
