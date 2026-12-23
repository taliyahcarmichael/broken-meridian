// Seeded relief chart. Coordinates describe the story layout, not geographic distance.
function atlas(canvas){
 const c=canvas.getContext('2d')
 let seed=2638
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const grid=Array.from({length:65536},rand),mix=(a,b,t)=>a+(b-a)*t*t*(3-2*t)
 function noise(x,y,s){
  x/=s;y/=s
  const i=Math.floor(x)+256*Math.floor(y)
  return mix(mix(grid[i],grid[i+1],x%1),mix(grid[i+256],grid[i+257],x%1),y%1)
 }
 const w=canvas.width,h=canvas.height,img=c.createImageData(w,h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const v=1.6*noise(x,y,317)+.78*noise(x,y,130)+.27*noise(x,y,68)+.083*noise(x,y,32)+.024*noise(x,y,17)
  const ridge=v*12%1
  const t=v*12+rand()*12-8+(ridge<.08?32:ridge<.17?10:0)
  const i=4*(y*w+x)
  img.data[i]=15+t;img.data[i+1]=29+t;img.data[i+2]=28+t*.77;img.data[i+3]=255
 }
 c.putImageData(img,0,0);c.scale(2,2)
 const line=(d,color,width=1,dash=[])=>{c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.stroke(new Path2D(d))}
 const river='M520 -10 Q500 41 515 64 T488 101 Q425 122 459 143 T432 191 C360 215 443 260 376 288 S350 333 334 368 Q329 389 280 401 T228 480'
 for(const [color,n] of [['#94ae9f88',14],['#162d30',12],['#345355',9],['#6b8f8e77',1]])line(river,color,n)
 line('M393 251 Q345 205 300 231 T228 224 T129 191 T-5 165','#5d8179',3)
 for(let i=0;i<32;i++){
  const x=rand()*950,y=rand()*470
  for(let j=0;j<52;j++){
   const a=rand()*6.28,r=rand()*60
   const u=x+Math.cos(a)*r,v=y+Math.sin(a)*r*.53
   line('M'+u+' '+v+'l3 -6 3 6m-3 -3v5','#0f1c19a8',.9)
  }
 }
 const rail='M-5 345 L136 291 L234 290 L436 189 L535 185 L717 89 L955 104'
 line(rail,'#0c1515ab',2);line(rail,'#1017169a',6,[1,6])
 for(let i=0;i<12;i++){
  const x=i*80
  line('M'+x+' 0v470','#d4be8535',.65)
  line('M0 '+x+'h950','#d4be8535',.65)
  for(let j=0;j<6;j++)line('M'+(x-3)+' '+j*80+'h6m-3 -3v6','#c3c29c65',.8)
 }
 c.fillStyle='#d4c39365';c.font='italic 12px Georgia';c.letterSpacing='3px'
 for(const [t,x,y,a] of [['S I L T   R I D G E',70,395,-.14],['NORTH CUT',680,80,-.12],['FALLOW WOOD',460,411,.05],['K E L   R.',385,179,-.49]]){
  c.save();c.translate(x,y);c.rotate(a);c.fillText(t,0,0);c.restore()
 }
 const g=c.createRadialGradient(475,235,100,475,235,545)
 g.addColorStop(0,'#060d090e');g.addColorStop(1,'#03080892');c.fillStyle=g;c.fillRect(0,0,950,470)
 c.translate(886,363);c.strokeStyle='#d3bd81a8';c.fillStyle=c.strokeStyle;c.beginPath();c.arc(0,0,20,0,6.29);c.stroke()
 for(let i=0;i<4;i++){line('M-4 0L0 -29L4 0','#d3bd81a8');c.fill(new Path2D('M-4 0L0 -29V0Z'));c.rotate(Math.PI/2)}
 c.fillText('N',-5,-34)
}
// A small ink field sketch drawn directly in the report.
function sketch(name){
 let seed=842
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const trees=(x,w,y,h)=>Array.from({length:Math.ceil(w/3)},()=>{
  const a=x+rnd()*w,b=h*(.3+rnd()*.8)
  return '<path transform="translate('+a+' '+y+') scale('+b/60+')" d="M0-60l-4 16 2-1-6 12 4-1-7 16 5-2-8 15 13-3v9h2v-9l13 3-8-15 5 2-7-16 4 1-6-12 2 1Z"/>'
 }).join('')
 const hatch=Array.from({length:260},()=>{let x=rnd()*360,y=105+rnd()*48;return '<path d="M'+x+' '+y+'l'+(rnd()*19+1)+' -1" stroke="#514735" opacity="'+rnd()*.6+'"/>'}).join('')
 return `<svg class="sketch" viewBox="0 0 360 154" preserveAspectRatio="xMidYMid slice" aria-label="${name} field sketch">
 <path fill="#ae9e80" d="M0 86L48 34 66 50 103 21 114 15 136 43 150 37 206 78 265 31 303 64 360 33V124H0Z"/>
 <path fill="#e7dabf" d="M66 50L114 15 136 43 115 29 108 44 109 27 83 55 87 41ZM225 63L265 31 303 64 266 40 251 57 255 45Z"/>
 <g fill="#8b826c">${trees(0,360,98,29)}</g>
 <g fill="#534e3d">${trees(0,112,116,76)}${trees(276,84,116,85)}</g>
 <path fill="#746449" d="M0 110L360 99V154H0Z"/><path fill="#d8c7a4" d="M213 100L228 100 321 154H98Z"/>
 <g fill="#272b25" stroke="#272b25"><path d="M53 122V42H55V122M39 49H68M40 45V50M65 45V50M313 113V60H315V113M303 64H327"/>
 <path fill="none" d="M0 35Q23 50 41 46Q99 86 153 59Q232 99 304 64Q340 81 360 69M65 47Q114 80 154 56"/>
 <path d="M109 111V82L126 71 151 82V110Z"/><path fill="#aa9471" d="M115 89H122V96H115ZM129 89H136V96H129Z"/>
 <path d="M149 110L155 53H158L153 110ZM185 110L179 53H176L182 110Z"/>
 <path fill="none" stroke-width="2" d="M154 59L182 104M179 59L151 104M167 51V8M162 45V23"/>
 <path d="M148 57V36L167 31 186 36V57Z"/><path fill="#ddcd9c" d="M151 39H183V48H151Z"/><path d="M161 38V49M174 38V49M143 56H190V59H143Z"/>
 <path d="M248 109V71L257 61 297 65 307 76V110Z"/><path fill="#ad9976" d="M252 78H302V106H252Z"/><path d="M259 81H270V91H259ZM273 81H281V91H273ZM287 82H298V107H287Z"/>
 <path stroke-width="3" d="M241 113V90M242 94L181 100"/><path stroke="#bfaa83" stroke-width="3" stroke-dasharray="6 5" d="M241 94L181 100"/>
 <path fill="none" d="M165 151L213 109M152 151L210 109M274 151L229 109"/>
 <path d="M0 129L98 115 164 117 102 149 0 154ZM360 120L281 114 247 117 327 154H360Z"/></g>
 ${hatch}<g fill="#272a22">${trees(0,42,140,115)}${trees(330,30,142,114)}</g></svg>`
}
