import {readFileSync,writeFileSync} from 'node:fs'
const read=file=>readFileSync('public/'+file,'utf8')
const worker=read('_worker.js').split('// Bundled field runtime')[0]
const engine=read('room127.js').split('export {')[0]
const dossier=JSON.parse(read("natasha216.json"))
const testDossier=Object.fromEntries(["name","sprite","arms","gear","STR","AGL","INT","EMP","CUF","Ranged Combat"].map(k=>[k,dossier[k]]))
const field=readFileSync('server/field.js','utf8')
// Each invocation gets fresh map globals, including collision and lighting state.
writeFileSync(process.argv[2]||'public/_worker.js',worker+`// Bundled field runtime
${read('forest-stream.js')}
${read('generated.js')}
${readFileSync('server/read-site.js','utf8')}
${read('stores196.js')}
const officeNatasha=${JSON.stringify(dossier)}
const officeTereza=${JSON.stringify(JSON.parse(readFileSync("server/tereza.json","utf8")))}
const workshopTestDossier=${JSON.stringify(testDossier)}
function fieldRoom194(scene,time,storage,directory){
 let fieldScene172,market141; const globalThis={},performance={now:()=>time}
 if(storage?.generated)globalThis.generatedField=makeGenerated(storage.generated)
 if(storage?.generated||scene==='arrival'||scene==='workshop'||scene==='road214'||scene==='bay-drill'){
 ${read('workshop172.js')}
 globalThis.activeMarket141=fieldScene172=globalThis.fieldScene172
 if(scene==='road214')return fieldScene172.tractor

 }
 if(scene==='highway-stop'){
 ${read('highway-stop.js')}
 globalThis.activeMarket141=fieldScene172=globalThis.fieldScene172
 }
 ${engine}
 return room(storage,false,directory)
}
${readFileSync('server/field-clock.js','utf8')}
${field}
const siteData=${readFileSync('server/site-data.json','utf8')}
${['rooms','salvage','utilities'].map(k=>readFileSync('generator/'+k+'.js','utf8').split('if(typeof module')[0]).join('\n')}
${readFileSync('server/furnish.js','utf8')}
${readFileSync('server/motel.js','utf8')}
${readFileSync('server/sites.js','utf8')}
 ${readFileSync('server/office-register.mjs','utf8')}
 ${readFileSync('server/workshop-personnel.mjs','utf8')}
 ${readFileSync('server/travel214.js','utf8')}
`)
if(process.env.FIELD_WORKER_OUT){
 const bundled=readFileSync(process.argv[2]||'public/_worker.js','utf8')
 const runtime=bundled.slice(bundled.indexOf('// Bundled field runtime'),bundled.indexOf('// A request advances one shared timeline.')).replace('now:()=>time','now:typeof time==="function"?time:()=>time')
 writeFileSync(process.env.FIELD_WORKER_OUT,runtime+readFileSync('server/socket.js','utf8'))
}
