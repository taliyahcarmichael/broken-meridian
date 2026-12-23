// Cinderback • local +Y points toward the tail. Bones and plates share joint coordinates.
globalThis.cinder140=(()=>{
 const cache=new Map(),tracks=new Map(),tau=Math.PI*2
 const lengths={idle:40,run:20,strike:19,hit:8,fall:16}
 function frame(state,phase){
 const n=lengths[state],i=Math.max(0,Math.min(n-1,Math.floor(phase*n))),key=state+i
 if(cache.has(key))return cache.get(key)
 const canvas=document.createElement('canvas');canvas.width=canvas.height=144
 const c=canvas.getContext('2d',{willReadFrequently:true})
 c.translate(72,72)
 const p=i/(n-1),a=tau*i/n,walk=state==='run',atk=state==='strike',hit=state==='hit'?Math.sin(Math.sqrt(p)*Math.PI):0,
 fall=state==='fall'?p*p*(3-2*p):0,breathe=state==='idle'?Math.sin(a):0,
 wave=(mid,width)=>Math.max(0,1-Math.abs(p-mid)/width)**2,
 rake=atk?wave(.5,.33):0,wind=atk?Math.sin(Math.PI*Math.min(1,p/.42)):0,
 lift=walk?Math.cos(a*2):breathe,
 X=(walk?2*Math.sin(a):breathe*.7)+6*wind-5*rake+7*fall-4*hit,
 Y=2*lift+6*wind-9*rake+8*hit+6*fall
 const ink='#110f18',shell=[ink,'#25232b','#434043','#62605a','#95937b','#cdc399'],bone=[ink,'#513639','#8f6653','#c49e78','#e1c699','#ffedba'],meat=[ink,'#391d2a','#682e37','#a74b42','#d47a56','#f4ad77'],coal=[ink,'#201c29','#302d39','#4b4750','#736b66','#9d9276']
 function poly(color,...v){c.fillStyle=color;c.beginPath();for(let j=0;j<v.length;j+=2)c.lineTo(v[j],v[j+1]);c.closePath();c.fill()}
 function local(x,y,r,f){c.save();c.translate(x,y);c.rotate(r);f();c.restore()}
 function plate(x,y,w,h,r,b,tip=0){
 local(x,y,r,()=>{
 poly(ink,-w,-h*.4,-w*.52,-h,w*.55,-h,w,-h*.35,w*.88,h*.5,tip,h,-w*.87,h*.53)
 w-=1;h-=1
 poly(b[1],-w,-h*.4,-w*.5,-h,w*.55,-h,w,-h*.3,w*.85,h*.5,tip,h,-w*.9,h*.5)
 poly(b[2],-w,-h*.4,-w*.5,-h,w*.5,-h,w*.77,-h*.4,w*.46,h*.37,tip,h*.75,-w*.88,h*.4)
 poly(b[3],-w,-h*.4,-w*.5,-h,w*.47,-h,w*.64,-h*.48,0,h*.24,-w*.8,h*.39)
 poly(b[4],-w,-h*.4,-w*.48,-h,w*.45,-h,-w*.32,-h*.66,-w*.81,h*.1)
 poly(b[5],-w*.67,-h*.75,-w*.45,-h,0,-h,-w*.46,-h*.78)
 poly(b[1],w*.26,h*.2,w*.65,-h*.41,w*.54,-h*.05)
 })}
 function limb(x,y,u,v,w,b){let d=Math.hypot(u-x,v-y);plate((x+u)/2,(y+v)/2,w,d*.63+2,Math.atan2(x-u,v-y),b)}
 function talon(x,y,r,l,b=bone){local(x,y,r,()=>{
 poly(ink,-4,2,3,2,3,-l*.55,0,-l,-3,-l-1,-1,-l*.52)
 poly(b[3],-2,1,2,0,2,-l*.54,-1,-l,0,-l*.49)
 poly(b[5],-2,0,0,-l*.45,0,-2)
 })}
 // Articulated tail, with trailing phase along its length.
 const hips=walk?-3*Math.sin(a):0
 let tail=[[hips,16]]
 for(let j=1;j<=9;j++){let q=j/9;tail.push([hips+q*q*(18+11*Math.sin(a*(walk?1:state==='idle'?1:.35)-q*2)+16*fall),16+q*(47-16*fall)-q*q*5])}
 for(let j=9;j>0;j--){const [x,y]=tail[j];limb(...tail[j-1],x,y,7-j*.55,j%2?shell:coal);if(j%2)talon(x,y,2.65,6,coal)}
 for(const s of [-1,1]){
 const stride=walk?s*Math.sin(a):0,up=walk?Math.max(0,s*Math.cos(a)):0,
 hx=s*(15+9*fall),hy=23+stride*10,fx=s*(18+9*fall)-up*3,fy=30+stride*12
 limb(hx,hy-10,s*11,hy+6,5,meat);limb(s*11,hy+5,fx,fy,4,coal)
 for(let j=-1;j<=1;j++)talon(fx+3*j,fy-2,j*.22+s*.27,7-Math.abs(j))
 plate(fx,fy,5,6,s*.1,coal);limb(hips+s*5,18,hx,hy-11,7,shell)
 const swipe=s===1?rake:0,ex=s*(26+up*3+fall*9)+X*.6,ey=Y+3-stride*6-12*swipe,
 wx=s*(28+10*fall+wind*8-19*swipe)+X*.3,wy=-14-14*stride+fall*33-28*swipe+wind*8+hit*6
 limb(X+s*10,Y-9,ex,ey,8,meat);plate(ex,ey,6,7,-s*.3,coal)
 limb(ex,ey,wx,wy,7,shell)
 for(let j=0;j<3;j++)plate(ex+(wx-ex)*j*.27,ey+(wy-ey)*j*.27,6-j*.5,5,-s*.42,shell,s*3)
 local(wx,wy,-s*(.25+fall*1.8)+swipe*.94,()=>{
 for(let j=-1;j<=1;j++){talon(j*4,-4,j*.28,13-Math.abs(j)*3);plate(j*4,-3,3,4,j*.26,meat)}
 plate(0,1,7,6,0,coal)})
 }
 limb(hips,21,X,Y-11,14,meat)
 for(let j=0;j<6;j++){
 const q=j/5,x=hips*(1-q)+X*q,y=20-6*j+Y*q
 for(let s of [-1,1])plate(x+s*(6+j),y,5+j*.68,8,-s*.53,j===2?meat:shell,s*2)
 plate(x,y-1,4,6,0,j%2?shell:bone)
 }
 for(let s of [-1,1]){
 plate(X+s*14,Y-9,10,14,-s*.3,shell,s*3)
 for(let j=0;j<3;j++)talon(X+s*(12+4*j),Y-7+j*3,Math.PI-s*(.3+j*.22),19-j*3,shell)
 }
 const hx=X+2*breathe+fall*9,hy=Y-21+fall*7
 local(hx,hy,.12*breathe+.12*X/6+fall*1.7+hit*.42,()=>{
 plate(0,0,12,13,0,coal)
 for(let s of [-1,1]){
 talon(s*9,3,Math.PI-s*.55,17,shell)
 plate(s*7,-1,5,10,s*.35,bone)
 talon(s*(4+3*wind),-9,-s*.16,9+4*rake)
 }
 plate(0,-6,7,10,0,bone)
 poly(ink,-5,-13,-3,-17,3,-17,5,-13,0,-11)
 for(let s of [-1,1]){
 poly(ink,s*3,-8,s*10,-4,s*9,-9,s*5,-10)
 if(fall<.8){poly('#f94b19',s*4,-8,s*9,-6,s*8,-9);c.fillStyle='#fff394';c.fillRect(s*6-1,-9,2,2)}
 }
 plate(0,2,6,7,0,bone)
 poly('#704936',-2,6,1,1,-1,1,2,-5,0,0,2,0)
 })
 for(const [x,y,r] of [[-18,-12,4],[-12,-7,5],[-19,-4,3],[-10,0,3],[-6,5,2],[13,-9,2],[2,14,2]]){
 plate(X+x,Y+y,r+1,r+1,0,meat)
 c.fillStyle=fall>.8?'#8d4426':'#ff811d';c.fillRect(X+x-r*.65,Y+y-r*.7,r*1.25,r*1.25)
 c.fillStyle=fall>.8?'#bd7748':'#fff495';c.fillRect(X+x-r*.62,Y+y-r*.7,r*.84,r*.78)
 }
 // Quantise the edges into a clean sprite silhouette.
 const im=c.getImageData(0,0,144,144),d=im.data
 for(let k=3;k<d.length;k+=4)d[k]=d[k]<108?0:255
 c.putImageData(im,0,0);cache.set(key,canvas);return canvas
 }
 function pose(u,now=performance.now()){
 let t=tracks.get(u.id)
 if(!t||t.hp!==u.health||t.dist!==u.distance){
 t={hp:u.health,dist:u.distance,changed:t&&t.hp>u.health?now:t?.changed??-1000,moved:t&&t.dist!==u.distance?now:t?.moved??-1000}
 tracks.set(u.id,t)
 }
 const age=now-t.changed
 if(!u.health)return frame('fall',age/620)
 if(u.action?.name==='claw')return frame('strike',u.action.progress||0)
 if(age<310)return frame('hit',age/310)
 if(now-t.moved<135)return frame('run',(u.distance%38)/38)
 return frame('idle',(now/2400+u.id*.31)%1)
 }
 return {pose,frame}
})()
