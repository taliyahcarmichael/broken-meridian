// Quarter-metre terrain coordinates, two world units per painted pixel.
window.pixel84=(()=>{
 const ink='#10131e',edge='#252331',gold='#ffce78',light='#fff1bd'
 function canvas(w,h=w){
  const c=document.createElement('canvas');c.width=w;c.height=h;return c
 }
 function rng(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
 const sprites=new Map(),tiles=[]
 const swatches=[
 ['243338','30423e','384b41','415442','536448','74825b'],
 ['332932','44343a','4d3b3c','594543','664d45','816052'],
 ['493537','574139','664d3d','7a5d41','936f48','ae925b'],
 ['112333','152e40','19394a','204455','30626c','629094'],
 ['12212a','18292e','213836','2a443b','355442','51684a'],
 ['22202c','302f3c','393a46','41444e','50535e','77747a'],
 ['423338','543f40','64504b','735d50','866e5a','a88a66'],
 ['26212b','3a3540','504952','635961','837a74','b7a492'],
 ['142331','223634','2b4438','355044','46614d','687656'],
 ['271f2c','352a2e','513d38','715342','83624e','a48767'],
 ['302d31','42393a','504343','66534b','867467','aba196']
 ].map(row=>row.map(c=>'#'+c))
 function texture(ctx,k){
  if(!tiles[k]){
   const tile=canvas(256),c=tile.getContext('2d'),rand=rng(300+k),p=swatches[k]
   for(let y=0;y<128;y++)for(let x=0;x<128;x++){
    const a=x*Math.PI/64,b=y*Math.PI/64
    const wave=Math.sin(a*2+Math.cos(b*3))+Math.cos(b*4+Math.sin(a*3))+Math.sin(a*7-b*4)
    const n=2.35+wave*.42+rand()*1.25-.56+(k===2?(x%4===0?1:-.25):0)
    c.fillStyle=p[Math.max(0,Math.min(4,Math.floor(n)))]
    c.fillRect(x*2,y*2,2,2)
   }
   for(let j=0;j<430;j++){
    const x=Math.floor(rand()*128)*2,y=Math.floor(rand()*128)*2
    c.fillStyle=p[rand()<.6?1:4];c.fillRect(x,y,k===3?8:4,2)
    if(k===0||k===4||k===2){
     c.fillRect(x+2,y-2,2,2);c.fillStyle=p[j%8?3:5];c.fillRect(x-2,y-2,2,2)
    }
   }
   tiles[k]=tile
  }
  return ctx.createPattern(tiles[k],'repeat')
 }
 function sprite(i,variant){
  const key=16*variant+i
  if(sprites.has(key))return sprites.get(key)
  const c=canvas(32),g=c.getContext('2d'),rand=rng(key+449)
  const box=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),w,h)}
  const dot=(x,y,color)=>box(x,y,1,1,color)
  function oval(x,y,rx,ry,color){
   for(let j=-ry;j<=ry;j++){
    const n=Math.round(rx*Math.sqrt(1-(j/(ry+.4))**2))
    box(x-n,y+j,2*n+1,1,color)
   }
  }
  function plate(x,y,w,h,color,top='#858381'){
   box(x,y,w,h,ink);box(x+1,y+1,w-2,h-2,color);box(x+1,y+1,w-2,1,top)
  }
  if(i<4){
   const tones=[['101c26','172a2b','223b33','315041','486348','687c50','96a260'],['171c28','252c31','394038','565334','796935','a78445','d6b661'],['171c27','212e2c','314236','465740','617049','819457','b1aa62'],['101824','142630','1d3738','2d4c4a','3d625a','59806a','7f9c74']][i].map(v=>'#'+v)
   oval(16,17,12,12,tones[0])
   for(let j=0;j<30;j++){
    const a=j*2.4,r=Math.sqrt(1-j/31)*11,x=15+Math.cos(a)*r,y=15+Math.sin(a)*r,s=3+Math.floor(rand()*3)
    const t=Math.min(4,Math.max(1,Math.round(3.8-(x+y-18)*.074+rand())))
    oval(x,y+1,s,s,tones[t-1]);oval(x-1,y-1,s-1,s-1,tones[t])
    for(let l=0;l<11;l++)box(x+rand()*s*1.45-s,y+rand()*s*1.5-s,1+l%2,1,tones[t+(l%4?1:2)])
   }
  }else if(i<8){
   const blue=i===6,roof=blue?'#455363':i===5?'#674036':'#553c3c'
   plate(1,4,30,24,'#332c33','#97816c')
   for(let x=3;x<29;x+=4)box(x,6,3,19,x%3?'#614739':'#735143')
   if(i!==7){
    plate(0,3,32,21,roof,'#a39380')
    box(1,14,30,9,'#34262e')
    for(let x=2;x<=30;x+=3){
     box(x,5,1,8,blue?'#69717b':'#84564b');box(x,15,1,8,blue?'#384051':'#593939')
     for(let n=0;n<6;n++)dot(x+rand(),5+rand()*15,'#15172377')
    }
    box(0,12,32,2,ink);box(1,12,30,1,'#af8763')
    plate(5,6,6,6,'#574c4b');box(7,8,2,2,ink)
    plate(21,16,6,5,'#866653');box(23,18,3,2,'#263244')
    for(const x of [3,21]){box(x,24,6,3,ink);box(x+1,24,4,2,gold);dot(x+2,24,light)}
    plate(12,23,7,7,'#684432');box(14,24,3,5,ink);box(13,29,5,1,gold)
   }else{
    for(let n=0;n<60;n++)box(3+rand()*24,5+rand()*20,2,2,[edge,'#867062','#3c3034'][n%3])
    box(10,3,12,9,ink);box(1,17,14,2,'#87796e')
   }
  }else if(i===8){
   for(let n=0;n<84;n++)dot(2+rand()*26,2+rand()*26,n%3?edge:'#866853')
   oval(16,16,12,11,'#352929');oval(15,15,11,10,'#856552');oval(16,15,10,9,'#473537');oval(17,16,8,8,'#1b1b27')
   for(let n=0;n<22;n++)box(9+rand()*12,9+rand()*10,2,2,'#2b2530')
  }else if(i===9){
   for(let j=0;j<6;j++){let x=6+rand()*18,y=6+rand()*18;oval(x,y,6,5,edge);oval(x-1,y-2,5,4,'#514950');box(x-4,y-5,5,2,'#827877')}
  }else if(i===10){
   for(const [x,y] of [[2,4],[16,6],[9,16]]){plate(x,y,13,12,'#795439','#c6985a');for(let n=2;n<10;n++){dot(x+n,y+n,'#bb905e');dot(x+12-n,y+n,'#483635')}}
  }else if(i===11){
   for(let j=0;j<4;j++)plate(2+j%2*3,5+j*5,25,5,'#644330','#bb8056')
  }else if(i<14){
   box(2,6,27,20,ink);plate(2,8,27,16,'#4a5249')
   if(i===12){
    plate(2,7,15,18,'#604b3c');for(let n=4;n<16;n+=3)box(n,8,1,16,'#907257')
    plate(17,7,9,18,'#49554a');box(23,9,2,14,'#16212b');for(let y of [9,21])box(28,y,2,2,light)
   }else{for(let n=3;n<28;n+=3){box(n,6,1,3,'#615a51');box(n,23,1,3,'#615a51')}oval(14,16,8,6,edge);oval(13,15,7,5,'#684739');box(16,15,16,2,ink)}
  }else if(i===14){
   for(let y=0;y<2;y++)for(let x=0;x<3;x++)plate(x*9+y*3,10+y*5,10,6,'#968468','#c0ad86')
  }else{oval(16,16,13,13,ink);oval(16,16,12,12,'#908475');oval(16,16,9,9,'#142337');box(2,14,28,3,'#604336')}
  sprites.set(key,c);return c
 }
 function stamp(c,i,x,y,s,a){
  const art=sprite(i,Math.floor(Math.abs(a)*7)%5)
  c.save();c.translate(x,y);c.rotate(a);c.imageSmoothingEnabled=false
  c.shadowColor='#090a17d9';c.shadowBlur=2;c.shadowOffsetX=s*.14;c.shadowOffsetY=s*.22
  c.drawImage(art,-s/2,-s/2,s,s)
  c.shadowColor='transparent'
  if(i>=4&&i<=6){
   const g=c.createRadialGradient(0,s*.38,0,0,s*.38,s*.96)
   g.addColorStop(0,'#ffaf48be');g.addColorStop(.38,'#ff80284c');g.addColorStop(1,'#ee6c2000')
   c.fillStyle=g;c.fillRect(-s,s*.21,2*s,1.2*s)
  }
  c.restore()
 }
 function base(c,crossing){
  c.fillStyle=texture(c,0);c.fillRect(0,0,1920,1280)
  const rand=rng(941)
  for(let j=0;j<2000;j++){
   c.fillStyle=j%2?'#142b2b21':'#8880491c'
   c.fillRect(Math.floor(rand()*960)*2,Math.floor(rand()*640)*2,14+Math.floor(rand()*62),4+Math.floor(rand()*16))
  }
  if(!crossing)return
  for(let j=0;j<600;j++){
   const side=j%2,x=rand()*550,y=rand()*500
   if(x+y<560)stamp(c,j%4,side?1920-x:x,side?1280-y:y,35+rand()*60,rand()*6)
  }
  function path(p,k,w){
   c.beginPath();for(const [x,y] of p)c.lineTo(x*4,y*4)
   c.lineJoin='round';c.lineWidth=w+12;c.strokeStyle='#887158';c.stroke()
   c.lineWidth=w;c.strokeStyle=texture(c,k);c.stroke()
  }
  path([[351,-5],[320,104],[337,141],[301,216],[330,325]],3,132)
  path([[-5,150],[82,152],[165,158],[225,145],[330,136],[400,119],[486,10]],5,44)
  for(const [x,y] of [[87,112],[137,87],[129,146],[156,193],[188,160],[208,130],[210,264],[232,282],[280,159]])stamp(c,4+x%3,x*4,y*4,79,0)
 }
 function finish(c,crossing=false){
  c.save();c.globalCompositeOperation='destination-over';base(c,crossing);c.restore()
  const small=canvas(960,640),g=small.getContext('2d')
  g.drawImage(c.canvas,0,0,960,640)
  const shade=g.createRadialGradient(480,304,150,480,304,570)
  shade.addColorStop(0,'#15122910');shade.addColorStop(.7,'#10132b33');shade.addColorStop(1,'#07091ad4')
  g.fillStyle=shade;g.fillRect(0,0,960,640)
  c.imageSmoothingEnabled=false;c.drawImage(small,0,0,1920,1280)
 }
 return {texture,stamp,finish,sprite}
})()

// Blackwater freight exchange. Geometry is shared by occlusion and tactical sampling.
window.yard84=(ctx,mask)=>{
 const w=960,h=640,ground=document.createElement('canvas')
 ground.width=w;ground.height=h
 const g=ground.getContext('2d'),m=mask.c.getContext('2d'),walls=[]
 let seed=9479
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pick=a=>a[Math.floor(rnd()*a.length)]
 const rect=(x,y,a,b,k)=>{g.fillStyle=k;g.fillRect(Math.floor(x),Math.floor(y),a,b)}
 const ink='#10111b',black='#060713'
 function block(x,y,a,b,id=8){
  m.fillStyle='rgb('+((id+1)*16)+',0,0)';m.fillRect(x*2,y*2,a*2,b*2)
  if(id===8)walls.push([x,y,a,b])
 }
 function plate(x,y,a,b,k,edge='#9e9392'){
  rect(x+4,y+6,a,b,'#09071798');rect(x,y,a,b,black)
  rect(x+2,y+2,a-4,b-4,k);rect(x+2,y+1,a-4,1,edge);rect(x+1,y+2,1,b-4,edge)
 }
 function cracks(x,y,n){
  for(let i=0;i<n;i++){
   x+=pick([-2,-1,1,2]);y+=pick([0,1,1,1,2])
   rect(x,y,3,2,'#1f1c2ac7');rect(x,y+2,2,1,'#b3a49e66')
   if(i%12===0&&n>7)cracks(x+2,y-4,6)
  }
 }
 rect(0,0,w,h,'#51515d')
 for(let y=0;y<h;y+=32)for(let x=0;x<w;x+=32){
  rect(x,y,31,31,pick(['#5a5963','#565661','#5e5b65','#605e68']))
  rect(x+1,y,30,1,'#79748155')
 }
 for(let i=0;i<4000;i++){
  const x=rnd()*w,y=rnd()*h
  for(let j=0;j<9;j++)rect(x+rnd()*11,y+rnd()*9,1+Math.floor(rnd()*5),1+Math.floor(rnd()*3),pick(['#aca6ae24','#25283228','#27263127']))
 }
 for(let j=0;j<80;j++)cracks(rnd()*w,rnd()*h,14)
 for(let x=0;x<w;x+=42)for(const y of [275,354])rect(x,y,21,3,'#cfb071')
 for(let x=0;x<w;x+=60)for(const y of [62,524])rect(x,y,2,47,'#b99860')
 for(let x=0;x<w;x+=6)for(const y of [25,594])rect(x,y,4,21,'#3c3131')
 for(let y of [29,41,598,610]){rect(0,y,w,4,ink);rect(0,y,w,1,'#a39381')}
 for(let j=0;j<1350;j++){
  const x=rnd()*w,y=rnd()*h,k=pick(['#39323d','#aba391','#323445','#302834'])
  rect(x,y,4,3,'#211c293d');rect(x,y,3,2,k)
 }
 for(let n=0;n<18;n++){
  const x=rnd()*w,y=rnd()*h
  for(let j=0;j<8;j++){
   const a=x+j*6,b=y+j*3+j%2*4
   rect(a,b,4,2,'#241a26ab');rect(a+1,b+2,2,1,'#2b2130ab')
  }
 }
 function box(x,y,vertical,tone){
  const a=vertical?46:112,b=vertical?112:46
  block(x,y,a,b)
  g.save();g.translate(x+(vertical?a:0),y);if(vertical)g.rotate(Math.PI/2)
  const [base,lit,dark]=[['#434e3c','#849061','#27382d'],['#814538','#bb7954','#512f30'],['#455366','#8b9eaa','#283147'],['#6f5f4a','#bda47a','#463830']][tone]
  plate(0,0,112,46,base,lit)
  for(let j=6;j<107;j+=6){
   rect(j,4,4,37,dark);rect(j,5,1,35,lit);rect(j+1,6,1,34,base)
  }
  for(let j=0;j<155;j++)rect(3+rnd()*102,4+rnd()*36,2,1,pick(['#30263487','#ded6b32d']))
  for(const u of [2,104])for(const v of [1,40]){rect(u,v,6,4,dark);rect(u,v,5,1,lit)}
  rect(83,7,18,8,'#1e2330');rect(85,9,13,2,'#e0bd8e');rect(85,12,7,1,'#d3bf9c')
  g.restore()
 }
 for(const args of [[16,78,0,2],[16,132,0,1],[186,55,1,0],[240,80,1,3],[371,61,0,1],[403,113,0,0],[652,61,1,0],[706,82,1,2],[843,87,0,3],[813,144,0,1],[121,214,0,0],[440,187,0,2],[741,222,0,3],[0,384,0,2],[149,352,1,3],[206,390,1,0],[391,393,0,1],[381,448,0,3],[612,488,0,1],[773,378,1,0],[829,370,1,1],[843,525,0,2],[347,537,0,0],[20,517,0,3]])box(...args)
 function shed(x,y){
  rect(x-5,y-5,145,123,'#191720')
  for(let i=0;i<13;i++)for(let j=0;j<11;j++)rect(x+i*10,y+j*10,9,9,pick(['#76625a','#876b5f','#685755']))
  for(const [a,b,c,d] of [[0,0,130,7],[0,7,7,104],[123,7,7,104],[7,104,40,7],[80,104,44,7],[65,7,5,48]]){
   plate(x+a,y+b,c,d,'#443741');block(x+a,y+b,c,d)
  }
  for(const i of [9,31,84,103]){plate(x+i,y+12,18,32,'#786859');rect(x+i+3,y+15,12,8,'#b59b7a')}
  plate(x+13,y+62,18,36,'#777b79');rect(x+17,y+68,10,7,ink);rect(x+17,y+68,8,2,'#b5e5e5')
  for(let i=0;i<3;i++)pixel84.stamp(g,10,x+94+i*7,y+79,23,i*.4)
 }
 shed(17,462);shed(813,9)
 for(const [x,y] of [[289,220],[429,280],[551,352],[668,236],[102,301],[868,339],[320,452],[603,159],[539,539],[707,414],[81,211],[236,526]]){
  for(let i=0;i<6;i++)pixel84.stamp(g,pick([9,10,10,11]),x+rnd()*29-14,y+rnd()*24-12,23+rnd()*12,rnd()*2)
  block(x-23,y-22,46,44,3)
 }
 for(const [x,y,a] of [[495,265,.1],[557,439,-.27],[130,241,1.2],[911,270,1.6],[301,118,-.4]]){
  pixel84.stamp(g,12,x,y,58,a);block(x-23,y-21,46,42,3)
 }
 for(const [x,y] of [[322,288],[667,325],[580,72],[228,211],[506,504]]){
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x-48,y-62,x-34,y+32,x-65,y+9);g.strokeStyle='#dcb85d';g.lineWidth=1.5;g.stroke()
  plate(x-74,y+3,13,12,'#2c302f');rect(x-71,y+5,6,5,'#d49e52')
 }
 // Modulate the floor with shadowed pools of light, preserving its original colours.
 const lit=document.createElement('canvas');lit.width=w;lit.height=h
 const l=lit.getContext('2d');l.fillStyle='#39384a';l.fillRect(0,0,w,h)
 const lamps=[[316,287,169,'#d7eaff'],[675,330,166,'#d7e5ff'],[183,207,147,'#ff9769'],[534,369,169,'#ffd395'],[754,499,135,'#7686ff'],[350,520,160,'#ff9359'],[567,103,182,'#fc9972'],[88,530,100,'#ffd498'],[878,77,109,'#f9c891'],[88,330,148,'#84b2ed'],[904,335,138,'#ff9e74'],[393,242,100,'#9caef3']]
 for(const [x,y,r,tint] of lamps){
  l.save();l.beginPath()
  const angles=[]
  for(let j=0;j<80;j++)angles.push(j*Math.PI/40-Math.PI)
  for(const [a,b,c,d] of walls)for(const u of [a,a+c])for(const v of [b,b+d]){
   const t=Math.atan2(v-y,u-x);angles.push(t-.0001,t+.0001)
  }
  for(const t of angles.sort((a,b)=>a-b)){
   const dx=Math.cos(t)||1e-8,dy=Math.sin(t)||1e-8
   let dist=r
   for(const [a,b,c,d] of walls){
    const u=(a-x)/dx,v=(a+c-x)/dx,i=(b-y)/dy,j=(b+d-y)/dy
    const start=Math.max(Math.min(u,v),Math.min(i,j))
    if(start>0&&start<Math.min(dist,Math.max(u,v),Math.max(i,j)))dist=start
   }
   l.lineTo(x+dx*dist,y+dy*dist)
  }
  l.closePath();l.clip();l.globalCompositeOperation='lighter'
  const glow=l.createRadialGradient(x,y,0,x,y,r)
  glow.addColorStop(0,tint);glow.addColorStop(.5,tint+'a9');glow.addColorStop(1,tint+'00')
  l.fillStyle=glow;l.fillRect(x-r,y-r,2*r,2*r);l.restore()
 }
 g.globalCompositeOperation='multiply';g.drawImage(lit,0,0);g.globalCompositeOperation='source-over'
 for(const [x,y,r,tint] of lamps){
  rect(x-1,y-15,3,17,ink);rect(x-6,y-17,13,4,'#effeff')
  const glow=g.createRadialGradient(x,y-15,0,x,y-15,r*.49)
  glow.addColorStop(0,tint+'a8');glow.addColorStop(.23,tint+'40');glow.addColorStop(1,tint+'00')
  g.fillStyle=glow;g.fillRect(x-r,y-r,r*2,r*2)
 }
 ctx.imageSmoothingEnabled=false;ctx.drawImage(ground,0,0,1920,1280)
}
