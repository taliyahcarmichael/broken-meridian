async function readGenerated(db,crew,scene,gm){
 if(typeof scene!=='string'||!/^gen-[a-f0-9-]{36}$/.test(scene))return null
 const row=await db.prepare('SELECT plan FROM generated_sites WHERE crew=? AND scene=? AND deleted=0 AND (?=1 OR EXISTS(SELECT 1 FROM campaign_stage WHERE crew=? AND scene=?))').bind(crew,scene,gm?1:0,crew,scene).first()
 return row?JSON.parse(row.plan):null
}
