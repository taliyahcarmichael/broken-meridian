const reply=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store'}})
export default {async fetch(req,env){
 const {pathname,origin}=new URL(req.url)
 if(!pathname.startsWith('/api/'))return env.ASSETS.fetch(req)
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
