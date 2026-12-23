import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const repo=process.env.GITHUB_WORKSPACE
const base='https://api.cloudflare.com/client/v4/accounts/'+process.env.CLOUDFLARE_ACCOUNT_ID
const response=await fetch(base+'/pages/projects/broken-meridian',{headers:{Authorization:'Bearer '+process.env.CLOUDFLARE_API_TOKEN}})
if(!response.ok)throw Error('Cannot read Pages database binding ('+response.status+')')
const db=(await response.json()).result.deployment_configs.production.d1_databases?.DB
if(!db?.id)throw Error('No production DB binding')
const config=JSON.parse(fs.readFileSync(repo+'/server/wrangler.json'))
config.d1_databases=[{binding:'DB',database_id:db.id}]
const path=repo+'/server/wrangler.ci.json'
fs.writeFileSync(path,JSON.stringify(config))
const output=execFileSync('./node_modules/.bin/wrangler',['deploy','--config',path],{encoding:'utf8',stdio:['ignore','pipe','inherit']})
console.log(output)
const endpoint=output.match(/https:\/\/broken-meridian-field\.[a-z0-9-]+\.workers\.dev/i)?.[0]
if(!endpoint)throw Error('Missing field endpoint')
fs.writeFileSync(repo+'/public/field-endpoint.json',JSON.stringify({endpoint}))
