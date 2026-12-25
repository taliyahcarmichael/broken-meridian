// Registered to the 793 × 1983 base plates. Slot numbers follow workshop172.
window.standardUniform=function(body,outfit={}){
 if(body!=='Male'&&body!=='Female')return ''
 const sex=body.toLowerCase(),m=body==='Male'
 const {torso=3,legs=3,feet=3,outer=0}=outfit
 let html='<svg class="model" viewBox="0 0 793 1983" aria-label="'+body+' clothing">'
 function add(id,file,path='',filter=''){
  const clip=path?'clip-path:polygon('+path.split(' ').map(v=>v.split(',').map(n=>n+'px').join(' ')).join(',')+');':''
  html+='<image data-layer="'+id+'" width="793" height="1983" href="'+location.origin+'/'+file+'.webp" style="'+clip+'filter:'+(filter||'none')+'"/>'
 }
 add('base','base-'+sex)
 const shade=['','sepia(.66) brightness(1.42)','grayscale(.75) brightness(.72)','']
 if(torso&&!outer)add('torso',sex+'kit',m?
 '40,264 294,264 430,282 729,282 729,613 493,645 543,758 483,780 236,769 227,636 40,600':
 '80,311 443,311 700,362 700,630 505,662 539,752 427,768 260,751 263,650 76,610',shade[torso])
 if(legs||outer===3)add('legs',sex+'kit',m?
 '257,766 425,778 527,765 589,1110 599,1580 363,1583 247,1592 40,1592 42,1076 210,1067 223,943':
 '282,751 417,763 529,754 610,1069 600,1581 365,1583 250,1596 52,1590 80,1118 183,1110 215,1080 220,982',outer===3?'sepia(1) brightness(1.7)':shade[legs])
 if(feet)add('feet',sex+'kit',m?'40,1591 256,1591 364,1581 686,1581 686,1983 40,1983':'40,1590 263,1595 372,1581 690,1581 690,1983 40,1983',shade[feet])
 if(outer)add('outer',sex+'coat',m?
 '40,239 302,239 432,280 690,280 692,932 579,939 554,887 425,898 211,892 193,924 68,952':
 '56,280 298,280 419,310 722,315 717,961 581,969 568,897 418,910 219,898 202,963 50,970',['','','sepia(.65) brightness(1.3)','sepia(1) saturate(3) brightness(2.1)'][outer])
 return html+'</svg>'
}
