export default {async fetch(request,env){
 if(request.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response('WebSocket required',{status:426})
 const [protocol,ticket]=String(request.headers.get('Sec-WebSocket-Protocol')).split(/,\s*/)
 if(protocol!=='meridian'||!/^[-a-f0-9]{36}$/.test(ticket||''))return new Response('Ticket required',{status:403})
 const row=await env.DB.prepare('DELETE FROM field_tickets WHERE ticket=? AND expires>? RETURNING data').bind(ticket,Date.now()).first()
 if(!row)return new Response('Ticket expired',{status:403})
 const access=JSON.parse(row.data)
 const room=env.ROOMS.get(env.ROOMS.idFromName(JSON.stringify([access.crew,access.scene])))
 return room.fetch('https://room/join',{headers:{Upgrade:'websocket','X-Seat':encodeURIComponent(row.data)}})
}}
export class FieldRoom{
 constructor(state,env){this.ctx=state;this.db=env.DB;this.peers=new Map();this.directory=[];this.pending=Promise.resolve()}
 async fetch(request){
  const access=JSON.parse(decodeURIComponent(request.headers.get('X-Seat')))
  if(!this.world)await this.ctx.blockConcurrencyWhile(async()=>{
   if(this.world)return
   this.crew=access.crew;this.scene=access.scene
   this.ephemeral=access.ephemeral===true
   const row=this.ephemeral?null:await this.db.prepare('SELECT version,raw FROM field193 WHERE crew=? AND scene=?').bind(this.crew,this.scene).first()
   this.version=row?.version||0;this.raw=row?.raw||null
   let previous=null
   if(!this.ephemeral&&!row&&this.scene==='arrival')previous=(await this.db.prepare("SELECT raw FROM field193 WHERE crew=? AND scene='workshop'").bind(this.crew).first())?.raw
   this.stressWrites=Promise.resolve()
   this.provisions=[]
   this.host={provision:this.ephemeral?null:(file,kind,amount)=>this.provisions.push(this.db.prepare('INSERT INTO '+(kind==='damage'?'field_damage_event':'provision_event')+' VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING').bind(crypto.randomUUID(),this.crew,file,kind,amount)),stress:this.ephemeral?null:file=>{
    const id=crypto.randomUUID()
    this.stressWrites=this.stressWrites.then(()=>this.db.prepare('INSERT INTO field_stress_event VALUES(?,?,?) ON CONFLICT DO NOTHING').bind(id,this.crew,file).run()).catch(e=>console.error('Field stress',e.message))
    this.ctx.waitUntil(this.stressWrites)
   },agents:new Map(),sender:key=>packet=>this.send(key,packet)}
   const generated=await readGenerated(this.db,this.crew,this.scene,access.gm)
   if(this.scene.startsWith("gen-")&&!generated)throw Error("Site unavailable")
   this.world=fieldRoom194(this.scene,()=>Date.now(),{generated,host:this.host,flush:true,read:()=>this.raw,write:value=>this.raw=value,previous:this.scene==='arrival'?()=>previous:null,status:()=>'Shared field'},this.directory)
  })
  if(access.gm)this.directory.splice(0,this.directory.length,...access.directory)
  const key=(access.gm?'gm-':'player-')+access.actor.id
  for(const [k,p] of this.peers)if(k===key||p.user===access.id||p.gm&&access.gm)this.drop(k,p,4002)
  const pair=new WebSocketPair(),ws=pair[1];ws.accept()
  const peer={ws,gm:access.gm,user:access.id}
  this.peers.set(key,peer)
  peer.agent=this.world.join(packet=>this.send(key,packet),access.gm,access.actor.id,access.actor)
  if(!peer.agent){this.peers.delete(key);ws.close(1008,'Room full')}
  else{
   if(!this.ephemeral)this.world.campaign(await fieldClock(this.db,this.crew))
   ws.addEventListener('message',({data})=>{
    if(this.peers.get(key)!==peer||typeof data!=='string'||data.length>50000)return
    let command;try{command=JSON.parse(data)}catch{return}
    if(!command||typeof command.cmd!=='string')return
    if(command.cmd==='synced194'){if(peer.gm)this.world.saved(command.file,command.version);return}
    peer.agent.receive(command)
    this.flushSheet()
    if(command.cmd==='sync127'&&peer.gm){
     const seats=this.host.dump().seats
     this.send(key,{records:this.world.records().map(r=>({...r,version:seats.find(s=>s.file===r.file)?.version}))})
    }
   })
   const leave=()=>this.drop(key,peer)
   ws.addEventListener('close',leave);ws.addEventListener('error',leave)
   if(!this.tick){
    this.tick=setInterval(()=>{this.world.broadcast();this.flushSheet()},1000/20)
    if(!this.ephemeral)this.clock=setInterval(async()=>{
     if(this.readingClock)return
     this.readingClock=true
     try{const writes=this.stressWrites;await writes;const rows=await fieldClock(this.db,this.crew);if(writes===this.stressWrites)this.world.campaign(rows)}catch(e){console.error('Workshop clock',e.message)}finally{this.readingClock=false}
    },2000)
    this.save=setInterval(()=>this.checkpoint(),5000)
   }
   this.world.broadcast()
  }
  return new Response(null,{status:101,webSocket:pair[0],headers:{'Sec-WebSocket-Protocol':'meridian'}})
 }
 flushSheet(){
    if(this.provisions.length){
     const batch=this.provisions.splice(0)
     this.stressWrites=this.stressWrites.then(async()=>{
      for(let attempt=0;;attempt++){
       try{await this.db.batch(batch);return}catch(e){if(attempt>=2)throw e}
      }
     }).catch(()=>this.peers.forEach((_,k)=>this.send(k,{report:'Workshop sheet update failed. Reopen and check Personnel.'})))
     this.ctx.waitUntil(this.stressWrites)
    }
 }
 send(key,packet){
  const p=this.peers.get(key)
  if(p?.ws.readyState===1)p.ws.send(JSON.stringify(packet))
 }
 drop(key,p,code=1000){
  if(this.peers.get(key)!==p)return
  this.peers.delete(key);p.agent?.leave();if(p.gm)this.host.releaseGM()
  try{p.ws.close(code,code===4002?'Seat opened elsewhere':'Field closed')}catch{}
  if(!this.peers.size){clearInterval(this.tick);clearInterval(this.save);clearInterval(this.clock);this.tick=null}
  this.checkpoint()
 }
 checkpoint(){
  if(this.ephemeral)return
  this.world.persist()
  const raw=this.raw
  this.pending=this.pending.then(async()=>{
   if(!raw||raw===this.last)return
   const result=this.version?await this.db.prepare("UPDATE field193 SET version=version+1,raw=?,updated=?,write_id='socket' WHERE crew=? AND scene=? AND version=? RETURNING version").bind(raw,Date.now(),this.crew,this.scene,this.version).first():
    await this.db.prepare("INSERT INTO field193(crew,scene,version,raw,write_id,updated) VALUES(?,?,1,?,'socket',?) ON CONFLICT DO NOTHING RETURNING version").bind(this.crew,this.scene,raw,Date.now()).first()
   if(!result){
    for(const p of this.peers.values()){p.ws.send(JSON.stringify({error:'The campaign save changed. Reopen the field to load it.'}));p.ws.close(1012,'Reload field')}
    this.ctx.abort('Campaign save changed')
   }
   this.version=result.version;this.last=raw
  }).catch(error=>console.error('Field checkpoint',error.message))
  this.ctx.waitUntil(this.pending)
 }
}
