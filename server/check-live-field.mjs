// Exercise production sockets in a disposable crew, without opening a campaign save.
import assert from 'node:assert/strict'
import {setTimeout as delay} from 'node:timers/promises'
const base='https://api.cloudflare.com/client/v4/accounts/'+process.env.CLOUDFLARE_ACCOUNT_ID
const headers={Authorization:'Bearer '+process.env.CLOUDFLARE_API_TOKEN,'Content-Type':'application/json'}
async function api(path,body){
 const response=await fetch(base+path,{headers,method:body?'POST':'GET',body:body&&JSON.stringify(body)})
 const data=await response.json()
 if(!data.success)throw Error(JSON.stringify(data.errors))
 return data.result
}
const project=await api('/pages/projects/broken-meridian')
const db=project.deployment_configs.production.d1_databases.DB.id
const sql=(sql,params=[])=>api('/d1/database/'+db+'/query',{sql,params})
const {subdomain}=await api('/workers/subdomain')
const crew='check-'+crypto.randomUUID()
const clients=[]
async function until(check,label){
 for(let i=0;i<200;i++){if(check())return;await delay(100)}
 throw Error('Timed out waiting for '+label)
}
try{
 await sql('CREATE TABLE IF NOT EXISTS field_tickets(ticket TEXT PRIMARY KEY,expires INTEGER,data TEXT)')
 for(let i=0;i<3;i++){
  const ticket=crypto.randomUUID(),id='check-'+i
  const access={crew,scene:'arrival',id,gm:i===0,actor:{id,name:'Field check '+i},directory:[]}
  await sql('INSERT INTO field_tickets VALUES(?,?,?)',[ticket,Date.now()+60000,JSON.stringify(access)])
  const ws=new WebSocket('wss://meridian-field.'+subdomain+'.workers.dev',['meridian',ticket])
  const client={ws};clients.push(client)
  ws.onmessage=({data})=>{const packet=JSON.parse(data);if(packet.players)client.packet=packet}
  await until(()=>client.packet,'first workshop update for seat '+i)
 }
 await until(()=>clients.every(c=>c.packet.online===3),'three shared seats')
 const players=clients.slice(1)
 for(let seq=1;seq<=40;seq++){
  for(const {ws,packet} of players)ws.send(JSON.stringify({cmd:'input',epoch:packet.epoch,steps:[[1,0,88,seq]]}))
  await delay(16)
 }
 await until(()=>players.every(c=>c.packet.players.some(p=>p.ack===40)),'both player movement acknowledgements')
 const gm=clients[0]
 for(const paused of [true,false]){
  gm.ws.send(JSON.stringify({cmd:'desk',op:'pause',paused}))
  await until(()=>clients.every(c=>c.packet.paused===paused),'shared pause state '+paused)
 }
 console.log('Live Last Service workshop verified with a GM and two players, both movement acknowledgements, pause and resume.')
}finally{
 for(const {ws} of clients)ws.close()
 await delay(2500)
 await sql('DELETE FROM field_tickets WHERE json_extract(data,\'$.crew\')=?',[crew])
 await sql("DELETE FROM field193 WHERE crew=? AND scene='arrival'",[crew])
}
