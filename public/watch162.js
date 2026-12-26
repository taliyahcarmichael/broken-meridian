(()=>{
const $=s=>document.querySelector(s),svg=$('#objects'),room=$('#room')
let lit=false
const items=[
 ['archives','Archives',81,75,'6,3 129,3 133,36 162,36 162,101 6,101'],
 ['handouts','Handouts',555,168,'539,181 569,181 572,208 586,215 558,246 523,236 523,213 537,207'],
 ['honours','Honoured Dead',614,203,'600,215 656,215 654,261 615,266 568,256 577,231'],
 ['clock','Mantel clock',356,131,'321,162 355,138 390,161 390,244 321,244'],
 ['therm','Thermometer',747,99,'739,4 771,4 771,88 739,88'],
 ['calendar','Calendar',664,113,'614,140 640,125 698,127 713,160 713,213 615,213'],
 ['paper','Meridian Gazette',112,361,'4,317 210,281 238,371 205,465 37,494'],
 ['terminal','Field Terminal',132,181,'16,134 209,120 247,197 246,257 39,279 18,208'],
 ['chart','Chart Room',445,384,'245,343 262,265 642,264 700,470 253,491 202,478'],
 ['combat','Exploration & Combat',784,355,'681,282 865,328 881,426 821,429 796,467 719,469 704,379 753,368 747,337 680,315'],
 ['kit','Inventory',793,186,'714,160 732,103 755,87 860,96 884,175 870,271 709,272'],
 ['office','Personal Files',449,223,'387,197 447,186 514,198 501,260 397,261'],
 ['lamp','Lamp',284,112,'252,53 271,21 298,22 313,65 334,183 326,237 248,242 230,172 237,85'],
 ['diary','Player journal',211,339,'157,356 235,341 270,435 187,460'],
 ['garage','Garage',485,378,'416,419 479,384 551,418 538,454 451,455']
]
function send(action){
 const controls=$('#deskActions')
 if(action==='combat'){if(!controls.open)controls.showModal();return}
 if(action==='open-field')action='combat'
 if(controls.open)controls.close()
 if(action==='garage')return openMotorPool({world,send,seat,conditions:()=>world})
 if(action==='diary')return fieldJournal()
function fieldJournal(){
 if(document.getElementById('logbook'))return
 const d=document.createElement('dialog')
 d.id='logbook';d.setAttribute('aria-label','Field journal')
 d.innerHTML=`<style>
@font-face{font-family:handBM;src:url(/caveat.woff)}
#logbook{position:fixed;inset:0;margin:auto;padding:0;border:0;width:min(97vw,114dvh,1180px);height:auto;aspect-ratio:400/330;max-width:none;max-height:none;background:transparent center/100% 100% no-repeat;image-rendering:pixelated;container-type:inline-size;filter:drop-shadow(5px 12px 18px #080503ce);overflow:hidden}
#logbook::backdrop{background:#090804ae;backdrop-filter:blur(3px)}
#logbook *{box-sizing:border-box}
#logbook [hidden]{display:none!important}
#logbook :is(aside,main,footer){display:contents}
#logbook button,#logbook select{position:absolute;font:1.85cqw OrsaGrid,monospace;cursor:pointer;border:0;border-radius:0;padding:0;color:#f1d298;background:transparent;text-transform:uppercase;box-shadow:none;letter-spacing:0}
#logbook button:hover,#logbook button:focus-visible{background:#ffce7229;color:#fff2b4;outline:1px solid #ffda8c}
#logbook button:active{translate:0 .4cqw}
#logbook button:disabled{opacity:.48;cursor:default;outline:none}
#logbook aside b{position:absolute;left:6%;top:20%;width:14%;text-align:center;font:1.7cqw OrsaGrid;color:#eab970}
#logbook #dialJ{left:7.5%;top:30.5cqw;width:10.7cqw;height:10.7cqw;border-radius:50%;background:radial-gradient(circle,#42392a 35%,#191611 39% 50%,transparent 52%),repeating-conic-gradient(#18150e 0deg 6deg,#6b5840 6deg 10deg);box-shadow:0 0 0 .5cqw #16140f,0 0 0 .75cqw #9c7846,0 1.2cqw 1cqw #110d08;transition:transform .2s}
#dialJ:before{content:'';position:absolute;left:46%;top:9%;width:8%;height:35%;background:#ffda89}
#logbook select{left:4%;top:44.5cqw;width:18%;height:3.5cqw;color:#ffce71;text-shadow:0 0 .5cqw #fd9734;background:#191d11;text-align:center;appearance:none}
#logbook :is(#addJ,#idxJ,#prevJ,#nextJ){width:8.5%;height:5.5cqw;left:3.75%;top:50.25cqw}
#logbook :is(#idxJ,#nextJ){left:13.25%}
#logbook :is(#prevJ,#nextJ){top:57cqw}
#logbook :is(#starJ,#endJ,#saveJ,#soundJ,#undoJ){background:#35281b;border:.45cqw outset #825e38;box-shadow:.35cqw .55cqw #190f0a;padding:.65cqw}
#logbook #starJ{right:2%;top:19%;writing-mode:vertical-rl;background:#882f1b;height:19%;width:6%;text-align:center}
#logbook #starJ[aria-pressed=true]{background:#bc5629}
#logbook #endJ{right:2%;top:8%}
#logbook #soundJ{left:5%;top:64cqw}
#logbook #saveJ{left:13%;top:64cqw}
#logbook #undoJ{left:85%;top:72.5cqw}
#logbook section{position:absolute;left:31.5%;top:9cqw;width:56%;height:58cqw;display:flex;flex-direction:column;color:#412b18;min-height:0}
#logbook .meta{display:flex;justify-content:space-between;font:1.65cqw OrsaGrid;height:2.5cqw;flex:none;overflow:hidden;text-transform:uppercase;color:#795032}
#logbook input,#logbook textarea{display:block;border:0;outline:none;color:#32271e;background:none;resize:none;width:100%;padding:0;box-shadow:none;text-transform:none;font:bold 3.6cqw/4cqw handBM,cursive;user-select:text}
#logbook input{height:5.5cqw;flex:none}
#logbook :is(input,textarea)::placeholder{color:#73533899}
#logbook .sheet{position:relative;flex:1;min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:#967751 transparent}
#logbook textarea{font:3.12cqw/3.5cqw handBM,cursive;overflow:hidden;min-height:62cqw}
#logbook canvas{position:absolute;top:0;left:0;width:100%;height:62cqw;pointer-events:none;touch-action:none;cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='30'%3E%3Cpath fill='%23b95031' stroke='%23332418' d='M1 29L4 20 22 2 28 8 10 26Z'/%3E%3Cpath fill='%23edca88' d='M2 28L5 21 9 25Z'/%3E%3C/svg%3E") 1 29,crosshair}
#logbook footer :is(#penJ,#writeJ,#eraseJ){font-size:0;left:32%;width:41%;height:3.5cqw;top:70.5cqw}
#logbook footer #penJ{top:74cqw}
#logbook footer #eraseJ{left:75%;width:8%;top:71.5cqw;height:5cqw}
#logbook footer button[aria-pressed=true]{outline:1px solid #ffcf79;background-color:#ffbf5329}
#logbook #soundJ[aria-pressed=false]{text-decoration:line-through}
#logbook output{font:1.55cqw OrsaGrid;color:#693619;overflow-wrap:anywhere;padding-top:.6cqw}
#logbook #listJ{overflow:auto;height:100%}
#logbook #listJ button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #63462255;color:#402a19;box-shadow:none;background:none;text-transform:none;font:3cqw handBM,cursive;overflow-wrap:anywhere}
#logbook #listJ button:hover{background:#82522325}

</style><aside><b>FIELD LOG</b><button id="dialJ" aria-label="Next journal" title="Turn to switch journals"></button><select aria-label="Journal"></select><button id="addJ">+ Add</button><button id="idxJ">Index</button><button id="prevJ">Back</button><button id="nextJ">Next</button><button id="starJ">Bookmark</button><button id="saveJ">Save</button><button id="endJ">Stow</button></aside>
<main><section><div class="meta"><span id="dateJ"></span><span id="numJ"></span></div><input maxlength="80" aria-label="Entry title" placeholder="Untitled"><div class="sheet"><textarea aria-label="Journal notes" maxlength="4000" placeholder="Write here…" spellcheck="false"></textarea><canvas width="1000" height="1000" aria-label="Sketch"></canvas></div><div id="listJ" hidden></div><output role="status"></output></section><footer><button id="writeJ">Write</button><button id="penJ">Pencil</button><button id="eraseJ">Eraser</button><button id="undoJ">Undo</button><button id="soundJ">SFX</button></footer></main>`
 function folio(c){
 c.width=400;c.height=330
 const p=c.getContext('2d'),r=(x,y,w,h,a)=>{p.fillStyle='#'+a;p.fillRect(x,y,w,h)}
 let s=378
 const rnd=n=>Math.floor(((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)*n)
 function plate(x,y,w,h,a,b,t){
 r(x+2,y+3,w,h,'160e09');r(x,y,w,h,'21150e');r(x+1,y+1,w-2,h-2,b);r(x+2,y+2,w-4,h-5,t);r(x+3,y+4,w-6,h-9,a)
 }
 function bolt(x,y){r(x-3,y-2,7,6,'140e09');r(x-2,y-3,5,6,'ab804c');r(x-2,y-1,5,4,'604327');r(x-2,y-1,5,1,'251911')}
 plate(19,11,369,310,'69361e','3c1f12','a66032')
 for(let i=27;i<380;i+=5)for(let y of [17,314])r(i,y,3,1,'be8750')
 for(let i=21;i<314;i+=5)for(let x of [25,381])r(x,i,1,3,'bd814a')
 for(let x of [29,376])for(let y of [22,311])bolt(x,y)
 for(let i=0;i<2;i++)plate(106+i*2,28-i*2,255,262,'b89964','674329','ebcd94')
 r(113,23,251,259,'e1c48e')
 for(let i=0;i<850;i++){
 let x=rnd(251),y=rnd(259),edge=Math.min(x,y,250-x,258-y)
 if(edge<rnd(19))r(113+x,23+y,1+rnd(4),1+rnd(3),'86512a30')
 }
 for(let y=69;y<269;y+=14)r(126,y,224,1,'785c3c36')
 r(126,54,224,1,'78492996')
 for(let x=137;x<360;x+=39){
 r(x-3,30,7,4,'614126');r(x-2,9,4,23,'271a11');r(x-1,10,2,21,'bc9054');r(x-1,16,2,6,'fce1a2')
 }
 for(let x of [7,81]){plate(x+7,6,7,47,'4e4331','2f2418','918060');for(let j=0;j<9;j++)r(x+7,9+j*3,7,1,'191510')}
 plate(3,42,97,242,'332e24','14120e','836443')
 plate(8,47,87,231,'39392c','141511','625b40')
 for(let x of [14,89])for(let y of [53,271])bolt(x,y)
 plate(22,51,59,31,'1c1b13','14120d','756045')
 for(let x=26;x<78;x+=3)r(x,57,1,x%2?4:7,'c49452')
 r(57,55,2,10,'ec6536')
 for(let y=88;y<111;y+=4)r(23,y,57,2,'161611')
 for(let i=0;i<36;i++){let a=i*Math.PI/18;r(Math.round(51+26*Math.sin(a)),Math.round(143+26*Math.cos(a)),2,2,'bb945e')}
 for(let j=0;j<4;j++)plate(15+j%2*38,201+Math.floor(j/2)*27,34,22,'33291d','100f0b','856749')
 plate(12,174,79,22,'1c2115','12110c','846540')
 for(let y of [104,273]){plate(0,y,103,16,'804526','402214','ad6437');for(let x=4;x<100;x+=5)r(x,y+5,3,1,'d79451')}
 plate(109,277,262,41,'713d24','351c0f','ae683a')
 for(let x=118;x<366;x+=5)r(x,312,3,1,'cf9356')
 for(let j=0;j<2;j++){
 let y=285+j*14
 r(140,y+2,147,7,'30190f');r(143,y,142,7,j?'8b2414':'191917');r(145,y+1,137,2,j?'e25b2b':'5f5b49');r(272,y,8,7,'bf9253');r(281,y,7,7,j?'cb9671':'392812')
 for(let i=0;i<10;i++)r(133+i,y+3-Math.floor(i/3),1,1+2*Math.floor(i/3),i<4?'241a10':'e4b875')
 }
 for(let x of [169,251])plate(x,279,10,30,'522d1b','291609','95512a')
 plate(302,288,27,15,'b58969','653722','e2b88c');r(317,291,10,8,'753323')
 for(let i=0;i<3500;i++){let x=rnd(380),y=rnd(303)+13;if(x>110&&x<364&&y<277||x<22&&(y<44||y>289))continue;r(x,y,rnd(4)+1,1,rnd(2)?'efb46b27':'08040239')}
 const im=p.getImageData(0,0,400,330),v=im.data
 for(let i=0;i<v.length;i+=4){let x=i/4%400,y=i/1600|0,k=(rnd(15)-7)+(Math.sin(x*.15+y*.05)+Math.sin(y*.18)) *3
 if(x>112&&x<364&&y>22&&y<277)k-=Math.max(0,15-Math.min(x-113,364-x,y-23,277-y))*2
 for(let z=0;z<3;z++)v[i+z]+=k}
 p.putImageData(im,0,0)
}

 const backing=document.createElement('canvas');folio(backing);d.style.backgroundImage='url('+backing.toDataURL()+')'
 document.body.append(d);d.showModal()
 const el=s=>d.querySelector(s),btn=k=>el('#'+k+'J'),menu=el('select'),title=el('input'),note=el('textarea'),sheet=el('.sheet'),canvas=el('canvas'),g=canvas.getContext('2d'),status=el('output'),list=btn('list')
 let books=[],book,pages=[],page,pos=-1,dirty=false,busy=false,mode='write',stroke,timer,fx=true,ac,last=0
 function noise(turn=false){
  if(!fx||!window.AudioContext||(!turn&&performance.now()-last<70))return
  last=performance.now();ac??=new AudioContext();ac.resume()
  const n=ac.createBuffer(1,Math.floor(ac.sampleRate*(turn?.28:.09)),ac.sampleRate),v=n.getChannelData(0)
  for(let i=0;i<v.length;i++)v[i]=(Math.random()-.5)*Math.sin(Math.PI*i/v.length)*(turn?.18:.09)
  const a=ac.createBufferSource(),f=ac.createBiquadFilter();a.buffer=n;f.type='bandpass';f.frequency.value=(turn?850:3700)+Math.random()*700;a.connect(f).connect(ac.destination);a.start()
 }
 async function api(fields={}){
  const r=await fetch('/api/dispatch',{method:'POST',headers:{Authorization:'Bearer '+seat,'Content-Type':'application/json'},body:JSON.stringify({op:'journal',...fields}),signal:AbortSignal.timeout(12000)})
  const j=await r.json();if(!r.ok)throw Error(j.error||'Journal unavailable');return j
 }
 function controls(){
  btn('star').setAttribute('aria-pressed',!!page?.star)
  const edit=!!book?.edit&&!!page&&list.hidden
  title.readOnly=note.readOnly=!edit
  for(const k of ['write','pen','erase','undo','star','save'])btn(k).disabled=!edit
  btn('add').disabled=!book?.edit;btn('prev').disabled=pos<=0;btn('next').disabled=pos>=pages.length-1
  btn('star').textContent=page?.star?'Marked':'Bookmark'
  btn('dial').style.transform='rotate('+menu.selectedIndex*42+'deg)'
  btn('sound').setAttribute('aria-pressed',fx)
  for(const k of ['write','pen','erase'])btn(k).setAttribute('aria-pressed',mode===k)
  canvas.style.cursor=mode==='erase'?'cell':'';canvas.style.pointerEvents=edit&&mode!=='write'?'auto':'none'
 }
 function draw(l){
  g.globalCompositeOperation=l[0]?'destination-out':'source-over';g.strokeStyle='#393025';g.lineWidth=l[0]?32:3;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(l[1],l[2]);g.lineTo(l[1]+.1,l[2]);for(let i=3;i<l.length;i+=2)g.lineTo(l[i],l[i+1]);g.stroke()
 }
 function paint(){g.clearRect(0,0,1000,1000);page.lines.forEach(draw)}
 function fit(){note.style.height='auto';note.style.height=Math.max(sheet.clientHeight,note.scrollHeight)+'px'}
 function show(p,i){
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el('section').animate([{opacity:.3,transform:'translateY(-1cqw)'},{opacity:1,transform:'none'}],{duration:180})
  page=p;pos=i;mode='write';list.hidden=true;sheet.hidden=title.hidden=false
  title.value=p?.title||'';note.value=p?.note||'';btn('date').textContent=p?[p.stamp,p.author].filter(Boolean).join(' · '):'Empty journal'
  btn('num').textContent=p?'P. '+(i+1):'';status.textContent=book.edit?p?'':'Press + Add to begin':'Read only'
  g.clearRect(0,0,1000,1000);if(p)paint();fit();sheet.scrollTop=0;controls()
 }
 function change(){dirty=true;status.textContent='Unsaved';clearTimeout(timer);timer=setTimeout(()=>run(()=>{}),1200)}
 async function save(){
  if(!dirty)return
  const result=await api({book:book.id,save:page})
  page.rev=result.rev;page.author||=result.author;pages[pos]={...page,lines:undefined,note:undefined};dirty=false;status.textContent='Saved'
 }
 async function run(action){
  if(busy||stroke)return
  busy=true;clearTimeout(timer)
  const focus=document.activeElement;d.querySelectorAll('button,input,textarea,select,canvas').forEach(x=>x.inert=true)
  try{await save();await action()}catch(e){status.textContent=e.message;menu.value=book?.id||''}
  finally{busy=false;d.querySelectorAll('button,input,textarea,select,canvas').forEach(x=>x.inert=false);if(d.open&&d.contains(focus))focus.focus({preventScroll:true});controls()}
 }
 async function loadBook(b){
  const {pages:rows}=await api({book:b.id}),i=rows.length-1,p=i<0?null:await api({book:b.id,page:rows[i].page})
  book=b;pages=rows;menu.value=b.id;show(p,i)
 }
 async function go(i){if(pages[i]){const p=await api({book:book.id,page:pages[i].page});show(p,i);noise(true)}}
 menu.onchange=()=>run(()=>loadBook(books[menu.selectedIndex]))
 btn('dial').onclick=()=>run(()=>loadBook(books[(menu.selectedIndex+1)%books.length]))
 btn('add').onclick=()=>run(()=>{show({page:crypto.randomUUID(),rev:0,title:'',note:'',lines:[],star:false,stamp:[world?.date,world?.time].filter(Boolean).join(' ')},pages.length);noise(true);setTimeout(()=>title.focus(),0)})
 btn('prev').onclick=()=>run(()=>go(pos-1));btn('next').onclick=()=>run(()=>go(pos+1))
 btn('idx').onclick=()=>run(async()=>{
  if(!book)return
  if(!list.hidden)return loadBook(book)
  pages=(await api({book:book.id})).pages
  list.hidden=false;sheet.hidden=title.hidden=true;list.textContent=pages.length?'':'No entries yet'
  btn('date').textContent='Index';btn('num').textContent='';status.textContent=''
  pages.forEach((p,i)=>{const b=document.createElement('button');b.textContent=(p.star?'★ ':'')+(i+1)+'   '+p.stamp+'   '+(p.title||'Untitled')+'   '+(p.author||'');b.onclick=()=>run(()=>go(i));list.append(b)})
 })
 btn('star').onclick=()=>{page.star=!page.star;controls();change()}
 btn('save').onclick=()=>{if(page&&!page.rev)dirty=true;run(()=>{})}
 btn('end').onclick=()=>run(()=>d.close())
 d.oncancel=e=>{e.preventDefault();btn('end').click()}
 d.onclose=()=>{ac?.close();observer.disconnect();d.remove()}
 d.onkeydown=e=>e.stopPropagation();d.oncontextmenu=e=>e.preventDefault()
 btn('sound').onclick=()=>{fx=!fx;controls();noise()}
 for(const k of ['write','pen','erase'])btn(k).onclick=()=>{mode=k;controls();if(k==='write')note.focus();else sheet.scrollTop=0}
 btn('undo').onclick=()=>{if(page.lines.length){page.lines.pop();paint();change()}}
 title.oninput=note.oninput=()=>{page.title=title.value;page.note=note.value;fit();noise();change()}
 function point(e){
  const r=canvas.getBoundingClientRect(),coord=x=>Math.max(0,Math.min(1000,Math.round(x*1000)))
  stroke.push(coord((e.clientX-r.left)/r.width),coord((e.clientY-r.top)/r.height));draw(stroke.slice(0,1).concat(stroke.slice(stroke.length>3?-4:-2)));noise()
 }
 canvas.onpointerdown=e=>{if(stroke||e.button!==0)return;canvas.setPointerCapture(e.pointerId);stroke=[Number(mode==='erase')];point(e)}
 canvas.onpointermove=e=>{if(stroke&&canvas.hasPointerCapture(e.pointerId))point(e)}
 canvas.onlostpointercapture=()=>{if(stroke){page.lines.push(stroke);stroke=null;change()}}
 const observer=new ResizeObserver(fit);observer.observe(sheet)
 for(const k of ['write','pen','erase'])btn(k).title=btn(k).textContent
 btn('dial').onwheel=e=>{e.preventDefault();if(books.length)run(()=>loadBook(books[(menu.selectedIndex+Math.sign(e.deltaY)+books.length)%books.length]))}
 controls();status.textContent='Opening…'
 run(async()=>{books=(await api()).books;books.forEach(b=>menu.add(new Option(b.name,b.id)));await loadBook(books.find(b=>b.edit&&b.id!=='crew')||books[0])})
}

 if(action==='honours')return honours()
 if(['clock','therm','calendar'].includes(action))return inspect(action)
 if(action==='road')return road()
 if(action==='lamp'){lit=!lit;lighting();instruments();return}
 window.top.postMessage({watch162:action},location.origin)
}
for(const [id,label,x,y,points] of items){
 const w=label.length*7.5+19
 svg.insertAdjacentHTML('beforeend','<polygon role="button" tabindex="0" aria-label="'+label+'" data-go="'+id+'" points="'+points+'"/><g><rect x="'+(x-w/2)+'" y="'+(y-12)+'" width="'+w+'" height="24"/><text x="'+x+'" y="'+(y+4)+'">'+label.toUpperCase()+'</text></g>')
 const btn=document.createElement('button');btn.textContent=label;btn.dataset.go=id;$('nav').append(btn)
}
let lastJingle=-1000
function jingle(){
 if(!enabled||!audio||performance.now()-lastJingle<750)return
 lastJingle=performance.now()
 for(const [delay,freq] of [[0,2450],[.032,3760],[.083,1920],[.102,2840],[.16,3450]]){
  const osc=audio.createOscillator(),env=audio.createGain(),at=audio.currentTime+delay
  osc.frequency.value=freq
  env.gain.setValueAtTime(.018,at);env.gain.exponentialRampToValueAtTime(.0001,at+.115)
  osc.connect(env).connect(audio.destination);osc.start(at);osc.stop(at+.12)
 }
}
const keys=$('polygon[data-go=garage]')
keys.addEventListener('pointerenter',jingle)
keys.addEventListener('focus',jingle)
const stageNames={theatre:'Theatre of Mind',arrival:'Last Service Workshop','highway-stop':'Mile 47'}
const selectStage=$('#campaignStage'),joinStage=$('#joinCampaign')
const manage=document.createElement('button'),editor=document.createElement('dialog')
manage.hidden=true;manage.textContent='Scene manager';selectStage.after(manage)
editor.id='sceneOffice'
editor.setAttribute('aria-label','Scene manager')
editor.innerHTML=`<style>
#sceneOffice{box-sizing:border-box;color:#efe0c4;background:#121b1e;border:1px solid #897455;width:min(850px,96vw);max-width:96vw;max-height:92dvh;overflow:auto;padding:18px;font:15px/1.4 monospace;box-shadow:0 18px 65px #000b}
#sceneOffice::backdrop{background:#05090dd9}
#sitesForm{display:grid;grid-template-columns:1fr 1fr;gap:14px}
#sitesForm section{display:grid;gap:10px;align-content:start;background:#19272b;padding:15px;min-width:0;border-top:2px solid #77a7a7}
#sitesForm b{color:#edc689;letter-spacing:1px}
#sitesForm [hidden]{display:none!important}
#sitesForm label{display:grid;grid-template-columns:88px minmax(0,1fr);align-items:center}
#sitesForm :is(input,select,button){box-sizing:border-box;min-width:0;width:100%;background:#0f191e;color:#f1e5d1;border:1px solid #455a60;padding:9px;font:inherit;accent-color:#d9aa64}
#sitesForm button{background:#273d43;cursor:pointer}
#sitesForm button:hover,#sitesForm button:focus-visible{border-color:#f2cb84}
#sitesForm button:disabled{opacity:.5;cursor:default}
#sitesForm div{display:flex;align-items:center;gap:8px}
#sitesForm div:first-child,#sitesForm output{grid-column:1/-1;justify-content:space-between;overflow-wrap:anywhere}
#sitesForm div button{width:auto;white-space:nowrap}
#sitesForm #removeSite{color:#ffb3a1;background:#402825;border-color:#97574e;overflow-wrap:anywhere}
#sitesForm .primary{background:#d7b274;color:#151a1c;font-weight:bold}
#sitesForm option{padding:6px}
#sitesForm small{color:#9dc9c8;font:14px monospace}
#sitesForm output{color:#fed292;min-height:22px}
@media(max-width:700px){#sitesForm{grid-template-columns:1fr}#sceneOffice{padding:9px}#sitesForm section{padding:10px}}
</style>
<form id="sitesForm"><div><b>FIELD OFFICE / SCENES</b><button type="button" id="closeSite">Close ×</button></div>
<section><b>NEW SCENE</b>
<label>Name<input name="title" maxlength="48" placeholder="Use type and seed"></label>
<label>Location<select name="type"><option>Petrol station</option><option>Farmhouse</option><option>Motel</option><option>Roadside diner</option><option>Warehouse</option><option>Roadside store</option><option>Forest</option><option value="Region">Regional wilderness</option></select></label>
<label id="forestSize" hidden>Map size<select name="mapSize"><option value="256">256 × 256 tiles</option><option value="512" selected>512 × 512 tiles</option><option value="1024">1024 × 1024 tiles</option><option value="2048">2048 × 2048 tiles</option></select></label>
<small id="forestHint" hidden></small>
<label>Seed<div><input name="seed" type="number" min="0" max="4294967295" placeholder="Random"><button type="button" id="rollSeed">Auto seed</button></div></label>
<label>History<select name="history"><option>Abandoned</option><option>Ransacked</option><option>Occupied</option><option>Siege</option></select></label>
<label>Encounter<select name="encounter"><option>Empty</option><option>By history</option><option>Survivors</option><option>Raiders</option><option>Infected</option></select></label>
<label>Supplies<select name="supplies"><option>Scarce</option><option>Standard</option><option>Abundant</option></select></label>
<label>Clutter<div><input type="range" name="clutter" value="70"><small></small></div></label>
<label>Wear<div><input type="range" name="wear" value="40"><small></small></div></label>
<button class="primary">Create scene</button></section><section><b>SAVED SCENES</b><small id="siteCount"></small><select size="6" aria-label="Saved scenes" name="saved"></select>
<button type="button" class="primary" id="joinSaved">Set current and join</button><button type="button" id="activateSite">Set current scene</button><button type="button" id="removeSite">Delete scene</button><small id="deleteHint"></small></section><output role="status"></output></form>`
document.body.append(editor)
const form=$('#sitesForm'),saved=form.elements.saved,notice=form.querySelector('output'),removeSite=$('#removeSite')
let siteList=[],activeSite,armed
function forestSettings(){
 const isForest=form.elements.type.value==='Forest',isRegion=form.elements.type.value==='Region'
 for(const id of ['forestSize','forestHint'])document.getElementById(id).hidden=!(isForest||isRegion)
 const size=form.elements.mapSize;size.options[0].disabled=isRegion
 if(isRegion&&size.value==='256')size.value='512'
 document.getElementById('forestHint').textContent=isRegion?'Connected highway, river crossing, checkpoint, petrol station, farmhouse and trading post. Clutter controls vegetation and furnishings. Place NPCs manually.':'Streamed wilderness · 32 × 32 tile chunks. Ground and trees regenerate from the seed. Clutter controls vegetation density.'
 for(const name of ['history','encounter','supplies','wear']){
  const el=form.elements[name],hidden=isForest||isRegion&&name==='encounter';el.closest('label').hidden=hidden;el.disabled=hidden
 }
}
form.elements.type.onchange=forestSettings;forestSettings()

const randomSeed=()=>crypto.getRandomValues(new Uint32Array(1))[0]
$('#rollSeed').onclick=()=>{form.elements.seed.value=randomSeed();resetDelete();notice.textContent='New seed selected.'}
for(const range of form.querySelectorAll('[type=range]')){
 range.oninput=()=>range.nextElementSibling.textContent=range.value+'%'
 range.oninput()
}
function resetDelete(){
 $('#joinSaved').disabled=!saved.value
 armed=null;removeSite.textContent='Delete scene'
 removeSite.disabled=!saved.value
 $('#activateSite').disabled=!saved.value||saved.value===activeSite
 $('#siteCount').textContent=siteList.length?siteList.length+' saved · Current: '+stageNames[activeSite]:'No generated scenes yet'
 $('#deleteHint').textContent=saved.value===activeSite?'Deleting the current scene first switches the campaign to Last Service Workshop.':''
}
function refreshSites(id){
 saved.replaceChildren(...siteList.map(s=>new Option(s.name+(s.scene===activeSite?' • current':''),s.scene)))
 if(siteList.some(s=>s.scene===id))saved.value=id
 else if(siteList.length)saved.value=siteList[0].scene
 resetDelete()
}
manage.onclick=()=>{notice.textContent='';refreshSites(activeSite);editor.showModal()}
saved.onchange=()=>{notice.textContent='';resetDelete()}
$('#closeSite').onclick=()=>editor.close()
async function updateSite(payload,switchFirst=false){
 if(setting)return
 setting=true;stageRequest++
 notice.textContent='Saving…'
 form.inert=true
 try{
  async function sendChange(payload){
  const response=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+localStorage.getItem('bm.seat.v1'),'Content-Type':'application/json'},body:JSON.stringify({op:'orsa116',action:'campaignScene',...payload})})
  const result=await response.json()
  if(!response.ok)throw Error(result.error||'Save failed')
   return result
  }
  if(switchFirst)await sendChange({scene:'arrival'})
  const result=await sendChange(payload)
  await currentStage()
  refreshSites(result.created||saved.value)
  notice.textContent=result.created?'Saved. Set current when ready.':payload.remove?'Deleted.':'Current scene set. Use Join at the desk.'
 }catch(e){await currentStage();refreshSites(saved.value);notice.textContent=e.message}finally{setting=false;form.inert=false}
}
form.onsubmit=e=>{
 e.preventDefault()
 const opts=Object.fromEntries(new FormData(form))
 const seed=opts.seed===''?randomSeed():Number(opts.seed)
 updateSite({create:{...opts,seed,name:opts.title.trim()||(opts.type==='Region'?'Region':opts.type)+' '+seed,clutter:+opts.clutter,wear:+opts.wear}})
}
$('#activateSite').onclick=()=>updateSite({scene:saved.value})
removeSite.onclick=()=>{
 if(!saved.value||setting)return
 if(armed===saved.value)return updateSite({remove:saved.value},saved.value===activeSite)
 armed=saved.value
 notice.textContent='Delete “'+saved.selectedOptions[0].textContent+'”? Select another scene or close to cancel.'
 removeSite.textContent=armed===activeSite?'Switch to Workshop and delete':'Confirm deletion'
}
let stageRequest=0
async function joinCampaign(scene){
 if(setting)return
 setting=true
 const fromEditor=editor.open
 joinStage.disabled=selectStage.disabled=true
 joinStage.textContent='Opening scene…'
 if(fromEditor)notice.textContent='Opening scene…'
 try{await currentStage(scene,true)}
 finally{setting=false;joinStage.disabled=selectStage.disabled=false}
}
$('#joinSaved').onclick=()=>joinCampaign(saved.value)
async function currentStage(scene,join=false){
 const seq=++stageRequest
 try{
  const response=await fetch('/api/actors',{method:'POST',headers:{Authorization:'Bearer '+localStorage.getItem('bm.seat.v1'),'Content-Type':'application/json'},body:JSON.stringify({op:'orsa116',action:'campaignScene',scene})})
  const data=await response.json()
  if(seq!==stageRequest)return
  if(response.ok){
   manage.hidden=!data.gm;activeSite=data.scene;siteList=data.sites||[]
   for(const opt of [...selectStage.options])if(opt.value.startsWith('gen-'))opt.remove()
   for(const s of siteList){stageNames[s.scene]=s.name;selectStage.add(new Option(s.name,s.scene))}
  }
  if(!response.ok||!stageNames[data.scene])throw Error(data.error||'Scene unavailable')
  selectStage.hidden=!data.gm;selectStage.value=data.scene
  joinStage.textContent='Join '+stageNames[data.scene];joinStage.disabled=false
  if(join){
   if(typeof parent.joinMeridianField!=='function')throw Error('Field loader unavailable. Refresh the full VTT tab.')
   if(editor.open)editor.close()
   $('#deskActions').close()
   await parent.joinMeridianField(data.scene)
  }else if(scene==='theatre'&&data.gm)send('stage-theatre')
 }catch(error){if(seq===stageRequest){joinStage.textContent='Retry · '+error.message
  if(join){
   if(editor.open)notice.textContent=error.message
   else if(!$('#deskActions').open)$('#deskActions').showModal()
  }
  joinStage.title=error.message;joinStage.disabled=false}}
}
let setting=false
selectStage.onchange=async()=>{setting=true;selectStage.disabled=joinStage.disabled=true;await currentStage(selectStage.value);selectStage.disabled=false;setting=false}
joinStage.onclick=()=>joinCampaign()
currentStage()
setInterval(()=>{if(!setting&&!editor.open&&!document.hidden&&document.activeElement!==selectStage)currentStage()},4000)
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
 if($('#motorPool')?.open)return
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
 const day=surface.getContext('2d'),light=dc.getImageData(0,0,width,height)
 const base=dc.getImageData(0,0,width,height),rgb=light.data,nightFrame=dc.createImageData(width,height),d=nightFrame.data
 for(let i=0;i<rgb.length;i+=4){
  const x=(i/4%width)*900/width,y=Math.floor(i/4/width)*507/height
  const distance=((x-278)/207)**2+((y-203)/172)**2
  const pool=1/(1+distance)
  const flame=Math.max(0,1-((x-278)/67)**2-((y-157)/85)**2)
  const rim=Math.max(0,1-((x-532)/350)**2-((y-140)/155)**2)
  const r=rgb[i],g=rgb[i+1],b=rgb[i+2]
  const daylight=(.59+.20*rim)*(1-.95*Math.min(1,flame*2))
  base.data[i]=r*daylight;base.data[i+1]=g*daylight*1.07;base.data[i+2]=b*daylight*1.28
  const ambient=.24+.15*rim
  const lamp=.72*pool+.16*flame
  const cold=(r*.39+g*.45+b*.16)*ambient*(1-.94*Math.min(1,flame*2))
  d[i]=cold*.57;d[i+1]=cold*.72;d[i+2]=cold*.88;d[i+3]=rgb[i+3]
  rgb[i]=d[i]+r*lamp;rgb[i+1]=d[i+1]+g*lamp*.91;rgb[i+2]=d[i+2]+b*lamp*.75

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
 panel.close()
 if($('#journey211'))return
 const f=document.createElement('iframe')
 f.id='journey211';f.title='The Long Road';f.src='/long-road?v=220'
 f.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:100;background:#13140f;border:none'
 document.body.append(f);f.focus()
}
window.addEventListener('message',e=>{
 const f=$('#journey211')
 if(f&&e.source===f.contentWindow&&e.origin===location.origin&&e.data==='close-road'){f.remove();sync();$('#place').focus()}
})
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
 room.classList.toggle('late',night)
 const tint=night?'#081323':dust?'#d68b44':!clear?'#8fa9bd':twilight?'#ffc571':'#ffebc3'
 ctx.save()
 if(!night&&natural.width>300){
  ctx.globalAlpha=(clear?(twilight?.52:.78):snow?.69:.55)*(lit?.53:1)
  ctx.drawImage(natural,0,0,900,507);ctx.globalAlpha=1
  ctx.globalCompositeOperation='screen'
  const spill=ctx.createRadialGradient(490,85,10,490,85,480)
  spill.addColorStop(0,tint);spill.addColorStop(1,'#000')
  ctx.globalAlpha=.095;ctx.fillStyle=spill;ctx.fillRect(0,0,900,507);ctx.globalAlpha=1
  ctx.globalCompositeOperation='source-over'
 }
 ctx.restore()
 view(t,sky,night,twilight,hour)
}
const equipment=$('#equipment')
let instrumentKey=''
const harbour=new Image()
const daylightPort=document.createElement('canvas')
harbour.onload=()=>{
 // Remove the amber window glow and its reflections from the daytime plate.
 daylightPort.width=900;daylightPort.height=300
 const c=daylightPort.getContext('2d')
 c.drawImage(harbour,0,0,900,300)
 const frame=c.getImageData(0,0,900,300),d=frame.data
 for(let i=0;i<d.length;i+=4){
  if(!d[i+3])continue
  const glow=Math.max(0,Math.min(1,(d[i]-d[i+2])/30))
  const l=Math.min(70,d[i+1]*.16+21)
  for(let j=0;j<3;j++)d[i+j]=(d[i+j]*1.55+5)*(1-glow)+(l+4*j)*glow
 }
 c.putImageData(frame,0,0)
 if(showing)draw()
}
harbour.src='/harbour210.webp'
const outside=$('#exterior').getContext('2d')
function view(t,sky,night,twilight,hour){
 const c=outside
 const clear=sky==='Clear',dust=sky==='Dust storm',snow=sky==='Snow',rain=sky==='Rain'
 c.save();c.setTransform(2,0,0,2,-540,0)
 const hues=night?['#040710','#1a2738']:dust?['#392621','#bc7440']:snow?['#455669','#bcc4c6']:!clear?['#253040','#72818b']:twilight?['#392f42','#da874d']:['#2b4b66','#b8caca']
 const g=c.createLinearGradient(0,0,0,119)
 g.addColorStop(0,hues[0]);g.addColorStop(1,hues[1]);c.fillStyle=g;c.fillRect(270,0,450,150)
 function dot(x,y,r,col){
  c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
 }
 if(clear){
  if(night){
   for(let i=0;i<62;i++)dot(279+(i*103)%437,i*31%77,.43,'#f3f0d688')
   dot(540,48,7,'#ddd4b7');dot(543,46,6,'#101b28');dot(565,38,3,'#b58e6a')
  }else{
   const time=hour+Number(world.time.slice(3))/60
   const x=319+23*(time-5),y=83-63*Math.sin(Math.PI*(time-5)/15)
   const glow=c.createRadialGradient(x,y,5,x,y,67)
   glow.addColorStop(0,'#ffe8ad98');glow.addColorStop(1,'#ffc87c00')
   c.fillStyle=glow;c.fillRect(x-67,y-67,134,134);dot(x,y,8,'#ffedbf')
  }
 }
 for(let i=0;i<(clear?8:42);i++){
  const x=202+(i*71+t*(dust?8:1.3))%570,y=i*47%88
  const fog=c.createRadialGradient(x,0,0,x,0,48)
  fog.addColorStop(0,night?'#677e930a':'#b7bab71a');fog.addColorStop(1,'#aaaaaa00')
  c.save();c.translate(0,y);c.scale(1,.21);c.fillStyle=fog;c.fillRect(x-48,-48,96,96);c.restore()
 }
 if(harbour.naturalWidth&&daylightPort.width===900){
  c.save()
  c.drawImage(daylightPort,270,0,450,150)
  if(night||twilight||dust||rain){
   c.globalAlpha=night?1:twilight?.72:.35
   c.drawImage(harbour,270,0,450,150)
  }
  c.restore()
 }
 for(let i=0;i<92;i++){
  c.fillStyle=night?'#839fac1b':'#cacece32';c.fillRect(277+(i*97+t*5)%445,125+i*19%22,i%6+1,.6)
 }
 const ship=244+(t*3+206)%500
 c.fillStyle='#101820';c.fillRect(ship,133,33,3);c.fillRect(ship+6,129,10,5);c.fillRect(ship+9,123,1,8)
 c.fillStyle='#f9bd68';c.fillRect(ship+12,130,2,1)
 c.fillStyle=dust?'#bd773990':snow?'#bcd1df35':rain?'#536d8125':night?'#00000026':'#958e751f'
 c.fillRect(270,0,450,150)
 for(let i=0;i<195;i++){
  const y=(i*41+t*(snow?12+i%16:130+i%11*18))%162-12,x=280+i*83%440-y*.09
  if(rain){c.fillStyle='#c6edff49';c.fillRect(x,y,.6,3+i%7)}
  if(snow)dot(x+Math.sin(t+i)*4,y,1,'#f4f8ffb0')
  if(dust){c.fillStyle='#fed59766';c.fillRect(280+(i*31+t*155)%440,i*53%146,4+i%11,1)}
 }
 c.restore()
}
const detail={clock:[356,186,74],therm:[755,47,88],calendar:[662,169,109]}
const tubeTop=24,tubeBottom=72
function readings(c,data,glow=false){
 const ink=glow?'#92dc99':'#21140e'
 function luminous(){
  if(!glow)return
  c.shadowColor='#67e58a';c.shadowBlur=5
 }
 c.save()
 const [h,m]=data.time.split(':').map(Number)
 c.translate(356,186)
 luminous();c.fillStyle=c.strokeStyle=ink
 if(glow)for(let j=0;j<12;j++){c.rotate(Math.PI/6);c.fillRect(-.35,-18,.7,1.7)}
 for(const [angle,length,width] of [[(h+m/60)*Math.PI/6,11,1.45],[m*Math.PI/30,16,.85]]){
  c.save();c.rotate(angle);c.lineWidth=width
  c.beginPath();c.moveTo(0,3);c.lineTo(0,-length);c.stroke()
  c.beginPath();c.ellipse(0,-length*.72,width,2,0,0,7);c.fill();c.restore()
 }
 c.beginPath();c.arc(0,0,1.45,0,7);c.fill()
 c.restore()
 c.save()
 const level=Math.max(0,Math.min(1,(data.temp+50)/110))*(tubeBottom-tubeTop)
 c.fillStyle='#ab3016';c.fillRect(754.55,tubeBottom-level,1.65,level)
 c.fillStyle='#ed8659';c.fillRect(755,tubeBottom-level,.36,level)
 c.translate(661.4,169);c.rotate(.043)
 luminous();c.fillStyle=glow?ink:'#372013';c.textAlign='center';c.textBaseline='middle'
 const [day,month,year]=dateLabel(data.date).split(' ')
 for(const [v,y,size] of [[month,-24,8],[day,1,23],[year,25,8]]){
  c.font='bold '+size+'px Georgia,serif';c.fillText(v,0,y)
 }
 c.restore()
}
function instruments(){
 const key=[lit,world?.date,world?.time,world?.temp].join()
 if(key===instrumentKey)return
 instrumentKey=key
 const c=equipment.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,900,507)
 if(!world)return
 const hour=+world.time.slice(0,2)
 c.globalAlpha=hour<5||hour>=20?lit?.91:.65:1
 readings(c,world,!lit&&(hour<5||hour>=20))
}
async function changeWorld(next,rev){
 const run=async body=>{
  const res=await fetch('/api/journey',{method:body?'PUT':'GET',headers:{Authorization:'Bearer '+seat,'Content-Type':'application/json'},body,cache:'no-store',signal:AbortSignal.timeout(10000)})
  if(res.status===409)throw Error('Campaign changed. Reopen the instrument to refresh.')
  if(!res.ok)throw Error('Save failed. Check your GM sign-in.')
  return res.json()
 }
 const data=await run()
 if(data.rev!==rev)throw Error('Campaign changed. Reopen the instrument to refresh.')
 const t=data.trips.at(-1)
 if(!t){
  data.conditions=next
 }else{
 const day=t.day+Math.round((Date.parse(next.date)-Date.parse(t.date))/86400000)
 if(day<1)throw Error('That date precedes campaign day one.')
 Object.assign(t,{day,sky:next.weather,season:next.season,date:next.date,clock:next.time,phase:(Math.floor(+next.time.slice(0,2)/6)+3)%4,temp:next.temp})
 t.history.push({event:'Desk adjustment',km:t.stops[t.progress].km,stop:t.progress,date:t.date,clock:t.clock,sky:t.sky,temp:t.temp,fuel:t.fuel,water:t.water,food:t.food})
 }
 await run(JSON.stringify(data))
 localStorage.setItem('road.changed',String(Date.now()));window.dispatchEvent(new Event('meridian-clock'))
 await sync()
}
async function inspect(id){
 if(state.rev===undefined||offline){
  open('Campaign conditions')
  node('p','Loading campaign…')
  try{
   state=await request();world=state.conditions;offline=false
   if(!panel.open)return
  }catch{
   open('Campaign unavailable')
   button('Retry',()=>inspect(id))
   return
  }
 }
 const clock=id==='clock',temp=id==='therm',key=clock?'time':temp?'temp':'date'
 open(clock?'Mantel clock':temp?'Wall thermometer':'Perpetual calendar')
 const rev=state.rev,edit=state.gm&&!offline
 const next={date:'0218-10-18',day:1,time:'06:00',weather:'Clear',temp:12,season:'Autumn',...world}
 const [x,y,size]=detail[id]
 const face=node('canvas','');face.width=face.height=540
 face.style.cssText='display:block;position:relative;pointer-events:auto;height:auto;max-width:100%;width:258px;margin:12px auto;border:2px solid #594936;touch-action:none'
 const c=face.getContext('2d')
 const label=node('strong','')
 const render=()=>{
  const k=540/size;c.setTransform(k,0,0,k,270-x*k,270-y*k)
  c.drawImage(outside.canvas,270,0,450,150)
  c.drawImage(image,0,0,900,507)
  if(world||edit)readings(c,next)
  label.textContent=!world&&!edit?'Campaign time not set':clock?next.time:temp?next.temp+' °C  /  '+next.weather:dateLabel(next.date)
 }
 render()
 if(edit){
  const input=node('input','',node('label',clock?'Drag around the dial to set minutes or enter a time':temp?'Drag the column or enter °C':'Turn a day or enter a date'))
  input.type=clock?'time':temp?'number':'date';input.required=true
  if(temp){input.min=-50;input.max=60}
  if(key==='date'){input.min='0001-01-01';input.max='9999-12-31'}
  input.value=next[key]
  input.oninput=()=>{if(input.validity.valid){next[key]=temp?+input.value:input.value;render()}}
  function set(v){input.value=v;input.oninput()}
  const pad=n=>String(n).padStart(2,'0')
  function step(n){
   if(clock)set(pad((+next.time.slice(0,2)+n+24)%24)+next.time.slice(2))
   else if(temp)set(Math.min(60,Math.max(-50,next.temp+n)))
   else set(new Date(Date.parse(next.date)+n*86400000).toISOString().slice(0,10))
  }
  const unit=clock?'hour':temp?'°C':'day'
  button('− 1 '+unit,()=>step(-1));button('+ 1 '+unit,()=>step(1))
  if(clock||temp){
   face.style.cursor='grab'
   const move=e=>{
    const r=face.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5
    if(clock)set(next.time.slice(0,3)+pad((60+Math.round(Math.atan2(dx,-dy)*30/Math.PI))%60))
    else set(Math.max(-50,Math.min(60,Math.round((tubeBottom-y-dy*size)*110/(tubeBottom-tubeTop)-50))))
   }
   face.onpointerdown=e=>{face.setPointerCapture(e.pointerId);move(e)}
   face.onpointermove=e=>{if(face.hasPointerCapture(e.pointerId))move(e)}
  }
  if(temp||key==='date'){
   const field=temp?'weather':'season'
   const options=temp?['Clear','Cloudy','Rain','Snow','Dust storm']:['Spring','Summer','Autumn','Winter']
   const select=node('select','',node('label',temp?'Weather':'Season'))
   for(const value of options)select.add(new Option(value,value))
   select.value=next[field];select.onchange=()=>{next[field]=select.value;render()}
  }
  const save=button('Save to campaign',async()=>{
   if(!input.reportValidity())return
   save.disabled=true
   try{await changeWorld({...next},rev);if(save.isConnected)panel.close()}
   catch(e){save.disabled=false;error.textContent=e.message}
  })
  const error=node('small','')
 }
 button('The Long Road',road)
}
function steam(t){
 if(motion.matches)return
 ctx.save()
 ctx.globalCompositeOperation='screen'
 // Each wisp rises from the lip and disperses as it cools.
 for(let strand=0;strand<3;strand++){
  for(let i=0;i<105;i++){
   const a=((i/105+t*.21+strand*.17)%1)
   const phase=a*9-t*1.9+strand*.8
   const x=570+strand*2+(2+8*a)*Math.sin(phase)+a*4*Math.sin(a*18-t*2.7)
   const y=125-61*a
   const w=1+a*6
   ctx.fillStyle='rgba(203,206,199,'+(.047*Math.sin(a*Math.PI)**.6*(1-a)*(.8+.2*Math.cos(phase*2)))+')'
   ctx.fillRect(x-w,y,w*2,1.25)
  }
 }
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
 scene(t)
 if(world?.weather==='Rain'){
  ctx.save()
  for(let i=0;i<22;i++){
   const y=(i*33+t*(5+i%6))%110+31,x=294+i%4*115+(i*23%74)+Math.sin(y*.2+i)
   if(x>549&&y>116||x<319&&y>62)continue
   ctx.fillStyle='#bbd6ec40';ctx.fillRect(x,y,1.2,2.6)
   ctx.fillStyle='#c0deff17';ctx.fillRect(x,y-9,1,9)
  }
  ctx.restore()
 }
 steam(t);instruments();glint(t);if(!world||+world.time.slice(0,2)>=20||+world.time.slice(0,2)<5)wind(t)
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
window.addEventListener('meridian-clock',sync)
})()
