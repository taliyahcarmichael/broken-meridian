const $=s=>document.querySelector(s), modal=$('dialog')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={flag:'M1 0h1v1h6v1h3v5H7V6H2v6H1z',cast:'M4 0h4v5H4zM3 6h6v1h2v5H1V7h2z',scene:'M0 1h12v10H0zM1 2v7l3-3 2 2 3-4 2 3V2z',radio:'M0 3h3l6-3h2L5 3h7v9H0zM1 4v2h10V4zM2 8v2h2V8zM6 8v1h5V8z',talk:'M0 1h12v8H5l-3 3V9H0zM2 3v1h8V3zM2 6v1h6V6z',play:'M1 1h10v10H1zM4 3v6l5-3z',sun:'M5 0h2v2H5zM3 3h6v6H3zM0 5h2v2H0zM10 5h2v2h-2zM5 10h2v2H5z',dice:'M1 1h10v10H1zM2 2v2h2V2zM5 5v2h2V5zM8 8v2h2V8z'}
const icon=k=>k?'<svg aria-hidden="true" viewBox="0 0 12 12"><path fill-rule="evenodd" d="'+paths[k]+'"/></svg>':''
$('strong i').innerHTML=icon('flag')
const btn=(a,label,on=false,k='')=>'<button type="button" data-a="'+a+'" class="'+(on?'chosen':'')+'">'+icon(k)+label+'</button>'
const opts=(list,val)=>list.map(v=>'<option '+(v===val?'selected':'')+'>'+esc(v)+'</option>').join('')
function show(title,html){
 modal.innerHTML='<div class="row"><strong>'+esc(title)+'</strong>'+btn('close','Close ×')+'</div>'+html
 modal.showModal()
}
function conditions(){
 const fx=$('#fx'), key=weather+setting
 const hour=time?Number(time.slice(0,2)):12
 fx.dataset.sky=hour<5||hour>=20?'night':hour<8||hour>=17?'dusk':'day'
 if(fx.dataset.key===key)return
 fx.dataset.key=key
 fx.className=weather.toLowerCase()+' '+setting.toLowerCase()
 fx.replaceChildren()
 if(setting==='Underground'||!['Snow','Rain'].includes(weather))return
 const snow=weather==='Snow'
 const count=setting==='Outdoors'?185:setting==='Shelter'?105:60
 for(let i=0;i<count;i++){
  const dot=document.createElement('i')
  const duration=(snow?4:.55)*(1+Math.random())
  dot.style.cssText='left:'+Math.random()*108+'%;animation-duration:'+duration+'s;animation-delay:-'+duration*Math.random()+'s;opacity:'+(0.4+Math.random()*.6)
  fx.append(dot)
 }
}
const caption=$('#caption')
// Seed and cache the shapes so a repaint never changes the current splash.
const mattes=new Map()
function inkMatte(variant){
 if(mattes.has(variant))return mattes.get(variant)
 // Seed, curvature, spray reach, droplet radius, streaks, drips, slant
 let [seed,power,reach,radius,streaks,drips,tilt]=[
  [47,.53,75,7,.09,.035,0], // Narrator
  [97,.57,82,8,.13,.02,12],
  [181,.32,49,4,.03,.105,-10],
  [283,.68,80,11,.015,.008,-6],
  [383,.42,88,3,.23,.045,16]
 ][variant]
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const curve=x=>Math.sign(x)*Math.pow(Math.abs(x),power)
 let edge='',spots=''
 for(let i=0;i<800;i++){
  const a=i*Math.PI/400,c=Math.cos(a),s=Math.sin(a)
  const r=1+.028*Math.sin(13*a)+.018*Math.sin(23*a)+rand()*.055
  const x=500+337*curve(c)*r,y=250+161*curve(s)*r+tilt*c
  edge+=(i?'L':'M')+Math.round(x)+' '+Math.round(y)
  const d=rand()**3*reach,t=rand()**4*radius+.45
  spots+='<circle cx="'+Math.round(x+c*d*1.25)+'" cy="'+Math.round(y+s*d)+'" r="'+t.toFixed(1)+'"/>'
  if(rand()<streaks)spots+=' <path d="M'+Math.round(x-5)+' '+Math.round(y-4)+'l10 8 '+Math.round(c*d*1.25)+' '+Math.round(s*d)+'Z"/>'
  if(s>.7&&rand()<drips)spots+='<rect x="'+Math.round(x)+'" y="'+Math.round(y-16)+'" width="3" height="'+Math.round(32+rand()*60)+'" rx="1.5"/>'
 }
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" preserveAspectRatio="none"><g fill="#18191b"><path d="'+edge+'Z"/>'+spots+'</g></svg>'
 const art='url("data:image/svg+xml,'+encodeURIComponent(svg)+'")'
 mattes.set(variant,art)
 return art
}
// Match the dice tray's result slip, including its alternating key samples.
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const keys=[2,1].map(n=>{
 const a=new Audio('/key'+n+'.mp3')
 a.volume=.062
 return a
})
let quiet=false,typingTimer,highWater=null
try{quiet=localStorage.getItem('meridian.theatre.quiet')==='1'}catch{}
const pace=$('#pace'),level=$('#level')
for(const control of [pace,level]){
 const key='meridian.theatre.'+control.id
 try{const v=localStorage.getItem(key);if(v!==null)control.value=v}catch{}
 control.oninput=()=>{
  try{localStorage.setItem(key,control.value)}catch{}
  if(control===pace&&+pace.value===0&&caption.matches('.terminal'))finishTyping()
  if(control===level&&bus)bus.gain.value=+level.value/100
 }
}
let audio,bus
function unlock(){
 if(!window.AudioContext||quiet||audio?.state==='running')return
 try{
  if(!audio)audio=new AudioContext()
  if(audio.state==='suspended')audio.resume().catch(()=>{})
 }catch{}
}
for(const event of ['pointerdown','keydown'])document.addEventListener(event,unlock,{capture:true})
function pulse(hz,duration,volume){
 if(quiet||!+level.value||audio?.state!=='running')return
 if(!bus){bus=audio.createGain();bus.gain.value=+level.value/100;bus.connect(audio.destination)}
 const osc=audio.createOscillator(),env=audio.createGain(),t=audio.currentTime
 osc.type='triangle'
 osc.frequency.setValueAtTime(hz,t)
 osc.frequency.exponentialRampToValueAtTime(hz*.65,t+duration)
 env.gain.setValueAtTime(.0001,t)
 env.gain.exponentialRampToValueAtTime(volume,t+.003)
 env.gain.exponentialRampToValueAtTime(.0001,t+duration)
 osc.connect(env).connect(bus)
 osc.start(t);osc.stop(t+duration)
}
function stopKeys(){if(bus){bus.disconnect();bus=null}
for(const key of keys)key.pause()}
// Apply acting cues locally, retaining the original text in the shared log.
function dialogueParts(line,raw){
 const parts=[]
 function add(text,action){
  if(!text)return
  const start=parts.at(-1)?.end||0
  parts.push({text,start,end:start+text.length,action})
 }
 if(/^\/me\s+\S/i.test(raw))add(raw.replace(/^\/me\s+/i,''),true)
 else{
  let pos=0
  for(const match of raw.matchAll(/(?<!\*)\*([^*\n]+)\*(?!\*)/g)){
   if(!match[1].trim())continue
   add(raw.slice(pos,match.index),false)
   add(match[1],true)
   pos=match.index+match[0].length
  }
  add(raw.slice(pos),false)
 }
 line.parts=parts
 paintParts(line,parts,0,Infinity)
 return line.textContent
}
function paintParts(target,parts,start,end){
 const nodes=[]
 for(const part of parts){
  if(part.end<=start||part.start>=end)continue
  const text=part.text.slice(Math.max(0,start-part.start),end-part.start)
  if(part.action){
   const em=document.createElement('em')
   em.textContent=text
   nodes.push(em)
  }else nodes.push(document.createTextNode(text))
 }
 target.replaceChildren(...nodes)
}
function finishTyping(){
 clearTimeout(typingTimer)
 stopKeys()
 const line=caption.querySelector('.revealing')
 if(!line)return
 if(line.parts)paintParts(line,line.parts,0,Infinity)
 else line.textContent=line.getAttribute('aria-label')
 line.classList.remove('revealing')
 line.removeAttribute('title')
 line.onclick=line.onkeydown=null
}
function reveal(line,text,delay=0){
 const terminal=caption.matches('.terminal')
 if(terminal&&!+pace.value)return
 if(reduced.matches||document.hidden||window.frameElement?.hidden||!text)return
 const chars=Array.from(text)
 // Reserve the whole line so the ink and portrait stay still during typing.
 const shown=line.parts?document.createElement('span'):document.createTextNode(''),tail=document.createElement('span')
 tail.style.visibility='hidden'
 const cursor=document.createElement('i')
 cursor.className='caret'
 cursor.setAttribute('aria-hidden','true')
 if(terminal){
  line.replaceChildren(shown,cursor,tail)
  pulse(1050,.13,.085)
 }else line.replaceChildren(shown,tail)
 line.classList.add('revealing')
 line.setAttribute('aria-label',text)
 line.title='Click to finish typing'
 line.onclick=()=>{finishTyping();if(terminal)line.scrollTop=0}
 line.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();line.click()}
 }
 let i=0,offset=0,tick=0
 const step=Math.max(1,Math.ceil(chars.length/400))
 function type(){
  if(document.hidden||window.frameElement?.hidden||reduced.matches)return finishTyping()
  const end=Math.min(chars.length,i+step)
  while(i<end)offset+=chars[i++].length
  if(line.parts){
   paintParts(shown,line.parts,0,offset)
   paintParts(tail,line.parts,offset,Infinity)
  }else{
   shown.data=text.slice(0,offset)
   tail.textContent=text.slice(offset)
  }
  if(terminal){
   if(cursor.offsetTop+cursor.offsetHeight>line.scrollTop+line.clientHeight)line.scrollTop=cursor.offsetTop
   if(tick%2===1&&chars[i-1].trim())pulse(660+Math.random()*180,.043,.125)
  }else if(!quiet&&tick%9===0){
   const key=keys[tick/9%2]
   key.currentTime=0
   key.play().catch(()=>{})
  }
  tick++
  const pause=/[.!?…\n]/.test(chars[i-1])?170:/[,;:]/.test(chars[i-1])?80:0
  if(i<chars.length)typingTimer=setTimeout(type,terminal?(24+Math.random()*16+pause)/+pace.value:24)
  else {finishTyping();if(terminal)pulse(540,.105,.07)}
 }
 if(terminal||delay)typingTimer=setTimeout(type,terminal?260:delay)
 else type()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishTyping()})
reduced.addEventListener('change',()=>{if(reduced.matches)finishTyping()})
let lineStamp='',lastSpeech='',splash=0
function clearExit(){
 $('#stage .departing')?.remove()
}
function slideOut(){
 // Keep the outgoing panel visual-only while the live caption takes the next line.
 const copy=caption.cloneNode(true)
 copy.removeAttribute('id')
 copy.removeAttribute('aria-live')
 copy.inert=true
 copy.classList.add('departing')
 copy.querySelector('.caret')?.remove()
 caption.before(copy)
 copy.lastChild.scrollTop=caption.lastChild.scrollTop
 const exit=copy.animate([
  {transform:getComputedStyle(caption).transform,opacity:getComputedStyle(caption).opacity},
  {transform:'translateX(calc(-100% - 7cqw))',opacity:0}
 ],{duration:340,easing:'cubic-bezier(.5,0,.65,1)',fill:'forwards'})
 exit.onfinish=exit.oncancel=()=>copy.remove()
}
function floatLine(msg){
 const narrating=latest.theatre.delivery==='Narrate'
 const terminal=narrating&&$('#stage').matches('.cinematic,.conversation')
 const key=JSON.stringify([room.id,latest.id,msg.who,msg.line,narrating,terminal,room.cue?.mode])
 const changed=key!==lineStamp
 const conversation=$('#stage').matches('.conversation')
 if(!conversation||terminal)clearExit()
 const exiting=conversation&&!narrating&&!caption.hidden&&caption.matches('.terminal')&&!reduced.matches&&!document.hidden
 if(exiting)slideOut()
 const ink=$('#speakerInk')
 if(changed){
  const previous=$('#stage .ink-trace')
  previous?.remove()
  if(conversation&&!narrating&&caption.matches('.anchored')&&!reduced.matches&&!document.hidden){
   const trace=ink.cloneNode(false)
   trace.removeAttribute('id')
   trace.classList.add('ink-trace')
   ink.before(trace)
   const out=trace.animate([{opacity:.9},{opacity:0,transform:'scale(.92,.82)'}],{duration:155,fill:'forwards'})
   out.onfinish=out.oncancel=()=>trace.remove()
  }
  for(const target of [ink,caption,...document.querySelectorAll('#cast img')])
   for(const animation of target.getAnimations())if(animation.id==='ink-in')animation.cancel()
  ink.style.removeProperty('--ink-art')
 }
 caption.hidden=false
 const cls=terminal?'narration terminal':narrating?'narration':'bubble'
 if(key!==lineStamp){
  caption.className=cls
  if(exiting)caption.animate([{opacity:0},{opacity:1}],{duration:150,delay:290,fill:'backwards',id:'dialogue-in'})
  else caption.getAnimations().filter(a=>a.id==='dialogue-in').forEach(a=>a.cancel())
  if(!terminal)$('#reader').hidePopover?.()
 }
 if(key!==lineStamp){
  finishTyping()
  lineStamp=key
  const speechId=JSON.stringify([room.id,latest.id])
  if(!narrating&&speechId!==lastSpeech){
   lastSpeech=speechId
   splash=splash%4+1
  }
  if(terminal)caption.style.removeProperty('--ink-art')
  else caption.style.setProperty('--ink-art',inkMatte(narrating?0:splash))
  caption.innerHTML=(terminal?'<button class="transmitter" popovertarget="reader" title="Narration speed and volume">▸ NARRATOR ▾</button>':'<b>'+esc(msg.who.toUpperCase())+'</b>')+'<div tabindex="0">'+esc(msg.line)+'</div>'
  const text=conversation&&!narrating?dialogueParts(caption.lastChild,msg.line):msg.line
  if(highWater!==null&&Number(latest.id)>highWater)reveal(caption.lastChild,text,exiting?330:0)
 }
 positionCaption()
 if(changed&&conversation&&!narrating&&!reduced.matches&&!document.hidden){
  const delay=exiting?270:0
  const dir=caption.classList.contains('from-right')?-1:1
  const move=(target,frames,duration)=>target?.animate(frames,{id:'ink-in',duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.75,.3,1)'})
  if(caption.matches('.anchored'))move(ink,[
   {opacity:0,transform:'translateX('+(-dir*32)+'px) scale(.77,.72)'},
   {opacity:1,transform:'scale(1.035,1.06)',offset:.68},
   {opacity:1,transform:'none'}],390)
  if(!exiting)move(caption,[{opacity:0,marginLeft:(-dir*16)+'px'},{opacity:1,marginLeft:'0px'}],240)
  move($('#cast .voicing img'),[{translate:'0 0'},{translate:'0 -5px'},{translate:'0 0'}],480)
 }
}
function positionCaption(){
 if(caption.hidden)return
 const stage=$('#stage').getBoundingClientRect()
 const top=$('#info').getBoundingClientRect().bottom-stage.top
 const end=($('#speech').offsetHeight?$('#speech').getBoundingClientRect().top:stage.bottom)-stage.top
 const space=Math.max(0,end-top)
 const narration=caption.classList.contains('narration')
 caption.lastChild.style.maxHeight=Math.max(24,Math.min(space-(caption.matches(".terminal")?92:42),space*(narration ? .65 : .48)))+'px'
 // A pinned GM focus is independent of who delivered this line.
 const index=narration?-1:cast.findIndex(a=>a.key===latest.theatre.key)
 const actor=$('#cast').children[index]
 const anchored=!!actor&&!narration&&stage.width>700&&cast.length<=2&&$('#stage').matches('.conversation')
 caption.classList.toggle('anchored',anchored)
 const free=Math.max(0,space-caption.offsetHeight)
 let x=stage.width/2,y=free*(narration ? .66 : .23)
 if(actor){
  const rect=actor.getBoundingClientRect()
  const centre=rect.left-stage.left+rect.width/2
  const side=centre<stage.width/2?1:-1
  const half=caption.offsetWidth/2
  const inset=half+stage.width*.055
  const clamp=v=>Math.max(inset,Math.min(stage.width-inset,v))
  if(cast.length>2||stage.width<=700){
   x=clamp(centre)
   const img=actor.querySelector("img")
   const height=img.naturalWidth?Math.min(rect.height,rect.width*img.naturalHeight/img.naturalWidth):rect.height
   y=Math.min(free,Math.max(0,rect.bottom-height-stage.top-top-caption.offsetHeight-Math.max(24,caption.offsetHeight*.54)-(stage.width<=700?height*.23:0)))
  }else{
   x=clamp(centre+side*(rect.width*.33+half))
   y=free*.16
   if(anchored){
    const img=actor.querySelector('img')
    const height=img.naturalWidth?Math.min(rect.height,rect.width*img.naturalHeight/img.naturalWidth):rect.height
    const width=img.naturalHeight?height*img.naturalWidth/img.naturalHeight:rect.width
    x=clamp(centre+side*(width*.43+half))
    y=Math.min(free*.72,Math.max(free*.12,rect.bottom-stage.top-top-height*.82-caption.offsetHeight*.4))
   }
  }
  caption.classList.toggle('from-right',side<0)
 }else caption.classList.remove('from-right')
 if(caption.matches('.terminal')){
  y=free*.46
  if($('#stage').matches('.conversation'))x=Math.round(stage.width*.055)
 }
 if(anchored){
  const ink=$('#speakerInk')
  ink.classList.toggle('right',caption.matches('.from-right'))
  if(!ink.style.getPropertyValue('--ink-art'))ink.style.setProperty('--ink-art',caption.style.getPropertyValue('--ink-art'))
  Object.assign(ink.style,{left:(x-caption.offsetWidth/2)+'px',top:(top+y)+'px',width:caption.offsetWidth+'px',height:caption.offsetHeight+'px'})
 }
 caption.style.left=x+'px'
 caption.style.top=top+y+'px'
}
$("#cast").addEventListener("load",positionCaption,true)
const resizeCaption=new ResizeObserver(positionCaption)
for(const id of ['#stage','#cast','#info','#speech'])resizeCaption.observe($(id))

let roster=[],gm,room,scene,performer,observer,actors=[],gallery=[],lines=[],weather,time,setting
let send,tool,open=false,tab=0,fold=false,query='',kind=0,drag=null,voice='',stamp='',lastImage='',lastPanel='',lastLog='',timer
let all=[],cast=[],latest,context=''
const modes=['Cinematic','Conversation','Radio'],tabs=['Cast','Backdrops','Atmosphere','Actions']
const defaults=[['wastes','Meridian · Last Light','/tom-rail.webp'],['station','Bereza Station','/bereza-station.webp'],['works','Korel Works','/korel-station.webp'],['port','Port Sava','/watch208.webp']]
const hero=a=>a.key.startsWith('hero:')
const name=i=>cast[i]?.masked?'Unknown':cast[i]?.name||'Narrator'
const picture=a=>a?.masked?'':(a?.source==='custom'?a.custom:a?.source==='art'?a.art:null)||a?.portrait||a?.art||''
const pic=a=>'<img loading="lazy" draggable="false" alt="" src="'+esc(picture(a)||'/scene-silhouette.svg')+'">'
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&!e.target.src.endsWith('scene-silhouette.svg'))e.target.src='/scene-silhouette.svg'},true)
function note(text){
 const o=$('output')
 o.textContent=text;o.hidden=false;clearTimeout(timer);timer=setTimeout(()=>o.hidden=true,4200)
}
async function save(op,params){
 try{await send(op,params);return true}catch(e){note(e.message||'Save failed');return false}
}
const cue=(field,value)=>save('cue',{field,value})
function backdrop(id){
 const preset=defaults.find(a=>a[0]===id)
 const url=preset?.[2]||(id==='map'?scene.art:id==='legacy'?room.backgroundArt:'')
 const key=JSON.stringify([room.id,id,url])
 if(key===lastImage)return
 lastImage=key
 const world=$('#world')
 world.replaceChildren()
 world.style.backgroundImage='none'
 const apply=src=>{
  if(lastImage!==key||!src)return
  if(/\.(mp4|webm)([?#]|$)/i.test(src)){
   const video=document.createElement('video')
   video.muted=video.autoplay=video.loop=video.playsInline=true
   video.src=src;world.append(video)
  }else world.style.backgroundImage='url('+JSON.stringify(src)+')'
 }
 if(url||id==='blank')return apply(url)
 send('photo',{id}).then(result=>{
  if(!result.src)throw Error()
  apply(result.src)
 }).catch(()=>{if(lastImage===key){lastImage='';note('Could not load backdrop');setTimeout(()=>{if(!lastImage&&room?.cue?.image===id)backdrop(id)},5000)}})
}
function render(){
 const state=room.cue||{},mode=state.mode||'Conversation'
 weather=state.weather||'Clear';time=state.time||'';setting=state.setting||'Indoors'
 $('#stage').className=mode.toLowerCase()
 $('#world').style.filter='brightness('+(state.light??100)+'%)'
 backdrop(state.image||(room.backgroundArt?'legacy':scene.art?'map':'wastes'))
 conditions()
 $('#modes').innerHTML=gm?modes.map((v,i)=>btn('mode'+i,v,v===mode,['scene','talk','radio'][i])).join(''):'<b>'+mode.toUpperCase()+'</b>'
 $('#roles').innerHTML=(gm?btn('yt','YouTube',false,'play')+btn('director','Director',open):'')+btn('keys',quiet?'Keys ×':'Keys ♪')+btn('chat','Table chat')
 $('#info').innerHTML='<div><small>'+ (mode==='Radio'?'FIELD RADIO':'THE LONG ROAD')+'</small><h1>'+(gm?btn('edittitle',esc(state.title||'Untitled scene')):esc(state.title||'Untitled scene'))+'</h1></div><div class="bar"><b>'+esc(time)+'</b>'+setting.toUpperCase()+' · '+weather.toUpperCase()+'</div>'
 const stage=$('#cast')
 const current=cast.findIndex(a=>a.key===(room.focus||latest?.theatre.key))
 stage.className=cast.length>2?'ensemble':'duet'
 stage.style.setProperty('--cols',cast.length>6?Math.ceil(cast.length/2):cast.length)
 const portraits=mode==='Cinematic'?'':cast.map((a,i)=>{
  const right=cast.length===2?i===1:cast.length>2&&i>=cast.length/2
  const expression=a.masked?'Neutral':a.expression||'Neutral'
  const poseId=a.masked?'':a.poses?.find(p=>p.name===expression)?.id||''
  const preset=!a.masked&&a.source!=='custom'&&a.source!=='art'&&hero(a)&&
   (/^Natalia Dmitrievna\b/i.test(a.name)?'natalia':/^Tereza Vladimirovna\b/i.test(a.name)?'tereza':'')
  const pc01=!a.masked&&hero(a)&&a.source!=='custom'&&a.source!=='art'&&(/^nikolai\s+morozov$/i.test(a.name.trim())||a.sprite==='pc01'||a.portrait==='/assets/pc01/portrait.webp')
  const base=picture(a)
  const front=pc01?'nik':preset==='natalia'?'natalia':base==='/assets/nadiya.webp'?'nadiya':''
  const src=front?'/assets/tom-'+front+'-front.webp':preset?'/tom-'+preset+'.webp':base||'/scene-silhouette.svg'
  const flip=!front&&preset==='tereza'&&!right
  const classes=['actor',mode==='Conversation'&&latest?.theatre.delivery!=='Narrate'&&latest?.theatre.key===a.key?'voicing':'',right?'right':'left',current===i?'focus':'',flip?'flip':'',front||preset||a.source==='custom'?'cutout':'soft']
  return '<button data-pose="'+esc(expression)+'" draggable="'+gm+'" class="'+classes.join(' ')+'" data-a="actor'+i+'" aria-label="'+esc(name(i))+'"><img data-pose-id="'+esc(poseId)+'" draggable="false" alt="" src="'+esc(src)+'"><span>'+esc(name(i))+'</span>'+(expression==='Neutral'?'':'<small class="poseName">'+esc(expression)+'</small>')+'</button>'
 }).join('')
 // Retain the portrait nodes across speaker changes so width transitions can reverse.
 const template=document.createElement('template')
 template.innerHTML=portraits
 const next=template.content.children
 if(next.length!==stage.children.length)stage.replaceChildren(template.content)
 else Array.from(next).forEach((actor,i)=>{
  const prior=stage.children[i]
  prior.className=actor.className
  if(!prior.isEqualNode(actor))prior.replaceWith(actor)
 })
 Array.from(stage.children).forEach((el,i)=>loadPose(cast[i],el.querySelector('img')))
 speech()
 panel()
}
function speech(){
 const draft=$('#say input')?.value||'',active=document.activeElement===$('#say input')
 const mine=cast.find(a=>a.key===performer)
 const i=cast.findIndex(a=>a.key===latest?.theatre.key)
 const label=i>=0?name(i):latest?.speaker||'Narrator'
 if(!cast.some(a=>a.key===voice))voice=''
 const select=gm?'<select aria-label="Speaker"><option value="">Narrator</option>'+cast.map((a,j)=>'<option value="'+j+'" '+(voice===a.key?'selected':'')+'>'+esc(a.name)+'</option>').join('')+'</select>':''
 $('#speech').innerHTML='<div class="row"><b>'+esc(label)+'</b><div>'+btn('history','Log')+btn('roll','Skills',false,'dice')+btn('whisper','Whisper')+btn('fold',fold?'Show':'Hide')+'</div></div>'+(fold?'':(gm||mine?'<form id="say">'+select+'<input aria-label="Dialogue" required maxlength="'+(gm&&!voice?12000:1500)+'" placeholder="'+(gm&&!voice?'Narrate…':'Speak… or *describe an action*')+'" value="'+esc(draft)+'"><button class="chosen">Send</button></form>':observer?'Observer':/^hero:[a-f0-9-]{36}$/.test(performer)?btn('enter','Enter scene'):btn('roll','Link Personnel sheet')))
 if(active)$('#say input')?.focus()
 if(latest)floatLine({who:label,line:latest.text})
 else {clearExit();finishTyping();$('#reader').hidePopover?.();caption.hidden=true;lineStamp=''}
}
function panel(){
 const side=$('aside')
 side.hidden=!gm||!open
 if(side.hidden){lastPanel='';return}
 const s=room.cue||{}
 const signature=JSON.stringify([tab,tab===0?[cast,actors,room.focus]:tab===1?[gallery,s.image]:tab===2?[setting,weather,time,s.light]:null,s.title])
 if(lastPanel===signature)return
 lastPanel=signature
 const scroll=side.scrollTop
 const previous=$('#titleForm input')
 const editing=previous && document.activeElement===previous
 const cursor=editing?[previous.selectionStart,previous.selectionEnd]:null
 const titleDraft=previous && previous.value!==previous.defaultValue?previous.value:null
 let html='<div class="row"><strong>DIRECTOR</strong>'+btn('director','Close ×')+'</div><form id="titleForm"><input aria-label="Scene name" placeholder="Scene name" required maxlength="48" value="'+esc(titleDraft??s.title??'')+'"><button>Set title</button></form><nav>'+tabs.map((t,i)=>btn('tab'+i,t,i===tab,['cast','scene','sun','dice'][i])).join('')+'</nav>'
 if(tab===0){
  html+='<section id="onstage"><h2>On stage · '+cast.length+' / 12</h2>'+cast.map((a,i)=>'<div class="row" data-id="'+i+'">'+btn('focus'+i,pic(a)+'<div>'+esc(a.name)+'<small>Focus</small></div>',room.focus===a.key).replace('class="','draggable="true" class="person ')+btn('mask'+i,a.masked?'Reveal':'Mask')+btn('edit'+i,'Edit')+'</div>').join('')+'</section>'+btn('narrate','Narrate',false,'talk')+btn('refresh','Refresh crew')+'<section id="reserve"><h2>Reserve · <span id="count"></span></h2><p>Drag here to dismiss. Click + to introduce.</p><input type="search" class="wide" id="search" placeholder="Search characters…" value="'+esc(query)+'"><div class="row">'+['All','Players','NPCs'].map((v,i)=>btn('kind'+i,v,kind===i)).join('')+'</div><div class="grid" id="results"></div></section>'
 }
 if(tab===1){
  html+='<div class="grid">'+btn('upload','Upload')+btn('blank','Clear')+btn('map','Map art')+'</div>'
  html+=defaults.map(([id,n,url],i)=>'<button class="wide '+(s.image===id?'chosen':'')+'" data-a="preset'+i+'"><img class="thumb" src="'+url+'" alt="">'+n+'</button>').join('')
  html+=gallery.map((g,i)=>'<h2>'+esc(g.name)+'</h2><div class="grid">'+btn('place'+i,'Show',s.image===g.id)+btn('rename'+i,'Rename')+btn('replace'+i,'Replace')+btn('delete'+i,'Delete')+'</div>').join('')
 }
 if(tab===2)html+='<h2>Scene conditions</h2><label>Time<input class="wide" id="time" type="time" value="'+esc(time)+'"></label><label>Location<select id="setting">'+opts(['Indoors','Outdoors','Vehicle','Underground','Shelter'],setting)+'</select></label><label>Weather<select id="weather">'+opts(['Clear','Rain','Snow','Fog'],weather)+'</select></label><label>Lighting<input class="wide" id="light" type="range" min="22" max="140" value="'+(s.light??100)+'"></label>'
 if(tab===3)html+='<h2>Scene controls</h2>'+['narrate','roll','history','combat','yt','end'].map((a,i)=>btn(a,['Narrate','Personnel skills','Dialogue log','Exploration & combat','YouTube player','End scene'][i]).replace('class="','class="wide ')).join('')
 side.innerHTML=html
 const titleInput=$('#titleForm input');titleInput.defaultValue=s.title||'';titleInput.value=titleDraft??titleInput.defaultValue
 if(editing){const field=$('#titleForm input');field.focus({preventScroll:true});field.setSelectionRange(...cursor)}
 if(tab===0)reserve()
 side.scrollTop=scroll
}
function reserve(){
 const entries=all.map((a,i)=>({...a,i})).filter(a=>(!kind||hero(a)===(kind===1))&&a.name.toLowerCase().includes(query.trim().toLowerCase()))
 $('#count').textContent=entries.length+' / '+all.length
 $('#results').innerHTML=entries.map(a=>btn('add'+a.i,pic(a)+'<div>+ '+esc(a.name)+'<small>'+(hero(a)?'Player':'NPC')+'</small></div>').replace('class="','draggable="true" class="')).join('')||'<small>No matching characters</small>'
}
function upload(id,pose){
 const roomAt=room.id
 const picker=document.createElement('input')
 picker.type='file';picker.accept='image/png,image/jpeg,image/webp'
 picker.onchange=async()=>{
  const file=picker.files[0],at=room.id
  if(!file)return
  try{
   const bitmap=await createImageBitmap(file)
   const c=document.createElement('canvas')
   const scale=Math.min(1,2200/bitmap.width,1600/bitmap.height)
   c.width=bitmap.width*scale;c.height=bitmap.height*scale
   c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close()
   let src
   for(const q of [.9,.75,.55,.35]){
    src=c.toDataURL('image/webp',q)
    if(src.length<=1250000)break
   }
   if(at!==room.id||roomAt!==room.id)return
   if(pose)await save('expression',{...pose,task:'art',src})
   else await save('gallery',{task:id?'replace':'add',id,src,value:file.name})
  }catch{note('Choose a smaller PNG, JPEG or WebP image')}
 }
 picker.click()
}
function enter(key,value){
 if(cast.length>=12)return note('The stage is full')
 return save('enter',{actorKey:key,value})
}
function dismiss(actorKey){
 query='';kind=0
 return save('leave',{actorKey})
}
const expressions=['Neutral','Pondering','Angry','Uneasy','Surprised','Amused','Sad','Determined']
let choices=[]
const images=new Map()
function poseMenu(i){
 const actor=cast[i]
 if(!actor)return
 context=actor.key
 choices=[...new Set([...expressions,...(actor.poses||[]).map(p=>p.name)])]
 const selected=actor.expression||'Neutral'
 show(name(i)+' · Poses','<div class="poseList">'+choices.map((label,j)=>{
  const saved=actor.poses?.some(p=>p.name===label)
  return '<div>'+btn('pose'+j,esc(label),label===selected)+btn('draw'+j,saved?'Replace art':'Add art')+(saved?btn('forget'+j,'Remove'):'')+'</div>'
 }).join('')+'</div><form id="newpose"><input required maxlength="32" placeholder="New pose name" aria-label="New pose name">'+
 '<button>Add with art</button></form><small>Transparent PNG or WebP recommended. Poses without art use the current portrait.</small><div class="row">'+btn('moreactions','More actions')+btn('speak','Speak as')+'</div>')
}
function loadPose(actor,img){
 if(actor.masked)return
 const id=actor.poses?.find(p=>p.name===actor.expression)?.id
 if(!id)return
 const apply=src=>{
  if(!img.isConnected||img.dataset.poseId!==id)return
  img.src=src
  img.parentElement.classList.remove('flip','soft')
  img.parentElement.classList.add('illustrated')
 }
 if(images.has(id))return apply(images.get(id))
 const at=room.id
 send('photo',{id,poseKey:actor.key}).then(result=>{
  if(at!==room.id||!result?.src)return
  if(images.size>=24)images.delete(images.keys().next().value)
  images.set(id,result.src)
  apply(result.src)
 }).catch(()=>{})
}
function interact(i){
 context=cast[i].key
 show(name(i),'<div class="wheel">'+pic(cast[i])+['talk','whisper','roll','trade','give','medical','persuade','combat'].map((v,j)=>btn(v,['Talk','Whisper','Skills','Trade','Give item','Medical','Persuade','Combat'][j])).join('')+'</div>')
}
document.oncontextmenu=e=>{
 const a=e.target.closest('.actor')
 if(a){e.preventDefault();(gm?poseMenu:interact)(+a.dataset.a.slice(5))}
}
document.onclick=async e=>{
 const a=e.target.closest('[data-a]')?.dataset.a
 if(!a)return
 const [,cmd,id]=a.match(/^([a-z]+)(\d+)?$/),i=Number(id)
 const actorKey=cast[i]?.key
 if(cmd!=='close'&&modal.open&&cmd!=='rename')modal.close()
 switch(cmd){
 case 'keys':
  quiet=!quiet
  if(quiet)stopKeys();else unlock()
  try{localStorage.setItem('meridian.theatre.quiet',quiet?'1':'0')}catch{}
  e.target.closest('button').textContent=quiet?'Keys ×':'Keys ♪'
  return
 case 'close':return modal.close()
 case 'mode':return cue('mode',modes[i])
 case 'edittitle':open=true;panel();$('#titleForm input').focus();$('#titleForm input').select();return
 case 'director':open=!open;return render()
 case 'tab':tab=i;panel();$('aside').scrollTop=0;return
 case 'kind':kind=i;lastPanel='';return panel()
 case 'fold':fold=!fold;return speech()
 case 'history':return show('Dialogue log',lines.slice().reverse().map(m=>'<h2>'+esc(m.speaker)+'</h2><article>'+esc(m.text)+'</article>').join('')||'<p>No dialogue yet.</p>')
 case 'narrate':voice='';break
 case 'talk':if(gm)voice=context;break
 case 'roll':case 'medical':case 'persuade':return tool('roll',gm?voice:performer)
 case 'trade':case 'give':return tool(cmd)
 case 'refresh':if(await save('refresh'))note('Personnel refreshed');return
 case 'whisper':
  if(!roster.length)return show('Whisper','<p>No other connected seats.</p>')
  return show('Whisper','<form id="whisper"><select aria-label="Recipient">'+roster.map(a=>'<option value="'+esc(a.id)+'">'+esc(a.name)+'</option>').join('')+'</select><input required maxlength="1500" placeholder="Private message"><button>Send</button></form><p>Private replies appear in table chat.</p>')
 case 'combat':case 'chat':case 'yt':return tool(cmd)
 case 'end':return show('End scene?',btn('finish','End for everyone'))
 case 'finish':return tool('end')
 case 'actor':
  if(!gm)return interact(i)
  voice=actorKey
  break
 case 'moreactions':{
  const j=cast.findIndex(actor=>actor.key===context)
  if(j>=0)interact(j)
  return
 }
 case 'pose':return save('expression',{actorKey:context,value:choices[i]})
 case 'draw':return upload(null,{actorKey:context,value:choices[i]})
 case 'forget':return show('Remove '+esc(choices[i])+' artwork?',btn('forgetok'+i,'Remove art'))
 case 'forgetok':return save('expression',{actorKey:context,value:choices[i],task:'remove'})
 case 'focus':voice=actorKey;return save('focus',{actorKey})
 case 'mask':return save('mask',{actorKey})
 case 'enter':return enter(performer)
 case 'add':return enter(all[i].key)
 case 'edit':context=actorKey;return show(cast[i].name,'<div class="grid">'+btn('left','Move left')+btn('right','Move right')+btn('speak','Speak as')+btn('dismiss','Dismiss')+'</div>')
 case 'speak':voice=context;break
 case 'dismiss':return dismiss(context)
 case 'left':case 'right':return save('arrange',{actorKey:context,value:Math.max(0,Math.min(cast.length-1,cast.findIndex(a=>a.key===context)+(cmd==='left'?-1:1)))})
 case 'blank':case 'map':return cue('image',cmd)
 case 'preset':return cue('image',defaults[i][0])
 case 'place':return cue('image',gallery[i].id)
 case 'upload':return upload()
 case 'replace':return upload(gallery[i].id)
 case 'rename':context=gallery[i].id;return show('Rename backdrop','<form id="rename"><input maxlength="64" required value="'+esc(gallery[i].name)+'"><button>Save</button></form>')
 case 'delete':context=gallery[i].id;return show('Delete backdrop?','<p>Remove '+esc(gallery[i].name)+' from the campaign?</p>'+btn('remove','Delete backdrop'))
 case 'remove':return save('gallery',{task:'delete',id:context})
 default:return
 }
 fold=false
 if(innerWidth<=1050)open=false
 render();$('#say input')?.focus()
}
document.oninput=e=>{
 const f=e.target
 if(f.id==='search'){query=f.value;reserve()}
 if(f.id==='light')$('#world').style.filter='brightness('+f.value+'%)'
}
document.onchange=e=>{
 const f=e.target
 if(f.matches('#say select')){voice=cast[Number(f.value||-1)]?.key||'';$('#say input').maxLength=voice?1500:12000}
 if(['setting','time','weather','light'].includes(f.id))cue(f.id,f.id==='light'?+f.value:f.value)
}
let sending=false
document.onsubmit=async e=>{
 e.preventDefault()
 const f=e.target,v=f.querySelector('input').value.trim()
 if(!v)return
 if(f.id==='newpose'){
  if(choices.some(c=>c.toLowerCase()===v.toLowerCase()))return note('Use Add art or Replace art beside the existing pose.')
  modal.close()
  return upload(null,{actorKey:context,value:v})
 }
 if(f.id==='whisper'){
  if(await save('post',{text:v,recipient:f.querySelector('select').value,channel:'whisper',theatre:undefined})){modal.close();note('Whisper sent')}
  return
 }
 if(f.id==='titleForm'){
  if(await cue('title',v)){const field=$('#titleForm input');if(field && field.value.trim()===v)field.value=field.defaultValue=v;note('Scene title saved')}
  return
 }
 if(f.id==='rename'){modal.close();return save('gallery',{task:'rename',id:context,value:v})}
 if(f.id!=='say'||sending)return
 sending=true
 try{
  if(await save('post',{text:v,delivery:gm&&!voice?'Narrate':'Speak',npc:gm?voice:undefined})){
   const input=$('#say input')
   if(input?.value.trim()===v){input.value='';input.focus()}
  }
 }finally{sending=false}
}
function clearDrag(){
 drag=null
 document.querySelectorAll('.target,.over').forEach(el=>el.classList.remove('target','over'))
}
document.ondragstart=e=>{
 const src=e.target.closest('[draggable=true]')
 if(!gm||!src)return
 const a=src.dataset.a,i=Number(a.match(/\d+$/)[0])
 drag=(a.startsWith('add')?all:cast)[i].key
 e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',drag)
 if(!open||tab!==0){open=true;tab=0;panel()}
 if(!a.startsWith('add'))$('#reserve').classList.add('target')
 $('#cast').classList.add('target');$('#onstage').classList.add('target')
}
document.ondragover=e=>{
 if(!drag)return
 const target=e.target.closest('.target')
 document.querySelectorAll('.over').forEach(el=>el.classList.remove('over'))
 if(target){e.preventDefault();target.classList.add('over')}
}
document.ondragend=clearDrag
document.ondrop=e=>{
 const target=e.target.closest('.target'),key=drag
 clearDrag()
 if(!gm||!key||!target)return
 e.preventDefault()
 if(target.id==='reserve')return dismiss(key)
 const over=e.target.closest('.actor,[data-id]')
 const at=over?Number(over.dataset.id??over.dataset.a.slice(5)):cast.length
 if(cast.some(a=>a.key===key))save('arrange',{actorKey:key,value:Math.min(at,cast.length-1)})
 else enter(key,at)
}
window.connectScene=(action,tools)=>{
 send=action;tool=tools
 return data=>{
  if(room?.id!==data.room.id){
   images.clear()
   highWater=null
   open=data.gm&&innerWidth>1050
   voice=query=lastPanel=''
   tab=kind=0
   modal.close()
   $('#speech').replaceChildren()
   $('aside').replaceChildren()
  }
  const key=JSON.stringify([data.gm,data.room,data.scene,data.actors,data.gallery,data.performer,data.observer,data.lines.at(-1)])
  ;({gm,room,scene,performer,observer,actors,gallery,lines,roster}=data)
  if(key===stamp)return
  stamp=key
  cast=room.cast
  latest=lines.at(-1)
  all=actors.filter(a=>!cast.some(c=>c.key===a.key))
  render()
  highWater=Math.max(highWater??0,Number(latest?.id)||0)
 }
}
