// The GM submits an intent. Resolve against the saved route, not client totals or dice.
async function travel214(req,db,crew,send,accepted=null){
 const fail=(error,status=400)=>send({error},status)
 const q=(sql,...args)=>db.prepare(sql).bind(...args)
 const input=accepted?.road.intent||await req.json().catch(()=>null)
 if(!input||!['stores','shift','free','trade','detour'].includes(input.op))return fail('Invalid journey command.')
 const {op,rev,key,drive,encounter}=input
 const die=g=>({A:12,B:10,C:8,D:6})[g]||0
 const jobs={
  Driving:['AGL','Driving','truck'],Watch:['INT','Recon','watch'],Repairs:['INT','Tech','tool'],
  Rest:['STR','Stamina','sleep'],Foraging:['INT','Survival','tree'],Fishing:['INT','Survival','fish'],
  Scrounging:['INT','Survival','food'],'First aid':['EMP','Medical Aid','cross']
 }
 const rows=(await q("SELECT f.id,f.version,f.name,json_remove(f.data,'$.photo') data FROM files f JOIN bm_links l ON l.file=f.id WHERE l.crew=? ORDER BY f.name",crew).all()).results
 const match=(r,k)=>Array.isArray(r)&&new RegExp('^'+k+' ration[s]?$','i').test(String(r[0]).trim())&&r[3]!=='Stored'&&Number(r[1])>=1&&Number.isSafeInteger(+r[1])
 const people=rows.map(r=>{
  const f=JSON.parse(r.data),gear=Array.isArray(f.gear)?f.gear:[]
  const stock=k=>gear.reduce((n,row)=>n+(match(row,k)?+row[1]:0),0)
  const grades=Object.fromEntries(Object.values(jobs).flatMap(([a,b])=>[a,b]).map(k=>[k,die(f[k])]))
  return {id:r.id,version:r.version,name:r.name,food:stock('Food'),water:stock('Water'),grades,until:f.roadPaid214||0}
 })
 const field=await q("SELECT version,raw FROM field193 WHERE crew=? AND scene='arrival'",crew).first().catch(()=>null)
 const data=field&&JSON.parse(field.raw),v=data?.runtime194?.state?.truck173||data?.tractor
 const cars=[]
 if(v){
  const rig=fieldRoom194('road214')
  for(const [id,b,tank] of [['swift',v.swift,100],['tractor',v,300]]){
   if(!b||!Number.isFinite(b.fuel))continue
   const tow=id==='tractor'&&!!v.trailer?.attached
   const broken=k=>{const d=v.damage199?.[k];return d&&(d.wreck||d.rel===0||d.fault||d.job)}
   const disabled=!!(broken(id)||!b.engine||b.tyres?.some(h=>!h)||tow&&broken('tanker'))
   const factor=rig.fuelFactor(v,id)
   cars.push({key:id,name:id==='swift'?'Swift':tow?'Mastodon + tanker':'Mastodon',tank:v.damage199?.[id]?.leak?tank/2:tank,
    fuel:b.fuel,disabled,burn:(id==='swift'?2:tow?8:4)*factor})
  }
 }
 if(op==='stores')return send({cars,people})
 const saved=await q('SELECT data FROM road_campaign WHERE crew=? AND rev=?',crew,rev).first()
 if(!saved)return fail('Campaign changed. Refresh the journey before continuing.',409)
 const trips=JSON.parse(saved.data),t=Array.isArray(trips)&&trips.at(-1)
 if(!t)return fail('Start a trip first.')
 const stop=t.stops[t.progress],next=t.stops[t.progress+1],decision=op!=='shift',elapsed=!decision||op==='detour'
 if(decision?(!stop.encounter||stop.outcome):(!next||stop.encounter&&!stop.outcome))return fail('That action is no longer available.')
 const files=input.files
 if(!Array.isArray(files)||files.length!==t.tasks.length||!files.length||files.length>30||new Set(files).size!==files.length)return fail('Choose a different linked character for each post.')
 const party=files.map(id=>people.find(p=>p.id===id))
 if(party.some(p=>!p))return fail('Link each traveller to a Personnel file.')
 const car=cars.find(c=>c.key===key)
 if(!car&&key!=='foot')return fail('Vehicle unavailable. Open Last Service to initialise the fleet.')
 const driving=!decision&&drive&&car&&!(next.mode<2)
 const driver=t.tasks.indexOf('Driving')
 const broke=driving&&accepted?.history[0]?.rel===0
 if(driving&&(driver<0||car.disabled&&!broke))return fail('Assign a driver and repair any disabled vehicle before driving.')
 if(!decision&&drive&&t.tasks.some(j=>['Fishing','Foraging','Scrounging'].includes(j)))return fail('Gathering requires a stop. Change assignments or stay here.')
 const distance=driving?next.km-stop.km:0
 const cost=decision?(op==='trade'?12:op==='detour'?6:0):driving?Math.ceil(distance*car.burn*(next.terrain==='Rough'?2:1)*10)/100:0
 if(!Number.isFinite(cost)||cost<0||cost>(car?.fuel||0))return fail('Insufficient vehicle fuel. Refuel in Last Service.')
 if(cost&&input.cost!==cost)return fail('Fuel estimate changed. Review the shift again.',409)
 const at=Date.parse(t.date+'T'+(t.clock||['06:00','12:00','18:00','00:00'][t.phase])+':00Z')
 if(!Number.isFinite(at))return fail('Set a valid campaign date and time.')
 const minute=Math.floor(at/60000)
 const changes=new Map()
 function edit(p){
  if(!changes.has(p.id))changes.set(p.id,JSON.parse(rows.find(r=>r.id===p.id).data))
  return changes.get(p.id)
 }
 const fed=[]
 for(const p of party){
  if(!elapsed||p.until&&p.until>minute&&p.until<=minute+1440)continue
  if(!p.food||!p.water)return fail(p.name+' needs one carried Food ration and one Water ration. No supplies spent.')
  const f=edit(p)
  for(const k of ['Food','Water']){
   const i=f.gear.findIndex(r=>match(r,k))
   if(--f.gear[i][1]===0)f.gear.splice(i,1)
  }
  p.food--;p.water--;f.roadPaid214=minute+1440;fed.push(p.name)
 }
 if(elapsed){
  const date=new Date(at+21600000).toISOString()
  if(date.slice(0,10)!==t.date)t.day++
  t.date=date.slice(0,10);t.clock=date.slice(11,16);t.phase=(Math.floor(+t.clock.slice(0,2)/6)+3)%4
 }
 const time='Day '+t.day+' · '+t.clock
 function roll(i,job){
  const p=party[i],[attr,skill,icon]=jobs[job]
  const result=accepted.history[accepted.road.checks.findIndex(check=>check.post===i)]
  const dice=result.values
  const hits=dice.reduce((a,d)=>a+(d>=10?2:d>=6?1:0),0)
  const detail=attr+' D'+p.grades[attr]+' + '+skill+(p.grades[skill]?' D'+p.grades[skill]:' (untrained)')
  const mark={name:job,person:i,icon,time,dice,text:p.name+' · '+detail+' · '+hits+' success'+(hits===1?'':'es')}
  if(result.pushed)mark.text+=' · Pushed · '+result.cost+' '+result.field+(result.rel===0?' · Breakdown':'')
  if(hits&&['Fishing','Foraging'].includes(job)){
   const f=edit(p),food=f.gear.find(r=>match(r,'Food')&&+r[1]<=9997)
   if(food||f.gear.length<300){
    if(food)food[1]=+food[1]+2
    else f.gear.push(['Food ration',2,.25,'Backpack','Gathered'])
    p.food+=2;mark.text+=' · 2 food rations packed.'
   }else mark.text+=' · Backpack full.'
  }
  t.stops[t.progress].marks.push(mark)
  return hits>0
 }
 let moved=false,event
 if(decision){
  stop.outcome=({free:'Safe passage',trade:'Traded 12 L',detour:'Detour · 6 L'})[op]
  stop.revealed=true;event=stop.outcome
  stop.marks.push({decision:true,name:event,text:event,time,dice:[],icon:'route'})
 }else{
  for(const [i,job] of t.tasks.entries()){
   if(!Object.hasOwn(jobs,job))return fail('Choose a valid shift assignment.')
   if(job!=='Rest'&&(job!=='Driving'||driving)&&!party[i].grades[jobs[job][0]])return fail('Set '+jobs[job][0]+' on '+party[i].name+'’s sheet first.')
  }
  const checks=t.tasks.flatMap((job,post)=>job==='Rest'||job==='Driving'&&!driving?[]:[{post,job,skill:jobs[job][1]}]).sort((a,b)=>Number(b.job==='Driving')-Number(a.job==='Driving'))
  if(checks.length&&!accepted){
   const road={checks,intent:{op,rev,key,cost,drive:!!drive,encounter:!!encounter,files}}
   return station219(db,q,{gm:true,crew},{action:'start',files:checks.map(c=>files[c.post]),title:('The Long Road · '+(drive?next.name:'Camp')).slice(0,74),mode:'Sequential',skill:checks[0].skill,mod:0,help:0,target:1,allow:true},send,fail,road)
  }
  if(drive&&(!driving||roll(driver,'Driving')&&!broke)){
   moved=true;t.progress++;next.time=time
   if(encounter){next.encounter=true;next.text='A barrier cuts across the road.'}
  }
  t.tasks.forEach((job,i)=>{if(job==='Rest'){t.stops[t.progress].marks.push({person:i,name:'Rest',icon:'sleep',time,dice:[],text:party[i].name+(moved&&encounter?' · Sleep interrupted':' · Slept one shift')})}else if(job!=='Driving')roll(i,job)})
  event=moved?next.name:drive?'Halted':'Camp'
 }
 const spent=decision||moved?cost:0
 t.fleet214=key;t.vehicle=car?.name||'On foot';t.tank=car?.tank||0;t.fuel=+((car?.fuel||0)-spent).toFixed(6)
 t.crew=party.map(p=>({name:p.name,file:p.id}))
 t.food=party.reduce((n,p)=>n+p.food,0);t.water=party.reduce((n,p)=>n+p.water*2,0)
 t.history.push({event,stop:t.progress,km:t.stops[t.progress].km,date:t.date,clock:t.clock,sky:t.sky,temp:t.temp,fuel:t.fuel,food:t.food,water:t.water,spent,fed})
 // Claim this revision only if every participating file and vehicle is unchanged.
 // D1 executes the batch as a single transaction. A failed claim gates every debit.
 const receipt=t.receipt214=crypto.randomUUID()
 const snapshot=JSON.stringify(trips)
 if(new TextEncoder().encode(snapshot).length>1500000)return fail('Campaign archive is full.')
 const current="EXISTS(SELECT 1 FROM road_campaign WHERE crew=? AND rev=? AND json_extract(data,'$[#-1].receipt214')=?)"
 const args=[crew,rev+1,receipt]
 const checks=JSON.stringify(party.map(p=>[p.id,p.version]))
 // Active field frames change version even while parked. Compare the parts
 // affecting the journey and patch only fuel, retaining unrelated field changes.
 const root=data?.runtime194?.state?.truck173?'$.runtime194.state.truck173':'$.tractor'
 const motor=root+(key==='swift'?'.swift':'')
 const keys=[motor+'.fuel',motor+'.engine',motor+'.tyres',root+'.trailer.attached',root+'.damage199',root+'.kit',root+'.payload','$.runtime194.state.truck173.engine']
 const paths=keys.map(path=>"'"+path+"'").join(',')
 const table='bm_'+crew+'_vtt_station'
 const batch=[q(`UPDATE road_campaign SET data=?,rev=rev+1 WHERE crew=? AND rev=?
  AND (SELECT count(*) FROM json_each(?) p JOIN files f ON f.id=json_extract(p.value,'$[0]') AND f.version=json_extract(p.value,'$[1]')
  JOIN bm_links l ON l.file=f.id WHERE l.crew=?)=?
  ${accepted?`AND EXISTS(SELECT 1 FROM ${table} WHERE id=1 AND json_extract(data,'$.serial')=? AND json_extract(data,'$.cancelled') IS NULL AND json_extract(data,'$.settled') IS NULL)`:''}
  ${car?`AND EXISTS(SELECT 1 FROM field193 WHERE crew=? AND scene='arrival' AND (version=? OR json_extract(raw,${paths})=json_extract(?,${paths})))`:''} RETURNING rev`,
  snapshot,crew,rev,checks,crew,party.length,...(accepted?[accepted.serial]:[]),...(car?[crew,field.version,field.raw]:[]))]
 for(const [id,f] of changes){
  const version=party.find(p=>p.id===id).version
  if(f.lastIssue196!==version)f.fieldBase196=version
  f.lastIssue196=version+1
  batch.push(q(`UPDATE files SET data=json_set(data,'$.gear',json(?),'$.roadPaid214',?,'$.fieldBase196',?,'$.lastIssue196',?),updated=?,version=version+1 WHERE id=? AND version=? AND ${current}`,JSON.stringify(f.gear),f.roadPaid214,f.fieldBase196??version,version+1,Date.now(),id,version,...args))
 }
 if(spent){
  const path=key==='swift'?'.swift.fuel':'.fuel'
  batch.push(q(`UPDATE field193 SET raw=json_replace(raw,'$.tractor${path}',?,'$.runtime194.state.truck173${path}',?),version=version+1,updated=? WHERE crew=? AND scene='arrival' AND ${current}`,t.fuel,t.fuel,Date.now(),crew,...args))
 }
 if(accepted)batch.push(q(`UPDATE ${table} SET rev=rev+1,data=json_set(data,'$.settled',1,'$.event',?) WHERE id=1 AND json_extract(data,'$.serial')=? AND ${current}`,event,accepted.serial,...args))
 // Apply the crew's sleep orders in the same revision as the six-hour shift.
 if(elapsed){
  await ensureRestClock(db,crew)
  const ticks='(SELECT tick FROM rest_clock WHERE crew=?)'
  for(const [i,p] of party.entries()){
   const sleep=!decision&&t.tasks[i]==='Rest'&&!(moved&&encounter)
   batch.push(q(`INSERT INTO rest_actor(crew,file,rested) SELECT ?,?,0 WHERE ${current} ON CONFLICT DO NOTHING`,crew,p.id,...args))
   batch.push(q(`UPDATE rest_actor SET rested=CASE WHEN ? THEN ${ticks} WHEN bed IS NOT NULL AND ${ticks}-360-bed>=360 THEN max(rested,${ticks}-360) ELSE rested END,bed=NULL WHERE crew=? AND file=? AND ${current}`,sleep?1:0,crew,crew,crew,crew,p.id,...args))
  }
 }
 const result=await db.batch(batch)
 if(!result[0].results.length)return fail('The fleet, crew or journey changed. Review and retry. Nothing spent.',409)
 return send({trips,rev:rev+1,spent,fed,event})
}

// Campaign minutes advance only on a committed edit to the shared journey clock.
async function ensureRestClock(db,crew){
 const q=(sql,...values)=>db.prepare(sql).bind(...values)
 try{if(await q('SELECT crew FROM rest_clock WHERE crew=?',crew).first())return}
 catch(e){if(!String(e).includes('no such table'))throw e}
 await db.prepare('CREATE TABLE IF NOT EXISTS road_campaign(crew TEXT PRIMARY KEY, rev INTEGER NOT NULL, data TEXT NOT NULL)').run()
 await db.prepare('CREATE TABLE IF NOT EXISTS rest_clock(crew TEXT PRIMARY KEY,high INTEGER,tick INTEGER NOT NULL DEFAULT 0)').run()
 await db.prepare('CREATE TABLE IF NOT EXISTS rest_actor(crew TEXT,file TEXT,rested INTEGER NOT NULL DEFAULT 0,bed INTEGER,PRIMARY KEY(crew,file))').run()
 function minute(data){
  const trip="json_extract("+data+",'$[#-1]')"
  const day="coalesce(json_extract("+trip+",'$.date'),json_extract("+data+",'$.conditions.date'))"
  const time="coalesce(json_extract("+trip+",'$.clock'),json_extract("+data+",'$.conditions.time'),case json_extract("+trip+",'$.phase') when 0 then '06:00' when 1 then '12:00' when 2 then '18:00' when 3 then '00:00' end)"
  return 'CAST(strftime(\'%s\','+day+"||'T'||"+time+') AS INTEGER)/60'
 }
 for(const op of ['INSERT','UPDATE']){
  await db.prepare(`CREATE TRIGGER IF NOT EXISTS rest_clock_${op} AFTER ${op} ON road_campaign BEGIN
   INSERT INTO rest_clock(crew,high) VALUES(NEW.crew,${minute('NEW.data')})
   ON CONFLICT(crew) DO UPDATE SET tick=tick+coalesce(max(0,excluded.high-high),0),high=coalesce(max(high,excluded.high),high,excluded.high); END`).run()
 }
 await q(`INSERT OR IGNORE INTO rest_clock(crew,high) SELECT ?,(${minute('data')}) FROM road_campaign WHERE crew=?`,crew,crew).run()
 await q('INSERT OR IGNORE INTO rest_clock(crew) VALUES(?)',crew).run()
}
async function actorRestStatus(db,crew,file,mode,send){
 await ensureRestClock(db,crew)
 const q=(s,...args)=>db.prepare(s).bind(...args)
 const tick='(SELECT tick FROM rest_clock WHERE crew=?)'
 await q('INSERT OR IGNORE INTO rest_actor(crew,file,rested) VALUES(?,?,0)',crew,file).run()
 if(mode==='sleep')await q(`UPDATE rest_actor SET bed=${tick} WHERE crew=? AND file=? AND bed IS NULL`,crew,crew,file).run()
 if(mode==='wake')await q(`UPDATE rest_actor SET rested=CASE WHEN ${tick}-bed>=360 THEN ${tick} ELSE rested END,bed=NULL WHERE crew=? AND file=? AND bed IS NOT NULL`,crew,crew,crew,file).run()
 const row=await q(`SELECT tick,rested,bed,coalesce(json_extract(data,'$[#-1].date'),json_extract(data,'$.conditions.date')) date,
  coalesce(json_extract(data,'$[#-1].clock'),json_extract(data,'$.conditions.time'),case json_extract(data,'$[#-1].phase') when 0 then '06:00' when 1 then '12:00' when 2 then '18:00' when 3 then '00:00' end) time
  FROM rest_clock c JOIN rest_actor a USING(crew) LEFT JOIN road_campaign j USING(crew) WHERE c.crew=? AND a.file=?`,crew,file).first()
 const {date,time}=row
 const sleeping=row.bed!=null,slept=sleeping?Math.min(360,row.tick-row.bed):0
 return send({date,time,sleeping,slept,remaining:slept===360?1440:Math.max(0,1440-(row.tick-row.rested))})
}
