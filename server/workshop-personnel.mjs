// Included in the Pages Worker. The caller authenticates the crew and GM seat.
async function restoreWorkshopPersonnel(db,q,user,source){
 if(!user.gm)return
 const {crew,id}=user
 if(!await q("SELECT 1 FROM sqlite_master WHERE type='table' AND name='orsa117_access'").first()||
    !await q('SELECT 1 FROM orsa117_access WHERE crew=?',crew).first())return
 await db.prepare('CREATE TABLE IF NOT EXISTS workshop_personnel(crew TEXT PRIMARY KEY,file TEXT)').run()
 const marker=await q('SELECT file FROM workshop_personnel WHERE crew=?',crew).first()
 const match="(json_extract(f.data,'$.serial')='VF · BZ-086' OR lower(f.name)='natalia dmitrievna')"
 const rows=(await q('SELECT f.id,f.owner,l.controller,l.seat FROM bm_links l JOIN files f ON f.id=l.file WHERE l.crew=? AND '+match+' ORDER BY f.id',crew).all()).results
 const starter=rows.find(r=>r.id===marker?.file&&r.seat===id&&!r.controller&&/^[a-f0-9-]{36}$/.test(r.owner))
 if(marker&&!rows.length)return
 let file=rows.find(r=>r!==starter&&r.id===marker?.file)?.id||rows.find(r=>r!==starter)?.id
 if(!file&&source&&/^[a-f0-9-]{36}$/.test(source.id)&&/^[a-f0-9]{64}$/.test(source.key)){
  const proof=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('Bearer '+source.key)))).join('-')
  file=(await q('SELECT f.id FROM files f WHERE f.id=? AND f.owner=? AND '+match+' AND NOT EXISTS(SELECT 1 FROM bm_links WHERE file=f.id)',source.id,proof).first())?.id
 }
 if(!file){
  const table='bm_'+crew+'_vtt_users'
  if(await q("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?",table).first()){
   file=(await q('SELECT f.id FROM files f JOIN '+table+' u ON u.hero=f.id WHERE '+match+' AND NOT EXISTS(SELECT 1 FROM bm_links WHERE file=f.id) ORDER BY f.id LIMIT 1').first())?.id
  }
 }
 file??=starter?.id
 if(!file)return
 if(file===marker?.file)return
 const changes=[]
 if(!rows.some(r=>r.id===file))changes.push(q('INSERT OR IGNORE INTO bm_links(file,crew,seat,controller) VALUES(?,?,?,NULL)',file,crew,id))
 if(starter&&starter.id!==file)changes.push(q('DELETE FROM bm_links WHERE file=? AND crew=? AND seat=? AND controller IS NULL AND EXISTS(SELECT 1 FROM bm_links WHERE file=? AND crew=?)',starter.id,crew,id,file,crew))
 changes.push(q('INSERT INTO workshop_personnel SELECT ?,? WHERE EXISTS(SELECT 1 FROM bm_links WHERE file=? AND crew=?) ON CONFLICT(crew) DO UPDATE SET file=excluded.file',crew,file,file,crew))
 await db.batch(changes)
}
