;(()=>{
 const paper=document.documentElement
 const switcher=document.createElement('button')
 switcher.id='printSwitch150'
 switcher.type='button'
 document.querySelector('header').append(switcher)
 let active=true
 try{active=localStorage.getItem('bm.office.skin')!=='classic'}catch{}
 function apply(){
  paper.classList.toggle('field150',active)
  switcher.textContent=active?'Classic':'Pixel UI'
 }
 switcher.onclick=()=>{
  active=!active
  apply()
  try{localStorage.setItem('bm.office.skin',active?'pixel':'classic')}catch{}
 }
 apply()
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
})()
