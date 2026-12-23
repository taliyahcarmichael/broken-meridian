;(()=>{
 const toggle=document.createElement('button')
 toggle.type='button'
 document.querySelector('header').append(toggle)
 let pixel=true
 try{pixel=localStorage.getItem('bm.archives.skin')!=='classic'}catch{}
 function apply(){
  document.documentElement.classList.toggle('arc154',pixel)
  toggle.textContent=pixel?'Classic':'Pixel UI'
  requestAnimationFrame(()=>{layout();document.fonts.ready.then(layout)})
 }
 toggle.onclick=()=>{
  pixel=!pixel
  apply()
  try{localStorage.setItem('bm.archives.skin',pixel?'pixel':'classic')}catch{}
 }
 apply()
})()
