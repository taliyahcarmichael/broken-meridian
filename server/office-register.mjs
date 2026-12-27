const aclSchema='CREATE TABLE IF NOT EXISTS actor_permissions(file TEXT,seat TEXT,level TEXT,PRIMARY KEY(file,seat))'
function actorAccess(alias){
 return `COALESCE((SELECT level FROM actor_permissions p WHERE p.file=${alias}.file AND p.seat=?1),CASE WHEN json_extract(f.data,'$.gmOnly') THEN 'none' WHEN ${alias}.seat=?1 THEN 'owner' ELSE 'viewer' END)`
}
async function actorPermission(db,q,user,b,send,fail){
 if(!user.gm)return fail('GM access required.',403)
 await ensurePersonnelRoster(db,q,user.crew)
 if(!await q('SELECT file FROM personnel_office WHERE file=? AND crew=?',b.file,user.crew).first())return fail('Unknown actor.',404)
 if(b.action==='set'){
  if(!['none','viewer','owner'].includes(b.level)||!await q('SELECT id FROM seats WHERE id=? AND crew=? AND id!=?',b.seat,user.crew,user.id).first())return fail('Invalid player or permission.')
  await q('INSERT INTO actor_permissions VALUES(?,?,?) ON CONFLICT(file,seat) DO UPDATE SET level=excluded.level',b.file,b.seat,b.level).run()
 }
 const players=await q(`SELECT s.id,s.name,COALESCE(p.level,CASE WHEN json_extract(f.data,'$.gmOnly') THEN 'none' WHEN o.seat=s.id THEN 'owner' ELSE 'viewer' END) level FROM personnel_office o JOIN files f ON f.id=o.file JOIN seats s ON s.crew=o.crew LEFT JOIN actor_permissions p ON p.file=o.file AND p.seat=s.id WHERE o.file=? AND o.crew=? AND s.id!=? ORDER BY s.name`,b.file,user.crew,user.id).all()
 return send({players:players.results})
}
async function ensurePersonnelRoster(db,q,crew){
 await db.batch([
  q(aclSchema),
  q('CREATE TABLE IF NOT EXISTS files(id TEXT PRIMARY KEY,owner TEXT,version INTEGER,name TEXT,data TEXT,updated INTEGER)'),
  q('CREATE TABLE IF NOT EXISTS bm_links(file TEXT PRIMARY KEY,crew TEXT,seat TEXT,controller TEXT UNIQUE)'),
  q('CREATE TABLE IF NOT EXISTS personnel_office(file TEXT PRIMARY KEY,crew TEXT,seat TEXT)'),
  q('CREATE TABLE IF NOT EXISTS personnel_intake(crew TEXT,seat TEXT,rev INTEGER,data TEXT,PRIMARY KEY(crew,seat))'),
  q('CREATE TABLE IF NOT EXISTS personnel_natasha(crew TEXT PRIMARY KEY,file TEXT UNIQUE)')
 ])
 await q('INSERT OR IGNORE INTO personnel_office SELECT file,crew,seat FROM bm_links WHERE crew=?',crew).run()
 await q('INSERT OR IGNORE INTO bm_links(file,crew,seat,controller) SELECT o.file,o.crew,o.seat,NULL FROM personnel_office o JOIN files f ON f.id=o.file WHERE o.crew=?',crew).run()
 // Attach once by unique roster name. Preserve uploaded portraits and field issue continuity.
 await q(`UPDATE files SET
 data=json_set(CASE WHEN json_extract(data,'$.lastIssue196')=version
   THEN json_set(data,'$.lastIssue196',version+1) ELSE data END,
   '$.sprite','pc01','$.photo',CASE WHEN coalesce(json_extract(data,'$.photo'),'') IN ('','/signal.webp')
   THEN '/assets/pc01/portrait.webp' ELSE json_extract(data,'$.photo') END),
 version=version+1,updated=?2
 WHERE id=(SELECT min(f.id) FROM personnel_office o JOIN files f ON f.id=o.file
   WHERE o.crew=?1 AND lower(trim(f.name))='nikolai morozov'
   HAVING count(*)=1)
 AND coalesce(json_extract(data,'$.sprite'),'')!='pc01'`,crew,Date.now()).run()
}
// Only the original, unambiguous combat playtest has these starter records.
async function restoreCombatRoster(db,q,user){
 const {crew,id,gm}=user
 if(!gm||!await q("SELECT 1 FROM sqlite_master WHERE name='orsa117_access'").first())return
 const campaign=await q('SELECT crew FROM orsa117_access LIMIT 2').all()
 if(campaign.results.length!==1||campaign.results[0].crew!==crew)return
 await q('CREATE TABLE IF NOT EXISTS combat_roster_v3(crew TEXT PRIMARY KEY,run TEXT,kept TEXT)').run()
 if(await q('SELECT 1 FROM combat_roster_v3 WHERE crew=?',crew).first())return
 await restoreWorkshopPersonnel(db,q,user)
 await ensurePersonnelRoster(db,q,crew)
 const roster=(await q(`SELECT f.id,f.name,f.version,o.seat,l.controller,
  json_extract(f.data,'$.serial') serial,json_extract(f.data,'$.call') callsign,
  json_type(f.data,'$.orsa127')='object' synced,
  EXISTS(SELECT 1 FROM personnel_natasha WHERE file=f.id AND crew=o.crew) starter
  FROM personnel_office o JOIN files f ON f.id=o.file
  LEFT JOIN bm_links l ON l.file=f.id AND l.crew=o.crew
  WHERE o.crew=? ORDER BY l.controller IS NOT NULL DESC,synced DESC,f.version DESC,starter ASC,f.updated DESC,f.id`,crew).all()).results
 const natalias=roster.filter(r=>r.serial==='VF · BZ-086'||r.name.trim().toLowerCase()==='natalia dmitrievna')
 const kept=natalias[0]
 const run=crypto.randomUUID()
 await q("CREATE TABLE IF NOT EXISTS personnel_archive(file TEXT PRIMARY KEY,crew TEXT,seat TEXT,reason TEXT)").run()
 const guard='EXISTS(SELECT 1 FROM combat_roster_v3 WHERE crew=? AND run=?)'
 const ops=[
  q('INSERT OR IGNORE INTO combat_roster_v3 VALUES(?,?,?)',crew,run,kept?.id||null)
 ]
 // Detach only GM-owned, uncontrolled copies. Keep files and permissions intact.
 for(const r of roster){
  if(r.controller||r.seat!==id)continue
  const sample=r.name==='Anya Vesk'&&r.callsign==='Switch'&&r.serial==='VR · 0378'
  const duplicate=r!==kept&&r.name==='Natalia Dmitrievna'&&kept?.name===r.name&&r.callsign==='Natasha'&&r.callsign===kept.callsign&&kept.seat===id
  if(!sample&&!duplicate)continue
  ops.push(q(`INSERT OR IGNORE INTO personnel_archive SELECT file,crew,seat,? FROM bm_links WHERE file=? AND crew=? AND seat=? AND controller IS NULL AND ${guard}`,sample?'example':'duplicate',r.id,crew,id,crew,run))
  for(const table of ['bm_links','personnel_office'])ops.push(q(`DELETE FROM ${table} WHERE file=? AND crew=? AND EXISTS(SELECT 1 FROM personnel_archive WHERE file=? AND crew=?) AND ${guard}`,r.id,crew,r.id,crew,crew,run))
 }
 function issue(template){
  const file=crypto.randomUUID(),sheet={history:[],wounds:[],...template,id:file}
  ops.push(q(`INSERT INTO files SELECT ?,?,1,?,?,? WHERE ${guard}`,file,crypto.randomUUID(),sheet.name,JSON.stringify(sheet),Date.now(),crew,run),
   q(`INSERT INTO personnel_office SELECT ?,?,? WHERE ${guard}`,file,crew,id,crew,run),
   q(`INSERT INTO bm_links SELECT ?,?,?,NULL WHERE ${guard}`,file,crew,id,crew,run))
 }
 if(!kept&&!await q('SELECT 1 FROM personnel_natasha WHERE crew=?',crew).first())issue(officeNatasha)
 if(!roster.some(r=>r.serial===officeTereza.serial||r.name.trim().toLowerCase()===officeTereza.name.toLowerCase()))issue(officeTereza)
 await db.batch(ops)
}
// Personnel and unfinished enlistments belong to the authenticated campaign seat.
async function officeRegister(db,q,user,b,send,fail){
 const {crew,id,gm}=user
 await ensurePersonnelRoster(db,q,crew)
 if(['roster','natasha'].includes(b.action))await restoreCombatRoster(db,q,user)
 if(b.action==='natasha'){
  const match="(json_extract(f.data,'$.serial')='VF · BZ-086' OR lower(f.name)='natalia dmitrievna')"
  const existing=()=>q(`SELECT f.id FROM files f JOIN personnel_office o ON o.file=f.id LEFT JOIN bm_links l ON l.file=f.id WHERE o.crew=?2 AND ${match} AND (?3 OR ${actorAccess('o')}!='none') ORDER BY l.file IS NULL,f.id LIMIT 1`,id,crew,Number(gm)).first()
  let row=await existing()
  if(row&&b.auto)return send({file:row.id})
  if(row){if(gm)await q('INSERT OR IGNORE INTO bm_links SELECT file,crew,seat,NULL FROM personnel_office WHERE file=?',row.id).run();return send({file:row.id})}
  if(!gm)return fail('Ask the GM to add Natasha to this campaign.',403)
  await restoreWorkshopPersonnel(db,q,user)
  await q('INSERT OR IGNORE INTO personnel_office SELECT file,crew,seat FROM bm_links WHERE crew=?',crew).run()
  row=await existing();if(row)return send({file:row.id})
  if(await q('SELECT 1 FROM files f WHERE '+match+' AND NOT EXISTS(SELECT 1 FROM personnel_office o WHERE o.file=f.id) AND NOT EXISTS(SELECT 1 FROM bm_links l WHERE l.file=f.id)').first())return fail('An earlier Natasha dossier needs its campaign ownership recovered before it can be linked.',409)
  return fail('No existing Natasha dossier could be verified for this campaign.',404)
 }
 if(b.action==='intake'){
  const row=()=>q('SELECT rev,data FROM personnel_intake WHERE crew=? AND seat=?',crew,id).first()
  if(Object.hasOwn(b,'draft')){
   const body=JSON.stringify(b.draft)
   if(body.length>120000||!Number.isSafeInteger(b.rev))return fail('Invalid enlistment')
   const result=await q('INSERT INTO personnel_intake SELECT ?,?,1,? WHERE ?=0 OR EXISTS(SELECT 1 FROM personnel_intake WHERE crew=? AND seat=?) ON CONFLICT(crew,seat) DO UPDATE SET data=excluded.data,rev=rev+1 WHERE rev=? RETURNING rev',crew,id,body,b.rev,crew,id,b.rev).first()
   return result?send(result):fail('Enlistment changed in another session.',409)
  }
  const r=await row();return send({rev:r?.rev||0,draft:JSON.parse(r?.data||'null')})
 }
 if(b.action==='roster'){
  const rows=await q(`SELECT f.id,f.name,f.version,o.seat,l.file IS NOT NULL linked,${actorAccess('o')} access FROM personnel_office o JOIN files f ON f.id=o.file LEFT JOIN bm_links l ON l.file=f.id AND l.crew=o.crew WHERE o.crew=?2 AND (?3 OR access!='none') ORDER BY f.name`,id,crew,Number(gm)).all()
  return send({rows:rows.results.map(r=>({...r,edit:!!gm||r.access==='owner'})),gm:!!gm})
 }
 if(!/^[a-f0-9-]{36}$/.test(b.file||''))return fail('Invalid dossier')
 const f=b.file,row=await q(`SELECT f.*,o.seat,${actorAccess('o')} access FROM personnel_office o JOIN files f ON o.file=f.id WHERE o.crew=?2 AND o.file=?3`,id,crew,f).first()
 if(b.action==='read'){
  if(!row)return fail('Dossier unavailable.',404)
  const data=JSON.parse(row.data)
  if(row.access==='none'&&!gm)return fail('Dossier unavailable.',404)
  return send({file:data,version:row.version})
 }
 if(row&&!gm&&row.access==='none')return fail('Dossier unavailable.',404)
 if(row&&!gm&&row.access!=='owner')return fail('Owner or GM only.',403)
 if(b.action==='link'&&row){await q('INSERT OR IGNORE INTO bm_links VALUES(?,?,?,NULL)',f,crew,row.seat).run();return send({})}
 if(b.action==='delete'&&row){
  const r=await db.batch([q('DELETE FROM files WHERE id=? AND version=?',f,b.version),q('DELETE FROM bm_links WHERE file=? AND NOT EXISTS(SELECT 1 FROM files WHERE id=?)',f,f),q('DELETE FROM personnel_office WHERE file=? AND NOT EXISTS(SELECT 1 FROM files WHERE id=?)',f,f),q('DELETE FROM personnel_natasha WHERE file=? AND NOT EXISTS(SELECT 1 FROM files WHERE id=?)',f,f),q('DELETE FROM actor_permissions WHERE file=? AND NOT EXISTS(SELECT 1 FROM files WHERE id=?)',f,f)])
  return r[0].meta.changes?send({}):fail('Dossier changed.',409)
 }
 if(b.action==='claim'&&!row&&typeof b.key==='string'&&/^[0-9a-f]{64}$/.test(b.key)){
  const owner=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('Bearer '+b.key)))).join('-')
  const r=await q('INSERT OR IGNORE INTO personnel_office SELECT id,?,? FROM files WHERE id=? AND owner=? AND NOT EXISTS(SELECT 1 FROM bm_links WHERE file=?) RETURNING file',crew,id,f,owner,f).first()
  return r?send({}):fail('Dossier already assigned or ownership unavailable.',409)
 }
 if(b.action!=='save')return fail('Unknown dossier action')
 const d=b.data,rows=['arms','gear','service','history','journal','wounds'],scalar=v=>['boolean','number','string'].includes(typeof v)
 if(!d||d.id!==f||typeof d.name!=='string'||!Number.isSafeInteger(b.version)||!rows.every(k=>Array.isArray(d[k])&&d[k].length<=500&&d[k].every(a=>Array.isArray(a)&&a.length<=20&&a.every(scalar)))||Object.keys(d).some(k=>k.startsWith('_')||['prototype','constructor'].includes(k)||!scalar(d[k])&&!rows.includes(k)&&!(row&&JSON.stringify(d[k])===JSON.stringify(JSON.parse(row.data)[k])))||d.photo&&d.photo!=='/signal.webp'&&d.photo!=='/assets/pc01/portrait.webp'&&!/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(d.photo))return fail('Invalid Personnel dossier')
 if(!gm&&!!d.gmOnly!==!!(row&&JSON.parse(row.data).gmOnly))return fail('GM access required.',403)
 const raw=JSON.stringify(d);if(new TextEncoder().encode(raw).length>1550000)return fail('Portrait or dossier too large.',413)
 if(row){
  if(raw===row.data)return send({version:row.version})
  const r=await q('UPDATE files SET name=?,data=?,updated=?,version=version+1 WHERE id=? AND version=? RETURNING version',d.name,raw,Date.now(),f,b.version).first()
  return r?send(r):fail('Sheet changed on the server. Reopen it before editing.',409)
 }
 if(b.version!==0||await q('SELECT 1 FROM files WHERE id=?',f).first())return fail('Dossier already exists.',409)
 await db.batch([q('INSERT INTO files VALUES(?,?,1,?,?,?)',f,crypto.randomUUID(),d.name,raw,Date.now()),q('INSERT INTO personnel_office VALUES(?,?,?)',f,crew,id),q('INSERT INTO bm_links VALUES(?,?,?,NULL)',f,crew,id)])
 return send({version:1})
}
