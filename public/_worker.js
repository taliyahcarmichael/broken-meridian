const reply=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store'}})
export default {async fetch(req,env){
 const {pathname,origin}=new URL(req.url)
 if(!pathname.startsWith('/api/'))return env.ASSETS.fetch(req)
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
