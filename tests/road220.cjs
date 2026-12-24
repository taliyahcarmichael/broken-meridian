// node server/deploy.mjs /tmp/field.mjs && node tests/road220.cjs /tmp/field.mjs
const {DatabaseSync}=require('node:sqlite'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
const w=(await import(pathToFileURL(process.argv[2]))).default
const sql=new DatabaseSync(':memory:'),crew='123456789abcdef0',table='bm_'+crew+'_vtt_station'
const db={prepare(s){const st=sql.prepare(s);let args=[];return {bind(...a){args=a;return this},first:async()=>st.get(...args),all(){return {results:st.all(...args)}},run(){return st.run(...args)}}},
 async batch(list){sql.exec('BEGIN');try{const results=list.map(q=>q.all());sql.exec('COMMIT');return results}catch(e){sql.exec('ROLLBACK');throw e}}}
sql.exec('CREATE TABLE seats(id,name,crew,token);CREATE TABLE bm_links(file,crew,seat,controller);CREATE TABLE files(id,name,data,version,updated);CREATE TABLE field193(crew,scene,version,raw,updated)')
for(const id of ['a','b','c']){
 const token=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id.repeat(32))))).join('-')
 sql.prepare('insert into seats values(?,?,?,?)').run(id,id,crew,token)
 if(id==='a')continue
 sql.prepare('insert into bm_links values(?,?,?,?)').run(id,crew,id,id)
 sql.prepare('insert into files values(?,?,?,1,0)').run(id,id,JSON.stringify({name:id,AGL:'B',Driving:'C',INT:'B',Recon:'D',arms:[['Rifle','Long','9',5,5,4]],gear:[['Food ration',3,.25,'Backpack'],['Water ration',3,.5,'Combat']]}))
}
const v={kit:[],fuel:100,engine:3,swift:{fuel:50,engine:2},trailer:{attached:false}}
sql.prepare("insert into field193 values(?,'arrival',1,?,0)").run(crew,JSON.stringify({tractor:v,runtime194:{state:{truck173:v}}}))
const call=async(id,body,method='POST',path='/api/journey')=>{
 const r=await w.fetch(new Request('https://test'+path,{method,headers:{Authorization:'Bearer '+id.repeat(32),Origin:'https://test','Content-Type':'application/json'},body:JSON.stringify(body)}),{DB:db})
 const d=await r.json()
 assert.equal(r.status,200,JSON.stringify(d).slice(0,120))
 return d
}
const trip={date:'0218-10-18',clock:'22:05',phase:2,day:3,temp:4,sky:'Rain',progress:0,tasks:['Watch','Driving'],history:[],stops:[0,10,20].map(km=>({name:'A',marks:[],km,terrain:'Road'}))}
await call('a',{rev:0,trips:[trip]},'PUT')
const shift={op:'shift',rev:1,files:['c','b'],key:'tractor',cost:4,drive:true}
const first=await call('a',shift)
assert(first.waiting)
assert.equal((await call('a',shift)).serial,first.serial)
const current=()=>sql.prepare('select * from '+table).get()
const fleet=()=>JSON.parse(sql.prepare('select raw from field193').get().raw)
const sheet=()=>JSON.parse(sql.prepare("select data from files where id='b'").get().data)
const request=(id,action,more={})=>call(id,{op:'station219',action,rev:current().rev,...more},'POST','/api/actors')
const pin=()=>sql.prepare("update "+table+" set data=json_set(data,'$.roll',json(?))").run(JSON.stringify({values:[1,4],pushed:false,total:0}))
assert.equal((await request('b','open')).state.skill,'Driving')
await request('b','roll')
pin()
const pushed=(await request('b','push')).state.roll
assert.equal(fleet().tractor.damage199.tractor.rel,5-pushed.cost)
assert.equal(fleet().runtime194.state.truck173.damage199.tractor.rel,5-pushed.cost)
assert.equal(sheet().damage,undefined)
assert.equal((await request('b','accept')).state.skill,'Recon')
assert.equal(fleet().tractor.fuel,100)
assert.equal(sheet().gear[0][1],3)
const watch=(await request('c','roll')).state.roll
const end=await request('c','accept')
assert(end.state.settled,JSON.stringify(end.state))
assert.equal(fleet().tractor.fuel,pushed.total?96:100)
assert.equal(sheet().gear[0][1],2)
const saved=JSON.parse(sql.prepare('select data from road_campaign').get().data)[0]
assert.deepEqual(saved.stops[0].marks[0].dice,pushed.values)
assert.deepEqual(saved.stops[saved.progress].marks.at(-1).dice,watch.values)
assert.equal(saved.clock,'04:05')
await request('a','start',{mode:'Individual',skill:'Ranged Combat',mod:0,help:0,target:1,title:'Fire',files:['b'],allow:true,gear:['arm:0']})
pin()
const weapon=(await request('b','push')).state.roll
assert.equal(sheet().arms[0][5],4-weapon.cost)
assert.equal(sheet().damage,undefined)
await request("b","accept")
const rig=fleet()
for(const truck of [rig.tractor,rig.runtime194.state.truck173])truck.damage199.tractor.rel=1
sql.prepare("update field193 set raw=?,version=version+1").run(JSON.stringify(rig))
const fuel=rig.tractor.fuel
await call("a",{...shift,rev:2})
pin()
await request("b","push")
assert.equal(fleet().tractor.damage199.tractor.rel,0)
await request("b","accept")
await request("c","roll")
assert((await request("c","accept")).state.settled)
assert.equal(fleet().tractor.fuel,fuel)
assert.equal(JSON.parse(sql.prepare("select data from road_campaign").get().data)[0].progress,saved.progress)
const campaign=JSON.parse(sql.prepare('select data from road_campaign').get().data)
campaign.at(-1).tasks=['Rest','Rest']
await call('a',{rev:3,trips:campaign},'PUT')
const slept=await call('a',{...shift,rev:4,drive:false,key:'foot',cost:0})
assert.equal(slept.rev,5)
const rest=sql.prepare('select rested,bed,tick from rest_actor join rest_clock using(crew) where file=?').get('b')
assert.equal(rest.rested,rest.tick);assert.equal(rest.bed,null)
assert(slept.trips.at(-1).stops.flatMap(stop=>stop.marks).some(mark=>mark.text.includes('Slept one shift')))
console.log('Shift dispatch, ordered owners, vehicle and weapon wear, final settlement and journal passed')
})().catch(e=>{console.error(e.stack.slice(0,580));process.exitCode=1})
