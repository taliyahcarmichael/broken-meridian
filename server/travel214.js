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
 const match=(r,k)=>Array.isArray(r)&&new RegExp('^'+k+' ration[s]?$','i').test(String(r[0]).trim())&&r[3]!=='Stored'&&Number(r[1])>=1&&Number.isSafeInteger(+r[1]*(k==='Water'?4:1))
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
 const fed=[],provisioned=[]
 for(const p of party){
  if(!elapsed||p.until&&p.until>minute&&p.until<=minute+1440)continue
  if(!p.food||!p.water)return fail(p.name+' needs one carried Food ration and one Water ration. No supplies spent.')
  const f=edit(p)
  for(const k of ['Food','Water']){
   const i=f.gear.findIndex(r=>match(r,k))
   if(--f.gear[i][1]===0)f.gear.splice(i,1)
  }
  p.food--;p.water--;f.roadPaid214=minute+1440;fed.push(p.name);provisioned.push(p.id)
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
 if(elapsed)await ensureRestClock(db,crew)
 t.sleepOrders=elapsed?party.map((p,i)=>({file:p.id,sleep:!decision&&t.tasks[i]==='Rest'&&!(moved&&encounter)?1:0})):[]
 t.provisioned=provisioned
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
  batch.push(q(`UPDATE files SET data=json_set(data,'$.gear',json(?),'$.roadPaid214',?,'$.fieldBase196',?,'$.lastIssue196',?),updated=?,version=version+1 WHERE id=? AND ${current}`,JSON.stringify(f.gear),f.roadPaid214,f.fieldBase196??version,version+1,Date.now(),id,...args))
 }
 if(spent){
  const path=key==='swift'?'.swift.fuel':'.fuel'
  batch.push(q(`UPDATE field193 SET raw=json_replace(raw,'$.tractor${path}',?,'$.runtime194.state.truck173${path}',?),version=version+1,updated=? WHERE crew=? AND scene='arrival' AND ${current}`,t.fuel,t.fuel,Date.now(),crew,...args))
 }
 if(accepted)batch.push(q(`UPDATE ${table} SET rev=rev+1,data=json_set(data,'$.settled',1,'$.event',?) WHERE id=1 AND json_extract(data,'$.serial')=? AND ${current}`,event,accepted.serial,...args))
 const result=await db.batch(batch)
 if(!result[0].results.length)return fail('The fleet, crew or journey changed. Review and retry. Nothing spent.',409)
 return send({trips,rev:rev+1,spent,fed,event})
}

// Campaign minutes advance only on a committed edit to the shared journey clock.
async function ensureRestClock(db,crew){
 const q=(sql,...values)=>db.prepare(sql).bind(...values)
 try{if(await q('SELECT crew FROM rest_clock WHERE crew=?',crew).first()){await ensureSleepRules(db);await ensureProvisions(db);return}}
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
 await ensureSleepRules(db)
 await ensureProvisions(db)
}
async function actorRestStatus(db,crew,file,mode,send){
 await ensureRestClock(db,crew)
 const q=(s,...args)=>db.prepare(s).bind(...args)
 const tick='(SELECT tick FROM rest_clock WHERE crew=?)'
 await q('INSERT OR IGNORE INTO rest_actor(crew,file,rested) VALUES(?,?,0)',crew,file).run()
 if(mode==='sleep')await q(`UPDATE rest_actor SET bed=${tick} WHERE crew=? AND file=? AND bed IS NULL`,crew,crew,file).run()
 if(mode==='wake')await q(`UPDATE rest_actor SET rested=CASE WHEN ${tick}-bed>=360 THEN ${tick} ELSE rested END,bed=NULL WHERE crew=? AND file=? AND bed IS NOT NULL AND NOT EXISTS(SELECT 1 FROM sleep_lock k JOIN rest_clock c USING(crew) WHERE k.crew=rest_actor.crew AND k.file=rest_actor.file AND k.until_tick>c.tick)`,crew,crew,crew,file).run()
 const row=await q(`SELECT tick,rested,bed,(SELECT max(0,k.until_tick-tick) FROM sleep_lock k WHERE k.crew=c.crew AND k.file=a.file) forced,(SELECT json_extract(f.data,'$.stress') FROM files f WHERE f.id=a.file) stress,coalesce(json_extract(data,'$[#-1].date'),json_extract(data,'$.conditions.date')) date,
  coalesce(json_extract(data,'$[#-1].clock'),json_extract(data,'$.conditions.time'),case json_extract(data,'$[#-1].phase') when 0 then '06:00' when 1 then '12:00' when 2 then '18:00' when 3 then '00:00' end) time
  FROM rest_clock c JOIN rest_actor a USING(crew) LEFT JOIN road_campaign j USING(crew) WHERE c.crew=? AND a.file=?`,crew,file).first()
 const {date,time}=row
 const sleeping=row.bed!=null,slept=sleeping?Math.min(360,row.tick-row.bed):0
 const needs=await q('SELECT max(0,1440-(c.tick-coalesce(a.fed,c.tick))) foodRemaining,max(0,1440-(c.tick-coalesce(a.watered,c.tick))) waterRemaining FROM rest_clock c LEFT JOIN provision_actor a ON a.crew=c.crew AND a.file=? WHERE c.crew=?',file,crew).first()
 return send({...needs,date,time,sleeping,slept,forced:row.forced||0,stress:row.stress||0,remaining:slept===360?1440:Math.max(0,1440-(row.tick-row.rested))})
}
// Database triggers settle clock edits, sheet changes and travel shifts in their
// original transaction. The work rows exist only during that transaction.
async function ensureSleepRules(db){
 try{await db.prepare('SELECT 1 FROM sleep_rules_ready LIMIT 1').first();return}catch(e){if(!String(e).includes('no such table'))throw e}
 const run=sql=>db.prepare(sql).run()
 await run('CREATE TABLE IF NOT EXISTS sleep_lock(crew TEXT,file TEXT,until_tick INTEGER,PRIMARY KEY(crew,file))')
 await run('CREATE TABLE IF NOT EXISTS sleep_order(crew TEXT,file TEXT,asleep INTEGER,PRIMARY KEY(crew,file))')
 await run('CREATE TABLE IF NOT EXISTS sleep_step(crew TEXT,file TEXT,rested INTEGER,bed INTEGER,stress INTEGER,cap INTEGER,cold INTEGER,prevdays INTEGER,due INTEGER,collapse INTEGER,PRIMARY KEY(crew,file))')
 const die=key=>`(CASE json_extract(f.data,'$.${key}') WHEN 'A' THEN 12 WHEN 'B' THEN 10 WHEN 'D' THEN 6 ELSE 8 END)`
 const cap=`((${die('INT')}+${die('EMP')}+3)/4)`
 await run('CREATE TABLE IF NOT EXISTS field_stress_event(id TEXT PRIMARY KEY,crew TEXT,file TEXT)')
 await run(`CREATE TRIGGER IF NOT EXISTS field_stress_apply AFTER INSERT ON field_stress_event BEGIN
 UPDATE files SET data=json_set(data,'$.stress',min((SELECT ${cap} FROM files f WHERE f.id=NEW.file),coalesce(json_extract(data,'$.stress'),0)+1)),version=version+1
 WHERE id=NEW.file AND EXISTS(SELECT 1 FROM bm_links WHERE crew=NEW.crew AND file=NEW.file); END`)
 await run(`CREATE TRIGGER IF NOT EXISTS sleep_order_begin BEFORE UPDATE ON road_campaign BEGIN
 DELETE FROM sleep_order WHERE crew=NEW.crew;
 INSERT OR REPLACE INTO sleep_order SELECT NEW.crew,json_extract(value,'$.file'),json_extract(value,'$.sleep') FROM json_each(NEW.data,'$[#-1].sleepOrders') WHERE json_extract(NEW.data,'$[#-1].receipt214') IS NOT json_extract(OLD.data,'$[#-1].receipt214'); END`)
 await run(`CREATE TRIGGER IF NOT EXISTS sleep_clock_settle AFTER UPDATE OF tick ON rest_clock WHEN NEW.tick>OLD.tick BEGIN
 INSERT OR IGNORE INTO rest_actor(crew,file) SELECT NEW.crew,file FROM bm_links WHERE crew=NEW.crew ON CONFLICT DO NOTHING;
 UPDATE rest_actor SET rested=CASE WHEN bed IS NOT NULL AND OLD.tick-bed>=360 THEN OLD.tick ELSE rested END,
 bed=CASE WHEN (SELECT asleep FROM sleep_order o WHERE o.crew=NEW.crew AND o.file=rest_actor.file) THEN coalesce(bed,OLD.tick) ELSE NULL END
 WHERE crew=NEW.crew AND file IN(SELECT file FROM sleep_order WHERE crew=NEW.crew) AND file NOT IN(SELECT file FROM sleep_lock WHERE crew=NEW.crew AND until_tick>OLD.tick);
 INSERT INTO sleep_step(crew,file,rested,bed,stress,cap,cold,prevdays,due)
 SELECT a.crew,a.file,a.rested,a.bed,coalesce(json_extract(f.data,'$.stress'),0),${cap},coalesce(json_extract(f.data,'$.Hypothermic'),0),
 max(0,(OLD.tick-a.rested)/1440),max(0,(min(NEW.tick,coalesce(a.bed+359,NEW.tick))-a.rested)/1440-max(0,(OLD.tick-a.rested)/1440))
 FROM rest_actor a JOIN files f ON f.id=a.file JOIN bm_links l ON l.file=f.id AND l.crew=a.crew WHERE a.crew=NEW.crew GROUP BY a.file;
 UPDATE sleep_step SET collapse=rested+1440*(prevdays+max(1,cap-stress)) WHERE crew=NEW.crew AND due>0 AND stress+due>=cap;
 UPDATE sleep_step SET bed=collapse WHERE crew=NEW.crew AND collapse IS NOT NULL;
 INSERT OR REPLACE INTO sleep_lock SELECT crew,file,collapse+360 FROM sleep_step WHERE crew=NEW.crew AND collapse IS NOT NULL ON CONFLICT(crew,file) DO UPDATE SET until_tick=excluded.until_tick;
 UPDATE rest_actor SET bed=(SELECT s.bed FROM sleep_step s WHERE s.crew=NEW.crew AND s.file=rest_actor.file) WHERE crew=NEW.crew AND file IN(SELECT file FROM sleep_step WHERE crew=NEW.crew AND collapse IS NOT NULL);
 UPDATE sleep_step SET stress=max(0,min(cap,stress+due)-CASE WHEN bed IS NULL OR cold THEN 0 ELSE max(0,(NEW.tick-bed)/360-max(0,(OLD.tick-bed)/360,CASE WHEN bed+360>rested+1440 THEN 1 ELSE 0 END)) END) WHERE crew=NEW.crew;
 UPDATE files SET data=json_set(data,'$.stress',(SELECT stress FROM sleep_step s WHERE s.crew=NEW.crew AND s.file=files.id)),version=version+1 WHERE id IN(SELECT file FROM sleep_step WHERE crew=NEW.crew) AND coalesce(json_extract(data,'$.stress'),0)<>(SELECT stress FROM sleep_step s WHERE s.crew=NEW.crew AND s.file=files.id);
 UPDATE rest_actor SET rested=CASE WHEN bed IS NOT NULL AND NEW.tick-bed>=360 THEN NEW.tick ELSE rested END,bed=NULL WHERE crew=NEW.crew AND file IN(SELECT file FROM sleep_order WHERE crew=NEW.crew) AND file NOT IN(SELECT file FROM sleep_lock WHERE crew=NEW.crew AND until_tick>NEW.tick);
 DELETE FROM sleep_step WHERE crew=NEW.crew; DELETE FROM sleep_order WHERE crew=NEW.crew; END`)
 const deprived=`a.crew=c.crew AND a.file=NEW.id AND c.tick-a.rested>=1440 AND (a.bed IS NULL OR c.tick-a.bed<360)`
 await run(`CREATE TRIGGER IF NOT EXISTS sleep_recovery_guard BEFORE UPDATE OF data ON files WHEN coalesce(json_extract(NEW.data,'$.stress'),0)<coalesce(json_extract(OLD.data,'$.stress'),0) AND EXISTS(SELECT 1 FROM rest_actor a JOIN rest_clock c ON ${deprived}) AND NOT EXISTS(SELECT 1 FROM sleep_step WHERE file=NEW.id) BEGIN SELECT RAISE(ABORT,'Sleep deprived: complete a sleep shift before healing stress'); END`)
 await run(`CREATE TRIGGER IF NOT EXISTS sleep_stress_collapse AFTER UPDATE OF data ON files WHEN coalesce(json_extract(NEW.data,'$.stress'),0)>coalesce(json_extract(OLD.data,'$.stress'),0) AND NOT EXISTS(SELECT 1 FROM sleep_step WHERE file=NEW.id) BEGIN
 INSERT OR REPLACE INTO sleep_lock SELECT a.crew,a.file,c.tick+360 FROM rest_actor a JOIN rest_clock c ON ${deprived} JOIN files f ON f.id=NEW.id WHERE json_extract(NEW.data,'$.stress')>=${cap} AND NOT EXISTS(SELECT 1 FROM sleep_lock k WHERE k.crew=a.crew AND k.file=a.file AND k.until_tick>c.tick);
 UPDATE rest_actor SET bed=(SELECT until_tick-360 FROM sleep_lock k WHERE k.crew=rest_actor.crew AND k.file=NEW.id) WHERE file=NEW.id AND EXISTS(SELECT 1 FROM sleep_lock k JOIN rest_clock c USING(crew) WHERE k.file=NEW.id AND k.crew=rest_actor.crew AND k.until_tick>c.tick); END`)
 await run('CREATE TABLE IF NOT EXISTS sleep_rules_ready(version INTEGER)')
}

async function shiftWorldClock(req,db,crew,send){
 const {rev,minutes}=await req.json()
 if(!Number.isSafeInteger(rev)||!Number.isSafeInteger(minutes)||!minutes)return send({error:'Enter a whole number of minutes.'},400)
 await ensureRestClock(db,crew)
 const row=await db.prepare('SELECT rev,data FROM road_campaign WHERE crew=?').bind(crew).first()
 if(rev!==(row?.rev||0))return send({error:'Clock changed. Review the current time.'},409)
 const data=row?JSON.parse(row.data):{conditions:{date:'0218-10-18',day:1,time:'06:00',season:'Autumn',weather:'Clear',temp:12}}
 const trip=Array.isArray(data)&&data.at(-1),v=trip||data.conditions
 if(!v)return send({error:'Set the initial date on the mantel clock.'},409)
 const before=Date.parse(v.date+'T'+(trip?(v.clock||['06:00','12:00','18:00','00:00'][v.phase]):v.time)+':00Z')
 const after=new Date(before+minutes*60000)
 if(!Number.isFinite(+after)||after.getUTCFullYear()<1||after.getUTCFullYear()>9999)return send({error:'Date outside campaign calendar.'},400)
 const iso=after.toISOString(),day=v.day+Math.floor(+after/86400000)-Math.floor(before/86400000)
 if(day<1||day>9999)return send({error:'Outside campaign day range.'},400)
 v.day=day;v.date=iso.slice(0,10)
 if(trip){v.clock=iso.slice(11,16);v.phase=(Math.floor(after.getUTCHours()/6)+3)%4}
 else v.time=iso.slice(11,16)
 const updated=await (row?db.prepare('UPDATE road_campaign SET data=?,rev=rev+1 WHERE crew=? AND rev=? RETURNING rev').bind(JSON.stringify(data),crew,rev):
 db.prepare('INSERT INTO road_campaign VALUES(?,1,?) ON CONFLICT DO NOTHING RETURNING rev').bind(crew,JSON.stringify(data))).first()
 return updated?send(updated):send({error:'Clock changed. Review the current time.'},409)
}

// A provisioning event and its Personnel inventory change commit together.
async function ensureProvisions(db){
 try{await db.prepare('SELECT 1 FROM field_damage_apply_ready LIMIT 1').first();return}catch(e){if(!String(e).includes('no such table'))throw e}
 const run=s=>db.prepare(s).run()
 await run('CREATE TABLE IF NOT EXISTS provision_actor(crew TEXT,file TEXT,fed INTEGER,watered INTEGER,sips INTEGER DEFAULT 0,down INTEGER,PRIMARY KEY(crew,file))')
 await run('CREATE TABLE IF NOT EXISTS provision_event(id TEXT PRIMARY KEY,crew TEXT,file TEXT,kind TEXT,amount REAL)')
 const die=k=>`CASE json_extract(f.data,'$.${k}') WHEN 'A' THEN 12 WHEN 'B' THEN 10 WHEN 'D' THEN 6 ELSE 8 END`
 const cap=`((${die('STR')}+${die('AGL')}+3)/4)`
 await run(`CREATE TRIGGER IF NOT EXISTS provision_road BEFORE UPDATE ON road_campaign WHEN json_extract(NEW.data,'$[#-1].receipt214') IS NOT json_extract(OLD.data,'$[#-1].receipt214') BEGIN
 INSERT INTO provision_actor(crew,file,fed,watered) SELECT NEW.crew,l.file,c.tick,c.tick FROM json_each(NEW.data,'$[#-1].provisioned') j JOIN bm_links l ON l.file=j.value AND l.crew=NEW.crew JOIN rest_clock c ON c.crew=l.crew WHERE true
 ON CONFLICT(crew,file) DO UPDATE SET fed=excluded.fed,watered=excluded.watered; END`)
 await run('CREATE TABLE IF NOT EXISTS provision_step(crew TEXT,file TEXT,damage INTEGER,dead INTEGER,down INTEGER,hunger INTEGER,thirst INTEGER)')
 await run(`CREATE TRIGGER IF NOT EXISTS provision_clock AFTER UPDATE OF tick ON rest_clock WHEN NEW.tick>OLD.tick BEGIN
 INSERT INTO provision_actor(crew,file,fed,watered) SELECT NEW.crew,file,OLD.tick,OLD.tick FROM bm_links WHERE crew=NEW.crew ON CONFLICT DO NOTHING;
 INSERT INTO provision_step
 WITH RECURSIVE hits(file,fed,watered,cap,d,down,food,water) AS (
 SELECT a.file,fed,watered,${cap},coalesce(json_extract(f.data,'$.damage'),0),coalesce(a.down,CASE WHEN coalesce(json_extract(f.data,'$.damage'),0)>=${cap} THEN OLD.tick END),
 fed+((OLD.tick-fed)/10080+1)*10080,watered+((OLD.tick-watered)/1440+1)*1440 FROM provision_actor a JOIN files f ON f.id=a.file WHERE a.crew=NEW.crew
 UNION ALL SELECT file,fed,watered,cap,min(cap,d+(food<=water)+(water<=food)),CASE WHEN d+(food<=water)+(water<=food)>=cap THEN min(food,water) END,
 food+10080*(food<=water),water+1440*(water<=food) FROM hits WHERE down IS NULL AND min(food,water)<=NEW.tick)
 SELECT NEW.crew,file,d,down IS NOT NULL AND (NEW.tick>=max(down,watered)+1440 OR NEW.tick>=max(down,fed)+10080),down,NEW.tick-fed>=1440,NEW.tick-watered>=1440
 FROM hits WHERE down IS NOT NULL OR min(food,water)>NEW.tick;
 UPDATE provision_actor SET down=(SELECT down FROM provision_step s WHERE s.file=provision_actor.file AND s.crew=NEW.crew) WHERE crew=NEW.crew;
 UPDATE files SET data=(SELECT json_set(files.data,'$.damage',s.damage,'$.Starving',json(CASE WHEN hunger THEN 'true' ELSE 'false' END),'$.Dehydrated',json(CASE WHEN thirst THEN 'true' ELSE 'false' END),'$.dead',json(CASE WHEN dead OR json_extract(files.data,'$.dead') THEN 'true' ELSE 'false' END)) FROM provision_step s WHERE s.file=files.id AND s.crew=NEW.crew),version=version+1 WHERE id IN(SELECT s.file FROM provision_step s JOIN files f ON f.id=s.file WHERE s.crew=NEW.crew AND (s.damage<>coalesce(json_extract(f.data,'$.damage'),0) OR s.hunger<>coalesce(json_extract(f.data,'$.Starving'),0) OR s.thirst<>coalesce(json_extract(f.data,'$.Dehydrated'),0) OR s.dead AND NOT coalesce(json_extract(f.data,'$.dead'),0)));
 DELETE FROM provision_step WHERE crew=NEW.crew; END`)
 const index=label=>`(SELECT j.key FROM json_each(files.data,'$.gear') j WHERE json_extract(j.value,'$[0]')='${label}' AND coalesce(json_extract(j.value,'$[3]'),'')<>'Stored' AND json_extract(j.value,'$[1]')>0 LIMIT 1)`
 await run(`CREATE TRIGGER IF NOT EXISTS provision_consume AFTER INSERT ON provision_event WHEN EXISTS(SELECT 1 FROM bm_links WHERE crew=NEW.crew AND file=NEW.file) BEGIN
 INSERT INTO provision_actor(crew,file,fed,watered) SELECT crew,NEW.file,tick,tick FROM rest_clock WHERE crew=NEW.crew ON CONFLICT DO NOTHING;
 UPDATE provision_actor SET fed=CASE WHEN NEW.kind IN('food','meal') THEN c.tick ELSE fed END,
 watered=CASE WHEN NEW.kind IN('water','drink') THEN min(c.tick,max(watered,c.tick-1440)+cast(1440*NEW.amount as integer)) ELSE watered END
 FROM rest_clock c WHERE c.crew=NEW.crew AND provision_actor.crew=NEW.crew AND file=NEW.file;
 UPDATE files SET data=json_set(data,'$.fieldBase196',CASE WHEN json_extract(data,'$.lastIssue196')=version THEN coalesce(json_extract(data,'$.fieldBase196'),version) ELSE version END,'$.lastIssue196',version+1,'$.Starving',json(CASE WHEN NEW.kind IN('food','meal') THEN 'false' WHEN json_extract(data,'$.Starving') THEN 'true' ELSE 'false' END),'$.Dehydrated',json(CASE WHEN NEW.kind IN('water','drink') THEN 'false' WHEN json_extract(data,'$.Dehydrated') THEN 'true' ELSE 'false' END)),version=version+1 WHERE id=NEW.file;
 ${[['food','Food ration'],['water','Water ration']].map(([kind,label])=>`UPDATE files SET data=json_set(data,'$.gear['||${index(label)}||'][1]',max(0,json_extract(data,'$.gear['||${index(label)}||'][1]')-NEW.amount)) WHERE id=NEW.file AND NEW.kind='${kind}' AND ${index(label)} IS NOT NULL;`).join('\n')}
 UPDATE files SET data=json_set(data,'$.orsa127.bag.food',max(0,coalesce(json_extract(data,'$.orsa127.bag.food'),0)-1)) WHERE id=NEW.file AND NEW.kind='food' AND json_type(data,'$.orsa127.bag')='object';
 UPDATE files SET data=json_insert(data,'$.gear[#]',json_array('Water ration',0,0.5,'Backpack','One day')) WHERE id=NEW.file AND NEW.kind='waterStock' AND NEW.amount>0 AND NOT EXISTS(SELECT 1 FROM json_each(files.data,'$.gear') j WHERE json_extract(j.value,'$[0]')='Water ration' AND json_extract(j.value,'$[3]')<>'Stored');
 UPDATE files SET data=json_set(data,'$.gear['||${index('Water ration').replace('>0','>=0')}||'][1]',max(0,json_extract(data,'$.gear['||${index('Water ration').replace('>0','>=0')}||'][1]')+NEW.amount)) WHERE id=NEW.file AND NEW.kind='waterStock' AND ${index('Water ration').replace('>0','>=0')} IS NOT NULL;
 UPDATE files SET data=json_set(data,'$.canteenLitres',NEW.amount) WHERE id=NEW.file AND NEW.kind='canteen';
 END`)
 await run(`CREATE TRIGGER IF NOT EXISTS provision_injury AFTER UPDATE OF data ON files WHEN json_extract(NEW.data,'$.damage') IS NOT json_extract(OLD.data,'$.damage') AND NOT EXISTS(SELECT 1 FROM provision_step WHERE file=NEW.id) BEGIN
 UPDATE provision_actor SET down=CASE WHEN (SELECT coalesce(json_extract(f.data,'$.damage'),0)>=${cap} FROM files f WHERE f.id=NEW.id) THEN coalesce(down,(SELECT tick FROM rest_clock WHERE crew=provision_actor.crew)) END WHERE file=NEW.id; END`)
 await run(`CREATE TRIGGER IF NOT EXISTS provision_healing BEFORE UPDATE OF data ON files WHEN json_extract(NEW.data,'$.damage')<json_extract(OLD.data,'$.damage') AND (json_extract(OLD.data,'$.Starving') OR json_extract(OLD.data,'$.Dehydrated')) BEGIN SELECT RAISE(ABORT,'Food and water are required before damage can heal'); END`)
 await run('CREATE TABLE IF NOT EXISTS field_damage_event(id TEXT PRIMARY KEY,crew TEXT,file TEXT,kind TEXT,amount INTEGER)')
 await run(`CREATE TRIGGER IF NOT EXISTS field_damage_apply AFTER INSERT ON field_damage_event WHEN NEW.amount<>0 BEGIN
 UPDATE files SET data=json_set(data,'$.fieldBase196',CASE WHEN json_extract(data,'$.lastIssue196')=version THEN coalesce(json_extract(data,'$.fieldBase196'),version) ELSE version END,'$.lastIssue196',version+1,'$.damage',max(0,min((SELECT ${cap} FROM files f WHERE f.id=NEW.file),coalesce(json_extract(data,'$.damage'),0)+NEW.amount))),version=version+1
 WHERE id=NEW.file AND EXISTS(SELECT 1 FROM bm_links WHERE file=NEW.file AND crew=NEW.crew); END`)
 await run('CREATE TABLE IF NOT EXISTS field_damage_apply_ready(version INTEGER)')
 await run('CREATE TABLE IF NOT EXISTS provision_ready(version INTEGER)')
}
