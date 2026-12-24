// Included in the Pages Worker. The caller authenticates the crew and GM seat.
async function restoreWorkshopPersonnel(db,q,user,source){
 if(!user.gm)return
 const {crew,id}=user
 if(!await q("SELECT 1 FROM sqlite_master WHERE type='table' AND name='orsa117_access'").first()||
    !await q('SELECT 1 FROM orsa117_access WHERE crew=?',crew).first())return
 await db.prepare('CREATE TABLE IF NOT EXISTS workshop_personnel(crew TEXT PRIMARY KEY,file TEXT)').run()
 if(await q('SELECT 1 FROM workshop_personnel WHERE crew=?',crew).first())return
 const match="(json_extract(f.data,'$.serial')='VF · BZ-086' OR lower(f.name)='natalia dmitrievna')"
 const linked='SELECT f.id FROM bm_links l JOIN files f ON f.id=l.file WHERE l.crew=? AND '+match
 const existing=await q(linked,crew).first()
 if(existing){await q('INSERT OR IGNORE INTO workshop_personnel VALUES(?,?)',crew,existing.id).run();return}
 let file
 if(source&&/^[a-f0-9-]{36}$/.test(source.id)&&/^[a-f0-9]{64}$/.test(source.key)){
  const proof=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('Bearer '+source.key)))).join('-')
  file=(await q('SELECT f.id FROM files f WHERE f.id=? AND f.owner=? AND '+match+' AND NOT EXISTS(SELECT 1 FROM bm_links WHERE file=f.id)',source.id,proof).first())?.id
 }
 if(!file){
  const table='bm_'+crew+'_vtt_users'
  if(await q("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?",table).first()){
   file=(await q('SELECT f.id FROM files f JOIN '+table+' u ON u.hero=f.id WHERE '+match+' AND NOT EXISTS(SELECT 1 FROM bm_links WHERE file=f.id) ORDER BY f.id LIMIT 1').first())?.id
  }
 }
 const fresh=!file
 file??=crypto.randomUUID()
 const chosen='EXISTS(SELECT 1 FROM workshop_personnel WHERE crew=? AND file=?)'
 const statements=[q('INSERT OR IGNORE INTO workshop_personnel SELECT ?,? WHERE NOT EXISTS('+linked+')',crew,file,crew)]
 if(fresh)statements.push(q('INSERT OR IGNORE INTO files(id,owner,version,name,data,updated) SELECT ?,?,1,?,?,? WHERE '+chosen,file,crypto.randomUUID(),workshopPersonnelDossier.name,JSON.stringify({...workshopPersonnelDossier,id:file,wounds:[]}),Date.now(),crew,file))
 statements.push(q('INSERT OR IGNORE INTO bm_links(file,crew,seat,controller) SELECT ?,?,?,NULL WHERE '+chosen,file,crew,id,crew,file))
 await db.batch(statements)
}
