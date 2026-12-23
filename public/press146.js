(()=>{
 const button=document.getElementById('print146'),paper=document.getElementById('paper')
 let field=true
 try{field=localStorage.getItem('bm.gazette.print')!=='classic'}catch{}
 function update(){
  paper.classList.toggle('print146',field)
  button.textContent=field?'Classic':'Pixel'
  button.title=field?'Show the original Gazette':'Show the pixel edition'
 }
 update()
 button.hidden=false
 button.onclick=()=>{
  field=!field
  update()
  try{localStorage.setItem('bm.gazette.print',field?'pixel':'classic')}catch{}
 }
 // Quantise the existing three news plates once. The CSS images remain the fallback.
 // Make one repeatable paper tile at CSS pixel scale, independent of story length.
 function paperStock(){
  const tile=document.createElement('canvas'),size=512
  tile.width=tile.height=size
  const pen=tile.getContext('2d')
  if(!pen)return
  let seed=148
  function random(){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   return seed/4294967296
  }
  const grain=pen.createImageData(size,size)
  for(let i=0;i<grain.data.length;i+=4){
   const value=128+(random()+random()-1)*64
   grain.data[i]=grain.data[i+1]=grain.data[i+2]=value
   grain.data[i+3]=255
  }
  pen.putImageData(grain,0,0)
  // Wrap the larger pulp variations across tile edges.
  for(const step of [8,32,64]){
   const patch=document.createElement('canvas')
   patch.width=patch.height=size/step
   const brush=patch.getContext('2d')
   if(!brush)return
   for(let y=0;y<patch.height;y++)for(let x=0;x<patch.width;x++){
    const c=Math.floor(random()*256)
    brush.fillStyle='rgb('+c+','+c+','+c+')'
    brush.fillRect(x,y,1,1)
   }
   pen.globalAlpha=.115
   pen.scale(step,step)
   pen.fillStyle=pen.createPattern(patch,'repeat')
   pen.fillRect(0,0,patch.width,patch.height)
   pen.resetTransform()
  }
  pen.globalAlpha=.64
  for(let i=0;i<3200;i++){
   const x=random()*size,y=random()*size
   const length=1+random()**4*8,angle=random()*Math.PI
   pen.strokeStyle=random()<.52?'#181818':'#f9f9f9'
   pen.lineWidth=.45+random()*.65
   pen.beginPath()
   pen.moveTo(x,y)
   pen.quadraticCurveTo(x+Math.cos(angle)*length/2,y+Math.sin(angle)*length/2+random()*2-1,x+Math.cos(angle)*length,y+Math.sin(angle)*length)
   pen.stroke()
  }
  paper.style.setProperty('--pulp','url('+tile.toDataURL('image/webp',.88)+')')
 }
 paperStock()
 const img=new Image()
 img.onload=()=>{
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
  if(!ctx)return
  const w=canvas.width=528,h=canvas.height=352
  ctx.drawImage(img,0,0,w,h)
  const pixels=ctx.getImageData(0,0,w,h),a=pixels.data
  const inks=[0x191b17,0x35362b,0x5a503b,0x876042,0xb77c49,0xd5a965,0xe7c58c,0xffedc1]
  const screen=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
  for(let i=0;i<a.length;i+=4){
   const x=i/4%w,y=Math.floor(i/4/w)
   const tone=(a[i]*.33+a[i+1]*.55+a[i+2]*.12)*.03125+screen[(y%4)*4+x%4]/16
   const ink=inks[Math.min(7,Math.floor(tone))]
   a[i]=ink>>16;a[i+1]=ink>>8&255;a[i+2]=ink&255
  }
  ctx.putImageData(pixels,0,0)
  paper.style.setProperty('--engraving','url('+canvas.toDataURL()+')')
 }
 img.src='/plates.webp'
})()
