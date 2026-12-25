// Included in the Pages Worker. The caller authenticates the crew and GM seat.
async function restoreWorkshopPersonnel(db,q,user,source){
 if(!user.gm)return
 const {crew,id}=user
 if(!/^[a-f0-9]{16}$/.test(crew))return
 const has=async table=>!!await q("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?",table).first()
 await db.prepare('CREATE TABLE IF NOT EXISTS workshop_personnel(crew TEXT PRIMARY KEY,file TEXT)').run()
 const repaired=await has("combat_roster_v3")&&await q("SELECT kept FROM combat_roster_v3 WHERE crew=?",crew).first()
 if(repaired?.kept&&await q("SELECT 1 FROM bm_links WHERE crew=? AND file=?",crew,repaired.kept).first())return
 const archived=repaired?new Set((await q("SELECT file FROM personnel_archive WHERE crew=?",crew).all()).results.map(r=>r.file)):new Set()
 const marker=await q('SELECT file FROM workshop_personnel WHERE crew=?',crew).first()
 const match="(json_extract(f.data,'$.serial')='VF · BZ-086' OR lower(f.name)='natalia dmitrievna')"
 const rows=(await q('SELECT f.id,f.owner,l.controller,l.seat FROM bm_links l JOIN files f ON f.id=l.file WHERE l.crew=? AND '+match+' ORDER BY f.id',crew).all()).results
 const starter=rows.find(r=>r.id===marker?.file&&r.seat===id&&!r.controller&&/^[a-f0-9-]{36}$/.test(r.owner))
 // Only accept a recovered ID when the crew already has a record of that exact file.
 const references=new Set()
 const sources=[
  ['field_damage_event','SELECT DISTINCT file FROM field_damage_event WHERE crew=?'],
  ['personnel_office','SELECT file FROM personnel_office WHERE crew=?'],
  ['field193',`SELECT DISTINCT json_extract(u.value,'$.sourceFile') file FROM field193 s,json_each(s.raw,'$.units') u WHERE s.crew=? AND s.scene IN ('workshop','arrival','highway-stop') AND json_valid(s.raw)`],
  ['bm_'+crew+'_vtt_users','SELECT hero file FROM bm_'+crew+'_vtt_users WHERE ? IS NOT NULL']
 ]
 for(const [table,query] of sources){
  if(!await has(table))continue
  const found=await q('SELECT f.id FROM files f JOIN ('+query+') ref ON ref.file=f.id WHERE '+match+' AND NOT EXISTS(SELECT 1 FROM bm_links other WHERE other.file=f.id AND other.crew<>?)',crew,crew).all()
  for(const r of found.results)if(!archived.has(r.id)&&r.id!==starter?.id)references.add(r.id)
 }
 let file=rows.find(r=>r!==starter&&r.id===marker?.file)?.id
 const linked=rows.filter(r=>r!==starter)
 if(!file&&linked.length===1)file=linked[0].id
 if(!file&&references.size===1)file=[...references][0]
 if(!file&&(linked.length>1||references.size>1))return
 if(!file&&source&&!archived.has(source.id)&&/^[a-f0-9-]{36}$/.test(source.id)&&/^[a-f0-9]{64}$/.test(source.key)){
  const proof=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('Bearer '+source.key)))).join('-')
  file=(await q('SELECT f.id FROM files f WHERE f.id=? AND f.owner=? AND '+match+' AND NOT EXISTS(SELECT 1 FROM bm_links WHERE file=f.id)',source.id,proof).first())?.id
 }
 file??=starter?.id
 if(!file)return
 if(file===marker?.file&&rows.some(r=>r.id===file))return
 const changes=[]
 if(!rows.some(r=>r.id===file))changes.push(q('INSERT OR IGNORE INTO bm_links(file,crew,seat,controller) VALUES(?,?,?,NULL)',file,crew,id))
 if(starter&&starter.id!==file)changes.push(q('DELETE FROM bm_links WHERE file=? AND crew=? AND seat=? AND controller IS NULL AND EXISTS(SELECT 1 FROM bm_links WHERE file=? AND crew=?)',starter.id,crew,id,file,crew))
 changes.push(q('INSERT INTO workshop_personnel SELECT ?,? WHERE EXISTS(SELECT 1 FROM bm_links WHERE file=? AND crew=?) ON CONFLICT(crew) DO UPDATE SET file=excluded.file',crew,file,file,crew))
 await db.batch(changes)
}
