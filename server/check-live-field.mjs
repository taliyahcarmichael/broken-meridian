// Connect three independent sockets to the deployed FieldRoom. The temporary entrance has
// no database binding and can address only its own disposable workshop instance.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {createHash,randomUUID} from 'node:crypto'
import {setTimeout as delay} from 'node:timers/promises'
const tmp=mkdtempSync(join(process.env.RUNNER_TEMP,'workshop-check-'))
const name='meridian-check-'+randomUUID().slice(0,12)
const secret=Array.from({length:3},()=>randomUUID())
const config=join(tmp,'wrangler.json'),wrangler=join(process.env.RUNNER_TEMP,'node_modules/.bin/wrangler')
const run=(...args)=>execFileSync(wrangler,[...args,'--config',config],{cwd:tmp,stdio:'inherit'})
const clients=[]
function self(c){return c.packet?.players.find(p=>p.id===c.packet.id)}
async function until(check,label){
 for(let i=0;i<200;i++){if(check())return;await delay(50)}
 console.error('Seat state',clients.map(c=>({id:c.packet?.id,deck:self(c)?.deck,ack:self(c)?.ack,x:self(c)?.x,y:self(c)?.y,report:c.report})))
 throw Error('Timed out waiting for '+label)
}
function local(s,p){
 const dx=p.x-s.x,dy=p.y-s.y
 return {x:dx*Math.cos(s.a)+dy*Math.sin(s.a),y:-dx*Math.sin(s.a)+dy*Math.cos(s.a)}
}
function world(s,x,y){return {x:s.x+x*Math.cos(s.a)-y*Math.sin(s.a),y:s.y+x*Math.sin(s.a)+y*Math.cos(s.a)}}
function send(c,m){c.ws.send(JSON.stringify({epoch:c.packet.epoch,...m}))}
function input(c,x,y,n=4){
 const steps=Array.from({length:n},()=>[x,y,88,++c.seq])
 send(c,{cmd:'input',steps})
}
const response=await fetch('https://api.cloudflare.com/client/v4/accounts/'+process.env.CLOUDFLARE_ACCOUNT_ID+'/workers/subdomain',{headers:{Authorization:'Bearer '+process.env.CLOUDFLARE_API_TOKEN}})
const {result}=await response.json()
assert(result?.subdomain,'Cannot resolve the account Workers subdomain')
writeFileSync(config,JSON.stringify({name,main:'entry.mjs',compatibility_date:'2025-06-01',workers_dev:true,durable_objects:{bindings:[{name:'ROOMS',class_name:'FieldRoom',script_name:'meridian-field'}]}}))
writeFileSync(join(tmp,'entry.mjs'),`const hashes=${JSON.stringify(secret.map(s=>createHash('sha256').update(s).digest('hex')))}
export default {async fetch(request,env){
 const [protocol,ticket]=String(request.headers.get('Sec-WebSocket-Protocol')).split(/,\\s*/)
 if(request.headers.get('Upgrade')!=='websocket'||protocol!=='meridian'||!ticket||Date.now()>${Date.now()+600000})return new Response('Closed',{status:403})
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ticket))
 const i=hashes.indexOf(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join(''))
 if(i<0)return new Response('Unauthorized',{status:403})
 const crew='${name}',id='seat-'+i
 const access={crew,scene:'arrival',id,gm:i===0,actor:{id,name:['Referee','Driver','Natasha'][i],sprite:i===2?'natasha':''},directory:[],ephemeral:true}
 const room=env.ROOMS.get(env.ROOMS.idFromName(JSON.stringify(['deployment-test',crew])))
 return room.fetch('https://room/join',{headers:{Upgrade:'websocket','Sec-WebSocket-Protocol':'meridian','X-Seat':encodeURIComponent(JSON.stringify(access))}})
}}`)
try{
 run('deploy')
 for(const ticket of secret){
  let connected=false
  for(let attempt=0;attempt<8&&!connected;attempt++){
   const ws=new WebSocket('wss://'+name+'.'+result.subdomain+'.workers.dev',['meridian',ticket])
   const c={ws,seq:0}
   ws.onmessage=({data})=>{const packet=JSON.parse(data);if(packet.players)c.packet=packet;else if(packet.report)c.report=packet.report}
   try{await until(()=>c.packet,'first workshop packet');clients.push(c);connected=true}
   catch(e){ws.close();if(attempt===7)throw e;await delay(1000)}
  }
 }
 const [gm,driver,natasha]=clients
 await until(()=>clients.every(c=>c.packet.online===3),'three shared seats')
 async function place(c,x,y){
  const dest=world(c.packet.tractor.swift,x,y)
  send(gm,{cmd:'desk',op:'move',n:c.packet.id,...dest})
  await until(()=>Math.hypot(self(c).x-dest.x,self(c).y-dest.y)<1,'seat at Swift')
 }
 async function interact(c,key,test){
  send(c,{cmd:'tractor',key});await until(test,key);console.log('Verified',key)
 }
 await place(driver,31,-48)
 await interact(driver,'swiftSit0',()=>driver.packet.tractor.swift.seats[0]===driver.packet.id)
 await place(natasha,-102,0)
 await interact(natasha,'swiftBoard',()=>self(natasha).deck===3)
 await interact(driver,'swiftStart',()=>driver.packet.tractor.swift.running)
 const positions=()=>local(natasha.packet.tractor.swift,self(natasha))
 // Leave the narrow service bay before turning in the yard.
 const parkedX=driver.packet.tractor.swift.x
 for(let i=0;i<160&&driver.packet.tractor.swift.x<parkedX+375;i++){
  input(driver,0,-1);await delay(42)
 }
 assert(driver.packet.tractor.swift.x>=parkedX+350,'Reached the open yard')
 const cabinStart=positions(),initialAngle=driver.packet.tractor.swift.a
 // Move toward the marked ladder while the driver steers. Release movement before climbing.
 for(let i=0;i<8;i++){input(driver,1,-1);input(natasha,1,-1);await delay(42)}
 for(let i=0;i<8;i++){input(driver,1,-1);input(natasha,0,0);await delay(42)}
 await until(()=>self(natasha).ack===natasha.seq,'passenger inputs')
 const cabinEnd=positions(),walk=Math.hypot(cabinEnd.x-cabinStart.x,cabinEnd.y-cabinStart.y)
 assert(walk>5&&self(natasha).deck===3,'Natasha must walk in vehicle coordinates')
 assert(Math.abs(driver.packet.tractor.swift.a-initialAngle)>.04,'Swift must be turning during the walk')
 await interact(natasha,'swiftRoof',()=>self(natasha).deck===4)
 const roof=positions(),start=natasha.packet.tractor.swift
 let drift=0,yaw=0,travel=0
 for(let i=0;i<40;i++){
  input(driver,1,-1);await delay(42)
  const s=natasha.packet.tractor.swift,q=positions()
  assert.equal(self(natasha).deck,4)
  drift=Math.max(drift,Math.hypot(q.x-roof.x,q.y-roof.y))
  yaw=Math.max(yaw,Math.abs(s.a-start.a));travel=Math.max(travel,Math.hypot(s.x-start.x,s.y-start.y))
  if(yaw>.45&&travel>20)break
 }
 assert(yaw>.25&&travel>15,'Driver must turn and translate with Natasha on roof')
 assert(drift<.25,'Roof drift '+drift)
 const beforeJump=natasha.packet.tractor.swift
 let jumps=0,landing=null,landed=false,postLandTravel=0,landVehicle=null
 const trace=({data})=>{
  const pkt=JSON.parse(data),p=pkt.players?.find(p=>p.id===pkt.id)
  if(!p)return
  if(p.action?.leap&&!landing){landing={x:p.action.x+p.action.dx,y:p.action.y+p.action.dy};jumps++}
  if(landing&&!p.action){landed=true;landVehicle??=pkt.tractor.swift}
 }
 natasha.ws.addEventListener('message',trace)
 send(natasha,{cmd:'tractor',key:'leap'})
 for(let i=0;i<100;i++){
  input(driver,1,-1);await delay(42)
  if(!landed)continue
  const p=self(natasha),s=natasha.packet.tractor.swift
  assert.equal(p.deck,0,'Passenger reattached to roof')
  assert(Math.hypot(p.x-landing.x,p.y-landing.y)<0.5,'Landing drifted from launch target')
  postLandTravel=Math.hypot(s.x-landVehicle.x,s.y-landVehicle.y)
  if(postLandTravel>35&&Math.abs(s.a-beforeJump.a)>.15)break
 }
 natasha.ws.removeEventListener('message',trace)
 assert.equal(jumps,1,'Jump must start at the Swift roof edge')
 assert(landed&&postLandTravel>35,'Swift must keep driving past the landed passenger')
 assert(Math.abs(landVehicle.a-beforeJump.a)>.015,'Swift must turn during flight')
 await until(()=>gm.packet.desk?.units?.some(p=>p.id===natasha.packet.id&&Math.hypot(p.x-landing.x,p.y-landing.y)<0.5),'GM observed same landing')
 console.log('Jump verified on passenger and GM sockets while driver turned:',JSON.stringify({postLandTravel,turnDuringFlight:landVehicle.a-beforeJump.a}))
 for(const paused of [true,false]){
  send(gm,{cmd:'desk',op:'pause',paused})
  await until(()=>clients.every(c=>c.packet.paused===paused),'shared pause '+paused)
 }
 console.log('Live workshop passed:',JSON.stringify({seats:3,cabinWalk:walk,roofTurnDegrees:yaw*180/Math.PI,vehicleTravel:travel,maxRoofDrift:drift}))
}finally{
 for(const {ws} of clients)ws.close()
 try{
  const deleted=await fetch('https://api.cloudflare.com/client/v4/accounts/'+process.env.CLOUDFLARE_ACCOUNT_ID+'/workers/scripts/'+name,{method:'DELETE',headers:{Authorization:'Bearer '+process.env.CLOUDFLARE_API_TOKEN}})
  if(!deleted.ok&&deleted.status!==404)throw Error('Test Worker cleanup HTTP '+deleted.status)
 }finally{rmSync(tmp,{recursive:true,force:true})}
}

if(process.env.GITHUB_EVENT_PATH&&JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH)).head_commit?.message==='Verify turning Swift jumps and restore Workshop Personnel visibility')await import('./workshop-personnel.mjs')
