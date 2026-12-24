// One read per active room refresh, shared by all seats.
async function fieldClock(db,crew){
 const rows=await db.prepare(`SELECT coalesce(json_extract(r.data,'$[#-1].clock'),json_extract(r.data,'$.conditions.time')) time,
 l.file,f.version,CASE WHEN json_extract(f.data,'$.lastIssue196')=f.version THEN json_extract(f.data,'$.fieldBase196') END base, c.tick-coalesce(n.fed,c.tick) hungryMinutes,c.tick-coalesce(n.watered,c.tick) thirstyMinutes,json_extract(f.data,'$.damage') damage,json_extract(f.data,'$.dead') dead,json_extract(f.data,'$.canteenLitres') canteen,
 (SELECT sum(json_extract(j.value,'$[1]')) FROM json_each(f.data,'$.gear') j WHERE json_extract(j.value,'$[0]')='Water ration' AND coalesce(json_extract(j.value,'$[3]'),'')<>'Stored') waterRations,coalesce(k.until_tick>c.tick,0) forced,c.tick-a.rested>=1440 AND (a.bed IS NULL OR c.tick-a.bed<360) deprived,
 json_extract(f.data,'$.stress') stress FROM rest_clock c LEFT JOIN road_campaign r USING(crew)
 LEFT JOIN bm_links l ON l.crew=c.crew LEFT JOIN rest_actor a ON a.crew=c.crew AND a.file=l.file LEFT JOIN provision_actor n ON n.crew=c.crew AND n.file=l.file LEFT JOIN sleep_lock k ON k.crew=c.crew AND k.file=a.file LEFT JOIN files f ON f.id=l.file WHERE c.crew=?`).bind(crew).all()
 return rows.results
}
