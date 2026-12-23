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
