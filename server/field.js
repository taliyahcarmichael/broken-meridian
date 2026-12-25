// A request advances one shared timeline. Never accept a client clock, seat or snapshot.
async function fieldFrame194(q,user,actor,body,send,fail,fieldProfile,db){
 const {scene,session,seq,commands=[],start,leave}=body
 const {id,crew,gm}=user
 const drill=scene==='bay-drill'&&gm
 const generated=await readGenerated(db,crew,scene,gm)
 if(!generated&&!drill&&scene!=='arrival'&&scene!=='highway-stop')return fail('Unknown field',403)
 if(typeof session!=='string'||!/^[-a-f0-9]{36}$/.test(session)||!Number.isSafeInteger(seq)||seq<1||
    !Array.isArray(commands)||commands.length>64||JSON.stringify(commands).length>50000)return fail('Invalid frame',400)
 const key=(gm?'gm-':'player-')+actor.id
 for(let attempt=0;attempt<5;attempt++){
  const row=await q('SELECT version,raw FROM field193 WHERE crew=? AND scene=?',crew,scene).first()
  const freshDrill=drill&&start&&seq===1&&row&&!JSON.parse(row.raw).runtime194?.active?.some(a=>a.session===session)
  const data=row&&!freshDrill?JSON.parse(row.raw,(_,v)=>Array.isArray(v?._map194)?new Map(v._map194):Array.isArray(v?._set194)?new Set(v._set194):v):null
  const rt=data?.runtime194||{active:[],time:0,pending:{}}
  if(data)delete data.runtime194
  const now=Date.now()
  const time=rt.time+(now-rt.at<15000?Math.max(0,Math.min(600,now-rt.at)):0)
  let me=rt.active.find(a=>a.key===key&&a.user===id&&a.session===session)
  if(!me&&leave)return send({left:true})
  if(!me&&(!start||seq!==1))return fail('Field session expired. Reopen the field.',409)
  let packet,raw=data?JSON.stringify(data):null
  const stress=[],provisions=[]
  const host={provision:drill?null:(file,kind,amount)=>provisions.push([file,kind,amount]),stress:drill?null:file=>stress.push(file),runtime:rt.state,agents:new Map(),sender:k=>d=>{
    const pending=rt.pending[k]??=[]
    if(d.players){
      if(k===key)packet=d
      if(d.events.length)pending.push({events:d.events})
      if(d.dialogue139!==undefined)pending.push({dialogue139:d.dialogue139})
    }else pending.push(d)
    if(pending.length>40)pending.splice(0,pending.length-40)
  }}
  if(start&&gm)rt.directory=(await q('SELECT f.id,f.name,f.data,f.version FROM personnel_office l JOIN files f ON f.id=l.file WHERE l.crew=? ORDER BY f.name',crew).all()).results.map(fieldProfile)
  const previous=!row&&scene==='arrival'?(await q("SELECT raw FROM field193 WHERE crew=? AND scene='workshop'",crew).first())?.raw:null
  const world=fieldRoom194(scene,time,{generated,drill,host,flush:true,status:()=>'Server saved',read:()=>raw,write:v=>raw=v,
    previous:scene==='arrival'?()=>previous:null},rt.directory)
  for(const a of [...rt.active]){
    const replaced=a.key===key||a.user===id||(gm&&a.gm)
    if(a===me&&!leave)continue
    if(!replaced&&now-a.seen<15000)continue
    host.agents.get(a.key)?.leave()
    if(a.gm)host.releaseGM()
    rt.active.splice(rt.active.indexOf(a),1)
    delete rt.pending[a.key]
  }
  let records
  if(!leave){
    if(!me){
      let fieldActor=actor
      if(drill){
        const linked=rt.directory.find(a=>a.sprite==='natasha')
        fieldActor={...(linked||fieldProfile({id:'drill-natasha',name:workshopTestDossier.name,data:JSON.stringify(workshopTestDossier)})),id:actor.id,damage:0,stress:0}
      }
      const agent=world.join(host.sender(key),!!gm,actor.id,fieldActor)
      if(!agent)return fail('Field full',409)
      host.agents.set(key,agent)
      me={key,user:id,gm:!!gm,session,seq:0}
      rt.active.push(me)
    }
    if(!drill&&db){
     if(!rt.clockAt||now-rt.clockAt>=2000){rt.clock=await fieldClock(db,crew);rt.clockAt=now}
     world.campaign(rt.clock)
    }
    me.seen=now
    if(seq>me.seq){
      for(const m of commands){
        if(!m||typeof m.cmd!=='string')continue
        if(gm&&m.cmd==='synced194')world.saved(m.file,m.version)
        else host.agents.get(key).receive(m)
      }
      me.seq=seq
    }
    world.broadcast()
    if(stress.length||provisions.length)rt.clockAt=0
    if(gm&&!drill&&commands.some(m=>m?.cmd==='sync127'))records=world.records().map(r=>({...r,version:host.dump().seats.find(s=>s.file===r.file)?.version}))
  }
  world.persist()
  const messages=rt.pending[key]||[]
  if(me&&!leave){
    if(me.lastSeq===seq)messages.unshift(...me.lastMessages)
    me.lastSeq=seq
    me.lastMessages=messages.slice(-40)
  }
  delete rt.pending[key]
  const save=JSON.parse(raw)
  if(rt.active.length){
    rt.time=time;rt.at=now;rt.state=host.dump()
    save.runtime194=rt
  }
  raw=JSON.stringify(save,(_,v)=>v instanceof Map?{_map194:[...v]}:v instanceof Set?{_set194:[...v]}:v)
  const commit=row?
    q('UPDATE field193 SET version=version+1,raw=?,write_id=?,updated=? WHERE crew=? AND scene=? AND version=? RETURNING version',raw,'host',now,crew,scene,row.version):
    q("INSERT INTO field193(crew,scene,version,raw,write_id,updated) VALUES(?,?,1,?,'host',?) ON CONFLICT(crew,scene) DO NOTHING RETURNING version",crew,scene,raw,now)
  const changed=(stress.length||provisions.length)&&db?(await db.batch([...stress.map((file,i)=>q(
    'INSERT INTO field_stress_event SELECT ?,?,? WHERE coalesce((SELECT version FROM field193 WHERE crew=? AND scene=?),0)=? ON CONFLICT DO NOTHING',
    session+':'+seq+':'+i,crew,file,crew,scene,row?.version||0)),...provisions.map(([file,kind,amount],i)=>q('INSERT INTO '+(kind==='damage'?'field_damage_event':'provision_event')+' SELECT ?,?,?,?,? WHERE coalesce((SELECT version FROM field193 WHERE crew=? AND scene=?),0)=? ON CONFLICT DO NOTHING',session+':'+seq+':'+i,crew,file,kind,amount,crew,scene,row?.version||0)),commit])).at(-1).results[0]:await commit.first()
  if(changed)return send(leave?{left:true}:{packet,messages,records})
 }
 return fail('Field busy',503)
}
