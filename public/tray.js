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
 ;['#ab8051','#fff2c2','#d8ae71','#f4dfad','#a87944'].forEach((v,j)=>grad.addColorStop(j/4,v))
 ctx.lineJoin='round';ctx.lineWidth=n===6?13:6;ctx.strokeStyle='#87603c';ctx.stroke();ctx.lineWidth-=3;ctx.strokeStyle=grad;ctx.stroke();ctx.fillStyle=grad;ctx.fill()
 ctx.clip()
 ctx.fillStyle='rgba(37,20,5,'+Math.max(0,.58-normal[2]*.58+normal[1]*.23+normal[0]*.12)+')';ctx.fillRect(0,0,240,240)
 const a=unit(sub(p[1],p[0])),b=cross(normal,a)
 ctx.transform(a[0],a[1],b[0],b[1],mid[0],mid[1])
 const num=(value-1+i)%sides+1
 ctx.fillStyle='#251d17';ctx.shadowColor='#fff4c3';ctx.shadowOffsetY=2
 if(n===6&&sides===6){
 const pip=(x,y)=>{ctx.beginPath();ctx.arc(x,y,11,0,7);ctx.fill()}
 if(num%2)pip(0,0)
 for(const m of [-36,36]){
 if(num>=2)pip(m,m)
 if(num>=4)pip(-m,m)
 if(num===6)pip(m,0)
 }
 }else{
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+(n===10?39:51)+'px Georgia'
 ctx.fillText(num,0,1)
 if(num===6||num===9)ctx.fillRect(-13,21,26,2)
 }
 ctx.restore()
 })
}
return (title,rolls,report,sound)=>{
 const d=document.createElement('dialog')
 d.id='diceTray';d.setAttribute('aria-label',title)
 d.innerHTML='<div class="intop">FIELD TEST　 /　 '+title+'<button>Skip animation</button></div><div class="felt">'+rolls.map(([name,n])=>'<div><small>'+name+'</small><canvas width="240" height="240"></canvas><strong>D'+n+'</strong></div>').join('')+'</div><div class="slip31" role="status"></div>'
 document.body.append(d);d.showModal()
 const slip=d.querySelector('.slip31'),button=d.querySelector('button'),dice=[...d.querySelectorAll('canvas')]
 let frame,timer,done=false,last=0
 const settle=()=>{
 cancelAnimationFrame(frame);clearTimeout(timer)
 dice.forEach((el,i)=>{
 const [,n,v]=rolls[i];paint(el,n,v,1,i);el.style.transform='none';el.nextElementSibling.textContent='D'+n+'  /  '+v
 })
 }
 function finish(){settle();slip.textContent=report;button.textContent='Continue ›';done=true}
 button.onclick=()=>done?d.close():finish()
 d.onclose=()=>{cancelAnimationFrame(frame);clearTimeout(timer);d.remove()}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return finish()
 const start=performance.now()
 function type(i){
 if(i>=report.length)return finish()
 slip.textContent=report.slice(0,i+1)
 if(i%5===0)sound(i%2?'key1':'key2')
 timer=setTimeout(()=>type(i+1),22)
 }
 function run(now){
 let ended=true
 dice.forEach((el,i)=>{
 const t=Math.min(1,Math.max(0,(now-start-i*72)/940))
 if(t<1)ended=false
 const h=Math.abs(Math.sin(3*Math.PI*t))*(1-t)
 el.style.transform='translate('+((i%2?1:-1)*160*(1-t)**3)+'%,'+(-95*h-30*(1-t))+'%) scale('+(1+h*.32)+')'
 paint(el,rolls[i][1],rolls[i][2],t,i)
 if(t===1)el.nextElementSibling.textContent='D'+rolls[i][1]+'  /  '+rolls[i][2]
 })
 if(now-start>last+250&&last<750){last+=250;sound('key2')}
 if(ended)type(0);else frame=requestAnimationFrame(run)
 }
 frame=requestAnimationFrame(run)
}
})()
