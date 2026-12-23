// Node 24 with Playwright. Uses an isolated SQLite database and local assets.
const fs=require('fs'),assert=require('assert'),{chromium}=require('playwright')
;(async()=>{
const {DatabaseSync}=require('node:sqlite'),sql=new DatabaseSync(':memory:')
const DB={prepare(s){try{const q=sql.prepare(s);let args=[]
return {bind(...a){args=a;return this},first:()=>q.get(...args)||null,all:()=>({results:q.all(...args)}),run:()=>({meta:q.run(...args)}),raw:()=>q.all(...args)}}catch(e){console.log('SQL',s.slice(0,90),e.message);throw e}},batch:ar=>ar.map(q=>q.all())}
const w=(await import(process.cwd()+'/public/_worker.js')).default
const crew='123456789abcdef0',prefix='bm_'+crew+'_vtt_',hero=crypto.randomUUID()
sql.exec('CREATE TABLE seats(id,name,crew,token);CREATE TABLE files(id,name,data,version,updated);CREATE TABLE bm_links(file,crew,seat,controller);CREATE TABLE bm_tests(id,crew,report)')
for(const id of ['a','b','c'])sql.prepare("insert into seats values(?,?,?,?)").run(id,id,crew,Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id.repeat(32))))).join('-'))
const req=(id,body,path='/api/tabletop')=>w.fetch(new Request('https://test'+path,{method:'POST',headers:{Origin:'https://test',Authorization:'Bearer '+id.repeat(32),'Content-Type':'application/json'},body:JSON.stringify(body)}),{DB})
sql.prepare('insert into files values(?,?,?,?,0)').run(hero,'Mira',JSON.stringify({call:'Mira',AGL:'B',Driving:'C'}),1)
sql.prepare('insert into bm_links values(?,?,?,?)').run(hero,crew,'b','b')
const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-webgl']})
try{
async function page(id){
const p=await b.newPage({viewport:{width:1420,height:870}})
p.on('pageerror',e=>{throw e})
p.setDefaultTimeout(4500)
await p.addInitScript(id=>localStorage.setItem('bm.seat.v1',id.repeat(32)),id)
await p.route('**/*',async r=>{
 const u=new URL(r.request().url()),path=u.pathname
 if(path==='/api/tabletop'||path==='/api/actors'){
 const body=r.request().postDataJSON(),res=await req(id,body,path)
 const text=await res.text()
 return r.fulfill({status:res.status,body:text,contentType:'application/json'})
 }
 let f='public'+path
 if(fs.existsSync(f+'.html'))f+='.html'
 if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({path:f})
 return r.abort()
})
await p.goto('https://test/rolling-station?live=1')
return p
}
const [g,p]=await Promise.all([page('a'),page('b')])
const v=await page('c')
const click=(f,a)=>f.click('[data-id="'+a+'"]')
const call=(id,action,rev)=>req(id,{op:'station219',action,rev},'/api/actors')
await g.fill('#title','Bridge')
await click(g,'send')
await p.waitForSelector('[data-id=roll]')
assert.equal((await call('c','roll',1)).status,403)
await click(p,'roll')
await p.waitForSelector('[data-id=accept]')
await v.waitForSelector('[data-id=replay]')
assert.deepEqual(await v.locator('.die span').allTextContents(),await p.locator('.die span').allTextContents())
assert.equal(await p.locator('#handle').evaluate(el=>getComputedStyle(el).opacity),'1')
assert.equal((await call('b','roll',1)).status,409)
await p.reload()
await p.waitForSelector('[data-id=accept]')
await click(p,'accept')
await g.waitForSelector('#panel progress')
await click(v,'archive')
await v.waitForSelector('.log')
const start=await req('a',{op:'station219',action:'start',rev:3,files:[hero],title:'Push test',mode:'Individual',skill:'Driving',allow:true,mod:0,help:0,target:1},'/api/actors')
assert.equal(start.status,200)
// Set a reproducible initial throw in the isolated fixture, keeping the server's push random.
sql.prepare("UPDATE "+prefix+"station SET data=json_set(data,'$.roll',json(?))").run(JSON.stringify({values:[1,4],pushed:false,total:0}))
const result=await(await call('b','push',4)).json()
assert.equal(result.state.roll.values[0],1)
assert.equal((await call('b','push',4)).status,409)
assert.equal((await call('b','push',5)).status,409)
const file=sql.prepare('select data,version from files').get()
assert.equal(file.version,2)
assert.equal(JSON.parse(file.data).damage,result.state.roll.cost)
console.log('PASS')
}finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,450));process.exitCode=1})
