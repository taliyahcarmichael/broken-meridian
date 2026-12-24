// One read per active room refresh, shared by all seats.
async function fieldClock(db,crew){
 const rows=await db.prepare(`SELECT coalesce(json_extract(r.data,'$[#-1].clock'),json_extract(r.data,'$.conditions.time')) time,
 a.file,coalesce(k.until_tick>c.tick,0) forced,c.tick-a.rested>=1440 AND (a.bed IS NULL OR c.tick-a.bed<360) deprived,
 json_extract(f.data,'$.stress') stress FROM rest_clock c LEFT JOIN road_campaign r USING(crew)
 LEFT JOIN rest_actor a USING(crew) LEFT JOIN sleep_lock k ON k.crew=c.crew AND k.file=a.file LEFT JOIN files f ON f.id=a.file WHERE c.crew=?`).bind(crew).all()
 return rows.results
}
