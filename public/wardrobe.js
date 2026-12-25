// Registered to the 793 × 1983 base plates. Slot numbers follow workshop172.
window.standardUniform=function(body,outfit={},gear={}){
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
 // Keep the pack behind the sleeve and the shoulder webbing above it.
 const rig=sex+'gear',soft=sex+'flak'
 if(gear.packType){
  // Bridge the narrow space between the shoulder and bag when sleeves are absent.
  if(!torso&&!outer){
   html+='<path fill="#33261c" stroke="#161412" stroke-width="5" d="'+(m?'M121 488L148 459L118 649L87 637Z':'M155 522L187 469L158 678L134 672Z')+'"/>'
   if(gear.packType!=='scoutPack')html+='<path fill="#422f21" d="'+(m?'M117 419L254 312L228 348L124 460Z':'M113 429L268 339L242 388L161 531Z')+'"/>'
  }
  const scout=gear.packType==='scoutPack',large=gear.packType==='expeditionPack'
  if(scout)add('pack',soft,m?
   '28,468 129,470 122,540 104,553 97,588 115,604 101,680 20,680':
   '83,503 170,504 163,560 154,616 174,625 154,706 80,710')
  else{
   if(large)html+='<g transform="translate(-26 -52) scale(1.08 1.12)">'
   add('pack',rig,m?
    '19,275 277,289 259,319 174,356 145,395 127,458 122,513 97,577 112,614 98,773 11,770':
    '34,296 282,301 280,337 204,380 177,430 167,520 151,587 167,620 143,820 23,827',large?'brightness(.83)':'')
   if(large)html+='</g>'
  }
 }
 if(outer)add('outer',sex+'coat',m?
 '87,650 97,613 140,405 195,345 223,258 302,239 432,280 690,280 692,932 579,939 554,887 425,898 211,892 193,924 76,952 87,723':
 '120,825 139,674 156,556 163,452 209,390 225,297 298,280 419,310 722,315 717,961 581,969 568,897 418,910 219,898 202,963 110,970',['','','sepia(.65) brightness(1.3)','sepia(1) saturate(3) brightness(2.1)'][outer])
 if(gear.vest){
  if(gear.plate)add('plate',rig,m?
   '205,339 240,319 273,325 324,383 356,442 459,441 472,412 467,333 504,345 529,403 517,476 530,555 536,586 532,728 489,741 263,735 229,724 228,603 259,563 291,542 312,482 274,396 236,346':
   '243,346 281,338 320,369 370,448 461,451 473,383 494,396 501,466 527,526 535,617 532,733 316,745 253,719 254,608 302,610 308,550 339,475 294,393')
  else add('flak',soft,m?
   '255,319 284,337 324,380 387,416 422,418 457,398 472,361 491,372 524,456 530,537 521,609 528,760 431,775 237,765 224,600 237,536 265,442':
   '267,361 298,377 325,382 379,423 425,453 455,396 468,376 505,405 533,501 512,637 531,744 451,761 268,749 282,669 263,557 288,458')
 }
 if(gear.packType){
  add('strap',soft,m?
   '198,345 213,328 251,317 276,333 300,404 288,412 293,458 267,516 236,548 239,522 261,473 265,415 253,408 229,350':
   '225,378 248,360 273,361 295,389 307,447 297,492 264,558 266,509 273,472 263,410 243,383')
  add('strap-right',soft,m?
   '456,324 501,342 537,407 535,506 519,454 516,416 499,411 485,371':
   '467,368 491,376 519,395 541,475 530,507 508,425 490,394')
 }
 if(outfit.face)add('mask',rig,m?
  '306,154 343,128 435,117 461,137 466,203 507,218 513,260 482,300 440,287 437,269 413,292 385,289 300,237 294,215 317,226':
  '292,151 376,120 433,126 462,151 464,216 449,248 471,234 516,246 515,295 481,332 439,319 437,295 409,323 373,311 302,267 296,243 318,254')
 if(gear.helmet)add('helmet',soft,m?
  '236,12 487,12 478,159 448,169 446,124 407,117 342,123 289,160 282,205 240,207':
  '212,10 500,10 498,177 461,199 451,130 385,126 330,137 267,177 247,223 211,220')
 return html+'</svg>'
}
