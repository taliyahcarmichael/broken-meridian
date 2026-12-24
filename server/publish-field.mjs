import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const account=process.env.CLOUDFLARE_ACCOUNT_ID
async function api(path){
 const res=await fetch('https://api.cloudflare.com/client/v4/accounts/'+account+path,{headers:{Authorization:'Bearer '+process.env.CLOUDFLARE_API_TOKEN}})
 const json=await res.json()
 if(!json.success)throw Error(JSON.stringify(json.errors))
 return json.result
}
const project=await api('/pages/projects/broken-meridian')
const id=project.deployment_configs.production.d1_databases.DB.id
const {subdomain}=await api('/workers/subdomain')
const dir=process.env.RUNNER_TEMP
const out=dir+'/field-worker.mjs'
execFileSync('node',['server/deploy.mjs'],{env:{...process.env,FIELD_WORKER_OUT:out}})
const config={name:'meridian-field',main:out,compatibility_date:'2025-06-01',workers_dev:true,d1_databases:[{binding:'DB',database_name:'meridian',database_id:id}],durable_objects:{bindings:[{name:'ROOMS',class_name:'FieldRoom'}]},migrations:[{tag:'v1',new_sqlite_classes:['FieldRoom']}]}
writeFileSync(dir+'/field-wrangler.json',JSON.stringify(config))
execFileSync(dir+'/node_modules/.bin/wrangler',['deploy','--config',dir+'/field-wrangler.json'],{stdio:'inherit'})
const file='public/_worker.js'
writeFileSync(file,readFileSync(file,'utf8').replaceAll('__MERIDIAN_SOCKET__','wss://meridian-field.'+subdomain+'.workers.dev'))
