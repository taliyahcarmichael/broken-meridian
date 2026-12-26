function createSite({seed,type,clutter,wear,history,supplies,encounter='Empty',mapSize}){
 if(type==='Region'){
  if(![512,1024,2048].includes(Number(mapSize)))throw Error('Invalid region size')
  const base=forestPlan({seed,clutter,mapSize}),W=base.width,H=base.height
  const sites=[]
  // Bound the existing 32-bit door/light protocol to three furnished plots.
  const list=[['Petrol station','Fuel station',W*.17],['Farmhouse','Village farmhouse',W*.65-650],['Roadside store','Village trading post',W*.65+650]]
  for(const [i,[kind,label,cx]] of list.entries()){
   const plan=createSite({type:kind,seed:(seed+Math.imul(i+1,0x9e3779b1))>>>0,clutter,wear,history,supplies,encounter:'Empty'})
   sites.push({label,x:Math.round(cx-plan.width/2),y:H/2-plan.road[1]-plan.road[3]/2,plan})
  }
  const regional={...base,type:'Region',streamVersion:1,sites,checkpoint:{x:Math.round(W*.49),y:H/2},dressing:{history:history||'Abandoned'}}
  makeRegion(regional)
  return regional
 }
 if(type==='Forest')return forestPlan({seed,clutter,mapSize})
 if((type!=='Motel'&&!Object.hasOwn(MeridianRooms.types,type))||!Number.isSafeInteger(seed)||seed<0||seed>4294967295||!['Scarce','Standard','Abundant'].includes(supplies))throw Error('Invalid settings')
 const assets=siteData.map(([key,role,w,h,samples,f])=>({key,id:key,role,rect:[0,0,w,h],samples,sheet:f?'bs_floors_walls':'objects',aliases:[]}))
 const reg=MeridianRooms.registry({assets,sheets:{objects:true,bs_floors_walls:true},spacing:{'desk-seat':[423,28],'sink-wc':[46,37],'tools-crate':[17,62],'bed-locker':[3,64]}})
 installFurniture(reg,history||'Abandoned')
 const p=MeridianRooms.dress(reg,type==='Motel'?motelSite(reg,seed,history):MeridianRooms.site(reg,seed,1,'auto',type),{clutter,wear,history})
 p.furnishing=2
 Salvage.open(p,supplies);Utilities.install(p)
 for(const entry of p.loot)if(entry[5].endsWith(' · Fridge')){
  if(p.dressing.history==='Occupied')entry[6].fresh=supplies==='Abundant'?3:1
  if(p.dressing.history==='Abandoned')entry[6].spoiled=1
 }
 p.utilities.doors.push(...p.links)
 populateSite(p,encounter)
 return p
}
async function manageSites(db,q,body,crew,gm,send,fail){
 const {scene,create,remove,readSite}=body
 if(!gm&&(scene!==undefined||create||remove))return fail('GM access required',403)
 await db.prepare('CREATE TABLE IF NOT EXISTS campaign_stage(crew TEXT PRIMARY KEY,scene TEXT NOT NULL)').run()
 await db.prepare('CREATE TABLE IF NOT EXISTS generated_sites(crew TEXT,scene TEXT,name TEXT,plan TEXT,deleted INTEGER DEFAULT 0,PRIMARY KEY(crew,scene))').run()
 let created
 if(create){
  const name=String(create.name||'').trim()
  if(!/^[\p{L}\p{N} .,'’()_-]{1,48}$/u.test(name))return fail('Use a short name with letters, numbers or simple punctuation.',400)
  let plan
  try{plan=createSite(create)}catch{return fail('Could not place this site. Try another seed.',400)}
  created='gen-'+crypto.randomUUID()
  await q('INSERT INTO generated_sites(crew,scene,name,plan) VALUES(?,?,?,?)',crew,created,name,JSON.stringify(plan)).run()
 }else if(remove){
  const result=await q("UPDATE generated_sites SET deleted=1 WHERE crew=? AND scene=? AND deleted=0 AND NOT EXISTS(SELECT 1 FROM campaign_stage WHERE crew=? AND scene=?)",crew,remove,crew,remove).run()
  if(!result.meta.changes)return fail('Switch to another scene before deleting a saved site.',409)
 }else if(scene!==undefined){
  const result=await q("INSERT INTO campaign_stage SELECT ?,? WHERE ? IN ('arrival','highway-stop','theatre') OR EXISTS(SELECT 1 FROM generated_sites WHERE crew=? AND scene=? AND deleted=0) ON CONFLICT(crew) DO UPDATE SET scene=excluded.scene",crew,scene,scene,crew,scene).run()
  if(!result.meta.changes)return fail('Scene unavailable',404)
 }
 const active=(await q('SELECT scene FROM campaign_stage WHERE crew=?',crew).first())?.scene||'theatre'
 if(readSite){
  const plan=await readGenerated(db,crew,readSite,gm)
  return plan?send({plan}):fail('Site unavailable',404)
 }
 const sites=(await q('SELECT scene,name FROM generated_sites WHERE crew=? AND deleted=0 AND (?=1 OR scene=?) ORDER BY rowid DESC',crew,gm?1:0,active).all()).results
 return send({scene:active,gm:!!gm,sites,created})
}
