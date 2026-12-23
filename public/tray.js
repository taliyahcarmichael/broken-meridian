// Project each convex die onto its landing face, then tumble it into that pose.
const tray=(()=>{
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0)
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
const unit=a=>a.map(v=>v/Math.hypot(...a))
const mean=a=>[0,1,2].map(i=>a.reduce((t,p)=>t+p[i],0)/a.length)
const cache={}
function mesh(n){
 if(cache[n])return cache[n]
 const vertices=[],faces=[],g=(1+Math.sqrt(5))/2
 for(const x of [-1,1]){
 if(n===8)vertices.push([x,0,0],[0,x,0],[0,0,x])
 for(const y of [-1,1]){
 if(n===12)vertices.push([0,x/g,y*g],[x/g,y*g,0],[y*g,0,x/g])
 for(const z of [-1,1])if(n===6||n===12)vertices.push([x,y,z])
 }}
 if(n===10){
 const c=Math.cos(Math.PI/5)
 for(let i=0;i<10;i++)vertices.push([Math.cos(i*Math.PI/5),Math.sin(i*Math.PI/5),(-1)**i*(1-c)/(1+c)*1.12])
 vertices.push([0,0,1.12],[0,0,-1.12])
 }
 for(let i=0;i<vertices.length;i++)for(let j=i+1;j<vertices.length;j++)for(let k=j+1;k<vertices.length;k++){
 const a=vertices[i],v=unit(cross(sub(vertices[j],a),sub(vertices[k],a)))
 const normal=dot(v,a)>0?v:v.map(x=>-x),d=vertices.map(p=>dot(normal,sub(p,a)))
 if(d.some(x=>x>.0001))continue
 const ids=d.flatMap((x,h)=>Math.abs(x)<.0001?[h]:[])
 if(ids[0]!==i||ids[1]!==j||ids[2]!==k)continue
 const pts=ids.map(h=>vertices[h]),mid=mean(pts),u=unit(sub(a,mid)),w=cross(normal,u)
 const angle=p=>Math.atan2(dot(p,w),dot(p,u))
 faces.push({pts:pts.sort((a,b)=>angle(a)-angle(b)),normal})
 }
 const z=faces[0].normal,x=unit(sub(faces[0].pts[1],faces[0].pts[0])),y=cross(z,x)
 const radius=Math.max(...vertices.map(v=>Math.hypot(...v)))
 return cache[n]=faces.map(f=>f.pts.map(p=>[x,y,z].map(v=>dot(v,p)/radius)))
}
// Grain follows each face through the throw.
const timber=[]
function walnut(seed){
 if(timber[seed])return timber[seed]
 const c=document.createElement('canvas');c.width=c.height=300
 const g=c.getContext('2d')
 g.fillStyle=['#95532d','#814125','#a55d32'][seed%3];g.fillRect(0,0,300,300)
 let state=seed+13
 const rnd=()=>((state=state*16807%2147483647)/2147483647)
 for(let i=0;i<580;i++){
 const y=rnd()*350-25
 g.strokeStyle=rnd()<.55?'#341303':'#ffce81';g.globalAlpha=.04+rnd()*.21;g.lineWidth=.3+rnd()*1.6
 g.beginPath()
 for(let x=0;x<=300;x+=4)g.lineTo(x,y+9*Math.sin(x/62+y/45+seed)+3*Math.cos(x/33+y/16)+rnd()*.9)
 g.stroke()
 }
 return timber[seed]=c
}
function paint(el,sides,value,t,index){
 const ctx=el.getContext('2d'),n=sides===3?6:sides,faces=mesh(n)
 ctx.clearRect(0,0,240,240)
 const spin=(1-t)**2,rx=spin*13+.13,ry=spin*(index%2?-10:10)-.12,rz=(index%3-1)*.14+spin*5
 const rot=(a,b,r)=>[a*Math.cos(r)-b*Math.sin(r),a*Math.sin(r)+b*Math.cos(r)]
 function transform([x,y,z]){
 ;[y,z]=rot(y,z,rx);[z,x]=rot(z,x,ry);[x,y]=rot(x,y,rz)
 return [120+x*108,120+y*108,z*108]
 }
 faces.forEach((f,i)=>{
 const p=f.map(transform),mid=mean(p)
 const normal=unit(cross(sub(p[1],p[0]),sub(p[2],p[0])))
 if(normal[2]<.001)return
 ctx.save()
 ctx.beginPath()
 p.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath()
 const grad=ctx.createLinearGradient(mid[0]-35,mid[1]-58,mid[0]+40,mid[1]+65)
 grad.addColorStop(0,'#ffcd85');grad.addColorStop(.47,'#b16d34');grad.addColorStop(1,'#49200d')
 ctx.lineJoin='round';ctx.lineWidth=n===6?17:8;ctx.strokeStyle='#30160c';ctx.stroke();ctx.lineWidth-=4;ctx.strokeStyle=grad;ctx.stroke()
 ctx.clip()
 const a=unit(sub(p[1],p[0])),b=cross(normal,a)
 ctx.transform(a[0],a[1],b[0],b[1],mid[0],mid[1])
 ctx.drawImage(walnut((index+i)%7),-150,-150)
 ctx.fillStyle='rgba(26,9,2,'+Math.max(0,.68-normal[2]*.59+normal[1]*.29+normal[0]*.18)+')';ctx.fillRect(-150,-150,300,300)
 const light=ctx.createLinearGradient(-30,-70,30,66)
 light.addColorStop(0,'#ffcd834f');light.addColorStop(.5,'#dc8d2300');light.addColorStop(1,'#19090260')
 ctx.fillStyle=light;ctx.fillRect(-150,-150,300,300)
 const num=(value-1+i)%sides+1
 ctx.fillStyle='#ffe5ab';ctx.shadowColor='#220c01';ctx.shadowOffsetY=-2;ctx.shadowBlur=3
 if(n===6&&sides===6){
 const pip=(x,y)=>{ctx.beginPath();ctx.arc(x,y,12,0,7);ctx.fill()}
 if(num%2)pip(0,0)
 for(const m of [-36,36]){
 if(num>=2)pip(m,m)
 if(num>=4)pip(-m,m)
 if(num===6)pip(m,0)
 }
 }else{
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+(n===10?42:54)+'px Georgia'
 ctx.fillText(num,0,1)
 if(num===6||num===9)ctx.fillRect(-13,21,26,2)
 }
 ctx.restore()
 })
}
const throwDice=(plan,cast,resolve,sound,values)=>{
 const d=document.createElement('dialog')
 d.id='diceTray';d.setAttribute('aria-label',plan.title)
 d.innerHTML=`<div class="intop"><span></span></div>
 <div class="mat"><div class="mark">✦　 FIELD TEST　 ✦</div></div>
 <div class="rack"></div><div class="rail"><button class="hand">Gather all</button><span>Drag dice onto the felt and release</span><button class="throw" disabled>Toss</button></div>
 <div class="slip31" role="status"></div><button class="exit">Back</button>`
 document.body.append(d);d.showModal()
 const q=x=>d.querySelector(x),mat=q('.mat'),rack=q('.rack'),slip=q('.slip31'),exit=q('.exit'),hand=q('.hand'),toss=q('.throw')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let stock=[],held=[],active=0,drag,timer,done=false,report='',serial=0
 const prior=Object.entries(values).map(([k,v])=>k+' '+v).join(' · ')
 const log=()=>Object.entries(values).map(([k,v])=>k+' '+v).join('   ·   ')
 function controls(){
 hand.disabled=!stock.length||held.length===stock.length
 toss.disabled=!held.length
 toss.textContent=held.length?'Toss × '+held.length:'Toss'
 for(const item of stock)item.slot.setAttribute('aria-pressed',held.includes(item))
 }
 function load(next){
 if(log()){exit.disabled=true;exit.textContent='In play'}
 q('.intop span').textContent='PO   /   '+next.title
 slip.textContent=(log()||'Select dice individually or gather the full set.')+'\n'+(next.dice[0][2]?'Specialty roll · duplicates rerolled.':'Click to hold, then flick across the tray. Space or Enter also works.')
 rack.replaceChildren()
 stock=next.dice.map(spec=>{
 const [label,n]=spec,slot=document.createElement('button'),id=serial++
 slot.innerHTML='<small></small><canvas width="240" height="240"></canvas>D'+n
 slot.querySelector('small').textContent=label
 const canvas=slot.querySelector('canvas')
 rack.append(slot);paint(canvas,n,n,1,id)
 const item={slot,canvas,spec,id}
 slot.onpointerdown=e=>begin(e,item)
 slot.onclick=e=>{if(e.detail===0&&!drag)toggle(item)}
 return item
 })
 controls()
 }
 function toggle(item){held=held.includes(item)?held.filter(v=>v!==item):held.concat(item);controls()}
 hand.onclick=()=>{held=stock.slice();controls();toss.focus()}
 toss.onclick=()=>{if(held.length&&!drag)launch(held,mat.clientWidth/2,mat.clientHeight-28,0,-1.2)}
 function begin(e,item){
 if(drag||e.button!==0)return
 const group=held.includes(item)?held:[...held,item]
 const el=e.currentTarget
 el.setPointerCapture(e.pointerId)
 drag={x:e.clientX,y:e.clientY,time:e.timeStamp}
 let vx=0,vy=0,moved=false
 const move=f=>{
 if(f.pointerId!==e.pointerId)return
 const dt=Math.max(5,f.timeStamp-drag.time)
 vx=.35*vx+.65*(f.clientX-drag.x)/dt;vy=.35*vy+.65*(f.clientY-drag.y)/dt
 drag={x:f.clientX,y:f.clientY,time:f.timeStamp}
 if(Math.hypot(f.clientX-e.clientX,f.clientY-e.clientY)>5)moved=true
 if(moved)group.forEach(({canvas},i)=>{
 const r=canvas.parentElement.getBoundingClientRect()
 canvas.style.transform='translate('+(f.clientX-r.left-r.width/2+(i-(group.length-1)/2)*24)+'px,'+(f.clientY-r.top-r.height/2-9)+'px) rotate('+(i*13-8)+'deg) scale(1.16)'
 canvas.parentElement.style.zIndex=5+i
 })
 }
 el.onpointermove=move
 el.onlostpointercapture=el.onpointercancel=el.onpointerup=f=>{
 if(f.pointerId!==e.pointerId)return
 el.onpointermove=el.onlostpointercapture=el.onpointerup=el.onpointercancel=null
 group.forEach(v=>{v.canvas.style.transform='';v.slot.style.zIndex=''})
 const r=mat.getBoundingClientRect(),x=f.clientX-r.left,y=f.clientY-r.top
 drag=null
 if(f.type!=='pointerup')return
 if(!moved)return toggle(item)
 if(x>=0&&x<=r.width&&y>=0&&y<=r.height)launch(group,x,y,vx,vy)
 }
 }
 function finish(){clearTimeout(timer);slip.textContent=report;done=true;exit.textContent='Continue ›';exit.focus();exit.scrollIntoView({block:'nearest'})}
 exit.onclick=()=>{if(report&&!done)finish();else d.close()}
 d.oncancel=e=>{if(!done&&Object.keys(values).length){e.preventDefault();if(report)finish()}}
 d.onclose=()=>{clearTimeout(timer);d.remove()}
 function landed(){
 if(--active||stock.length)return
 const result=resolve()
 if(result.dice.length){load(result);return}
 report=(prior?prior+'\n':'')+result.report;exit.disabled=false;exit.textContent='Skip typing'
 q('.rail span').textContent='Roll complete'
 if(reduced)return finish()
 function type(i){
 if(i>=report.length)return finish()
 slip.textContent=report.slice(0,i+1)
 if(i%9===0)sound(i%2?'key1':'key2')
 timer=setTimeout(()=>type(i+1),24)
 }
 type(0)
 }
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
 function launch(items,x,y,vx,vy){
 exit.disabled=true;exit.textContent='In play'
 stock=stock.filter(v=>!items.includes(v));held=[];controls()
 active+=items.length
 const w=mat.clientWidth,h=mat.clientHeight,side=Math.min(100,w/3.55,h/2.6)
 items.forEach(({slot,canvas,spec,id},i)=>{
 const value=cast(spec)
 if(!reduced)sound('wood')
 slot.disabled=true;slot.classList.add('spent')
 const node=document.createElement('div')
 node.className='piece';node.style.width=side+'px'
 const tag=document.createElement('small');node.append(canvas,tag);mat.append(node)
 let dx=clamp(vx,-2,2)*.84+(i-(items.length-1)/2)*.38+(Math.random()-.5)*.35
 let dy=clamp(vy,-2,2)*.84+(Math.random()-.65)*.56
 const r=side*.43
 let px=clamp(x,r,w-r),py=clamp(y,r,h-r-14)
 const place=()=>{node.style.left=px/w*100+'%';node.style.top=py/h*100+'%'}
 place()
 const start=performance.now(),duration=840+Math.random()*240
 let last=start,target
 function animate(now){
 const t=reduced?1:clamp((now-start)/duration,0,1)
 const dt=Math.min(42,now-last);last=now
 if(t<.72){
 px+=dx*dt;py+=dy*dt
 if(px<r||px>w-r)dx*=-.68
 if(py<r||py>h-r-14)dy*=-.68
 px=clamp(px,r,w-r);py=clamp(py,r,h-r-14)
 dx*=Math.exp(-dt/305);dy*=Math.exp(-dt/305)
 }else{
 if(!target){
 const others=[...mat.querySelectorAll('[data-stop]')].map(v=>[parseFloat(v.dataset.x)*w,parseFloat(v.dataset.y)*h])
 let best=Infinity
 for(let a=r+4;a<=w-r;a+=8)for(let b=r;b<=h-r-15;b+=8){
 const cost=Math.hypot(px-a,py-b)+others.reduce((s,[u,v])=>s+50*Math.max(0,side*1.05-Math.hypot(u-a,v-b)),0)
 if(cost<best){best=cost;target=[a,b]}
 }
 target??=[px,py]
 node.dataset.stop='1';node.dataset.x=target[0]/w;node.dataset.y=target[1]/h
 }
 const f=t===1?1:Math.min(1,dt/Math.max(1,duration*(1-t)))
 px+=(target[0]-px)*f;py+=(target[1]-py)*f
 }
 place()
 const lift=Math.abs(Math.cos(t*Math.PI*3.5))*(1-t)
 canvas.style.transform='translateY('+(-lift*14)+'px) scale('+(1+lift*.23)+')'
 paint(canvas,spec[1],value,t,id)
 if(t<1)return requestAnimationFrame(animate)
 tag.textContent=spec[0]+' · '+value
 slot.lastChild.textContent='D'+spec[1]+' / '+value
 landed()
 }
 requestAnimationFrame(animate)
 })
 }
 load(plan)
}
throwDice.paint=paint;return throwDice
})()
