// Sleep follows the campaign clock. Render only in the shared Workshop.
export function fieldRest(stage,api,info,directory,dock=stage){
 const root=document.createElement('details')
 root.style.cssText='position:absolute;right:10px;bottom:10px;z-index:2147483647;background:#111c20f5;color:#d7ded7;border:1px solid #72817a;padding:6px 9px;font:12px monospace;max-width:260px'
 root.innerHTML='<summary style="cursor:pointer"><span>Rest &amp; provisions</span> <meter aria-label="Rest stamina" min="0" max="1440" low="360" high="720" optimum="1440" style="width:76px"></meter> <b></b></summary><section><select aria-label="Character rest record"></select><p></p><small></small><p><button type="button"></button></p></section>'
 const select=root.querySelector('select'),meter=root.querySelector('meter'),summary=root.querySelector('b'),label=root.querySelector('p'),clock=root.querySelector('small'),button=root.querySelector('button')
 const people=(info.gm?directory:[info.actor]).filter(p=>p.id&&p.id!=='gm')
 if(!people.length)return {observe(){},close(){}}
 for(const p of people)select.add(new Option(p.name,p.id))
 select.hidden=people.length===1
 if(people.some(p=>p.id===info.actor.id))select.value=info.actor.id
 if(dock!==stage)root.removeAttribute('style')
 dock.append(root)
 let selected=select.value,state=null,closed=false,queue=Promise.resolve(),nextRead=0,generation=0
 const previous=new Map()
 const duration=n=>Math.floor(n/60)+'h'+(n%60?' '+n%60+'m':'')
 function paint(){
  meter.hidden=!state?.time
  summary.textContent=!state?'…':!state.time?'Clock unset':state.forced?'Forced sleep':state.sleeping?(state.slept===360?'Rested':'Sleeping'):state.remaining===0?'Deprived':duration(state.remaining)
  label.textContent=!state?'Loading rest record…':!state.time?'Set the mantel clock to begin.':state.forced?'Collapsed · '+duration(state.forced)+' until she can wake.':state.sleeping?
   (state.slept===360?'Sleep shift complete.':'Uninterrupted sleep · '+duration(state.slept)+' / 6h'):
   state.remaining===0?'Sleep deprived · complete a 6h sleep shift.':state.remaining<=360?'Sleep is due · '+duration(state.remaining)+' until deprivation.':'Time until sleep deprivation · '+duration(state.remaining)
  meter.max=state?.sleeping?360:1440;meter.low=state?.sleeping?90:360;meter.high=state?.sleeping?270:720;meter.optimum=meter.max
  meter.setAttribute('aria-label',state?.sleeping?'Sleep shift completed in minutes':'Rest stamina remaining in campaign minutes')
  meter.value=state?.sleeping?state.slept:state?.remaining??0
  meter.title=label.textContent
  clock.textContent=state?.time?'Campaign clock · '+state.date+' · '+state.time+' · Stress '+state.stress+' · '+(state.foodRemaining?'Food due in '+duration(state.foodRemaining):'Starving')+' · '+(state.waterRemaining?'Water due in '+duration(state.waterRemaining):'Dehydrated'):''
  button.disabled=!!state?.forced||!state?.time||(!state.sleeping&&previous.get(selected)?.active);button.textContent=state?.sleeping?'Wake up':'Start sleep shift'
 }
 function sync(file=selected,mode){
  const gen=generation
  queue=queue.then(async()=>{
   if(closed||!mode&&(gen!==generation||file!==selected))return
   try{
    const result=await api('fieldRest',{file,...(mode?{mode}:{})})
    if(!closed&&file===selected&&gen===generation){state=result;paint()}
   }catch{
    if(!closed&&file===selected&&gen===generation){state=null;paint();summary.textContent='Offline';label.textContent='Rest record unavailable. Reopen to retry.'}
   }
  })
  nextRead=Date.now()+12000
 }
 function choose(){selected=select.value;generation++;state=null;paint();sync()}
 select.onchange=choose
 button.onclick=()=>{if(!state)return;button.disabled=true;sync(selected,state.sleeping?'wake':'sleep')}
 root.ontoggle=()=>{if(root.open)sync()}
 const refresh=()=>{if(!closed&&stage.open&&!document.hidden)sync()}
 const timer=setInterval(()=>{if(Date.now()>=nextRead)refresh()},3000)
 const storage=e=>{if(e.key==='road.changed')refresh()}
 window.addEventListener('meridian-clock',refresh);window.addEventListener('storage',storage);window.addEventListener('focus',refresh)
 paint();sync()
 return {observe(packet){
  const p=packet.players?.find(a=>a.id===packet.id),file=p?.file200
  if(!p||!people.some(a=>a.id===file))return
  const bunk=p.swiftRest!=null||!!p.siteRest,active=Math.hypot(p.vx||0,p.vy||0)>1||!!p.action||packet.turn>=0||packet.events?.some(e=>e.id===p.id)
  const old=previous.get(file)
  if(bunk&&!old?.bunk&&!active)sync(file,'sleep')
  else if(old?.bunk&&!bunk||active&&!old?.active)sync(file,'wake')
  previous.set(file,{bunk,active});if(file===selected&&old?.active!==active)paint()
 },close(){closed=true;clearInterval(timer);window.removeEventListener('meridian-clock',refresh);window.removeEventListener('storage',storage);window.removeEventListener('focus',refresh);root.remove()}}
}
