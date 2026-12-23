(()=>{
const $=s=>document.querySelector(s),svg=$('#objects'),room=$('#room')
let lit=false
const items=[
 ['archives','Archives',81,75,'6,3 129,3 133,36 162,36 162,101 6,101'],
 ['handouts','Handouts',555,168,'539,181 569,181 572,208 586,215 558,246 523,236 523,213 537,207'],
 ['honours','Honoured Dead',614,203,'599,209 653,209 658,257 598,265 567,258 573,237'],
 ['road','The Long Road',348,151,'322,166 374,166 374,223 322,223'],
 ['paper','Meridian Gazette',112,361,'4,317 210,281 238,371 205,465 37,494'],
 ['terminal','Field Terminal',132,181,'16,134 209,120 247,197 246,257 39,279 18,208'],
 ['chart','Chart Room',445,384,'245,343 262,265 642,264 700,470 253,491 202,478'],
 ['combat','Exploration & Combat',784,355,'681,282 865,328 881,426 821,429 796,467 719,469 704,379 753,368 747,337 680,315'],
 ['kit','Inventory',793,186,'681,179 719,150 729,100 755,83 853,91 887,178 889,265 813,275 684,247'],
 ['office','Personal Files',449,223,'372,198 439,187 519,198 503,261 386,262'],
 ['lamp','Lamp',284,112,'252,53 271,21 298,22 313,65 334,183 326,237 248,242 230,172 237,85']
]
function send(action){
 if(action==='honours')return honours()
 if(action==='road')return road()
 if(action==='lamp'){lit=!lit;lighting();return}
 window.top.postMessage({watch162:action},location.origin)
}
for(const [id,label,x,y,points] of items){
 const w=label.length*7.5+19
 svg.insertAdjacentHTML('beforeend','<polygon role="button" tabindex="0" aria-label="'+label+'" data-go="'+id+'" points="'+points+'"/><g><rect x="'+(x-w/2)+'" y="'+(y-12)+'" width="'+w+'" height="24"/><text x="'+x+'" y="'+(y+4)+'">'+label.toUpperCase()+'</text></g>')
 const btn=document.createElement('button');btn.textContent=label;btn.dataset.go=id;$('nav').append(btn)
}
function hints(){
 document.body.classList.toggle('labels')
}
document.addEventListener('contextmenu',e=>{
 e.preventDefault()
 if(document.body.classList.contains('gm163')&&e.target.closest('[data-go=terminal]'))send('studio')
})
document.addEventListener('click',e=>{if(e.target.dataset.go)send(e.target.dataset.go)})
document.addEventListener('keydown',e=>{
 if(e.repeat)return
 if(e.key.toLowerCase()==='h')hints()
 if(e.target.matches('polygon')&&['Enter',' '].includes(e.key)){e.preventDefault();send(e.target.dataset.go)}
})
function lighting(){
 room.classList.toggle('dark',!lit)
 const p=$('polygon[data-go=lamp]')
 p.setAttribute('aria-pressed',lit)
 p.nextElementSibling.querySelector('text').textContent=lit?'OFF':'ON'
 $('nav [data-go=lamp]').textContent=lit?'Lamp off':'Lamp on'
}
lighting()
const image=$('#room img'),dim=$('#shade'),dc=dim.getContext('2d')
const natural=document.createElement('canvas')
function night(){
 const surface=$("#day")
 for(const canvas of [surface,dim]){canvas.width=image.naturalWidth;canvas.height=image.naturalHeight}
 const {width,height}=dim
 dc.drawImage(image,0,0,width,height)
 // Restore a clear pane behind the mug using the neighbouring strip of harbour.
 dc.save()
 dc.scale(width/900,height/507)
 dc.beginPath()
 dc.moveTo(556,58);dc.lineTo(594,58);dc.lineTo(588,118);dc.lineTo(560,120);dc.closePath();dc.clip()
 dc.drawImage(image,521*width/900,57*height/507,34*width/900,64*height/507,555,57,40,64)
 dc.restore()
 const day=surface.getContext('2d'),light=dc.getImageData(0,0,width,height)
 const base=dc.getImageData(0,0,width,height),rgb=light.data,nightFrame=dc.createImageData(width,height),d=nightFrame.data
 for(let i=0;i<rgb.length;i+=4){
  const x=(i/4%width)*900/width,y=Math.floor(i/4/width)*507/height
  const outside=y<148&&x>280&&x<720&&y<Math.max(122,148-Math.max(0,24-Math.abs(x-574))*2)&&
   (x>324||x>302+y*.17)&&!(x>688&&y>114)
  const distance=((x-278)/207)**2+((y-203)/172)**2
  const pool=1/(1+distance)
  const flame=Math.max(0,1-((x-278)/67)**2-((y-157)/85)**2)
  const rim=Math.max(0,1-((x-532)/350)**2-((y-140)/155)**2)
  const r=rgb[i],g=rgb[i+1],b=rgb[i+2]
  const daylight=(.69+.23*rim)*(1-.95*Math.min(1,flame*2))
  base.data[i]=r*daylight;base.data[i+1]=g*daylight*1.07;base.data[i+2]=b*daylight*1.28
  const ambient=.24+.15*rim
  const lamp=.86*pool+.16*flame
  const cold=(r*.39+g*.45+b*.16)*ambient*(1-.94*Math.min(1,flame*2))
  d[i]=cold*.57;d[i+1]=cold*.72;d[i+2]=cold*.88;d[i+3]=255
  rgb[i]=d[i]+r*lamp;rgb[i+1]=d[i+1]+g*lamp*.91;rgb[i+2]=d[i+2]+b*lamp*.75
  if(outside){
   const v=r>130&&r>b*2 ? .82 : .61
   for(let c=0;c<3;c++)d[i+c]=rgb[i+c]=[r,g,b][c]*v
  }
 }
 natural.width=width;natural.height=height;natural.getContext("2d").putImageData(base,0,0)
 day.putImageData(light,0,0)
 dc.putImageData(nightFrame,0,0)
 // Soft penumbrae project away from the lantern across the desk.
 const mask=document.createElement('canvas')
 mask.width=900;mask.height=507
 const ink=mask.getContext('2d')
 function cast(points,opacity){
  ink.fillStyle='rgba(0,0,0,'+opacity+')'
  ink.beginPath()
  for(const [x,y] of points)ink.lineTo(x,y)
  ink.closePath();ink.fill()
 }
 cast([[0,178],[75,243],[229,257],[0,308]],.71)
 cast([[383,246],[495,245],[625,264],[538,271],[397,263]],.61)
 cast([[552,222],[610,242],[744,253],[739,269],[543,239]],.57)
 cast([[697,241],[900,243],[900,306],[771,280]],.65)
 cast([[318,326],[340,366],[336,409],[320,353],[279,412]],.48)
 cast([[293,422],[448,447],[470,477],[320,441]],.5)
 cast([[581,418],[629,402],[706,454],[651,469]],.64)
 cast([[684,309],[854,350],[900,383],[900,463],[815,422],[786,367]],.52)
 cast([[713,392],[746,465],[821,495],[772,421]],.55)
 day.save();day.filter='blur(6px)';day.drawImage(mask,0,0,width,height);day.restore()

}
if(image.complete&&image.naturalWidth)night();else image.onload=night
const ctx=$('#weather').getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
const lights=[[372,106,376],[464,110,464],[645,102,646],[656,102,656],[685,95,684]]
let glintAt=6+Math.random()*12,gustAt=3+Math.random()*5
const panel=$('#register'),seat=localStorage.getItem('bm.seat.v1')
let state={},world=null,offline=false,busy=false
function node(tag,text,parent=panel){
 const el=document.createElement(tag);el.textContent=text;parent.append(el);return el
}
function button(text,fn,parent){
 const b=node('button',text,parent);b.type='button';b.onclick=fn;return b
}
function open(title){
 panel.replaceChildren();button('×',()=>panel.close(),node('h2',title))
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
async function request(body){
 const res=await fetch(body?'/api/actors':'/api/journey?conditions',{method:body?'POST':'GET',headers:{Authorization:'Bearer '+seat,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,cache:'no-store',signal:AbortSignal.timeout(8000)})
 if(!res.ok)throw Error('Unable to reach campaign records. Check your sign-in and try again.')
 return res.json()
}
function dateLabel(day){
 const [y,m,d]=day.split('-')
 return d+' '+'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')[+m-1]+' '+y
}
function road(){
 if(state.gm||document.body.classList.contains('gm163'))return window.open('/long-road#gm','_blank','noopener')
 open('The Long Road')
 if(!world)return node('p',offline?'Campaign unavailable':'Awaiting departure orders')
 node('strong',state.trip.name)
 node('p',state.trip.stop+' · '+state.trip.km+' / '+state.trip.total+' km')
 node('p','Day '+world.day+' · '+$('#place').textContent)
}
async function honours(action={}){
 open('Honoured Dead');node('p','Opening register…')
 try{
  const {entries,gm}=await request({op:'honours',...action})
  open('Honoured Dead')
  if(!entries.length)node('p','No names have been entered on this crew’s roll.')
  if(gm)button('+ Record a fallen character',async()=>{
   try{
    const roster=(await request({op:'list'})).actors.filter(a=>!entries.some(e=>e.file===a.id))
    open('Record a death')
    button('Back to roll',()=>honours())
    if(!roster.length)return node('p','No other linked characters. Link a personnel file to your crew first.')
    const form=node('form','')
    function field(name,tag,value,max){
     const el=node(tag,'',node('label',name,form));if(max)el.maxLength=max
     el.value=value;return el
    }
    const file=field('Player character','select','')
    file.add(new Option('Choose character',''));file.required=true
    for(const a of roster)file.add(new Option(a.name+' · '+a.operator,a.id))
    const day=field('Campaign date','input','');day.type='date';day.value=world?.date||'';day.required=true;day.max='9999-12-31'
    const place=field('Where they fell','input',state.trip?.stop||'',70)
    const note=field('Remembrance','textarea','',300);note.rows=4
    node('small','This records a memorial only. The character sheet remains unchanged.',form)
    node('button','Review entry',form)
    form.onsubmit=e=>{
     e.preventDefault()
     const data={action:'add',file:file.value,day:day.value,place:place.value,note:note.value}
     open('Confirm memorial');node('strong',file.selectedOptions[0].text);node('p',dateLabel(data.day)+' · '+data.place);node('p',data.note)
     button('Go back',()=>{open('Record a death');panel.append(form)})
     button('Add to Honoured Dead',()=>honours(data))
    }
   }catch(e){node('p',e.message)}
  })
  for(const entry of entries){
   const a=node('article','')
   node('strong',entry.name+(entry.callsign?' / '+entry.callsign:''),a)
   node('small',dateLabel(entry.day)+(entry.place?' · '+entry.place:''),a)
   if(entry.note)node('p',entry.note,a)
   if(gm)button('Remove entry',()=>{open('Remove memorial?');node('p',entry.name);button('Cancel',()=>honours());button('Confirm removal',()=>honours({action:'remove',file:entry.file}))},a)
  }
 }catch(e){open('Honoured Dead');node('p',e.message);button('Reload register',()=>honours())}
}
let audio,gain,filter,enabled=false
function sound(){
 if(!audio)return
 const rain=world?.weather==='Rain',dust=world?.weather==='Dust storm'
 filter.frequency.setTargetAtTime(rain?1800:420,audio.currentTime,.25)
 gain.gain.setTargetAtTime(enabled&&showing&&!document.hidden?(rain?.055:dust?.11:0):0,audio.currentTime,.18)
}
$('#sound').onclick=()=>{
 if(!audio){
  audio=new AudioContext();gain=audio.createGain();gain.gain.value=0;filter=audio.createBiquadFilter()
  const buffer=audio.createBuffer(1,audio.sampleRate*4,audio.sampleRate),arr=buffer.getChannelData(0)
  for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
  const src=audio.createBufferSource();src.buffer=buffer;src.loop=true;src.connect(filter).connect(gain).connect(audio.destination);src.start()
 }
 audio.resume();enabled=!enabled;$('#sound').textContent=enabled?'Sound on':'Sound off';$('#sound').setAttribute('aria-pressed',enabled);sound()
}
async function sync(){
 if(busy||!showing||document.hidden)return
 busy=true
 try{
  state=await request();world=state.conditions;offline=false
 }catch{offline=true}
 busy=false
 $('#place').textContent=(offline?'OFFLINE · ':'')+(world?[world.time,dateLabel(world.date),world.season,world.weather,world.temp+'°C'].join(' / ').toUpperCase():'PORT SAVA · AWAITING ORDERS')
 sound();if(showing)draw()
}
setInterval(sync,15000)
window.addEventListener('focus',sync)
window.addEventListener('storage',e=>{if(e.key==='road.changed')sync()})
function scene(t){
 const hour=world?+world.time.slice(0,2):0,sky=world?.weather||'Cloudy'
 const night=hour<5||hour>=20,twilight=hour<8||hour>=17,rain=sky==='Rain',dust=sky==='Dust storm',snow=sky==='Snow',clear=sky==='Clear'
 const tint=night?'#081323':dust?'#d68b44':!clear?'#8fa9bd':twilight?'#ffc571':'#ffebc3'
 const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x|0,y|0,w,h)}
 const disk=(x,y,r,col)=>{for(let j=-r;j<=r;j++){const w=Math.sqrt(r*r-j*j)|0;rect(x-w,y+j,w*2+1,1,col)}}
 ctx.save()
 if(!night&&natural.width>300){
  ctx.globalAlpha=(clear?(twilight?.64:1):snow?.88:.70)*(lit?.53:1)
  ctx.drawImage(natural,0,0,900,507);ctx.globalAlpha=1
  ctx.globalCompositeOperation='screen'
  const spill=ctx.createRadialGradient(490,85,10,490,85,480)
  spill.addColorStop(0,tint);spill.addColorStop(1,'#000')
  ctx.globalAlpha=.095;ctx.fillStyle=spill;ctx.fillRect(0,0,900,507);ctx.globalAlpha=1
  ctx.globalCompositeOperation='source-over'
 }
 ctx.beginPath()
 for(const [x,w] of [[281,105],[397,108],[516,96],[623,91]]){
  ctx.rect(x,0,w,20)
  if(x===281){ctx.moveTo(296,31);ctx.lineTo(386,31);ctx.lineTo(386,145);ctx.lineTo(319,145);ctx.lineTo(310,86);ctx.lineTo(291,63);ctx.closePath()}
  else if(x===516){ctx.rect(x,31,w,88);ctx.rect(x,119,33,26);ctx.rect(605,119,7,26)}
  else ctx.rect(x,31,w,114)
 }
 ctx.clip()
 const colors=night?['#07111e','#304158']:dust?['#633f31','#df9b4f']:snow?['#647684','#d3d9d9']:!clear?['#34414d','#87928e']:twilight?['#524861','#ffa755']:['#477593','#e5d9ae']
 const grad=ctx.createLinearGradient(0,0,0,108);grad.addColorStop(0,colors[0]);grad.addColorStop(1,colors[1])
 rect(270,0,470,147,grad)
 if(clear&&night){
  for(let i=0;i<65;i++)rect(280+i*97%435,i*37%80,1,1,'#ffeec3')
  disk(449,51,12,'#eee6bd');disk(454,48,10,'#182536');disk(481,62,6,'#ba9979')
 }else if(clear)disk(hour<12?356:558,twilight?75:46,13,'#fff1bb')
 for(let i=0;i<70;i++)rect(245+(i*239+t*(dust?16:1))%487,i*31%85,15+i%49,2+i%4,clear?'#f9e1cb14':'#20222c24')
 for(let i=0;i<64;i++){
  const x=280+i*7,y=102-i*43%19
  rect(x,y,9,111-y,night?'#14212c':'#38424c99')
 }
 rect(270,111,460,36,night?'#0e1a24':dust?'#755340':'#384c58')
 for(let i=0;i<240;i++)rect(277+(i*97+t*5)%445,112+i*19%33,i%10+1,1,night?'#839fac22':'#cacece42')
 const iron=night?'#080e15':'#202932'
 for(const x of [325,404,437,620,669,696]){
  const y=81+x%19
  rect(x,y,25,111-y,iron);rect(x+7,y-18,6,19,iron);rect(x+6,y-18,8,2,'#101820')
  rect(x+1,y+1,22,1,'#79949c55')
  rect(x+8,y-15,2,13,'#ae8f7555')
  for(let j=0;j<5;j++)rect(x+j*5,y+4,3,5,'#61727a88')
  for(let j=0;j<5;j++)rect(x+j*5,y+12,3,3,'#00000077')
  if(snow)rect(x,y,25,2,'#c9cfd1')
  if(night||twilight||!clear)for(let i=0;i<4;i++){
   rect(x+3+5*i,y+4,3,4,i%2?'#eaa548':'#946736')
   rect(x+3+5*i+Math.sin(t+i)*2,115+i*5,4,2,'#d799404d')
  }
 }
 for(const x of [468,671]){
  rect(x,69,4,42,iron);rect(x-4,68,12,7,iron)
  for(let i=0;i<38;i++){rect(x-i,69-i*.74,2,3,iron);rect(x-i,62-i*.55,1,1,iron)}
  rect(x-36,44,1,30,iron);rect(x-38,73,5,4,iron)
 }
 const ship=268+(t*3+206)%465
 rect(270,108,460,3,'#0b1117');rect(270,110,460,1,'#8c8b7977')
 rect(ship,120,48,5,iron);rect(ship+9,113,15,8,iron);rect(ship+16,105,2,12,iron);rect(ship+18,115,3,2,'#f9bd68')
 if(dust)rect(270,0,470,147,'#bd77397c')
 for(let i=0;i<170;i++){
  const y=(i*41+t*(snow?12+i%16:130+i%11*18))%162-12,x=280+i*83%440-y*.09
  if(rain)rect(x,y,1,3+i%7,'#c6edff49')
  if(snow)rect(x+Math.sin(t+i)*4,y,2,2,'#f4f8ffb0')
  if(dust)rect(280+(i*31+t*155)%440,i*53%146,4+i%11,1,'#fed59766')
 }
 ctx.restore()
}
function instruments(){
 const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const ink=(text,x,y,size,c)=>{ctx.font=size+'px OrsaGrid,monospace';ctx.textAlign='center';ctx.fillStyle=c;ctx.fillText(text,x,y)}
 const dark='#181912',gold='#cb9e56',paper='#ead6a6'
 ctx.save()
 // Brass carriage clock between the lamp and personnel portraits.
 box(323,213,52,10,'#130d09aa');box(339,170,18,8,gold);box(341,172,14,5,dark)
 box(325,177,46,40,'#56331b');box(327,178,42,35,gold);box(329,180,38,31,dark)
 box(323,214,50,4,'#a8793e');box(325,214,46,1,paper)
 ink(world?.time||'--:--',348,198,12,paper);ink('LOCAL',348,207,7,gold)
 // Calendar and outdoor thermometer.
 box(785,6,62,68,'#0d0908aa');box(783,4,61,66,'#c1a779');box(785,6,57,61,paper)
 box(785,6,57,14,'#843d27');box(812,3,4,5,gold)
 const date=world?dateLabel(world.date).split(' '):['--','---','----']
 ink(date[1]+' '+date[2],813,16,10,paper);ink(date[0],813,46,26,dark);ink(world?.season.toUpperCase()||'SEASON',813,61,9,'#64391f')
 box(727,9,25,67,'#55341f');box(729,11,21,63,gold);box(731,13,17,59,dark)
 box(738,17,3,38,paper);const h=world?Math.min(37,Math.max(1,(world.temp+45)*.42)):0
 box(738,55-h,3,h,'#d54c31');box(737,53,5,5,'#da5231')
 for(let i=0;i<8;i++)box(733,18+i*5,3,1,gold)
 ink(world?world.temp+'°':'--',739,68,8,paper)
 ctx.restore()
}
function glint(t){
 if(t<glintAt)return
 const u=(t-glintAt)/2.6
 if(u>1){glintAt=t+23+Math.random()*48;return}
 if(!lit)return
 ctx.save()
 ctx.translate(691,289);ctx.rotate(.216)
 const x=u*103
 const g=ctx.createLinearGradient(x-16,0,x+16,0)
 g.addColorStop(0,'#ffe2ae00');g.addColorStop(.5,'#ffe2ae');g.addColorStop(1,'#ffe2ae00')
 ctx.globalAlpha=.83*Math.sin(u*Math.PI)**2
 ctx.fillStyle=g;ctx.fillRect(0,-1,104,1.8)
 ctx.restore()
}
// Lift the top sheet along a diagonal hinge. Its projection stays fixed at the fold.
function lift(x,y,edge,side,h){
 if(h<.15||!dim.width)return
 const src=lit?$('#day'):dim
 const det=edge[0]*side[1]-side[0]*edge[1]
 const a=h*(side[1]-edge[1])/det,b=h*(edge[0]-side[0])/det
 function corner(){
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(...edge);ctx.lineTo(...side);ctx.closePath()
 }
 ctx.save();ctx.translate(x,y);corner()
 ctx.fillStyle='rgba(7,4,3,'+Math.min(.86,h*.24)+')';ctx.fill()
 ctx.transform(1,a,0,1+b,0,-h)
 corner();ctx.clip()
 ctx.drawImage(src,-x,-y,900,507)
 ctx.fillStyle='rgba(255,206,126,'+(h*(lit ? .016 : .003))+')';ctx.fill()
 ctx.restore()
}
function wind(t){
 const u=t-gustAt
 if(u<0)return
 if(u>4){gustAt=t+13+Math.random()*22;return}
 const rise=v=>v<0||v>3?0:Math.sin(v*Math.PI/3)**2*(.8+.2*Math.sin(v*6))
 lift(49,484,[66,-14],[-9,-44],5*rise(u))
 lift(678,452,[-74,3],[-10,-48],4*rise(u-.72))
}
let timer,elapsed=0,last=0
function draw(){
 const now=performance.now();elapsed+=Math.min(80,now-last);last=now
 const t=elapsed/1000
 ctx.clearRect(0,0,900,507)
 scene(t);instruments();glint(t);if(!world||+world.time.slice(0,2)>=20||+world.time.slice(0,2)<5)wind(t)
 if(!lit)return
 const glow=ctx.createRadialGradient(278,160,3,278,160,85)
 glow.addColorStop(0,'rgba(255,202,89,'+(.067+.016*Math.sin(11*t)+.012*Math.sin(17*t))+')')
 glow.addColorStop(1,'#ff810000');ctx.fillStyle=glow;ctx.fillRect(164,35,236,236)
 for(let i=0;i<3;i++){
  const x=282+Math.sin(t*(1.5+i*.34)+i)*54+Math.cos(t*4+i)*14|0
  const y=115+Math.sin(t*2.2+i*3)*42+Math.sin(t*.79+i)*35|0
  ctx.fillStyle='#382016';ctx.fillRect(x,y,2,2)
  ctx.fillStyle='#fff0b8cc';ctx.fillRect(x-1,y-1,Math.sin(t*26+i)>0?4:1,1)
 }
}
let showing=false
function animate(){
 clearInterval(timer)
 ctx.clearRect(0,0,900,507)
 sound();if(showing&&!document.hidden){draw();sync()}
 if(showing&&!motion.matches&&!document.hidden)timer=setInterval(draw,50)
}
new IntersectionObserver(([e])=>{showing=e.isIntersecting;animate()}).observe(room)
motion.addEventListener('change',animate);document.addEventListener('visibilitychange',animate)
window.addEventListener('message',e=>{if(e.source===top&&e.origin===location.origin&&e.data?.watchStatus)$('#hint').textContent=e.data.watchStatus})
})()
