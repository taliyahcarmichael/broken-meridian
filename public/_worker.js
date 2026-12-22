const reply=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store'}})
export default {async fetch(req,env){
 const {pathname,origin}=new URL(req.url)
 if(!pathname.startsWith('/api/'))return env.ASSETS.fetch(req)
 if(pathname==="/api/radio"){try{return await radio(req,env.DB,origin)}catch{return reply({},503)}}
 if(pathname==='/api/orders'){try{return await orders(req,env.DB,origin)}catch{return reply({},503)}}
 if(pathname==='/api/charts'){try{return await charts(req,env.DB,origin)}catch{return reply({},503)}}
 const match=pathname.match(/^\/api\/sheets(?:\/([a-f0-9-]{36}))?$/)
 if(!match)return reply({},404)
 const id=match[1],db=env.DB
 try{
 await db.prepare('CREATE TABLE IF NOT EXISTS files(id TEXT PRIMARY KEY,owner TEXT,version INTEGER,name TEXT,data TEXT,updated INTEGER)').run()
 const sql=(q,...args)=>db.prepare(q).bind(...args)
 if(req.method==='GET'){
 if(!id)return reply((await db.prepare('SELECT id,name,version FROM files ORDER BY updated DESC').all()).results)
 const row=await sql('SELECT data,version FROM files WHERE id=?',id).first()
 return row?reply({file:JSON.parse(row.data),version:row.version}):reply({},404)
 }
 const token=req.headers.get('Authorization')
 if(!id||req.headers.get('Origin')!==origin||!/^Bearer [a-f0-9]{64}$/.test(token))return reply({},403)
 const owner=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))).join('-')
 if(req.method==='DELETE')return await sql('DELETE FROM files WHERE id=? AND owner=? RETURNING id',id,owner).first()?reply({}):reply({},403)
 if(req.method!=='PUT')return reply({},405)
 const raw=await req.arrayBuffer()
 if(raw.byteLength>1550000)return reply({},413)
 const {file:f,version:v}=JSON.parse(new TextDecoder().decode(raw))
 const arrays=['gear','arms','service','journal','history','wounds']
 const simple=x=>['string','number','boolean'].includes(typeof x)
 if(!f||f.id!==id||typeof f.name!=='string'||!Number.isSafeInteger(v)||!arrays.every(k=>Array.isArray(f[k])&&f[k].length<=500&&f[k].every(row=>Array.isArray(row)&&row.length<=20&&row.every(simple)))||Object.keys(f).some(k=>k.startsWith('_')||['constructor','prototype'].includes(k)||(!arrays.includes(k)&&!simple(f[k])))||(f.photo&&f.photo!=='/signal.webp'&&!/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(f.photo)))return reply({},400)
 const args=[f.name.slice(0,80),JSON.stringify(f),Date.now(),id,owner]
 const changed=v?await sql('UPDATE files SET name=?,data=?,updated=?,version=version+1 WHERE id=? AND owner=? AND version=? RETURNING version',...args,v).first():await sql('INSERT OR IGNORE INTO files(name,data,updated,id,owner,version) VALUES(?,?,?,?,?,1) RETURNING version',...args).first()
 return changed?reply(changed):reply({},409)
 }catch{return reply({},503)}
}}
async function charts(req,db,origin){
 const sql=(q,...args)=>db.prepare(q).bind(...args)
 await db.prepare('CREATE TABLE IF NOT EXISTS charts(id TEXT PRIMARY KEY,owner TEXT,data TEXT,expires INTEGER)').run()
 const now=Date.now()
 if(req.method==='GET'){
  const rows=await sql('SELECT id,data FROM charts WHERE expires>? ORDER BY id LIMIT 40',now).all()
  return reply(rows.results.map(row=>({id:row.id,...JSON.parse(row.data)})))
 }
 const auth=req.headers.get('Authorization')
 if(req.headers.get('Origin')!==origin||!/^Bearer [a-f0-9]{64}$/.test(auth))return reply({},403)
 const owner=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(auth)))).join('-')
 const raw=await req.text()
 if(raw.length>60000)return reply({},413)
 const {id,pins,lines,route}=JSON.parse(raw)
 const uuid=v=>typeof v==='string'&&/^[a-f0-9-]{36}$/.test(v)
 if(!uuid(id))return reply({},400)
 if(req.method==='DELETE'){
  await sql('DELETE FROM charts WHERE id=? AND owner=?',id,owner).run()
  return reply({})
 }
 if(req.method!=='PUT')return reply({},405)
 const pair=v=>Array.isArray(v)&&v.length===2
 const pt=v=>pair(v)&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<100000)
 const list=(v,n,test)=>Array.isArray(v)&&v.length<=n&&v.every(test)
 const label=s=>typeof s==='string'&&s.length<=48
 if(!list(pins,200,p=>p&&uuid(p.id)&&pt(p.at)&&label(p.name)&&['Red','Blue','Green','Gold','Ivory','Violet'].includes(p.color))||
 !list(lines,400,l=>pair(l)&&l.every(pt))||
 !(route===null||route&&label(route.name)&&list(route.steps,80,a=>a&&pt(a.at)&&label(a.name))))return reply({},400)
 const changed=await sql('INSERT INTO charts(id,owner,data,expires) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data,expires=excluded.expires WHERE charts.owner=excluded.owner RETURNING id',id,owner,JSON.stringify({pins,lines,route}),now+90000).first()
 if(Math.random()<.03)await sql('DELETE FROM charts WHERE expires<?',now).run()
 return changed?reply({}):reply({},403)
}
async function orders(req,db,origin){
 const room=req.headers.get('X-Room'),who=req.headers.get('Authorization')
 if(!/^[a-f0-9]{64}$/.test(room)||!/^Bearer [a-f0-9-]{36}$/.test(who)||req.method!=='GET'&&req.headers.get('Origin')!==origin)return reply({},403)
 const owner=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(who)))).join('-')
 const sql=(q,...args)=>db.prepare(q).bind(...args)
 await db.prepare('CREATE TABLE IF NOT EXISTS orders_log(room TEXT,id TEXT PRIMARY KEY,owner TEXT,report TEXT,created INTEGER)').run()
 if(req.method==='POST'){
  const raw=await req.text()
  if(raw.length>60000)return reply({},413)
  const r=JSON.parse(raw)
  const str=(v,n)=>typeof v==='string'&&v.length<=n
  const num=(v,min=0,max=999999)=>Number.isFinite(v)&&v>=min&&v<=max
  const stops=s=>s&&str(s.name,48)&&Array.isArray(s.at)&&s.at.length===2&&s.at.every(n=>num(n,-100000,100000))&&
   Object.keys(s).every(k=>['name','at','memo','mode','km','halt','wait','meals','drinks','gas'].includes(k))&&
   str(s.memo??'',140)&&['km','gas','drinks','meals','wait','mode','halt'].every(k=>s[k]===undefined||num(s[k])&&(['km','gas'].includes(k)||Number.isInteger(s[k])))&&(s.mode??0)<=3&&(s.halt??0)<=5
  const m=r.stores
  if(!str(r.name,48)||!str(r.source,40)||!str(r.trust,40)||!str(r.evidence,600)||!Array.isArray(r.steps)||r.steps.length<2||r.steps.length>80||!r.steps.every(stops)||!m||!num(m.party,1,500)||!num(m.road,1)||!num(m.rough,1)||!['food','water','fuel','burn'].every(k=>num(m[k])))return reply({},400)
  const data={name:r.name,source:r.source,trust:r.trust,evidence:r.evidence,steps:r.steps,stores:{party:m.party,road:m.road,rough:m.rough,food:m.food,water:m.water,burn:m.burn,fuel:m.fuel}}
  const inserted=await sql('INSERT INTO orders_log SELECT ?,?,?,?,? WHERE (SELECT count(*) FROM orders_log WHERE room=?)<100 RETURNING id',room,crypto.randomUUID(),owner,JSON.stringify(data),Date.now(),room).first()
  if(!inserted)return reply({},409)
 }else if(req.method==='DELETE'){
  const {id}=await req.json()
  if(!await sql('DELETE FROM orders_log WHERE room=? AND id=? AND owner=? RETURNING id',room,id,owner).first())return reply({},403)
 }else if(req.method!=='GET')return reply({},405)
 const rows=await sql('SELECT id,report,owner FROM orders_log WHERE room=? ORDER BY created DESC LIMIT 100',room).all()
 return reply(rows.results.map(row=>({id:row.id,report:JSON.parse(row.report),mine:row.owner===owner})))
}

async function radio(req,db,origin){
 if(req.method!=='GET'&&req.method!=='POST')return reply({},405)
 if(req.method==='POST'&&(req.headers.get('Origin')!==origin||!req.headers.get('Content-Type')?.startsWith('application/json')))return reply({},403)
 await db.prepare('CREATE TABLE IF NOT EXISTS radio_log(id TEXT PRIMARY KEY, stamp INTEGER, body TEXT)').run()
 if(req.method==='GET')return reply((await db.prepare('SELECT stamp,body FROM radio_log ORDER BY stamp DESC LIMIT 40').all()).results)
 if(Number(req.headers.get('Content-Length'))>16000)return reply({},413)
 const data=await req.json().catch(()=>null)
 if(typeof data?.body!=='string'||!data.body.trim()||data.body.length>1200||!/^[-0-9a-f]{36}$/.test(data.id))return reply({},400)
 await db.batch([
 db.prepare('INSERT OR IGNORE INTO radio_log VALUES (?,?,?)').bind(data.id,Date.now(),data.body.trim()),
 db.prepare('DELETE FROM radio_log WHERE id IN (SELECT id FROM radio_log ORDER BY stamp DESC LIMIT -1 OFFSET 40)')
 ])
 return reply({sent:true})
}
