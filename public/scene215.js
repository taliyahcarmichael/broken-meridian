const $=s=>document.querySelector(s), modal=$('dialog')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={flag:'M1 0h1v1h6v1h3v5H7V6H2v6H1z',cast:'M4 0h4v5H4zM3 6h6v1h2v5H1V7h2z',scene:'M0 1h12v10H0zM1 2v7l3-3 2 2 3-4 2 3V2z',radio:'M0 3h3l6-3h2L5 3h7v9H0zM1 4v2h10V4zM2 8v2h2V8zM6 8v1h5V8z',talk:'M0 1h12v8H5l-3 3V9H0zM2 3v1h8V3zM2 6v1h6V6z',play:'M1 1h10v10H1zM4 3v6l5-3z',sun:'M5 0h2v2H5zM3 3h6v6H3zM0 5h2v2H0zM10 5h2v2h-2zM5 10h2v2H5z',dice:'M1 1h10v10H1zM2 2v2h2V2zM5 5v2h2V5zM8 8v2h2V8z'}
const icon=k=>k?'<svg aria-hidden="true" viewBox="0 0 12 12"><path fill-rule="evenodd" d="'+paths[k]+'"/></svg>':''
$('strong i').innerHTML=icon('flag')
const btn=(a,label,on=false,k='')=>'<button type="button" data-a="'+a+'" class="'+(on?'chosen':'')+'">'+icon(k)+label+'</button>'
const opts=(list,val)=>list.map(v=>'<option '+(v===val?'selected':'')+'>'+esc(v)+'</option>').join('')
const people=['irina','orrek','pela','boro','ari','sen','kest','lena'],names=['Irina','Orrek','Pela','Boro','Ari','Sen','Kest','Lena']
for(const id of ['dask','drenn','isen','noll','ossen','vek','venn','vol']){
 people.push(id)
 names.push(id[0].toUpperCase()+id.slice(1))
}
let query='',kind='All',drag=null
let cast=[0,1,2],hidden=new Set(),focus=1,gm=location.hash!=='#player',open=gm&&innerWidth>1050,tab='Cast',mode='Conversation',fold=false
let title='Bereza Station'
let places=[['Bereza Station','bereza-station.webp'],['Korel Works','korel-station.webp'],['Port Sava','watch208.webp']],place=0,weather='Rain',setting='Indoors',light=98,time='18:42'
let logs=[{who:'Narrator',line:'The last freight train rolls out of Bereza. A sentry steps across the tracks.'},{who:'Orrek',actor:1,line:'You came down the north road? Then you saw what happened at the bridge.'}]
const name=i=>hidden.has(i)?'Unknown':names[i]
const pic=i=>'<img draggable="false" alt="" class="'+(hidden.has(i)?'masked':'')+'" src="/personnel/'+people[i]+'.webp">'
const tabs=['Cast','Backdrops','Atmosphere','Actions']
function render(){
 $('#modes').innerHTML=['Cinematic','Conversation','Radio'].map((m,i)=>btn('mode'+i,m,mode===m,['scene','talk','radio'][i])).join('')
 $('#roles').innerHTML=btn('gm','GM',gm)+btn('player','Player',!gm)+(gm?btn('yt','YouTube',!$('#youtube').hidden,'play')+btn('director','Director',open):'')
 $('#stage').className=mode.toLowerCase()
 $('#world').style.backgroundImage=places[place]?'url("'+places[place][1]+'")':'none'
 $('#world').style.filter='brightness('+light+'%)'
 $('#info').innerHTML='<div><small>'+ (mode==='Radio'?'FIELD RADIO / 104.6 MHz':'THE LONG ROAD &nbsp; / &nbsp; DAY 08')+'</small><h1>'+esc(title)+'</h1><small>'+setting.toUpperCase()+'</small></div><div class="bar"><b>'+esc(time)+'</b>18 OCT 0218 · AUTUMN <b>'+weather.toUpperCase()+' &nbsp; 6°C</b></div>'
 conditions()
 $('#cast').innerHTML=mode==='Cinematic'?'':cast.map(i=>'<button draggable="'+gm+'" class="actor '+(i===focus?'focus':'')+'" data-a="actor'+i+'" title="Open actions"><em>'+(i===focus?(mode==='Radio'?'ON AIR':'SPEAKING'):i?'CONTACT':gm?'PLAYER':'YOU')+'</em>'+pic(i)+'<span>'+name(i)+'</span></button>').join('')
 speech()
 panel()
}
function speech(){
 const msg=logs.filter(x=>!x.private||gm||x.private==='GM'||x.private==='Irina').at(-1)
 floatLine(msg)
 const speaker=gm?['Narrator',...cast.map(i=>hidden.has(i)?'Unknown '+(i+1):name(i))]:['Irina']
 const draft=$('#say input')?.value||''
 $('#speech').innerHTML='<div class="row">'+(msg.actor!=null&&!fold?pic(msg.actor):'')+'<b>'+esc((msg.actor!=null?name(msg.actor):msg.who).toUpperCase())+'</b>'+(msg.private?' PRIVATE':'')+'<div>'+btn('history','Log')+btn('roll','Roll',false,'dice')+btn('fold',fold?'Show':'Hide')+'</div></div>'+(fold?'':'<p>'+esc(msg.line)+'</p><form id="say"><select aria-label="Speaker">'+opts(speaker,focus==null?'Narrator':speaker[cast.indexOf(focus)+1])+'</select><input aria-label="Dialogue" placeholder="'+(mode==='Radio'?'Transmit…':'Speak or narrate…')+'" required maxlength="800" value="'+esc(draft)+'">'+btn('private','Whisper')+'<button class="chosen">'+(mode==='Radio'?'Send':'Speak')+'</button></form>')
}
function panel(){
 const side=$('aside')
 side.hidden=!gm||!open
 if(side.hidden)return
 let html='<div class="row"><strong>DIRECTOR</strong>'+btn('director','Close ×')+'</div><nav>'+tabs.map((t,i)=>btn('tab'+i,t,t===tab,['cast','scene','sun','dice'][i])).join('')+'</nav>'
 if(tab==='Cast'){
  html+='<section id="onstage"><h2>On stage · '+cast.length+' / 4</h2>'+cast.map(i=>'<div class="row" data-id="'+i+'">'+btn('focus'+i,pic(i)+'<div>'+names[i]+'<small>'+(i===focus?'In focus':'Focus')+'</small></div>',i===focus).replace('class="','draggable="true" class="person ')+btn('mask'+i,hidden.has(i)?'Reveal':'Mask')+btn('edit'+i,'Edit')+'</div>').join('')+'</section>'
  html+=btn('narrate','Narrate',false,'talk')+'<section id="reserve"><h2>Reserve · <span id="count"></span></h2><p>Drag here to dismiss. Drag onto the stage or click + to introduce.</p><input type="search" class="wide" id="search" placeholder="Search characters…" aria-label="Search reserve" value="'+esc(query)+'"><div class="row">'+['All','Players','NPCs'].map((v,i)=>btn('kind'+i,v,kind===v)).join('')+'</div><div class="grid" id="results"></div></section>'
 }
 if(tab==='Backdrops')html+='<div class="grid">'+btn('upload','+ Upload')+btn('clear','Clear stage')+'</div>'+places.map(([n,u],i)=>'<button class="wide '+(i===place?'chosen':'')+'" data-a="place'+i+'"><img class="thumb" src="'+u+'" alt="">'+esc(n)+'</button><div class="row">'+btn('rename'+i,'Rename')+btn('replace'+i,'Replace')+btn('delete'+i,'Delete')+'</div>').join('')
 if(tab==='Atmosphere')html+='<h2>Scene conditions</h2><label>Time<input class="wide" id="time" type="time" value="'+time+'"></label><label>Location<select id="setting">'+opts(['Indoors','Outdoors','Vehicle','Underground','Shelter'],setting)+'</select></label><label>Weather<select id="weather">'+opts(['Clear','Rain','Snow','Fog'],weather)+'</select></label><p>Weather is strongest outdoors. Shelter softens it. Underground uses ambient colour only.</p><label>Lighting<input class="wide" id="light" type="range" min="22" max="140" value="'+light+'"></label>'
 if(tab==='Actions')html+='<h2>Scene controls</h2>'+['narrate','roll','history','combat','road','yt'].map((a,i)=>btn(a,['Narrate','Skill check','Dialogue log','Begin combat','Resume The Long Road','YouTube player'][i]).replace('class="','class="wide ')).join('')
 side.innerHTML=html.replace('<nav>', '<form id="titleForm"><input aria-label="Scene name" placeholder="Scene name" maxlength="48" required value="'+esc(title)+'"><button>Set title</button></form><nav>')
 if(tab==='Cast')reserve()
}
function reserve(){
 const ids=people.map((_,i)=>i).filter(i=>!cast.includes(i)&&(kind==='All'||(kind==='Players')===(i===0))&&names[i].toLowerCase().includes(query.trim().toLowerCase()))
 $('#count').textContent=ids.length+' / '+(people.length-cast.length)
 $('#results').innerHTML=ids.map(i=>btn('add'+i,pic(i)+'<div>+ '+names[i]+'<small>'+(i?'NPC':'Player')+'</small></div>').replace('class="','draggable="true" class="')).join('')||'<small>No matches</small>'
}
function show(title,html){
 modal.innerHTML='<div class="row"><strong>'+esc(title)+'</strong>'+btn('close','Close ×')+'</div>'+html
 modal.showModal()
}
function say(who,line,target,actor=names.indexOf(who)){
 if(actor>=0)who=names[actor]
 logs.push({who,line,private:target,actor:actor>=0?actor:null})
 focus=cast.includes(actor)?actor:null
 fold=false
 if($('#say input'))$('#say input').value=''
 modal.close()
 render()
}
function interact(i){
 show(name(i),'<div class="wheel">'+pic(i)+['Talk','Examine','Trade','Medical','Give item','Persuade','Intimidate','Attack'].map((v,j)=>btn('act'+j+'-'+i,v)).join('')+'</div>')
}
function check(skill='Recon'){
 show('Skill check','<form id="check"><select aria-label="Skill">'+opts(['Recon','Persuasion','Medical Aid','Driving','Survival','Close Combat'],skill)+'</select><button class="chosen">Roll dice</button></form><p>Sample pool · Irina · D8 + D6</p>')
}
function file(i){
 const f=document.createElement('input')
 f.type='file'
 f.accept='image/png,image/jpeg,image/webp'
 f.onchange=async()=>{
 const item=f.files[0]
 if(!item)return
 const url=URL.createObjectURL(item),img=new Image()
 img.src=url
 try{await img.decode()}catch{URL.revokeObjectURL(url);return show('Invalid picture','Choose a PNG, JPEG or WebP file.')}
 if(i>=0){release(i);places[i][1]=url}
 else place=places.push([item.name,url])-1
 render()
 }
 f.click()
}
function release(i){if(places[i][1].startsWith('blob:'))URL.revokeObjectURL(places[i][1])}
function role(){
 gm=location.hash!=='#player'
 open=gm&&innerWidth>1050
 if(!gm){$('#youtube').hidden=true;$('#screen').replaceChildren()}
 modal.close()
 $('#speech').innerHTML=''
 render()
}
window.onhashchange=role
document.oncontextmenu=e=>{const a=e.target.closest('.actor');if(a){e.preventDefault();interact(+a.dataset.a.slice(5))}}
document.onclick=e=>{
 const a=e.target.closest('[data-a]')?.dataset.a
 if(!a)return
 e.preventDefault()
 const [,cmd,id,who]=a.match(/^([a-z]+)(\d+)?(?:-(\d+))?$/),i=Number(id)
 switch(cmd){
 case 'gm':case 'player':location.hash=cmd;return
 case 'close':return modal.close()
 case 'director':open=!open;break
 case 'yt':$('#youtube').hidden=!$('#youtube').hidden;$('#roles [data-a=yt]').classList.toggle('chosen',!$('#youtube').hidden);return
 case 'stop':$('#screen').replaceChildren();return
 case 'kind':kind=['All','Players','NPCs'][i];panel();return
 case 'tab':tab=tabs[i];panel();return
 case 'mode':mode=['Cinematic','Conversation','Radio'][i];fold=i===0;break
 case 'fold':fold=!fold;break
 case 'focus':focus=i;mode=mode==='Cinematic'?'Conversation':mode;fold=false;break
 case 'mask':hidden.has(i)?hidden.delete(i):hidden.add(i);break
 case 'edit':return show(names[i],'<div class="grid">'+btn('left'+i,'Move left')+btn('right'+i,'Move right')+btn('dismiss'+i,'Dismiss')+'</div>')
 case 'left':case 'right':{const j=cast.indexOf(i);cast.splice(j,1);cast.splice(Math.max(0,j+(cmd==='left'?-1:1)),0,i);modal.close();break}
 case 'dismiss':dismiss(i);modal.close();break
 case 'add':if(cast.length===4)return show('Stage full','Dismiss a character to free a position.');cast.push(i);if(mode==='Cinematic')mode='Conversation';break
 case 'actor':return interact(i)
 case 'act':{
 const n=name(+who)
 if(i===0){modal.close();fold=false;speech();$('#say input').focus();return}
 if(i===1)return show(n,pic(+who)+'<p>'+(hidden.has(+who)?'Face obscured.':'Station platform · Field coat · No visible injuries.')+'</p>')
 if(i===3||i===5||i===6)return check(i===3?'Medical Aid':'Persuasion')
 if(i===7)return show('Attack '+n+'?',btn('combat','Preview combat'))
 return show(i===2?'Trade with '+n:'Give to '+n,'<div class="grid">'+btn('offer0-'+who,'Rations')+btn('offer1-'+who,'Water')+'</div>')
 }
 case 'offer':return say('Irina','Offers '+(i?'water':'rations')+' to '+name(+who)+'.')
 case 'roll':return check()
 case 'history':return show('Dialogue log',logs.slice().reverse().map(m=>'<h2>'+esc(m.actor!=null?name(m.actor):m.who)+(m.private?' → '+esc(m.private):'')+'</h2><article>'+esc(m.line)+'</article>').join(''))
 case 'private':return show('Whisper','<form id="whisper"><select>'+opts([gm?'Irina':'GM'])+'</select><input required placeholder="Private message"><button>Send</button></form>')
 case 'narrate':focus=null;fold=false;if(innerWidth<=1050)open=false;render();$('#say input').focus();return
 case 'place':place=i;break
 case 'clear':place=-1;break
 case 'upload':return file(-1)
 case 'replace':return file(i)
 case 'rename':return show('Rename backdrop','<form id="rename" data-i="'+i+'"><input required maxlength="42" value="'+esc(places[i][0])+'"><button>Save</button></form>')
 case 'delete':return show('Delete backdrop?', '<p>Remove '+esc(places[i][0])+' from this preview library?</p>'+btn('remove'+i,'Delete backdrop',true)+btn('close','Cancel'))
 case 'remove':release(i);places.splice(i,1);if(place===i)place=-1;else if(place>i)place--;modal.close();break
 case 'combat':case 'road':return show(cmd==='combat'?'Exploration & combat':'The Long Road','<p>'+esc(title)+' · '+time+' · '+weather+'</p><p>Preview ends here. Your campaign is unchanged.</p>'+btn('close','Return to scene'))
 }
 render()
}
document.oninput=e=>{if(e.target.id==='search'){query=e.target.value;reserve();return}if(e.target.id==='light'){light=e.target.value;$('#world').style.filter='brightness('+light+'%)'}}
document.onchange=e=>{
 const v=e.target.value
 switch(e.target.id){
 case 'time':if(v)time=v;break
 case 'setting':setting=v;break
 case 'weather':weather=v;break
 default:return
 }
 render()
}
document.onsubmit=e=>{
 e.preventDefault()
 const f=e.target,v=f.querySelector('input')?.value.trim(),s=f.querySelector('select')?.value
 if(v==='')return
 if(f.id==='titleForm'){title=v;render()}
 if(f.id==='say')say(s,v,null,gm?cast[f.querySelector('select').selectedIndex-1]??-1:0)
 if(f.id==='whisper')say(gm?'GM':'Irina',v,s)
 if(f.id==='rename'){places[f.dataset.i][0]=v;modal.close();render()}
 if(f.id==='check'){
 const a=1+Math.floor(Math.random()*8),b=1+Math.floor(Math.random()*6)
 say('Irina',s+' · D8 ['+a+'] + D6 ['+b+'] · '+(Number(a>=6)+Number(b>=6))+' successes')
 }
 if(f.id==='video'){
 const id=v.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?[^ ]*?v=|embed\/|shorts\/))([\w-]{11})/)?.[1]
 if(!id)return show('YouTube','Paste a YouTube video link.')
 $('#screen').innerHTML='<iframe title="YouTube" allow="autoplay; encrypted-media" src="https://www.youtube.com/embed/'+id+'"></iframe>'
 }
}
function conditions(){
 const fx=$('#fx'), key=weather+setting
 const hour=Number(time.slice(0,2))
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
function floatLine(msg){
 caption.hidden=!!msg.private
 if(caption.hidden)return
 caption.dataset.actor=msg.actor??''
 const label=msg.actor==null?msg.who:name(msg.actor)
 caption.innerHTML='<b>'+esc(label.toUpperCase())+'</b><div>'+esc(msg.line)+'</div>'
 positionCaption()
}
function positionCaption(){
 if(caption.hidden)return
 const stage=$('#stage').getBoundingClientRect()
 const actor=$('[data-a="actor'+caption.dataset.actor+'"]')?.getBoundingClientRect()
 const top=$('#info').getBoundingClientRect().bottom-stage.y
 const end=(actor?.top??$('#cast .actor')?.getBoundingClientRect().top??$('#speech').getBoundingClientRect().top)-stage.y-16
 const x=actor?actor.x+actor.width/2-stage.x:stage.width/2
 caption.className=actor?'bubble':'narration'
 const left=Math.max(11,Math.min(x-caption.offsetWidth/2,stage.width-caption.offsetWidth-13))
 caption.style.left=left+'px'
 caption.style.setProperty('--tip',x-left+'px')
 caption.lastChild.style.maxHeight=Math.min(154,Math.max(36,end-top-49))+'px'
 caption.style.top=Math.max(top,actor?end-caption.offsetHeight:(top+end-caption.offsetHeight)/2)+'px'
}
const resizeCaption=new ResizeObserver(positionCaption)
for(const id of ['#stage','#cast','#info','#speech'])resizeCaption.observe($(id))
function dismiss(i){
 cast=cast.filter(x=>x!==i)
 if(focus===i)focus=null
 query=''
 kind='All'
}
function clearDrag(){
 drag=null
 document.querySelectorAll('.target,.over').forEach(el=>el.classList.remove('target','over'))
}
document.ondragstart=e=>{
 const source=e.target.closest('[draggable="true"]')
 if(!gm||!source)return
 drag=Number(source.dataset.a.match(/\d+$/)[0])
 e.dataTransfer.effectAllowed='move'
 e.dataTransfer.setData('text/plain',String(drag))
 if(!open||tab!=='Cast'){open=true;tab='Cast';panel()}
 if(cast.includes(drag))$('#reserve').classList.add('target')
 $('#cast').classList.add('target')
 $('#onstage').classList.add('target')
}
document.ondragover=e=>{
 if(drag===null)return
 const target=e.target.closest('.target')
 document.querySelectorAll('.over').forEach(el=>el.classList.remove('over'))
 if(!target)return
 e.preventDefault()
 e.dataTransfer.dropEffect='move'
 target.classList.add('over')
}
document.ondragend=clearDrag
document.ondrop=e=>{
 const target=e.target.closest('.target')
 const i=drag
 clearDrag()
 if(!gm||i===null||!target)return
 e.preventDefault()
 if(target.id==='reserve')dismiss(i)
 else{
  if(!cast.includes(i)&&cast.length>=4)return show('Stage full','Drag someone to reserve to free a position.')
  const over=e.target.closest('.actor,[data-id]')
  const at=over?cast.indexOf(Number(over.dataset.id??over.dataset.a.slice(5))):cast.length
  cast=cast.filter(x=>x!==i)
  cast.splice(at,0,i)
  if(mode==='Cinematic')mode='Conversation'
 }
 render()
}
render()
