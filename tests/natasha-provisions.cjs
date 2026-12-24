const fs=require('node:fs'),assert=require('node:assert/strict'),{DatabaseSync}=require('node:sqlite')
const runtime=Function(fs.readFileSync(process.argv[2],'utf8').split('// Bundled field runtime')[1]+';return {fieldRoom194,fieldClock,ensureRestClock,actorRestStatus}')()
const sql=new DatabaseSync(':memory:')
const db={prepare(s){const st=sql.prepare(s);let a=[];return {bind(...v){a=v;return this},first:()=>st.get(...a),run:()=>st.run(...a),all:()=>({results:st.all(...a)})}}}
;(async()=>{
 const crew='workshop-test',file='natasha',sheet=()=>JSON.parse(sql.prepare('SELECT data FROM files WHERE id=?').get(file).data),qty=name=>sheet().gear.find(row=>row[0]===name)[1]
 const actor=JSON.parse(fs.readFileSync('public/natasha216.json'))
 sql.exec('CREATE TABLE files(id PRIMARY KEY,data,version);CREATE TABLE bm_links(crew,file)')
 sql.prepare('INSERT INTO files VALUES(?,?,1)').run(file,JSON.stringify(actor));sql.prepare('INSERT INTO bm_links VALUES(?,?)').run(crew,file)
 await runtime.ensureRestClock(db,crew)
 const clock=(day,time='06:00')=>sql.prepare('INSERT INTO road_campaign VALUES(?,1,?) ON CONFLICT(crew) DO UPDATE SET rev=rev+1,data=excluded.data').run(crew,JSON.stringify({conditions:{date:'0218-10-'+day,time}}))
 const host={agents:new Map(),sender:()=>()=>{},provision:(file,k,n)=>sql.prepare('INSERT INTO '+(k==='damage'?'field_damage_event':'provision_event')+' VALUES(?,?,?,?,?)').run(crypto.randomUUID(),crew,file,k,n)}
 const world=runtime.fieldRoom194('arrival',2500,{host,read:()=>null,write:()=>{},status:()=>''},[])
 let packet
 const a=world.join(x=>{if(x.players)packet=x},false,file,{id:file,name:actor.name,sprite:'natasha',grades:actor,gear:{bag:{food:4},owned:Array(13).fill(false),loaded:Array(13).fill(0),reserve:Array(13).fill(0),slot:0}})
 const sync=async()=>{world.campaign(await runtime.fieldClock(db,crew));world.broadcast()}
 clock(10);await sync();clock(11);await sync()
 assert.equal(sheet().Starving,true);assert.equal(sheet().Dehydrated,true);assert.equal(sheet().damage,1)
 assert.throws(()=>sql.exec("UPDATE files SET data=json_set(data,'$.damage',0)"),/damage can heal/)
 a.receive({cmd:'use',item:'food',epoch:packet.epoch});assert.equal(qty('Food ration'),3);assert.equal(sheet().Starving,false)
 a.receive({cmd:'tractor',key:'drinkWater',epoch:packet.epoch});assert.equal(qty('Water ration'),3.75);assert.equal(sheet().Dehydrated,false);assert.equal(sheet().canteenLitres,4.5)
 for(let i=0;i<3;i++)a.receive({cmd:'tractor',key:'drinkWater',epoch:packet.epoch})
 assert.equal(qty('Water ration'),3);assert.equal(sheet().canteenLitres,3)
 assert.equal((await runtime.actorRestStatus(db,crew,file,null,x=>x)).waterRemaining,1440)
 sql.exec('SAVEPOINT fire_check')
 const operator=host.dump().seats.find(s=>s.file===file).p
 const damageBefore=sheet().damage,foodBefore=qty('Food ration')
 operator.health=4;operator.fireDie200=8;operator.fireWait200=-1;operator.forcedSleep=false
 const random=Math.random
 try{Math.random=()=>0.8;world.broadcast()}finally{Math.random=random}
 assert.equal(sheet().damage,damageBefore+2)
 assert.equal(qty('Food ration'),foodBefore)
 assert.equal(sql.prepare('SELECT file FROM field_damage_event').get().file,file)
 assert.equal(sql.prepare("SELECT file FROM provision_event WHERE kind='food'").get().file,file)
 assert.equal(sql.prepare('SELECT count(*) n FROM files').get().n,1)
 console.log('Ration and Workshop fire damage persisted to the same Personnel ID')
 sql.exec('ROLLBACK TO fire_check;RELEASE fire_check')
 clock(10);clock(11);assert.equal(sheet().damage,1)
 clock(15);assert.equal(sheet().damage,5);assert.equal(sheet().dead,false);clock(16);assert.equal(sheet().dead,true)
 // Replay an independent campaign with water supplied throughout.
 sql.exec("DELETE FROM provision_actor;DELETE FROM rest_clock;DELETE FROM road_campaign;DELETE FROM sleep_lock;DELETE FROM rest_actor;DELETE FROM files")
 sql.prepare('INSERT INTO files VALUES(?,?,1)').run(file,JSON.stringify(actor))
 await runtime.ensureRestClock(db,crew);clock(10)
 const drink=()=>sql.prepare("INSERT INTO provision_event VALUES(?,?,?,'drink',1)").run(crypto.randomUUID(),crew,file)
 for(let d=10;d<24;d++){clock(d,'18:00');drink();clock(d+1);drink();if(d===15)assert.equal(sheet().damage,0);if(d===16)assert.equal(sheet().damage,1)}
 assert.equal(sheet().damage,2);assert.equal(sheet().Dehydrated,false);assert.equal(sheet().Starving,true)
 console.log('Weekly starvation damage with daily water passed')
 console.log('Natasha Workshop: actual ration/canteen commands, Personnel inventory, daily damage, healing guard, rewind, incapacitation and death passed')
})().catch(e=>{console.error(e);process.exitCode=1})
