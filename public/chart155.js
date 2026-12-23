// Keep the native relief tiles intact so changing themes needs no resurvey.
window.bmChart155=(()=>{
 let active=true
 try{active=localStorage.getItem('bm.chart.skin')!=='classic'}catch{}
 const root=document.documentElement,button=document.createElement('button'),tiles=new WeakMap()
 button.type='button'
 button.id='skin155'
 document.querySelector('header').append(button)
 function apply(){
  root.classList.toggle('field155',active)
  button.textContent=active?'Classic':'Pixel UI'
  button.title=active?'Use the original chart room':'Use the field chart'
 }
 apply()
 function refresh(){
  if(!document.getElementById("map").clientWidth)return
  resize();dial();draw();locator()
  if(active)document.fonts.load('16px OrsaGrid').then(()=>{if(active){draw();dial()}})
 }
 button.onclick=()=>{
  active=!active
  apply()
  try{localStorage.setItem('bm.chart.skin',active?'field':'classic')}catch{}
  refresh()
 }
 window.addEventListener('load',refresh,{once:true})
 function terrain(source){
  if(!active||source.width<100)return source
  if(tiles.has(source))return tiles.get(source)
  const tile=document.createElement('canvas'),n=(source.width-2)/2
  tile.width=tile.height=n+2
  const pen=tile.getContext('2d')
  pen.drawImage(source,1,1,n*2,n*2,1,1,n,n)
  const pixels=pen.getImageData(1,1,n,n),v=pixels.data
  for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++,i+=4){
   const d=((x^y)&1)?2:-2
   const tint=v[i+2]>v[i]?1:.94
   for(let j=i;j<i+3;j++)v[j]=Math.round((v[j]*tint+d)/10)*10
  }
  pen.putImageData(pixels,1,1)
  tiles.set(source,tile)
  return tile
 }
 function gauge(c,z){
  c.setTransform(1,0,0,1,0,0)
  const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  box(0,0,420,254,'#10120f')
  box(6,6,408,242,'#4d4a37')
  box(10,10,400,234,'#20241c')
  box(24,24,372,128,'#0e100d')
  c.textAlign='center'
  c.font='30px OrsaGrid, monospace';c.fillStyle='#b4b291';c.fillText('CHART SCALE',210,64)
  c.font='60px OrsaGrid, monospace';c.fillStyle='#ecc079';c.fillText(z.toFixed(1)+'×',210,130)
  const limit=Math.round(Math.log(Math.max(1,z))/Math.log(200)*30)
  for(let i=0;i<=30;i++)box(26+i*12,169,8,i%5?20:34,i<=limit?'#dda858':'#746e51')
  c.font='21px OrsaGrid, monospace';c.fillStyle='#e0cd9d'
  c.fillText('WORLD',63,230);c.fillText('LOCAL',355,230)
 }
 return {get active(){return active},terrain,gauge}
})()
