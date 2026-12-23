bmEdition.watch(pixel=>{
 document.documentElement.classList.toggle('arc154',pixel)
 requestAnimationFrame(()=>{layout();document.fonts.ready.then(layout)})
})
