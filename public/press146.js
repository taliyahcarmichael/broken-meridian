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
 // Stamp small pixel clusters and checkerboard patches on a fixed three-pixel grid.
 function paperStock(){
  const tile=document.createElement('canvas')
  tile.width=tile.height=576
  const pen=tile.getContext('2d')
  if(!pen)return
  let seed=149
  const pick=n=>{
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   return Math.floor(seed/4294967296*n)
  }
  const stamps=[['1'],['11'],['11',' 1'],[' 11','11'],['1 1',' 1 '],['  1 1',' 1 1 1','1 1 1',' 1 1'],[' 11','1111','  11']]
  for(let i=0;i<1140;i++){
   const x=pick(192),y=pick(192)
   const stamp=stamps[i<120?5+pick(2):pick(5)]
   pen.fillStyle=i<120?(pick(2)?'#b9a480':'#c6b38e'):['#b29c78','#ccb791','#b9a480','#c9b48f'][pick(4)]
   stamp.forEach((row,j)=>{
    for(let k=0;k<row.length;k++)if(row[k]==='1')
     pen.fillRect((x+k)%192*3,(y+j)%192*3,3,3)
   })
  }
  paper.style.setProperty('--pulp','url('+tile.toDataURL()+')')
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
