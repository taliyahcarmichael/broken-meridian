// One-time roster repair for the single enabled Workshop. Keep sheet contents out of logs.
import {readFileSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
const base='https://api.cloudflare.com/client/v4/accounts/'+process.env.CLOUDFLARE_ACCOUNT_ID
const headers={Authorization:'Bearer '+process.env.CLOUDFLARE_API_TOKEN,'Content-Type':'application/json'}
async function api(path,body){
 const res=await fetch(base+path,{headers,method:body?'POST':'GET',body:body&&JSON.stringify(body)})
 const data=await res.json()
 if(!data.success)throw Error('Cloudflare roster query failed: '+data.errors.map(e=>e.code).join(','))
 return data.result
}
const project=await api('/pages/projects/broken-meridian')
const db=project.deployment_configs.production.d1_databases.DB.id
const query=async(sql,...params)=>(await api('/d1/database/'+db+'/query',{sql,params}))[0].results
const crews=await query('SELECT crew FROM orsa117_access')
if(crews.length!==1)throw Error('Cannot identify a unique Workshop crew')
const {crew}=crews[0]
const match="(json_extract(f.data,'$.serial')='VF · BZ-086' OR lower(f.name)='natalia dmitrievna')"
const linked=()=>query('SELECT f.id FROM bm_links l JOIN files f ON f.id=l.file WHERE l.crew=? AND '+match,crew)
if(!(await linked()).length){
 const [gm]=await query('SELECT id FROM seats WHERE crew=? ORDER BY rowid LIMIT 1',crew)
 if(!gm)throw Error('Workshop crew lacks a GM seat')
 // Only a verified crew assignment or a known public starter may supply a missing link.
 if(!/^[a-z0-9_-]+$/i.test(crew))throw Error('Unexpected crew identifier')
 const table='bm_'+crew+'_vtt_users'
 const assigned=(await query("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?",table)).length?
  await query('SELECT DISTINCT f.id FROM files f JOIN "'+table+'" u ON u.hero=f.id WHERE '+match+' AND NOT EXISTS(SELECT 1 FROM bm_links l WHERE l.file=f.id)'):[]
 if(assigned.length>1)throw Error('Multiple assigned Natalia records require review')
 let file=assigned[0]?.id
 if(!file){
  const seed=JSON.parse(readFileSync('public/natasha216.json'))
  console.log('Installing the published starter dossier for the Workshop crew.')
  file=randomUUID()
  await query('INSERT INTO files(id,owner,version,name,data,updated) VALUES(?,?,1,?,?,?)',file,randomUUID(),seed.name,JSON.stringify({...seed,id:file,wounds:[]}),Date.now())
 }
 console.log('Restoring Workshop crew linkage.')
 await query('INSERT INTO bm_links(file,crew,seat,controller) VALUES(?,?,?,NULL) ON CONFLICT DO NOTHING',file,crew,gm.id)
}
if(!(await linked()).length)throw Error('Natalia missing from Workshop roster after repair')
console.log('Confirmed Natalia Dmitrievna on the enabled Workshop Personnel roster.')
