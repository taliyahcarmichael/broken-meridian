const assert=require('node:assert/strict'),fs=require('node:fs'),{DatabaseSync}=require('node:sqlite')
const {ensureRestClock,actorRestStatus,fieldClock,fieldRoom194}=Function(fs.readFileSync(process.argv[2],'utf8').split('// Bundled field runtime')[1]+';return {ensureRestClock,actorRestStatus,fieldClock,fieldRoom194}')()
const sql=new DatabaseSync(':memory:')
const db={prepare(s){const st=sql.prepare(s);let args=[];return {bind(...v){args=v;return this},first:()=>st.get(...args),run:()=>st.run(...args),all:()=>({results:st.all(...args)})}}}
;(async()=>{
 sql.exec('CREATE TABLE files(id PRIMARY KEY,data,version);CREATE TABLE bm_links(crew,file);')
 const actor=JSON.parse(fs.readFileSync('public/natasha216.json'))
 sql.prepare('INSERT INTO files VALUES(?,?,1)').run('natasha',JSON.stringify({...actor,stress:0}))
 sql.exec("INSERT INTO bm_links VALUES('test','natasha')")
 await ensureRestClock(db,'test')
 const clock=(day,time)=>sql.prepare("INSERT INTO road_campaign VALUES('test',1,?) ON CONFLICT(crew) DO UPDATE SET data=excluded.data,rev=rev+1").run(JSON.stringify({conditions:{date:'0218-10-'+day,time}}))
 const status=mode=>actorRestStatus(db,'test','natasha',mode,v=>v)
 clock(10,'06:00')
 let packet
 const world=fieldRoom194('arrival',2500,{read:()=>null,write:()=>{},status:()=>''},[])
 const a=world.join(d=>{if(d.players)packet=d},false,'natasha',{id:'natasha',sprite:'natasha',name:actor.name,grades:actor})
 const sync=async()=>{world.campaign(await fieldClock(db,'test'));world.broadcast();return packet.players.find(p=>p.id===packet.id)}
 for(let i=1;i<=5;i++){clock(10+i,'06:00');assert.equal((await status()).stress,i);assert.equal(!!(await sync()).forcedSleep,i===5)}
 const p=await sync();a.receive({cmd:'fire',epoch:packet.epoch,distance:60});assert.equal((await sync()).ammo,p.ammo)
 clock(15,'11:59');assert.equal((await status('wake')).forced,1)
 clock(15,'12:00');assert.equal((await status('wake')).remaining,1440);assert.equal((await sync()).forcedSleep,false)
 clock(15,'06:00');clock(15,'12:00');assert.equal((await status()).stress,5)
 await status('sleep');clock(15,'18:00');assert.equal((await status()).stress,4)
 console.log('Natasha in Workshop: five missed days, collapse, blocked fire and waking, release, rewind and recovery passed')
})().catch(e=>{console.error(e);process.exitCode=1})
