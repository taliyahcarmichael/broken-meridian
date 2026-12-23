;(()=>{
 const label=document.createElement('label')
 label.id='stock151'
 label.textContent='Paper '
 const choice=document.createElement('select')
 for(const [key,name] of Object.entries({olive:'Olive file',kraft:'Kraft ledger',carbon:'Carbon copy',original:'Build 150'})){
  choice.add(new Option(name,key))
 }
 label.append(choice)
 document.querySelector('#printSwitch150').before(label)
 const pref='bm.office.paper151'
 try{choice.value=localStorage.getItem(pref)||'olive'}catch{}
 function change(){
  if(!choice.value)choice.selectedIndex=0
  document.documentElement.dataset.stock=choice.value
 }
 choice.onchange=()=>{
  change()
  try{localStorage.setItem(pref,choice.value)}catch{}
 }
 change()
})()
