// Shared deterministic wilderness recipe and bounded geometry cache.
// World units: 16 px terrain tile; 20 px = one metre. Each chunk is 32 x 32 tiles.
function forestPlan(input){
 const seed=Number(input.seed),tiles=Number(input.mapSize||512),density=Number(input.clutter??70)
 if(!Number.isSafeInteger(seed)||seed<0||seed>4294967295||![256,512,1024,2048].includes(tiles)||!Number.isFinite(density)||density<0||density>100)throw Error('Invalid forest recipe')
 return {type:'Forest',streamVersion:1,requestedSeed:seed,seed,tiles,width:tiles*16,height:tiles*16,density,encounter:[],dressing:{history:'Abandoned'}}
}
function makeForest(plan){
 const W=plan.width,H=plan.height,CS=512,seed=plan.seed>>>0,cols=W/CS,rows=H/CS
 const cache=new Map(),textures=new Map(),limit=96,textureLimit=32
 let generated=0,evicted=0,visible=0,overview=false
 const hash=(x,y,s=0)=>{let n=Math.imul(x,0x1f123bb5)^Math.imul(y,0x5f356495)^Math.imul(seed^s,0x9e3779b1);n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296}
 const phase=hash(1,2)*Math.PI*2,region=plan.type==='Region'
 const lots=region?plan.sites:[]
 const river=y=>W*.365+Math.sin(y/720+phase)*94+W*.015*Math.sin((y-H*.5)/W*11)
 const checkpoint=region?plan.checkpoint:null
 const road=x=>{
  const bend=region?W*(.017*Math.sin(x/W*15+phase)+.01*Math.sin(x/W*26+phase*.5)):Math.sin((x-W*.5)/570+phase)*110+Math.sin((x-W*.5)/2100)*170
  if(!region)return H*.5+bend
  // Flat for the whole width of each occupied plot, easing into the open highway.
  let blend=1
  for(const l of lots)blend=Math.min(blend,Math.max(0,Math.min(1,(Math.max(l.x-x,x-l.x-l.plan.width)-24)/Math.max(320,W*.02))))
  if(checkpoint)blend=Math.min(blend,Math.max(0,Math.min(1,(Math.abs(x-checkpoint.x)-190)/Math.max(250,W*.02))))
  blend=Math.min(blend,Math.max(0,Math.min(1,(Math.abs(x-W*.365)-320)/Math.max(300,W*.02))))
  return H*.5+bend*blend*blend*(3-2*blend)
 }
 const meadow=(x,y)=>region&&Math.sin(x/760+phase)+Math.cos(y/920-phase)+Math.sin((x+y)/1600)>.64
 const water=(x,y)=>region&&Math.abs(x-river(y))<67&&Math.abs(y-H*.5)>77
 const lotAt=(x,y,pad=0)=>lots.find(l=>x>=l.x-pad&&x<=l.x+l.plan.width+pad&&y>=l.y-pad&&y<=l.y+l.plan.height+pad)
 const roadWidth=region?72:56
 const trail=y=>W*.48+Math.sin(y/490+phase)*155
 const clearing=[W*.5,road(W*.5)]
 const isCleared=(x,y)=>Math.abs(y-road(x))<(region?112:100)||Math.abs(x-trail(y))<17||Math.hypot((x-clearing[0])*.65,y-clearing[1])<230||!!lotAt(x,y,74)||region&&(Math.abs(x-river(y))<102||Math.hypot(x-checkpoint.x,y-checkpoint.y)<220)
 const valid=(cx,cy)=>cx>=0&&cy>=0&&cx<cols&&cy<rows
 function remember(map,key,value,max){map.set(key,value);while(map.size>max){const oldest=map.keys().next().value;map.delete(oldest);if(map===textures)evicted++}return value}
 function chunk(cx,cy){
  if(!valid(cx,cy))return null
  const key=cx+','+cy
  if(cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);return v}
  const trees=[],brush=[],blocks=[]
  // Candidate lattice has large deterministic jitter, density patches and reserved access paths.
  // Candidates belong to one cell. Draw neighbouring cells for canopies crossing seams.
  for(let gy=cy*8;gy<(cy+1)*8;gy++)for(let gx=cx*8;gx<(cx+1)*8;gx++){
   const x=gx*64+12+hash(gx,gy,2)*40,y=gy*64+12+hash(gx,gy,3)*40
   const patch=.74+.23*Math.sin(x/390+phase)*Math.cos(y/490-phase)
   if(x>30&&y>30&&x<W-30&&y<H-30&&!isCleared(x,y)&&hash(gx,gy,4)<(.28+plan.density*.006)*patch*(meadow(x,y)?.105:1)){
    const r=27+hash(gx,gy,5)*19,t=Math.floor(hash(gx,gy,6)*4),trunk=6+Math.floor(hash(gx,gy,7)*4)
    trees.push({x,y,r,t,gx,gy})
    blocks.push(Object.assign([x-trunk,y-trunk,trunk*2,trunk*2,5,300],{forestTree:true}))
   }
   for(let i=0;i<3;i++){
    const bx=gx*64+hash(gx*3+i,gy,22)*64,by=gy*64+hash(gx*3+i,gy,23)*64
    if(!isCleared(bx,by)&&hash(gx*3+i,gy,24)<.25+plan.density*.005)
     brush.push({x:bx,y:by,r:5+hash(gx*3+i,gy,25)*12,t:Math.floor(hash(gx*3+i,gy,26)*4)})
   }
  }
  // Water is a shallow obstacle for movement/vehicles but never a high wall for sight.
  if(region)for(let y=cy*CS;y<(cy+1)*CS;y+=16){
   if(Math.abs(y+8-H*.5)<85)continue
   const left=Math.max(cx*CS,Math.floor(river(y+8)-57)),right=Math.min((cx+1)*CS,Math.ceil(river(y+8)+57))
   if(right>left)blocks.push(Object.assign([left,y,right-left,16,5,1],{regionWater:true}))
  }
  generated++
  return remember(cache,key,{cx,cy,trees,brush,blocks},limit)
 }
 function chunks(x0,y0,x1,y1){
  const out=[]
  for(let cy=Math.max(0,Math.floor(y0/CS));cy<=Math.min(rows-1,Math.floor(y1/CS));cy++)
   for(let cx=Math.max(0,Math.floor(x0/CS));cx<=Math.min(cols-1,Math.floor(x1/CS));cx++)out.push(chunk(cx,cy))
  return out
 }
 function nearby(x0,y0,x1,y1){
  return chunks(x0-16,y0-16,x1+16,y1+16).flatMap(c=>c.blocks.filter(b=>b[0]<=x1+16&&b[0]+b[2]>=x0-16&&b[1]<=y1+16&&b[1]+b[3]>=y0-16))
 }
 // DDA walks only cells crossed by a ray, even for distant units or diagonal
 // sight checks. A tree trunk is contained in its owner chunk.
 function rayNearby(x,y,dx,dy,length){
  if(![x,y,dx,dy,length].every(Number.isFinite)||length<0)return []
  let cx=Math.floor(x/CS),cy=Math.floor(y/CS),tx=dx>0?((cx+1)*CS-x)/dx:dx<0?(cx*CS-x)/dx:Infinity,ty=dy>0?((cy+1)*CS-y)/dy:dy<0?(cy*CS-y)/dy:Infinity
  const sx=Math.sign(dx),sy=Math.sign(dy),stepX=dx?CS/Math.abs(dx):Infinity,stepY=dy?CS/Math.abs(dy):Infinity,out=[]
  let distance=0
  while(valid(cx,cy)&&distance<=length){
   out.push(...chunk(cx,cy).blocks)
   if(tx<ty){distance=tx;tx+=stepX;cx+=sx}
   else{distance=ty;ty+=stepY;cy+=sy}
   if(!Number.isFinite(distance))break
  }
  return out
 }
 function path(ctx,fn,from,to,vertical,width,color){
  ctx.beginPath();for(let i=Math.floor(from/16)*16;i<=to+16;i+=16){const v=fn(i);if(i===Math.floor(from/16)*16)ctx.moveTo(vertical?v:i,vertical?i:v);else ctx.lineTo(vertical?v:i,vertical?i:v)}
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin='round';ctx.stroke()
 }
 // Generate terrain at genuine pixel-art resolution, using continuous world-coordinate
 // noise. This avoids thousands of per-pixel Canvas draw calls or checkerboard tiles.
 let groundCanvas
 function ground(ctx,x0,y0,x1,y1){
  const S=CS/2
  if(!groundCanvas){groundCanvas=document.createElement('canvas');groundCanvas.width=groundCanvas.height=S}
  const gc=groundCanvas.getContext('2d'),img=gc.createImageData(S,S),data=img.data
  const rx=Array.from({length:S},(_,x)=>road(x0+x*2)),ty=Array.from({length:S},(_,y)=>trail(y0+y*2))
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){
   const x=x0+i*2,y=y0+j*2,gx=x/2,gy=y/2,z=(j*S+i)*4
   const g=hash(gx,gy,31),m=Math.sin(x/86+phase)*Math.cos(y/125-phase)+Math.sin(x/227+y/190)*.7
   const grain=Math.floor((g-.5)*15),patch=Math.floor(m*7),roadOffset=y-rx[i],d=Math.abs(roadOffset),foot=Math.abs(x-ty[j])
   const shoulder=roadWidth+Math.sin(x/17)*3+Math.sin(x/41)*6+(g-.5)*8
   const rut=Math.abs(d-25),ruts=rut<8+Math.sin(x/46)*2+(g-.5)*3
   let red,green,blue
   if(region&&Math.abs(x-river(y))<82&&d>roadWidth){
    const bank=Math.abs(x-river(y))>63
    red=(bank?61:37)+grain+patch;green=(bank?64:62)+grain+patch;blue=(bank?42:65)+grain+patch
   }else if(region&&d<shoulder){
    const bridge=Math.abs(x-river(y))<100
    const mark=Math.abs(roadOffset)<2&&Math.floor(x/40)%2===0
    const edge=d>roadWidth-5
    red=(bridge?91:mark?145:edge?87:57)+grain+patch;green=(bridge?86:mark?130:edge?80:59)+grain+patch;blue=(bridge?77:mark?88:edge?65:56)+grain+patch
   }else if(d<shoulder||foot<7+Math.sin(y/19)*2+g*3){
    const mud=ruts&&d<shoulder,stone=g>.985?18:0
    red=(mud?78:99)+grain+patch+stone;green=(mud?72:89)+grain+patch+stone;blue=(mud?59:70)+grain+patch+stone
   }else{
    const edge=Math.max(0,1-(d-shoulder)/15),leaves=g>.965?19:g<.04?-12:0
    red=(meadow(x,y)?67:48)+grain+patch+edge*14+leaves;green=(meadow(x,y)?73:56)+grain+patch+edge*6+leaves*.65;blue=(meadow(x,y)?43:40)+grain+patch+leaves*.3
   }
   data[z]=red;data[z+1]=green;data[z+2]=blue;data[z+3]=255
  }
  gc.putImageData(img,0,0);ctx.drawImage(groundCanvas,x0,y0,CS,CS)
  // Sparse grass blades, litter and stones add scale without a tiled texture.
  for(let y=y0;y<y1;y+=6)for(let x=x0;x<x1;x+=6){
   const gx=Math.floor(x/6),gy=Math.floor(y/6),g=hash(gx,gy,34),px=x+Math.floor(g*5),py=y+Math.floor(hash(gx,gy,35)*5)
   if(Math.abs(py-road(px))<roadWidth+2){if(g>.92){ctx.fillStyle='#9b90735c';ctx.fillRect(px,py,2,1)}continue}
   if(g>.84&&!isCleared(px,py)){ctx.fillStyle='#56613b';ctx.fillRect(px,py-2,1,3);ctx.fillStyle='#252f22';ctx.fillRect(px+2,py-1,1,3)}
   if(g<.045&&!water(px,py)){ctx.fillStyle='#73644a';ctx.fillRect(px,py,2,1)}
  }
 }
 const greens=[['#18251c','#30422b','#496043','#6b784a'],['#242d1e','#414e2d','#57643c','#7b7b47'],['#182a22','#314438','#435b42','#667655'],['#222b20','#3b4c32','#54663b','#78804c']]
 const sprites=new Map()
 function treeSprite(t){
  const variant=Math.floor(hash(t.gx,t.gy,88)*12),key=t.t+','+variant
  if(sprites.has(key))return sprites.get(key)
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128
  const ctx=canvas.getContext('2d'),p=greens[t.t],x=60,y=60,r=42,gx=variant*7+t.t,gy=t.t
  ctx.imageSmoothingEnabled=false
  // Soft stepped shadow and a ragged, asymmetrical foliage crown.
  for(let i=0;i<4;i++){ctx.fillStyle='rgba(9,15,13,.13)';ctx.beginPath();ctx.ellipse(x+7+i,y+10+i,r+i*2,r*.79+i*2,.12,0,Math.PI*2);ctx.fill()}
  ctx.fillStyle='#604a35';ctx.fillRect(x-5,y-5,10,10)
  for(let i=0;i<32;i++){
   const angle=hash(gx*33+i,gy,43)*Math.PI*2,d=Math.sqrt(hash(gx*33+i,gy,44))*r*.72,rr=r*(.20+hash(gx*33+i,gy,45)*.19)
   const cx=Math.round(x+Math.cos(angle)*d),cy=Math.round(y+Math.sin(angle)*d)
   ctx.fillStyle=p[i%3===0?0:1];ctx.beginPath()
   for(let j=0;j<13;j++){const a=j*2*Math.PI/13,z=rr*(.66+hash(gx*429+i*13+j,gy,46)*.49),px=Math.round(cx+Math.cos(a)*z),py=Math.round(cy+Math.sin(a)*z);if(j)ctx.lineTo(px,py);else ctx.moveTo(px,py)}
   ctx.closePath();ctx.fill()
   for(let j=0;j<24;j++){
    const u=hash(gx*768+i*24+j,gy,47),v=hash(gx*768+i*24+j,gy,48),dx=(u-.5)*rr*1.5,dy=(v-.5)*rr*1.4
    if(dx*dx+dy*dy>rr*rr*.55)continue
    ctx.fillStyle=p[j%7===0?3:j%3===0?0:2];ctx.fillRect(Math.round(cx+dx-1),Math.round(cy+dy-2),1+j%3,1+j%2)
   }
  }
  sprites.set(key,canvas);return canvas
 }
 function canopy(ctx,t){
  const im=treeSprite(t),s=t.r/42
  ctx.drawImage(im,Math.round(t.x-60*s),Math.round(t.y-60*s),Math.round(im.width*s),Math.round(im.height*s))
 }
 function texture(cx,cy){
  const key=cx+','+cy
  if(textures.has(key)){const v=textures.get(key);textures.delete(key);textures.set(key,v);return v}
  const canvas=document.createElement('canvas');canvas.width=canvas.height=CS
  const ctx=canvas.getContext('2d'),x=cx*CS,y=cy*CS;ctx.translate(-x,-y);ctx.imageSmoothingEnabled=false
  ground(ctx,x,y,x+CS,y+CS)
  const neighbours=chunks(x-80,y-80,x+CS+80,y+CS+80)
  const brush=neighbours.flatMap(c=>c.brush).sort((a,b)=>a.y-b.y||a.x-b.x)
  for(const b of brush){const p=greens[b.t];for(let i=0;i<12;i++){const a=i*2.4,dx=Math.cos(a)*b.r*.72,dy=Math.sin(a)*b.r*.45;ctx.fillStyle=p[i%3];ctx.fillRect(Math.round(b.x+dx-2),Math.round(b.y+dy-2),3+i%3,3+i%2);if(i%3===0){ctx.fillStyle=p[3];ctx.fillRect(Math.round(b.x+dx),Math.round(b.y+dy-2),2,1)}}}
  for(const t of neighbours.flatMap(c=>c.trees).sort((a,b)=>a.y-b.y||a.x-b.x))canopy(ctx,t)
  return remember(textures,key,canvas,textureLimit)
 }
 let overviewCanvas
 function overviewTexture(){
  if(overviewCanvas)return overviewCanvas
  const size=320;overviewCanvas=document.createElement('canvas');overviewCanvas.width=overviewCanvas.height=size
  const c=overviewCanvas.getContext('2d'),img=c.createImageData(size,size)
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
   const x=i/size*W,y=j/size*H,k=(j*size+i)*4
   const m=Math.sin(x/760+phase)+Math.cos(y/920-phase)+Math.sin((x+y)/1600)
   const grain=(hash(i,j,61)-.5)*9,patch=Math.sin(x/390+phase)*Math.cos(y/490-phase)*6
   const bloom=region?Math.max(0,Math.min(1,(m-.35)/.8)):Math.max(0,Math.min(.4,(m-.1)/2))
   img.data[k]=37+20*bloom+grain+patch
   img.data[k+1]=53+20*bloom+grain+patch
   img.data[k+2]=39+7*bloom+grain+patch
   img.data[k+3]=255
  }
  c.putImageData(img,0,0);return overviewCanvas
 }
 function paint(ctx,x0,y0,x1,y1,scale){
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip()
  const countX=Math.max(0,Math.min(cols-1,Math.floor(x1/CS))-Math.max(0,Math.floor(x0/CS))+1),countY=Math.max(0,Math.min(rows-1,Math.floor(y1/CS))-Math.max(0,Math.floor(y0/CS))+1)
  overview=scale<.22||countX*countY>24
  if(overview){
   // Coarse overview stays cheap even at whole-world scale. Full detail resumes on zoom.
   ctx.drawImage(overviewTexture(),0,0,W,H)
   if(region)path(ctx,river,Math.max(0,y0),Math.min(H,y1),true,134,'#365862')
   path(ctx,trail,Math.max(0,y0),Math.min(H,y1),true,18,'#777054')
   path(ctx,road,Math.max(0,x0),Math.min(W,x1),false,roadWidth*2,region?'#737473':'#82755b')
   visible=0
  }else{
   const list=chunks(x0,y0,x1,y1);visible=list.length
   // Generate only two missing detailed tiles per frame; reserve a cheap ground preview
   // for the first frame after a teleport or very fast camera drag.
   let budget=2
   const centerX=(x0+x1)/2/CS,centerY=(y0+y1)/2/CS
   const ordered=list.slice().sort((a,b)=>Math.hypot(a.cx+.5-centerX,a.cy+.5-centerY)-Math.hypot(b.cx+.5-centerX,b.cy+.5-centerY))
   // Adjacent images share the exact same rounded device edge. Fractional
   // camera translations/scales used to expose hairline gaps between textures.
   const matrix=ctx.getTransform(),snap=matrix.b===0&&matrix.c===0&&matrix.a>0&&matrix.d>0
   const blit=(image,x,y)=>{
    if(!snap){ctx.drawImage(image,x,y);return}
    const l=Math.round(matrix.a*x+matrix.e),r=Math.round(matrix.a*(x+CS)+matrix.e)
    const t=Math.round(matrix.d*y+matrix.f),b=Math.round(matrix.d*(y+CS)+matrix.f)
    if(r<=l||b<=t)return
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(image,l,t,r-l,b-t);ctx.restore()
   }
   ctx.fillStyle='#354331';ctx.fillRect(Math.max(0,x0-2),Math.max(0,y0-2),x1-x0+4,y1-y0+4)
   for(const c of ordered){
    const key=c.cx+','+c.cy
    if(textures.has(key)||budget>0){
     if(!textures.has(key))budget--
     blit(texture(c.cx,c.cy),c.cx*CS,c.cy*CS)
    }else{
     const x=c.cx*CS,y=c.cy*CS;ctx.fillStyle='#354331';ctx.fillRect(x,y,CS,CS)
     ctx.save();ctx.beginPath();ctx.rect(x,y,CS,CS);ctx.clip();if(region)path(ctx,river,y-16,y+CS+16,true,134,'#365862');path(ctx,road,x-16,x+CS+16,false,roadWidth*2,region?'#737473':'#6e6350');ctx.restore()
    }
   }
   // Preload one neighbouring texture with any unused budget; visible entries were
   // touched first, so the LRU can safely evict older distant chunks.
   if(budget>0&&list.length<textureLimit-1){
    const next=chunks(x0-CS,y0-CS,x1+CS,y1+CS).sort((a,b)=>Math.hypot(a.cx+.5-centerX,a.cy+.5-centerY)-Math.hypot(b.cx+.5-centerX,b.cy+.5-centerY)).slice(0,textureLimit-2).find(c=>!textures.has(c.cx+','+c.cy))
    if(next)texture(next.cx,next.cy)
   }
  }
  ctx.restore()
 }
 const cy=road(W*.5)
 const crewStarts=Array.from({length:10},(_,i)=>[W*.5-68+i%5*32,cy-72+Math.floor(i/5)*30])
 return {width:W,height:H,streamed:true,chunkSize:CS,chunk,nearby,rayNearby,paint,road,trail,river,water,crewStarts,
  stats:()=>({geometry:cache.size,textures:textures.size,generated,evicted,visible,overview,total:cols*rows}),
  layoutKey:'forest-v1-'+seed+'-'+plan.tiles+'-'+plan.density,title:'Forest',walls:[],props:[],doors:[],roofs:[],loot:[],panels:[],lights:[],
  build(){},fixtureNear(){},initialDoors:0,encounter:plan.encounter||[],
  vehicleStart:{x:W*.5-95,y:cy+38,a:0,siteLitres:0,loose:[],radMode:'none',airMode:'none',swift:{x:W*.5+155,y:cy+38,a:0,camper:true}}}
}
