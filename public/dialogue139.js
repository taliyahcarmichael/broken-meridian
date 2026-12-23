// This lives alongside the field iframe so typing never reaches the game controls.
export function mountDialogue(stage,frame,gm,actors,send){
 const host=document.createElement('div')
 host.style.cssText='position:fixed;inset:0;z-index:2147483647;isolation:isolate'
 host.hidden=true
 stage.append(host)
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=`<style>
 *{box-sizing:border-box}
 .screen{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:8px;padding:clamp(10px,3vw,44px);color:#edf1ea;background:linear-gradient(180deg,#03080e40 0%,#07131912 42%,#03070eda 100%);backdrop-filter:blur(1.6px);font:14px/1.45 system-ui,sans-serif;animation:appear .24s ease-out}
 [hidden]{display:none!important}
 .panel,.tools,.log,.waiting{background:linear-gradient(115deg,#12232ded,#0b141beb);border:1px solid #9ebbc540;box-shadow:0 12px 45px #0008,inset 0 1px #ffffff10;backdrop-filter:blur(16px);border-radius:7px}
 .panel,.tools,.log{width:min(100%,1060px)}
 .panel{display:grid;grid-template-columns:clamp(110px,15vw,178px) minmax(0,1fr) clamp(110px,15vw,178px);overflow:hidden;animation:rise .24s ease-out}
 .tools,.row,header,form,footer{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 .tools{padding:7px 10px}
 .extra{width:100%;border-top:1px solid #ffffff20;padding-top:8px}
 .spacer{flex:1}
 .tools label{display:flex;align-items:center;gap:6px;font-size:12px;color:#bac9cb}
 .tools strong,header,figcaption,.waiting b{font:700 12px/1.3 ui-monospace,monospace;letter-spacing:.11em;text-transform:uppercase;color:#e9bc7e}
 button,select,textarea{color:inherit;font:inherit;border:1px solid #9ab2bc47;background:#0c171ebf;outline-offset:3px;border-radius:4px;padding:7px 10px}
 select{max-width:min(190px,42vw);text-overflow:ellipsis}
 button,select{cursor:pointer;font-size:13px}
 button:hover,select:hover,button[aria-expanded=true]{background:#243944;border-color:#91c7c1}
 .gold{color:#ffdc9e;border-color:#e7af6566;background:#453321a8;font-weight:650}
 button:disabled{opacity:.45;cursor:default}
 figure{position:relative;margin:0;overflow:hidden;background:radial-gradient(ellipse at 50% 38%,#304853,#0d1821);display:grid;place-items:center;filter:saturate(.6) brightness(.72);transition:filter .24s}
 figure.active{filter:none}
 figure.active:after{content:'';position:absolute;inset:0;border-top:3px solid #e4b37b;box-shadow:inset 0 -34px 32px #0007;pointer-events:none}
 figure span{font:600 34px Georgia;color:#e6c89a77}
 figure img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 24%}
 figcaption{position:absolute;z-index:1;bottom:0;left:0;right:0;text-align:center;background:#08151cee;padding:9px 4px;color:#c8d7db;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
 figure.active figcaption{color:#ffdc9e}
 article{padding:14px clamp(12px,2vw,24px);min-width:0;display:flex;flex-direction:column;gap:10px}
 header{color:#99d2cb}header b{overflow-wrap:anywhere}
 header button,footer{font:12px system-ui;letter-spacing:normal;text-transform:none;color:#bdc9cc}
 header button{padding:4px 8px}
 .line{font:clamp(17px,1.34vw,22px)/1.48 Georgia,serif;min-height:3em;max-height:21vh;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;flex:1;cursor:pointer}
 textarea{flex:1;min-width:5em;resize:none;height:46px;padding:10px;background:#050c1080}
 form{flex-wrap:nowrap}
 form button{height:46px}
 footer{color:#9cacb0;gap:5px}
 .log{padding:10px 18px;max-height:26vh;overflow:auto}
 .log p{margin:5px 0;overflow-wrap:anywhere}.log b{color:#99d2cb;margin-right:10px}
 .waiting{padding:18px;text-align:center}
 .waiting p{margin:6px 0}
 .audience label{color:#cfdbdc}input{accent-color:#ddb77b}
 @keyframes appear{from{opacity:0}}@keyframes rise{from{transform:translateY(12px)}}
 @media(max-width:740px){.panel{grid-template-columns:76px 1fr 76px}.tools strong,footer{display:none}figure img{object-fit:contain}figcaption{font-size:10px;letter-spacing:0}.screen{padding:8px}.tools{gap:5px}article{padding:9px}.line{font-size:16px}}
 @media(max-width:510px){.panel{grid-template-columns:70px 1fr}.panel figure:last-child{display:none}.tools select{max-width:115px}}
 @media(max-height:600px){.screen{overflow:auto;justify-content:safe flex-end;padding:6px}.panel,.tools{flex:none}.line{min-height:2em}.log{flex:none;max-height:22vh}footer{display:none}}
 @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 </style>
 <section class="screen" role="dialog" aria-modal="true" aria-label="Field dialogue">
 <div class="waiting" hidden><b>Field paused</b><p>A conversation is in progress.</p></div>
 <div class="log" hidden></div>
 <div class="tools" hidden>
 <strong>Dialogue</strong>
 <label>Speak as <select id="role"></select></label>
 <button id="options" aria-expanded="false">Cast &amp; checks</button>
 <div class="spacer"></div>
 <button id="end" class="gold">End dialogue</button>
 <div class="row extra" hidden>
 <label id="bind">Portrait <select id="portrait"></select></label>
 <label id="dub">Voice <select id="voice"></select></label>
 <label>Test <select id="subject"></select></label>
 <select aria-label="Skill" id="skill"></select><button id="roll">Roll</button>
 <div class="row audience" style="width:100%"></div>
 </div></div>
 <div class="panel">
 <figure><span></span><img hidden alt=""><figcaption></figcaption></figure>
 <article><header><b></b><div class="spacer"></div><button id="play" hidden>Play voice</button><button id="history" aria-expanded="false">History</button></header>
 <div class="line" aria-live="polite"></div>
 <form><textarea aria-label="Dialogue message" maxlength="420" rows="1" placeholder="Write a reply…"></textarea><button class="gold" type="submit">Send</button></form>
 <footer><span>Enter to send · Shift + Enter for a new line</span><div class="spacer"></div><span>Field paused</span></footer>
 </article>
 <figure><span></span><img hidden alt=""><figcaption></figcaption></figure>
 </div></section>`
 const get=s=>root.querySelector(s),[left,right]=root.querySelectorAll('figure')
 const input=get('textarea'),role=get('#role'),portrait=get('#portrait'),voice=get('#voice'),log=get('.log'),line=get('.line'),play=get('#play')
 const options=(el,items,value)=>{
  const key=JSON.stringify(items)
  if(el.dataset.key!==key){el.replaceChildren(...items.map(([id,name])=>new Option(name,String(id))));el.dataset.key=key}
  if(value!=null)el.value=String(value)
 }
 const list=actors.filter(a=>a.id&&a.name)
 options(portrait,[['','Initials'],...list.map(a=>[a.id,a.name])])
 options(voice,[['','Text only'],['af_heart','Heart'],['af_bella','Bella'],['am_michael','Michael'],['am_fenrir','Fenrir'],['bf_emma','Emma'],['bm_george','George']])
 options(get('#skill'),['Persuasion','Command','Recon','Medical Aid','Tech','Survival','Mobility','Stamina'].map(x=>[x,x]))
 let state,last=-1,typing,worker,audio,url,playing,serial=0
 const action=(op,extra={})=>{if(state)send({cmd:'dialogue139',scene:state.id,op,...extra})}
 const stop=()=>{
  serial++;worker?.terminate();worker=null;audio?.pause();audio=null
  if(url)URL.revokeObjectURL(url)
  url=null;playing=false;play.textContent='Play voice'
 }
 play.onclick=()=>{
  if(playing){stop();return}
  const speech=state?.lines.at(-1)
  if(!speech?.voice)return
  const request=++serial
  const fail=()=>{if(request===serial){stop();play.textContent='Voice unavailable · Retry'}}
  try{
   playing=true;play.textContent='Preparing… · Stop'
   worker=new Worker('/synth.js',{type:'module'})
   worker.onerror=fail
   worker.onmessage=({data})=>{
    if(request!==serial)return
    if(data.error)return fail()
    if(!data.blob)return
    worker.terminate();worker=null
    url=URL.createObjectURL(data.blob);audio=new Audio(url);audio.onended=stop
    play.textContent='Stop voice';audio.play().catch(fail)
   }
   worker.postMessage({voice:speech.voice,text:speech.text,speed:1})
  }catch{fail()}
 }
 function picture(box,who,active){
  box.classList.toggle('active',active)
  const name=who?.name||'Crew',img=box.querySelector('img')
  const src=who?.file?window.bmPortrait?.(who.file)||'':''
  box.querySelector('figcaption').textContent=name
  box.querySelector('span').textContent=name.split(/\s+/).slice(0,2).map(n=>n[0]).join('').toUpperCase()
  if(box.dataset.src===src)return
  box.dataset.src=src;img.hidden=true
  img.onload=()=>{img.hidden=false};img.onerror=()=>{img.hidden=true}
  if(src)img.src=src;else img.removeAttribute('src')
 }
 function toggle(id,el){
  const b=get(id)
  b.onclick=()=>{el.hidden=!el.hidden;b.setAttribute('aria-expanded',String(!el.hidden));if(el===log)log.scrollTop=log.scrollHeight}
 }
 toggle('#history',log);toggle('#options',get('.extra'))
 get('#end').onclick=()=>action('end')
 role.onchange=()=>action('speaker',{n:Number(role.value)})
 portrait.onchange=voice.onchange=()=>action('speaker',{n:Number(role.value),file:portrait.value,voice:voice.value})
 get('#roll').onclick=()=>action('check',{n:Number(get('#subject').value),skill:get('#skill').value})
 const finishText=()=>{clearInterval(typing);if(state?.lines?.length)line.textContent=state.lines.at(-1).text}
 line.onclick=finishText
 get('form').onsubmit=e=>{
  e.preventDefault()
  const text=input.value.trim()
  if(text&&state&&!state.waiting){action('line',{text});input.value='';input.focus()}
 }
 root.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.key==='Enter'&&e.target===input&&!e.shiftKey&&!e.isComposing){e.preventDefault();get('form').requestSubmit()}
  if(e.key==='Escape'){e.preventDefault();finishText();input.focus()}
 })
 function reset(){
  clearInterval(typing);stop();last=-1;play.hidden=true;input.value='';log.replaceChildren();line.textContent=''
  log.hidden=get('.extra').hidden=true
  for(const key of ['#history','#options'])get(key).setAttribute('aria-expanded','false')
 }
 function update(next){
  const fresh=state?.id!==next?.id||state?.waiting!==next?.waiting
  if(fresh)reset()
  state=next
  host.hidden=!next;frame.inert=!!next
  if(!next){if(stage.open)frame.contentWindow.focus();return}
  get('.waiting').hidden=!next.waiting
  get('.panel').hidden=!!next.waiting
  get('.tools').hidden=!gm||!!next.waiting
  if(next.waiting)return
  const {lead,lines,self,cast,people}=next
  if(gm){
   options(role,cast.map(a=>[a.id,a.name]),lead.id)
   get('#bind').hidden=get('#dub').hidden=lead.id<=0
   portrait.value=lead.file;voice.value=lead.voice
   const audience=get('.audience'),members=JSON.stringify(people)
   if(audience.dataset.members!==members){
    audience.dataset.members=members
    audience.replaceChildren(document.createTextNode('Participants'))
    for(const person of people){
     const label=document.createElement('label'),box=document.createElement('input')
     box.type='checkbox';box.checked=person.included
     box.onchange=()=>action('audience',{n:person.id,include:box.checked})
     label.append(box,person.name);audience.append(label)
    }
    audience.hidden=!people.length
    const subject=get('#subject')
    options(subject,[self,...people.filter(a=>a.included)].filter(a=>a.file&&a.file!=='gm').map(a=>[a.id,a.name]))
    get('#roll').disabled=!subject.options.length
   }
   input.placeholder='Speak as '+lead.name+'…'
  }
  const current=lines.at(-1),latestPlayer=lines.findLast(a=>a.player)
  const primary=current&&!current.player?current:lead
  picture(left,primary,!current?.player)
  picture(right,latestPlayer||(!gm?self:people.find(a=>a.included)),!!current?.player)
  get('header b').textContent=current?.name||lead.name
  if(!current)line.textContent=gm?'The field is paused. Open the conversation.':'Waiting for '+lead.name+'…'
  if(current&&last!==current.seq){
   stop();last=current.seq;clearInterval(typing)
   play.hidden=!current.voice||current.check
   line.scrollTop=0
   const chars=Array.from(current.text);let i=0
   if(current.check||matchMedia('(prefers-reduced-motion: reduce)').matches)finishText()
   else{
    line.textContent=''
    typing=setInterval(()=>{
     i+=Math.max(1,Math.ceil(chars.length/110))
     line.textContent=chars.slice(0,i).join('')
     if(i>=chars.length)clearInterval(typing)
    },17)
   }
   const follow=log.hidden||log.scrollTop+log.clientHeight>=log.scrollHeight-28
   log.replaceChildren(...lines.map(entry=>{
    const p=document.createElement('p'),b=document.createElement('b')
    b.textContent=entry.name;p.append(b,entry.text);return p
   }))
   if(follow)log.scrollTop=log.scrollHeight
  }
  if(fresh)input.focus({preventScroll:true})
 }
 return {update,close(){reset();host.remove()}}
}
