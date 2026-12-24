const assert=require('node:assert/strict'),fs=require('node:fs'),{DatabaseSync}=require('node:sqlite')
const dbSql=new DatabaseSync(':memory:')
dbSql.exec('CREATE TABLE orsa117_access(crew);CREATE TABLE files(id PRIMARY KEY,owner,version,name,data,updated); CREATE TABLE bm_links(file PRIMARY KEY,crew,seat,controller UNIQUE)')
const db={prepare(sql){let st=dbSql.prepare(sql),a=[];return {bind(...v){a=v;return this},first:()=>st.get(...a),run:()=>st.run(...a)}},batch(batch){dbSql.exec('BEGIN');try{batch.forEach(s=>s.run());dbSql.exec('COMMIT')}catch(e){dbSql.exec('ROLLBACK');throw e}}}
const q=(sql,...a)=>db.prepare(sql).bind(...a)
const dossier=require('../public/natasha216.json')
const repair=Function('workshopPersonnelDossier',fs.readFileSync('server/workshop-personnel.mjs','utf8')+';return restoreWorkshopPersonnel')(dossier)
;(async()=>{
 const user={id:'gm',crew:'aaaaaaaabbbbbbbb',gm:true}
 const count=()=>q('SELECT count(*) n FROM bm_links').first().n
 await repair(db,q,user);assert.equal(count(),0)
 q('INSERT INTO orsa117_access VALUES(?)',user.crew).run()
 await repair(db,q,{...user,gm:false});assert.equal(count(),0)
 const id=crypto.randomUUID(),key='1'.repeat(64),owner=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('Bearer '+key)))).join('-')
 q('INSERT INTO files VALUES(?,?,7,?,?,0)',id,owner,dossier.name,JSON.stringify({...dossier,stress:3})).run()
 await repair(db,q,user,{id,key});assert.equal(q('SELECT file FROM bm_links').first().file,id)
 assert.equal(q('SELECT version FROM files WHERE id=?',id).first().version,7)
 await repair(db,q,user);assert.equal(count(),1)
 dbSql.exec('DELETE FROM bm_links');await repair(db,q,user);assert.equal(count(),0)
 dbSql.exec('DELETE FROM workshop_personnel')
 await repair(db,q,user);assert.equal(count(),1);const row=q('SELECT * FROM files JOIN bm_links ON id=file').first()
 assert.equal(JSON.parse(row.data).call,'Natasha');assert.notEqual(row.id,id)
 console.log('Verified GM roster restoration, existing dossier identity, starter, permissions and intentional unlink')
})().catch(e=>{console.error(e);process.exitCode=1})
