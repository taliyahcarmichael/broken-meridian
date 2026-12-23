// One 16-bit row per line of each monochrome sprite.
const sprite={
 start:'6000 7ce0 7ff8 7ff8 7ff8 7ff8 7ff8 73f8 6060 6000 6000 6000 6000 f000',
 camp:'0240 03c0 0180 03c0 07e0 07e0 0ff0 0e70 1e78 1c38 3c3c 381c 781e ffff',
 fuel:'3fc0 7fe0 7fe4 4066 4063 4063 7fe3 7fff 7ff3 7ff3 7ff3 7ff3 7fee 7fe0 fff0',
 combat:'c003 e007 f00f 781e 3c3c 1e78 0ff0 07e0 03c0 27e4 3ffc 1c38 3c3c 762e e007 4002',
 pirate:'07e0 1ff8 3ffc 3ffc 339c 2184 339c 3e7c 1ff8 0bd0 0000 e007 781e 0ff0 781e e007',
 tree:'0180 0180 03c0 07e0 0ff0 03c0 07e0 0ff0 1ff8 07e0 0ff0 1ff8 3ffc 7ffe 0180 0180',
 alert:'0180 03c0 03c0 07e0 0660 0e70 0e70 1e78 1e78 3ffc 3e7c 7e7e 7ffe ffff',
 stop:'0180 03c0 07e0 0ff0 1ff8 3ffc 7ffe ffff 3ffc 3ffc 3c3c 3c3c 3c3c 3c3c 3c3c',
 fish:'0000 0000 0380 87e0 cffc fffe 7ff7 3ff7 3fff 7ffe fffc c7f0 83c0 0000',
 watch:'0000 0000 07e0 1ff8 381c 67e6 cff3 cc73 ccf3 67e6 381c 1ff8 07e0',
 truck:'0000 0000 ffc0 fffc ffe6 ffe6 ffe3 ffe3 ffff ffff ffff 381c 2814 381c',
 tool:'007c 00f0 01e0 01e1 01e3 01ff 03ff 07fe 0ffc 1f00 3e00 7c00 f800 d000 e000 4000',
 cross:'0000 03c0 03c0 03c0 03c0 7ffe 7ffe 7ffe 7ffe 7ffe 7ffe 03c0 03c0 03c0 03c0',
 sleep:'0380 0f00 1e00 3c00 7c00 7c00 7800 7800 7c00 7e00 3f02 3ffe 1ffc 0ff8 03e0',
 water:'0180 0180 03c0 03c0 07e0 07e0 0ff0 1ff8 1ff8 3ffc 33fc 33fc 19f8 1cf8 07e0',
 food:'0000 0000 ffff ffff 8001 bffd 9ff9 8ff1 8661 8ff1 9ff9 bffd 8001 ffff ffff',
 route:'0000 1e0e 7f3e ff7f f77f f77f f77f f77f f77f f77f f77f f77f 7e7e 7078',
 skull:'03c0 0ff0 1ff8 3ffc 3ffc 339c 2184 2184 339c 1ff8 0e70 07e0 05a0 05a0',
 fire:'0100 0180 01c0 01e0 09e0 0ff0 1ff4 1ffc 3ffc 3efc 3c7c 3c3c 381c 1818 0810',
 radio:'0180 1998 318c 6426 6db6 6426 318c 1998 0180 03c0 03c0 0660 0660 0ff0 0c30 1818',
 sun:'0180 2184 318c 0000 07e0 0ff0 0ff0 eff7 eff7 0ff0 0ff0 07e0 0000 318c 2184 0180',
 cloud:'0000 07c0 0fe0 1ff0 3ffc 7ffe ffff ffff 7ffe 0000 0c66 18cc 3198 0000 0c60 18c0'
}
const labels={start:'Departure',camp:'Camp',stop:'Settlement',fuel:'Refuel',truck:'Convoy',combat:'Combat',pirate:'Pirate ambush',fish:'Fishing',tree:'Foraging',tool:'Repairs',food:'Scrounging',watch:'Recon',cross:'Medical',water:'Water',radio:'Radio',fire:'Fire',alert:'Danger',skull:'Casualty',sleep:'Rest',route:'Detour'}
function glyph(k){
 const d=sprite[k].split(' ').map((row,y)=>{let path=''
 for(let x=0;x<16;x++)if(parseInt(row,16)&(1<<(15-x)))path+='M'+x+' '+y+'h1v1h-1Z'
 return path}).join('')
 return '<svg aria-hidden="true" class="ico" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="currentColor" d="'+d+'"/></svg>'
}
function panorama(a){
 const c=document.querySelector('#horizon').getContext('2d'),hour=+clock(a).slice(0,2),night=hour<5||hour>=20,storm=['Rain','Snow','Dust storm'].includes(a.sky)
 const colors=night?['#1d201b','#373d31','#666952','#4e5444']:a.sky==='Dust storm'?['#583d32','#92603e','#cc8141','#e4b968']:a.sky!=='Clear'?['#404641','#626a62','#879083','#a5aa97']:hour<8||hour>=17?['#36372b','#757157','#aa8054','#dfb879']:['#5d624c','#92977a','#b6b08d','#e2d7a2']
 let seed=202;const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<4;i++){c.fillStyle=colors[i];c.fillRect(0,i*9,256,12)}
 c.fillStyle=night?'#cedbe7':'#ffda8c'
 if(a.sky==='Clear')for(let i=-6;i<=6;i++){const n=Math.round(Math.sqrt(40-i*i));c.fillRect(162-n,19+i,n*2,1)}
 if(night&&a.sky==='Clear')c.fillRect(173,14,4,4)
 c.fillStyle=storm?'#403c2d8a':'#fdf0bb44'
 for(let i=0;i<28;i++)c.fillRect(rnd()*256|0,rnd()*20|0,5+rnd()*36|0,1+rnd()*3|0)
 for(let i=0;i<3;i++){
 c.fillStyle=['#595b45','#363e2e','#20281c'][i]
 for(let x=0;x<256;x++){
 const y=27+i*7+Math.sin(x*.066+i*12)*4+Math.sin(x*.14+i)*2+rnd()*2|0
 c.fillRect(x,y,1,48)
 if(i&&rnd()<.16){const h=rnd()*(i===2?14:6)|0;for(let j=0;j<h;j++){const w=j>>2;c.fillRect(x-w,y-h+j,1+2*w,1)}}
 }}
 c.fillStyle='#11150d'
 for(const [x,y] of [[60,12],[110,21],[208,9]]){
 c.fillRect(x,y,2,44);c.fillRect(x-4,y+3,10,2);c.fillRect(x-3,y+7,8,1)
 }
 for(let x=0;x<256;x++){
 const l=x<60?[-20,60,13,12]:x<110?[60,110,12,21]:x<208?[110,208,21,9]:[208,280,9,16]
 const f=(x-l[0])/(l[1]-l[0]);c.fillRect(x,3+l[2]+f*(l[3]-l[2])+Math.sin(f*Math.PI)*7|0,1,1)
 }
 if(storm){c.fillStyle='#ece6c966';for(let i=0;i<98;i++)c.fillRect(rnd()*256|0,rnd()*48|0,1,a.sky==='Snow'?1:3)}
}
