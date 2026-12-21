(()=>{
const T=window.THREE,canvas=document.querySelector('#room');
if(!T||innerWidth<941||!canvas.getContext('webgl2',{alpha:false,antialias:true}))return;
const gl=canvas.getContext("webgl2"),info=gl.getExtension("WEBGL_debug_renderer_info");if(info&&/swiftshader|llvmpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)))return;const renderer=new T.WebGLRenderer({canvas,antialias:true}),scene=new T.Scene(),camera=new T.OrthographicCamera(-80,80,50,-50,1,300);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.setSize(1920,1200,false);
camera.position.set(0,145,65);camera.lookAt(0,0,0);
const pi=Math.PI,draw=()=>renderer.render(scene,camera);
function put(parent,m,x,y,z){parent.add(m);m.position.set(x,y,z);return m}
const group=(x,z,angle=0)=>{let g=put(scene,new T.Group(),x,0,z);g.rotation.y=angle;return g};
function mat(color,metalness=.1,roughness=.62){return new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})}
function mesh(p,shape,m,x,y,z){let o=put(p,new T.Mesh(shape,m),x,y,z);o.castShadow=o.receiveShadow=true;return o}
const box=(p,m,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(p,m,x,y,z,r,h,b=r)=>mesh(p,new T.CylinderGeometry(r,b,h,48),m,x,y,z);
function rod(p,m,a,b,r){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),mid=A.lerp(B,.5),o=cyl(p,m,...mid.toArray(),r,v.length());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
function printed(fn){
 let c=document.createElement('canvas');c.width=c.height=512;fn(c.getContext('2d'));let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;let m=mat(0xffffff,0);m.map=t;return m
}
const brass=mat(0xba8d4c,.46,.32),steel=mat(0x79776d,.55,.32),iron=mat(0x272923,.25),dark=mat(0x100e0c),green=mat(0x45533b,.32,.28),cream=mat(0xeed9ae),red=mat(0x9a3520);
let wood=mat(0xe2cfbb,0);const table=box(scene,wood,0,-1,0,199,2,145);
new T.TextureLoader().load('/walnut.webp',t=>{t.colorSpace=T.SRGBColorSpace;wood.map=wood.bumpMap=t;wood.bumpScale=.12;wood.needsUpdate=true;render();canvas.style.opacity=1});
for(let x of [-78,78]){
 box(scene,iron,x,.1,0,3,.36,120);box(scene,steel,x,.3,0,.27,.1,120);
 for(let z=-50;z<55;z+=12)cyl(scene,brass,x,.39,z,.38,.2)
}
const lamp=group(-70,-19);
for(let [r,y,h,m] of [[9,1,2,iron],[8.6,2,.5,brass],[8.3,2.8,1.3,green],[4,4,2,iron],[2,6,3,brass]])cyl(lamp,m,0,y,0,r,h);
for(let a of [-1,1]){
 rod(lamp,green,[a,6,0],[a-1,18,-10],.65);
 rod(lamp,green,[a-1,18,-10],[a+13,29,-3],.65)
}
for(let [x,y,z] of [[0,6,0],[-1,18,-10],[13,29,-3]])rod(lamp,brass,[x-2.2,y,z],[x+2.2,y,z],1.25);
let head=put(lamp,new T.Group(),13,27,-2);head.rotation.z=.98;head.rotation.x=-.64;
const bulb=mat(0xffdd99);bulb.emissive.set(0xffae49);
cyl(head,green,0,0,0,3.6,7,10);cyl(head,brass,0,-3.5,0,10.15,.55);cyl(head,bulb,0,-3.88,0,9.8,.25);cyl(head,green,0,4,0,3.6,2);cyl(head,brass,0,5.3,0,2,.8);
cyl(lamp,brass,4,4,3,.9,1.5);cyl(lamp,red,4,5,3,.72,1);
const machine=group(-62,28,.13);
for(const [y,w,d,m] of [[1,36,30,dark],[2,36,30,steel],[3,35.7,29.8,iron],[4,34,28,green],[5,32,25,dark]])box(machine,m,0,y,0,w,1.9,d);
for(const x of [-16,16])box(machine,green,x,6,0,2.5,4,27);
box(machine,green,0,7,-8,34,5,11);
const carriage=put(machine,new T.Group(),0,0,0);
for(let z of [-12,-10,-8])rod(carriage,z===-10?dark:steel,[-19,10,z],[19,10,z],z===-10?1.7:.36);
for(let x of [-20,20])rod(carriage,iron,[x-1,10,-10],[x+1,10,-10],2);
let paper=printed(c=>{c.fillStyle='#dac89e';c.fillRect(0,0,512,512);c.fillStyle='#332116';c.font='bold 34px monospace';c.fillText('RECORD INDEX',110,152);c.font='24px monospace';c.fillText('------------------------',79,205);c.fillText('SEARCH  _',86,283)});
box(carriage,paper,0,10,-17,26,.2,14).rotation.x=.19;
rod(machine,brass,[-16,11,-7],[16,11,-7],.25);
for(let x of [-10,10]){cyl(machine,iron,x,10,-5,3,.6);cyl(machine,brass,x,10.4,-5,.7,.5)}
box(machine,red,0,10,-5,15,.2,.6);
const keys={};
['1234567890','QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].forEach((row,j)=>[...row].forEach((ch,i)=>{
 const k=put(machine,new T.Group(),(i-(row.length-1)/2)*2.95,7.6-j*.36,-.8+j*3);keys[ch]=k;
 cyl(k,brass,0,0,0,1.26,1.5);
 const m=printed(c=>{c.fillStyle='#171912';c.fillRect(0,0,512,512);c.fillStyle='#eee3c4';c.font='bold 315px serif';c.textAlign='center';c.fillText(ch,256,365)});
 cyl(k,m,0,.81,0,1.09,.18).rotation.y=pi/2
}));
box(machine,iron,0,6.8,11.7,19,1.5,2.35);
const clock=group(69,-32);
const face=printed(c=>{c.fillStyle='#d3c39e';c.fillRect(0,0,512,512);c.translate(256,256);c.fillStyle='#16150f';c.font='bold 51px serif';c.textAlign='center';for(let i=0;i<60;i++){c.fillRect(-2,-246,4,i%5?10:23);c.rotate(pi/30)}for(let i=1;i<=12;i++)c.fillText(i,188*Math.sin(i*pi/6),17-188*Math.cos(i*pi/6))});
cyl(clock,iron,0,2,0,9.8,4);cyl(clock,brass,0,4,0,9.4,1.4);cyl(clock,face,0,4.8,0,8.6,.3).rotation.y=pi/2;
let hands=[5,7].map((n,i)=>{let g=put(clock,new T.Group(),0,5+i*.4,0);box(g,dark,0,.1,-n/2,.55,.32,n);return g});cyl(clock,brass,0,5.7,0,.8,.8);
const mug=group(71,29,-.43);
cyl(mug,cream,0,5,0,7,10,6.7);cyl(mug,iron,0,10,0,7.1,.5);cyl(mug,cream,0,10.3,0,6.7,.17);cyl(mug,mat(0x291309,0,.19),0,10.4,0,6.34,.18);
mesh(mug,new T.TorusGeometry(3,.85,12,36),cream,7.8,5,0);
for(let i=0;i<2;i++){let x=61+i*2;rod(scene,i?red:brass,[x,.48,48],[x+3,.48,15],.5);cyl(scene,cream,x+3.28,.5,13.5,.46,3,0).rotation.x=pi/2}
const sun=put(scene,new T.DirectionalLight(0xffe2ab,1.15),-50,90,-36);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-104,right:104,top:92,bottom:-92,near:1,far:245});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.12;sun.shadow.bias=-.0002;
const glow=put(scene,new T.PointLight(0xffbf73,2350,116,2),-45,21,-13);
scene.add(new T.HemisphereLight(0xffedd2,0x786a59,.57));
function render(){const off=document.querySelector('main').classList.contains('dim');glow.intensity=off?0:2300;sun.intensity=off?.32:1.05;bulb.emissiveIntensity=off?0:2;
 const now=new Date();hands[0].rotation.y=-(now.getHours()+now.getMinutes()/60)*pi/6;hands[1].rotation.y=-now.getMinutes()*pi/30;draw()}
new MutationObserver(render).observe(document.querySelector('main'),{attributes:true,attributeFilter:['class']});
setInterval(()=>{if(!document.hidden)render()},60000);
let timer;
document.addEventListener('input',e=>{if(!e.target.matches('textarea,input[type=search]'))return;
 carriage.position.x=3-(e.target.value.length%20)*.3;const key=keys[e.target.value.slice(-1).toUpperCase()];if(key)key.position.y-=.65;render();if(key){key.position.y+=.65;clearTimeout(timer);timer=setTimeout(render,95)}});
})();
