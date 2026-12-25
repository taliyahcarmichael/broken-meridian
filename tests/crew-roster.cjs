const {DatabaseSync}=require('node:sqlite'),assert=require('node:assert/strict'),fs=require('node:fs')
const sql=new DatabaseSync(':memory:')
function q(query,...args){
 const stmt=sql.prepare(query)
 return {first:()=>stmt.get(...args),all:()=>({results:stmt.all(...args)}),run:()=>stmt.run(...args)}
}
const db={prepare:q,batch:ops=>ops.map(op=>op.run())}
const user={id:'gm',crew:'1234567890abcdef',gm:true}
const {ensure,restore,repair}=Function('officeTereza','officeNatasha',fs.readFileSync('server/office-register.mjs','utf8')+'\n'+fs.readFileSync('server/workshop-personnel.mjs','utf8')+';return {ensure:ensurePersonnelRoster,restore:restoreWorkshopPersonnel,repair:restoreCombatRoster}')(require('../server/tereza.json'),{name:'Natalia Dmitrievna'})
async function refresh(who=user){
 await restore(db,q,who)
 await ensure(db,q,who.crew)
 await repair(db,q,who)
}
;(async()=>{
 await ensure(db,q,user.crew)
 sql.exec("CREATE TABLE orsa117_access(crew TEXT);INSERT INTO orsa117_access VALUES('1234567890abcdef');CREATE TABLE combat_roster_repair_v2(crew TEXT PRIMARY KEY);INSERT INTO combat_roster_repair_v2 SELECT crew FROM orsa117_access")
 for(const [id,name,call,serial,version] of [['a','Anya Vesk','Switch','VR · 0378',1],['n1','Natalia Dmitrievna','Natasha','VF · BZ-086',1],['n2','Natalia Dmitrievna','Natasha','VF · BZ-086',8]]){
  q('INSERT INTO files VALUES(?,?,?,?,?,1)',id,'owner',version,name,JSON.stringify({id,name,call,serial})).run()
  q('INSERT INTO bm_links VALUES(?,?,?,NULL)',id,user.crew,user.id).run()
 }
 await refresh({...user,gm:false})
 assert.equal(q('SELECT count(*) n FROM files').first().n,3)
 await Promise.all([refresh(),refresh()])
 await refresh()
 for(const table of ['bm_links','personnel_office']){
  const rows=q('SELECT id,name,data FROM files JOIN '+table+' ON file=id ORDER BY name').all().results
  assert.deepEqual(rows.map(r=>r.name),['Natalia Dmitrievna','Tereza Vladimirovna'])
  assert.equal(rows[0].id,'n2')
  assert.equal(JSON.parse(rows[1].data).id,rows[1].id)
  assert.equal(JSON.parse(rows[1].data).arms[0][0],'SVD-63')
 }
 assert.equal(q('SELECT count(*) n FROM files').first().n,4)
 assert.equal(q('SELECT count(*) n FROM personnel_archive').first().n,2)
 console.log('Roster repair passed')
})()
