const reply=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store'}})
export default {async fetch(req,env){
 const {pathname,origin}=new URL(req.url)
 if(pathname==="/api/table"){try{return await tabletop(req,env.DB,origin)}catch{return reply({error:"Table unavailable"},503)}}
 if(!pathname.startsWith('/api/'))return env.ASSETS.fetch(req)
 if(pathname.startsWith("/api/studio/")){try{return await studio(req,env,pathname.slice(12),origin)}catch{return reply({error:"Studio unavailable"},503)}}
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
 if(Number(req.headers.get('Content-Length'))>16000)return reply({},413)
 const data=req.method==='POST'?await req.json().catch(()=>null):null
 const f=req.method==='GET'?Number(new URL(req.url).searchParams.get('f')??2910):data?.f??2910
 if(!Number.isInteger(f)||f<100||f>10000)return reply({},400)
 if(f!==2910){
  await db.prepare('CREATE TABLE IF NOT EXISTS radio_channels(id TEXT PRIMARY KEY,f INTEGER,stamp INTEGER,body TEXT)').run()
  await db.prepare('CREATE INDEX IF NOT EXISTS channel_stamp ON radio_channels(f,stamp DESC)').run()
  if(req.method==='GET')return reply((await db.prepare('SELECT stamp,body FROM radio_channels WHERE f=? ORDER BY stamp DESC LIMIT 40').bind(f).all()).results)
  if(typeof data?.body!=='string'||!data.body.trim()||data.body.length>1200||!/^[-0-9a-f]{36}$/.test(data.id))return reply({},400)
  await db.batch([
   db.prepare('INSERT OR IGNORE INTO radio_channels VALUES (?,?,?,?)').bind(data.id,f,Date.now(),data.body.trim()),
   db.prepare('DELETE FROM radio_channels WHERE id IN (SELECT id FROM radio_channels WHERE f=? ORDER BY stamp DESC LIMIT -1 OFFSET 40)').bind(f)
  ])
  return reply({sent:true})
 }
 await db.prepare('CREATE TABLE IF NOT EXISTS radio_log(id TEXT PRIMARY KEY, stamp INTEGER, body TEXT)').run()
 if(req.method==='GET')return reply((await db.prepare('SELECT stamp,body FROM radio_log ORDER BY stamp DESC LIMIT 40').all()).results)

 if(typeof data?.body!=='string'||!data.body.trim()||data.body.length>1200||!/^[-0-9a-f]{36}$/.test(data.id))return reply({},400)
 await db.batch([
 db.prepare('INSERT OR IGNORE INTO radio_log VALUES (?,?,?)').bind(data.id,Date.now(),data.body.trim()),
 db.prepare('DELETE FROM radio_log WHERE id IN (SELECT id FROM radio_log ORDER BY stamp DESC LIMIT -1 OFFSET 40)')
 ])
 return reply({sent:true})
}

async function studio(req,env,path,origin){
 const db=env.DB,now=Date.now()
 const sql=(q,...args)=>db.prepare(q).bind(...args)
 const fail=(error,status=400)=>reply({error},status)
 const audio=bytes=>new Response(bytes,{headers:{'content-type':'audio/mpeg','cache-control':'no-store','x-content-type-options':'nosniff'}})
 if(!env.GM_STUDIO_KEY)return path==='live'?reply([]):fail('Set GM_STUDIO_KEY in Pages production secrets.',503)
 await db.prepare('CREATE TABLE IF NOT EXISTS transmissions(f INTEGER PRIMARY KEY,id TEXT UNIQUE,name TEXT,body TEXT,expires INTEGER,clip BLOB)').run()
 if(req.method==='GET'&&path==='live'){
  return reply((await sql('SELECT id,f,name,body,expires FROM transmissions WHERE expires>?',now).all()).results)
 }
 if(req.method==='GET'&&/^clip\/[a-f0-9-]{36}$/.test(path)){
  const row=await sql('SELECT clip FROM transmissions WHERE id=? AND expires>?',path.slice(5),now).first()
  return row?audio(new Uint8Array(row.clip)):fail('Off air',404)
 }
 if(req.method!=='POST'||req.headers.get('Origin')!==origin||req.headers.get('Authorization')!=='Bearer '+env.GM_STUDIO_KEY)return fail('Invalid GM key',403)
 await db.prepare('CREATE TABLE IF NOT EXISTS casting(npc TEXT PRIMARY KEY,voice TEXT)').run()
 if(path==='desk'){
  await sql('DELETE FROM transmissions WHERE expires<=?',now).run()
  return reply({casting:(await db.prepare('SELECT * FROM casting').all()).results})
 }
 if(path==='cast'){
  const {npc,voice}=await req.json()
  if(typeof npc!=='string'||!/^[a-z]{1,30}$/.test(npc)||typeof voice!=='string'||!/^([ab][fm]_[a-z]+)\/(0\.88|1|1\.14)$/.test(voice)||voice.length>40)return fail('Invalid casting')
  await sql('INSERT OR REPLACE INTO casting VALUES(?,?)',npc,voice).run()
  return reply({})
 }
 if(path==='air'){
  if(+req.headers.get('content-length')>1500000)return fail('Maximum 1.4 MB')
  const form=await req.formData(),clip=form.get('clip'),f=Number(form.get('f')),minutes=Number(form.get('minutes'))
  const name=form.get('name'),body=form.get('body')
  if(!Number.isInteger(f)||f<100||f>10000||Math.abs(f-2910)<65||![1,5,15,60].includes(minutes)||typeof name!=='string'||!name.trim()||name.length>50||typeof body!=='string'||!body.trim()||body.length>900||!clip?.size||clip.size>1400000)return fail('Check frequency, script and MP3 size. Keep 28.46–29.74 clear for Public.')
  const bytes=await clip.arrayBuffer(),b=new Uint8Array(bytes)
  if(!(b[0]===255&&(b[1]&224)===224||b[0]===73&&b[1]===68&&b[2]===51))return fail('Use MP3 audio')
  const row=await sql('INSERT INTO transmissions(f,id,name,body,expires,clip) SELECT ?,?,?,?,?,? WHERE (SELECT count(*) FROM transmissions WHERE expires>?)<12 ON CONFLICT(f) DO UPDATE SET id=excluded.id,name=excluded.name,body=excluded.body,expires=excluded.expires,clip=excluded.clip WHERE transmissions.expires<=? RETURNING id',f,crypto.randomUUID(),name,body,now+minutes*60000,bytes,now,now).first()
  return row?reply(row):fail('Frequency occupied or 12 channels active. Stop a broadcast first.',409)
 }
 const {id,npc,voice,text}=await req.json()
 if(path==='stop'){await sql('DELETE FROM transmissions WHERE id=?',id).run();return reply({})}
 return fail('Unknown action',404)
}

// A player key grants one seat. A crew invitation only creates new seats.
async function tabletop(req,db,origin){
 const fail=(error,status=400)=>reply({error},status)
 if(!['GET','POST'].includes(req.method))return fail('Invalid method',405)
 if(req.method==='POST'&&req.headers.get('Origin')!==origin)return fail('Invalid origin',403)
 const data=req.method==='POST'?await req.json().catch(()=>null):{}
 if(!data||typeof data!=='object')return fail('Invalid request')
 const q=(sql,...args)=>db.prepare(sql).bind(...args)
 const hash=async key=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key)))).join('-')
 const code=()=>crypto.randomUUID().replaceAll('-','')
 const now=Date.now()
 if(data.action==='join'||data.action==='create'){
  const name=String(data.name||'').trim()
  if(!name||name.length>28)return fail('Enter a callsign up to 28 characters.')
  await db.batch([
   db.prepare('CREATE TABLE IF NOT EXISTS seats (id TEXT PRIMARY KEY,token TEXT UNIQUE,crew TEXT,name TEXT COLLATE NOCASE,x REAL,y REAL,seen INTEGER, UNIQUE(crew,name))'),
   db.prepare('CREATE TABLE IF NOT EXISTS traffic (id INTEGER PRIMARY KEY,crew TEXT,name TEXT,body TEXT,stamp INTEGER,kind TEXT)'),
  ])
  await db.prepare('CREATE INDEX IF NOT EXISTS traffic_by_crew ON traffic(crew,id DESC)').run()
  const crew=data.action==='create'?code().slice(0,16):String(data.crew).toLowerCase().trim()
  const {n}=await q('SELECT count(*) n FROM seats WHERE crew=?',crew).first()
  if(!n&&data.action==='join')return fail('Check the crew code.',404)
  if(n>=24)return fail('This table is full.')
  const key=code()
  const row=await q('INSERT OR IGNORE INTO seats VALUES(?,?,?,?,?,?,?) RETURNING id',code(),await hash(key),crew,name,2+n%8,3+Math.floor(n/8),now).first()
  return row?reply({key}):fail('Callsign taken. Use your return key or another name.',409)
 }
 const key=req.headers.get('Authorization')?.slice(7)
 if(!/^[a-f0-9]{32}$/.test(key||''))return fail('Enter your personal return key.',401)
 const me=await q('SELECT id,crew,name,seen FROM seats WHERE token=?',await hash(key)).first()
 if(!me)return fail('Unknown return key.',401)
 const {crew,id,name}=me
 if(data.action==='move'){
  const {x,y}=data
  if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||x>=16||y<0||y>=10)return fail('Outside board')
  await q('UPDATE seats SET x=?,y=?,seen=? WHERE id=?',x,y,now,id).run()
 }else if(['say','roll'].includes(data.action)){
  let body=String(data.body||'').trim()
  if(data.action==='roll'){
   const dice=data.dice
   if(!Array.isArray(dice)||!dice.length||dice.length>2||!dice.every(n=>[6,8,10,12].includes(n)))return fail('Invalid dice')
   let hits=0
   body=dice.map(n=>{
    const value=1+Math.floor(crypto.getRandomValues(new Uint32Array(1))[0]/4294967296*n)
    hits+=value>=10?2:value>=6?1:0
    return 'D'+n+' → '+value
   }).join('  +  ')+' · '+hits+(hits===1?' success':' successes')
  }
  if(!body||body.length>600)return fail('Enter 1–600 characters.')
  await db.batch([q('INSERT INTO traffic(crew,name,body,stamp,kind) VALUES(?,?,?,?,?)',crew,name,body,now,data.action),
   q('DELETE FROM traffic WHERE crew=? AND id < (SELECT id FROM traffic WHERE crew=? ORDER BY id DESC LIMIT 1 OFFSET 99)',crew,crew)])
 }
 if(now-me.seen>30000)await q('UPDATE seats SET seen=? WHERE id=?',now,id).run()
 const [seats,events]=await db.batch([q('SELECT id,name,x,y,seen FROM seats WHERE crew=? ORDER BY rowid',crew),q('SELECT id,name,body,kind,stamp FROM traffic WHERE crew=? ORDER BY id',crew)])
 return reply({crew,id,name,seats:seats.results,events:events.results,now})
}
