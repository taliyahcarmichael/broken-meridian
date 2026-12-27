try{(()=>{var F2=Object.create;var Yf=Object.defineProperty;var G2=Object.getOwnPropertyDescriptor;var D2=Object.getOwnPropertyNames;var U2=Object.getPrototypeOf,O2=Object.prototype.hasOwnProperty;var g=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(r){throw e=[r],r}};var jf=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var L2=(i,t,e,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of D2(t))!O2.call(i,s)&&s!==e&&Yf(i,s,{get:()=>t[s],enumerable:!(r=G2(t,s))||r.enumerable});return i};var $f=(i,t,e)=>(e=i!=null?F2(U2(i)):{},L2(t||!i||!i.__esModule?Yf(e,"default",{value:i,enumerable:!0}):e,i));var E,oh,La,Mt,et=g(()=>{"use strict";E=(i=>(i.Application="application",i.WebGLPipes="webgl-pipes",i.WebGLPipesAdaptor="webgl-pipes-adaptor",i.WebGLSystem="webgl-system",i.WebGPUPipes="webgpu-pipes",i.WebGPUPipesAdaptor="webgpu-pipes-adaptor",i.WebGPUSystem="webgpu-system",i.CanvasSystem="canvas-system",i.CanvasPipesAdaptor="canvas-pipes-adaptor",i.CanvasPipes="canvas-pipes",i.Asset="asset",i.LoadParser="load-parser",i.ResolveParser="resolve-parser",i.CacheParser="cache-parser",i.DetectionParser="detection-parser",i.MaskEffect="mask-effect",i.BlendMode="blend-mode",i.TextureSource="texture-source",i.Environment="environment",i.ShapeBuilder="shape-builder",i.Batcher="batcher",i))(E||{}),oh=i=>{if(typeof i=="function"||typeof i=="object"&&i.extension){if(!i.extension)throw new Error("Extension class must have an extension object");i={...typeof i.extension!="object"?{type:i.extension}:i.extension,ref:i}}if(typeof i=="object")i={...i};else throw new Error("Invalid extension type");return typeof i.type=="string"&&(i.type=[i.type]),i},La=(i,t)=>oh(i).priority??t,Mt={_addHandlers:{},_removeHandlers:{},_queue:{},remove(...i){return i.map(oh).forEach(t=>{t.type.forEach(e=>this._removeHandlers[e]?.(t))}),this},add(...i){return i.map(oh).forEach(t=>{t.type.forEach(e=>{let r=this._addHandlers,s=this._queue;r[e]?r[e]?.(t):(s[e]=s[e]||[],s[e]?.push(t))})}),this},handle(i,t,e){let r=this._addHandlers,s=this._removeHandlers;if(r[i]||s[i])throw new Error(`Extension type ${i} already has a handler`);r[i]=t,s[i]=e;let n=this._queue;return n[i]&&(n[i]?.forEach(o=>t(o)),delete n[i]),this},handleByMap(i,t){return this.handle(i,e=>{e.name&&(t[e.name]=e.ref)},e=>{e.name&&delete t[e.name]})},handleByNamedList(i,t,e=-1){return this.handle(i,r=>{t.findIndex(n=>n.name===r.name)>=0||(t.push({name:r.name,value:r.ref}),t.sort((n,o)=>La(o.value,e)-La(n.value,e)))},r=>{let s=t.findIndex(n=>n.name===r.name);s!==-1&&t.splice(s,1)})},handleByList(i,t,e=-1){return this.handle(i,r=>{t.includes(r.ref)||(t.push(r.ref),t.sort((s,n)=>La(n,e)-La(s,e)))},r=>{let s=t.indexOf(r.ref);s!==-1&&t.splice(s,1)})},mixin(i,...t){for(let e of t)Object.defineProperties(i.prototype,Object.getOwnPropertyDescriptors(e))}}});var _p=jf((CM,ah)=>{"use strict";var K2=Object.prototype.hasOwnProperty,dr="~";function zn(){}Object.create&&(zn.prototype=Object.create(null),new zn().__proto__||(dr=!1));function q2(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function xp(i,t,e,r,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var n=new q2(e,r||i,s),o=dr?dr+t:t;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],n]:i._events[o].push(n):(i._events[o]=n,i._eventsCount++),i}function Na(i,t){--i._eventsCount===0?i._events=new zn:delete i._events[t]}function cr(){this._events=new zn,this._eventsCount=0}cr.prototype.eventNames=function(){var t=[],e,r;if(this._eventsCount===0)return t;for(r in e=this._events)K2.call(e,r)&&t.push(dr?r.slice(1):r);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};cr.prototype.listeners=function(t){var e=dr?dr+t:t,r=this._events[e];if(!r)return[];if(r.fn)return[r.fn];for(var s=0,n=r.length,o=new Array(n);s<n;s++)o[s]=r[s].fn;return o};cr.prototype.listenerCount=function(t){var e=dr?dr+t:t,r=this._events[e];return r?r.fn?1:r.length:0};cr.prototype.emit=function(t,e,r,s,n,o){var a=dr?dr+t:t;if(!this._events[a])return!1;var l=this._events[a],h=arguments.length,c,u;if(l.fn){switch(l.once&&this.removeListener(t,l.fn,void 0,!0),h){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,e),!0;case 3:return l.fn.call(l.context,e,r),!0;case 4:return l.fn.call(l.context,e,r,s),!0;case 5:return l.fn.call(l.context,e,r,s,n),!0;case 6:return l.fn.call(l.context,e,r,s,n,o),!0}for(u=1,c=new Array(h-1);u<h;u++)c[u-1]=arguments[u];l.fn.apply(l.context,c)}else{var d=l.length,f;for(u=0;u<d;u++)switch(l[u].once&&this.removeListener(t,l[u].fn,void 0,!0),h){case 1:l[u].fn.call(l[u].context);break;case 2:l[u].fn.call(l[u].context,e);break;case 3:l[u].fn.call(l[u].context,e,r);break;case 4:l[u].fn.call(l[u].context,e,r,s);break;default:if(!c)for(f=1,c=new Array(h-1);f<h;f++)c[f-1]=arguments[f];l[u].fn.apply(l[u].context,c)}}return!0};cr.prototype.on=function(t,e,r){return xp(this,t,e,r,!1)};cr.prototype.once=function(t,e,r){return xp(this,t,e,r,!0)};cr.prototype.removeListener=function(t,e,r,s){var n=dr?dr+t:t;if(!this._events[n])return this;if(!e)return Na(this,n),this;var o=this._events[n];if(o.fn)o.fn===e&&(!s||o.once)&&(!r||o.context===r)&&Na(this,n);else{for(var a=0,l=[],h=o.length;a<h;a++)(o[a].fn!==e||s&&!o[a].once||r&&o[a].context!==r)&&l.push(o[a]);l.length?this._events[n]=l.length===1?l[0]:l:Na(this,n)}return this};cr.prototype.removeAllListeners=function(t){var e;return t?(e=dr?dr+t:t,this._events[e]&&Na(this,e)):(this._events=new zn,this._eventsCount=0),this};cr.prototype.off=cr.prototype.removeListener;cr.prototype.addListener=cr.prototype.on;cr.prefixed=dr;cr.EventEmitter=cr;typeof ah<"u"&&(ah.exports=cr)});var yp,ge,or=g(()=>{yp=$f(_p(),1),ge=yp.default});var Z2,mi,tr,Fr,Pp,bp,lh,Q2,Ha,Cp,Ap,vp,Tp,Sp,Vn,J2,tT,eT,rT,uh,wp,iT,ch,hh,Mp,dh,Vr,Ep,kp,Rp=g(()=>{Z2={grad:.9,turn:360,rad:360/(2*Math.PI)},mi=function(i){return typeof i=="string"?i.length>0:typeof i=="number"},tr=function(i,t,e){return t===void 0&&(t=0),e===void 0&&(e=Math.pow(10,t)),Math.round(e*i)/e+0},Fr=function(i,t,e){return t===void 0&&(t=0),e===void 0&&(e=1),i>e?e:i>t?i:t},Pp=function(i){return(i=isFinite(i)?i%360:0)>0?i:i+360},bp=function(i){return{r:Fr(i.r,0,255),g:Fr(i.g,0,255),b:Fr(i.b,0,255),a:Fr(i.a)}},lh=function(i){return{r:tr(i.r),g:tr(i.g),b:tr(i.b),a:tr(i.a,3)}},Q2=/^#([0-9a-f]{3,8})$/i,Ha=function(i){var t=i.toString(16);return t.length<2?"0"+t:t},Cp=function(i){var t=i.r,e=i.g,r=i.b,s=i.a,n=Math.max(t,e,r),o=n-Math.min(t,e,r),a=o?n===t?(e-r)/o:n===e?2+(r-t)/o:4+(t-e)/o:0;return{h:60*(a<0?a+6:a),s:n?o/n*100:0,v:n/255*100,a:s}},Ap=function(i){var t=i.h,e=i.s,r=i.v,s=i.a;t=t/360*6,e/=100,r/=100;var n=Math.floor(t),o=r*(1-e),a=r*(1-(t-n)*e),l=r*(1-(1-t+n)*e),h=n%6;return{r:255*[r,a,o,o,l,r][h],g:255*[l,r,r,a,o,o][h],b:255*[o,o,l,r,r,a][h],a:s}},vp=function(i){return{h:Pp(i.h),s:Fr(i.s,0,100),l:Fr(i.l,0,100),a:Fr(i.a)}},Tp=function(i){return{h:tr(i.h),s:tr(i.s),l:tr(i.l),a:tr(i.a,3)}},Sp=function(i){return Ap((e=(t=i).s,{h:t.h,s:(e*=((r=t.l)<50?r:100-r)/100)>0?2*e/(r+e)*100:0,v:r+e,a:t.a}));var t,e,r},Vn=function(i){return{h:(t=Cp(i)).h,s:(s=(200-(e=t.s))*(r=t.v)/100)>0&&s<200?e*r/100/(s<=100?s:200-s)*100:0,l:s/2,a:t.a};var t,e,r,s},J2=/^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s*,\s*([+-]?\d*\.?\d+)%\s*,\s*([+-]?\d*\.?\d+)%\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,tT=/^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s+([+-]?\d*\.?\d+)%\s+([+-]?\d*\.?\d+)%\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,eT=/^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,rT=/^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,uh={string:[[function(i){var t=Q2.exec(i);return t?(i=t[1]).length<=4?{r:parseInt(i[0]+i[0],16),g:parseInt(i[1]+i[1],16),b:parseInt(i[2]+i[2],16),a:i.length===4?tr(parseInt(i[3]+i[3],16)/255,2):1}:i.length===6||i.length===8?{r:parseInt(i.substr(0,2),16),g:parseInt(i.substr(2,2),16),b:parseInt(i.substr(4,2),16),a:i.length===8?tr(parseInt(i.substr(6,2),16)/255,2):1}:null:null},"hex"],[function(i){var t=eT.exec(i)||rT.exec(i);return t?t[2]!==t[4]||t[4]!==t[6]?null:bp({r:Number(t[1])/(t[2]?100/255:1),g:Number(t[3])/(t[4]?100/255:1),b:Number(t[5])/(t[6]?100/255:1),a:t[7]===void 0?1:Number(t[7])/(t[8]?100:1)}):null},"rgb"],[function(i){var t=J2.exec(i)||tT.exec(i);if(!t)return null;var e,r,s=vp({h:(e=t[1],r=t[2],r===void 0&&(r="deg"),Number(e)*(Z2[r]||1)),s:Number(t[3]),l:Number(t[4]),a:t[5]===void 0?1:Number(t[5])/(t[6]?100:1)});return Sp(s)},"hsl"]],object:[[function(i){var t=i.r,e=i.g,r=i.b,s=i.a,n=s===void 0?1:s;return mi(t)&&mi(e)&&mi(r)?bp({r:Number(t),g:Number(e),b:Number(r),a:Number(n)}):null},"rgb"],[function(i){var t=i.h,e=i.s,r=i.l,s=i.a,n=s===void 0?1:s;if(!mi(t)||!mi(e)||!mi(r))return null;var o=vp({h:Number(t),s:Number(e),l:Number(r),a:Number(n)});return Sp(o)},"hsl"],[function(i){var t=i.h,e=i.s,r=i.v,s=i.a,n=s===void 0?1:s;if(!mi(t)||!mi(e)||!mi(r))return null;var o=(function(a){return{h:Pp(a.h),s:Fr(a.s,0,100),v:Fr(a.v,0,100),a:Fr(a.a)}})({h:Number(t),s:Number(e),v:Number(r),a:Number(n)});return Ap(o)},"hsv"]]},wp=function(i,t){for(var e=0;e<t.length;e++){var r=t[e][0](i);if(r)return[r,t[e][1]]}return[null,void 0]},iT=function(i){return typeof i=="string"?wp(i.trim(),uh.string):typeof i=="object"&&i!==null?wp(i,uh.object):[null,void 0]},ch=function(i,t){var e=Vn(i);return{h:e.h,s:Fr(e.s+100*t,0,100),l:e.l,a:e.a}},hh=function(i){return(299*i.r+587*i.g+114*i.b)/1e3/255},Mp=function(i,t){var e=Vn(i);return{h:e.h,s:e.s,l:Fr(e.l+100*t,0,100),a:e.a}},dh=(function(){function i(t){this.parsed=iT(t)[0],this.rgba=this.parsed||{r:0,g:0,b:0,a:1}}return i.prototype.isValid=function(){return this.parsed!==null},i.prototype.brightness=function(){return tr(hh(this.rgba),2)},i.prototype.isDark=function(){return hh(this.rgba)<.5},i.prototype.isLight=function(){return hh(this.rgba)>=.5},i.prototype.toHex=function(){return t=lh(this.rgba),e=t.r,r=t.g,s=t.b,o=(n=t.a)<1?Ha(tr(255*n)):"","#"+Ha(e)+Ha(r)+Ha(s)+o;var t,e,r,s,n,o},i.prototype.toRgb=function(){return lh(this.rgba)},i.prototype.toRgbString=function(){return t=lh(this.rgba),e=t.r,r=t.g,s=t.b,(n=t.a)<1?"rgba("+e+", "+r+", "+s+", "+n+")":"rgb("+e+", "+r+", "+s+")";var t,e,r,s,n},i.prototype.toHsl=function(){return Tp(Vn(this.rgba))},i.prototype.toHslString=function(){return t=Tp(Vn(this.rgba)),e=t.h,r=t.s,s=t.l,(n=t.a)<1?"hsla("+e+", "+r+"%, "+s+"%, "+n+")":"hsl("+e+", "+r+"%, "+s+"%)";var t,e,r,s,n},i.prototype.toHsv=function(){return t=Cp(this.rgba),{h:tr(t.h),s:tr(t.s),v:tr(t.v),a:tr(t.a,3)};var t},i.prototype.invert=function(){return Vr({r:255-(t=this.rgba).r,g:255-t.g,b:255-t.b,a:t.a});var t},i.prototype.saturate=function(t){return t===void 0&&(t=.1),Vr(ch(this.rgba,t))},i.prototype.desaturate=function(t){return t===void 0&&(t=.1),Vr(ch(this.rgba,-t))},i.prototype.grayscale=function(){return Vr(ch(this.rgba,-1))},i.prototype.lighten=function(t){return t===void 0&&(t=.1),Vr(Mp(this.rgba,t))},i.prototype.darken=function(t){return t===void 0&&(t=.1),Vr(Mp(this.rgba,-t))},i.prototype.rotate=function(t){return t===void 0&&(t=15),this.hue(this.hue()+t)},i.prototype.alpha=function(t){return typeof t=="number"?Vr({r:(e=this.rgba).r,g:e.g,b:e.b,a:t}):tr(this.rgba.a,3);var e},i.prototype.hue=function(t){var e=Vn(this.rgba);return typeof t=="number"?Vr({h:t,s:e.s,l:e.l,a:e.a}):tr(e.h)},i.prototype.isEqual=function(t){return this.toHex()===Vr(t).toHex()},i})(),Vr=function(i){return i instanceof dh?i:new dh(i)},Ep=[],kp=function(i){i.forEach(function(t){Ep.indexOf(t)<0&&(t(dh,uh),Ep.push(t))})}});function Bp(i,t){var e={white:"#ffffff",bisque:"#ffe4c4",blue:"#0000ff",cadetblue:"#5f9ea0",chartreuse:"#7fff00",chocolate:"#d2691e",coral:"#ff7f50",antiquewhite:"#faebd7",aqua:"#00ffff",azure:"#f0ffff",whitesmoke:"#f5f5f5",papayawhip:"#ffefd5",plum:"#dda0dd",blanchedalmond:"#ffebcd",black:"#000000",gold:"#ffd700",goldenrod:"#daa520",gainsboro:"#dcdcdc",cornsilk:"#fff8dc",cornflowerblue:"#6495ed",burlywood:"#deb887",aquamarine:"#7fffd4",beige:"#f5f5dc",crimson:"#dc143c",cyan:"#00ffff",darkblue:"#00008b",darkcyan:"#008b8b",darkgoldenrod:"#b8860b",darkkhaki:"#bdb76b",darkgray:"#a9a9a9",darkgreen:"#006400",darkgrey:"#a9a9a9",peachpuff:"#ffdab9",darkmagenta:"#8b008b",darkred:"#8b0000",darkorchid:"#9932cc",darkorange:"#ff8c00",darkslateblue:"#483d8b",gray:"#808080",darkslategray:"#2f4f4f",darkslategrey:"#2f4f4f",deeppink:"#ff1493",deepskyblue:"#00bfff",wheat:"#f5deb3",firebrick:"#b22222",floralwhite:"#fffaf0",ghostwhite:"#f8f8ff",darkviolet:"#9400d3",magenta:"#ff00ff",green:"#008000",dodgerblue:"#1e90ff",grey:"#808080",honeydew:"#f0fff0",hotpink:"#ff69b4",blueviolet:"#8a2be2",forestgreen:"#228b22",lawngreen:"#7cfc00",indianred:"#cd5c5c",indigo:"#4b0082",fuchsia:"#ff00ff",brown:"#a52a2a",maroon:"#800000",mediumblue:"#0000cd",lightcoral:"#f08080",darkturquoise:"#00ced1",lightcyan:"#e0ffff",ivory:"#fffff0",lightyellow:"#ffffe0",lightsalmon:"#ffa07a",lightseagreen:"#20b2aa",linen:"#faf0e6",mediumaquamarine:"#66cdaa",lemonchiffon:"#fffacd",lime:"#00ff00",khaki:"#f0e68c",mediumseagreen:"#3cb371",limegreen:"#32cd32",mediumspringgreen:"#00fa9a",lightskyblue:"#87cefa",lightblue:"#add8e6",midnightblue:"#191970",lightpink:"#ffb6c1",mistyrose:"#ffe4e1",moccasin:"#ffe4b5",mintcream:"#f5fffa",lightslategray:"#778899",lightslategrey:"#778899",navajowhite:"#ffdead",navy:"#000080",mediumvioletred:"#c71585",powderblue:"#b0e0e6",palegoldenrod:"#eee8aa",oldlace:"#fdf5e6",paleturquoise:"#afeeee",mediumturquoise:"#48d1cc",mediumorchid:"#ba55d3",rebeccapurple:"#663399",lightsteelblue:"#b0c4de",mediumslateblue:"#7b68ee",thistle:"#d8bfd8",tan:"#d2b48c",orchid:"#da70d6",mediumpurple:"#9370db",purple:"#800080",pink:"#ffc0cb",skyblue:"#87ceeb",springgreen:"#00ff7f",palegreen:"#98fb98",red:"#ff0000",yellow:"#ffff00",slateblue:"#6a5acd",lavenderblush:"#fff0f5",peru:"#cd853f",palevioletred:"#db7093",violet:"#ee82ee",teal:"#008080",slategray:"#708090",slategrey:"#708090",aliceblue:"#f0f8ff",darkseagreen:"#8fbc8f",darkolivegreen:"#556b2f",greenyellow:"#adff2f",seagreen:"#2e8b57",seashell:"#fff5ee",tomato:"#ff6347",silver:"#c0c0c0",sienna:"#a0522d",lavender:"#e6e6fa",lightgreen:"#90ee90",orange:"#ffa500",orangered:"#ff4500",steelblue:"#4682b4",royalblue:"#4169e1",turquoise:"#40e0d0",yellowgreen:"#9acd32",salmon:"#fa8072",saddlebrown:"#8b4513",sandybrown:"#f4a460",rosybrown:"#bc8f8f",darksalmon:"#e9967a",lightgoldenrodyellow:"#fafad2",snow:"#fffafa",lightgrey:"#d3d3d3",lightgray:"#d3d3d3",dimgray:"#696969",dimgrey:"#696969",olivedrab:"#6b8e23",olive:"#808000"},r={};for(var s in e)r[e[s]]=s;var n={};i.prototype.toName=function(o){if(!(this.rgba.a||this.rgba.r||this.rgba.g||this.rgba.b))return"transparent";var a,l,h=r[this.toHex()];if(h)return h;if(o?.closest){var c=this.toRgb(),u=1/0,d="black";if(!n.length)for(var f in e)n[f]=new i(e[f]).toRgb();for(var p in e){var x=(a=c,l=n[p],Math.pow(a.r-l.r,2)+Math.pow(a.g-l.g,2)+Math.pow(a.b-l.b,2));x<u&&(u=x,d=p)}return d}},t.string.push([function(o){var a=o.toLowerCase(),l=a==="transparent"?"#0000":e[a];return l?new i(l).toRgb():null},"name"])}var Ip=g(()=>{});var Ls,Jt,fr=g(()=>{Rp();Ip();kp([Bp]);Ls=class Xn{constructor(t=16777215){this._value=null,this._components=new Float32Array(4),this._components.fill(1),this._int=16777215,this.value=t}get red(){return this._components[0]}get green(){return this._components[1]}get blue(){return this._components[2]}get alpha(){return this._components[3]}setValue(t){return this.value=t,this}set value(t){if(t instanceof Xn)this._value=this._cloneSource(t._value),this._int=t._int,this._components.set(t._components);else{if(t===null)throw new Error("Cannot set Color#value to null");(this._value===null||!this._isSourceEqual(this._value,t))&&(this._value=this._cloneSource(t),this._normalize(this._value))}}get value(){return this._value}_cloneSource(t){return typeof t=="string"||typeof t=="number"||t instanceof Number||t===null?t:Array.isArray(t)||ArrayBuffer.isView(t)?t.slice(0):typeof t=="object"&&t!==null?{...t}:t}_isSourceEqual(t,e){let r=typeof t;if(r!==typeof e)return!1;if(r==="number"||r==="string"||t instanceof Number)return t===e;if(Array.isArray(t)&&Array.isArray(e)||ArrayBuffer.isView(t)&&ArrayBuffer.isView(e))return t.length!==e.length?!1:t.every((n,o)=>n===e[o]);if(t!==null&&e!==null){let n=Object.keys(t),o=Object.keys(e);return n.length!==o.length?!1:n.every(a=>t[a]===e[a])}return t===e}toRgba(){let[t,e,r,s]=this._components;return{r:t,g:e,b:r,a:s}}toRgb(){let[t,e,r]=this._components;return{r:t,g:e,b:r}}toRgbaString(){let[t,e,r]=this.toUint8RgbArray();return`rgba(${t},${e},${r},${this.alpha})`}toUint8RgbArray(t){let[e,r,s]=this._components;return this._arrayRgb||(this._arrayRgb=[]),t||(t=this._arrayRgb),t[0]=Math.round(e*255),t[1]=Math.round(r*255),t[2]=Math.round(s*255),t}toArray(t){this._arrayRgba||(this._arrayRgba=[]),t||(t=this._arrayRgba);let[e,r,s,n]=this._components;return t[0]=e,t[1]=r,t[2]=s,t[3]=n,t}toRgbArray(t){this._arrayRgb||(this._arrayRgb=[]),t||(t=this._arrayRgb);let[e,r,s]=this._components;return t[0]=e,t[1]=r,t[2]=s,t}toNumber(){return this._int}toBgrNumber(){let[t,e,r]=this.toUint8RgbArray();return(r<<16)+(e<<8)+t}toLittleEndianNumber(){let t=this._int;return(t>>16)+(t&65280)+((t&255)<<16)}multiply(t){let[e,r,s,n]=Xn._temp.setValue(t)._components;return this._components[0]*=e,this._components[1]*=r,this._components[2]*=s,this._components[3]*=n,this._refreshInt(),this._value=null,this}premultiply(t,e=!0){return e&&(this._components[0]*=t,this._components[1]*=t,this._components[2]*=t),this._components[3]=t,this._refreshInt(),this._value=null,this}toPremultiplied(t,e=!0){if(t===1)return(255<<24)+this._int;if(t===0)return e?0:this._int;let r=this._int>>16&255,s=this._int>>8&255,n=this._int&255;return e&&(r=r*t+.5|0,s=s*t+.5|0,n=n*t+.5|0),(t*255<<24)+(r<<16)+(s<<8)+n}toHex(){let t=this._int.toString(16);return`#${"000000".substring(0,6-t.length)+t}`}toHexa(){let e=Math.round(this._components[3]*255).toString(16);return this.toHex()+"00".substring(0,2-e.length)+e}setAlpha(t){return this._components[3]=this._clamp(t),this}_normalize(t){let e,r,s,n;if((typeof t=="number"||t instanceof Number)&&t>=0&&t<=16777215){let o=t;e=(o>>16&255)/255,r=(o>>8&255)/255,s=(o&255)/255,n=1}else if((Array.isArray(t)||t instanceof Float32Array)&&t.length>=3&&t.length<=4)t=this._clamp(t),[e,r,s,n=1]=t;else if((t instanceof Uint8Array||t instanceof Uint8ClampedArray)&&t.length>=3&&t.length<=4)t=this._clamp(t,0,255),[e,r,s,n=255]=t,e/=255,r/=255,s/=255,n/=255;else if(typeof t=="string"||typeof t=="object"){if(typeof t=="string"){let a=Xn.HEX_PATTERN.exec(t);a&&(t=`#${a[2]}`)}let o=Vr(t);o.isValid()&&({r:e,g:r,b:s,a:n}=o.rgba,e/=255,r/=255,s/=255)}if(e!==void 0)this._components[0]=e,this._components[1]=r,this._components[2]=s,this._components[3]=n,this._refreshInt();else throw new Error(`Unable to convert color ${t}`)}_refreshInt(){this._clamp(this._components);let[t,e,r]=this._components;this._int=(t*255<<16)+(e*255<<8)+(r*255|0)}_clamp(t,e=0,r=1){return typeof t=="number"?Math.min(Math.max(t,e),r):(t.forEach((s,n)=>{t[n]=Math.min(Math.max(s,e),r)}),t)}static isColorLike(t){return typeof t=="number"||typeof t=="string"||t instanceof Number||t instanceof Xn||Array.isArray(t)||t instanceof Uint8Array||t instanceof Uint8ClampedArray||t instanceof Float32Array||t.r!==void 0&&t.g!==void 0&&t.b!==void 0||t.r!==void 0&&t.g!==void 0&&t.b!==void 0&&t.a!==void 0||t.h!==void 0&&t.s!==void 0&&t.l!==void 0||t.h!==void 0&&t.s!==void 0&&t.l!==void 0&&t.a!==void 0||t.h!==void 0&&t.s!==void 0&&t.v!==void 0||t.h!==void 0&&t.s!==void 0&&t.v!==void 0&&t.a!==void 0}};Ls.shared=new Ls;Ls._temp=new Ls;Ls.HEX_PATTERN=/^(#|0x)?(([a-f0-9]{3}){1,2}([a-f0-9]{2})?)$/i;Jt=Ls});var Fp,Gp=g(()=>{"use strict";Fp={cullArea:null,cullable:!1,cullableChildren:!0}});var Dp,Up,Op,fh=g(()=>{"use strict";Dp=Math.PI*2,Up=180/Math.PI,Op=Math.PI/180});var ie,ph,Xr=g(()=>{"use strict";ie=class i{constructor(t=0,e=0){this.x=0,this.y=0,this.x=t,this.y=e}clone(){return new i(this.x,this.y)}copyFrom(t){return this.set(t.x,t.y),this}copyTo(t){return t.set(this.x,this.y),t}equals(t){return t.x===this.x&&t.y===this.y}set(t=0,e=t){return this.x=t,this.y=e,this}toString(){return`[pixi.js/math:Point x=${this.x} y=${this.y}]`}static get shared(){return ph.x=0,ph.y=0,ph}},ph=new ie});var it,sT,nT,ne=g(()=>{fh();Xr();it=class i{constructor(t=1,e=0,r=0,s=1,n=0,o=0){this.array=null,this.a=t,this.b=e,this.c=r,this.d=s,this.tx=n,this.ty=o}fromArray(t){this.a=t[0],this.b=t[1],this.c=t[3],this.d=t[4],this.tx=t[2],this.ty=t[5]}set(t,e,r,s,n,o){return this.a=t,this.b=e,this.c=r,this.d=s,this.tx=n,this.ty=o,this}toArray(t,e){this.array||(this.array=new Float32Array(9));let r=e||this.array;return t?(r[0]=this.a,r[1]=this.b,r[2]=0,r[3]=this.c,r[4]=this.d,r[5]=0,r[6]=this.tx,r[7]=this.ty,r[8]=1):(r[0]=this.a,r[1]=this.c,r[2]=this.tx,r[3]=this.b,r[4]=this.d,r[5]=this.ty,r[6]=0,r[7]=0,r[8]=1),r}apply(t,e){e=e||new ie;let r=t.x,s=t.y;return e.x=this.a*r+this.c*s+this.tx,e.y=this.b*r+this.d*s+this.ty,e}applyInverse(t,e){e=e||new ie;let r=this.a,s=this.b,n=this.c,o=this.d,a=this.tx,l=this.ty,h=1/(r*o+n*-s),c=t.x,u=t.y;return e.x=o*h*c+-n*h*u+(l*n-a*o)*h,e.y=r*h*u+-s*h*c+(-l*r+a*s)*h,e}translate(t,e){return this.tx+=t,this.ty+=e,this}scale(t,e){return this.a*=t,this.d*=e,this.c*=t,this.b*=e,this.tx*=t,this.ty*=e,this}rotate(t){let e=Math.cos(t),r=Math.sin(t),s=this.a,n=this.c,o=this.tx;return this.a=s*e-this.b*r,this.b=s*r+this.b*e,this.c=n*e-this.d*r,this.d=n*r+this.d*e,this.tx=o*e-this.ty*r,this.ty=o*r+this.ty*e,this}append(t){let e=this.a,r=this.b,s=this.c,n=this.d;return this.a=t.a*e+t.b*s,this.b=t.a*r+t.b*n,this.c=t.c*e+t.d*s,this.d=t.c*r+t.d*n,this.tx=t.tx*e+t.ty*s+this.tx,this.ty=t.tx*r+t.ty*n+this.ty,this}appendFrom(t,e){let r=t.a,s=t.b,n=t.c,o=t.d,a=t.tx,l=t.ty,h=e.a,c=e.b,u=e.c,d=e.d;return this.a=r*h+s*u,this.b=r*c+s*d,this.c=n*h+o*u,this.d=n*c+o*d,this.tx=a*h+l*u+e.tx,this.ty=a*c+l*d+e.ty,this}setTransform(t,e,r,s,n,o,a,l,h){return this.a=Math.cos(a+h)*n,this.b=Math.sin(a+h)*n,this.c=-Math.sin(a-l)*o,this.d=Math.cos(a-l)*o,this.tx=t-(r*this.a+s*this.c),this.ty=e-(r*this.b+s*this.d),this}prepend(t){let e=this.tx;if(t.a!==1||t.b!==0||t.c!==0||t.d!==1){let r=this.a,s=this.c;this.a=r*t.a+this.b*t.c,this.b=r*t.b+this.b*t.d,this.c=s*t.a+this.d*t.c,this.d=s*t.b+this.d*t.d}return this.tx=e*t.a+this.ty*t.c+t.tx,this.ty=e*t.b+this.ty*t.d+t.ty,this}decompose(t){let e=this.a,r=this.b,s=this.c,n=this.d,o=t.pivot,a=-Math.atan2(-s,n),l=Math.atan2(r,e),h=Math.abs(a+l);return h<1e-5||Math.abs(Dp-h)<1e-5?(t.rotation=l,t.skew.x=t.skew.y=0):(t.rotation=0,t.skew.x=a,t.skew.y=l),t.scale.x=Math.sqrt(e*e+r*r),t.scale.y=Math.sqrt(s*s+n*n),t.position.x=this.tx+(o.x*e+o.y*s),t.position.y=this.ty+(o.x*r+o.y*n),t}invert(){let t=this.a,e=this.b,r=this.c,s=this.d,n=this.tx,o=t*s-e*r;return this.a=s/o,this.b=-e/o,this.c=-r/o,this.d=t/o,this.tx=(r*this.ty-s*n)/o,this.ty=-(t*this.ty-e*n)/o,this}isIdentity(){return this.a===1&&this.b===0&&this.c===0&&this.d===1&&this.tx===0&&this.ty===0}identity(){return this.a=1,this.b=0,this.c=0,this.d=1,this.tx=0,this.ty=0,this}clone(){let t=new i;return t.a=this.a,t.b=this.b,t.c=this.c,t.d=this.d,t.tx=this.tx,t.ty=this.ty,t}copyTo(t){return t.a=this.a,t.b=this.b,t.c=this.c,t.d=this.d,t.tx=this.tx,t.ty=this.ty,t}copyFrom(t){return this.a=t.a,this.b=t.b,this.c=t.c,this.d=t.d,this.tx=t.tx,this.ty=t.ty,this}equals(t){return t.a===this.a&&t.b===this.b&&t.c===this.c&&t.d===this.d&&t.tx===this.tx&&t.ty===this.ty}toString(){return`[pixi.js:Matrix a=${this.a} b=${this.b} c=${this.c} d=${this.d} tx=${this.tx} ty=${this.ty}]`}static get IDENTITY(){return nT.identity()}static get shared(){return sT.identity()}},sT=new it,nT=new it});var er,mh=g(()=>{"use strict";er=class i{constructor(t,e,r){this._x=e||0,this._y=r||0,this._observer=t}clone(t){return new i(t??this._observer,this._x,this._y)}set(t=0,e=t){return(this._x!==t||this._y!==e)&&(this._x=t,this._y=e,this._observer._onUpdate(this)),this}copyFrom(t){return(this._x!==t.x||this._y!==t.y)&&(this._x=t.x,this._y=t.y,this._observer._onUpdate(this)),this}copyTo(t){return t.set(this._x,this._y),t}equals(t){return t.x===this._x&&t.y===this._y}toString(){return`[pixi.js/math:ObservablePoint x=${this._x} y=${this._y} scope=${this._observer}]`}get x(){return this._x}set x(t){this._x!==t&&(this._x=t,this._observer._onUpdate(this))}get y(){return this._y}set y(t){this._y!==t&&(this._y=t,this._observer._onUpdate(this))}}});function Lt(i="default"){return gh[i]===void 0&&(gh[i]=-1),++gh[i]}var gh,Ke=g(()=>{"use strict";gh={default:-1}});var Lp,Nt,Np,Ns,Et,Le=g(()=>{"use strict";Lp=new Set,Nt="8.0.0",Np="8.3.4",Ns={quiet:!1,noColor:!1},Et=(i,t,e=3)=>{if(Ns.quiet||Lp.has(t))return;let r=new Error().stack,s=`${t}
Deprecated since v${i}`,n=typeof console.groupCollapsed=="function"&&!Ns.noColor;typeof r>"u"?console.warn("PixiJS Deprecation Warning: ",s):(r=r.split(`
`).splice(e).join(`
`),n?(console.groupCollapsed("%cPixiJS Deprecation Warning: %c%s","color:#614108;background:#fffbe6","font-weight:normal;color:#614108;background:#fffbe6",s),console.warn(r),console.groupEnd()):(console.warn("PixiJS Deprecation Warning: ",s),console.warn(r))),Lp.add(t)};Object.defineProperties(Et,{quiet:{get:()=>Ns.quiet,set:i=>{Ns.quiet=i},enumerable:!0,configurable:!1},noColor:{get:()=>Ns.noColor,set:i=>{Ns.noColor=i},enumerable:!0,configurable:!1}})});function Pt(...i){xh!==Hp&&(xh++,xh===Hp?console.warn("PixiJS Warning: too many warnings, no more warnings will be reported to the console by PixiJS."):console.warn("PixiJS Warning: ",...i))}var xh,Hp,Ge=g(()=>{"use strict";xh=0,Hp=500});var Gr,ns=g(()=>{"use strict";Gr={_registeredResources:new Set,register(i){this._registeredResources.add(i)},unregister(i){this._registeredResources.delete(i)},release(){this._registeredResources.forEach(i=>i.clear())},get registeredCount(){return this._registeredResources.size},isRegistered(i){return this._registeredResources.has(i)},reset(){this._registeredResources.clear()}}});var Wa,Wp=g(()=>{"use strict";Wa=class{constructor(t,e){this._pool=[],this._count=0,this._index=0,this._classType=t,e&&this.prepopulate(e)}prepopulate(t){for(let e=0;e<t;e++)this._pool[this._index++]=new this._classType;this._count+=t}get(t){let e;return this._index>0?e=this._pool[--this._index]:(e=new this._classType,this._count++),e.init?.(t),e}return(t){t.reset?.(),this._pool[this._index++]=t}get totalSize(){return this._count}get totalFree(){return this._index}get totalUsed(){return this._count-this._index}clear(){if(this._pool.length>0&&this._pool[0].destroy)for(let t=0;t<this._index;t++)this._pool[t].destroy();this._pool.length=0,this._count=0,this._index=0}}});var _h,xe,ei=g(()=>{ns();Wp();_h=class{constructor(){this._poolsByClass=new Map}prepopulate(t,e){this.getPool(t).prepopulate(e)}get(t,e){return this.getPool(t).get(e)}return(t){this.getPool(t.constructor).return(t)}getPool(t){return this._poolsByClass.has(t)||this._poolsByClass.set(t,new Wa(t)),this._poolsByClass.get(t)}stats(){let t={};return this._poolsByClass.forEach(e=>{let r=t[e._classType.name]?e._classType.name+e._classType.ID:e._classType.name;t[r]={free:e.totalFree,used:e.totalUsed,size:e.totalSize}}),t}clear(){this._poolsByClass.forEach(t=>t.clear()),this._poolsByClass.clear()}},xe=new _h;Gr.register(xe)});var zp,Vp=g(()=>{Le();zp={get isCachedAsTexture(){return!!this.renderGroup?.isCachedAsTexture},cacheAsTexture(i){typeof i=="boolean"&&i===!1?this.disableRenderGroup():(this.enableRenderGroup(),this.renderGroup.enableCacheAsTexture(i===!0?{}:i))},updateCacheTexture(){this.renderGroup?.updateCacheTexture()},get cacheAsBitmap(){return this.isCachedAsTexture},set cacheAsBitmap(i){Et("v8.6.0","cacheAsBitmap is deprecated, use cacheAsTexture instead."),this.cacheAsTexture(i)}}});function za(i,t,e){let r=i.length,s;if(t>=r||e===0)return;e=t+e>r?r-t:e;let n=r-e;for(s=t;s<n;++s)i[s]=i[s+e];i.length=n}var yh=g(()=>{"use strict"});var Xp,Yp=g(()=>{yh();Le();Xp={allowChildren:!0,removeChildren(i=0,t){let e=t??this.children.length,r=e-i,s=[];if(r>0&&r<=e){for(let o=e-1;o>=i;o--){let a=this.children[o];a&&(s.push(a),a.parent=null)}za(this.children,i,e);let n=this.renderGroup||this.parentRenderGroup;n&&n.removeChildren(s);for(let o=0;o<s.length;++o){let a=s[o];a.parentRenderLayer?.detach(a),this.emit("childRemoved",a,this,o),s[o].emit("removed",this)}return s.length>0&&this._didViewChangeTick++,s}else if(r===0&&this.children.length===0)return s;throw new RangeError("removeChildren: numeric values are outside the acceptable range.")},removeChildAt(i){let t=this.getChildAt(i);return this.removeChild(t)},getChildAt(i){if(i<0||i>=this.children.length)throw new Error(`getChildAt: Index (${i}) does not exist.`);return this.children[i]},setChildIndex(i,t){if(t<0||t>=this.children.length)throw new Error(`The index ${t} supplied is out of bounds ${this.children.length}`);this.getChildIndex(i),this.addChildAt(i,t)},getChildIndex(i){let t=this.children.indexOf(i);if(t===-1)throw new Error("The supplied Container must be a child of the caller");return t},addChildAt(i,t){this.allowChildren||Et(Nt,"addChildAt: Only Containers will be allowed to add children in v8.0.0");let{children:e}=this;if(t<0||t>e.length)throw new Error(`${i}addChildAt: The index ${t} supplied is out of bounds ${e.length}`);if(i.parent){let s=i.parent.children.indexOf(i);if(i.parent===this&&s===t)return i;s!==-1&&i.parent.children.splice(s,1)}t===e.length?e.push(i):e.splice(t,0,i),i.parent=this,i.didChange=!0,i._updateFlags=15;let r=this.renderGroup||this.parentRenderGroup;return r&&r.addChild(i),this.sortableChildren&&(this.sortDirty=!0),this.emit("childAdded",i,this,t),i.emit("added",this),i},swapChildren(i,t){if(i===t)return;let e=this.getChildIndex(i),r=this.getChildIndex(t);this.children[e]=t,this.children[r]=i;let s=this.renderGroup||this.parentRenderGroup;s&&(s.structureDidChange=!0),this._didContainerChangeTick++},removeFromParent(){this.parent?.removeChild(this)},reparentChild(...i){return i.length===1?this.reparentChildAt(i[0],this.children.length):(i.forEach(t=>this.reparentChildAt(t,this.children.length)),i[0])},reparentChildAt(i,t){if(i.parent===this)return this.setChildIndex(i,t),i;let e=i.worldTransform.clone();i.removeFromParent(),this.addChildAt(i,t);let r=this.worldTransform.clone();return r.invert(),e.prepend(r),i.setFromMatrix(e),i},replaceChild(i,t){i.updateLocalTransform(),this.addChildAt(t,this.getChildIndex(i)),t.setFromMatrix(i.localTransform),t.updateLocalTransform(),this.removeChild(i)}}});var jp,$p=g(()=>{"use strict";jp={collectRenderables(i,t,e){this.parentRenderLayer&&this.parentRenderLayer!==e||this.globalDisplayStatus<7||!this.includeInBuild||(this.sortableChildren&&this.sortChildren(),this.isSimple?this.collectRenderablesSimple(i,t,e):this.renderGroup?t.renderPipes.renderGroup.addRenderGroup(this.renderGroup,i):this.collectRenderablesWithEffects(i,t,e))},collectRenderablesSimple(i,t,e){let r=this.children,s=r.length;for(let n=0;n<s;n++)r[n].collectRenderables(i,t,e)},collectRenderablesWithEffects(i,t,e){let{renderPipes:r}=t;for(let s=0;s<this.effects.length;s++){let n=this.effects[s];r[n.pipe].push(n,this,i)}this.collectRenderablesSimple(i,t,e);for(let s=this.effects.length-1;s>=0;s--){let n=this.effects[s];r[n.pipe].pop(n,this,i)}}}});var gi,Va=g(()=>{"use strict";gi=class{constructor(){this.pipe="filter",this.priority=1}destroy(){for(let t=0;t<this.filters.length;t++)this.filters[t].destroy();this.filters=null,this.filterArea=null}}});var bh,Xa,Kp=g(()=>{et();ei();bh=class{constructor(){this._effectClasses=[],this._tests=[],this._initialized=!1}init(){this._initialized||(this._initialized=!0,this._effectClasses.forEach(t=>{this.add({test:t.test,maskClass:t})}))}add(t){this._tests.push(t)}getMaskEffect(t){this._initialized||this.init();for(let e=0;e<this._tests.length;e++){let r=this._tests[e];if(r.test(t))return xe.get(r.maskClass,t)}return t}returnMaskEffect(t){xe.return(t)}},Xa=new bh;Mt.handleByList(E.MaskEffect,Xa._effectClasses)});var qp,Zp=g(()=>{Va();Kp();qp={_maskEffect:null,_maskOptions:{inverse:!1},_filterEffect:null,effects:[],_markStructureAsChanged(){let i=this.renderGroup||this.parentRenderGroup;i&&(i.structureDidChange=!0)},addEffect(i){this.effects.indexOf(i)===-1&&(this.effects.push(i),this.effects.sort((e,r)=>e.priority-r.priority),this._markStructureAsChanged(),this._updateIsSimple())},removeEffect(i){let t=this.effects.indexOf(i);t!==-1&&(this.effects.splice(t,1),this._markStructureAsChanged(),this._updateIsSimple())},set mask(i){let t=this._maskEffect;t?.mask!==i&&(t&&(this.removeEffect(t),Xa.returnMaskEffect(t),this._maskEffect=null),i!=null&&(this._maskEffect=Xa.getMaskEffect(i),this.addEffect(this._maskEffect)))},get mask(){return this._maskEffect?.mask},setMask(i){this._maskOptions={...this._maskOptions,...i},i.mask&&(this.mask=i.mask),this._markStructureAsChanged()},set filters(i){!Array.isArray(i)&&i&&(i=[i]);let t=this._filterEffect||(this._filterEffect=new gi);i=i;let e=i?.length>0,r=t.filters?.length>0,s=e!==r;i=Array.isArray(i)?i.slice(0):i,t.filters=Object.freeze(i),s&&(e?this.addEffect(t):(this.removeEffect(t),t.filters=i??null))},get filters(){return this._filterEffect?.filters},set filterArea(i){this._filterEffect||(this._filterEffect=new gi),this._filterEffect.filterArea=i},get filterArea(){return this._filterEffect?.filterArea}}});var Qp,Jp=g(()=>{Le();Qp={label:null,get name(){return Et(Nt,"Container.name property has been removed, use Container.label instead"),this.label},set name(i){Et(Nt,"Container.name property has been removed, use Container.label instead"),this.label=i},getChildByName(i,t=!1){return this.getChildByLabel(i,t)},getChildByLabel(i,t=!1){let e=this.children;for(let r=0;r<e.length;r++){let s=e[r];if(s.label===i||i instanceof RegExp&&i.test(s.label))return s}if(t)for(let r=0;r<e.length;r++){let n=e[r].getChildByLabel(i,!0);if(n)return n}return null},getChildrenByLabel(i,t=!1,e=[]){let r=this.children;for(let s=0;s<r.length;s++){let n=r[s];(n.label===i||i instanceof RegExp&&i.test(n.label))&&e.push(n)}if(t)for(let s=0;s<r.length;s++)r[s].getChildrenByLabel(i,!0,e);return e}}});var Ya,Ht,rr=g(()=>{Xr();Ya=[new ie,new ie,new ie,new ie],Ht=class i{constructor(t=0,e=0,r=0,s=0){this.type="rectangle",this.x=Number(t),this.y=Number(e),this.width=Number(r),this.height=Number(s)}get left(){return this.x}get right(){return this.x+this.width}get top(){return this.y}get bottom(){return this.y+this.height}isEmpty(){return this.left===this.right||this.top===this.bottom}static get EMPTY(){return new i(0,0,0,0)}clone(){return new i(this.x,this.y,this.width,this.height)}copyFromBounds(t){return this.x=t.minX,this.y=t.minY,this.width=t.maxX-t.minX,this.height=t.maxY-t.minY,this}copyFrom(t){return this.x=t.x,this.y=t.y,this.width=t.width,this.height=t.height,this}copyTo(t){return t.copyFrom(this),t}contains(t,e){return this.width<=0||this.height<=0?!1:t>=this.x&&t<this.x+this.width&&e>=this.y&&e<this.y+this.height}strokeContains(t,e,r,s=.5){let{width:n,height:o}=this;if(n<=0||o<=0)return!1;let a=this.x,l=this.y,h=r*(1-s),c=r-h,u=a-h,d=a+n+h,f=l-h,p=l+o+h,x=a+c,m=a+n-c,_=l+c,v=l+o-c;return t>=u&&t<=d&&e>=f&&e<=p&&!(t>x&&t<m&&e>_&&e<v)}intersects(t,e){if(!e){let mt=this.x<t.x?t.x:this.x;if((this.right>t.right?t.right:this.right)<=mt)return!1;let N=this.y<t.y?t.y:this.y;return(this.bottom>t.bottom?t.bottom:this.bottom)>N}let r=this.left,s=this.right,n=this.top,o=this.bottom;if(s<=r||o<=n)return!1;let a=Ya[0].set(t.left,t.top),l=Ya[1].set(t.left,t.bottom),h=Ya[2].set(t.right,t.top),c=Ya[3].set(t.right,t.bottom);if(h.x<=a.x||l.y<=a.y)return!1;let u=Math.sign(e.a*e.d-e.b*e.c);if(u===0||(e.apply(a,a),e.apply(l,l),e.apply(h,h),e.apply(c,c),Math.max(a.x,l.x,h.x,c.x)<=r||Math.min(a.x,l.x,h.x,c.x)>=s||Math.max(a.y,l.y,h.y,c.y)<=n||Math.min(a.y,l.y,h.y,c.y)>=o))return!1;let d=u*(l.y-a.y),f=u*(a.x-l.x),p=d*r+f*n,x=d*s+f*n,m=d*r+f*o,_=d*s+f*o;if(Math.max(p,x,m,_)<=d*a.x+f*a.y||Math.min(p,x,m,_)>=d*c.x+f*c.y)return!1;let v=u*(a.y-h.y),M=u*(h.x-a.x),P=v*r+M*n,z=v*s+M*n,k=v*r+M*o,R=v*s+M*o;return!(Math.max(P,z,k,R)<=v*a.x+M*a.y||Math.min(P,z,k,R)>=v*c.x+M*c.y)}pad(t=0,e=t){return this.x-=t,this.y-=e,this.width+=t*2,this.height+=e*2,this}fit(t){let e=Math.max(this.x,t.x),r=Math.min(this.x+this.width,t.x+t.width),s=Math.max(this.y,t.y),n=Math.min(this.y+this.height,t.y+t.height);return this.x=e,this.width=Math.max(r-e,0),this.y=s,this.height=Math.max(n-s,0),this}ceil(t=1,e=.001){let r=Math.ceil((this.x+this.width-e)*t)/t,s=Math.ceil((this.y+this.height-e)*t)/t;return this.x=Math.floor((this.x+e)*t)/t,this.y=Math.floor((this.y+e)*t)/t,this.width=r-this.x,this.height=s-this.y,this}scale(t,e=t){return this.x*=t,this.y*=e,this.width*=t,this.height*=e,this}enlarge(t){let e=Math.min(this.x,t.x),r=Math.max(this.x+this.width,t.x+t.width),s=Math.min(this.y,t.y),n=Math.max(this.y+this.height,t.y+t.height);return this.x=e,this.width=r-e,this.y=s,this.height=n-s,this}getBounds(t){return t||(t=new i),t.copyFrom(this),t}containsRect(t){if(this.width<=0||this.height<=0)return!1;let e=t.x,r=t.y,s=t.x+t.width,n=t.y+t.height;return e>=this.x&&e<this.x+this.width&&r>=this.y&&r<this.y+this.height&&s>=this.x&&s<this.x+this.width&&n>=this.y&&n<this.y+this.height}set(t,e,r,s){return this.x=t,this.y=e,this.width=r,this.height=s,this}toString(){return`[pixi.js/math:Rectangle x=${this.x} y=${this.y} width=${this.width} height=${this.height}]`}}});var tm,_e,mr=g(()=>{ne();rr();tm=new it,_e=class i{constructor(t=1/0,e=1/0,r=-1/0,s=-1/0){this.minX=1/0,this.minY=1/0,this.maxX=-1/0,this.maxY=-1/0,this.matrix=tm,this.minX=t,this.minY=e,this.maxX=r,this.maxY=s}isEmpty(){return this.minX>this.maxX||this.minY>this.maxY}get rectangle(){this._rectangle||(this._rectangle=new Ht);let t=this._rectangle;return this.minX>this.maxX||this.minY>this.maxY?(t.x=0,t.y=0,t.width=0,t.height=0):t.copyFromBounds(this),t}clear(){return this.minX=1/0,this.minY=1/0,this.maxX=-1/0,this.maxY=-1/0,this.matrix=tm,this}set(t,e,r,s){this.minX=t,this.minY=e,this.maxX=r,this.maxY=s}addFrame(t,e,r,s,n){n||(n=this.matrix);let o=n.a,a=n.b,l=n.c,h=n.d,c=n.tx,u=n.ty,d=this.minX,f=this.minY,p=this.maxX,x=this.maxY,m=o*t+l*e+c,_=a*t+h*e+u;m<d&&(d=m),_<f&&(f=_),m>p&&(p=m),_>x&&(x=_),m=o*r+l*e+c,_=a*r+h*e+u,m<d&&(d=m),_<f&&(f=_),m>p&&(p=m),_>x&&(x=_),m=o*t+l*s+c,_=a*t+h*s+u,m<d&&(d=m),_<f&&(f=_),m>p&&(p=m),_>x&&(x=_),m=o*r+l*s+c,_=a*r+h*s+u,m<d&&(d=m),_<f&&(f=_),m>p&&(p=m),_>x&&(x=_),this.minX=d,this.minY=f,this.maxX=p,this.maxY=x}addRect(t,e){this.addFrame(t.x,t.y,t.x+t.width,t.y+t.height,e)}addBounds(t,e){this.addFrame(t.minX,t.minY,t.maxX,t.maxY,e)}addBoundsMask(t){this.minX=this.minX>t.minX?this.minX:t.minX,this.minY=this.minY>t.minY?this.minY:t.minY,this.maxX=this.maxX<t.maxX?this.maxX:t.maxX,this.maxY=this.maxY<t.maxY?this.maxY:t.maxY}applyMatrix(t){let e=this.minX,r=this.minY,s=this.maxX,n=this.maxY,{a:o,b:a,c:l,d:h,tx:c,ty:u}=t,d=o*e+l*r+c,f=a*e+h*r+u;this.minX=d,this.minY=f,this.maxX=d,this.maxY=f,d=o*s+l*r+c,f=a*s+h*r+u,this.minX=d<this.minX?d:this.minX,this.minY=f<this.minY?f:this.minY,this.maxX=d>this.maxX?d:this.maxX,this.maxY=f>this.maxY?f:this.maxY,d=o*e+l*n+c,f=a*e+h*n+u,this.minX=d<this.minX?d:this.minX,this.minY=f<this.minY?f:this.minY,this.maxX=d>this.maxX?d:this.maxX,this.maxY=f>this.maxY?f:this.maxY,d=o*s+l*n+c,f=a*s+h*n+u,this.minX=d<this.minX?d:this.minX,this.minY=f<this.minY?f:this.minY,this.maxX=d>this.maxX?d:this.maxX,this.maxY=f>this.maxY?f:this.maxY}fit(t){return this.minX<t.left&&(this.minX=t.left),this.maxX>t.right&&(this.maxX=t.right),this.minY<t.top&&(this.minY=t.top),this.maxY>t.bottom&&(this.maxY=t.bottom),this}fitBounds(t,e,r,s){return this.minX<t&&(this.minX=t),this.maxX>e&&(this.maxX=e),this.minY<r&&(this.minY=r),this.maxY>s&&(this.maxY=s),this}pad(t,e=t){return this.minX-=t,this.maxX+=t,this.minY-=e,this.maxY+=e,this}ceil(){return this.minX=Math.floor(this.minX),this.minY=Math.floor(this.minY),this.maxX=Math.ceil(this.maxX),this.maxY=Math.ceil(this.maxY),this}clone(){return new i(this.minX,this.minY,this.maxX,this.maxY)}scale(t,e=t){return this.minX*=t,this.minY*=e,this.maxX*=t,this.maxY*=e,this}get x(){return this.minX}set x(t){let e=this.maxX-this.minX;this.minX=t,this.maxX=t+e}get y(){return this.minY}set y(t){let e=this.maxY-this.minY;this.minY=t,this.maxY=t+e}get width(){return this.maxX-this.minX}set width(t){this.maxX=this.minX+t}get height(){return this.maxY-this.minY}set height(t){this.maxY=this.minY+t}get left(){return this.minX}get right(){return this.maxX}get top(){return this.minY}get bottom(){return this.maxY}get isPositive(){return this.maxX-this.minX>0&&this.maxY-this.minY>0}get isValid(){return this.minX+this.minY!==1/0}addVertexData(t,e,r,s){let n=this.minX,o=this.minY,a=this.maxX,l=this.maxY;s||(s=this.matrix);let h=s.a,c=s.b,u=s.c,d=s.d,f=s.tx,p=s.ty;for(let x=e;x<r;x+=2){let m=t[x],_=t[x+1],v=h*m+u*_+f,M=c*m+d*_+p;n=v<n?v:n,o=M<o?M:o,a=v>a?v:a,l=M>l?M:l}this.minX=n,this.minY=o,this.maxX=a,this.maxY=l}containsPoint(t,e){return this.minX<=t&&this.minY<=e&&this.maxX>=t&&this.maxY>=e}toString(){return`[pixi.js:Bounds minX=${this.minX} minY=${this.minY} maxX=${this.maxX} maxY=${this.maxY} width=${this.width} height=${this.height}]`}copyFrom(t){return this.minX=t.minX,this.minY=t.minY,this.maxX=t.maxX,this.maxY=t.maxY,this}}});var Xe,Ar,os=g(()=>{ne();ei();mr();Xe=xe.getPool(it),Ar=xe.getPool(_e)});var oT,em,rm=g(()=>{ne();mr();os();oT=new it,em={getFastGlobalBounds(i,t){t||(t=new _e),t.clear(),this._getGlobalBoundsRecursive(!!i,t,this.parentRenderLayer),t.isValid||t.set(0,0,0,0);let e=this.renderGroup||this.parentRenderGroup;return t.applyMatrix(e.worldTransform),t},_getGlobalBoundsRecursive(i,t,e){let r=t;if(i&&this.parentRenderLayer&&this.parentRenderLayer!==e||this.localDisplayStatus!==7||!this.measurable)return;let s=!!this.effects.length;if((this.renderGroup||s)&&(r=Ar.get().clear()),this.boundsArea)t.addRect(this.boundsArea,this.worldTransform);else{if(this.renderPipeId){let o=this.bounds;r.addFrame(o.minX,o.minY,o.maxX,o.maxY,this.groupTransform)}let n=this.children;for(let o=0;o<n.length;o++)n[o]._getGlobalBoundsRecursive(i,r,e)}if(s){let n=!1,o=this.renderGroup||this.parentRenderGroup;for(let a=0;a<this.effects.length;a++)this.effects[a].addBounds&&(n||(n=!0,r.applyMatrix(o.worldTransform)),this.effects[a].addBounds(r,!0));n&&r.applyMatrix(o.worldTransform.copyTo(oT).invert()),t.addBounds(r),Ar.return(r)}else this.renderGroup&&(t.addBounds(r,this.relativeGroupTransform),Ar.return(r))}}});function Hs(i,t,e){e.clear();let r,s;return i.parent?t?r=i.parent.worldTransform:(s=Xe.get().identity(),r=ja(i,s)):r=it.IDENTITY,im(i,e,r,t),s&&Xe.return(s),e.isValid||e.set(0,0,0,0),e}function im(i,t,e,r){if(!i.visible||!i.measurable)return;let s;r?s=i.worldTransform:(i.updateLocalTransform(),s=Xe.get(),s.appendFrom(i.localTransform,e));let n=t,o=!!i.effects.length;if(o&&(t=Ar.get().clear()),i.boundsArea)t.addRect(i.boundsArea,s);else{let a=i.bounds;a&&!a.isEmpty()&&(t.matrix=s,t.addBounds(a));for(let l=0;l<i.children.length;l++)im(i.children[l],t,s,r)}if(o){for(let a=0;a<i.effects.length;a++)i.effects[a].addBounds?.(t);n.addBounds(t,it.IDENTITY),Ar.return(t)}r||Xe.return(s)}function ja(i,t){let e=i.parent;return e&&(ja(e,t),e.updateLocalTransform(),t.append(e.localTransform)),t}var Yn=g(()=>{ne();os()});function $a(i,t){if(i===16777215||!t)return t;if(t===16777215||!i)return i;let e=i>>16&255,r=i>>8&255,s=i&255,n=t>>16&255,o=t>>8&255,a=t&255,l=e*n/255|0,h=r*o/255|0,c=s*a/255|0;return(l<<16)+(h<<8)+c}var vh=g(()=>{"use strict"});function Ws(i,t){return i===sm?t:t===sm?i:$a(i,t)}var sm,Th=g(()=>{vh();sm=16777215});function jn(i){return((i&255)<<16)+(i&65280)+(i>>16&255)}var nm,om=g(()=>{ne();Yn();os();Th();nm={getGlobalAlpha(i){if(i)return this.renderGroup?this.renderGroup.worldAlpha:this.parentRenderGroup?this.parentRenderGroup.worldAlpha*this.alpha:this.alpha;let t=this.alpha,e=this.parent;for(;e;)t*=e.alpha,e=e.parent;return t},getGlobalTransform(i=new it,t){if(t)return i.copyFrom(this.worldTransform);this.updateLocalTransform();let e=ja(this,Xe.get().identity());return i.appendFrom(this.localTransform,e),Xe.return(e),i},getGlobalTint(i){if(i)return this.renderGroup?jn(this.renderGroup.worldColor):this.parentRenderGroup?jn(Ws(this.localColor,this.parentRenderGroup.worldColor)):this.tint;let t=this.localColor,e=this.parent;for(;e;)t=Ws(t,e.localColor),e=e.parent;return jn(t)}}});function zs(i,t,e){return t.clear(),e||(e=it.IDENTITY),am(i,t,e,i,!0),t.isValid||t.set(0,0,0,0),t}function am(i,t,e,r,s){let n;if(s)n=Xe.get(),n=e.copyTo(n);else{if(!i.visible||!i.measurable)return;i.updateLocalTransform();let l=i.localTransform;n=Xe.get(),n.appendFrom(l,e)}let o=t,a=!!i.effects.length;if(a&&(t=Ar.get().clear()),i.boundsArea)t.addRect(i.boundsArea,n);else{i.renderPipeId&&(t.matrix=n,t.addBounds(i.bounds));let l=i.children;for(let h=0;h<l.length;h++)am(l[h],t,n,r,!1)}if(a){for(let l=0;l<i.effects.length;l++)i.effects[l].addLocalBounds?.(t,r);o.addBounds(t,it.IDENTITY),Ar.return(t)}Xe.return(n)}var Ka=g(()=>{ne();os()});function Sh(i,t){let e=i.children;for(let r=0;r<e.length;r++){let s=e[r],n=s.uid,o=(s._didViewChangeTick&65535)<<16|s._didContainerChangeTick&65535,a=t.index;(t.data[a]!==n||t.data[a+1]!==o)&&(t.data[t.index]=n,t.data[t.index+1]=o,t.didChange=!0),t.index=a+2,s.children.length&&Sh(s,t)}return t.didChange}var lm=g(()=>{"use strict"});var aT,cm,hm=g(()=>{ne();mr();Yn();Ka();lm();aT=new it,cm={_localBoundsCacheId:-1,_localBoundsCacheData:null,_setWidth(i,t){let e=Math.sign(this.scale.x)||1;t!==0?this.scale.x=i/t*e:this.scale.x=e},_setHeight(i,t){let e=Math.sign(this.scale.y)||1;t!==0?this.scale.y=i/t*e:this.scale.y=e},getLocalBounds(){this._localBoundsCacheData||(this._localBoundsCacheData={data:[],index:1,didChange:!1,localBounds:new _e});let i=this._localBoundsCacheData;return i.index=1,i.didChange=!1,i.data[0]!==this._didViewChangeTick&&(i.didChange=!0,i.data[0]=this._didViewChangeTick),Sh(this,i),i.didChange&&zs(this,i.localBounds,aT),i.localBounds},getBounds(i,t){return Hs(this,i,t||new _e)}}});var um,dm=g(()=>{"use strict";um={_onRender:null,set onRender(i){let t=this.renderGroup||this.parentRenderGroup;if(!i){this._onRender&&t?.removeOnRender(this),this._onRender=null;return}this._onRender||t?.addOnRender(this),this._onRender=i},get onRender(){return this._onRender}}});function lT(i,t){return i._zIndex-t._zIndex}var fm,pm=g(()=>{"use strict";fm={_zIndex:0,sortDirty:!1,sortableChildren:!1,get zIndex(){return this._zIndex},set zIndex(i){this._zIndex!==i&&(this._zIndex=i,this.depthOfChildModified())},depthOfChildModified(){this.parent&&(this.parent.sortableChildren=!0,this.parent.sortDirty=!0),this.parentRenderGroup&&(this.parentRenderGroup.structureDidChange=!0)},sortChildren(){this.sortDirty&&(this.sortDirty=!1,this.children.sort(lT))}}});var mm,gm=g(()=>{Xr();os();mm={getGlobalPosition(i=new ie,t=!1){return this.parent?this.parent.toGlobal(this._position,i,t):(i.x=this._position.x,i.y=this._position.y),i},toGlobal(i,t,e=!1){let r=this.getGlobalTransform(Xe.get(),e);return t=r.apply(i,t),Xe.return(r),t},toLocal(i,t,e,r){t&&(i=t.toGlobal(i,e,r));let s=this.getGlobalTransform(Xe.get(),r);return e=s.applyInverse(i,e),Xe.return(s),e}}});var Vs,wh=g(()=>{Ke();Vs=class{constructor(){this.uid=Lt("instructionSet"),this.instructions=[],this.instructionSize=0,this.renderables=[],this.gcTick=0}reset(){this.instructionSize=0}destroy(){this.instructions.length=0,this.renderables.length=0,this.renderPipes=null,this.gcTick=0}add(t){this.instructions[this.instructionSize++]=t}log(){this.instructions.length=this.instructionSize,console.table(this.instructions,["type","action"])}}});function xi(i){return i+=i===0?1:0,--i,i|=i>>>1,i|=i>>>2,i|=i>>>4,i|=i>>>8,i|=i>>>16,i+1}function Mh(i){return!(i&i-1)&&!!i}var $n=g(()=>{"use strict"});function qa(i){let t={};for(let e in i)i[e]!==void 0&&(t[e]=i[e]);return t}var Eh=g(()=>{"use strict"});function cT(i){let t=xm[i];return t===void 0&&(xm[i]=Lt("resource")),t}var xm,_m,gr,as=g(()=>{or();Ke();Le();xm=Object.create(null);_m=class ym extends ge{constructor(t={}){super(),this._resourceType="textureSampler",this._touched=0,this._maxAnisotropy=1,this.destroyed=!1,t={...ym.defaultOptions,...t},this.addressMode=t.addressMode,this.addressModeU=t.addressModeU??this.addressModeU,this.addressModeV=t.addressModeV??this.addressModeV,this.addressModeW=t.addressModeW??this.addressModeW,this.scaleMode=t.scaleMode,this.magFilter=t.magFilter??this.magFilter,this.minFilter=t.minFilter??this.minFilter,this.mipmapFilter=t.mipmapFilter??this.mipmapFilter,this.lodMinClamp=t.lodMinClamp,this.lodMaxClamp=t.lodMaxClamp,this.compare=t.compare,this.maxAnisotropy=t.maxAnisotropy??1}set addressMode(t){this.addressModeU=t,this.addressModeV=t,this.addressModeW=t}get addressMode(){return this.addressModeU}set wrapMode(t){Et(Nt,"TextureStyle.wrapMode is now TextureStyle.addressMode"),this.addressMode=t}get wrapMode(){return this.addressMode}set scaleMode(t){this.magFilter=t,this.minFilter=t,this.mipmapFilter=t}get scaleMode(){return this.magFilter}set maxAnisotropy(t){this._maxAnisotropy=Math.min(t,16),this._maxAnisotropy>1&&(this.scaleMode="linear")}get maxAnisotropy(){return this._maxAnisotropy}get _resourceId(){return this._sharedResourceId||this._generateResourceId()}update(){this.emit("change",this),this._sharedResourceId=null}_generateResourceId(){let t=`${this.addressModeU}-${this.addressModeV}-${this.addressModeW}-${this.magFilter}-${this.minFilter}-${this.mipmapFilter}-${this.lodMinClamp}-${this.lodMaxClamp}-${this.compare}-${this._maxAnisotropy}`;return this._sharedResourceId=cT(t),this._resourceId}destroy(){this.destroyed=!0,this.emit("destroy",this),this.emit("change",this),this.removeAllListeners()}};_m.defaultOptions={addressMode:"clamp-to-edge",scaleMode:"linear"};gr=_m});var bm,de,xr=g(()=>{or();$n();Eh();Ke();as();bm=class vm extends ge{constructor(t={}){super(),this.options=t,this.uid=Lt("textureSource"),this._resourceType="textureSource",this._resourceId=Lt("resource"),this.uploadMethodId="unknown",this._resolution=1,this.pixelWidth=1,this.pixelHeight=1,this.width=1,this.height=1,this.sampleCount=1,this.mipLevelCount=1,this.autoGenerateMipmaps=!1,this.format="rgba8unorm",this.dimension="2d",this.antialias=!1,this._touched=0,this._batchTick=-1,this._textureBindLocation=-1,t={...vm.defaultOptions,...t},this.label=t.label??"",this.resource=t.resource,this.autoGarbageCollect=t.autoGarbageCollect,this._resolution=t.resolution,t.width?this.pixelWidth=t.width*this._resolution:this.pixelWidth=this.resource?this.resourceWidth??1:1,t.height?this.pixelHeight=t.height*this._resolution:this.pixelHeight=this.resource?this.resourceHeight??1:1,this.width=this.pixelWidth/this._resolution,this.height=this.pixelHeight/this._resolution,this.format=t.format,this.dimension=t.dimensions,this.mipLevelCount=t.mipLevelCount,this.autoGenerateMipmaps=t.autoGenerateMipmaps,this.sampleCount=t.sampleCount,this.antialias=t.antialias,this.alphaMode=t.alphaMode,this.style=new gr(qa(t)),this.destroyed=!1,this._refreshPOT()}get source(){return this}get style(){return this._style}set style(t){this.style!==t&&(this._style?.off("change",this._onStyleChange,this),this._style=t,this._style?.on("change",this._onStyleChange,this),this._onStyleChange())}set maxAnisotropy(t){this._style.maxAnisotropy=t}get maxAnisotropy(){return this._style.maxAnisotropy}get addressMode(){return this._style.addressMode}set addressMode(t){this._style.addressMode=t}get repeatMode(){return this._style.addressMode}set repeatMode(t){this._style.addressMode=t}get magFilter(){return this._style.magFilter}set magFilter(t){this._style.magFilter=t}get minFilter(){return this._style.minFilter}set minFilter(t){this._style.minFilter=t}get mipmapFilter(){return this._style.mipmapFilter}set mipmapFilter(t){this._style.mipmapFilter=t}get lodMinClamp(){return this._style.lodMinClamp}set lodMinClamp(t){this._style.lodMinClamp=t}get lodMaxClamp(){return this._style.lodMaxClamp}set lodMaxClamp(t){this._style.lodMaxClamp=t}_onStyleChange(){this.emit("styleChange",this)}update(){if(this.resource){let t=this._resolution;if(this.resize(this.resourceWidth/t,this.resourceHeight/t))return}this.emit("update",this)}destroy(){this.destroyed=!0,this.emit("destroy",this),this.emit("change",this),this._style&&(this._style.destroy(),this._style=null),this.uploadMethodId=null,this.resource=null,this.removeAllListeners()}unload(){this._resourceId=Lt("resource"),this.emit("change",this),this.emit("unload",this)}get resourceWidth(){let{resource:t}=this;return t.naturalWidth||t.videoWidth||t.displayWidth||t.width}get resourceHeight(){let{resource:t}=this;return t.naturalHeight||t.videoHeight||t.displayHeight||t.height}get resolution(){return this._resolution}set resolution(t){this._resolution!==t&&(this._resolution=t,this.width=this.pixelWidth/t,this.height=this.pixelHeight/t)}resize(t,e,r){r||(r=this._resolution),t||(t=this.width),e||(e=this.height);let s=Math.round(t*r),n=Math.round(e*r);return this.width=s/r,this.height=n/r,this._resolution=r,this.pixelWidth===s&&this.pixelHeight===n?!1:(this._refreshPOT(),this.pixelWidth=s,this.pixelHeight=n,this.emit("resize",this),this._resourceId=Lt("resource"),this.emit("change",this),!0)}updateMipmaps(){this.autoGenerateMipmaps&&this.mipLevelCount>1&&this.emit("updateMipmaps",this)}set wrapMode(t){this._style.wrapMode=t}get wrapMode(){return this._style.wrapMode}set scaleMode(t){this._style.scaleMode=t}get scaleMode(){return this._style.scaleMode}_refreshPOT(){this.isPowerOfTwo=Mh(this.pixelWidth)&&Mh(this.pixelHeight)}static test(t){throw new Error("Unimplemented")}};bm.defaultOptions={resolution:1,format:"bgra8unorm",alphaMode:"premultiply-alpha-on-upload",dimensions:"2d",mipLevelCount:1,autoGenerateMipmaps:!1,sampleCount:1,antialias:!1,autoGarbageCollect:!1};de=bm});function hT(){for(let i=0;i<16;i++){let t=[];Ph.push(t);for(let e=0;e<16;e++){let r=Za(ls[i]*ls[e]+hs[i]*cs[e]),s=Za(cs[i]*ls[e]+us[i]*cs[e]),n=Za(ls[i]*hs[e]+hs[i]*us[e]),o=Za(cs[i]*hs[e]+us[i]*us[e]);for(let a=0;a<16;a++)if(ls[a]===r&&cs[a]===s&&hs[a]===n&&us[a]===o){t.push(a);break}}}for(let i=0;i<16;i++){let t=new it;t.set(ls[i],cs[i],hs[i],us[i],0,0),Tm.push(t)}}var ls,cs,hs,us,Ph,Tm,Za,we,Sm=g(()=>{ne();ls=[1,1,0,-1,-1,-1,0,1,1,1,0,-1,-1,-1,0,1],cs=[0,1,1,1,0,-1,-1,-1,0,1,1,1,0,-1,-1,-1],hs=[0,-1,-1,-1,0,1,1,1,0,1,1,1,0,-1,-1,-1],us=[1,1,0,-1,-1,-1,0,1,-1,-1,0,1,1,1,0,-1],Ph=[],Tm=[],Za=Math.sign;hT();we={E:0,SE:1,S:2,SW:3,W:4,NW:5,N:6,NE:7,MIRROR_VERTICAL:8,MAIN_DIAGONAL:10,MIRROR_HORIZONTAL:12,REVERSE_DIAGONAL:14,uX:i=>ls[i],uY:i=>cs[i],vX:i=>hs[i],vY:i=>us[i],inv:i=>i&8?i&15:-i&7,add:(i,t)=>Ph[i][t],sub:(i,t)=>Ph[i][we.inv(t)],rotate180:i=>i^4,isVertical:i=>(i&3)===2,byDirection:(i,t)=>Math.abs(i)*2<=Math.abs(t)?t>=0?we.S:we.N:Math.abs(t)*2<=Math.abs(i)?i>0?we.E:we.W:t>0?i>0?we.SE:we.SW:i>0?we.NE:we.NW,matrixAppendRotationInv:(i,t,e=0,r=0)=>{let s=Tm[we.inv(t)];s.tx=e,s.ty=r,i.append(s)},transformRectCoords:(i,t,e,r)=>{let{x:s,y:n,width:o,height:a}=i,{x:l,y:h,width:c,height:u}=t;return e===we.E?(r.set(s+l,n+h,o,a),r):e===we.S?r.set(c-n-a+l,s+h,a,o):e===we.W?r.set(c-s-o+l,u-n-a+h,o,a):e===we.N?r.set(n+l,u-s-o+h,a,o):r.set(s+l,n+h,o,a)}}});var Ch,wm=g(()=>{"use strict";Ch=()=>{}});var ds,Ah=g(()=>{et();xr();ds=class extends de{constructor(t){let e=t.resource||new Float32Array(t.width*t.height*4),r=t.format;r||(e instanceof Float32Array?r="rgba32float":e instanceof Int32Array||e instanceof Uint32Array?r="rgba32uint":e instanceof Int16Array||e instanceof Uint16Array?r="rgba16uint":(e instanceof Int8Array,r="bgra8unorm")),super({...t,resource:e,format:r}),this.uploadMethodId="buffer"}static test(t){return t instanceof Int8Array||t instanceof Uint8Array||t instanceof Uint8ClampedArray||t instanceof Int16Array||t instanceof Uint16Array||t instanceof Int32Array||t instanceof Uint32Array||t instanceof Float32Array}};ds.extension=E.TextureSource});var Mm,Xs,kh=g(()=>{ne();Mm=new it,Xs=class{constructor(t,e){this.mapCoord=new it,this.uClampFrame=new Float32Array(4),this.uClampOffset=new Float32Array(2),this._textureID=-1,this._updateID=0,this.clampOffset=0,typeof e>"u"?this.clampMargin=t.width<10?0:.5:this.clampMargin=e,this.isSimple=!1,this.texture=t}get texture(){return this._texture}set texture(t){this.texture!==t&&(this._texture?.removeListener("update",this.update,this),this._texture=t,this._texture.addListener("update",this.update,this),this.update())}multiplyUvs(t,e){e===void 0&&(e=t);let r=this.mapCoord;for(let s=0;s<t.length;s+=2){let n=t[s],o=t[s+1];e[s]=n*r.a+o*r.c+r.tx,e[s+1]=n*r.b+o*r.d+r.ty}return e}update(){let t=this._texture;this._updateID++;let e=t.uvs;this.mapCoord.set(e.x1-e.x0,e.y1-e.y0,e.x3-e.x0,e.y3-e.y0,e.x0,e.y0);let r=t.orig,s=t.trim;s&&(Mm.set(r.width/s.width,0,0,r.height/s.height,-s.x/s.width,-s.y/s.height),this.mapCoord.append(Mm));let n=t.source,o=this.uClampFrame,a=this.clampMargin/n._resolution,l=this.clampOffset/n._resolution;return o[0]=(t.frame.x+a+l)/n.width,o[1]=(t.frame.y+a+l)/n.height,o[2]=(t.frame.x+t.frame.width-a+l)/n.width,o[3]=(t.frame.y+t.frame.height-a+l)/n.height,this.uClampOffset[0]=this.clampOffset/n.pixelWidth,this.uClampOffset[1]=this.clampOffset/n.pixelHeight,this.isSimple=t.frame.width===n.width&&t.frame.height===n.height&&t.rotate===0,!0}}});var lt,Pe=g(()=>{or();Sm();rr();Ke();Le();wm();Ah();xr();kh();lt=class extends ge{constructor({source:t,label:e,frame:r,orig:s,trim:n,defaultAnchor:o,defaultBorders:a,rotate:l,dynamic:h}={}){if(super(),this.uid=Lt("texture"),this.uvs={x0:0,y0:0,x1:0,y1:0,x2:0,y2:0,x3:0,y3:0},this.frame=new Ht,this.noFrame=!1,this.dynamic=!1,this.isTexture=!0,this.label=e,this.source=t?.source??new de,this.noFrame=!r,r)this.frame.copyFrom(r);else{let{width:c,height:u}=this._source;this.frame.width=c,this.frame.height=u}this.orig=s||this.frame,this.trim=n,this.rotate=l??0,this.defaultAnchor=o,this.defaultBorders=a,this.destroyed=!1,this.dynamic=h||!1,this.updateUvs()}set source(t){this._source&&this._source.off("resize",this.update,this),this._source=t,t.on("resize",this.update,this),this.emit("update",this)}get source(){return this._source}get textureMatrix(){return this._textureMatrix||(this._textureMatrix=new Xs(this)),this._textureMatrix}get width(){return this.orig.width}get height(){return this.orig.height}updateUvs(){let{uvs:t,frame:e}=this,{width:r,height:s}=this._source,n=e.x/r,o=e.y/s,a=e.width/r,l=e.height/s,h=this.rotate;if(h){let c=a/2,u=l/2,d=n+c,f=o+u;h=we.add(h,we.NW),t.x0=d+c*we.uX(h),t.y0=f+u*we.uY(h),h=we.add(h,2),t.x1=d+c*we.uX(h),t.y1=f+u*we.uY(h),h=we.add(h,2),t.x2=d+c*we.uX(h),t.y2=f+u*we.uY(h),h=we.add(h,2),t.x3=d+c*we.uX(h),t.y3=f+u*we.uY(h)}else t.x0=n,t.y0=o,t.x1=n+a,t.y1=o,t.x2=n+a,t.y2=o+l,t.x3=n,t.y3=o+l}destroy(t=!1){this._source&&(this._source.off("resize",this.update,this),t&&(this._source.destroy(),this._source=null)),this._textureMatrix=null,this.destroyed=!0,this.emit("destroy",this),this.removeAllListeners()}update(){this.noFrame&&(this.frame.width=this._source.width,this.frame.height=this._source.height),this.updateUvs(),this.emit("update",this)}get baseTexture(){return Et(Nt,"Texture.baseTexture is now Texture.source"),this._source}};lt.EMPTY=new lt({label:"EMPTY",source:new de({label:"EMPTY"})});lt.EMPTY.destroy=Ch;lt.WHITE=new lt({source:new ds({resource:new Uint8Array([255,255,255,255]),width:1,height:1,alphaMode:"premultiply-alpha-on-upload",label:"WHITE"}),label:"WHITE"});lt.WHITE.destroy=Ch});var uT,Rh,De,Wi=g(()=>{$n();ns();xr();Pe();as();uT=0,Rh=class{constructor(t){this._poolKeyHash=Object.create(null),this._texturePool={},this.textureOptions=t||{},this.enableFullScreen=!1,this.textureStyle=new gr(this.textureOptions)}createTexture(t,e,r){let s=new de({...this.textureOptions,width:t,height:e,resolution:1,antialias:r,autoGarbageCollect:!1});return new lt({source:s,label:`texturePool_${uT++}`})}getOptimalTexture(t,e,r=1,s){let n=Math.ceil(t*r-1e-6),o=Math.ceil(e*r-1e-6);n=xi(n),o=xi(o);let a=(n<<17)+(o<<1)+(s?1:0);this._texturePool[a]||(this._texturePool[a]=[]);let l=this._texturePool[a].pop();return l||(l=this.createTexture(n,o,s)),l.source._resolution=r,l.source.width=n/r,l.source.height=o/r,l.source.pixelWidth=n,l.source.pixelHeight=o,l.frame.x=0,l.frame.y=0,l.frame.width=t,l.frame.height=e,l.updateUvs(),this._poolKeyHash[l.uid]=a,l}getSameSizeTexture(t,e=!1){let r=t.source;return this.getOptimalTexture(t.width,t.height,r._resolution,e)}returnTexture(t,e=!1){let r=this._poolKeyHash[t.uid];e&&(t.source.style=this.textureStyle),this._texturePool[r].push(t)}clear(t){if(t=t!==!1,t)for(let e in this._texturePool){let r=this._texturePool[e];if(r)for(let s=0;s<r.length;s++)r[s].destroy(!0)}this._texturePool={}}},De=new Rh;Gr.register(De)});var fs,Bh=g(()=>{ne();wh();Wi();fs=class{constructor(){this.renderPipeId="renderGroup",this.root=null,this.canBundle=!1,this.renderGroupParent=null,this.renderGroupChildren=[],this.worldTransform=new it,this.worldColorAlpha=4294967295,this.worldColor=16777215,this.worldAlpha=1,this.childrenToUpdate=Object.create(null),this.updateTick=0,this.gcTick=0,this.childrenRenderablesToUpdate={list:[],index:0},this.structureDidChange=!0,this.instructionSet=new Vs,this._onRenderContainers=[],this.textureNeedsUpdate=!0,this.isCachedAsTexture=!1,this._matrixDirty=7}init(t){this.root=t,t._onRender&&this.addOnRender(t),t.didChange=!0;let e=t.children;for(let r=0;r<e.length;r++){let s=e[r];s._updateFlags=15,this.addChild(s)}}enableCacheAsTexture(t={}){this.textureOptions=t,this.isCachedAsTexture=!0,this.textureNeedsUpdate=!0}disableCacheAsTexture(){this.isCachedAsTexture=!1,this.texture&&(De.returnTexture(this.texture,!0),this.texture=null)}updateCacheTexture(){this.textureNeedsUpdate=!0;let t=this._parentCacheAsTextureRenderGroup;t&&!t.textureNeedsUpdate&&t.updateCacheTexture()}reset(){this.renderGroupChildren.length=0;for(let t in this.childrenToUpdate){let e=this.childrenToUpdate[t];e.list.fill(null),e.index=0}this.childrenRenderablesToUpdate.index=0,this.childrenRenderablesToUpdate.list.fill(null),this.root=null,this.updateTick=0,this.structureDidChange=!0,this._onRenderContainers.length=0,this.renderGroupParent=null,this.disableCacheAsTexture()}get localTransform(){return this.root.localTransform}addRenderGroupChild(t){t.renderGroupParent&&t.renderGroupParent._removeRenderGroupChild(t),t.renderGroupParent=this,this.renderGroupChildren.push(t)}_removeRenderGroupChild(t){let e=this.renderGroupChildren.indexOf(t);e>-1&&this.renderGroupChildren.splice(e,1),t.renderGroupParent=null}addChild(t){if(this.structureDidChange=!0,t.parentRenderGroup=this,t.updateTick=-1,t.parent===this.root?t.relativeRenderGroupDepth=1:t.relativeRenderGroupDepth=t.parent.relativeRenderGroupDepth+1,t.didChange=!0,this.onChildUpdate(t),t.renderGroup){this.addRenderGroupChild(t.renderGroup);return}t._onRender&&this.addOnRender(t);let e=t.children;for(let r=0;r<e.length;r++)this.addChild(e[r])}removeChild(t){if(this.structureDidChange=!0,t._onRender&&(t.renderGroup||this.removeOnRender(t)),t.parentRenderGroup=null,t.renderGroup){this._removeRenderGroupChild(t.renderGroup);return}let e=t.children;for(let r=0;r<e.length;r++)this.removeChild(e[r])}removeChildren(t){for(let e=0;e<t.length;e++)this.removeChild(t[e])}onChildUpdate(t){let e=this.childrenToUpdate[t.relativeRenderGroupDepth];e||(e=this.childrenToUpdate[t.relativeRenderGroupDepth]={index:0,list:[]}),e.list[e.index++]=t}updateRenderable(t){t.globalDisplayStatus<7||(this.instructionSet.renderPipes[t.renderPipeId].updateRenderable(t),t.didViewUpdate=!1)}onChildViewUpdate(t){this.childrenRenderablesToUpdate.list[this.childrenRenderablesToUpdate.index++]=t}get isRenderable(){return this.root.localDisplayStatus===7&&this.worldAlpha>0}addOnRender(t){this._onRenderContainers.push(t)}removeOnRender(t){this._onRenderContainers.splice(this._onRenderContainers.indexOf(t),1)}runOnRender(t){for(let e=0;e<this._onRenderContainers.length;e++)this._onRenderContainers[e]._onRender(t)}destroy(){this.disableCacheAsTexture(),this.renderGroupParent=null,this.root=null,this.childrenRenderablesToUpdate=null,this.childrenToUpdate=null,this.renderGroupChildren=null,this._onRenderContainers=null,this.instructionSet=null}getChildren(t=[]){let e=this.root.children;for(let r=0;r<e.length;r++)this._getChildren(e[r],t);return t}_getChildren(t,e=[]){if(e.push(t),t.renderGroup)return e;let r=t.children;for(let s=0;s<r.length;s++)this._getChildren(r[s],e);return e}invalidateMatrices(){this._matrixDirty=7}get inverseWorldTransform(){return(this._matrixDirty&1)===0?this._inverseWorldTransform:(this._matrixDirty&=-2,this._inverseWorldTransform||(this._inverseWorldTransform=new it),this._inverseWorldTransform.copyFrom(this.worldTransform).invert())}get textureOffsetInverseTransform(){return(this._matrixDirty&2)===0?this._textureOffsetInverseTransform:(this._matrixDirty&=-3,this._textureOffsetInverseTransform||(this._textureOffsetInverseTransform=new it),this._textureOffsetInverseTransform.copyFrom(this.inverseWorldTransform).translate(-this._textureBounds.x,-this._textureBounds.y))}get inverseParentTextureTransform(){if((this._matrixDirty&4)===0)return this._inverseParentTextureTransform;this._matrixDirty&=-5;let t=this._parentCacheAsTextureRenderGroup;return t?(this._inverseParentTextureTransform||(this._inverseParentTextureTransform=new it),this._inverseParentTextureTransform.copyFrom(this.worldTransform).prepend(t.inverseWorldTransform).translate(-t._textureBounds.x,-t._textureBounds.y)):this.worldTransform}get cacheToLocalTransform(){return this.isCachedAsTexture?this.textureOffsetInverseTransform:this._parentCacheAsTextureRenderGroup?this._parentCacheAsTextureRenderGroup.textureOffsetInverseTransform:null}}});function Em(i,t,e={}){for(let r in t)!e[r]&&t[r]!==void 0&&(i[r]=t[r])}var Pm=g(()=>{"use strict"});var Ih,Qa,Fh,Ja,Ys,Kn,ps,Ne,ri=g(()=>{or();fr();Gp();et();ne();fh();mh();Ke();Le();Ge();ei();Vp();Yp();$p();Zp();Jp();rm();om();hm();dm();pm();gm();Bh();Pm();Ih=new er(null),Qa=new er(null),Fh=new er(null,1,1),Ja=new er(null),Ys=1,Kn=2,ps=4,Ne=class i extends ge{constructor(t={}){super(),this.uid=Lt("renderable"),this._updateFlags=15,this.renderGroup=null,this.parentRenderGroup=null,this.parentRenderGroupIndex=0,this.didChange=!1,this.didViewUpdate=!1,this.relativeRenderGroupDepth=0,this.children=[],this.parent=null,this.includeInBuild=!0,this.measurable=!0,this.isSimple=!0,this.parentRenderLayer=null,this.updateTick=-1,this.localTransform=new it,this.relativeGroupTransform=new it,this.groupTransform=this.relativeGroupTransform,this.destroyed=!1,this._position=new er(this,0,0),this._scale=Fh,this._pivot=Qa,this._origin=Ja,this._skew=Ih,this._cx=1,this._sx=0,this._cy=0,this._sy=1,this._rotation=0,this.localColor=16777215,this.localAlpha=1,this.groupAlpha=1,this.groupColor=16777215,this.groupColorAlpha=4294967295,this.localBlendMode="inherit",this.groupBlendMode="normal",this.localDisplayStatus=7,this.globalDisplayStatus=7,this._didContainerChangeTick=0,this._didViewChangeTick=0,this._didLocalTransformChangeId=-1,this.effects=[],Em(this,t,{children:!0,parent:!0,effects:!0}),t.children?.forEach(e=>this.addChild(e)),t.parent?.addChild(this)}static mixin(t){Et("8.8.0","Container.mixin is deprecated, please use extensions.mixin instead."),Mt.mixin(i,t)}set _didChangeId(t){this._didViewChangeTick=t>>12&4095,this._didContainerChangeTick=t&4095}get _didChangeId(){return this._didContainerChangeTick&4095|(this._didViewChangeTick&4095)<<12}addChild(...t){if(this.allowChildren||Et(Nt,"addChild: Only Containers will be allowed to add children in v8.0.0"),t.length>1){for(let s=0;s<t.length;s++)this.addChild(t[s]);return t[0]}let e=t[0],r=this.renderGroup||this.parentRenderGroup;return e.parent===this?(this.children.splice(this.children.indexOf(e),1),this.children.push(e),r&&(r.structureDidChange=!0),e):(e.parent&&e.parent.removeChild(e),this.children.push(e),this.sortableChildren&&(this.sortDirty=!0),e.parent=this,e.didChange=!0,e._updateFlags=15,r&&r.addChild(e),this.emit("childAdded",e,this,this.children.length-1),e.emit("added",this),this._didViewChangeTick++,e._zIndex!==0&&e.depthOfChildModified(),e)}removeChild(...t){if(t.length>1){for(let s=0;s<t.length;s++)this.removeChild(t[s]);return t[0]}let e=t[0],r=this.children.indexOf(e);return r>-1&&(this._didViewChangeTick++,this.children.splice(r,1),this.renderGroup?this.renderGroup.removeChild(e):this.parentRenderGroup&&this.parentRenderGroup.removeChild(e),e.parentRenderLayer&&e.parentRenderLayer.detach(e),e.parent=null,this.emit("childRemoved",e,this,r),e.emit("removed",this)),e}_onUpdate(t){t&&t===this._skew&&this._updateSkew(),this._didContainerChangeTick++,!this.didChange&&(this.didChange=!0,this.parentRenderGroup&&this.parentRenderGroup.onChildUpdate(this))}set isRenderGroup(t){!!this.renderGroup!==t&&(t?this.enableRenderGroup():this.disableRenderGroup())}get isRenderGroup(){return!!this.renderGroup}enableRenderGroup(){if(this.renderGroup)return;let t=this.parentRenderGroup;t?.removeChild(this),this.renderGroup=xe.get(fs,this),this.groupTransform=it.IDENTITY,t?.addChild(this),this._updateIsSimple()}disableRenderGroup(){if(!this.renderGroup)return;let t=this.parentRenderGroup;t?.removeChild(this),xe.return(this.renderGroup),this.renderGroup=null,this.groupTransform=this.relativeGroupTransform,t?.addChild(this),this._updateIsSimple()}_updateIsSimple(){this.isSimple=!this.renderGroup&&this.effects.length===0}get worldTransform(){return this._worldTransform||(this._worldTransform=new it),this.renderGroup?this._worldTransform.copyFrom(this.renderGroup.worldTransform):this.parentRenderGroup&&this._worldTransform.appendFrom(this.relativeGroupTransform,this.parentRenderGroup.worldTransform),this._worldTransform}get x(){return this._position.x}set x(t){this._position.x=t}get y(){return this._position.y}set y(t){this._position.y=t}get position(){return this._position}set position(t){this._position.copyFrom(t)}get rotation(){return this._rotation}set rotation(t){this._rotation!==t&&(this._rotation=t,this._onUpdate(this._skew))}get angle(){return this.rotation*Up}set angle(t){this.rotation=t*Op}get pivot(){return this._pivot===Qa&&(this._pivot=new er(this,0,0)),this._pivot}set pivot(t){this._pivot===Qa&&(this._pivot=new er(this,0,0),this._origin!==Ja&&Pt("Setting both a pivot and origin on a Container is not recommended. This can lead to unexpected behavior if not handled carefully.")),typeof t=="number"?this._pivot.set(t):this._pivot.copyFrom(t)}get skew(){return this._skew===Ih&&(this._skew=new er(this,0,0)),this._skew}set skew(t){this._skew===Ih&&(this._skew=new er(this,0,0)),this._skew.copyFrom(t)}get scale(){return this._scale===Fh&&(this._scale=new er(this,1,1)),this._scale}set scale(t){this._scale===Fh&&(this._scale=new er(this,0,0)),typeof t=="string"&&(t=parseFloat(t)),typeof t=="number"?this._scale.set(t):this._scale.copyFrom(t)}get origin(){return this._origin===Ja&&(this._origin=new er(this,0,0)),this._origin}set origin(t){this._origin===Ja&&(this._origin=new er(this,0,0),this._pivot!==Qa&&Pt("Setting both a pivot and origin on a Container is not recommended. This can lead to unexpected behavior if not handled carefully.")),typeof t=="number"?this._origin.set(t):this._origin.copyFrom(t)}get width(){return Math.abs(this.scale.x*this.getLocalBounds().width)}set width(t){let e=this.getLocalBounds().width;this._setWidth(t,e)}get height(){return Math.abs(this.scale.y*this.getLocalBounds().height)}set height(t){let e=this.getLocalBounds().height;this._setHeight(t,e)}getSize(t){t||(t={});let e=this.getLocalBounds();return t.width=Math.abs(this.scale.x*e.width),t.height=Math.abs(this.scale.y*e.height),t}setSize(t,e){let r=this.getLocalBounds();typeof t=="object"?(e=t.height??t.width,t=t.width):e??(e=t),t!==void 0&&this._setWidth(t,r.width),e!==void 0&&this._setHeight(e,r.height)}_updateSkew(){let t=this._rotation,e=this._skew;this._cx=Math.cos(t+e._y),this._sx=Math.sin(t+e._y),this._cy=-Math.sin(t-e._x),this._sy=Math.cos(t-e._x)}updateTransform(t){return this.position.set(typeof t.x=="number"?t.x:this.position.x,typeof t.y=="number"?t.y:this.position.y),this.scale.set(typeof t.scaleX=="number"?t.scaleX||1:this.scale.x,typeof t.scaleY=="number"?t.scaleY||1:this.scale.y),this.rotation=typeof t.rotation=="number"?t.rotation:this.rotation,this.skew.set(typeof t.skewX=="number"?t.skewX:this.skew.x,typeof t.skewY=="number"?t.skewY:this.skew.y),this.pivot.set(typeof t.pivotX=="number"?t.pivotX:this.pivot.x,typeof t.pivotY=="number"?t.pivotY:this.pivot.y),this.origin.set(typeof t.originX=="number"?t.originX:this.origin.x,typeof t.originY=="number"?t.originY:this.origin.y),this}setFromMatrix(t){t.decompose(this)}updateLocalTransform(){let t=this._didContainerChangeTick;if(this._didLocalTransformChangeId===t)return;this._didLocalTransformChangeId=t;let e=this.localTransform,r=this._scale,s=this._pivot,n=this._origin,o=this._position,a=r._x,l=r._y,h=s._x,c=s._y,u=-n._x,d=-n._y;e.a=this._cx*a,e.b=this._sx*a,e.c=this._cy*l,e.d=this._sy*l,e.tx=o._x-(h*e.a+c*e.c)+(u*e.a+d*e.c)-u,e.ty=o._y-(h*e.b+c*e.d)+(u*e.b+d*e.d)-d}set alpha(t){t!==this.localAlpha&&(this.localAlpha=t,this._updateFlags|=Ys,this._onUpdate())}get alpha(){return this.localAlpha}set tint(t){let r=Jt.shared.setValue(t??16777215).toBgrNumber();r!==this.localColor&&(this.localColor=r,this._updateFlags|=Ys,this._onUpdate())}get tint(){return jn(this.localColor)}set blendMode(t){this.localBlendMode!==t&&(this.parentRenderGroup&&(this.parentRenderGroup.structureDidChange=!0),this._updateFlags|=Kn,this.localBlendMode=t,this._onUpdate())}get blendMode(){return this.localBlendMode}get visible(){return!!(this.localDisplayStatus&2)}set visible(t){let e=t?2:0;(this.localDisplayStatus&2)!==e&&(this.parentRenderGroup&&(this.parentRenderGroup.structureDidChange=!0),this._updateFlags|=ps,this.localDisplayStatus^=2,this._onUpdate())}get culled(){return!(this.localDisplayStatus&4)}set culled(t){let e=t?0:4;(this.localDisplayStatus&4)!==e&&(this.parentRenderGroup&&(this.parentRenderGroup.structureDidChange=!0),this._updateFlags|=ps,this.localDisplayStatus^=4,this._onUpdate())}get renderable(){return!!(this.localDisplayStatus&1)}set renderable(t){let e=t?1:0;(this.localDisplayStatus&1)!==e&&(this._updateFlags|=ps,this.localDisplayStatus^=1,this.parentRenderGroup&&(this.parentRenderGroup.structureDidChange=!0),this._onUpdate())}get isRenderable(){return this.localDisplayStatus===7&&this.groupAlpha>0}destroy(t=!1){if(this.destroyed)return;this.destroyed=!0;let e;if(this.children.length&&(e=this.removeChildren(0,this.children.length)),this.removeFromParent(),this.parent=null,this._maskEffect=null,this._filterEffect=null,this.effects=null,this._position=null,this._scale=null,this._pivot=null,this._origin=null,this._skew=null,this.emit("destroyed",this),this.removeAllListeners(),(typeof t=="boolean"?t:t?.children)&&e)for(let s=0;s<e.length;++s)e[s].destroy(t);this.renderGroup?.destroy(),this.renderGroup=null}};Mt.mixin(Ne,Xp,em,mm,um,cm,qp,Qp,fm,Fp,zp,nm,jp)});var ii,qn=g(()=>{"use strict";ii=(i=>(i[i.INTERACTION=50]="INTERACTION",i[i.HIGH=25]="HIGH",i[i.NORMAL=0]="NORMAL",i[i.LOW=-25]="LOW",i[i.UTILITY=-50]="UTILITY",i))(ii||{})});var js,Cm=g(()=>{"use strict";js=class{constructor(t,e=null,r=0,s=!1){this.next=null,this.previous=null,this._destroyed=!1,this._fn=t,this._context=e,this.priority=r,this._once=s}match(t,e=null){return this._fn===t&&this._context===e}emit(t){this._fn&&(this._context?this._fn.call(this._context,t):this._fn(t));let e=this.next;return this._once&&this.destroy(!0),this._destroyed&&(this.next=null),e}connect(t){this.previous=t,t.next&&(t.next.previous=this),this.next=t.next,t.next=this}destroy(t=!1){this._destroyed=!0,this._fn=null,this._context=null,this.previous&&(this.previous.next=this.next),this.next&&(this.next.previous=this.previous);let e=this.next;return this.next=t?null:e,this.previous=null,e}}});var Am,ar,$s=g(()=>{qn();Cm();Am=class kr{constructor(){this.autoStart=!1,this.deltaTime=1,this.lastTime=-1,this.speed=1,this.started=!1,this._requestId=null,this._maxElapsedMS=100,this._minElapsedMS=0,this._protected=!1,this._lastFrame=-1,this._head=new js(null,null,1/0),this.deltaMS=1/kr.targetFPMS,this.elapsedMS=1/kr.targetFPMS,this._tick=t=>{this._requestId=null,this.started&&(this.update(t),this.started&&this._requestId===null&&this._head.next&&(this._requestId=requestAnimationFrame(this._tick)))}}_requestIfNeeded(){this._requestId===null&&this._head.next&&(this.lastTime=performance.now(),this._lastFrame=this.lastTime,this._requestId=requestAnimationFrame(this._tick))}_cancelIfNeeded(){this._requestId!==null&&(cancelAnimationFrame(this._requestId),this._requestId=null)}_startIfPossible(){this.started?this._requestIfNeeded():this.autoStart&&this.start()}add(t,e,r=ii.NORMAL){return this._addListener(new js(t,e,r))}addOnce(t,e,r=ii.NORMAL){return this._addListener(new js(t,e,r,!0))}_addListener(t){let e=this._head.next,r=this._head;if(!e)t.connect(r);else{for(;e;){if(t.priority>e.priority){t.connect(r);break}r=e,e=e.next}t.previous||t.connect(r)}return this._startIfPossible(),this}remove(t,e){let r=this._head.next;for(;r;)r.match(t,e)?r=r.destroy():r=r.next;return this._head.next||this._cancelIfNeeded(),this}get count(){if(!this._head)return 0;let t=0,e=this._head;for(;e=e.next;)t++;return t}start(){this.started||(this.started=!0,this._requestIfNeeded())}stop(){this.started&&(this.started=!1,this._cancelIfNeeded())}destroy(){if(!this._protected){this.stop();let t=this._head.next;for(;t;)t=t.destroy(!0);this._head.destroy(),this._head=null}}update(t=performance.now()){let e;if(t>this.lastTime){if(e=this.elapsedMS=t-this.lastTime,e>this._maxElapsedMS&&(e=this._maxElapsedMS),e*=this.speed,this._minElapsedMS){let n=t-this._lastFrame|0;if(n<this._minElapsedMS)return;this._lastFrame=t-n%this._minElapsedMS}this.deltaMS=e,this.deltaTime=this.deltaMS*kr.targetFPMS;let r=this._head,s=r.next;for(;s;)s=s.emit(this);r.next||this._cancelIfNeeded()}else this.deltaTime=this.deltaMS=this.elapsedMS=0;this.lastTime=t}get FPS(){return 1e3/this.elapsedMS}get minFPS(){return 1e3/this._maxElapsedMS}set minFPS(t){let e=Math.min(this.maxFPS,t),r=Math.min(Math.max(0,e)/1e3,kr.targetFPMS);this._maxElapsedMS=1/r}get maxFPS(){return this._minElapsedMS?Math.round(1e3/this._minElapsedMS):0}set maxFPS(t){if(t===0)this._minElapsedMS=0;else{let e=Math.max(this.minFPS,t);this._minElapsedMS=1/(e/1e3)}}static get shared(){if(!kr._shared){let t=kr._shared=new kr;t.autoStart=!0,t._protected=!0}return kr._shared}static get system(){if(!kr._system){let t=kr._system=new kr;t.autoStart=!0,t._protected=!0}return kr._system}};Am.targetFPMS=.06;ar=Am});var Ks,Gh=g(()=>{qn();$s();Ks=class{constructor(t){this._lastTransform="",this._observer=null,this._tickerAttached=!1,this.updateTranslation=()=>{if(!this._canvas)return;let e=this._canvas.getBoundingClientRect(),r=this._canvas.width,s=this._canvas.height,n=e.width/r*this._renderer.resolution,o=e.height/s*this._renderer.resolution,a=e.left,l=e.top,h=`translate(${a}px, ${l}px) scale(${n}, ${o})`;h!==this._lastTransform&&(this._domElement.style.transform=h,this._lastTransform=h)},this._domElement=t.domElement,this._renderer=t.renderer,!(globalThis.OffscreenCanvas&&this._renderer.canvas instanceof OffscreenCanvas)&&(this._canvas=this._renderer.canvas,this._attachObserver())}get canvas(){return this._canvas}ensureAttached(){!this._domElement.parentNode&&this._canvas.parentNode&&(this._canvas.parentNode.appendChild(this._domElement),this.updateTranslation())}_attachObserver(){"ResizeObserver"in globalThis?(this._observer&&(this._observer.disconnect(),this._observer=null),this._observer=new ResizeObserver(t=>{for(let e of t){if(e.target!==this._canvas)continue;let r=this.canvas.width,s=this.canvas.height,n=e.contentRect.width/r*this._renderer.resolution,o=e.contentRect.height/s*this._renderer.resolution;(this._lastScaleX!==n||this._lastScaleY!==o)&&(this.updateTranslation(),this._lastScaleX=n,this._lastScaleY=o)}}),this._observer.observe(this._canvas)):this._tickerAttached||ar.shared.add(this.updateTranslation,this,ii.HIGH)}destroy(){this._observer?(this._observer.disconnect(),this._observer=null):this._tickerAttached&&ar.shared.remove(this.updateTranslation),this._domElement=null,this._renderer=null,this._canvas=null,this._tickerAttached=!1,this._lastTransform="",this._lastScaleX=null,this._lastScaleY=null}}});var zi,tl=g(()=>{Xr();zi=class i{constructor(t){this.bubbles=!0,this.cancelBubble=!0,this.cancelable=!1,this.composed=!1,this.defaultPrevented=!1,this.eventPhase=i.prototype.NONE,this.propagationStopped=!1,this.propagationImmediatelyStopped=!1,this.layer=new ie,this.page=new ie,this.NONE=0,this.CAPTURING_PHASE=1,this.AT_TARGET=2,this.BUBBLING_PHASE=3,this.manager=t}get layerX(){return this.layer.x}get layerY(){return this.layer.y}get pageX(){return this.page.x}get pageY(){return this.page.y}get data(){return this}composedPath(){return this.manager&&(!this.path||this.path[this.path.length-1]!==this.target)&&(this.path=this.target?this.manager.propagationPath(this.target):[]),this.path}initEvent(t,e,r){throw new Error("initEvent() is a legacy DOM API. It is not implemented in the Federated Events API.")}initUIEvent(t,e,r,s,n){throw new Error("initUIEvent() is a legacy DOM API. It is not implemented in the Federated Events API.")}preventDefault(){this.nativeEvent instanceof Event&&this.nativeEvent.cancelable&&this.nativeEvent.preventDefault(),this.defaultPrevented=!0}stopImmediatePropagation(){this.propagationImmediatelyStopped=!0}stopPropagation(){this.propagationStopped=!0}}});function dT(i){return function(t){return t.test(i)}}function Zn(i){var t={userAgent:"",platform:"",maxTouchPoints:0};!i&&typeof navigator<"u"?t={userAgent:navigator.userAgent,platform:navigator.platform,maxTouchPoints:navigator.maxTouchPoints||0}:typeof i=="string"?t.userAgent=i:i&&i.userAgent&&(t={userAgent:i.userAgent,platform:i.platform,maxTouchPoints:i.maxTouchPoints||0});var e=t.userAgent,r=e.split("[FBAN");typeof r[1]<"u"&&(e=r[0]),r=e.split("Twitter"),typeof r[1]<"u"&&(e=r[0]);var s=dT(e),n={apple:{phone:s(Dh)&&!s(_i),ipod:s(km),tablet:!s(Dh)&&(s(Rm)||Nm(t))&&!s(_i),universal:s(Bm),device:(s(Dh)||s(km)||s(Rm)||s(Bm)||Nm(t))&&!s(_i)},amazon:{phone:s(qs),tablet:!s(qs)&&s(el),device:s(qs)||s(el)},android:{phone:!s(_i)&&s(qs)||!s(_i)&&s(Uh),tablet:!s(_i)&&!s(qs)&&!s(Uh)&&(s(el)||s(Im)),device:!s(_i)&&(s(qs)||s(el)||s(Uh)||s(Im))||s(/\bokhttp\b/i)},windows:{phone:s(_i),tablet:s(Fm),device:s(_i)||s(Fm)},other:{blackberry:s(Gm),blackberry10:s(Dm),opera:s(Um),firefox:s(Lm),chrome:s(Om),device:s(Gm)||s(Dm)||s(Um)||s(Lm)||s(Om)},any:!1,phone:!1,tablet:!1};return n.any=n.apple.device||n.android.device||n.windows.device||n.other.device,n.phone=n.apple.phone||n.android.phone||n.windows.phone,n.tablet=n.apple.tablet||n.android.tablet||n.windows.tablet,n}var Dh,km,Rm,Bm,Uh,Im,qs,el,_i,Fm,Gm,Dm,Um,Om,Lm,Nm,Oh=g(()=>{Dh=/iPhone/i,km=/iPod/i,Rm=/iPad/i,Bm=/\biOS-universal(?:.+)Mac\b/i,Uh=/\bAndroid(?:.+)Mobile\b/i,Im=/Android/i,qs=/(?:SD4930UR|\bSilk(?:.+)Mobile\b)/i,el=/Silk/i,_i=/Windows Phone/i,Fm=/\bWindows(?:.+)ARM\b/i,Gm=/BlackBerry/i,Dm=/BB10/i,Um=/Opera Mini/i,Om=/\b(CriOS|Chrome)(?:.+)Mobile/i,Lm=/Mobile(?:.+)Firefox\b/i,Nm=function(i){return typeof i<"u"&&i.platform==="MacIntel"&&typeof i.maxTouchPoints=="number"&&i.maxTouchPoints>1&&typeof MSStream>"u"}});var Hm=g(()=>{Oh();Oh()});var fT,Wm,zm=g(()=>{Hm();fT=Zn.default??Zn,Wm=fT(globalThis.navigator)});var pT,Vm,mT,gT,Xm,Ym,xT,_T,yT,Lh,$m,Km=g(()=>{Gh();tl();et();zm();yh();pT=9,Vm=100,mT=0,gT=0,Xm=2,Ym=1,xT=-1e3,_T=-1e3,yT=2,Lh=class jm{constructor(t,e=Wm){this._mobileInfo=e,this.debug=!1,this._activateOnTab=!0,this._deactivateOnMouseMove=!0,this._isActive=!1,this._isMobileAccessibility=!1,this._div=null,this._pools={},this._renderId=0,this._children=[],this._androidUpdateCount=0,this._androidUpdateFrequency=500,this._isRunningTests=!1,this._boundOnKeyDown=this._onKeyDown.bind(this),this._boundOnMouseMove=this._onMouseMove.bind(this),this._hookDiv=null,(e.tablet||e.phone)&&this._createTouchHook(),this._renderer=t}get isActive(){return this._isActive}get isMobileAccessibility(){return this._isMobileAccessibility}get hookDiv(){return this._hookDiv}get div(){return this._div}_createTouchHook(){let t=document.createElement("button");t.style.width=`${Ym}px`,t.style.height=`${Ym}px`,t.style.position="absolute",t.style.top=`${xT}px`,t.style.left=`${_T}px`,t.style.zIndex=yT.toString(),t.style.backgroundColor="#FF0000",t.title="select to enable accessibility for this content",t.addEventListener("focus",()=>{this._isMobileAccessibility=!0,this._activate(),this._destroyTouchHook()}),document.body.appendChild(t),this._hookDiv=t}_destroyTouchHook(){this._hookDiv&&(document.body.removeChild(this._hookDiv),this._hookDiv=null)}_activate(){if(this._isActive)return;this._isActive=!0,this._div||(this._div=document.createElement("div"),this._div.style.position="absolute",this._div.style.top=`${mT}px`,this._div.style.left=`${gT}px`,this._div.style.pointerEvents="none",this._div.style.zIndex=Xm.toString(),this._canvasObserver=new Ks({domElement:this._div,renderer:this._renderer})),this._activateOnTab&&globalThis.addEventListener("keydown",this._boundOnKeyDown,!1),this._deactivateOnMouseMove&&globalThis.document.addEventListener("mousemove",this._boundOnMouseMove,!0);let t=this._renderer.view.canvas;if(t.parentNode)this._canvasObserver.ensureAttached(),this._initAccessibilitySetup();else{let e=new MutationObserver(()=>{t.parentNode&&(e.disconnect(),this._canvasObserver.ensureAttached(),this._initAccessibilitySetup())});e.observe(document.body,{childList:!0,subtree:!0})}}_initAccessibilitySetup(){this._renderer.runners.postrender.add(this),this._renderer.lastObjectRendered&&this._updateAccessibleObjects(this._renderer.lastObjectRendered)}_deactivate(){if(!(!this._isActive||this._isMobileAccessibility)){this._isActive=!1,globalThis.document.removeEventListener("mousemove",this._boundOnMouseMove,!0),this._activateOnTab&&globalThis.addEventListener("keydown",this._boundOnKeyDown,!1),this._renderer.runners.postrender.remove(this);for(let t of this._children)t._accessibleDiv?.parentNode&&(t._accessibleDiv.parentNode.removeChild(t._accessibleDiv),t._accessibleDiv=null),t._accessibleActive=!1;for(let t in this._pools)this._pools[t].forEach(r=>{r.parentNode&&r.parentNode.removeChild(r)}),delete this._pools[t];this._div?.parentNode&&this._div.parentNode.removeChild(this._div),this._pools={},this._children=[]}}_updateAccessibleObjects(t){if(!t.visible||!t.accessibleChildren)return;t.accessible&&(t._accessibleActive||this._addChild(t),t._renderId=this._renderId);let e=t.children;if(e)for(let r=0;r<e.length;r++)this._updateAccessibleObjects(e[r])}init(t){let r={accessibilityOptions:{...jm.defaultOptions,...t?.accessibilityOptions||{}}};this.debug=r.accessibilityOptions.debug,this._activateOnTab=r.accessibilityOptions.activateOnTab,this._deactivateOnMouseMove=r.accessibilityOptions.deactivateOnMouseMove,r.accessibilityOptions.enabledByDefault&&this._activate(),this._renderer.runners.postrender.remove(this)}postrender(){let t=performance.now();if(this._mobileInfo.android.device&&t<this._androidUpdateCount||(this._androidUpdateCount=t+this._androidUpdateFrequency,(!this._renderer.renderingToScreen||!this._renderer.view.canvas)&&!this._isRunningTests))return;let e=new Set;if(this._renderer.lastObjectRendered){this._updateAccessibleObjects(this._renderer.lastObjectRendered);for(let r of this._children)r._renderId===this._renderId&&e.add(this._children.indexOf(r))}for(let r=this._children.length-1;r>=0;r--){let s=this._children[r];e.has(r)||(s._accessibleDiv&&s._accessibleDiv.parentNode&&(s._accessibleDiv.parentNode.removeChild(s._accessibleDiv),this._getPool(s.accessibleType).push(s._accessibleDiv),s._accessibleDiv=null),s._accessibleActive=!1,za(this._children,r,1))}this._renderer.renderingToScreen&&this._canvasObserver.ensureAttached();for(let r=0;r<this._children.length;r++){let s=this._children[r];if(!s._accessibleActive||!s._accessibleDiv)continue;let n=s._accessibleDiv,o=s.hitArea||s.getBounds().rectangle;if(s.hitArea){let a=s.worldTransform;n.style.left=`${a.tx+o.x*a.a}px`,n.style.top=`${a.ty+o.y*a.d}px`,n.style.width=`${o.width*a.a}px`,n.style.height=`${o.height*a.d}px`}else this._capHitArea(o),n.style.left=`${o.x}px`,n.style.top=`${o.y}px`,n.style.width=`${o.width}px`,n.style.height=`${o.height}px`}this._renderId++}_updateDebugHTML(t){t.innerHTML=`type: ${t.type}</br> title : ${t.title}</br> tabIndex: ${t.tabIndex}`}_capHitArea(t){t.x<0&&(t.width+=t.x,t.x=0),t.y<0&&(t.height+=t.y,t.y=0);let{width:e,height:r}=this._renderer;t.x+t.width>e&&(t.width=e-t.x),t.y+t.height>r&&(t.height=r-t.y)}_addChild(t){let r=this._getPool(t.accessibleType).pop();r?(r.innerHTML="",r.removeAttribute("title"),r.removeAttribute("aria-label"),r.tabIndex=0):(t.accessibleType==="button"?r=document.createElement("button"):(r=document.createElement(t.accessibleType),r.style.cssText=`
                        color: transparent;
                        pointer-events: none;
                        padding: 0;
                        margin: 0;
                        border: 0;
                        outline: 0;
                        background: transparent;
                        box-sizing: border-box;
                        user-select: none;
                        -webkit-user-select: none;
                        -moz-user-select: none;
                        -ms-user-select: none;
                    `,t.accessibleText&&(r.innerText=t.accessibleText)),r.style.width=`${Vm}px`,r.style.height=`${Vm}px`,r.style.backgroundColor=this.debug?"rgba(255,255,255,0.5)":"transparent",r.style.position="absolute",r.style.zIndex=Xm.toString(),r.style.borderStyle="none",navigator.userAgent.toLowerCase().includes("chrome")?r.setAttribute("aria-live","off"):r.setAttribute("aria-live","polite"),navigator.userAgent.match(/rv:.*Gecko\//)?r.setAttribute("aria-relevant","additions"):r.setAttribute("aria-relevant","text"),r.addEventListener("click",this._onClick.bind(this)),r.addEventListener("focus",this._onFocus.bind(this)),r.addEventListener("focusout",this._onFocusOut.bind(this))),r.style.pointerEvents=t.accessiblePointerEvents,r.type=t.accessibleType,t.accessibleTitle&&t.accessibleTitle!==null?r.title=t.accessibleTitle:(!t.accessibleHint||t.accessibleHint===null)&&(r.title=`container ${t.tabIndex}`),t.accessibleHint&&t.accessibleHint!==null&&r.setAttribute("aria-label",t.accessibleHint),t.interactive?r.tabIndex=t.tabIndex:r.tabIndex=0,this.debug&&this._updateDebugHTML(r),t._accessibleActive=!0,t._accessibleDiv=r,r.container=t,this._children.push(t),this._div.appendChild(t._accessibleDiv)}_dispatchEvent(t,e){let{container:r}=t.target,s=this._renderer.events.rootBoundary,n=Object.assign(new zi(s),{target:r});s.rootTarget=this._renderer.lastObjectRendered,e.forEach(o=>s.dispatchEvent(n,o))}_onClick(t){this._dispatchEvent(t,["click","pointertap","tap"])}_onFocus(t){t.target.getAttribute("aria-live")||t.target.setAttribute("aria-live","assertive"),this._dispatchEvent(t,["mouseover"])}_onFocusOut(t){t.target.getAttribute("aria-live")||t.target.setAttribute("aria-live","polite"),this._dispatchEvent(t,["mouseout"])}_onKeyDown(t){t.keyCode!==pT||!this._activateOnTab||this._activate()}_onMouseMove(t){t.movementX===0&&t.movementY===0||this._deactivate()}destroy(){this._deactivate(),this._destroyTouchHook(),this._canvasObserver?.destroy(),this._canvasObserver=null,this._div=null,this._pools=null,this._children=null,this._renderer=null,this._hookDiv=null,globalThis.removeEventListener("keydown",this._boundOnKeyDown),this._boundOnKeyDown=null,globalThis.document.removeEventListener("mousemove",this._boundOnMouseMove,!0),this._boundOnMouseMove=null}setAccessibilityEnabled(t){t?this._activate():this._deactivate()}_getPool(t){return this._pools[t]||(this._pools[t]=[]),this._pools[t]}};Lh.extension={type:[E.WebGLSystem,E.WebGPUSystem],name:"accessibility"};Lh.defaultOptions={enabledByDefault:!1,debug:!1,activateOnTab:!0,deactivateOnMouseMove:!0};$m=Lh});var qm,Zm=g(()=>{"use strict";qm={accessible:!1,accessibleTitle:null,accessibleHint:null,tabIndex:0,accessibleType:"button",accessibleText:null,accessiblePointerEvents:"auto",accessibleChildren:!0,_accessibleActive:!1,_accessibleDiv:null,_renderId:-1}});var Qm=g(()=>{et();ri();Km();Zm();Mt.add($m);Mt.mixin(Ne,qm)});var Qn,Jm=g(()=>{et();Qn=class{static init(t){Object.defineProperty(this,"resizeTo",{configurable:!0,set(e){globalThis.removeEventListener("resize",this.queueResize),this._resizeTo=e,e&&(globalThis.addEventListener("resize",this.queueResize),this.resize())},get(){return this._resizeTo}}),this.queueResize=()=>{this._resizeTo&&(this._cancelResize(),this._resizeId=requestAnimationFrame(()=>this.resize()))},this._cancelResize=()=>{this._resizeId&&(cancelAnimationFrame(this._resizeId),this._resizeId=null)},this.resize=()=>{if(!this._resizeTo)return;this._cancelResize();let e,r;if(this._resizeTo===globalThis.window)e=globalThis.innerWidth,r=globalThis.innerHeight;else{let{clientWidth:s,clientHeight:n}=this._resizeTo;e=s,r=n}this.renderer.resize(e,r),this.render()},this._resizeId=null,this._resizeTo=null,this.resizeTo=t.resizeTo||null}static destroy(){globalThis.removeEventListener("resize",this.queueResize),this._cancelResize(),this._cancelResize=null,this.queueResize=null,this.resizeTo=null,this.resize=null}};Qn.extension=E.Application});var Jn,tg=g(()=>{et();qn();$s();Jn=class{static init(t){t=Object.assign({autoStart:!0,sharedTicker:!1},t),Object.defineProperty(this,"ticker",{configurable:!0,set(e){this._ticker&&this._ticker.remove(this.render,this),this._ticker=e,e&&e.add(this.render,this,ii.LOW)},get(){return this._ticker}}),this.stop=()=>{this._ticker.stop()},this.start=()=>{this._ticker.start()},this._ticker=null,this.ticker=t.sharedTicker?ar.shared:new ar,t.autoStart&&this.start()}static destroy(){if(this._ticker){let t=this._ticker;this.ticker=null,t.destroy()}}};Jn.extension=E.Application});var Nh=g(()=>{et();Jm();tg();Mt.add(Qn);Mt.add(Jn)});var Hh,Yr,Wh=g(()=>{qn();$s();Hh=class{constructor(){this.interactionFrequency=10,this._deltaTime=0,this._didMove=!1,this._tickerAdded=!1,this._pauseUpdate=!0}init(t){this.removeTickerListener(),this.events=t,this.interactionFrequency=10,this._deltaTime=0,this._didMove=!1,this._tickerAdded=!1,this._pauseUpdate=!0}get pauseUpdate(){return this._pauseUpdate}set pauseUpdate(t){this._pauseUpdate=t}addTickerListener(){this._tickerAdded||!this.domElement||(ar.system.add(this._tickerUpdate,this,ii.INTERACTION),this._tickerAdded=!0)}removeTickerListener(){this._tickerAdded&&(ar.system.remove(this._tickerUpdate,this),this._tickerAdded=!1)}pointerMoved(){this._didMove=!0}_update(){if(!this.domElement||this._pauseUpdate)return;if(this._didMove){this._didMove=!1;return}let t=this.events._rootPointerEvent;this.events.supportsTouchEvents&&t.pointerType==="touch"||globalThis.document.dispatchEvent(this.events.supportsPointerEvents?new PointerEvent("pointermove",{clientX:t.clientX,clientY:t.clientY,pointerType:t.pointerType,pointerId:t.pointerId}):new MouseEvent("mousemove",{clientX:t.clientX,clientY:t.clientY}))}_tickerUpdate(t){this._deltaTime+=t.deltaTime,!(this._deltaTime<this.interactionFrequency)&&(this._deltaTime=0,this._update())}destroy(){this.removeTickerListener(),this.events=null,this.domElement=null,this._deltaTime=0,this._didMove=!1,this._tickerAdded=!1,this._pauseUpdate=!0}},Yr=new Hh});var yi,rl=g(()=>{Xr();tl();yi=class extends zi{constructor(){super(...arguments),this.client=new ie,this.movement=new ie,this.offset=new ie,this.global=new ie,this.screen=new ie}get clientX(){return this.client.x}get clientY(){return this.client.y}get x(){return this.clientX}get y(){return this.clientY}get movementX(){return this.movement.x}get movementY(){return this.movement.y}get offsetX(){return this.offset.x}get offsetY(){return this.offset.y}get globalX(){return this.global.x}get globalY(){return this.global.y}get screenX(){return this.screen.x}get screenY(){return this.screen.y}getLocalPosition(t,e,r){return t.worldTransform.applyInverse(r||this.global,e)}getModifierState(t){return"getModifierState"in this.nativeEvent&&this.nativeEvent.getModifierState(t)}initMouseEvent(t,e,r,s,n,o,a,l,h,c,u,d,f,p,x){throw new Error("Method not implemented.")}}});var pr,zh=g(()=>{rl();pr=class extends yi{constructor(){super(...arguments),this.width=0,this.height=0,this.isPrimary=!1}getCoalescedEvents(){return this.type==="pointermove"||this.type==="mousemove"||this.type==="touchmove"?[this]:[]}getPredictedEvents(){throw new Error("getPredictedEvents is not supported!")}}});var si,Vh=g(()=>{rl();si=class extends yi{constructor(){super(...arguments),this.DOM_DELTA_PIXEL=0,this.DOM_DELTA_LINE=1,this.DOM_DELTA_PAGE=2}};si.DOM_DELTA_PIXEL=0;si.DOM_DELTA_LINE=1;si.DOM_DELTA_PAGE=2});var bT,vT,to,il,eg=g(()=>{or();Xr();Ge();Wh();rl();zh();Vh();bT=2048,vT=new ie,to=new ie,il=class{constructor(t){this.dispatch=new ge,this.moveOnAll=!1,this.enableGlobalMoveEvents=!0,this.mappingState={trackingData:{}},this.eventPool=new Map,this._allInteractiveElements=[],this._hitElements=[],this._isPointerMoveEvent=!1,this.rootTarget=t,this.hitPruneFn=this.hitPruneFn.bind(this),this.hitTestFn=this.hitTestFn.bind(this),this.mapPointerDown=this.mapPointerDown.bind(this),this.mapPointerMove=this.mapPointerMove.bind(this),this.mapPointerOut=this.mapPointerOut.bind(this),this.mapPointerOver=this.mapPointerOver.bind(this),this.mapPointerUp=this.mapPointerUp.bind(this),this.mapPointerUpOutside=this.mapPointerUpOutside.bind(this),this.mapWheel=this.mapWheel.bind(this),this.mappingTable={},this.addEventMapping("pointerdown",this.mapPointerDown),this.addEventMapping("pointermove",this.mapPointerMove),this.addEventMapping("pointerout",this.mapPointerOut),this.addEventMapping("pointerleave",this.mapPointerOut),this.addEventMapping("pointerover",this.mapPointerOver),this.addEventMapping("pointerup",this.mapPointerUp),this.addEventMapping("pointerupoutside",this.mapPointerUpOutside),this.addEventMapping("wheel",this.mapWheel)}addEventMapping(t,e){this.mappingTable[t]||(this.mappingTable[t]=[]),this.mappingTable[t].push({fn:e,priority:0}),this.mappingTable[t].sort((r,s)=>r.priority-s.priority)}dispatchEvent(t,e){t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,this.propagate(t,e),this.dispatch.emit(e||t.type,t)}mapEvent(t){if(!this.rootTarget)return;let e=this.mappingTable[t.type];if(e)for(let r=0,s=e.length;r<s;r++)e[r].fn(t);else Pt(`[EventBoundary]: Event mapping not defined for ${t.type}`)}hitTest(t,e){Yr.pauseUpdate=!0;let s=this._isPointerMoveEvent&&this.enableGlobalMoveEvents?"hitTestMoveRecursive":"hitTestRecursive",n=this[s](this.rootTarget,this.rootTarget.eventMode,vT.set(t,e),this.hitTestFn,this.hitPruneFn);return n&&n[0]}propagate(t,e){if(!t.target)return;let r=t.composedPath();t.eventPhase=t.CAPTURING_PHASE;for(let s=0,n=r.length-1;s<n;s++)if(t.currentTarget=r[s],this.notifyTarget(t,e),t.propagationStopped||t.propagationImmediatelyStopped)return;if(t.eventPhase=t.AT_TARGET,t.currentTarget=t.target,this.notifyTarget(t,e),!(t.propagationStopped||t.propagationImmediatelyStopped)){t.eventPhase=t.BUBBLING_PHASE;for(let s=r.length-2;s>=0;s--)if(t.currentTarget=r[s],this.notifyTarget(t,e),t.propagationStopped||t.propagationImmediatelyStopped)return}}all(t,e,r=this._allInteractiveElements){if(r.length===0)return;t.eventPhase=t.BUBBLING_PHASE;let s=Array.isArray(e)?e:[e];for(let n=r.length-1;n>=0;n--)s.forEach(o=>{t.currentTarget=r[n],this.notifyTarget(t,o)})}propagationPath(t){let e=[t];for(let r=0;r<bT&&t!==this.rootTarget&&t.parent;r++){if(!t.parent)throw new Error("Cannot find propagation path to disconnected target");e.push(t.parent),t=t.parent}return e.reverse(),e}hitTestMoveRecursive(t,e,r,s,n,o=!1){let a=!1;if(this._interactivePrune(t))return null;if((t.eventMode==="dynamic"||e==="dynamic")&&(Yr.pauseUpdate=!1),t.interactiveChildren&&t.children){let c=t.children;for(let u=c.length-1;u>=0;u--){let d=c[u],f=this.hitTestMoveRecursive(d,this._isInteractive(e)?e:d.eventMode,r,s,n,o||n(t,r));if(f){if(f.length>0&&!f[f.length-1].parent)continue;let p=t.isInteractive();(f.length>0||p)&&(p&&this._allInteractiveElements.push(t),f.push(t)),this._hitElements.length===0&&(this._hitElements=f),a=!0}}}let l=this._isInteractive(e),h=t.isInteractive();return h&&h&&this._allInteractiveElements.push(t),o||this._hitElements.length>0?null:a?this._hitElements:l&&!n(t,r)&&s(t,r)?h?[t]:[]:null}hitTestRecursive(t,e,r,s,n){if(this._interactivePrune(t)||n(t,r))return null;if((t.eventMode==="dynamic"||e==="dynamic")&&(Yr.pauseUpdate=!1),t.interactiveChildren&&t.children){let l=t.children,h=r;for(let c=l.length-1;c>=0;c--){let u=l[c],d=this.hitTestRecursive(u,this._isInteractive(e)?e:u.eventMode,h,s,n);if(d){if(d.length>0&&!d[d.length-1].parent)continue;let f=t.isInteractive();return(d.length>0||f)&&d.push(t),d}}}let o=this._isInteractive(e),a=t.isInteractive();return o&&s(t,r)?a?[t]:[]:null}_isInteractive(t){return t==="static"||t==="dynamic"}_interactivePrune(t){return!t||!t.visible||!t.renderable||!t.measurable||t.eventMode==="none"||t.eventMode==="passive"&&!t.interactiveChildren}hitPruneFn(t,e){if(t.hitArea&&(t.worldTransform.applyInverse(e,to),!t.hitArea.contains(to.x,to.y)))return!0;if(t.effects&&t.effects.length)for(let r=0;r<t.effects.length;r++){let s=t.effects[r];if(s.containsPoint&&!s.containsPoint(e,this.hitTestFn))return!0}return!1}hitTestFn(t,e){return t.hitArea?!0:t?.containsPoint?(t.worldTransform.applyInverse(e,to),t.containsPoint(to)):!1}notifyTarget(t,e){if(!t.currentTarget.isInteractive())return;e??(e=t.type);let r=`on${e}`;t.currentTarget[r]?.(t);let s=t.eventPhase===t.CAPTURING_PHASE||t.eventPhase===t.AT_TARGET?`${e}capture`:e;this._notifyListeners(t,s),t.eventPhase===t.AT_TARGET&&this._notifyListeners(t,e)}mapPointerDown(t){if(!(t instanceof pr)){Pt("EventBoundary cannot map a non-pointer event as a pointer event");return}let e=this.createPointerEvent(t);if(this.dispatchEvent(e,"pointerdown"),e.pointerType==="touch")this.dispatchEvent(e,"touchstart");else if(e.pointerType==="mouse"||e.pointerType==="pen"){let s=e.button===2;this.dispatchEvent(e,s?"rightdown":"mousedown")}let r=this.trackingData(t.pointerId);r.pressTargetsByButton[t.button]=e.composedPath(),this.freeEvent(e)}mapPointerMove(t){if(!(t instanceof pr)){Pt("EventBoundary cannot map a non-pointer event as a pointer event");return}this._allInteractiveElements.length=0,this._hitElements.length=0,this._isPointerMoveEvent=!0;let e=this.createPointerEvent(t);this._isPointerMoveEvent=!1;let r=e.pointerType==="mouse"||e.pointerType==="pen",s=this.trackingData(t.pointerId),n=this.findMountedTarget(s.overTargets);if(s.overTargets?.length>0&&n!==e.target){let l=t.type==="mousemove"?"mouseout":"pointerout",h=this.createPointerEvent(t,l,n);if(this.dispatchEvent(h,"pointerout"),r&&this.dispatchEvent(h,"mouseout"),!e.composedPath().includes(n)){let c=this.createPointerEvent(t,"pointerleave",n);for(c.eventPhase=c.AT_TARGET;c.target&&!e.composedPath().includes(c.target);)c.currentTarget=c.target,this.notifyTarget(c),r&&this.notifyTarget(c,"mouseleave"),c.target=c.target.parent;this.freeEvent(c)}this.freeEvent(h)}if(n!==e.target){let l=t.type==="mousemove"?"mouseover":"pointerover",h=this.clonePointerEvent(e,l);this.dispatchEvent(h,"pointerover"),r&&this.dispatchEvent(h,"mouseover");let c=n?.parent;for(;c&&c!==this.rootTarget.parent&&c!==e.target;)c=c.parent;if(!c||c===this.rootTarget.parent){let d=this.clonePointerEvent(e,"pointerenter");for(d.eventPhase=d.AT_TARGET;d.target&&d.target!==n&&d.target!==this.rootTarget.parent;)d.currentTarget=d.target,this.notifyTarget(d),r&&this.notifyTarget(d,"mouseenter"),d.target=d.target.parent;this.freeEvent(d)}this.freeEvent(h)}let o=[],a=this.enableGlobalMoveEvents??!0;this.moveOnAll?o.push("pointermove"):this.dispatchEvent(e,"pointermove"),a&&o.push("globalpointermove"),e.pointerType==="touch"&&(this.moveOnAll?o.splice(1,0,"touchmove"):this.dispatchEvent(e,"touchmove"),a&&o.push("globaltouchmove")),r&&(this.moveOnAll?o.splice(1,0,"mousemove"):this.dispatchEvent(e,"mousemove"),a&&o.push("globalmousemove"),this.cursor=e.target?.cursor),o.length>0&&this.all(e,o),this._allInteractiveElements.length=0,this._hitElements.length=0,s.overTargets=e.composedPath(),this.freeEvent(e)}mapPointerOver(t){if(!(t instanceof pr)){Pt("EventBoundary cannot map a non-pointer event as a pointer event");return}let e=this.trackingData(t.pointerId),r=this.createPointerEvent(t),s=r.pointerType==="mouse"||r.pointerType==="pen";this.dispatchEvent(r,"pointerover"),s&&this.dispatchEvent(r,"mouseover"),r.pointerType==="mouse"&&(this.cursor=r.target?.cursor);let n=this.clonePointerEvent(r,"pointerenter");for(n.eventPhase=n.AT_TARGET;n.target&&n.target!==this.rootTarget.parent;)n.currentTarget=n.target,this.notifyTarget(n),s&&this.notifyTarget(n,"mouseenter"),n.target=n.target.parent;e.overTargets=r.composedPath(),this.freeEvent(r),this.freeEvent(n)}mapPointerOut(t){if(!(t instanceof pr)){Pt("EventBoundary cannot map a non-pointer event as a pointer event");return}let e=this.trackingData(t.pointerId);if(e.overTargets){let r=t.pointerType==="mouse"||t.pointerType==="pen",s=this.findMountedTarget(e.overTargets),n=this.createPointerEvent(t,"pointerout",s);this.dispatchEvent(n),r&&this.dispatchEvent(n,"mouseout");let o=this.createPointerEvent(t,"pointerleave",s);for(o.eventPhase=o.AT_TARGET;o.target&&o.target!==this.rootTarget.parent;)o.currentTarget=o.target,this.notifyTarget(o),r&&this.notifyTarget(o,"mouseleave"),o.target=o.target.parent;e.overTargets=null,this.freeEvent(n),this.freeEvent(o)}this.cursor=null}mapPointerUp(t){if(!(t instanceof pr)){Pt("EventBoundary cannot map a non-pointer event as a pointer event");return}let e=performance.now(),r=this.createPointerEvent(t);if(this.dispatchEvent(r,"pointerup"),r.pointerType==="touch")this.dispatchEvent(r,"touchend");else if(r.pointerType==="mouse"||r.pointerType==="pen"){let a=r.button===2;this.dispatchEvent(r,a?"rightup":"mouseup")}let s=this.trackingData(t.pointerId),n=this.findMountedTarget(s.pressTargetsByButton[t.button]),o=n;if(n&&!r.composedPath().includes(n)){let a=n;for(;a&&!r.composedPath().includes(a);){if(r.currentTarget=a,this.notifyTarget(r,"pointerupoutside"),r.pointerType==="touch")this.notifyTarget(r,"touchendoutside");else if(r.pointerType==="mouse"||r.pointerType==="pen"){let l=r.button===2;this.notifyTarget(r,l?"rightupoutside":"mouseupoutside")}a=a.parent}delete s.pressTargetsByButton[t.button],o=a}if(o){let a=this.clonePointerEvent(r,"click");a.target=o,a.path=null,s.clicksByButton[t.button]||(s.clicksByButton[t.button]={clickCount:0,target:a.target,timeStamp:e});let l=s.clicksByButton[t.button];if(l.target===a.target&&e-l.timeStamp<200?++l.clickCount:l.clickCount=1,l.target=a.target,l.timeStamp=e,a.detail=l.clickCount,a.pointerType==="mouse"){let h=a.button===2;this.dispatchEvent(a,h?"rightclick":"click")}else a.pointerType==="touch"&&this.dispatchEvent(a,"tap");this.dispatchEvent(a,"pointertap"),this.freeEvent(a)}this.freeEvent(r)}mapPointerUpOutside(t){if(!(t instanceof pr)){Pt("EventBoundary cannot map a non-pointer event as a pointer event");return}let e=this.trackingData(t.pointerId),r=this.findMountedTarget(e.pressTargetsByButton[t.button]),s=this.createPointerEvent(t);if(r){let n=r;for(;n;)s.currentTarget=n,this.notifyTarget(s,"pointerupoutside"),s.pointerType==="touch"?this.notifyTarget(s,"touchendoutside"):(s.pointerType==="mouse"||s.pointerType==="pen")&&this.notifyTarget(s,s.button===2?"rightupoutside":"mouseupoutside"),n=n.parent;delete e.pressTargetsByButton[t.button]}this.freeEvent(s)}mapWheel(t){if(!(t instanceof si)){Pt("EventBoundary cannot map a non-wheel event as a wheel event");return}let e=this.createWheelEvent(t);this.dispatchEvent(e),this.freeEvent(e)}findMountedTarget(t){if(!t)return null;let e=t[0];for(let r=1;r<t.length&&t[r].parent===e;r++)e=t[r];return e}createPointerEvent(t,e,r){let s=this.allocateEvent(pr);return this.copyPointerData(t,s),this.copyMouseData(t,s),this.copyData(t,s),s.nativeEvent=t.nativeEvent,s.originalEvent=t,s.target=r??this.hitTest(s.global.x,s.global.y)??this._hitElements[0],typeof e=="string"&&(s.type=e),s}createWheelEvent(t){let e=this.allocateEvent(si);return this.copyWheelData(t,e),this.copyMouseData(t,e),this.copyData(t,e),e.nativeEvent=t.nativeEvent,e.originalEvent=t,e.target=this.hitTest(e.global.x,e.global.y),e}clonePointerEvent(t,e){let r=this.allocateEvent(pr);return r.nativeEvent=t.nativeEvent,r.originalEvent=t.originalEvent,this.copyPointerData(t,r),this.copyMouseData(t,r),this.copyData(t,r),r.target=t.target,r.path=t.composedPath().slice(),r.type=e??r.type,r}copyWheelData(t,e){e.deltaMode=t.deltaMode,e.deltaX=t.deltaX,e.deltaY=t.deltaY,e.deltaZ=t.deltaZ}copyPointerData(t,e){t instanceof pr&&e instanceof pr&&(e.pointerId=t.pointerId,e.width=t.width,e.height=t.height,e.isPrimary=t.isPrimary,e.pointerType=t.pointerType,e.pressure=t.pressure,e.tangentialPressure=t.tangentialPressure,e.tiltX=t.tiltX,e.tiltY=t.tiltY,e.twist=t.twist)}copyMouseData(t,e){t instanceof yi&&e instanceof yi&&(e.altKey=t.altKey,e.button=t.button,e.buttons=t.buttons,e.client.copyFrom(t.client),e.ctrlKey=t.ctrlKey,e.metaKey=t.metaKey,e.movement.copyFrom(t.movement),e.screen.copyFrom(t.screen),e.shiftKey=t.shiftKey,e.global.copyFrom(t.global))}copyData(t,e){e.isTrusted=t.isTrusted,e.srcElement=t.srcElement,e.timeStamp=performance.now(),e.type=t.type,e.detail=t.detail,e.view=t.view,e.which=t.which,e.layer.copyFrom(t.layer),e.page.copyFrom(t.page)}trackingData(t){return this.mappingState.trackingData[t]||(this.mappingState.trackingData[t]={pressTargetsByButton:{},clicksByButton:{},overTarget:null}),this.mappingState.trackingData[t]}allocateEvent(t){this.eventPool.has(t)||this.eventPool.set(t,[]);let e=this.eventPool.get(t).pop()||new t(this);return e.eventPhase=e.NONE,e.currentTarget=null,e.defaultPrevented=!1,e.path=null,e.target=null,e}freeEvent(t){if(t.manager!==this)throw new Error("It is illegal to free an event not managed by this EventBoundary!");let e=t.constructor;this.eventPool.has(e)||this.eventPool.set(e,[]),this.eventPool.get(e).push(t)}_notifyListeners(t,e){let r=t.currentTarget._events[e];if(r)if("fn"in r)r.once&&t.currentTarget.removeListener(e,r.fn,void 0,!0),r.fn.call(r.context,t);else for(let s=0,n=r.length;s<n&&!t.propagationImmediatelyStopped;s++)r[s].once&&t.currentTarget.removeListener(e,r[s].fn,void 0,!0),r[s].fn.call(r[s].context,t)}}});var TT,ST,Yh,sl,jh=g(()=>{et();eg();Wh();zh();Vh();TT=1,ST={touchstart:"pointerdown",touchend:"pointerup",touchendoutside:"pointerupoutside",touchmove:"pointermove",touchcancel:"pointercancel"},Yh=class Xh{constructor(t){this.supportsTouchEvents="ontouchstart"in globalThis,this.supportsPointerEvents=!!globalThis.PointerEvent,this.domElement=null,this.resolution=1,this.renderer=t,this.rootBoundary=new il(null),Yr.init(this),this.autoPreventDefault=!0,this._eventsAdded=!1,this._rootPointerEvent=new pr(null),this._rootWheelEvent=new si(null),this.cursorStyles={default:"inherit",pointer:"pointer"},this.features=new Proxy({...Xh.defaultEventFeatures},{set:(e,r,s)=>(r==="globalMove"&&(this.rootBoundary.enableGlobalMoveEvents=s),e[r]=s,!0)}),this._onPointerDown=this._onPointerDown.bind(this),this._onPointerMove=this._onPointerMove.bind(this),this._onPointerUp=this._onPointerUp.bind(this),this._onPointerOverOut=this._onPointerOverOut.bind(this),this.onWheel=this.onWheel.bind(this)}static get defaultEventMode(){return this._defaultEventMode}init(t){let{canvas:e,resolution:r}=this.renderer;this.setTargetElement(e),this.resolution=r,Xh._defaultEventMode=t.eventMode??"passive",Object.assign(this.features,t.eventFeatures??{}),this.rootBoundary.enableGlobalMoveEvents=this.features.globalMove}resolutionChange(t){this.resolution=t}destroy(){Yr.destroy(),this.setTargetElement(null),this.renderer=null,this._currentCursor=null}setCursor(t){t||(t="default");let e=!0;if(globalThis.OffscreenCanvas&&this.domElement instanceof OffscreenCanvas&&(e=!1),this._currentCursor===t)return;this._currentCursor=t;let r=this.cursorStyles[t];if(r)switch(typeof r){case"string":e&&(this.domElement.style.cursor=r);break;case"function":r(t);break;case"object":e&&Object.assign(this.domElement.style,r);break}else e&&typeof t=="string"&&!Object.prototype.hasOwnProperty.call(this.cursorStyles,t)&&(this.domElement.style.cursor=t)}get pointer(){return this._rootPointerEvent}_onPointerDown(t){if(!this.features.click)return;this.rootBoundary.rootTarget=this.renderer.lastObjectRendered;let e=this._normalizeToPointerData(t);this.autoPreventDefault&&e[0].isNormalized&&(t.cancelable||!("cancelable"in t))&&t.preventDefault();for(let r=0,s=e.length;r<s;r++){let n=e[r],o=this._bootstrapEvent(this._rootPointerEvent,n);this.rootBoundary.mapEvent(o)}this.setCursor(this.rootBoundary.cursor)}_onPointerMove(t){if(!this.features.move)return;this.rootBoundary.rootTarget=this.renderer.lastObjectRendered,Yr.pointerMoved();let e=this._normalizeToPointerData(t);for(let r=0,s=e.length;r<s;r++){let n=this._bootstrapEvent(this._rootPointerEvent,e[r]);this.rootBoundary.mapEvent(n)}this.setCursor(this.rootBoundary.cursor)}_onPointerUp(t){if(!this.features.click)return;this.rootBoundary.rootTarget=this.renderer.lastObjectRendered;let e=t.target;t.composedPath&&t.composedPath().length>0&&(e=t.composedPath()[0]);let r=e!==this.domElement?"outside":"",s=this._normalizeToPointerData(t);for(let n=0,o=s.length;n<o;n++){let a=this._bootstrapEvent(this._rootPointerEvent,s[n]);a.type+=r,this.rootBoundary.mapEvent(a)}this.setCursor(this.rootBoundary.cursor)}_onPointerOverOut(t){if(!this.features.click)return;this.rootBoundary.rootTarget=this.renderer.lastObjectRendered;let e=this._normalizeToPointerData(t);for(let r=0,s=e.length;r<s;r++){let n=this._bootstrapEvent(this._rootPointerEvent,e[r]);this.rootBoundary.mapEvent(n)}this.setCursor(this.rootBoundary.cursor)}onWheel(t){if(!this.features.wheel)return;let e=this.normalizeWheelEvent(t);this.rootBoundary.rootTarget=this.renderer.lastObjectRendered,this.rootBoundary.mapEvent(e)}setTargetElement(t){this._removeEvents(),this.domElement=t,Yr.domElement=t,this._addEvents()}_addEvents(){if(this._eventsAdded||!this.domElement)return;Yr.addTickerListener();let t=this.domElement.style;t&&(globalThis.navigator.msPointerEnabled?(t.msContentZooming="none",t.msTouchAction="none"):this.supportsPointerEvents&&(t.touchAction="none")),this.supportsPointerEvents?(globalThis.document.addEventListener("pointermove",this._onPointerMove,!0),this.domElement.addEventListener("pointerdown",this._onPointerDown,!0),this.domElement.addEventListener("pointerleave",this._onPointerOverOut,!0),this.domElement.addEventListener("pointerover",this._onPointerOverOut,!0),globalThis.addEventListener("pointerup",this._onPointerUp,!0)):(globalThis.document.addEventListener("mousemove",this._onPointerMove,!0),this.domElement.addEventListener("mousedown",this._onPointerDown,!0),this.domElement.addEventListener("mouseout",this._onPointerOverOut,!0),this.domElement.addEventListener("mouseover",this._onPointerOverOut,!0),globalThis.addEventListener("mouseup",this._onPointerUp,!0),this.supportsTouchEvents&&(this.domElement.addEventListener("touchstart",this._onPointerDown,!0),this.domElement.addEventListener("touchend",this._onPointerUp,!0),this.domElement.addEventListener("touchmove",this._onPointerMove,!0))),this.domElement.addEventListener("wheel",this.onWheel,{passive:!0,capture:!0}),this._eventsAdded=!0}_removeEvents(){if(!this._eventsAdded||!this.domElement)return;Yr.removeTickerListener();let t=this.domElement.style;t&&(globalThis.navigator.msPointerEnabled?(t.msContentZooming="",t.msTouchAction=""):this.supportsPointerEvents&&(t.touchAction="")),this.supportsPointerEvents?(globalThis.document.removeEventListener("pointermove",this._onPointerMove,!0),this.domElement.removeEventListener("pointerdown",this._onPointerDown,!0),this.domElement.removeEventListener("pointerleave",this._onPointerOverOut,!0),this.domElement.removeEventListener("pointerover",this._onPointerOverOut,!0),globalThis.removeEventListener("pointerup",this._onPointerUp,!0)):(globalThis.document.removeEventListener("mousemove",this._onPointerMove,!0),this.domElement.removeEventListener("mousedown",this._onPointerDown,!0),this.domElement.removeEventListener("mouseout",this._onPointerOverOut,!0),this.domElement.removeEventListener("mouseover",this._onPointerOverOut,!0),globalThis.removeEventListener("mouseup",this._onPointerUp,!0),this.supportsTouchEvents&&(this.domElement.removeEventListener("touchstart",this._onPointerDown,!0),this.domElement.removeEventListener("touchend",this._onPointerUp,!0),this.domElement.removeEventListener("touchmove",this._onPointerMove,!0))),this.domElement.removeEventListener("wheel",this.onWheel,!0),this.domElement=null,this._eventsAdded=!1}mapPositionToPoint(t,e,r){let s=this.domElement.isConnected?this.domElement.getBoundingClientRect():{x:0,y:0,width:this.domElement.width,height:this.domElement.height,left:0,top:0},n=1/this.resolution;t.x=(e-s.left)*(this.domElement.width/s.width)*n,t.y=(r-s.top)*(this.domElement.height/s.height)*n}_normalizeToPointerData(t){let e=[];if(this.supportsTouchEvents&&t instanceof TouchEvent)for(let r=0,s=t.changedTouches.length;r<s;r++){let n=t.changedTouches[r];typeof n.button>"u"&&(n.button=0),typeof n.buttons>"u"&&(n.buttons=1),typeof n.isPrimary>"u"&&(n.isPrimary=t.touches.length===1&&t.type==="touchstart"),typeof n.width>"u"&&(n.width=n.radiusX||1),typeof n.height>"u"&&(n.height=n.radiusY||1),typeof n.tiltX>"u"&&(n.tiltX=0),typeof n.tiltY>"u"&&(n.tiltY=0),typeof n.pointerType>"u"&&(n.pointerType="touch"),typeof n.pointerId>"u"&&(n.pointerId=n.identifier||0),typeof n.pressure>"u"&&(n.pressure=n.force||.5),typeof n.twist>"u"&&(n.twist=0),typeof n.tangentialPressure>"u"&&(n.tangentialPressure=0),typeof n.layerX>"u"&&(n.layerX=n.offsetX=n.clientX),typeof n.layerY>"u"&&(n.layerY=n.offsetY=n.clientY),n.isNormalized=!0,n.type=t.type,e.push(n)}else if(!globalThis.MouseEvent||t instanceof MouseEvent&&(!this.supportsPointerEvents||!(t instanceof globalThis.PointerEvent))){let r=t;typeof r.isPrimary>"u"&&(r.isPrimary=!0),typeof r.width>"u"&&(r.width=1),typeof r.height>"u"&&(r.height=1),typeof r.tiltX>"u"&&(r.tiltX=0),typeof r.tiltY>"u"&&(r.tiltY=0),typeof r.pointerType>"u"&&(r.pointerType="mouse"),typeof r.pointerId>"u"&&(r.pointerId=TT),typeof r.pressure>"u"&&(r.pressure=.5),typeof r.twist>"u"&&(r.twist=0),typeof r.tangentialPressure>"u"&&(r.tangentialPressure=0),r.isNormalized=!0,e.push(r)}else e.push(t);return e}normalizeWheelEvent(t){let e=this._rootWheelEvent;return this._transferMouseData(e,t),e.deltaX=t.deltaX,e.deltaY=t.deltaY,e.deltaZ=t.deltaZ,e.deltaMode=t.deltaMode,this.mapPositionToPoint(e.screen,t.clientX,t.clientY),e.global.copyFrom(e.screen),e.offset.copyFrom(e.screen),e.nativeEvent=t,e.type=t.type,e}_bootstrapEvent(t,e){return t.originalEvent=null,t.nativeEvent=e,t.pointerId=e.pointerId,t.width=e.width,t.height=e.height,t.isPrimary=e.isPrimary,t.pointerType=e.pointerType,t.pressure=e.pressure,t.tangentialPressure=e.tangentialPressure,t.tiltX=e.tiltX,t.tiltY=e.tiltY,t.twist=e.twist,this._transferMouseData(t,e),this.mapPositionToPoint(t.screen,e.clientX,e.clientY),t.global.copyFrom(t.screen),t.offset.copyFrom(t.screen),t.isTrusted=e.isTrusted,t.type==="pointerleave"&&(t.type="pointerout"),t.type.startsWith("mouse")&&(t.type=t.type.replace("mouse","pointer")),t.type.startsWith("touch")&&(t.type=ST[t.type]||t.type),t}_transferMouseData(t,e){t.isTrusted=e.isTrusted,t.srcElement=e.srcElement,t.timeStamp=performance.now(),t.type=e.type,t.altKey=e.altKey,t.button=e.button,t.buttons=e.buttons,t.client.x=e.clientX,t.client.y=e.clientY,t.ctrlKey=e.ctrlKey,t.metaKey=e.metaKey,t.movement.x=e.movementX,t.movement.y=e.movementY,t.page.x=e.pageX,t.page.y=e.pageY,t.relatedTarget=null,t.shiftKey=e.shiftKey}};Yh.extension={name:"events",type:[E.WebGLSystem,E.CanvasSystem,E.WebGPUSystem],priority:-1};Yh.defaultEventFeatures={move:!0,globalMove:!0,click:!0,wheel:!0};sl=Yh});var rg,ig=g(()=>{jh();tl();rg={onclick:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,get interactive(){return this.eventMode==="dynamic"||this.eventMode==="static"},set interactive(i){this.eventMode=i?"static":"passive"},_internalEventMode:void 0,get eventMode(){return this._internalEventMode??sl.defaultEventMode},set eventMode(i){this._internalEventMode=i},isInteractive(){return this.eventMode==="static"||this.eventMode==="dynamic"},interactiveChildren:!0,hitArea:null,addEventListener(i,t,e){let r=typeof e=="boolean"&&e||typeof e=="object"&&e.capture,s=typeof e=="object"?e.signal:void 0,n=typeof e=="object"?e.once===!0:!1,o=typeof t=="function"?void 0:t;i=r?`${i}capture`:i;let a=typeof t=="function"?t:t.handleEvent,l=this;s&&s.addEventListener("abort",()=>{l.off(i,a,o)}),n?l.once(i,a,o):l.on(i,a,o)},removeEventListener(i,t,e){let r=typeof e=="boolean"&&e||typeof e=="object"&&e.capture,s=typeof t=="function"?void 0:t;i=r?`${i}capture`:i,t=typeof t=="function"?t:t.handleEvent,this.off(i,t,s)},dispatchEvent(i){if(!(i instanceof zi))throw new Error("Container cannot propagate events outside of the Federated Events API");return i.defaultPrevented=!1,i.path=null,i.target=this,i.manager.dispatchEvent(i),!i.defaultPrevented}}});var sg=g(()=>{et();ri();jh();ig();Mt.add(sl);Mt.mixin(Ne,rg)});var eo,ng=g(()=>{et();Gh();eo=class{constructor(t){this._attachedDomElements=[],this._renderer=t,this._renderer.runners.postrender.add(this),this._renderer.runners.init.add(this),this._domElement=document.createElement("div"),this._domElement.style.position="absolute",this._domElement.style.top="0",this._domElement.style.left="0",this._domElement.style.pointerEvents="none",this._domElement.style.zIndex="1000"}init(){this._canvasObserver=new Ks({domElement:this._domElement,renderer:this._renderer})}addRenderable(t,e){this._attachedDomElements.includes(t)||this._attachedDomElements.push(t)}updateRenderable(t){}validateRenderable(t){return!0}postrender(){let t=this._attachedDomElements;if(t.length===0){this._domElement.remove();return}this._canvasObserver.ensureAttached();for(let e=0;e<t.length;e++){let r=t[e],s=r.element;if(!r.parent||r.globalDisplayStatus<7)s?.remove(),t.splice(e,1),e--;else{this._domElement.contains(s)||(s.style.position="absolute",s.style.pointerEvents="auto",this._domElement.appendChild(s));let n=r.worldTransform,o=r._anchor,a=r.width*o.x,l=r.height*o.y;s.style.transformOrigin=`${a}px ${l}px`,s.style.transform=`matrix(${n.a}, ${n.b}, ${n.c}, ${n.d}, ${n.tx-a}, ${n.ty-l})`,s.style.opacity=r.groupAlpha.toString()}}}destroy(){this._renderer.runners.postrender.remove(this);for(let t=0;t<this._attachedDomElements.length;t++)this._attachedDomElements[t].element?.remove();this._attachedDomElements.length=0,this._domElement.remove(),this._canvasObserver.destroy(),this._renderer=null}};eo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"dom"}});var Zs,$h=g(()=>{mr();ri();Zs=class extends Ne{constructor(t){super(t),this.canBundle=!0,this.allowChildren=!1,this._roundPixels=0,this._lastUsed=-1,this._gpuData=Object.create(null),this._bounds=new _e(0,1,0,0),this._boundsDirty=!0}get bounds(){return this._boundsDirty?(this.updateBounds(),this._boundsDirty=!1,this._bounds):this._bounds}get roundPixels(){return!!this._roundPixels}set roundPixels(t){this._roundPixels=t?1:0}containsPoint(t){let e=this.bounds,{x:r,y:s}=t;return r>=e.minX&&r<=e.maxX&&s>=e.minY&&s<=e.maxY}onViewUpdate(){if(this._didViewChangeTick++,this._boundsDirty=!0,this.didViewUpdate)return;this.didViewUpdate=!0;let t=this.renderGroup||this.parentRenderGroup;t&&t.onChildViewUpdate(this)}destroy(t){super.destroy(t),this._bounds=null;for(let e in this._gpuData)this._gpuData[e].destroy?.();this._gpuData=null}collectRenderablesSimple(t,e,r){let{renderPipes:s}=e;s.blendMode.pushBlendMode(this,this.groupBlendMode,t),s[this.renderPipeId].addRenderable(this,t),this.didViewUpdate=!1;let o=this.children,a=o.length;for(let l=0;l<a;l++)o[l].collectRenderables(t,e,r);s.blendMode.popBlendMode(t)}}});var og=g(()=>{et();ng();Mt.add(eo)});var Kh,ag=g(()=>{"use strict";Kh=(i=>(i[i.Low=0]="Low",i[i.Normal=1]="Normal",i[i.High=2]="High",i))(Kh||{})});var lg,cg=g(()=>{"use strict";lg={createCanvas:(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},createImage:()=>new Image,getCanvasRenderingContext2D:()=>CanvasRenderingContext2D,getWebGLRenderingContext:()=>WebGLRenderingContext,getNavigator:()=>navigator,getBaseUrl:()=>document.baseURI??window.location.href,getFontFaceSet:()=>document.fonts,fetch:(i,t)=>fetch(i,t),parseXML:i=>new DOMParser().parseFromString(i,"text/xml")}});var hg,qt,qe=g(()=>{cg();hg=lg,qt={get(){return hg},set(i){hg=i}}});function jr(i){if(typeof i!="string")throw new TypeError(`Path must be a string. Received ${JSON.stringify(i)}`)}function ro(i){return i.split("?")[0].split("#")[0]}function wT(i){return i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function MT(i,t,e){return i.replace(new RegExp(wT(t),"g"),e)}function ET(i,t){let e="",r=0,s=-1,n=0,o=-1;for(let a=0;a<=i.length;++a){if(a<i.length)o=i.charCodeAt(a);else{if(o===47)break;o=47}if(o===47){if(!(s===a-1||n===1))if(s!==a-1&&n===2){if(e.length<2||r!==2||e.charCodeAt(e.length-1)!==46||e.charCodeAt(e.length-2)!==46){if(e.length>2){let l=e.lastIndexOf("/");if(l!==e.length-1){l===-1?(e="",r=0):(e=e.slice(0,l),r=e.length-1-e.lastIndexOf("/")),s=a,n=0;continue}}else if(e.length===2||e.length===1){e="",r=0,s=a,n=0;continue}}t&&(e.length>0?e+="/..":e="..",r=2)}else e.length>0?e+=`/${i.slice(s+1,a)}`:e=i.slice(s+1,a),r=a-s-1;s=a,n=0}else o===46&&n!==-1?++n:n=-1}return e}var ms,qh=g(()=>{qe();ms={toPosix(i){return MT(i,"\\","/")},isUrl(i){return/^https?:/.test(this.toPosix(i))},isDataUrl(i){return/^data:([a-z]+\/[a-z0-9-+.]+(;[a-z0-9-.!#$%*+.{}|~`]+=[a-z0-9-.!#$%*+.{}()_|~`]+)*)?(;base64)?,([a-z0-9!$&',()*+;=\-._~:@\/?%\s<>]*?)$/i.test(i)},isBlobUrl(i){return i.startsWith("blob:")},hasProtocol(i){return/^[^/:]+:/.test(this.toPosix(i))},getProtocol(i){jr(i),i=this.toPosix(i);let t=/^file:\/\/\//.exec(i);if(t)return t[0];let e=/^[^/:]+:\/{0,2}/.exec(i);return e?e[0]:""},toAbsolute(i,t,e){if(jr(i),this.isDataUrl(i)||this.isBlobUrl(i))return i;let r=ro(this.toPosix(t??qt.get().getBaseUrl())),s=ro(this.toPosix(e??this.rootname(r)));return i=this.toPosix(i),i.startsWith("/")?ms.join(s,i.slice(1)):this.isAbsolute(i)?i:this.join(r,i)},normalize(i){if(jr(i),i.length===0)return".";if(this.isDataUrl(i)||this.isBlobUrl(i))return i;i=this.toPosix(i);let t="",e=i.startsWith("/");this.hasProtocol(i)&&(t=this.rootname(i),i=i.slice(t.length));let r=i.endsWith("/");return i=ET(i,!1),i.length>0&&r&&(i+="/"),e?`/${i}`:t+i},isAbsolute(i){return jr(i),i=this.toPosix(i),this.hasProtocol(i)?!0:i.startsWith("/")},join(...i){if(i.length===0)return".";let t;for(let e=0;e<i.length;++e){let r=i[e];if(jr(r),r.length>0)if(t===void 0)t=r;else{let s=i[e-1]??"";this.joinExtensions.includes(this.extname(s).toLowerCase())?t+=`/../${r}`:t+=`/${r}`}}return t===void 0?".":this.normalize(t)},dirname(i){if(jr(i),i.length===0)return".";i=this.toPosix(i);let t=i.charCodeAt(0),e=t===47,r=-1,s=!0,n=this.getProtocol(i),o=i;i=i.slice(n.length);for(let a=i.length-1;a>=1;--a)if(t=i.charCodeAt(a),t===47){if(!s){r=a;break}}else s=!1;return r===-1?e?"/":this.isUrl(o)?n+i:n:e&&r===1?"//":n+i.slice(0,r)},rootname(i){jr(i),i=this.toPosix(i);let t="";if(i.startsWith("/")?t="/":t=this.getProtocol(i),this.isUrl(i)){let e=i.indexOf("/",t.length);e!==-1?t=i.slice(0,e):t=i,t.endsWith("/")||(t+="/")}return t},basename(i,t){jr(i),t&&jr(t),i=ro(this.toPosix(i));let e=0,r=-1,s=!0,n;if(t!==void 0&&t.length>0&&t.length<=i.length){if(t.length===i.length&&t===i)return"";let o=t.length-1,a=-1;for(n=i.length-1;n>=0;--n){let l=i.charCodeAt(n);if(l===47){if(!s){e=n+1;break}}else a===-1&&(s=!1,a=n+1),o>=0&&(l===t.charCodeAt(o)?--o===-1&&(r=n):(o=-1,r=a))}return e===r?r=a:r===-1&&(r=i.length),i.slice(e,r)}for(n=i.length-1;n>=0;--n)if(i.charCodeAt(n)===47){if(!s){e=n+1;break}}else r===-1&&(s=!1,r=n+1);return r===-1?"":i.slice(e,r)},extname(i){jr(i),i=ro(this.toPosix(i));let t=-1,e=0,r=-1,s=!0,n=0;for(let o=i.length-1;o>=0;--o){let a=i.charCodeAt(o);if(a===47){if(!s){e=o+1;break}continue}r===-1&&(s=!1,r=o+1),a===46?t===-1?t=o:n!==1&&(n=1):t!==-1&&(n=-1)}return t===-1||r===-1||n===0||n===1&&t===r-1&&t===e+1?"":i.slice(t,r)},parse(i){jr(i);let t={root:"",dir:"",base:"",ext:"",name:""};if(i.length===0)return t;i=ro(this.toPosix(i));let e=i.charCodeAt(0),r=this.isAbsolute(i),s,n="";t.root=this.rootname(i),r||this.hasProtocol(i)?s=1:s=0;let o=-1,a=0,l=-1,h=!0,c=i.length-1,u=0;for(;c>=s;--c){if(e=i.charCodeAt(c),e===47){if(!h){a=c+1;break}continue}l===-1&&(h=!1,l=c+1),e===46?o===-1?o=c:u!==1&&(u=1):o!==-1&&(u=-1)}return o===-1||l===-1||u===0||u===1&&o===l-1&&o===a+1?l!==-1&&(a===0&&r?t.base=t.name=i.slice(1,l):t.base=t.name=i.slice(a,l)):(a===0&&r?(t.name=i.slice(1,o),t.base=i.slice(1,l)):(t.name=i.slice(a,o),t.base=i.slice(a,l)),t.ext=i.slice(o,l)),t.dir=this.dirname(i),n&&(t.dir=n+t.dir),t},sep:"/",delimiter:":",joinExtensions:[".html"]}});var Vi,Zh=g(()=>{"use strict";Vi=(i,t,e=!1)=>(Array.isArray(i)||(i=[i]),t?i.map(r=>typeof r=="string"||e?t(r):r):i)});function ug(i,t,e,r,s){let n=t[e];for(let o=0;o<n.length;o++){let a=n[o];e<t.length-1?ug(i.replace(r[e],a),t,e+1,r,s):s.push(i.replace(r[e],a))}}function dg(i){let t=/\{(.*?)\}/g,e=i.match(t),r=[];if(e){let s=[];e.forEach(n=>{let o=n.substring(1,n.length-1).split(",");s.push(o)}),ug(i,s,0,e,r)}else r.push(i);return r}var fg=g(()=>{"use strict"});var Qh,pg=g(()=>{"use strict";Qh=i=>!Array.isArray(i)});function PT(i){return i.split(".").pop().split("?").shift().split("#").shift()}var io,mg=g(()=>{Ge();qh();Zh();fg();pg();io=class{constructor(){this._defaultBundleIdentifierOptions={connector:"-",createBundleAssetId:(t,e)=>`${t}${this._bundleIdConnector}${e}`,extractAssetIdFromBundle:(t,e)=>e.replace(`${t}${this._bundleIdConnector}`,"")},this._bundleIdConnector=this._defaultBundleIdentifierOptions.connector,this._createBundleAssetId=this._defaultBundleIdentifierOptions.createBundleAssetId,this._extractAssetIdFromBundle=this._defaultBundleIdentifierOptions.extractAssetIdFromBundle,this._assetMap={},this._preferredOrder=[],this._parsers=[],this._resolverHash={},this._bundles={}}setBundleIdentifier(t){if(this._bundleIdConnector=t.connector??this._bundleIdConnector,this._createBundleAssetId=t.createBundleAssetId??this._createBundleAssetId,this._extractAssetIdFromBundle=t.extractAssetIdFromBundle??this._extractAssetIdFromBundle,this._extractAssetIdFromBundle("foo",this._createBundleAssetId("foo","bar"))!=="bar")throw new Error("[Resolver] GenerateBundleAssetId are not working correctly")}prefer(...t){t.forEach(e=>{this._preferredOrder.push(e),e.priority||(e.priority=Object.keys(e.params))}),this._resolverHash={}}set basePath(t){this._basePath=t}get basePath(){return this._basePath}set rootPath(t){this._rootPath=t}get rootPath(){return this._rootPath}get parsers(){return this._parsers}reset(){this.setBundleIdentifier(this._defaultBundleIdentifierOptions),this._assetMap={},this._preferredOrder=[],this._resolverHash={},this._rootPath=null,this._basePath=null,this._manifest=null,this._bundles={},this._defaultSearchParams=null}setDefaultSearchParams(t){if(typeof t=="string")this._defaultSearchParams=t;else{let e=t;this._defaultSearchParams=Object.keys(e).map(r=>`${encodeURIComponent(r)}=${encodeURIComponent(e[r])}`).join("&")}}getAlias(t){let{alias:e,src:r}=t;return Vi(e||r,n=>typeof n=="string"?n:Array.isArray(n)?n.map(o=>o?.src??o):n?.src?n.src:n,!0)}addManifest(t){this._manifest&&Pt("[Resolver] Manifest already exists, this will be overwritten"),this._manifest=t,t.bundles.forEach(e=>{this.addBundle(e.name,e.assets)})}addBundle(t,e){let r=[],s=e;Array.isArray(e)||(s=Object.entries(e).map(([n,o])=>typeof o=="string"||Array.isArray(o)?{alias:n,src:o}:{alias:n,...o})),s.forEach(n=>{let o=n.src,a=n.alias,l;if(typeof a=="string"){let h=this._createBundleAssetId(t,a);r.push(h),l=[a,h]}else{let h=a.map(c=>this._createBundleAssetId(t,c));r.push(...h),l=[...a,...h]}this.add({...n,alias:l,src:o})}),this._bundles[t]=r}add(t){let e=[];Array.isArray(t)?e.push(...t):e.push(t);let r;r=n=>{this.hasKey(n)&&Pt(`[Resolver] already has key: ${n} overwriting`)},Vi(e).forEach(n=>{let{src:o}=n,{data:a,format:l,loadParser:h,parser:c}=n,u=Vi(o).map(x=>typeof x=="string"?dg(x):Array.isArray(x)?x:[x]),d=this.getAlias(n);Array.isArray(d)?d.forEach(r):r(d);let f=[],p=x=>({...this._parsers.find(_=>_.test(x))?.parse(x),src:x});u.forEach(x=>{x.forEach(m=>{let _={};if(typeof m!="object"?_=p(m):(a=m.data??a,l=m.format??l,(m.loadParser||m.parser)&&(h=m.loadParser??h,c=m.parser??c),_={...p(m.src),...m}),!d)throw new Error(`[Resolver] alias is undefined for this asset: ${_.src}`);_=this._buildResolvedAsset(_,{aliases:d,data:a,format:l,loadParser:h,parser:c,progressSize:n.progressSize}),f.push(_)})}),d.forEach(x=>{this._assetMap[x]=f})})}resolveBundle(t){let e=Qh(t);t=Vi(t);let r={};return t.forEach(s=>{let n=this._bundles[s];if(n){let o=this.resolve(n),a={};for(let l in o){let h=o[l];a[this._extractAssetIdFromBundle(s,l)]=h}r[s]=a}}),e?r[t[0]]:r}resolveUrl(t){let e=this.resolve(t);if(typeof t!="string"){let r={};for(let s in e)r[s]=e[s].src;return r}return e.src}resolve(t){let e=Qh(t);t=Vi(t);let r={};return t.forEach(s=>{if(!this._resolverHash[s])if(this._assetMap[s]){let n=this._assetMap[s],o=this._getPreferredOrder(n);o?.priority.forEach(a=>{o.params[a].forEach(l=>{let h=n.filter(c=>c[a]?c[a]===l:!1);h.length&&(n=h)})}),this._resolverHash[s]=n[0]}else this._resolverHash[s]=this._buildResolvedAsset({alias:[s],src:s},{});r[s]=this._resolverHash[s]}),e?r[t[0]]:r}hasKey(t){return!!this._assetMap[t]}hasBundle(t){return!!this._bundles[t]}_getPreferredOrder(t){for(let e=0;e<t.length;e++){let r=t[e],s=this._preferredOrder.find(n=>n.params.format.includes(r.format));if(s)return s}return this._preferredOrder[0]}_appendDefaultSearchParams(t){if(!this._defaultSearchParams)return t;let e=/\?/.test(t)?"&":"?";return`${t}${e}${this._defaultSearchParams}`}_buildResolvedAsset(t,e){let{aliases:r,data:s,loadParser:n,parser:o,format:a,progressSize:l}=e;return(this._basePath||this._rootPath)&&(t.src=ms.toAbsolute(t.src,this._basePath,this._rootPath)),t.alias=r??t.alias??[t.src],t.src=this._appendDefaultSearchParams(t.src),t.data={...s||{},...t.data},t.loadParser=n??t.loadParser,t.parser=o??t.parser,t.format=a??t.format??PT(t.src),l!==void 0&&(t.progressSize=l),t}};io.RETINA_PREFIX=/@([0-9\.]+)x/});var Jh,gg=g(()=>{"use strict";Jh=(i,t)=>{let e=t.split("?")[1];return e&&(i+=`?${e}`),i}});var xg,tu,_g=g(()=>{rr();xr();Pe();xg=class so{constructor(t,e){this.linkedSheets=[];let r=t;t?.source instanceof de&&(r={texture:t,data:e});let{texture:s,data:n,cachePrefix:o=""}=r;this.cachePrefix=o,this._texture=s instanceof lt?s:null,this.textureSource=s.source,this.textures={},this.animations={},this.data=n;let a=parseFloat(n.meta.scale);a?(this.resolution=a,s.source.resolution=this.resolution):this.resolution=s.source._resolution,this._frames=this.data.frames,this._frameKeys=Object.keys(this._frames),this._batchIndex=0,this._callback=null}parse(){return new Promise(t=>{this._callback=t,this._batchIndex=0,this._frameKeys.length<=so.BATCH_SIZE?(this._processFrames(0),this._processAnimations(),this._parseComplete()):this._nextBatch()})}_processFrames(t){let e=t,r=so.BATCH_SIZE;for(;e-t<r&&e<this._frameKeys.length;){let s=this._frameKeys[e],n=this._frames[s],o=n.frame;if(o){let a=null,l=null,h=n.trimmed!==!1&&n.sourceSize?n.sourceSize:n.frame,c=new Ht(0,0,Math.floor(h.w)/this.resolution,Math.floor(h.h)/this.resolution);n.rotated?a=new Ht(Math.floor(o.x)/this.resolution,Math.floor(o.y)/this.resolution,Math.floor(o.h)/this.resolution,Math.floor(o.w)/this.resolution):a=new Ht(Math.floor(o.x)/this.resolution,Math.floor(o.y)/this.resolution,Math.floor(o.w)/this.resolution,Math.floor(o.h)/this.resolution),n.trimmed!==!1&&n.spriteSourceSize&&(l=new Ht(Math.floor(n.spriteSourceSize.x)/this.resolution,Math.floor(n.spriteSourceSize.y)/this.resolution,Math.floor(o.w)/this.resolution,Math.floor(o.h)/this.resolution)),this.textures[s]=new lt({source:this.textureSource,frame:a,orig:c,trim:l,rotate:n.rotated?2:0,defaultAnchor:n.anchor,defaultBorders:n.borders,label:s.toString()})}e++}}_processAnimations(){let t=this.data.animations||{};for(let e in t){this.animations[e]=[];for(let r=0;r<t[e].length;r++){let s=t[e][r];this.animations[e].push(this.textures[s])}}}_parseComplete(){let t=this._callback;this._callback=null,this._batchIndex=0,t.call(this,this.textures)}_nextBatch(){this._processFrames(this._batchIndex*so.BATCH_SIZE),this._batchIndex++,setTimeout(()=>{this._batchIndex*so.BATCH_SIZE<this._frameKeys.length?this._nextBatch():(this._processAnimations(),this._parseComplete())},0)}destroy(t=!1){for(let e in this.textures)this.textures[e].destroy();this._frames=null,this._frameKeys=null,this.data=null,this.textures=null,t&&(this._texture?.destroy(),this.textureSource.destroy()),this._texture=null,this.textureSource=null,this.linkedSheets=[]}};xg.BATCH_SIZE=1e3;tu=xg});function yg(i,t,e){let r={};if(i.forEach(s=>{r[s]=t}),Object.keys(t.textures).forEach(s=>{r[`${t.cachePrefix}${s}`]=t.textures[s]}),!e){let s=ms.dirname(i[0]);t.linkedSheets.forEach((n,o)=>{let a=yg([`${s}/${t.data.meta.related_multi_packs[o]}`],n,!0);Object.assign(r,a)})}return r}var CT,bg,vg=g(()=>{ag();mg();gg();et();Pe();qh();_g();CT=["jpg","png","jpeg","avif","webp","basis","etc2","bc7","bc6h","bc5","bc4","bc3","bc2","bc1","eac","astc"];bg={extension:E.Asset,cache:{test:i=>i instanceof tu,getCacheableAssets:(i,t)=>yg(i,t,!1)},resolver:{extension:{type:E.ResolveParser,name:"resolveSpritesheet"},test:i=>{let e=i.split("?")[0].split("."),r=e.pop(),s=e.pop();return r==="json"&&CT.includes(s)},parse:i=>{let t=i.split(".");return{resolution:parseFloat(io.RETINA_PREFIX.exec(i)?.[1]??"1"),format:t[t.length-2],src:i}}},loader:{name:"spritesheetLoader",id:"spritesheet",extension:{type:E.LoadParser,priority:Kh.Normal,name:"spritesheetLoader"},async testParse(i,t){return ms.extname(t.src).toLowerCase()===".json"&&!!i.frames},async parse(i,t,e){let{texture:r,imageFilename:s,textureOptions:n,cachePrefix:o}=t?.data??{},a=ms.dirname(t.src);a&&a.lastIndexOf("/")!==a.length-1&&(a+="/");let l;if(r instanceof lt)l=r;else{let u=Jh(a+(s??i.meta.image),t.src);l=(await e.load([{src:u,data:n}]))[u]}let h=new tu({texture:l.source,data:i,cachePrefix:o});await h.parse();let c=i?.meta?.related_multi_packs;if(Array.isArray(c)){let u=[];for(let f of c){if(typeof f!="string")continue;let p=a+f;t.data?.ignoreMultiPack||(p=Jh(p,t.src),u.push(e.load({src:p,data:{textureOptions:n,ignoreMultiPack:!0}})))}let d=await Promise.all(u);h.linkedSheets=d,d.forEach(f=>{f.linkedSheets=[h].concat(h.linkedSheets.filter(p=>p!==f))})}return h},async unload(i,t,e){await e.unload(i.textureSource._sourceOrigin),i.destroy(!1)}}}});var nl=g(()=>{et();vg();Mt.add(bg)});function ol(i,t,e){let{width:r,height:s}=e.orig,n=e.trim;if(n){let o=n.width,a=n.height;i.minX=n.x-t._x*r,i.maxX=i.minX+o,i.minY=n.y-t._y*s,i.maxY=i.minY+a}else i.minX=-t._x*r,i.maxX=i.minX+r,i.minY=-t._y*s,i.maxY=i.minY+s}var eu=g(()=>{"use strict"});var ni,al=g(()=>{mh();Pe();eu();Le();$h();ni=class i extends Zs{constructor(t=lt.EMPTY){t instanceof lt&&(t={texture:t});let{texture:e=lt.EMPTY,anchor:r,roundPixels:s,width:n,height:o,...a}=t;super({label:"Sprite",...a}),this.renderPipeId="sprite",this.batched=!0,this._visualBounds={minX:0,maxX:1,minY:0,maxY:0},this._anchor=new er({_onUpdate:()=>{this.onViewUpdate()}}),r?this.anchor=r:e.defaultAnchor&&(this.anchor=e.defaultAnchor),this.texture=e,this.allowChildren=!1,this.roundPixels=s??!1,n!==void 0&&(this.width=n),o!==void 0&&(this.height=o)}static from(t,e=!1){return t instanceof lt?new i(t):new i(lt.from(t,e))}set texture(t){t||(t=lt.EMPTY);let e=this._texture;e!==t&&(e&&e.dynamic&&e.off("update",this.onViewUpdate,this),t.dynamic&&t.on("update",this.onViewUpdate,this),this._texture=t,this._width&&this._setWidth(this._width,this._texture.orig.width),this._height&&this._setHeight(this._height,this._texture.orig.height),this.onViewUpdate())}get texture(){return this._texture}get visualBounds(){return ol(this._visualBounds,this._anchor,this._texture),this._visualBounds}get sourceBounds(){return Et("8.6.1","Sprite.sourceBounds is deprecated, use visualBounds instead."),this.visualBounds}updateBounds(){let t=this._anchor,e=this._texture,r=this._bounds,{width:s,height:n}=e.orig;r.minX=-t._x*s,r.maxX=r.minX+s,r.minY=-t._y*n,r.maxY=r.minY+n}destroy(t=!1){if(super.destroy(t),typeof t=="boolean"?t:t?.texture){let r=typeof t=="boolean"?t:t?.textureSource;this._texture.destroy(r)}this._texture=null,this._visualBounds=null,this._bounds=null,this._anchor=null,this._gpuData=null}get anchor(){return this._anchor}set anchor(t){typeof t=="number"?this._anchor.set(t):this._anchor.copyFrom(t)}get width(){return Math.abs(this.scale.x)*this._texture.orig.width}set width(t){this._setWidth(t,this._texture.orig.width),this._width=t}get height(){return Math.abs(this.scale.y)*this._texture.orig.height}set height(t){this._setHeight(t,this._texture.orig.height),this._height=t}getSize(t){return t||(t={}),t.width=Math.abs(this.scale.x)*this._texture.orig.width,t.height=Math.abs(this.scale.y)*this._texture.orig.height,t}setSize(t,e){typeof t=="object"?(e=t.height??t.width,t=t.width):e??(e=t),t!==void 0&&this._setWidth(t,this._texture.orig.width),e!==void 0&&this._setHeight(e,this._texture.orig.height)}}});function ll(i,t,e){let r=AT;i.measurable=!0,Hs(i,e,r),t.addBoundsMask(r),i.measurable=!1}var AT,ru=g(()=>{mr();Yn();AT=new _e});function cl(i,t,e){let r=Ar.get();i.measurable=!0;let s=Xe.get().identity(),n=Tg(i,e,s);zs(i,r,n),i.measurable=!1,t.addBoundsMask(r),Xe.return(s),Ar.return(r)}function Tg(i,t,e){return i?(i!==t&&(Tg(i.parent,t,e),i.updateLocalTransform(),e.append(i.localTransform)),e):(Pt("Mask bounds, renderable is not inside the root container"),e)}var iu=g(()=>{Ka();os();Ge()});var no,Sg=g(()=>{et();al();ru();iu();no=class{constructor(t){this.priority=0,this.inverse=!1,this.pipe="alphaMask",t?.mask&&this.init(t.mask)}init(t){this.mask=t,this.renderMaskToTexture=!(t instanceof ni),this.mask.renderable=this.renderMaskToTexture,this.mask.includeInBuild=!this.renderMaskToTexture,this.mask.measurable=!1}reset(){this.mask!==null&&(this.mask.measurable=!0,this.mask=null)}addBounds(t,e){this.inverse||ll(this.mask,t,e)}addLocalBounds(t,e){cl(this.mask,t,e)}containsPoint(t,e){let r=this.mask;return e(r,t)}destroy(){this.reset()}static test(t){return t instanceof ni}};no.extension=E.MaskEffect});var oo,wg=g(()=>{et();oo=class{constructor(t){this.priority=0,this.pipe="colorMask",t?.mask&&this.init(t.mask)}init(t){this.mask=t}destroy(){}static test(t){return typeof t=="number"}};oo.extension=E.MaskEffect});var ao,Mg=g(()=>{et();ri();ru();iu();ao=class{constructor(t){this.priority=0,this.pipe="stencilMask",t?.mask&&this.init(t.mask)}init(t){this.mask=t,this.mask.includeInBuild=!1,this.mask.measurable=!1}reset(){this.mask!==null&&(this.mask.measurable=!0,this.mask.includeInBuild=!0,this.mask=null)}addBounds(t,e){ll(this.mask,t,e)}addLocalBounds(t,e){cl(this.mask,t,e)}containsPoint(t,e){let r=this.mask;return e(r,t)}destroy(){this.reset()}static test(t){return t instanceof Ne}};ao.extension=E.MaskEffect});var _r,lo=g(()=>{qe();et();xr();_r=class extends de{constructor(t){t.resource||(t.resource=qt.get().createCanvas()),t.width||(t.width=t.resource.width,t.autoDensity||(t.width/=t.resolution)),t.height||(t.height=t.resource.height,t.autoDensity||(t.height/=t.resolution)),super(t),this.uploadMethodId="image",this.autoDensity=t.autoDensity,this.resizeCanvas(),this.transparent=!!t.transparent}resizeCanvas(){this.autoDensity&&"style"in this.resource&&(this.resource.style.width=`${this.width}px`,this.resource.style.height=`${this.height}px`),(this.resource.width!==this.pixelWidth||this.resource.height!==this.pixelHeight)&&(this.resource.width=this.pixelWidth,this.resource.height=this.pixelHeight)}resize(t=this.width,e=this.height,r=this._resolution){let s=super.resize(t,e,r);return s&&this.resizeCanvas(),s}static test(t){return globalThis.HTMLCanvasElement&&t instanceof HTMLCanvasElement||globalThis.OffscreenCanvas&&t instanceof OffscreenCanvas}get context2D(){return this._context2D||(this._context2D=this.resource.getContext("2d"))}};_r.extension=E.TextureSource});var oi,hl=g(()=>{et();xr();oi=class extends de{constructor(t){super(t),this.uploadMethodId="image",this.autoGarbageCollect=!0}static test(t){return globalThis.HTMLImageElement&&t instanceof HTMLImageElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||globalThis.VideoFrame&&t instanceof VideoFrame}};oi.extension=E.TextureSource});async function Eg(){return su??(su=(async()=>{let t=qt.get().createCanvas(1,1).getContext("webgl");if(!t)return"premultiply-alpha-on-upload";let e=await new Promise(o=>{let a=document.createElement("video");a.onloadeddata=()=>o(a),a.onerror=()=>o(null),a.autoplay=!1,a.crossOrigin="anonymous",a.preload="auto",a.src="data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAHTEU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHGTbuMU6uEElTDZ1OsggEXTbuMU6uEHFO7a1OsggG97AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmoCrXsYMPQkBNgIRMYXZmV0GETGF2ZkSJiEBEAAAAAAAAFlSua8yuAQAAAAAAAEPXgQFzxYgAAAAAAAAAAZyBACK1nIN1bmSIgQCGhVZfVlA5g4EBI+ODhAJiWgDglLCBArqBApqBAlPAgQFVsIRVuYEBElTDZ9Vzc9JjwItjxYgAAAAAAAAAAWfInEWjh0VOQ09ERVJEh49MYXZjIGxpYnZweC12cDlnyKJFo4hEVVJBVElPTkSHlDAwOjAwOjAwLjA0MDAwMDAwMAAAH0O2dcfngQCgwqGggQAAAIJJg0IAABAAFgA4JBwYSgAAICAAEb///4r+AAB1oZ2mm+6BAaWWgkmDQgAAEAAWADgkHBhKAAAgIABIQBxTu2uRu4+zgQC3iveBAfGCAXHwgQM=",a.load()});if(!e)return"premultiply-alpha-on-upload";let r=t.createTexture();t.bindTexture(t.TEXTURE_2D,r);let s=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,s),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,r,0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e);let n=new Uint8Array(4);return t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n),t.deleteFramebuffer(s),t.deleteTexture(r),t.getExtension("WEBGL_lose_context")?.loseContext(),n[0]<=n[3]?"premultiplied-alpha":"premultiply-alpha-on-upload"})()),su}var su,Pg=g(()=>{qe()});var ul,Ag,kg=g(()=>{et();$s();Pg();xr();ul=class Cg extends de{constructor(t){super(t),this.isReady=!1,this.uploadMethodId="video",t={...Cg.defaultOptions,...t},this._autoUpdate=!0,this._isConnectedToTicker=!1,this._updateFPS=t.updateFPS||0,this._msToNextUpdate=0,this.autoPlay=t.autoPlay!==!1,this.alphaMode=t.alphaMode??"premultiply-alpha-on-upload",this._videoFrameRequestCallback=this._videoFrameRequestCallback.bind(this),this._videoFrameRequestCallbackHandle=null,this._load=null,this._resolve=null,this._reject=null,this._onCanPlay=this._onCanPlay.bind(this),this._onCanPlayThrough=this._onCanPlayThrough.bind(this),this._onError=this._onError.bind(this),this._onPlayStart=this._onPlayStart.bind(this),this._onPlayStop=this._onPlayStop.bind(this),this._onSeeked=this._onSeeked.bind(this),t.autoLoad!==!1&&this.load()}updateFrame(){if(!this.destroyed){if(this._updateFPS){let t=ar.shared.elapsedMS*this.resource.playbackRate;this._msToNextUpdate=Math.floor(this._msToNextUpdate-t)}(!this._updateFPS||this._msToNextUpdate<=0)&&(this._msToNextUpdate=this._updateFPS?Math.floor(1e3/this._updateFPS):0),this.isValid&&this.update()}}_videoFrameRequestCallback(){this.updateFrame(),this.destroyed?this._videoFrameRequestCallbackHandle=null:this._videoFrameRequestCallbackHandle=this.resource.requestVideoFrameCallback(this._videoFrameRequestCallback)}get isValid(){return!!this.resource.videoWidth&&!!this.resource.videoHeight}async load(){if(this._load)return this._load;let t=this.resource,e=this.options;return(t.readyState===t.HAVE_ENOUGH_DATA||t.readyState===t.HAVE_FUTURE_DATA)&&t.width&&t.height&&(t.complete=!0),t.addEventListener("play",this._onPlayStart),t.addEventListener("pause",this._onPlayStop),t.addEventListener("seeked",this._onSeeked),this._isSourceReady()?this._mediaReady():(e.preload||t.addEventListener("canplay",this._onCanPlay),t.addEventListener("canplaythrough",this._onCanPlayThrough),t.addEventListener("error",this._onError,!0)),this.alphaMode=await Eg(),this._load=new Promise((r,s)=>{this.isValid?r(this):(this._resolve=r,this._reject=s,e.preloadTimeoutMs!==void 0&&(this._preloadTimeout=setTimeout(()=>{this._onError(new ErrorEvent(`Preload exceeded timeout of ${e.preloadTimeoutMs}ms`))})),t.load())}),this._load}_onError(t){this.resource.removeEventListener("error",this._onError,!0),this.emit("error",t),this._reject&&(this._reject(t),this._reject=null,this._resolve=null)}_isSourcePlaying(){let t=this.resource;return!t.paused&&!t.ended}_isSourceReady(){return this.resource.readyState>2}_onPlayStart(){this.isValid||this._mediaReady(),this._configureAutoUpdate()}_onPlayStop(){this._configureAutoUpdate()}_onSeeked(){this._autoUpdate&&!this._isSourcePlaying()&&(this._msToNextUpdate=0,this.updateFrame(),this._msToNextUpdate=0)}_onCanPlay(){this.resource.removeEventListener("canplay",this._onCanPlay),this._mediaReady()}_onCanPlayThrough(){this.resource.removeEventListener("canplaythrough",this._onCanPlay),this._preloadTimeout&&(clearTimeout(this._preloadTimeout),this._preloadTimeout=void 0),this._mediaReady()}_mediaReady(){let t=this.resource;this.isValid&&(this.isReady=!0,this.resize(t.videoWidth,t.videoHeight)),this._msToNextUpdate=0,this.updateFrame(),this._msToNextUpdate=0,this._resolve&&(this._resolve(this),this._resolve=null,this._reject=null),this._isSourcePlaying()?this._onPlayStart():this.autoPlay&&this.resource.play()}destroy(){this._configureAutoUpdate();let t=this.resource;t&&(t.removeEventListener("play",this._onPlayStart),t.removeEventListener("pause",this._onPlayStop),t.removeEventListener("seeked",this._onSeeked),t.removeEventListener("canplay",this._onCanPlay),t.removeEventListener("canplaythrough",this._onCanPlayThrough),t.removeEventListener("error",this._onError,!0),t.pause(),t.src="",t.load()),super.destroy()}get autoUpdate(){return this._autoUpdate}set autoUpdate(t){t!==this._autoUpdate&&(this._autoUpdate=t,this._configureAutoUpdate())}get updateFPS(){return this._updateFPS}set updateFPS(t){t!==this._updateFPS&&(this._updateFPS=t,this._configureAutoUpdate())}_configureAutoUpdate(){this._autoUpdate&&this._isSourcePlaying()?!this._updateFPS&&this.resource.requestVideoFrameCallback?(this._isConnectedToTicker&&(ar.shared.remove(this.updateFrame,this),this._isConnectedToTicker=!1,this._msToNextUpdate=0),this._videoFrameRequestCallbackHandle===null&&(this._videoFrameRequestCallbackHandle=this.resource.requestVideoFrameCallback(this._videoFrameRequestCallback))):(this._videoFrameRequestCallbackHandle!==null&&(this.resource.cancelVideoFrameCallback(this._videoFrameRequestCallbackHandle),this._videoFrameRequestCallbackHandle=null),this._isConnectedToTicker||(ar.shared.add(this.updateFrame,this),this._isConnectedToTicker=!0,this._msToNextUpdate=0)):(this._videoFrameRequestCallbackHandle!==null&&(this.resource.cancelVideoFrameCallback(this._videoFrameRequestCallbackHandle),this._videoFrameRequestCallbackHandle=null),this._isConnectedToTicker&&(ar.shared.remove(this.updateFrame,this),this._isConnectedToTicker=!1,this._msToNextUpdate=0))}static test(t){return globalThis.HTMLVideoElement&&t instanceof HTMLVideoElement}};ul.extension=E.TextureSource;ul.defaultOptions={...de.defaultOptions,autoLoad:!0,autoPlay:!0,updateFPS:0,crossorigin:!0,loop:!1,muted:!0,playsinline:!0,preload:!1};ul.MIME_TYPES={ogv:"video/ogg",mov:"video/quicktime",m4v:"video/mp4"};Ag=ul});var nu,Ye,co=g(()=>{Ge();Zh();nu=class{constructor(){this._parsers=[],this._cache=new Map,this._cacheMap=new Map}reset(){this._cacheMap.clear(),this._cache.clear()}has(t){return this._cache.has(t)}get(t){let e=this._cache.get(t);return e||Pt(`[Assets] Asset id ${t} was not found in the Cache`),e}set(t,e){let r=Vi(t),s;for(let l=0;l<this.parsers.length;l++){let h=this.parsers[l];if(h.test(e)){s=h.getCacheableAssets(r,e);break}}let n=new Map(Object.entries(s||{}));s||r.forEach(l=>{n.set(l,e)});let o=[...n.keys()],a={cacheKeys:o,keys:r};r.forEach(l=>{this._cacheMap.set(l,a)}),o.forEach(l=>{let h=s?s[l]:e;this._cache.has(l)&&this._cache.get(l)!==h&&Pt("[Cache] already has key:",l),this._cache.set(l,n.get(l))})}remove(t){if(!this._cacheMap.has(t)){Pt(`[Assets] Asset id ${t} was not found in the Cache`);return}let e=this._cacheMap.get(t);e.cacheKeys.forEach(s=>{this._cache.delete(s)}),e.keys.forEach(s=>{this._cacheMap.delete(s)})}get parsers(){return this._parsers}},Ye=new nu});function Rg(i={}){let t=i&&i.resource,e=t?i.resource:i,r=t?i:{resource:i};for(let s=0;s<ou.length;s++){let n=ou[s];if(n.test(e))return new n(r)}throw new Error(`Could not find a source type for resource: ${r.resource}`)}function Bg(i={},t=!1){let e=i&&i.resource,r=e?i.resource:i,s=e?i:{resource:i};if(!t&&Ye.has(r))return Ye.get(r);let n=new lt({source:Rg(s)});return n.on("destroy",()=>{Ye.has(r)&&Ye.remove(r)}),t||Ye.set(r,n),n}function Ig(i,t=!1){return typeof i=="string"?Ye.get(i):i instanceof de?new lt({source:i}):Bg(i,t)}var ou,au=g(()=>{co();et();xr();Pe();ou=[];Mt.handleByList(E.TextureSource,ou);lt.from=Ig;de.from=Rg});var dl=g(()=>{et();Sg();wg();Mg();Ah();lo();hl();kg();au();Mt.add(no,oo,ao,Ag,oi,_r,ds)});var yr,Qs=g(()=>{"use strict";yr=class{constructor(t){this.resources=Object.create(null),this._dirty=!0;let e=0;for(let r in t){let s=t[r];this.setResource(s,e++)}this._updateKey()}_updateKey(){if(!this._dirty)return;this._dirty=!1;let t=[],e=0;for(let r in this.resources)t[e++]=this.resources[r]._resourceId;this._key=t.join("|")}setResource(t,e){let r=this.resources[e];t!==r&&(r&&t.off?.("change",this.onResourceChange,this),t.on?.("change",this.onResourceChange,this),this.resources[e]=t,this._dirty=!0)}getResource(t){return this.resources[t]}_touch(t){let e=this.resources;for(let r in e)e[r]._touched=t}destroy(){let t=this.resources;for(let e in t)t[e]?.off?.("change",this.onResourceChange,this);this.resources=null}onResourceChange(t){if(this._dirty=!0,t.destroyed){let e=this.resources;for(let r in e)e[r]===t&&(e[r]=null)}else this._updateKey()}}});function Gg(i,t,e){let r=2166136261;for(let s=0;s<t;s++)r^=i[s].uid,r=Math.imul(r,16777619),r>>>=0;return Fg[r]||kT(i,t,r,e)}function kT(i,t,e,r){let s={},n=0;for(let a=0;a<r;a++){let l=a<t?i[a]:lt.EMPTY.source;s[n++]=l.source,s[n++]=l.style}let o=new yr(s);return Fg[e]=o,o}var Fg,Dg=g(()=>{Qs();Pe();Fg={}});var ai,lu=g(()=>{"use strict";ai=class{constructor(t){typeof t=="number"?this.rawBinaryData=new ArrayBuffer(t):t instanceof Uint8Array?this.rawBinaryData=t.buffer:this.rawBinaryData=t,this.uint32View=new Uint32Array(this.rawBinaryData),this.float32View=new Float32Array(this.rawBinaryData),this.size=this.rawBinaryData.byteLength}get int8View(){return this._int8View||(this._int8View=new Int8Array(this.rawBinaryData)),this._int8View}get uint8View(){return this._uint8View||(this._uint8View=new Uint8Array(this.rawBinaryData)),this._uint8View}get int16View(){return this._int16View||(this._int16View=new Int16Array(this.rawBinaryData)),this._int16View}get int32View(){return this._int32View||(this._int32View=new Int32Array(this.rawBinaryData)),this._int32View}get float64View(){return this._float64Array||(this._float64Array=new Float64Array(this.rawBinaryData)),this._float64Array}get bigUint64View(){return this._bigUint64Array||(this._bigUint64Array=new BigUint64Array(this.rawBinaryData)),this._bigUint64Array}view(t){return this[`${t}View`]}destroy(){this.rawBinaryData=null,this.uint32View=null,this.float32View=null,this.uint16View=null,this._int8View=null,this._uint8View=null,this._int16View=null,this._int32View=null,this._float64Array=null,this._bigUint64Array=null}static sizeOf(t){switch(t){case"int8":case"uint8":return 1;case"int16":case"uint16":return 2;case"int32":case"uint32":case"float32":return 4;default:throw new Error(`${t} isn't a valid view type`)}}}});function cu(i,t){let e=i.byteLength/8|0,r=new Float64Array(i,0,e);new Float64Array(t,0,e).set(r);let n=i.byteLength-e*8;if(n>0){let o=new Uint8Array(i,e*8,n);new Uint8Array(t,e*8,n).set(o)}}var Ug=g(()=>{"use strict"});var Og,ze,ho=g(()=>{"use strict";Og={normal:"normal-npm",add:"add-npm",screen:"screen-npm"},ze=(i=>(i[i.DISABLED=0]="DISABLED",i[i.RENDERING_MASK_ADD=1]="RENDERING_MASK_ADD",i[i.MASK_ACTIVE=2]="MASK_ACTIVE",i[i.INVERSE_MASK_ACTIVE=3]="INVERSE_MASK_ACTIVE",i[i.RENDERING_MASK_REMOVE=4]="RENDERING_MASK_REMOVE",i[i.NONE=5]="NONE",i))(ze||{})});function bi(i,t){return t.alphaMode==="no-premultiply-alpha"&&Og[i]||i}var uo=g(()=>{ho()});function pl(){return(!fl||fl?.isContextLost())&&(fl=qt.get().createCanvas().getContext("webgl",{})),fl}var fl,hu=g(()=>{qe()});function BT(i){let t="";for(let e=0;e<i;++e)e>0&&(t+=`
else `),e<i-1&&(t+=`if(test == ${e}.0){}`);return t}function ml(i,t){if(i===0)throw new Error("Invalid value of `0` passed to `checkMaxIfStatementsInShader`");let e=t.createShader(t.FRAGMENT_SHADER);try{for(;;){let r=RT.replace(/%forloop%/gi,BT(i));if(t.shaderSource(e,r),t.compileShader(e),!t.getShaderParameter(e,t.COMPILE_STATUS))i=i/2|0;else break}}finally{t.deleteShader(e)}return i}var RT,uu=g(()=>{"use strict";RT=["precision mediump float;","void main(void){","float test = 0.1;","%forloop%","gl_FragColor = vec4(0.0);","}"].join(`
`)});function Lg(){if(Js)return Js;let i=pl();return Js=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),Js=ml(Js,i),i.getExtension("WEBGL_lose_context")?.loseContext(),Js}var Js,Ng=g(()=>{hu();uu();Js=null});var gl,Hg=g(()=>{"use strict";gl=class{constructor(){this.ids=Object.create(null),this.textures=[],this.count=0}clear(){for(let t=0;t<this.count;t++){let e=this.textures[t];this.textures[t]=null,this.ids[e.uid]=null}this.count=0}}});function Wg(){return xl>0?po[--xl]:new du}function zg(i){po[xl++]=i}var du,po,xl,fo,Vg,Yg,jg=g(()=>{Ke();lu();Le();ns();Ug();uo();Ng();Hg();du=class{constructor(){this.renderPipeId="batch",this.action="startBatch",this.start=0,this.size=0,this.textures=new gl,this.blendMode="normal",this.topology="triangle-strip",this.canBundle=!0}destroy(){this.textures=null,this.gpuBindGroup=null,this.bindGroup=null,this.batcher=null}},po=[],xl=0;Gr.register({clear:()=>{if(po.length>0)for(let i of po)i&&i.destroy();po.length=0,xl=0}});fo=0,Vg=class Xg{constructor(t){this.uid=Lt("batcher"),this.dirty=!0,this.batchIndex=0,this.batches=[],this._elements=[],t={...Xg.defaultOptions,...t},t.maxTextures||(Et("v8.8.0","maxTextures is a required option for Batcher now, please pass it in the options"),t.maxTextures=Lg());let{maxTextures:e,attributesInitialSize:r,indicesInitialSize:s}=t;this.attributeBuffer=new ai(r*4),this.indexBuffer=new Uint16Array(s),this.maxTextures=e}begin(){this.elementSize=0,this.elementStart=0,this.indexSize=0,this.attributeSize=0;for(let t=0;t<this.batchIndex;t++)zg(this.batches[t]);this.batchIndex=0,this._batchIndexStart=0,this._batchIndexSize=0,this.dirty=!0}add(t){this._elements[this.elementSize++]=t,t._indexStart=this.indexSize,t._attributeStart=this.attributeSize,t._batcher=this,this.indexSize+=t.indexSize,this.attributeSize+=t.attributeSize*this.vertexSize}checkAndUpdateTexture(t,e){let r=t._batch.textures.ids[e._source.uid];return!r&&r!==0?!1:(t._textureId=r,t.texture=e,!0)}updateElement(t){this.dirty=!0;let e=this.attributeBuffer;t.packAsQuad?this.packQuadAttributes(t,e.float32View,e.uint32View,t._attributeStart,t._textureId):this.packAttributes(t,e.float32View,e.uint32View,t._attributeStart,t._textureId)}break(t){let e=this._elements;if(!e[this.elementStart])return;let r=Wg(),s=r.textures;s.clear();let n=e[this.elementStart],o=bi(n.blendMode,n.texture._source),a=n.topology;this.attributeSize*4>this.attributeBuffer.size&&this._resizeAttributeBuffer(this.attributeSize*4),this.indexSize>this.indexBuffer.length&&this._resizeIndexBuffer(this.indexSize);let l=this.attributeBuffer.float32View,h=this.attributeBuffer.uint32View,c=this.indexBuffer,u=this._batchIndexSize,d=this._batchIndexStart,f="startBatch",p=this.maxTextures;for(let x=this.elementStart;x<this.elementSize;++x){let m=e[x];e[x]=null;let v=m.texture._source,M=bi(m.blendMode,v),P=o!==M||a!==m.topology;if(v._batchTick===fo&&!P){m._textureId=v._textureBindLocation,u+=m.indexSize,m.packAsQuad?(this.packQuadAttributes(m,l,h,m._attributeStart,m._textureId),this.packQuadIndex(c,m._indexStart,m._attributeStart/this.vertexSize)):(this.packAttributes(m,l,h,m._attributeStart,m._textureId),this.packIndex(m,c,m._indexStart,m._attributeStart/this.vertexSize)),m._batch=r;continue}v._batchTick=fo,(s.count>=p||P)&&(this._finishBatch(r,d,u-d,s,o,a,t,f),f="renderBatch",d=u,o=M,a=m.topology,r=Wg(),s=r.textures,s.clear(),++fo),m._textureId=v._textureBindLocation=s.count,s.ids[v.uid]=s.count,s.textures[s.count++]=v,m._batch=r,u+=m.indexSize,m.packAsQuad?(this.packQuadAttributes(m,l,h,m._attributeStart,m._textureId),this.packQuadIndex(c,m._indexStart,m._attributeStart/this.vertexSize)):(this.packAttributes(m,l,h,m._attributeStart,m._textureId),this.packIndex(m,c,m._indexStart,m._attributeStart/this.vertexSize))}s.count>0&&(this._finishBatch(r,d,u-d,s,o,a,t,f),d=u,++fo),this.elementStart=this.elementSize,this._batchIndexStart=d,this._batchIndexSize=u}_finishBatch(t,e,r,s,n,o,a,l){t.gpuBindGroup=null,t.bindGroup=null,t.action=l,t.batcher=this,t.textures=s,t.blendMode=n,t.topology=o,t.start=e,t.size=r,++fo,this.batches[this.batchIndex++]=t,a.add(t)}finish(t){this.break(t)}ensureAttributeBuffer(t){t*4<=this.attributeBuffer.size||this._resizeAttributeBuffer(t*4)}ensureIndexBuffer(t){t<=this.indexBuffer.length||this._resizeIndexBuffer(t)}_resizeAttributeBuffer(t){let e=Math.max(t,this.attributeBuffer.size*2),r=new ai(e);cu(this.attributeBuffer.rawBinaryData,r.rawBinaryData),this.attributeBuffer=r}_resizeIndexBuffer(t){let e=this.indexBuffer,r=Math.max(t,e.length*1.5);r+=r%2;let s=r>65535?new Uint32Array(r):new Uint16Array(r);if(s.BYTES_PER_ELEMENT!==e.BYTES_PER_ELEMENT)for(let n=0;n<e.length;n++)s[n]=e[n];else cu(e.buffer,s.buffer);this.indexBuffer=s}packQuadIndex(t,e,r){t[e]=r+0,t[e+1]=r+1,t[e+2]=r+2,t[e+3]=r+0,t[e+4]=r+2,t[e+5]=r+3}packIndex(t,e,r,s){let n=t.indices,o=t.indexSize,a=t.indexOffset,l=t.attributeOffset;for(let h=0;h<o;h++)e[r++]=s+n[h+a]-l}destroy(t={}){if(this.batches!==null){for(let e=0;e<this.batches.length;e++)zg(this.batches[e]);this.batches=null,this.geometry.destroy(!0),this.geometry=null,t.shader&&(this.shader?.destroy(),this.shader=null);for(let e=0;e<this._elements.length;e++)this._elements[e]&&(this._elements[e]._batch=null);this._elements=null,this.indexBuffer=null,this.attributeBuffer.destroy(),this.attributeBuffer=null}}};Vg.defaultOptions={maxTextures:null,attributesInitialSize:4,indicesInitialSize:6};Yg=Vg});var te,Xi=g(()=>{"use strict";te=(i=>(i[i.MAP_READ=1]="MAP_READ",i[i.MAP_WRITE=2]="MAP_WRITE",i[i.COPY_SRC=4]="COPY_SRC",i[i.COPY_DST=8]="COPY_DST",i[i.INDEX=16]="INDEX",i[i.VERTEX=32]="VERTEX",i[i.UNIFORM=64]="UNIFORM",i[i.STORAGE=128]="STORAGE",i[i.INDIRECT=256]="INDIRECT",i[i.QUERY_RESOLVE=512]="QUERY_RESOLVE",i[i.STATIC=1024]="STATIC",i))(te||{})});var je,gs=g(()=>{or();Ke();Xi();je=class extends ge{constructor(t){let{data:e,size:r}=t,{usage:s,label:n,shrinkToFit:o}=t;super(),this.uid=Lt("buffer"),this._resourceType="buffer",this._resourceId=Lt("resource"),this._touched=0,this._updateID=1,this._dataInt32=null,this.shrinkToFit=!0,this.destroyed=!1,e instanceof Array&&(e=new Float32Array(e)),this._data=e,r??(r=e?.byteLength);let a=!!e;this.descriptor={size:r,usage:s,mappedAtCreation:a,label:n},this.shrinkToFit=o??!0}get data(){return this._data}set data(t){this.setDataWithSize(t,t.length,!0)}get dataInt32(){return this._dataInt32||(this._dataInt32=new Int32Array(this.data.buffer)),this._dataInt32}get static(){return!!(this.descriptor.usage&te.STATIC)}set static(t){t?this.descriptor.usage|=te.STATIC:this.descriptor.usage&=~te.STATIC}setDataWithSize(t,e,r){if(this._updateID++,this._updateSize=e*t.BYTES_PER_ELEMENT,this._data===t){r&&this.emit("update",this);return}let s=this._data;if(this._data=t,this._dataInt32=null,!s||s.length!==t.length){!this.shrinkToFit&&s&&t.byteLength<s.byteLength?r&&this.emit("update",this):(this.descriptor.size=t.byteLength,this._resourceId=Lt("resource"),this.emit("change",this));return}r&&this.emit("update",this)}update(t){this._updateSize=t??this._updateSize,this._updateID++,this.emit("update",this)}destroy(){this.destroyed=!0,this.emit("destroy",this),this.emit("change",this),this._data=null,this.descriptor=null,this.removeAllListeners()}}});function fu(i,t){if(!(i instanceof je)){let e=t?te.INDEX:te.VERTEX;i instanceof Array&&(t?(i=new Uint32Array(i),e=te.INDEX|te.COPY_DST):(i=new Float32Array(i),e=te.VERTEX|te.COPY_DST)),i=new je({data:i,label:t?"index-mesh-buffer":"vertex-mesh-buffer",usage:e})}return i}var $g=g(()=>{gs();Xi()});function Kg(i,t,e){let r=i.getAttribute(t);if(!r)return e.minX=0,e.minY=0,e.maxX=0,e.maxY=0,e;let s=r.buffer.data,n=1/0,o=1/0,a=-1/0,l=-1/0,h=s.BYTES_PER_ELEMENT,c=(r.offset||0)/h,u=(r.stride||8)/h;for(let d=c;d<s.length;d+=u){let f=s[d],p=s[d+1];f>a&&(a=f),p>l&&(l=p),f<n&&(n=f),p<o&&(o=p)}return e.minX=n,e.minY=o,e.maxX=a,e.maxY=l,e}var qg=g(()=>{"use strict"});function IT(i){return(i instanceof je||Array.isArray(i)||i.BYTES_PER_ELEMENT)&&(i={buffer:i}),i.buffer=fu(i.buffer,!1),i}var Dr,tn=g(()=>{or();mr();Ke();gs();$g();qg();Dr=class extends ge{constructor(t={}){super(),this.uid=Lt("geometry"),this._layoutKey=0,this.instanceCount=1,this._bounds=new _e,this._boundsDirty=!0;let{attributes:e,indexBuffer:r,topology:s}=t;if(this.buffers=[],this.attributes={},e)for(let n in e)this.addAttribute(n,e[n]);this.instanceCount=t.instanceCount??1,r&&this.addIndex(r),this.topology=s||"triangle-list"}onBufferUpdate(){this._boundsDirty=!0,this.emit("update",this)}getAttribute(t){return this.attributes[t]}getIndex(){return this.indexBuffer}getBuffer(t){return this.getAttribute(t).buffer}getSize(){for(let t in this.attributes){let e=this.attributes[t];return e.buffer.data.length/(e.stride/4||e.size)}return 0}addAttribute(t,e){let r=IT(e);this.buffers.indexOf(r.buffer)===-1&&(this.buffers.push(r.buffer),r.buffer.on("update",this.onBufferUpdate,this),r.buffer.on("change",this.onBufferUpdate,this)),this.attributes[t]=r}addIndex(t){this.indexBuffer=fu(t,!0),this.buffers.push(this.indexBuffer)}get bounds(){return this._boundsDirty?(this._boundsDirty=!1,Kg(this,"aPosition",this._bounds)):this._bounds}destroy(t=!1){this.emit("destroy",this),this.removeAllListeners(),t&&this.buffers.forEach(e=>e.destroy()),this.indexBuffer?.destroy(),this.attributes=null,this.buffers=null,this.indexBuffer=null,this._bounds=null}}});var FT,GT,_l,Zg=g(()=>{gs();Xi();tn();FT=new Float32Array(1),GT=new Uint32Array(1),_l=class extends Dr{constructor(){let e=new je({data:FT,label:"attribute-batch-buffer",usage:te.VERTEX|te.COPY_DST,shrinkToFit:!1}),r=new je({data:GT,label:"index-batch-buffer",usage:te.INDEX|te.COPY_DST,shrinkToFit:!1}),s=24;super({attributes:{aPosition:{buffer:e,format:"float32x2",stride:s,offset:0},aUV:{buffer:e,format:"float32x2",stride:s,offset:8},aColor:{buffer:e,format:"unorm8x4",stride:s,offset:16},aTextureIdAndRound:{buffer:e,format:"uint16x2",stride:s,offset:20}},indexBuffer:r})}}});function en(i,t){let e=Qg[i];return e===void 0&&(pu[t]===void 0&&(pu[t]=1),Qg[i]=e=pu[t]++),e}var pu,Qg,yl=g(()=>{"use strict";pu=Object.create(null),Qg=Object.create(null)});function Jg(){if(!bl){bl="mediump";let i=pl();i&&i.getShaderPrecisionFormat&&(bl=i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision?"highp":"mediump")}return bl}var bl,tx=g(()=>{hu()});function ex(i,t,e){return t?i:e?(i=i.replace("out vec4 finalColor;",""),`

        #ifdef GL_ES // This checks if it is WebGL1
        #define in varying
        #define finalColor gl_FragColor
        #define texture texture2D
        #endif
        ${i}
        `):`

        #ifdef GL_ES // This checks if it is WebGL1
        #define in attribute
        #define out varying
        #endif
        ${i}
        `}var rx=g(()=>{"use strict"});function ix(i,t,e){let r=e?t.maxSupportedFragmentPrecision:t.maxSupportedVertexPrecision;if(i.substring(0,9)!=="precision"){let s=e?t.requestedFragmentPrecision:t.requestedVertexPrecision;return s==="highp"&&r!=="highp"&&(s="mediump"),`precision ${s} float;
${i}`}else if(r!=="highp"&&i.substring(0,15)==="precision highp")return i.replace("precision highp","precision mediump");return i}var sx=g(()=>{"use strict"});function nx(i,t){return t?`#version 300 es
${i}`:i}var ox=g(()=>{"use strict"});function ax(i,{name:t="pixi-program"},e=!0){t=t.replace(/\s+/g,"-"),t+=e?"-fragment":"-vertex";let r=e?DT:UT;return r[t]?(r[t]++,t+=`-${r[t]}`):r[t]=1,i.indexOf("#define SHADER_NAME")!==-1?i:`${`#define SHADER_NAME ${t}`}
${i}`}var DT,UT,lx=g(()=>{"use strict";DT={},UT={}});function cx(i,t){return t?i.replace("#version 300 es",""):i}var hx=g(()=>{"use strict"});var mu,mo,ux,br,Yi=g(()=>{yl();tx();rx();sx();ox();lx();hx();mu={stripVersion:cx,ensurePrecision:ix,addProgramDefines:ex,setProgramName:ax,insertVersion:nx},mo=Object.create(null),ux=class gu{constructor(t){t={...gu.defaultOptions,...t};let e=t.fragment.indexOf("#version 300 es")!==-1,r={stripVersion:e,ensurePrecision:{requestedFragmentPrecision:t.preferredFragmentPrecision,requestedVertexPrecision:t.preferredVertexPrecision,maxSupportedVertexPrecision:"highp",maxSupportedFragmentPrecision:Jg()},setProgramName:{name:t.name},addProgramDefines:e,insertVersion:e},s=t.fragment,n=t.vertex;Object.keys(mu).forEach(o=>{let a=r[o];s=mu[o](s,a,!0),n=mu[o](n,a,!1)}),this.fragment=s,this.vertex=n,this.transformFeedbackVaryings=t.transformFeedbackVaryings,this._key=en(`${this.vertex}:${this.fragment}`,"gl-program")}destroy(){this.fragment=null,this.vertex=null,this._attributeData=null,this._uniformData=null,this._uniformBlockData=null,this.transformFeedbackVaryings=null,mo[this._cacheKey]=null}static from(t){let e=`${t.vertex}:${t.fragment}`;return mo[e]||(mo[e]=new gu(t),mo[e]._cacheKey=e),mo[e]}};ux.defaultOptions={preferredVertexPrecision:"highp",preferredFragmentPrecision:"mediump"};br=ux});function vr(i){return dx[i]??dx.float32}var dx,xs=g(()=>{"use strict";dx={uint8x2:{size:2,stride:2,normalised:!1},uint8x4:{size:4,stride:4,normalised:!1},sint8x2:{size:2,stride:2,normalised:!1},sint8x4:{size:4,stride:4,normalised:!1},unorm8x2:{size:2,stride:2,normalised:!0},unorm8x4:{size:4,stride:4,normalised:!0},snorm8x2:{size:2,stride:2,normalised:!0},snorm8x4:{size:4,stride:4,normalised:!0},uint16x2:{size:2,stride:4,normalised:!1},uint16x4:{size:4,stride:8,normalised:!1},sint16x2:{size:2,stride:4,normalised:!1},sint16x4:{size:4,stride:8,normalised:!1},unorm16x2:{size:2,stride:4,normalised:!0},unorm16x4:{size:4,stride:8,normalised:!0},snorm16x2:{size:2,stride:4,normalised:!0},snorm16x4:{size:4,stride:8,normalised:!0},float16x2:{size:2,stride:4,normalised:!1},float16x4:{size:4,stride:8,normalised:!1},float32:{size:1,stride:4,normalised:!1},float32x2:{size:2,stride:8,normalised:!1},float32x3:{size:3,stride:12,normalised:!1},float32x4:{size:4,stride:16,normalised:!1},uint32:{size:1,stride:4,normalised:!1},uint32x2:{size:2,stride:8,normalised:!1},uint32x3:{size:3,stride:12,normalised:!1},uint32x4:{size:4,stride:16,normalised:!1},sint32:{size:1,stride:4,normalised:!1},sint32x2:{size:2,stride:8,normalised:!1},sint32x3:{size:3,stride:12,normalised:!1},sint32x4:{size:4,stride:16,normalised:!1}}});function fx({source:i,entryPoint:t}){let e={},r=i.indexOf(`fn ${t}`);if(r!==-1){let s=i.indexOf("->",r);if(s!==-1){let n=i.substring(r,s),o=/@location\((\d+)\)\s+([a-zA-Z0-9_]+)\s*:\s*([a-zA-Z0-9_<>]+)(?:,|\s|$)/g,a;for(;(a=o.exec(n))!==null;){let l=OT[a[3]]??"float32";e[a[2]]={location:parseInt(a[1],10),format:l,stride:vr(l).stride,offset:0,instance:!1,start:0}}}}return e}var OT,px=g(()=>{xs();OT={f32:"float32","vec2<f32>":"float32x2","vec3<f32>":"float32x3","vec4<f32>":"float32x4",vec2f:"float32x2",vec3f:"float32x3",vec4f:"float32x4",i32:"sint32","vec2<i32>":"sint32x2","vec3<i32>":"sint32x3","vec4<i32>":"sint32x4",u32:"uint32","vec2<u32>":"uint32x2","vec3<u32>":"uint32x3","vec4<u32>":"uint32x4",bool:"uint32","vec2<bool>":"uint32x2","vec3<bool>":"uint32x3","vec4<bool>":"uint32x4"}});function vl(i){let t=/(^|[^/])@(group|binding)\(\d+\)[^;]+;/g,e=/@group\((\d+)\)/,r=/@binding\((\d+)\)/,s=/var(<[^>]+>)? (\w+)/,n=/:\s*(\w+)/,o=/struct\s+(\w+)\s*{([^}]+)}/g,a=/(\w+)\s*:\s*([\w\<\>]+)/g,l=/struct\s+(\w+)/,h=i.match(t)?.map(u=>({group:parseInt(u.match(e)[1],10),binding:parseInt(u.match(r)[1],10),name:u.match(s)[2],isUniform:u.match(s)[1]==="<uniform>",type:u.match(n)[1]}));if(!h)return{groups:[],structs:[]};let c=i.match(o)?.map(u=>{let d=u.match(l)[1],f=u.match(a).reduce((p,x)=>{let[m,_]=x.split(":");return p[m.trim()]=_.trim(),p},{});return f?{name:d,members:f}:null}).filter(({name:u})=>h.some(d=>d.type===u))??[];return{groups:h,structs:c}}var mx=g(()=>{"use strict"});var rn,gx=g(()=>{"use strict";rn=(i=>(i[i.VERTEX=1]="VERTEX",i[i.FRAGMENT=2]="FRAGMENT",i[i.COMPUTE=4]="COMPUTE",i))(rn||{})});function xx({groups:i}){let t=[];for(let e=0;e<i.length;e++){let r=i[e];t[r.group]||(t[r.group]=[]),r.isUniform?t[r.group].push({binding:r.binding,visibility:rn.VERTEX|rn.FRAGMENT,buffer:{type:"uniform"}}):r.type==="sampler"?t[r.group].push({binding:r.binding,visibility:rn.FRAGMENT,sampler:{type:"filtering"}}):r.type==="texture_2d"&&t[r.group].push({binding:r.binding,visibility:rn.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d",multisampled:!1}})}return t}var _x=g(()=>{gx()});function yx({groups:i}){let t=[];for(let e=0;e<i.length;e++){let r=i[e];t[r.group]||(t[r.group]={}),t[r.group][r.name]=r.binding}return t}var bx=g(()=>{"use strict"});function vx(i,t){let e=new Set,r=new Set,s=[...i.structs,...t.structs].filter(o=>e.has(o.name)?!1:(e.add(o.name),!0)),n=[...i.groups,...t.groups].filter(o=>{let a=`${o.name}-${o.binding}`;return r.has(a)?!1:(r.add(a),!0)});return{structs:s,groups:n}}var Tx=g(()=>{"use strict"});var go,Tr,_s=g(()=>{yl();px();mx();_x();bx();Tx();go=Object.create(null),Tr=class i{constructor(t){this._layoutKey=0,this._attributeLocationsKey=0;let{fragment:e,vertex:r,layout:s,gpuLayout:n,name:o}=t;if(this.name=o,this.fragment=e,this.vertex=r,e.source===r.source){let a=vl(e.source);this.structsAndGroups=a}else{let a=vl(r.source),l=vl(e.source);this.structsAndGroups=vx(a,l)}this.layout=s??yx(this.structsAndGroups),this.gpuLayout=n??xx(this.structsAndGroups),this.autoAssignGlobalUniforms=this.layout[0]?.globalUniforms!==void 0,this.autoAssignLocalUniforms=this.layout[1]?.localUniforms!==void 0,this._generateProgramKey()}_generateProgramKey(){let{vertex:t,fragment:e}=this,r=t.source+e.source+t.entryPoint+e.entryPoint;this._layoutKey=en(r,"program")}get attributeData(){return this._attributeData??(this._attributeData=fx(this.vertex)),this._attributeData}destroy(){this.gpuLayout=null,this.layout=null,this.structsAndGroups=null,this.fragment=null,this.vertex=null,go[this._cacheKey]=null}static from(t){let e=`${t.vertex.source}:${t.fragment.source}:${t.fragment.entryPoint}:${t.vertex.entryPoint}`;return go[e]||(go[e]=new i(t),go[e]._cacheKey=e),go[e]}}});function xu(i,t,e){if(i)for(let r in i){let s=r.toLocaleLowerCase(),n=t[s];if(n){let o=i[r];r==="header"&&(o=o.replace(/@in\s+[^;]+;\s*/g,"").replace(/@out\s+[^;]+;\s*/g,"")),e&&n.push(`//----${e}----//`),n.push(o)}else Pt(`${r} placement hook does not exist in shader`)}}var Sx=g(()=>{Ge()});function _u(i){let t={};return(i.match(LT)?.map(r=>r.replace(/[{()}]/g,""))??[]).forEach(r=>{t[r]=[]}),t}var LT,wx=g(()=>{"use strict";LT=/\{\{(.*?)\}\}/g});function Mx(i,t){let e,r=/@in\s+([^;]+);/g;for(;(e=r.exec(i))!==null;)t.push(e[1])}function yu(i,t,e=!1){let r=[];Mx(t,r),i.forEach(a=>{a.header&&Mx(a.header,r)});let s=r;e&&s.sort();let n=s.map((a,l)=>`       @location(${l}) ${a},`).join(`
`),o=t.replace(/@in\s+[^;]+;\s*/g,"");return o=o.replace("{{in}}",`
${n}
`),o}var Ex=g(()=>{"use strict"});function Px(i,t){let e,r=/@out\s+([^;]+);/g;for(;(e=r.exec(i))!==null;)t.push(e[1])}function NT(i){let e=/\b(\w+)\s*:/g.exec(i);return e?e[1]:""}function HT(i){let t=/@.*?\s+/g;return i.replace(t,"")}function Cx(i,t){let e=[];Px(t,e),i.forEach(l=>{l.header&&Px(l.header,e)});let r=0,s=e.sort().map(l=>l.indexOf("builtin")>-1?l:`@location(${r++}) ${l}`).join(`,
`),n=e.sort().map(l=>`       var ${HT(l)};`).join(`
`),o=`return VSOutput(
            ${e.sort().map(l=>` ${NT(l)}`).join(`,
`)});`,a=t.replace(/@out\s+[^;]+;\s*/g,"");return a=a.replace("{{struct}}",`
${s}
`),a=a.replace("{{start}}",`
${n}
`),a=a.replace("{{return}}",`
${o}
`),a}var Ax=g(()=>{"use strict"});function bu(i,t){let e=i;for(let r in t){let s=t[r];s.join(`
`).length?e=e.replace(`{{${r}}}`,`//-----${r} START-----//
${s.join(`
`)}
//----${r} FINISH----//`):e=e.replace(`{{${r}}}`,"")}return e}var kx=g(()=>{"use strict"});function Rx({template:i,bits:t}){let e=Ix(i,t);if(ji[e])return ji[e];let{vertex:r,fragment:s}=zT(i,t);return ji[e]=Fx(r,s,t),ji[e]}function Bx({template:i,bits:t}){let e=Ix(i,t);return ji[e]||(ji[e]=Fx(i.vertex,i.fragment,t)),ji[e]}function zT(i,t){let e=t.map(o=>o.vertex).filter(o=>!!o),r=t.map(o=>o.fragment).filter(o=>!!o),s=yu(e,i.vertex,!0);s=Cx(e,s);let n=yu(r,i.fragment,!0);return{vertex:s,fragment:n}}function Ix(i,t){return t.map(e=>(vu.has(e)||vu.set(e,WT++),vu.get(e))).sort((e,r)=>e-r).join("-")+i.vertex+i.fragment}function Fx(i,t,e){let r=_u(i),s=_u(t);return e.forEach(n=>{xu(n.vertex,r,n.name),xu(n.fragment,s,n.name)}),{vertex:bu(i,r),fragment:bu(t,s)}}var ji,vu,WT,Gx=g(()=>{Sx();wx();Ex();Ax();kx();ji=Object.create(null),vu=new Map,WT=0});var Dx,Ux,Ox,Lx,Nx=g(()=>{"use strict";Dx=`
    @in aPosition: vec2<f32>;
    @in aUV: vec2<f32>;

    @out @builtin(position) vPosition: vec4<f32>;
    @out vUV : vec2<f32>;
    @out vColor : vec4<f32>;

    {{header}}

    struct VSOutput {
        {{struct}}
    };

    @vertex
    fn main( {{in}} ) -> VSOutput {

        var worldTransformMatrix = globalUniforms.uWorldTransformMatrix;
        var modelMatrix = mat3x3<f32>(
            1.0, 0.0, 0.0,
            0.0, 1.0, 0.0,
            0.0, 0.0, 1.0
          );
        var position = aPosition;
        var uv = aUV;

        {{start}}

        vColor = vec4<f32>(1., 1., 1., 1.);

        {{main}}

        vUV = uv;

        var modelViewProjectionMatrix = globalUniforms.uProjectionMatrix * worldTransformMatrix * modelMatrix;

        vPosition =  vec4<f32>((modelViewProjectionMatrix *  vec3<f32>(position, 1.0)).xy, 0.0, 1.0);

        vColor *= globalUniforms.uWorldColorAlpha;

        {{end}}

        {{return}}
    };
`,Ux=`
    @in vUV : vec2<f32>;
    @in vColor : vec4<f32>;

    {{header}}

    @fragment
    fn main(
        {{in}}
      ) -> @location(0) vec4<f32> {

        {{start}}

        var outColor:vec4<f32>;

        {{main}}

        var finalColor:vec4<f32> = outColor * vColor;

        {{end}}

        return finalColor;
      };
`,Ox=`
    in vec2 aPosition;
    in vec2 aUV;

    out vec4 vColor;
    out vec2 vUV;

    {{header}}

    void main(void){

        mat3 worldTransformMatrix = uWorldTransformMatrix;
        mat3 modelMatrix = mat3(
            1.0, 0.0, 0.0,
            0.0, 1.0, 0.0,
            0.0, 0.0, 1.0
          );
        vec2 position = aPosition;
        vec2 uv = aUV;

        {{start}}

        vColor = vec4(1.);

        {{main}}

        vUV = uv;

        mat3 modelViewProjectionMatrix = uProjectionMatrix * worldTransformMatrix * modelMatrix;

        gl_Position = vec4((modelViewProjectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);

        vColor *= uWorldColorAlpha;

        {{end}}
    }
`,Lx=`

    in vec4 vColor;
    in vec2 vUV;

    out vec4 finalColor;

    {{header}}

    void main(void) {

        {{start}}

        vec4 outColor;

        {{main}}

        finalColor = outColor * vColor;

        {{end}}
    }
`});var Hx,Wx,zx=g(()=>{"use strict";Hx={name:"global-uniforms-bit",vertex:{header:`
        struct GlobalUniforms {
            uProjectionMatrix:mat3x3<f32>,
            uWorldTransformMatrix:mat3x3<f32>,
            uWorldColorAlpha: vec4<f32>,
            uResolution: vec2<f32>,
        }

        @group(0) @binding(0) var<uniform> globalUniforms : GlobalUniforms;
        `}},Wx={name:"global-uniforms-bit",vertex:{header:`
          uniform mat3 uProjectionMatrix;
          uniform mat3 uWorldTransformMatrix;
          uniform vec4 uWorldColorAlpha;
          uniform vec2 uResolution;
        `}}});function sn({bits:i,name:t}){let e=Rx({template:{fragment:Ux,vertex:Dx},bits:[Hx,...i]});return Tr.from({name:t,vertex:{source:e.vertex,entryPoint:"main"},fragment:{source:e.fragment,entryPoint:"main"}})}function li({bits:i,name:t}){return new br({name:t,...Bx({template:{vertex:Ox,fragment:Lx},bits:[Wx,...i]})})}var nn=g(()=>{Yi();_s();Gx();Nx();zx()});var Tl,on,Sl=g(()=>{"use strict";Tl={name:"color-bit",vertex:{header:`
            @in aColor: vec4<f32>;
        `,main:`
            vColor *= vec4<f32>(aColor.rgb * aColor.a, aColor.a);
        `}},on={name:"color-bit",vertex:{header:`
            in vec4 aColor;
        `,main:`
            vColor *= vec4(aColor.rgb * aColor.a, aColor.a);
        `}}});function VT(i){let t=[];if(i===1)t.push("@group(1) @binding(0) var textureSource1: texture_2d<f32>;"),t.push("@group(1) @binding(1) var textureSampler1: sampler;");else{let e=0;for(let r=0;r<i;r++)t.push(`@group(1) @binding(${e++}) var textureSource${r+1}: texture_2d<f32>;`),t.push(`@group(1) @binding(${e++}) var textureSampler${r+1}: sampler;`)}return t.join(`
`)}function XT(i){let t=[];if(i===1)t.push("outColor = textureSampleGrad(textureSource1, textureSampler1, vUV, uvDx, uvDy);");else{t.push("switch vTextureId {");for(let e=0;e<i;e++)e===i-1?t.push("  default:{"):t.push(`  case ${e}:{`),t.push(`      outColor = textureSampleGrad(textureSource${e+1}, textureSampler${e+1}, vUV, uvDx, uvDy);`),t.push("      break;}");t.push("}")}return t.join(`
`)}function wl(i){return Tu[i]||(Tu[i]={name:"texture-batch-bit",vertex:{header:`
                @in aTextureIdAndRound: vec2<u32>;
                @out @interpolate(flat) vTextureId : u32;
            `,main:`
                vTextureId = aTextureIdAndRound.y;
            `,end:`
                if(aTextureIdAndRound.x == 1)
                {
                    vPosition = vec4<f32>(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
                }
            `},fragment:{header:`
                @in @interpolate(flat) vTextureId: u32;

                ${VT(i)}
            `,main:`
                var uvDx = dpdx(vUV);
                var uvDy = dpdy(vUV);

                ${XT(i)}
            `}}),Tu[i]}function YT(i){let t=[];for(let e=0;e<i;e++)e>0&&t.push("else"),e<i-1&&t.push(`if(vTextureId < ${e}.5)`),t.push("{"),t.push(`	outColor = texture(uTextures[${e}], vUV);`),t.push("}");return t.join(`
`)}function an(i){return Su[i]||(Su[i]={name:"texture-batch-bit",vertex:{header:`
                in vec2 aTextureIdAndRound;
                out float vTextureId;

            `,main:`
                vTextureId = aTextureIdAndRound.y;
            `,end:`
                if(aTextureIdAndRound.x == 1.)
                {
                    gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
                }
            `},fragment:{header:`
                in float vTextureId;

                uniform sampler2D uTextures[${i}];

            `,main:`

                ${YT(i)}
            `}}),Su[i]}var Tu,Su,Ml=g(()=>{"use strict";Tu={};Su={}});var ln,ci,cn=g(()=>{"use strict";ln={name:"round-pixels-bit",vertex:{header:`
            fn roundPixels(position: vec2<f32>, targetSize: vec2<f32>) -> vec2<f32>
            {
                return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
            }
        `}},ci={name:"round-pixels-bit",vertex:{header:`
            vec2 roundPixels(vec2 position, vec2 targetSize)
            {
                return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
            }
        `}}});var wu,Vx,Xx=g(()=>{"use strict";wu=["f32","i32","vec2<f32>","vec3<f32>","vec4<f32>","mat2x2<f32>","mat3x3<f32>","mat4x4<f32>","mat3x2<f32>","mat4x2<f32>","mat2x3<f32>","mat4x3<f32>","mat2x4<f32>","mat3x4<f32>","vec2<i32>","vec3<i32>","vec4<i32>"],Vx=wu.reduce((i,t)=>(i[t]=!0,i),{})});function Yx(i,t){switch(i){case"f32":return 0;case"vec2<f32>":return new Float32Array(2*t);case"vec3<f32>":return new Float32Array(3*t);case"vec4<f32>":return new Float32Array(4*t);case"mat2x2<f32>":return new Float32Array([1,0,0,1]);case"mat3x3<f32>":return new Float32Array([1,0,0,0,1,0,0,0,1]);case"mat4x4<f32>":return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}return null}var jx=g(()=>{"use strict"});var $x,Re,Rr=g(()=>{Ke();yl();Xx();jx();$x=class Kx{constructor(t,e){this._touched=0,this.uid=Lt("uniform"),this._resourceType="uniformGroup",this._resourceId=Lt("resource"),this.isUniformGroup=!0,this._dirtyId=0,this.destroyed=!1,e={...Kx.defaultOptions,...e},this.uniformStructures=t;let r={};for(let s in t){let n=t[s];if(n.name=s,n.size=n.size??1,!Vx[n.type]){let o=n.type.match(/^array<(\w+(?:<\w+>)?),\s*(\d+)>$/);if(o){let[,a,l]=o;throw new Error(`Uniform type ${n.type} is not supported. Use type: '${a}', size: ${l} instead.`)}throw new Error(`Uniform type ${n.type} is not supported. Supported uniform types are: ${wu.join(", ")}`)}n.value??(n.value=Yx(n.type,n.size)),r[s]=n.value}this.uniforms=r,this._dirtyId=1,this.ubo=e.ubo,this.isStatic=e.isStatic,this._signature=en(Object.keys(r).map(s=>`${s}-${t[s].type}`).join("-"),"uniform-group")}update(){this._dirtyId++}};$x.defaultOptions={ubo:!1,isStatic:!1};Re=$x});function hn(i){let t=qx[i];if(t)return t;let e=new Int32Array(i);for(let r=0;r<i;r++)e[r]=r;return t=qx[i]=new Re({uTextures:{value:e,type:"i32",size:i}},{isStatic:!0}),t}var qx,El=g(()=>{Rr();qx={}});var ir,vi=g(()=>{"use strict";ir=(i=>(i[i.WEBGL=1]="WEBGL",i[i.WEBGPU=2]="WEBGPU",i[i.BOTH=3]="BOTH",i))(ir||{})});var sr,Ti=g(()=>{or();Ke();Yi();Qs();_s();vi();Rr();sr=class i extends ge{constructor(t){super(),this.uid=Lt("shader"),this._uniformBindMap=Object.create(null),this._ownedBindGroups=[],this._destroyed=!1;let{gpuProgram:e,glProgram:r,groups:s,resources:n,compatibleRenderers:o,groupMap:a}=t;this.gpuProgram=e,this.glProgram=r,o===void 0&&(o=0,e&&(o|=ir.WEBGPU),r&&(o|=ir.WEBGL)),this.compatibleRenderers=o;let l={};if(!n&&!s&&(n={}),n&&s)throw new Error("[Shader] Cannot have both resources and groups");if(!e&&s&&!a)throw new Error("[Shader] No group map or WebGPU shader provided - consider using resources instead.");if(!e&&s&&a)for(let h in a)for(let c in a[h]){let u=a[h][c];l[u]={group:h,binding:c,name:u}}else if(e&&s&&!a){let h=e.structsAndGroups.groups;a={},h.forEach(c=>{a[c.group]=a[c.group]||{},a[c.group][c.binding]=c.name,l[c.name]=c})}else if(n){s={},a={},e&&e.structsAndGroups.groups.forEach(u=>{a[u.group]=a[u.group]||{},a[u.group][u.binding]=u.name,l[u.name]=u});let h=0;for(let c in n)l[c]||(s[99]||(s[99]=new yr,this._ownedBindGroups.push(s[99])),l[c]={group:99,binding:h,name:c},a[99]=a[99]||{},a[99][h]=c,h++);for(let c in n){let u=c,d=n[c];!d.source&&!d._resourceType&&(d=new Re(d));let f=l[u];f&&(s[f.group]||(s[f.group]=new yr,this._ownedBindGroups.push(s[f.group])),s[f.group].setResource(d,f.binding))}}this.groups=s,this._uniformBindMap=a,this.resources=this._buildResourceAccessor(s,l)}addResource(t,e,r){var s,n;(s=this._uniformBindMap)[e]||(s[e]={}),(n=this._uniformBindMap[e])[r]||(n[r]=t),this.groups[e]||(this.groups[e]=new yr,this._ownedBindGroups.push(this.groups[e]))}_buildResourceAccessor(t,e){let r={};for(let s in e){let n=e[s];Object.defineProperty(r,n.name,{get(){return t[n.group].getResource(n.binding)},set(o){t[n.group].setResource(o,n.binding)}})}return r}destroy(t=!1){this._destroyed||(this._destroyed=!0,this.emit("destroy",this),t&&(this.gpuProgram?.destroy(),this.glProgram?.destroy()),this.gpuProgram=null,this.glProgram=null,this.removeAllListeners(),this._uniformBindMap=null,this._ownedBindGroups.forEach(e=>{e.destroy()}),this._ownedBindGroups=null,this.resources=null,this.groups=null)}static from(t){let{gpu:e,gl:r,...s}=t,n,o;return e&&(n=Tr.from(e)),r&&(o=br.from(r)),new i({gpuProgram:n,glProgram:o,...s})}}});var xo,Zx=g(()=>{nn();Sl();Ml();cn();El();Ti();xo=class extends sr{constructor(t){let e=li({name:"batch",bits:[on,an(t),ci]}),r=sn({name:"batch",bits:[Tl,wl(t),ln]});super({glProgram:e,gpuProgram:r,resources:{batchSamplers:hn(t)}}),this.maxTextures=t}}});var _o,Qx,yo,Mu=g(()=>{et();jg();Zg();Zx();_o=null,Qx=class Jx extends Yg{constructor(t){super(t),this.geometry=new _l,this.name=Jx.extension.name,this.vertexSize=6,_o??(_o=new xo(t.maxTextures)),this.shader=_o}packAttributes(t,e,r,s,n){let o=n<<16|t.roundPixels&65535,a=t.transform,l=a.a,h=a.b,c=a.c,u=a.d,d=a.tx,f=a.ty,{positions:p,uvs:x}=t,m=t.color,_=t.attributeOffset,v=_+t.attributeSize;for(let M=_;M<v;M++){let P=M*2,z=p[P],k=p[P+1];e[s++]=l*z+c*k+d,e[s++]=u*k+h*z+f,e[s++]=x[P],e[s++]=x[P+1],r[s++]=m,r[s++]=o}}packQuadAttributes(t,e,r,s,n){let o=t.texture,a=t.transform,l=a.a,h=a.b,c=a.c,u=a.d,d=a.tx,f=a.ty,p=t.bounds,x=p.maxX,m=p.minX,_=p.maxY,v=p.minY,M=o.uvs,P=t.color,z=n<<16|t.roundPixels&65535;e[s+0]=l*m+c*v+d,e[s+1]=u*v+h*m+f,e[s+2]=M.x0,e[s+3]=M.y0,r[s+4]=P,r[s+5]=z,e[s+6]=l*x+c*v+d,e[s+7]=u*v+h*x+f,e[s+8]=M.x1,e[s+9]=M.y1,r[s+10]=P,r[s+11]=z,e[s+12]=l*x+c*_+d,e[s+13]=u*_+h*x+f,e[s+14]=M.x2,e[s+15]=M.y2,r[s+16]=P,r[s+17]=z,e[s+18]=l*m+c*_+d,e[s+19]=u*_+h*m+f,e[s+20]=M.x3,e[s+21]=M.y3,r[s+22]=P,r[s+23]=z}_updateMaxTextures(t){this.shader.maxTextures!==t&&(_o=new xo(t),this.shader=_o)}destroy(){this.shader=null,super.destroy()}};Qx.extension={type:[E.Batcher],name:"default"};yo=Qx});function t_(i,t,e,r,s,n,o,a=null){let l=0;e*=t,s*=n;let h=a.a,c=a.b,u=a.c,d=a.d,f=a.tx,p=a.ty;for(;l<o;){let x=i[e],m=i[e+1];r[s]=h*x+u*m+f,r[s+1]=c*x+d*m+p,s+=n,e+=t,l++}}function e_(i,t,e,r){let s=0;for(t*=e;s<r;)i[t]=0,i[t+1]=0,t+=e,s++}var r_=g(()=>{"use strict"});function Eu(i,t,e,r,s){let n=t.a,o=t.b,a=t.c,l=t.d,h=t.tx,c=t.ty;e||(e=0),r||(r=2),s||(s=i.length/r-e);let u=e*r;for(let d=0;d<s;d++){let f=i[u],p=i[u+1];i[u]=n*f+a*p+h,i[u+1]=o*f+l*p+c,u+=r}}var i_=g(()=>{"use strict"});var jT,ys,Pu=g(()=>{ne();vh();jT=new it,ys=class{constructor(){this.packAsQuad=!1,this.batcherName="default",this.topology="triangle-list",this.applyTransform=!0,this.roundPixels=0,this._batcher=null,this._batch=null}get uvs(){return this.geometryData.uvs}get positions(){return this.geometryData.vertices}get indices(){return this.geometryData.indices}get blendMode(){return this.renderable&&this.applyTransform?this.renderable.groupBlendMode:"normal"}get color(){let t=this.baseColor,e=t>>16|t&65280|(t&255)<<16,r=this.renderable;return r?$a(e,r.groupColor)+(this.alpha*r.groupAlpha*255<<24):e+(this.alpha*255<<24)}get transform(){return this.renderable?.groupTransform||jT}copyTo(t){t.indexOffset=this.indexOffset,t.indexSize=this.indexSize,t.attributeOffset=this.attributeOffset,t.attributeSize=this.attributeSize,t.baseColor=this.baseColor,t.alpha=this.alpha,t.texture=this.texture,t.geometryData=this.geometryData,t.topology=this.topology}reset(){this.applyTransform=!0,this.renderable=null,this.topology="triangle-list"}destroy(){this.renderable=null,this.texture=null,this.geometryData=null,this._batcher=null,this._batch=null}}});var un,s_,n_,o_=g(()=>{et();un={extension:{type:E.ShapeBuilder,name:"circle"},build(i,t){let e,r,s,n,o,a;if(i.type==="circle"){let P=i;if(o=a=P.radius,o<=0)return!1;e=P.x,r=P.y,s=n=0}else if(i.type==="ellipse"){let P=i;if(o=P.halfWidth,a=P.halfHeight,o<=0||a<=0)return!1;e=P.x,r=P.y,s=n=0}else{let P=i,z=P.width/2,k=P.height/2;e=P.x+z,r=P.y+k,o=a=Math.max(0,Math.min(P.radius,Math.min(z,k))),s=z-o,n=k-a}if(s<0||n<0)return!1;let l=Math.ceil(2.3*Math.sqrt(o+a)),h=l*8+(s?4:0)+(n?4:0);if(h===0)return!1;if(l===0)return t[0]=t[6]=e+s,t[1]=t[3]=r+n,t[2]=t[4]=e-s,t[5]=t[7]=r-n,!0;let c=0,u=l*4+(s?2:0)+2,d=u,f=h,p=s+o,x=n,m=e+p,_=e-p,v=r+x;if(t[c++]=m,t[c++]=v,t[--u]=v,t[--u]=_,n){let P=r-x;t[d++]=_,t[d++]=P,t[--f]=P,t[--f]=m}for(let P=1;P<l;P++){let z=Math.PI/2*(P/l),k=s+Math.cos(z)*o,R=n+Math.sin(z)*a,mt=e+k,V=e-k,N=r+R,j=r-R;t[c++]=mt,t[c++]=N,t[--u]=N,t[--u]=V,t[d++]=V,t[d++]=j,t[--f]=j,t[--f]=mt}p=s,x=n+a,m=e+p,_=e-p,v=r+x;let M=r-x;return t[c++]=m,t[c++]=v,t[--f]=M,t[--f]=m,s&&(t[c++]=_,t[c++]=v,t[--f]=M,t[--f]=_),!0},triangulate(i,t,e,r,s,n){if(i.length===0)return;let o=0,a=0;for(let c=0;c<i.length;c+=2)o+=i[c],a+=i[c+1];o/=i.length/2,a/=i.length/2;let l=r;t[l*e]=o,t[l*e+1]=a;let h=l++;for(let c=0;c<i.length;c+=2)t[l*e]=i[c],t[l*e+1]=i[c+1],c>0&&(s[n++]=l,s[n++]=h,s[n++]=l-1),l++;s[n++]=h+1,s[n++]=h,s[n++]=l-1}},s_={...un,extension:{...un.extension,name:"ellipse"}},n_={...un,extension:{...un.extension,name:"roundedRectangle"}}});function a_(i){let t=i.length;if(t<6)return 1;let e=0;for(let r=0,s=i[t-2],n=i[t-1];r<t;r+=2){let o=i[r],a=i[r+1];e+=(o-s)*(a+n),s=o,n=a}return e<0?-1:1}var l_=g(()=>{"use strict"});function c_(i,t,e,r,s,n,o,a){let l=i-e*s,h=t-r*s,c=i+e*n,u=t+r*n,d,f;o?(d=r,f=-e):(d=-r,f=e);let p=l+d,x=h+f,m=c+d,_=u+f;return a.push(p,x),a.push(m,_),2}function bs(i,t,e,r,s,n,o,a){let l=e-i,h=r-t,c=Math.atan2(l,h),u=Math.atan2(s-i,n-t);a&&c<u?c+=Math.PI*2:!a&&c>u&&(u+=Math.PI*2);let d=c,f=u-c,p=Math.abs(f),x=Math.sqrt(l*l+h*h),m=(15*p*Math.sqrt(x)/Math.PI>>0)+1,_=f/m;if(d+=_,a){o.push(i,t),o.push(e,r);for(let v=1,M=d;v<m;v++,M+=_)o.push(i,t),o.push(i+Math.sin(M)*x,t+Math.cos(M)*x);o.push(i,t),o.push(s,n)}else{o.push(e,r),o.push(i,t);for(let v=1,M=d;v<m;v++,M+=_)o.push(i+Math.sin(M)*x,t+Math.cos(M)*x),o.push(i,t);o.push(s,n),o.push(i,t)}return m*2}function h_(i,t,e,r,s,n){let o=1e-4;if(i.length===0)return;let a=t,l=a.alignment;if(t.alignment!==.5){let w=a_(i);e&&(w*=-1),l=(l-.5)*w+.5}let h=new ie(i[0],i[1]),c=new ie(i[i.length-2],i[i.length-1]),u=r,d=Math.abs(h.x-c.x)<o&&Math.abs(h.y-c.y)<o;if(u){i=i.slice(),d&&(i.pop(),i.pop(),c.set(i[i.length-2],i[i.length-1]));let w=(h.x+c.x)*.5,ct=(c.y+h.y)*.5;i.unshift(w,ct),i.push(w,ct)}let f=s,p=i.length/2,x=i.length,m=f.length/2,_=a.width/2,v=_*_,M=a.miterLimit*a.miterLimit,P=i[0],z=i[1],k=i[2],R=i[3],mt=0,V=0,N=-(z-R),j=P-k,nt=0,ht=0,$=Math.sqrt(N*N+j*j);N/=$,j/=$,N*=_,j*=_;let xt=l,Y=(1-xt)*2,ut=xt*2;u||(a.cap==="round"?x+=bs(P-N*(Y-ut)*.5,z-j*(Y-ut)*.5,P-N*Y,z-j*Y,P+N*ut,z+j*ut,f,!0)+2:a.cap==="square"&&(x+=c_(P,z,N,j,Y,ut,!0,f))),f.push(P-N*Y,z-j*Y),f.push(P+N*ut,z+j*ut);for(let w=1;w<p-1;++w){P=i[(w-1)*2],z=i[(w-1)*2+1],k=i[w*2],R=i[w*2+1],mt=i[(w+1)*2],V=i[(w+1)*2+1],N=-(z-R),j=P-k,$=Math.sqrt(N*N+j*j),N/=$,j/=$,N*=_,j*=_,nt=-(R-V),ht=k-mt,$=Math.sqrt(nt*nt+ht*ht),nt/=$,ht/=$,nt*=_,ht*=_;let ct=k-P,Ut=z-R,Bt=k-mt,ce=V-R,It=ct*Bt+Ut*ce,At=Ut*Bt-ce*ct,Gt=At<0;if(Math.abs(At)<.001*Math.abs(It)){f.push(k-N*Y,R-j*Y),f.push(k+N*ut,R+j*ut),It>=0&&(a.join==="round"?x+=bs(k,R,k-N*Y,R-j*Y,k-nt*Y,R-ht*Y,f,!1)+4:x+=2,f.push(k-nt*ut,R-ht*ut),f.push(k+nt*Y,R+ht*Y));continue}let ye=(-N+P)*(-j+R)-(-N+k)*(-j+z),st=(-nt+mt)*(-ht+R)-(-nt+k)*(-ht+V),ft=(ct*st-Bt*ye)/At,Q=(ce*ye-Ut*st)/At,wt=(ft-k)*(ft-k)+(Q-R)*(Q-R),_t=k+(ft-k)*Y,vt=R+(Q-R)*Y,Tt=k-(ft-k)*ut,Ot=R-(Q-R)*ut,se=Math.min(ct*ct+Ut*Ut,Bt*Bt+ce*ce),ee=Gt?Y:ut,Vt=se+ee*ee*v;wt<=Vt?a.join==="bevel"||wt/v>M?(Gt?(f.push(_t,vt),f.push(k+N*ut,R+j*ut),f.push(_t,vt),f.push(k+nt*ut,R+ht*ut)):(f.push(k-N*Y,R-j*Y),f.push(Tt,Ot),f.push(k-nt*Y,R-ht*Y),f.push(Tt,Ot)),x+=2):a.join==="round"?Gt?(f.push(_t,vt),f.push(k+N*ut,R+j*ut),x+=bs(k,R,k+N*ut,R+j*ut,k+nt*ut,R+ht*ut,f,!0)+4,f.push(_t,vt),f.push(k+nt*ut,R+ht*ut)):(f.push(k-N*Y,R-j*Y),f.push(Tt,Ot),x+=bs(k,R,k-N*Y,R-j*Y,k-nt*Y,R-ht*Y,f,!1)+4,f.push(k-nt*Y,R-ht*Y),f.push(Tt,Ot)):(f.push(_t,vt),f.push(Tt,Ot)):(f.push(k-N*Y,R-j*Y),f.push(k+N*ut,R+j*ut),a.join==="round"?Gt?x+=bs(k,R,k+N*ut,R+j*ut,k+nt*ut,R+ht*ut,f,!0)+2:x+=bs(k,R,k-N*Y,R-j*Y,k-nt*Y,R-ht*Y,f,!1)+2:a.join==="miter"&&wt/v<=M&&(Gt?(f.push(Tt,Ot),f.push(Tt,Ot)):(f.push(_t,vt),f.push(_t,vt)),x+=2),f.push(k-nt*Y,R-ht*Y),f.push(k+nt*ut,R+ht*ut),x+=2)}P=i[(p-2)*2],z=i[(p-2)*2+1],k=i[(p-1)*2],R=i[(p-1)*2+1],N=-(z-R),j=P-k,$=Math.sqrt(N*N+j*j),N/=$,j/=$,N*=_,j*=_,f.push(k-N*Y,R-j*Y),f.push(k+N*ut,R+j*ut),u||(a.cap==="round"?x+=bs(k-N*(Y-ut)*.5,R-j*(Y-ut)*.5,k-N*Y,R-j*Y,k+N*ut,R+j*ut,f,!1)+2:a.cap==="square"&&(x+=c_(k,R,N,j,Y,ut,!1,f)));let Dt=1e-4*1e-4;for(let w=m;w<x+m-2;++w)P=f[w*2],z=f[w*2+1],k=f[(w+1)*2],R=f[(w+1)*2+1],mt=f[(w+2)*2],V=f[(w+2)*2+1],!(Math.abs(P*(R-V)+k*(V-z)+mt*(z-R))<Dt)&&n.push(w,w+1,w+2)}var u_=g(()=>{Xr();l_()});function d_(i,t,e,r){let s=1e-4;if(i.length===0)return;let n=i[0],o=i[1],a=i[i.length-2],l=i[i.length-1],h=t||Math.abs(n-a)<s&&Math.abs(o-l)<s,c=e,u=i.length/2,d=c.length/2;for(let f=0;f<u;f++)c.push(i[f*2]),c.push(i[f*2+1]);for(let f=0;f<u-1;f++)r.push(d+f,d+f+1);h&&r.push(d+u-1,d)}var f_=g(()=>{});function Rl(i,t,e=2){let r=t&&t.length,s=r?t[0]*e:i.length;To.size&&To.clear(),__=Gu=0;let n=y_(i,0,s,e,!0),o=[];if(!n||n.next===n.prev)return o;let a=0,l=0,h=0;if(r&&(n=eS(i,t,n,e)),i.length>80*e){a=i[0],l=i[1];let c=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p)}h=Math.max(c-a,u-l),h=h!==0?32767/h:0}for(p_(n,o,a,l,h);Cu.length;)p_(Cu.pop(),o,a,l,h);return o}function y_(i,t,e,r,s){let n=null,o=pS(i,t,e,r);if(__+=s?Math.abs(o):-Math.abs(o),s===o>0)for(let a=t;a<e;a+=r)n=x_(a/r|0,i[a],i[a+1],n);else for(let a=e-r;a>=t;a-=r)n=x_(a/r|0,i[a],i[a+1],n);return n&&So(n,n.next)&&(Mo(n),n=n.next),n}function Ts(i,t=i){let e=t===i,r=i,s;do s=!1,r!==r.next&&(To.size===0||!To.has(r))&&(So(r,r.next)||He(r.prev,r,r.next)===0)?((e||r===t)&&(t=r.prev),Au=!0,Mo(r),r=r.prev,s=!0):(e||r!==t)&&(r=r.next,s=!e);while(s||r!==t);return t}function p_(i,t,e,r,s){s&&lS(i,e,r,s);let n=i,o=!1,a=s?qT(i):!1,l=0;for(;i.prev!==i.next;){let h=i.prev,c=i.next,u=He(h,i,c);if(u<0&&(a||(s?QT(i,e,r,s):ZT(i)))){t.push(h.i,i.i,c.i),l-=u,Mo(i),i=c,n=c;continue}if(a=!1,i=c,i===n){if(Au=!1,i=Ts(i),Au){n=i;continue}if(!o){i=JT(i,t),n=i,o=!0;continue}tS(i);break}}Gu+=l}function qT(i){let t=i;do{if(He(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==i);return!0}function ZT(i){let t=i.prev,e=i,r=i.next,s=t.x,n=e.x,o=r.x,a=t.y,l=e.y,h=r.y,c=Math.min(s,n,o),u=Math.min(a,l,h),d=Math.max(s,n,o),f=Math.max(a,l,h),p=r.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&!(s===p.x&&a===p.y)&&kl(s,a,n,l,o,h,p.x,p.y)&&He(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function QT(i,t,e,r){let s=i.prev,n=i,o=i.next,a=s.x,l=n.x,h=o.x,c=s.y,u=n.y,d=o.y,f=Math.min(a,l,h),p=Math.min(c,u,d),x=Math.max(a,l,h),m=Math.max(c,u,d),_=Iu(f,p,t,e,r),v=Iu(x,m,t,e,r),M=i.prevZ;for(;M&&M.z>=_;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==o&&!(a===M.x&&c===M.y)&&kl(a,c,l,u,h,d,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.prevZ}let P=i.nextZ;for(;P&&P.z<=v;){if(P.x>=f&&P.x<=x&&P.y>=p&&P.y<=m&&P!==o&&!(a===P.x&&c===P.y)&&kl(a,c,l,u,h,d,P.x,P.y)&&He(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function JT(i,t){let e=i,r=!1;do{let s=e.prev,n=e.next.next;T_(s,e,e.next,n,!1)&&wo(s,n)&&wo(n,s)&&(t.push(s.i,e.i,n.i),Gu+=Math.abs(He(s,e,n)),Mo(e),Mo(e.next),e=i=n,r=!0),e=e.next}while(e!==i);return r?Ts(e):e}function tS(i){let t=i;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&uS(t,e)){let r=S_(t,e);t=Ts(t,t.next),r=Ts(r,r.next),Cu.push(r,t);return}e=e.next}t=t.next}while(t!==i)}function eS(i,t,e,r){let s=[];for(let n=0,o=t.length;n<o;n++){let a=t[n]*r,l=n<o-1?t[n+1]*r:i.length,h=y_(i,a,l,r,!1);h===h.next&&To.add(h),s.push(hS(h))}s.sort(rS),sS(i.length/r,t.length),v_(e,e),ku=!0;for(let n=0;n<s.length;n++)e=iS(s[n],e);return ku=!1,Ts(e)}function rS(i,t){return i.x-t.x||i.y-t.y||(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)}function iS(i,t){let e=oS(i,t);if(!e)return t;let r=S_(e,i),s=r.next;v_(e,s.next),Ts(r.prev,r);let n=e.prev;return He(n,e,i)===0&&(n.x-e.x)*(i.x-e.x)+(n.y-e.y)*(i.y-e.y)<0?e:Ts(e,e.next)}function sS(i,t){let e=Math.ceil((i+2*t)/b_)+t+2;We.length<e*4&&(We=new Float64Array(e*4)),Al=0}function v_(i,t){let e=i;do{let r=Al++;Ru[r]=e;let s=e.x,n=e.y,o=e.x,a=e.y,l=0;do{let c=e.next;e.z=r,c.x<s&&(s=c.x),c.x>o&&(o=c.x),c.y<n&&(n=c.y),c.y>a&&(a=c.y),e=c}while(++l<b_&&e!==t);Bu[r]=e;let h=r*4;We[h]=s,We[h+1]=n,We[h+2]=o,We[h+3]=a}while(e!==t)}function nS(i,t){let e=i.z*4;t.x<We[e]&&(We[e]=t.x),t.y<We[e+1]&&(We[e+1]=t.y),t.x>We[e+2]&&(We[e+2]=t.x),t.y>We[e+3]&&(We[e+3]=t.y)}function m_(i){let t=Bu[i];for(;t.prev.next!==t;)t=t.next;return Bu[i]=t,t}function g_(i){let t=Ru[i];for(;t.prev.next!==t;)t=t.next;return Ru[i]=t,t}function oS(i,t){let e=t,r=i.x,s=i.y,n=-1/0,o;if(So(i,e))return e;for(let d=0,f=0;d<Al;d++,f+=4){if(s<We[f+1]||s>We[f+3]||We[f]>r||We[f+2]<=n)continue;let p=m_(d);e=g_(d);do{if(So(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let x=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=r&&x>n&&(n=x,o=e.x<e.next.x?e:e.next,x===r))return o}e=e.next}while(e!==p)}if(!o)return null;let a=o.x,l=o.y,h=Math.min(s,l),c=Math.max(s,l),u=1/0;for(let d=0,f=0;d<Al;d++,f+=4){if(We[f+2]<a||We[f]>r||We[f+3]<h||We[f+1]>c)continue;let p=m_(d);e=g_(d);do{if(r>=e.x&&e.x>=a&&r!==e.x&&kl(s<l?r:n,s,a,l,s<l?n:r,s,e.x,e.y)){let x=Math.abs(s-e.y)/(r-e.x);(wo(e,i)||e.y===s&&e.next.y===s&&e.next.x>r)&&(x<u||x===u&&(e.x>o.x||e.x===o.x&&aS(o,e)))&&(o=e,u=x)}e=e.next}while(e!==p)}return o}function aS(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function lS(i,t,e,r){let s=i,n=0;do s.z=Iu(s.x,s.y,t,e,r),Br[n++]=s,s=s.next;while(s!==i);cS(n);let o=null;for(let a=0;a<n;a++){let l=Br[a];l.prevZ=o,o&&(o.nextZ=l),o=l}o.nextZ=null,Br.fill(null,0,n),dn.fill(null,0,n)}function cS(i){if(i<=32){for(let t=1;t<i;t++){let e=Br[t],r=e.z,s=t-1;for(;s>=0&&Br[s].z>r;)Br[s+1]=Br[s],s--;Br[s+1]=e}return}vs.length<i&&(vs=new Uint32Array(i),bo=new Uint32Array(i),dn=new Array(i));for(let t=0;t<i;t++)vs[t]=Br[t].z;Pl(i,Br,vs,dn,bo,0),Pl(i,dn,bo,Br,vs,8),Pl(i,Br,vs,dn,bo,16),Pl(i,dn,bo,Br,vs,24)}function Pl(i,t,e,r,s,n){vo.fill(0);for(let a=0;a<i;a++)vo[e[a]>>>n&255]++;let o=0;for(let a=0;a<256;a++){let l=vo[a];vo[a]=o,o+=l}for(let a=0;a<i;a++){let l=e[a],h=vo[l>>>n&255]++;r[h]=t[a],s[h]=l}}function Iu(i,t,e,r,s){return i=(i-e)*s|0,t=(t-r)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hS(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kl(i,t,e,r,s,n,o,a){return(s-o)*(t-a)>=(i-o)*(n-a)&&(i-o)*(r-a)>=(e-o)*(t-a)&&(e-o)*(n-a)>=(s-o)*(r-a)}function uS(i,t){let e=So(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0;return i.next.i!==t.i&&(e||wo(i,t)&&wo(t,i)&&(He(i.prev,i,t.prev)!==0||He(i,t.prev,t)!==0))&&!dS(i,t)&&(e||fS(i,t))}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function So(i,t){return i.x===t.x&&i.y===t.y}function T_(i,t,e,r,s=!0){let n=He(i,t,e),o=He(i,t,r),a=He(e,r,i),l=He(e,r,t);return(n>0&&o<0||n<0&&o>0)&&(a>0&&l<0||a<0&&l>0)?!0:s?!!(n===0&&Cl(i,e,t)||o===0&&Cl(i,r,t)||a===0&&Cl(e,i,r)||l===0&&Cl(e,t,r)):!1}function Cl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dS(i,t){let e=Math.min(i.x,t.x),r=Math.max(i.x,t.x),s=Math.min(i.y,t.y),n=Math.max(i.y,t.y),o=i;do{let a=o.next;if(o.x>r&&a.x>r||o.x<e&&a.x<e||o.y>n&&a.y>n||o.y<s&&a.y<s){o=a;continue}if(o.i!==i.i&&a.i!==i.i&&o.i!==t.i&&a.i!==t.i&&T_(o,a,i,t))return!0;o=a}while(o!==i);return!1}function wo(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function fS(i,t){let e=i,r=!1,s=(i.x+t.x)/2,n=(i.y+t.y)/2;do{let o=e.next;e.y>n!=o.y>n&&s<(o.x-e.x)*(n-e.y)/(o.y-e.y)+e.x&&(r=!r),e=o}while(e!==i);return r}function S_(i,t){let e=Fu(i.i,i.x,i.y),r=Fu(t.i,t.x,t.y),s=i.next,n=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,r.next=e,e.prev=r,n.next=r,r.prev=n,r}function x_(i,t,e,r){let s=Fu(i,t,e);return r?(s.next=r.next,s.prev=r,r.next.prev=s,r.next=s):(s.prev=s,s.next=s),s}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ),ku&&nS(i.prev,i.next)}function Fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function pS(i,t,e,r){let s=i[t+1],n=0;for(let o=t,a=e-r;o<e;o+=r)n+=(i[a]-i[o])*(i[o+1]-s+(i[a+1]-s)),a=o;return n}var To,Cu,Au,__,Gu,ku,b_,We,Al,Ru,Bu,Br,dn,vs,bo,vo,w_=g(()=>{To=new Set,Cu=[],Au=!1,__=0,Gu=0;ku=!1;b_=16,We=new Float64Array(0),Al=0,Ru=[],Bu=[];Br=[],dn=[],vs=new Uint32Array(0),bo=new Uint32Array(0),vo=new Uint32Array(256)});var M_,E_=g(()=>{w_();or();M_=Rl.default||Rl});function Bl(i,t,e,r,s,n,o){let a=M_(i,t,2);if(!a)return;for(let h=0;h<a.length;h+=3)n[o++]=a[h]+s,n[o++]=a[h+1]+s,n[o++]=a[h+2]+s;let l=s*r;for(let h=0;h<i.length;h+=2)e[l]=i[h],e[l+1]=i[h+1],l+=r}var Du=g(()=>{E_()});var mS,P_,C_=g(()=>{et();Du();mS=[],P_={extension:{type:E.ShapeBuilder,name:"polygon"},build(i,t){for(let e=0;e<i.points.length;e++)t[e]=i.points[e];return!0},triangulate(i,t,e,r,s,n){Bl(i,mS,t,e,r,s,n)}}});var A_,k_=g(()=>{et();A_={extension:{type:E.ShapeBuilder,name:"rectangle"},build(i,t){let e=i,r=e.x,s=e.y,n=e.width,o=e.height;return n>0&&o>0?(t[0]=r,t[1]=s,t[2]=r+n,t[3]=s,t[4]=r+n,t[5]=s+o,t[6]=r,t[7]=s+o,!0):!1},triangulate(i,t,e,r,s,n){let o=0;r*=e,t[r+o]=i[0],t[r+o+1]=i[1],o+=e,t[r+o]=i[2],t[r+o+1]=i[3],o+=e,t[r+o]=i[6],t[r+o+1]=i[7],o+=e,t[r+o]=i[4],t[r+o+1]=i[5],o+=e;let a=r/e;s[n++]=a,s[n++]=a+1,s[n++]=a+2,s[n++]=a+1,s[n++]=a+3,s[n++]=a+2}}});var R_,B_=g(()=>{et();R_={extension:{type:E.ShapeBuilder,name:"triangle"},build(i,t){return t[0]=i.x,t[1]=i.y,t[2]=i.x2,t[3]=i.y2,t[4]=i.x3,t[5]=i.y3,!0},triangulate(i,t,e,r,s,n){let o=0;r*=e,t[r+o]=i[0],t[r+o+1]=i[1],o+=e,t[r+o]=i[2],t[r+o+1]=i[3],o+=e,t[r+o]=i[4],t[r+o+1]=i[5];let a=r/e;s[n++]=a,s[n++]=a+1,s[n++]=a+2}}});function F_(i,t){for(let e=0;e<t.length;e++){let r=t[e];i.addColorStop(r.offset,r.color)}}function G_(i,t){let e=qt.get().createCanvas(i,t),r=e.getContext("2d");return{canvas:e,context:r}}function gS(i){let t=i[0]??{};return(typeof t=="number"||i[1])&&(Et("8.5.2","use options object instead"),t={type:"linear",start:{x:i[0],y:i[1]},end:{x:i[2],y:i[3]},textureSpace:i[4],textureSize:i[5]??Sr.defaultLinearOptions.textureSize}),t}var I_,Ou,Sr,fn=g(()=>{fr();qe();ne();hl();Pe();Ke();Le();Eh();I_=[{offset:0,color:"white"},{offset:1,color:"black"}],Ou=class Uu{constructor(...t){this.uid=Lt("fillGradient"),this._tick=0,this.type="linear",this.colorStops=[];let e=gS(t);e={...e.type==="radial"?Uu.defaultRadialOptions:Uu.defaultLinearOptions,...qa(e)},this._textureSize=e.textureSize,this._wrapMode=e.wrapMode,e.type==="radial"?(this.center=e.center,this.outerCenter=e.outerCenter??this.center,this.innerRadius=e.innerRadius,this.outerRadius=e.outerRadius,this.scale=e.scale,this.rotation=e.rotation):(this.start=e.start,this.end=e.end),this.textureSpace=e.textureSpace,this.type=e.type,e.colorStops.forEach(s=>{this.addColorStop(s.offset,s.color)})}addColorStop(t,e){return this.colorStops.push({offset:t,color:Jt.shared.setValue(e).toHexa()}),this}buildLinearGradient(){if(this.texture)return;let{x:t,y:e}=this.start,{x:r,y:s}=this.end,n=r-t,o=s-e,a=n<0||o<0;if(this._wrapMode==="clamp-to-edge"){if(n<0){let m=t;t=r,r=m,n*=-1}if(o<0){let m=e;e=s,s=m,o*=-1}}let l=this.colorStops.length?this.colorStops:I_,h=this._textureSize,{canvas:c,context:u}=G_(h,1),d=a?u.createLinearGradient(this._textureSize,0,0,0):u.createLinearGradient(0,0,this._textureSize,0);F_(d,l),u.fillStyle=d,u.fillRect(0,0,h,1),this.texture=new lt({source:new oi({resource:c,addressMode:this._wrapMode})});let f=Math.sqrt(n*n+o*o),p=Math.atan2(o,n),x=new it;x.scale(f/h,1),x.rotate(p),x.translate(t,e),this.textureSpace==="local"&&x.scale(h,h),this.transform=x}buildGradient(){this.texture||this._tick++,this.type==="linear"?this.buildLinearGradient():this.buildRadialGradient()}buildRadialGradient(){if(this.texture)return;let t=this.colorStops.length?this.colorStops:I_,e=this._textureSize,{canvas:r,context:s}=G_(e,e),{x:n,y:o}=this.center,{x:a,y:l}=this.outerCenter,h=this.innerRadius,c=this.outerRadius,u=a-c,d=l-c,f=e/(c*2),p=(n-u)*f,x=(o-d)*f,m=s.createRadialGradient(p,x,h*f,(a-u)*f,(l-d)*f,c*f);F_(m,t),s.fillStyle=t[t.length-1].color,s.fillRect(0,0,e,e),s.fillStyle=m,s.translate(p,x),s.rotate(this.rotation),s.scale(1,this.scale),s.translate(-p,-x),s.fillRect(0,0,e,e),this.texture=new lt({source:new oi({resource:r,addressMode:this._wrapMode})});let _=new it;_.scale(1/f,1/f),_.translate(u,d),this.textureSpace==="local"&&_.scale(e,e),this.transform=_}destroy(){this.texture?.destroy(!0),this.texture=null,this.transform=null,this.colorStops=[],this.start=null,this.end=null,this.center=null,this.outerCenter=null}get styleKey(){return`fill-gradient-${this.uid}-${this._tick}`}};Ou.defaultLinearOptions={start:{x:0,y:0},end:{x:0,y:1},colorStops:[],textureSpace:"local",type:"linear",textureSize:256,wrapMode:"clamp-to-edge"};Ou.defaultRadialOptions={center:{x:.5,y:.5},innerRadius:0,outerRadius:.5,colorStops:[],scale:1,textureSpace:"local",type:"radial",textureSize:256,wrapMode:"clamp-to-edge"};Sr=Ou});function D_(i,t,e,r){let s=t.matrix?i.copyFrom(t.matrix).invert():i.identity();if(t.textureSpace==="local"){let o=e.getBounds(_S);t.width&&o.pad(t.width);let{x:a,y:l}=o,h=1/o.width,c=1/o.height,u=-a*h,d=-l*c,f=s.a,p=s.b,x=s.c,m=s.d;s.a*=h,s.b*=h,s.c*=c,s.d*=c,s.tx=u*f+d*x+s.tx,s.ty=u*p+d*m+s.ty}else s.translate(t.texture.frame.x,t.texture.frame.y),s.scale(1/t.texture.source.width,1/t.texture.source.height);let n=t.texture.source.style;return!(t.fill instanceof Sr)&&n.addressMode==="clamp-to-edge"&&(n.addressMode="repeat",n.update()),r&&s.append(xS.copyFrom(r).invert()),s}var xS,_S,U_=g(()=>{ne();rr();fn();xS=new it,_S=new Ht});function L_(i,t){let{geometryData:e,batches:r}=t;r.length=0,e.indices.length=0,e.vertices.length=0,e.uvs.length=0;for(let s=0;s<i.instructions.length;s++){let n=i.instructions[s];if(n.action==="texture")vS(n.data,r,e);else if(n.action==="fill"||n.action==="stroke"){let o=n.action==="stroke",a=n.data.path.shapePath,l=n.data.style,h=n.data.hole;o&&h&&O_(h.shapePath,l,!0,r,e),h&&(a.shapePrimitives[a.shapePrimitives.length-1].holes=h.shapePath.shapePrimitives),O_(a,l,o,r,e)}}}function vS(i,t,e){let r=[],s=Il.rectangle,n=yS;n.x=i.dx,n.y=i.dy,n.width=i.dw,n.height=i.dh;let o=i.transform;if(!s.build(n,r))return;let{vertices:a,uvs:l,indices:h}=e,c=h.length,u=a.length/2;o&&Eu(r,o),s.triangulate(r,a,2,u,h,c);let d=i.image,f=d.uvs;l.push(f.x0,f.y0,f.x1,f.y1,f.x3,f.y3,f.x2,f.y2);let p=xe.get(ys);p.indexOffset=c,p.indexSize=h.length-c,p.attributeOffset=u,p.attributeSize=a.length/2-u,p.baseColor=i.style,p.alpha=i.alpha,p.texture=d,p.geometryData=e,t.push(p)}function O_(i,t,e,r,s){let{vertices:n,uvs:o,indices:a}=s;i.shapePrimitives.forEach(({shape:l,transform:h,holes:c})=>{let u=[],d=Il[l.type];if(!d.build(l,u))return;let f=a.length,p=n.length/2,x="triangle-list";if(h&&Eu(u,h),e){let M=l.closePath??!0,P=t;P.pixelLine?(d_(u,M,n,a),x="line-list"):h_(u,P,!1,M,n,a)}else if(c){let M=[],P=u.slice();TS(c).forEach(k=>{M.push(P.length/2),P.push(...k)}),Bl(P,M,n,2,p,a,f)}else d.triangulate(u,n,2,p,a,f);let m=o.length/2,_=t.texture;if(_!==lt.WHITE){let M=D_(bS,t,l,h);t_(n,2,p,o,m,2,n.length/2-p,M)}else e_(o,m,2,n.length/2-p);let v=xe.get(ys);v.indexOffset=f,v.indexSize=a.length-f,v.attributeOffset=p,v.attributeSize=n.length/2-p,v.baseColor=t.color,v.alpha=t.alpha,v.texture=_,v.geometryData=s,v.topology=x,r.push(v)})}function TS(i){let t=[];for(let e=0;e<i.length;e++){let r=i[e].shape,s=[];Il[r.type].build(r,s)&&t.push(s)}return t}var Il,yS,bS,N_=g(()=>{et();ne();rr();r_();i_();Pe();ei();Pu();o_();u_();f_();C_();k_();B_();U_();Du();Il={};Mt.handleByMap(E.ShapeBuilder,Il);Mt.add(A_,P_,R_,un,s_,n_);yS=new Ht,bS=new it});var Lu,Nu,Wu,pn,Fl=g(()=>{et();Dg();Mu();wh();Le();ei();N_();Lu=class{constructor(){this.batches=[],this.geometryData={vertices:[],uvs:[],indices:[]}}},Nu=class{constructor(){this.instructions=new Vs}init(t){let e=t.maxTextures;this.batcher?this.batcher._updateMaxTextures(e):this.batcher=new yo({maxTextures:e}),this.instructions.reset()}get geometry(){return Et(Np,"GraphicsContextRenderData#geometry is deprecated, please use batcher.geometry instead."),this.batcher.geometry}destroy(){this.batcher.destroy(),this.instructions.destroy(),this.batcher=null,this.instructions=null}},Wu=class Hu{constructor(t){this._gpuContextHash={},this._graphicsDataContextHash=Object.create(null),this._renderer=t,t.renderableGC.addManagedHash(this,"_gpuContextHash"),t.renderableGC.addManagedHash(this,"_graphicsDataContextHash")}init(t){Hu.defaultOptions.bezierSmoothness=t?.bezierSmoothness??Hu.defaultOptions.bezierSmoothness}getContextRenderData(t){return this._graphicsDataContextHash[t.uid]||this._initContextRenderData(t)}updateGpuContext(t){let e=this._gpuContextHash[t.uid]||this._initContext(t);if(t.dirty){e?this._cleanGraphicsContextData(t):e=this._initContext(t),L_(t,e);let r=t.batchMode;t.customShader||r==="no-batch"?e.isBatchable=!1:r==="auto"?e.isBatchable=e.geometryData.vertices.length<400:e.isBatchable=!0,t.dirty=!1}return e}getGpuContext(t){return this._gpuContextHash[t.uid]||this._initContext(t)}_initContextRenderData(t){let e=xe.get(Nu,{maxTextures:this._renderer.limits.maxBatchableTextures}),{batches:r,geometryData:s}=this._gpuContextHash[t.uid],n=s.vertices.length,o=s.indices.length;for(let c=0;c<r.length;c++)r[c].applyTransform=!1;let a=e.batcher;a.ensureAttributeBuffer(n),a.ensureIndexBuffer(o),a.begin();for(let c=0;c<r.length;c++){let u=r[c];a.add(u)}a.finish(e.instructions);let l=a.geometry;l.indexBuffer.setDataWithSize(a.indexBuffer,a.indexSize,!0),l.buffers[0].setDataWithSize(a.attributeBuffer.float32View,a.attributeSize,!0);let h=a.batches;for(let c=0;c<h.length;c++){let u=h[c];u.bindGroup=Gg(u.textures.textures,u.textures.count,this._renderer.limits.maxBatchableTextures)}return this._graphicsDataContextHash[t.uid]=e,e}_initContext(t){let e=new Lu;return e.context=t,this._gpuContextHash[t.uid]=e,t.on("destroy",this.onGraphicsContextDestroy,this),this._gpuContextHash[t.uid]}onGraphicsContextDestroy(t){this._cleanGraphicsContextData(t),t.off("destroy",this.onGraphicsContextDestroy,this),this._gpuContextHash[t.uid]=null}_cleanGraphicsContextData(t){let e=this._gpuContextHash[t.uid];e.isBatchable||this._graphicsDataContextHash[t.uid]&&(xe.return(this.getContextRenderData(t)),this._graphicsDataContextHash[t.uid]=null),e.batches&&e.batches.forEach(r=>{xe.return(r)})}destroy(){for(let t in this._gpuContextHash)this._gpuContextHash[t]&&this.onGraphicsContextDestroy(this._gpuContextHash[t].context);this._gpuContextHash={},this._graphicsDataContextHash={},this._renderer=null}};Wu.extension={type:[E.WebGLSystem,E.WebGPUSystem,E.CanvasSystem],name:"graphicsContext"};Wu.defaultOptions={bezierSmoothness:.5};pn=Wu});var SS,zu,Vu,Xu,Yu,ju,$u,Ku,lr,Si=g(()=>{"use strict";SS={normal:0,add:1,multiply:2,screen:3,overlay:4,erase:5,"normal-npm":6,"add-npm":7,"screen-npm":8,min:9,max:10},zu=0,Vu=1,Xu=2,Yu=3,ju=4,$u=5,Ku=class H_{constructor(){this.data=0,this.blendMode="normal",this.polygonOffset=0,this.blend=!0,this.depthMask=!0}get blend(){return!!(this.data&1<<zu)}set blend(t){!!(this.data&1<<zu)!==t&&(this.data^=1<<zu)}get offsets(){return!!(this.data&1<<Vu)}set offsets(t){!!(this.data&1<<Vu)!==t&&(this.data^=1<<Vu)}set cullMode(t){if(t==="none"){this.culling=!1;return}this.culling=!0,this.clockwiseFrontFace=t==="front"}get cullMode(){return this.culling?this.clockwiseFrontFace?"front":"back":"none"}get culling(){return!!(this.data&1<<Xu)}set culling(t){!!(this.data&1<<Xu)!==t&&(this.data^=1<<Xu)}get depthTest(){return!!(this.data&1<<Yu)}set depthTest(t){!!(this.data&1<<Yu)!==t&&(this.data^=1<<Yu)}get depthMask(){return!!(this.data&1<<$u)}set depthMask(t){!!(this.data&1<<$u)!==t&&(this.data^=1<<$u)}get clockwiseFrontFace(){return!!(this.data&1<<ju)}set clockwiseFrontFace(t){!!(this.data&1<<ju)!==t&&(this.data^=1<<ju)}get blendMode(){return this._blendMode}set blendMode(t){this.blend=t!=="none",this._blendMode=t,this._blendModeId=SS[t]||0}get polygonOffset(){return this._polygonOffset}set polygonOffset(t){this.offsets=!!t,this._polygonOffset=t}toString(){return`[pixi.js/core:State blendMode=${this.blendMode} clockwiseFrontFace=${this.clockwiseFrontFace} culling=${this.culling} depthMask=${this.depthMask} polygonOffset=${this.polygonOffset}]`}static for2d(){let t=new H_;return t.depthTest=!1,t.blend=!0,t}};Ku.default2d=Ku.for2d();lr=Ku});function hi(i,t,e){let r=(i>>24&255)/255;t[e++]=(i&255)/255*r,t[e++]=(i>>8&255)/255*r,t[e++]=(i>>16&255)/255*r,t[e++]=r}var mn=g(()=>{"use strict"});var qu,Eo,W_=g(()=>{et();Si();ei();mn();Pu();qu=class{constructor(){this.batches=[],this.batched=!1}destroy(){this.batches.forEach(t=>{xe.return(t)}),this.batches.length=0}},Eo=class{constructor(t,e){this.state=lr.for2d(),this.renderer=t,this._adaptor=e,this.renderer.runners.contextChange.add(this)}contextChange(){this._adaptor.contextChange(this.renderer)}validateRenderable(t){let e=t.context,r=!!t._gpuData,s=this.renderer.graphicsContext.updateGpuContext(e);return!!(s.isBatchable||r!==s.isBatchable)}addRenderable(t,e){let r=this.renderer.graphicsContext.updateGpuContext(t.context);t.didViewUpdate&&this._rebuild(t),r.isBatchable?this._addToBatcher(t,e):(this.renderer.renderPipes.batch.break(e),e.add(t))}updateRenderable(t){let r=this._getGpuDataForRenderable(t).batches;for(let s=0;s<r.length;s++){let n=r[s];n._batcher.updateElement(n)}}execute(t){if(!t.isRenderable)return;let e=this.renderer,r=t.context;if(!e.graphicsContext.getGpuContext(r).batches.length)return;let n=r.customShader||this._adaptor.shader;this.state.blendMode=t.groupBlendMode;let o=n.resources.localUniforms.uniforms;o.uTransformMatrix=t.groupTransform,o.uRound=e._roundPixels|t._roundPixels,hi(t.groupColorAlpha,o.uColor,0),this._adaptor.execute(this,t)}_rebuild(t){let e=this._getGpuDataForRenderable(t),r=this.renderer.graphicsContext.updateGpuContext(t.context);e.destroy(),r.isBatchable&&this._updateBatchesForRenderable(t,e)}_addToBatcher(t,e){let r=this.renderer.renderPipes.batch,s=this._getGpuDataForRenderable(t).batches;for(let n=0;n<s.length;n++){let o=s[n];r.addToBatch(o,e)}}_getGpuDataForRenderable(t){return t._gpuData[this.renderer.uid]||this._initGpuDataForRenderable(t)}_initGpuDataForRenderable(t){let e=new qu;return t._gpuData[this.renderer.uid]=e,e}_updateBatchesForRenderable(t,e){let r=t.context,s=this.renderer.graphicsContext.getGpuContext(r),n=this.renderer._roundPixels|t._roundPixels;e.batches=s.batches.map(o=>{let a=xe.get(ys);return o.copyTo(a),a.renderable=t,a.roundPixels=n,a})}destroy(){this.renderer=null,this._adaptor.destroy(),this._adaptor=null,this.state=null}};Eo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"graphics"}});var Zu=g(()=>{et();Fl();W_();Mt.add(Eo);Mt.add(pn)});var $i,Gl=g(()=>{"use strict";$i=class{constructor(){this.batcherName="default",this.packAsQuad=!1,this.indexOffset=0,this.attributeOffset=0,this.roundPixels=0,this._batcher=null,this._batch=null,this._textureMatrixUpdateId=-1,this._uvUpdateId=-1}get blendMode(){return this.renderable.groupBlendMode}get topology(){return this._topology||this.geometry.topology}set topology(t){this._topology=t}reset(){this.renderable=null,this.texture=null,this._batcher=null,this._batch=null,this.geometry=null,this._uvUpdateId=-1,this._textureMatrixUpdateId=-1}setTexture(t){this.texture!==t&&(this.texture=t,this._textureMatrixUpdateId=-1)}get uvs(){let e=this.geometry.getBuffer("aUV"),r=e.data,s=r,n=this.texture.textureMatrix;return n.isSimple||(s=this._transformedUvs,(this._textureMatrixUpdateId!==n._updateID||this._uvUpdateId!==e._updateID)&&((!s||s.length<r.length)&&(s=this._transformedUvs=new Float32Array(r.length)),this._textureMatrixUpdateId=n._updateID,this._uvUpdateId=e._updateID,n.multiplyUvs(r,s))),s}get positions(){return this.geometry.positions}get indices(){return this.geometry.indices}get color(){return this.renderable.groupColorAlpha}get groupTransform(){return this.renderable.groupTransform}get attributeSize(){return this.geometry.positions.length/2}get indexSize(){return this.geometry.indices.length}}});var Dl,Po,z_=g(()=>{et();ne();Qs();Rr();uo();mn();Gl();Dl=class{destroy(){}},Po=class{constructor(t,e){this.localUniforms=new Re({uTransformMatrix:{value:new it,type:"mat3x3<f32>"},uColor:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uRound:{value:0,type:"f32"}}),this.localUniformsBindGroup=new yr({0:this.localUniforms}),this.renderer=t,this._adaptor=e,this._adaptor.init()}validateRenderable(t){let e=this._getMeshData(t),r=e.batched,s=t.batched;if(e.batched=s,r!==s)return!0;if(s){let n=t._geometry;if(n.indices.length!==e.indexSize||n.positions.length!==e.vertexSize)return e.indexSize=n.indices.length,e.vertexSize=n.positions.length,!0;let o=this._getBatchableMesh(t);return o.texture.uid!==t._texture.uid&&(o._textureMatrixUpdateId=-1),!o._batcher.checkAndUpdateTexture(o,t._texture)}return!1}addRenderable(t,e){let r=this.renderer.renderPipes.batch,s=this._getMeshData(t);if(t.didViewUpdate&&(s.indexSize=t._geometry.indices?.length,s.vertexSize=t._geometry.positions?.length),s.batched){let n=this._getBatchableMesh(t);n.setTexture(t._texture),n.geometry=t._geometry,r.addToBatch(n,e)}else r.break(e),e.add(t)}updateRenderable(t){if(t.batched){let e=this._getBatchableMesh(t);e.setTexture(t._texture),e.geometry=t._geometry,e._batcher.updateElement(e)}}execute(t){if(!t.isRenderable)return;t.state.blendMode=bi(t.groupBlendMode,t.texture._source);let e=this.localUniforms;e.uniforms.uTransformMatrix=t.groupTransform,e.uniforms.uRound=this.renderer._roundPixels|t._roundPixels,e.update(),hi(t.groupColorAlpha,e.uniforms.uColor,0),this._adaptor.execute(this,t)}_getMeshData(t){var e,r;return(e=t._gpuData)[r=this.renderer.uid]||(e[r]=new Dl),t._gpuData[this.renderer.uid].meshData||this._initMeshData(t)}_initMeshData(t){return t._gpuData[this.renderer.uid].meshData={batched:t.batched,indexSize:0,vertexSize:0},t._gpuData[this.renderer.uid].meshData}_getBatchableMesh(t){var e,r;return(e=t._gpuData)[r=this.renderer.uid]||(e[r]=new Dl),t._gpuData[this.renderer.uid].batchableMesh||this._initBatchableMesh(t)}_initBatchableMesh(t){let e=new $i;return e.renderable=t,e.setTexture(t._texture),e.transform=t.groupTransform,e.roundPixels=this.renderer._roundPixels|t._roundPixels,t._gpuData[this.renderer.uid].batchableMesh=e,e}destroy(){this.localUniforms=null,this.localUniformsBindGroup=null,this._adaptor.destroy(),this._adaptor=null,this.renderer=null}};Po.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"mesh"}});var Qu=g(()=>{et();z_();Mt.add(Po)});var Ul,V_=g(()=>{"use strict";Ul=class{execute(t,e){let r=t.state,s=t.renderer,n=e.shader||t.defaultShader;n.resources.uTexture=e.texture._source,n.resources.uniforms=t.localUniforms;let o=s.gl,a=t.getBuffers(e);s.shader.bind(n),s.state.set(r),s.geometry.bind(a.geometry,n.glProgram);let h=a.geometry.indexBuffer.data.BYTES_PER_ELEMENT===2?o.UNSIGNED_SHORT:o.UNSIGNED_INT;o.drawElements(o.TRIANGLES,e.particleChildren.length*6,h,0)}}});function Ju(i,t=null){let e=i*6;if(e>65535?t||(t=new Uint32Array(e)):t||(t=new Uint16Array(e)),t.length!==e)throw new Error(`Out buffer length is incorrect, got ${t.length} and expected ${e}`);for(let r=0,s=0;r<e;r+=6,s+=4)t[r+0]=s+0,t[r+1]=s+1,t[r+2]=s+2,t[r+3]=s+0,t[r+4]=s+2,t[r+5]=s+3;return t}var X_=g(()=>{"use strict"});function j_(i){return{dynamicUpdate:Y_(i,!0),staticUpdate:Y_(i,!1)}}function Y_(i,t){let e=[];e.push(`

        var index = 0;

        for (let i = 0; i < ps.length; ++i)
        {
            const p = ps[i];

            `);let r=0;for(let n in i){let o=i[n];if(t!==o.dynamic)continue;e.push(`offset = index + ${r}`),e.push(o.code);let a=vr(o.format);r+=a.stride/4}e.push(`
            index += stride * 4;
        }
    `),e.unshift(`
        var stride = ${r};
    `);let s=e.join(`
`);return new Function("ps","f32v","u32v",s)}var $_=g(()=>{xs()});function wS(i){let t=[];for(let e in i){let r=i[e];t.push(e,r.code,r.dynamic?"d":"s")}return t.join("_")}var Ol,K_=g(()=>{gs();Xi();tn();xs();lu();X_();$_();Ol=class{constructor(t){this._size=0,this._generateParticleUpdateCache={};let e=this._size=t.size??1e3,r=t.properties,s=0,n=0;for(let c in r){let u=r[c],d=vr(u.format);u.dynamic?n+=d.stride:s+=d.stride}this._dynamicStride=n/4,this._staticStride=s/4,this.staticAttributeBuffer=new ai(e*4*s),this.dynamicAttributeBuffer=new ai(e*4*n),this.indexBuffer=Ju(e);let o=new Dr,a=0,l=0;this._staticBuffer=new je({data:new Float32Array(1),label:"static-particle-buffer",shrinkToFit:!1,usage:te.VERTEX|te.COPY_DST}),this._dynamicBuffer=new je({data:new Float32Array(1),label:"dynamic-particle-buffer",shrinkToFit:!1,usage:te.VERTEX|te.COPY_DST});for(let c in r){let u=r[c],d=vr(u.format);u.dynamic?(o.addAttribute(u.attributeName,{buffer:this._dynamicBuffer,stride:this._dynamicStride*4,offset:a*4,format:u.format}),a+=d.size):(o.addAttribute(u.attributeName,{buffer:this._staticBuffer,stride:this._staticStride*4,offset:l*4,format:u.format}),l+=d.size)}o.addIndex(this.indexBuffer);let h=this.getParticleUpdate(r);this._dynamicUpload=h.dynamicUpdate,this._staticUpload=h.staticUpdate,this.geometry=o}getParticleUpdate(t){let e=wS(t);return this._generateParticleUpdateCache[e]?this._generateParticleUpdateCache[e]:(this._generateParticleUpdateCache[e]=this.generateParticleUpdate(t),this._generateParticleUpdateCache[e])}generateParticleUpdate(t){return j_(t)}update(t,e){t.length>this._size&&(e=!0,this._size=Math.max(t.length,this._size*1.5|0),this.staticAttributeBuffer=new ai(this._size*this._staticStride*4*4),this.dynamicAttributeBuffer=new ai(this._size*this._dynamicStride*4*4),this.indexBuffer=Ju(this._size),this.geometry.indexBuffer.setDataWithSize(this.indexBuffer,this.indexBuffer.byteLength,!0));let r=this.dynamicAttributeBuffer;if(this._dynamicUpload(t,r.float32View,r.uint32View),this._dynamicBuffer.setDataWithSize(this.dynamicAttributeBuffer.float32View,t.length*this._dynamicStride*4,!0),e){let s=this.staticAttributeBuffer;this._staticUpload(t,s.float32View,s.uint32View),this._staticBuffer.setDataWithSize(s.float32View,t.length*this._staticStride*4,!0)}}destroy(){this._staticBuffer.destroy(),this._dynamicBuffer.destroy(),this.geometry.destroy()}}});var q_,Z_=g(()=>{q_=`varying vec2 vUV;
varying vec4 vColor;

uniform sampler2D uTexture;

void main(void){
    vec4 color = texture2D(uTexture, vUV) * vColor;
    gl_FragColor = color;
}`});var Q_,J_=g(()=>{Q_=`attribute vec2 aVertex;
attribute vec2 aUV;
attribute vec4 aColor;

attribute vec2 aPosition;
attribute float aRotation;

uniform mat3 uTranslationMatrix;
uniform float uRound;
uniform vec2 uResolution;
uniform vec4 uColor;

varying vec2 vUV;
varying vec4 vColor;

vec2 roundPixels(vec2 position, vec2 targetSize)
{       
    return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
}

void main(void){
    float cosRotation = cos(aRotation);
    float sinRotation = sin(aRotation);
    float x = aVertex.x * cosRotation - aVertex.y * sinRotation;
    float y = aVertex.x * sinRotation + aVertex.y * cosRotation;

    vec2 v = vec2(x, y);
    v = v + aPosition;

    gl_Position = vec4((uTranslationMatrix * vec3(v, 1.0)).xy, 0.0, 1.0);

    if(uRound == 1.0)
    {
        gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
    }

    vUV = aUV;
    vColor = vec4(aColor.rgb * aColor.a, aColor.a) * uColor;
}
`});var td,ty=g(()=>{td=`
struct ParticleUniforms {
  uTranslationMatrix:mat3x3<f32>,
  uColor:vec4<f32>,
  uRound:f32,
  uResolution:vec2<f32>,
};

fn roundPixels(position: vec2<f32>, targetSize: vec2<f32>) -> vec2<f32>
{
  return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
}

@group(0) @binding(0) var<uniform> uniforms: ParticleUniforms;

@group(1) @binding(0) var uTexture: texture_2d<f32>;
@group(1) @binding(1) var uSampler : sampler;

struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>,
    @location(1) color : vec4<f32>,
  };
@vertex
fn mainVertex(
  @location(0) aVertex: vec2<f32>,
  @location(1) aPosition: vec2<f32>,
  @location(2) aUV: vec2<f32>,
  @location(3) aColor: vec4<f32>,
  @location(4) aRotation: f32,
) -> VSOutput {
  
   let v = vec2(
       aVertex.x * cos(aRotation) - aVertex.y * sin(aRotation),
       aVertex.x * sin(aRotation) + aVertex.y * cos(aRotation)
   ) + aPosition;

   var position = vec4((uniforms.uTranslationMatrix * vec3(v, 1.0)).xy, 0.0, 1.0);

   if(uniforms.uRound == 1.0) {
       position = vec4(roundPixels(position.xy, uniforms.uResolution), position.zw);
   }

    let vColor = vec4(aColor.rgb * aColor.a, aColor.a) * uniforms.uColor;

  return VSOutput(
   position,
   aUV,
   vColor,
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
  @location(1) color: vec4<f32>,
  @builtin(position) position: vec4<f32>,
) -> @location(0) vec4<f32> {

    var sample = textureSample(uTexture, uSampler, uv) * color;
   
    return sample;
}`});var Ll,ey=g(()=>{fr();ne();Yi();_s();Ti();Pe();as();Z_();J_();ty();Ll=class extends sr{constructor(){let t=br.from({vertex:Q_,fragment:q_}),e=Tr.from({fragment:{source:td,entryPoint:"mainFragment"},vertex:{source:td,entryPoint:"mainVertex"}});super({glProgram:t,gpuProgram:e,resources:{uTexture:lt.WHITE.source,uSampler:new gr({}),uniforms:{uTranslationMatrix:{value:new it,type:"mat3x3<f32>"},uColor:{value:new Jt(16777215),type:"vec4<f32>"},uRound:{value:1,type:"f32"},uResolution:{value:[0,0],type:"vec2<f32>"}}}})}}});var gn,ed=g(()=>{ne();Rr();uo();Si();mn();K_();ey();gn=class{constructor(t,e){this.state=lr.for2d(),this.localUniforms=new Re({uTranslationMatrix:{value:new it,type:"mat3x3<f32>"},uColor:{value:new Float32Array(4),type:"vec4<f32>"},uRound:{value:1,type:"f32"},uResolution:{value:[0,0],type:"vec2<f32>"}}),this.renderer=t,this.adaptor=e,this.defaultShader=new Ll,this.state=lr.for2d()}validateRenderable(t){return!1}addRenderable(t,e){this.renderer.renderPipes.batch.break(e),e.add(t)}getBuffers(t){return t._gpuData[this.renderer.uid]||this._initBuffer(t)}_initBuffer(t){return t._gpuData[this.renderer.uid]=new Ol({size:t.particleChildren.length,properties:t._properties}),t._gpuData[this.renderer.uid]}updateRenderable(t){}execute(t){let e=t.particleChildren;if(e.length===0)return;let r=this.renderer,s=this.getBuffers(t);t.texture||(t.texture=e[0].texture);let n=this.state;s.update(e,t._childrenDirty),t._childrenDirty=!1,n.blendMode=bi(t.blendMode,t.texture._source);let o=this.localUniforms.uniforms,a=o.uTranslationMatrix;t.worldTransform.copyTo(a),a.prepend(r.globalUniforms.globalUniformData.projectionMatrix),o.uResolution=r.globalUniforms.globalUniformData.resolution,o.uRound=r._roundPixels|t._roundPixels,hi(t.groupColorAlpha,o.uColor,0),this.adaptor.execute(this,t)}destroy(){this.renderer=null,this.defaultShader&&(this.defaultShader.destroy(),this.defaultShader=null)}}});var Co,ry=g(()=>{et();V_();ed();Co=class extends gn{constructor(t){super(t,new Ul)}};Co.extension={type:[E.WebGLPipes],name:"particle"}});var Nl,iy=g(()=>{"use strict";Nl=class{execute(t,e){let r=t.renderer,s=e.shader||t.defaultShader;s.groups[0]=r.renderPipes.uniformBatch.getUniformBindGroup(t.localUniforms,!0),s.groups[1]=r.texture.getTextureBindGroup(e.texture);let n=t.state,o=t.getBuffers(e);r.encoder.draw({geometry:o.geometry,shader:e.shader||t.defaultShader,state:n,size:e.particleChildren.length*6})}}});var Ao,sy=g(()=>{et();iy();ed();Ao=class extends gn{constructor(t){super(t,new Nl)}};Ao.extension={type:[E.WebGPUPipes],name:"particle"}});var rd=g(()=>{et();ry();sy();Mt.add(Co);Mt.add(Ao)});function ko(i,t){let{texture:e,bounds:r}=i,s=t._style._getFinalPadding();ol(r,t._anchor,e);let n=t._anchor._x*s*2,o=t._anchor._y*s*2;r.minX-=s-n,r.minY-=s-o,r.maxX-=s-n,r.maxY-=s-o}var id=g(()=>{eu()});var ui,Ro=g(()=>{"use strict";ui=class{constructor(){this.batcherName="default",this.topology="triangle-list",this.attributeSize=4,this.indexSize=6,this.packAsQuad=!0,this.roundPixels=0,this._attributeStart=0,this._batcher=null,this._batch=null}get blendMode(){return this.renderable.groupBlendMode}get color(){return this.renderable.groupColorAlpha}reset(){this.renderable=null,this.texture=null,this._batcher=null,this._batch=null,this.bounds=null}destroy(){}}});var Hl,ny=g(()=>{Ro();Hl=class extends ui{constructor(t){super(),this._renderer=t,t.runners.resolutionChange.add(this)}resolutionChange(){let t=this.renderable;t._autoResolution&&t.onViewUpdate()}destroy(){let{canvasText:t}=this._renderer;t.getReferenceCount(this.currentKey)>0?t.decreaseReferenceCount(this.currentKey):this.texture&&t.returnTexture(this.texture),this._renderer.runners.resolutionChange.remove(this),this._renderer=null}}});var Bo,oy=g(()=>{et();id();ny();Bo=class{constructor(t){this._renderer=t}validateRenderable(t){let e=this._getGpuText(t),r=t.styleKey;return e.currentKey!==r?!0:t._didTextUpdate}addRenderable(t,e){let r=this._getGpuText(t);if(t._didTextUpdate){let s=t._autoResolution?this._renderer.resolution:t.resolution;(r.currentKey!==t.styleKey||t.resolution!==s)&&this._updateGpuText(t),t._didTextUpdate=!1,ko(r,t)}this._renderer.renderPipes.batch.addToBatch(r,e)}updateRenderable(t){let e=this._getGpuText(t);e._batcher.updateElement(e)}_updateGpuText(t){let e=this._getGpuText(t);e.texture&&this._renderer.canvasText.decreaseReferenceCount(e.currentKey),t._resolution=t._autoResolution?this._renderer.resolution:t.resolution,e.texture=this._renderer.canvasText.getManagedTexture(t),e.currentKey=t.styleKey}_getGpuText(t){return t._gpuData[this._renderer.uid]||this.initGpuText(t)}initGpuText(t){let e=new Hl(this._renderer);return e.currentKey="--",e.renderable=t,e.transform=t.groupTransform,e.bounds={minX:0,maxX:1,minY:0,maxY:0},e.roundPixels=this._renderer._roundPixels|t._roundPixels,t._gpuData[this._renderer.uid]=e,e}destroy(){this._renderer=null}};Bo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"text"}});var ay,wi,Wl=g(()=>{ne();Ke();ay={repeat:{addressModeU:"repeat",addressModeV:"repeat"},"repeat-x":{addressModeU:"repeat",addressModeV:"clamp-to-edge"},"repeat-y":{addressModeU:"clamp-to-edge",addressModeV:"repeat"},"no-repeat":{addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}},wi=class{constructor(t,e){this.uid=Lt("fillPattern"),this._tick=0,this.transform=new it,this.texture=t,this.transform.scale(1/t.frame.width,1/t.frame.height),e&&(t.source.style.addressModeU=ay[e].addressModeU,t.source.style.addressModeV=ay[e].addressModeV)}setTransform(t){let e=this.texture;this.transform.copyFrom(t),this.transform.invert(),this.transform.scale(1/e.frame.width,1/e.frame.height),this._tick++}get texture(){return this._texture}set texture(t){this._texture!==t&&(this._texture=t,this._tick++)}get styleKey(){return`fill-pattern-${this.uid}-${this._tick}`}destroy(){this.texture.destroy(!0),this.texture=null}}});var cy=jf((mF,ly)=>{ly.exports=ES;var sd={a:7,c:6,h:1,l:2,m:2,q:4,s:4,t:2,v:1,z:0},MS=/([astvzqmhlc])([^astvzqmhlc]*)/ig;function ES(i){var t=[];return i.replace(MS,function(e,r,s){var n=r.toLowerCase();for(s=CS(s),n=="m"&&s.length>2&&(t.push([r].concat(s.splice(0,2))),n="l",r=r=="m"?"l":"L");;){if(s.length==sd[n])return s.unshift(r),t.push(s);if(s.length<sd[n])throw new Error("malformed path data");t.push([r].concat(s.splice(0,sd[n])))}}),t}var PS=/-?[0-9]*\.?[0-9]+(?:e[-+]?\d+)?/ig;function CS(i){var t=i.match(PS);return t?t.map(Number):[]}});function uy(i,t){let e=(0,hy.default)(i),r=[],s=null,n=0,o=0;for(let a=0;a<e.length;a++){let l=e[a],h=l[0],c=l;switch(h){case"M":n=c[1],o=c[2],t.moveTo(n,o);break;case"m":n+=c[1],o+=c[2],t.moveTo(n,o);break;case"H":n=c[1],t.lineTo(n,o);break;case"h":n+=c[1],t.lineTo(n,o);break;case"V":o=c[1],t.lineTo(n,o);break;case"v":o+=c[1],t.lineTo(n,o);break;case"L":n=c[1],o=c[2],t.lineTo(n,o);break;case"l":n+=c[1],o+=c[2],t.lineTo(n,o);break;case"C":n=c[5],o=c[6],t.bezierCurveTo(c[1],c[2],c[3],c[4],n,o);break;case"c":t.bezierCurveTo(n+c[1],o+c[2],n+c[3],o+c[4],n+c[5],o+c[6]),n+=c[5],o+=c[6];break;case"S":n=c[3],o=c[4],t.bezierCurveToShort(c[1],c[2],n,o);break;case"s":t.bezierCurveToShort(n+c[1],o+c[2],n+c[3],o+c[4]),n+=c[3],o+=c[4];break;case"Q":n=c[3],o=c[4],t.quadraticCurveTo(c[1],c[2],n,o);break;case"q":t.quadraticCurveTo(n+c[1],o+c[2],n+c[3],o+c[4]),n+=c[3],o+=c[4];break;case"T":n=c[1],o=c[2],t.quadraticCurveToShort(n,o);break;case"t":n+=c[1],o+=c[2],t.quadraticCurveToShort(n,o);break;case"A":n=c[6],o=c[7],t.arcToSvg(c[1],c[2],c[3],c[4],c[5],n,o);break;case"a":n+=c[6],o+=c[7],t.arcToSvg(c[1],c[2],c[3],c[4],c[5],n,o);break;case"Z":case"z":t.closePath(),r.length>0&&(s=r.pop(),s?(n=s.startX,o=s.startY):(n=0,o=0)),s=null;break;default:Pt(`Unknown SVG path command: ${h}`)}h!=="Z"&&h!=="z"&&s===null&&(s={startX:n,startY:o},r.push(s))}return t}var hy,dy=g(()=>{hy=$f(cy(),1);Ge()});var zl,fy=g(()=>{rr();zl=class i{constructor(t=0,e=0,r=0){this.type="circle",this.x=t,this.y=e,this.radius=r}clone(){return new i(this.x,this.y,this.radius)}contains(t,e){if(this.radius<=0)return!1;let r=this.radius*this.radius,s=this.x-t,n=this.y-e;return s*=s,n*=n,s+n<=r}strokeContains(t,e,r,s=.5){if(this.radius===0)return!1;let n=this.x-t,o=this.y-e,a=this.radius,l=(1-s)*r,h=Math.sqrt(n*n+o*o);return h<=a+l&&h>a-(r-l)}getBounds(t){return t||(t=new Ht),t.x=this.x-this.radius,t.y=this.y-this.radius,t.width=this.radius*2,t.height=this.radius*2,t}copyFrom(t){return this.x=t.x,this.y=t.y,this.radius=t.radius,this}copyTo(t){return t.copyFrom(this),t}toString(){return`[pixi.js/math:Circle x=${this.x} y=${this.y} radius=${this.radius}]`}}});var Vl,py=g(()=>{rr();Vl=class i{constructor(t=0,e=0,r=0,s=0){this.type="ellipse",this.x=t,this.y=e,this.halfWidth=r,this.halfHeight=s}clone(){return new i(this.x,this.y,this.halfWidth,this.halfHeight)}contains(t,e){if(this.halfWidth<=0||this.halfHeight<=0)return!1;let r=(t-this.x)/this.halfWidth,s=(e-this.y)/this.halfHeight;return r*=r,s*=s,r+s<=1}strokeContains(t,e,r,s=.5){let{halfWidth:n,halfHeight:o}=this;if(n<=0||o<=0)return!1;let a=r*(1-s),l=r-a,h=n-l,c=o-l,u=n+a,d=o+a,f=t-this.x,p=e-this.y,x=f*f/(h*h)+p*p/(c*c),m=f*f/(u*u)+p*p/(d*d);return x>1&&m<=1}getBounds(t){return t||(t=new Ht),t.x=this.x-this.halfWidth,t.y=this.y-this.halfHeight,t.width=this.halfWidth*2,t.height=this.halfHeight*2,t}copyFrom(t){return this.x=t.x,this.y=t.y,this.halfWidth=t.halfWidth,this.halfHeight=t.halfHeight,this}copyTo(t){return t.copyFrom(this),t}toString(){return`[pixi.js/math:Ellipse x=${this.x} y=${this.y} halfWidth=${this.halfWidth} halfHeight=${this.halfHeight}]`}}});function my(i,t,e,r,s,n){let o=i-e,a=t-r,l=s-e,h=n-r,c=o*l+a*h,u=l*l+h*h,d=-1;u!==0&&(d=c/u);let f,p;d<0?(f=e,p=r):d>1?(f=s,p=n):(f=e+d*l,p=r+d*h);let x=i-f,m=t-p;return x*x+m*m}var gy=g(()=>{"use strict"});var AS,kS,xn,xy=g(()=>{Le();gy();rr();xn=class i{constructor(...t){this.type="polygon";let e=Array.isArray(t[0])?t[0]:t;if(typeof e[0]!="number"){let r=[];for(let s=0,n=e.length;s<n;s++)r.push(e[s].x,e[s].y);e=r}this.points=e,this.closePath=!0}isClockwise(){let t=0,e=this.points,r=e.length;for(let s=0;s<r;s+=2){let n=e[s],o=e[s+1],a=e[(s+2)%r],l=e[(s+3)%r];t+=(a-n)*(l+o)}return t<0}containsPolygon(t){let e=this.getBounds(AS),r=t.getBounds(kS);if(!e.containsRect(r))return!1;let s=t.points;for(let n=0;n<s.length;n+=2){let o=s[n],a=s[n+1];if(!this.contains(o,a))return!1}return!0}clone(){let t=this.points.slice(),e=new i(t);return e.closePath=this.closePath,e}contains(t,e){let r=!1,s=this.points.length/2;for(let n=0,o=s-1;n<s;o=n++){let a=this.points[n*2],l=this.points[n*2+1],h=this.points[o*2],c=this.points[o*2+1];l>e!=c>e&&t<(h-a)*((e-l)/(c-l))+a&&(r=!r)}return r}strokeContains(t,e,r,s=.5){let n=r*r,o=n*(1-s),a=n-o,{points:l}=this,h=l.length-(this.closePath?0:2);for(let c=0;c<h;c+=2){let u=l[c],d=l[c+1],f=l[(c+2)%l.length],p=l[(c+3)%l.length],x=my(t,e,u,d,f,p),m=Math.sign((f-u)*(e-d)-(p-d)*(t-u));if(x<=(m<0?a:o))return!0}return!1}getBounds(t){t||(t=new Ht);let e=this.points,r=1/0,s=-1/0,n=1/0,o=-1/0;for(let a=0,l=e.length;a<l;a+=2){let h=e[a],c=e[a+1];r=h<r?h:r,s=h>s?h:s,n=c<n?c:n,o=c>o?c:o}return t.x=r,t.width=s-r,t.y=n,t.height=o-n,t}copyFrom(t){return this.points=t.points.slice(),this.closePath=t.closePath,this}copyTo(t){return t.copyFrom(this),t}toString(){return`[pixi.js/math:PolygoncloseStroke=${this.closePath}points=${this.points.reduce((t,e)=>`${t}, ${e}`,"")}]`}get lastX(){return this.points[this.points.length-2]}get lastY(){return this.points[this.points.length-1]}get x(){return Et("8.11.0","Polygon.lastX is deprecated, please use Polygon.lastX instead."),this.points[this.points.length-2]}get y(){return Et("8.11.0","Polygon.y is deprecated, please use Polygon.lastY instead."),this.points[this.points.length-1]}get startX(){return this.points[0]}get startY(){return this.points[1]}}});var Xl,Yl,_y=g(()=>{rr();Xl=(i,t,e,r,s,n,o)=>{let a=i-e,l=t-r,h=Math.sqrt(a*a+l*l);return h>=s-n&&h<=s+o},Yl=class i{constructor(t=0,e=0,r=0,s=0,n=20){this.type="roundedRectangle",this.x=t,this.y=e,this.width=r,this.height=s,this.radius=n}getBounds(t){return t||(t=new Ht),t.x=this.x,t.y=this.y,t.width=this.width,t.height=this.height,t}clone(){return new i(this.x,this.y,this.width,this.height,this.radius)}copyFrom(t){return this.x=t.x,this.y=t.y,this.width=t.width,this.height=t.height,this}copyTo(t){return t.copyFrom(this),t}contains(t,e){if(this.width<=0||this.height<=0)return!1;if(t>=this.x&&t<=this.x+this.width&&e>=this.y&&e<=this.y+this.height){let r=Math.max(0,Math.min(this.radius,Math.min(this.width,this.height)/2));if(e>=this.y+r&&e<=this.y+this.height-r||t>=this.x+r&&t<=this.x+this.width-r)return!0;let s=t-(this.x+r),n=e-(this.y+r),o=r*r;if(s*s+n*n<=o||(s=t-(this.x+this.width-r),s*s+n*n<=o)||(n=e-(this.y+this.height-r),s*s+n*n<=o)||(s=t-(this.x+r),s*s+n*n<=o))return!0}return!1}strokeContains(t,e,r,s=.5){let{x:n,y:o,width:a,height:l,radius:h}=this,c=r*(1-s),u=r-c,d=n+h,f=o+h,p=a-h*2,x=l-h*2,m=n+a,_=o+l;return(t>=n-c&&t<=n+u||t>=m-u&&t<=m+c)&&e>=f&&e<=f+x||(e>=o-c&&e<=o+u||e>=_-u&&e<=_+c)&&t>=d&&t<=d+p?!0:t<d&&e<f&&Xl(t,e,d,f,h,u,c)||t>m-h&&e<f&&Xl(t,e,m-h,f,h,u,c)||t>m-h&&e>_-h&&Xl(t,e,m-h,_-h,h,u,c)||t<d&&e>_-h&&Xl(t,e,d,_-h,h,u,c)}toString(){return`[pixi.js/math:RoundedRectangle x=${this.x} y=${this.y}width=${this.width} height=${this.height} radius=${this.radius}]`}}});function $l(i,t,e,r,s,n,o,a,l,h){let u=Math.min(.99,Math.max(0,h??pn.defaultOptions.bezierSmoothness)),d=(BS-u)/1;return d*=d,IS(t,e,r,s,n,o,a,l,i,d),i}function IS(i,t,e,r,s,n,o,a,l,h){od(i,t,e,r,s,n,o,a,l,h,0),l.push(o,a)}function od(i,t,e,r,s,n,o,a,l,h,c){if(c>RS)return;let u=Math.PI,d=(i+e)/2,f=(t+r)/2,p=(e+s)/2,x=(r+n)/2,m=(s+o)/2,_=(n+a)/2,v=(d+p)/2,M=(f+x)/2,P=(p+m)/2,z=(x+_)/2,k=(v+P)/2,R=(M+z)/2;if(c>0){let mt=o-i,V=a-t,N=Math.abs((e-o)*V-(r-a)*mt),j=Math.abs((s-o)*V-(n-a)*mt),nt,ht;if(N>jl&&j>jl){if((N+j)*(N+j)<=h*(mt*mt+V*V)){if(_n<nd){l.push(k,R);return}let $=Math.atan2(n-r,s-e);if(nt=Math.abs($-Math.atan2(r-t,e-i)),ht=Math.abs(Math.atan2(a-n,o-s)-$),nt>=u&&(nt=2*u-nt),ht>=u&&(ht=2*u-ht),nt+ht<_n){l.push(k,R);return}if(Ss!==0){if(nt>Ss){l.push(e,r);return}if(ht>Ss){l.push(s,n);return}}}}else if(N>jl){if(N*N<=h*(mt*mt+V*V)){if(_n<nd){l.push(k,R);return}if(nt=Math.abs(Math.atan2(n-r,s-e)-Math.atan2(r-t,e-i)),nt>=u&&(nt=2*u-nt),nt<_n){l.push(e,r),l.push(s,n);return}if(Ss!==0&&nt>Ss){l.push(e,r);return}}}else if(j>jl){if(j*j<=h*(mt*mt+V*V)){if(_n<nd){l.push(k,R);return}if(nt=Math.abs(Math.atan2(a-n,o-s)-Math.atan2(n-r,s-e)),nt>=u&&(nt=2*u-nt),nt<_n){l.push(e,r),l.push(s,n);return}if(Ss!==0&&nt>Ss){l.push(s,n);return}}}else if(mt=k-(i+o)/2,V=R-(t+a)/2,mt*mt+V*V<=h){l.push(k,R);return}}od(i,t,d,f,v,M,k,R,l,h,c+1),od(k,R,P,z,m,_,o,a,l,h,c+1)}var RS,jl,BS,nd,_n,Ss,ad=g(()=>{Fl();RS=8,jl=11920929e-14,BS=1,nd=.01,_n=0,Ss=0});function by(i,t,e,r,s,n,o,a){let h=Math.min(.99,Math.max(0,a??pn.defaultOptions.bezierSmoothness)),c=(DS-h)/1;return c*=c,OS(t,e,r,s,n,o,i,c),i}function OS(i,t,e,r,s,n,o,a){ld(o,i,t,e,r,s,n,a,0),o.push(s,n)}function ld(i,t,e,r,s,n,o,a,l){if(l>FS)return;let h=Math.PI,c=(t+r)/2,u=(e+s)/2,d=(r+n)/2,f=(s+o)/2,p=(c+d)/2,x=(u+f)/2,m=n-t,_=o-e,v=Math.abs((r-n)*_-(s-o)*m);if(v>GS){if(v*v<=a*(m*m+_*_)){if(yy<US){i.push(p,x);return}let M=Math.abs(Math.atan2(o-s,n-r)-Math.atan2(s-e,r-t));if(M>=h&&(M=2*h-M),M<yy){i.push(p,x);return}}}else if(m=p-(t+n)/2,_=x-(e+o)/2,m*m+_*_<=a){i.push(p,x);return}ld(i,t,e,c,u,p,x,a,l+1),ld(i,p,x,d,f,n,o,a,l+1)}var FS,GS,DS,US,yy,vy=g(()=>{Fl();FS=8,GS=11920929e-14,DS=1,US=.01,yy=0});function Kl(i,t,e,r,s,n,o,a){let l=Math.abs(s-n);(!o&&s>n||o&&n>s)&&(l=2*Math.PI-l),a||(a=Math.max(6,Math.floor(6*Math.pow(r,1/3)*(l/Math.PI)))),a=Math.max(a,3);let h=l/a,c=s;h*=o?-1:1;for(let u=0;u<a+1;u++){let d=Math.cos(c),f=Math.sin(c),p=t+d*r,x=e+f*r;i.push(p,x),c+=h}}var cd=g(()=>{"use strict"});function Ty(i,t,e,r,s,n){let o=i[i.length-2],l=i[i.length-1]-e,h=o-t,c=s-e,u=r-t,d=Math.abs(l*u-h*c);if(d<1e-8||n===0){(i[i.length-2]!==t||i[i.length-1]!==e)&&i.push(t,e);return}let f=l*l+h*h,p=c*c+u*u,x=l*c+h*u,m=n*Math.sqrt(f)/d,_=n*Math.sqrt(p)/d,v=m*x/f,M=_*x/p,P=m*u+_*h,z=m*c+_*l,k=h*(_+v),R=l*(_+v),mt=u*(m+M),V=c*(m+M),N=Math.atan2(R-z,k-P),j=Math.atan2(V-z,mt-P);Kl(i,P+t,z+e,n,N,j,h*c>u*l)}var Sy=g(()=>{cd()});function LS(i,t){let e=t===-1.5707963267948966?-.551915024494:1.3333333333333333*Math.tan(t/4),r=t===1.5707963267948966?.551915024494:e,s=Math.cos(i),n=Math.sin(i),o=Math.cos(i+t),a=Math.sin(i+t);return[{x:s-n*r,y:n+s*r},{x:o+a*r,y:a-o*r},{x:o,y:a}]}function My(i,t,e,r,s,n,o,a=0,l=0,h=0){if(n===0||o===0)return;let c=Math.sin(a*Io/360),u=Math.cos(a*Io/360),d=u*(t-r)/2+c*(e-s)/2,f=-c*(t-r)/2+u*(e-s)/2;if(d===0&&f===0)return;n=Math.abs(n),o=Math.abs(o);let p=Math.pow(d,2)/Math.pow(n,2)+Math.pow(f,2)/Math.pow(o,2);p>1&&(n*=Math.sqrt(p),o*=Math.sqrt(p)),NS(t,e,r,s,n,o,l,h,c,u,d,f,hd);let{ang1:x,ang2:m}=hd,{centerX:_,centerY:v}=hd,M=Math.abs(m)/(Io/4);Math.abs(1-M)<1e-7&&(M=1);let P=Math.max(Math.ceil(M),1);m/=P;let z=i[i.length-2],k=i[i.length-1],R={x:0,y:0};for(let mt=0;mt<P;mt++){let V=LS(x,m),{x:N,y:j}=ud(V[0],n,o,u,c,_,v,R),{x:nt,y:ht}=ud(V[1],n,o,u,c,_,v,R),{x:$,y:xt}=ud(V[2],n,o,u,c,_,v,R);$l(i,z,k,N,j,nt,ht,$,xt),z=$,k=xt,x+=m}}var Io,hd,ud,wy,NS,Ey=g(()=>{ad();Io=Math.PI*2,hd={centerX:0,centerY:0,ang1:0,ang2:0},ud=({x:i,y:t},e,r,s,n,o,a,l)=>{i*=e,t*=r;let h=s*i-n*t,c=n*i+s*t;return l.x=h+o,l.y=c+a,l};wy=(i,t,e,r)=>{let s=i*r-t*e<0?-1:1,n=i*e+t*r;return n>1&&(n=1),n<-1&&(n=-1),s*Math.acos(n)},NS=(i,t,e,r,s,n,o,a,l,h,c,u,d)=>{let f=Math.pow(s,2),p=Math.pow(n,2),x=Math.pow(c,2),m=Math.pow(u,2),_=f*p-f*m-p*x;_<0&&(_=0),_/=f*m+p*x,_=Math.sqrt(_)*(o===a?-1:1);let v=_*s/n*u,M=_*-n/s*c,P=h*v-l*M+(i+e)/2,z=l*v+h*M+(t+r)/2,k=(c-v)/s,R=(u-M)/n,mt=(-c-v)/s,V=(-u-M)/n,N=wy(1,0,k,R),j=wy(k,R,mt,V);a===0&&j>0&&(j-=Io),a===1&&j<0&&(j+=Io),d.centerX=P,d.centerY=z,d.ang1=N,d.ang2=j}});function Py(i,t,e){let r=(o,a)=>{let l=a.x-o.x,h=a.y-o.y,c=Math.sqrt(l*l+h*h),u=l/c,d=h/c;return{len:c,nx:u,ny:d}},s=(o,a)=>{o===0?i.moveTo(a.x,a.y):i.lineTo(a.x,a.y)},n=t[t.length-1];for(let o=0;o<t.length;o++){let a=t[o%t.length],l=a.radius??e;if(l<=0){s(o,a),n=a;continue}let h=t[(o+1)%t.length],c=r(a,n),u=r(a,h);if(c.len<1e-4||u.len<1e-4){s(o,a),n=a;continue}let d=Math.asin(c.nx*u.ny-c.ny*u.nx),f=1,p=!1;c.nx*u.nx-c.ny*-u.ny<0?d<0?d=Math.PI+d:(d=Math.PI-d,f=-1,p=!0):d>0&&(f=-1,p=!0);let x=d/2,m,_=Math.abs(Math.cos(x)*l/Math.sin(x));_>Math.min(c.len/2,u.len/2)?(_=Math.min(c.len/2,u.len/2),m=Math.abs(_*Math.sin(x)/Math.cos(x))):m=l;let v=a.x+u.nx*_+-u.ny*m*f,M=a.y+u.ny*_+u.nx*m*f,P=Math.atan2(c.ny,c.nx)+Math.PI/2*f,z=Math.atan2(u.ny,u.nx)-Math.PI/2*f;o===0&&i.moveTo(v+Math.cos(P)*m,M+Math.sin(P)*m),i.arc(v,M,m,P,z,p),n=a}}function Cy(i,t,e,r){let s=(a,l)=>Math.sqrt((a.x-l.x)**2+(a.y-l.y)**2),n=(a,l,h)=>({x:a.x+(l.x-a.x)*h,y:a.y+(l.y-a.y)*h}),o=t.length;for(let a=0;a<o;a++){let l=t[(a+1)%o],h=l.radius??e;if(h<=0){a===0?i.moveTo(l.x,l.y):i.lineTo(l.x,l.y);continue}let c=t[a],u=t[(a+2)%o],d=s(c,l),f;if(d<1e-4)f=l;else{let m=Math.min(d/2,h);f=n(l,c,m/d)}let p=s(u,l),x;if(p<1e-4)x=l;else{let m=Math.min(p/2,h);x=n(l,u,m/p)}a===0?i.moveTo(f.x,f.y):i.lineTo(f.x,f.y),i.quadraticCurveTo(l.x,l.y,x.x,x.y,r)}}var Ay=g(()=>{"use strict"});var HS,ql,ky=g(()=>{fy();py();xy();rr();_y();mr();ad();vy();cd();Sy();Ey();Ay();HS=new Ht,ql=class{constructor(t){this.shapePrimitives=[],this._currentPoly=null,this._bounds=new _e,this._graphicsPath2D=t,this.signed=t.checkForHoles}moveTo(t,e){return this.startPoly(t,e),this}lineTo(t,e){this._ensurePoly();let r=this._currentPoly.points,s=r[r.length-2],n=r[r.length-1];return(s!==t||n!==e)&&r.push(t,e),this}arc(t,e,r,s,n,o){this._ensurePoly(!1);let a=this._currentPoly.points;return Kl(a,t,e,r,s,n,o),this}arcTo(t,e,r,s,n){this._ensurePoly();let o=this._currentPoly.points;return Ty(o,t,e,r,s,n),this}arcToSvg(t,e,r,s,n,o,a){let l=this._currentPoly.points;return My(l,this._currentPoly.lastX,this._currentPoly.lastY,o,a,t,e,r,s,n),this}bezierCurveTo(t,e,r,s,n,o,a){this._ensurePoly();let l=this._currentPoly;return $l(this._currentPoly.points,l.lastX,l.lastY,t,e,r,s,n,o,a),this}quadraticCurveTo(t,e,r,s,n){this._ensurePoly();let o=this._currentPoly;return by(this._currentPoly.points,o.lastX,o.lastY,t,e,r,s,n),this}closePath(){return this.endPoly(!0),this}addPath(t,e){this.endPoly(),e&&!e.isIdentity()&&(t=t.clone(!0),t.transform(e));let r=this.shapePrimitives,s=r.length;for(let n=0;n<t.instructions.length;n++){let o=t.instructions[n];this[o.action](...o.data)}if(t.checkForHoles&&r.length-s>1){let n=null;for(let o=s;o<r.length;o++){let a=r[o];if(a.shape.type==="polygon"){let l=a.shape,h=n?.shape;h&&h.containsPolygon(l)?(n.holes||(n.holes=[]),n.holes.push(a),r.copyWithin(o,o+1),r.length--,o--):n=a}}}return this}finish(t=!1){this.endPoly(t)}rect(t,e,r,s,n){return this.drawShape(new Ht(t,e,r,s),n),this}circle(t,e,r,s){return this.drawShape(new zl(t,e,r),s),this}poly(t,e,r){let s=new xn(t);return s.closePath=e,this.drawShape(s,r),this}regularPoly(t,e,r,s,n=0,o){s=Math.max(s|0,3);let a=-1*Math.PI/2+n,l=Math.PI*2/s,h=[];for(let c=0;c<s;c++){let u=a-c*l;h.push(t+r*Math.cos(u),e+r*Math.sin(u))}return this.poly(h,!0,o),this}roundPoly(t,e,r,s,n,o=0,a){if(s=Math.max(s|0,3),n<=0)return this.regularPoly(t,e,r,s,o);let l=r*Math.sin(Math.PI/s)-.001;n=Math.min(n,l);let h=-1*Math.PI/2+o,c=Math.PI*2/s,u=(s-2)*Math.PI/s/2;for(let d=0;d<s;d++){let f=d*c+h,p=t+r*Math.cos(f),x=e+r*Math.sin(f),m=f+Math.PI+u,_=f-Math.PI-u,v=p+n*Math.cos(m),M=x+n*Math.sin(m),P=p+n*Math.cos(_),z=x+n*Math.sin(_);d===0?this.moveTo(v,M):this.lineTo(v,M),this.quadraticCurveTo(p,x,P,z,a)}return this.closePath()}roundShape(t,e,r=!1,s){return t.length<3?this:(r?Cy(this,t,e,s):Py(this,t,e),this.closePath())}filletRect(t,e,r,s,n){if(n===0)return this.rect(t,e,r,s);let o=Math.min(r,s)/2,a=Math.min(o,Math.max(-o,n)),l=t+r,h=e+s,c=a<0?-a:0,u=Math.abs(a);return this.moveTo(t,e+u).arcTo(t+c,e+c,t+u,e,u).lineTo(l-u,e).arcTo(l-c,e+c,l,e+u,u).lineTo(l,h-u).arcTo(l-c,h-c,t+r-u,h,u).lineTo(t+u,h).arcTo(t+c,h-c,t,h-u,u).closePath()}chamferRect(t,e,r,s,n,o){if(n<=0)return this.rect(t,e,r,s);let a=Math.min(n,Math.min(r,s)/2),l=t+r,h=e+s,c=[t+a,e,l-a,e,l,e+a,l,h-a,l-a,h,t+a,h,t,h-a,t,e+a];for(let u=c.length-1;u>=2;u-=2)c[u]===c[u-2]&&c[u-1]===c[u-3]&&c.splice(u-1,2);return this.poly(c,!0,o)}ellipse(t,e,r,s,n){return this.drawShape(new Vl(t,e,r,s),n),this}roundRect(t,e,r,s,n,o){return this.drawShape(new Yl(t,e,r,s,n),o),this}drawShape(t,e){return this.endPoly(),this.shapePrimitives.push({shape:t,transform:e}),this}startPoly(t,e){let r=this._currentPoly;return r&&this.endPoly(),r=new xn,r.points.push(t,e),this._currentPoly=r,this}endPoly(t=!1){let e=this._currentPoly;return e&&e.points.length>2&&(e.closePath=t,this.shapePrimitives.push({shape:e})),this._currentPoly=null,this}_ensurePoly(t=!0){if(!this._currentPoly&&(this._currentPoly=new xn,t)){let e=this.shapePrimitives[this.shapePrimitives.length-1];if(e){let r=e.shape.x,s=e.shape.y;if(e.transform&&!e.transform.isIdentity()){let n=e.transform,o=r;r=n.a*r+n.c*s+n.tx,s=n.b*o+n.d*s+n.ty}this._currentPoly.points.push(r,s)}else this._currentPoly.points.push(0,0)}}buildPath(){let t=this._graphicsPath2D;this.shapePrimitives.length=0,this._currentPoly=null;for(let e=0;e<t.instructions.length;e++){let r=t.instructions[e];this[r.action](...r.data)}this.finish()}get bounds(){let t=this._bounds;t.clear();let e=this.shapePrimitives;for(let r=0;r<e.length;r++){let s=e[r],n=s.shape.getBounds(HS);s.transform?t.addRect(n,s.transform):t.addRect(n)}return t}}});function Fo(i,t){return i?i.prepend(t):t.clone()}var Ur,Zl=g(()=>{Xr();Ke();Ge();dy();ky();Ur=class i{constructor(t,e=!1){this.instructions=[],this.uid=Lt("graphicsPath"),this._dirty=!0,this.checkForHoles=e,typeof t=="string"?uy(t,this):this.instructions=t?.slice()??[]}get shapePath(){return this._shapePath||(this._shapePath=new ql(this)),this._dirty&&(this._dirty=!1,this._shapePath.buildPath()),this._shapePath}addPath(t,e){return t=t.clone(),this.instructions.push({action:"addPath",data:[t,e]}),this._dirty=!0,this}arc(...t){return this.instructions.push({action:"arc",data:t}),this._dirty=!0,this}arcTo(...t){return this.instructions.push({action:"arcTo",data:t}),this._dirty=!0,this}arcToSvg(...t){return this.instructions.push({action:"arcToSvg",data:t}),this._dirty=!0,this}bezierCurveTo(...t){return this.instructions.push({action:"bezierCurveTo",data:t}),this._dirty=!0,this}bezierCurveToShort(t,e,r,s,n){let o=this.instructions[this.instructions.length-1],a=this.getLastPoint(ie.shared),l=0,h=0;if(!o||o.action!=="bezierCurveTo")l=a.x,h=a.y;else{l=o.data[2],h=o.data[3];let c=a.x,u=a.y;l=c+(c-l),h=u+(u-h)}return this.instructions.push({action:"bezierCurveTo",data:[l,h,t,e,r,s,n]}),this._dirty=!0,this}closePath(){return this.instructions.push({action:"closePath",data:[]}),this._dirty=!0,this}ellipse(...t){return this.instructions.push({action:"ellipse",data:t}),this._dirty=!0,this}lineTo(...t){return this.instructions.push({action:"lineTo",data:t}),this._dirty=!0,this}moveTo(...t){return this.instructions.push({action:"moveTo",data:t}),this}quadraticCurveTo(...t){return this.instructions.push({action:"quadraticCurveTo",data:t}),this._dirty=!0,this}quadraticCurveToShort(t,e,r){let s=this.instructions[this.instructions.length-1],n=this.getLastPoint(ie.shared),o=0,a=0;if(!s||s.action!=="quadraticCurveTo")o=n.x,a=n.y;else{o=s.data[0],a=s.data[1];let l=n.x,h=n.y;o=l+(l-o),a=h+(h-a)}return this.instructions.push({action:"quadraticCurveTo",data:[o,a,t,e,r]}),this._dirty=!0,this}rect(t,e,r,s,n){return this.instructions.push({action:"rect",data:[t,e,r,s,n]}),this._dirty=!0,this}circle(t,e,r,s){return this.instructions.push({action:"circle",data:[t,e,r,s]}),this._dirty=!0,this}roundRect(...t){return this.instructions.push({action:"roundRect",data:t}),this._dirty=!0,this}poly(...t){return this.instructions.push({action:"poly",data:t}),this._dirty=!0,this}regularPoly(...t){return this.instructions.push({action:"regularPoly",data:t}),this._dirty=!0,this}roundPoly(...t){return this.instructions.push({action:"roundPoly",data:t}),this._dirty=!0,this}roundShape(...t){return this.instructions.push({action:"roundShape",data:t}),this._dirty=!0,this}filletRect(...t){return this.instructions.push({action:"filletRect",data:t}),this._dirty=!0,this}chamferRect(...t){return this.instructions.push({action:"chamferRect",data:t}),this._dirty=!0,this}star(t,e,r,s,n,o,a){n||(n=s/2);let l=-1*Math.PI/2+o,h=r*2,c=Math.PI*2/h,u=[];for(let d=0;d<h;d++){let f=d%2?n:s,p=d*c+l;u.push(t+f*Math.cos(p),e+f*Math.sin(p))}return this.poly(u,!0,a),this}clone(t=!1){let e=new i;if(e.checkForHoles=this.checkForHoles,!t)e.instructions=this.instructions.slice();else for(let r=0;r<this.instructions.length;r++){let s=this.instructions[r];e.instructions.push({action:s.action,data:s.data.slice()})}return e}clear(){return this.instructions.length=0,this._dirty=!0,this}transform(t){if(t.isIdentity())return this;let e=t.a,r=t.b,s=t.c,n=t.d,o=t.tx,a=t.ty,l=0,h=0,c=0,u=0,d=0,f=0,p=0,x=0;for(let m=0;m<this.instructions.length;m++){let _=this.instructions[m],v=_.data;switch(_.action){case"moveTo":case"lineTo":l=v[0],h=v[1],v[0]=e*l+s*h+o,v[1]=r*l+n*h+a;break;case"bezierCurveTo":c=v[0],u=v[1],d=v[2],f=v[3],l=v[4],h=v[5],v[0]=e*c+s*u+o,v[1]=r*c+n*u+a,v[2]=e*d+s*f+o,v[3]=r*d+n*f+a,v[4]=e*l+s*h+o,v[5]=r*l+n*h+a;break;case"quadraticCurveTo":c=v[0],u=v[1],l=v[2],h=v[3],v[0]=e*c+s*u+o,v[1]=r*c+n*u+a,v[2]=e*l+s*h+o,v[3]=r*l+n*h+a;break;case"arcToSvg":l=v[5],h=v[6],p=v[0],x=v[1],v[0]=e*p+s*x,v[1]=r*p+n*x,v[5]=e*l+s*h+o,v[6]=r*l+n*h+a;break;case"circle":v[4]=Fo(v[3],t);break;case"rect":v[4]=Fo(v[4],t);break;case"ellipse":v[8]=Fo(v[8],t);break;case"roundRect":v[5]=Fo(v[5],t);break;case"addPath":v[0].transform(t);break;case"poly":v[2]=Fo(v[2],t);break;default:Pt("unknown transform action",_.action);break}}return this._dirty=!0,this}get bounds(){return this.shapePath.bounds}getLastPoint(t){let e=this.instructions.length-1,r=this.instructions[e];if(!r)return t.x=0,t.y=0,t;for(;r.action==="closePath";){if(e--,e<0)return t.x=0,t.y=0,t;r=this.instructions[e]}switch(r.action){case"moveTo":case"lineTo":t.x=r.data[0],t.y=r.data[1];break;case"quadraticCurveTo":t.x=r.data[2],t.y=r.data[3];break;case"bezierCurveTo":t.x=r.data[4],t.y=r.data[5];break;case"arc":case"arcToSvg":t.x=r.data[5],t.y=r.data[6];break;case"addPath":r.data[0].getLastPoint(t);break}return t}}});function Ue(i,t,e){let r=i.getAttribute(t);return r?Number(r):e}var dd=g(()=>{"use strict"});function Ry(i,t){let e=i.querySelectorAll("defs");for(let r=0;r<e.length;r++){let s=e[r];for(let n=0;n<s.children.length;n++){let o=s.children[n];switch(o.nodeName.toLowerCase()){case"lineargradient":t.defs[o.id]=WS(o);break;case"radialgradient":t.defs[o.id]=zS(o);break;default:break}}}}function WS(i){let t=Ue(i,"x1",0),e=Ue(i,"y1",0),r=Ue(i,"x2",1),s=Ue(i,"y2",0),n=i.getAttribute("gradientUnits")||"objectBoundingBox",o=new Sr(t,e,r,s,n==="objectBoundingBox"?"local":"global");for(let a=0;a<i.children.length;a++){let l=i.children[a],h=Ue(l,"offset",0),c=Jt.shared.setValue(l.getAttribute("stop-color")).toNumber();o.addColorStop(h,c)}return o}function zS(i){return Pt("[SVG Parser] Radial gradients are not yet supported"),new Sr(0,0,1,0)}var By=g(()=>{fr();Ge();fn();dd()});function fd(i){let t=i.match(/url\s*\(\s*['"]?\s*#([^'"\s)]+)\s*['"]?\s*\)/i);return t?t[1]:""}var Iy=g(()=>{"use strict"});function pd(i,t){let e=i.getAttribute("style"),r={},s={},n={strokeStyle:r,fillStyle:s,useFill:!1,useStroke:!1};for(let o in Fy){let a=i.getAttribute(o);a&&Gy(t,n,o,a.trim())}if(e){let o=e.split(";");for(let a=0;a<o.length;a++){let l=o[a].trim(),[h,c]=l.split(":");Fy[h]&&Gy(t,n,h,c.trim())}}return{strokeStyle:n.useStroke?r:null,fillStyle:n.useFill?s:null,useFill:n.useFill,useStroke:n.useStroke}}function Gy(i,t,e,r){switch(e){case"stroke":if(r!=="none"){if(r.startsWith("url(")){let s=fd(r);t.strokeStyle.fill=i.defs[s]}else t.strokeStyle.color=Jt.shared.setValue(r).toNumber();t.useStroke=!0}break;case"stroke-width":t.strokeStyle.width=Number(r);break;case"fill":if(r!=="none"){if(r.startsWith("url(")){let s=fd(r);t.fillStyle.fill=i.defs[s]}else t.fillStyle.color=Jt.shared.setValue(r).toNumber();t.useFill=!0}break;case"fill-opacity":t.fillStyle.alpha=Number(r);break;case"stroke-opacity":t.strokeStyle.alpha=Number(r);break;case"opacity":t.fillStyle.alpha=Number(r),t.strokeStyle.alpha=Number(r);break}}var Fy,Dy=g(()=>{fr();Iy();Fy={fill:{type:"paint",default:0},"fill-opacity":{type:"number",default:1},stroke:{type:"paint",default:0},"stroke-width":{type:"number",default:1},"stroke-opacity":{type:"number",default:1},"stroke-linecap":{type:"string",default:"butt"},"stroke-linejoin":{type:"string",default:"miter"},"stroke-miterlimit":{type:"number",default:10},"stroke-dasharray":{type:"string",default:"none"},"stroke-dashoffset":{type:"number",default:0},opacity:{type:"number",default:1}}});function Uy(i){if(i.length<=2)return!0;let t=i.map(a=>a.area).sort((a,l)=>l-a),[e,r]=t,s=t[t.length-1],n=e/r,o=r/s;return!(n>3&&o<2)}var Oy=g(()=>{"use strict"});function Ly(i){return i.split(/(?=[Mm])/).filter(r=>r.trim().length>0)}function Ny(i){let t=i.match(/[-+]?[0-9]*\.?[0-9]+/g);if(!t||t.length<4)return 0;let e=t.map(Number),r=[],s=[];for(let c=0;c<e.length;c+=2)c+1<e.length&&(r.push(e[c]),s.push(e[c+1]));if(r.length===0||s.length===0)return 0;let n=Math.min(...r),o=Math.max(...r),a=Math.min(...s),l=Math.max(...s);return(o-n)*(l-a)}function md(i,t){let e=new Ur(i,!1);for(let r of e.instructions)t.instructions.push(r)}var Hy=g(()=>{Zl()});function Wy(i,t){if(typeof i=="string"){let o=document.createElement("div");o.innerHTML=i.trim(),i=o.querySelector("svg")}let e={context:t,defs:{},path:new Ur};Ry(i,e);let r=i.children,{fillStyle:s,strokeStyle:n}=pd(i,e);for(let o=0;o<r.length;o++){let a=r[o];a.nodeName.toLowerCase()!=="defs"&&zy(a,e,s,n)}return t}function zy(i,t,e,r){let s=i.children,{fillStyle:n,strokeStyle:o}=pd(i,t);n&&e?e={...e,...n}:n&&(e=n),o&&r?r={...r,...o}:o&&(r=o);let a=!e&&!r;a&&(e={color:0});let l,h,c,u,d,f,p,x,m,_,v,M,P,z,k,R,mt;switch(i.nodeName.toLowerCase()){case"path":{z=i.getAttribute("d");let V=i.getAttribute("fill-rule"),N=Ly(z),j=V==="evenodd",nt=N.length>1;if(j&&nt){let $=N.map(Y=>({path:Y,area:Ny(Y)}));if($.sort((Y,ut)=>ut.area-Y.area),N.length>3||!Uy($))for(let Y=0;Y<$.length;Y++){let ut=$[Y],Dt=Y===0;t.context.beginPath();let w=new Ur(void 0,!0);md(ut.path,w),t.context.path(w),Dt?(e&&t.context.fill(e),r&&t.context.stroke(r)):t.context.cut()}else for(let Y=0;Y<$.length;Y++){let ut=$[Y],Dt=Y%2===1;t.context.beginPath();let w=new Ur(void 0,!0);md(ut.path,w),t.context.path(w),Dt?t.context.cut():(e&&t.context.fill(e),r&&t.context.stroke(r))}}else{let $=V?V==="evenodd":!0;k=new Ur(z,$),t.context.path(k),e&&t.context.fill(e),r&&t.context.stroke(r)}break}case"circle":p=Ue(i,"cx",0),x=Ue(i,"cy",0),m=Ue(i,"r",0),t.context.ellipse(p,x,m,m),e&&t.context.fill(e),r&&t.context.stroke(r);break;case"rect":l=Ue(i,"x",0),h=Ue(i,"y",0),R=Ue(i,"width",0),mt=Ue(i,"height",0),_=Ue(i,"rx",0),v=Ue(i,"ry",0),_||v?t.context.roundRect(l,h,R,mt,_||v):t.context.rect(l,h,R,mt),e&&t.context.fill(e),r&&t.context.stroke(r);break;case"ellipse":p=Ue(i,"cx",0),x=Ue(i,"cy",0),_=Ue(i,"rx",0),v=Ue(i,"ry",0),t.context.beginPath(),t.context.ellipse(p,x,_,v),e&&t.context.fill(e),r&&t.context.stroke(r);break;case"line":c=Ue(i,"x1",0),u=Ue(i,"y1",0),d=Ue(i,"x2",0),f=Ue(i,"y2",0),t.context.beginPath(),t.context.moveTo(c,u),t.context.lineTo(d,f),r&&t.context.stroke(r);break;case"polygon":P=i.getAttribute("points"),M=P.match(/\d+/g).map(V=>parseInt(V,10)),t.context.poly(M,!0),e&&t.context.fill(e),r&&t.context.stroke(r);break;case"polyline":P=i.getAttribute("points"),M=P.match(/\d+/g).map(V=>parseInt(V,10)),t.context.poly(M,!1),r&&t.context.stroke(r);break;case"g":case"svg":break;default:{Pt(`[SVG parser] <${i.nodeName}> elements unsupported`);break}}a&&(e=null);for(let V=0;V<s.length;V++)zy(s[V],t,e,r)}var Vy=g(()=>{Ge();Zl();By();dd();Dy();Oy();Hy()});function VS(i){return Jt.isColorLike(i)}function Xy(i){return i instanceof wi}function Yy(i){return i instanceof Sr}function XS(i){return i instanceof lt}function YS(i,t,e){let r=Jt.shared.setValue(t??0);return i.color=r.toNumber(),i.alpha=r.alpha===1?e.alpha:r.alpha,i.texture=lt.WHITE,{...e,...i}}function jS(i,t,e){return i.texture=t,{...e,...i}}function jy(i,t,e){return i.fill=t,i.color=16777215,i.texture=t.texture,i.matrix=t.transform,{...e,...i}}function $y(i,t,e){return t.buildGradient(),i.fill=t,i.color=16777215,i.texture=t.texture,i.matrix=t.transform,i.textureSpace=t.textureSpace,{...e,...i}}function $S(i,t){let e={...t,...i},r=Jt.shared.setValue(e.color);return e.alpha*=r.alpha,e.color=r.toNumber(),e}function Mi(i,t){if(i==null)return null;let e={},r=i;return VS(i)?YS(e,i,t):XS(i)?jS(e,i,t):Xy(i)?jy(e,i,t):Yy(i)?$y(e,i,t):r.fill&&Xy(r.fill)?jy(r,r.fill,t):r.fill&&Yy(r.fill)?$y(r,r.fill,t):$S(r,t)}function yn(i,t){let{width:e,alignment:r,miterLimit:s,cap:n,join:o,pixelLine:a,...l}=t,h=Mi(i,l);return h?{width:e,alignment:r,miterLimit:s,cap:n,join:o,pixelLine:a,...h}:null}var gd=g(()=>{fr();Pe();fn();Wl()});var KS,Ky,xd,Ir,_d=g(()=>{or();fr();ne();Xr();Pe();Ke();Le();mr();Zl();Vy();gd();KS=new ie,Ky=new it,xd=class di extends ge{constructor(){super(...arguments),this.uid=Lt("graphicsContext"),this.dirty=!0,this.batchMode="auto",this.instructions=[],this._activePath=new Ur,this._transform=new it,this._fillStyle={...di.defaultFillStyle},this._strokeStyle={...di.defaultStrokeStyle},this._stateStack=[],this._tick=0,this._bounds=new _e,this._boundsDirty=!0}clone(){let t=new di;return t.batchMode=this.batchMode,t.instructions=this.instructions.slice(),t._activePath=this._activePath.clone(),t._transform=this._transform.clone(),t._fillStyle={...this._fillStyle},t._strokeStyle={...this._strokeStyle},t._stateStack=this._stateStack.slice(),t._bounds=this._bounds.clone(),t._boundsDirty=!0,t}get fillStyle(){return this._fillStyle}set fillStyle(t){this._fillStyle=Mi(t,di.defaultFillStyle)}get strokeStyle(){return this._strokeStyle}set strokeStyle(t){this._strokeStyle=yn(t,di.defaultStrokeStyle)}setFillStyle(t){return this._fillStyle=Mi(t,di.defaultFillStyle),this}setStrokeStyle(t){return this._strokeStyle=Mi(t,di.defaultStrokeStyle),this}texture(t,e,r,s,n,o){return this.instructions.push({action:"texture",data:{image:t,dx:r||0,dy:s||0,dw:n||t.frame.width,dh:o||t.frame.height,transform:this._transform.clone(),alpha:this._fillStyle.alpha,style:e?Jt.shared.setValue(e).toNumber():16777215}}),this.onUpdate(),this}beginPath(){return this._activePath=new Ur,this}fill(t,e){let r,s=this.instructions[this.instructions.length-1];return this._tick===0&&s?.action==="stroke"?r=s.data.path:r=this._activePath.clone(),r?(t!=null&&(e!==void 0&&typeof t=="number"&&(Et(Nt,"GraphicsContext.fill(color, alpha) is deprecated, use GraphicsContext.fill({ color, alpha }) instead"),t={color:t,alpha:e}),this._fillStyle=Mi(t,di.defaultFillStyle)),this.instructions.push({action:"fill",data:{style:this.fillStyle,path:r}}),this.onUpdate(),this._initNextPathLocation(),this._tick=0,this):this}_initNextPathLocation(){let{x:t,y:e}=this._activePath.getLastPoint(ie.shared);this._activePath.clear(),this._activePath.moveTo(t,e)}stroke(t){let e,r=this.instructions[this.instructions.length-1];return this._tick===0&&r?.action==="fill"?e=r.data.path:e=this._activePath.clone(),e?(t!=null&&(this._strokeStyle=yn(t,di.defaultStrokeStyle)),this.instructions.push({action:"stroke",data:{style:this.strokeStyle,path:e}}),this.onUpdate(),this._initNextPathLocation(),this._tick=0,this):this}cut(){for(let t=0;t<2;t++){let e=this.instructions[this.instructions.length-1-t],r=this._activePath.clone();if(e&&(e.action==="stroke"||e.action==="fill"))if(e.data.hole)e.data.hole.addPath(r);else{e.data.hole=r;break}}return this._initNextPathLocation(),this}arc(t,e,r,s,n,o){this._tick++;let a=this._transform;return this._activePath.arc(a.a*t+a.c*e+a.tx,a.b*t+a.d*e+a.ty,r,s,n,o),this}arcTo(t,e,r,s,n){this._tick++;let o=this._transform;return this._activePath.arcTo(o.a*t+o.c*e+o.tx,o.b*t+o.d*e+o.ty,o.a*r+o.c*s+o.tx,o.b*r+o.d*s+o.ty,n),this}arcToSvg(t,e,r,s,n,o,a){this._tick++;let l=this._transform;return this._activePath.arcToSvg(t,e,r,s,n,l.a*o+l.c*a+l.tx,l.b*o+l.d*a+l.ty),this}bezierCurveTo(t,e,r,s,n,o,a){this._tick++;let l=this._transform;return this._activePath.bezierCurveTo(l.a*t+l.c*e+l.tx,l.b*t+l.d*e+l.ty,l.a*r+l.c*s+l.tx,l.b*r+l.d*s+l.ty,l.a*n+l.c*o+l.tx,l.b*n+l.d*o+l.ty,a),this}closePath(){return this._tick++,this._activePath?.closePath(),this}ellipse(t,e,r,s){return this._tick++,this._activePath.ellipse(t,e,r,s,this._transform.clone()),this}circle(t,e,r){return this._tick++,this._activePath.circle(t,e,r,this._transform.clone()),this}path(t){return this._tick++,this._activePath.addPath(t,this._transform.clone()),this}lineTo(t,e){this._tick++;let r=this._transform;return this._activePath.lineTo(r.a*t+r.c*e+r.tx,r.b*t+r.d*e+r.ty),this}moveTo(t,e){this._tick++;let r=this._transform,s=this._activePath.instructions,n=r.a*t+r.c*e+r.tx,o=r.b*t+r.d*e+r.ty;return s.length===1&&s[0].action==="moveTo"?(s[0].data[0]=n,s[0].data[1]=o,this):(this._activePath.moveTo(n,o),this)}quadraticCurveTo(t,e,r,s,n){this._tick++;let o=this._transform;return this._activePath.quadraticCurveTo(o.a*t+o.c*e+o.tx,o.b*t+o.d*e+o.ty,o.a*r+o.c*s+o.tx,o.b*r+o.d*s+o.ty,n),this}rect(t,e,r,s){return this._tick++,this._activePath.rect(t,e,r,s,this._transform.clone()),this}roundRect(t,e,r,s,n){return this._tick++,this._activePath.roundRect(t,e,r,s,n,this._transform.clone()),this}poly(t,e){return this._tick++,this._activePath.poly(t,e,this._transform.clone()),this}regularPoly(t,e,r,s,n=0,o){return this._tick++,this._activePath.regularPoly(t,e,r,s,n,o),this}roundPoly(t,e,r,s,n,o){return this._tick++,this._activePath.roundPoly(t,e,r,s,n,o),this}roundShape(t,e,r,s){return this._tick++,this._activePath.roundShape(t,e,r,s),this}filletRect(t,e,r,s,n){return this._tick++,this._activePath.filletRect(t,e,r,s,n),this}chamferRect(t,e,r,s,n,o){return this._tick++,this._activePath.chamferRect(t,e,r,s,n,o),this}star(t,e,r,s,n=0,o=0){return this._tick++,this._activePath.star(t,e,r,s,n,o,this._transform.clone()),this}svg(t){return this._tick++,Wy(t,this),this}restore(){let t=this._stateStack.pop();return t&&(this._transform=t.transform,this._fillStyle=t.fillStyle,this._strokeStyle=t.strokeStyle),this}save(){return this._stateStack.push({transform:this._transform.clone(),fillStyle:{...this._fillStyle},strokeStyle:{...this._strokeStyle}}),this}getTransform(){return this._transform}resetTransform(){return this._transform.identity(),this}rotate(t){return this._transform.rotate(t),this}scale(t,e=t){return this._transform.scale(t,e),this}setTransform(t,e,r,s,n,o){return t instanceof it?(this._transform.set(t.a,t.b,t.c,t.d,t.tx,t.ty),this):(this._transform.set(t,e,r,s,n,o),this)}transform(t,e,r,s,n,o){return t instanceof it?(this._transform.append(t),this):(Ky.set(t,e,r,s,n,o),this._transform.append(Ky),this)}translate(t,e=t){return this._transform.translate(t,e),this}clear(){return this._activePath.clear(),this.instructions.length=0,this.resetTransform(),this.onUpdate(),this}onUpdate(){this._boundsDirty=!0,!this.dirty&&(this.emit("update",this,16),this.dirty=!0)}get bounds(){if(!this._boundsDirty)return this._bounds;this._boundsDirty=!1;let t=this._bounds;t.clear();for(let e=0;e<this.instructions.length;e++){let r=this.instructions[e],s=r.action;if(s==="fill"){let n=r.data;t.addBounds(n.path.bounds)}else if(s==="texture"){let n=r.data;t.addFrame(n.dx,n.dy,n.dx+n.dw,n.dy+n.dh,n.transform)}if(s==="stroke"){let n=r.data,o=n.style.alignment,a=n.style.width*(1-o),l=n.path.bounds;t.addFrame(l.minX-a,l.minY-a,l.maxX+a,l.maxY+a)}}return t}containsPoint(t){if(!this.bounds.containsPoint(t.x,t.y))return!1;let e=this.instructions,r=!1;for(let s=0;s<e.length;s++){let n=e[s],o=n.data,a=o.path;if(!n.action||!a)continue;let l=o.style,h=a.shapePath.shapePrimitives;for(let c=0;c<h.length;c++){let u=h[c].shape;if(!l||!u)continue;let d=h[c].transform,f=d?d.applyInverse(t,KS):t;if(n.action==="fill")r=u.contains(f.x,f.y);else{let x=l;r=u.strokeContains(f.x,f.y,x.width,x.alignment)}let p=o.hole;if(p){let x=p.shapePath?.shapePrimitives;if(x)for(let m=0;m<x.length;m++)x[m].shape.contains(f.x,f.y)&&(r=!1)}if(r)return!0}}return r}destroy(t=!1){if(this._stateStack.length=0,this._transform=null,this.emit("destroy",this),this.removeAllListeners(),typeof t=="boolean"?t:t?.texture){let r=typeof t=="boolean"?t:t?.textureSource;this._fillStyle.texture&&(this._fillStyle.fill&&"uid"in this._fillStyle.fill?this._fillStyle.fill.destroy():this._fillStyle.texture.destroy(r)),this._strokeStyle.texture&&(this._strokeStyle.fill&&"uid"in this._strokeStyle.fill?this._strokeStyle.fill.destroy():this._strokeStyle.texture.destroy(r))}this._fillStyle=null,this._strokeStyle=null,this.instructions=null,this._activePath=null,this._bounds=null,this._stateStack=null,this.customShader=null,this._transform=null}};xd.defaultFillStyle={color:16777215,alpha:1,texture:lt.WHITE,matrix:null,fill:null,textureSpace:"local"};xd.defaultStrokeStyle={width:1,color:16777215,alpha:1,alignment:.5,miterLimit:10,cap:"butt",join:"miter",texture:lt.WHITE,matrix:null,fill:null,textureSpace:"local",pixelLine:!1};Ir=xd});function qS(i){let t=i;if(typeof t.dropShadow=="boolean"&&t.dropShadow){let e=Ei.defaultDropShadow;i.dropShadow={alpha:t.dropShadowAlpha??e.alpha,angle:t.dropShadowAngle??e.angle,blur:t.dropShadowBlur??e.blur,color:t.dropShadowColor??e.color,distance:t.dropShadowDistance??e.distance}}if(t.strokeThickness!==void 0){Et(Nt,"strokeThickness is now a part of stroke");let e=t.stroke,r={};if(Jt.isColorLike(e))r.color=e;else if(e instanceof Sr||e instanceof wi)r.fill=e;else if(Object.hasOwnProperty.call(e,"color")||Object.hasOwnProperty.call(e,"fill"))r=e;else throw new Error("Invalid stroke value.");i.stroke={...r,width:t.strokeThickness}}if(Array.isArray(t.fillGradientStops)){if(Et(Nt,"gradient fill is now a fill pattern: `new FillGradient(...)`"),!Array.isArray(t.fill)||t.fill.length===0)throw new Error("Invalid fill value. Expected an array of colors for gradient fill.");t.fill.length!==t.fillGradientStops.length&&Pt("The number of fill colors must match the number of fill gradient stops.");let e=new Sr({start:{x:0,y:0},end:{x:0,y:1},textureSpace:"local"}),r=t.fillGradientStops.slice(),s=t.fill.map(n=>Jt.shared.setValue(n).toNumber());r.forEach((n,o)=>{e.addColorStop(n,s[o])}),i.fill={fill:e}}}var yd,Ei,Ql=g(()=>{or();fr();Ke();Le();Ge();fn();Wl();_d();gd();yd=class bn extends ge{constructor(t={}){super(),this.uid=Lt("textStyle"),this._tick=0,qS(t);let e={...bn.defaultTextStyle,...t};for(let r in e){let s=r;this[s]=e[r]}this.update(),this._tick=0}get align(){return this._align}set align(t){this._align!==t&&(this._align=t,this.update())}get breakWords(){return this._breakWords}set breakWords(t){this._breakWords!==t&&(this._breakWords=t,this.update())}get dropShadow(){return this._dropShadow}set dropShadow(t){this._dropShadow!==t&&(t!==null&&typeof t=="object"?this._dropShadow=this._createProxy({...bn.defaultDropShadow,...t}):this._dropShadow=t?this._createProxy({...bn.defaultDropShadow}):null,this.update())}get fontFamily(){return this._fontFamily}set fontFamily(t){this._fontFamily!==t&&(this._fontFamily=t,this.update())}get fontSize(){return this._fontSize}set fontSize(t){this._fontSize!==t&&(typeof t=="string"?this._fontSize=parseInt(t,10):this._fontSize=t,this.update())}get fontStyle(){return this._fontStyle}set fontStyle(t){this._fontStyle!==t&&(this._fontStyle=t.toLowerCase(),this.update())}get fontVariant(){return this._fontVariant}set fontVariant(t){this._fontVariant!==t&&(this._fontVariant=t,this.update())}get fontWeight(){return this._fontWeight}set fontWeight(t){this._fontWeight!==t&&(this._fontWeight=t,this.update())}get leading(){return this._leading}set leading(t){this._leading!==t&&(this._leading=t,this.update())}get letterSpacing(){return this._letterSpacing}set letterSpacing(t){this._letterSpacing!==t&&(this._letterSpacing=t,this.update())}get lineHeight(){return this._lineHeight}set lineHeight(t){this._lineHeight!==t&&(this._lineHeight=t,this.update())}get padding(){return this._padding}set padding(t){this._padding!==t&&(this._padding=t,this.update())}get filters(){return this._filters}set filters(t){this._filters!==t&&(this._filters=Object.freeze(t),this.update())}get trim(){return this._trim}set trim(t){this._trim!==t&&(this._trim=t,this.update())}get textBaseline(){return this._textBaseline}set textBaseline(t){this._textBaseline!==t&&(this._textBaseline=t,this.update())}get whiteSpace(){return this._whiteSpace}set whiteSpace(t){this._whiteSpace!==t&&(this._whiteSpace=t,this.update())}get wordWrap(){return this._wordWrap}set wordWrap(t){this._wordWrap!==t&&(this._wordWrap=t,this.update())}get wordWrapWidth(){return this._wordWrapWidth}set wordWrapWidth(t){this._wordWrapWidth!==t&&(this._wordWrapWidth=t,this.update())}get fill(){return this._originalFill}set fill(t){t!==this._originalFill&&(this._originalFill=t,this._isFillStyle(t)&&(this._originalFill=this._createProxy({...Ir.defaultFillStyle,...t},()=>{this._fill=Mi({...this._originalFill},Ir.defaultFillStyle)})),this._fill=Mi(t===0?"black":t,Ir.defaultFillStyle),this.update())}get stroke(){return this._originalStroke}set stroke(t){t!==this._originalStroke&&(this._originalStroke=t,this._isFillStyle(t)&&(this._originalStroke=this._createProxy({...Ir.defaultStrokeStyle,...t},()=>{this._stroke=yn({...this._originalStroke},Ir.defaultStrokeStyle)})),this._stroke=yn(t,Ir.defaultStrokeStyle),this.update())}update(){this._tick++,this.emit("update",this)}reset(){let t=bn.defaultTextStyle;for(let e in t)this[e]=t[e]}get styleKey(){return`${this.uid}-${this._tick}`}clone(){return new bn({align:this.align,breakWords:this.breakWords,dropShadow:this._dropShadow?{...this._dropShadow}:null,fill:this._fill,fontFamily:this.fontFamily,fontSize:this.fontSize,fontStyle:this.fontStyle,fontVariant:this.fontVariant,fontWeight:this.fontWeight,leading:this.leading,letterSpacing:this.letterSpacing,lineHeight:this.lineHeight,padding:this.padding,stroke:this._stroke,textBaseline:this.textBaseline,whiteSpace:this.whiteSpace,wordWrap:this.wordWrap,wordWrapWidth:this.wordWrapWidth,filters:this._filters?[...this._filters]:void 0})}_getFinalPadding(){let t=0;if(this._filters)for(let e=0;e<this._filters.length;e++)t+=this._filters[e].padding;return Math.max(this._padding,t)}destroy(t=!1){if(this.removeAllListeners(),typeof t=="boolean"?t:t?.texture){let r=typeof t=="boolean"?t:t?.textureSource;this._fill?.texture&&this._fill.texture.destroy(r),this._originalFill?.texture&&this._originalFill.texture.destroy(r),this._stroke?.texture&&this._stroke.texture.destroy(r),this._originalStroke?.texture&&this._originalStroke.texture.destroy(r)}this._fill=null,this._stroke=null,this.dropShadow=null,this._originalStroke=null,this._originalFill=null}_createProxy(t,e){return new Proxy(t,{set:(r,s,n)=>(r[s]===n||(r[s]=n,e?.(s,n),this.update()),!0)})}_isFillStyle(t){return(t??null)!==null&&!(Jt.isColorLike(t)||t instanceof Sr||t instanceof wi)}};yd.defaultDropShadow={alpha:1,angle:Math.PI/6,blur:0,color:"black",distance:5};yd.defaultTextStyle={align:"left",breakWords:!1,dropShadow:null,fill:"black",fontFamily:"Arial",fontSize:26,fontStyle:"normal",fontVariant:"normal",fontWeight:"normal",leading:0,letterSpacing:0,lineHeight:0,padding:0,stroke:null,textBaseline:"alphabetic",trim:!1,whiteSpace:"pre",wordWrap:!1,wordWrapWidth:100};Ei=yd});function Jl(i,t,e,r){let s=ZS;s.minX=0,s.minY=0,s.maxX=i.width/r|0,s.maxY=i.height/r|0;let n=De.getOptimalTexture(s.width,s.height,r,!1);return n.source.uploadMethodId="image",n.source.resource=i,n.source.alphaMode="premultiply-alpha-on-upload",n.frame.width=t/r,n.frame.height=e/r,n.source.emit("update",n.source),n.updateUvs(),n}var ZS,bd=g(()=>{Wi();mr();ZS=new _e});var vd,$r,Go=g(()=>{qe();$n();ns();vd=class{constructor(t){this._canvasPool=Object.create(null),this.canvasOptions=t||{},this.enableFullScreen=!1}_createCanvasAndContext(t,e){let r=qt.get().createCanvas();r.width=t,r.height=e;let s=r.getContext("2d");return{canvas:r,context:s}}getOptimalCanvasAndContext(t,e,r=1){t=Math.ceil(t*r-1e-6),e=Math.ceil(e*r-1e-6),t=xi(t),e=xi(e);let s=(t<<17)+(e<<1);this._canvasPool[s]||(this._canvasPool[s]=[]);let n=this._canvasPool[s].pop();return n||(n=this._createCanvasAndContext(t,e)),n}returnCanvasAndContext(t){let e=t.canvas,{width:r,height:s}=e,n=(r<<17)+(s<<1);t.context.resetTransform(),t.context.clearRect(0,0,r,s),this._canvasPool[n].push(t)}clear(){this._canvasPool={}}},$r=new vd;Gr.register($r)});function QS(i,t){ws||(ws=qt.get().createCanvas(256,128),Pi=ws.getContext("2d",{willReadFrequently:!0}),Pi.globalCompositeOperation="copy",Pi.globalAlpha=1),(ws.width<i||ws.height<t)&&(ws.width=xi(i),ws.height=xi(t))}function qy(i,t,e){for(let r=0,s=4*e*t;r<t;++r,s+=4)if(i[s+3]!==0)return!1;return!0}function Zy(i,t,e,r,s){let n=4*t;for(let o=r,a=r*n+4*e;o<=s;++o,a+=n)if(i[a+3]!==0)return!1;return!0}function Qy(...i){let t=i[0];t.canvas||(t={canvas:i[0],resolution:i[1]});let{canvas:e}=t,r=Math.min(t.resolution??1,1),s=t.width??e.width,n=t.height??e.height,o=t.output;if(QS(s,n),!Pi)throw new TypeError("Failed to get canvas 2D context");Pi.drawImage(e,0,0,s,n,0,0,s*r,n*r);let l=Pi.getImageData(0,0,s,n).data,h=0,c=0,u=s-1,d=n-1;for(;c<n&&qy(l,s,c);)++c;if(c===n)return Ht.EMPTY;for(;qy(l,s,d);)--d;for(;Zy(l,s,h,c,d);)++h;for(;Zy(l,s,u,c,d);)--u;return++u,++d,Pi.globalCompositeOperation="source-over",Pi.strokeRect(h,c,u-h,d-c),Pi.globalCompositeOperation="copy",o??(o=new Ht),o.set(h/r,c/r,(u-h)/r,(d-c)/r),o}var ws,Pi,Jy=g(()=>{qe();$n();rr();ws=null,Pi=null});function tc(i=1e3,t=0,e=!1){if(isNaN(i)||i<0)throw new TypeError("Invalid max value");if(isNaN(t)||t<0)throw new TypeError("Invalid ttl value");if(typeof e!="boolean")throw new TypeError("Invalid resetTtl value");return new Td(i,t,e)}var Td,Sd=g(()=>{/**
 * tiny-lru
 *
 * @copyright 2026 Jason Mulligan <jason.mulligan@avoidwork.com>
 * @license BSD-3-Clause
 * @version 11.4.7
 */Td=class{constructor(t=0,e=0,r=!1){this.first=null,this.items=Object.create(null),this.last=null,this.max=t,this.resetTtl=r,this.size=0,this.ttl=e}clear(){return this.first=null,this.items=Object.create(null),this.last=null,this.size=0,this}delete(t){if(this.has(t)){let e=this.items[t];delete this.items[t],this.size--,e.prev!==null&&(e.prev.next=e.next),e.next!==null&&(e.next.prev=e.prev),this.first===e&&(this.first=e.next),this.last===e&&(this.last=e.prev)}return this}entries(t=this.keys()){let e=new Array(t.length);for(let r=0;r<t.length;r++){let s=t[r];e[r]=[s,this.get(s)]}return e}evict(t=!1){if(t||this.size>0){let e=this.first;delete this.items[e.key],--this.size===0?(this.first=null,this.last=null):(this.first=e.next,this.first.prev=null)}return this}expiresAt(t){let e;return this.has(t)&&(e=this.items[t].expiry),e}get(t){let e=this.items[t];if(e!==void 0){if(this.ttl>0&&e.expiry<=Date.now()){this.delete(t);return}return this.moveToEnd(e),e.value}}has(t){return t in this.items}moveToEnd(t){this.last!==t&&(t.prev!==null&&(t.prev.next=t.next),t.next!==null&&(t.next.prev=t.prev),this.first===t&&(this.first=t.next),t.prev=this.last,t.next=null,this.last!==null&&(this.last.next=t),this.last=t,this.first===null&&(this.first=t))}keys(){let t=new Array(this.size),e=this.first,r=0;for(;e!==null;)t[r++]=e.key,e=e.next;return t}setWithEvicted(t,e,r=this.resetTtl){let s=null;if(this.has(t))this.set(t,e,!0,r);else{this.max>0&&this.size===this.max&&(s={...this.first},this.evict(!0));let n=this.items[t]={expiry:this.ttl>0?Date.now()+this.ttl:this.ttl,key:t,prev:this.last,next:null,value:e};++this.size===1?this.first=n:this.last.next=n,this.last=n}return s}set(t,e,r=!1,s=this.resetTtl){let n=this.items[t];return r||n!==void 0?(n.value=e,r===!1&&s&&(n.expiry=this.ttl>0?Date.now()+this.ttl:this.ttl),this.moveToEnd(n)):(this.max>0&&this.size===this.max&&this.evict(!0),n=this.items[t]={expiry:this.ttl>0?Date.now()+this.ttl:this.ttl,key:t,prev:this.last,next:null,value:e},++this.size===1?this.first=n:this.last.next=n,this.last=n),this}values(t=this.keys()){let e=new Array(t.length);for(let r=0;r<t.length;r++)e[r]=this.get(t[r]);return e}}});function Ms(i){let t=typeof i.fontSize=="number"?`${i.fontSize}px`:i.fontSize,e=i.fontFamily;Array.isArray(i.fontFamily)||(e=i.fontFamily.split(","));for(let r=e.length-1;r>=0;r--){let s=e[r].trim();!/([\"\'])[^\'\"]+\1/.test(s)&&!JS.includes(s)&&(s=`"${s}"`),e[r]=s}return`${i.fontStyle} ${i.fontVariant} ${i.fontWeight} ${t} ${e.join(",")}`}var JS,ec=g(()=>{"use strict";JS=["serif","sans-serif","monospace","cursive","fantasy","system-ui"]});var wd,Kr,wr,Do=g(()=>{Sd();qe();ec();wd={willReadFrequently:!0},Kr=class Ct{static get experimentalLetterSpacingSupported(){let t=Ct._experimentalLetterSpacingSupported;if(t===void 0){let e=qt.get().getCanvasRenderingContext2D().prototype;t=Ct._experimentalLetterSpacingSupported="letterSpacing"in e||"textLetterSpacing"in e}return t}constructor(t,e,r,s,n,o,a,l,h){this.text=t,this.style=e,this.width=r,this.height=s,this.lines=n,this.lineWidths=o,this.lineHeight=a,this.maxLineWidth=l,this.fontProperties=h}static measureText(t=" ",e,r=Ct._canvas,s=e.wordWrap){let n=`${t}-${e.styleKey}-wordWrap-${s}`;if(Ct._measurementCache.has(n))return Ct._measurementCache.get(n);let o=Ms(e),a=Ct.measureFont(o);a.fontSize===0&&(a.fontSize=e.fontSize,a.ascent=e.fontSize);let l=Ct.__context;l.font=o;let c=(s?Ct._wordWrap(t,e,r):t).split(/(?:\r\n|\r|\n)/),u=new Array(c.length),d=0;for(let v=0;v<c.length;v++){let M=Ct._measureText(c[v],e.letterSpacing,l);u[v]=M,d=Math.max(d,M)}let f=e._stroke?.width||0,p=d+f;e.dropShadow&&(p+=e.dropShadow.distance);let x=e.lineHeight||a.fontSize,m=Math.max(x,a.fontSize+f)+(c.length-1)*(x+e.leading);e.dropShadow&&(m+=e.dropShadow.distance);let _=new Ct(t,e,p,m,c,u,x+e.leading,d,a);return Ct._measurementCache.set(n,_),_}static _measureText(t,e,r){let s=!1;Ct.experimentalLetterSpacingSupported&&(Ct.experimentalLetterSpacing?(r.letterSpacing=`${e}px`,r.textLetterSpacing=`${e}px`,s=!0):(r.letterSpacing="0px",r.textLetterSpacing="0px"));let n=r.measureText(t),o=n.width,a=-n.actualBoundingBoxLeft,h=n.actualBoundingBoxRight-a;if(o>0)if(s)o-=e,h-=e;else{let c=(Ct.graphemeSegmenter(t).length-1)*e;o+=c,h+=c}return Math.max(o,h)}static _wordWrap(t,e,r=Ct._canvas){let s=r.getContext("2d",wd),n=0,o="",a="",l=Object.create(null),{letterSpacing:h,whiteSpace:c}=e,u=Ct._collapseSpaces(c),d=Ct._collapseNewlines(c),f=!u,p=e.wordWrapWidth+h,x=Ct._tokenize(t);for(let m=0;m<x.length;m++){let _=x[m];if(Ct._isNewline(_)){if(!d){a+=Ct._addLine(o),f=!u,o="",n=0;continue}_=" "}if(u){let M=Ct.isBreakingSpace(_),P=Ct.isBreakingSpace(o[o.length-1]);if(M&&P)continue}let v=Ct._getFromCache(_,h,l,s);if(v>p)if(o!==""&&(a+=Ct._addLine(o),o="",n=0),Ct.canBreakWords(_,e.breakWords)){let M=Ct.wordWrapSplit(_);for(let P=0;P<M.length;P++){let z=M[P],k=z,R=1;for(;M[P+R];){let V=M[P+R];if(!Ct.canBreakChars(k,V,_,P,e.breakWords))z+=V;else break;k=V,R++}P+=R-1;let mt=Ct._getFromCache(z,h,l,s);mt+n>p&&(a+=Ct._addLine(o),f=!1,o="",n=0),o+=z,n+=mt}}else{o.length>0&&(a+=Ct._addLine(o),o="",n=0);let M=m===x.length-1;a+=Ct._addLine(_,!M),f=!1,o="",n=0}else v+n>p&&(f=!1,a+=Ct._addLine(o),o="",n=0),(o.length>0||!Ct.isBreakingSpace(_)||f)&&(o+=_,n+=v)}return a+=Ct._addLine(o,!1),a}static _addLine(t,e=!0){return t=Ct._trimRight(t),t=e?`${t}
`:t,t}static _getFromCache(t,e,r,s){let n=r[t];return typeof n!="number"&&(n=Ct._measureText(t,e,s)+e,r[t]=n),n}static _collapseSpaces(t){return t==="normal"||t==="pre-line"}static _collapseNewlines(t){return t==="normal"}static _trimRight(t){if(typeof t!="string")return"";for(let e=t.length-1;e>=0;e--){let r=t[e];if(!Ct.isBreakingSpace(r))break;t=t.slice(0,-1)}return t}static _isNewline(t){return typeof t!="string"?!1:Ct._newlines.includes(t.charCodeAt(0))}static isBreakingSpace(t,e){return typeof t!="string"?!1:Ct._breakingSpaces.includes(t.charCodeAt(0))}static _tokenize(t){let e=[],r="";if(typeof t!="string")return e;for(let s=0;s<t.length;s++){let n=t[s],o=t[s+1];if(Ct.isBreakingSpace(n,o)||Ct._isNewline(n)){r!==""&&(e.push(r),r=""),n==="\r"&&o===`
`?(e.push(`\r
`),s++):e.push(n);continue}r+=n}return r!==""&&e.push(r),e}static canBreakWords(t,e){return e}static canBreakChars(t,e,r,s,n){return!0}static wordWrapSplit(t){return Ct.graphemeSegmenter(t)}static measureFont(t){if(Ct._fonts[t])return Ct._fonts[t];let e=Ct._context;e.font=t;let r=e.measureText(Ct.METRICS_STRING+Ct.BASELINE_SYMBOL),s={ascent:r.actualBoundingBoxAscent,descent:r.actualBoundingBoxDescent,fontSize:r.actualBoundingBoxAscent+r.actualBoundingBoxDescent};return Ct._fonts[t]=s,s}static clearMetrics(t=""){t?delete Ct._fonts[t]:Ct._fonts={}}static get _canvas(){if(!Ct.__canvas){let t;try{let e=new OffscreenCanvas(0,0);if(e.getContext("2d",wd)?.measureText)return Ct.__canvas=e,e;t=qt.get().createCanvas()}catch{t=qt.get().createCanvas()}t.width=t.height=10,Ct.__canvas=t}return Ct.__canvas}static get _context(){return Ct.__context||(Ct.__context=Ct._canvas.getContext("2d",wd)),Ct.__context}};Kr.METRICS_STRING="|\xC9q\xC5";Kr.BASELINE_SYMBOL="M";Kr.BASELINE_MULTIPLIER=1.4;Kr.HEIGHT_MULTIPLIER=2;Kr.graphemeSegmenter=(()=>{if(typeof Intl?.Segmenter=="function"){let i=new Intl.Segmenter;return t=>{let e=i.segment(t),r=[],s=0;for(let n of e)r[s++]=n.segment;return r}}return i=>[...i]})();Kr.experimentalLetterSpacing=!1;Kr._fonts={};Kr._newlines=[10,13];Kr._breakingSpaces=[9,32,8192,8193,8194,8195,8196,8197,8198,8200,8201,8202,8287,12288];Kr._measurementCache=tc(1e3);wr=Kr});function vn(i,t,e,r=0){if(i.texture===lt.WHITE&&!i.fill)return Jt.shared.setValue(i.color).setAlpha(i.alpha??1).toHexa();if(i.fill){if(i.fill instanceof wi){let s=i.fill,n=t.createPattern(s.texture.source.resource,"repeat"),o=s.transform.copyTo(it.shared);return o.scale(s.texture.frame.width,s.texture.frame.height),n.setTransform(o),n}else if(i.fill instanceof Sr){let s=i.fill,n=s.type==="linear",o=s.textureSpace==="local",a=1,l=1;o&&e&&(a=e.width+r,l=e.height+r);let h,c=!1;if(n){let{start:u,end:d}=s;h=t.createLinearGradient(u.x*a,u.y*l,d.x*a,d.y*l),c=Math.abs(d.x-u.x)<Math.abs((d.y-u.y)*.1)}else{let{center:u,innerRadius:d,outerCenter:f,outerRadius:p}=s;h=t.createRadialGradient(u.x*a,u.y*l,d*a,f.x*a,f.y*l,p*a)}if(c&&o&&e){let u=e.lineHeight/l;for(let d=0;d<e.lines.length;d++){let f=(d*e.lineHeight+r/2)/l;s.colorStops.forEach(p=>{let x=f+p.offset*u;h.addColorStop(Math.floor(x*t0)/t0,Jt.shared.setValue(p.color).toHex())})}}else s.colorStops.forEach(u=>{h.addColorStop(u.offset,Jt.shared.setValue(u.color).toHex())});return h}}else{let s=t.createPattern(i.texture.source.resource,"repeat"),n=i.matrix.copyTo(it.shared);return n.scale(i.texture.frame.width,i.texture.frame.height),s.setTransform(n),s}return Pt("FillStyle not recognised",i),"red"}var t0,Md=g(()=>{fr();ne();Pe();Ge();fn();Wl();t0=1e5});var e0,Ed,rc,r0=g(()=>{fr();rr();Go();Jy();Do();ec();Md();e0=new Ht,Ed=class{getCanvasAndContext(t){let{text:e,style:r,resolution:s=1}=t,n=r._getFinalPadding(),o=wr.measureText(e||" ",r),a=Math.ceil(Math.ceil(Math.max(1,o.width)+n*2)*s),l=Math.ceil(Math.ceil(Math.max(1,o.height)+n*2)*s),h=$r.getOptimalCanvasAndContext(a,l);this._renderTextToCanvas(e,r,n,s,h);let c=r.trim?Qy({canvas:h.canvas,width:a,height:l,resolution:1,output:e0}):e0.set(0,0,a,l);return{canvasAndContext:h,frame:c}}returnCanvasAndContext(t){$r.returnCanvasAndContext(t)}_renderTextToCanvas(t,e,r,s,n){let{canvas:o,context:a}=n,l=Ms(e),h=wr.measureText(t||" ",e),c=h.lines,u=h.lineHeight,d=h.lineWidths,f=h.maxLineWidth,p=h.fontProperties,x=o.height;if(a.resetTransform(),a.scale(s,s),a.textBaseline=e.textBaseline,e._stroke?.width){let M=e._stroke;a.lineWidth=M.width,a.miterLimit=M.miterLimit,a.lineJoin=M.join,a.lineCap=M.cap}a.font=l;let m,_,v=e.dropShadow?2:1;for(let M=0;M<v;++M){let P=e.dropShadow&&M===0,z=P?Math.ceil(Math.max(1,x)+r*2):0,k=z*s;if(P){a.fillStyle="black",a.strokeStyle="black";let V=e.dropShadow,N=V.color,j=V.alpha;a.shadowColor=Jt.shared.setValue(N).setAlpha(j).toRgbaString();let nt=V.blur*s,ht=V.distance*s;a.shadowBlur=nt,a.shadowOffsetX=Math.cos(V.angle)*ht,a.shadowOffsetY=Math.sin(V.angle)*ht+k}else{if(a.fillStyle=e._fill?vn(e._fill,a,h,r*2):null,e._stroke?.width){let V=e._stroke.width*.5+r*2;a.strokeStyle=vn(e._stroke,a,h,V)}a.shadowColor="black"}let R=(u-p.fontSize)/2;u-p.fontSize<0&&(R=0);let mt=e._stroke?.width??0;for(let V=0;V<c.length;V++)m=mt/2,_=mt/2+V*u+p.ascent+R,e.align==="right"?m+=f-d[V]:e.align==="center"&&(m+=(f-d[V])/2),e._stroke?.width&&this._drawLetterSpacing(c[V],e,n,m+r,_+r-z,!0),e._fill!==void 0&&this._drawLetterSpacing(c[V],e,n,m+r,_+r-z)}}_drawLetterSpacing(t,e,r,s,n,o=!1){let{context:a}=r,l=e.letterSpacing,h=!1;if(wr.experimentalLetterSpacingSupported&&(wr.experimentalLetterSpacing?(a.letterSpacing=`${l}px`,a.textLetterSpacing=`${l}px`,h=!0):(a.letterSpacing="0px",a.textLetterSpacing="0px")),l===0||h){o?a.strokeText(t,s,n):a.fillText(t,s,n);return}let c=s,u=wr.graphemeSegmenter(t),d=a.measureText(t).width,f=0;for(let p=0;p<u.length;++p){let x=u[p];o?a.strokeText(x,c,n):a.fillText(x,c,n);let m="";for(let _=p+1;_<u.length;++_)m+=u[_];f=a.measureText(m).width,c+=d-f+l,d=f}}},rc=new Ed});var Uo,i0=g(()=>{et();Wi();as();Le();Ql();bd();r0();Uo=class{constructor(t){this._activeTextures={},this._renderer=t}getTexture(t,e,r,s){typeof t=="string"&&(Et("8.0.0","CanvasTextSystem.getTexture: Use object TextOptions instead of separate arguments"),t={text:t,style:r,resolution:e}),t.style instanceof Ei||(t.style=new Ei(t.style)),t.textureStyle instanceof gr||(t.textureStyle=new gr(t.textureStyle)),typeof t.text!="string"&&(t.text=t.text.toString());let{text:n,style:o,textureStyle:a}=t,l=t.resolution??this._renderer.resolution,{frame:h,canvasAndContext:c}=rc.getCanvasAndContext({text:n,style:o,resolution:l}),u=Jl(c.canvas,h.width,h.height,l);if(a&&(u.source.style=a),o.trim&&(h.pad(o.padding),u.frame.copyFrom(h),u.frame.scale(1/l),u.updateUvs()),o.filters){let d=this._applyFilters(u,o.filters);return this.returnTexture(u),rc.returnCanvasAndContext(c),d}return this._renderer.texture.initSource(u._source),rc.returnCanvasAndContext(c),u}returnTexture(t){let e=t.source;e.resource=null,e.uploadMethodId="unknown",e.alphaMode="no-premultiply-alpha",De.returnTexture(t,!0)}renderTextToCanvas(){Et("8.10.0","CanvasTextSystem.renderTextToCanvas: no longer supported, use CanvasTextSystem.getTexture instead")}getManagedTexture(t){t._resolution=t._autoResolution?this._renderer.resolution:t.resolution;let e=t.styleKey;if(this._activeTextures[e])return this._increaseReferenceCount(e),this._activeTextures[e].texture;let r=this.getTexture({text:t.text,style:t.style,resolution:t._resolution,textureStyle:t.textureStyle});return this._activeTextures[e]={texture:r,usageCount:1},r}decreaseReferenceCount(t){let e=this._activeTextures[t];e.usageCount--,e.usageCount===0&&(this.returnTexture(e.texture),this._activeTextures[t]=null)}getReferenceCount(t){return this._activeTextures[t]?.usageCount??0}_increaseReferenceCount(t){this._activeTextures[t].usageCount++}_applyFilters(t,e){let r=this._renderer.renderTarget.renderTarget,s=this._renderer.filter.generateFilteredTexture({texture:t,filters:e});return this._renderer.renderTarget.bind(r,!1),s}destroy(){this._renderer=null;for(let t in this._activeTextures)this._activeTextures[t]&&this.returnTexture(this._activeTextures[t].texture);this._activeTextures=null}};Uo.extension={type:[E.WebGLSystem,E.WebGPUSystem,E.CanvasSystem],name:"canvasText"}});var Pd=g(()=>{et();oy();i0();Mt.add(Uo);Mt.add(Bo)});var ic,s0=g(()=>{Le();$h();_d();ic=class i extends Zs{constructor(t){t instanceof Ir&&(t={context:t});let{context:e,roundPixels:r,...s}=t||{};super({label:"Graphics",...s}),this.renderPipeId="graphics",e?this._context=e:this._context=this._ownedContext=new Ir,this._context.on("update",this.onViewUpdate,this),this.didViewUpdate=!0,this.allowChildren=!1,this.roundPixels=r??!1}set context(t){t!==this._context&&(this._context.off("update",this.onViewUpdate,this),this._context=t,this._context.on("update",this.onViewUpdate,this),this.onViewUpdate())}get context(){return this._context}get bounds(){return this._context.bounds}updateBounds(){}containsPoint(t){return this._context.containsPoint(t)}destroy(t){this._ownedContext&&!t?this._ownedContext.destroy(t):(t===!0||t?.context===!0)&&this._context.destroy(t),this._ownedContext=null,this._context=null,super.destroy(t)}_callContextMethod(t,e){return this.context[t](...e),this}setFillStyle(...t){return this._callContextMethod("setFillStyle",t)}setStrokeStyle(...t){return this._callContextMethod("setStrokeStyle",t)}fill(...t){return this._callContextMethod("fill",t)}stroke(...t){return this._callContextMethod("stroke",t)}texture(...t){return this._callContextMethod("texture",t)}beginPath(){return this._callContextMethod("beginPath",[])}cut(){return this._callContextMethod("cut",[])}arc(...t){return this._callContextMethod("arc",t)}arcTo(...t){return this._callContextMethod("arcTo",t)}arcToSvg(...t){return this._callContextMethod("arcToSvg",t)}bezierCurveTo(...t){return this._callContextMethod("bezierCurveTo",t)}closePath(){return this._callContextMethod("closePath",[])}ellipse(...t){return this._callContextMethod("ellipse",t)}circle(...t){return this._callContextMethod("circle",t)}path(...t){return this._callContextMethod("path",t)}lineTo(...t){return this._callContextMethod("lineTo",t)}moveTo(...t){return this._callContextMethod("moveTo",t)}quadraticCurveTo(...t){return this._callContextMethod("quadraticCurveTo",t)}rect(...t){return this._callContextMethod("rect",t)}roundRect(...t){return this._callContextMethod("roundRect",t)}poly(...t){return this._callContextMethod("poly",t)}regularPoly(...t){return this._callContextMethod("regularPoly",t)}roundPoly(...t){return this._callContextMethod("roundPoly",t)}roundShape(...t){return this._callContextMethod("roundShape",t)}filletRect(...t){return this._callContextMethod("filletRect",t)}chamferRect(...t){return this._callContextMethod("chamferRect",t)}star(...t){return this._callContextMethod("star",t)}svg(...t){return this._callContextMethod("svg",t)}restore(...t){return this._callContextMethod("restore",t)}save(){return this._callContextMethod("save",[])}getTransform(){return this.context.getTransform()}resetTransform(){return this._callContextMethod("resetTransform",[])}rotateTransform(...t){return this._callContextMethod("rotate",t)}scaleTransform(...t){return this._callContextMethod("scale",t)}setTransform(...t){return this._callContextMethod("setTransform",t)}transform(...t){return this._callContextMethod("transform",t)}translateTransform(...t){return this._callContextMethod("translate",t)}clear(){return this._callContextMethod("clear",[])}get fillStyle(){return this._context.fillStyle}set fillStyle(t){this._context.fillStyle=t}get strokeStyle(){return this._context.strokeStyle}set strokeStyle(t){this._context.strokeStyle=t}clone(t=!1){return t?new i(this._context.clone()):(this._ownedContext=null,new i(this._context))}lineStyle(t,e,r){Et(Nt,"Graphics#lineStyle is no longer needed. Use Graphics#setStrokeStyle to set the stroke style.");let s={};return t&&(s.width=t),e&&(s.color=e),r&&(s.alpha=r),this.context.strokeStyle=s,this}beginFill(t,e){Et(Nt,"Graphics#beginFill is no longer needed. Use Graphics#fill to fill the shape with the desired style.");let r={};return t!==void 0&&(r.color=t),e!==void 0&&(r.alpha=e),this.context.fillStyle=r,this}endFill(){Et(Nt,"Graphics#endFill is no longer needed. Use Graphics#fill to fill the shape with the desired style."),this.context.fill();let t=this.context.strokeStyle;return(t.width!==Ir.defaultStrokeStyle.width||t.color!==Ir.defaultStrokeStyle.color||t.alpha!==Ir.defaultStrokeStyle.alpha)&&this.context.stroke(),this}drawCircle(...t){return Et(Nt,"Graphics#drawCircle has been renamed to Graphics#circle"),this._callContextMethod("circle",t)}drawEllipse(...t){return Et(Nt,"Graphics#drawEllipse has been renamed to Graphics#ellipse"),this._callContextMethod("ellipse",t)}drawPolygon(...t){return Et(Nt,"Graphics#drawPolygon has been renamed to Graphics#poly"),this._callContextMethod("poly",t)}drawRect(...t){return Et(Nt,"Graphics#drawRect has been renamed to Graphics#rect"),this._callContextMethod("rect",t)}drawRoundedRect(...t){return Et(Nt,"Graphics#drawRoundedRect has been renamed to Graphics#roundRect"),this._callContextMethod("roundRect",t)}drawStar(...t){return Et(Nt,"Graphics#drawStar has been renamed to Graphics#star"),this._callContextMethod("star",t)}}});var n0,o0,a0=g(()=>{"use strict";n0={name:"local-uniform-msdf-bit",vertex:{header:`
            struct LocalUniforms {
                uColor:vec4<f32>,
                uTransformMatrix:mat3x3<f32>,
                uDistance: f32,
                uRound:f32,
            }

            @group(2) @binding(0) var<uniform> localUniforms : LocalUniforms;
        `,main:`
            vColor *= localUniforms.uColor;
            modelMatrix *= localUniforms.uTransformMatrix;
        `,end:`
            if(localUniforms.uRound == 1)
            {
                vPosition = vec4(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
            }
        `},fragment:{header:`
            struct LocalUniforms {
                uColor:vec4<f32>,
                uTransformMatrix:mat3x3<f32>,
                uDistance: f32
            }

            @group(2) @binding(0) var<uniform> localUniforms : LocalUniforms;
         `,main:`
            outColor = vec4<f32>(calculateMSDFAlpha(outColor, localUniforms.uColor, localUniforms.uDistance));
        `}},o0={name:"local-uniform-msdf-bit",vertex:{header:`
            uniform mat3 uTransformMatrix;
            uniform vec4 uColor;
            uniform float uRound;
        `,main:`
            vColor *= uColor;
            modelMatrix *= uTransformMatrix;
        `,end:`
            if(uRound == 1.)
            {
                gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
            }
        `},fragment:{header:`
            uniform float uDistance;
         `,main:`
            outColor = vec4(calculateMSDFAlpha(outColor, vColor, uDistance));
        `}}});var l0,c0,h0=g(()=>{"use strict";l0={name:"msdf-bit",fragment:{header:`
            fn calculateMSDFAlpha(msdfColor:vec4<f32>, shapeColor:vec4<f32>, distance:f32) -> f32 {

                // MSDF
                var median = msdfColor.r + msdfColor.g + msdfColor.b -
                    min(msdfColor.r, min(msdfColor.g, msdfColor.b)) -
                    max(msdfColor.r, max(msdfColor.g, msdfColor.b));

                // SDF
                median = min(median, msdfColor.a);

                var screenPxDistance = distance * (median - 0.5);
                var alpha = clamp(screenPxDistance + 0.5, 0.0, 1.0);
                if (median < 0.01) {
                    alpha = 0.0;
                } else if (median > 0.99) {
                    alpha = 1.0;
                }

                // Gamma correction for coverage-like alpha
                var luma: f32 = dot(shapeColor.rgb, vec3<f32>(0.299, 0.587, 0.114));
                var gamma: f32 = mix(1.0, 1.0 / 2.2, luma);
                var coverage: f32 = pow(shapeColor.a * alpha, gamma);

                return coverage;

            }
        `}},c0={name:"msdf-bit",fragment:{header:`
            float calculateMSDFAlpha(vec4 msdfColor, vec4 shapeColor, float distance) {

                // MSDF
                float median = msdfColor.r + msdfColor.g + msdfColor.b -
                                min(msdfColor.r, min(msdfColor.g, msdfColor.b)) -
                                max(msdfColor.r, max(msdfColor.g, msdfColor.b));

                // SDF
                median = min(median, msdfColor.a);

                float screenPxDistance = distance * (median - 0.5);
                float alpha = clamp(screenPxDistance + 0.5, 0.0, 1.0);

                if (median < 0.01) {
                    alpha = 0.0;
                } else if (median > 0.99) {
                    alpha = 1.0;
                }

                // Gamma correction for coverage-like alpha
                float luma = dot(shapeColor.rgb, vec3(0.299, 0.587, 0.114));
                float gamma = mix(1.0, 1.0 / 2.2, luma);
                float coverage = pow(shapeColor.a * alpha, gamma);

                return coverage;
            }
        `}}});var Cd,Ad,sc,u0=g(()=>{ne();nn();Sl();Ml();cn();El();Ti();Rr();a0();h0();sc=class extends sr{constructor(t){let e=new Re({uColor:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uTransformMatrix:{value:new it,type:"mat3x3<f32>"},uDistance:{value:4,type:"f32"},uRound:{value:0,type:"f32"}});Cd??(Cd=sn({name:"sdf-shader",bits:[Tl,wl(t),n0,l0,ln]})),Ad??(Ad=li({name:"sdf-shader",bits:[on,an(t),o0,c0,ci]})),super({glProgram:Ad,gpuProgram:Cd,resources:{localUniforms:e,batchSamplers:hn(t)}})}}});var nc,d0=g(()=>{or();Le();nc=class extends ge{constructor(){super(...arguments),this.chars=Object.create(null),this.lineHeight=0,this.fontFamily="",this.fontMetrics={fontSize:0,ascent:0,descent:0},this.baseLineOffset=0,this.distanceField={type:"none",range:0},this.pages=[],this.applyFillAsTint=!0,this.baseMeasurementFontSize=100,this.baseRenderedFontSize=100}get font(){return Et(Nt,"BitmapFont.font is deprecated, please use BitmapFont.fontFamily instead."),this.fontFamily}get pageTextures(){return Et(Nt,"BitmapFont.pageTextures is deprecated, please use BitmapFont.pages instead."),this.pages}get size(){return Et(Nt,"BitmapFont.size is deprecated, please use BitmapFont.fontMetrics.fontSize instead."),this.fontMetrics.fontSize}get distanceFieldRange(){return Et(Nt,"BitmapFont.distanceFieldRange is deprecated, please use BitmapFont.distanceField.range instead."),this.distanceField.range}get distanceFieldType(){return Et(Nt,"BitmapFont.distanceFieldType is deprecated, please use BitmapFont.distanceField.type instead."),this.distanceField.type}destroy(t=!1){this.emit("destroy",this),this.removeAllListeners();for(let e in this.chars)this.chars[e].texture?.destroy();this.chars=null,t&&(this.pages.forEach(e=>e.texture.destroy(!0)),this.pages=null)}}});var f0,kd,m0=g(()=>{fr();rr();Go();hl();Pe();as();Le();Do();ec();Md();Ql();d0();f0=class p0 extends nc{constructor(t){super(),this.resolution=1,this.pages=[],this._padding=0,this._measureCache=Object.create(null),this._currentChars=[],this._currentX=0,this._currentY=0,this._currentMaxCharHeight=0,this._currentPageIndex=-1,this._skipKerning=!1;let e={...p0.defaultOptions,...t};this._textureSize=e.textureSize,this._mipmap=e.mipmap;let r=e.style.clone();e.overrideFill&&(r._fill.color=16777215,r._fill.alpha=1,r._fill.texture=lt.WHITE,r._fill.fill=null),this.applyFillAsTint=e.overrideFill;let s=r.fontSize;r.fontSize=this.baseMeasurementFontSize;let n=Ms(r);e.overrideSize?r._stroke&&(r._stroke.width*=this.baseRenderedFontSize/s):r.fontSize=this.baseRenderedFontSize=s,this._style=r,this._skipKerning=e.skipKerning??!1,this.resolution=e.resolution??1,this._padding=e.padding??4,e.textureStyle&&(this._textureStyle=e.textureStyle instanceof gr?e.textureStyle:new gr(e.textureStyle)),this.fontMetrics=wr.measureFont(n),this.lineHeight=r.lineHeight||this.fontMetrics.fontSize||r.fontSize}ensureCharacters(t){let e=wr.graphemeSegmenter(t).filter(m=>!this._currentChars.includes(m)).filter((m,_,v)=>v.indexOf(m)===_);if(!e.length)return;this._currentChars=[...this._currentChars,...e];let r;this._currentPageIndex===-1?r=this._nextPage():r=this.pages[this._currentPageIndex];let{canvas:s,context:n}=r.canvasAndContext,o=r.texture.source,a=this._style,l=this._currentX,h=this._currentY,c=this._currentMaxCharHeight,u=this.baseRenderedFontSize/this.baseMeasurementFontSize,d=this._padding*u,f=!1,p=s.width/this.resolution,x=s.height/this.resolution;for(let m=0;m<e.length;m++){let _=e[m],v=wr.measureText(_,a,s,!1);v.lineHeight=v.height;let M=v.width*u,P=Math.ceil((a.fontStyle==="italic"?2:1)*M),z=v.height*u,k=P+d*2,R=z+d*2;if(f=!1,_!==`
`&&_!=="\r"&&_!=="	"&&_!==" "&&(f=!0,c=Math.ceil(Math.max(R,c))),l+k>p&&(h+=c,c=R,l=0,h+c>x)){o.update();let V=this._nextPage();s=V.canvasAndContext.canvas,n=V.canvasAndContext.context,o=V.texture.source,l=0,h=0,c=0}let mt=M/u-(a.dropShadow?.distance??0)-(a._stroke?.width??0);if(this.chars[_]={id:_.codePointAt(0),xOffset:-this._padding,yOffset:-this._padding,xAdvance:mt,kerning:{}},f){this._drawGlyph(n,v,l+d,h+d,u,a);let V=o.width*u,N=o.height*u,j=new Ht(l/V*o.width,h/N*o.height,k/V*o.width,R/N*o.height);this.chars[_].texture=new lt({source:o,frame:j}),l+=Math.ceil(k)}}o.update(),this._currentX=l,this._currentY=h,this._currentMaxCharHeight=c,this._skipKerning&&this._applyKerning(e,n)}get pageTextures(){return Et(Nt,"BitmapFont.pageTextures is deprecated, please use BitmapFont.pages instead."),this.pages}_applyKerning(t,e){let r=this._measureCache;for(let s=0;s<t.length;s++){let n=t[s];for(let o=0;o<this._currentChars.length;o++){let a=this._currentChars[o],l=r[n];l||(l=r[n]=e.measureText(n).width);let h=r[a];h||(h=r[a]=e.measureText(a).width);let c=e.measureText(n+a).width,u=c-(l+h);u&&(this.chars[n].kerning[a]=u),c=e.measureText(n+a).width,u=c-(l+h),u&&(this.chars[a].kerning[n]=u)}}}_nextPage(){this._currentPageIndex++;let t=this.resolution,e=$r.getOptimalCanvasAndContext(this._textureSize,this._textureSize,t);this._setupContext(e.context,this._style,t);let r=t*(this.baseRenderedFontSize/this.baseMeasurementFontSize),s=new lt({source:new oi({resource:e.canvas,resolution:r,alphaMode:"premultiply-alpha-on-upload",autoGenerateMipmaps:this._mipmap})});this._textureStyle&&(s.source.style=this._textureStyle);let n={canvasAndContext:e,texture:s};return this.pages[this._currentPageIndex]=n,n}_setupContext(t,e,r){e.fontSize=this.baseRenderedFontSize,t.scale(r,r),t.font=Ms(e),e.fontSize=this.baseMeasurementFontSize,t.textBaseline=e.textBaseline;let s=e._stroke,n=s?.width??0;if(s&&(t.lineWidth=n,t.lineJoin=s.join,t.miterLimit=s.miterLimit,t.strokeStyle=vn(s,t)),e._fill&&(t.fillStyle=vn(e._fill,t)),e.dropShadow){let o=e.dropShadow,a=Jt.shared.setValue(o.color).toArray(),l=o.blur*r,h=o.distance*r;t.shadowColor=`rgba(${a[0]*255},${a[1]*255},${a[2]*255},${o.alpha})`,t.shadowBlur=l,t.shadowOffsetX=Math.cos(o.angle)*h,t.shadowOffsetY=Math.sin(o.angle)*h}else t.shadowColor="black",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0}_drawGlyph(t,e,r,s,n,o){let a=e.text,l=e.fontProperties,c=(o._stroke?.width??0)*n,u=r+c/2,d=s-c/2,f=l.descent*n,p=e.lineHeight*n,x=!1;o.stroke&&c&&(x=!0,t.strokeText(a,u,d+p-f));let{shadowBlur:m,shadowOffsetX:_,shadowOffsetY:v}=t;o._fill&&(x&&(t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0),t.fillText(a,u,d+p-f)),x&&(t.shadowBlur=m,t.shadowOffsetX=_,t.shadowOffsetY=v)}destroy(){super.destroy();for(let t=0;t<this.pages.length;t++){let{canvasAndContext:e,texture:r}=this.pages[t];$r.returnCanvasAndContext(e),r.destroy(!0)}this.pages=null}};f0.defaultOptions={textureSize:512,style:new Ei,mipmap:!0};kd=f0});function oc(i,t,e,r){let s={width:0,height:0,offsetY:0,scale:t.fontSize/e.baseMeasurementFontSize,lines:[{width:0,charPositions:[],spaceWidth:0,spacesIndex:[],chars:[]}]};s.offsetY=e.baseLineOffset;let n=s.lines[0],o=null,a=!0,l={spaceWord:!1,width:0,start:0,index:0,positions:[],chars:[]},h=e.baseMeasurementFontSize/t.fontSize,c=t.letterSpacing*h,u=t.wordWrapWidth*h,d=t.lineHeight?t.lineHeight*h:e.lineHeight,f=t.wordWrap&&t.breakWords,p=_=>{let v=n.width;for(let M=0;M<l.index;M++){let P=_.positions[M];n.chars.push(_.chars[M]),n.charPositions.push(P+v)}n.width+=_.width,a=!1,l.width=0,l.index=0,l.chars.length=0},x=()=>{let _=n.chars.length-1;if(r){let v=n.chars[_];for(;v===" ";)n.width-=e.chars[v].xAdvance,v=n.chars[--_]}s.width=Math.max(s.width,n.width),n={width:0,charPositions:[],chars:[],spaceWidth:0,spacesIndex:[]},a=!0,s.lines.push(n),s.height+=d},m=_=>_-c>u;for(let _=0;_<i.length+1;_++){let v,M=_===i.length;M||(v=i[_]);let P=e.chars[v]||e.chars[" "];if(/(?:\s)/.test(v)||v==="\r"||v===`
`||M){if(!a&&t.wordWrap&&m(n.width+l.width)?(x(),p(l),M||n.charPositions.push(0)):(l.start=n.width,p(l),M||n.charPositions.push(0)),v==="\r"||v===`
`)x();else if(!M){let mt=P.xAdvance+(P.kerning[o]||0)+c;n.width+=mt,n.spaceWidth=mt,n.spacesIndex.push(n.charPositions.length),n.chars.push(v)}}else{let R=P.kerning[o]||0,mt=P.xAdvance+R+c;f&&m(n.width+l.width+mt)&&(p(l),x()),l.positions[l.index++]=l.width+R,l.chars.push(v),l.width+=mt}o=v}return x(),t.align==="center"?tw(s):t.align==="right"?ew(s):t.align==="justify"&&rw(s),s}function tw(i){for(let t=0;t<i.lines.length;t++){let e=i.lines[t],r=i.width/2-e.width/2;for(let s=0;s<e.charPositions.length;s++)e.charPositions[s]+=r}}function ew(i){for(let t=0;t<i.lines.length;t++){let e=i.lines[t],r=i.width-e.width;for(let s=0;s<e.charPositions.length;s++)e.charPositions[s]+=r}}function rw(i){let t=i.width;for(let e=0;e<i.lines.length;e++){let r=i.lines[e],s=0,n=r.spacesIndex[s++],o=0,a=r.spacesIndex.length,h=(t-r.width)/a;for(let c=0;c<r.charPositions.length;c++)c===n&&(n=r.spacesIndex[s++],o+=h),r.charPositions[c]+=o}}var Rd=g(()=>{"use strict"});function g0(i){if(i==="")return[];typeof i=="string"&&(i=[i]);let t=[];for(let e=0,r=i.length;e<r;e++){let s=i[e];if(Array.isArray(s)){if(s.length!==2)throw new Error(`[BitmapFont]: Invalid character range length, expecting 2 got ${s.length}.`);if(s[0].length===0||s[1].length===0)throw new Error("[BitmapFont]: Invalid character delimiter.");let n=s[0].charCodeAt(0),o=s[1].charCodeAt(0);if(o<n)throw new Error("[BitmapFont]: Invalid character range.");for(let a=n,l=o;a<=l;a++)t.push(String.fromCharCode(a))}else t.push(...Array.from(s))}if(t.length===0)throw new Error("[BitmapFont]: Empty set when resolving characters.");return t}var x0=g(()=>{"use strict"});var ac,Bd,_0,y0=g(()=>{Sd();co();Le();Ge();Do();Ql();m0();Rd();x0();ac=0,Bd=class{constructor(){this.ALPHA=[["a","z"],["A","Z"]," "],this.NUMERIC=[["0","9"]],this.ALPHANUMERIC=[["a","z"],["A","Z"],["0","9"]," "],this.ASCII=[[" ","~"]],this.defaultOptions={chars:this.ALPHANUMERIC,resolution:1,padding:4,skipKerning:!1,textureStyle:null},this.measureCache=tc(1e3)}getFont(t,e){let r=`${e.fontFamily}-bitmap`,s=!0;if(e._fill.fill&&!e._stroke?(r+=e._fill.fill.styleKey,s=!1):(e._stroke||e.dropShadow)&&(r=`${e.styleKey}-bitmap`,s=!1),!Ye.has(r)){let o=Object.create(e);o.lineHeight=0;let a=new kd({style:o,overrideFill:s,overrideSize:!0,...this.defaultOptions});ac++,ac>50&&Pt("BitmapText",`You have dynamically created ${ac} bitmap fonts, this can be inefficient. Try pre installing your font styles using \`BitmapFont.install({name:"style1", style})\``),a.once("destroy",()=>{ac--,Ye.remove(r)}),Ye.set(r,a)}let n=Ye.get(r);return n.ensureCharacters?.(t),n}getLayout(t,e,r=!0){let s=this.getFont(t,e),n=`${t}-${e.styleKey}-${r}`;if(this.measureCache.has(n))return this.measureCache.get(n);let o=wr.graphemeSegmenter(t),a=oc(o,e,s,r);return this.measureCache.set(n,a),a}measureText(t,e,r=!0){return this.getLayout(t,e,r)}install(...t){let e=t[0];typeof e=="string"&&(e={name:e,style:t[1],chars:t[2]?.chars,resolution:t[2]?.resolution,padding:t[2]?.padding,skipKerning:t[2]?.skipKerning},Et(Nt,"BitmapFontManager.install(name, style, options) is deprecated, use BitmapFontManager.install({name, style, ...options})"));let r=e?.name;if(!r)throw new Error("[BitmapFontManager] Property `name` is required.");e={...this.defaultOptions,...e};let s=e.style,n=s instanceof Ei?s:new Ei(s),o=e.dynamicFill??this._canUseTintForStyle(n),a=new kd({style:n,overrideFill:o,skipKerning:e.skipKerning,padding:e.padding,resolution:e.resolution,overrideSize:!1,textureStyle:e.textureStyle}),l=g0(e.chars);return a.ensureCharacters(l.join("")),Ye.set(`${r}-bitmap`,a),a.once("destroy",()=>Ye.remove(`${r}-bitmap`)),a}uninstall(t){let e=`${t}-bitmap`,r=Ye.get(e);r&&r.destroy()}_canUseTintForStyle(t){return!t._stroke&&(!t.dropShadow||t.dropShadow.color===0)&&!t._fill.fill&&t._fill.color===16777215}},_0=new Bd});function b0(i,t){t.groupTransform=i.groupTransform,t.groupColorAlpha=i.groupColorAlpha,t.groupColor=i.groupColor,t.groupBlendMode=i.groupBlendMode,t.globalDisplayStatus=i.globalDisplayStatus,t.groupTransform=i.groupTransform,t.localDisplayStatus=i.localDisplayStatus,t.groupAlpha=i.groupAlpha,t._roundPixels=i._roundPixels}var Id,Oo,v0=g(()=>{co();et();s0();Do();u0();y0();Rd();Id=class extends ic{destroy(){this.context.customShader&&this.context.customShader.destroy(),super.destroy()}},Oo=class{constructor(t){this._renderer=t}validateRenderable(t){let e=this._getGpuBitmapText(t);return this._renderer.renderPipes.graphics.validateRenderable(e)}addRenderable(t,e){let r=this._getGpuBitmapText(t);b0(t,r),t._didTextUpdate&&(t._didTextUpdate=!1,this._updateContext(t,r)),this._renderer.renderPipes.graphics.addRenderable(r,e),r.context.customShader&&this._updateDistanceField(t)}updateRenderable(t){let e=this._getGpuBitmapText(t);b0(t,e),this._renderer.renderPipes.graphics.updateRenderable(e),e.context.customShader&&this._updateDistanceField(t)}_updateContext(t,e){let{context:r}=e,s=_0.getFont(t.text,t._style);r.clear(),s.distanceField.type!=="none"&&(r.customShader||(r.customShader=new sc(this._renderer.limits.maxBatchableTextures)));let n=wr.graphemeSegmenter(t.text),o=t._style,a=s.baseLineOffset,l=oc(n,o,s,!0),h=o.padding,c=l.scale,u=l.width,d=l.height+l.offsetY;o._stroke&&(u+=o._stroke.width/c,d+=o._stroke.width/c),r.translate(-t._anchor._x*u-h,-t._anchor._y*d-h).scale(c,c);let f=s.applyFillAsTint?o._fill.color:16777215,p=s.fontMetrics.fontSize,x=s.lineHeight;o.lineHeight&&(p=o.fontSize/c,x=o.lineHeight/c);let m=(x-p)/2;m-s.baseLineOffset<0&&(m=0);for(let _=0;_<l.lines.length;_++){let v=l.lines[_];for(let M=0;M<v.charPositions.length;M++){let P=v.chars[M],z=s.chars[P];if(z?.texture){let k=z.texture;r.texture(k,f||"black",Math.round(v.charPositions[M]+z.xOffset),Math.round(a+z.yOffset+m),k.orig.width,k.orig.height)}}a+=x}}_getGpuBitmapText(t){return t._gpuData[this._renderer.uid]||this.initGpuText(t)}initGpuText(t){let e=new Id;return t._gpuData[this._renderer.uid]=e,this._updateContext(t,e),e}_updateDistanceField(t){let e=this._getGpuBitmapText(t).context,r=t._style.fontFamily,s=Ye.get(`${r}-bitmap`),{a:n,b:o,c:a,d:l}=t.groupTransform,h=Math.sqrt(n*n+o*o),c=Math.sqrt(a*a+l*l),u=(Math.abs(h)+Math.abs(c))/2,d=s.baseRenderedFontSize/t._style.fontSize,f=u*s.distanceField.range*(1/d);e.customShader.resources.localUniforms.uniforms.uDistance=f}destroy(){this._renderer=null}};Oo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"bitmapText"}});var Fd=g(()=>{et();v0();Mt.add(Oo)});var lc,T0=g(()=>{Ro();lc=class extends ui{constructor(t){super(),this.generatingTexture=!1,this.currentKey="--",this._renderer=t,t.runners.resolutionChange.add(this)}resolutionChange(){let t=this.renderable;t._autoResolution&&t.onViewUpdate()}destroy(){let{htmlText:t}=this._renderer;t.getReferenceCount(this.currentKey)===null?t.returnTexturePromise(this.texturePromise):t.decreaseReferenceCount(this.currentKey),this._renderer.runners.resolutionChange.remove(this),this.texturePromise=null,this._renderer=null}}});var Lo,S0=g(()=>{et();Pe();id();T0();Lo=class{constructor(t){this._renderer=t}validateRenderable(t){let e=this._getGpuText(t),r=t.styleKey;return e.currentKey!==r}addRenderable(t,e){let r=this._getGpuText(t);if(t._didTextUpdate){let s=t._autoResolution?this._renderer.resolution:t.resolution;(r.currentKey!==t.styleKey||t.resolution!==s)&&this._updateGpuText(t).catch(n=>{console.error(n)}),t._didTextUpdate=!1,ko(r,t)}this._renderer.renderPipes.batch.addToBatch(r,e)}updateRenderable(t){let e=this._getGpuText(t);e._batcher.updateElement(e)}async _updateGpuText(t){t._didTextUpdate=!1;let e=this._getGpuText(t);if(e.generatingTexture)return;let r=e.texturePromise;e.texturePromise=null,e.generatingTexture=!0,t._resolution=t._autoResolution?this._renderer.resolution:t.resolution;let s=this._renderer.htmlText.getTexturePromise(t);r&&(s=s.finally(()=>{this._renderer.htmlText.decreaseReferenceCount(e.currentKey),this._renderer.htmlText.returnTexturePromise(r)})),e.texturePromise=s,e.currentKey=t.styleKey,e.texture=await s;let n=t.renderGroup||t.parentRenderGroup;n&&(n.structureDidChange=!0),e.generatingTexture=!1,ko(e,t)}_getGpuText(t){return t._gpuData[this._renderer.uid]||this.initGpuText(t)}initGpuText(t){let e=new lc(this._renderer);return e.renderable=t,e.transform=t.groupTransform,e.texture=lt.EMPTY,e.bounds={minX:0,maxX:1,minY:0,maxY:0},e.roundPixels=this._renderer._roundPixels|t._roundPixels,t._resolution=t._autoResolution?this._renderer.resolution:t.resolution,t._gpuData[this._renderer.uid]=e,e}destroy(){this._renderer=null}};Lo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"htmlText"}});function w0(){let{userAgent:i}=qt.get().getNavigator();return/^((?!chrome|android).)*safari/i.test(i)}var M0=g(()=>{qe()});var E0,P0,Tn,Gd=g(()=>{qe();E0="http://www.w3.org/2000/svg",P0="http://www.w3.org/1999/xhtml",Tn=class{constructor(){this.svgRoot=document.createElementNS(E0,"svg"),this.foreignObject=document.createElementNS(E0,"foreignObject"),this.domElement=document.createElementNS(P0,"div"),this.styleElement=document.createElementNS(P0,"style");let{foreignObject:t,svgRoot:e,styleElement:r,domElement:s}=this;t.setAttribute("width","10000"),t.setAttribute("height","10000"),t.style.overflow="hidden",e.appendChild(t),t.appendChild(r),t.appendChild(s),this.image=qt.get().createImage()}destroy(){this.svgRoot.remove(),this.foreignObject.remove(),this.styleElement.remove(),this.domElement.remove(),this.image.src="",this.image.remove(),this.svgRoot=null,this.foreignObject=null,this.styleElement=null,this.domElement=null,this.image=null,this.canvasAndContext=null}}});function C0(i,t){let e=t.fontFamily,r=[],s={},n=/font-family:([^;"\s]+)/g,o=i.match(n);function a(l){s[l]||(r.push(l),s[l]=!0)}if(Array.isArray(e))for(let l=0;l<e.length;l++)a(e[l]);else a(e);o&&o.forEach(l=>{let h=l.split(":")[1].trim();a(h)});for(let l in t.tagStyles){let h=t.tagStyles[l].fontFamily;a(h)}return r}var A0=g(()=>{"use strict"});async function k0(i){let e=await(await qt.get().fetch(i)).blob(),r=new FileReader;return await new Promise((n,o)=>{r.onloadend=()=>n(r.result),r.onerror=o,r.readAsDataURL(e)})}var R0=g(()=>{qe()});async function B0(i,t){let e=await k0(t);return`@font-face {
        font-family: "${i.fontFamily}";
        font-weight: ${i.fontWeight};
        font-style: ${i.fontStyle};
        src: url('${e}');
    }`}var I0=g(()=>{R0()});async function F0(i){let t=i.filter(e=>Ye.has(`${e}-and-url`)).map(e=>{if(!Dd.has(e)){let{entries:r}=Ye.get(`${e}-and-url`),s=[];r.forEach(n=>{let o=n.url,l=n.faces.map(h=>({weight:h.weight,style:h.style}));s.push(...l.map(h=>B0({fontWeight:h.weight,fontStyle:h.style,fontFamily:e},o)))}),Dd.set(e,Promise.all(s).then(n=>n.join(`
`)))}return Dd.get(e)});return(await Promise.all(t)).join(`
`)}var Dd,G0=g(()=>{co();I0();Dd=new Map});function D0(i,t,e,r,s){let{domElement:n,styleElement:o,svgRoot:a}=s;n.innerHTML=`<style>${t.cssStyle}</style><div style='padding:0;'>${i}</div>`,n.setAttribute("style",`transform: scale(${e});transform-origin: top left; display: inline-block`),o.textContent=r;let{width:l,height:h}=s.image;return a.setAttribute("width",l.toString()),a.setAttribute("height",h.toString()),new XMLSerializer().serializeToString(a)}var U0=g(()=>{"use strict"});function O0(i,t){let e=$r.getOptimalCanvasAndContext(i.width,i.height,t),{context:r}=e;return r.clearRect(0,0,i.width,i.height),r.drawImage(i,0,0),e}var L0=g(()=>{Go()});function N0(i,t,e){return new Promise(async r=>{e&&await new Promise(s=>setTimeout(s,100)),i.onload=()=>{r()},i.src=`data:image/svg+xml;charset=utf8,${encodeURIComponent(t)}`,i.crossOrigin="anonymous"})}var H0=g(()=>{"use strict"});function z0(i,t,e,r){r||(r=W0||(W0=new Tn));let{domElement:s,styleElement:n,svgRoot:o}=r;s.innerHTML=`<style>${t.cssStyle};</style><div style='padding:0'>${i}</div>`,s.setAttribute("style","transform-origin: top left; display: inline-block"),e&&(n.textContent=e),document.body.appendChild(o);let a=s.getBoundingClientRect();o.remove();let l=t.padding*2;return{width:a.width-l,height:a.height-l}}var W0,V0=g(()=>{Gd()});var No,X0=g(()=>{et();Go();Wi();vi();M0();Ge();ei();bd();Gd();A0();G0();U0();L0();H0();V0();No=class{constructor(t){this._activeTextures={},this._renderer=t,this._createCanvas=t.type===ir.WEBGPU}getTexture(t){return this.getTexturePromise(t)}getManagedTexture(t){let e=t.styleKey;if(this._activeTextures[e])return this._increaseReferenceCount(e),this._activeTextures[e].promise;let r=this._buildTexturePromise(t).then(s=>(this._activeTextures[e].texture=s,s));return this._activeTextures[e]={texture:null,promise:r,usageCount:1},r}getReferenceCount(t){return this._activeTextures[t]?.usageCount??null}_increaseReferenceCount(t){this._activeTextures[t].usageCount++}decreaseReferenceCount(t){let e=this._activeTextures[t];e&&(e.usageCount--,e.usageCount===0&&(e.texture?this._cleanUp(e.texture):e.promise.then(r=>{e.texture=r,this._cleanUp(e.texture)}).catch(()=>{Pt("HTMLTextSystem: Failed to clean texture")}),this._activeTextures[t]=null))}getTexturePromise(t){return this._buildTexturePromise(t)}async _buildTexturePromise(t){let{text:e,style:r,resolution:s,textureStyle:n}=t,o=xe.get(Tn),a=C0(e,r),l=await F0(a),h=z0(e,r,l,o),c=Math.ceil(Math.ceil(Math.max(1,h.width)+r.padding*2)*s),u=Math.ceil(Math.ceil(Math.max(1,h.height)+r.padding*2)*s),d=o.image,f=2;d.width=(c|0)+f,d.height=(u|0)+f;let p=D0(e,r,s,l,o);await N0(d,p,w0()&&a.length>0);let x=d,m;this._createCanvas&&(m=O0(d,s));let _=Jl(m?m.canvas:x,d.width-f,d.height-f,s);return n&&(_.source.style=n),this._createCanvas&&(this._renderer.texture.initSource(_.source),$r.returnCanvasAndContext(m)),xe.return(o),_}returnTexturePromise(t){t.then(e=>{this._cleanUp(e)}).catch(()=>{Pt("HTMLTextSystem: Failed to clean texture")})}_cleanUp(t){De.returnTexture(t,!0),t.source.resource=null,t.source.uploadMethodId="unknown"}destroy(){this._renderer=null;for(let t in this._activeTextures)this._activeTextures[t]&&this.returnTexturePromise(this._activeTextures[t].promise);this._activeTextures=null}};No.extension={type:[E.WebGLSystem,E.WebGPUSystem,E.CanvasSystem],name:"htmlText"}});var Ud=g(()=>{et();S0();X0();Mt.add(No);Mt.add(Lo)});var Y0,Sn,cc=g(()=>{gs();Xi();tn();Le();Y0=class j0 extends Dr{constructor(...t){let e=t[0]??{};e instanceof Float32Array&&(Et(Nt,"use new MeshGeometry({ positions, uvs, indices }) instead"),e={positions:e,uvs:t[1],indices:t[2]}),e={...j0.defaultOptions,...e};let r=e.positions||new Float32Array([0,0,1,0,1,1,0,1]),s=e.uvs;s||(e.positions?s=new Float32Array(r.length):s=new Float32Array([0,0,1,0,1,1,0,1]));let n=e.indices||new Uint32Array([0,1,2,0,2,3]),o=e.shrinkBuffersToFit,a=new je({data:r,label:"attribute-mesh-positions",shrinkToFit:o,usage:te.VERTEX|te.COPY_DST}),l=new je({data:s,label:"attribute-mesh-uvs",shrinkToFit:o,usage:te.VERTEX|te.COPY_DST}),h=new je({data:n,label:"index-mesh-buffer",shrinkToFit:o,usage:te.INDEX|te.COPY_DST});super({attributes:{aPosition:{buffer:a,format:"float32x2",stride:8,offset:0},aUV:{buffer:l,format:"float32x2",stride:8,offset:0}},indexBuffer:h,topology:e.topology}),this.batchMode="auto"}get positions(){return this.attributes.aPosition.buffer.data}set positions(t){this.attributes.aPosition.buffer.data=t}get uvs(){return this.attributes.aUV.buffer.data}set uvs(t){this.attributes.aUV.buffer.data=t}get indices(){return this.indexBuffer.data}set indices(t){this.indexBuffer.data=t}};Y0.defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1};Sn=Y0});var Ho,UU,wn,hc=g(()=>{"use strict";Ho={name:"local-uniform-bit",vertex:{header:`

            struct LocalUniforms {
                uTransformMatrix:mat3x3<f32>,
                uColor:vec4<f32>,
                uRound:f32,
            }

            @group(1) @binding(0) var<uniform> localUniforms : LocalUniforms;
        `,main:`
            vColor *= localUniforms.uColor;
            modelMatrix *= localUniforms.uTransformMatrix;
        `,end:`
            if(localUniforms.uRound == 1)
            {
                vPosition = vec4(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
            }
        `}},UU={...Ho,vertex:{...Ho.vertex,header:Ho.vertex.header.replace("group(1)","group(2)")}},wn={name:"local-uniform-bit",vertex:{header:`

            uniform mat3 uTransformMatrix;
            uniform vec4 uColor;
            uniform float uRound;
        `,main:`
            vColor *= uColor;
            modelMatrix = uTransformMatrix;
        `,end:`
            if(uRound == 1.)
            {
                gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
            }
        `}}});var $0,K0,q0=g(()=>{"use strict";$0={name:"tiling-bit",vertex:{header:`
            struct TilingUniforms {
                uMapCoord:mat3x3<f32>,
                uClampFrame:vec4<f32>,
                uClampOffset:vec2<f32>,
                uTextureTransform:mat3x3<f32>,
                uSizeAnchor:vec4<f32>
            };

            @group(2) @binding(0) var<uniform> tilingUniforms: TilingUniforms;
            @group(2) @binding(1) var uTexture: texture_2d<f32>;
            @group(2) @binding(2) var uSampler: sampler;
        `,main:`
            uv = (tilingUniforms.uTextureTransform * vec3(uv, 1.0)).xy;

            position = (position - tilingUniforms.uSizeAnchor.zw) * tilingUniforms.uSizeAnchor.xy;
        `},fragment:{header:`
            struct TilingUniforms {
                uMapCoord:mat3x3<f32>,
                uClampFrame:vec4<f32>,
                uClampOffset:vec2<f32>,
                uTextureTransform:mat3x3<f32>,
                uSizeAnchor:vec4<f32>
            };

            @group(2) @binding(0) var<uniform> tilingUniforms: TilingUniforms;
            @group(2) @binding(1) var uTexture: texture_2d<f32>;
            @group(2) @binding(2) var uSampler: sampler;
        `,main:`

            var coord = vUV + ceil(tilingUniforms.uClampOffset - vUV);
            coord = (tilingUniforms.uMapCoord * vec3(coord, 1.0)).xy;
            var unclamped = coord;
            coord = clamp(coord, tilingUniforms.uClampFrame.xy, tilingUniforms.uClampFrame.zw);

            var bias = 0.;

            if(unclamped.x == coord.x && unclamped.y == coord.y)
            {
                bias = -32.;
            }

            outColor = textureSampleBias(uTexture, uSampler, coord, bias);
        `}},K0={name:"tiling-bit",vertex:{header:`
            uniform mat3 uTextureTransform;
            uniform vec4 uSizeAnchor;

        `,main:`
            uv = (uTextureTransform * vec3(aUV, 1.0)).xy;

            position = (position - uSizeAnchor.zw) * uSizeAnchor.xy;
        `},fragment:{header:`
            uniform sampler2D uTexture;
            uniform mat3 uMapCoord;
            uniform vec4 uClampFrame;
            uniform vec2 uClampOffset;
        `,main:`

        vec2 coord = vUV + ceil(uClampOffset - vUV);
        coord = (uMapCoord * vec3(coord, 1.0)).xy;
        vec2 unclamped = coord;
        coord = clamp(coord, uClampFrame.xy, uClampFrame.zw);

        outColor = texture(uTexture, coord, unclamped == coord ? 0.0 : -32.0);// lod-bias very negative to force lod 0

        `}}});var Od,Ld,uc,Z0=g(()=>{ne();nn();hc();cn();Ti();Rr();Pe();q0();uc=class extends sr{constructor(){Od??(Od=sn({name:"tiling-sprite-shader",bits:[Ho,$0,ln]})),Ld??(Ld=li({name:"tiling-sprite-shader",bits:[wn,K0,ci]}));let t=new Re({uMapCoord:{value:new it,type:"mat3x3<f32>"},uClampFrame:{value:new Float32Array([0,0,1,1]),type:"vec4<f32>"},uClampOffset:{value:new Float32Array([0,0]),type:"vec2<f32>"},uTextureTransform:{value:new it,type:"mat3x3<f32>"},uSizeAnchor:{value:new Float32Array([100,100,.5,.5]),type:"vec4<f32>"}});super({glProgram:Ld,gpuProgram:Od,resources:{localUniforms:new Re({uTransformMatrix:{value:new it,type:"mat3x3<f32>"},uColor:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uRound:{value:0,type:"f32"}}),tilingUniforms:t,uTexture:lt.EMPTY.source,uSampler:lt.EMPTY.source.style}})}updateUniforms(t,e,r,s,n,o){let a=this.resources.tilingUniforms,l=o.width,h=o.height,c=o.textureMatrix,u=a.uniforms.uTextureTransform;u.set(r.a*l/t,r.b*l/e,r.c*h/t,r.d*h/e,r.tx/t,r.ty/e),u.invert(),a.uniforms.uMapCoord=c.mapCoord,a.uniforms.uClampFrame=c.uClampFrame,a.uniforms.uClampOffset=c.uClampOffset,a.uniforms.uTextureTransform=u,a.uniforms.uSizeAnchor[0]=t,a.uniforms.uSizeAnchor[1]=e,a.uniforms.uSizeAnchor[2]=s,a.uniforms.uSizeAnchor[3]=n,o&&(this.resources.uTexture=o.source,this.resources.uSampler=o.source.style)}}});var dc,Q0=g(()=>{cc();dc=class extends Sn{constructor(){super({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])})}}});function J0(i,t){let e=i.anchor.x,r=i.anchor.y;t[0]=-e*i.width,t[1]=-r*i.height,t[2]=(1-e)*i.width,t[3]=-r*i.height,t[4]=(1-e)*i.width,t[5]=(1-r)*i.height,t[6]=-e*i.width,t[7]=(1-r)*i.height}var tb=g(()=>{"use strict"});function eb(i,t,e,r){let s=0,n=i.length/(t||2),o=r.a,a=r.b,l=r.c,h=r.d,c=r.tx,u=r.ty;for(e*=t;s<n;){let d=i[e],f=i[e+1];i[e]=o*d+l*f+c,i[e+1]=a*d+h*f+u,e+=t,s++}}var rb=g(()=>{"use strict"});function ib(i,t){let e=i.texture,r=e.frame.width,s=e.frame.height,n=0,o=0;i.applyAnchorToTexture&&(n=i.anchor.x,o=i.anchor.y),t[0]=t[6]=-n,t[2]=t[4]=1-n,t[1]=t[3]=-o,t[5]=t[7]=1-o;let a=it.shared;a.copyFrom(i._tileTransform.matrix),a.tx/=i.width,a.ty/=i.height,a.invert(),a.scale(i.width/r,i.height/s),eb(t,2,0,a)}var sb=g(()=>{ne();rb()});var fc,Nd,Wo,nb=g(()=>{et();uo();Si();vi();mn();Gl();cc();Z0();Q0();tb();sb();fc=new dc,Nd=class{constructor(){this.canBatch=!0,this.geometry=new Sn({indices:fc.indices.slice(),positions:fc.positions.slice(),uvs:fc.uvs.slice()})}destroy(){this.geometry.destroy(),this.shader?.destroy()}},Wo=class{constructor(t){this._state=lr.default2d,this._renderer=t}validateRenderable(t){let e=this._getTilingSpriteData(t),r=e.canBatch;this._updateCanBatch(t);let s=e.canBatch;if(s&&s===r){let{batchableMesh:n}=e;return!n._batcher.checkAndUpdateTexture(n,t.texture)}return r!==s}addRenderable(t,e){let r=this._renderer.renderPipes.batch;this._updateCanBatch(t);let s=this._getTilingSpriteData(t),{geometry:n,canBatch:o}=s;if(o){s.batchableMesh||(s.batchableMesh=new $i);let a=s.batchableMesh;t.didViewUpdate&&(this._updateBatchableMesh(t),a.geometry=n,a.renderable=t,a.transform=t.groupTransform,a.setTexture(t._texture)),a.roundPixels=this._renderer._roundPixels|t._roundPixels,r.addToBatch(a,e)}else r.break(e),s.shader||(s.shader=new uc),this.updateRenderable(t),e.add(t)}execute(t){let{shader:e}=this._getTilingSpriteData(t);e.groups[0]=this._renderer.globalUniforms.bindGroup;let r=e.resources.localUniforms.uniforms;r.uTransformMatrix=t.groupTransform,r.uRound=this._renderer._roundPixels|t._roundPixels,hi(t.groupColorAlpha,r.uColor,0),this._state.blendMode=bi(t.groupBlendMode,t.texture._source),this._renderer.encoder.draw({geometry:fc,shader:e,state:this._state})}updateRenderable(t){let e=this._getTilingSpriteData(t),{canBatch:r}=e;if(r){let{batchableMesh:s}=e;t.didViewUpdate&&this._updateBatchableMesh(t),s._batcher.updateElement(s)}else if(t.didViewUpdate){let{shader:s}=e;s.updateUniforms(t.width,t.height,t._tileTransform.matrix,t.anchor.x,t.anchor.y,t.texture)}}_getTilingSpriteData(t){return t._gpuData[this._renderer.uid]||this._initTilingSpriteData(t)}_initTilingSpriteData(t){let e=new Nd;return e.renderable=t,t._gpuData[this._renderer.uid]=e,e}_updateBatchableMesh(t){let e=this._getTilingSpriteData(t),{geometry:r}=e,s=t.texture.source.style;s.addressMode!=="repeat"&&(s.addressMode="repeat",s.update()),ib(t,r.uvs),J0(t,r.positions)}destroy(){this._renderer=null}_updateCanBatch(t){let e=this._getTilingSpriteData(t),r=t.texture,s=!0;return this._renderer.type===ir.WEBGL&&(s=this._renderer.context.supports.nonPowOf2wrapping),e.canBatch=r.textureMatrix.isSimple&&(s||r.source.isPowerOfTwo),e.canBatch}};Wo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"tilingSprite"}});var Hd=g(()=>{et();nb();Mt.add(Wo)});var ob,lb,cb=g(()=>{Le();cc();ob=class ab extends Sn{constructor(...t){super({});let e=t[0]??{};typeof e=="number"&&(Et(Nt,"PlaneGeometry constructor changed please use { width, height, verticesX, verticesY } instead"),e={width:e,height:t[1],verticesX:t[2],verticesY:t[3]}),this.build(e)}build(t){t={...ab.defaultOptions,...t},this.verticesX=this.verticesX??t.verticesX,this.verticesY=this.verticesY??t.verticesY,this.width=this.width??t.width,this.height=this.height??t.height;let e=this.verticesX*this.verticesY,r=[],s=[],n=[],o=this.verticesX-1,a=this.verticesY-1,l=this.width/o,h=this.height/a;for(let u=0;u<e;u++){let d=u%this.verticesX,f=u/this.verticesX|0;r.push(d*l,f*h),s.push(d/o,f/a)}let c=o*a;for(let u=0;u<c;u++){let d=u%o,f=u/o|0,p=f*this.verticesX+d,x=f*this.verticesX+d+1,m=(f+1)*this.verticesX+d,_=(f+1)*this.verticesX+d+1;n.push(p,x,m,x,_,m)}this.buffers[0].data=new Float32Array(r),this.buffers[1].data=new Float32Array(s),this.indexBuffer.data=new Uint32Array(n),this.buffers[0].update(),this.buffers[1].update(),this.indexBuffer.update()}};ob.defaultOptions={width:100,height:100,verticesX:10,verticesY:10};lb=ob});var hb,db,fb=g(()=>{cb();hb=class ub extends lb{constructor(t={}){t={...ub.defaultOptions,...t},super({width:t.width,height:t.height,verticesX:4,verticesY:4}),this.update(t)}update(t){this.width=t.width??this.width,this.height=t.height??this.height,this._originalWidth=t.originalWidth??this._originalWidth,this._originalHeight=t.originalHeight??this._originalHeight,this._leftWidth=t.leftWidth??this._leftWidth,this._rightWidth=t.rightWidth??this._rightWidth,this._topHeight=t.topHeight??this._topHeight,this._bottomHeight=t.bottomHeight??this._bottomHeight,this._anchorX=t.anchor?.x,this._anchorY=t.anchor?.y,this.updateUvs(),this.updatePositions()}updatePositions(){let t=this.positions,{width:e,height:r,_leftWidth:s,_rightWidth:n,_topHeight:o,_bottomHeight:a,_anchorX:l,_anchorY:h}=this,c=s+n,u=e>c?1:e/c,d=o+a,f=r>d?1:r/d,p=Math.min(u,f),x=l*e,m=h*r;t[0]=t[8]=t[16]=t[24]=-x,t[2]=t[10]=t[18]=t[26]=s*p-x,t[4]=t[12]=t[20]=t[28]=e-n*p-x,t[6]=t[14]=t[22]=t[30]=e-x,t[1]=t[3]=t[5]=t[7]=-m,t[9]=t[11]=t[13]=t[15]=o*p-m,t[17]=t[19]=t[21]=t[23]=r-a*p-m,t[25]=t[27]=t[29]=t[31]=r-m,this.getBuffer("aPosition").update()}updateUvs(){let t=this.uvs;t[0]=t[8]=t[16]=t[24]=0,t[1]=t[3]=t[5]=t[7]=0,t[6]=t[14]=t[22]=t[30]=1,t[25]=t[27]=t[29]=t[31]=1;let e=1/this._originalWidth,r=1/this._originalHeight;t[2]=t[10]=t[18]=t[26]=e*this._leftWidth,t[9]=t[11]=t[13]=t[15]=r*this._topHeight,t[4]=t[12]=t[20]=t[28]=1-e*this._rightWidth,t[17]=t[19]=t[21]=t[23]=1-r*this._bottomHeight,this.getBuffer("aUV").update()}};hb.defaultOptions={width:100,height:100,leftWidth:10,topHeight:10,rightWidth:10,bottomHeight:10,originalWidth:100,originalHeight:100};db=hb});var Wd,zo,pb=g(()=>{et();Gl();fb();Wd=class extends $i{constructor(){super(),this.geometry=new db}destroy(){this.geometry.destroy()}},zo=class{constructor(t){this._renderer=t}addRenderable(t,e){let r=this._getGpuSprite(t);t.didViewUpdate&&this._updateBatchableSprite(t,r),this._renderer.renderPipes.batch.addToBatch(r,e)}updateRenderable(t){let e=this._getGpuSprite(t);t.didViewUpdate&&this._updateBatchableSprite(t,e),e._batcher.updateElement(e)}validateRenderable(t){let e=this._getGpuSprite(t);return!e._batcher.checkAndUpdateTexture(e,t._texture)}_updateBatchableSprite(t,e){e.geometry.update(t),e.setTexture(t._texture)}_getGpuSprite(t){return t._gpuData[this._renderer.uid]||this._initGPUSprite(t)}_initGPUSprite(t){let e=t._gpuData[this._renderer.uid]=new Wd,r=e;return r.renderable=t,r.transform=t.groupTransform,r.texture=t._texture,r.roundPixels=this._renderer._roundPixels|t._roundPixels,t.didViewUpdate||this._updateBatchableSprite(t,r),e}destroy(){this._renderer=null}};zo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"nineSliceSprite"}});var zd=g(()=>{et();pb();Mt.add(zo)});var Vo,mb=g(()=>{et();Vo=class{constructor(t){this._renderer=t}push(t,e,r){this._renderer.renderPipes.batch.break(r),r.add({renderPipeId:"filter",canBundle:!1,action:"pushFilter",container:e,filterEffect:t})}pop(t,e,r){this._renderer.renderPipes.batch.break(r),r.add({renderPipeId:"filter",action:"popFilter",canBundle:!1})}execute(t){t.action==="pushFilter"?this._renderer.filter.push(t):t.action==="popFilter"&&this._renderer.filter.pop()}destroy(){this._renderer=null}};Vo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"filter"}});var gb,pc,Xd=g(()=>{Yi();_s();Ti();Si();gb=class Vd extends sr{constructor(t){t={...Vd.defaultOptions,...t},super(t),this.enabled=!0,this._state=lr.for2d(),this.blendMode=t.blendMode,this.padding=t.padding,typeof t.antialias=="boolean"?this.antialias=t.antialias?"on":"off":this.antialias=t.antialias,this.resolution=t.resolution,this.blendRequired=t.blendRequired,this.clipToViewport=t.clipToViewport,this.addResource("uTexture",0,1),t.blendRequired&&this.addResource("uBackTexture",0,3)}apply(t,e,r,s){t.applyFilter(this,e,r,s)}get blendMode(){return this._state.blendMode}set blendMode(t){this._state.blendMode=t}static from(t){let{gpu:e,gl:r,...s}=t,n,o;return e&&(n=Tr.from(e)),r&&(o=br.from(r)),new Vd({gpuProgram:n,glProgram:o,...s})}};gb.defaultOptions={blendMode:"normal",resolution:1,padding:0,antialias:"off",blendRequired:!1,clipToViewport:!0};pc=gb});var xb,_b=g(()=>{xb=`in vec2 aPosition;
out vec2 vTextureCoord;

uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;

vec4 filterVertexPosition( void )
{
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

vec2 filterTextureCoord( void )
{
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
}

void main(void)
{
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
}
`});var yb,bb=g(()=>{yb=`in vec2 vTextureCoord;
out vec4 finalColor;
uniform sampler2D uTexture;
void main() {
    finalColor = texture(uTexture, vTextureCoord);
}
`});var Yd,vb=g(()=>{Yd=`struct GlobalFilterUniforms {
  uInputSize: vec4<f32>,
  uInputPixel: vec4<f32>,
  uInputClamp: vec4<f32>,
  uOutputFrame: vec4<f32>,
  uGlobalFrame: vec4<f32>,
  uOutputTexture: vec4<f32>,
};

@group(0) @binding(0) var <uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler: sampler;

struct VSOutput {
  @builtin(position) position: vec4<f32>,
  @location(0) uv: vec2<f32>
};

fn filterVertexPosition(aPosition: vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0 * gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord(aPosition: vec2<f32>) -> vec2<f32>
{
    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

@vertex
fn mainVertex(
  @location(0) aPosition: vec2<f32>,
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition)
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
) -> @location(0) vec4<f32> {
    return textureSample(uTexture, uSampler, uv);
}
`});var mc,Tb=g(()=>{Yi();_s();Xd();_b();bb();vb();mc=class extends pc{constructor(){let t=Tr.from({vertex:{source:Yd,entryPoint:"mainVertex"},fragment:{source:Yd,entryPoint:"mainFragment"},name:"passthrough-filter"}),e=br.from({vertex:xb,fragment:yb,name:"passthrough-filter"});super({gpuProgram:t,glProgram:e})}}});function wb(i,t){t.clear();let e=t.matrix;for(let r=0;r<i.length;r++){let s=i[r];if(s.globalDisplayStatus<7)continue;let n=s.renderGroup??s.parentRenderGroup;n?.isCachedAsTexture?t.matrix=Sb.copyFrom(n.textureOffsetInverseTransform).append(s.worldTransform):n?._parentCacheAsTextureRenderGroup?t.matrix=Sb.copyFrom(n._parentCacheAsTextureRenderGroup.inverseWorldTransform).append(s.groupTransform):t.matrix=s.worldTransform,t.addBounds(s.bounds)}return t.matrix=e,t}var Sb,Mb=g(()=>{ne();Sb=new it});var iw,jd,Xo,Eb=g(()=>{et();Tb();ne();Qs();tn();Rr();Pe();Wi();vi();mr();Mb();Ge();iw=new Dr({attributes:{aPosition:{buffer:new Float32Array([0,0,1,0,1,1,0,1]),format:"float32x2",stride:8,offset:0}},indexBuffer:new Uint32Array([0,1,2,0,2,3])}),jd=class{constructor(){this.skip=!1,this.inputTexture=null,this.backTexture=null,this.filters=null,this.bounds=new _e,this.container=null,this.blendRequired=!1,this.outputRenderSurface=null,this.globalFrame={x:0,y:0,width:0,height:0},this.firstEnabledIndex=-1,this.lastEnabledIndex=-1}},Xo=class{constructor(t){this._filterStackIndex=0,this._filterStack=[],this._filterGlobalUniforms=new Re({uInputSize:{value:new Float32Array(4),type:"vec4<f32>"},uInputPixel:{value:new Float32Array(4),type:"vec4<f32>"},uInputClamp:{value:new Float32Array(4),type:"vec4<f32>"},uOutputFrame:{value:new Float32Array(4),type:"vec4<f32>"},uGlobalFrame:{value:new Float32Array(4),type:"vec4<f32>"},uOutputTexture:{value:new Float32Array(4),type:"vec4<f32>"}}),this._globalFilterBindGroup=new yr({}),this.renderer=t}get activeBackTexture(){return this._activeFilterData?.backTexture}push(t){let e=this.renderer,r=t.filterEffect.filters,s=this._pushFilterData();s.skip=!1,s.filters=r,s.container=t.container,s.outputRenderSurface=e.renderTarget.renderSurface;let n=e.renderTarget.renderTarget.colorTexture.source,o=n.resolution,a=n.antialias;if(r.every(f=>!f.enabled)){s.skip=!0;return}let l=s.bounds;if(this._calculateFilterArea(t,l),this._calculateFilterBounds(s,e.renderTarget.rootViewPort,a,o,1),s.skip)return;let h=this._getPreviousFilterData(),c=this._findFilterResolution(o),u=0,d=0;h&&(u=h.bounds.minX,d=h.bounds.minY),this._calculateGlobalFrame(s,u,d,c,n.width,n.height),this._setupFilterTextures(s,l,e,h)}generateFilteredTexture({texture:t,filters:e}){let r=this._pushFilterData();this._activeFilterData=r,r.skip=!1,r.filters=e;let s=t.source,n=s.resolution,o=s.antialias;if(e.every(f=>!f.enabled))return r.skip=!0,t;let a=r.bounds;if(a.addRect(t.frame),this._calculateFilterBounds(r,a.rectangle,o,n,0),r.skip)return t;let l=n;this._calculateGlobalFrame(r,0,0,l,s.width,s.height),r.outputRenderSurface=De.getOptimalTexture(a.width,a.height,r.resolution,r.antialias),r.backTexture=lt.EMPTY,r.inputTexture=t,this.renderer.renderTarget.finishRenderPass(),this._applyFiltersToTexture(r,!0);let d=r.outputRenderSurface;return d.source.alphaMode="premultiplied-alpha",d}pop(){let t=this.renderer,e=this._popFilterData();e.skip||(t.globalUniforms.pop(),t.renderTarget.finishRenderPass(),this._activeFilterData=e,this._applyFiltersToTexture(e,!1),e.blendRequired&&De.returnTexture(e.backTexture),De.returnTexture(e.inputTexture))}getBackTexture(t,e,r){let s=t.colorTexture.source._resolution,n=De.getOptimalTexture(e.width,e.height,s,!1),o=e.minX,a=e.minY;r&&(o-=r.minX,a-=r.minY),o=Math.floor(o*s),a=Math.floor(a*s);let l=Math.ceil(e.width*s),h=Math.ceil(e.height*s);return this.renderer.renderTarget.copyToTexture(t,n,{x:o,y:a},{width:l,height:h},{x:0,y:0}),n}applyFilter(t,e,r,s){let n=this.renderer,o=this._activeFilterData,l=o.outputRenderSurface===r,h=n.renderTarget.rootRenderTarget.colorTexture.source._resolution,c=this._findFilterResolution(h),u=0,d=0;if(l){let p=this._findPreviousFilterOffset();u=p.x,d=p.y}this._updateFilterUniforms(e,r,o,u,d,c,l,s);let f=t.enabled?t:this._getPassthroughFilter();this._setupBindGroupsAndRender(f,e,n)}calculateSpriteMatrix(t,e){let r=this._activeFilterData,s=t.set(r.inputTexture._source.width,0,0,r.inputTexture._source.height,r.bounds.minX,r.bounds.minY),n=e.worldTransform.copyTo(it.shared),o=e.renderGroup||e.parentRenderGroup;return o&&o.cacheToLocalTransform&&n.prepend(o.cacheToLocalTransform),n.invert(),s.prepend(n),s.scale(1/e.texture.orig.width,1/e.texture.orig.height),s.translate(e.anchor.x,e.anchor.y),s}destroy(){this._passthroughFilter?.destroy(!0),this._passthroughFilter=null}_getPassthroughFilter(){return this._passthroughFilter??(this._passthroughFilter=new mc),this._passthroughFilter}_setupBindGroupsAndRender(t,e,r){if(r.renderPipes.uniformBatch){let s=r.renderPipes.uniformBatch.getUboResource(this._filterGlobalUniforms);this._globalFilterBindGroup.setResource(s,0)}else this._globalFilterBindGroup.setResource(this._filterGlobalUniforms,0);this._globalFilterBindGroup.setResource(e.source,1),this._globalFilterBindGroup.setResource(e.source.style,2),t.groups[0]=this._globalFilterBindGroup,r.encoder.draw({geometry:iw,shader:t,state:t._state,topology:"triangle-list"}),r.type===ir.WEBGL&&r.renderTarget.finishRenderPass()}_setupFilterTextures(t,e,r,s){if(t.backTexture=lt.EMPTY,t.inputTexture=De.getOptimalTexture(e.width,e.height,t.resolution,t.antialias),t.blendRequired){r.renderTarget.finishRenderPass();let n=r.renderTarget.getRenderTarget(t.outputRenderSurface);t.backTexture=this.getBackTexture(n,e,s?.bounds)}r.renderTarget.bind(t.inputTexture,!0),r.globalUniforms.push({offset:e})}_calculateGlobalFrame(t,e,r,s,n,o){let a=t.globalFrame;a.x=e*s,a.y=r*s,a.width=n*s,a.height=o*s}_updateFilterUniforms(t,e,r,s,n,o,a,l){let h=this._filterGlobalUniforms.uniforms,c=h.uOutputFrame,u=h.uInputSize,d=h.uInputPixel,f=h.uInputClamp,p=h.uGlobalFrame,x=h.uOutputTexture;a?(c[0]=r.bounds.minX-s,c[1]=r.bounds.minY-n):(c[0]=0,c[1]=0),c[2]=t.frame.width,c[3]=t.frame.height,u[0]=t.source.width,u[1]=t.source.height,u[2]=1/u[0],u[3]=1/u[1],d[0]=t.source.pixelWidth,d[1]=t.source.pixelHeight,d[2]=1/d[0],d[3]=1/d[1],f[0]=.5*d[2],f[1]=.5*d[3],f[2]=t.frame.width*u[2]-.5*d[2],f[3]=t.frame.height*u[3]-.5*d[3];let m=this.renderer.renderTarget.rootRenderTarget.colorTexture;p[0]=s*o,p[1]=n*o,p[2]=m.source.width*o,p[3]=m.source.height*o,e instanceof lt&&(e.source.resource=null);let _=this.renderer.renderTarget.getRenderTarget(e);this.renderer.renderTarget.bind(e,!!l),e instanceof lt?(x[0]=e.frame.width,x[1]=e.frame.height):(x[0]=_.width,x[1]=_.height),x[2]=_.isRoot?-1:1,this._filterGlobalUniforms.update()}_findFilterResolution(t){let e=this._filterStackIndex-1;for(;e>0&&this._filterStack[e].skip;)--e;return e>0&&this._filterStack[e].inputTexture?this._filterStack[e].inputTexture.source._resolution:t}_findPreviousFilterOffset(){let t=0,e=0,r=this._filterStackIndex;for(;r>0;){r--;let s=this._filterStack[r];if(!s.skip){t=s.bounds.minX,e=s.bounds.minY;break}}return{x:t,y:e}}_calculateFilterArea(t,e){if(t.renderables?wb(t.renderables,e):t.filterEffect.filterArea?(e.clear(),e.addRect(t.filterEffect.filterArea),e.applyMatrix(t.container.worldTransform)):t.container.getFastGlobalBounds(!0,e),t.container){let s=(t.container.renderGroup||t.container.parentRenderGroup).cacheToLocalTransform;s&&e.applyMatrix(s)}}_applyFiltersToTexture(t,e){let r=t.inputTexture,s=t.bounds,n=t.filters,o=t.firstEnabledIndex,a=t.lastEnabledIndex;if(this._globalFilterBindGroup.setResource(r.source.style,2),this._globalFilterBindGroup.setResource(t.backTexture.source,3),o===a)n[o].apply(this,r,t.outputRenderSurface,e);else{let l=t.inputTexture,h=De.getOptimalTexture(s.width,s.height,l.source._resolution,!1),c=h;for(let u=o;u<a;u++){let d=n[u];if(!d.enabled)continue;d.apply(this,l,c,!0);let f=l;l=c,c=f}n[a].apply(this,l,t.outputRenderSurface,e),De.returnTexture(h)}}_calculateFilterBounds(t,e,r,s,n){let o=this.renderer,a=t.bounds,l=t.filters,h=1/0,c=0,u=!0,d=!1,f=!1,p=!0,x=-1,m=-1;for(let _=0;_<l.length;_++){let v=l[_];if(!v.enabled)continue;if(x===-1&&(x=_),m=_,h=Math.min(h,v.resolution==="inherit"?s:v.resolution),c+=v.padding,v.antialias==="off"?u=!1:v.antialias==="inherit"&&u&&(u=r),v.clipToViewport||(p=!1),!!!(v.compatibleRenderers&o.type)){f=!1;break}if(v.blendRequired&&!(o.backBuffer?.useBackBuffer??!0)){Pt("Blend filter requires backBuffer on WebGL renderer to be enabled. Set `useBackBuffer: true` in the renderer options."),f=!1;break}f=!0,d||(d=v.blendRequired)}if(!f){t.skip=!0;return}if(p&&a.fitBounds(0,e.width/s,0,e.height/s),a.scale(h).ceil().scale(1/h).pad((c|0)*n),!a.isPositive){t.skip=!0;return}t.antialias=u,t.resolution=h,t.blendRequired=d,t.firstEnabledIndex=x,t.lastEnabledIndex=m}_popFilterData(){return this._filterStackIndex--,this._filterStack[this._filterStackIndex]}_getPreviousFilterData(){let t,e=this._filterStackIndex-1;for(;e>0&&(e--,t=this._filterStack[e],!!t.skip););return t}_pushFilterData(){let t=this._filterStack[this._filterStackIndex];return t||(t=this._filterStack[this._filterStackIndex]=new jd),this._filterStackIndex++,t}};Xo.extension={type:[E.WebGLSystem,E.WebGPUSystem],name:"filter"}});var $d=g(()=>{et();mb();Eb();Mt.add(Xo);Mt.add(Vo)});var sw={};var Pb=g(()=>{Qm();Nh();sg();og();nl();dl();Zu();Qu();rd();Pd();Fd();Ud();Hd();zd();$d()});var nw={};var Ab=g(()=>{Nh();nl();dl();Zu();Qu();rd();Pd();Fd();Ud();Hd();zd();$d()});async function Rb(i){if(!i)for(let t=0;t<Kd.length;t++){let e=Kd[t];if(e.value.test()){await e.value.load();return}}}var Kd,Bb=g(()=>{et();Kd=[];Mt.handleByNamedList(E.Environment,Kd)});function gc(){if(typeof Yo=="boolean")return Yo;try{Yo=new Function("param1","param2","param3","return param1[param2] === param3;")({a:"b"},"a","b")===!0}catch{Yo=!1}return Yo}var Yo,qd=g(()=>{"use strict"});var Or,jo=g(()=>{"use strict";Or=(i=>(i[i.NONE=0]="NONE",i[i.COLOR=16384]="COLOR",i[i.STENCIL=1024]="STENCIL",i[i.DEPTH=256]="DEPTH",i[i.COLOR_DEPTH=16640]="COLOR_DEPTH",i[i.COLOR_STENCIL=17408]="COLOR_STENCIL",i[i.DEPTH_STENCIL=1280]="DEPTH_STENCIL",i[i.ALL=17664]="ALL",i))(Or||{})});var Mn,Zd=g(()=>{"use strict";Mn=class{constructor(t){this.items=[],this._name=t}emit(t,e,r,s,n,o,a,l){let{name:h,items:c}=this;for(let u=0,d=c.length;u<d;u++)c[u][h](t,e,r,s,n,o,a,l);return this}add(t){return t[this._name]&&(this.remove(t),this.items.push(t)),this}remove(t){let e=this.items.indexOf(t);return e!==-1&&this.items.splice(e,1),this}contains(t){return this.items.indexOf(t)!==-1}removeAll(){return this.items.length=0,this}destroy(){this.removeAll(),this.items=null,this._name=null}get empty(){return this.items.length===0}get name(){return this._name}}});var ow,Ib,Gb,Db=g(()=>{fr();Bb();ri();qd();Ke();Le();ns();jo();Zd();or();ow=["init","destroy","contextChange","resolutionChange","resetState","renderEnd","renderStart","render","update","postrender","prerender"],Ib=class Fb extends ge{constructor(t){super(),this.uid=Lt("renderer"),this.runners=Object.create(null),this.renderPipes=Object.create(null),this._initOptions={},this._systemsHash=Object.create(null),this.type=t.type,this.name=t.name,this.config=t;let e=[...ow,...this.config.runners??[]];this._addRunners(...e),this._unsafeEvalCheck()}async init(t={}){let e=t.skipExtensionImports===!0?!0:t.manageImports===!1;await Rb(e),this._addSystems(this.config.systems),this._addPipes(this.config.renderPipes,this.config.renderPipeAdaptors);for(let r in this._systemsHash)t={...this._systemsHash[r].constructor.defaultOptions,...t};t={...Fb.defaultOptions,...t},this._roundPixels=t.roundPixels?1:0;for(let r=0;r<this.runners.init.items.length;r++)await this.runners.init.items[r].init(t);this._initOptions=t}render(t,e){let r=t;if(r instanceof Ne&&(r={container:r},e&&(Et(Nt,"passing a second argument is deprecated, please use render options instead"),r.target=e.renderTexture)),r.target||(r.target=this.view.renderTarget),r.target===this.view.renderTarget&&(this._lastObjectRendered=r.container,r.clearColor??(r.clearColor=this.background.colorRgba),r.clear??(r.clear=this.background.clearBeforeRender)),r.clearColor){let s=Array.isArray(r.clearColor)&&r.clearColor.length===4;r.clearColor=s?r.clearColor:Jt.shared.setValue(r.clearColor).toArray()}r.transform||(r.container.updateLocalTransform(),r.transform=r.container.localTransform),r.container.visible&&(r.container.enableRenderGroup(),this.runners.prerender.emit(r),this.runners.renderStart.emit(r),this.runners.render.emit(r),this.runners.renderEnd.emit(r),this.runners.postrender.emit(r))}resize(t,e,r){let s=this.view.resolution;this.view.resize(t,e,r),this.emit("resize",this.view.screen.width,this.view.screen.height,this.view.resolution),r!==void 0&&r!==s&&this.runners.resolutionChange.emit(r)}clear(t={}){let e=this;t.target||(t.target=e.renderTarget.renderTarget),t.clearColor||(t.clearColor=this.background.colorRgba),t.clear??(t.clear=Or.ALL);let{clear:r,clearColor:s,target:n}=t;Jt.shared.setValue(s??this.background.colorRgba),e.renderTarget.clear(n,r,Jt.shared.toArray())}get resolution(){return this.view.resolution}set resolution(t){this.view.resolution=t,this.runners.resolutionChange.emit(t)}get width(){return this.view.texture.frame.width}get height(){return this.view.texture.frame.height}get canvas(){return this.view.canvas}get lastObjectRendered(){return this._lastObjectRendered}get renderingToScreen(){return this.renderTarget.renderingToScreen}get screen(){return this.view.screen}_addRunners(...t){t.forEach(e=>{this.runners[e]=new Mn(e)})}_addSystems(t){let e;for(e in t){let r=t[e];this._addSystem(r.value,r.name)}}_addSystem(t,e){let r=new t(this);if(this[e])throw new Error(`Whoops! The name "${e}" is already in use`);this[e]=r,this._systemsHash[e]=r;for(let s in this.runners)this.runners[s].add(r);return this}_addPipes(t,e){let r=e.reduce((s,n)=>(s[n.name]=n.value,s),{});t.forEach(s=>{let n=s.value,o=s.name,a=r[o];this.renderPipes[o]=new n(this,a?new a:null),this.runners.destroy.add(this.renderPipes[o])})}destroy(t=!1){this.runners.destroy.items.reverse(),this.runners.destroy.emit(t),(t===!0||typeof t=="object"&&t.releaseGlobalResources)&&Gr.release(),Object.values(this.runners).forEach(e=>{e.destroy()}),this._systemsHash=null,this.renderPipes=null}generateTexture(t){return this.textureGenerator.generateTexture(t)}get roundPixels(){return!!this._roundPixels}_unsafeEvalCheck(){if(!gc())throw new Error("Current environment does not allow unsafe-eval, please use pixi.js/unsafe-eval module to enable support.")}resetState(){this.runners.resetState.emit()}};Ib.defaultOptions={resolution:1,failIfMajorPerformanceCaveat:!1,roundPixels:!1};Gb=Ib});var En,Qd=g(()=>{or();En="8.14.3"});var Jd,$o,Ub=g(()=>{et();Qd();Jd=class{static init(){globalThis.__PIXI_APP_INIT__?.(this,En)}static destroy(){}};Jd.extension=E.Application;$o=class{constructor(t){this._renderer=t}init(){globalThis.__PIXI_RENDERER_INIT__?.(this._renderer,En)}destroy(){this._renderer=null}};$o.extension={type:[E.WebGLSystem,E.WebGPUSystem],name:"initHook",priority:-10}});var Ob,Lb=g(()=>{Ob=`in vec2 vMaskCoord;
in vec2 vTextureCoord;

uniform sampler2D uTexture;
uniform sampler2D uMaskTexture;

uniform float uAlpha;
uniform vec4 uMaskClamp;
uniform float uInverse;

out vec4 finalColor;

void main(void)
{
    float clip = step(3.5,
        step(uMaskClamp.x, vMaskCoord.x) +
        step(uMaskClamp.y, vMaskCoord.y) +
        step(vMaskCoord.x, uMaskClamp.z) +
        step(vMaskCoord.y, uMaskClamp.w));

    // TODO look into why this is needed
    float npmAlpha = uAlpha;
    vec4 original = texture(uTexture, vTextureCoord);
    vec4 masky = texture(uMaskTexture, vMaskCoord);
    float alphaMul = 1.0 - npmAlpha * (1.0 - masky.a);

    float a = alphaMul * masky.r * npmAlpha * clip;

    if (uInverse == 1.0) {
        a = 1.0 - a;
    }

    finalColor = original * a;
}
`});var Nb,Hb=g(()=>{Nb=`in vec2 aPosition;

out vec2 vTextureCoord;
out vec2 vMaskCoord;


uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;
uniform mat3 uFilterMatrix;

vec4 filterVertexPosition(  vec2 aPosition )
{
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
       
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

vec2 filterTextureCoord(  vec2 aPosition )
{
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
}

vec2 getFilterCoord( vec2 aPosition )
{
    return  ( uFilterMatrix * vec3( filterTextureCoord(aPosition), 1.0)  ).xy;
}   

void main(void)
{
    gl_Position = filterVertexPosition(aPosition);
    vTextureCoord = filterTextureCoord(aPosition);
    vMaskCoord = getFilterCoord(aPosition);
}
`});var tf,Wb=g(()=>{tf=`struct GlobalFilterUniforms {
  uInputSize:vec4<f32>,
  uInputPixel:vec4<f32>,
  uInputClamp:vec4<f32>,
  uOutputFrame:vec4<f32>,
  uGlobalFrame:vec4<f32>,
  uOutputTexture:vec4<f32>,
};

struct MaskUniforms {
  uFilterMatrix:mat3x3<f32>,
  uMaskClamp:vec4<f32>,
  uAlpha:f32,
  uInverse:f32,
};

@group(0) @binding(0) var<uniform> gfu: GlobalFilterUniforms;
@group(0) @binding(1) var uTexture: texture_2d<f32>;
@group(0) @binding(2) var uSampler : sampler;

@group(1) @binding(0) var<uniform> filterUniforms : MaskUniforms;
@group(1) @binding(1) var uMaskTexture: texture_2d<f32>;

struct VSOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv : vec2<f32>,
    @location(1) filterUv : vec2<f32>,
};

fn filterVertexPosition(aPosition:vec2<f32>) -> vec4<f32>
{
    var position = aPosition * gfu.uOutputFrame.zw + gfu.uOutputFrame.xy;

    position.x = position.x * (2.0 / gfu.uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*gfu.uOutputTexture.z / gfu.uOutputTexture.y) - gfu.uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

fn filterTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
    return aPosition * (gfu.uOutputFrame.zw * gfu.uInputSize.zw);
}

fn globalTextureCoord( aPosition:vec2<f32> ) -> vec2<f32>
{
  return  (aPosition.xy / gfu.uGlobalFrame.zw) + (gfu.uGlobalFrame.xy / gfu.uGlobalFrame.zw);
}

fn getFilterCoord(aPosition:vec2<f32> ) -> vec2<f32>
{
  return ( filterUniforms.uFilterMatrix * vec3( filterTextureCoord(aPosition), 1.0)  ).xy;
}

fn getSize() -> vec2<f32>
{
  return gfu.uGlobalFrame.zw;
}

@vertex
fn mainVertex(
  @location(0) aPosition : vec2<f32>,
) -> VSOutput {
  return VSOutput(
   filterVertexPosition(aPosition),
   filterTextureCoord(aPosition),
   getFilterCoord(aPosition)
  );
}

@fragment
fn mainFragment(
  @location(0) uv: vec2<f32>,
  @location(1) filterUv: vec2<f32>,
  @builtin(position) position: vec4<f32>
) -> @location(0) vec4<f32> {

    var maskClamp = filterUniforms.uMaskClamp;
    var uAlpha = filterUniforms.uAlpha;

    var clip = step(3.5,
      step(maskClamp.x, filterUv.x) +
      step(maskClamp.y, filterUv.y) +
      step(filterUv.x, maskClamp.z) +
      step(filterUv.y, maskClamp.w));

    var mask = textureSample(uMaskTexture, uSampler, filterUv);
    var source = textureSample(uTexture, uSampler, uv);
    var alphaMul = 1.0 - uAlpha * (1.0 - mask.a);

    var a: f32 = alphaMul * mask.r * uAlpha * clip;

    if (filterUniforms.uInverse == 1.0) {
        a = 1.0 - a;
    }

    return source * a;
}
`});var xc,zb=g(()=>{ne();Yi();_s();Rr();kh();Xd();Lb();Hb();Wb();xc=class extends pc{constructor(t){let{sprite:e,...r}=t,s=new Xs(e.texture),n=new Re({uFilterMatrix:{value:new it,type:"mat3x3<f32>"},uMaskClamp:{value:s.uClampFrame,type:"vec4<f32>"},uAlpha:{value:1,type:"f32"},uInverse:{value:t.inverse?1:0,type:"f32"}}),o=Tr.from({vertex:{source:tf,entryPoint:"mainVertex"},fragment:{source:tf,entryPoint:"mainFragment"}}),a=br.from({vertex:Nb,fragment:Ob,name:"mask-filter"});super({...r,gpuProgram:o,glProgram:a,clipToViewport:!1,resources:{filterUniforms:n,uMaskTexture:e.texture.source}}),this.sprite=e,this._textureMatrix=s}set inverse(t){this.resources.filterUniforms.uniforms.uInverse=t?1:0}get inverse(){return this.resources.filterUniforms.uniforms.uInverse===1}apply(t,e,r,s){this._textureMatrix.texture=this.sprite.texture,t.calculateSpriteMatrix(this.resources.filterUniforms.uniforms.uFilterMatrix,this.sprite).prepend(this._textureMatrix.mapCoord),this.resources.uMaskTexture=this.sprite.texture.source,t.applyFilter(this,e,r,s)}}});var Ko,Vb=g(()=>{et();Si();Ko=class{constructor(){this._tempState=lr.for2d(),this._didUploadHash={}}init(t){t.renderer.runners.contextChange.add(this)}contextChange(){this._didUploadHash={}}start(t,e,r){let s=t.renderer,n=this._didUploadHash[r.uid];s.shader.bind(r,n),n||(this._didUploadHash[r.uid]=!0),s.shader.updateUniformGroup(s.globalUniforms.uniformGroup),s.geometry.bind(e,r.glProgram)}execute(t,e){let r=t.renderer;this._tempState.blendMode=e.blendMode,r.state.set(this._tempState);let s=e.textures.textures;for(let n=0;n<e.textures.count;n++)r.texture.bind(s[n],n);r.geometry.draw(e.topology,e.size,e.start)}};Ko.extension={type:[E.WebGLPipesAdaptor],name:"batch"}});var ef,rf,Yb=g(()=>{et();Si();Mu();ef=class Xb{constructor(t,e){this.state=lr.for2d(),this._batchersByInstructionSet=Object.create(null),this._activeBatches=Object.create(null),this.renderer=t,this._adaptor=e,this._adaptor.init?.(this)}static getBatcher(t){return new this._availableBatchers[t]}buildStart(t){let e=this._batchersByInstructionSet[t.uid];e||(e=this._batchersByInstructionSet[t.uid]=Object.create(null),e.default||(e.default=new yo({maxTextures:this.renderer.limits.maxBatchableTextures}))),this._activeBatches=e,this._activeBatch=this._activeBatches.default;for(let r in this._activeBatches)this._activeBatches[r].begin()}addToBatch(t,e){if(this._activeBatch.name!==t.batcherName){this._activeBatch.break(e);let r=this._activeBatches[t.batcherName];r||(r=this._activeBatches[t.batcherName]=Xb.getBatcher(t.batcherName),r.begin()),this._activeBatch=r}this._activeBatch.add(t)}break(t){this._activeBatch.break(t)}buildEnd(t){this._activeBatch.break(t);let e=this._activeBatches;for(let r in e){let s=e[r],n=s.geometry;n.indexBuffer.setDataWithSize(s.indexBuffer,s.indexSize,!0),n.buffers[0].setDataWithSize(s.attributeBuffer.float32View,s.attributeSize,!1)}}upload(t){let e=this._batchersByInstructionSet[t.uid];for(let r in e){let s=e[r],n=s.geometry;s.dirty&&(s.dirty=!1,n.buffers[0].update(s.attributeSize*4))}}execute(t){if(t.action==="startBatch"){let e=t.batcher,r=e.geometry,s=e.shader;this._adaptor.start(this,r,s)}this._adaptor.execute(this,t)}destroy(){this.state=null,this.renderer=null,this._adaptor=null;for(let t in this._activeBatches)this._activeBatches[t].destroy();this._activeBatches=null}};ef.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"batch"};ef._availableBatchers=Object.create(null);rf=ef;Mt.handleByMap(E.Batcher,rf._availableBatchers);Mt.add(yo)});var jb,$b=g(()=>{"use strict";jb={name:"texture-bit",vertex:{header:`
            uniform mat3 uTextureMatrix;
        `,main:`
            uv = (uTextureMatrix * vec3(uv, 1.0)).xy;
        `},fragment:{header:`
        uniform sampler2D uTexture;


        `,main:`
            outColor = texture(uTexture, vUV);
        `}}});var aw,sf,qo,Kb=g(()=>{et();Va();zb();mr();Yn();al();ei();Pe();Wi();vi();aw=new _e,sf=class extends gi{constructor(){super(),this.filters=[new xc({sprite:new ni(lt.EMPTY),inverse:!1,resolution:"inherit",antialias:"inherit"})]}get sprite(){return this.filters[0].sprite}set sprite(t){this.filters[0].sprite=t}get inverse(){return this.filters[0].inverse}set inverse(t){this.filters[0].inverse=t}},qo=class{constructor(t){this._activeMaskStage=[],this._renderer=t}push(t,e,r){let s=this._renderer;if(s.renderPipes.batch.break(r),r.add({renderPipeId:"alphaMask",action:"pushMaskBegin",mask:t,inverse:e._maskOptions.inverse,canBundle:!1,maskedContainer:e}),t.inverse=e._maskOptions.inverse,t.renderMaskToTexture){let n=t.mask;n.includeInBuild=!0,n.collectRenderables(r,s,null),n.includeInBuild=!1}s.renderPipes.batch.break(r),r.add({renderPipeId:"alphaMask",action:"pushMaskEnd",mask:t,maskedContainer:e,inverse:e._maskOptions.inverse,canBundle:!1})}pop(t,e,r){this._renderer.renderPipes.batch.break(r),r.add({renderPipeId:"alphaMask",action:"popMaskEnd",mask:t,inverse:e._maskOptions.inverse,canBundle:!1})}execute(t){let e=this._renderer,r=t.mask.renderMaskToTexture;if(t.action==="pushMaskBegin"){let s=xe.get(sf);if(s.inverse=t.inverse,r){t.mask.mask.measurable=!0;let n=Hs(t.mask.mask,!0,aw);t.mask.mask.measurable=!1,n.ceil();let o=e.renderTarget.renderTarget.colorTexture.source,a=De.getOptimalTexture(n.width,n.height,o._resolution,o.antialias);e.renderTarget.push(a,!0),e.globalUniforms.push({offset:n,worldColor:4294967295});let l=s.sprite;l.texture=a,l.worldTransform.tx=n.minX,l.worldTransform.ty=n.minY,this._activeMaskStage.push({filterEffect:s,maskedContainer:t.maskedContainer,filterTexture:a})}else s.sprite=t.mask.mask,this._activeMaskStage.push({filterEffect:s,maskedContainer:t.maskedContainer})}else if(t.action==="pushMaskEnd"){let s=this._activeMaskStage[this._activeMaskStage.length-1];r&&(e.type===ir.WEBGL&&e.renderTarget.finishRenderPass(),e.renderTarget.pop(),e.globalUniforms.pop()),e.filter.push({renderPipeId:"filter",action:"pushFilter",container:s.maskedContainer,filterEffect:s.filterEffect,canBundle:!1})}else if(t.action==="popMaskEnd"){e.filter.pop();let s=this._activeMaskStage.pop();r&&De.returnTexture(s.filterTexture),xe.return(s.filterEffect)}}destroy(){this._renderer=null,this._activeMaskStage=null}};qo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"alphaMask"}});var Zo,qb=g(()=>{et();Zo=class{constructor(t){this._colorStack=[],this._colorStackIndex=0,this._currentColor=0,this._renderer=t}buildStart(){this._colorStack[0]=15,this._colorStackIndex=1,this._currentColor=15}push(t,e,r){this._renderer.renderPipes.batch.break(r);let n=this._colorStack;n[this._colorStackIndex]=n[this._colorStackIndex-1]&t.mask;let o=this._colorStack[this._colorStackIndex];o!==this._currentColor&&(this._currentColor=o,r.add({renderPipeId:"colorMask",colorMask:o,canBundle:!1})),this._colorStackIndex++}pop(t,e,r){this._renderer.renderPipes.batch.break(r);let n=this._colorStack;this._colorStackIndex--;let o=n[this._colorStackIndex-1];o!==this._currentColor&&(this._currentColor=o,r.add({renderPipeId:"colorMask",colorMask:o,canBundle:!1}))}execute(t){this._renderer.colorMask.setMask(t.colorMask)}destroy(){this._renderer=null,this._colorStack=null}};Zo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"colorMask"}});var Qo,Zb=g(()=>{et();jo();ho();Qo=class{constructor(t){this._maskStackHash={},this._maskHash=new WeakMap,this._renderer=t}push(t,e,r){var s;let n=t,o=this._renderer;o.renderPipes.batch.break(r),o.renderPipes.blendMode.setBlendMode(n.mask,"none",r),r.add({renderPipeId:"stencilMask",action:"pushMaskBegin",mask:t,inverse:e._maskOptions.inverse,canBundle:!1});let a=n.mask;a.includeInBuild=!0,this._maskHash.has(n)||this._maskHash.set(n,{instructionsStart:0,instructionsLength:0});let l=this._maskHash.get(n);l.instructionsStart=r.instructionSize,a.collectRenderables(r,o,null),a.includeInBuild=!1,o.renderPipes.batch.break(r),r.add({renderPipeId:"stencilMask",action:"pushMaskEnd",mask:t,inverse:e._maskOptions.inverse,canBundle:!1});let h=r.instructionSize-l.instructionsStart-1;l.instructionsLength=h;let c=o.renderTarget.renderTarget.uid;(s=this._maskStackHash)[c]??(s[c]=0)}pop(t,e,r){let s=t,n=this._renderer;n.renderPipes.batch.break(r),n.renderPipes.blendMode.setBlendMode(s.mask,"none",r),r.add({renderPipeId:"stencilMask",action:"popMaskBegin",inverse:e._maskOptions.inverse,canBundle:!1});let o=this._maskHash.get(t);for(let a=0;a<o.instructionsLength;a++)r.instructions[r.instructionSize++]=r.instructions[o.instructionsStart++];r.add({renderPipeId:"stencilMask",action:"popMaskEnd",canBundle:!1})}execute(t){var e;let r=this._renderer,s=r.renderTarget.renderTarget.uid,n=(e=this._maskStackHash)[s]??(e[s]=0);t.action==="pushMaskBegin"?(r.renderTarget.ensureDepthStencil(),r.stencil.setStencilMode(ze.RENDERING_MASK_ADD,n),n++,r.colorMask.setMask(0)):t.action==="pushMaskEnd"?(t.inverse?r.stencil.setStencilMode(ze.INVERSE_MASK_ACTIVE,n):r.stencil.setStencilMode(ze.MASK_ACTIVE,n),r.colorMask.setMask(15)):t.action==="popMaskBegin"?(r.colorMask.setMask(0),n!==0?r.stencil.setStencilMode(ze.RENDERING_MASK_REMOVE,n):(r.renderTarget.clear(null,Or.STENCIL),r.stencil.setStencilMode(ze.DISABLED,n)),n--):t.action==="popMaskEnd"&&(t.inverse?r.stencil.setStencilMode(ze.INVERSE_MASK_ACTIVE,n):r.stencil.setStencilMode(ze.MASK_ACTIVE,n),r.colorMask.setMask(15)),this._maskStackHash[s]=n}destroy(){this._renderer=null,this._maskStackHash=null,this._maskHash=null}};Qo.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"stencilMask"}});var Jo,Qb=g(()=>{"use strict";Jo=(i=>(i[i.ELEMENT_ARRAY_BUFFER=34963]="ELEMENT_ARRAY_BUFFER",i[i.ARRAY_BUFFER=34962]="ARRAY_BUFFER",i[i.UNIFORM_BUFFER=35345]="UNIFORM_BUFFER",i))(Jo||{})});var _c,Jb=g(()=>{"use strict";_c=class{constructor(t,e){this._lastBindBaseLocation=-1,this._lastBindCallId=-1,this.buffer=t||null,this.updateID=-1,this.byteLength=-1,this.type=e}}});var ta,tv=g(()=>{et();Xi();Qb();Jb();ta=class{constructor(t){this._gpuBuffers=Object.create(null),this._boundBufferBases=Object.create(null),this._minBaseLocation=0,this._nextBindBaseIndex=this._minBaseLocation,this._bindCallId=0,this._renderer=t,this._renderer.renderableGC.addManagedHash(this,"_gpuBuffers")}destroy(){this.destroyAll(),this._renderer=null,this._gl=null,this._gpuBuffers={},this._boundBufferBases={}}contextChange(){this._gl=this._renderer.gl,this._gpuBuffers=Object.create(null),this._maxBindings=this._renderer.limits.maxUniformBindings}getGlBuffer(t){return this._gpuBuffers[t.uid]||this.createGLBuffer(t)}bind(t){let{_gl:e}=this,r=this.getGlBuffer(t);e.bindBuffer(r.type,r.buffer)}bindBufferBase(t,e){let{_gl:r}=this;this._boundBufferBases[e]!==t&&(this._boundBufferBases[e]=t,t._lastBindBaseLocation=e,r.bindBufferBase(r.UNIFORM_BUFFER,e,t.buffer))}nextBindBase(t){this._bindCallId++,this._minBaseLocation=0,t&&(this._boundBufferBases[0]=null,this._minBaseLocation=1,this._nextBindBaseIndex<1&&(this._nextBindBaseIndex=1))}freeLocationForBufferBase(t){let e=this.getLastBindBaseLocation(t);if(e>=this._minBaseLocation)return t._lastBindCallId=this._bindCallId,e;let r=0,s=this._nextBindBaseIndex;for(;r<2;){s>=this._maxBindings&&(s=this._minBaseLocation,r++);let n=this._boundBufferBases[s];if(n&&n._lastBindCallId===this._bindCallId){s++;continue}break}return e=s,this._nextBindBaseIndex=s+1,r>=2?-1:(t._lastBindCallId=this._bindCallId,this._boundBufferBases[e]=null,e)}getLastBindBaseLocation(t){let e=t._lastBindBaseLocation;return this._boundBufferBases[e]===t?e:-1}bindBufferRange(t,e,r,s){let{_gl:n}=this;r||(r=0),e||(e=0),this._boundBufferBases[e]=null,n.bindBufferRange(n.UNIFORM_BUFFER,e||0,t.buffer,r*256,s||256)}updateBuffer(t){let{_gl:e}=this,r=this.getGlBuffer(t);if(t._updateID===r.updateID)return r;r.updateID=t._updateID,e.bindBuffer(r.type,r.buffer);let s=t.data,n=t.descriptor.usage&te.STATIC?e.STATIC_DRAW:e.DYNAMIC_DRAW;return s?r.byteLength>=s.byteLength?e.bufferSubData(r.type,0,s,0,t._updateSize/s.BYTES_PER_ELEMENT):(r.byteLength=s.byteLength,e.bufferData(r.type,s,n)):(r.byteLength=t.descriptor.size,e.bufferData(r.type,r.byteLength,n)),r}destroyAll(){let t=this._gl;for(let e in this._gpuBuffers)this._gpuBuffers[e]&&t.deleteBuffer(this._gpuBuffers[e].buffer);this._gpuBuffers=Object.create(null)}onBufferDestroy(t,e){if(!this._gpuBuffers[t.uid])return;let r=this._gpuBuffers[t.uid],s=this._gl;e||s.deleteBuffer(r.buffer),t.off("destroy",this.onBufferDestroy,this),this._gpuBuffers[t.uid]=null}createGLBuffer(t){let{_gl:e}=this,r=Jo.ARRAY_BUFFER;t.descriptor.usage&te.INDEX?r=Jo.ELEMENT_ARRAY_BUFFER:t.descriptor.usage&te.UNIFORM&&(r=Jo.UNIFORM_BUFFER);let s=new _c(e.createBuffer(),r);return this._gpuBuffers[t.uid]=s,t.on("destroy",this.onBufferDestroy,this),s}resetState(){this._boundBufferBases=Object.create(null)}};ta.extension={type:[E.WebGLSystem],name:"buffer"}});var nf,rv,iv=g(()=>{qe();et();Ge();nf=class ev{constructor(t){this.supports={uint32Indices:!0,uniformBufferObject:!0,vertexArrayObject:!0,srgbTextures:!0,nonPowOf2wrapping:!0,msaa:!0,nonPowOf2mipmaps:!0},this._renderer=t,this.extensions=Object.create(null),this.handleContextLost=this.handleContextLost.bind(this),this.handleContextRestored=this.handleContextRestored.bind(this)}get isLost(){return!this.gl||this.gl.isContextLost()}contextChange(t){this.gl=t,this._renderer.gl=t}init(t){t={...ev.defaultOptions,...t};let e=this.multiView=t.multiView;if(t.context&&e&&(Pt("Renderer created with both a context and multiview enabled. Disabling multiView as both cannot work together."),e=!1),e?this.canvas=qt.get().createCanvas(this._renderer.canvas.width,this._renderer.canvas.height):this.canvas=this._renderer.view.canvas,t.context)this.initFromContext(t.context);else{let r=this._renderer.background.alpha<1,s=t.premultipliedAlpha??!0,n=t.antialias&&!this._renderer.backBuffer.useBackBuffer;this.createContext(t.preferWebGLVersion,{alpha:r,premultipliedAlpha:s,antialias:n,stencil:!0,preserveDrawingBuffer:t.preserveDrawingBuffer,powerPreference:t.powerPreference??"default"})}}ensureCanvasSize(t){if(!this.multiView){t!==this.canvas&&Pt("multiView is disabled, but targetCanvas is not the main canvas");return}let{canvas:e}=this;(e.width<t.width||e.height<t.height)&&(e.width=Math.max(t.width,t.width),e.height=Math.max(t.height,t.height))}initFromContext(t){this.gl=t,this.webGLVersion=t instanceof qt.get().getWebGLRenderingContext()?1:2,this.getExtensions(),this.validateContext(t),this._renderer.runners.contextChange.emit(t);let e=this._renderer.view.canvas;e.addEventListener("webglcontextlost",this.handleContextLost,!1),e.addEventListener("webglcontextrestored",this.handleContextRestored,!1)}createContext(t,e){let r,s=this.canvas;if(t===2&&(r=s.getContext("webgl2",e)),!r&&(r=s.getContext("webgl",e),!r))throw new Error("This browser does not support WebGL. Try using the canvas renderer");this.gl=r,this.initFromContext(this.gl)}getExtensions(){let{gl:t}=this,e={anisotropicFiltering:t.getExtension("EXT_texture_filter_anisotropic"),floatTextureLinear:t.getExtension("OES_texture_float_linear"),s3tc:t.getExtension("WEBGL_compressed_texture_s3tc"),s3tc_sRGB:t.getExtension("WEBGL_compressed_texture_s3tc_srgb"),etc:t.getExtension("WEBGL_compressed_texture_etc"),etc1:t.getExtension("WEBGL_compressed_texture_etc1"),pvrtc:t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),atc:t.getExtension("WEBGL_compressed_texture_atc"),astc:t.getExtension("WEBGL_compressed_texture_astc"),bptc:t.getExtension("EXT_texture_compression_bptc"),rgtc:t.getExtension("EXT_texture_compression_rgtc"),loseContext:t.getExtension("WEBGL_lose_context")};if(this.webGLVersion===1)this.extensions={...e,drawBuffers:t.getExtension("WEBGL_draw_buffers"),depthTexture:t.getExtension("WEBGL_depth_texture"),vertexArrayObject:t.getExtension("OES_vertex_array_object")||t.getExtension("MOZ_OES_vertex_array_object")||t.getExtension("WEBKIT_OES_vertex_array_object"),uint32ElementIndex:t.getExtension("OES_element_index_uint"),floatTexture:t.getExtension("OES_texture_float"),floatTextureLinear:t.getExtension("OES_texture_float_linear"),textureHalfFloat:t.getExtension("OES_texture_half_float"),textureHalfFloatLinear:t.getExtension("OES_texture_half_float_linear"),vertexAttribDivisorANGLE:t.getExtension("ANGLE_instanced_arrays"),srgb:t.getExtension("EXT_sRGB")};else{this.extensions={...e,colorBufferFloat:t.getExtension("EXT_color_buffer_float")};let r=t.getExtension("WEBGL_provoking_vertex");r&&r.provokingVertexWEBGL(r.FIRST_VERTEX_CONVENTION_WEBGL)}}handleContextLost(t){t.preventDefault(),this._contextLossForced&&(this._contextLossForced=!1,setTimeout(()=>{this.gl.isContextLost()&&this.extensions.loseContext?.restoreContext()},0))}handleContextRestored(){this.getExtensions(),this._renderer.runners.contextChange.emit(this.gl)}destroy(){let t=this._renderer.view.canvas;this._renderer=null,t.removeEventListener("webglcontextlost",this.handleContextLost),t.removeEventListener("webglcontextrestored",this.handleContextRestored),this.gl.useProgram(null),this.extensions.loseContext?.loseContext()}forceContextLoss(){this.extensions.loseContext?.loseContext(),this._contextLossForced=!0}validateContext(t){let e=t.getContextAttributes();e&&!e.stencil&&Pt("Provided WebGL context does not have a stencil buffer, masks may not render correctly");let r=this.supports,s=this.webGLVersion===2,n=this.extensions;r.uint32Indices=s||!!n.uint32ElementIndex,r.uniformBufferObject=s,r.vertexArrayObject=s||!!n.vertexArrayObject,r.srgbTextures=s||!!n.srgb,r.nonPowOf2wrapping=s,r.nonPowOf2mipmaps=s,r.msaa=s,r.uint32Indices||Pt("Provided WebGL context does not support 32 index buffer, large scenes may not render correctly")}};nf.extension={type:[E.WebGLSystem],name:"context"};nf.defaultOptions={context:null,premultipliedAlpha:!0,preserveDrawingBuffer:!1,powerPreference:void 0,preferWebGLVersion:2,multiView:!1};rv=nf});function sv(i,t){for(let e in i.attributes){let r=i.attributes[e],s=t[e];s?(r.format??(r.format=s.format),r.offset??(r.offset=s.offset),r.instance??(r.instance=s.instance)):Pt(`Attribute ${e} is not present in the shader, but is present in the geometry. Unable to infer attribute details.`)}lw(i)}function lw(i){let{buffers:t,attributes:e}=i,r={},s={};for(let n in t){let o=t[n];r[o.uid]=0,s[o.uid]=0}for(let n in e){let o=e[n];r[o.buffer.uid]+=vr(o.format).stride}for(let n in e){let o=e[n];o.stride??(o.stride=r[o.buffer.uid]),o.start??(o.start=s[o.buffer.uid]),s[o.buffer.uid]+=vr(o.format).stride}}var nv=g(()=>{Ge();xs()});var yc,of,ae,af=g(()=>{"use strict";yc=(i=>(i[i.RGBA=6408]="RGBA",i[i.RGB=6407]="RGB",i[i.RG=33319]="RG",i[i.RED=6403]="RED",i[i.RGBA_INTEGER=36249]="RGBA_INTEGER",i[i.RGB_INTEGER=36248]="RGB_INTEGER",i[i.RG_INTEGER=33320]="RG_INTEGER",i[i.RED_INTEGER=36244]="RED_INTEGER",i[i.ALPHA=6406]="ALPHA",i[i.LUMINANCE=6409]="LUMINANCE",i[i.LUMINANCE_ALPHA=6410]="LUMINANCE_ALPHA",i[i.DEPTH_COMPONENT=6402]="DEPTH_COMPONENT",i[i.DEPTH_STENCIL=34041]="DEPTH_STENCIL",i))(yc||{}),of=(i=>(i[i.TEXTURE_2D=3553]="TEXTURE_2D",i[i.TEXTURE_CUBE_MAP=34067]="TEXTURE_CUBE_MAP",i[i.TEXTURE_2D_ARRAY=35866]="TEXTURE_2D_ARRAY",i[i.TEXTURE_CUBE_MAP_POSITIVE_X=34069]="TEXTURE_CUBE_MAP_POSITIVE_X",i[i.TEXTURE_CUBE_MAP_NEGATIVE_X=34070]="TEXTURE_CUBE_MAP_NEGATIVE_X",i[i.TEXTURE_CUBE_MAP_POSITIVE_Y=34071]="TEXTURE_CUBE_MAP_POSITIVE_Y",i[i.TEXTURE_CUBE_MAP_NEGATIVE_Y=34072]="TEXTURE_CUBE_MAP_NEGATIVE_Y",i[i.TEXTURE_CUBE_MAP_POSITIVE_Z=34073]="TEXTURE_CUBE_MAP_POSITIVE_Z",i[i.TEXTURE_CUBE_MAP_NEGATIVE_Z=34074]="TEXTURE_CUBE_MAP_NEGATIVE_Z",i))(of||{}),ae=(i=>(i[i.UNSIGNED_BYTE=5121]="UNSIGNED_BYTE",i[i.UNSIGNED_SHORT=5123]="UNSIGNED_SHORT",i[i.UNSIGNED_SHORT_5_6_5=33635]="UNSIGNED_SHORT_5_6_5",i[i.UNSIGNED_SHORT_4_4_4_4=32819]="UNSIGNED_SHORT_4_4_4_4",i[i.UNSIGNED_SHORT_5_5_5_1=32820]="UNSIGNED_SHORT_5_5_5_1",i[i.UNSIGNED_INT=5125]="UNSIGNED_INT",i[i.UNSIGNED_INT_10F_11F_11F_REV=35899]="UNSIGNED_INT_10F_11F_11F_REV",i[i.UNSIGNED_INT_2_10_10_10_REV=33640]="UNSIGNED_INT_2_10_10_10_REV",i[i.UNSIGNED_INT_24_8=34042]="UNSIGNED_INT_24_8",i[i.UNSIGNED_INT_5_9_9_9_REV=35902]="UNSIGNED_INT_5_9_9_9_REV",i[i.BYTE=5120]="BYTE",i[i.SHORT=5122]="SHORT",i[i.INT=5124]="INT",i[i.FLOAT=5126]="FLOAT",i[i.FLOAT_32_UNSIGNED_INT_24_8_REV=36269]="FLOAT_32_UNSIGNED_INT_24_8_REV",i[i.HALF_FLOAT=36193]="HALF_FLOAT",i))(ae||{})});function av(i){return ov[i]??ov.float32}var ov,lv=g(()=>{af();ov={uint8x2:ae.UNSIGNED_BYTE,uint8x4:ae.UNSIGNED_BYTE,sint8x2:ae.BYTE,sint8x4:ae.BYTE,unorm8x2:ae.UNSIGNED_BYTE,unorm8x4:ae.UNSIGNED_BYTE,snorm8x2:ae.BYTE,snorm8x4:ae.BYTE,uint16x2:ae.UNSIGNED_SHORT,uint16x4:ae.UNSIGNED_SHORT,sint16x2:ae.SHORT,sint16x4:ae.SHORT,unorm16x2:ae.UNSIGNED_SHORT,unorm16x4:ae.UNSIGNED_SHORT,snorm16x2:ae.SHORT,snorm16x4:ae.SHORT,float16x2:ae.HALF_FLOAT,float16x4:ae.HALF_FLOAT,float32:ae.FLOAT,float32x2:ae.FLOAT,float32x3:ae.FLOAT,float32x4:ae.FLOAT,uint32:ae.UNSIGNED_INT,uint32x2:ae.UNSIGNED_INT,uint32x3:ae.UNSIGNED_INT,uint32x4:ae.UNSIGNED_INT,sint32:ae.INT,sint32x2:ae.INT,sint32x3:ae.INT,sint32x4:ae.INT}});var cw,ea,cv=g(()=>{et();xs();nv();lv();cw={"point-list":0,"line-list":1,"line-strip":3,"triangle-list":4,"triangle-strip":5},ea=class{constructor(t){this._geometryVaoHash=Object.create(null),this._renderer=t,this._activeGeometry=null,this._activeVao=null,this.hasVao=!0,this.hasInstance=!0,this._renderer.renderableGC.addManagedHash(this,"_geometryVaoHash")}contextChange(){let t=this.gl=this._renderer.gl;if(!this._renderer.context.supports.vertexArrayObject)throw new Error("[PixiJS] Vertex Array Objects are not supported on this device");let e=this._renderer.context.extensions.vertexArrayObject;e&&(t.createVertexArray=()=>e.createVertexArrayOES(),t.bindVertexArray=s=>e.bindVertexArrayOES(s),t.deleteVertexArray=s=>e.deleteVertexArrayOES(s));let r=this._renderer.context.extensions.vertexAttribDivisorANGLE;r&&(t.drawArraysInstanced=(s,n,o,a)=>{r.drawArraysInstancedANGLE(s,n,o,a)},t.drawElementsInstanced=(s,n,o,a,l)=>{r.drawElementsInstancedANGLE(s,n,o,a,l)},t.vertexAttribDivisor=(s,n)=>r.vertexAttribDivisorANGLE(s,n)),this._activeGeometry=null,this._activeVao=null,this._geometryVaoHash=Object.create(null)}bind(t,e){let r=this.gl;this._activeGeometry=t;let s=this.getVao(t,e);this._activeVao!==s&&(this._activeVao=s,r.bindVertexArray(s)),this.updateBuffers()}resetState(){this.unbind()}updateBuffers(){let t=this._activeGeometry,e=this._renderer.buffer;for(let r=0;r<t.buffers.length;r++){let s=t.buffers[r];e.updateBuffer(s)}}checkCompatibility(t,e){let r=t.attributes,s=e._attributeData;for(let n in s)if(!r[n])throw new Error(`shader and geometry incompatible, geometry missing the "${n}" attribute`)}getSignature(t,e){let r=t.attributes,s=e._attributeData,n=["g",t.uid];for(let o in r)s[o]&&n.push(o,s[o].location);return n.join("-")}getVao(t,e){return this._geometryVaoHash[t.uid]?.[e._key]||this.initGeometryVao(t,e)}initGeometryVao(t,e,r=!0){let s=this._renderer.gl,n=this._renderer.buffer;this._renderer.shader._getProgramData(e),this.checkCompatibility(t,e);let o=this.getSignature(t,e);this._geometryVaoHash[t.uid]||(this._geometryVaoHash[t.uid]=Object.create(null),t.on("destroy",this.onGeometryDestroy,this));let a=this._geometryVaoHash[t.uid],l=a[o];if(l)return a[e._key]=l,l;sv(t,e._attributeData);let h=t.buffers;l=s.createVertexArray(),s.bindVertexArray(l);for(let c=0;c<h.length;c++){let u=h[c];n.bind(u)}return this.activateVao(t,e),a[e._key]=l,a[o]=l,s.bindVertexArray(null),l}onGeometryDestroy(t,e){let r=this._geometryVaoHash[t.uid],s=this.gl;if(r){if(e)for(let n in r)this._activeVao!==r[n]&&this.unbind(),s.deleteVertexArray(r[n]);this._geometryVaoHash[t.uid]=null}}destroyAll(t=!1){let e=this.gl;for(let r in this._geometryVaoHash){if(t)for(let s in this._geometryVaoHash[r]){let n=this._geometryVaoHash[r];this._activeVao!==n&&this.unbind(),e.deleteVertexArray(n[s])}this._geometryVaoHash[r]=null}}activateVao(t,e){let r=this._renderer.gl,s=this._renderer.buffer,n=t.attributes;t.indexBuffer&&s.bind(t.indexBuffer);let o=null;for(let a in n){let l=n[a],h=l.buffer,c=s.getGlBuffer(h),u=e._attributeData[a];if(u){o!==c&&(s.bind(h),o=c);let d=u.location;r.enableVertexAttribArray(d);let f=vr(l.format),p=av(l.format);if(u.format?.substring(1,4)==="int"?r.vertexAttribIPointer(d,f.size,p,l.stride,l.offset):r.vertexAttribPointer(d,f.size,p,f.normalised,l.stride,l.offset),l.instance)if(this.hasInstance){let x=l.divisor??1;r.vertexAttribDivisor(d,x)}else throw new Error("geometry error, GPU Instancing is not supported on this device")}}}draw(t,e,r,s){let{gl:n}=this._renderer,o=this._activeGeometry,a=cw[t||o.topology];if(s??(s=o.instanceCount),o.indexBuffer){let l=o.indexBuffer.data.BYTES_PER_ELEMENT,h=l===2?n.UNSIGNED_SHORT:n.UNSIGNED_INT;s!==1?n.drawElementsInstanced(a,e||o.indexBuffer.data.length,h,(r||0)*l,s):n.drawElements(a,e||o.indexBuffer.data.length,h,(r||0)*l)}else s!==1?n.drawArraysInstanced(a,r||0,e||o.getSize(),s):n.drawArrays(a,r||0,e||o.getSize());return this}unbind(){this.gl.bindVertexArray(null),this._activeVao=null,this._activeGeometry=null}destroy(){this._renderer=null,this.gl=null,this._activeVao=null,this._activeGeometry=null,this._geometryVaoHash={}}};ea.extension={type:[E.WebGLSystem],name:"geometry"}});var hw,lf,uv,dv=g(()=>{et();Ge();tn();Ti();Si();xr();Pe();Yi();hw=new Dr({attributes:{aPosition:[-1,-1,3,-1,-1,3]}}),lf=class hv{constructor(t){this.useBackBuffer=!1,this._useBackBufferThisRender=!1,this._renderer=t}init(t={}){let{useBackBuffer:e,antialias:r}={...hv.defaultOptions,...t};this.useBackBuffer=e,this._antialias=r,this._renderer.context.supports.msaa||(Pt("antialiasing, is not supported on when using the back buffer"),this._antialias=!1),this._state=lr.for2d();let s=new br({vertex:`
                attribute vec2 aPosition;
                out vec2 vUv;

                void main() {
                    gl_Position = vec4(aPosition, 0.0, 1.0);

                    vUv = (aPosition + 1.0) / 2.0;

                    // flip dem UVs
                    vUv.y = 1.0 - vUv.y;
                }`,fragment:`
                in vec2 vUv;
                out vec4 finalColor;

                uniform sampler2D uTexture;

                void main() {
                    finalColor = texture(uTexture, vUv);
                }`,name:"big-triangle"});this._bigTriangleShader=new sr({glProgram:s,resources:{uTexture:lt.WHITE.source}})}renderStart(t){let e=this._renderer.renderTarget.getRenderTarget(t.target);if(this._useBackBufferThisRender=this.useBackBuffer&&!!e.isRoot,this._useBackBufferThisRender){let r=this._renderer.renderTarget.getRenderTarget(t.target);this._targetTexture=r.colorTexture,t.target=this._getBackBufferTexture(r.colorTexture)}}renderEnd(){this._presentBackBuffer()}_presentBackBuffer(){let t=this._renderer;t.renderTarget.finishRenderPass(),this._useBackBufferThisRender&&(t.renderTarget.bind(this._targetTexture,!1),this._bigTriangleShader.resources.uTexture=this._backBufferTexture.source,t.encoder.draw({geometry:hw,shader:this._bigTriangleShader,state:this._state}))}_getBackBufferTexture(t){return this._backBufferTexture=this._backBufferTexture||new lt({source:new de({width:t.width,height:t.height,resolution:t._resolution,antialias:this._antialias})}),this._backBufferTexture.source.resize(t.width,t.height,t._resolution),this._backBufferTexture}destroy(){this._backBufferTexture&&(this._backBufferTexture.destroy(),this._backBufferTexture=null)}};lf.extension={type:[E.WebGLSystem],name:"backBuffer",priority:1};lf.defaultOptions={useBackBuffer:!1};uv=lf});var ra,fv=g(()=>{et();ra=class{constructor(t){this._colorMaskCache=15,this._renderer=t}setMask(t){this._colorMaskCache!==t&&(this._colorMaskCache=t,this._renderer.gl.colorMask(!!(t&8),!!(t&4),!!(t&2),!!(t&1)))}};ra.extension={type:[E.WebGLSystem],name:"colorMask"}});var ia,pv=g(()=>{et();ia=class{constructor(t){this.commandFinished=Promise.resolve(),this._renderer=t}setGeometry(t,e){this._renderer.geometry.bind(t,e.glProgram)}finishRenderPass(){}draw(t){let e=this._renderer,{geometry:r,shader:s,state:n,skipSync:o,topology:a,size:l,start:h,instanceCount:c}=t;e.shader.bind(s,o),e.geometry.bind(r,e.shader._activeProgram),n&&e.state.set(n),e.geometry.draw(a,l,h,c??r.instanceCount)}destroy(){this._renderer=null}};ia.extension={type:[E.WebGLSystem],name:"encoder"}});var sa,mv=g(()=>{et();uu();sa=class{constructor(t){this._renderer=t}contextChange(){let t=this._renderer.gl;this.maxTextures=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),this.maxBatchableTextures=ml(this.maxTextures,t);let e=this._renderer.context.webGLVersion===2;this.maxUniformBindings=e?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0}destroy(){}};sa.extension={type:[E.WebGLSystem],name:"limits"}});var bc,gv=g(()=>{"use strict";bc=class{constructor(){this.width=-1,this.height=-1,this.msaa=!1,this.msaaRenderBuffer=[]}}});var Ki,xv=g(()=>{ho();Ki=[];Ki[ze.NONE]=void 0;Ki[ze.DISABLED]={stencilWriteMask:0,stencilReadMask:0};Ki[ze.RENDERING_MASK_ADD]={stencilFront:{compare:"equal",passOp:"increment-clamp"},stencilBack:{compare:"equal",passOp:"increment-clamp"}};Ki[ze.RENDERING_MASK_REMOVE]={stencilFront:{compare:"equal",passOp:"decrement-clamp"},stencilBack:{compare:"equal",passOp:"decrement-clamp"}};Ki[ze.MASK_ACTIVE]={stencilWriteMask:0,stencilFront:{compare:"equal",passOp:"keep"},stencilBack:{compare:"equal",passOp:"keep"}};Ki[ze.INVERSE_MASK_ACTIVE]={stencilWriteMask:0,stencilFront:{compare:"not-equal",passOp:"keep"},stencilBack:{compare:"not-equal",passOp:"keep"}}});var na,_v=g(()=>{et();xv();ho();na=class{constructor(t){this._stencilCache={enabled:!1,stencilReference:0,stencilMode:ze.NONE},this._renderTargetStencilState=Object.create(null),t.renderTarget.onRenderTargetChange.add(this)}contextChange(t){this._gl=t,this._comparisonFuncMapping={always:t.ALWAYS,never:t.NEVER,equal:t.EQUAL,"not-equal":t.NOTEQUAL,less:t.LESS,"less-equal":t.LEQUAL,greater:t.GREATER,"greater-equal":t.GEQUAL},this._stencilOpsMapping={keep:t.KEEP,zero:t.ZERO,replace:t.REPLACE,invert:t.INVERT,"increment-clamp":t.INCR,"decrement-clamp":t.DECR,"increment-wrap":t.INCR_WRAP,"decrement-wrap":t.DECR_WRAP},this.resetState()}onRenderTargetChange(t){if(this._activeRenderTarget===t)return;this._activeRenderTarget=t;let e=this._renderTargetStencilState[t.uid];e||(e=this._renderTargetStencilState[t.uid]={stencilMode:ze.DISABLED,stencilReference:0}),this.setStencilMode(e.stencilMode,e.stencilReference)}resetState(){this._stencilCache.enabled=!1,this._stencilCache.stencilMode=ze.NONE,this._stencilCache.stencilReference=0}setStencilMode(t,e){let r=this._renderTargetStencilState[this._activeRenderTarget.uid],s=this._gl,n=Ki[t],o=this._stencilCache;if(r.stencilMode=t,r.stencilReference=e,t===ze.DISABLED){this._stencilCache.enabled&&(this._stencilCache.enabled=!1,s.disable(s.STENCIL_TEST));return}this._stencilCache.enabled||(this._stencilCache.enabled=!0,s.enable(s.STENCIL_TEST)),(t!==o.stencilMode||o.stencilReference!==e)&&(o.stencilMode=t,o.stencilReference=e,s.stencilFunc(this._comparisonFuncMapping[n.stencilBack.compare],e,255),s.stencilOp(s.KEEP,s.KEEP,this._stencilOpsMapping[n.stencilBack.passOp]))}};na.extension={type:[E.WebGLSystem],name:"stencil"}});var vc,yv=g(()=>{qd();gs();Xi();vc=class{constructor(t){this._syncFunctionHash=Object.create(null),this._adaptor=t,this._systemCheck()}_systemCheck(){if(!gc())throw new Error("Current environment does not allow unsafe-eval, please use pixi.js/unsafe-eval module to enable support.")}ensureUniformGroup(t){let e=this.getUniformGroupData(t);t.buffer||(t.buffer=new je({data:new Float32Array(e.layout.size/4),usage:te.UNIFORM|te.COPY_DST}))}getUniformGroupData(t){return this._syncFunctionHash[t._signature]||this._initUniformGroup(t)}_initUniformGroup(t){let e=t._signature,r=this._syncFunctionHash[e];if(!r){let s=Object.keys(t.uniformStructures).map(a=>t.uniformStructures[a]),n=this._adaptor.createUboElements(s),o=this._generateUboSync(n.uboElements);r=this._syncFunctionHash[e]={layout:n,syncFunction:o}}return this._syncFunctionHash[e]}_generateUboSync(t){return this._adaptor.generateUboSync(t)}syncUniformGroup(t,e,r){let s=this.getUniformGroupData(t);t.buffer||(t.buffer=new je({data:new Float32Array(s.layout.size/4),usage:te.UNIFORM|te.COPY_DST}));let n=null;return e||(e=t.buffer.data,n=t.buffer.dataInt32),r||(r=0),s.syncFunction(t.uniforms,e,n,r),!0}updateUniformGroup(t){if(t.isStatic&&!t._dirtyId)return!1;t._dirtyId=0;let e=this.syncUniformGroup(t);return t.buffer.update(),e}destroy(){this._syncFunctionHash=null}}});function bv(i){let t=i.map(n=>({data:n,offset:0,size:0})),e=16,r=0,s=0;for(let n=0;n<t.length;n++){let o=t[n];if(r=cf[o.data.type],!r)throw new Error(`Unknown type ${o.data.type}`);o.data.size>1&&(r=Math.max(r,e)*o.data.size);let a=r===12?16:r;o.size=r;let l=s%e;l>0&&e-l<a?s+=(e-l)%16:s+=(r-l%r)%r,o.offset=s,s+=r}return s=Math.ceil(s/16)*16,{uboElements:t,size:s}}var cf,hf=g(()=>{"use strict";cf={f32:4,i32:4,"vec2<f32>":8,"vec3<f32>":12,"vec4<f32>":16,"vec2<i32>":8,"vec3<i32>":12,"vec4<i32>":16,"mat2x2<f32>":32,"mat3x3<f32>":48,"mat4x4<f32>":64}});var Ci,uf=g(()=>{"use strict";Ci=[{type:"mat3x3<f32>",test:i=>i.value.a!==void 0,ubo:`
            var matrix = uv[name].toArray(true);
            data[offset] = matrix[0];
            data[offset + 1] = matrix[1];
            data[offset + 2] = matrix[2];
            data[offset + 4] = matrix[3];
            data[offset + 5] = matrix[4];
            data[offset + 6] = matrix[5];
            data[offset + 8] = matrix[6];
            data[offset + 9] = matrix[7];
            data[offset + 10] = matrix[8];
        `,uniform:`
            gl.uniformMatrix3fv(ud[name].location, false, uv[name].toArray(true));
        `},{type:"vec4<f32>",test:i=>i.type==="vec4<f32>"&&i.size===1&&i.value.width!==void 0,ubo:`
            v = uv[name];
            data[offset] = v.x;
            data[offset + 1] = v.y;
            data[offset + 2] = v.width;
            data[offset + 3] = v.height;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.x || cv[1] !== v.y || cv[2] !== v.width || cv[3] !== v.height) {
                cv[0] = v.x;
                cv[1] = v.y;
                cv[2] = v.width;
                cv[3] = v.height;
                gl.uniform4f(ud[name].location, v.x, v.y, v.width, v.height);
            }
        `},{type:"vec2<f32>",test:i=>i.type==="vec2<f32>"&&i.size===1&&i.value.x!==void 0,ubo:`
            v = uv[name];
            data[offset] = v.x;
            data[offset + 1] = v.y;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.x || cv[1] !== v.y) {
                cv[0] = v.x;
                cv[1] = v.y;
                gl.uniform2f(ud[name].location, v.x, v.y);
            }
        `},{type:"vec4<f32>",test:i=>i.type==="vec4<f32>"&&i.size===1&&i.value.red!==void 0,ubo:`
            v = uv[name];
            data[offset] = v.red;
            data[offset + 1] = v.green;
            data[offset + 2] = v.blue;
            data[offset + 3] = v.alpha;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.red || cv[1] !== v.green || cv[2] !== v.blue || cv[3] !== v.alpha) {
                cv[0] = v.red;
                cv[1] = v.green;
                cv[2] = v.blue;
                cv[3] = v.alpha;
                gl.uniform4f(ud[name].location, v.red, v.green, v.blue, v.alpha);
            }
        `},{type:"vec3<f32>",test:i=>i.type==="vec3<f32>"&&i.size===1&&i.value.red!==void 0,ubo:`
            v = uv[name];
            data[offset] = v.red;
            data[offset + 1] = v.green;
            data[offset + 2] = v.blue;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.red || cv[1] !== v.green || cv[2] !== v.blue) {
                cv[0] = v.red;
                cv[1] = v.green;
                cv[2] = v.blue;
                gl.uniform3f(ud[name].location, v.red, v.green, v.blue);
            }
        `}]});function vv(i,t,e,r){let s=[`
        var v = null;
        var v2 = null;
        var t = 0;
        var index = 0;
        var name = null;
        var arrayOffset = null;
    `],n=0;for(let a=0;a<i.length;a++){let l=i[a],h=l.data.name,c=!1,u=0;for(let d=0;d<Ci.length;d++)if(Ci[d].test(l.data)){u=l.offset/4,s.push(`name = "${h}";`,`offset += ${u-n};`,Ci[d][t]||Ci[d].ubo),c=!0;break}if(!c)if(l.data.size>1)u=l.offset/4,s.push(e(l,u-n));else{let d=r[l.data.type];u=l.offset/4,s.push(`
                    v = uv.${h};
                    offset += ${u-n};
                    ${d};
                `)}n=u}let o=s.join(`
`);return new Function("uv","data","dataInt32","offset",o)}var Tv=g(()=>{uf()});function Pn(i,t){return`
        for (let i = 0; i < ${i*t}; i++) {
            data[offset + (((i / ${i})|0) * 4) + (i % ${i})] = v[i];
        }
    `}var df,zL,Sv=g(()=>{"use strict";df={f32:`
        data[offset] = v;`,i32:`
        dataInt32[offset] = v;`,"vec2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];`,"vec3<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];`,"vec4<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 3] = v[3];`,"vec2<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];`,"vec3<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];`,"vec4<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];
        dataInt32[offset + 3] = v[3];`,"mat2x2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 4] = v[2];
        data[offset + 5] = v[3];`,"mat3x3<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 4] = v[3];
        data[offset + 5] = v[4];
        data[offset + 6] = v[5];
        data[offset + 8] = v[6];
        data[offset + 9] = v[7];
        data[offset + 10] = v[8];`,"mat4x4<f32>":`
        for (let i = 0; i < 16; i++) {
            data[offset + i] = v[i];
        }`,"mat3x2<f32>":Pn(3,2),"mat4x2<f32>":Pn(4,2),"mat2x3<f32>":Pn(2,3),"mat4x3<f32>":Pn(4,3),"mat2x4<f32>":Pn(2,4),"mat3x4<f32>":Pn(3,4)},zL={...df,"mat2x2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 3] = v[3];
    `}});function wv(i,t){let e=Math.max(cf[i.data.type]/16,1),r=i.data.value.length/i.data.size,s=(4-r%4)%4,n=i.data.type.indexOf("i32")>=0?"dataInt32":"data";return`
        v = uv.${i.data.name};
        offset += ${t};

        arrayOffset = offset;

        t = 0;

        for(var i=0; i < ${i.data.size*e}; i++)
        {
            for(var j = 0; j < ${r}; j++)
            {
                ${n}[arrayOffset++] = v[t++];
            }
            ${s!==0?`arrayOffset += ${s};`:""}
        }
    `}var Mv=g(()=>{hf()});function Ev(i){return vv(i,"uboStd40",wv,df)}var Pv=g(()=>{Tv();Sv();Mv()});var oa,Cv=g(()=>{et();yv();hf();Pv();oa=class extends vc{constructor(){super({createUboElements:bv,generateUboSync:Ev})}};oa.extension={type:[E.WebGLSystem],name:"ubo"}});var Tc,Av=g(()=>{rr();Ge();lo();jo();gv();Tc=class{constructor(){this._clearColorCache=[0,0,0,0],this._viewPortCache=new Ht}init(t,e){this._renderer=t,this._renderTargetSystem=e,t.runners.contextChange.add(this)}contextChange(){this._clearColorCache=[0,0,0,0],this._viewPortCache=new Ht}copyToTexture(t,e,r,s,n){let o=this._renderTargetSystem,a=this._renderer,l=o.getGpuRenderTarget(t),h=a.gl;return this.finishRenderPass(t),h.bindFramebuffer(h.FRAMEBUFFER,l.resolveTargetFramebuffer),a.texture.bind(e,0),h.copyTexSubImage2D(h.TEXTURE_2D,0,n.x,n.y,r.x,r.y,s.width,s.height),e}startRenderPass(t,e=!0,r,s){let n=this._renderTargetSystem,o=t.colorTexture,a=n.getGpuRenderTarget(t),l=s.y;t.isRoot&&(l=o.pixelHeight-s.height),t.colorTextures.forEach(u=>{this._renderer.texture.unbind(u)});let h=this._renderer.gl;h.bindFramebuffer(h.FRAMEBUFFER,a.framebuffer);let c=this._viewPortCache;(c.x!==s.x||c.y!==l||c.width!==s.width||c.height!==s.height)&&(c.x=s.x,c.y=l,c.width=s.width,c.height=s.height,h.viewport(s.x,l,s.width,s.height)),!a.depthStencilRenderBuffer&&(t.stencil||t.depth)&&this._initStencil(a),this.clear(t,e,r)}finishRenderPass(t){let r=this._renderTargetSystem.getGpuRenderTarget(t);if(!r.msaa)return;let s=this._renderer.gl;s.bindFramebuffer(s.FRAMEBUFFER,r.resolveTargetFramebuffer),s.bindFramebuffer(s.READ_FRAMEBUFFER,r.framebuffer),s.blitFramebuffer(0,0,r.width,r.height,0,0,r.width,r.height,s.COLOR_BUFFER_BIT,s.NEAREST),s.bindFramebuffer(s.FRAMEBUFFER,r.framebuffer)}initGpuRenderTarget(t){let r=this._renderer.gl,s=new bc;return t.colorTexture instanceof _r?(this._renderer.context.ensureCanvasSize(t.colorTexture.resource),s.framebuffer=null,s):(this._initColor(t,s),r.bindFramebuffer(r.FRAMEBUFFER,null),s)}destroyGpuRenderTarget(t){let e=this._renderer.gl;t.framebuffer&&(e.deleteFramebuffer(t.framebuffer),t.framebuffer=null),t.resolveTargetFramebuffer&&(e.deleteFramebuffer(t.resolveTargetFramebuffer),t.resolveTargetFramebuffer=null),t.depthStencilRenderBuffer&&(e.deleteRenderbuffer(t.depthStencilRenderBuffer),t.depthStencilRenderBuffer=null),t.msaaRenderBuffer.forEach(r=>{e.deleteRenderbuffer(r)}),t.msaaRenderBuffer=null}clear(t,e,r){if(!e)return;let s=this._renderTargetSystem;typeof e=="boolean"&&(e=e?Or.ALL:Or.NONE);let n=this._renderer.gl;if(e&Or.COLOR){r??(r=s.defaultClearColor);let o=this._clearColorCache,a=r;(o[0]!==a[0]||o[1]!==a[1]||o[2]!==a[2]||o[3]!==a[3])&&(o[0]=a[0],o[1]=a[1],o[2]=a[2],o[3]=a[3],n.clearColor(a[0],a[1],a[2],a[3]))}n.clear(e)}resizeGpuRenderTarget(t){if(t.isRoot)return;let r=this._renderTargetSystem.getGpuRenderTarget(t);this._resizeColor(t,r),(t.stencil||t.depth)&&this._resizeStencil(r)}_initColor(t,e){let r=this._renderer,s=r.gl,n=s.createFramebuffer();if(e.resolveTargetFramebuffer=n,s.bindFramebuffer(s.FRAMEBUFFER,n),e.width=t.colorTexture.source.pixelWidth,e.height=t.colorTexture.source.pixelHeight,t.colorTextures.forEach((o,a)=>{let l=o.source;l.antialias&&(r.context.supports.msaa?e.msaa=!0:Pt("[RenderTexture] Antialiasing on textures is not supported in WebGL1")),r.texture.bindSource(l,0);let c=r.texture.getGlSource(l).texture;s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+a,3553,c,0)}),e.msaa){let o=s.createFramebuffer();e.framebuffer=o,s.bindFramebuffer(s.FRAMEBUFFER,o),t.colorTextures.forEach((a,l)=>{let h=s.createRenderbuffer();e.msaaRenderBuffer[l]=h})}else e.framebuffer=n;this._resizeColor(t,e)}_resizeColor(t,e){let r=t.colorTexture.source;if(e.width=r.pixelWidth,e.height=r.pixelHeight,t.colorTextures.forEach((s,n)=>{n!==0&&s.source.resize(r.width,r.height,r._resolution)}),e.msaa){let s=this._renderer,n=s.gl,o=e.framebuffer;n.bindFramebuffer(n.FRAMEBUFFER,o),t.colorTextures.forEach((a,l)=>{let h=a.source;s.texture.bindSource(h,0);let u=s.texture.getGlSource(h).internalFormat,d=e.msaaRenderBuffer[l];n.bindRenderbuffer(n.RENDERBUFFER,d),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,u,h.pixelWidth,h.pixelHeight),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+l,n.RENDERBUFFER,d)})}}_initStencil(t){if(t.framebuffer===null)return;let e=this._renderer.gl,r=e.createRenderbuffer();t.depthStencilRenderBuffer=r,e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,r),this._resizeStencil(t)}_resizeStencil(t){let e=this._renderer.gl;e.bindRenderbuffer(e.RENDERBUFFER,t.depthStencilRenderBuffer),t.msaa?e.renderbufferStorageMultisample(e.RENDERBUFFER,4,e.DEPTH24_STENCIL8,t.width,t.height):e.renderbufferStorage(e.RENDERBUFFER,this._renderer.context.webGLVersion===2?e.DEPTH24_STENCIL8:e.DEPTH_STENCIL,t.width,t.height)}prerender(t){let e=t.colorTexture.resource;this._renderer.context.multiView&&_r.test(e)&&this._renderer.context.ensureCanvasSize(e)}postrender(t){if(this._renderer.context.multiView&&_r.test(t.colorTexture.resource)){let e=this._renderer.context.canvas,r=t.colorTexture;r.context2D.drawImage(e,0,r.pixelHeight-e.height)}}}});function kv(i,t,e,r,s,n){let o=n?1:-1;return i.identity(),i.a=1/r*2,i.d=o*(1/s*2),i.tx=-1-t*i.a,i.ty=-o-e*i.d,i}var Rv=g(()=>{"use strict"});function Sc(i,t){if(!Cn.has(i)){let e=new lt({source:new _r({resource:i,...t})}),r=()=>{Cn.get(i)===e&&Cn.delete(i)};e.once("destroy",r),e.source.once("destroy",r),Cn.set(i,e)}return Cn.get(i)}var Cn,ff=g(()=>{ns();lo();Pe();Cn=new Map;Gr.register(Cn)});function Bv(i){let t=i.colorTexture.source.resource;return globalThis.HTMLCanvasElement&&t instanceof HTMLCanvasElement&&document.body.contains(t)}var Iv=g(()=>{"use strict"});var Fv,aa,pf=g(()=>{Ke();xr();Pe();Fv=class Gv{constructor(t={}){if(this.uid=Lt("renderTarget"),this.colorTextures=[],this.dirtyId=0,this.isRoot=!1,this._size=new Float32Array(2),this._managedColorTextures=!1,t={...Gv.defaultOptions,...t},this.stencil=t.stencil,this.depth=t.depth,this.isRoot=t.isRoot,typeof t.colorTextures=="number"){this._managedColorTextures=!0;for(let e=0;e<t.colorTextures;e++)this.colorTextures.push(new de({width:t.width,height:t.height,resolution:t.resolution,antialias:t.antialias}))}else{this.colorTextures=[...t.colorTextures.map(r=>r.source)];let e=this.colorTexture.source;this.resize(e.width,e.height,e._resolution)}this.colorTexture.source.on("resize",this.onSourceResize,this),(t.depthStencilTexture||this.stencil)&&(t.depthStencilTexture instanceof lt||t.depthStencilTexture instanceof de?this.depthStencilTexture=t.depthStencilTexture.source:this.ensureDepthStencilTexture())}get size(){let t=this._size;return t[0]=this.pixelWidth,t[1]=this.pixelHeight,t}get width(){return this.colorTexture.source.width}get height(){return this.colorTexture.source.height}get pixelWidth(){return this.colorTexture.source.pixelWidth}get pixelHeight(){return this.colorTexture.source.pixelHeight}get resolution(){return this.colorTexture.source._resolution}get colorTexture(){return this.colorTextures[0]}onSourceResize(t){this.resize(t.width,t.height,t._resolution,!0)}ensureDepthStencilTexture(){this.depthStencilTexture||(this.depthStencilTexture=new de({width:this.width,height:this.height,resolution:this.resolution,format:"depth24plus-stencil8",autoGenerateMipmaps:!1,antialias:!1,mipLevelCount:1}))}resize(t,e,r=this.resolution,s=!1){this.dirtyId++,this.colorTextures.forEach((n,o)=>{s&&o===0||n.source.resize(t,e,r)}),this.depthStencilTexture&&this.depthStencilTexture.source.resize(t,e,r)}destroy(){this.colorTexture.source.off("resize",this.onSourceResize,this),this._managedColorTextures&&this.colorTextures.forEach(t=>{t.destroy()}),this.depthStencilTexture&&(this.depthStencilTexture.destroy(),delete this.depthStencilTexture)}};Fv.defaultOptions={width:0,height:0,resolution:1,colorTextures:1,stencil:!1,depth:!1,antialias:!1,isRoot:!1};aa=Fv});var wc,Dv=g(()=>{ne();rr();jo();Rv();Zd();lo();xr();Pe();ff();Iv();pf();wc=class{constructor(t){this.rootViewPort=new Ht,this.viewport=new Ht,this.onRenderTargetChange=new Mn("onRenderTargetChange"),this.projectionMatrix=new it,this.defaultClearColor=[0,0,0,0],this._renderSurfaceToRenderTargetHash=new Map,this._gpuRenderTargetHash=Object.create(null),this._renderTargetStack=[],this._renderer=t,t.renderableGC.addManagedHash(this,"_gpuRenderTargetHash")}finishRenderPass(){this.adaptor.finishRenderPass(this.renderTarget)}renderStart({target:t,clear:e,clearColor:r,frame:s}){this._renderTargetStack.length=0,this.push(t,e,r,s),this.rootViewPort.copyFrom(this.viewport),this.rootRenderTarget=this.renderTarget,this.renderingToScreen=Bv(this.rootRenderTarget),this.adaptor.prerender?.(this.rootRenderTarget)}postrender(){this.adaptor.postrender?.(this.rootRenderTarget)}bind(t,e=!0,r,s){let n=this.getRenderTarget(t),o=this.renderTarget!==n;this.renderTarget=n,this.renderSurface=t;let a=this.getGpuRenderTarget(n);(n.pixelWidth!==a.width||n.pixelHeight!==a.height)&&(this.adaptor.resizeGpuRenderTarget(n),a.width=n.pixelWidth,a.height=n.pixelHeight);let l=n.colorTexture,h=this.viewport,c=l.pixelWidth,u=l.pixelHeight;if(!s&&t instanceof lt&&(s=t.frame),s){let d=l._resolution;h.x=s.x*d+.5|0,h.y=s.y*d+.5|0,h.width=s.width*d+.5|0,h.height=s.height*d+.5|0}else h.x=0,h.y=0,h.width=c,h.height=u;return kv(this.projectionMatrix,0,0,h.width/l.resolution,h.height/l.resolution,!n.isRoot),this.adaptor.startRenderPass(n,e,r,h),o&&this.onRenderTargetChange.emit(n),n}clear(t,e=Or.ALL,r){e&&(t&&(t=this.getRenderTarget(t)),this.adaptor.clear(t||this.renderTarget,e,r,this.viewport))}contextChange(){this._gpuRenderTargetHash=Object.create(null)}push(t,e=Or.ALL,r,s){let n=this.bind(t,e,r,s);return this._renderTargetStack.push({renderTarget:n,frame:s}),n}pop(){this._renderTargetStack.pop();let t=this._renderTargetStack[this._renderTargetStack.length-1];this.bind(t.renderTarget,!1,null,t.frame)}getRenderTarget(t){return t.isTexture&&(t=t.source),this._renderSurfaceToRenderTargetHash.get(t)??this._initRenderTarget(t)}copyToTexture(t,e,r,s,n){r.x<0&&(s.width+=r.x,n.x-=r.x,r.x=0),r.y<0&&(s.height+=r.y,n.y-=r.y,r.y=0);let{pixelWidth:o,pixelHeight:a}=t;return s.width=Math.min(s.width,o-r.x),s.height=Math.min(s.height,a-r.y),this.adaptor.copyToTexture(t,e,r,s,n)}ensureDepthStencil(){this.renderTarget.stencil||(this.renderTarget.stencil=!0,this.adaptor.startRenderPass(this.renderTarget,!1,null,this.viewport))}destroy(){this._renderer=null,this._renderSurfaceToRenderTargetHash.forEach((t,e)=>{t!==e&&t.destroy()}),this._renderSurfaceToRenderTargetHash.clear(),this._gpuRenderTargetHash=Object.create(null)}_initRenderTarget(t){let e=null;return _r.test(t)&&(t=Sc(t).source),t instanceof aa?e=t:t instanceof de&&(e=new aa({colorTextures:[t]}),t.source instanceof _r&&(e.isRoot=!0),t.once("destroy",()=>{e.destroy(),this._renderSurfaceToRenderTargetHash.delete(t);let r=this._gpuRenderTargetHash[e.uid];r&&(this._gpuRenderTargetHash[e.uid]=null,this.adaptor.destroyGpuRenderTarget(r))})),this._renderSurfaceToRenderTargetHash.set(t,e),e}getGpuRenderTarget(t){return this._gpuRenderTargetHash[t.uid]||(this._gpuRenderTargetHash[t.uid]=this.adaptor.initGpuRenderTarget(t))}resetState(){this.renderTarget=null,this.renderSurface=null}}});var la,Uv=g(()=>{et();Dv();Av();la=class extends wc{constructor(t){super(t),this.adaptor=new Tc,this.adaptor.init(t,this)}};la.extension={type:[E.WebGLSystem],name:"renderTarget"}});var An,mf=g(()=>{or();Ke();An=class extends ge{constructor({buffer:t,offset:e,size:r}){super(),this.uid=Lt("buffer"),this._resourceType="bufferResource",this._touched=0,this._resourceId=Lt("resource"),this._bufferResource=!0,this.destroyed=!1,this.buffer=t,this.offset=e|0,this.size=r,this.buffer.on("change",this.onBufferChange,this)}onBufferChange(){this._resourceId=Lt("resource"),this.emit("change",this)}destroy(t=!1){this.destroyed=!0,t&&this.buffer.destroy(),this.emit("change",this),this.buffer=null,this.removeAllListeners()}}});function Ov(i,t){let e=[],r=[`
        var g = s.groups;
        var sS = r.shader;
        var p = s.glProgram;
        var ugS = r.uniformGroup;
        var resources;
    `],s=!1,n=0,o=t._getProgramData(i.glProgram);for(let l in i.groups){let h=i.groups[l];e.push(`
            resources = g[${l}].resources;
        `);for(let c in h.resources){let u=h.resources[c];if(u instanceof Re)if(u.ubo){let d=i._uniformBindMap[l][Number(c)];e.push(`
                        sS.bindUniformBlock(
                            resources[${c}],
                            '${d}',
                            ${i.glProgram._uniformBlockData[d].index}
                        );
                    `)}else e.push(`
                        ugS.updateUniformGroup(resources[${c}], p, sD);
                    `);else if(u instanceof An){let d=i._uniformBindMap[l][Number(c)];e.push(`
                    sS.bindUniformBlock(
                        resources[${c}],
                        '${d}',
                        ${i.glProgram._uniformBlockData[d].index}
                    );
                `)}else if(u instanceof de){let d=i._uniformBindMap[l][c],f=o.uniformData[d];f&&(s||(s=!0,r.push(`
                        var tS = r.texture;
                        `)),t._gl.uniform1i(f.location,n),e.push(`
                        tS.bind(resources[${c}], ${n});
                    `),n++)}}}let a=[...r,...e].join(`
`);return new Function("r","s","sD",a)}var Lv=g(()=>{mf();Rr();xr()});var Mc,Nv=g(()=>{"use strict";Mc=class{constructor(t,e){this.program=t,this.uniformData=e,this.uniformGroups={},this.uniformDirtyGroups={},this.uniformBlockBindings={}}destroy(){this.uniformData=null,this.uniformGroups=null,this.uniformDirtyGroups=null,this.uniformBlockBindings=null,this.program=null}}});function gf(i,t,e){let r=i.createShader(t);return i.shaderSource(r,e),i.compileShader(r),r}var Hv=g(()=>{"use strict"});function xf(i){let t=new Array(i);for(let e=0;e<t.length;e++)t[e]=!1;return t}function Ec(i,t){switch(i){case"float":return 0;case"vec2":return new Float32Array(2*t);case"vec3":return new Float32Array(3*t);case"vec4":return new Float32Array(4*t);case"int":case"uint":case"sampler2D":case"sampler2DArray":return 0;case"ivec2":return new Int32Array(2*t);case"ivec3":return new Int32Array(3*t);case"ivec4":return new Int32Array(4*t);case"uvec2":return new Uint32Array(2*t);case"uvec3":return new Uint32Array(3*t);case"uvec4":return new Uint32Array(4*t);case"bool":return!1;case"bvec2":return xf(2*t);case"bvec3":return xf(3*t);case"bvec4":return xf(4*t);case"mat2":return new Float32Array([1,0,0,1]);case"mat3":return new Float32Array([1,0,0,0,1,0,0,0,1]);case"mat4":return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}return null}var _f=g(()=>{"use strict"});function yf(i,t){if(!Pc){let e=Object.keys(Wv);Pc={};for(let r=0;r<e.length;++r){let s=e[r];Pc[i[s]]=Wv[s]}}return Pc[t]}function zv(i,t){let e=yf(i,t);return uw[e]||"float32"}var Pc,Wv,uw,bf=g(()=>{"use strict";Pc=null,Wv={FLOAT:"float",FLOAT_VEC2:"vec2",FLOAT_VEC3:"vec3",FLOAT_VEC4:"vec4",INT:"int",INT_VEC2:"ivec2",INT_VEC3:"ivec3",INT_VEC4:"ivec4",UNSIGNED_INT:"uint",UNSIGNED_INT_VEC2:"uvec2",UNSIGNED_INT_VEC3:"uvec3",UNSIGNED_INT_VEC4:"uvec4",BOOL:"bool",BOOL_VEC2:"bvec2",BOOL_VEC3:"bvec3",BOOL_VEC4:"bvec4",FLOAT_MAT2:"mat2",FLOAT_MAT3:"mat3",FLOAT_MAT4:"mat4",SAMPLER_2D:"sampler2D",INT_SAMPLER_2D:"sampler2D",UNSIGNED_INT_SAMPLER_2D:"sampler2D",SAMPLER_CUBE:"samplerCube",INT_SAMPLER_CUBE:"samplerCube",UNSIGNED_INT_SAMPLER_CUBE:"samplerCube",SAMPLER_2D_ARRAY:"sampler2DArray",INT_SAMPLER_2D_ARRAY:"sampler2DArray",UNSIGNED_INT_SAMPLER_2D_ARRAY:"sampler2DArray"},uw={float:"float32",vec2:"float32x2",vec3:"float32x3",vec4:"float32x4",int:"sint32",ivec2:"sint32x2",ivec3:"sint32x3",ivec4:"sint32x4",uint:"uint32",uvec2:"uint32x2",uvec3:"uint32x3",uvec4:"uint32x4",bool:"uint32",bvec2:"uint32x2",bvec3:"uint32x3",bvec4:"uint32x4"}});function Vv(i,t,e=!1){let r={},s=t.getProgramParameter(i,t.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){let a=t.getActiveAttrib(i,o);if(a.name.startsWith("gl_"))continue;let l=zv(t,a.type);r[a.name]={location:0,format:l,stride:vr(l).stride,offset:0,instance:!1,start:0}}let n=Object.keys(r);if(e){n.sort((o,a)=>o>a?1:-1);for(let o=0;o<n.length;o++)r[n[o]].location=o,t.bindAttribLocation(i,o,n[o]);t.linkProgram(i)}else for(let o=0;o<n.length;o++)r[n[o]].location=t.getAttribLocation(i,n[o]);return r}var Xv=g(()=>{xs();bf()});function Yv(i,t){if(!t.ACTIVE_UNIFORM_BLOCKS)return{};let e={},r=t.getProgramParameter(i,t.ACTIVE_UNIFORM_BLOCKS);for(let s=0;s<r;s++){let n=t.getActiveUniformBlockName(i,s),o=t.getUniformBlockIndex(i,n),a=t.getActiveUniformBlockParameter(i,s,t.UNIFORM_BLOCK_DATA_SIZE);e[n]={name:n,index:o,size:a}}return e}var jv=g(()=>{"use strict"});function $v(i,t){let e={},r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let s=0;s<r;s++){let n=t.getActiveUniform(i,s),o=n.name.replace(/\[.*?\]$/,""),a=!!n.name.match(/\[.*?\]$/),l=yf(t,n.type);e[o]={name:o,index:s,type:l,size:n.size,isArray:a,value:Ec(l,n.size)}}return e}var Kv=g(()=>{_f();bf()});function qv(i,t){let e=i.getShaderSource(t).split(`
`).map((h,c)=>`${c}: ${h}`),r=i.getShaderInfoLog(t),s=r.split(`
`),n={},o=s.map(h=>parseFloat(h.replace(/^ERROR\: 0\:([\d]+)\:.*$/,"$1"))).filter(h=>h&&!n[h]?(n[h]=!0,!0):!1),a=[""];o.forEach(h=>{e[h-1]=`%c${e[h-1]}%c`,a.push("background: #FF0000; color:#FFFFFF; font-size: 10px","font-size: 10px")});let l=e.join(`
`);a[0]=l,console.error(r),console.groupCollapsed("click to view full shader code"),console.warn(...a),console.groupEnd()}function Zv(i,t,e,r){i.getProgramParameter(t,i.LINK_STATUS)||(i.getShaderParameter(e,i.COMPILE_STATUS)||qv(i,e),i.getShaderParameter(r,i.COMPILE_STATUS)||qv(i,r),console.error("PixiJS Error: Could not initialize shader."),i.getProgramInfoLog(t)!==""&&console.warn("PixiJS Warning: gl.getProgramInfoLog()",i.getProgramInfoLog(t)))}var Qv=g(()=>{"use strict"});function Jv(i,t){let e=gf(i,i.VERTEX_SHADER,t.vertex),r=gf(i,i.FRAGMENT_SHADER,t.fragment),s=i.createProgram();i.attachShader(s,e),i.attachShader(s,r);let n=t.transformFeedbackVaryings;n&&(typeof i.transformFeedbackVaryings!="function"?Pt("TransformFeedback is not supported but TransformFeedbackVaryings are given."):i.transformFeedbackVaryings(s,n.names,n.bufferMode==="separate"?i.SEPARATE_ATTRIBS:i.INTERLEAVED_ATTRIBS)),i.linkProgram(s),i.getProgramParameter(s,i.LINK_STATUS)||Zv(i,s,e,r),t._attributeData=Vv(s,i,!/^[ \t]*#[ \t]*version[ \t]+300[ \t]+es[ \t]*$/m.test(t.vertex)),t._uniformData=$v(s,i),t._uniformBlockData=Yv(s,i),i.deleteShader(e),i.deleteShader(r);let o={};for(let l in t._uniformData){let h=t._uniformData[l];o[l]={location:i.getUniformLocation(s,l),value:Ec(h.type,h.size)}}return new Mc(s,o)}var t1=g(()=>{Ge();Nv();Hv();_f();Xv();jv();Kv();Qv()});var Cc,ca,e1=g(()=>{et();Lv();t1();Cc={textureCount:0,blockIndex:0},ca=class{constructor(t){this._activeProgram=null,this._programDataHash=Object.create(null),this._shaderSyncFunctions=Object.create(null),this._renderer=t,this._renderer.renderableGC.addManagedHash(this,"_programDataHash")}contextChange(t){this._gl=t,this._programDataHash=Object.create(null),this._shaderSyncFunctions=Object.create(null),this._activeProgram=null}bind(t,e){if(this._setProgram(t.glProgram),e)return;Cc.textureCount=0,Cc.blockIndex=0;let r=this._shaderSyncFunctions[t.glProgram._key];r||(r=this._shaderSyncFunctions[t.glProgram._key]=this._generateShaderSync(t,this)),this._renderer.buffer.nextBindBase(!!t.glProgram.transformFeedbackVaryings),r(this._renderer,t,Cc)}updateUniformGroup(t){this._renderer.uniformGroup.updateUniformGroup(t,this._activeProgram,Cc)}bindUniformBlock(t,e,r=0){let s=this._renderer.buffer,n=this._getProgramData(this._activeProgram),o=t._bufferResource;o||this._renderer.ubo.updateUniformGroup(t);let a=t.buffer,l=s.updateBuffer(a),h=s.freeLocationForBufferBase(l);if(o){let{offset:u,size:d}=t;u===0&&d===a.data.byteLength?s.bindBufferBase(l,h):s.bindBufferRange(l,h,u)}else s.getLastBindBaseLocation(l)!==h&&s.bindBufferBase(l,h);let c=this._activeProgram._uniformBlockData[e].index;n.uniformBlockBindings[r]!==h&&(n.uniformBlockBindings[r]=h,this._renderer.gl.uniformBlockBinding(n.program,c,h))}_setProgram(t){if(this._activeProgram===t)return;this._activeProgram=t;let e=this._getProgramData(t);this._gl.useProgram(e.program)}_getProgramData(t){return this._programDataHash[t._key]||this._createProgramData(t)}_createProgramData(t){let e=t._key;return this._programDataHash[e]=Jv(this._gl,t),this._programDataHash[e]}destroy(){for(let t of Object.keys(this._programDataHash))this._programDataHash[t].destroy(),this._programDataHash[t]=null;this._programDataHash=null,this._shaderSyncFunctions=null,this._activeProgram=null,this._renderer=null,this._gl=null}_generateShaderSync(t,e){return Ov(t,e)}resetState(){this._activeProgram=null}};ca.extension={type:[E.WebGLSystem],name:"shader"}});var r1,i1,s1=g(()=>{"use strict";r1={f32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1f(location, v);
        }`,"vec2<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2f(location, v[0], v[1]);
        }`,"vec3<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3f(location, v[0], v[1], v[2]);
        }`,"vec4<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4f(location, v[0], v[1], v[2], v[3]);
        }`,i32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1i(location, v);
        }`,"vec2<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2i(location, v[0], v[1]);
        }`,"vec3<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3i(location, v[0], v[1], v[2]);
        }`,"vec4<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4i(location, v[0], v[1], v[2], v[3]);
        }`,u32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1ui(location, v);
        }`,"vec2<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2ui(location, v[0], v[1]);
        }`,"vec3<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3ui(location, v[0], v[1], v[2]);
        }`,"vec4<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4ui(location, v[0], v[1], v[2], v[3]);
        }`,bool:`if (cv !== v) {
            cu.value = v;
            gl.uniform1i(location, v);
        }`,"vec2<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2i(location, v[0], v[1]);
        }`,"vec3<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3i(location, v[0], v[1], v[2]);
        }`,"vec4<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4i(location, v[0], v[1], v[2], v[3]);
        }`,"mat2x2<f32>":"gl.uniformMatrix2fv(location, false, v);","mat3x3<f32>":"gl.uniformMatrix3fv(location, false, v);","mat4x4<f32>":"gl.uniformMatrix4fv(location, false, v);"},i1={f32:"gl.uniform1fv(location, v);","vec2<f32>":"gl.uniform2fv(location, v);","vec3<f32>":"gl.uniform3fv(location, v);","vec4<f32>":"gl.uniform4fv(location, v);","mat2x2<f32>":"gl.uniformMatrix2fv(location, false, v);","mat3x3<f32>":"gl.uniformMatrix3fv(location, false, v);","mat4x4<f32>":"gl.uniformMatrix4fv(location, false, v);",i32:"gl.uniform1iv(location, v);","vec2<i32>":"gl.uniform2iv(location, v);","vec3<i32>":"gl.uniform3iv(location, v);","vec4<i32>":"gl.uniform4iv(location, v);",u32:"gl.uniform1iv(location, v);","vec2<u32>":"gl.uniform2iv(location, v);","vec3<u32>":"gl.uniform3iv(location, v);","vec4<u32>":"gl.uniform4iv(location, v);",bool:"gl.uniform1iv(location, v);","vec2<bool>":"gl.uniform2iv(location, v);","vec3<bool>":"gl.uniform3iv(location, v);","vec4<bool>":"gl.uniform4iv(location, v);"}});function n1(i,t){let e=[`
        var v = null;
        var cv = null;
        var cu = null;
        var t = 0;
        var gl = renderer.gl;
        var name = null;
    `];for(let r in i.uniforms){if(!t[r]){i.uniforms[r]instanceof Re?i.uniforms[r].ubo?e.push(`
                        renderer.shader.bindUniformBlock(uv.${r}, "${r}");
                    `):e.push(`
                        renderer.shader.updateUniformGroup(uv.${r});
                    `):i.uniforms[r]instanceof An&&e.push(`
                        renderer.shader.bindBufferResource(uv.${r}, "${r}");
                    `);continue}let s=i.uniformStructures[r],n=!1;for(let o=0;o<Ci.length;o++){let a=Ci[o];if(s.type===a.type&&a.test(s)){e.push(`name = "${r}";`,Ci[o].uniform),n=!0;break}}if(!n){let a=(s.size===1?r1:i1)[s.type].replace("location",`ud["${r}"].location`);e.push(`
            cu = ud["${r}"];
            cv = cu.value;
            v = uv["${r}"];
            ${a};`)}}return new Function("ud","uv","renderer","syncData",e.join(`
`))}var o1=g(()=>{mf();Rr();uf();s1()});var ha,a1=g(()=>{et();o1();ha=class{constructor(t){this._cache={},this._uniformGroupSyncHash={},this._renderer=t,this.gl=null,this._cache={}}contextChange(t){this.gl=t}updateUniformGroup(t,e,r){let s=this._renderer.shader._getProgramData(e);(!t.isStatic||t._dirtyId!==s.uniformDirtyGroups[t.uid])&&(s.uniformDirtyGroups[t.uid]=t._dirtyId,this._getUniformSyncFunction(t,e)(s.uniformData,t.uniforms,this._renderer,r))}_getUniformSyncFunction(t,e){return this._uniformGroupSyncHash[t._signature]?.[e._key]||this._createUniformSyncFunction(t,e)}_createUniformSyncFunction(t,e){let r=this._uniformGroupSyncHash[t._signature]||(this._uniformGroupSyncHash[t._signature]={}),s=this._getSignature(t,e._uniformData,"u");return this._cache[s]||(this._cache[s]=this._generateUniformsSync(t,e._uniformData)),r[e._key]=this._cache[s],r[e._key]}_generateUniformsSync(t,e){return n1(t,e)}_getSignature(t,e,r){let s=t.uniforms,n=[`${r}-`];for(let o in s)n.push(o),e[o]&&n.push(e[o].type);return n.join("-")}destroy(){this._renderer=null,this._cache=null}};ha.extension={type:[E.WebGLSystem],name:"uniformGroup"}});function l1(i){let t={};if(t.normal=[i.ONE,i.ONE_MINUS_SRC_ALPHA],t.add=[i.ONE,i.ONE],t.multiply=[i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA],t.screen=[i.ONE,i.ONE_MINUS_SRC_COLOR,i.ONE,i.ONE_MINUS_SRC_ALPHA],t.none=[0,0],t["normal-npm"]=[i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA],t["add-npm"]=[i.SRC_ALPHA,i.ONE,i.ONE,i.ONE],t["screen-npm"]=[i.SRC_ALPHA,i.ONE_MINUS_SRC_COLOR,i.ONE,i.ONE_MINUS_SRC_ALPHA],t.erase=[i.ZERO,i.ONE_MINUS_SRC_ALPHA],!(i instanceof qt.get().getWebGLRenderingContext()))t.min=[i.ONE,i.ONE,i.ONE,i.ONE,i.MIN,i.MIN],t.max=[i.ONE,i.ONE,i.ONE,i.ONE,i.MAX,i.MAX];else{let r=i.getExtension("EXT_blend_minmax");r&&(t.min=[i.ONE,i.ONE,i.ONE,i.ONE,r.MIN_EXT,r.MIN_EXT],t.max=[i.ONE,i.ONE,i.ONE,i.ONE,r.MAX_EXT,r.MAX_EXT])}return t}var c1=g(()=>{qe()});var dw,fw,pw,mw,gw,xw,h1,u1,d1=g(()=>{et();Si();c1();dw=0,fw=1,pw=2,mw=3,gw=4,xw=5,h1=class vf{constructor(t){this._invertFrontFace=!1,this.gl=null,this.stateId=0,this.polygonOffset=0,this.blendMode="none",this._blendEq=!1,this.map=[],this.map[dw]=this.setBlend,this.map[fw]=this.setOffset,this.map[pw]=this.setCullFace,this.map[mw]=this.setDepthTest,this.map[gw]=this.setFrontFace,this.map[xw]=this.setDepthMask,this.checks=[],this.defaultState=lr.for2d(),t.renderTarget.onRenderTargetChange.add(this)}onRenderTargetChange(t){this._invertFrontFace=!t.isRoot,this._cullFace?this.setFrontFace(this._frontFace):this._frontFaceDirty=!0}contextChange(t){this.gl=t,this.blendModesMap=l1(t),this.resetState()}set(t){if(t||(t=this.defaultState),this.stateId!==t.data){let e=this.stateId^t.data,r=0;for(;e;)e&1&&this.map[r].call(this,!!(t.data&1<<r)),e>>=1,r++;this.stateId=t.data}for(let e=0;e<this.checks.length;e++)this.checks[e](this,t)}forceState(t){t||(t=this.defaultState);for(let e=0;e<this.map.length;e++)this.map[e].call(this,!!(t.data&1<<e));for(let e=0;e<this.checks.length;e++)this.checks[e](this,t);this.stateId=t.data}setBlend(t){this._updateCheck(vf._checkBlendMode,t),this.gl[t?"enable":"disable"](this.gl.BLEND)}setOffset(t){this._updateCheck(vf._checkPolygonOffset,t),this.gl[t?"enable":"disable"](this.gl.POLYGON_OFFSET_FILL)}setDepthTest(t){this.gl[t?"enable":"disable"](this.gl.DEPTH_TEST)}setDepthMask(t){this.gl.depthMask(t)}setCullFace(t){this._cullFace=t,this.gl[t?"enable":"disable"](this.gl.CULL_FACE),this._cullFace&&this._frontFaceDirty&&this.setFrontFace(this._frontFace)}setFrontFace(t){this._frontFace=t,this._frontFaceDirty=!1;let e=this._invertFrontFace?!t:t;this._glFrontFace!==e&&(this._glFrontFace=e,this.gl.frontFace(this.gl[e?"CW":"CCW"]))}setBlendMode(t){if(this.blendModesMap[t]||(t="normal"),t===this.blendMode)return;this.blendMode=t;let e=this.blendModesMap[t],r=this.gl;e.length===2?r.blendFunc(e[0],e[1]):r.blendFuncSeparate(e[0],e[1],e[2],e[3]),e.length===6?(this._blendEq=!0,r.blendEquationSeparate(e[4],e[5])):this._blendEq&&(this._blendEq=!1,r.blendEquationSeparate(r.FUNC_ADD,r.FUNC_ADD))}setPolygonOffset(t,e){this.gl.polygonOffset(t,e)}resetState(){this._glFrontFace=!1,this._frontFace=!1,this._cullFace=!1,this._frontFaceDirty=!1,this._invertFrontFace=!1,this.gl.frontFace(this.gl.CCW),this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,!1),this.forceState(this.defaultState),this._blendEq=!0,this.blendMode="",this.setBlendMode("normal")}_updateCheck(t,e){let r=this.checks.indexOf(t);e&&r===-1?this.checks.push(t):!e&&r!==-1&&this.checks.splice(r,1)}static _checkBlendMode(t,e){t.setBlendMode(e.blendMode)}static _checkPolygonOffset(t,e){t.setPolygonOffset(1,e.polygonOffset)}destroy(){this.gl=null,this.checks.length=0}};h1.extension={type:[E.WebGLSystem],name:"state"};u1=h1});var Ac,f1=g(()=>{af();Ac=class{constructor(t){this.target=of.TEXTURE_2D,this.texture=t,this.width=-1,this.height=-1,this.type=ae.UNSIGNED_BYTE,this.internalFormat=yc.RGBA,this.format=yc.RGBA,this.samplerType=0}}});var p1,m1=g(()=>{"use strict";p1={id:"buffer",upload(i,t,e){t.width===i.width||t.height===i.height?e.texSubImage2D(e.TEXTURE_2D,0,0,0,i.width,i.height,t.format,t.type,i.resource):e.texImage2D(t.target,0,t.internalFormat,i.width,i.height,0,t.format,t.type,i.resource),t.width=i.width,t.height=i.height}}});var _w,g1,x1=g(()=>{"use strict";_w={"bc1-rgba-unorm":!0,"bc1-rgba-unorm-srgb":!0,"bc2-rgba-unorm":!0,"bc2-rgba-unorm-srgb":!0,"bc3-rgba-unorm":!0,"bc3-rgba-unorm-srgb":!0,"bc4-r-unorm":!0,"bc4-r-snorm":!0,"bc5-rg-unorm":!0,"bc5-rg-snorm":!0,"bc6h-rgb-ufloat":!0,"bc6h-rgb-float":!0,"bc7-rgba-unorm":!0,"bc7-rgba-unorm-srgb":!0,"etc2-rgb8unorm":!0,"etc2-rgb8unorm-srgb":!0,"etc2-rgb8a1unorm":!0,"etc2-rgb8a1unorm-srgb":!0,"etc2-rgba8unorm":!0,"etc2-rgba8unorm-srgb":!0,"eac-r11unorm":!0,"eac-r11snorm":!0,"eac-rg11unorm":!0,"eac-rg11snorm":!0,"astc-4x4-unorm":!0,"astc-4x4-unorm-srgb":!0,"astc-5x4-unorm":!0,"astc-5x4-unorm-srgb":!0,"astc-5x5-unorm":!0,"astc-5x5-unorm-srgb":!0,"astc-6x5-unorm":!0,"astc-6x5-unorm-srgb":!0,"astc-6x6-unorm":!0,"astc-6x6-unorm-srgb":!0,"astc-8x5-unorm":!0,"astc-8x5-unorm-srgb":!0,"astc-8x6-unorm":!0,"astc-8x6-unorm-srgb":!0,"astc-8x8-unorm":!0,"astc-8x8-unorm-srgb":!0,"astc-10x5-unorm":!0,"astc-10x5-unorm-srgb":!0,"astc-10x6-unorm":!0,"astc-10x6-unorm-srgb":!0,"astc-10x8-unorm":!0,"astc-10x8-unorm-srgb":!0,"astc-10x10-unorm":!0,"astc-10x10-unorm-srgb":!0,"astc-12x10-unorm":!0,"astc-12x10-unorm-srgb":!0,"astc-12x12-unorm":!0,"astc-12x12-unorm-srgb":!0},g1={id:"compressed",upload(i,t,e){e.pixelStorei(e.UNPACK_ALIGNMENT,4);let r=i.pixelWidth,s=i.pixelHeight,n=!!_w[i.format];for(let o=0;o<i.resource.length;o++){let a=i.resource[o];n?e.compressedTexImage2D(e.TEXTURE_2D,o,t.internalFormat,r,s,0,a):e.texImage2D(e.TEXTURE_2D,o,t.internalFormat,r,s,0,t.format,t.type,a),r=Math.max(r>>1,1),s=Math.max(s>>1,1)}}}});var kc,Tf=g(()=>{"use strict";kc={id:"image",upload(i,t,e,r){let s=t.width,n=t.height,o=i.pixelWidth,a=i.pixelHeight,l=i.resourceWidth,h=i.resourceHeight;l<o||h<a?((s!==o||n!==a)&&e.texImage2D(t.target,0,t.internalFormat,o,a,0,t.format,t.type,null),r===2?e.texSubImage2D(e.TEXTURE_2D,0,0,0,l,h,t.format,t.type,i.resource):e.texSubImage2D(e.TEXTURE_2D,0,0,0,t.format,t.type,i.resource)):s===o&&n===a?e.texSubImage2D(e.TEXTURE_2D,0,0,0,t.format,t.type,i.resource):r===2?e.texImage2D(t.target,0,t.internalFormat,o,a,0,t.format,t.type,i.resource):e.texImage2D(t.target,0,t.internalFormat,t.format,t.type,i.resource),t.width=o,t.height=a}}});var _1,y1=g(()=>{Tf();_1={id:"video",upload(i,t,e,r){if(!i.isValid){e.texImage2D(t.target,0,t.internalFormat,1,1,0,t.format,t.type,null);return}kc.upload(i,t,e,r)}}});var Sf,b1,Rc,v1,T1=g(()=>{"use strict";Sf={linear:9729,nearest:9728},b1={linear:{linear:9987,nearest:9985},nearest:{linear:9986,nearest:9984}},Rc={"clamp-to-edge":33071,repeat:10497,"mirror-repeat":33648},v1={never:512,less:513,equal:514,"less-equal":515,greater:516,"not-equal":517,"greater-equal":518,always:519}});function wf(i,t,e,r,s,n,o,a){let l=n;if(!a||i.addressModeU!=="repeat"||i.addressModeV!=="repeat"||i.addressModeW!=="repeat"){let h=Rc[o?"clamp-to-edge":i.addressModeU],c=Rc[o?"clamp-to-edge":i.addressModeV],u=Rc[o?"clamp-to-edge":i.addressModeW];t[s](l,t.TEXTURE_WRAP_S,h),t[s](l,t.TEXTURE_WRAP_T,c),t.TEXTURE_WRAP_R&&t[s](l,t.TEXTURE_WRAP_R,u)}if((!a||i.magFilter!=="linear")&&t[s](l,t.TEXTURE_MAG_FILTER,Sf[i.magFilter]),e){if(!a||i.mipmapFilter!=="linear"){let h=b1[i.minFilter][i.mipmapFilter];t[s](l,t.TEXTURE_MIN_FILTER,h)}}else t[s](l,t.TEXTURE_MIN_FILTER,Sf[i.minFilter]);if(r&&i.maxAnisotropy>1){let h=Math.min(i.maxAnisotropy,t.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT));t[s](l,r.TEXTURE_MAX_ANISOTROPY_EXT,h)}i.compare&&t[s](l,t.TEXTURE_COMPARE_FUNC,v1[i.compare])}var S1=g(()=>{T1()});function w1(i){return{r8unorm:i.RED,r8snorm:i.RED,r8uint:i.RED,r8sint:i.RED,r16uint:i.RED,r16sint:i.RED,r16float:i.RED,rg8unorm:i.RG,rg8snorm:i.RG,rg8uint:i.RG,rg8sint:i.RG,r32uint:i.RED,r32sint:i.RED,r32float:i.RED,rg16uint:i.RG,rg16sint:i.RG,rg16float:i.RG,rgba8unorm:i.RGBA,"rgba8unorm-srgb":i.RGBA,rgba8snorm:i.RGBA,rgba8uint:i.RGBA,rgba8sint:i.RGBA,bgra8unorm:i.RGBA,"bgra8unorm-srgb":i.RGBA,rgb9e5ufloat:i.RGB,rgb10a2unorm:i.RGBA,rg11b10ufloat:i.RGB,rg32uint:i.RG,rg32sint:i.RG,rg32float:i.RG,rgba16uint:i.RGBA,rgba16sint:i.RGBA,rgba16float:i.RGBA,rgba32uint:i.RGBA,rgba32sint:i.RGBA,rgba32float:i.RGBA,stencil8:i.STENCIL_INDEX8,depth16unorm:i.DEPTH_COMPONENT,depth24plus:i.DEPTH_COMPONENT,"depth24plus-stencil8":i.DEPTH_STENCIL,depth32float:i.DEPTH_COMPONENT,"depth32float-stencil8":i.DEPTH_STENCIL}}var M1=g(()=>{"use strict"});function E1(i,t){let e={},r=i.RGBA;return i instanceof qt.get().getWebGLRenderingContext()?t.srgb&&(e={"rgba8unorm-srgb":t.srgb.SRGB8_ALPHA8_EXT,"bgra8unorm-srgb":t.srgb.SRGB8_ALPHA8_EXT}):(e={"rgba8unorm-srgb":i.SRGB8_ALPHA8,"bgra8unorm-srgb":i.SRGB8_ALPHA8},r=i.RGBA8),{r8unorm:i.R8,r8snorm:i.R8_SNORM,r8uint:i.R8UI,r8sint:i.R8I,r16uint:i.R16UI,r16sint:i.R16I,r16float:i.R16F,rg8unorm:i.RG8,rg8snorm:i.RG8_SNORM,rg8uint:i.RG8UI,rg8sint:i.RG8I,r32uint:i.R32UI,r32sint:i.R32I,r32float:i.R32F,rg16uint:i.RG16UI,rg16sint:i.RG16I,rg16float:i.RG16F,rgba8unorm:i.RGBA,...e,rgba8snorm:i.RGBA8_SNORM,rgba8uint:i.RGBA8UI,rgba8sint:i.RGBA8I,bgra8unorm:r,rgb9e5ufloat:i.RGB9_E5,rgb10a2unorm:i.RGB10_A2,rg11b10ufloat:i.R11F_G11F_B10F,rg32uint:i.RG32UI,rg32sint:i.RG32I,rg32float:i.RG32F,rgba16uint:i.RGBA16UI,rgba16sint:i.RGBA16I,rgba16float:i.RGBA16F,rgba32uint:i.RGBA32UI,rgba32sint:i.RGBA32I,rgba32float:i.RGBA32F,stencil8:i.STENCIL_INDEX8,depth16unorm:i.DEPTH_COMPONENT16,depth24plus:i.DEPTH_COMPONENT24,"depth24plus-stencil8":i.DEPTH24_STENCIL8,depth32float:i.DEPTH_COMPONENT32F,"depth32float-stencil8":i.DEPTH32F_STENCIL8,...t.s3tc?{"bc1-rgba-unorm":t.s3tc.COMPRESSED_RGBA_S3TC_DXT1_EXT,"bc2-rgba-unorm":t.s3tc.COMPRESSED_RGBA_S3TC_DXT3_EXT,"bc3-rgba-unorm":t.s3tc.COMPRESSED_RGBA_S3TC_DXT5_EXT}:{},...t.s3tc_sRGB?{"bc1-rgba-unorm-srgb":t.s3tc_sRGB.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT,"bc2-rgba-unorm-srgb":t.s3tc_sRGB.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT,"bc3-rgba-unorm-srgb":t.s3tc_sRGB.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}:{},...t.rgtc?{"bc4-r-unorm":t.rgtc.COMPRESSED_RED_RGTC1_EXT,"bc4-r-snorm":t.rgtc.COMPRESSED_SIGNED_RED_RGTC1_EXT,"bc5-rg-unorm":t.rgtc.COMPRESSED_RED_GREEN_RGTC2_EXT,"bc5-rg-snorm":t.rgtc.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}:{},...t.bptc?{"bc6h-rgb-float":t.bptc.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT,"bc6h-rgb-ufloat":t.bptc.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT,"bc7-rgba-unorm":t.bptc.COMPRESSED_RGBA_BPTC_UNORM_EXT,"bc7-rgba-unorm-srgb":t.bptc.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT}:{},...t.etc?{"etc2-rgb8unorm":t.etc.COMPRESSED_RGB8_ETC2,"etc2-rgb8unorm-srgb":t.etc.COMPRESSED_SRGB8_ETC2,"etc2-rgb8a1unorm":t.etc.COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2,"etc2-rgb8a1unorm-srgb":t.etc.COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2,"etc2-rgba8unorm":t.etc.COMPRESSED_RGBA8_ETC2_EAC,"etc2-rgba8unorm-srgb":t.etc.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC,"eac-r11unorm":t.etc.COMPRESSED_R11_EAC,"eac-rg11unorm":t.etc.COMPRESSED_SIGNED_RG11_EAC}:{},...t.astc?{"astc-4x4-unorm":t.astc.COMPRESSED_RGBA_ASTC_4x4_KHR,"astc-4x4-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR,"astc-5x4-unorm":t.astc.COMPRESSED_RGBA_ASTC_5x4_KHR,"astc-5x4-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR,"astc-5x5-unorm":t.astc.COMPRESSED_RGBA_ASTC_5x5_KHR,"astc-5x5-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR,"astc-6x5-unorm":t.astc.COMPRESSED_RGBA_ASTC_6x5_KHR,"astc-6x5-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR,"astc-6x6-unorm":t.astc.COMPRESSED_RGBA_ASTC_6x6_KHR,"astc-6x6-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR,"astc-8x5-unorm":t.astc.COMPRESSED_RGBA_ASTC_8x5_KHR,"astc-8x5-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR,"astc-8x6-unorm":t.astc.COMPRESSED_RGBA_ASTC_8x6_KHR,"astc-8x6-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR,"astc-8x8-unorm":t.astc.COMPRESSED_RGBA_ASTC_8x8_KHR,"astc-8x8-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR,"astc-10x5-unorm":t.astc.COMPRESSED_RGBA_ASTC_10x5_KHR,"astc-10x5-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR,"astc-10x6-unorm":t.astc.COMPRESSED_RGBA_ASTC_10x6_KHR,"astc-10x6-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR,"astc-10x8-unorm":t.astc.COMPRESSED_RGBA_ASTC_10x8_KHR,"astc-10x8-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR,"astc-10x10-unorm":t.astc.COMPRESSED_RGBA_ASTC_10x10_KHR,"astc-10x10-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR,"astc-12x10-unorm":t.astc.COMPRESSED_RGBA_ASTC_12x10_KHR,"astc-12x10-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR,"astc-12x12-unorm":t.astc.COMPRESSED_RGBA_ASTC_12x12_KHR,"astc-12x12-unorm-srgb":t.astc.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR}:{}}}var P1=g(()=>{qe()});function C1(i){return{r8unorm:i.UNSIGNED_BYTE,r8snorm:i.BYTE,r8uint:i.UNSIGNED_BYTE,r8sint:i.BYTE,r16uint:i.UNSIGNED_SHORT,r16sint:i.SHORT,r16float:i.HALF_FLOAT,rg8unorm:i.UNSIGNED_BYTE,rg8snorm:i.BYTE,rg8uint:i.UNSIGNED_BYTE,rg8sint:i.BYTE,r32uint:i.UNSIGNED_INT,r32sint:i.INT,r32float:i.FLOAT,rg16uint:i.UNSIGNED_SHORT,rg16sint:i.SHORT,rg16float:i.HALF_FLOAT,rgba8unorm:i.UNSIGNED_BYTE,"rgba8unorm-srgb":i.UNSIGNED_BYTE,rgba8snorm:i.BYTE,rgba8uint:i.UNSIGNED_BYTE,rgba8sint:i.BYTE,bgra8unorm:i.UNSIGNED_BYTE,"bgra8unorm-srgb":i.UNSIGNED_BYTE,rgb9e5ufloat:i.UNSIGNED_INT_5_9_9_9_REV,rgb10a2unorm:i.UNSIGNED_INT_2_10_10_10_REV,rg11b10ufloat:i.UNSIGNED_INT_10F_11F_11F_REV,rg32uint:i.UNSIGNED_INT,rg32sint:i.INT,rg32float:i.FLOAT,rgba16uint:i.UNSIGNED_SHORT,rgba16sint:i.SHORT,rgba16float:i.HALF_FLOAT,rgba32uint:i.UNSIGNED_INT,rgba32sint:i.INT,rgba32float:i.FLOAT,stencil8:i.UNSIGNED_BYTE,depth16unorm:i.UNSIGNED_SHORT,depth24plus:i.UNSIGNED_INT,"depth24plus-stencil8":i.UNSIGNED_INT_24_8,depth32float:i.FLOAT,"depth32float-stencil8":i.FLOAT_32_UNSIGNED_INT_24_8_REV}}var A1=g(()=>{"use strict"});var yw,ua,k1=g(()=>{qe();et();Pe();f1();m1();x1();Tf();y1();S1();M1();P1();A1();yw=4,ua=class{constructor(t){this.managedTextures=[],this._glTextures=Object.create(null),this._glSamplers=Object.create(null),this._boundTextures=[],this._activeTextureLocation=-1,this._boundSamplers=Object.create(null),this._uploads={image:kc,buffer:p1,video:_1,compressed:g1},this._premultiplyAlpha=!1,this._useSeparateSamplers=!1,this._renderer=t,this._renderer.renderableGC.addManagedHash(this,"_glTextures"),this._renderer.renderableGC.addManagedHash(this,"_glSamplers")}contextChange(t){this._gl=t,this._mapFormatToInternalFormat||(this._mapFormatToInternalFormat=E1(t,this._renderer.context.extensions),this._mapFormatToType=C1(t),this._mapFormatToFormat=w1(t)),this._glTextures=Object.create(null),this._glSamplers=Object.create(null),this._boundSamplers=Object.create(null),this._premultiplyAlpha=!1;for(let e=0;e<16;e++)this.bind(lt.EMPTY,e)}initSource(t){this.bind(t)}bind(t,e=0){let r=t.source;t?(this.bindSource(r,e),this._useSeparateSamplers&&this._bindSampler(r.style,e)):(this.bindSource(null,e),this._useSeparateSamplers&&this._bindSampler(null,e))}bindSource(t,e=0){let r=this._gl;if(t._touched=this._renderer.textureGC.count,this._boundTextures[e]!==t){this._boundTextures[e]=t,this._activateLocation(e),t||(t=lt.EMPTY.source);let s=this.getGlSource(t);r.bindTexture(s.target,s.texture)}}_bindSampler(t,e=0){let r=this._gl;if(!t){this._boundSamplers[e]=null,r.bindSampler(e,null);return}let s=this._getGlSampler(t);this._boundSamplers[e]!==s&&(this._boundSamplers[e]=s,r.bindSampler(e,s))}unbind(t){let e=t.source,r=this._boundTextures,s=this._gl;for(let n=0;n<r.length;n++)if(r[n]===e){this._activateLocation(n);let o=this.getGlSource(e);s.bindTexture(o.target,null),r[n]=null}}_activateLocation(t){this._activeTextureLocation!==t&&(this._activeTextureLocation=t,this._gl.activeTexture(this._gl.TEXTURE0+t))}_initSource(t){let e=this._gl,r=new Ac(e.createTexture());if(r.type=this._mapFormatToType[t.format],r.internalFormat=this._mapFormatToInternalFormat[t.format],r.format=this._mapFormatToFormat[t.format],t.autoGenerateMipmaps&&(this._renderer.context.supports.nonPowOf2mipmaps||t.isPowerOfTwo)){let s=Math.max(t.width,t.height);t.mipLevelCount=Math.floor(Math.log2(s))+1}return this._glTextures[t.uid]=r,this.managedTextures.includes(t)||(t.on("update",this.onSourceUpdate,this),t.on("resize",this.onSourceUpdate,this),t.on("styleChange",this.onStyleChange,this),t.on("destroy",this.onSourceDestroy,this),t.on("unload",this.onSourceUnload,this),t.on("updateMipmaps",this.onUpdateMipmaps,this),this.managedTextures.push(t)),this.onSourceUpdate(t),this.updateStyle(t,!1),r}onStyleChange(t){this.updateStyle(t,!1)}updateStyle(t,e){let r=this._gl,s=this.getGlSource(t);r.bindTexture(r.TEXTURE_2D,s.texture),this._boundTextures[this._activeTextureLocation]=t,wf(t.style,r,t.mipLevelCount>1,this._renderer.context.extensions.anisotropicFiltering,"texParameteri",r.TEXTURE_2D,!this._renderer.context.supports.nonPowOf2wrapping&&!t.isPowerOfTwo,e)}onSourceUnload(t){let e=this._glTextures[t.uid];e&&(this.unbind(t),this._glTextures[t.uid]=null,this._gl.deleteTexture(e.texture))}onSourceUpdate(t){let e=this._gl,r=this.getGlSource(t);e.bindTexture(e.TEXTURE_2D,r.texture),this._boundTextures[this._activeTextureLocation]=t;let s=t.alphaMode==="premultiply-alpha-on-upload";this._premultiplyAlpha!==s&&(this._premultiplyAlpha=s,e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s)),this._uploads[t.uploadMethodId]?this._uploads[t.uploadMethodId].upload(t,r,e,this._renderer.context.webGLVersion):e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t.pixelWidth,t.pixelHeight,0,e.RGBA,e.UNSIGNED_BYTE,null),t.autoGenerateMipmaps&&t.mipLevelCount>1&&this.onUpdateMipmaps(t,!1)}onUpdateMipmaps(t,e=!0){e&&this.bindSource(t,0);let r=this.getGlSource(t);this._gl.generateMipmap(r.target)}onSourceDestroy(t){t.off("destroy",this.onSourceDestroy,this),t.off("update",this.onSourceUpdate,this),t.off("resize",this.onSourceUpdate,this),t.off("unload",this.onSourceUnload,this),t.off("styleChange",this.onStyleChange,this),t.off("updateMipmaps",this.onUpdateMipmaps,this),this.managedTextures.splice(this.managedTextures.indexOf(t),1),this.onSourceUnload(t)}_initSampler(t){let e=this._gl,r=this._gl.createSampler();return this._glSamplers[t._resourceId]=r,wf(t,e,this._boundTextures[this._activeTextureLocation].mipLevelCount>1,this._renderer.context.extensions.anisotropicFiltering,"samplerParameteri",r,!1,!0),this._glSamplers[t._resourceId]}_getGlSampler(t){return this._glSamplers[t._resourceId]||this._initSampler(t)}getGlSource(t){return this._glTextures[t.uid]||this._initSource(t)}generateCanvas(t){let{pixels:e,width:r,height:s}=this.getPixels(t),n=qt.get().createCanvas();n.width=r,n.height=s;let o=n.getContext("2d");if(o){let a=o.createImageData(r,s);a.data.set(e),o.putImageData(a,0,0)}return n}getPixels(t){let e=t.source.resolution,r=t.frame,s=Math.max(Math.round(r.width*e),1),n=Math.max(Math.round(r.height*e),1),o=new Uint8Array(yw*s*n),a=this._renderer,l=a.renderTarget.getRenderTarget(t),h=a.renderTarget.getGpuRenderTarget(l),c=a.gl;return c.bindFramebuffer(c.FRAMEBUFFER,h.resolveTargetFramebuffer),c.readPixels(Math.round(r.x*e),Math.round(r.y*e),s,n,c.RGBA,c.UNSIGNED_BYTE,o),{pixels:new Uint8ClampedArray(o.buffer),width:s,height:n}}destroy(){this.managedTextures.slice().forEach(t=>this.onSourceDestroy(t)),this.managedTextures=null,this._glTextures=null,this._glSamplers=null,this._boundTextures=null,this._boundSamplers=null,this._mapFormatToInternalFormat=null,this._mapFormatToType=null,this._mapFormatToFormat=null,this._uploads=null,this._renderer=null}resetState(){this._activeTextureLocation=-1,this._boundTextures.fill(lt.EMPTY.source),this._boundSamplers=Object.create(null);let t=this._gl;this._premultiplyAlpha=!1,t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this._premultiplyAlpha)}};ua.extension={type:[E.WebGLSystem],name:"texture"}});var da,R1=g(()=>{et();ne();nn();Sl();Ml();hc();cn();El();Ti();Rr();da=class{contextChange(t){let e=new Re({uColor:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uTransformMatrix:{value:new it,type:"mat3x3<f32>"},uRound:{value:0,type:"f32"}}),r=t.limits.maxBatchableTextures,s=li({name:"graphics",bits:[on,an(r),wn,ci]});this.shader=new sr({glProgram:s,resources:{localUniforms:e,batchSamplers:hn(r)}})}execute(t,e){let r=e.context,s=r.customShader||this.shader,n=t.renderer,o=n.graphicsContext,{batcher:a,instructions:l}=o.getContextRenderData(r);s.groups[0]=n.globalUniforms.bindGroup,n.state.set(t.state),n.shader.bind(s),n.geometry.bind(a.geometry,s.glProgram);let h=l.instructions;for(let c=0;c<l.instructionSize;c++){let u=h[c];if(u.size){for(let d=0;d<u.textures.count;d++)n.texture.bind(u.textures.textures[d],d);n.geometry.draw(u.topology,u.size,u.start)}}}destroy(){this.shader.destroy(!0),this.shader=null}};da.extension={type:[E.WebGLPipesAdaptor],name:"graphics"}});var fa,B1=g(()=>{et();ne();nn();hc();cn();$b();Ti();Pe();Ge();fa=class{init(){let t=li({name:"mesh",bits:[wn,jb,ci]});this._shader=new sr({glProgram:t,resources:{uTexture:lt.EMPTY.source,textureUniforms:{uTextureMatrix:{type:"mat3x3<f32>",value:new it}}}})}execute(t,e){let r=t.renderer,s=e._shader;if(s){if(!s.glProgram){Pt("Mesh shader has no glProgram",e.shader);return}}else{s=this._shader;let n=e.texture,o=n.source;s.resources.uTexture=o,s.resources.uSampler=o.style,s.resources.textureUniforms.uniforms.uTextureMatrix=n.textureMatrix.mapCoord}s.groups[100]=r.globalUniforms.bindGroup,s.groups[101]=t.localUniformsBindGroup,r.encoder.draw({geometry:e._geometry,shader:s,state:e.state})}destroy(){this._shader.destroy(!0),this._shader=null}};fa.extension={type:[E.WebGLPipesAdaptor],name:"mesh"}});var pa,I1=g(()=>{et();pa=class{constructor(t){this._renderer=t}updateRenderable(){}destroyRenderable(){}validateRenderable(){return!1}addRenderable(t,e){this._renderer.renderPipes.batch.break(e),e.add(t)}execute(t){t.isRenderable&&t.render(this._renderer)}destroy(){this._renderer=null}};pa.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"customRender"}});function ma(i,t){let e=i.instructionSet,r=e.instructions;for(let s=0;s<e.instructionSize;s++){let n=r[s];t[n.renderPipeId].execute(n)}}var Mf=g(()=>{"use strict"});var bw,ga,F1=g(()=>{et();ne();ei();Ro();Mf();bw=new it,ga=class{constructor(t){this._renderer=t}addRenderGroup(t,e){t.isCachedAsTexture?this._addRenderableCacheAsTexture(t,e):this._addRenderableDirect(t,e)}execute(t){t.isRenderable&&(t.isCachedAsTexture?this._executeCacheAsTexture(t):this._executeDirect(t))}destroy(){this._renderer=null}_addRenderableDirect(t,e){this._renderer.renderPipes.batch.break(e),t._batchableRenderGroup&&(xe.return(t._batchableRenderGroup),t._batchableRenderGroup=null),e.add(t)}_addRenderableCacheAsTexture(t,e){let r=t._batchableRenderGroup??(t._batchableRenderGroup=xe.get(ui));r.renderable=t.root,r.transform=t.root.relativeGroupTransform,r.texture=t.texture,r.bounds=t._textureBounds,e.add(t),this._renderer.renderPipes.blendMode.pushBlendMode(t,t.root.groupBlendMode,e),this._renderer.renderPipes.batch.addToBatch(r,e),this._renderer.renderPipes.blendMode.popBlendMode(e)}_executeCacheAsTexture(t){if(t.textureNeedsUpdate){t.textureNeedsUpdate=!1;let e=bw.identity().translate(-t._textureBounds.x,-t._textureBounds.y);this._renderer.renderTarget.push(t.texture,!0,null,t.texture.frame),this._renderer.globalUniforms.push({worldTransformMatrix:e,worldColor:4294967295,offset:{x:0,y:0}}),ma(t,this._renderer.renderPipes),this._renderer.renderTarget.finishRenderPass(),this._renderer.renderTarget.pop(),this._renderer.globalUniforms.pop()}t._batchableRenderGroup._batcher.updateElement(t._batchableRenderGroup),t._batchableRenderGroup._batcher.geometry.buffers[0].update()}_executeDirect(t){this._renderer.globalUniforms.push({worldTransformMatrix:t.inverseParentTextureTransform,worldColor:t.worldColorAlpha}),ma(t,this._renderer.renderPipes),this._renderer.globalUniforms.pop()}};ga.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"renderGroup"}});function xa(i,t){t||(t=0);for(let e=t;e<i.length&&i[e];e++)i[e]=null}var Ef=g(()=>{"use strict"});function Pf(i,t=!1){Tw(i);let e=i.childrenToUpdate,r=i.updateTick++;for(let s in e){let n=Number(s),o=e[s],a=o.list,l=o.index;for(let h=0;h<l;h++){let c=a[h];c.parentRenderGroup===i&&c.relativeRenderGroupDepth===n&&U1(c,r,0)}xa(a,l),o.index=0}if(t)for(let s=0;s<i.renderGroupChildren.length;s++)Pf(i.renderGroupChildren[s],t)}function Tw(i){let t=i.root,e;if(i.renderGroupParent){let r=i.renderGroupParent;i.worldTransform.appendFrom(t.relativeGroupTransform,r.worldTransform),i.worldColor=Ws(t.groupColor,r.worldColor),e=t.groupAlpha*r.worldAlpha}else i.worldTransform.copyFrom(t.localTransform),i.worldColor=t.localColor,e=t.localAlpha;e=e<0?0:e>1?1:e,i.worldAlpha=e,i.worldColorAlpha=i.worldColor+((e*255|0)<<24)}function U1(i,t,e){if(t===i.updateTick)return;i.updateTick=t,i.didChange=!1;let r=i.localTransform;i.updateLocalTransform();let s=i.parent;if(s&&!s.renderGroup?(e|=i._updateFlags,i.relativeGroupTransform.appendFrom(r,s.relativeGroupTransform),e&G1&&D1(i,s,e)):(e=i._updateFlags,i.relativeGroupTransform.copyFrom(r),e&G1&&D1(i,vw,e)),!i.renderGroup){let n=i.children,o=n.length;for(let h=0;h<o;h++)U1(n[h],t,e);let a=i.parentRenderGroup,l=i;l.renderPipeId&&!a.structureDidChange&&a.updateRenderable(l)}}function D1(i,t,e){if(e&Ys){i.groupColor=Ws(i.localColor,t.groupColor);let r=i.localAlpha*t.groupAlpha;r=r<0?0:r>1?1:r,i.groupAlpha=r,i.groupColorAlpha=i.groupColor+((r*255|0)<<24)}e&Kn&&(i.groupBlendMode=i.localBlendMode==="inherit"?t.groupBlendMode:i.localBlendMode),e&ps&&(i.globalDisplayStatus=i.localDisplayStatus&t.globalDisplayStatus),i._updateFlags=0}var vw,G1,O1=g(()=>{ri();Ef();Th();vw=new Ne,G1=ps|Ys|Kn});function L1(i,t){let{list:e}=i.childrenRenderablesToUpdate,r=!1;for(let s=0;s<i.childrenRenderablesToUpdate.index;s++){let n=e[s];if(r=t[n.renderPipeId].validateRenderable(n),r)break}return i.structureDidChange=r,r}var N1=g(()=>{"use strict"});var Sw,_a,H1=g(()=>{et();ne();Wi();as();mr();Ef();Mf();O1();N1();Sw=new it,_a=class{constructor(t){this._renderer=t}render({container:t,transform:e}){let r=t.parent,s=t.renderGroup.renderGroupParent;t.parent=null,t.renderGroup.renderGroupParent=null;let n=this._renderer,o=Sw;e&&(o.copyFrom(t.renderGroup.localTransform),t.renderGroup.localTransform.copyFrom(e));let a=n.renderPipes;this._updateCachedRenderGroups(t.renderGroup,null),this._updateRenderGroups(t.renderGroup),n.globalUniforms.start({worldTransformMatrix:e?t.renderGroup.localTransform:t.renderGroup.worldTransform,worldColor:t.renderGroup.worldColorAlpha}),ma(t.renderGroup,a),a.uniformBatch&&a.uniformBatch.renderEnd(),e&&t.renderGroup.localTransform.copyFrom(o),t.parent=r,t.renderGroup.renderGroupParent=s}destroy(){this._renderer=null}_updateCachedRenderGroups(t,e){if(t._parentCacheAsTextureRenderGroup=e,t.isCachedAsTexture){if(!t.textureNeedsUpdate)return;e=t}for(let r=t.renderGroupChildren.length-1;r>=0;r--)this._updateCachedRenderGroups(t.renderGroupChildren[r],e);if(t.invalidateMatrices(),t.isCachedAsTexture){if(t.textureNeedsUpdate){let r=t.root.getLocalBounds();r.ceil();let s=t.texture;t.texture&&De.returnTexture(t.texture,!0);let n=this._renderer,o=t.textureOptions.resolution||n.view.resolution,a=t.textureOptions.antialias??n.view.antialias,l=t.textureOptions.scaleMode??"linear",h=De.getOptimalTexture(r.width,r.height,o,a);h._source.style=new gr({scaleMode:l}),t.texture=h,t._textureBounds||(t._textureBounds=new _e),t._textureBounds.copyFrom(r),s!==t.texture&&t.renderGroupParent&&(t.renderGroupParent.structureDidChange=!0)}}else t.texture&&(De.returnTexture(t.texture,!0),t.texture=null)}_updateRenderGroups(t){let e=this._renderer,r=e.renderPipes;if(t.runOnRender(e),t.instructionSet.renderPipes=r,t.structureDidChange?xa(t.childrenRenderablesToUpdate.list,0):L1(t,r),Pf(t),t.structureDidChange?(t.structureDidChange=!1,this._buildInstructions(t,e)):this._updateRenderables(t),t.childrenRenderablesToUpdate.index=0,e.renderPipes.batch.upload(t.instructionSet),!(t.isCachedAsTexture&&!t.textureNeedsUpdate))for(let s=0;s<t.renderGroupChildren.length;s++)this._updateRenderGroups(t.renderGroupChildren[s])}_updateRenderables(t){let{list:e,index:r}=t.childrenRenderablesToUpdate;for(let s=0;s<r;s++){let n=e[s];n.didViewUpdate&&t.updateRenderable(n)}xa(e,r)}_buildInstructions(t,e){let r=t.root,s=t.instructionSet;s.reset();let n=e.renderPipes?e:e.batch.renderer,o=n.renderPipes;o.batch.buildStart(s),o.blendMode.buildStart(),o.colorMask.buildStart(),r.sortableChildren&&r.sortChildren(),r.collectRenderablesWithEffects(s,n,null),o.batch.buildEnd(s),o.blendMode.buildEnd(s)}};_a.extension={type:[E.WebGLSystem,E.WebGPUSystem,E.CanvasSystem],name:"renderGroup"}});var ya,W1=g(()=>{et();Ro();ya=class{constructor(t){this._renderer=t}addRenderable(t,e){let r=this._getGpuSprite(t);t.didViewUpdate&&this._updateBatchableSprite(t,r),this._renderer.renderPipes.batch.addToBatch(r,e)}updateRenderable(t){let e=this._getGpuSprite(t);t.didViewUpdate&&this._updateBatchableSprite(t,e),e._batcher.updateElement(e)}validateRenderable(t){let e=this._getGpuSprite(t);return!e._batcher.checkAndUpdateTexture(e,t._texture)}_updateBatchableSprite(t,e){e.bounds=t.visualBounds,e.texture=t._texture}_getGpuSprite(t){return t._gpuData[this._renderer.uid]||this._initGPUSprite(t)}_initGPUSprite(t){let e=new ui;return e.renderable=t,e.transform=t.groupTransform,e.texture=t._texture,e.bounds=t.visualBounds,e.roundPixels=this._renderer._roundPixels|t._roundPixels,t._gpuData[this._renderer.uid]=e,e}destroy(){this._renderer=null}};ya.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"sprite"}});var Cf,V1,X1=g(()=>{fr();et();Ge();Cf=class z1{constructor(){this.clearBeforeRender=!0,this._backgroundColor=new Jt(0),this.color=this._backgroundColor,this.alpha=1}init(t){t={...z1.defaultOptions,...t},this.clearBeforeRender=t.clearBeforeRender,this.color=t.background||t.backgroundColor||this._backgroundColor,this.alpha=t.backgroundAlpha,this._backgroundColor.setAlpha(t.backgroundAlpha)}get color(){return this._backgroundColor}set color(t){Jt.shared.setValue(t).alpha<1&&this._backgroundColor.alpha===1&&Pt("Cannot set a transparent background on an opaque canvas. To enable transparency, set backgroundAlpha < 1 when initializing your Application."),this._backgroundColor.setValue(t)}get alpha(){return this._backgroundColor.alpha}set alpha(t){this._backgroundColor.setAlpha(t)}get colorRgba(){return this._backgroundColor.toArray()}destroy(){}};Cf.extension={type:[E.WebGLSystem,E.WebGPUSystem,E.CanvasSystem],name:"background",priority:0};Cf.defaultOptions={backgroundAlpha:1,backgroundColor:0,clearBeforeRender:!0};V1=Cf});var ba,va,Y1=g(()=>{et();Va();Bh();Ge();ba={};Mt.handle(E.BlendMode,i=>{if(!i.name)throw new Error("BlendMode extension must have a name property");ba[i.name]=i.ref},i=>{delete ba[i.name]});va=class{constructor(t){this._blendModeStack=[],this._isAdvanced=!1,this._filterHash=Object.create(null),this._renderer=t,this._renderer.runners.prerender.add(this)}prerender(){this._activeBlendMode="normal",this._isAdvanced=!1}pushBlendMode(t,e,r){this._blendModeStack.push(e),this.setBlendMode(t,e,r)}popBlendMode(t){this._blendModeStack.pop();let e=this._blendModeStack[this._activeBlendMode.length-1]??"normal";this.setBlendMode(null,e,t)}setBlendMode(t,e,r){let s=t instanceof fs;if(this._activeBlendMode===e){this._isAdvanced&&t&&!s&&this._renderableList?.push(t);return}this._isAdvanced&&this._endAdvancedBlendMode(r),this._activeBlendMode=e,t&&(this._isAdvanced=!!ba[e],this._isAdvanced&&this._beginAdvancedBlendMode(t,r))}_beginAdvancedBlendMode(t,e){this._renderer.renderPipes.batch.break(e);let r=this._activeBlendMode;if(!ba[r]){Pt(`Unable to assign BlendMode: '${r}'. You may want to include: import 'pixi.js/advanced-blend-modes'`);return}let s=this._ensureFilterEffect(r),n=t instanceof fs,o={renderPipeId:"filter",action:"pushFilter",filterEffect:s,renderables:n?null:[t],container:n?t.root:null,canBundle:!1};this._renderableList=o.renderables,e.add(o)}_ensureFilterEffect(t){let e=this._filterHash[t];return e||(e=this._filterHash[t]=new gi,e.filters=[new ba[t]]),e}_endAdvancedBlendMode(t){this._isAdvanced=!1,this._renderableList=null,this._renderer.renderPipes.batch.break(t),t.add({renderPipeId:"filter",action:"popFilter",canBundle:!1})}buildStart(){this._isAdvanced=!1}buildEnd(t){this._isAdvanced&&this._endAdvancedBlendMode(t)}destroy(){this._renderer=null,this._renderableList=null;for(let t in this._filterHash)this._filterHash[t].destroy();this._filterHash=null}};va.extension={type:[E.WebGLPipes,E.WebGPUPipes,E.CanvasPipes],name:"blendMode"}});var Af,kf,$1,K1=g(()=>{qe();et();ri();Pe();Af={png:"image/png",jpg:"image/jpeg",webp:"image/webp"},kf=class j1{constructor(t){this._renderer=t}_normalizeOptions(t,e={}){return t instanceof Ne||t instanceof lt?{target:t,...e}:{...e,...t}}async image(t){let e=qt.get().createImage();return e.src=await this.base64(t),e}async base64(t){t=this._normalizeOptions(t,j1.defaultImageOptions);let{format:e,quality:r}=t,s=this.canvas(t);if(s.toBlob!==void 0)return new Promise((n,o)=>{s.toBlob(a=>{if(!a){o(new Error("ICanvas.toBlob failed!"));return}let l=new FileReader;l.onload=()=>n(l.result),l.onerror=o,l.readAsDataURL(a)},Af[e],r)});if(s.toDataURL!==void 0)return s.toDataURL(Af[e],r);if(s.convertToBlob!==void 0){let n=await s.convertToBlob({type:Af[e],quality:r});return new Promise((o,a)=>{let l=new FileReader;l.onload=()=>o(l.result),l.onerror=a,l.readAsDataURL(n)})}throw new Error("Extract.base64() requires ICanvas.toDataURL, ICanvas.toBlob, or ICanvas.convertToBlob to be implemented")}canvas(t){t=this._normalizeOptions(t);let e=t.target,r=this._renderer;if(e instanceof lt)return r.texture.generateCanvas(e);let s=r.textureGenerator.generateTexture(t),n=r.texture.generateCanvas(s);return s.destroy(!0),n}pixels(t){t=this._normalizeOptions(t);let e=t.target,r=this._renderer,s=e instanceof lt?e:r.textureGenerator.generateTexture(t),n=r.texture.getPixels(s);return e instanceof Ne&&s.destroy(!0),n}texture(t){return t=this._normalizeOptions(t),t.target instanceof lt?t.target:this._renderer.textureGenerator.generateTexture(t)}download(t){t=this._normalizeOptions(t);let e=this.canvas(t),r=document.createElement("a");r.download=t.filename??"image.png",r.href=e.toDataURL("image/png"),document.body.appendChild(r),r.click(),document.body.removeChild(r)}log(t){let e=t.width??200;t=this._normalizeOptions(t);let r=this.canvas(t),s=r.toDataURL();console.log(`[Pixi Texture] ${r.width}px ${r.height}px`);let n=["font-size: 1px;",`padding: ${e}px 300px;`,`background: url(${s}) no-repeat;`,"background-size: contain;"].join(" ");console.log("%c ",n)}destroy(){this._renderer=null}};kf.extension={type:[E.WebGLSystem,E.WebGPUSystem],name:"extract"};kf.defaultImageOptions={format:"png",quality:1};$1=kf});var Bc,q1=g(()=>{xr();Pe();Bc=class i extends lt{static create(t){return new i({source:new de(t)})}resize(t,e,r){return this.source.resize(t,e,r),this}}});var ww,Mw,Ew,Ta,Z1=g(()=>{fr();et();ne();rr();mr();Ka();ri();q1();ww=new Ht,Mw=new _e,Ew=[0,0,0,0],Ta=class{constructor(t){this._renderer=t}generateTexture(t){t instanceof Ne&&(t={target:t,frame:void 0,textureSourceOptions:{},resolution:void 0});let e=t.resolution||this._renderer.resolution,r=t.antialias||this._renderer.view.antialias,s=t.target,n=t.clearColor;n?n=Array.isArray(n)&&n.length===4?n:Jt.shared.setValue(n).toArray():n=Ew;let o=t.frame?.copyTo(ww)||zs(s,Mw).rectangle;o.width=Math.max(o.width,1/e)|0,o.height=Math.max(o.height,1/e)|0;let a=Bc.create({...t.textureSourceOptions,width:o.width,height:o.height,resolution:e,antialias:r}),l=it.shared.translate(-o.x,-o.y);return this._renderer.render({container:s,transform:l,target:a,clearColor:n}),a.source.updateMipmaps(),a}destroy(){this._renderer=null}};Ta.extension={type:[E.WebGLSystem,E.WebGPUSystem],name:"textureGenerator"}});var Sa,Q1=g(()=>{et();ne();Xr();mn();Qs();vi();Rr();Sa=class{constructor(t){this._stackIndex=0,this._globalUniformDataStack=[],this._uniformsPool=[],this._activeUniforms=[],this._bindGroupPool=[],this._activeBindGroups=[],this._renderer=t}reset(){this._stackIndex=0;for(let t=0;t<this._activeUniforms.length;t++)this._uniformsPool.push(this._activeUniforms[t]);for(let t=0;t<this._activeBindGroups.length;t++)this._bindGroupPool.push(this._activeBindGroups[t]);this._activeUniforms.length=0,this._activeBindGroups.length=0}start(t){this.reset(),this.push(t)}bind({size:t,projectionMatrix:e,worldTransformMatrix:r,worldColor:s,offset:n}){let o=this._renderer.renderTarget.renderTarget,a=this._stackIndex?this._globalUniformDataStack[this._stackIndex-1]:{projectionData:o,worldTransformMatrix:new it,worldColor:4294967295,offset:new ie},l={projectionMatrix:e||this._renderer.renderTarget.projectionMatrix,resolution:t||o.size,worldTransformMatrix:r||a.worldTransformMatrix,worldColor:s||a.worldColor,offset:n||a.offset,bindGroup:null},h=this._uniformsPool.pop()||this._createUniforms();this._activeUniforms.push(h);let c=h.uniforms;c.uProjectionMatrix=l.projectionMatrix,c.uResolution=l.resolution,c.uWorldTransformMatrix.copyFrom(l.worldTransformMatrix),c.uWorldTransformMatrix.tx-=l.offset.x,c.uWorldTransformMatrix.ty-=l.offset.y,hi(l.worldColor,c.uWorldColorAlpha,0),h.update();let u;this._renderer.renderPipes.uniformBatch?u=this._renderer.renderPipes.uniformBatch.getUniformBindGroup(h,!1):(u=this._bindGroupPool.pop()||new yr,this._activeBindGroups.push(u),u.setResource(h,0)),l.bindGroup=u,this._currentGlobalUniformData=l}push(t){this.bind(t),this._globalUniformDataStack[this._stackIndex++]=this._currentGlobalUniformData}pop(){this._currentGlobalUniformData=this._globalUniformDataStack[--this._stackIndex-1],this._renderer.type===ir.WEBGL&&this._currentGlobalUniformData.bindGroup.resources[0].update()}get bindGroup(){return this._currentGlobalUniformData.bindGroup}get globalUniformData(){return this._currentGlobalUniformData}get uniformGroup(){return this._currentGlobalUniformData.bindGroup.resources[0]}_createUniforms(){return new Re({uProjectionMatrix:{value:new it,type:"mat3x3<f32>"},uWorldTransformMatrix:{value:new it,type:"mat3x3<f32>"},uWorldColorAlpha:{value:new Float32Array(4),type:"vec4<f32>"},uResolution:{value:[0,0],type:"vec2<f32>"}},{isStatic:!0})}destroy(){this._renderer=null,this._globalUniformDataStack.length=0,this._uniformsPool.length=0,this._activeUniforms.length=0,this._bindGroupPool.length=0,this._activeBindGroups.length=0,this._currentGlobalUniformData=null}};Sa.extension={type:[E.WebGLSystem,E.WebGPUSystem,E.CanvasSystem],name:"globalUniforms"}});var Pw,wa,J1=g(()=>{et();$s();Pw=1,wa=class{constructor(){this._tasks=[],this._offset=0}init(){ar.system.add(this._update,this)}repeat(t,e,r=!0){let s=Pw++,n=0;return r&&(this._offset+=1e3,n=this._offset),this._tasks.push({func:t,duration:e,start:performance.now(),offset:n,last:performance.now(),repeat:!0,id:s}),s}cancel(t){for(let e=0;e<this._tasks.length;e++)if(this._tasks[e].id===t){this._tasks.splice(e,1);return}}_update(){let t=performance.now();for(let e=0;e<this._tasks.length;e++){let r=this._tasks[e];if(t-r.offset-r.last>=r.duration){let s=t-r.start;r.func(s),r.last=t}}}destroy(){ar.system.remove(this._update,this),this._tasks.length=0}};wa.extension={type:[E.WebGLSystem,E.WebGPUSystem,E.CanvasSystem],name:"scheduler",priority:0}});function e2(i){if(!t2){if(qt.get().getNavigator().userAgent.toLowerCase().indexOf("chrome")>-1){let t=[`%c  %c  %c  %c  %c PixiJS %c v${En} (${i}) http://www.pixijs.com/

`,"background: #E72264; padding:5px 0;","background: #6CA2EA; padding:5px 0;","background: #B5D33D; padding:5px 0;","background: #FED23F; padding:5px 0;","color: #FFFFFF; background: #E72264; padding:5px 0;","color: #E72264; background: #FFFFFF; padding:5px 0;"];globalThis.console.log(...t)}else globalThis.console&&globalThis.console.log(`PixiJS ${En} - ${i} - http://www.pixijs.com/`);t2=!0}}var t2,r2=g(()=>{qe();Qd();t2=!1});var kn,i2=g(()=>{et();r2();vi();kn=class{constructor(t){this._renderer=t}init(t){if(t.hello){let e=this._renderer.name;this._renderer.type===ir.WEBGL&&(e+=` ${this._renderer.context.webGLVersion}`),e2(e)}}};kn.extension={type:[E.WebGLSystem,E.WebGPUSystem,E.CanvasSystem],name:"hello",priority:-2};kn.defaultOptions={hello:!1}});function s2(i){let t=!1;for(let r in i)if(i[r]==null){t=!0;break}if(!t)return i;let e=Object.create(null);for(let r in i){let s=i[r];s&&(e[r]=s)}return e}function n2(i){let t=0;for(let e=0;e<i.length;e++)i[e]==null?t++:i[e-t]=i[e];return i.length-=t,i}var o2=g(()=>{"use strict"});var Cw,Rf,l2,c2=g(()=>{et();o2();Cw=0,Rf=class a2{constructor(t){this._managedRenderables=[],this._managedHashes=[],this._managedArrays=[],this._renderer=t}init(t){t={...a2.defaultOptions,...t},this.maxUnusedTime=t.renderableGCMaxUnusedTime,this._frequency=t.renderableGCFrequency,this.enabled=t.renderableGCActive}get enabled(){return!!this._handler}set enabled(t){this.enabled!==t&&(t?(this._handler=this._renderer.scheduler.repeat(()=>this.run(),this._frequency,!1),this._hashHandler=this._renderer.scheduler.repeat(()=>{for(let e of this._managedHashes)e.context[e.hash]=s2(e.context[e.hash])},this._frequency),this._arrayHandler=this._renderer.scheduler.repeat(()=>{for(let e of this._managedArrays)n2(e.context[e.hash])},this._frequency)):(this._renderer.scheduler.cancel(this._handler),this._renderer.scheduler.cancel(this._hashHandler),this._renderer.scheduler.cancel(this._arrayHandler)))}addManagedHash(t,e){this._managedHashes.push({context:t,hash:e})}addManagedArray(t,e){this._managedArrays.push({context:t,hash:e})}prerender({container:t}){this._now=performance.now(),t.renderGroup.gcTick=Cw++,this._updateInstructionGCTick(t.renderGroup,t.renderGroup.gcTick)}addRenderable(t){this.enabled&&(t._lastUsed===-1&&(this._managedRenderables.push(t),t.once("destroyed",this._removeRenderable,this)),t._lastUsed=this._now)}run(){let t=this._now,e=this._managedRenderables,r=this._renderer.renderPipes,s=0;for(let n=0;n<e.length;n++){let o=e[n];if(o===null){s++;continue}let a=o.renderGroup??o.parentRenderGroup,l=a?.instructionSet?.gcTick??-1;if((a?.gcTick??0)===l&&(o._lastUsed=t),t-o._lastUsed>this.maxUnusedTime){if(!o.destroyed){let h=r;a&&(a.structureDidChange=!0),h[o.renderPipeId].destroyRenderable(o)}o._lastUsed=-1,s++,o.off("destroyed",this._removeRenderable,this)}else e[n-s]=o}e.length-=s}destroy(){this.enabled=!1,this._renderer=null,this._managedRenderables.length=0,this._managedHashes.length=0,this._managedArrays.length=0}_removeRenderable(t){let e=this._managedRenderables.indexOf(t);e>=0&&(t.off("destroyed",this._removeRenderable,this),this._managedRenderables[e]=null)}_updateInstructionGCTick(t,e){t.instructionSet.gcTick=e;for(let r of t.renderGroupChildren)this._updateInstructionGCTick(r,e)}};Rf.extension={type:[E.WebGLSystem,E.WebGPUSystem],name:"renderableGC",priority:0};Rf.defaultOptions={renderableGCActive:!0,renderableGCMaxUnusedTime:6e4,renderableGCFrequency:3e4};l2=Rf});var Bf,u2,d2=g(()=>{et();Bf=class h2{constructor(t){this._renderer=t,this.count=0,this.checkCount=0}init(t){t={...h2.defaultOptions,...t},this.checkCountMax=t.textureGCCheckCountMax,this.maxIdle=t.textureGCAMaxIdle??t.textureGCMaxIdle,this.active=t.textureGCActive}postrender(){this._renderer.renderingToScreen&&(this.count++,this.active&&(this.checkCount++,this.checkCount>this.checkCountMax&&(this.checkCount=0,this.run())))}run(){let t=this._renderer.texture.managedTextures;for(let e=0;e<t.length;e++){let r=t[e];r.autoGarbageCollect&&r.resource&&r._touched>-1&&this.count-r._touched>this.maxIdle&&(r._touched=-1,r.unload())}}destroy(){this._renderer=null}};Bf.extension={type:[E.WebGLSystem,E.WebGPUSystem],name:"textureGC"};Bf.defaultOptions={textureGCActive:!0,textureGCAMaxIdle:null,textureGCMaxIdle:3600,textureGCCheckCountMax:600};u2=Bf});var If,p2,m2=g(()=>{qe();et();rr();Le();pf();ff();If=class f2{get autoDensity(){return this.texture.source.autoDensity}set autoDensity(t){this.texture.source.autoDensity=t}get resolution(){return this.texture.source._resolution}set resolution(t){this.texture.source.resize(this.texture.source.width,this.texture.source.height,t)}init(t){t={...f2.defaultOptions,...t},t.view&&(Et(Nt,"ViewSystem.view has been renamed to ViewSystem.canvas"),t.canvas=t.view),this.screen=new Ht(0,0,t.width,t.height),this.canvas=t.canvas||qt.get().createCanvas(),this.antialias=!!t.antialias,this.texture=Sc(this.canvas,t),this.renderTarget=new aa({colorTextures:[this.texture],depth:!!t.depth,isRoot:!0}),this.texture.source.transparent=t.backgroundAlpha<1,this.resolution=t.resolution}resize(t,e,r){this.texture.source.resize(t,e,r),this.screen.width=this.texture.frame.width,this.screen.height=this.texture.frame.height}destroy(t=!1){(typeof t=="boolean"?t:t?.removeView)&&this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),this.texture.destroy()}};If.extension={type:[E.WebGLSystem,E.WebGPUSystem,E.CanvasSystem],name:"view",priority:0};If.defaultOptions={width:800,height:600,autoDensity:!1,antialias:!1};p2=If});var g2,x2,_2=g(()=>{I1();F1();H1();W1();Ub();Yb();Kb();qb();Zb();X1();Y1();K1();Z1();Q1();J1();i2();c2();d2();m2();g2=[V1,Sa,kn,p2,_a,u2,Ta,$1,$o,l2,wa],x2=[va,rf,ya,ga,qo,Qo,Zo,pa]});var Aw,kw,Rw,y2,b2,v2,Ma,T2=g(()=>{et();R1();B1();Vb();Db();_2();vi();tv();iv();cv();dv();fv();pv();mv();_v();Cv();Uv();e1();a1();d1();k1();Aw=[...g2,oa,uv,rv,sa,ta,ua,la,ea,ha,ca,ia,u1,na,ra],kw=[...x2],Rw=[Ko,fa,da],y2=[],b2=[],v2=[];Mt.handleByNamedList(E.WebGLSystem,y2);Mt.handleByNamedList(E.WebGLPipes,b2);Mt.handleByNamedList(E.WebGLPipesAdaptor,v2);Mt.add(...Aw,...kw,...Rw);Ma=class extends Gb{constructor(){let t={name:"webgl",type:ir.WEBGL,systems:y2,renderPipes:b2,renderPipeAdaptors:v2};super(t)}}});var ts=.008333333333333333,he=[];function Gn(i,t,e,r,s=0){he.push([i,t,e,r,s])}var es=[];function Yt(i,t,e,r,s,n=0){es.push([i,t,e,r,s,n]),he.push(Object.assign([i,t,e,r,propZ137(s)<=125?6:5,propZ137(s)],{spriteKey:s,spriteTurn:n}))}function ur(i,t,e,r){Gn(i,t,e,r,4)}const street141=globalThis.fieldScene172??globalThis.market141;const mapWidth187=street141?.width||1280,mapHeight187=street141?.height||896;const rig173=street141?.tractor,forestStream=street141?.streamed?street141:null;let truck173;
function nearForestBlocks(x,y,r=32){return forestStream?he.concat(forestStream.nearby(x-r,y-r,x+r,y+r)):he}
function forestRayBlocks(x,y,dx,dy,len){return forestStream?he.concat(forestStream.rayNearby(x,y,dx,dy,len)):he}
const sky175={day:false,rain:0}
const poses175={"poses":[{"idle":[[0,0,24,15],[32,0,24,15],[64,0,26,15],[64,0,26,15],[64,0,26,15],[64,0,26,15],[96,0,26,15],[0,0,24,15],[0,0,24,15],[0,0,24,15]],"walk":[[128,0,24,15],[128,0,24,15],[160,0,26,15],[192,0,24,16],[224,0,24,15],[160,0,26,15],[128,0,24,15],[128,0,24,15],[128,0,24,15],[256,0,26,15],[288,0,24,16],[320,0,24,15],[352,0,26,15],[128,0,24,15]],"run":[[384,0,26,15],[416,0,26,21],[448,0,26,26],[480,0,26,24],[0,40,26,23],[32,40,26,20],[64,40,26,15],[96,40,26,15],[128,40,26,21],[160,40,26,26],[192,40,26,24],[224,40,26,23],[256,40,26,20],[288,40,26,15]],"interact":[[320,40,24,15],[352,40,24,15],[384,40,21,17],[416,40,21,24],[448,40,21,30],[480,40,21,33],[0,80,21,34],[32,80,21,23],[352,40,24,15],[320,40,24,15]]},{"idle":[[64,80,24,10],[96,80,24,10],[128,80,26,10],[160,80,26,10],[160,80,26,10],[160,80,26,10],[192,80,26,10],[224,80,24,10],[224,80,24,10],[224,80,24,10]],"walk":[[256,80,24,12],[288,80,24,12],[320,80,26,13],[352,80,24,15],[384,80,23,14],[416,80,26,13],[448,80,26,12],[256,80,24,12],[480,80,24,12],[0,120,26,13],[32,120,24,15],[64,120,23,14],[96,120,26,13],[128,120,26,12]],"run":[[160,120,26,13],[192,120,26,21],[224,120,26,26],[256,120,26,24],[288,120,26,23],[320,120,26,20],[352,120,26,13],[384,120,26,13],[416,120,26,21],[448,120,26,26],[480,120,26,24],[0,160,26,23],[32,160,26,20],[64,160,26,13]],"interact":[[96,160,24,12],[320,80,26,13],[128,160,18,17],[160,160,19,24],[192,160,19,30],[224,160,19,33],[256,160,19,34],[288,160,19,23],[320,80,26,13],[96,160,24,12]]},{"idle":[[320,160,24,13],[352,160,24,13],[384,160,26,13],[384,160,26,13],[384,160,26,13],[384,160,26,13],[416,160,26,13],[448,160,24,13],[448,160,24,13],[448,160,24,13]],"walk":[[480,160,24,13],[0,200,24,13],[32,200,26,14],[64,200,24,15],[96,200,23,14],[128,200,26,13],[160,200,26,13],[480,160,24,13],[192,200,24,13],[224,200,26,14],[256,200,24,15],[288,200,23,14],[320,200,26,13],[352,200,26,13]],"run":[[384,200,26,14],[416,200,26,21],[448,200,26,26],[480,200,26,24],[0,240,26,23],[32,240,26,20],[64,240,26,14],[96,240,26,14],[128,240,26,21],[160,240,26,26],[192,240,26,24],[224,240,26,23],[256,240,26,20],[288,240,26,14]],"interact":[[0,200,24,13],[32,200,26,14],[320,240,18,17],[352,240,19,24],[384,240,19,30],[416,240,19,33],[448,240,19,34],[480,240,19,23],[32,200,26,14],[0,200,24,13]]},{"idle":[[0,280,24,11],[32,280,24,11],[64,280,26,11],[96,280,26,11],[128,280,26,11],[160,280,26,11],[192,280,26,11],[224,280,24,11],[224,280,24,11],[256,280,24,11]],"walk":[[288,280,24,13],[320,280,24,13],[352,280,26,13],[384,280,24,15],[416,280,23,14],[448,280,26,13],[480,280,26,13],[288,280,24,13],[320,280,24,13],[0,320,26,13],[32,320,24,15],[64,320,23,14],[96,320,26,13],[128,320,26,13]],"run":[[160,320,26,13],[192,320,26,21],[224,320,26,26],[256,320,26,24],[288,320,26,23],[320,320,26,20],[352,320,26,13],[384,320,26,13],[416,320,26,21],[448,320,26,26],[480,320,26,24],[0,360,26,23],[32,360,26,20],[64,360,26,13]],"interact":[[96,360,24,13],[128,360,26,13],[160,360,18,17],[192,360,18,24],[224,360,19,30],[256,360,19,33],[288,360,19,34],[320,360,19,23],[352,360,26,13],[96,360,24,13]]},{"idle":[[384,360,24,11],[416,360,24,11],[448,360,26,11],[448,360,26,11],[480,360,26,11],[0,400,26,11],[32,400,26,11],[64,400,24,11],[64,400,24,11],[96,400,24,11]],"walk":[[128,400,24,11],[160,400,24,11],[192,400,26,12],[224,400,24,15],[256,400,24,13],[288,400,26,12],[320,400,24,11],[320,400,24,11],[160,400,24,11],[352,400,26,13],[384,400,24,15],[416,400,24,13],[448,400,26,12],[320,400,24,11]],"run":[[480,400,26,12],[0,440,26,21],[32,440,26,26],[64,440,26,24],[96,440,26,24],[128,440,25,20],[160,440,26,12],[192,440,26,12],[224,440,26,19],[256,440,26,27],[288,440,26,25],[320,440,26,25],[352,440,25,20],[448,400,26,12]],"interact":[[384,440,24,11],[416,440,24,13],[448,440,20,17],[480,440,20,24],[0,480,20,30],[32,480,20,33],[64,480,20,34],[96,480,20,23],[128,480,24,13],[160,480,24,11]]}],"src":"data:image/png;base64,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"},art175=new Image()
art175.src=poses175.src
const roofs175=street141?.roofs?street141.roofs:street141?.tractor?[[192,312,800,488],[448,80,544,232]]:street141?[[48,56,256,272],[352,56,704,272],[482,572,414,266]]:[[256,48,720,280],[340,556,561,270]]
// Standing water in the yard's low spots. Coordinates stay fixed for every client.
const yardPools175=forestStream?[]:[
 [1106,706,42,13],[1052,652,34,10],[1165,633,58,17],[1286,675,49,15],
 [1414,606,62,19],[1541,686,52,13],[1700,515,56,18],[1890,605,48,17],
 [1070,444,39,12],[1218,463,57,16],[1440,297,39,14],[545,828,37,10],
 [148,423,29,10],[400,1186,56,18],[721,1311,44,13],[1448,1104,53,18]
]
const poolShapes175=new Map()
function poolShapesFor175(rain=0){
 if(poolShapes175.has(rain))return poolShapes175.get(rain)
 const size=.68+.2*rain
 const shapes=yardPools175.map(([x,y,width,height])=>{
  const w=width*size,h=height*size,path=new Path2D()
  for(let i=0;i<20;i++){
   const a=i*Math.PI/10,edge=.92+.09*Math.sin(i*2.3+x)+.07*Math.cos(i*1.8+y)
   const px=x+Math.round(Math.cos(a)*w*edge),py=y+Math.round(Math.sin(a)*h*edge)
   if(i===0)path.moveTo(px,py);else path.lineTo(px,py)
  }
  path.closePath();return {x,y,w,h,path}
 })
 poolShapes175.set(rain,shapes);return shapes
}
function yardWater175(ctx,truck,grid){
 if(street141?.roofs||!truck||!rig173)return
 const beams=rig173.beams(truck)
 ctx.save()
 for(const {x,y,w,h,path} of poolShapesFor175(grid.rain)){
  const lights=[]
  for(const beam of beams){
   const dx=x-beam.x,dy=y-beam.y,d=Math.hypot(dx,dy)
   if(d>Hr.reach+w)continue
   const cos=Math.cos(beam.a),sin=Math.sin(beam.a)
   const along=dx*cos+dy*sin,across=Math.abs(dy*cos-dx*sin)
   if(along< -w||across>Math.max(0,along)*.38+w)continue
   lights.push({beam,cos,sin})
  }
  ctx.save();ctx.clip(path);ctx.translate(x,y)
  ctx.fillStyle=grid.day?'#40505760':'#24384385';ctx.fillRect(-w,-h,2*w,2*h)
  // Thin horizontal facets sample the beam at the water surface. Test the
  // strongest contributing emitter first and fall back if terrain blocks it.
  for(let row=-5;row<=5;row++){
   const py=Math.round(row*h/6),noise=Math.sin(x+row*18.73)
   for(let column=-2;column<=2;column++){
    const px=Math.round((column*.36+noise*.13)*w),gx=x+px,gy=y+py
    const candidates=[]
    for(const {beam,cos,sin} of lights){
     const dx=gx-beam.x,dy=gy-beam.y,along=dx*cos+dy*sin
     if(along<=0||along>=Hr.reach)continue
     const core=1-Math.abs(dy*cos-dx*sin)/(4+along*.36)
     if(core>0)candidates.push({beam,power:core*(1-along/Hr.reach)})
    }
    candidates.sort((a,b)=>b.power-a.power)
    const lit=candidates.find(({beam})=>visible137(beam,{x:gx,y:gy},95,2))
    const length=Math.round(w*(.12+.07*(1+Math.sin(column*7+row*3+y))))
    ctx.fillStyle=lit?'rgba(255,225,159,'+Math.min(.93,.08+lit.power*1.3)+')':grid.day?'#b1c4c02c':'#8aa6ae15'
    ctx.fillRect(px-length/2,py,length,lit&&lit.power>.45?2:1)
   }
  }
  ctx.restore()
 }
 ctx.restore()
}
function weather175(ctx,time,grid,truck,bounds){
 if(truck?.airMode==='toxic'){ctx.save();ctx.fillStyle='#afbf4720';ctx.fillRect(0,0,mapWidth187,mapHeight187);ctx.restore()}
 if(!grid.rain)return
 ctx.save()
 ctx.beginPath();ctx.rect(0,0,mapWidth187,mapHeight187)
 for(const [x,y,w,h] of roofs175)ctx.rect(x,y,w,h)
 ctx.clip('evenodd')
 ctx.fillStyle=grid.day?'#344a6726':'#22344f20'
 ctx.fillRect(0,0,mapWidth187,mapHeight187)
 const hard=grid.rain===2
 // Stable world cells keep drops and impacts attached to the yard while panning.
 const cell=hard?32:49,period=hard?540:730
 const [left,top,right,bottom]=bounds||[0,0,mapWidth187,mapHeight187]
 for(let row=Math.max(0,Math.floor(top/cell));row*cell<Math.min(bottom+80,mapHeight187);row++)for(let col=Math.max(0,Math.floor((left-16)/cell));col*cell<Math.min(right+cell,mapWidth187);col++){
  const seed=(Math.imul(col+1,73856093)^Math.imul(row+1,19349663))>>>0
  const tick=time/period+(seed%1013)/1013,cycle=Math.floor(tick),phase=tick-cycle
  let hash=Math.imul(seed^cycle,1597334677)>>>0
  hash=Math.imul(hash^(hash>>>16),2246822519)>>>0
  const x=col*cell+(hash&255)*cell/256,y=row*cell+((hash>>>8)&255)*cell/256
  if(truck&&rig173.inside(truck,{x,y},0))continue
  let light=grid.day ? .58 : .06
  for(const [lx,ly,reach] of Wr){
   const dx=x-lx,dy=y-ly
   if(Math.abs(dx)<reach&&Math.abs(dy)<reach)light=Math.max(light,1-(dx*dx+dy*dy)/(reach*reach))
  }
  ctx.fillStyle=grid.day?'#c2ced1':'#ced9d5'
  if(phase<.68){
   const depth=(hash>>>24)/255,fall=(.68-phase)*(45+depth*32)
   ctx.globalAlpha=(.09+light*.42)*(.48+depth*.52)
   const sx=Math.round(x+fall*.18),sy=Math.round(y-fall)
   ctx.fillRect(sx,sy,1,2+Math.floor(depth*3))
   if(depth>.63)ctx.fillRect(sx-1,sy+4,1,2)
  }else if(phase<.94){
   const progress=(phase-.68)/.26,radius=1+Math.floor(progress*(hard?4:3))
   ctx.globalAlpha=(1-progress)*(.14+light*.48)
   ctx.fillRect(Math.round(x)-radius,Math.round(y),2,1)
   ctx.fillRect(Math.round(x)+radius,Math.round(y),1,1)
   if(radius>2)ctx.fillRect(Math.round(x)-1,Math.round(y)+1,2,1)
  }
 }
 ctx.restore()
}
function label175(m,q){
 const near=(p,r)=>Math.hypot(q.x-p.x,q.y-p.y)<=r
 const over=([x,y,w,h])=>q.x>=x&&q.y>=y&&q.x<x+w&&q.y<y+h
 const truck=m.tractor
 const actor=m.desk.units.find(t=>near(t,13))
 if(actor)return actor.name||m.calls[actor.id]
 if(truck){
  if(truck.loose.some(t=>t.by==null&&near(t,12)))return 'Loose tyre'
  if(near(rig173.pump,18))return 'Diesel hose'
  const at=(x,y,r)=>near(rig173.point(truck,x,y),r)
  const wheel=rig173.wheels.findIndex(([x,y])=>at(x,y,12))
  if(wheel>=0)return ['Front','Drive','Rear'][wheel>>1]+(wheel%2?' right':' left')+' tyre'
  if(at(-3,32,10))return 'Fuel filler'
  if(at(-38,0,17))return 'Fifth wheel'
  for(const side of [-1,1]){
   if(at(60,22*side,8))return 'Headlight'
   if(at(21,32*side,12))return side<0?'Driver door':'Passenger door'
   if(at(19,14*side,13))return side<0?'Driver seat':'Passenger seat'
  }
  if(rig173.inside(truck,q,0)){
   const x=((q.x-truck.x)*Math.cos(truck.a)+(q.y-truck.y)*Math.sin(truck.a))/rig173.scale
   return x>43?(truck.hood?'Engine':'Engine hood'):x>31?'Windscreen':'Tractor'
  }
 }
 const panel=is.find(t=>near(t,10))
 if(panel)return panel.label
 if(Qr.some(([x,y])=>near({x,y},10)))return 'Light'
 const custom=m.layout.find(t=>over([t.x,t.y,...zr[t.type]]))
 if(custom)return custom.type
 const item=m.desk.items?.find(t=>over(t))
 if(item)return item[4]
 const prop=es.find(over)
 if(prop&&/^site_basin_site/.test(prop[4]))return 'Basin'
 if(prop)return prop[4].replace(/_site\d+$/,'').replace(/^(kit_|bm_)/,'').replace(/(_\d+)+$/,'').replaceAll('_',' ').replace(/^./,s=>s.toUpperCase())
 return ''
}

if(street141)street141.build(ur,Yt);else{ur(256,48,720,16);ur(256,64,16,125);ur(256,246,16,82);ur(272,312,280,16);ur(676,312,156,16);ur(888,312,88,16);ur(960,64,16,248);ur(720,64,16,115);ur(720,232,16,80);for(let i=0;i<4;i++)Yt(290+i*102,69,93,43,"warehouse_shelves_"+(3+i)),Yt(300+i*93,164,42,87,"warehouse_shelves_"+(10+i),1);Yt(276,278,71,31,"generator_medium_1");Yt(454,274,64,33,"shelves_2_2");Yt(682,271,34,34,"pallet_5");Yt(535,385,60,22,"locker_series");Yt(688,468,35,28,"field_crate");Yt(387,259,35,28,"field_crate");Yt(756,67,96,25,"locker_series");Yt(870,68,86,25,"locker_series");for(let i of[759,864])Yt(i,143,79,40,"table_office_1"),Yt(i+28,188,25,23,"office_chair_1");Yt(744,276,73,30,"shelves_2_2");Yt(920,253,36,53,"toolbox_1");Yt(650,388,68,18,"sandbags_3_6");Yt(457,494,68,18,"sandbags_3_6");Yt(960,388,68,18,"sandbags_3_6");Yt(362,335,68,21,"sandbags_3_6");Yt(725,334,55,37,"trash_can_10");Yt(783,345,21,18,"trash_bag_2");Yt(525,341,20,20,"barrel_top_1");Yt(503,354,20,20,"barrel_top_2");ur(340,572,16,254);ur(356,810,545,16);ur(340,556,168,16);ur(621,556,280,16);ur(885,572,16,82);ur(885,730,16,80);Yt(359,576,115,49,"generator_1");Yt(636,576,100,43,"warehouse_shelves_8");Yt(744,576,101,43,"warehouse_shelves_15");Yt(392,680,65,121,"car_1");Yt(519,685,65,121,"car_1",2);Yt(678,687,60,114,"forklift_1_body");Yt(780,764,94,42,"warehouse_shelves_11");Yt(475,748,27,26,"toolbox_1");Yt(372,519,34,34,"pallet_3");Yt(408,519,34,34,"pallet_9");Yt(665,495,155,56,"truck_cab_trailer1",1);for(let i=0;i<3;i++)Yt(844+i*22,531,20,20,"barrel_top_1");Yt(1132,25,92,370,"train_car_1");Yt(1132,500,92,370,"train_car_1",2);for(let i=0;i<3;i++)Gn(948,532+i*97,143,64,i);Yt(1e3,217,51,97,"forklift_1_body");Yt(1038,345,36,52,"dumpster_opened");for(let i=0;i<2;i++)Gn(65,84+i*102,145,64,2-i);Gn(180,532,64,156,0);Yt(243,330,38,49,"dumpster_opened");for(let[i,t]of[[75,326],[72,577],[101,741],[216,777],[72,815],[295,725]])Yt(i-30,t-30,60,60,"tree_3_1");}function Ba(){return{x:640,y:448,vx:0,vy:0,distance:0}}function Kf(i,t,e,r){let s=Math.hypot(t,e)||1,n=t/s*r-i.vx,o=e/s*r-i.vy,a=Math.min(1,(t||e?950:1450)*ts/(Math.hypot(n,o)||1));i.vx+=n*a,i.vy+=o*a;let l=i.x,h=i.y,c=9;for(let u of["x","y"]){let d=u==="x"?"vx":"vy";i[u]+=i[d]*ts,(i[u]<24||i[u]>(u==="x"?mapWidth187:mapHeight187)-24||truck173&&(rig173.inside(truck173,i)||truck173.line===i.id&&Math.hypot(i.x-886,i.y-738)>570||truck173.hose===i.id&&Math.hypot(i.x-(rig173.pump?.x??560),i.y-(rig173.pump?.y??752))>420)||nearForestBlocks(i.x,i.y).some(b=>obstructs137(b,i.x,i.y,eye137(i))))&&(i[u]=u==="x"?l:h,i[d]=0)}return Math.hypot(i.x-l,i.y-h)}// Vertical units are independent of map pixels. Layout blocks store height and bottom Z.
function propZ137(name){
 if(name.startsWith('site_window_site'))return 88
 if(name.includes('_site')&&/^(site_basin|kit_(double|single|toilet|radio|heat|aid|kitchen|drum|boiler|gas|gen)|chair_|table_round|basket_|plant_|tire_|pallet_jack_|toolbox_|cash_desk)/.test(name))return 95
 name=name.replace(/_site\d+$/,'')
 if(/^bush_/.test(name))return 62
 if(/^car_junk_/.test(name))return 140
 if(/^(box_wood_|storeshelf_metal_old_|park_bench_|street_water_container_)/.test(name))return name.startsWith('park_bench_')?60:105
 if(/^bm_(tree|pine)$/.test(name))return 300
 if(/^bm_(van|sedan|rust|green|taxi)$/.test(name))return name==='bm_van'?210:140
 if(/^bm_(split|seat)$/.test(name))return 60
 if(name.startsWith("bm_"))return name==="bm_bench"?60:name==="bm_cold"?235:110;
 const exact={office_chair_1:80.25,table_office_1:80.3,trash_can_10:160,trash_bag_2:17,toolbox_1:90.3,locker_series:260.35,car_1:140,forklift_1_body:150,train_car_1:400,tree_3_1:300,dumpster_opened:160.3,pallet_3:10,pallet_5:10,pallet_9:50,shelves_2_2:260,field_crate:95,generator_1:250.4,generator_medium_1:250,truck_cab_trailer1:250};
 if(name.startsWith('warehouse_shelves_'))return +name.split('_').pop()<=10?260.4:260;
 if(name.startsWith('barrel_top_'))return 110.35;
 if(name.startsWith('sandbags_'))return 120;
 return exact[name]??250;
}
function dim137(v,f,min=1){return Number.isFinite(v)?Math.min(500,Math.max(min,Math.round(v*10)/10)):f}
function top137(b){return (b[6]||0)+(b[5]??(b[4]===6?120:300))}
function rise137(p){return p.action?.name==='vault'?(p.action.rise||0)*Math.sin(Math.PI*p.action.progress):0}
function eye137(p){return rise137(p)+(p.prone||p.dead||p.ko||p.health===0?40:p.crouch?112:190)}
function gun137(p){return rise137(p)+(p.prone?40:p.crouch?96:160)}
function vaultable137(b){return !b.regionWater&&!b[6]&&top137(b)<=125&&Math.min(b[2],b[3])<=44}
// Only visual rays use sprite coverage. Movement and combat stay server-authoritative.
const lightMasks137=new WeakMap()
function lightMask137(b){
 const image=re[b.spriteKey]
 if(!image)return null
 let mask=lightMasks137.get(b)
 if(mask?.image===image)return mask
 const w=Math.ceil(b[2]),h=Math.ceil(b[3]),turn=b.spriteTurn||0
 if(!w||!h)return null
 const canvas=oe(w,h,(_,ctx)=>{
  ctx.imageSmoothingEnabled=false
  ctx.translate(w/2,h/2);ctx.rotate(turn*Math.PI/2)
  const dw=turn%2?h:w,dh=turn%2?w:h
  ctx.drawImage(image,-dw/2,-dh/2,dw,dh)
 })
 mask={image,w,h,data:canvas.getContext('2d').getImageData(0,0,w,h).data}
 lightMasks137.set(b,mask)
 return mask
}
function trace137(x,y,a,max=300,z=false,to=z,fan=null,index=0,obstacles=he){
 if(typeof z==='boolean'){z=z?160:0;to=z}
 const dx=Math.cos(a)||1e-10,dy=Math.sin(a)||1e-10,slope=(to-z)/Math.max(.001,max)
 let end=Math.min(max,((dx>0?mapWidth187-14:14)-x)/dx,((dy>0?mapHeight187-14:14)-y)/dy),face=0
 if(obstacles===he&&forestStream)obstacles=forestRayBlocks(x,y,dx,dy,Math.max(0,end))
 for(let i=0;i<obstacles.length;i++){
  const b=obstacles[i],x1=(b[0]-x)/dx,x2=x1+b[2]/dx,y1=(b[1]-y)/dy,y2=y1+b[3]/dy
  let lo=Math.max(Math.min(x1,x2),Math.min(y1,y2)),hi=Math.min(Math.max(x1,x2),Math.max(y1,y2))
  if(hi<lo||hi<=0||lo>end)continue
  if(fan&&b.spriteKey){
   // Do not let the canopy containing the emitter cast a shadow in every direction.
   if(lo<0&&/^tree_.*_site\d+$/.test(b.spriteKey))continue
   const mask=lightMask137(b)
   if(mask){
    let first=-1,last=-1
    const endSample=Math.min(hi,max)
    for(let d=Math.max(0,lo)+.25;d<=endSample;d+=.8){
     const u=Math.floor(x+dx*d-b[0]),v=Math.floor(y+dy*d-b[1])
     if(u<0||v<0||u>=mask.w||v>=mask.h||mask.data[4*(v*mask.w+u)+3]<100)continue
     if(first<0)first=d
     last=d
    }
    if(first<0)continue
    lo=first;hi=Math.min(hi,last+.8)
   }
  }
  const top=top137(b),base=b[6]||0
  if(fan&&z>top&&lo>=0){
    const start=Math.max(hi,lo*z/(z-base)),stop=Math.min(max,hi*z/(z-top))
    if(stop>start+0.2)(fan.shadows[index]??=[]).push(start,stop)
  }
  if(slope===0){if(z>top||z<base)continue}
  else{
    const a1=(base-z)/slope,a2=(top-z)/slope
    lo=Math.max(lo,Math.min(a1,a2));hi=Math.min(hi,Math.max(a1,a2))
  }
  if(lo>=0&&lo<=hi&&lo<end){end=lo;face=Math.min(max,hi,lo+(b[4]===4?24:160))}
 }
 if(fan)fan.ends[index]=face
 return end
}
function visible137(p,t,z=eye137(p),to=eye137(t)){
 const dx=t.x-p.x,dy=t.y-p.y,d=Math.hypot(dx,dy)
 return trace137(p.x,p.y,Math.atan2(dy,dx),d,z,to)>=d-.001
}
function shot137(p,a,range,units,spread=0){
 const ca=Math.cos(a),sa=Math.sin(a),start=gun137(p)
 let target=null,d=range
 for(const t of units){
  if(t.id===p.id||t.hp===0||t.health===0||t.ko||t.dead||(t.deck===3)!==(p.deck===3))continue
  const x=t.x-p.x,y=t.y-p.y,r=x*ca+y*sa
  if(r>0&&r<d&&Math.abs(x*sa-y*ca)<(t.type==="Ravager"?17:11)+r*spread&&visible137(p,t)){
   d=r;target=t
  }
 }
 const goal=target?Math.min(eye137(target)-3,gun137(target)):start
 const len=trace137(p.x,p.y,a,d,start,goal)
 return {len,target:len<d-.001?null:target}
}
function obstructs137(b,x,y,z){
 if(b.spriteKey&&/^tree_.*_site\d+$/.test(b.spriteKey))return Math.hypot(x-b[0]-b[2]/2,y-b[1]-b[3]/2)<16
 if(b.spriteKey&&/^bush_.*_site\d+$/.test(b.spriteKey))return false
 return (b[6]||0)<=z&&x>b[0]-9&&x<b[0]+b[2]+9&&y>b[1]-9&&y<b[1]+b[3]+9
}
function canPose137(p,cmd){
 const z=cmd==='prone'&&!p.prone?40:cmd==='crouch'&&(!p.crouch||p.prone)?112:190
 return !nearForestBlocks(p.x,p.y).some(b=>b[6]>0&&obstructs137(b,p.x,p.y,z))
}
function ke(...args){return trace137(...args)}
var Wr=street141?street141.lights.slice():[[534,302,168,0],[692,301,161,1],[812,303,125,0],[901,137,106,1],[782,132,99,1],[461,71,183,1],[282,256,130,0],[684,73,154,0],[502,543,163,1],[632,542,140,0],[801,802,184,0],[402,801,174,1],[568,650,136,1],[180,393,165,1],[217,525,164,0],[1e3,383,157,0],[1050,523,188,1],[1051,164,153,1],[1024,811,174,0],[112,78,156,0],[251,768,150,1],[616,374,156,1],[920,459,134,1],[1163,401,186,0],[1140,737,146,0],[974,629,123,0],[108,580,121,1]],Hr={near:14,awareness:56,dark:65,far:315,nv:390,angle:1.19,beam:.36,reach:300,lit:.34};function Ra(i,t,e,r=!1){let s=e.x-i,n=e.y-t,o=Math.hypot(s,n);return ke(i,t,Math.atan2(n,s),o,r)>=o-.001}function Fe(i,t,e,r=[]){if(i===t)return!0;if((i.deck===1)!==(t.deck===1)||(i.deck===3)!==(t.deck===3))return!1;let s=t.x-i.x,n=t.y-i.y,o=Math.hypot(s,n);if(o>(i.nv?Hr.nv:Hr.far)||!visible137(i,t)||Kc(i,t,r))return!1;if(o<=Hr.near||!i.npc&&i.health>0&&t.health>0&&o<=Hr.awareness)return!0;if(s*Math.cos(i.a)+n*Math.sin(i.a)<o*Math.cos(Hr.angle))return!1;if(o<=Hr.dark||i.nv||t.light)return!0;for(let a of r)if(a.slot===3&&Math.hypot(t.x-a.x,t.y-a.y)<108&&visible137(a,t,12))return!0;if(truck173&&rig173.beams(truck173).some(q=>Math.hypot(t.x-q.x,t.y-q.y)<Hr.reach&&Math.cos(Math.atan2(t.y-q.y,t.x-q.x)-q.a)>Math.cos(Hr.beam)&&visible137(q,t,gun137(q))))return true;if(N2(t)>.14+.28*o/Hr.far)return!0;for(let a of e){if(!a.light||a!==i&&!Fe(i,a,[],r))continue;let l=t.x-a.x,h=t.y-a.y,c=Math.hypot(l,h);if(c<=Hr.reach&&l*Math.cos(a.a)+h*Math.sin(a.a)>=Math.cos(Hr.beam)*c&&visible137(a,t,gun137(a)))return!0}return!1}function Dn(i){if(i.prone||i.action||i.drag||i.carrying>=0)return;let t=Math.cos(i.a),e=Math.sin(i.a);for(let block of he){if(!vaultable137(block))continue;let [r,s,n,o]=block;let l=n>o||n===o&&Math.abs(e)>Math.abs(t),h=l?e:t;if(Math.abs(h)<.58)continue;let c=Math.sign(h),u=l?i.x-r:i.y-s,d=c*((l?s-i.y:r-i.x)+(c<0?l?o:n:0));if(u<1||u>(l?n:o)-1||d<8.99||d>34)continue;let f=d+(l?o:n)+13,p=l?0:f*c,x=l?f*c:0;if(i.x+p>=24&&i.x+p<=mapWidth187-24&&i.y+x>=24&&i.y+x<=mapHeight187-24&&he.every(([_,v,M,P])=>r===_&&s===v&&M===n&&o===P||Math.max(i.x,i.x+p)<=_-9||Math.min(i.x,i.x+p)>=_+M+9||Math.max(i.y,i.y+x)<=v-9||Math.min(i.y,i.y+x)>=v+P+9))return{rise:top137(block),obstacle:{x:r,y:s,w:n,h:o},x:i.x,y:i.y,dx:p,dy:x,length:f,angle:Math.atan2(x,p)}}}var jt=[{name:"AK",cap:30,reserve:90,range:300,delay:155,damage:2},{name:"Mk 23",cap:12,reserve:36,range:208,delay:215,damage:1},{name:"870",cap:6,reserve:18,range:175,delay:685,damage:3},{name:"Flare",cap:3,reserve:0,range:240,delay:480,damage:0},{name:"Smoke",cap:2,reserve:0,range:220,delay:480,damage:0},{name:"P89",cap:15,reserve:45,range:220,delay:175,damage:1},{name:"SW457",cap:7,reserve:28,range:180,delay:260,damage:2},{name:"MP5",cap:30,reserve:90,range:255,delay:90,damage:1},{name:"Uzi",cap:20,reserve:80,range:192,delay:75,damage:1},{name:"M4",cap:30,reserve:90,range:312,delay:105,damage:2},{name:"Sawed",cap:2,reserve:16,range:117,delay:240,damage:4},{name:"Auto-5",cap:5,reserve:25,range:182,delay:340,damage:3},{name:"M4S90",cap:7,reserve:28,range:190,delay:295,damage:3}],Je=i=>i===3||i===4,Is=i=>i===2||i>=10;function Un(i,t,e,r){return Math.max(0,Math.min(r,ke(i.x,i.y,e,jt[t].range+6,gun137(i))-6))}function Kc(i,t,e){let r=t.x-i.x,s=t.y-i.y,n=r*r+s*s;return n<576?!1:e.some(o=>{if(o.slot!==4)return!1;let a=Math.max(0,Math.min(1,((o.x-i.x)*r+(o.y-i.y)*s)/n));return(i.x+a*r-o.x)**2+(i.y+a*s-o.y)**2<48**2})}var Pr=street141?.doors??[{name:street141?"Co-op shutter":"Freight shutter",x:552,y:314,w:124,h:12},{lock:true,swing:{x:882,y:264,w:6,h:56},name:street141?"Pharmacy door":"Dispatch door",x:832,y:314,w:56,h:12}];
// Scenes may have zero, one or many doors. Use the same indexed geometry as the field server.
const clientDoorShapes=Pr.map(g=>({closed:[g.x,g.y,g.w,g.h,4],open:g.swing&&[g.swing.x,g.swing.y,g.swing.w,g.swing.h,4]}));
function rs(mask){
 clientDoorShapes.forEach((pair,i)=>{
  const active=mask&(1<<i)?pair.open:pair.closed
  for(const shape of [pair.closed,pair.open]){
   if(!shape)continue
   const index=he.indexOf(shape)
   if(shape===active){if(index<0)he.push(shape)}
   else if(index>=0)he.splice(index,1)
  }
 })
}function $c(i,t){return Math.hypot(Math.max(0,i.x-t.x,t.x-i.x-i.w),Math.max(0,i.y-t.y,t.y-i.y-i.h))}function Cr(i){return Pr.findIndex(t=>{
 if(t.h>t.w){
  if($c(t,i)>20||i.y<t.y||i.y>t.y+t.h)return false
  const dx=i.x<t.x?t.x-i.x:i.x-t.x-t.w
  return dx<=0||ke(i.x,i.y,i.x<t.x?0:Math.PI,dx)>=dx-.01
 }
 if($c(t,i)>20||i.x<t.x||i.x>t.x+t.w)return!1;let e=i.y<t.y?t.y-i.y:i.y-t.y-t.h;return e<=0||ke(i.x,i.y,i.y<t.y?Math.PI/2:-Math.PI/2,e)>=e-.01})}function Zf(mask,p,people,expected){const i=Cr(p);if(i<0||p.action||mask!==expected)return mask;const area=mask&(1<<i)?Pr[i]:Pr[i]?.swing;if(area&&people.some(n=>n.hp!==0&&$c(area,n)<15))return mask;return mask^(1<<i)}function qc(i,t){let e=Math.max(0,Math.min(1,(i/(t*1.22)-.01)/.99));return 1-e*e*(3-2*e)}function N2(i){if(sky175.day)return 1;let t=0;for(let[e,r,s]of Wr){let n=qc(Math.hypot(i.x-e,i.y-r),s);n>0&&visible137({x:e,y:r},i,235)&&(t+=n)}return Math.min(1,t)}function Di(i,t){let e=Math.cos(t),r=Math.sin(t),s=28;for(let n of[-8,0,8]){let o=ke(i.x-n*r,i.y+n*e,t,40);s=Math.min(s,o-10)}for(;s>=18;s-=1){let n=i.x+e*s,o=i.y+r*s;if(!he.some(([a,l,h,c])=>n>a-9&&n<a+h+9&&o>l-9&&o<l+c+9))return s}return 0}var Zr=es.flatMap(([i,t,e,r,s])=>{let n=/^barrel_top/.test(s)?"metal":/^sandbags/.test(s)?"sand":/^(site_window_site|field_crate|pallet_|table_office|office_chair)/.test(s)?"wood":"";if(!n)return[];let o=he.find(a=>a[0]===i&&a[1]===t&&a[2]===e&&a[3]===r);return[{x:i,y:t,w:e,h:r,key:s,material:n,block:o,max:n==="sand"?10:n==="metal"?6:4}]});function Fs(i){Zr.forEach(({block:t},e)=>{let r=he.indexOf(t);i[e]===0&&r>=0&&he.splice(r,1),i[e]!==0&&r<0&&he.push(t)})}function Zc(i,t){return Zr.some(e=>e.x===i&&e.y===t&&!he.includes(e.block))}function Qc(i){return clientDoorShapes.some(pair=>i===pair.closed||!!pair.open&&i===pair.open)}var is=street141?street141.panels:[{x:600,y:444,label:"Main DB",bit:16},{x:567,y:291,label:"Receiving",bit:1},{x:907,y:346,label:"Dispatch",bit:2},{x:525,y:586,label:"Workshop",bit:4},{x:667,y:356,label:"Yard",bit:8}],Qr=Wr.slice(),H2=i=>Qr[i]?.[4]??(i===2||i===3||i===4?1:i<8?0:i<=12?2:3);function W2(i,t){return!(i.off&(16|1<<H2(t)))&&!(i.broken&1<<t)}var Ia=0,Jc=0;function Ui(i){Ia=i.off,Jc=i.broken,Wr.splice(0,Wr.length,...Qr.filter((t,e)=>W2(i,e)))}function Gs(i){return is.findIndex(t=>{let e=Math.hypot(t.x-i.x,t.y-i.y);return e<=20&&ke(i.x,i.y,Math.atan2(t.y-i.y,t.x-i.x),e)>=e-.01})}function Fa(i,t,e,r,s){if(!Number.isFinite(e)||e<0)return-1;let n=i.x+Math.cos(t)*e,o=i.y+Math.sin(t)*e;return Qr.findIndex(([a,l],h)=>{let c=Math.hypot(a-i.x,l-i.y);return!(s&1<<h)&&Math.hypot(n-a,o-l)<=11&&c<=r+.1&&ke(i.x,i.y,Math.atan2(l-i.y,a-i.x),c,gun137(i))>=c-.01})}var zr={wall:[84,12,4],partition:[12,84,4],container:[102,43,1],sandbags:[56,16,6],mud:[96,64,-1],brush:[65,48,-1]},Jr=[],Yc=[];function Oi(i){for(let t of Yc){let e=he.indexOf(t);e>=0&&he.splice(e,1)}Yc=[],Jr=i;for(let{x:t,y:e,type:r,height:hh,base:zz}of i){let[s,n,o]=zr[r];if(o>=0){let a=[t,e,s,n,o,dim137(hh,o===6?120:300),dim137(zz,0,0)];he.push(a),Yc.push(a)}}}function th(i,t){return Jr.find(e=>{let[r,s,n]=zr[e.type];return n<0&&i>=e.x&&t>=e.y&&i<=e.x+r&&t<=e.y+s})?.type}var z2=window.pack127.frames,V2=window.pack127.iris,re={};async function Qf(){re.field_crate=oe(35,28,(i,t)=>{i(0,0,35,28,"#201a15");for(let e=0;e<5;e++)i(1,1+e*5,33,5,e%2?"#80553a":"#966940"),i(1,1+e*5,33,1,"#be9059"),i(1,5+e*5,33,1,"#523622");for(let e of[3,28]){i(e,0,5,28,"#302f27"),i(e,0,3,27,"#767450");for(let r of[2,24])i(e+1,r,1,1,"#ddd3a2")}i(12,8,11,10,"#d8bc7a"),i(16,9,3,8,"#87462f"),i(13,12,9,2,"#87462f"),i(14,24,7,4,"#43372c")}),await Promise.all(Object.entries({...z2,...V2}).map(async([i,t])=>{let e=new Image;e.src="data:image/png;base64,"+t,await e.decode(),re[i.toLowerCase()]=re[i]=oe(e.width,e.height,(r,s)=>s.drawImage(e,0,0))}));street141?.furniture?.(oe,re);if(rig173)rig173.frames=re}function oe(i,t,e){let r=document.createElement("canvas");r.width=i,r.height=t;let s=r.getContext("2d");return e((o,a,l,h,c)=>{s.fillStyle=c,s.fillRect(Math.round(o),Math.round(a),l,h)},s),r}const propMasks=new WeakMap()
// Small shared pixel silhouettes. Director and field views use the same centred coordinates.
const groundFrames=new Map()
function groundFrame(key){
 if(groundFrames.has(key))return groundFrames.get(key)
 const image=oe(16,14,(r,c)=>{
  const ink='#14181a',steel='#88989b',brass='#d4a958',bone='#e6ddbc',red='#be5140',olive='#80804c'
  const box=(x,y,w,h,color)=>{r(x-1,y-1,w+2,h+2,ink);r(x,y,w,h,color);r(x,y,w,1,'#ffffff55')}
  r(2,10,12,3,'#09090877')
  if(key==='cell'){
   for(const [x,y] of [[3,3],[9,2]]){box(x,y,4,9,'#364145');r(x+1,y-1,2,1,bone);r(x,y,4,3,'#e69936');r(x,y+4,1,4,steel);r(x+2,y+5,1,3,bone);r(x+1,y+6,3,1,bone)}
  }else if(key==='med'||key==='medbag'||key==='remedy'){
   box(5,2,6,3,steel);box(2,4,12,8,red);r(7,5,2,6,bone);r(5,7,6,2,bone)
  }else if(key==='parts'){
   box(2,5,12,7,'#537582');r(2,8,12,1,ink);r(7,7,2,3,brass)
   r(4,2,8,2,steel);r(10,1,3,1,bone);r(10,4,3,1,bone)
  }else if(['pistol','shell','ak'].includes(key)){
   const h=key==='ak'?10:key==='shell'?8:6,w=key==='shell'?4:3
   for(let x=2;x+w<=15;x+=w+1){box(x,12-h,w,h,key==='shell'?red:brass);r(x,10,w,2,brass);r(x,12-h,w,2,key==='ak'?'#985137':bone)}
  }else if(key==='flare'){
   c.translate(8,7);c.rotate(.55);box(-2,-6,4,12,red);r(-2,-4,4,2,bone);r(-2,3,4,3,steel)
  }else if(key==='smoke'){
   box(5,1,6,4,steel);box(4,4,8,8,olive);r(4,6,8,2,bone)
  }else if(key==='food'||key==='fresh'||key==='spoiled'){
   box(3,2,10,10,key==='spoiled'?'#874733':olive);r(3,10,10,2,steel);r(5,5,6,4,bone);r(6,6,4,1,olive)
  }else if(key.startsWith('gun')){
   box(2,5,9,3,steel);r(11,5,5,2,ink);r(4,8,3,4,'#915335');r(8,8,2,3,ink)
  }else if(key==='helmet'){
   box(4,3,8,7,olive);r(2,7,12,4,olive);r(1,10,14,2,ink)
  }else if(key==='intel'){
   box(4,2,9,10,bone);for(let y=4;y<10;y+=2)r(5,y,6,1,steel)
  }else{
   box(3,3,10,9,'#6a7669');r(6,3,4,3,ink);r(4,8,8,2,brass)
  }
 })
 groundFrames.set(key,image)
 return image
}
function drawGroundPiles(ctx,items){
 for(const [x,y,w,h,,keys] of items||[]){
  if(!keys)continue
  keys.forEach((key,j)=>ctx.drawImage(groundFrame(key),Math.round(x+w/2-8+12*(j-(keys.length-1)/2)),Math.round(y+h/2-7)))
 }
}
function sunlightProps(ctx){
 for(const [x,y,w,h,key,turn] of es){
  const img=re[key]
  if(!img||Zc(x,y)||roofs175.some(([a,b,c,d])=>x+w/2>=a&&x+w/2<a+c&&y+h/2>=b&&y+h/2<b+d))continue
  let mask=propMasks.get(img)
  if(!mask){
   mask=oe(img.width,img.height,(_,c)=>{c.drawImage(img,0,0);c.globalCompositeOperation='source-in';c.fillStyle='#171a22';c.fillRect(0,0,img.width,img.height)})
   propMasks.set(img,mask)
  }
  const height=Math.min(16,propZ137(key)*.065)/(1+(sky175.rain||0))
  ctx.save();ctx.translate(x+w/2+height*.45,y+h/2+height*.7);ctx.rotate(turn*Math.PI/2)
  ctx.filter='blur(1.6px)';ctx.globalAlpha=.32
  const dw=turn%2?h:w,dh=turn%2?w:h
  ctx.drawImage(mask,-dw/2,-dh/2,dw,dh);ctx.restore()
 }
}
// Forest terrain uses cached 512 px chunks composited into a screen-sized surface.
// Large zoom-out switches to an abstract overview rather than rasterizing the entire map.
function forestViewCanvas(){return oe(Math.max(1,innerWidth),Math.max(1,innerHeight),()=>{})}
function forestScreen(canvas){
 if(canvas.width!==innerWidth||canvas.height!==innerHeight){canvas.width=innerWidth;canvas.height=innerHeight}
 const ctx=canvas.getContext('2d');ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.imageSmoothingEnabled=false;return ctx
}
function forestBounds(x,y,q){return [-x/q,-y/q,(innerWidth-x)/q,(innerHeight-y)/q]}
function forestTerrain(ctx,x,y,q){
 const bounds=forestBounds(x,y,q)
 forestStream.paint(ctx,...bounds,q)
 if(forestStream.points&&!forestStream.stats().overview){
  const [x0,y0,x1,y1]=bounds,visible=(x,y,w,h)=>x<=x1&&y<=y1&&x+w>=x0&&y+h>=y0
  // Dynamic state (destroyed objects, doors and circuits) stays out of the
  // immutable terrain cache. Only draw sprites in the current viewport.
  for(const [x,y,w,h] of forestStream.walls)if(visible(x,y,w,h)){
   ctx.fillStyle='#10151b';ctx.fillRect(x-1,y-1,w+2,h+2)
   ctx.fillStyle='#4d4546';ctx.fillRect(x,y,w,h)
   ctx.fillStyle='#29292a';ctx.fillRect(x+2,y+2,Math.max(0,w-4),Math.max(0,h-4))
  }
  for(const [x,y,w,h,key,turn] of es)if(visible(x,y,w,h)&&!Zc(x,y)){
   const im=re[key];if(!im)continue
   ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(turn*Math.PI/2)
   const dw=turn%2?h:w,dh=turn%2?w:h;ctx.drawImage(im,-dw/2,-dh/2,dw,dh);ctx.restore()
  }
  for(const lamp of Qr){const [x,y]=lamp;if(!visible(x-10,y-5,20,10))continue
   ctx.fillStyle='#11131d';ctx.fillRect(x-10,y-5,20,10)
   ctx.fillStyle=Wr.includes(lamp)?'#cad9c5':'#353e40';ctx.fillRect(x-7,y-2,14,4)
  }
  for(const p of is)if(visible(p.x-6,p.y-9,12,18)){
   ctx.fillStyle='#111820';ctx.fillRect(p.x-6,p.y-9,12,18)
   ctx.fillStyle=Ia&p.bit?'#a56451':'#83c6a9';ctx.fillRect(p.x-3,p.y-6,6,10)
  }
 }
 // Hand-painted GM layout is persistent and overlays deterministic terrain.
 for(const item of Jr){const [w,h,k]=zr[item.type];ctx.fillStyle=k<0?'#655e418c':k===6?'#81715a':'#5a5449';ctx.fillRect(item.x,item.y,w,h);if(k>=0){ctx.strokeStyle='#252922';ctx.lineWidth=2;ctx.strokeRect(item.x,item.y,w,h)}}
}
function forestDrawGround(canvas,x,y,q){
 const ctx=forestScreen(canvas);ctx.fillStyle='#0a1015';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.setTransform(q,0,0,q,x,y);forestTerrain(ctx,x,y,q);ctx.setTransform(1,0,0,1,0,0)
}
function forestLightSystem(){
 const canvas=forestViewCanvas(),light=oe(1,1,()=>{})
 return {canvas,light,x:0,y:0,rebuild(){},relight(){},update(){return false},draw(x,y,q,observer,emitters,day){
  const ctx=forestScreen(canvas)
  ctx.fillStyle=day?'rgba(10,17,20,.10)':'rgba(5,10,17,.84)';ctx.fillRect(0,0,canvas.width,canvas.height)
  if(day)return
  ctx.setTransform(q,0,0,q,x,y)
  function reveal(p,range,spread,power){
   if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y))return
   const full=spread>=Math.PI,steps=full?72:42
   const candidates=nearForestBlocks(p.x,p.y,range)
   ctx.save();ctx.beginPath()
   if(!full)ctx.moveTo(p.x,p.y)
   for(let i=0;i<=steps;i++){
    const a=(p.a||0)-spread+i*spread*2/steps
    const d=trace137(p.x,p.y,a,range,160,160,null,0,candidates)
    const px=p.x+Math.cos(a)*d,py=p.y+Math.sin(a)*d
    if(full&&i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)
   }
   ctx.closePath();ctx.clip();ctx.globalCompositeOperation='destination-out'
   const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,range);gr.addColorStop(0,'rgba(0,0,0,'+power+')');gr.addColorStop(.64,'rgba(0,0,0,'+power*.8+')');gr.addColorStop(1,'transparent');ctx.fillStyle=gr;ctx.fillRect(p.x-range,p.y-range,range*2,range*2);ctx.restore()
  }
  reveal(observer,observer.nv?390:75,Math.PI,observer.nv?.94:.72)
  if(forestStream.points){const [l,t,r,b]=forestBounds(x,y,q)
   for(const [lx,ly,range] of Wr)if(lx+range>=l&&lx-range<=r&&ly+range>=t&&ly-range<=b)reveal({x:lx,y:ly},range,Math.PI,.88)
  }
  for(const p of emitters.filter(p=>p.light&&Math.hypot(p.x-observer.x,p.y-observer.y)<900))reveal(p,300,.45,.98)
  ctx.setTransform(1,0,0,1,0,0)
 }}
}
function Li(i=!1){if(forestStream)return oe(1,1,()=>{});return oe(mapWidth187,mapHeight187,(t,e)=>{let r=339,s=l=>Math.floor((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296*l);const drawMapImage=e.drawImage.bind(e);
// Optional scenery can be absent from older field packs. Keep its collision geometry.
e.drawImage=(image,...args)=>{if(image)drawMapImage(image,...args)};
if(i){let l=e.drawImage.bind(e),h=new Map(Object.entries(re).filter(([c])=>!c.startsWith("nm_")).map(([c,u])=>[u,re["nm_"+c]]));e.drawImage=(c,...u)=>{let d=h.get(c);d&&l(d,...u)},t=()=>{},e.fillText=()=>{}}let n=(l,h,c,u)=>{if(i)return;let d=e.createRadialGradient(l,h,1,l,h,c);d.addColorStop(0,u),d.addColorStop(1,u.slice(0,7)+"00"),e.fillStyle=d,e.fillRect(l-c,h-c,c*2,c*2)};e.imageSmoothingEnabled=!1;if(street141)street141.paint(e,t,re,s,n,i,Zc);else{for(let l=0;l<mapWidth187;l+=16)for(let h=0;h<mapHeight187;h+=16)e.drawImage(re["concrete_"+(1+s(19))],l,h);function o(l,h,c,u,d){for(let f=l;f<l+c;f+=16)for(let p=h;p<h+u;p+=16)e.drawImage(re[d+(1+s(9))],f,p)}o(0,400,mapWidth187,96,"asphalt_");for(let l of[384,496])o(0,l,mapWidth187,16,"sidewalk_1_");o(272,64,448,256,"tile_1_"),o(736,64,224,256,"sidewalk_1_"),o(352,576,544,240,"asphalt_"),o(0,512,144,384,"grass_"),o(144,704,192,192,"grass_"),o(0,272,144,112,"grass_");for(let l=0;l<110;l++){let h=s(140),c=515+s(375);e.drawImage(re["bush_3_"+(1+s(4))],h,c)}for(let l=0;l<150;l++)e.drawImage(re["decal_crack_"+(1+s(12))],s(mapWidth187),s(mapHeight187));for(let l=0;l<32;l++){e.save(),e.translate(s(mapWidth187),414+s(37)),e.rotate(Math.PI/2+s(6)*.04);for(let h of[0,29])e.drawImage(re["decal_tire_"+(1+s(4))],h,0);e.restore()}for(let l=0;l<mapWidth187;l+=56)t(l,446,26,2,"#f0d9a1df");for(let l of[402,492])t(0,l,mapWidth187,2,"#efb94ccc");for(let l=0;l<mapHeight187;l+=9)t(1137,l,82,5,"#312a2a");for(let l of[1154,1201])t(l,0,5,mapHeight187,"#1b1c21"),t(l,0,2,mapHeight187,"#928782");function a(l,h,c){t(l,h,c,9,"#191922");for(let u=0;u<c-9;u+=13)for(let d=0;d<9;d++)t(l+u+d,h+d,6,1,"#efae49")}a(550,319,126),a(829,319,59),a(508,558,113);for(let l of[377,506,660])t(l,670,2,139,"#efce8188"),t(l+92,670,2,139,"#efce8188");for(let[l,h]of[[420,710],[490,680],[672,719],[982,295],[730,484],[545,105]])e.drawImage(re.stain_petrol,l,h);for(let l=0;l<26;l++)e.drawImage(re.paper_garbage,275+s(679),69+s(313));e.font="bold 22px monospace",e.fillStyle="#fff4cfa9",e.fillText("09",600,357),e.fillText("02",845,356),e.fillText("03",553,546);for(let l=0;l<430;l++)n(s(mapWidth187),s(mapHeight187),12+s(69),l%4?"#10122748":"#aab7b722");t(0,0,mapWidth187,mapHeight187,"#17233921");}if(!i&&sky175.day)sunlightProps(e);for(let[l,h,c,u,d]of he.filter(f=>!Qc(f))){if(d>=5)continue;t(l-1,h-1,c+2,u+3,"#090e18"),e.save(),e.translate(l,h),u>c&&(e.translate(c,0),e.rotate(Math.PI/2));let f=Math.max(c,u),p=Math.min(c,u);if(d===4){t(0,0,f,p,"#0e1016"),t(0,0,f,2,"#696164"),t(0,p-3,f,2,"#4d4546");for(let x=3;x<f-3;x+=24)t(x,3,Math.min(22,f-x),p-7,"#23232b"),t(x,3,1,p-7,"#665856")}else e.drawImage(re["Container_small_1"+["_g","_r",""][d]],0,0,f,p);e.restore()}for(let[l,h,c,u,d,f]of es){if(Zc(l,h))continue;e.save();if(!i&&street141?.roofs){e.shadowColor='#0c0809bd';e.shadowOffsetX=3;e.shadowOffsetY=5;e.shadowBlur=4}e.translate(l+c/2,h+u/2),e.rotate(f*Math.PI/2);let p=f%2?u:c,x=f%2?c:u;if(e.drawImage(re[d],-p/2,-x/2,p,x),e.restore(),d==="table_office_1"&&(e.drawImage(re.monitor_1,l+26,h+4),e.drawImage(re.keyboard_2,l+29,h+13),e.drawImage(re.papers,l+6,h+14),e.drawImage(re.desk_lamp_1,l+61,h+4)),d.startsWith("warehouse"))for(let m=0;m<3;m++)e.drawImage(re["box_1x1_"+(1+s(4))],l+3+s(c-18),h+2+s(u-18))}if(!i)street141?.signs(e,t,re);for(let l of Jr){let{x:h,y:c,type:u}=l,[d,f]=zr[u];if(u==="sandbags")for(let p=0;p<4;p++)t(h+p*14,c,14,16,"#252321"),t(h+1+p*14,c+1,12,13,"#83765a"),t(h+2+p*14,c+2,10,2,"#c0ab79");if(u==="mud"||u==="brush"){t(h,c,d,f,u==="mud"?"#774b3288":"#404f37aa");for(let p=0;p<120;p++)t(h+p*17%d,c+p*43%f,3+p%5,2,p%2?"#15161675":"#b1a16e50")}}if(!i){for(let[l,h]of Qr.entries()){let[c,u,d,f]=h;if(t(c-10,u-5,20,11,"#11131da0"),e.drawImage(re["lights_1_"+(f?"cold":"warm")],c-9,u-5,18,10),Wr.includes(h)?t(c-6,u-1,12,2,f?"#dcffff":"#fff2c5"):t(c-8,u-3,16,6,"#242531"),Jc&1<<l)for(let p=0;p<7;p++)t(c-5+p*2,u-2+p%4,1,2,"#879295")}for(let{x:l,y:h,bit:c}of is){let u=!(Ia&c);t(l-6,h-9,16,23,"#060a1188"),t(l-7,h-11,14,22,"#707581"),t(l-6,h-10,12,20,"#181b26"),e.drawImage(re["circuit_breaker_2_"+(u?"on":"off")],l-4,h-9,8,18),t(l-2,h-10,4,2,u?Ia&16?"#484653":"#81ffd0":"#fd6944");for(let d=-5;d<6;d+=4)t(l+d,h+8,2,2,"#daa452")}for(let l=0;l<35e3;l++)t(s(mapWidth187),s(mapHeight187),1+s(2),1,l%2?"#070b1a33":"#d2c7ac1a");for(let[l,h,c,u]of[[0,0,mapWidth187,14],[0,0,14,mapHeight187],[mapWidth187-14,0,14,mapHeight187],[0,mapHeight187-14,mapWidth187,14]])t(l,h,c,u,"#161824")}})}function Jf(i, t, e) {
  let r = document.createElement("div");
  ((r.id = "command127"),
    (r.innerHTML = `<style>
 body.talk139> :not(canvas):not(#command127),body.talk139 #command127> :not(#map127){visibility:hidden!important}
 #command127{position:fixed;inset:0;z-index:200;pointer-events:none;color:#f4ecda;font:14px system-ui;letter-spacing:.02em}
 #command127 [hidden]{display:none!important}
 #command127 button,#command127 select,#command127 input{pointer-events:auto;cursor:pointer;background:#19242ae6;color:#ece7d9;border:1px solid #899ba445;border-radius:5px;font:600 13px system-ui;padding:7px 9px;min-width:0;box-sizing:border-box}
 #command127 button:hover,#command127 button.on{border-color:#e3b66e;color:#ffd68a;background:#3b3227}
 #command127 .glass{pointer-events:auto;background:linear-gradient(135deg,#162026ed,#0a1016ec);backdrop-filter:blur(14px);box-shadow:0 9px 34px #0006;border:1px solid #a3c1ce35;border-radius:9px;padding:12px}
 #command127 .rail{position:absolute;left:14px;top:52px;width:min(228px,38vw);max-height:calc(100vh - 104px);overflow:auto}
 #command127 .row{display:flex;gap:5px;margin:6px 0}
 #command127 .row>*{flex:1}
 #dims137 label{font:12px system-ui;color:#cbd4d7;min-width:0}
 #dims137 input{display:block;width:100%;box-sizing:border-box;margin-top:4px}
 #command127 #stance137{position:absolute;top:51px;left:14px;padding:5px 10px;color:#f4cf8b;pointer-events:none;letter-spacing:.06em;font:600 12px monospace}
 #command127 .cap{font:bold 12px monospace;letter-spacing:.13em;color:#e8b770;margin:12px 0 6px}
 #command127 .cap:first-child{margin-top:0}
 #command127 small{font:12px/1.5 monospace;color:#a8bcbe;display:block}
 #command127 #map127{position:absolute;inset:0;pointer-events:auto;width:100%;height:100%;cursor:grab;image-rendering:pixelated;display:block;filter:none}
 #command127 #strip127{position:absolute;right:12px;top:51px;max-width:54vw;display:flex;flex-wrap:wrap;gap:4px;justify-content:end}
 #command127 #actions127{position:absolute;bottom:70px;left:50%;transform:translateX(-50%);text-align:center;width:max-content;max-width:90vw}
 #command127 #toggle127{position:absolute;top:9px;right:15px;color:#edc989}
 #command127 .notice{position:absolute;bottom:16px;right:18px;background:#0b1018cf;padding:6px 12px;border-radius:5px;color:#fbdda0}
  #command127 .rail{width:min(246px,48vw);padding:8px 12px;scrollbar-width:thin;border-radius:12px;box-sizing:border-box;max-height:calc(100vh - 66px)}
 #command127 .head128,#command127 summary{display:flex;gap:8px;align-items:center;cursor:pointer}
 #command127 .head128{justify-content:space-between;color:#e7b873;font:bold 13px monospace;letter-spacing:.12em;padding:3px 0 7px}
 #command127 .head128 button{font:20px/1 system-ui;padding:3px 9px}
 #command127 .folded{width:auto;padding:4px}
 #command127 .folded .body128,#command127 .folded b{display:none}
 #command127 .folded .head128{padding:0}
 #command127 details{border-top:1px solid #c2d3d51f;padding:2px 0}
 #command127 summary{min-height:34px;font:600 14px system-ui;color:#e0e8e8}
 #command127 summary::before{content:'›';color:#93a6ac;font:19px monospace}
 #command127 details[open]>summary::before{transform:rotate(90deg);color:#eac387}
 #command127 details[open]>summary{color:#f4d3a1}
 #command127 summary::-webkit-details-marker{display:none}
 #command127 #phase128{margin-left:auto;font:11px monospace;color:#96cdc4}
 #command127 button:disabled{opacity:.48;cursor:default}
 #command127 .menu128{position:absolute;z-index:4;min-width:175px;max-width:240px;display:grid;gap:6px;color:#f2d29e}
 #command127 .menu128 button{text-align:left}
 #command127 .menu128 strong{overflow-wrap:anywhere}
 #fieldActorList{display:grid;gap:3px;max-height:180px;overflow:auto} #fieldActorList button{text-align:left;cursor:grab}
 #command127 .row.tokenActions{display:grid;grid-template-columns:1fr 1fr}
 #command127 details .row button{padding:7px 3px}
</style>
 <canvas id="map127" hidden></canvas>
  <div class="glass rail" hidden>
 <div class="head128"><b>${street141?street141.title||"MARKET ROW":"DIRECTOR"}</b><button data-do="fold" title="Collapse toolbar" aria-label="Collapse toolbar" aria-expanded="true">‹</button></div>
 <div class="body128">
 <details open><summary>Actors</summary><small>Drag a campaign actor onto open ground, or select one and click the map.</small><div id="fieldActorList"></div></details>
 <details open><summary>Combat <span id="phase128"></span></summary>
 <div class="row"><button data-do="tabletop">Tabletop</button><button data-do="arcade">Live Action</button><button data-do="pause">Pause</button></div>
 <div class="row"><button data-do="end">Next turn</button><button data-do="earlier">↑ Initiative</button></div></details>
 <div class="row"><button data-do="conversation" title="Pause the field for the table and open a conversation">Start dialogue</button></div>
 <details><summary>Characters</summary>
 <div class="row"><select id="roster127" aria-label="Field roster"></select></div><small id="detail127"></small>
 <div class="row"><button data-do="take">Possess</button><button data-do="view">View</button></div></details>
 <details open id="tokenInspector"><summary>Token inspector</summary>
 <small id="tokenSummary"></small><div class="row"><button data-do="hpMinus">−1 HP</button><input id="editHealth" type="number" min="0" max="4" aria-label="Token HP"><button data-do="hpPlus">+1 HP</button></div>
 <div class="row"><select id="editPose" aria-label="Stance"><option value="keep">Keep stance</option><option value="standing">Standing</option><option value="prone">Prone</option></select><button data-do="condition">Apply</button></div>
 <div class="row"><button data-do="downToken">Down</button><button data-do="reviveToken">Revive</button><button data-do="deadToken">Mark dead</button></div>
 <div class="row"><button data-do="bleed">Bleeding</button><button data-do="suppressed">Suppression</button></div><button data-do="actorSheet">Open Actor sheet</button></details>
 <details><summary>Ground supplies</summary>
 <label>Find item <input type="search" id="supplyFilter" placeholder="Search field items"></label>
 <label>Ground supply <select id="supplyItem"></select></label>
 <label>Quantity <input id="supplyQty" type="number" min="1" max="99" value="1"></label><button data-do="dropSupply">Place on map</button><small>Click clear ground to drop supplies. Right-click to stop.</small></details>
 <details><summary>Scene manager</summary>
 <div class="row"><select id="campaignActor" aria-label="Campaign actor"><option value="">Generic NPC template</option></select></div>
 <div class="row"><input placeholder="Callsign" maxlength="20"><select id="kind127"><option>Rifle</option><option>Spitter</option><option>Cinderback</option><option>Lurker</option><option>Ravager</option><option>Scout</option><option>Breacher</option><option>Medic</option><option>Civilian</option></select></div>
 <div class="row"><select id="side127"><option>Enemy</option><option>Crew</option><option>Neutral</option></select><select id="mind127"><option>Manual</option><option>Passive</option><option>Patrol</option><option>Guard</option><option>Hostile</option><option>Civilian</option></select></div>
 <small id="npcCapacity"></small><small id="forestStats" hidden></small><small id="placementStatus" role="status" aria-live="polite">Choose a template, then place it on open ground.</small>
 <div class="row tokenActions"><button data-do="place">Place token</button><button data-do="playerStart">Place player</button><button data-do="settings">Apply</button><button data-do="remove">Remove token</button></div>
 <details><summary>Groups and staging</summary><small>Shift-click tokens or Shift-drag empty ground to select a group. Drag a selected token to move the group.</small>
 <label>Template count <input id="tokenCount" type="number" min="1" max="6" value="1"></label>
 <div class="row"><button data-do="groupMode">Apply behaviour</button><button data-do="holdTokens">Hold AI</button></div>
 <div class="row"><button data-do="hideTokens">Stage NPCs</button><button data-do="removeGroup">Remove selected</button></div>
 <select id="stagedRoster" aria-label="Staged tokens"></select><button data-do="revealToken">Reveal</button></details><button data-do="restoreTokens">Undo removal</button>
 <small id="playerStarts"></small>
 <div class="row"><button data-do="point">Patrol points</button><button data-do="clear">Clear route</button></div></details>
 <details><summary>Environment</summary>
 <div class="row"><select id="day175" aria-label="Time of day"><option value="0">Night</option><option value="1">Day</option></select>
 <select id="rain175" aria-label="Weather"><option value="0">Clear</option><option value="1">Rain</option><option value="2">Heavy rain</option></select></div>
 <div class="row"><select id="temp185" aria-label="Outdoor temperature"><option value="auto">Temperature · Auto</option><option value="-25">−25°C · Deep freeze</option><option value="-5">−5°C · Frost</option><option value="10">10°C · Cool</option><option value="22">22°C · Mild</option><option value="35">35°C · Hot</option><option value="46">46°C · Heatwave</option></select></div>
 <div class="row"><select id="rad190" aria-label="Radiation"><option value="local">Radiation · East road</option><option value="clear">Radiation · Clear</option><option value="fallout">Radiation · Fallout</option></select></div>
 <div class="row" id="hazards189"><select id="air189" aria-label="Air"><option value="local">Air · NE plume</option><option value="clear">Air · Clear</option><option value="toxic">Air · Toxic everywhere</option></select><select id="cistern189" aria-label="Cistern"><option value="0">Cistern · Dirty</option><option value="1">Cistern · Clean</option></select></div>
 <small>Click a door on the map to operate it.</small>
 <div class="row"><select id="circuit" aria-label="Circuit"></select></div>
 <div class="row"><button data-do="power"></button></div></details>
 <details><summary>Map editor</summary>
 <div class="row"><select id="shape127">${Object.keys(zr)
   .map((w) => "<option>" + w + "</option>")
   .join("")}</select></div>
 <div id="dims137"><div class="row"><label>Height<input aria-label="Object height" id="height137" type="number" min="1" max="500" step="1" value="300"></label><label>Base Z<input aria-label="Base elevation" id="base137" type="number" min="0" max="500" step="1" value="0"></label></div>
 <small id="profile137"></small></div>
 <small>Right-click placed cover to edit. Height and base use field units.</small>
 <div class="row"><button data-do="paint">Draw</button><button data-do="undo">Undo</button></div></details>
 <details><summary>Campaign</summary>
 <small id="server193" aria-live="polite"></small><div class="row"><button data-do="save">Save layout</button><button data-do="restore">Load layout</button></div>
 <div class="row"><button data-do="sync">Sync sheets</button></div>
 <small>Scene progress saves automatically on the server. Save layout records NPCs and terrain. Sync updates Personnel.</small></details>
 <small style="padding:10px 3px 3px">Drag to move · Wheel to zoom<br>Tab to possess · Right-click for options</small>
 </div></div>
 <div class="glass menu128" hidden></div>
<button id="toggle127" data-do="top" hidden>Director \xB7 Tab</button><div id="strip127"></div><div class="glass" id="stance137" hidden></div><div id="actions127" hidden class="glass"></div><div class="notice" hidden></div>`),
    document.body.append(r));
  let s = (w) => r.querySelector(w),
    n = s("#map127"),
    o = s(".rail"),
    a = s("#strip127"),
    l = s("#actions127"),
    h = s("#toggle127"),
    c = s("#roster127"),
    u = s(".notice"),
    d = n.getContext("2d"),
    f = s('input[placeholder="Callsign"]'),
    p = s("#side127"),
    x = s("#mind127"),
    m,
    _ = 0,
    v = "",
    M = null,
    P = forestStream?forestStream.crewStarts[0][0]:640,
    z = forestStream?forestStream.crewStarts[0][1]:448,
    k = 1.45,
    R = "",
    mt = !1,
    V = "",
    N,
    pointerWorld=null,group=new Set(),placementTimer=null,
    j = () => m.desk?.units.find((w) => w.id === _),
    nt = (w, ct = {}) => t({ cmd: "desk", op: w, n: _, ...ct }),
    ht = (w) => {
      ((u.hidden = !1),
        (u.textContent = w),
        clearTimeout(N),
        (N = setTimeout(() => (u.hidden = !0), 3500)));
    },
    $ = (w) => {
      ((_ = w), (c.value = String(w)));
      let ct = j();
      ((f.value = ct?.npc ? m.calls[w] : ""),
        (p.value = ct?.npc ? ct.side : "Enemy"),
        (x.value = ct?.mode || "Manual"));
    };
  if(forestStream?.points){
   const picker=document.createElement('select');picker.setAttribute('aria-label','Browse regional points of interest')
   picker.add(new Option('Jump camera to location…',''))
   forestStream.points.forEach((p,i)=>picker.add(new Option(p.label,String(i))))
   picker.onchange=()=>{if(picker.value==='')return;const point=forestStream.points[+picker.value];P=point.x;z=point.y;k=1.1;picker.value='';picker.blur()}
   const stat=s('#forestStats');stat.after(picker)
  }
  const popup = s(".menu128"),
    fold = s("[data-do=fold]"),
    circuit = s("#circuit");
  s('#hazards189').style.display=rig173?'':'none'
  s('#rad190').parentElement.style.display=rig173?'':'none'
  if(street141?.crewStarts){
   for(const id of ['#air189','#rad190'])s(id).querySelector('[value=local]')?.remove()
   const water=s('#cistern189')
   water.setAttribute('aria-label','Building water')
   water.options[0].textContent='Water · Contaminated'
   water.options[1].textContent='Water · Clean'
  }
  s('#rad190').onchange=e=>{nt('sky175',{radiation:e.target.value});e.target.blur()}
  s('#air189').onchange=e=>{nt('sky175',{air:e.target.value});e.target.blur()}
  s('#cistern189').onchange=e=>{nt('sky175',{cleanCistern:e.target.value==='1'});e.target.blur()}
  s('#temp185').onchange=ev=>{nt('sky175',{temp:ev.target.value==='auto'?'auto':+ev.target.value});ev.target.blur()}
  s('#day175').onchange=ev=>{nt('sky175',{day:ev.target.value==='1'});ev.target.blur()}
  s('#rain175').onchange=ev=>{nt('sky175',{rain:+ev.target.value});ev.target.blur()}
  const tip175=document.createElement('div')
  tip175.id='hover175';tip175.hidden=true
  tip175.style.cssText='position:fixed;pointer-events:none;background:#091519f5;border-left:3px solid #cda46c;padding:6px 9px;font:bold 13px monospace;color:#f5d8a7;z-index:1200'
  document.body.append(tip175)
  n.onpointerleave=()=>{tip175.hidden=true;hovered=null}
  let hovered = null,
    chosenDoor = null;
  const tips = {
    tabletop: "Use initiative, movement allowances and fast and slow actions",
    arcade: "Move and act in real time without advancing turns",
    pause: "Freeze or resume movement, actions and patrols",
    end: "Finish the current turn or skip the active character (E)",
    earlier: "Move the selected character one place earlier in initiative",
    take: "Control this NPC or your own character with WASD and mouse (Tab)",
    view: "Observe the selected character’s vision without taking control",
    place: "Place an NPC on the map. Right-click to stop placing.",
    settings: "Update the selected NPC’s callsign, allegiance and behaviour",
    remove: "Delete the selected NPC after confirmation",
    point: "Click the map to add waypoints for the selected NPC",
    clear: "Remove all patrol points for the selected NPC",
    power: "Switch the selected electrical circuit on or off",
    paint: "Place the selected terrain on the map. Right-click to stop.",
    undo: "Remove the most recent terrain addition",
    save: "Save NPC placements and edited terrain on the server",
    restore:
      "Replace NPCs and edited terrain from the saved layout outside combat",
    sync: "Write health, stress, ammo and equipment to connected Personnel sheets",
  };
  for (const b of o.querySelectorAll("button"))
    if (tips[b.dataset.do]) b.title = tips[b.dataset.do];
  for (const [sel, label] of Object.entries({
    'input[placeholder="Callsign"]': "NPC callsign",
    "#roster127": "Select a character and centre the camera",
    "#side127": "Allegiance",
    "#mind127": "Behaviour",
    "#kind127": "New NPC template",
    "#shape127": "Terrain to place",
  })) {
    const field = s(sel);
    field.title = label;
    field.setAttribute("aria-label", label);
  }
  function closePopup() {
    popup.hidden = true;
    chosenDoor = null;
    hovered = null;
  }
  function foldRail() {
    closePopup();
    xt();
    const tiny = o.classList.toggle("folded");
    fold.textContent = tiny ? "›" : "‹";
    fold.title = tiny ? "Expand toolbar" : "Collapse toolbar";
    fold.setAttribute("aria-label", fold.title);
    fold.setAttribute("aria-expanded", String(!tiny));
  }
  for (const section of o.querySelectorAll("details"))
    section.addEventListener("toggle", () => {
      if (!section.open && v && section.querySelector('[data-do="' + v + '"]'))
        xt();
    });
  function gateAt(q) {
    const pad = Math.max(3, 10 / k);
    return m.desk.gates.find(
      (g) =>
        q.x >= g.x - pad &&
        q.x <= g.x + g.w + pad &&
        q.y >= g.y - pad &&
        q.y <= g.y + g.h + pad,
    );
  }
  function menuAt(ev, label, rows) {
    popup.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = label;
    popup.append(title);
    for (const [text, run, tip] of rows) {
      const b = document.createElement("button");
      b.textContent = text;
      b.disabled = !run;
      b.title = tip || text;
      b.onclick = (event) => {
        event.stopPropagation();
        closePopup();
        run?.();
      };
      popup.append(b);
    }
    popup.hidden = false;
    popup.style.left =
      Math.max(
        6,
        Math.min(innerWidth - popup.offsetWidth - 8, ev.clientX + 10),
      ) + "px";
    popup.style.top =
      Math.max(
        6,
        Math.min(innerHeight - popup.offsetHeight - 8, ev.clientY + 8),
      ) + "px";
  }
  function showGate(ev, g) {
    chosenDoor = g.id;
    const text = g.blocked
      ? "Path blocked"
      : g.open
        ? "Close"
        : g.locked
          ? "Unlock and open"
          : "Open";
    menuAt(ev, g.name, [
      [
        text,
        g.blocked ? null : () => nt("door", { object: g.id, open: !g.open }),
      ],
      ["Cancel", () => {}],
    ]);
  }
  const heightBox=s('#height137'),baseBox=s('#base137'),shapeBox=s('#shape127');
  function dims137(){
    return {height:dim137(heightBox.valueAsNumber,120),base:dim137(baseBox.valueAsNumber,0,0)}
  }
  function describe137(){
    const {height,base}=dims137(),top=height+base;
    const passes=[['standing',160],['crouched',96],['prone',40]].filter(([,z])=>z>top||z<base).map(([label])=>label)
    s('#profile137').textContent='Top '+Number(top.toFixed(1))+' · '+(passes.length?'Clear shot when '+passes.join(', '):'Blocks all level shots')+(base>190?' · Walk under':base>112?' · Crouch under':base>40?' · Crawl under':top<=125&&Math.min(...zr[shapeBox.value].slice(0,2))<=44&&base===0?' · Vaultable':'')
  }
  heightBox.oninput=baseBox.oninput=describe137;
  shapeBox.onchange=()=>{
    s("#dims137 button")?.remove();const k=zr[shapeBox.value][2];
    s('#dims137').hidden=k<0;
    heightBox.value=k===6?120:300;baseBox.value=0;describe137()
  };
  shapeBox.onchange()
  function begin139(n){
    xt()
    const actor=m.desk.units.find(unit=>unit.id===n)
    if(actor){P=actor.x;z=actor.y}
    t({cmd:"dialogue139",op:"start",n})
  }
  function interact(ev, q) {
    const actor = m.desk.units.find(
      (t) => Math.hypot(q.x - t.x, q.y - t.y) < Math.max(14, 13 / k),
    );
    const g = gateAt(q);
    if (g && (!actor || ev.button === 2)) {
      showGate(ev, g);
      return true;
    }
    if (actor && ev.button === 2) {
      group.clear();$(actor.id);
      const rows = [];
      if(actor.npc)rows.push(["Start dialogue",()=>begin139(actor.id),"Pause the field and speak as this character"])
      if (!["Lurker","Cinderback","Spitter","Ravager"].includes(actor.type) && (actor.npc || actor.id === 0))
        rows.push(["Possess", () => Y("take"), tips.take]);
      if(!["Lurker","Cinderback","Spitter","Ravager"].includes(actor.type))rows.push(["View perspective", () => Y("view"), tips.view]);
      if (m.turn >= 0)
        rows.push(["Move up initiative", () => Y("earlier"), tips.earlier]);
      if (actor.npc)
        rows.push(
          [
            "Edit token",
            () => {
              if (o.classList.contains("folded")) foldRail();
              f.closest("details").open = true;
              f.focus();
            },
          ],
          ["Assign patrol", () => xt("point")],
          ["Remove token", () => Y("remove")],
        );
      menuAt(ev, m.calls[actor.id], rows);
      return true;
    }
    if(ev.button===2){
      const obj=m.layout?.findLast(it=>{const [w,h,k]=zr[it.type];return k>=0&&q.x>=it.x&&q.x<=it.x+w&&q.y>=it.y&&q.y<=it.y+h})
      if(obj){
        if(o.classList.contains("folded"))foldRail()
        shapeBox.closest('details').open=true; shapeBox.value=obj.type;shapeBox.onchange()
        heightBox.value=obj.height??heightBox.value;baseBox.value=obj.base??0;describe137()
        const apply=document.createElement('button')
        apply.textContent='Update '+obj.type; apply.type='button'
        apply.onclick=(event)=>{event.stopPropagation();nt('height',{x:obj.x,y:obj.y,type:obj.type,...dims137()});apply.remove()}
        s('#dims137 button')?.remove();s('#dims137').append(apply)
        apply.scrollIntoView({block:'nearest'});return true
      }
    }
    return false;
  }
  function refreshDesk() {
    if(forestStream){const el=s("#forestStats");el.hidden=false;const st=forestStream.stats();el.textContent="Streaming · "+st.visible+" visible / "+st.total+" chunks · "+st.textures+" cached"+(st.overview?" · overview":"")}
    const npcCount=m.desk.units.filter(q=>q.npc).length,limit=m.desk.npcLimit||24;
    s('#npcCapacity').textContent=npcCount+' / '+limit+' NPCs in scene';
    s('#npcCapacity').style.color=npcCount>=limit?'#ff936d':'#a8bcbe';
    const active = m.turn >= 0;
    s("#phase128").textContent = m.paused
      ? "Paused"
      : active
        ? "Tabletop · Round " + m.round
        : "Live Action";
    for(const mode of ["tabletop","arcade"]){
      const chosen=mode===(active?"tabletop":"arcade");
      const button=s("[data-do="+mode+"]");button.classList.toggle("on",chosen);button.setAttribute("aria-pressed",String(chosen));
    }
    for (const key of ["end", "earlier"])
      s("[data-do=" + key + "]").disabled = !active;
    const actor = j();
    for(const id of group)if(!m.desk.units.some(q=>q.id===id))group.delete(id);
    const names=[actor?.dead?'Dead':actor?.health===0?'Down':'',actor?.prone?'Prone':'',actor?.bleed?'Bleeding':'',actor?.suppressed?'Suppressed':'',actor?.forcedSleep?'Asleep':''].filter(Boolean);
    s('#tokenSummary').textContent=actor?[m.calls[actor.id],actor.health+'/4 HP',actor.npc?actor.mode:'Player',...names,group.size>1?group.size+' selected':''].filter(Boolean).join(' · '):'Select a token';
    const monster=['Lurker','Cinderback','Spitter',"Ravager"].includes(actor?.type);
    for(const [key,disabled] of Object.entries({actorSheet:!actor?.file,reviveToken:!actor||actor.health!==0||actor.dead||monster,downToken:!actor?.health,deadToken:!actor?.npc||!!actor?.file||actor.dead,restoreTokens:!m.desk.removedCount,revealToken:!m.desk.staged?.length})){
      s('[data-do='+key+']').disabled=!!disabled;
    }
    const staged=s('#stagedRoster'),stamp=JSON.stringify(m.desk.staged||[]);
    if(staged.dataset.stamp!==stamp){staged.dataset.stamp=stamp;staged.replaceChildren(...(m.desk.staged||[]).map(q=>new Option(q.name,q.id)))}

    const hp=s("#editHealth")
    if(actor&&hp.dataset.snapshot!==actor.id+'/'+actor.health){hp.value=actor.health;hp.dataset.snapshot=actor.id+'/'+actor.health}
    const starts=Object.keys(m.desk.playerStarts||{}).map(id=>m.desk.campaignActors?.find(a=>a.id===id)?.name||'Player')
    s('#playerStarts').textContent=starts.length?'Awaiting entry: '+starts.join(', '):'';
    s("[data-do=view]").disabled=["Lurker","Cinderback","Spitter","Ravager"].includes(actor?.type);s("[data-do=take]").disabled = ["Lurker","Cinderback","Spitter","Ravager"].includes(actor?.type)||!!actor && !actor.npc && actor.id !== 0;
    for (const key of ["settings", "remove", "point", "clear"])
      s("[data-do=" + key + "]").disabled = !actor?.npc;
    const options = m.desk.circuits;
    const fingerprint = options.map((q) => q.label + q.bit).join("/");
    if (circuit.dataset.key !== fingerprint) {
      circuit.replaceChildren(
        ...options.map((q) => new Option(q.label, q.bit)),
      );
      circuit.dataset.key = fingerprint;
    }
    const current = options.find((b) => b.bit === +circuit.value);
    circuit.closest("details").hidden = !current;
    s("[data-do=power]").textContent = current?.on ? "Switch off" : "Switch on";
  }
  const supply=s('#supplyItem'),qty=s('#supplyQty'),filter=s('#supplyFilter')
  const choices=[...Object.entries(Ni).map(([key,[name]])=>[key,name]),
   ...jt.flatMap(({name},i)=>Je(i)?[]:[['gun'+i,name+' · loaded']])]
   .sort((a,b)=>a[1].localeCompare(b[1]))
  supply.onchange=()=>{
   qty.disabled=supply.value.startsWith('gun')
   if(qty.disabled)qty.value=1
   s('[data-do=dropSupply]').disabled=!supply.value&&v!=='dropSupply'
  }
  filter.oninput=()=>{
   const keep=supply.value||'cell'
   supply.replaceChildren(...choices.filter(([key,name])=>(name+' '+key).toLowerCase().includes(filter.value.trim().toLowerCase()))
    .map(([key,name])=>new Option(name,key,false,key===keep)))
   if(supply.selectedIndex<0&&supply.length)supply.selectedIndex=0
   supply.onchange()
  }
  filter.oninput()
  const campaignActor=s("#campaignActor");
  let campaignKey=null;
  function refreshCampaignActors(actors){
    const key=JSON.stringify(actors);
    if(key===campaignKey)return;
    campaignKey=key;
    const selected=campaignActor.value;
    const list=s('#fieldActorList')
    const label=a=>a.callsign&&a.callsign!==a.name?a.name+' · '+a.callsign:a.name
    campaignActor.replaceChildren(new Option("Generic NPC template",""),...actors.map(a=>new Option(label(a),a.id)))
    list.replaceChildren()
    if(!actors.length)list.textContent='No campaign characters available.'
    for(const actor of actors){
      const button=document.createElement('button')
      button.type='button';button.draggable=true;button.textContent=label(actor)
      button.onclick=event=>{
        event.stopPropagation()
        campaignActor.value=actor.id;campaignActor.onchange()
        if(v!=='place')xt('place')
        ht('Click open ground to place '+actor.name)
      }
      button.ondragstart=event=>{
        event.dataTransfer.effectAllowed='copy'
        event.dataTransfer.setData('application/x-meridian-actor',actor.id)
      }
      list.append(button)
    }
    campaignActor.value=actors.some(a=>a.id===selected)?selected:"";
    if(campaignActor.value!==selected)campaignActor.onchange();
  }
  campaignActor.onchange=()=>{
    s("#kind127").disabled=f.disabled=Boolean(campaignActor.value);
    if(campaignActor.value){s("#kind127").value="Rifle";p.value="Crew";x.value="Manual"}
  };
  function placementStatus(message,state='ready'){
    const status=s('#placementStatus');
    status.textContent=message;
    status.style.color=state==='error'?'#ff936d':state==='ok'?'#86cdbc':'#f4d3a1';
  }
  function awaitingPlacement(){
    placementStatus('Placing NPC… waiting for field confirmation.');
    clearTimeout(placementTimer);
    placementTimer=setTimeout(()=>placementStatus('No confirmation received. Check the roster and connection before retrying.','error'),6000);
  }
  function xt(w = "") {
    closePopup();
    v = v === w ? "" : w;
    for (let ct of o.querySelectorAll("button"))
      ct.classList.toggle("on", ct.dataset.do === v);
    s('[data-do=dropSupply]').textContent=v==='dropSupply'?'Stop placing':'Place on map';
    s('[data-do=place]').textContent=v==='place'?'Stop placing':'Place token';
    if(v==='place')placementStatus('Click open ground to place. Right-click to finish.');
    ;((n.style.cursor = v ? "crosshair" : "grab"),
      v &&
        ht(
          v === "point"
            ? "Click patrol waypoints"
            : "Click open ground to place",
        ));
  }
  function Y(w) {
    if (m) {
      if(m.gm&&(w==="tabletop"||w==="arcade"))return t({cmd:"mode",target:w,epoch:m.epoch});
      if(w==="conversation"&&m.gm){return begin139(j()?.npc?_: -1)}
      if(w==="paint")s("#dims137 button")?.remove();
      if (["aim", "watch", "clearJam", "push", "end", "mode"].includes(w))
        return e(w === "clearJam" ? "clear" : w);
      if (m.gm) {
        if (w === "top" || w === "take" || w === "view")
          return w === "top" && !m.desk.overview
            ? nt("select", { n: 0, top: !0 })
            : w !== "view" && _ !== 0 && !j()?.npc
              ? ht("Player owned \xB7 choose View")
              : nt("select", { watch: w === "view" });
        if(w==='actorSheet')return parent.bmActor?.(j()?.file);
        if(w==='hpMinus'||w==='hpPlus')return nt('condition',{step:w==='hpMinus'?-1:1});
        if(w==='downToken'||w==='reviveToken')return nt('condition',{hp:w==='downToken'?0:1,revive:w==='reviveToken',pose:'standing'});
        if(['bleed','suppressed','deadToken'].includes(w))return nt('status',{state:w==='deadToken'?'dead':w});
        if(['groupMode','holdTokens','removeGroup','hideTokens'].includes(w))return nt(w==='holdTokens'?'groupMode':w,{ids:group.size?[...group]:[_],mode:w==='holdTokens'?'Manual':x.value});
        if(w==='revealToken')return nt(w,{n:+s('#stagedRoster').value});
        if(w==='condition')return nt(w,{hp:s('#editHealth').valueAsNumber,pose:s('#editPose').value})
        if(w==='playerStart'&&!campaignActor.value)return ht('Choose a campaign actor first')
        if (["place", "point", "paint","playerStart","dropSupply"].includes(w)) return xt(w);
        if (w === "power") return nt("power", { bit: +s("#circuit").value });
        if (w === "fold") return foldRail();
        if (w === "sync") {
          t({ cmd: "sync127" });
          return;
        }
        if(w==='save')return nt('checkpoint193')
        if(w==='restore'){
          if(!m.desk.hasCheckpoint||m.turn>=0)return ht('Save a layout first and end combat')
          nt('recall193')
          return
        }
        (w === "remove" && !j()?.npc) ||
          nt(w === "clear" ? "settings" : w, {
            side: p.value,
            mode: x.value,
            name: f.value,
            clear: w === "clear",
          });
      }
    }
  }
  ((r.onclick = (w) => {
    if (w.target !== n && !popup.contains(w.target)) closePopup();
    let ct = w.target.closest("button");
    ct &&
      (ct.blur(),
      ct.dataset.id
        ? ($(+ct.dataset.id), j() && ((P = j().x), (z = j().y)))
        : Y(ct.dataset.do));
  }),
    (c.onchange = () => {
      (group.clear(),$(+c.value), c.blur(), j() && ((P = j().x), (z = j().y)));
    }),
    (s("#kind127").onchange = (w) => {
      ((f.value = ""),
        (p.value = w.target.value === "Civilian" ? "Neutral" : "Enemy"),
        (x.value = ["Lurker","Cinderback","Spitter","Ravager"].includes(w.target.value)?"Hostile":w.target.value === "Civilian" ? "Civilian" : "Manual"));
    }));
  let ut = (w) => ({
    x: P + (w.clientX - innerWidth / 2) / k,
    y: z + (w.clientY - innerHeight / 2) / k,
  });
  n.ondragover=event=>{
    if(m?.gm&&m.desk?.overview&&event.dataTransfer.types.includes('application/x-meridian-actor')){
      event.preventDefault();event.dataTransfer.dropEffect='copy'
    }
  }
  n.ondrop=event=>{
    const id=event.dataTransfer.getData('application/x-meridian-actor')
    if(!m?.gm||!m.desk?.overview||!m.desk.campaignActors?.some(actor=>actor.id===id))return
    event.preventDefault()
    if(v)xt()
    awaitingPlacement();
    nt('place',{...ut(event),sourceFile:id,type:'Rifle',side:'Crew',mode:'Manual'})
  }
  ;((n.onpointerdown = (w) => {
    closePopup();
    tip175.hidden=true;let ct = ut(w);
    if (w.button && v) {
      xt();
      return;
    }
    if (!v && interact(w, ct)) return;
    if (w.button) return;
    if (v) {
      if(v==='place')awaitingPlacement();
      const count=Math.max(1,Math.min(6,Math.floor(s("#tokenCount").valueAsNumber||1)));
      nt(v==="place"&&!campaignActor.value&&count>1?"placeGroup":v, {count,
        ...ct,
        ...(v==="paint"?dims137():{}),type: v === "paint" ? s("#shape127").value : s("#kind127").value,
        sourceFile:["place","playerStart"].includes(v)?campaignActor.value:"",item:s("#supplyItem").value,qty:s("#supplyQty").valueAsNumber,
        name: f.value,
        side: p.value,
        mode: x.value,
      });
      return;
    }
    let Ut = m.desk.units.find(
      (Bt) => Math.hypot(ct.x - Bt.x, ct.y - Bt.y) < Math.max(14, 13 / k),
    );
    if(w.shiftKey&&!Ut){M={box:true,start:ct,q:ct};n.setPointerCapture(w.pointerId);return}
    if(w.shiftKey&&Ut){if(!group.size)group.add(_);if(group.has(Ut.id))group.delete(Ut.id);else group.add(Ut.id);if(group.size)$(group.values().next().value);return}
    if(!Ut||!group.has(Ut.id))group.clear();
    (Ut && $(Ut.id),
      (M = { t: Ut, x: w.clientX, y: w.clientY, q: ct }),
      n.setPointerCapture(w.pointerId));
  }),
    (n.onpointermove = (w) => {
      pointerWorld=ut(w);if(M?.box){M.q=pointerWorld;return}
      if (!M && !v) {
        hovered = gateAt(ut(w))?.id;
        const name=hovered?'':label175(m,ut(w))
        tip175.hidden=!name||!popup.hidden
        if(name){
          tip175.textContent=name
          tip175.style.left=Math.max(4,Math.min(innerWidth-tip175.offsetWidth-5,w.clientX+14))+'px'
          tip175.style.top=(w.clientY<45?w.clientY+18:w.clientY-35)+'px'
        }
        n.style.cursor = hovered ? "pointer" : "grab";
      }
      if (M) {
        if (M.t) {
          M.q = ut(w);
          return;
        }
        ((P = Math.max(0, Math.min(mapWidth187, P - (w.clientX - M.x) / k))),
          (z = Math.max(0, Math.min(mapHeight187, z - (w.clientY - M.y) / k))),
          (M.x = w.clientX),
          (M.y = w.clientY));
      }
    }),
    (n.onpointerup = (w) => {
      if(M?.box){
        group.clear();for(const q of m.desk.units)if((q.x-M.start.x)*(q.x-M.q.x)<=0&&(q.y-M.start.y)*(q.y-M.q.y)<=0)group.add(q.id);
        if(group.size)$(group.values().next().value);M=null;return;
      }
      (M?.t &&
        Math.hypot(w.clientX - M.x, w.clientY - M.y) > 4 &&
        nt(group.size>1?"moveGroup":"move", {...M.q,ids:[...group]}),
        (M = null));
    }),
    (n.onpointercancel = () => (M = null)),
    (r.onwheel = (w) => {
      closePopup();
      if ((w.stopPropagation(), w.target === n)) {
        w.preventDefault();
        tip175.hidden=true;let ct = ut(w);
        k = Math.min(6, Math.max(forestStream?Math.min(innerWidth/mapWidth187,innerHeight/mapHeight187)*.8:0.55, k * Math.exp(-w.deltaY * 0.001)));
        let Ut = ut(w);
        ((P += ct.x - Ut.x), (z += ct.y - Ut.y));
      }
    }),
    (n.oncontextmenu = (w) => w.preventDefault()),
    addEventListener(
      "keydown",
      (w) => {
        if (
          !m ||
          w.target.matches("#say") ||
          !document.querySelector("#pack")?.hidden
        )
          return;
        if (w.key === "Tab" && m.gm && !o.contains(w.target)) {
          (w.preventDefault(),
            w.stopImmediatePropagation(),
            w.repeat || Y("top"));
          return;
        }
        if (
          r.contains(w.target) &&
          w.target.matches("input,select,summary,button")
        ) {
          w.stopImmediatePropagation();
          return;
        }
        if (m.desk?.overview || m.desk?.preview) {
          (w.stopImmediatePropagation(),
            !w.repeat && w.code === "KeyT" && Y("mode"),
            !w.repeat && w.code === "KeyE" && Y("end"),
            w.key === "Escape" && (closePopup(), xt()));
          return;
        }
        let ct = { KeyO: "watch", KeyU: "clearJam", KeyP: "push", KeyL: "aim" }[
          w.code
        ];
        ct && (w.stopImmediatePropagation(), w.repeat || Y(ct));
      },
      !0,
    ));
  let streamStatsTime=0;
  function Dt() {
    ((n.width !== innerWidth || n.height !== innerHeight) &&
      ((n.width = innerWidth), (n.height = innerHeight)),
      d.setTransform(1, 0, 0, 1, 0, 0),
      (d.fillStyle = "#0a1015"),
      d.fillRect(0, 0, n.width, n.height),
      d.translate(innerWidth / 2 - P * k, innerHeight / 2 - z * k),
      d.scale(k, k),
      (d.imageSmoothingEnabled = !1),
      (forestStream?forestTerrain(d,innerWidth/2-P*k,innerHeight/2-z*k,k):d.drawImage(i,0,0)));yardWater175(d,m.tractor,m.grid);drawGroundPiles(d,m.desk.items);rig173?.paint(d,m.tractor,performance.now(),m.players||[],null,0,Wr,m.grid,visible137)
    if(forestStream&&performance.now()-streamStatsTime>500){streamStatsTime=performance.now();const st=forestStream.stats(),el=s("#forestStats");el.hidden=false;el.textContent="Streaming · "+st.visible+" visible / "+st.total+" chunks · "+st.textures+" cached"+(st.overview?" · overview":"")}
    if(m.grid.day){d.fillStyle='#ffe3a817';d.fillRect(0,0,mapWidth187,mapHeight187)}
    if(!forestStream||!forestStream.stats().overview)weather175(d,performance.now(),m.grid,m.tractor,forestStream?forestBounds(innerWidth/2-P*k,innerHeight/2-z*k,k):undefined);
    if(shapeBox.closest("details").open&&!o.classList.contains("folded")){
      d.save()
      for(const item of m.layout||[]){
        const [w,h,k]=zr[item.type];if(k<0)continue
        const z=(item.height??(k===6?120:300))+(item.base||0)
        d.strokeStyle=z<160?"#90e4d5":"#f0b671";d.strokeRect(item.x,item.y,w,h)
        d.fillStyle="#111820ee";d.fillRect(item.x,item.y-13,44,13);d.fillStyle=d.strokeStyle;d.font="bold 10px monospace";d.fillText("Z "+Number(z.toFixed(1)),item.x+2,item.y-3)
      }
      d.restore()
    }
    for (const g of m.desk.gates) {
      d.save();
      d.fillStyle = g.open ? "#65d0be" : "#91634a";
      d.fillRect(g.x,g.y,g.open&&g.h>g.w?2:g.w,g.open&&g.w>=g.h?2:g.h);
      if (g.id === hovered || g.id === chosenDoor) {
        d.lineWidth = 2 / k;
        d.strokeStyle = "#fff0b3";
        d.strokeRect(g.x - 2, g.y - 2, g.w + 4, g.h + 4);
        if (popup.hidden) {
          d.translate(g.x + g.w / 2, g.y - 5);
          d.scale(1 / k, 1 / k);
          d.font = "600 13px system-ui";
          d.textAlign = "center";
          const caption =
              g.name +
              " · " +
              (g.open ? "Open" : g.locked ? "Locked" : "Closed"),
            w = d.measureText(caption).width + 16;
          d.fillStyle = "#091117e8";
          d.fillRect(-w / 2, -25, w, 23);
          d.fillStyle = "#fff2cb";
          d.fillText(caption, 0, -9);
        }
      }
      d.restore();
    }
    if(M?.box){d.save();d.strokeStyle='#90d2cd';d.lineWidth=1/k;d.strokeRect(M.start.x,M.start.y,M.q.x-M.start.x,M.q.y-M.start.y);d.restore()}
    if(v==='place'&&pointerWorld){
      const count=campaignActor.value?1:Math.min(6,Math.max(1,Math.floor(s('#tokenCount').valueAsNumber||1)));
      const large=s('#kind127').value==='Ravager';
      d.save();d.lineWidth=1.5/k;
      for(let i=0;i<count;i++){
        const x=pointerWorld.x+i%3*32,y=pointerWorld.y+Math.floor(i/3)*32;
        const blocked=m.desk.units.some(q=>Math.hypot(q.x-x,q.y-y)<(large||q.type==='Ravager'?28:21));
        d.strokeStyle=blocked?'#ff936d':'#90d2cd';d.beginPath();d.arc(x,y,large?14:10,0,Math.PI*2);d.stroke();
      }
      d.restore();
    }
    for (let w of m.desk.units) {
      let ct = M?.t?.id === w.id ? M.q : w,
        Ut =
          (_===w.id||group.has(w.id))
            ? "#ffdc8b"
            : w.side === "Enemy"
              ? "#ef8668"
              : w.side === "Crew"
                ? "#7ed7da"
                : "#c1bbb1";
      ((d.strokeStyle = Ut),
        (d.lineWidth = 1.5 / k),
        d.beginPath(),
        d.moveTo(ct.x, ct.y));
      for (let At of w.route || [])
        (d.lineTo(At.x, At.y),
          (d.fillStyle = Ut),
          d.fillRect(At.x - 2, At.y - 2, 4, 4));
      (d.stroke(),
        d.save(),
        d.translate(ct.x, ct.y),
        d.rotate(w.a),
        (d.fillStyle = Ut + "32"),
        d.beginPath(),
        d.moveTo(0, 0),
        d.arc(0, 0, w.watch ? 105 : 32, -0.49, 0.49),
        d.closePath(),
        d.fill(),
        d.beginPath(),
        d.arc(0, 0, w.id === _ ? 20 : 16, 0, 2 * Math.PI),
        d.stroke(),
        d.rotate(Math.PI / 2));
      let Bt =
        re[
          ["merc", "motor", "bodyg", "police", "truck"][w.id % 5] +
            "_ak_idle_breathe_1"
        ] || re.merc_ak_idle_breathe_1;
      (w.type==="Ravager"?d.drawImage(ravagerArt.pose(w),-40,-40,80,80):w.type==="Spitter"?d.drawImage(spitterArt.pose(w),-32,-32,64,64):w.type==="Lurker"?d.drawImage(zombieArt.pose(w,art175,poses175),-32,-32,64,64):w.type==="Cinderback"?d.drawImage(cinder140.pose(w),-31,-31,62,62):Bt && d.drawImage(Bt, -Bt.width / 2, -Bt.height / 2),
        d.restore(),
        d.save(),
        d.translate(ct.x, ct.y - 22),
        d.scale(1 / k, 1 / k),
        (d.font = "bold 12px monospace"),
        (d.textAlign = "center"));
      let ce =
          m.calls[w.id] +
          (w.health ? (w.watch ? " \xB7 WATCH" : "") : " \xB7 DOWN"),
        It = d.measureText(ce).width + 13;
      ((d.fillStyle = "#071016e8"),
        d.fillRect(-It / 2, -17, It, 18),
        (d.fillStyle = Ut),
        d.fillText(ce, 0, -4),
        d.fillRect(-It / 2, 1, (It * w.health) / 4, 2),
        d.restore());
    }
  }
  return (w) => {
    if (w.report) {
      if(w.placement){
        clearTimeout(placementTimer);
        if(w.placement.ok&&w.placement.sourceFile&&campaignActor.value===w.placement.sourceFile){
          campaignActor.value='';campaignActor.onchange();
          if(v==='place')xt();
        }
        placementStatus(w.report,w.placement.ok?'ok':'error');
      }
      ht(w.report);
      return;
    }
    m = w;
    let ct = w.desk,
      Ut = !!ct?.overview;
    if (
      ((h.hidden = !ct || Ut),
      (h.textContent = ct?.preview
        ? "Viewing \xB7 " + w.calls[w.id] + "  /  Tab"
        : "Director \xB7 Tab"),
      (o.hidden = n.hidden = !Ut),
      Ut)
    ) {
      (mt || ((P = j()?.x || 640), (z = j()?.y || 448), xt()), j() || $(0));
      let It = ct.units.map((Gt) => Gt.id + w.calls[Gt.id]).join("|");
      It !== R &&
        ((R = It),
        c.replaceChildren(
          ...ct.units.map((Gt) => new Option(w.calls[Gt.id], Gt.id)),
        ),
        (c.value = String(_)));
      let At = j();
      (At &&
        (s("#detail127").textContent =
          At.side +
          " \xB7 " +
          At.health +
          " HP \xB7 " +
          (At.type==="Ravager"?"Pounce / claws":At.type==="Spitter"?"Spit / swipe":At.type==="Lurker"?"Swipe":At.type==="Cinderback"?"Claws":jt[At.slot].name +
          " / " +
          At.ammo) +
          (At.mode ? " \xB7 " + At.mode : "")),
        refreshCampaignActors(ct.campaignActors||[]),
        refreshDesk());
      ((s("[data-do=pause]").textContent = w.paused ? "Resume" : "Pause"),
        Dt());
    }
    const save193=s('#server193')
    if(save193&&save193.textContent!==w.saveStatus){
     save193.textContent=w.saveStatus
     save193.style.color=/conflict|failed|rejected/i.test(w.saveStatus)?'#ff936d':'#86cdbc'
    }
    if(!Ut){tip175.hidden=true;closePopup()}
    for(const [selector,value] of [['#day175',+!!w.grid.day],['#rain175',w.grid.rain||0],['#temp185',w.grid.temp??'auto'],['#rad190',w.grid.radiation||'local'],['#air189',w.grid.air||'local'],['#cistern189',+!!w.grid.cleanCistern]]){
      const box=s(selector);if(document.activeElement!==box&&box.value!==String(value))box.value=String(value)
    }
    const nav175=document.getElementById('fieldNav')
    if(nav175&&h.parentNode!==nav175){nav175.append(h);h.onclick=()=>{h.blur();Y('top')}}
    mt = Ut;
    const current137=w.players.find(t=>t.id===w.id),badge=s('#stance137')
    badge.hidden=Ut||!current137||(!current137.crouch&&!current137.prone)
    const stance=current137?.prone?'PRONE · Z Stand':'CROUCH · C Stand'
    if(badge.textContent!==stance)badge.textContent=stance
    let Bt = w.players.find((It) => It.id === w.id),
      ce = JSON.stringify([
        w.turn,
        w.round,
        w.order,
        w.calls,
        Bt?.fast,
        Bt?.slow,
        !!Bt?.watch,
        !!Bt?.push,
        Bt?.jam,
        Bt?.aimed,
        w.paused,
        Ut,
        ct?.preview,
      ]);
    if (V !== ce) {
      if (((V = ce), a.replaceChildren(), w.paused)) a.textContent = "PAUSED";
      else if (w.turn >= 0)
        for (let It of w.order) {
          let At = document.createElement("button");
          ((At.textContent =
            (It === w.turn ? "R" + w.round + " \u25B8 " : "") + w.calls[It]),
            It === w.turn && (At.className = "on"),
            Ut ? (At.dataset.id = It) : (At.disabled = !0),
            a.append(At));
        }
      ((l.hidden =
        Ut || ct?.preview || (w.turn !== w.id && !Bt?.jam) || w.paused),
        (l.innerHTML =
          [["Fast",Bt?.fast],["Slow",Bt?.slow]].map(([name,ready])=>'<span class="'+(ready?'':'used')+'" title="'+(ready?'Available':'Spent')+'">'+name+'</span>').join('')+
          (Bt?.jam
            ? '<button data-do="clearJam"><kbd>U</kbd> Clear jam</button>'
            : '<button data-do="aim"><kbd>L</kbd> Aim</button> <button data-do="watch"><kbd>O</kbd> Watch</button>') +
          (Bt?.push ? ' <button data-do="push"><kbd>P</kbd> Push</button>' : "") +
          ' <button data-do="end"><kbd>E</kbd> End turn</button>'));
    }
  };
}
var Ds={flak:{name:"Flak jacket",level:1},helmet:{name:"Helmet",level:1},vest:{name:"Plate vest",level:2}};function On(i,t,e,r,s=()=>1+Math.floor(Math.random()*6),n=0){let o=["Leg","Torso","Torso","Torso","Arm","Head"][s()-1],a=o==="Head"?"helmet":o==="Torso"?"vest":null,l=a&&i[a]||0,h=[1,5,6,7,8].includes(t)?1:0,c=o==="Leg"||o==="Torso"?n:0,u=l+c?l+c+h:0,d=e+r-1,f=u>=e+2?0:Math.max(0,d-u),p=!!(l&&f&&s()===1);p&&i[a]--;let x=o.toUpperCase()+(c?" \xB7 COVER":"")+" \xB7 "+(f?"-"+f+" HP":"DEFLECTED")+(l?" \xB7 "+(d-f)+" stopped":"")+(p?" \xB7 "+a+(i[a]?" damaged":" broken"):"");return{location:o,damage:f,wear:p,text:x}}function Ln(i,t,e=36){let r=t.x-i.x,s=t.y-i.y,n=Math.hypot(r,s);return n<=e&&ke(i.x,i.y,Math.atan2(s,r),n)>=n-.001}function Ga(i,t){let e=t.x-i.x,r=t.y-i.y;return Ln(i,t)&&e*Math.cos(i.a)+r*Math.sin(i.a)>=.35*Math.hypot(e,r)}function eh(i,t){let e=t.a??(t.id===5?Math.PI:0);return(i.x-t.x)*Math.cos(e)+(i.y-t.y)*Math.sin(e)<-1}function tp(i,t,e){let r=eh(i,t),n=(i.prone?[8,6]:r?[12,12]:[10,8]).map(a=>1+Math.floor(Math.random()*a)).reduce((a,l)=>a+(l>=10?2:l>=6?1:0),0);if(t.a=Math.atan2(i.y-t.y,i.x-t.x),!n)return"Evaded";if(e){let a=r||t.hp<=2?1:2;return n<a?"Resisted \xB7 weaken or flank":(t.ko=!0,"Unconscious")}let o=On(t,-1,1,n);return t.hp=Math.max(0,t.hp-o.damage),t.hp||(t.ko=!0),t.ko?"Unconscious":o.text}function ep(i){let t=i.drag,e=i.x-t.x,r=i.y-t.y,s=Math.hypot(e,r);if(s<31)return!0;let n=Math.min(s-31,1.25),o=t.x+e*n/s,a=t.y+r*n/s;return!Ln(i,t,40)||he.some(([l,h,c,u])=>o>l-8&&o<l+c+8&&a>h-8&&a<h+u+8)?s<37:(t.x=o,t.y=a,t.a=Math.atan2(r,e)+Math.PI/2,!0)}var rp=[0,180,60,20],ip=[0,24,6,1];function sp(){return{bleed:0,remaining:0,wound:"",dead:!1,tried:[],locked:!1,carrying:-1,rider:-1,notice:"",until:0}}function Oe(i,t){i.notice=t,i.until=performance.now()+3500}function rh(i,t,e=0){let r=[8,8];for(;e<0;)r[0]>r[1]?r[0]-=2:r[1]-=2,e++;e>0&&(r[0]=10);let s=r.map(o=>1+Math.floor(Math.random()*o)),n=s.reduce((o,a)=>o+(a>=10?2:a>=6?1:0),0);return Oe(i,t+"  "+s.join(" / ")+"  \xB7  "+(n?n+" success":"failed")),n}function np(i){let t=h=>i.get(h)?.p;function e(h){let c=t(h.carrying),u=t(h.rider);c&&(c.rider=-1),u&&(u.carrying=-1),h.rider=h.carrying=-1}function r(h){h.locked=!1,rh(h,"Stamina")||(e(h),h.dead=!0,h.health=h.bleed=0,h.prone=!0,h.action=null,h.light=h.nv=!1,h.vx=h.vy=0)}function s(h,c,u=!1){h.bleed&&(h.remaining-=c/(u?ip:rp)[h.bleed],h.remaining<=0&&(h.remaining=1,r(h)))}function n(h,c,u,d=null){h.dead||(e(h),h.health=Math.max(0,h.health-c),h.action=null,h.vx=h.vy=0,h.wound=d||["Leg","Torso","Torso","Torso","Arm","Head"][Math.floor(Math.random()*6)],u&&!h.bleed&&(h.bleed=3,h.remaining=1,h.locked=!1),h.health||(h.prone=!0,h.light=h.nv=!1,h.tried=[],h.search=-1),Oe(h,h.wound+" hit \xB7 \u2212"+c))}function o(h,c){return!c||c.dead||c.rider>=0?!1:Math.hypot(h.x-c.x,h.y-c.y)<=46}function a(h,c,u,d,f,p){let x=h.p;if(!o(x,c)||!p(c)||x.carrying>=0||x.action||!x.health)return;if(u==="carry"){if(c.health||x.prone)return;if(c.bleed&&!rh(x,"Move casualty")&&r(c),c.dead){Oe(x,"Casualty died in transit");return}x.vx=x.vy=0,x.action={name:"lift",start:f,duration:680,progress:0,angle:Math.atan2(c.y-x.y,c.x-x.x),reach:Math.hypot(c.x-x.x,c.y-x.y)},x.carrying=c.id,c.rider=x.id,c.x=x.x,c.y=x.y;return}if(d>=0&&!x.slow){Oe(x,"Slow action spent");return}let m=u==="stabilize";if(m){if(!c.bleed)return;if(c.locked){Oe(x,"Wait for the next death save");return}}else{if(c.health)return;if(c.tried.includes(h.key)){Oe(x,"Another medic needed");return}}d>=0&&(x.slow=!1),x.vx=x.vy=0,x.action={name:u,target:c.id,stage:c.bleed,start:f,duration:m?[0,4800,3e3,1400][c.bleed]:1600,progress:0}}function l(h,c,u){let d=t(c.target),f=i.get(h.id);if(!o(h,d)||!u(d)||!h.health)return;let p=c.name==="stabilize";if(p?!d.bleed||d.locked||d.bleed!==c.stage:d.health||d.tried.includes(f.key))return;let x=h.bag.med>0;x&&!--h.bag.med&&delete h.bag.med;let m=rh(h,"Medical Aid",(x?1:0)-(d===h?2:0));p?m?(d.bleed--,d.remaining=1):d.locked=!0:(d.tried.push(f.key),m&&(d.health=Math.min(4,m),d.ko=!1)),d!==h&&Oe(d,h.notice)}return{hit:n,release:e,tick:s,act:a,finish:l,save:r}}function Nn(i,t){return i.bleed?["","SHIFT","STRETCH","ROUND"][i.bleed]+" \xB7 "+Math.ceil(i.remaining*(t<0?rp:ip)[i.bleed])+(t<0?"s":"r"):""}var Ni={damagedVest:["Damaged plate vest","AL1"],scoutPack:["Scout pack","SCT"],fieldPack:["Field pack","PACK"],expeditionPack:["Expedition pack","EXP"],suppressor:["Suppressor","SUP"],...rig173?.garments,...rig173?.medicalGoods,ak:["AK rounds","7.62",0],pistol:["Mk 23 rounds",".45",1],shell:["870 shells","12G",2],smoke:["Smoke grenade","SMK",4],flare:["Signal flare","FLR",3],food:["Field ration","RAT"],med:["Trauma dressing","MED"],cell:["Dry cell","BAT"],flak:["Flak jacket","AL1"],helmet:["Helmet","AL1"],vest:["Plate vest","AL2"],intel:["Patrol orders","DOC"],parts:["Spare parts","KIT"]},Da=24;function Ua(i){return Object.entries(i).reduce((t,[e,r])=>t+Number(r)*(e==="parts"?2:1),0)}function ih(i=null){let t=[];function e(c,u,d,f,p,x,m){t.push({id:t.length,kind:c,x:u,y:d,w:f,h:p,name:x,stock:m,arms:{},version:0})}for(let[c,u,d,f,p]of es)p==="locker_series"&&e("locker",c,u,d,f,"Service lockers",{helmet:1,cell:2,med:1,pistol:12,flare:1}),p==="field_crate"&&e("crate",c,u,d,f,"Supply crate",{vest:1,ak:30,shell:6,smoke:1,food:2}),p==="toolbox_1"&&e("tools",c,u,d,f,"Toolbox",{parts:2,cell:1,flak:1});e("ground",661,443,12,10,"Field pouch",{ak:15,med:1,helmet:1,vest:1}),e("ground",769,431,12,10,"Loose supplies",{food:1,flare:1});function r(c,u){c.arms[u]={loaded:jt[u].cap,reserve:jt[u].cap*2}}let s=t.filter(c=>c.kind==="locker"),n=t.filter(c=>c.kind==="crate");r(s[0],5),r(s[1],8),r(s[2],12),r(n[0],7),r(n[1],11),r(t.at(-1),10),i&&t.splice(0,t.length,...i);function o(c){let u=t.find(d=>d.body===c.id);if(u){u.x=c.x-13,u.y=c.y-13;return}if(c.id>=5&&!t.some(d=>d.body===c.id))if(e("body",c.x-13,c.y-13,26,26,"T"+(c.id-4)+(c.ko?" \xB7 Unconscious":" \xB7 Dead"),{intel:1,pistol:7,food:1,ak:10}),t.at(-1).body=c.id,c.npc){let d=t.at(-1);d.name=c.name+(c.dead?" \xB7 Dead":" \xB7 Down"),d.stock={...c.bag},c.bag={};for(let f=0;f<jt.length;f++)c.owned[f]&&(d.arms[f]={loaded:c.loaded[f],reserve:c.reserve[f]},c.owned[f]=!1,c.loaded[f]=c.reserve[f]=0);c.ammo=0}else r(t.at(-1),[9,6,7][c.id-5])}function a(c,u,d){let f=Math.max(u.x,Math.min(c.x,u.x+u.w)),p=Math.max(u.y,Math.min(c.y,u.y+u.h)),x=Math.hypot(f-c.x,p-c.y);return x<=35&&!Kc(c,{x:f,y:p},d)&&ke(c.x,c.y,Math.atan2(p-c.y,f-c.x),x)>=x-.01}function l(c,u,d){let f=[],p=[];for(let _ of t){let{stock:v,arms:M,...P}=_,z=!Object.keys(v).length&&!Object.keys(M).length,k={x:_.x+_.w/2,y:_.y+_.h/2},R=_.kind==="ground"&&d(k);_.kind==="ground"&&!z&&R&&p.push(P),!(_.kind==="ground"&&!R&&_.id!==c.search)&&(_.kind==="body"&&!d(k)||!a(c,_,u)||_.kind==="ground"&&z&&c.search!==_.id||f.push({...P,empty:z,preview:_.kind==="ground"?[...Object.keys(M).map(i=>({key:"gun"+i,qty:1})),...Object.entries(v).map(([key,qty])=>({key,qty}))]:undefined}))}let x=_=>Math.hypot(Math.max(0,_.x-c.x,c.x-_.x-_.w),Math.max(0,_.y-c.y,c.y-_.y-_.h));f.sort((_,v)=>Number(_.empty)-Number(v.empty)||x(_)-x(v));let m=f.find(_=>_.id===c.search);return m||(c.search=-1),{ground:p,options:f,arms:m?t[m.id].arms:null,stock:m?t[m.id].stock:null}}function h(c,u,d,f){let p=t.find(_=>_.id===u.source);if(!p||!a(c,p,d)||["body","ground"].includes(p.kind)&&!f({x:p.x+p.w/2,y:p.y+p.h/2}))return;if(u.cmd==="search"){c.search=p.id;return}if(u.version!==p.version||(u.cmd==="quick"?(p.kind!=="ground"||u.item==="all"):c.search!==p.id))return;let x=0,m=u.cmd==="take"||u.cmd==="quick";for(let _=5;_<jt.length;_++)u.item!=="gun"+_&&!(m&&u.item==="all")||(m&&p.arms[_]&&!c.owned[_]?(c.owned[_]=!0,c.loaded[_]=p.arms[_].loaded,c.reserve[_]=p.arms[_].reserve,delete p.arms[_],x++,u.item!=="all"&&(c.slot=_)):!m&&c.owned[_]&&!p.arms[_]&&(p.arms[_]={loaded:c.loaded[_],reserve:c.reserve[_]},c.owned[_]=!1,c.loaded[_]=c.reserve[_]=0,c.slot===_&&(c.slot=0),x++));for(let _ of Object.keys(Ni)){if(u.item!==_&&!(m&&u.item==="all"))continue;let v=Ni[_][2],M=v===void 0?c.bag:Je(v)?c.loaded:c.reserve,P=v??_,z=M[P]||0,k=v===void 0?Math.floor((Da-Ua(c.bag))/(_==="parts"?2:1)):Je(v)?jt[v].cap-z:jt[v].reserve*2-z,R=m?Math.min(p.stock[_]||0,k):-Math.min(z,1);R&&(M[P]=z+R,p.stock[_]=(p.stock[_]||0)-R,p.stock[_]||delete p.stock[_],x++)}c.ammo=c.loaded[c.slot],x&&p.version++}return{snapshot:l,fallen:o,transfer:h,list:t}}var nr=["Iris","Finch","Ash","Pike","Wren"],ap=400;function X2(i,t=!1){return{...Ba(),...sp(),drag:null,stress:0,suppressed:!1,skip:!1,bag:{},helmet:0,plate:!1,vest:0,health:4,energy:60,power:55,owned:jt.map((e,r)=>r<5||t),search:-1,id:i,x:640-i*37,y:448+i%2*26,a:0,prone:!1,action:null,nv:!1,light:!1,left:ap,slow:!0,slot:0,loaded:jt.map((e,r)=>r<5||t?e.cap:0),reserve:jt.map((e,r)=>r<5||t?e.reserve:0),ammo:30,ack:0}}function op(){return[[843,448],[345,429],[608,281]].map(([i,t],e)=>({x:i,y:t,hp:4,helmet:e?1:0,vest:e===2?2:0,id:5+e}))}// Run the same fixed steps as the server on a private copy. Every snapshot
// replaces it, then unacknowledged steering and throttle are replayed.
let crew195=[],offset195=null
function restore195(frame,self){
 const v=frame.tractor
 crew195=[]
 if(!v||v.seats[0]!==self.id&&v.swift?.seats[0]!==self.id)return v
 crew195=frame.players.map(p=>p.id===self.id?self:{...p})
 return {...v,swift:v.swift&&{...v.swift},trailer:{...v.trailer},loose:v.loose.map(item=>({...item}))}
}
function predict195(p,input,turn){
 if(truck173?.seats[0]===p.id||truck173?.swift?.seats[0]===p.id){
  rig173.drive(truck173,p,input,crew195,nearForestBlocks(p.x,p.y,450),turn)
  return 0 // Driving never adds walking distance or footsteps.
 }
 return Hn(p,input,turn)
}
function reconcile195(old,v,reset,id){
 offset195=null
 if(!reset&&old?.swift?.seats[0]===id&&v?.swift?.seats[0]===id){
  const a=old.swift,b=v.swift
  if(Math.hypot(a.x-b.x,a.y-b.y)<36)offset195={swift:{x:a.x-b.x,y:a.y-b.y,a:Math.atan2(Math.sin(a.a-b.a),Math.cos(a.a-b.a))}}
  return
 }
 if(reset||!old||!v||v.seats[0]!==id||old.seats[0]!==id||
    old.trailer.attached!==v.trailer.attached)return
 const delta=(a,b)=>({x:a.x-b.x,y:a.y-b.y,a:Math.atan2(Math.sin(a.a-b.a),Math.cos(a.a-b.a))})
 const d=delta(old,v),t=delta(old.trailer,v.trailer)
 if(Math.hypot(d.x,d.y)<36&&Math.abs(d.a)<.32&&Math.abs(t.a)<.32)offset195={d,t}
}
function Hn(i,t,e){if(truck173){if(rig173.seated(truck173,i.id))return 0;if(rig173.held(truck173,i.id))t=[t[0],t[1],42]}if(i.suppressed||i.health===0||i.action&&["pick","force","strike","takedown","lift","lower","vault","aid","stabilize","exam","dress","splint","treat","purge"].includes(i.action.name))return 0;if(e!==-1&&(i.id!==e||i.left<=0))return i.vx=i.vy=0,0;let load188=truck173?rig173.loadout(truck173,i):{speed:1,drain:1,canRun:true},r=i.x,s=i.y,n=(i.drag||i.carrying>=0||i.prone?2:i.crouch?1.35:1)*(th(i.x,i.y)?1.6:1)/load188.speed,o=!i.drag&&!(i.carrying>=0)&&!i.prone&&!i.crouch&&t[2]===148,a=Kf(i,t[0],t[1],load188.speed*(i.drag?36:i.carrying>=0?42:i.prone?31:i.crouch?52:o&&(i.energy<=0||!load188.canRun)?88:t[2]));if(i.drag&&!ep(i))return i.x=r,i.y=s,i.vx=i.vy=0,0;if((o&&load188.canRun||load188.over)&&i.energy>0&&(i.energy=Math.max(0,i.energy-a*load188.drain/(load188.over?110:40))),e!==-1){if(a>0&&(i.aimed=!1,i.watch=null),a*n>=i.left){let l=i.left/(a*n);i.x=r+(i.x-r)*l,i.y=s+(i.y-s)*l,a=i.left/n,i.vx=i.vy=0}i.left=Math.max(0,i.left-a*n)}return i.distance+=a,a}function lp(i=null,t=!1){let e={off:0,broken:0,locked:!0,forced:!1};Ui(e);let r=ih(),s=Zr.map(S=>S.max),n=[],o=0;Fs(s);function a(S,G,B,A=1){n.push({id:++o,x:Math.round(S.x),y:Math.round(S.y),a:Math.round(G*100)/100,kind:B,amount:A}),n.length>96&&n.shift()}function l(S,G,B){let A=S.x+Math.cos(S.a)*G,D=S.y+Math.sin(S.a)*G,H=Zr.findIndex((J,T)=>s[T]&&A>=J.x-.01&&D>=J.y-.01&&A<=J.x+J.w+.01&&D<=J.y+J.h+.01);if(H<0||G>=B.range)return"CLEAR";let L=Zr[H];if(s[H]=Math.max(0,s[H]-B.damage),a({x:A-Math.cos(S.a)*2,y:D-Math.sin(S.a)*2},S.a,L.material,s[H]?1:4),!s[H]){Fs(s);let J=r.list.find(T=>T.x===L.x&&T.y===L.y&&T.kind==="crate");J&&(J.kind="ground",J.name="Spilled supplies",J.version++)}return L.material.toUpperCase()+" \xB7 "+(s[H]?s[H]+"/"+L.max:"DESTROYED")}let h=0;rs(h);let c=[],u=new Map,d=0,f=-1,p=0,x=0,m=op(),_=[],v=0,M=np(u),P=!1,z=!1,k=0,R=new Map;Oi([]);let mt=null,V=-1e3,N=[],j=!1,nt=0,ht=!1,$=!0,xt=0,Y=8,ut=performance.now(),Dt=S=>S.side||"Crew",w=()=>[...u.values()].map(S=>S.p),ct=S=>String(S||"").replace(/[^\p{L}\p{N} .’'-]/gu,"").slice(0,20),Ut=["Manual","Guard","Patrol","Hostile","Civilian","Passive"],Bt={Rifle:[0,1,1],Scout:[7,0,0],Breacher:[2,2,1],Medic:[1,1,0],Civilian:[1,0,0]};function ce(S,G,B=10){return Number.isFinite(S)&&Number.isFinite(G)&&S>24&&G>24&&S<mapWidth187-24&&G<mapHeight187-24&&!he.some(([A,D,H,L])=>S>A-B&&S<A+H+B&&G>D-B&&G<D+L+B)}function It(S,G=!1){let{x:B,y:A,type:D}=S;if(!Object.hasOwn(Bt,D)||!G&&(!ce(B,A)||w().some(bt=>Math.hypot(bt.x-B,bt.y-A)<21))||w().filter(bt=>bt.npc).length>=24)return;let[H,L,J]=Bt[D],T=G?S.id:Y++;Y=Math.max(Y,T+1);let U={id:T,x:B,y:A,type:D,bag:D==="Medic"?{med:4}:{},name:ct(S.name)||D+" "+(T-7),side:["Crew","Neutral","Enemy"].includes(S.side)?S.side:"Enemy",mode:Ut.includes(S.mode)?S.mode:"Manual",slot:H,vest:L,helmet:J,route:[],npc:!0},b=pe(()=>{},!1,"npc"+T,null,G?S:U);b&&(u.get(T).agent=b,f>=0&&N.push(T))}function At(S,G=!1,B=!1){let A=u.get(S)?.p;!A||S!==0&&!A.npc&&!G||(nt=S,ht=G,$=B,x++)}function Gt(S){let{x:G,y:B,op:A,n:D}=S,H=u.get(D)?.p;if(A==="select"&&At(D,!!S.watch,!!S.top),A==="pause"){let L=performance.now();if(!j)ut=L;else{let J=L-ut;for(let T of w())T.clock=L,T.action&&(T.action.start+=J),T.pinnedUntil&&(T.pinnedUntil+=J);for(let T of c)T.born+=J,T.expires+=J}j=!j,x++}if(A==="place"&&It(S),A==="move"&&H&&ce(G,B)&&!H.action&&H.rider<0&&H.carrying<0&&!H.drag&&(Object.assign(H,{x:G,y:B,vx:0,vy:0}),x++),A==="settings"&&H?.npc&&(Ut.includes(S.mode)&&(H.mode=S.mode),["Crew","Enemy","Neutral"].includes(S.side)&&(H.side=S.side),ct(S.name)&&(nr[H.id]=H.name=ct(S.name)),S.clear&&(H.route=[],H.way=0)),A==="point"&&H?.npc&&ce(G,B)&&H.route.length<12&&(H.route.push({x:G,y:B}),H.mode="Patrol"),A==="remove"&&H?.npc&&!H.action&&(nt===D&&At(0,!1,!0),M.release(H),u.delete(D),f===D&&ue(),N=N.filter(L=>L!==D),x++),A==="earlier"&&N.indexOf(D)>0){let L=N.indexOf(D);N.splice(L,1),N.splice(L-1,0,D)}if(A==="power"&&(e.off^=[1,2,4,8,16].includes(S.bit)?S.bit:16,Ui(e)),A==="gate"&&Number.isInteger(S.gate)&&S.gate>=0&&!!Pr[S.gate]){let L=Pr[S.gate];w().some(J=>Math.abs(J.x-L.x-L.w/2)<L.w/2+12&&Math.abs(J.y-L.y)<L.w+12)||(h^=1<<S.gate,rs(h),S.gate===1&&(e.locked=!1))}if(A==="restore"&&f<0&&Array.isArray(S.data?.units)&&Array.isArray(S.data.layout)&&!w().some(L=>L.carrying>=0||L.drag||L.action)){for(let L of w())L.npc&&u.delete(L.id);At(0,!1,!0),Oi([]);for(let L of S.data.layout.slice(0,64))if(Object.hasOwn(zr,L.type)){let[J,T]=zr[L.type];Gt({op:"paint",type:L.type,height:L.height,base:L.base,x:L.x+J/2,y:L.y+T/2})}for(let L of S.data.units.slice(0,24)){let J=Y;It(L),u.has(J)&&Array.isArray(L.route)&&(u.get(J).p.route=L.route.filter(T=>ce(T.x,T.y)).slice(0,12))}}if(A==="height"&&Number.isFinite(S.height)&&Number.isFinite(S.base)){
 const idx=Jr.findIndex(o=>o.type===S.type&&o.x===G&&o.y===B)
 if(idx>=0&&zr[S.type][2]>=0&&!w().some(p=>obstructs137([G,B,...zr[S.type],0,dim137(S.base,0,0)],p.x,p.y,eye137(p))))
 Oi(Jr.map((obj,i)=>i===idx?{...obj,height:dim137(S.height,120),base:dim137(S.base,0,0)}:obj))
}if(A==="undo"&&Oi(Jr.slice(0,-1)),A==="paint"&&Jr.length<64&&Object.hasOwn(zr,S.type)&&Number.isFinite(G)&&Number.isFinite(B)){let[L,J,T]=zr[S.type],U=Math.round(G-L/2),b=Math.round(B-J/2);if(U<12||b<12||U+L>=mapWidth187-12||b+J>=mapHeight187-12||T>=0&&(w().some(bt=>bt.x>U-12&&bt.x<U+L+12&&bt.y>b-12&&bt.y<b+J+12)||he.some(([bt,be,K,Rt])=>U<bt+K&&U+L>bt&&b<be+Rt&&b+J>be)))return;Oi([...Jr,{type:S.type,x:U,y:b,height:S.height,base:S.base}])}}function ye(S,G){if(S.action||S.suppressed||!S.health||!S.ammo||S.jam||Je(S.slot)||!G.health||Dt(S)===Dt(G))return!1;let B=Math.hypot(G.x-S.x,G.y-S.y),A=jt[S.slot];if(B>A.range||!Fe(S,G,w(),c)||!visible137(S,G,gun137(S),gun137(G)))return!1;let D=Math.atan2(G.y-S.y,G.x-S.x);if(S.watch&&Math.cos(D-S.watch.a)<.86||w().some(T=>T!==S&&T!==G&&T.health&&Math.hypot(T.x-S.x,T.y-S.y)<B&&Math.abs((T.y-S.y)*Math.cos(D)-(T.x-S.x)*Math.sin(D))<10&&(T.x-S.x)*Math.cos(D)+(T.y-S.y)*Math.sin(D)>0))return!1;S.watch=null,S.a=D,S.loaded[S.slot]=--S.ammo;let H=Q(S,B,G),L=st(H),J=L?ee(G,S.slot,L,S):"MISS";return _.push({serial:++v,id:S.id,x:S.x,y:S.y,slot:S.slot,a:D,len:B,dice:H,label:J}),!0}let st=S=>S.reduce((G,B)=>G+ +(B>=6)+ +(B>=10),0),ft=S=>1+Math.floor(Math.random()*S);function Q(S,G,B){let A=(G>jt[S.slot].range*.65?2:0)+(B&&th(B.x,B.y)==="brush"?2:0);return(S.sides||[10,8]).map(D=>ft(Math.max(6,D-A+(S.aimed?2:0)>12?12:D-A+(S.aimed?2:0))))}function wt(S){if(S-xt<48)return;let G=Math.min(120,S-xt);xt=S;for(let B of w()){if(!B.npc||!B.health||B.suppressed||B.action||B.rider>=0||!$&&!ht&&nt===B.id||["Manual","Passive"].includes(B.mode)||f>=0&&f!==B.id)continue;let A=L=>Math.hypot(B.x-L.x,B.y-L.y),D=w().filter(L=>L.health&&Dt(L)!==Dt(B)&&Dt(L)!=="Neutral"&&Fe(B,L,w(),c)).sort((L,J)=>A(L)-A(J))[0],H=B.mode==="Patrol"?B.route[B.way||0]:null;if(D&&B.mode==="Civilian")H={x:2*B.x-D.x,y:2*B.y-D.y};else if(D&&Dt(B)!=="Neutral"){if(B.a=Math.atan2(D.y-B.y,D.x-B.x),A(D)<=jt[B.slot].range){B.vx=B.vy=0,S>=(B.fireAt||0)&&B.slow&&ye(B,D)&&(B.fireAt=S+2600,f>=0&&(B.slow=!1));continue}B.mode==="Hostile"&&(H=D)}if(H&&B.mode!=="Guard"){if(A(H)<9){B.way=((B.way||0)+1)%Math.max(1,B.route.length);continue}B.a=Math.atan2(H.y-B.y,H.x-B.x);for(let L=0;L<G*.12;L++)Hn(B,[Math.cos(B.a),Math.sin(B.a),42],f)}}}let _t="",vt=i?"Saved":"Session";if(i)try{let S=i.read();if(S){let G=JSON.parse(S);if(G.version!==115)throw Error("Unknown save");for(let[B,A]of G.profiles)R.set(B,A);mt=G.units,Oi(G.layout||[]),e=G.grid,Ui(e),s=G.integrity,n=G.marks,o=n.at(-1)?.id||0,Fs(s),r=ih(G.list),m=G.bots,h=G.doors,rs(h),_t=S}}catch{vt="Save unavailable",i=null}function Tt(S=!0){if(!S&&performance.now()-V<900)return;V=performance.now();for(let B of u.values()){if(B.dummy||B.p.npc)continue;let{bleed:A,remaining:D,locked:H,dead:L,wound:J,tried:T,bag:U,health:b,energy:bt,power:be,owned:K,loaded:Rt,reserve:me,slot:Ce}=B.p;R.set(B.key,{sheetVersion:B.version,x:B.p.x,y:B.p.y,a:B.p.a,jam:B.p.jam,stress:B.p.stress,plate:B.p.plate,helmet:B.p.helmet,vest:B.p.vest,bleed:A,remaining:Math.ceil(D*100)/100,locked:H,dead:L,wound:J,tried:T,bag:U,health:b,energy:Math.ceil(bt*10)/10,power:Math.ceil(be),owned:K,loaded:Rt,reserve:me,slot:Ce})}if(!i)return;let G=JSON.stringify({version:115,layout:Jr,units:w().filter(B=>B.npc).map(({clock:B,fireAt:A,action:D,drag:H,watch:L,push:J,...T})=>({...T,rider:-1,carrying:-1,ack:0})),grid:e,integrity:s,marks:n,profiles:[...R],list:r.list,bots:m,doors:h});if(G!==_t)try{i.write(G),_t=G,vt="Saved"}catch{vt="Save failed"}}function Ot(S,G){let B=Math.max(0,G-(S.clock??G));S.clock=G,f<0&&S.suppressed&&G>=S.pinnedUntil&&(S.suppressed=S.skip=!1),f<0&&M.tick(S,B/1e3),S.until&&G>S.until&&(S.notice=""),(S.nv||S.light)&&(S.power=Math.max(0,S.power-B*((S.light?1:0)+(S.nv?2:0))/1e4),S.power||(S.nv=S.light=!1));let A=S.action;if(A){if(A.progress=Math.min(1,(G-A.start)/A.duration),A.name==="vault"){let D=A.progress*A.progress*(3-2*A.progress);S.x=A.x+A.dx*D,S.y=A.y+A.dy*D,S.a=A.angle}if(["strike","takedown"].includes(A.name)&&!A.resolved&&A.progress>=.46){A.resolved=!0;let D=u.get(A.target)?.p,H=D?.npc?{...D,hp:D.health}:m.find(L=>L.id===A.target);if(H?.hp&&!H.ko&&Ln(S,H)){let L=H.hp,J=tp(S,H,A.name==="takedown");H.hp<L&&a(H,A.angle,"blood",1),A.landed=J!=="Evaded"&&J.indexOf("Resisted")!==0,Oe(S,J),D?(D.health=H.ko?0:H.hp,D.a=H.a,D.health||(D.prone=!0,D.action=null,D.vx=D.vy=0,D.ko=!0,r.fallen(D))):H.ko&&r.fallen(H)}else Oe(S,"Out of reach")}if(A.progress>=1){if((A.name==="pick"||A.name==="force")&&e.locked&&Cr(S)===1){if(e.locked=!1,e.forced=A.name==="force",e.forced){a({x:859,y:332},Math.PI/2,"wood",4);let D=w().find(H=>H.npc);D?.health&&(D.a=Math.atan2(S.y-D.y,S.x-D.x))}Oe(S,e.forced?"Lock broken \xB7 Space to open":"Unlocked \xB7 Space to open")}if(A.name==="lower"){let D=u.get(S.carrying)?.p;if(D){let H=Di(S,A.angle);if(!H){Oe(S,"Blocked \xB7 turn toward open ground"),S.action=null;return}D.x=S.x+H*Math.cos(A.angle),D.y=S.y+H*Math.sin(A.angle),M.release(S)}}(A.name==="aid"||A.name==="stabilize")&&M.finish(S,A,D=>Fe(S,D,[],c)),A.name==="reload"&&(S.reserve[S.slot]-=A.amount,S.ammo+=A.amount,S.loaded[S.slot]=S.ammo),A.name==="throw"&&c.push({born:G,id:++v,slot:S.slot,x:A.tx,y:A.ty,expires:G+(S.slot===3?22e3:14e3),until:p+2}),S.action=null}}}function se(S,G){let B=Math.atan2(G.y-S.y,G.x-S.x),A=Math.hypot(G.x-S.x,G.y-S.y);return !visible137(S,G,gun137(S),eye137(G)*.44)&&visible137(S,G,gun137(S),gun137(G))?2:0}function ee(S,G,B,A){let D=On(S,G,jt[G].damage,B,void 0,se(A,S));a(S,A.a,D.damage?"blood":"plate",D.damage>=S.health?4:D.damage),D.damage&&M.hit(S,D.damage,D.damage>=3,D.location);let H=S.health>0,L=[...u.values()].filter(U=>!U.dummy&&U.p.health>0).map(U=>U.p),J=L.some(U=>U!==S&&Fe(S,U,L,c)),T=H&&Math.floor(Math.random()*8)+1<6&&(!J||Math.floor(Math.random()*6)+1<6);return T&&(S.stress++,S.prone=!0,S.vx=S.vy=0,S.drag=null,S.action=null,M.release(S),S.suppressed=!0,S.skip=!0,S.pinnedUntil=performance.now()+2e3),Oe(S,D.text+(T?" \xB7 Suppressed":H?" \xB7 Steady":"")),D.text}function Vt(S){let G=m[0];if(!z||!G?.hp||G.ko)return;if(G.pinned){G.pinned=!1,k=S+5200;return}k=S+5200;let B=[...u.values()].filter(J=>!J.dummy&&J.p.health).map(J=>J.p),A=J=>Math.hypot(J.x-G.x,J.y-G.y),D=B.filter(J=>A(J)<=300&&visible137(G,J,gun137(G),gun137(J))&&Fe({...G,a:G.a??Math.PI,nv:!0},J,B,c)).sort((J,T)=>A(J)-A(T))[0];if(!D)return;G.a=Math.atan2(D.y-G.y,D.x-G.x);let H=[1+Math.floor(Math.random()*10),1+Math.floor(Math.random()*8)],L=H.reduce((J,T)=>J+Math.floor(T/6)+ +(T===10),0);L&&ee(D,0,L,G),_.push({serial:++v,id:G.id,slot:0,x:G.x,y:G.y,a:G.a,len:A(D),dice:H,label:L?"HIT":"MISS"})}function St(){let S=j?ut:performance.now();if(j||wt(S),!j)for(let B of u.values())Ot(B.p,S);!j&&f<0&&S>=k&&z&&Vt(S);for(let{p:B}of u.values()){if(B.health||(B.drag=null,B.watch=null),B.npc&&B.dead&&r.fallen(B),B.drag){let A=u.get(B.drag.id)?.p||m.find(D=>D.id===B.drag.id);A&&(!A.ko&&Math.hypot(A.x-(A.sx??A.x),A.y-(A.sy??A.y))>11&&(a(A,B.drag.a,"smear"),A.sx=A.x,A.sy=A.y),!A.ko&&A.sx==null&&(A.sx=A.x,A.sy=A.y),Object.assign(A,B.drag),A.downAngle=B.drag.a,r.fallen(A))}if(B.rider>=0){let A=u.get(B.rider).p;B.x=A.x,B.y=A.y,B.a=A.a}}c=c.filter(B=>f<0?S<B.expires:p<B.until),Tt(!1);let G=[...u.values()].map(B=>B.p);for(let[B,A]of u){if(A.p.npc)continue;let D=A.gm&&u.get(nt)||A,H=D.p.id,L=K=>K===D.p||Fe(D.p,K,G,c),J=c.filter(K=>{let Rt=Math.hypot(K.x-D.p.x,K.y-D.p.y);return Rt<=(D.p.nv?390:315)&&ke(D.p.x,D.p.y,Math.atan2(K.y-D.p.y,K.x-D.p.x),Rt,eye137(D.p),12)>=Rt-.001}).map(({x:K,y:Rt,id:me,slot:Ce,born:Ae,expires:Mr})=>({x:K,y:Rt,id:me,slot:Ce,age:S-Ae,fade:f<0?Math.min(1,(Mr-S)/800):1})),T=G.filter(L).map(K=>K===D.p?{...K,tried:void 0}:{drag:K.drag?{id:K.drag.id}:null,health:K.health,dead:K.dead,rider:K.rider,carrying:K.carrying,bleed:K.bleed,remaining:K.remaining,wound:K.wound,locked:K.locked,attempted:K.tried.includes(D.key),npc:K.npc,side:K.side,id:K.id,slot:K.slot,x:K.x,y:K.y,vx:K.vx,vy:K.vy,distance:K.distance,a:K.a,light:K.light,prone:K.prone,crouch:K.crouch,action:K.action?{name:K.action.name,landed:K.action.landed,rise:K.action.rise,angle:K.action.angle,reach:K.action.reach,progress:K.action.progress,duration:K.action.duration,empty:K.action.empty,amount:K.action.amount,...K.action.name==="throw"&&L({x:K.action.tx,y:K.action.ty})?{tx:K.action.tx,ty:K.action.ty}:{}}:null}),U=_.filter(K=>T.some(Rt=>Rt.id===K.id)||m.some(Rt=>Rt.id===K.id&&L(Rt))).map(K=>{let{id:Rt,x:me,y:Ce,a:Ae,len:Mr}=K,hr={x:me+Math.cos(Ae)*Mr,y:Ce+Math.sin(Ae)*Mr},O=L(hr),yt=O?Mr:Math.min(120,ke(me,Ce,Ae));return Rt===H?{id:Rt,slot:K.slot,x:me,y:Ce,a:Ae,len:yt,dice:K.dice,label:O?K.label:"UNCONFIRMED"}:{id:Rt,slot:K.slot,x:me,y:Ce,a:Ae,len:yt}}),b=new Set(T.map(K=>K.id)),bt=nr.map((K,Rt)=>A.gm||b.has(Rt)?K:"Unknown"),be=A.gm?{overview:$,preview:ht,control:nt,units:G.map(K=>({id:K.id,x:K.x,y:K.y,a:K.a,health:K.health,side:Dt(K),mode:K.mode,type:K.type,slot:K.slot,ammo:K.ammo,route:K.route,npc:K.npc,watch:K.watch,slow:K.slow,left:K.left,fast:K.fast,stress:K.stress}))}:null;A.send({desk:be,calls:bt,order:N.filter(K=>A.gm||b.has(K)),paused:j,layout:Jr,grid:e,integrity:s,sequence:o,marks:n.filter(L),hostile:z,live:P,saveStatus:vt,loot:r.snapshot(D.p,c,L),doors:h,fields:J,players:T,online:G.filter(K=>!K.npc).length-+!!u.get(4)?.dummy,turn:f,round:p,epoch:x,resetID:d,bots:m.filter(K=>L(K)||D.p.drag?.id===K.id),events:U,id:H,gm:A.gm})}_=[]}function ue(){let S=w().filter(L=>!L.dead&&!u.get(L.id).dummy&&L.health>0).map(L=>L.id);if(f<0){N=S;for(let L=N.length-1;L>0;L--){let J=ft(L+1)-1;[N[L],N[J]]=[N[J],N[L]]}}let G=N.filter(L=>S.includes(L)),B=N.indexOf(f),A=f<0,D=A?G[0]:G.find(L=>N.indexOf(L)>B);f>=0&&D===void 0&&Vt(performance.now()),(D===void 0||f<0)&&p++,f=D??G[0]??-1;let H=u.get(f)?.p;if(u.get(4)?.dummy&&p>1&&f===G[0]&&M.tick(u.get(4).p,1,!0),H){if(H.fast=!0,H.watch=null,H.aimed=!1,H.push=null,H.suppressed=!!H.skip,H.skip=!1,!A)for(let L of w())!L.health&&L.bleed&&f===G[0]&&M.tick(L,1,!0);A||M.tick(H,1,!0),H.movedRisk=!1,H.left=H.suppressed?0:ap,H.slow=!H.suppressed}for(let{p:L}of u.values())L.vx=L.vy=0;x++}function pe(S,G=!1,B="",A=null,D=null){let H=D?D.id:G?u.has(0)?-1:0:[1,2,3,4].find(U=>!u.has(U))??-1;if(H<0)return null;let L=G?"gm-"+(A?.id||"local"):B?"player-"+B:"seat-"+H;if([...u.values()].some(U=>U.key===L))return null;A?.version&&A.version!==R.get(L)?.sheetVersion&&R.delete(L);let J=Object.assign(X2(H,t||!!D),{fast:!0,health:4-Math.max(0,Math.min(4,Number(A?.damage)||0)),stress:Math.max(0,Math.min(6,Number(A?.stress)||0))},R.get(L)||{},D||{});if(D&&(J.owned=jt.map((U,b)=>b===J.slot||b===1),nr[H]=D.name),A){if(nr[H]=ct(A.name)||"Operator",J.sides=[A.agility,A.ranged].map((U,b)=>({A:12,B:10,C:8,D:6})[U]||[10,8][b]),A.gear&&!R.has(L)){let U=A.gear;for(let b of["bag","helmet","vest","plate","owned","reserve","loaded","slot"])U[b]!=null&&(J[b]=U[b])}if(!R.has(L)&&A.arms?.length&&!A.gear){let U=A.arms.findIndex(bt=>bt>=0),b=new Set;if(A.arms.forEach((bt,be)=>{bt>=0&&!b.has(bt)&&(b.add(bt),J.owned[bt]=!0,J.loaded[bt]=Math.min(jt[bt].cap,A.ammo[be]),J.reserve[bt]=jt[bt].reserve)}),U>=0){let bt=A.arms[U];J.slot=bt,J.owned[bt]=!0,J.loaded[bt]=Math.min(jt[bt].cap,A.ammo[U])}}}if(!D&&(!ce(J.x,J.y,9)||w().some(U=>Math.hypot(J.x-U.x,J.y-U.y)<18)))for(let U=0;U<200;U++){let b=640+(U%15-7)*23,bt=448+(Math.floor(U/15)-6)*23;if(ce(b,bt)&&!w().some(be=>Math.hypot(b-be.x,bt-be.y)<22)){J.x=b,J.y=bt;break}}J.health||(J.prone=!0),J.ammo=J.loaded[J.slot];let T={key:L,version:A?.version,file:A?.id,p:J,send:S,gm:G,credit:36,last:performance.now(),shot:-500};if(u.set(H,T),!D&&f>=0&&!N.includes(H)&&N.push(H),G){let U=mt??op().map((b,bt)=>({...b,type:["Rifle","Scout","Breacher"][bt],name:["Rail guard","Lookout","Dispatcher"][bt]}));m=[];for(let b of U)It(b,!!mt)}return D||St(),{leave(){M.release(T.p),Tt(),u.delete(H)&&(nt===H&&At(0,!1,!0),f===H&&ue(),N=N.filter(U=>U!==H),St())},receive(U){if(!U||u.get(H)!==T)return;if(G&&U.cmd==="desk"){Gt(U),St();return}if(G&&!["mode","end","live"].includes(U.cmd)){if($||ht)return;if(nt!==0)return u.get(nt)?.agent?.receive(U)}if(j)return;if(U.cmd==="say"){if(typeof U.text!="string"||U.text.length>200)return;let O=U.text.replace(/[\u0000-\u001f\u007f-\u009f]/g," ").trim();if(O)for(let yt of u.values())yt.send({chat:{id:H,text:O}});return}if(U.epoch!==x)return;let b=T.p,bt=performance.now();if(Ot(b,bt),G&&U.cmd==="hostile"){z=!z,k=bt+3200,St();return}if(G&&U.cmd==="live"){P=!P,St();return}if(U.cmd==="shut"){b.search=-1,St();return}if((U.cmd==="mode"||U.cmd==="end")&&[...u.values()].some(O=>O.p.action))return;if(U.cmd==="mode"&&G){if(f<0){p=0,ue();for(let O of c)O.until=p+2*(O.expires-bt)/(O.slot===3?22e3:14e3)}else{for(let O of c)O.expires=bt+(O.until-p)*(O.slot===3?11e3:7e3);f=-1,N=[];for(let{p:O}of u.values())O.fast=O.slow=!0,O.watch=O.push=null;for(let O of u.values())O.p.suppressed&&(O.p.pinnedUntil=bt+2e3);x++}St();return}if(U.cmd==="end"&&f>=0&&(f===H||G)){ue(),St();return}if(!b.health||b.suppressed)return;if(b.action?.name!=="vault"&&Number.isFinite(U.a)&&(b.a=U.a),U.cmd==="lamp"||U.cmd==="nv"){if(!b.power)return;U.cmd==="lamp"?b.light=!b.light:b.nv=!b.nv,St();return}if(f!==-1&&f!==H)return;if(U.cmd==="input"&&Array.isArray(U.steps)&&U.steps.length<=36){T.credit=Math.min(48,T.credit+(bt-T.last)*.12),T.last=bt;for(let O of U.steps){if(!Array.isArray(O)||![-1,0,1].includes(O[0])||![-1,0,1].includes(O[1])||![42,88,148].includes(O[2])||O[3]!==b.ack+1)break;if(b.ack++,T.credit>=1){let yt=Hn(b,O,f);if(yt&&f>=0){b.watch=null,b.aimed=!1;for(let Zt of w())if(Zt.watch&&ye(Zt,b)&&(!b.health||b.suppressed))break}yt&&b.bleed&&b.distance-(b.bledAt??-20)>16&&(a(b,b.a,"smear"),b.bledAt=b.distance),yt&&b.bleed&&!b.movedRisk&&(b.movedRisk=!0,M.save(b)),!yt&&f<0&&(b.movedRisk=!1),T.credit--}}}if(b.action||U.cmd==="input")return;if(U.cmd==="push"&&b.push){let O=b.push;b.push=null;let yt=u.get(O.id)?.p;if(!yt?.health||O.epoch!==x||O.slot!==b.slot||Math.hypot(yt.x-O.x,yt.y-O.y)>1||!Fe(b,yt,w(),c))return;let Zt=O.dice.map((Es,Ea)=>Es===1?Es:ft((b.sides||[10,8])[Ea])),Ze=st(Zt);b.stress++,Zt.filter(Es=>Es===1).length>=2&&(b.jam=!0),Oe(b,(Ze?ee(yt,b.slot,Ze,b):"Miss")+(b.jam?" \xB7 JAM":" \xB7 Pushed")),St();return}if(["aim","watch","clear"].includes(U.cmd)){if(f<0&&U.cmd!=="clear"||f>=0&&!b.fast||Je(b.slot))return;if(U.cmd==="clear"){if(!b.jam)return;b.jam=!1}if(U.cmd==="aim"&&(b.aimed=!0),U.cmd==="watch"){if(!b.slow||!b.ammo||b.jam)return;b.watch={a:b.a},b.slow=!1}f>=0&&(b.fast=!1),St();return}if((U.cmd==="prone"||U.cmd==="crouch")&&!canPose137(b,U.cmd))return;if(f>=0&&["equip","prone","crouch"].includes(U.cmd)){if(U.cmd==="equip"&&(!Number.isInteger(U.slot)||!b.owned[U.slot]||b.slot===U.slot)||!b.fast)return;b.fast=!1}if(U.cmd==="drag"&&b.drag){b.drag=null,St();return}if(b.drag)return;if(b.carrying<0&&U.cmd==="drag"){let O=w().find(yt=>yt.npc&&yt.id===U.slot&&!yt.health);O&&!b.prone&&Ln(b,O,36)&&Fe(b,O,[],c)&&![...u.values()].some(yt=>yt.p.drag?.id===O.id)?(b.drag={id:O.id,x:O.x,y:O.y,a:O.a??1.1},b.search=-1):Oe(b,b.prone?"Stand first [Z]":"Move closer or check grip"),St();return}if(b.carrying<0&&["strike","takedown"].includes(U.cmd)){let O=w().find(yt=>yt.npc&&yt.id!==H&&yt.id===U.slot&&yt.health);if(f>=0&&!b.slow){Oe(b,"Slow action spent"),St();return}if(!O||!Ga(b,O)||!Fe(b,O,[],c)){Oe(b,"Face a nearby enemy"),St();return}f>=0&&(b.slow=!1),b.vx=b.vy=0,b.action={name:U.cmd,angle:Math.atan2(O.y-b.y,O.x-b.x),target:O.id,progress:0,start:bt,duration:U.cmd==="strike"?490:790},St();return}if(U.cmd==="drop"){if(b.carrying>=0){if(b.vx=b.vy=0,!Di(b,b.a)){Oe(b,"Blocked \xB7 turn toward open ground"),St();return}b.action={name:"lower",start:bt,duration:540,progress:0,angle:b.a,reach:Di(b,b.a)}}St();return}if(b.carrying>=0&&U.cmd!=="door")return;if(["aid","stabilize","carry"].includes(U.cmd)){M.act(T,u.get(U.slot)?.p,U.cmd,f,bt,O=>Fe(b,O,[],c)),St();return}if(U.cmd==="repair"&&f<0&&b.plate&&b.vest===1&&b.bag.parts){--b.bag.parts||delete b.bag.parts,b.vest=2,Oe(b,"Plate patched"),St();return}if(U.cmd==="wear"&&(U.item==="helmet"||U.item==="vest"||U.item==="flak")){let O=U.item,yt=O==="flak"?"vest":O;if(b[yt]>=Ds[O].level||!b.bag[O]||f>=0&&!b.slow)return;b[yt]=Ds[O].level,yt==="vest"&&(b.plate=O==="vest"),--b.bag[O]||delete b.bag[O],f>=0&&(b.slow=!1),Oe(b,Ds[O].name+" fitted"),St();return}if(U.cmd==="use"){let O=U.item;if(!["food","cell"].includes(O)||!(b.bag[O]>0))return;let yt=O==="food"?"energy":"power",Zt=100;if(b[yt]>=Zt)return;b[yt]=Math.min(Zt,b[yt]+50),--b.bag[O]||delete b.bag[O],St();return}if(["search","take","store","quick"].includes(U.cmd)){r.transfer(b,U,c,O=>Fe(b,O,[...u.values()].map(yt=>yt.p),c)),St();return}if(U.cmd==="switch"){let O=Gs(b);if(O<0||U.slot!==O||U.expected!==e.off||b.carrying>=0)return;e.off^=is[O].bit,Ui(e),St();return}if(U.cmd==="door"||U.cmd==="force"){if(Cr(b)===1&&e.locked){if(b.carrying>=0||U.slot!==h)return;if(f>=0&&!b.slow){Oe(b,"Slow action spent"),St();return}if([...u.values()].some(Zt=>["pick","force"].includes(Zt.p.action?.name))){Oe(b,"Lock in use"),St();return}let yt=U.cmd==="force";b.action={name:yt?"force":"pick",start:bt,duration:yt?820:2800,progress:0},b.vx=b.vy=0,f>=0&&(b.slow=!1),St();return}if(U.cmd==="force"||f>=0&&f!==H||b.action)return;let O=Zf(h,b,[...m,...Array.from(u.values(),yt=>yt.p)],U.slot);O!==h&&(h=O,rs(h),St());return}if(U.cmd==="equip"&&Number.isInteger(U.slot)&&jt[U.slot]&&b.owned[U.slot]){b.slot=U.slot,b.ammo=b.loaded[b.slot],St();return}if(U.cmd==="prone"||U.cmd==="crouch"){b.crouch=U.cmd==="crouch"&&(!b.crouch||b.prone),b.prone=U.cmd==="prone"&&!b.prone,b.aimed=false,b.watch=null,b.vx=b.vy=0,St();return}if(U.cmd==="vault"){let O=Dn(b);if(!O||f>=0&&b.left<O.length)return;f>=0&&(b.left-=O.length),b.vx=b.vy=0,b.a=O.angle,b.distance+=O.length,b.action={...O,name:"vault",progress:0,start:bt,duration:420+O.rise*2.15},St();return}if(f>=0&&!b.slow&&!(U.cmd==="reload"&&b.fast))return;let be=jt[b.slot];if(U.cmd==="reload"&&b.ammo<be.cap&&b.reserve[b.slot]>0){let O=Math.min(be.cap-b.ammo,b.reserve[b.slot]),yt=b.slot===10?1550:Is(b.slot)?780+O*390:[1,5,6].includes(b.slot)?b.ammo?1080:1350:b.ammo?1470:1930;b.action={name:"reload",progress:0,start:bt,duration:yt,amount:O,empty:!b.ammo},f>=0&&(b.fast?b.fast=!1:b.slow=!1),St();return}if(b.jam){Oe(b,"Jammed \xB7 U to clear");return}if(U.cmd!=="fire"||b.ammo===0||bt-T.shot<be.delay)return;if(Je(b.slot)){if(!Number.isFinite(U.distance))return;let O=Un(b,b.slot,b.a,U.distance);if(O<22)return;b.loaded[b.slot]=--b.ammo,b.action={name:"throw",progress:0,start:bt,duration:570,tx:b.x+Math.cos(b.a)*O,ty:b.y+Math.sin(b.a)*O},f>=0&&(b.slow=!1),St();return}T.shot=bt,b.loaded[b.slot]=--b.ammo,f>=0&&(b.slow=!1);let {len:K,target:Rt}=shot137(b,b.a,be.range,[...m,...Array.from(u.values(),yt=>yt.p)],Is(b.slot)?(b.slot===10?.125:.067):0),me=Math.cos(b.a),Ce=Math.sin(b.a);let Ae=[1+Math.floor(Math.random()*10),1+Math.floor(Math.random()*8)];Ae.splice(0,2,...Q(b,K,Rt)),b.push=null,b.aimed=!1;let Mr=Fa(b,b.a,U.distance,K,e.broken),hr="CLEAR";if(Mr>=0){let[O,yt]=Qr[Mr];K=Math.hypot(O-b.x,yt-b.y),Rt=null,e.broken|=1<<Mr,Ui(e),a({x:O,y:yt},b.a,"glass",2),hr="LIGHT OUT"}else Rt||(hr=l(b,K,be));if(Rt?.hp){let O=Ae.reduce((yt,Zt)=>yt+Math.floor(Zt/6)+ +(Zt===10),0);if(O){let yt=On(Rt,b.slot,be.damage,O,void 0,se(b,Rt));Rt.hp=Math.max(0,Rt.hp-yt.damage),a(Rt,b.a,yt.damage?"blood":"plate",Rt.hp?yt.damage:4),hr=(Rt.hp?"":"DOWN \xB7 ")+yt.text,Rt.hp?Math.random()<5/8&&(Rt.pinned=!0,hr+=" \xB7 SUPPRESSED"):r.fallen(Rt)}else hr="MISS"}else if(Rt&&(P||Dt(Rt)!==Dt(b))&&!Rt.dead){let O=Ae.reduce((yt,Zt)=>yt+Math.floor(Zt/6)+ +(Zt===10),0);O?hr=ee(Rt,b.slot,O,b):(hr="MISS",f>=0&&Fe(b,Rt,w(),c)&&(b.push={id:Rt.id,epoch:x,slot:b.slot,x:Rt.x,y:Rt.y,dice:Ae}))}else Rt&&(hr="ALLY BLOCKED");_.push({serial:++v,id:H,slot:b.slot,x:b.x,y:b.y,a:b.a,len:K,dice:Ae,label:hr}),St()}}}return{join:pe,broadcast:St,saved:(S,G)=>{for(let B of u.values())B.file===S&&(B.version=G);Tt()},records:()=>[...u.values()].filter(S=>!S.p.npc&&!S.dummy).map(({p:S})=>{let{bag:G,helmet:B,vest:A,plate:D,owned:H,reserve:L,loaded:J,slot:T}=S;return{file:u.get(S.id)?.file,id:S.id,damage:4-S.health,stress:Math.min(6,S.stress),gear:{bag:G,helmet:B,vest:A,plate:D,owned:H,reserve:L,loaded:J,slot:T}}})}}function cp(){
 const skin=document.createElement('style')
 skin.textContent=`
 body #info,body #comms{position:fixed!important;right:12px!important;left:auto!important;top:auto!important;max-width:calc(100vw - 24px)!important;color:#e2d8bb!important;background:#191a13ed!important;border:1px solid #706548!important;border-top:2px solid #bf995e!important;border-radius:0!important;box-shadow:0 3px 8px #0008;font:12px/1.4 monospace!important}
 body #info{bottom:78px!important;width:max-content!important;white-space:normal!important;padding:5px 8px!important}
 body #comms{bottom:var(--chat-base,118px)!important;width:clamp(285px,24vw,385px)!important;height:auto!important;padding:5px!important;transform:none!important}
 body #comms #lines{max-height:clamp(52px,calc(100vh - var(--chat-base,118px) - 278px),24vh)!important;height:auto!important;overflow:auto;scrollbar-color:#897551 #212119}
 body #comms #lines>div{background:transparent!important;border:0!important;border-bottom:1px solid #484333!important;color:#e4dbc1!important;font:12px/1.45 monospace!important;padding:4px 6px;overflow-wrap:anywhere}
 body #comms #lines span{color:#d9b579!important;font:bold 12px monospace!important}
 body #comms #lines .mine span{color:#b5c29e!important}
 body #comms #say{background:#10110d!important;color:#f3dfb9!important;border:1px solid #86704c!important;border-radius:0!important;font:13px monospace!important}
 body #comms:not(.editing):has(#lines:empty){visibility:hidden}
 `
 document.head.append(skin)
 const info=document.querySelector('#info')
 const align=()=>document.documentElement.style.setProperty('--chat-base',86+info.offsetHeight+'px')
 new ResizeObserver(align).observe(info)
 align()
 let i=document.querySelector("#comms"),t=document.querySelector("#lines"),e=document.querySelector("#say"),r=new Map,s=0;function n(){i.classList.add("awake"),clearTimeout(s),s=window.setTimeout(()=>i.classList.remove("awake"),7500)}function o(){e.value="",e.blur(),i.classList.remove("editing"),t.childElementCount&&n()}function a(){i.classList.add("editing"),e.focus(),t.scrollTop=t.scrollHeight}function l({id:c,text:u},d){let f=t.scrollHeight-t.clientHeight-t.scrollTop<16,p=document.createElement("div"),x=document.createElement("span");x.textContent=nr[c],p.className=c===d?"mine":"",p.append(x,document.createTextNode(u)),t.append(p),t.childElementCount>60&&t.firstElementChild.remove(),n(),(f||d===c||!i.matches(":hover,:focus-within"))&&(t.scrollTop=t.scrollHeight),r.get(c)?.el.remove();let m=document.createElement("div");m.className="speech",m.textContent=u,m.hidden=!0,document.querySelector("main").append(m),r.set(c,{el:m,end:performance.now()+Math.min(9e3,3300+u.length*42)})}function h(c,u){let d=[];for(let[f,{el:p,end:x}]of r){if(c>=x){p.remove(),r.delete(f);continue}let m=u(f);if(!m||m.x<0||m.x>innerWidth||m.y<0||m.y>innerHeight){p.hidden=!0;continue}p.hidden=!1;let _=p.offsetWidth,v=p.offsetHeight,M=Math.round(Math.max(8,Math.min(innerWidth-_-8,m.x-_/2))),P=Math.round(m.y-v-m.offset);for(let z=0;z<d.length;z++){let k=d.find(R=>M<R.x+R.w+6&&M+_+6>R.x&&P<R.y+R.h+5&&P+v+5>R.y);if(!k)break;P=k.y-v-6}P<6&&(P=Math.round(m.y+m.offset)),d.push({x:M,y:P,w:_,h:v}),p.style.transform="translate("+M+"px,"+P+"px)",p.style.opacity=String(Math.min(1,(x-c)/450))}}return e.addEventListener("blur",()=>{i.classList.contains("editing")&&o()}),i.addEventListener("mouseleave",()=>{i.classList.contains("awake")&&n()}),{message:l,draw:h,get active(){return document.activeElement===e},key(c,u){if(!c.isComposing&&(c.key==="Escape"&&(c.preventDefault(),o()),c.key==="Enter")){c.preventDefault();let d=e.value.trim();d&&u({cmd:"say",text:d}),o()}},show:a}}function hp(i,t){let e=Array.from({length:96},()=>{let c=oe(112,112,()=>{}),u=i(c);return u.visible=!1,{s:u,img:c,id:null}}),r=new Map,s=Zr.map(c=>{let u=oe(c.w+24,c.h+24,()=>{}),d=i(u);return d.visible=!1,{s:d,img:u,hp:c.max}}),n=-1,o=-1,a="";function l(c){let u=c.integrity.map(f=>+!f).join(""),d=u!==a&&(a!==""||u.includes("1"));if(a=u,d&&Fs(c.integrity),s.forEach((f,p)=>{let x=c.integrity[p],m=Zr[p];if(x===f.hp)return;f.hp=x;let _=f.img.getContext("2d");_.clearRect(0,0,f.img.width,f.img.height);let v=m.material==="wood";for(let M=0;M<(x?(m.max-x)*3:46);M++){let P=12+(M*17+p*7)%m.w,z=12+(M*13+p*9)%m.h;_.save(),_.translate(P,z),_.rotate(M*1.31),_.fillStyle="#0a0610c9",_.fillRect(-2,-1,x?4:8,3),_.fillStyle=v?"#b68856":m.material==="sand"?"#99876a":"#697587",_.fillRect(-2,-2,x?2:6,1),_.restore()}f.s.texture.source.update()}),o!==c.resetID){n=c.sequence,o=c.resetID,r.clear();for(let f of e)f.id=null}for(let f of c.marks){if(r.has(f.id))continue;let p=e.find(v=>v.id==null);!p&&e.length>=96&&(p=e.reduce((v,M)=>v.id<M.id?v:M),r.delete(p.id)),p.id=f.id,p.m=f,p.frame=-1,p.start=performance.now()-(f.id<=n?3e3:0),r.set(f.id,p);let x=f.kind==="blood"||f.kind==="smear",m=f.id*3571,_=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;p.bits=Array.from({length:f.kind==="smear"?3:f.amount===4?32:13},(v,M)=>{let P=f.a+(x?0:Math.PI)+(_()-.5)*(M%3?1.35:6),z=Math.min(ke(f.x,f.y,P,48),4+_()*(f.kind==="smear"?5:42));return{x:Math.cos(P)*z,y:Math.sin(P)*z,h:_()*14,size:1+Math.floor(_()*3)}}),f.id>n&&f.kind!=="smear"&&(t({glass:"glass_break",blood:"npc_shot1",plate:"player_shot_armor1",wood:"wood1",metal:"ricochet1",sand:"floor_dirt1"}[f.kind],.35),!x&&f.amount===4&&t("collapse",.25))}n=c.sequence}function h(c,u,d,f){s.forEach(({s:p,hp:x},m)=>{let _=Zr[m];p.visible=x<_.max,p.visible&&(p.position.set(c+d*(_.x+_.w/2),u+d*(_.y+_.h/2)),p.scale.set(d))});for(let p of e){let{s:x,m,img:_}=p;if(x.visible=p.id!=null&&p.id>n-96,!x.visible)continue;x.position.set(c+m.x*d,u+m.y*d),x.scale.set(d);let v=f-p.start,M=Math.min(50,Math.floor(v/33));if(M===p.frame)continue;p.frame=M;let P=_.getContext("2d");P.clearRect(0,0,112,112),P.save(),P.translate(56,56),P.imageSmoothingEnabled=!1;let z=m.kind==="blood"||m.kind==="smear",k=m.amount===4;if(z){let V=(m.kind==="smear"?.35:k?1.3:.82)*Math.sqrt(Math.min(1,v/(k?1600:400))),N=re["blood_puddle_"+(k?"big":"small")+(1+m.id%6)];P.save(),P.rotate(m.a),P.scale(V,V),P.drawImage(N,-N.width/2,-N.height/2),P.globalCompositeOperation="source-atop",P.fillStyle="#9e081750",P.fillRect(-32,-32,64,64),P.restore()}let R=Math.min(1,v/440),mt=1-(1-R)**3;for(let[V,N]of p.bits.entries()){let j=Math.round(N.x*mt),nt=Math.round(N.y*mt-N.h*Math.sin(R*Math.PI));m.kind==="plate"&&R===1||(P.fillStyle=z?V%3?"#510714":"#280511":m.kind==="glass"&&R<.8?"#bcfaff":m.kind==="wood"?"#ac7b49":m.kind==="sand"?"#a3916b":R<.6?"#ffc674":"#403941",P.fillRect(j,nt,N.size,N.size),k&&V%5===0&&(P.fillStyle=z?"#801828":"#78593d",P.fillRect(j-2,nt,5,2)))}if(M<9&&m.kind==="wood"&&k){let V=re["door_1_gibs_"+(M+1)];V&&P.drawImage(V,-V.width/2,-V.height/2)}if(M<11&&m.kind==="blood"){let V=re[(k?"death_1_blood_":"impact_blood_"+(1+m.id%3)+"_")+(M+1)];V&&(P.rotate(m.a+Math.PI/2),P.scale(1.6,1.6),P.drawImage(V,-V.width/2,-V.height/2))}P.restore(),x.texture.source.update()}}return{sync:l,render:h,fresh:c=>o===c.resetID?c.marks.filter(u=>u.id>n):[]}}var Us=[["#4d392a","#8a6742","#cca16d"],["#183b46","#35707c","#7cb8bc"],["#443c2e","#766b4b","#b5a97c"],["#202b42","#455470","#8293ad"],["#522b28","#944536","#da8260"]],ti=["#191821","#363339","#726056"],ss=["#733e36","#bd7551","#f4b578"],Os="#0b0e18";function usesMorozovSkin(actor,id){
 return actor?.sprite==='pc01'||!!actor&&!actor.npc&&/^nikolai\s+morozov$/i.test(String(actor.name||nr[id]||'').trim())
}
function pc01Head(ctx,cx,cy){
 const ink={k:'#15131a',d:'#271e21',b:'#43312d',h:'#705044',l:'#996b50',s:'#bb8469',p:'#e6b393',r:'#9d5245'}
 const rows=[
 '.......kk.......','....kkdssk.k....','...kbrppppdkk...','..kbrpspdkbhdkk.',
 '..kddkkkbhlddk..','.kdbhhlhbbdkbdk.','.kbhbdddkkdbhdkk','kdddkdbbhhhdkkk.',
 'skkbbhbbdddddbks','skbhdddkdbbhbdks','.kdkdbbhbbddhdk.','.kdbhbbddkbbdk..',
 '..kkddkdbbdddk..','..kdkdbddkdkk...','...kkddkdkk.....','.....kkk........']
 rows.forEach((row,y)=>{for(let x=0;x<16;x++)if(ink[row[x]]){
  ctx.fillStyle=ink[row[x]];ctx.fillRect(cx+x-8,cy+y-8,1,1)
 }})
}
function natashaHead(ctx,cx,cy){
  const colors={"k":"#24191d","z":"#522129","r":"#9e3430","o":"#d05b39","h":"#ffa962","b":"#583822","g":"#d6a04c","q":"#b5d8a3","w":"#32524a"}
  const hair=["..kkk......kkk..",".kzrrkk..kkrrzk.",".kzorrrrrrrrozk.","..krooohhooork..","..kzroooooorzk..","..kzrrroorrrzk..","..kbbgbbbgbbbk..","..kbgqgbbgqgbk..","..kbgwgbbgwgbk..","..kbbbbbbbbbbk..","..kroorrrroork..","..kooohroohook..","..kzrooorrorzk..","..kzzrrrrrrzzk..",".kzkkzzzzzzkkzk.","..k..kkkkkk..k.."]
  const top=cy-8
  for(let y=0;y<hair.length;y++)for(let x=0;x<16;x++){
   const pigment=colors[hair[y][x]]
   if(pigment){ctx.fillStyle=pigment;ctx.fillRect(cx+x-8,top+y,1,1)}
  }
}
function up(i){let t=new Map;function e(n){let o=i(oe(26,26,(a,l)=>{for(let h of[0,1])for(let c of[0,1])a(h*19+1,c*23+1,6,1,n),a(h*23+1,c*19+1,1,6,n);a(9,12,7,1,n),a(12,9,1,7,n)}));return o.visible=!1,o}let r=e("#92ecd2"),s=e("#f78460");return function(o,a,l,h,c,u){if(r.visible=s.visible=!1,a.carrying>=0&&!a.action){let d=Di(a,a.a),f=d?r:s;f.visible=!0,f.scale.set(c*.8),f.alpha=.78,f.position.set(l+(a.x+Math.cos(a.a)*(d||18))*c,h+(a.y+Math.sin(a.a)*(d||18))*c)}for(let d of t.values())d.s.visible=!1;for(let d of o.players){let xt=function(Q,wt,_t,vt,Tt,Ot){let se=Math.ceil(Math.hypot(_t-Q,vt-wt))||1;for(let ee=0;ee<4;ee++){let Vt=Tt+2-ee*2;if(Vt<=0)break;for(let St=0;St<=se;St++){let ue=Q+(_t-Q)*St/se-Vt/2,pe=wt+(vt-wt)*St/se-Vt/2-ee*.42,S=ee?Ot[ee-1]:Os,G=Math.floor(Vt*.28);$(ue+G,pe,Vt-2*G,Vt,S),G&&$(ue,pe+G,Vt,Vt-2*G,S)}}},Y=function(Q,wt,_t){const actor=o.players.find(p=>p.id===_t)
 if(usesMorozovSkin(actor,_t)&&actor.outfit?.outer!==3){pc01Head(ht,Math.round(Q),Math.round(wt));return}
 if(actor?.sprite==='natasha'&&actor.outfit?.outer!==3){natashaHead(ht,Math.round(Q),Math.round(wt));return}
 let vt=_t===0?["#4c2722","#a84d29","#eb9652"]:Us[_t];xt(Q-1,wt,Q+1,wt,8,vt),$(Q-3,wt-5,6,1,vt[2]),$(Q-3,wt+3,7,1,Os),$(Q-3,wt-2,6,3,_t===0?"#202132":vt[1]),$(Q-2,wt-5,4,1,"#e2a674"),$(Q-3,wt-4,1,2,ss[1]),$(Q+2,wt-4,1,2,ss[1]),$(Q-3,wt+1,6,1,_t===0?"#39354a":vt[0]),$(Q-3,wt+2,2,1,vt[2]),$(Q-2,wt-3,4,1,_t===0?"#464453":vt[2]),$(Q+3,wt-2,1,2,"#edb573"),_t||($(Q-5,wt+2,2,5,"#994421"),$(Q-4,wt+5,2,3,"#d17a38"))},f=["strike","takedown"].includes(d.action?.name);if(!(d.carrying>=0)&&!f&&!d.drag)continue;if(!t.has(d.id)){let Q=oe(112,112,()=>{});t.set(d.id,{img:Q,s:i(Q),angle:d.a,stamp:0})}let p=t.get(d.id),x=p.s,m=d.id===o.id?a:d,_=u-p.stamp,v=1-Math.exp(-_/66),M=d.id===o.id||_>180||p.patient!==m.carrying?1:1-Math.exp(-_/38);p.x=(p.x??m.x)+(m.x-(p.x??m.x))*M,p.y=(p.y??m.y)+(m.y-(p.y??m.y))*M,p.dist=(p.dist??m.distance)+(m.distance-(p.dist??m.distance))*M,p.stamp=u;let P=m.action,z=P?.name==="lower",k=z||P?.name==="lift",R=d.id===o.id?m.drag:o.bots.find(Q=>Q.id===d.drag?.id),mt=k||f?P.angle:R?Math.atan2(R.y-m.y,R.x-m.x):m.a,V=Math.atan2(Math.sin(mt-p.angle),Math.cos(mt-p.angle));p.angle+=V*(k?1:v),p.sway=(p.sway||0)+(Math.max(-1,Math.min(1,V*1.6))-(p.sway||0))*v,x.visible=!0,x.rotation=p.angle+Math.PI/2,x.scale.set(c*1.23),x.position.set(l+p.x*c,h+p.y*c);let N=Math.min(1,Math.hypot(m.vx,m.vy)/38),j=p.dist*.235,nt=k||f?Math.floor(P.progress*30):Math.floor(j*4)+":"+Math.floor(u/75)+":"+Math.round(p.sway*6);if(p.frame===nt&&p.mode===P?.name&&p.patient===m.carrying)continue;p.frame=nt,p.mode=P?.name,p.patient=m.carrying;let ht=p.img.getContext("2d");ht.clearRect(0,0,112,112),ht.save(),ht.translate(56,56);let $=(Q,wt,_t,vt,Tt)=>{ht.fillStyle=Tt,ht.fillRect(Math.round(Q),Math.round(wt),_t,vt)};if(f||d.drag){
 const portrait=rig173?.meleePortrait?.(m,d.drag?'drag':P.name==='strike'?'punch':'subdue',d.drag?(m.distance||0)/24%1:P.progress)
 if(portrait){ht.drawImage(portrait,-32,-32);ht.restore();x.texture.source.update();continue}
 let Q=f?P.progress:0,wt=Math.pow(Math.sin(Math.PI*Math.min(1,Q*1.08)),3),_t=Us[m.id],vt=f?-6*wt:2+Math.sin(j)*N;ht.fillStyle="#02071499",ht.beginPath(),ht.ellipse(0,4,12,11,0,0,7),ht.fill();for(let Tt of[-1,1]){let Ot=Tt*6,se=4+Tt*(f?4:Math.sin(j)*8*N);xt(Tt*3,3,Ot,se,5,_t),xt(Ot,se,Ot,se-4,4,ti)}xt(-6,vt,6,vt,10,_t),xt(-4,vt+2,4,vt+2,7,ti);for(let Tt of[-1,1]){let Ot=d.drag?1:Tt===1||P.name==="takedown"?wt:0,se=Tt*(10-3*Ot),ee=vt-3-5*Ot,Vt=Tt*(6-3*Ot),St=vt-8-8*Ot;xt(Tt*6,vt,se,ee,5,_t),xt(se,ee,Vt,St,4,m.id?_t:ss),xt(Vt,St,Vt,St-1,3,ti)}if(Y(-wt,vt-3,m.id),P?.landed&&Q<.65)for(let Tt=0;Tt<5;Tt++)$(Tt*3-7,-24+Tt%2*3,1,2,"#ffd09b");ht.restore(),x.texture.source.update();continue}let ut=k?z?1-P.progress:P.progress:1,Dt=Math.max(0,Math.min(1,(ut-.16)/.68)),w=Dt*Dt*(3-2*Dt),ct=Math.sin(Math.PI*ut),Ut=Math.sin(j)*N,Bt=Math.sin(j-.8)*N,ce=Math.abs(Ut)*1.6+.45*Math.sin(u*.004),It=Us[m.id],At=Us[m.carrying],Gt=Ut*1.3,ye=2-ct*5+ce-(1-w)*Math.max(0,(P?.reach??0)/1.23-16),st=Gt+Bt-p.sway*2*w,ft=(ye+3)*w-(1-w)*((P?.reach??26)/1.23)+Math.sin(w*Math.PI)*2;ht.fillStyle="#03081088",ht.beginPath(),ht.ellipse(1,4,13,10,0,0,7),ht.ellipse(st+2,ft+4,20,6,0,0,7),ht.fill();for(let Q of[-1,1]){let wt=Math.cos(Math.atan2(m.vy,m.vx)-p.angle),_t=Math.sin(Math.atan2(m.vy,m.vx)-p.angle),vt=Q*(5+ct*3+Ut*_t*8),Tt=Q*Ut*wt*11+5;xt(Q*3,3,vt,Tt,5,It),xt(vt,Tt,vt,Tt-4,4,ti),$(vt-1,Tt-4,3,1,"#ae8c70")}xt(Gt-6,ye,Gt+6,ye,9,It),xt(Gt-5,ye-2,Gt+5,ye-2,6,ti);for(let Q of[-1,1])xt(Gt+Q*7,ye,Gt+Q*10,ye-5,5,It),xt(Gt+Q*10,ye-5,Gt+Q*9,ye-8,4,m.id?It:ss);for(let Q of[-1,1]){let wt=st+13+Q*2,_t=ft+Q*3-w*2,vt=wt+7-w*5+Bt*Q-p.sway*3,Tt=_t-9*w+Q*2+Bt*2+p.sway*2;xt(st+4,ft+Q*2,wt,_t,4,At),xt(wt,_t,vt,Tt,4,At),xt(vt,Tt,vt+2,Tt-2,4,ti);let Ot=st-13+Q*3,se=ft-4+Ut*Q;xt(st-6,ft+Q*2,Ot,se,4,At),xt(Ot,se,Ot+Bt*2,se-5-w*3,3,At),$(Ot+Bt*2-1,se-6-w*3,3,3,"#ac7855")}xt(st-6,ft,st+5,ft,8,At),$(st-6,ft+2,11,1,At[0]),xt(st-5,ft,st+2,ft,7,ti);for(let Q=-5;Q<3;Q+=3)$(st+Q,ft-3,2,6,At[1]),$(st+Q,ft-3,2,1,At[2]);$(st+3,ft-4,2,9,Os),$(st+3,ft-1,2,2,"#c7a268"),Y(st-12,ft+2+Bt,m.carrying),$(st-14,ft+1+Bt,5,2,"#5b332b"),$(st-13,ft+1+Bt,3,1,"#d4995a");for(let Q=0;Q<3;Q++)$(st-5+Q*3,ft+1,2,1,"#e3bf89");for(let Q of[-1,1]){let wt=Q*10+st,_t=ft-4+Math.max(0,.16-ut)*48,vt=Gt+Q*(11+ct*2),Tt=ye-5+(_t-ye)*.36;xt(Gt+Q*8,ye-3,vt,Tt,4,It),xt(vt,Tt,wt,_t,3,m.id?It:ss),xt(wt,_t,wt-Q,_t+1,3,ti)}Y(Gt,ye-7-ct*2,m.id),ht.restore(),x.texture.source.update()}}}function dp(i,t,e){let r=Us[(i+1)%Us.length],s=oe(36,52,(n,o)=>{function a(l,h,c,u,d,f){let p=Math.max(Math.abs(c-l),Math.abs(u-h),1);for(let[x,m]of[[d+2,Os],[d,f[0]],[d-2,f[1]]])for(let _=0;_<=p;_++)n(l+(c-l)*_/p-x/2,h+(u-h)*_/p-x/2,x,x,m)}for(let l of[-1,1]){let h=18+l*5,c=18+l*(l>0?7:4);a(18+3*l,29,h,37,5,r),a(h,37,c,44,4,r),a(c,44,c+l*2,46,4,ti),a(18+l*5,17,18+l*10,21,4,r),a(18+l*10,21,18+l*12,l>0?15:28,3,r),n(17+l*12,l>0?14:27,3,3,ss[1])}a(18,17,18,26,11,r),a(18,16,18,24,8,ti);for(let l of[14,17,20])n(l,19,2,5,r[1]),n(l,19,2,1,r[2]);n(13,26,10,2,Os),n(17,26,3,2,"#b39065"),a(18,9,18,10,7,ss),n(14,6,8,4,r[0]),n(15,5,6,3,r[1]),n(16,6,4,1,r[2]),n(15,10,6,1,Os)});return t?oe(36,52,(n,o)=>{for(let[a,l]of[[1,0],[-1,0],[0,1],[0,-1]])o.drawImage(s,a,l);o.globalCompositeOperation="source-in",n(0,0,36,52,e?"#a9f8bc":"#acdcff"),o.globalCompositeOperation="source-over",o.drawImage(s,0,0),o.globalCompositeOperation="source-atop",n(0,0,36,52,e?"#a3ed734d":"#70b2e442")}):s}var Y2=`<svg width="38" height="74" viewBox="0 0 28 56" shape-rendering="crispEdges" fill="#68858d" stroke="#142333" stroke-width=".6">
<path data-part="Head" d="M11 1h6v2h2v6h-2v2h-6V9H9V3h2z"/>
<path data-part="Torso" d="M10 12h8v2h4v6h-2v9h-1v3H9v-3H8v-9H6v-6h4z"/>
<path data-part="Arm" d="M5 15h2v8H6v6H5v5H1v-7h1v-7h2v-5zm18 0h-2v8h1v6h1v5h4v-7h-1v-7h-2v-5z"/>
<path data-part="Leg" d="M8 33h12v11h-1v7h2v4h-6V37h-2v18H7v-4h2v-7H8z"/>
<path fill="#acc2c0" stroke="none" d="M10 4h8v1h-8zM9 16h10v1H9zM9 26h10v1H9zM9 42h4v2H9zm6 0h4v2h-4z"/></svg>`;function colourKit186(hud,kit){
 const jacket=['','#e79f34','#84aebf'][kit.outer]||['','#d4b680','#b35641'][kit.torso]
 for(const [part,col] of [['Arm',jacket],['Torso',jacket],['Leg',['','#bfa570','#6d8392'][kit.legs]]]){
  if(col)hud.querySelector('[data-part="'+part+'"]')?.setAttribute('fill',col)
 }
 if(kit.feet)hud.querySelector('.bodymap svg')?.insertAdjacentHTML('beforeend','<path fill="'+(kit.feet===2?'#bcc8cd':'#b27b42')+'" d="M7 51h6v4H7zM15 51h6v4h-6z"/>')
}
function dust192(p){
 if(!truck173)return ''
 const {skin,gear,pack}=rig173.residue(p)
 if(!(skin||gear||pack))return ''
 return [skin?'Skin '+skin+'%':'',gear?'Worn '+gear+'%':'',pack?'Pack '+pack+'%':''].filter(Boolean).join(' · ')
}
function garment192(p,slot,i){
 const dust=(p.outfit?.[slot]||0)===i?p.wornDust?.[slot]:i?p.packedDust?.[slot+i]?.[0]:p.baseDust?.[slot]
 return dust?' · ☢ '+Math.ceil(dust)+'%':''
}
const filter190=p=>Math.ceil((p.filterLife||0)/1.2)
function needs188(p){
 if(!truck173)return ''
 const load=rig173.loadout(truck173,p)
 const bar=(label,value,col,text)=>'<div style="display:grid;grid-template-columns:69px 1fr 75px;gap:4px;align-items:center;margin:4px 0;font:10px monospace;color:'+col+'"><span>'+label+'</span><div style="background:#38372b;height:5px"><div style="height:100%;background:currentColor;width:'+Math.min(100,value)+'%"></div></div><span style="text-align:right">'+text+'</span></div>'
 const food=Math.ceil(p.food??85),water=Math.round(100-(p.thirst??10))
 return '<div class="needs" style="padding:2px 0;border-top:1px solid #504f40">'+bar('FOOD',food,food<20?'#ff8069':'#f1c27e',food+'%')+bar('HYDRATION',water,water<20?'#ff8069':'#dfcfaa',water+'%')+bar('WEIGHT',100*load.kg/load.limit,load.over?'#ff8069':'#c5d4ca',load.kg+'/'+load.limit+' kg')+
 (p.outfit?.face?bar('FILTER',filter190(p),filter190(p)<=20?'#ff805c':'#bdc992',filter190(p)?filter190(p)+'%':'REPLACE'):'')+
 (p.outfit?.outer===3?'<div style="font:10px monospace;color:#ffd181">HAZMAT · DOSE −80%'+(p.outfit.face?'':' · NO MASK')+'</div>':'')+
 (p.bag?.geiger?bar('RAD '+(p.radRate||0).toFixed(1)+'/s',100*(p.dose||0)/90,p.radRate||p.dose>=30?'#ffb456':'#bdc992',Math.ceil(p.dose||0)+' RU'):'')+
 (dust192(p)?'<div style="color:#ffbe72;font:10px monospace;padding:3px 0">☢ '+dust192(p)+'</div>':'')+
 [p.airRisk>12?(p.outfit?.face&&p.filterLife?'FILTERING':'TOXIC AIR')+' · '+p.airRisk+'%':'',p.dose>=90?'Severe weakness · nausea':p.dose>=30?'Weakness · nausea':'',...Object.keys(p.conditions||{}).filter(k=>p.conditions[k].active).map(k=>rig173.hazards[k]?.symptom)].filter(Boolean).map(t=>'<div style="color:#ffad71;font:bold 11px monospace;padding:2px 0">'+t+'</div>').join('')+'</div>'
}
function sh(i){let t="#cf8950",e="#89babe",r="#3e5969",s="#e5d5ae",n=(a,l,h,c,u)=>'<rect x="'+a+'" y="'+l+'" width="'+h+'" height="'+c+'" fill="'+u+'"/>',o="";if(Je(i)){let a=i===3?"#ff673a":"#8caa8e";o=n(30,5,10,17,r)+n(31,6,8,15,a)+n(32,7,2,13,s)+n(30,10,10,5,r)+n(32,2,6,4,e)+n(37,2,6,2,s)+n(42,4,1,7,e)}else if([1,5,6].includes(i)){let a=i===1?36:i===5?28:24;o='<path fill="'+t+'" d="M21 8h11l-5 14H17z"/>'+n(20,4,a,6,e)+n(21,5,a-2,2,s)+n(24,9,19,2,r)+n(29,14,7,1,e)+n(35,10,1,5,e)+n(22,2,3,2,r)+n(20,20,8,2,r)+n(23,12,3,6,r)}else{let a=[2,10,11,12].includes(i),l=[7,8].includes(i),h=i===10?52:l?54:68;i!==8&&i!==10&&(o+='<path fill="'+(i===0||a?t:r)+'" d="M2 7H18v4h-6l-7 5H2z"/>'+n(2,7,2,9,r)+n(5,8,9,1,s)),o+='<path fill="'+r+'" d="M19 10h6l-3 9h-6z"/>'+n(16,6,22,6,r)+n(17,6,20,2,e)+n(19,8,11,1,s)+n(24,14,6,1,e)+n(29,11,1,3,e)+n(38,8,h-38,2,e)+n(h-4,5,2,4,e)+n(h-1,7,2,4,r),a||(o+='<path fill="'+e+'" d="'+(i===0?"M30 11h6l2 6 4 3-4 3-5-5z":"M30 11h6v11h-6z")+'"/>'+n(32,13,1,5,r)),o+=n(37,6,l?8:13,6,i===0||a?t:r)+n(37,6,l?8:13,1,s);for(let c=39;c<(l?45:50);c+=3)o+=n(c,8,1,3,"#25384a");a&&(o+=n(49,11,h-51,2,r)),i===9&&(o+=n(20,2,14,2,e)+n(21,4,2,2,e)+n(31,4,2,2,e))}return'<svg viewBox="0 0 72 24" shape-rendering="crispEdges">'+o+"</svg>"}// The medical body map remains visible independently of the movement pose.
function stanceName(s){
 if(s.dead||s.health===0)return 'Down'
 if(truck173&&rig173.seated(truck173,s.id))return 'Seated'
 const speed=Math.hypot(s.vx||0,s.vy||0)
 if(s.prone)return speed>4?'Crawling':'Prone'
 if(s.crouch)return speed>4?'Crouch walk':'Crouched'
 return speed>125?'Running':speed>100?'Fast walk':speed>4?'Walking':'Standing'
}
function stanceBadge(pose){
 const low=pose==='Crouched'||pose==='Crouch walk',flat=['Prone','Crawling','Down'].includes(pose)
 const seated=pose==='Seated',running=pose==='Running',walk=pose==='Walking'||pose==='Fast walk'
 const [x,y,body]=flat?[22,14,'M18 16H9L3 19M17 17L21 20H26M11 17L7 14H3']:
 seated?[11,4,'M11 9V15H18V22M11 10L16 12H20M6 10V19H13']:
 low?[17,8,'M15 12L10 17L17 18L19 22M11 16L6 21H12M14 13L18 15H23']:
 running?[18,4,'M15 9L11 14L17 16L20 22M11 14L7 19L2 16M10 12L8 9L4 13M14 9L18 12L23 7']:
 walk?[15,4,'M14 9L12 15L17 18L19 22M12 15L7 22M14 10L19 14M13 10L8 13L6 16']:
 [13,4,'M13 9V15L10 22M13 15L16 22M8 15L10 9H16L18 15']
 return `<div data-stance="${pose}" style="display:flex;align-items:center;gap:7px;min-height:25px;border-top:1px solid #504f40;color:${pose==='Down'?'#ff8570':'#efc684'};font:bold 12px monospace;text-transform:uppercase"><svg aria-hidden="true" width="28" height="24" viewBox="0 0 28 24" style="position:static;width:28px;height:24px" shape-rendering="crispEdges"><rect x="${x-2}" y="${y-2}" width="5" height="5" fill="currentColor"/><path d="${body}" stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round"/></svg>${pose}</div>`
}
function fp(){let i=document.querySelector("#medhud"),t=document.querySelector("#rescue"),e="",r="";return(s,n,o,a)=>{let{turn:l}=n,h=s.dead?"DECEASED":s.suppressed?"SUPPRESSED":s.health?s.bleed?"BLEEDING":s.health<4?"WOUNDED":"STABLE":"INCAPACITATED",c=Nn(s,l),u=Math.ceil(s.energy),d=Math.ceil(s.power),f=n.players.find(M=>M.id===s.carrying),p=f&&!s.action&&!Di(s,s.a),x=s.action?.name,pose=stanceName(s),m=[pose,Math.ceil(s.food),Math.round(s.thirst),truck173&&rig173.loadout(truck173,s).kg,s.airRisk,dust192(s),s.radRate,Math.ceil(s.dose||0),filter190(s),!!s.bag?.geiger,JSON.stringify(Object.keys(s.conditions||{}).filter(k=>s.conditions[k].active)),s.air,s.feels,s.thermal,Math.abs(s.exposure||0)>=50,JSON.stringify(s.outfit),s.holstered,s.drag?.id,s.stress,s.suppressed,s.helmet,s.vest,x,p,f?.wound,f&&Nn(f,l),h,c,s.health,s.slot,s.ammo,s.reserve[s.slot],u,d,s.wound,s.bag.med,s.rider,s.carrying,n.live,n.hostile].join(":");if(m!==e){e=m;let M=(k,R,mt,V)=>`<div class="meter"><span>${k}</span><div style="--ticks:${mt===4?4:12}"><div style="width:${R*100/mt}%;background:${V}"></div></div><span>${R}${mt===4?"/4":"%"}</span></div>`,P=jt[s.slot],z=!!s.drag||s.carrying>=0||!s.health;if(i.innerHTML=`<div class="idline"><strong>${nr[s.id]}</strong><span class="${h==='STABLE'?'stable':''}">${h}</span><b>\u271A ${s.bag.med||0}</b></div>
 <div class="readings">${M("HP",s.health,4,"#f45751")}${M("STA",u,100,"#b6c681")}${M("BAT",d,100,"#ebb469")}</div>
 <div class="bodymap">${Y2}</div>
 <div class="protection"><span>HEAD  <b>${s.helmet||"\u2014"}</b></span><span>STRS <b>${s.stress}</b></span><span>TORSO  <b>${s.vest||"\u2014"}</b></span></div>
 ${s.air==null?'':'<div class="protection" style="color:'+(s.thermal==='Chilly'||s.thermal==='Freezing'?'#8dd9ff':s.thermal==='Hot'||s.thermal==='Overheating'?'#ffad79':'#d5d6a9')+'"><span>'+(s.deck===1?'CABIN':'TEMP')+' <b>'+s.air+'°C</b></span><span>'+(s.thermal||'Comfortable')+'</span>'+(Math.abs(s.exposure||0)>=50?'<span>STA ↓</span>':'')+'</div>'}
 ${stanceBadge(pose)}
 ${needs188(s)}
 <div class="mag"><div class="weapon">${sh(s.slot)}<small>${s.holstered?"HOLSTERED · B":P.name}</small></div><div class="rounds"><b class="${s.ammo<=P.cap*.2?"low":""}">${String(s.ammo).padStart(2,"0")}</b>${Je(s.slot)?" LEFT":" / "+s.reserve[s.slot]}<div class="ticks" style="--ticks:${P.cap}"><div style="width:${100*s.ammo/P.cap}%"></div></div></div></div>
 ${z||s.wound?'<div class="condition">'+(z?"WEAPON SLUNG ":"")+(s.wound||"")+" "+c+"</div>":""}
 ${n.hostile?'<div class="danger">T1 \xB7 LIVE SENTRY</div>':""}${n.live?'<div class="danger">FRIENDLY FIRE ON</div>':""}`,s.drag&&(i.querySelector(".mag").innerHTML="<small>DRAGGING T"+(s.drag.id-4)+"</small><strong>[G] Release</strong>"),f){let k=i.querySelector(".mag");k.classList.add("evac");let R=x==="lift"?"Lifting":x==="lower"?"Lowering":p?"Turn toward open ground":"[G] Set down";k.innerHTML="<div><small>EVAC  /  "+nr[f.id]+"</small><strong>"+R+'</strong></div><div class="triage">'+f.wound+"<br>"+(Nn(f,l)||"Stable")+"</div>",k.classList.toggle("urgent",!!p||f.bleed===3)}s.action&&i.insertAdjacentHTML("beforeend",'<div class="timing"><div></div></div>'),s.outfit&&colourKit186(i,s.outfit),s.helmet&&i.querySelector('[data-part="Head"]')?.setAttribute("fill","#ffd08c"),s.vest&&i.querySelector('[data-part="Torso"]')?.setAttribute("fill",s.vest===2?"#ffd08c":"#b98051"),s.wound&&i.querySelector('[data-part="'+s.wound+'"]')?.setAttribute("fill","#ff6656"),i.classList.toggle("critical",!!s.bleed||!s.health)}let _=i.querySelector(".timing div");_&&(_.style.transform="scaleX("+(s.action?.progress||0)+")");let v="";if(s.dead)v="KIA \xB7 Await GM reset";else if(s.suppressed)v=l<0?"Suppressed \xB7 Stay low":l===s.id?"Suppressed \xB7 [E] Pass turn":"Suppressed";else if(s.rider>=0)v="Carried by "+nr[s.rider];else if(!s.health)v="Down \xB7 Await assistance "+c;else if(f||s.drag)v="";else if(o){let M=o.bleed&&!o.locked?"[SPACE] Stabilize":!o.health&&!o.attempted?"[SPACE] Revive":o.locked?"Await death save":"New medic needed";v=nr[o.id]+"  /  "+o.wound+"  "+(Nn(o,l)||"Stable")+`
`+M+(o.health?"":(o.bleed&&!o.attempted&&!o.locked?"  [Y] Revive":"")+"  [G] Carry")}else s.bleed&&(v=s.locked?"Await death save":"[M] Self aid \u22122  \xB7  Moving risks death");["aid","stabilize"].includes(s.action?.name)&&(v=(s.action.name==="aid"?"Reviving":"Stabilizing")+"  "+Math.round(s.action.progress*100)+"%"),a&&!v&&!x&&(v="T"+(a.id-4)+(eh(s,a)?" \xB7 Rear opening":" \xB7 In reach")+`
[X] Strike    [Shift + X] Knockout`),s.notice&&!f&&!s.drag&&(v+=(v?`
`:"")+s.notice),v!==r&&(r=v,t.textContent=v)}}var Wn=Math.PI*2,Hi=2048;function $e(i,t,e){let r=Math.max(0,Math.min(1,(e-i)/(t-i)));return r*r*(3-2*r)}function pp(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}var j2=Array.from({length:Hi},(i,t)=>(t+.5)*Wn/Hi);function nh(i,t,e){return!t||e<i||e>=t?0:.95-.53*(e-i)/Math.max(.01,t-i)}function Oa(x,y,range,count=Hi,height=false,spriteCasters=false){
 const fan=Object.assign(new Float32Array(count),{ends:new Float32Array(count),shadows:new Array(count)})
 // The same nearby obstacles serve every ray in this light or vision fan.
 const nearby=nearForestBlocks(x,y,range).filter(b=>!(spriteCasters&&re[b.spriteKey])&&b[0]<=x+range&&b[0]+b[2]>=x-range&&b[1]<=y+range&&b[1]+b[3]>=y-range)
 // Bin by the angular span of each bounding circle. Pixel masks still resolve edges.
 const bins=Array.from({length:64},()=>[])
 for(const block of nearby){
  const dx=block[0]+block[2]/2-x,dy=block[1]+block[3]/2-y
  const radius=Math.hypot(block[2],block[3])*.5,distance=Math.hypot(dx,dy)
  if(distance<=radius){for(const bin of bins)bin.push(block);continue}
  const mid=Math.atan2(dy,dx)*64/Wn,spread=Math.asin(radius/distance)*64/Wn
  for(let i=Math.floor(mid-spread);i<=Math.floor(mid+spread);i++)bins[i&63].push(block)
 }
 for(let a=0;a<count;a++)fan[a]=trace137(x,y,j2[a*Hi/count],range,height,height,fan,a,bins[Math.floor(a*64/count)])
 return fan
}
// Sample neighbouring height spans without widening visibility through solid walls.
function shade137(fan,index,d){
 const mask=fan.length-1,step=fan.length>>9
 if(!fan.shadows[index]&&!fan.shadows[(index+step*2)&mask]&&!fan.shadows[(index-step*2)&mask])return 1
 let sum=0
 for(let i=-3;i<=3;i++)sum+=(4-Math.abs(i))*spanShade137(fan,(index+i*step*3)&mask,d)
 return sum/16
}
function spanShade137(fan,index,d){
 const spans=fan.shadows[index]
 if(!spans)return 1
 let shade=0
 for(let j=0;j<spans.length;j+=2){
  const a=spans[j],b=spans[j+1]
  if(d>a&&d<b)shade=Math.max(shade,$e(a,a+Math.min(9,(b-a)*.36),d)*(1-$e(b-Math.min(34,(b-a)*.67),b,d)))
 }
 return 1-.64*shade
}
function mp(i){return i/(1+Math.max(0,i-138)*.004)}function lampSilhouettes(lx,ly,radius){
 const size=radius*2+1,ctx=pp(size,size),near=[]
 for(const prop of es){
  const [x,y,w,h,key]=prop
  if(re[key]&&!Zc(x,y)&&Math.hypot(x+w/2-lx,y+h/2-ly)<radius+Math.max(w,h))near.push(prop)
 }
 function stamp(prop,dx,dy){
  const [x,y,w,h,key,turn]=prop
  ctx.save();ctx.translate(radius+x+w/2-lx+dx,radius+y+h/2-ly+dy)
  ctx.rotate(turn*Math.PI/2)
  const width=turn%2?h:w,height=turn%2?w:h
  ctx.drawImage(re[key],-width/2,-height/2,width,height);ctx.restore()
 }
 for(const prop of near){
  const [x,y,w,h,key]=prop,dx=x+w/2-lx,dy=y+h/2-ly
  const scale=Math.min(.38,propZ137(key)/850,30/Math.max(1,Math.hypot(dx,dy)))
  ctx.filter='blur(3.2px)';ctx.globalAlpha=.23
  for(const fraction of [.3,.65,1])stamp(prop,dx*scale*fraction,dy*scale*fraction)
 }
 ctx.filter='none';ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-out'
 for(const prop of near)stamp(prop,0,0)
 return ctx.getImageData(0,0,size,size).data
}
function gp(i,surface) {
  let t = i.getContext("2d"),
    e = t.getImageData(0, 0, mapWidth187, mapHeight187),
    r = e.data.slice(),
    s = Li(!0).getContext("2d").getImageData(0, 0, mapWidth187, mapHeight187).data,
    n = new Float32Array(mapWidth187 * mapHeight187 * 4),
    o = new Float32Array(n.length),
    a = new Float32Array(mapWidth187 * mapHeight187);
  function l(V = 0, N = 0, j = mapWidth187, nt = mapHeight187) {
    for (let ht = N; ht < nt; ht++)
      for (let $ = (ht * mapWidth187 + V) * 4; $ < (ht * mapWidth187 + j) * 4; $ += 4) {
        let xt = (s[$] - 128) / 64,
          Y = (s[$ + 1] - 128) / 64,
          ut = (s[$ + 2] - 128) / 127;
        if (ut > 0 && s[$ + 3]) {
          let Dt = 1 / Math.sqrt(xt * xt + Y * Y + ut * ut);
          ((n[$] = xt * Dt), (n[$ + 1] = Y * Dt), (n[$ + 2] = ut * Dt));
        } else n[$ + 2] = 1;
        let sun175=0
        if(sky175.day){
          const px=($/4)%mapWidth187
          sun175=1.19
          for(const [x,y,w,h] of roofs175)if(px>=x&&px<x+w&&ht>=y&&ht<y+h){
            sun175=.68+.27*Math.max(0,1-Math.min(px-x,x+w-px,ht-y,y+h-ht)/76)
            break
          }
          sun175*=Math.max(.68,Math.min(1.22,1+.2*n[$]-.23*n[$+1]))
        }
        ((o[$] = r[$] * (0.124+sun175)),
          (o[$ + 1] = r[$ + 1] * (0.14+sun175*.96)),
          (o[$ + 2] = r[$ + 2] * (0.32+sun175*.71)));
      }
    for (let [ht, [$, xt, Y, ut]] of Wr.entries()) {
      let Dt = Math.ceil(Y * 1.22);
      if ($ + Dt < V || $ - Dt >= j || xt + Dt < N || xt - Dt >= nt) continue;
      let silhouettes=lampSilhouettes($,xt,Dt), maskWidth=Dt*2+1;
      let w = Oa($, xt, Dt, Hi, 235,true),
        ct =
          !street141?.crewStarts && Qr.indexOf(Wr[ht]) === 13
            ? [1.32, 0.17, 0.09]
            : ut
              ? [0.74, 0.87, 1.12]
              : [1.2, 0.76, 0.42];
      for (let Ut = Math.max(N, xt - Dt); Ut < Math.min(nt, xt + Dt); Ut++)
        for (let Bt = Math.max(V, $ - Dt); Bt < Math.min(j, $ + Dt); Bt++) {
          let ce = Bt - $,
            It = Ut - xt,
            At = ce * ce + It * It;
          if (At >= Dt * Dt) continue;
          let Gt = Math.sqrt(At),
            ye = Math.floor((Math.atan2(It, ce) * Hi) / Wn),
            st = 0;
          // Fade on the illuminated side of a jamb. The central ray below
          // still rejects pixels beyond a closed door or a solid wall.
          for(let ue=1;ue<=5;ue++){
            const pe=Math.min(w[(ye-ue*7)&2047],w[(ye+ue*7)&2047])
            st+=(6-ue)*(1-$e(pe+1,pe+9+Gt*.08,Gt))
          }
          st/=15;
          let ft = ye & 2047,
            Q = nh(w[ft], w.ends[ft], Gt);
          w.ends[ft] && Gt >= w[ft] && (st = Q);
          st*=shade137(w,ft,Gt)*(1-silhouettes[((Ut-xt+Dt)*maskWidth+Bt-$+Dt)*4+3]/255);
          let wt = (Bt + Ut * mapWidth187) * 4,
            _t = qc(Gt, Y),
            vt = Math.sqrt(At + 1369),
            Tt = -ce * n[wt] + It * n[wt + 1] + 37 * n[wt + 2],
            Ot = Math.min(2.5, Math.max(0.45, Tt / 37)),
            ee =
              Math.max(
                0,
                (Tt + vt * n[wt + 2]) / Math.sqrt(2 * vt * (vt + 37)),
              ) **
                8 *
              38 *
              Math.min(1, Gt / 46),
            Vt =
              _t *
              (Ot * st * 1.27 + (w.ends[ft] && Gt >= w.ends[ft] ? 0 : 0.045)),
            St =
              st * (ee * _t * 1.18 + 45 * Math.exp(-Gt * 0.037)) +
              77 * Math.exp(-Gt * 0.12);
          for (let ue = 0; ue < 3; ue++)
            o[wt + ue] += (r[wt + ue] * Vt + St) * ct[ue];
        }
    }
    for (let ht = N; ht < nt; ht++)
      for (let $ = (ht * mapWidth187 + V) * 4; $ < (ht * mapWidth187 + j) * 4; $ += 4) {
        for (let xt = 0; xt < 3; xt++) e.data[$ + xt] = mp(o[$ + xt]);
        a[$ / 4] = $e(
          18,
          92,
          o[$ + 1] - r[$ + 1] * 0.14 + (o[$] - r[$] * 0.124) * 0.48,
        );
      }
    t.putImageData(e, 0, 0, V, N, j - V, nt - N);
  }
  l();
  let h = pp(mapWidth187 / 2, mapHeight187 / 2),
    c = h.createImageData(mapWidth187 / 2, mapHeight187 / 2),
    u = new Uint8Array((mapWidth187 * mapHeight187) / 4),
    d = pp(800, 800),
    f = d.createImageData(800, 800),
    p = new Float32Array(u.length),
    x = 3,
    m = {
      rebuild() {
        (r.set(Li().getContext("2d").getImageData(0, 0, mapWidth187, mapHeight187).data),
          s.set(Li(!0).getContext("2d").getImageData(0, 0, mapWidth187, mapHeight187).data),
          n.fill(0),
          l(),
          (_ = ""),
          (P = -1),
          (M = -100));
      },
      relight(V) {
        let N = x ^ V;
        ((x = V),
          street141?.crewStarts&&N ? l() : N & 1 && l(330, 96, 898, 550),
          !street141?.crewStarts && N & 2 && l(610, 40, 1110, 550),
          (_ = ""),
          (P = -1),
          (M = -100));
      },
      canvas: h.canvas,
      light: d.canvas,
      x: 0,
      y: 0,
      update: mt,
    },
    _ = "",
    v = -1,
    M = -100,
    P = -1,
    z = -1,
    k = !1,
    R;
  // Read only the painted vehicle regions, once per surface revision.
  // Partial alpha from puddles and projected shadows belongs to the road.
  let vehicleRevision=-1,regions=[]
  function body(x,y){
    for(let i=0;i<regions.length;i++){
      const b=regions[i],u=x-b.x,v=y-b.y
      if(u>=0&&v>=0&&u<b.w&&v<b.h&&b.data[((v|0)*b.w+(u|0))*4+3]>=224)return true
    }
    return false
  }
  function refreshVehicleMask(vehicle){
    const revision=surface?.vehicleRevision
    if(!vehicle||!revision){regions=[];vehicleRevision=-1;return}
    if(revision===vehicleRevision)return
    const ctx=surface.getContext('2d')
    regions=[]
    function capture(t,w,h){
      if(!t)return
      const c=Math.abs(Math.cos(t.a)),s=Math.abs(Math.sin(t.a))
      const dx=c*w+s*h,dy=s*w+c*h
      const x=Math.floor(t.x-dx),y=Math.floor(t.y-dy)
      const image=ctx.getImageData(x,y,Math.ceil(dx*2)+2,Math.ceil(dy*2)+2)
      regions.push({x,y,w:image.width,h:image.height,data:image.data})
    }
    capture(vehicle,77,42)
    capture(vehicle.trailer,165,43)
    capture(vehicle.swift,83,35)
    vehicleRevision=revision
  }
  // Cache only geometric visibility for this eye position, never facing,
  // smoke, ambient light or discovery. Replacing the ray fan invalidates it.
  const tone=Float32Array.from({length:4096},(_,i)=>mp(i*.5))
  const sight=new Float32Array(u.length)
  let cachedFan,previousLight
  let beams137=new Map()
  function mt(V, N, j, nt, ht, $ = [], vehicle=null) {
    function ambient(x,y){
      if(!vehicle||!body(x,y))return a[y*mapWidth187+x]
      let sum=0
      for(let i=-12;i<=12;i+=6)for(let j=-12;j<=12;j+=6)sum+=a[(y+i)*mapWidth187+x+j]||0
      return Math.max(.34,sum/25)
    }
    v !== j && (u.fill(0), (v = j), (_ = ""));
    let { x: xt, y: Y, a: ut, nv: Dt } = V,
      w = N.filter((st) => st.light),
      ct = ht && nt - ht.time < 100 ? ht : null,
      Ut = [
        sky175.day,surface?.vehicleRevision,vehicle?.swift?.x,vehicle?.swift?.y,vehicle?.swift?.a,vehicle?.x,vehicle?.y,vehicle?.a,...$.map((st) => st.id),
        $.some((st) => st.slot === 3 || st.age < 550 || st.fade < 1)
          ? Math.floor(nt / 85)
          : 0,
        xt,
        Y,
        Math.round(ut * 750),
        Dt,
        eye137(V),
        ...w.flatMap((st) => [st.x, st.y, gun137(st), Math.round(st.a * 750)]),
        ct ? nt : 0,
      ].join("/");
    if (Ut === _ || nt - M < (rig173 ? 33 : 10)) return !1;
    if(P===-1)beams137.clear()
    refreshVehicleMask(vehicle);
    ((M = nt),
      (_ = Ut),
      (xt !== P || Y !== z || eye137(V) !== k) &&
        ((R = Oa(xt, Y, 415, Hi, eye137(V))), (k = eye137(V)), (P = xt), (z = Y)),
      (m.x = Math.floor(xt/2)*2 - 400),
      (m.y = Math.floor(Y/2)*2 - 400));
    let Bt = Math.cos(ut),
      ce = Math.sin(ut),
      It = Dt ? Hr.nv : Hr.far,
      awareness = !V.npc && V.health > 0 ? Hr.awareness : 3,
      At = c.data,
      Gt = $.filter((st) => st.slot === 4);
    for (let st = 0; st < u.length; st++)
      At[4*st+3]=sky175.day ? (u[st]?38:64) : (u[st]?211:242);
    if(cachedFan!==R){cachedFan=R;sight.fill(-1)}
    p.fill(0);
    for (
      let st = Math.max(0, Math.floor((Y - It) / 2));
      st < Math.min(mapHeight187 / 2, (Y + It) / 2);
      st++
    ) {
      let ft = st * 2 + 1 - Y;
      for (
        let Q = Math.max(0, Math.floor((xt - It) / 2));
        Q < Math.min(mapWidth187 / 2, (xt + It) / 2);
        Q++
      ) {
        let wt = Q * 2 + 1 - xt,
          _t = Math.sqrt(wt * wt + ft * ft) + 0.001;
        if (_t > It) continue;
        let vt = (wt * Bt + ft * ce) / _t,
          Ot = 1 - (1 - $e(0.16, 0.62, vt)) * $e(awareness, awareness + 32, _t);
        if (Ot <= 0) continue;
        const pe=st*(mapWidth187/2)+Q
        let sample=sight[pe]
        if(sample<0){
          const se=Math.floor(Math.atan2(ft,wt)*Hi/Wn),Vt=se&2047
          const St=R.ends[Vt],face=nh(R[Vt],St,_t)
          let ee=0
          if(St&&_t>=R[Vt])ee=face?5:0
          else for(let D=-2;D<=2;D++){
            const H=R[(se+D*6)&2047]
            ee+=1-$e(H+1,H+5+.026*_t,_t)
          }
          sample=sight[pe]=ee*.2+(face?2:0)
        }
        const ue=sample>=2,S=Ot*(ue?sample-2:sample)*(1-$e(It-32,It,_t))
        let G=1
        for (let D of Gt) {
          let H = D.x - xt,
            L = D.y - Y,
            J = Math.max(0, Math.min(_t, (H * wt + L * ft) / _t)) / _t,
            T = Math.hypot(H - J * wt, L - J * ft);
          G *=
            1 -
            (1 - $e(26, 60, T)) *
              $e(0, 32, _t) *
              Math.min(1, D.age / 430) *
              D.fade;
        }
        p[pe] = S * G;
        let B = Dt
            ? 1
            : Math.max(sky175.day?1.18:0,0.58 * (1 - $e(24, 84, _t)), ambient(2*Q,2*st)),
          A = p[pe] * Math.max(B * (Dt ? 1 : 0.85), ue ? 0.81 : 0);
        (A > 0.27 && (u[pe] = 1),
          (At[pe * 4 + 3] = Math.min(At[pe * 4 + 3], 231 * (1 - A))));
      }
    }
    for (let [st, ft, Q, wt, _t] of he)
      if (_t >= 0)
        for (let vt = Math.max(ft >> 1,Math.floor((Y-It)/2)); vt < Math.min((ft+wt)>>1,Math.ceil((Y+It)/2)); vt++)
          for (let Tt = Math.max(st >> 1,Math.floor((xt-It)/2)); Tt < Math.min((st+Q)>>1,Math.ceil((xt+It)/2)); Tt++) {
            let Ot = Tt * 2 + 1 - xt,
              se = vt * 2 + 1 - Y,
              ee = Math.hypot(Ot, se);
            if (ee > It || Ot * Bt + se * ce < -0.1 * ee) continue;
            let Vt = Math.floor((Math.atan2(se, Ot) * Hi) / Wn) & 2047;
            if (
              !R.ends[Vt] ||
              ee < R[Vt] - 0.8 ||
              ee > R.ends[Vt] + 0.8 ||
              (Gt.length &&
                Gt.some(
                  (pe) =>
                    Math.hypot(pe.x - xt, pe.y - Y) < ee &&
                    Math.abs((pe.x - xt) * se - (pe.y - Y) * Ot) < 48 * ee,
                ))
            )
              continue;
            let St = ((vt * mapWidth187) / 2 + Tt) * 4 + 3,
              ue =
                (1 - $e(85, It, ee)) *
                (0.65 + 0.35 * Math.max(0, (Ot * Bt + se * ce) / ee));
            At[St] = Math.min(At[St], 236 - 190 * ue);
          }
    let left=800,top=800,right=0,bottom=0
    if(previousLight)f.data.fill(0)
    const nextBeams=new Map()
    for (let st of w) ye(st, !1)
    beams137=nextBeams;
    ct && ye(ct, !0);
    for (let st of $) st.slot === 3 && ye({ ...st, a: 0 }, !0, !0);
    function ye(st, ft, Q = !1) {
      let wt = Math.cos(st.a),
        _t = Math.sin(st.a),
        vt = Q ? 134 : ft ? 107 : 320,
        key=ft?null:[st.x,st.y,gun137(st)].join('/'),
        Tt = (key&&beams137.get(key))||Oa(st.x,st.y,vt+6,1024,Q?12:gun137(st)),
        se = Math.max(m.x, 0, Math.floor((st.x - vt)/2)*2),
        ee = Math.min(m.x + 800, mapWidth187, st.x + vt);
      if(key)nextBeams.set(key,Tt)
      for (
        let Vt = Math.max(m.y, 0, Math.floor((st.y - vt)/2)*2);
        Vt < Math.min(m.y + 800, mapHeight187, st.y + vt);
        Vt+=2
      ) {
        let St = Vt+1 - st.y;
        for (let ue = se; ue < ee; ue+=2) {
          let pe = ue+1 - st.x,
            S = pe * wt + St * _t;
          if (!ft && (S < 0 || Math.abs(pe * _t - St * wt) > S * 0.71))
            continue;
          let G = ((Vt >> 1) * mapWidth187) / 2 + (ue >> 1);
          if (!p[G]) continue;
          let B = pe * pe + St * St,
            A = Math.sqrt(B) + 0.001;
          if (A > vt) continue;
          let D = Math.floor((Math.atan2(St, pe) * Tt.length) / Wn),
            H = Tt[D & (Tt.length - 1)],
            L = Tt.ends[D & (Tt.length - 1)];
          if (L ? A >= L : A > H + 12) continue;
          let J = S / A,
            T = Q
              ? 1 - $e(62, 134, A)
              : ft
                ? (1 - (nt - ct.time) / 100) * (1 - $e(0, 107, A))
                : $e(0.82, 0.996, J) *
                  (0.38 + 0.62 * $e(0.89, 1, J)) *
                  (1 - $e(98, 315, A)) *
                  $e(5, 36, A),
            U = Tt.length / 256,
            b = Tt.length - 1,
            bt = 0;
          for(let Zt=1;Zt<=3;Zt++){
            const Ze=Math.min(Tt[(D-Zt*U)&b],Tt[(D+Zt*U)&b])
            bt+=(4-Zt)*1.5*(1-$e(Ze+1,Ze+9+A*.065,A))
          }
          let be = nh(H, L, A);
          be && (bt = 9 * be * (1-$e(Math.max(H,L-7),L,A)));
          bt*=shade137(Tt,D & b,A);
          let K = Q
              ? st.fade *
                (0.94 +
                  0.07 * Math.sin(nt * 0.037 + st.id) +
                  0.04 * Math.cos(nt * 0.021))
              : 1,
            Rt = ((T * p[G] * bt) / 9) * K;
          if (Rt < 0.002) continue;
          ((At[G * 4 + 3] = Math.min(
            At[G * 4 + 3],
            242 * (1 - $e(0, .84, Rt)),
          )),
            Rt > 0.24 && (u[G] = 1));
          // Visibility stays at half resolution. Shade all four material samples
          // independently so the flashlight never magnifies a single texel.
          left=Math.min(left,ue-m.x);right=Math.max(right,ue-m.x+2)
          top=Math.min(top,Vt-m.y);bottom=Math.max(bottom,Vt-m.y+2)
          const base=(Vt*mapWidth187+ue)*4, out=((Vt-m.y)*800+ue-m.x)*4
          const Ce=Math.sqrt(B+841), metal=vehicle&&body(ue,Vt)
          const inv=1/Math.sqrt(2*Ce*(Ce+29)),green=Q ? .49 : .915,blue=ft ? .36 : .726
          const dst=f.data,rg=Rt*green,rb=Rt*blue
          for(let pixel=0;pixel<4;pixel++){
            const me=base+(pixel&1)*4+(pixel>>1)*mapWidth187*4
            const yt=out+(pixel&1)*4+(pixel>>1)*3200
            const Ae=metal?29:-pe*n[me]+St*n[me+1]+29*n[me+2]
            // Bound grazing highlights on rough ground. Keep distinct metal glints.
            const Mr=metal?1.32:1.32*Math.max(.62,Math.min(1.55,1+(Ae-29)/55))
            const glint=Math.max(0,Math.min(1,(Ae+Ce*(metal?1:n[me+2]))*inv))
            const square=glint*glint, fourth=square*square
            const O=10+(metal?61:30)*fourth*fourth+be*38
            if(metal){
              const v=97*Mr+O
              dst[yt]+=mp(v*Rt);dst[yt+1]+=mp(v*rg);dst[yt+2]+=mp(v*rb)
            }else{
              dst[yt+0]+=Math.max(0,tone[Math.min(4095,((o[me+0]+(r[me+0]*Mr+O)*Rt)*2+.5)|0)]-e.data[me+0])
              dst[yt+1]+=Math.max(0,tone[Math.min(4095,((o[me+1]+(r[me+1]*Mr+O)*rg)*2+.5)|0)]-e.data[me+1])
              dst[yt+2]+=Math.max(0,tone[Math.min(4095,((o[me+2]+(r[me+2]*Mr+O)*rb)*2+.5)|0)]-e.data[me+2])
            }
            f.data[yt+3]=255
          }
        }
      }
    }
    h.putImageData(c,0,0)
    // Include the previous beam so rotating or switching off leaves no ghost.
    const next=right>left?{left,top,right,bottom}:null
    if(previousLight){
      left=Math.min(left,previousLight.left);top=Math.min(top,previousLight.top)
      right=Math.max(right,previousLight.right);bottom=Math.max(bottom,previousLight.bottom)
    }
    if(right>left)d.putImageData(f,0,0,left,top,right-left,bottom-top)
    previousLight=next
    return true
  }
  return m;
}
et();var Cb={extension:{type:E.Environment,name:"browser",priority:-1},test:()=>!0,load:async()=>{await Promise.resolve().then(()=>(Pb(),sw))}};et();var kb={extension:{type:E.Environment,name:"webworker",priority:0},test:()=>typeof self<"u"&&self.WorkerGlobalScope!==void 0,load:async()=>{await Promise.resolve().then(()=>(Ab(),nw))}};et();dl();nl();T2();Pe();au();ri();al();or();Mt.add(Cb,kb);function S2(i,t){let e,r,s=location.hash.slice(1);if(s==="table"&&parent!==window&&location.protocol!=="file:"){let n=new MessageChannel;n.port1.onmessage=a=>a.data.error?t(a.data.error):i(a.data),e=a=>n.port1.postMessage(a);(function fieldNav(send){
 const nav=document.createElement('div')
 nav.id='fieldNav'
 nav.innerHTML=`<style>
 #fieldNav{position:fixed;z-index:1000;top:8px;left:50%;transform:translateX(-50%);display:flex;pointer-events:auto;background:#101920ee;border:1px solid #aec2cb40;border-radius:9px;box-shadow:0 4px 16px #0006;backdrop-filter:blur(12px);font:13px system-ui;color:#edf2ed}
 #fieldNav [hidden]{display:none!important} #fieldNav{max-width:calc(100vw - 12px);flex-wrap:wrap} #fieldNav button,#command127 #actions127 button{font:600 13px system-ui;color:#f6dfb3;background:transparent;cursor:pointer;padding:7px 10px;border:none;border-radius:7px;white-space:nowrap}
 #fieldNav button:hover,#fieldNav [aria-expanded=true],#command127 #actions127 button:hover{background:#e7bc7424;color:#fff}
 #fieldNav kbd,#command127 #actions127 kbd{display:inline-block;font:bold 12px monospace;color:#c4d6dc;background:#ffffff0d;border:1px solid #ffffff29;padding:1px 4px;border-radius:4px}
 #fieldNav section{position:absolute;top:42px;left:50%;transform:translateX(-50%);width:min(300px,88vw);max-height:70vh;overflow:auto;padding:14px;border-radius:10px;background:#101920fa;box-shadow:0 10px 30px #0008;border:1px solid #abc3cd44;text-align:left}
 #fieldNav section[hidden]{display:none}
 #fieldNav p{display:flex;justify-content:space-between;margin:6px 0;font:13px system-ui;color:#e5eded}
 #fieldNav strong{color:#efc07c;letter-spacing:.12em;font: bold 12px monospace}
 #command127 #actions127{display:flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:3px;padding:4px 8px;background:#101920ed;border-radius:10px}
 #command127 #actions127 .used{color:#9eacb2;text-decoration:line-through}
 #command127 #actions127 span{padding:0 5px;color:#8de1cd}
 @media(max-width:680px){#fieldNav{left:6px;transform:none}#fieldNav section{left:0;transform:none}#fieldNav button{padding:7px 5px}}
 </style><button type="button" title="Return Home and stay connected">↩ Home <kbd>F8</kbd></button><button type="button" aria-expanded="false">Controls <kbd>F2</kbd></button><section hidden></section>`
 const [back,help]=nav.querySelectorAll('button'),panel=nav.querySelector('section')
 function show(open){
  help.setAttribute('aria-expanded',String(open));panel.hidden=!open
  if(!open)return
  const director=document.querySelector('#map127')?.hidden===false
  const gm=director||document.querySelector('#toggle127')?.hidden===false
  const rows=director?[['Drag actor','Reposition'],['Drag ground','Pan'],['Wheel','Zoom'],['Click door','Door controls'],['Right-click actor','Actor menu'],['Right-click','Cancel tool'],['T','Toggle combat'],['E','Next turn']]:[['WASD','Move'],['Mouse / Left click','Aim / Fire'],['1–9','Equipment'],['B','Holster / draw'],['R','Reload'],['Space','Use selected action'],['Q / Shift + Q','Next / previous'],['I','Inventory'],['C / Z','Crouch / Prone'],['Alt + WASD','Walk'],['Space','Vault low cover'],['F / V','Light / Night vision'],['G','Carry / Drop'],['X','Melee'],['Enter','Chat'],['L / O','Aim / Overwatch'],['U / P','Clear jam / Push'],['E','End turn']]
  if(gm)rows.unshift(['Tab',director?'Return to field':'Director'])
  panel.innerHTML='<strong>'+(director?'DIRECTOR':'FIELD CONTROLS')+'</strong>'+rows.map(([key,label])=>'<p>'+label+'<kbd>'+key+'</kbd></p>').join('')
 }
 nav.onpointerdown=ev=>ev.stopPropagation()
 back.onclick=()=>{show(false);send({returnToTable:true})}
 help.onclick=()=>{show(panel.hidden);help.blur()}
 document.addEventListener('pointerdown',ev=>{if(!nav.contains(ev.target))show(false)},true)
 window.addEventListener('keydown',ev=>{
  if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.shiftKey||ev.target.closest?.('input,textarea,select,[contenteditable=true]'))return
  if(ev.key==='Escape'&&!panel.hidden)show(false)
  else if(ev.key==='F8'||ev.key==='F2'){if(!ev.repeat)(ev.key==='F8'?back:help).click()}
  else return
  ev.preventDefault();ev.stopImmediatePropagation()
 },true)
 document.body.append(nav);document.dispatchEvent(new Event("workshop-nav-ready"))
}
)(e);parent.postMessage("orsa-ready",location.origin,[n.port2])}else if(location.protocol!=="file:"){let n=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host),o="";try{o=localStorage.getItem("orsa-player")||Array.from(crypto.getRandomValues(new Uint8Array(16)),a=>a.toString(16).padStart(2,"0")).join(""),localStorage.setItem("orsa-player",o)}catch{}n.onopen=()=>n.send(JSON.stringify({key:s,identity:o})),n.onmessage=a=>i(JSON.parse(a.data)),n.onclose=a=>t(a.code===4002?"Seat already active or room full":a.code===4001?"Use the link in the host window":"Disconnected \xB7 Reload to join"),e=a=>{n.readyState===1&&n.send(JSON.stringify(a))}}else if(s==="player"&&opener){let n=new MessageChannel;n.port1.onmessage=a=>a.data.error?t(a.data.error):i(a.data),opener.postMessage("join115","*",[n.port2]),e=a=>n.port1.postMessage(a),addEventListener("pagehide",()=>e({cmd:"leave"}));let o=setInterval(()=>{opener?.closed&&(t("Host closed"),clearInterval(o))},500)}else{let n="orsa-yard-115",o=lp({read:()=>localStorage.getItem(n),write:h=>localStorage.setItem(n,h)}),a=new Set,l=o.join(h=>i(structuredClone(h)),!0);e=h=>l.receive(h),r=()=>{let h=window.open(location.href.split("#")[0]+"#player","_blank");h&&a.add(h)},addEventListener("message",h=>{if(!a.has(h.source)||h.data!=="join115"||!h.ports.length)return;let c=h.ports[0],u=o.join(p=>c.postMessage(p));if(!u)return c.postMessage({error:"Session full"});let d=setInterval(()=>{h.source.closed&&(a.delete(h.source),f())},500);function f(){clearInterval(d),u.leave(),c.close()}c.onmessage=p=>p.data.cmd==="leave"?f():u.receive(p.data)}),setInterval(o.broadcast,33)}return{send:e,invite:r}}var Bw=window.pack127.sound;async function Iw(){await Qf();let i=new Ne,t=document.createElement("canvas"),e;try{if(!rig173){e=new Ma,await e.init({width:innerWidth,height:innerHeight,antialias:!1,background:0,canvas:t});let y=e.gl,C=y.getExtension("WEBGL_debug_renderer_info");C&&/SwiftShader|llvmpipe|Software Rasterizer/i.test(y.getParameter(C.UNMASKED_RENDERER_WEBGL))&&(e.destroy(),e=void 0)}}catch{e=void 0}let r=e?t:document.createElement("canvas");document.documentElement.style.background=document.body.style.background=r.style.background="#000";Object.assign(r.style,{position:'fixed',inset:'0',width:'100vw',height:'100vh',margin:'0',display:'block'});document.body.append(r);let s=e?null:r.getContext("2d");function n(){e?e.resize(innerWidth,innerHeight):(r.width=innerWidth,r.height=innerHeight,s.imageSmoothingEnabled=!1)}n(),addEventListener("resize",n);let o=[];function a(y,C=.5,I=.5){let pt=lt.from(y);pt.source.scaleMode="nearest";let W=new ni(pt);return W.anchor.set(C,I),i.addChild(W),o.push({s:W,img:y,ax:C,ay:I}),W}let l=forestStream?forestViewCanvas():Li(),h=a(l,0,0),surface173=rig173&&(forestStream?forestViewCanvas():oe(mapWidth187,mapHeight187,()=>{})),c=forestStream?forestLightSystem():gp(l,surface173),u=a(c.light,0,0);u.blendMode="add",u.texture.source.autoGenerateMipmaps=!1;u.texture.source.scaleMode="linear";let d=-1,f=a(oe(forestStream?1:mapWidth187,forestStream?1:mapHeight187,(y,C)=>{for(let[I,pt,W,ot,rt]of he)rt===4&&(C.fillStyle="#10131b88",C.fillRect(I,pt,W,ot),C.strokeStyle="#bac3cb",C.lineWidth=1,C.strokeRect(I+.5,pt+.5,W-1,ot-1))}),0,0),p=Pr.map(y=>{
 if(street141?.crewStarts){
  const vertical=y.h>y.w,length=Math.max(y.w,y.h),depth=Math.min(y.w,y.h)
  const texture=rail=>oe(y.w,y.h,(rect,ctx)=>{
   if(vertical){ctx.translate(depth,0);ctx.rotate(Math.PI/2)}
   const fill=(x,t,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,t,w,h)}
   if(rail){
    fill(0,0,length,2,'#475457')
    for(const end of [0,length-4]){
     fill(end,0,4,depth,'#11171a');fill(end+1,1,2,depth-2,'#78b6a4')
    }
    return
   }
   fill(0,0,length,depth,'#13191e')
   fill(1,1,length-2,depth-2,'#80573c')
   fill(1,1,length-2,1,'#ddba83')
   for(let x=4;x<length-6;x+=8)fill(x,2,1,depth-3,'#533729')
   fill(length-9,2,5,4,'#282a27');fill(length-8,3,3,2,'#f5d083')
  })
  const rail=a(texture(true),0,0),leaf=a(texture(false),0,0)
  rail.visible=leaf.visible=false
  leaf.siteRail=rail
  return leaf
 }
 let C=oe(y.w,y.h,(pt,W)=>{pt(0,0,y.w,y.h,"#080d14"),pt(1,1,y.w-2,9,"#39424a");for(let ot=3;ot<y.w-3;ot+=8)pt(ot,1,1,8,"#65717a"),pt(ot+1,1,1,8,"#212a34"),pt(ot,8,4,2,"#e0ab56");pt(y.w/2-3,4,6,2,"#ff8855")});if(y.w===56){let pt=C.getContext("2d");pt.fillStyle="#525b65",pt.fillRect(0,0,y.w,12),pt.strokeStyle="#c1d0e1",pt.strokeRect(.5,.5,y.w-1,11),pt.fillStyle="#d7bd85",pt.fillRect(4,2,3,8)}let I=a(C,y.w===56?1:0,y.w===56?.5:0);return I.visible=!1,I}),x=document.createElement("div");x.style.cssText="position:absolute;left:50%;top:26%;transform:translateX(-50%);background:#0a1219ed;border-left:2px solid #bceaff;padding:5px 9px;color:#def3ff;font:bold 13px monospace;white-space:nowrap",x.hidden=!0,document.querySelector("main").append(x);let m=0,_=0;function v(y,C,I){f.position.set(y,C),f.scale.set(I),p.forEach((pt,W)=>{let ot=Pr[W],rt=Math.min(1,(performance.now()-m)/(W?240:315)),Z=_>>W&1,at=d>>W&1,q=Z+(at-Z)*rt*rt*(3-2*rt);if(pt.siteRail){
 const rail=pt.siteRail,vertical=ot.h>ot.w
 rail.visible=true;rail.position.set(y+ot.x*I,C+ot.y*I);rail.scale.set(I)
 pt.position.copyFrom(rail.position);pt.visible=q<1
 pt.scale.set(I*(vertical?1:1-q),I*(vertical?1-q:1))
 return
}
pt.visible=W===1||q<1,pt.rotation=W?q*Math.PI/2:0,pt.position.set(y+(ot.swing?ot.swing.x+ot.swing.w/2:ot.x)*I,C+(ot.swing?ot.y+ot.h/2:ot.y)*I),pt.scale.set(I,W?I*(1-.5*q):I*(1-q)),pt.alpha=Cr(T)===W?1:.85})}let M=hp(a,Wt),P=new Map,z=new WeakMap,sprite173=rig173&&a(surface173,0,0),rain175=forestStream?forestViewCanvas():oe(mapWidth187,mapHeight187,()=>{}),drops175=a(rain175,0,0),k=a(c.canvas,0,0);k.texture.source.scaleMode="linear",k.texture.source.autoGenerateMipmaps=!1;function R(y,C,I=0,pt=0,W=.38){return a(oe(y,C,(ot,rt)=>{rt.strokeStyle="rgba(177,212,195,.72)",rt.lineWidth=1,rt.strokeRect(.5,.5,y-1,C-1);for(let Z of[0,y-3])for(let at of[0,C-1])ot(Z,at,3,1,"#f0fbff")}),I,pt)}// One shared feathered texture. Projection stays in world coordinates as the camera pans.
const penumbra=oe(64,64,(_,ctx)=>{
 const g=ctx.createRadialGradient(32,32,0,32,32,32)
 g.addColorStop(0,'rgba(9,9,16,.72)');g.addColorStop(.45,'rgba(10,10,17,.52)')
 g.addColorStop(1,'rgba(10,10,17,0)');ctx.fillStyle=g;ctx.fillRect(0,0,64,64)
})
const actorShade=a(penumbra)
function lampCast(x,y,actor,lights,flares,visible){
 let dx=0,dy=0,sum=0,warm=0
 function sample(lx,ly,reach,cold){
  const vx=x-lx,vy=y-ly,d=Math.hypot(vx,vy)
  if(d>=reach||!visible(lx,ly,vx,vy,d))return
  const w=(1-d/reach)**2
  dx+=vx*w;dy+=vy*w;sum+=w;warm+=cold?0:w
 }
 for(const [lx,ly,radius,cold] of lights)sample(lx,ly,radius,cold)
 for(const f of flares)if(f.slot===3)sample(f.x,f.y,160)
 const height=actor.prone||actor.health===0?.10:actor.crouch?.24:.42
 const scale=height/(.26+sum)
 const power=Math.min(1,sum*1.6),heat=sum?warm/sum:.5
 const tint=sky175.day||actor.nv?0xffffff:
  (Math.round(162+power*(55+38*heat))<<16)|(Math.round(170+power*72)<<8)|Math.round(188+power*(67-60*heat))
 return {x:dx*scale,y:dy*scale,tint,alpha:Math.min(.84,sum*1.35)}
}
function drawCast(sprite,actor,wx,wy,sx,sy,zoom){
 const cast=lampCast(wx,wy,actor,Wr,F.fields,(lx,ly,dx,dy,d)=>d<1||trace137(lx,ly,Math.atan2(dy,dx),d,235,eye137(actor))>=d-.01)
 const length=Math.hypot(cast.x,cast.y)
 sprite.position.set(sx+cast.x*zoom*.53,sy+cast.y*zoom*.53)
 sprite.rotation=Math.atan2(cast.y,cast.x)
 sprite.scale.set((actor.type==="Ravager"?30+length:20+length)*zoom/64,(actor.type==="Ravager"?26:17)*zoom/64)
 sprite.alpha=.23+cast.alpha*.66
 return cast
}
function bodyFacing(actor,aim){
 if(actor.holstered&&!actor.action&&!actor.prone&&!actor.crouch&&Math.hypot(actor.vx,actor.vy)>100)return Math.atan2(actor.vy,actor.vx)
 return aim
}
function cameraLook(px,py,zoom){
 const nx=px/(innerWidth/2),ny=py/(innerHeight/2),radius=Math.hypot(nx,ny)
 if(radius<=.20)return {x:0,y:0}
 const progress=Math.min(1,(radius-.20)/.80)
 const lead=progress*progress*(3-2*progress)
 return {x:nx/radius*innerWidth*.20*lead/zoom,y:ny/radius*innerHeight*.20*lead/zoom}
}
let mt=R(16,24,.5,.5,.35),V=R(22,12,.5,.5,.25);function N(y,C,I){mt.visible=!1;let pt=is[active138?.panel];!pt||!Ve()||T.drag||T.action||T.carrying>=0||Ae.hidden||!Y.hidden||(mt.visible=!0,mt.position.set(y+pt.x*I,C+pt.y*I),mt.scale.set(I))}let j=Pr.map((y,C)=>R(y.w,y.h,street141?.crewStarts?0:C?1:0,street141?.crewStarts?0:C?.5:0,C?.57:.35)),nt=[R(4,16),R(4,16)],ht=new Map,$;function xt(y,C,I,pt){let W=active138?.door??-1,ot=Ve()&&!T.action&&!Ae.hidden,rt=ot&&active138?.route&&W<0&&pt&&(F.turn<0||T.left>=pt.length);$&&($.visible=!1);for(let q of[...j,...nt])q.visible=!1;if(x.hidden=!ot||W<0&&!rt,x.hidden)return;let Z=rt?pt.obstacle:Pr[W];if(rt){let q=Z.w+"x"+Z.h;ht.has(q)||ht.set(q,R(Z.w,Z.h,0,0,.22)),$=ht.get(q),$.visible=!0,$.position.set(y+Z.x*I,C+Z.y*I),$.scale.set(I)}else{let q=p[W],Xt=j[W];Xt.visible=q.visible,Xt.position.copyFrom(q.position),Xt.rotation=q.rotation,Xt.scale.copyFrom(q.scale),!q.siteRail&&W===0&&d&1&&nt.forEach((Qt,$t)=>{Qt.visible=!0,Qt.position.set(y+($t?Z.x+Z.w:Z.x-4)*I,C+(Z.y-2)*I),Qt.scale.set(I)})}}let Y=document.createElement("section");Y.id="pack",Y.hidden=!0,document.body.append(Y);let ut=-1,Dt="",w=0,ct=new Map,Ut=new Map,Bt;function ce(){if(!F||T.suppressed||T.drag||T.carrying>=0||!T.health)return null;let y=C=>Math.hypot(C.x-T.x,C.y-T.y);return[...F.bots,...F.players.filter(C=>C.npc&&C.id!==F.id).map(C=>({...C,hp:C.health}))].filter(C=>C.hp&&!C.ko&&Ga({...T,a:As},C)).sort((C,I)=>y(C)-y(I))[0]}const prompt138=document.createElement('bm-interaction')
prompt138.id='near138'
prompt138.hidden=true
prompt138.setAttribute('role','status')
prompt138.setAttribute('aria-label','Nearby actions')
const shadow143=prompt138.attachShadow({mode:'open'})
shadow143.innerHTML=`<style>
:host{all:initial;display:block;position:fixed;left:clamp(8px,calc(50% + 32px),calc(100vw - 204px));top:clamp(70px,calc(50% + 55px),calc(100vh - 134px));z-index:180;pointer-events:none;user-select:none;box-sizing:border-box;width:max-content;max-width:min(308px,calc(100vw - 20px));font:bold 14px/18px "Lucida Console",monospace;color:#eef7ef;text-shadow:1px 1px #000}
:host([hidden]){display:none!important}
*{box-sizing:border-box}
section{background:#0a171eee;box-shadow:0 0 0 2px #050a10,3px 4px 0 #0008,inset 0 0 0 1px #385260;border-left:3px solid #82c9c0;padding:3px;min-width:154px}
section{min-width:0;max-width:min(240px,calc(100vw - 20px))} section div{color:#eef7ef;flex-wrap:wrap} section footer{justify-content:flex-start}
header,div,footer{display:flex;align-items:center;gap:6px;padding:3px 6px}
header{font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:#a2ded6;justify-content:space-between}
span{min-width:0;overflow-wrap:anywhere}
small{color:#ffce89;font-size:12px;white-space:nowrap}
div{color:#b5c8cd;font-size:13px}
div.active{background:#b9d7d4;color:#10232b;text-shadow:none;font-size:14px;box-shadow:inset 3px 0 #f5bd67}
kbd{font:bold 12px/16px monospace;white-space:nowrap;background:#12252d;border:1px solid #57717e;border-bottom:2px solid #050b10;color:#ffe8bd;padding:0 5px;text-shadow:1px 1px #05080e}
footer{justify-content:space-between;flex-wrap:wrap;gap:3px 6px;border-top:1px solid #354551;margin-top:3px;font-size:12px;color:#c1d3da}
footer span{display:flex;gap:5px;align-items:center}
@media(max-width:550px){:host{left:50%;transform:translateX(-50%);top:clamp(66px,30vh,150px)}}
@media(max-height:400px){header,div,footer{padding:2px 5px}}
</style><section></section>`
const promptBody143=shadow143.querySelector('section')
const ui138=document.createElement('style')
ui138.textContent=`
#fieldCameraZoom{display:none;color:#daf0e7;font:13px monospace;background:#101c22;padding:5px;pointer-events:auto}
main.expanded #fieldCameraZoom{display:flex;align-items:center;gap:6px}
#fieldCameraZoom input{width:90px}
#gmCamera{position:absolute;right:0;top:calc(100% + 6px);background:#101c22;border:1px solid #57717e} #gmCamera summary{cursor:pointer;padding:6px;color:#edd6ac} #gmCamera>div{position:absolute;right:0;top:100%;min-width:170px;padding:9px;background:#101c22;border:1px solid #57717e;color:#dae7e5} #gmCamera label{display:block} #gmCamera input{display:block;width:100%;margin:8px 0} #gmCamera output{float:right}
#near138[hidden]{display:none!important}
body #fieldNav,body #fieldNav section,body #command127 .glass,body #command127 #actions127,body #command127 .notice,body #pack,body #kit button{
 border-radius:0;border:1px solid #466271;border-top:2px solid #709699;background:#0b171feb;backdrop-filter:none;box-shadow:0 0 0 2px #070c11,3px 4px #0005;color:#dae7e5;font:13px/1.35 monospace;letter-spacing:0}
body #command127 .head128,body #fieldNav strong,body #pack h3,body #pack header strong{color:#9ad9ce;letter-spacing:.06em;font:bold 13px monospace}
body #command127 summary,body #fieldNav p,body #pack :is(p,small,span,nav){font-family:monospace}
body #command127 summary{font-size:13px}
body #fieldNav button,body #command127 :is(button,select,input),body #command127 #actions127 button,body #pack button{
 border-radius:0;font:bold 12px/1.35 monospace;letter-spacing:0;text-shadow:1px 1px #070b11;background:#172932;color:#dfebe8;border:1px solid #38515d;box-shadow:inset 0 -2px #081218}
body #fieldNav button:hover,body #command127 button:enabled:hover,body #command127 button.on,body #pack button:enabled:hover,body #kit button.chosen{
 color:#ffdb9b;border-color:#daaa68;background:#352d24;box-shadow:inset 0 -2px #d29a55}
body #fieldNav kbd,body #command127 #actions127 kbd,body #kit kbd,body #pack kbd{border-radius:0;color:#ffdc99;background:#08141c;border:1px solid #445865;font:bold 12px monospace}
body #kit button{font-size:12px}
body #command127 .rail{width:min(264px,calc(100vw - 28px))}
body #command127 .rail.folded{width:auto}
body #command127 .row>*{min-width:0}
body #command127 .row button{white-space:normal;overflow-wrap:anywhere}
body #command127 #actions127{max-width:calc(100vw - 24px);box-sizing:border-box}
body #pack{max-width:calc(100vw - 28px);max-height:calc(100vh - 96px);overflow:auto;box-sizing:border-box}
body #pack header,body #pack nav{flex-wrap:wrap}
body #pack article>div{min-width:0}
@media(max-width:640px){body #pack article{display:block;overflow:auto}body #fieldNav button{padding:6px 4px;font-size:11px}body #command127 #toggle127{right:5px;font-size:11px}}
`
document.head.append(ui138);document.body.append(prompt138)
let pick138='',active138=null,last138='',seen138=-1
// Field controls follow the possessed character, including camera zoom.
let engineering181=false
function editEquipment181(){
 Ce.clear();Lr=-1
 rig173.editor(truck173,T,key=>Er.send({cmd:'tractor',key,epoch:F.epoch}),()=>truck173)
}
const visor181=(()=>{
 const host=document.createElement('div')
 host.id='engineering181'
 const panel=host.attachShadow({mode:'open'})
 panel.innerHTML=`<style>
 :host{position:fixed;inset:0;z-index:2147483000;pointer-events:none;color:#e2e0cf;font:13px system-ui}
 [hidden]{display:none!important}
 button,aside,output{color:inherit;background:#191914f5;border:1px solid #746547;box-shadow:0 4px 14px #0007;font:inherit}
 button{cursor:pointer;pointer-events:auto;border-radius:5px;padding:9px 13px}
 button:hover,button.on{border-color:#efbe75;color:#ffdc9a;background:#463921}
 button:disabled{opacity:.55;cursor:default}
 canvas{position:fixed;inset:0;pointer-events:none}
 nav{position:absolute;width:min(380px,94vw,94vh);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 1px #d2a46d,0 6px 30px #000b;background:repeating-conic-gradient(#cba26f 0deg 0.35deg,#151510 0.35deg 5deg);container-type:inline-size;pointer-events:auto}
 nav button{position:absolute;box-shadow:none;border:none;border-radius:50%;padding:0}
 nav .sector{inset:0;background:radial-gradient(#24241c 24%,#363429 38%,#181812 65%);color:#e6dfc8;transition:filter .14s}
 .sector span{position:absolute;transform:translate(-50%,-50%);display:grid;justify-items:center;gap:1.5cqw;font:600 3.25cqw Consolas,monospace;white-space:nowrap}
 .sector svg{width:6.4cqw;height:6.4cqw;stroke:#ebb86d;fill:none;stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round}
 .sector:disabled{opacity:1;filter:brightness(.48)}
 .sector:enabled:hover,.sector:focus-visible{background:linear-gradient(140deg,#795129,#48351d);color:white}
 .hub{inset:30%;background:#151510;border:1px solid #b38b51;font:3.25cqw monospace;line-height:1.5}
 .hub b,.hub small{display:block;color:#edbd75;letter-spacing:2px;margin:0;font:600 3cqw monospace}
 aside{position:absolute;top:65px;left:16px;border-left:3px solid #d7ab67;padding:10px;pointer-events:auto}
 strong{color:#efc684;font:600 12px monospace;letter-spacing:1.5px}
 small{display:block;color:#d0c7ae;margin:6px 0 9px}
 output{position:absolute;white-space:pre-line;padding:10px 14px;border-left:3px solid #e9b66f;line-height:1.6;max-width:285px}
 aside,output,aside button{font:600 12px monospace;border-radius:0;border:2px solid #766747;background:#191914f7;box-shadow:inset 0 0 0 2px #11110e,4px 4px #10100c99}
 aside{border-left:5px solid #e5b879;max-width:min(440px,85vw)}
 aside button{background:#292921;padding:7px 10px}
 aside small{font-size:12px;line-height:1.55}
 aside div{display:flex;gap:10px;margin:8px 0 12px;flex-wrap:wrap}
 output{white-space:pre-line;line-height:1.55;border-left:5px solid #ecb56c}
 </style><canvas hidden></canvas><nav hidden></nav><aside hidden><strong>▰ ENGINEERING</strong><small></small><div><span style="color:#ffcc54">■ POWER</span><span style="color:#50ccff">■ WATER</span><span style="color:#ff836e">■ HOT</span><span style="color:#d7a4ff">■ GAS</span><span style="color:#96ecc5">■ AIR</span></div><button>Fit / edit</button> <button>Exit</button></aside><output hidden></output>`
 document.body.append(host)
 const nav=panel.querySelector('nav'),bar=panel.querySelector('aside'),tip=panel.querySelector('output')
 const [edit,exit]=bar.querySelectorAll('button')
 const available=()=>F&&T&&!F.desk?.overview&&!F.desk?.preview&&!['Lurker','Cinderback','Spitter',"Ravager"].includes(T.type)&&!Ai.active&&!me&&!fi&&Y.hidden&&!document.querySelector('#fit178')&&!document.body.classList.contains('talk139')
 const fitting=()=>truck173&&!T.drag&&T.carrying<0&&rig173.options(truck173,T).find(o=>o.key==='outfit')
 const open=()=>{if(fitting())editEquipment181()}
 const toggle=()=>{engineering181=!engineering181;nav.hidden=tip.hidden=true;Lr=-1;pick138=''}
 edit.onclick=open;exit.onclick=toggle
 const hud=panel.querySelector('canvas'),ctx=hud.getContext('2d')
 const machines=fieldScene182()
 function fieldScene182(){
  return [[270,365,105,46,'Workshop generator'],[250,757,70,38,'Workshop generator'],[486,761,92,33,'Battery rack'],[570,757,59,40,'Diesel pump'],[770,753,83,33,'Equipment stores'],[886,756,42,36,'Water cistern']]
 }
 const hiddenDeck=a=>a.loc==='swiftInside'&&T.deck!==3||a.loc==='swiftRoof'&&T.deck===3||a.loc==='inside'&&T.deck!==1||a.loc==='roof'&&T.deck===1
 const utility=a=>rig173.socket(a)||['drum','gas','kitchen','tank','shower'].includes(a.k)
 function trace(v,ox,oy,scale){
  if(hud.width!==innerWidth||hud.height!==innerHeight){hud.width=innerWidth;hud.height=innerHeight}
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,hud.width,hud.height)
  ctx.setTransform(scale,0,0,scale,ox,oy)
  if(v.swift)outline(v.swift.x,v.swift.y,164,66,v.swift.a)
  function outline(x,y,w,h,a=0,col='#68e7d5',curve=3){
   if(x*scale+ox< -w*scale||y*scale+oy< -w*scale||x*scale+ox>innerWidth+w*scale||y*scale+oy>innerHeight+w*scale)return
   ctx.save();ctx.translate(x,y);ctx.rotate(a)
   ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,curve)
   ctx.fillStyle=col+'18';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=1.6/scale;ctx.shadowColor=col;ctx.shadowBlur=7;ctx.stroke()
   ctx.restore()
  }
  for(const [x,y,w,h] of machines)outline(x,y,w,h,0,'#ffcd78')
  for(const [bay,spec] of Object.entries(rig173.bays)){
   const h=rig173.hatch(v,bay),kg=rig173.cargoKg(v,bay)
   const colour=!rig173.parked(v,bay)?'#999d9b':kg>=spec.limit?'#ff8a68':'#ffc36e'
   outline(h.x,h.y,14,14,0,colour,1)
   ctx.save();ctx.fillStyle='#101b1e';ctx.fillRect(h.x-34,h.y+10,68,12)
   ctx.fillStyle=colour;ctx.textAlign='center';ctx.font='bold 8px monospace'
   ctx.fillText('CARGO '+Math.ceil(100*kg/spec.limit)+'%',h.x,h.y+19)
   ctx.restore()
  }
  outline(v.x,v.y,150,79,v.a,'#67edde',11)
  outline(v.trailer.x,v.trailer.y,320,78,v.trailer.a,'#67edde',26)
  for(const item of v.kit){
   if(['rack','hand','cargo'].includes(item.loc)||hiddenDeck(item)&&!utility(item))continue
   const base=item.loc==='floor'?null:item.loc.startsWith('swift')?v.swift:['cab','chassis'].includes(item.loc)?v:v.trailer
   const pos=base?rig173.transform(base,item.x,item.y):item
   const [w,h]=rig173.size(item)
   if(hiddenDeck(item)){
    ctx.save();ctx.globalAlpha=.68;ctx.imageSmoothingEnabled=false
    ctx.translate(pos.x,pos.y);ctx.rotate(base.a+(item.rot||0)*Math.PI/2)
    rig173.icon(ctx,item.k);ctx.restore()
    ctx.setLineDash([4/scale,3/scale])
   }
   outline(pos.x,pos.y,w+1,h+1,base?.a,item.powered?'#97ff98':item.on?'#ff9964':'#f9ce77')
   ctx.setLineDash([])
  }
  rig173.routes(ctx,v,a=>rig173.transform(a.loc==='chassis'?v:v.trailer,a.x,a.y),scale)
 }
 const paths={
  tools:'M14 7a5 5 0 0 0-6-5l3 4-4 4-4-3a5 5 0 0 0 6 6l8 8a3 3 0 0 0 4-4l-8-8Z',
  bag:'M5 20V9a7 7 0 0 1 14 0v11H5Zm3-1v-6h8v6M9 8h6M4 10H2v8h2m16-8h2v8h-2',
  lamp:'M5 5h14l-3 6H8L5 5ZM9 11v10h6V11M5 2h14',
  eye:'M2 12Q12-3 22 12Q12 27 2 12ZM16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0',
  weapon:'M2 5h20v5H12l-3 10H3l3-10H2ZM12 10v5h5v-5',
  fit:'M3 4h18v16H3ZM3 12h9M12 4v16M16 8h3M16 12h3M16 16h3',
  needs:'M12 21C-2 13 2 1 9 4l3 3 3-3c7-3 11 9-3 17ZM5 12h4l2-3 2 6 2-3h4',
  drop:'M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0C19 11 15 7 12 2ZM8 15l2 3',
  medic:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
  shirt:'M8 3L2 6l2 6 3-1v10h10V11l3 1 2-6-6-3q-4 6-8 0Z',
  wc:'M4 4h5v8H4ZM5 13h16q-2 6-7 6v2H8l1-4Z',
  back:'M10 5l-7 7 7 7M3 12h18'
 }
 const wardrobe=panel.appendChild(document.createElement('dialog'))
 wardrobe.style.cssText='position:fixed;inset:0;margin:auto;width:min(540px,88vw);max-height:84vh;overflow:auto;background:#191914;color:#eee8d4;border:2px solid #766747;box-shadow:inset 0 0 0 3px #03090d,6px 6px #0009;pointer-events:auto;font:13px monospace;padding:20px'
 wardrobe.innerHTML='<button style="float:right">Close ×</button><strong>FIELD KIT / CLOTHING</strong><p></p><section></section><div></div><small>Warmth lowers the cold limit. Cooling raises the heat limit. Rain protection reduces wind chill in rain.</small><small>Heat increases thirst. Prolonged exposure reduces maximum stamina. Recover within your comfort range.</small>'
 const closeKit=()=>wardrobe.close()
 wardrobe.querySelector('button').onclick=closeKit
 for(const ev of ['mousedown','pointerdown','keydown','contextmenu','wheel'])wardrobe.addEventListener(ev,e=>e.stopPropagation())
 const band=outfit=>{
  const b=rig173.comfort(outfit)
  return 'Comfort '+b.low+' to '+b.high+'°C   ·   Rain '+b.rain+'%'
 }
 const signed=n=>n>0?'+'+n:String(n)
 let kitKey=''
 function renderKit(){
  const summary=(T.deck===1?'Cabin ':'Air ')+(T.air??'–')+'°C · Feels like '+(T.feels??'–')+'°C · '+(T.thermal||'Comfortable')+(T.deck===1?' · Outside '+T.outside+'°C':'')
  const mask=(T.outfit?.face?' · Filter '+filter190(T)+'%':'')+(dust192(T)?' · ☢ '+dust192(T)+' · Wash at shower':'')
  const header=wardrobe.querySelector('p')
  if(header.textContent!==summary+mask)header.textContent=summary+mask
  const key=JSON.stringify([T.outfit,T.bag,dust192(T),!!T.filterLife,T.filterLife>=120])
  if(key===kitKey)return
  kitKey=key
  const list=wardrobe.querySelector('section'),detail=wardrobe.querySelector('div')
  list.replaceChildren();detail.style.cssText='padding:10px;color:#ffd18a;background:#18282b'
  const reset=()=>detail.textContent=band(T.outfit)
  reset()
  for(const [slot,items] of Object.entries(rig173.clothing)){
   const title=list.appendChild(document.createElement('small'));title.textContent=slot.toUpperCase()
   const row=list.appendChild(document.createElement('div'));row.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px'
   items.forEach(([label,w,c,d],i)=>{
    const button=row.appendChild(document.createElement('button'))
    button.className=(T.outfit?.[slot]??0)===i?'on':''
    button.style.cssText='font:12px monospace;text-align:left;border-radius:0;padding:8px;line-height:1.5'
    const worn=button.className==='on',owned=!i||T.bag?.[slot+i]>0
    button.disabled=worn||!owned
    if(worn)button.style.opacity='1'
    button.innerHTML='<small style="margin:0;color:#ebc789">'+(worn?'EQUIPPED':owned?'EQUIP':'NOT FOUND')+'</small><b>'+label+'</b><br>Warm '+signed(w)+' · Cool '+signed(c)+'<br>Rain '+d+'%'
    if(slot==='outer'&&i===3)button.innerHTML+='<br>−80% dose · Mask separate'
    if(slot==='face'){
     button.innerHTML='<small>'+(worn?'EQUIPPED':owned?'EQUIP':'NOT FOUND')+'</small><b>'+label+'</b><br>'+(i?'Toxic air only':'No protection')
    }
    if(garment192(T,slot,i))button.innerHTML+='<br><span style="color:#ffb870">Residue'+garment192(T,slot,i)+'</span>'
    button.onmouseenter=button.onfocus=()=>detail.textContent=band({...T.outfit,[slot]:i})
    button.onmouseleave=button.onblur=reset
    button.onclick=()=>Er.send({cmd:'tractor',key:'wear:'+slot+':'+i,epoch:F.epoch})
   })
   if(slot==='face'){
    const swap=row.appendChild(document.createElement('button'))
    swap.textContent='Replace filter · '+(T.bag.cartridge||0)+' spare'
    swap.disabled=!T.outfit?.face||!T.bag.cartridge||T.filterLife>=120
    swap.onclick=()=>Er.send({cmd:'tractor',key:'wear:filter:1',epoch:F.epoch})
   }
  }
 }
 function openKit(){nav.hidden=true;Ce.clear();Lr=-1;wardrobe.showModal();renderKit()}
 const clinic=panel.appendChild(document.createElement('dialog'))
 clinic.style.cssText=wardrobe.style.cssText
 clinic.innerHTML='<button style="float:right">Close ×</button><strong>✚ FIELD MEDIC</strong><small>Stay beside the patient during the exam. Each check costs one slow action in combat.</small><section></section><article></article>'
 clinic.querySelector('button').onclick=()=>clinic.close()
 for(const ev of ['mousedown','pointerdown','keydown','contextmenu','wheel'])clinic.addEventListener(ev,e=>e.stopPropagation())
 let lastClinic='',patientId=null
 const patients=()=>F.players.filter(t=>t.id!==F.id&&!t.dead&&!['Cinderback','Lurker','Spitter',"Ravager"].includes(t.type)&&!(t.rider>=0)&&(t.deck||0)===(T.deck||0)&&!rig173.seated(truck173,t.id)&&Math.hypot(T.x-t.x,T.y-t.y)<=46)
 function showMedical(){
  nav.hidden=true;Ce.clear();Lr=-1
  patientId=patients()[0]?.id??F.id;lastClinic=''
  clinic.showModal();updateClinic()
 }
 function updateClinic(){
  if(!clinic.open)return
  if(!truck173||!F||F.desk?.overview||T.npc||!T.health){clinic.close();return}
  const people=[...patients(),T],patient=people.find(t=>t.id===patientId)
  const report=T.exam?.id===patientId?T.exam:null
  const busy=T.action,bag=T.bag||{}
  const key=JSON.stringify([people.map(t=>t.id),patientId,report?.at,busy?.name,Math.floor((busy?.progress||0)*10),bag,T.notice,T.slow,F.turn,F.paused])
  if(key===lastClinic)return
  lastClinic=key
  const list=clinic.querySelector('section'),body=clinic.querySelector('article')
  list.replaceChildren();body.replaceChildren()
  function row(text,col='#c9d7cc'){
   const line=body.appendChild(document.createElement('div'))
   line.style.cssText='padding:7px;border-bottom:1px solid #263d43;color:'+col
   line.textContent=text
  }
  function button(parent,label,run,disabled=false){
   const b=parent.appendChild(document.createElement('button'))
   b.style.cssText='margin:4px 5px 5px 0;font:bold 12px monospace;border-radius:0'
   b.textContent=label;b.disabled=disabled;b.onclick=run;return b
  }
  for(const peer of people)button(list,peer.id===F.id?'Self':nr[peer.id]||'Patient '+peer.id,()=>{patientId=peer.id;updateClinic()},!!busy).classList.toggle('on',peer.id===patientId)
  if(!patient){row('Out of reach. Move closer on the same level.');return}
  if(people.length===1)row('Stand beside a player or human NPC and face them to examine them.','#d1b687')
  row(['scope','thermometer','medbag','geiger'].map(k=>(bag[k]?'■ ':'□ ')+rig173.medicalGoods[k][0]).join('  ·  '),'#95c7c1')
  const locked=!!busy||!Ve()||F.turn>=0&&!T.slow||rig173.held(truck173,F.id)||rig173.seated(truck173,F.id)||T.carrying>=0
  if(busy){row('Working  '+Math.round(busy.progress*100)+'%','#f2bf77');return}
  if(locked)row('Requires free hands, an available action and a patient within reach.','#ddab74')
  const act=(name,cmd,blocked=false)=>button(body,name,()=>Be(cmd,patient.id),locked||blocked)
  act('Examine · Medical Aid','exam')
  if(!report){row(T.notice||'An exam checks pulse, trauma, fractures and signs of infection.','#a7bec3');return}
  row('EXAM RECORD  /  '+new Date(report.at).toLocaleTimeString()+'  ·  '+report.roll,report.success?'#8bdfbc':'#ffb878')
  row('♥ '+report.pulse+'   ·   '+(report.temp||'No thermometer')+'   ·   HP '+report.health+'/4')
  row('Trauma · '+report.wound+'   /   Bleeding '+report.bleed+'/3',report.bleed?'#ff8a75':'#dce9dc')
  row('Bones · '+(report.fracture||'Inconclusive'))
  row('Illness · '+(report.infection||'Inconclusive'))
  if(report.cmd==='purge')row('Rad purge administered · −'+(report.success?60:30)+' RU maximum','#95c7c1')
  if(report.rad!=null){
   row('☢  Scan · '+report.rad+' RU   /   Sickness at 30 · Severe at 90',report.rad>=30?'#ffb456':'#8dd9bf')
   if(report.residue){
    const {skin,gear,pack}=report.residue
    row('Residue · Skin '+skin+'% · Worn '+gear+'% · Pack '+pack+'%',skin||gear||pack?'#ffc06c':'#8dd9bf')
    if(skin||gear||pack)row('Shower for skin and worn gear. Wash packed clothes separately. Recheck after washing.','#ebca91')
   }
   if(report.rad>0)act('Rad purge · −30 RU / −60 on success · '+(bag.radmed||0)+' left','purge',!bag.radmed)
  }else row('Carry a Geiger counter to scan radiation dose.','#d1b687')
  if(report.symptoms)row(report.symptoms,'#ffb878')
  if(report.condition)act('Treat '+rig173.hazards[report.condition].name+' · '+(bag.remedy||0)+' recovery kits','treat',!bag.remedy)
  if(!report.success)row('Retry with a medic bag for a bonus. A stethoscope gives an exact pulse.','#edbc7f')
  if(report.splint)act('Splint · '+(bag.splint||0)+' left','splint',!bag.splint)
  if(report.dress)act((report.ill?'Treat infection':'Dress wound')+' · '+(bag.med||0)+' dressings','dress',!bag.med||report.ill&&!bag.medbag)
  if(report.ill&&!bag.medbag)row('Treatment requires a medic bag.','#efc078')
  if(patient.bleed&&(patient.id===F.id||patient.rescueAlly))act('Stabilize','stabilize',patient.locked)
  if(!patient.health&&patient.rescueAlly)act('Revive','aid',patient.attempted)
 }
 const pct=k=>Math.round(T[k]||0)+'%'
 function menu(sub=''){
  nav.replaceChildren()
  const cmd=key=>Er.send({cmd:'tractor',key,epoch:F.epoch})
  const drink=()=>truck173&&rig173.options(truck173,T).filter(i=>['sipMain','sipDrum','sipSink','drinkWater'].includes(i.key.split(':')[0])&&!/Empty|Disconnected/.test(i.name)).sort((a,b)=>Number(/Contaminated/.test(a.name))-Number(/Contaminated/.test(b.name)))[0]
  const items=sub==='needs'?[
   [drink()?.name?.includes('Contaminated')?'Unsafe drink':'Drink','drop',()=>drink()&&cmd(drink().key),!drink()],
   ['Urinate','drop',()=>cmd('relieve:bladder')],
   ['Bowels','wc',()=>cmd('relieve:bowel')],
   ['Back','back',()=>menu()]
  ]:[
   [engineering181?'Exit scan':'Engineering','tools',toggle,!truck173],
   ['Fit / edit','fit',()=>{engineering181=true;open()},!fitting()],
   ['Inventory','bag',()=>Gt()],
   ['Flashlight','lamp',()=>Be('lamp')],
   ['Needs','needs',()=>menu('needs'),!truck173],
   ['Night vision','eye',()=>Be('nv')],
   [T.holstered?'Draw':'Holster','weapon',()=>Be('holster')],
   ['Clothing','shirt',openKit,!truck173],
   ['Medical','medic',showMedical,!truck173]
  ]
  const xy=(angle,radius)=>[50+Math.sin(angle)*radius,50-Math.cos(angle)*radius]
  items.forEach(([label,icon,run,disabled],n)=>{
   const step=Math.PI*2/items.length,a=n*step,h=step/2-.013,points=[]
   for(let j=0;j<=40;j++)points.push(xy(a-h+2*h*j/40,49))
   for(let j=40;j>=0;j--)points.push(xy(a-h+2*h*j/40,21))
   const b=nav.appendChild(document.createElement('button'))
   b.className='sector';b.style.clipPath='polygon('+points.map(([x,y])=>x+'% '+y+'%').join(',')+')'
   const [x,y]=xy(a,35)
   b.innerHTML='<span style="left:'+x+'%;top:'+y+'%"><svg viewBox="0 0 24 24"><path d="'+paths[icon]+'"/></svg>'+label+'</span>'
   b.disabled=!!disabled||(!Ve()||T.action)&&!['Inventory','Back'].includes(label);b.onclick=()=>{nav.hidden=true;b.blur();run()}
  })
  const hub=nav.appendChild(document.createElement('button'))
  hub.className='hub';hub.onclick=()=>nav.hidden=true
  hub.innerHTML=sub?'<b>NEEDS</b>Thirst '+pct('thirst')+'<br>Bladder '+pct('bladder')+'<br>Bowels '+pct('bowel'):'<b>FIELD</b>×<small>CLOSE</small>'
  Ce.clear();Lr=-1;nav.hidden=false
 }
 window.addEventListener('contextmenu',e=>{
  if(!available()||e.target.closest?.('button,input,select,textarea,dialog,#pack,.rail'))return
  e.preventDefault();e.stopImmediatePropagation()
  if(nav.hidden)menu();else nav.hidden=true
 },true)
 window.addEventListener('keydown',e=>{
  if(e.code==='Escape'&&!document.querySelector('#fit178')&&(!nav.hidden||engineering181)){
   e.preventDefault();e.stopImmediatePropagation()
   if(!nav.hidden)nav.hidden=true;else toggle()
  }
 },true)
 window.addEventListener('mousedown',e=>{
  if(e.button!==0||e.target===host)return
  if(!nav.hidden){nav.hidden=true;e.stopImmediatePropagation();return}
  if(engineering181&&e.target===r&&available()){
   e.stopImmediatePropagation()
   if(!tip.hidden)open()
  }
 },true)
 function inspect(v,world){
  for(const key of Object.keys(rig173.bays)){
   const pos=rig173.hatch(v,key)
   if(Math.hypot(world.x-pos.x,world.y-pos.y)<11)
    return rig173.vehicleInfo(v,key==='swift'?key:key==='tractor')+'\n'+(rig173.parked(v,key)?'Space at hatch · Open cargo':'Stop engine to open')
  }
  if(v.swift){
   const car=v.swift,q=rig173.local(car,world)
   if(Math.abs(q.x)<60&&Math.abs(q.y)<27)return rig173.vehicleInfo(v,'swift')
  }
  const t=rig173.local(v.trailer,world),b=rig173.local(v,world),hits=[]
  for(const item of v.kit){
   if(['rack','hand','cargo'].includes(item.loc)||hiddenDeck(item)&&!utility(item))continue
   const pt=item.loc==='floor'?world:['chassis','cab'].includes(item.loc)?b:t
   const [w,h]=rig173.size(item)
   if(Math.abs(pt.x-item.x)<=w/2+2&&Math.abs(pt.y-item.y)<=h/2+2){
    const text=(item.loc==='inside'?'INTERIOR · ':item.loc==='roof'?'ROOF · ':'')+rig173.info(v,item)
    if(hiddenDeck(item))hits.push(text);else hits.unshift(text)
   }
  }
  if(hits.length)return hits.join("\n")
  if(Math.abs(t.x)<=163&&Math.abs(t.y)<=43)return rig173.vehicleInfo(v,false)
  if(Math.abs(b.x)<=77&&Math.abs(b.y)<=41)return rig173.vehicleInfo(v,true)
  if(Math.hypot(world.x-770,world.y-755)<42)return 'Equipment stores · '+v.kit.filter(i=>i.loc==='rack').length+' items'
  if(Math.hypot(world.x-886,world.y-754)<28)return 'Cistern · '+(v.cleanCistern?'Clean':'Contaminated')+' · '+Math.floor(v.supply)+' L available'
  for(const [x,y,w,h,name] of machines)if(Math.abs(world.x-x)<w/2&&Math.abs(world.y-y)<h/2)return name+(name==='Diesel pump'?' · '+Math.floor(v.stock)+' L':'')
  return ''
 }
 return {isOpen:()=>!nav.hidden||wardrobe.open||clinic.open,hide(){clinic.close();closeKit();hud.hidden=nav.hidden=bar.hidden=tip.hidden=true;engineering181=false},update(x,y,ox,oy,scale){
  updateClinic()
  if(truck173&&T&&wardrobe.open)renderKit()
  if(!available()){if(wardrobe.open&&(!truck173||F?.desk?.overview||T?.npc))closeKit();hud.hidden=nav.hidden=bar.hidden=tip.hidden=true;return}
  if(!nav.hidden){
   const lim=nav.offsetWidth/2+3
   nav.style.left=Math.max(lim,Math.min(innerWidth-lim,x))+'px'
   nav.style.top=Math.max(lim,Math.min(innerHeight-lim,y))+'px'
  }
  hud.hidden=bar.hidden=!engineering181
  if(!engineering181||!truck173){tip.hidden=true;return}
  trace(view179||truck173,ox,oy,scale)
  const row=fitting()
  edit.disabled=!row
  bar.querySelector('small').textContent=(row?row.label:'Move closer to parked equipment')+' · '+rig173.summary(truck173)+' · Tank '+rig173.quality(truck173)+' · Cabin pollution '+Math.round(truck173.cabinAir||0)+'%'
  const text=inspect(view179||truck173,{x:(bt-ox)/scale,y:(be-oy)/scale})
  tip.hidden=!text||!nav.hidden
  if(!tip.hidden){
   tip.textContent=text
   tip.style.left=Math.max(4,Math.min(bt+18,innerWidth-tip.offsetWidth-8))+'px'
   tip.style.top=Math.max(4,Math.min(be+14,innerHeight-tip.offsetHeight-8))+'px'
  }
 }}
})()
function choices138(vault){
 if(!Ve()||T.action||Ai.active||T.rider>=0||document.body.classList.contains("talk139"))return []
 const rows=[]
 function add(key,obj,name,label,run,extra={}){
  rows.push({key,obj,name,label,run,...extra})
 }
 if(T.drag){add('release',T,'Body','Stop dragging',()=>Be('drag'));return rows}
 if(truck173&&T.carrying<0&&!T.npc){
  const targets=new Map()
  const opts=rig173.options(truck173,T)
  const connect=opts.some(o=>o.key==='attach')&&truck173.seats[0]===T.id
  if(connect&&!ready179)pick138='truckattach'
  ready179=connect
  const focus=opts.find(opt=>opt.key.startsWith('take')&&Math.hypot(opt.obj.x-(bt-view174.x)/view174.s,opt.obj.y-(be-view174.y)/view174.s)<14)
  if(focus&&focus.key!==hover174)pick138='truck'+focus.key
  hover174=focus?.key
  for(const opt of opts){
   if(opt.key==='drinkWater')continue // Personal canteen is available under Needs.
   if(opt.key==='outfit'&&!rig173.hand(truck173,T)&&opt.name!=='Equipment stores')continue
   if(!targets.has(opt.name))targets.set(opt.name,opt.obj)
   add('truck'+opt.key+(opt.key.startsWith('door')?opt.label:''),targets.get(opt.name),opt.name,opt.label,()=>opt.key==='outfit'?editEquipment181():Er.send({cmd:'tractor',key:opt.key,epoch:F.epoch}))
  }
  if(T.deck||rig173.seated(truck173,T.id)||rig173.held(truck173,T.id))return rows
 }
 const medic=Bi()
 if(medic){
  const name=(nr[medic.id]||'Casualty')+' · '+(medic.bleed?'Bleeding':'Down')
  const care=(cmd,label)=>add('care'+medic.id+cmd,medic,name,label,()=>Be(cmd,medic.id),{medic})
  if(medic.bleed&&!medic.locked)care('stabilize','Stabilize')
  if(!medic.health&&!medic.attempted)care('aid','Revive')

 }
 const casualty=Bi(false)
 if(casualty&&!casualty.health&&!T.prone)add('carry'+casualty.id,casualty,nr[casualty.id]||'Casualty','Carry',()=>Be('carry',casualty.id))
 const door=Cr(T),panel=Gs(T)
 if(door>=0){
  const obj=Pr[door],locked=obj.lock&&F.grid.locked
  if(!locked||T.carrying<0){
   add('door'+door,obj,obj.name,locked?'Pick lock':F.doors&(1<<door)?'Close':'Open',()=>Be('door',F.doors),{door})
   if(locked)add('force'+door,obj,obj.name,'Force open',()=>Be('force',F.doors),{door})
  }
 }
 if(T.carrying>=0){add('lower',T,'Casualty','Put down',()=>Be('drop'));return rows}
 if(panel>=0){
  const obj=is[panel]
  add('power'+panel,obj,obj.label,F.grid.off&obj.bit?'Switch on':'Switch off',()=>{In();Er.send({cmd:'switch',slot:panel,expected:F.grid.off,epoch:F.epoch,a:As})},{panel})
 }
 for(const obj of F.loot.options){
  const id='loot'+obj.id,extra={loot:obj}
  if(obj.kind==='ground'){
   for(const item of obj.preview||[]){
    const gun=item.key.startsWith('gun'),idx=+item.key.slice(3)
    if(gun&&T.owned[idx])continue
    const text=gun?jt[idx]?.name:Ni[item.key]?.[0]
    if(!text)continue
    add(id+item.key,obj,obj.name,'Take '+(gun?'':item.qty+' × ')+text,()=>{
      In();Er.send({cmd:'quick',item:item.key,source:obj.id,version:obj.version,epoch:F.epoch})
    },extra)
   }
  }
  add(id,obj,obj.name,obj.bay?'Open cargo · '+Number(obj.kg.toFixed(2))+'/'+obj.limit+' kg':obj.empty?'Inspect · empty':obj.kind==='ground'?'Inspect all':'Search',()=>Gt(obj),extra)
  if(obj.kind==='body'&&!T.prone)add(id+'drag',obj,obj.name,'Drag body',()=>Be('drag',obj.body),extra)
 }
 const route=vault===undefined?Dn({...T,a:As}):vault
 if(route&&(F.turn<0||T.left>=route.length))add('vault'+route.obstacle.x+','+route.obstacle.y,route.obstacle,'Low cover','Vault',()=>Be('vault'),{route})
 return rows
}
function select138(rows,step=0){
 let index=rows.findIndex(r=>r.key===pick138)
 if(index<0)index=0
 if(!rows.length){pick138='';return null}
 const row=rows[(index+step+rows.length)%rows.length]
 pick138=row.key
 return row
}
function draw138(y,c,q,vault){
 const rows=choices138(vault||null)
 if(seen138!==F.id){pick138='';seen138=F.id}
 const row=active138=select138(rows)
 prompt138.hidden=!row||Ae.hidden||visor181.isOpen()
 if(prompt138.hidden){return}
 if(row.door!=null){
  const door=Pr[row.door],leaf=(F.doors&(1<<row.door))&&door.swing||door
  prompt138.style.left='clamp(8px,'+Math.round(y+(leaf.x+leaf.w/2)*q+10)+'px,calc(100vw - 248px))'
  prompt138.style.top='clamp(48px,'+Math.round(c+(leaf.y+leaf.h/2)*q+12)+'px,calc(100vh - 120px))'
  prompt138.style.transform='none'
 }else if(prompt138.style.left){
  prompt138.style.removeProperty('left');prompt138.style.removeProperty('top');prompt138.style.removeProperty('transform')
 }
 const index=rows.indexOf(row),targets=new Set(rows.map(choice=>choice.obj))
 const signature=JSON.stringify([row.key,row.name,row.label,index,rows.length,targets.size])
 if(signature===last138)return
 last138=signature;promptBody143.replaceChildren()
 const node=(parent,tag,text)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el}
 const line=node(promptBody143,'div','')
 node(line,'kbd','Space');node(line,'strong',row.label)
 if(targets.size>1)node(line,'small',row.name)
 if(rows.length>1){
  const next=node(promptBody143,'footer','')
  node(next,'kbd','Q');node(next,'span','Next');node(next,'small',(index+1)+' / '+rows.length)
 }
 promptBody143.setAttribute('aria-label',row.name+' · '+row.label)

}
function meals189(p,enabled){
 if(!truck173)return ''
 const button=(key,label)=>'<button data-action="use" data-key="'+key+'" '+(enabled?'':'disabled')+'>'+label+'</button>'
 return (p.bag.fresh?button('fresh','Eat fresh · '+Math.ceil((p.freshLife||600)/60)+' min left'):'')+
 (p.bag.spoiled?button('discard','Discard spoiled ×1')+button('spoiled','Eat spoiled · Illness risk'):'')
}
function clothing186(player,enabled){
 if(!truck173)return ''
 let rows=''
 for(const [slot,items] of Object.entries(rig173.clothing)){
  const active=player.outfit?.[slot]||0
  for(const [i,[label,w,c,d]] of items.entries()){
   if(i!==active&&i&&!player.bag[slot+i])continue
   const current=i===active
   rows+='<button data-action="garment" data-key="'+slot+':'+i+'" '+(!enabled||current?'disabled':'')+' style="opacity:1;color:'+(current?'#a5d9ce':'#ffd291')+'"><i>'+slot.toUpperCase()+'</i><span>'+label+garment192(player,slot,i)+'</span><b>'+(slot==='face'?(i?'Filter '+filter190(player)+'%':'Open'):'W '+w+' / C '+c+' / '+d+'%')+'</b><em>'+(current?'Worn':'Equip')+'</em></button>'
  }
 }
 if(player.outfit?.face)rows+='<button data-action="garment" data-key="filter:1" '+(!enabled||!player.bag.cartridge||player.filterLife>=120?'disabled':'')+'>Replace filter · '+(player.bag.cartridge||0)+' spare</button>'
 const load=rig173.loadout(truck173,player)
 return '<p>'+load.kg+' / '+load.limit+' kg · Speed '+Math.round(100*load.speed)+'% · '+(load.over?'Overloaded · walking drains stamina':load.canRun?'Sprint cost ×'+load.drain.toFixed(2):'Sprint unavailable')+'</p><h3>Clothing · warmth / cooling / rain</h3>'+rows
}
function It(){return active138?.loot||null}function At(){ut>=0&&F&&Er.send({cmd:"shut",epoch:F.epoch}),ut=-1,Y.hidden=!0,Dt="",Ce.clear()}function Gt(y=null){prompt138.hidden=true;Ce.clear(),Lr=-1,In(),Y.hidden=!1,Dt="",ut=y?.id??-1,y&&Er.send({cmd:"search",source:y.id,epoch:F.epoch})}function cargoPanel198(y){
 const full=y.kg>=y.limit
 const fittings=truck173.kit.filter(a=>a.loc==='cargo'&&a.bay===y.bay)
 const kit=fittings.map(a=>'<button data-action="unload198" data-key="'+a.id+'"><span>'+rig173.catalog[a.k][0]+'</span><b>'+rig173.mass(a)+' kg</b><em>Lift</em></button>').join('')
 return '<div style="padding:8px;background:#15252a;color:#f2d599;font:12px monospace">'+Number(y.kg.toFixed(2))+' / '+y.limit+' kg · '+(full?'FULL':Number((y.limit-y.kg).toFixed(2))+' kg free')+'<div style="height:5px;margin:6px 0;background:#344446"><div style="height:100%;background:'+(full?'#e67554':'#71d3c6')+';width:'+Math.min(100,y.kg/y.limit*100)+'%"></div></div>Click to store one · Shift-click for stack</div>'+kit
}
function ye(){if(Y.hidden)return;let y=F.loot.options.find(X=>X.id===ut);if(ut>=0&&(!y||F.turn>=0&&F.turn!==F.id)||fi){At();return}let C=y&&T.search===y.id?F.loot.stock:null,I=JSON.stringify([F.saveStatus,T.plate,T.helmet,T.vest,T.slow,T.owned,T.slot,T.health,Math.ceil(T.energy),Math.ceil(T.power),F.turn,!!T.action,ut,y?.version,y?.kg,C,T.bag,T.outfit,dust192(T),filter190(T),Math.ceil((T.freshLife||600)/60),Math.ceil(T.food),T.air,T.loaded,T.reserve,T.cans,T.canLife,T.holstered,T.mags,T.packType,F.packing,F.loot.mags,T.notice,F.loot.options.map(o=>o.id)]);if(I===Dt)return;Dt=I;let pt=Object.keys(Ni),W=X=>{let dt=Ni[X][2];return dt===void 0?T.bag[X]||0:Je(dt)?T.loaded[dt]:T.reserve[dt]},ot=X=>{let dt=Ni[X][2];return dt===void 0?Ua(T.bag)+(X==="parts"?2:1)>Da:W(X)>=(Je(dt)?jt[dt].cap:2*jt[dt].reserve)};function rt(X,dt,kt){let[Ie,fe]=Ni[X],Qe=kt==="take"&&ot(X);return'<button data-action="'+kt+'" data-key="'+X+'" '+(!kt||Qe?"disabled":"")+"><i>"+fe+"</i><span>"+Ie+"</span><b>\xD7"+dt+"</b><em>"+(Qe?"Full":kt==="take"?"Take":kt?"Store 1":"")+"</em></button>"}let Z=!T.action&&(F.turn<0||F.turn===F.id),at={food:["Eat","energy",100],cell:["Replace","power",100]},q=F.loot.arms??{},Xt=Object.keys(q).map(Number);function Qt(X,dt){let kt=dt?q[X]:{loaded:T.loaded[X],reserve:T.reserve[X]},Ie=dt?T.owned[X]:y?!!q[X]:T.slot===X,fe=dt?T.owned[X]?"Owned":"Equip":y?q[X]?"Occupied":"Store":T.slot===X?"Active":"Equip";return'<button data-action="'+(dt?"take":y?"store":"equip")+'" data-key="gun'+X+'" '+(Ie||!Z?"disabled":"")+"><i>"+Ze[X]+"</i>"+jt[X].name+"<b>"+kt.loaded+" + "+kt.reserve+"</b><em>"+fe+"</em></button>"}let $t=meals189(T,Z)+Object.entries(at).map(([X,[dt,kt,Ie]])=>'<button data-action="use" data-key="'+X+'" '+(!Z||!T.bag[X]||T[kt]>=Ie&&!(truck173&&X==="food"&&T.food<100)?"disabled":"")+">"+dt+" \xB7 "+Ni[X][0]+" \xD7"+(T.bag[X]||0)+"</button>").join(""),Te=Object.entries(Ds).map(([X,dt])=>{let kt=X==="helmet"?T.helmet:X==="flak"?T.plate?0:T.vest:T.plate?T.vest:0,Ie=X==="flak"&&T.plate&&T.vest>0,fe=Ie?"Blocked":kt>=dt.level?"Worn":kt||X==="vest"&&T.vest?"Replace":"Fit";return'<button data-action="wear" data-key="'+X+'" '+(!Z||!T.bag[X]||Ie||kt>=dt.level||F.turn>=0&&!T.slow?"disabled":"")+">"+fe+" \xB7 "+dt.name+" "+kt+"/"+dt.level+"</button>"}).join(""),zt=T.plate&&T.vest===1?'<button data-action="repair" '+(!Z||!T.bag.parts||F.turn>=0?"disabled":"")+">Patch plate \xB7 1 part</button>":"",Ft=Xt.map(X=>Qt(X,!0)).join("")+pt.filter(X=>C?.[X]).map(X=>rt(X,C[X],"take")).join(""),gt=T.bag.intel?'<p style="color:#f1cb86">' + (street141?street141.notice||'STOCK NOTICE<br>Dry goods moved to the co-op. Dispensary locked.':'PATROL ORDERS  /  02<br>Collect the spare cells in Dispatch. Check the lockers along the north wall.') + '</p>':"",tt=pt.filter(X=>W(X)).map(X=>rt(X,W(X),y&&C?"store":"")).join("");if(window.fieldPack)return window.fieldPack?.({host:Y,weaponArt:sh,p:T,f:F,name:nr[F.id],items:Ni,guns:jt,clothes:rig173?.clothing,comfort:rig173?.comfort,weight:truck173&&rig173.loadout(truck173,T),source:y,stock:C,close:At,open:Gt,used:Ua(T.bag),limit:Da,enabled:Z,equip:Uc,gear:y?.bay?cargoPanel198(y):"",footer:gt,send:cmd=>{Er.send({...cmd,epoch:F.epoch});Wt("grab")}});Y.innerHTML="<header><strong>FIELD INVENTORY</strong><small>"+nr[F.id]+" &nbsp; / &nbsp; PACK "+Ua(T.bag)+" of "+Da+" \xB7 "+F.saveStatus+'</small><button data-action="close">ESC \xD7</button></header><aside id="vitals"><span>Health '+T.health+"/4</span><span>Stamina "+Math.ceil(T.energy)+"%</span><span>Battery "+Math.ceil(T.power)+"%</span>"+(T.air==null?"":"<span>Temp "+T.air+"°C</span>")+"</aside><nav>"+$t+"</nav><nav>"+Te+zt+"</nav><article>"+(y?"<div><h3>"+y.name+"</h3>"+(y.bay?cargoPanel198(y):"")+(Ft||"<p>"+(C?y.bay?"No loose supplies":"Empty":"Searching\u2026")+"</p>")+'<button data-action="take" data-key="all" '+(!Xt.some(X=>!T.owned[X])&&!pt.some(X=>C?.[X]&&!ot(X))?"disabled":"")+">Take all &nbsp; [A]</button></div>":"")+"<div>"+clothing186(T,Z)+"<h3>Pack &amp; field supplies</h3>"+tt+(y?jt.map((X,dt)=>dt>=5&&T.owned[dt]?Qt(dt,!1):"").join(""):"")+gt+"<p>Medical Aid uses dressings automatically. Ammo goes to reserves. Gadgets refill their slots.</p></div>"+(y?"":"<div><h3>Weapons &nbsp; / &nbsp; loaded + reserve</h3>"+jt.map((X,dt)=>Je(dt)||!T.owned[dt]?"":Qt(dt,!1)).join("")+"</div>")+"</article>",Y.onclick=X=>{let dt=X.target.closest("button");if(!(!dt||dt.disabled)){if(dt.dataset.action==="close"){At();return}if(dt.dataset.action==="unload198"){At();Er.send({cmd:"tractor",key:"unload:"+dt.dataset.key,epoch:F.epoch});return}if(dt.dataset.action==="garment"){Er.send({cmd:"tractor",key:"wear:"+dt.dataset.key,epoch:F.epoch});return}if(dt.dataset.action==="repair"){Be("repair");return}if(dt.dataset.action==="wear"){Er.send({cmd:"wear",item:dt.dataset.key,epoch:F.epoch}),Wt("grab");return}if(dt.dataset.action==="use"){Er.send({cmd:"use",item:dt.dataset.key,epoch:F.epoch}),Wt("grab");return}if(dt.dataset.action==="equip"){let kt=Number(dt.dataset.key.slice(3));At(),Uc(kt);return}y&&C&&(Er.send({cmd:dt.dataset.action,stack:!!y.bay&&X.shiftKey,item:dt.dataset.key,source:y.id,version:y.version,epoch:F.epoch}),Wt("weapons_mk23_mag_out",.16))}}}function st(y,C,I,pt){
 for(const pool of ct.values()){
  pool.used=0
  for(const sprite of pool.sprites)sprite.visible=false
 }
 if(Bt)Bt.visible=false
 const W=It()
 for(const pile of F.loot.ground){
  const keys=pile.icons||['parts']
  keys.forEach((key,j)=>{
   if(!ct.has(key))ct.set(key,{used:0,sprites:[]})
   const pool=ct.get(key)
   let sprite=pool.sprites[pool.used++]
   if(!sprite){
    sprite=a(groundFrame(key))
    // Match both WebGL and Canvas fallback order: terrain, pickups, light, fog, actors.
    i.setChildIndex(sprite,i.getChildIndex(u))
    const record=o.pop()
    o.splice(o.findIndex(entry=>entry.s===u),0,record)
    pool.sprites.push(sprite)
   }
   sprite.visible=true
   sprite.position.set(y+(pile.x+pile.w/2+12*(j-(keys.length-1)/2))*I,C+(pile.y+pile.h/2)*I)
   sprite.scale.set(I)
  })
 }
 if(W?.kind==='ground')return
 if(T.drag||T.carrying>=0||!W||!Ve()||T.action||Ae.hidden)return;if(W.kind==="body")return;const dx=T.x-W.x-W.w/2,dy=T.y-W.y-W.h/2
 const vertical=Math.abs(dx)*W.h>Math.abs(dy)*W.w
 const edge=vertical?(dx>0?'right':'left'):(dy>0?'bottom':'top')
 const ot=W.w+'x'+W.h+edge
 if(!Ut.has(ot))Ut.set(ot,a(oe(W.w,W.h,rect=>{
  const len=Math.min(12,vertical?W.h:W.w)
  const x=vertical?(dx>0?W.w-1:0):Math.floor((W.w-len)/2)
  const y=vertical?Math.floor((W.h-len)/2):(dy>0?W.h-1:0)
  rect(x,y,vertical?1:len,vertical?len:1,'#b1d4c3')
 }),0,0))
 Bt=Ut.get(ot),Bt.visible=!0,Bt.position.set(y+W.x*I,C+W.y*I),Bt.scale.set(I)}let ft,Q,wt=0,_t=(y,C,I=!1,pt=!1)=>Array.from({length:C},(W,ot)=>{let rt=re[y+(ot+1)];pt&&(rt=oe(rt.width,rt.height,(q,Xt)=>{Xt.drawImage(rt,0,0),Xt.globalCompositeOperation="source-in",q(0,0,rt.width,rt.height,"#05081599")}));let Z=y.startsWith("iris_")?6:0,at=a(rt,I?1-(7+Z)/rt.width:.5,I?1-(8+Z)/rt.height:.5);return at.visible=!1,at}),vt=_t("iris_merc_ak_walk_",14,!0,!0),Tt=_t("iris_merc_ak_idle_breathe_",12,!0,!0),Ot=Tt[0],se=_t("iris_player_legs_walk_",14),ee=_t("player_legs_walk_",14),Vt=a(oe(1,1,y=>y(0,0,1,1,"#e9fb8b")),0,.5);Vt.alpha=.58;let St=a(oe(4,4,y=>y(0,0,4,4,"#eef991"))),ue=_t("iris_merc_ak_walk_",14,!0),pe=_t("iris_merc_ak_idle_breathe_",12,!0);for(let y of se)y.visible=!1;let S=ee[0],G=pe[0],B=0,A=oe(42,42,(y,C)=>{let I=C.createRadialGradient(21,21,0,21,21,21);I.addColorStop(0,"#ffdf98"),I.addColorStop(.1,"#ff5326"),I.addColorStop(.32,"#ff231a88"),I.addColorStop(1,"#ff231a00"),C.fillStyle=I,C.fillRect(0,0,42,42)}),D=[[1141,389],[1215,389],[1141,505],[1215,505],[888,558]].map(([y,C])=>({x:y,y:C,dot:a(A)})),H=oe(2,1,y=>y(0,0,2,1,"#ffedc8")),L=Array.from({length:54},()=>a(H)),J=a(oe(29,29,y=>{for(let C of[1,21])y(C,13,7,3,"#111a23"),y(13,C,3,7,"#111a23"),y(C,14,7,1,"#fff7d2"),y(14,C,1,7,"#fff7d2");y(13,13,3,3,"#ffbe76")})),T=Ba(),U=T.x,b=T.y,bt=innerWidth/2,be=innerHeight/2,K=2.2,Rt=2.2,me=!1,Ce=new Set,Ae=document.querySelector("main"),Mr=document.querySelector("#stats"),hr=document.querySelector("#pause"),O,yt;function Zt(){if(!T.prone&&view179&&!T.deck&&!rig173.seated(view179,T.id)&&Uf.has("puddle-boot")&&wetContact175(rain175.getContext("2d"),qi,Zi))return;if(T.prone){Wt("step_crawl"+(1+Math.floor(Math.random()*3)),.22),Wt("crawl_rifle"+(Math.random()<.5?1:2),.14);return}if(!O||O.state!=="running")return;let y=O,C=y.createBufferSource(),I=y.createGain(),pt=y.createBiquadFilter();C.buffer=yt,C.playbackRate.value=.84+Math.random()*.32,pt.frequency.value=470+Math.random()*280,I.gain.value=.15,I.gain.exponentialRampToValueAtTime(1e-4,y.currentTime+.115),C.connect(pt).connect(I).connect(y.destination),C.start()}let Ze="1234567890-=B",Es=["ak","mk23","870","","","p89","sw457","mp5","uzi","m4","sawedoff","auto5","m4s90"],Ea=["fire","weapons_mk23","weapons_870","","","p89","sw457s","mp5","mini_uzi","ar15","sawn_off","browning_a5","m1014"],Ic=new Map;function Pa(y){if(!Ic.has(y)){let C=0;for(;re[y+(C+1)];)C++;Ic.set(y,C)}return Ic.get(y)}let Ai=cp();addEventListener("keydown",y=>{if(Ai.active){Ai.key(y,Er.send);return}if(y.key==="Enter"&&!y.repeat&&Y.hidden&&F&&!fi){y.preventDefault(),Lr=-1,Ce.clear(),In(),Ae.hidden=!1,Ai.show();return}if(y.repeat){if(/^Key[WASD]$/.test(y.code)&&Ve()&&!visor181.isOpen()&&!document.querySelector("dialog[open]")&&!y.target.closest?.("input,textarea,select,[contenteditable=true]"))Ce.add(y.code);return}if(y.code==="KeyF"&&Y.hidden&&!y.ctrlKey&&!y.altKey&&!y.metaKey&&!visor181.isOpen()){
 y.preventDefault();Be("lamp");return
}
if(y.code==="F1"){y.preventDefault(),Ae.classList.toggle("expanded");return}if(Of(),!Y.hidden){y.preventDefault();if(!y.repeat&&!y.ctrlKey&&!y.altKey&&!y.metaKey&&/^(Digit|Numpad)[1-6]$/.test(y.code))Y.shadowRoot?.querySelector('[data-pin="'+(Number(y.code.slice(-1))-1)+'"] button')?.click();if(!y.repeat&&y.code==="Enter")Y.shadowRoot?.querySelector('aside section:last-child button[data-op]:enabled')?.click();["Escape","KeyI","Space"].includes(y.code)&&At(),y.code==="KeyA"&&(Y.shadowRoot||Y).querySelector("[data-key=all]")?.click();return}if(y.code==="KeyB"&&Ve()&&!y.ctrlKey&&!y.altKey&&!y.metaKey){Lr=-1;Be("holster");return}if(y.code==="KeyJ"&&F?.gm&&T.deck!==2&&T.deck!==4&&Be("drill"),y.code==="KeyL"&&F?.gm&&Be("hostile"),y.code==="KeyY"&&Ve()&&Bi()&&Be("aid",Bi().id),y.code==="KeyK"&&F?.gm&&Be("live"),y.code==="KeyM"&&Ve()&&T.bleed&&Be("stabilize",F.id),y.code==="KeyX"&&Ve()&&!T.drag){let I=ce();Be(y.shiftKey?"takedown":"strike",I?.id??-1);return}if(y.code==="KeyG"&&Ve()){if(T.drag){Be("drag");return}if(T.carrying<0&&!Bi(false)&&It()?.kind==="body"){Be("drag",It().body);return}if(T.carrying>=0)Be("drop");else{let I=Bi(false);I&&Be("carry",I.id)}return}if(T.drag&&y.code==="KeyI")return;
if(y.code==="KeyJ"&&(T.deck===2||T.deck===4)&&Ve()){
 y.preventDefault()
 if(!y.repeat)choices138().find(o=>o.key==='truckleap')?.run()
 return
}
if(y.code==="Space"||y.code==="KeyQ"){
 y.preventDefault();if(y.repeat)return
 if(!Ve()||T.action)return
 const rows=choices138()
 if(y.code==="KeyQ"){active138=select138(rows,y.shiftKey?-1:1);return}
 const choice=rows.find(row=>row.key===pick138)
 if(!choice&&pick138)return
 const use=choice||rows[0]
 if(use){
   const force=y.shiftKey&&use.door!==undefined&&rows.find(row=>row.key==='force'+use.door)
   ;(force||use).run()
 }
 return
}
if(y.code==="KeyI"&&F&&!T.suppressed&&T.health&&T.carrying<0&&!me&&!fi){Gt();return}if(window.fieldQuickUse&&!visor181.isOpen()&&!y.target.closest?.("input,textarea,select,[contenteditable=true]")&&!y.altKey&&!y.ctrlKey&&!y.metaKey&&/^(Digit|Numpad)[1-6]$/.test(y.code)){
 y.preventDefault();if(!y.repeat)window.fieldQuickUse(+y.code.slice(-1)-1);return
}
let C=Ze.indexOf(y.code.replace(/^(Digit|Numpad|Key)/,"").replace("Minus","-").replace("Equal","="));if(C>=0&&!y.ctrlKey&&!y.altKey&&!y.metaKey){y.preventDefault(),Uc(C);return}y.code==="KeyC"&&Be("crouch"),y.code==="KeyZ"&&Be("prone"),Ce.add(y.code),y.code==="KeyV"&&Be("nv"),y.code==="KeyN"&&Er.invite?.(),y.code==="KeyR"&&Be("reload"),y.code==="KeyE"&&Be("end"),y.code==="KeyT"&&Be("mode"),y.code==="KeyH"&&(Ae.hidden=!Ae.hidden),!fi&&y.code==="Escape"&&(F?.desk?(!y.repeat&&Er.send({cmd:"desk",op:"pause",paused:!F.paused}),me=false):me=!me,Ae.hidden=!1,hr.textContent=me?"YOUR CONTROLS PAUSED   /   ESC TO RESUME":"",Ce.clear())}),addEventListener("keyup",y=>Ce.delete(y.code)),addEventListener("blur",()=>{Ce.clear(),T.vx=T.vy=0}),addEventListener("mousemove",y=>{Y.hidden&&!Ai.active&&!y.target.closest?.("#comms")&&(bt=y.clientX,be=y.clientY)}),addEventListener("wheel",fieldWheel,{passive:false})
let gait=1,wheelTravel=0,lastWheel=0,gaitSeat=null
const gaitNames=['Crouch','Walk','Fast walk','Run'],gaitSpeeds=[88,88,112,148]
const cameraSetting=document.createElement('label')
cameraSetting.id='fieldCameraZoom'
cameraSetting.innerHTML='<span>Camera zoom</span> <input type="range" aria-label="Camera zoom" min="60" max="300" step="1"> <output></output> <small>Alt + wheel</small>'
document.querySelector('#help').after(cameraSetting)
const zoomSlider=cameraSetting.querySelector('input')
const batteryAction=document.createElement('button')
batteryAction.hidden=true
batteryAction.type='button'
batteryAction.onclick=()=>{
 batteryAction.blur()
 if(!F||T.power!==0||F.desk?.preview)return
 if(T.bag?.cell)Er.send({cmd:'use',item:'cell',epoch:F.epoch})
 else if(F.gm&&globalThis.generatedField)Er.send({cmd:'desk',op:'testLamp',n:F.id,epoch:F.epoch})
 else Gt()
}
function showBattery(){
 const empty=T.power===0&&!F.desk?.preview
 batteryAction.hidden=!empty
 if(!empty)return
 const label=T.bag?.cell?'BAT 0% · Fit dry cell':F.gm&&globalThis.generatedField?'BAT 0% · GM recharge':'BAT 0% · Need dry cell'
 if(batteryAction.textContent!==label)batteryAction.textContent=label
}
const gmCamera=document.createElement('details')
gmCamera.id='gmCamera';gmCamera.hidden=true
gmCamera.innerHTML='<summary>Camera</summary><div><label>Field zoom <output>220%</output><input aria-label="GM field zoom" type="range" min="60" max="300" step="1"></label><button type="button">Reset to 220%</button><small hidden>Press Tab to see field zoom.</small></div>'
const gmSlider=gmCamera.querySelector('input')
function mountGmCamera(){document.querySelector('#fieldNav')?.append(gmCamera,batteryAction)}
mountGmCamera();document.addEventListener('workshop-nav-ready',mountGmCamera,{once:true})
gmCamera.onkeydown=e=>{if(e.target===gmSlider)e.stopPropagation()}
gmSlider.oninput=()=>setCameraZoom(Number(gmSlider.value),true)
gmCamera.querySelector('button').onclick=()=>setCameraZoom(220,true)
function setCameraZoom(value,save){
 const percent=Number.isFinite(value)?Math.min(300,Math.max(60,Math.round(value))):220
 Rt=percent/100;zoomSlider.value=gmSlider.value=String(percent)
 gmCamera.querySelector('output').textContent=percent+'%'
 cameraSetting.querySelector('output').textContent=percent+'%'
 if(save)try{localStorage.setItem('meridian.cameraZoom',String(percent))}catch{}
}
let savedZoom=220
try{savedZoom=Number(localStorage.getItem('meridian.cameraZoom')??220)}catch{}
setCameraZoom(savedZoom,false);K=Rt
zoomSlider.addEventListener('input',()=>setCameraZoom(Number(zoomSlider.value),true))
let zoomTravel=0,lastZoomWheel=0
function fieldWheel(event){
 if(event.altKey&&!event.ctrlKey&&!event.metaKey&&F&&!F.desk?.overview&&Y.hidden&&!Ai.active&&!visor181.isOpen()&&!event.target.closest?.('dialog,input,textarea,select,button,#comms,.rail')){
  if(!event.deltaY)return
  event.preventDefault()
  const now=performance.now(),delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1)
  if(now-lastZoomWheel>220||Math.sign(delta)!==Math.sign(zoomTravel))zoomTravel=0
  lastZoomWheel=now;zoomTravel+=delta
  if(Math.abs(zoomTravel)>=32){setCameraZoom(Rt*100-Math.sign(delta)*10,true);zoomTravel=0;ki='Zoom '+zoomSlider.value+'%';pi=now+900}
  return
 }
 if(!F||!Ve()||T.action||F.desk?.overview||visor181.isOpen()||!Y.hidden||Ai.active||event.ctrlKey||
   event.target.closest?.('dialog,input,textarea,select,button,#comms,.rail')||truck173&&rig173.seated(truck173,F.id))return
 if(!event.deltaY)return
 event.preventDefault()
 const now=performance.now(),delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1)
 if(now-lastWheel>220||Math.sign(delta)!==Math.sign(wheelTravel))wheelTravel=0
 wheelTravel+=delta;lastWheel=now
 if(Math.abs(wheelTravel)<32)return
 wheelTravel=0
 if(gaitSeat!==F.id){gaitSeat=F.id;gait=T.crouch||T.prone?0:1}
 if(now>(fieldWheel.sent||0)+450){if(T.crouch||T.prone)gait=0;else if(!gait)gait=1}
 const next=Math.max(0,Math.min(3,gait-Math.sign(delta)))
 if(next===gait&&!T.prone)return
 gait=next;fieldWheel.sent=now
 In();Er.send({cmd:'wheelStance',crouch:gait===0,epoch:F.epoch})
 ki=gaitNames[gait];pi=now+900
};let F,Fc=0,Ps=[],Cs=[],As=0,fi="",ki="",pi=0,qi=T.x,Zi=T.y,Ff=document.querySelector("#info"),Gf=document.querySelector("#help"),Ri=new Map;function beast140(X,t){
 const img=t.type==="Ravager"?ravagerArt.pose(t):t.type==="Spitter"?spitterArt.pose(t):t.type==="Lurker"?zombieArt.pose(t,art175,poses175):cinder140.pose(t)
 if(!X.beast){X.beast=a(img);X.record=o[o.length-1]}
 else if(X.record.img!==img){
   const tex=lt.from(img);tex.source.scaleMode="nearest";X.beast.texture=tex;X.record.img=img
 }
 return X.beast
}
function Df(y){const shade=a(penumbra);shade.visible=false;let C=["iris_merc","motor","bodyg","police","truck"][y%5],I=_t(C+"_ak_walk_",14,!0),pt=_t(C+"_ak_idle_breathe_",12,!0),W=_t(y===0?"iris_player_legs_walk_":"player_legs_walk_",14),ot=a(oe(68,15,(Z,at)=>{Z(0,0,68,15,"#0a1019dd"),at.font="bold 10px monospace",at.textAlign="center",at.fillStyle=y>=5?"#ff9771":"#9fe8db",at.fillText(nr[y]||"Contact",34,11)})),rt=a(oe(1,1,Z=>Z(0,0,1,1,"#f5996d")),0,.5);return{shade,run:I,idle:pt,legs:W,tag:ot,bar:rt,x:null,y:null,show:[]}}let ks=a(oe(1,1,y=>y(0,0,1,1,"#ffdb89")),0,.5),Rn=a(oe(5,2,y=>{y(0,0,5,2,"#cd903d"),y(1,0,3,1,"#ffeeb8")})),Ca=a(A),Gc=a(oe(16,16,y=>{y(0,7,16,2,"#ffb760"),y(7,0,2,16,"#fff2c4")})),w2=["merc","motor","bodyg","police","truck"],Bn=new Map,Rs=new Map;const carry174=new Map()
const sprites175=new Map()
function pose175(id,actor,moving,time,shadow){
 if(!art175.naturalWidth||actor.dead||actor.hp===0||actor.health===0||actor.rider>=0||actor.carrying>=0||actor.drag||actor.type==='Cinderback')return
 const work=actor.job175>0,tool=work&&actor.tool175
 const interact=work||['pick','force','exam','dress','splint','treat','purge'].includes(actor.action?.name)
 if(!interact&&(!actor.holstered||actor.action))return
 const type=interact?'interact':moving?(Math.hypot(actor.vx,actor.vy)>105?'run':'walk'):'idle'
 const frames=poses175.poses[id%5][type]
 const phase175=actor.sling175&&work?Math.min(3,Math.floor((280-actor.job175)/70)):-1
 const index=phase175>=0?(actor.holstered?3-phase175:phase175):interact?(tool?[2,3,4,5,4,3][Math.floor(time/75)%6]:Math.floor(time/72)%10):moving?Math.floor((actor.distance||0)*frames.length/(type==='run'?33:24))%frames.length:Math.floor(time/141)%frames.length
 const key=[id,type,index,tool,shadow,!!actor.prone].join('/')
 if(!sprites175.has(key)){
  const [x,y,w,h]=frames[index]
  const img=oe(52,76,(_,ctx)=>{
   ctx.imageSmoothingEnabled=false
   if(actor.prone){
    ctx.fillStyle='#191d22';ctx.fillRect(20,38,12,14);ctx.fillRect(19,49,6,11);ctx.fillRect(27,49,6,11)
    ctx.fillStyle='#363839';ctx.fillRect(21,42,10,6);ctx.fillRect(20,50,4,7);ctx.fillRect(28,50,4,7)
   }
   ctx.drawImage(art175,x,y,w,h,26-Math.round(w/2),45-h,w,h)
   if(tool){
    ctx.save();ctx.translate(32,Math.max(15,48-h));ctx.rotate((index-3.5)*.48)
    ctx.drawImage(art175,506,624,4,12,-2,-10,4,12);ctx.restore()
   }
   if(shadow){ctx.globalCompositeOperation='source-in';ctx.fillStyle='#05081599';ctx.fillRect(0,0,52,76)}
  })
  const sprite=a(img)
  sprite.visible=false;sprites175.set(key,sprite)
 }
 return sprites175.get(key)
}
// Keep an untouched frame for swaps. Canvas fallback and Pixi share the dressed frame.
const frames186=new WeakMap()
function dress186(sprite,actor,legs=false,who=actor.id){
 if(!sprite||actor.npc&&actor.sprite!=='natasha')return
 const first=usesMorozovSkin(actor,who)
 const nat=first||actor.sprite==='natasha'||/^(Natalia Dmitrievna|Natasha\b)/i.test(nr[who]||actor.name||"")
 if(!truck173&&!nat&&!frames186.has(sprite))return
 const outfit=actor.outfit||{},outer=outfit.outer||0
 const key=(first?2000:nat?1000:0)+(legs&&outer===3?300:legs?10*(outfit.legs||0)+(outfit.feet||0):100*(outfit.face||0)+10*outer+(outfit.torso||0))
 let cache=frames186.get(sprite)
 if(!cache&&!key)return
 if(!cache){
  const record=o.find(entry=>entry.s===sprite)
  if(!record||record.img.width<2)return
  cache={record,base:record.img,original:sprite.texture,key:0}
  frames186.set(sprite,cache)
 }
 if(cache.key===key)return
 cache.key=key
 if(!key){cache.record.img=cache.base;sprite.texture=cache.original;return}
 const w=cache.base.width,h=cache.base.height
 if(!cache.canvas){
  cache.canvas=oe(w,h,()=>{})
  cache.texture=lt.from(cache.canvas);cache.texture.source.scaleMode='nearest'
 }
 const ctx=cache.canvas.getContext('2d')
 ctx.clearRect(0,0,w,h);ctx.drawImage(cache.base,0,0)
 const img=ctx.getImageData(0,0,w,h),pixels=img.data
 const cx=Math.round(sprite.anchor.x*w),cy=Math.round(sprite.anchor.y*h)
 const shirt=[null,[212,182,128],[179,86,65]][outfit.torso||0]||(first?[94,88,65]:nat?[224,197,155]:null)
 const jacket=[null,[231,159,52],[132,174,191],[235,170,50]][outer]
 const trousers=[null,[191,165,112],[109,131,146]][outfit.legs||0]||(first?[69,68,65]:nat?[102,94,65]:null)
 const boots=[null,[178,123,66],[188,200,205]][outfit.feet||0]||(first?[92,59,42]:nat?[108,64,42]:null)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=4*(y*w+x),dx=Math.abs(x-cx+.5),dy=y-cy
  if(pixels[i+3]<120)continue
  const lum=(pixels[i]+2*pixels[i+1]+pixels[i+2])/4
  if(lum<19)continue
  let tint
  if(legs)tint=outer===3?(Math.abs(dy+.5)>=h*.27?[52,61,57]:jacket):Math.abs(dy+.5)>=h*.27?boots:trousers
  else{
   // Preserve head, hands, weapon and any carried equipment.
   if(outer===3&&dx<12&&dy>=-8&&dy<=7){
    tint=dx>=9?[49,54,48]:dx>7&&dy>=-3&&dy<=1?[242,220,138]:jacket
   }else{
   if(dx>10||dy< -6||dy>7||dx<4&&dy<5||pixels[i]>pixels[i+1]*1.6&&pixels[i]>85)continue
   tint=jacket||shirt
   if(outer===2&&dy>=4&&dx<7)tint=[225,211,171]
   if(outer===1&&dy===1&&dx>5)tint=[245,224,147]
   }
  }
  if(!tint)continue
  const shade=Math.min(1.25,lum/104+.12)
  for(let j=0;j<3;j++)pixels[i+j]=Math.round(tint[j]*shade)
 }
 ctx.putImageData(img,0,0)
 if(outer&&!legs){
  // Stepped fleece collar or shell seam, clipped to the animated shoulders.
  ctx.globalCompositeOperation='source-atop'
  for(const side of [-1,1])for(let n=0;n<6;n++){
   const x=cx+(side===1?n:-1-n),y=cy+5-Math.floor(n/3)
   ctx.fillStyle=outer===2?'#655746':'#543c21';ctx.fillRect(x,y,1,2)
   ctx.fillStyle=outer===2?(n%2?'#d1b592':'#f1dbb3'):'#f8c458';ctx.fillRect(x,y,1,1)
  }
  ctx.globalCompositeOperation='source-over'
 }
 if(outer===3&&!legs){
  ctx.globalCompositeOperation='source-atop'
  for(const d of [-1,1]){
   ctx.fillStyle='#423d2b';ctx.fillRect(cx+(d===1?5:-7),cy-5,2,10)
   ctx.fillStyle='#fff0a1';ctx.fillRect(cx+(d===1?5:-7),cy+1,2,2)
  }
  ctx.fillStyle='#232b2a';ctx.fillRect(cx-3,cy+3,6,3)
  ctx.fillStyle='#e5b446';ctx.fillRect(cx-2,cy+4,4,1)
  ctx.globalCompositeOperation='source-over'
 }
 if(nat&&!legs&&outer!==3)(first?pc01Head:natashaHead)(ctx,cx,cy)
 if(outfit.face&&!legs){
  // Forward is up in the animated body frames.
  const palette={x:'#101619',g:'#46524a',s:'#839483',b:'#4d979c',l:'#c4eee1',y:'#d1a550'}
  const mask=['....xxxx....','...xgssgx...','..xxggggxx..','.xxxgxxgxxx.','xglbbxxbblgx','xgbbgxxgbbgx','xxggxxxxggxx','ysxxgssgxxsy','ggx.xggx.xgg','xx...xx...xx']
  let front=cy-8
  if(w===52&&h===76){
   while(front<cy&&pixels[4*(front*w+cx)+3]<100)front++
  }
  mask.forEach((line,y)=>[...line].forEach((k,x)=>{
   if(palette[k]){ctx.fillStyle=palette[k];ctx.fillRect(cx+x-6,front+y-2,1,1)}
  }))
 }
 cache.texture.source.update()
 cache.record.img=cache.canvas;sprite.texture=cache.texture
}
const nata=globalThis.natashaPoses,nataSprites=new Map(),nataTransitions=new Map()
const isNat=(actor,id)=>usesMorozovSkin(actor,id)||actor.sprite==='natasha'||/^(Natalia Dmitrievna|Natasha\b)/i.test(actor.name||nr[id]||'')
function nataFrame(name,index,shadow=false,who="preview"){
 const key=who+"/"+name+'/'+index+'/'+shadow
 if(!nataSprites.has(key)){
  let img=nata.frame(name,index)
  if(shadow){const base=img;img=oe(64,64,(_,ctx)=>{ctx.drawImage(base,0,0);ctx.globalCompositeOperation='source-in';ctx.fillStyle='#05081599';ctx.fillRect(0,0,64,64)})}
  const sprite=a(img);sprite.visible=false;sprite.fullBody=true;nataSprites.set(key,sprite)
 }
 return nataSprites.get(key)
}
function dressedNatFrame(name,index,actor,who){
 const sprite=nataFrame(name,index,false,who)
 dress186(sprite,usesMorozovSkin(actor,actor.id)?{...actor,sprite:'pc01'}:{...actor,sprite:'natasha'},false,who)
 return frames186.get(sprite)?.record.img||nata.frame(name,index)
}
if(nata&&rig173)rig173.meleePortrait=(actor,name,phase)=>isNat(actor,actor.id)&&dressedNatFrame(name,Math.max(0,Math.min(11,Math.floor(phase*12))),actor,'contact'+actor.id)
if(nata&&rig173)rig173.seatedPortrait=(actor,seat,time)=>{
 if(!actor||!isNat(actor,actor.id))return
 const name=seat===0?'drive':'sit'
 const entry=nataTransitions.get(actor.id)
 if(entry?.name==='sitDown'&&time-entry.start<480)return dressedNatFrame('sitDown',Math.max(0,Math.floor((time-entry.start)/40)),actor,'seat'+actor.id)
 return dressedNatFrame(name,Math.floor(time/nata.clips[name].ms*12)%12,actor,'seat'+actor.id)
}
function nataTransition(snapshot){
 if(!nata||!snapshot.players)return
 if(!F||snapshot.epoch!==F.epoch){nataTransitions.clear();return}
 for(const p of snapshot.players){
  if(!isNat(p,p.id))continue
  const old=F.players.find(t=>t.id===p.id);if(!old)continue
  let name
  if(p.health<old.health)name=p.health===0?'fall':'stagger'
  else if((p.swiftRest!=null)!==(old.swiftRest!=null))name=p.swiftRest!=null?'lie':'wake'
  else if(old.action?.name==='vault'&&!p.action)name='vaultLand'
  else if(p.deck!==old.deck)name=p.deck===4||p.deck===2?'ladder':p.deck&&old.deck?'descend':p.deck?'reach':'standUp'
  else if(F.tractor&&snapshot.tractor&&rig173.seated(F.tractor,p.id)&&!rig173.seated(snapshot.tractor,p.id))name='standUp'
  else if(F.tractor&&snapshot.tractor&&!rig173.seated(F.tractor,p.id)&&rig173.seated(snapshot.tractor,p.id))name='sitDown'
  else if(!!old.prone!==!!p.prone)name=p.prone?'goProne':'rise'
  else if(!!old.crouch!==!!p.crouch)name=p.crouch?'crouchDown':'standUp'
  if(name)nataTransitions.set(p.id,{name,start:performance.now()})
 }
}
function bunkAnchor(actor){
 const bunk=actor.swiftRest!=null&&view179?.kit?.[actor.swiftRest]
 if(!bunk||bunk.loc!=='swiftInside'||!view179.swift)return null
 const angle=bunk.rot*Math.PI/2
 const pos=rig173.transform(view179.swift,bunk.x-10*Math.cos(angle),bunk.y-10*Math.sin(angle))
 return {...pos,rotation:view179.swift.a+angle-Math.PI/2}
}
function nataLive(actor,id,moving,time,shadow){
 if(!nata||!isNat(actor,id))return
 const action=actor.action?.name,transition=nataTransitions.get(id)
 if(action==='vault'||action==='reload'||action==='throw')return
 let name,phase
 if(actor.forcedSleep&&!actor.dead)name="sleep"
 else if(transition&&time-transition.start<nata.clips[transition.name].ms){
  name=transition.name;phase=Math.max(0,(time-transition.start)/nata.clips[name].ms)
 }else if(actor.health===0||actor.dead||actor.ko)name=actor.dead?'death':'down'
 else if(['aid','stabilize','exam','dress','splint','treat','purge'].includes(action))name='aid'
 else if(actor.poseMs>0&&nata.clips[actor.poseCue]){name=actor.poseCue;phase=Math.max(0,1-actor.poseMs/nata.clips[name].ms)}
 else if(actor.action?.name==='pick'||actor.action?.name==='force')name='reach'
 else if(actor.swiftRest!=null)name='sleep'
 else if(actor.holstered&&!action&&!actor.job175){
  if(actor.prone)name=moving?'crawl':'proneIdle'
  else if(actor.crouch)name=moving?'lowWalk':'crouchIdle'
  if(name&&moving)phase=(actor.distance||0)/23%1
 }
 if(!name)return
 return nataFrame(name,Math.min(11,Math.floor(12*(phase??time/nata.clips[name].ms%1))),shadow,id)
}
// A local model review inside the Workshop. It never issues an actor command.
function setupNatashaReview(){
 const nav=document.querySelector('#fieldNav');if(!nata||!nav)return
 const button=document.createElement('button');button.textContent='Natasha poses';nav.append(button)
 const dialog=document.createElement('dialog')
 dialog.style.cssText='background:#172127;color:#dcc9a5;border:2px solid #65827c;padding:14px;font:14px monospace'
 dialog.innerHTML='<strong>Natasha · Workshop pose check</strong><p><select aria-label="Animation"></select> <button type="button">Turn 45°</button> <button type="button">Close</button></p><canvas width="160" height="120" style="width:min(360px,70vw);image-rendering:pixelated;background:#313631"></canvas>'
 document.body.append(dialog);const select=dialog.querySelector('select'),canvas=dialog.querySelector('canvas'),ctx=canvas.getContext('2d')
 const shared={
  idle:['Stand holstered',{holstered:true}],walk:['Walk holstered',{holstered:true,vx:45}],run:['Sprint holstered',{holstered:true,vx:145}],
  work:['Repair with spanner',{holstered:true,job175:800,tool175:true}],draw:['Draw or holster',{job175:200,sling175:true}],
  pistol:['Pistol ready',{slot:1}],rifle:['Long gun ready',{slot:0}],pump:['Shotgun ready',{slot:2}],
  pistolFire:['Fire pistol',{slot:1,reviewFire:true}],rifleFire:['Fire long gun',{slot:0,reviewFire:true}],pumpFire:['Fire and cycle shotgun',{slot:2,reviewFire:true}],
  pistolReload:['Reload pistol',{slot:1,action:{name:'reload'}}],rifleReload:['Reload long gun',{slot:0,action:{name:'reload'}}],
  shotgunReload:['Load shotgun',{slot:2,action:{name:'reload',duration:1800,amount:3}}],
  low:['Prone with pistol',{slot:1,prone:true}],vault:['Vault',{action:{name:'vault'}}],throwable:['Throw grenade',{slot:4,action:{name:'throw'}}]
 }
 for(const [id,[label]] of Object.entries(shared))select.add(new Option(label,id))
 for(const [id,clip] of Object.entries(nata.clips))select.add(new Option(clip.label,id))
 let angle=0,started=0
 select.onchange=()=>started=performance.now()
 dialog.querySelector('button').onclick=()=>angle+=Math.PI/4;dialog.querySelectorAll('button')[1].onclick=()=>dialog.close()
 function show(time){
  if(!dialog.open)return
  const name=select.value,elapsed=Math.max(0,time-started),actor={...T,id:0,sprite:'natasha',outfit:T&&isNat(T,F?.id)?T.outfit:{},health:4,hp:4,holstered:false,action:null,prone:false,crouch:false,rider:-1,carrying:-1,drag:null,dead:false,deck:0,swiftRest:null,job175:0,poseMs:0,slot:0,distance:elapsed/15,vx:0,vy:0}
  let frame,ax=.5,ay=.5
  if(shared[name]){
   Object.assign(actor,shared[name][1]);if(actor.action)actor.action={...actor.action,progress:(elapsed%1500)/1500}
   if(actor.sling175)actor.job175=280*(1-(elapsed%900)/900)
   const moving=!!actor.vx
   const sprite=pose175(0,actor,moving,time,false)||Dc(0,actor,moving,time,false,true)||pe[Math.floor(elapsed/130)%12]
   ax=sprite.anchor.x;ay=sprite.anchor.y;dress186(sprite,actor,false,0);frame=frames186.get(sprite)?.record.img||o.find(t=>t.s===sprite)?.img
  }else frame=dressedNatFrame(name,Math.floor(elapsed/nata.clips[name].ms*12)%12,actor,'preview')
  ctx.clearRect(0,0,160,120);ctx.save();ctx.translate(80,60);ctx.rotate(angle);ctx.imageSmoothingEnabled=false
  if(frame)ctx.drawImage(frame,-frame.width*ax*1.5,-frame.height*ay*1.5,frame.width*1.5,frame.height*1.5);ctx.restore();requestAnimationFrame(show)
 }
 button.onclick=()=>{dialog.showModal();started=performance.now();requestAnimationFrame(show)}
}
if(document.querySelector("#fieldNav"))setupNatashaReview();else document.addEventListener("workshop-nav-ready",setupNatashaReview,{once:true})
function Dc(y,C,I,pt,W=!1,review=false){
 if(!review&&truck173&&rig173.held(truck173,y)&&rig173.ready()){
   const item=rig173.hand(truck173,{id:y}),hose=truck173.hose===y||truck173.line===y,flat=!hose&&!truck173.loose.find(t=>t.by===y)?.hp
   const id=[y,hose,flat,W,item?.k].join('/')
   if(!carry174.has(id)){
    const image=oe(64,64,(_,ctx)=>rig173.carryArt(ctx,y,hose,flat,W,item))
    const sprite=a(image)
    sprite.visible=false
    carry174.set(id,sprite)
   }
   return carry174.get(id)
 }
const customNat=!review&&nataLive(C,y,I,pt,W);if(customNat)return customNat;
const unarmed175=pose175(y,C,I,pt,W);if(unarmed175)return unarmed175;
if(y>=5&&C.hp===0){let kt="patrol"+y+ +!!C.ko+ +!!C.marked;return Rs.has(kt)||Rs.set(kt,a(dp(y,C.marked,C.ko))),Rs.get(kt)}let ot=C.action,rt=ot?.name==="vault",Z=ot?.name==="reload",at=C.prone,q=C.slot??0,Xt=Je(q),Qt=Is(q),$t=review?(C.reviewFire?pt%900:1000):pt-(Bn.get(y)??-1e3),Te=q===2?650:Math.min(jt[q].delay,Qt?260:145);if(!ot&&!at&&$t>=Te&&q===0)return null;let zt=at&&q===5?"sw457":Es[q],Ft=at?"player_"+zt+"_prone_":w2[y%5]+"_"+zt+"_",gt,tt,X=(kt,Ie)=>1+Math.max(0,Math.min(kt-1,Math.floor(Ie*kt)));if(rt)gt="merc_climb_",tt=X(19,ot.progress);else if(Xt)ot?.name==="throw"?(gt=at?"player_throwable_prone_throw_":"merc_throw_grenade_",tt=X(at?7:13,ot.progress)):(gt="player_throwable_"+(at?"prone_":"")+(I?"walk_":"idle_"),tt=1+Math.floor(I?C.distance/3:B)%(I&&!at?14:10));else if(q>=5&&!(Z&&at&&q>=11)){let kt=!at&&(q===8||q===10);Z?(gt=Ft+"reload"+(q===10&&!at?"_regular":at||q>=11?"_fast":"")+(ot.empty&&q<10?"_empty":"")+"_",tt=X(Pa(gt),ot.progress)):$t<Te?(gt=Ft+"shoot"+(kt?"_regular":q===12||at&&q===11?"_fast":"")+"_",tt=X(Pa(gt),$t/Te)):(gt=Ft+(I?"walk":"idle_breathe")+(kt?"_regular":"")+"_",tt=1+Math.floor(I?C.distance*(at?1/3:7/17):B)%Pa(gt))}else if(Z&&Qt)if(!at)gt=Ft+"reload_regular_",tt=X(29,ot.progress);else{let kt=ot.progress*ot.duration;kt<450?(gt=Ft+(ot.empty?"reload_start_empty_":"reload_start_"),tt=X(ot.empty?18:10,kt/450)):kt<ot.duration-330?(gt=Ft+"reload_insert_",tt=X(Pa(gt),(kt-450)%390/390)):(gt=Ft+"reload_finish_",tt=X(5,(kt-ot.duration+330)/330))}else Z?(gt=Ft+"reload"+(at?"_fast":"")+(ot.empty?"_empty":"")+"_",tt=X(q===1?ot.empty?24:at?22:21:at?ot.empty?26:22:ot.empty?37:28,ot.progress)):$t<Te?(gt=Ft+(Qt?at?"shoot_fast_":"shoot_regular_":"shoot_"),tt=X(Qt?at?6:10:at||q===1?3:2,$t/Te)):(gt=Ft+(I?"walk_":"idle_breathe_"),tt=C.hp===0?1:1+Math.floor(I?C.distance*(at?1/3:7/17):B)%(at?10:I||Qt?14:10));let dt=y+"_"+gt+tt+W+"_"+(C.hp===0?"down":"up")+"_"+!!C.marked;if(!Rs.has(dt)){let kt=re[(y===0?"iris_":"")+gt+tt];if(!kt)return null;if(C.hp===0){let fe=kt;kt=oe(fe.width+2,fe.height+2,(Qe,Me)=>{if(C.marked){for(let[qr,Ii]of[[0,1],[1,0],[2,1],[1,2]])Me.drawImage(fe,qr,Ii);Me.globalCompositeOperation="source-in",Qe(0,0,fe.width+2,fe.height+2,"#bfe8ff"),Me.globalCompositeOperation="source-over"}Me.drawImage(fe,1,1),C.marked&&(Me.globalCompositeOperation="source-atop",Qe(0,0,fe.width+2,fe.height+2,"#95d6ff66"))})}W&&(kt=oe(kt.width,kt.height,(fe,Qe)=>{Qe.drawImage(kt,0,0),Qe.globalCompositeOperation="source-in",fe(0,0,kt.width,kt.height,"#05081599")}));let Ie=a(kt,at||rt||Xt?.5:1-(y===0?13:7)/kt.width,rt?.5:at?.51:Xt?.5:1-(y===0?14:8)/kt.height);Rs.set(dt,Ie)}return Rs.get(dt)}let Uf=new Map;function Of(){if(!O&&window.AudioContext){O=new AudioContext,yt=O.createBuffer(1,Math.ceil(O.sampleRate*.16),O.sampleRate);let y=yt.getChannelData(0);for(let C=0;C<y.length;C++)y[C]=Math.random()*2-1;for(const name of ['puddle-boot','puddle-tyre','vend-machine','vend-drink']){
 fetch(location.origin+'/'+name+'.ogg').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(b=>O.decodeAudioData(b)).then(b=>Uf.set(name,b)).catch(()=>{})
}fetch(location.origin+'/swift-horn.ogg').then(r=>r.arrayBuffer()).then(b=>O.decodeAudioData(b)).then(b=>Uf.set('swiftHorn',b)).catch(()=>{});for(let[C,I]of Object.entries(Bw)){let pt=Uint8Array.from(atob(I),W=>W.charCodeAt(0));O.decodeAudioData(pt.buffer).then(W=>Uf.set(C,W)).catch(()=>{})}}O?.state==="suspended"&&O.resume()}function Wt(y,C=.25,I=0){if(!O)return;let pt=Uf.get(y);if(!pt&&!y.startsWith("fire"))return;let W=O.createBufferSource(),ot=O.createGain();W.buffer=pt||yt,W.playbackRate.value=.98+Math.random()*.04,ot.gain.value=C,W.connect(ot).connect(O.destination),W.start(O.currentTime+I)}let M2=document.querySelector("#kit"),E2=jt.map((y,C)=>{let I=document.createElement("button");return I.innerHTML="<kbd>"+Ze[C]+"</kbd>"+sh(C)+"<span>"+y.name+"</span><b></b>",I.title=Ze[C]+" \xB7 "+y.name,I.onclick=()=>Uc(C),M2.append(I),I}),Bs=100;function Uc(y){if(!Ve()){ki="Waiting for turn",pi=performance.now()+750;return}if(T.action){ki="Busy",pi=performance.now()+500;return}if(!T.owned[y]){ki="Find "+jt[y].name+" first",pi=performance.now()+950;return}(y!==T.slot||T.holstered)&&(Bn.delete(F.id),ki="",pi=0,Be("equip",y))}let Oc=a(oe(32,32,(y,C)=>{C.strokeStyle="#ffe1a1",C.lineWidth=2,C.beginPath(),C.arc(16,16,13,0,Math.PI*2),C.stroke(),y(14,14,4,4,"#ffbe75")})),Aa=Array.from({length:30},()=>{let y=oe(144,144,()=>{}),C=a(y),I=y.getContext("2d");return I.imageSmoothingEnabled=!1,{s:C,c:I,key:"",clip:new Path2D}});function P2(y,C,I,pt){let W=0;function ot(Z){let at=Aa[W++],{s:q,c:Xt}=at;return q.alpha=1,q.visible=!0,q.position.set(y+I*Z.x,C+I*Z.y),q.scale.set(I),Xt.clearRect(0,0,144,144),Xt.save(),Xt.translate(72,72),q.texture.source.autoGenerateMipmaps=!1,at}function rt(Z,at,q,Xt,Qt,$t,Te=1){let zt=re[at];Z.save(),Z.translate(q,Xt),Z.rotate(Qt),Z.scale($t,$t),Z.globalAlpha=Te,Z.drawImage(zt,-zt.width/2,-zt.height/2),Z.restore()}for(let Z of Q){let at=Z.action;if(at?.name!=="throw"||!Number.isFinite(at.tx)||at.progress<.4)continue;let q=(at.progress-.4)/.6,Xt=4*q*(1-q),Qt={x:Z.x+(at.tx-Z.x)*q,y:Z.y+(at.ty-Z.y)*q};if(Z!==ft&&!Fe(ft,Qt,Q,F.fields))continue;let{c:$t}=ot(Qt);$t.fillStyle="#0009",$t.fillRect(-5,1,10,3),rt($t,Z.slot===3?"light_flare_active":"world_smoke_grenade_thrown",0,-Xt*23,q*10,1.3+.5*Xt),$t.restore()}for(let Z of F.fields){let at=Z.x-ft.x,q=Z.y-ft.y;if(at*Math.cos(ft.a)+q*Math.sin(ft.a)<Math.hypot(at,q)*.2-16||Z.slot===3&&!Fe(ft,Z,Q,F.fields))continue;let Xt=ot(Z),{c:Qt}=Xt,$t=Z.age,Te=Z.slot===4;if(Z.slot===-2){Xt.s.alpha=Z.fade;Qt.fillStyle="#89652aa8";Qt.beginPath();Qt.ellipse(0,0,15,12,.3,0,Math.PI*2);Qt.fill();Qt.fillStyle="#dbac56";Qt.fillRect(-6,-4,3,2);Qt.fillRect(6,4,2,2);Qt.restore();continue}if(Xt.s.alpha=Z.fade*(Te?.79:1),Xt.key!==F.resetID+"/"+Z.id){Xt.key=F.resetID+"/"+Z.id,Xt.clip=new Path2D;for(let zt=0;zt<120;zt++){let Ft=zt*Math.PI/60,gt=ke(Z.x,Z.y,Ft,74);Xt.clip.lineTo(Math.cos(Ft)*gt,Math.sin(Ft)*gt)}Xt.clip.closePath()}if(Qt.clip(Xt.clip),rt(Qt,Te?"world_smoke_grenade_thrown":"light_flare_active",0,0,1.13,1.3),Te){Qt.globalAlpha=1;let zt=Math.min(1,.22+$t/570);for(let Ft=0;Ft<43;Ft++){let gt=($t/2100+Ft*.618)%1,tt=Ft*2.4+gt*.58,X=(Ft%4===0?10:35)*zt*(.65+.55*gt),dt=1+Math.floor(gt*6);rt(Qt,"smoke_effect_"+dt,Math.cos(tt)*X,Math.sin(tt)*X,tt+gt,zt*(1.02+.73*gt),.57*Math.sin(gt*Math.PI))}}else{Qt.globalCompositeOperation="lighter",rt(Qt,"vfx_light_flare_"+(1+Math.floor($t/68)%6),6,-2,0,1.6);for(let zt=0;zt<9;zt++){let Ft=($t/660+zt*.37)%1;Qt.fillStyle="rgba(255,144,58,"+(1-Ft)+")",Qt.fillRect(7+Math.sin(zt*35)*Ft*17,-2-32*Ft+19*Ft*Ft,1.5,2)}Qt.globalCompositeOperation="source-over";for(let zt=0;zt<4;zt++){let Ft=($t/1700+zt*.25)%1;rt(Qt,"vfx_smoke_"+(1+Math.floor(Ft*6)),6+16*Ft*Ft,-4-36*Ft,Ft,.4+Ft,.4*(1-Ft))}}Qt.restore()}for(let Z=0;Z<W;Z++)Aa[Z].s.texture.source.update();for(let Z=W;Z<Aa.length;Z++)Aa[Z].s.visible=!1}let Lc="";function C2(y){let C=y.action;if(!C){Lc="";return}if(Lc!==C.name){if(Lc=C.name,C.name==="pick"){Wt("pick1",.45),Wt("pick2",.45,1.2);return}if(C.name==="force"){Wt("swing",.4);return}if(["strike","takedown"].includes(C.name)){Wt("swing",.34);return}if(C.name==="lift"||C.name==="lower"){Wt("grab",.36),Wt("land",.2,.43);return}if(C.name==="aid"||C.name==="stabilize"){Wt("grab",.28);return}if(C.name==="throw")Wt("weapons_grenade_throw",.38,.12),y.slot===3&&Wt("items_flare_use",.21,.51);else if(C.name==="reload"&&y.slot>=5){let I=Ea[y.slot]+"_";if(y.slot===10)Wt(I+"open"),Wt(I+"eject",.3,.28),Wt(I+"insert1",.3,.72),Wt(I+"close",.3,1.28);else if(y.slot>=11)for(let pt=0;pt<C.amount;pt++)Wt(I+"insert"+(1+pt%2),.32,.4+pt*.39);else Wt(I+"mag_out",.35,.07),Wt(I+"mag_in",.37,C.duration*56e-5),C.empty&&Wt(I+(y.slot<=6?"slide_release":"bolt_forward"),.32,C.duration*.001-.21)}else if(C.name==="reload"&&y.slot===1)Wt("weapons_mk23_mag_out",.35,.06),Wt("weapons_mk23_mag_in",.39,.57),C.empty&&Wt("weapons_mk23_slide_release",.35,1);else if(C.name==="reload"&&y.slot===2)for(let I=0;I<C.amount;I++)Wt("weapons_870_shell_in"+(1+I%2),.36,.39+I*.39);else C.name==="vault"?(Wt("grab"),Wt("swing",.21,.19),Wt("land",.29,.58)):(Wt(C.empty?"mag_out_empty":"mag_out",.35,.12),Wt("mag_in",.38,.85),C.empty&&(Wt("bolt_back",.32,1.33),Wt("bolt_forward",.36,1.53)))}}let ve,Lf="",Nf=Li(),Hf=Jf(Nf,y=>Er.send({...y,epoch:F.epoch}),y=>Be(y));function A2(y){
 nataTransition(y);
 if(y.players&&F?.tractor&&y.epoch===F.epoch&&!document.hidden&&O?.state==='running'){
  const listener=y.players.find(p=>p.id===y.id)
  for(const [i,state] of Object.entries(y.tractor?.soda||{})){
   const machine=globalThis.fieldScene172?.vendors?.[i]
   if(!listener||!machine||state.serial===(F.tractor.soda?.[i]?.serial||0))continue
   const gain=Math.max(0,1-Math.hypot(machine.x-listener.x,machine.y-listener.y)/(state.ready?210:85))
   if(gain)Wt(state.ready?'vend-machine':'vend-drink',gain*.65)
  }
 }
 if(y.players&&F&&y.tractor?.swift?.hornAt&&y.tractor.swift.hornAt!==F.tractor?.swift?.hornAt&&O?.state==='running'){
  const me=y.players.find(p=>p.id===y.id),s=y.tractor.swift
  if(me)Wt('swiftHorn',.65*Math.max(0,1-Math.hypot(me.x-s.x,me.y-s.y)/500))
 }

 if(!document.hidden&&O?.state==='running')for(const cue of y.footsteps||[]){
  if(cue.scream){
    const voice=O.createOscillator(),gain=O.createGain(),pan=O.createStereoPanner(),at=O.currentTime
    voice.type='sawtooth';pan.pan.value=cue.side
    voice.frequency.setValueAtTime(680,at);voice.frequency.exponentialRampToValueAtTime(1480,at+.14)
    voice.frequency.exponentialRampToValueAtTime(430,at+.68)
    gain.gain.setValueAtTime(.001,at);gain.gain.exponentialRampToValueAtTime(Math.max(.002,cue.level*.23),at+.05)
    gain.gain.exponentialRampToValueAtTime(.001,at+.7)
    voice.connect(pan).connect(gain).connect(O.destination);voice.start(at);voice.stop(at+.71)
    continue
  }
  const buffer=Uf.get('step_crawl'+(1+Math.floor(Math.random()*3)))||Uf.get('step_crawl1')
  if(!buffer)continue
  const sound=O.createBufferSource(),gain=O.createGain(),filter=O.createBiquadFilter(),pan=O.createPanner()
  sound.buffer=buffer;sound.playbackRate.value=(cue.running?1.12:.84)+Math.random()*.07
  pan.panningModel='HRTF';pan.positionX.value=cue.side;pan.positionZ.value=-cue.front
  filter.frequency.value=cue.muffled?720:cue.front<0?2400:5600
  gain.gain.value=cue.level
  sound.connect(filter).connect(pan).connect(gain).connect(O.destination);sound.start()
 }
if(y.dialogue139!==undefined){Ce.clear();Lr=-1;document.body.classList.toggle("talk139",!!y.dialogue139)}if(y.report){Hf(y);return}if(y.chat){Ai.message(y.chat,F?.id);return}let C=JSON.stringify(y.layout||[]),I=C!==Lf;if(I&&(Oi(y.layout||[]),Lf=C),y.calls)for(let rt in y.calls)nr[rt]=y.calls[rt];for(let rt of M.fresh(y)){if(rt.kind!=="blood")continue;let Z=[...y.bots,...y.players].find(at=>Math.hypot(rt.x-at.x,rt.y-at.y)<2);Z&&P.set(Z.id,performance.now()+105)}const lighting175=sky175.day!==!!y.grid.day;sky175.day=!!y.grid.day;let pt=lighting175||(F?.grid.off??0)!==y.grid.off||(F?.grid.broken??0)!==y.grid.broken;pt&&Ui(y.grid),F&&F.grid.off!==y.grid.off&&Wt((F.grid.off^y.grid.off)&16?"breaker_box1":"light_switch",.34),F?.grid.locked&&!y.grid.locked&&Wt(y.grid.forced?"lock_break":"unlock1",.5),(M.sync(y)||pt||I)&&!forestStream&&(Nf.getContext("2d").drawImage(Li(),0,0),c.rebuild(),h.texture.source.update()),d!==y.doors&&(_=d<0?y.doors:d,m=performance.now(),d=y.doors,rs(d),c.relight(d),h.texture.source.update());let W=y.players.find(rt=>rt.id===y.id);if(!W)return;let ot=!F||F.id!==y.id||y.rejoined||y.epoch!==F.epoch;if(F&&F.resetID!==y.resetID&&(ve=null,pi=0,Y.hidden=!0,ut=-1,w=0),ot?(Ps=[],Cs=[],Fc=W.ack,Ce.clear()):Ps=Ps.filter(rt=>rt[3]>W.ack),F&&W.health<T.health&&document.querySelector("#medhud")?.animate([{boxShadow:"0 0 42px #e24537"},{boxShadow:"none"}],600),(!W.health||W.suppressed)&&(Ps=[],Cs=[],Fc=W.ack,qi=W.x,Zi=W.y,Y.hidden=!0,ut=-1),T.drag&&!W.drag){let rt=y.loot.options.findIndex(Z=>Z.body===T.drag.id);w=Math.max(0,rt)}sky175.day=!!y.grid.day;sky175.rain=y.grid.rain||0;const prior195=view179
 Object.assign(T,W);truck173=restore195(y,T)
 for(let rt of Ps)T.distance+=predict195(T,rt,y.turn)
 reconcile195(prior195,truck173,ot||F?.resetID!==y.resetID,T.id)
 ot&&(qi=T.x,Zi=T.y,U=T.x,b=T.y,Lr=-1,Qi=0,Y.hidden=!0),F&&T.slot!==F.players.find(rt=>rt.id===F.id)?.slot&&Bn.delete(y.id),W.action?.name==="vault"&&(qi=W.x,Zi=W.y),W.action?.landed&&!F?.players.find(rt=>rt.id===y.id)?.action?.landed&&(Wt("land",.52),Wt("grab",.3)),C2(W),F=y,Hf(y);gmCamera.hidden=!y.desk;gmCamera.querySelector('small').hidden=!y.desk?.overview;for(let rt of y.events){ve={...rt,time:performance.now()},rt.id===y.id&&(ki=rt.label+"  "+rt.dice.join(" / "),pi=ve.time+1200),Bn.set(rt.id,performance.now());let Z=Math.random()<.5?"1":"2",at=rt.slot??0;Wt((at?Ea[at]+"_fire":"fire")+Z,rt.id===y.id?.34:.17),Wt((Is(at)?"weapons_casings_12gauge":at===0||at===9?"545mm":"weapons_casings_45acp")+Z,.16,at===2?.35:.21),at===2&&(Wt("weapons_870_pumpback_loaded",.19,.23),Wt("weapons_870_pumpforward_loaded",.2,.43))}}let Er=S2(A2,y=>{fi=y,Ce.clear(),Ae.hidden=!1,hr.textContent=y}),k2=fp();function Bi(alliesOnly=true){if(!F||T.drag||T.carrying>=0||!T.health)return null;let y=C=>Math.hypot(T.x-C.x,T.y-C.y);return F.players.filter(C=>C.id!==F.id&&(!alliesOnly||C.rescueAlly)&&!C.dead&&C.rider<0&&(!C.health||C.bleed)&&y(C)<=46).sort((C,I)=>y(C)-y(I))[0]}let Ve=()=>!F?.paused&&!F?.desk?.overview&&!F?.desk?.preview&&!T.suppressed&&T.health>0&&Y.hidden&&F&&!fi&&!me&&(F.turn<0||F.turn===F.id);function In(){if(!F||fi)return;let y=Cs;Cs=[],Er.send({cmd:"input",a:As,epoch:F.epoch,steps:y})}function Be(y,C=-1){
 if(y==='lamp'&&F){
  if(fi||me||F.paused||F.desk?.preview||T.forcedSleep||T.suppressed||!T.health){
   ki=fi||((me||F.paused)?'Resume to use light':F.desk?.preview?'Viewing only':'Character unable to use light')
   pi=performance.now()+2500;return
  }
 }
if(!(!F||fi||me)&&!(y==="fire"&&(T.drag||T.carrying>=0||!T.health))){if(y==="fire"&&Je(T.slot)&&Un(T,T.slot,As,Bs)<22){ki="Too close",pi=performance.now()+800;return}In(),Er.send({cmd:y,slot:C,distance:Bs,epoch:F.epoch,a:As})}}let Lr=-1,Nc=0;r.addEventListener("mousedown",y=>{Ai.active||T.holstered||y.button!==0||!Ve()||T.action||(Of(),Be("fire"),F.turn<0&&[0,7,8,9].includes(T.slot)&&(Lr=T.slot,Nc=performance.now()+jt[Lr].delay+6))}),addEventListener("mouseup",()=>Lr=-1),addEventListener("blur",()=>Lr=-1);function R2(){x.hidden=!0}let B2=up(a);function I2(y,C,I,pt,W){if(!F)return;let ot=F.players.find(gt=>gt.id===F.id),rt=F.turn<0?"FREE":"R"+F.round+" / "+nr[F.turn],Z=Dn(ft);draw138(y,C,I,Z);xt(y,C,I,active138?.route),st(y,C,I,W),ye(),N(y,C,I);let at=Bi();k2(ot,F,prompt138.hidden?at:null,ce());R2();if(window.fieldQuickHUD)window.fieldQuickHUD({p:ot,name:nr[F.id],id:F.id,host:M2,items:Ni,guns:jt,ready:Ve,weaponArt:sh,close:At,equip:Uc,
 send:cmd=>Er.send({...cmd,epoch:F.epoch}),hint:text=>{ki=text;pi=performance.now()+1400},
 inspect:key=>{Gt();ye();Y.shadowRoot?.querySelector('main [data-id="carry-'+CSS.escape(key)+'"]')?.click()}
});else for(let gt=0;gt<jt.length;gt++){let tt=E2[gt],X=ot.loaded[gt]+(Je(gt)?"":" / "+ot.reserve[gt]),dt=tt.querySelector("b");dt.textContent!==X&&(dt.textContent=X),tt.hidden=!ot.owned[gt],tt.classList.toggle("chosen",gt===ot.slot),tt.disabled=!!ot.drag||!!ot.action||ot.carrying>=0||!ot.health}let q=ot.action?ot.action.name.toUpperCase()+" "+Math.round(ot.action.progress*100)+"%":W<pi?ki:F.turn>=0&&!Ve()?"Waiting":ot.ammo===0?ot.reserve[ot.slot]?"Reload [R]":"Empty":ot.carrying>=0?"Carrying":ot.holstered?"HOLSTERED · B draw":jt[ot.slot].name,Xt=Z&&Ve()&&Cr(T)<0?F.turn>=0&&T.left<Z.length?"  \u2022  Move spent":"  \u2022  SPACE Vault":"",Qt=(ot.prone?"PRONE  /  ":"")+(F.gm?"GM \xB7 ":"")+nr[F.id]+"   /   "+F.online+" online   /   "+rt+"   \u2022   "+q+(F.turn===F.id?"   "+(T.left/20).toFixed(1)+"m   "+(ot.slow?"Action ready":"Slow spent"):"");Ff.textContent!==Qt+Xt&&(Ff.textContent=Qt+Xt);let Te=("[Enter] Chat    [WASD] Move    [Shift] Sprint    [C] Walk    [Z] Prone    [R] Reload    [X] Strike    [Shift X] Knockout    [G] Carry / drag    [M] Self aid    "+("[I] Inventory    "+(F.saveStatus==="Saved"?"":F.saveStatus+"    ")+(ot.power<=0?"Replace cell    ":"")+(F.gm?(Er.invite?"[N] Add player    ":"")+"[T] "+(F.turn<0?"Start turns":"Free move")+"    [Tab] Director    [K] Friendly fire    [O] Overwatch    [L] Aim    ":"")+(F.turn>=0&&(F.gm||F.turn===F.id)?"[E] "+(F.turn===F.id?"End turn":"Skip turn"):""))).trim().split(/  +/).join(`
`);Gf.textContent!==Te&&(Gf.textContent=Te);for(let gt of Ri.values()){gt.show.length||(gt.x=null);for(let tt of gt.show)tt.visible=!1;gt.show=[]}for(let gt of[...F.players,...F.bots]){let tt=gt.ko?{...gt,hp:0}:gt;if(tt.drag||["strike","takedown"].includes(tt.action?.name)||tt.rider>=0||tt.carrying>=0||tt.id===F.id||T.drag?.id!==tt.id&&!tt.peripheral&&!Fe(ft,tt,Q,F.fields))continue;Ri.has(tt.id)||Ri.set(tt.id,Df(tt.id));let X=Ri.get(tt.id),dt=1-Math.exp(-pt*25);if(tt.deck&&truck173&&view179){
 const q=rig173.local(rig173.deckBody(F.tractor,tt),tt)
 if(X.deck!==tt.deck||!X.local)X.local=q
 else{X.local.x+=(q.x-X.local.x)*dt;X.local.y+=(q.y-X.local.y)*dt}
 const pos=rig173.transform(rig173.deckBody(view179,tt),X.local.x,X.local.y);X.x=pos.x;X.y=pos.y
}else{(X.x===null||Math.hypot(tt.x-X.x,tt.y-X.y)>70)&&(X.x=tt.x,X.y=tt.y),X.x+=(tt.x-X.x)*dt,X.y+=(tt.y-X.y)*dt;}X.deck=tt.deck;let kt=y+(T.drag?.id===tt.id?T.drag.x:X.x)*I,Ie=C+(T.drag?.id===tt.id?T.drag.y:X.y)*I,fe=Math.hypot(tt.vx,tt.vy)>2,Qe=Math.floor((tt.distance||0)*7/17)%14,Me=["Lurker","Cinderback","Spitter","Ravager"].includes(tt.type)?beast140(X,tt):Dc(tt.id,tt.health===0?{...tt,hp:0,prone:!0,distance:0,marked:at===tt}:tt.hp===0?{...tt,prone:!0,distance:0,marked:!T.drag&&Ve()&&It()?.body===tt.id}:tt,fe,W)??(fe?X.run[Qe]:X.idle[Math.floor(B)%12]),qr=X.legs[fe?Qe:0];dress186(Me,tt);dress186(qr,tt,true);Me.tint=P.get(tt.id)>W?16734266:16777215,Me.position.set(kt,Ie),Me.rotation=((tt.job175?tt.workAngle175:bodyFacing(tt,tt.a))??(tt.id===5?Math.PI:0))+Math.PI/2,Me.scale.set(I*1.32),Me.alpha=1,tt.hp===0&&(Me.rotation=T.drag?.id===tt.id?T.drag.a:tt.downAngle??1.1,Me.scale.set(I*1.05,I*(tt.ko?1+.014*Math.sin(W/410):1))),tt.health===0&&(Me.rotation=tt.rider>=0?tt.a:1.05,Me.alpha=tt.dead?.45:1),qr.position.set(kt,Ie),qr.rotation=fe?Math.atan2(tt.vy,tt.vx)+Math.PI/2:Me.rotation,qr.scale.set(I*(tt.crouch?1.18:1.42)),tt.crouch&&!tt.prone&&Me.scale.set(I*1.16),X.tag.position.set(kt,Ie-19*I-7),X.bar.position.set(kt-34,Ie-19*I+1),X.bar.scale.set(17*(tt.hp??tt.health??0),2),tt.type==="Cinderback"&&(Me.scale.set(I*62/144),Me.rotation=tt.a+Math.PI/2),["Spitter","Lurker","Ravager"].includes(tt.type)&&(Me.scale.set(I),Me.rotation=tt.a+Math.PI/2),X.show=["Lurker","Cinderback","Spitter","Ravager"].includes(tt.type)?(tt.health?[Me,X.tag,X.bar]:[Me]):tt.hp===0||tt.rider>=0?[Me]:Me.fullBody||tt.prone||tt.action?.name==="vault"?[Me,X.tag,X.bar]:[qr,Me,X.tag,X.bar];if(tt.peripheral){
 const dx=tt.x-ft.x,dy=tt.y-ft.y,d=Math.hypot(dx,dy)||1
 const facing=(dx*Math.cos(ft.a)+dy*Math.sin(ft.a))/d
 const opacity=.43+.38*Math.max(0,Math.min(1,(facing+1)/1.4))
 Me.alpha*=opacity;qr.alpha=opacity
 X.show=X.show.filter(part=>part!==X.tag&&part!==X.bar)
 }else qr.alpha=1
 const bunk=bunkAnchor(tt)
 if(bunk){Me.position.set(y+bunk.x*I,C+bunk.y*I);Me.rotation=bunk.rotation}
 if(!bunk&&!tt.deck){const illumination=drawCast(X.shade,tt,X.x,X.y,kt,Ie,I);if(!(P.get(tt.id)>W))Me.tint=qr.tint=illumination.tint;X.show.unshift(X.shade)}
 for(let Ii of X.show)Ii.visible=!(truck173&&rig173.seated(truck173,tt.id))||Ii===X.tag}B2(F,ft,y,C,I,W),Ai.draw(W,gt=>{let tt=gt===F.id,X=tt?ft:F.players.find(Ie=>Ie.id===gt);if(!X||!tt&&!Fe(ft,X,Q,F.fields))return;let dt=!tt&&Ri.get(gt),kt=dt?.show?.length;return{x:y+(kt?dt.x:X.x)*I,y:C+(kt?dt.y:X.y)*I,offset:I*20+(tt?8:26)}});let zt=ve?W-ve.time:1e3,Ft=ve&&(ve.id===F.id||Fe(ft,ve,Q,F.fields));if(Ca.visible=!!Ft&&zt<87,Rn.visible=!!Ft&&zt<375,Rn.visible){let gt=Math.cos(ve.a),tt=Math.sin(ve.a),X=zt/375;Ca.position.set(y+(ve.x+gt*36)*I,C+(ve.y+tt*36)*I),Ca.alpha=Math.max(0,1-zt/87),Ca.scale.set(I*1.18),Rn.position.set(y+(ve.x+gt*(10-19*X)-tt*(4+25*X))*I,C+(ve.y+tt*(10-19*X)+gt*(4+25*X)-Math.sin(X*Math.PI)*9)*I),Rn.rotation=X*14,Rn.alpha=1-X*X}if(ks.visible=Gc.visible=!!ve&&(ve.id===F.id||Fe(ft,ve,Q,F.fields))&&W-ve.time<125,ks.visible){let gt=y+ve.x*I,tt=C+ve.y*I;ks.position.set(gt,tt),ks.rotation=ve.a,ks.scale.set(ve.len*I,2),Gc.position.set(gt+Math.cos(ve.a)*ve.len*I,tt+Math.sin(ve.a)*ve.len*I),ks.alpha=Gc.alpha=1-(W-ve.time)/125}}let Hc=performance.now(),Qi=0,Wc=Hc,zc=0,Wf=0,Vc=0;let dirty173,hover174,view174={x:0,y:0,s:1}
drops175.visible=false
let lastRain175=-1,waterClock175=0,waterEpoch175,waterWasPaused175=false
const waterTracks175=new Map(),waterHits175=[]
let nextTyreSound175=0
function wetContact175(ctx,x,y){
 return poolShapesFor175(sky175.rain).find(p=>Math.abs(x-p.x)<=p.w*1.1&&Math.abs(y-p.y)<=p.h*1.1&&ctx.isPointInPath(p.path,x,y))
}
function playWater175(x,y,wheel,speed){
 if(!O||O.state!=='running'||document.hidden||F.paused)return
 const buffer=Uf.get(wheel?'puddle-tyre':'puddle-boot')
 if(!buffer||wheel&&waterClock175<nextTyreSound175)return
 const dx=x-ft.x,dy=y-ft.y,range=wheel?410:145
 const fade=Math.max(0,1-Math.hypot(dx,dy)/range)
 if(!fade)return
 const force=Math.min(1,speed/150),source=O.createBufferSource(),gain=O.createGain()
 if(wheel)nextTyreSound175=waterClock175+Math.max(260,buffer.duration*650)
 source.buffer=buffer;source.playbackRate.value=wheel ? .87+.23*force : .94+Math.random()*.12
 gain.gain.value=(wheel ? .13+.8*force : .28)*fade*fade
 source.connect(gain)
 if(O.createStereoPanner){
  const pan=O.createStereoPanner();pan.pan.value=Math.max(-.85,Math.min(.85,dx/(range*.5)))
  gain.connect(pan);pan.connect(O.destination)
 }else gain.connect(O.destination)
 source.start()
}
function trackWater175(ctx,key,pos,spacing,wheel,side,dt,seen){
 seen.add(key)
 const old=waterTracks175.get(key)
 if(!old){waterTracks175.set(key,{x:pos.x,y:pos.y,traveled:0,step:0});return}
 const dx=pos.x-old.x,dy=pos.y-old.y,d=Math.hypot(dx,dy)
 if(d>64){Object.assign(old,{x:pos.x,y:pos.y,traveled:0});return}
 if(d<.01)return
 for(let at=spacing-old.traveled;at<=d;at+=spacing){
  const sign=wheel?side:(old.step++%2?1:-1),offset=wheel?0:2.5*sign
  const x=old.x+dx*at/d-dy/d*offset,y=old.y+dy*at/d+dx/d*offset
  const pool=wetContact175(ctx,x,y)
  if(!pool)continue
  const strength=wheel?Math.min(1.8,.55+d/Math.max(1,dt)*4):.46
  // A wheel throws droplets outboard even in reverse or on a turning arc.
  const nx=wheel?-Math.sin(view179.swift.a)*sign:-dy/d*sign
  const ny=wheel? Math.cos(view179.swift.a)*sign:dx/d*sign
  playWater175(x,y,wheel,d*1000/Math.max(1,dt))
  waterHits175.push({x,y,pool,at:waterClock175,strength,nx,ny,dx:dx/d,dy:dy/d,wheel})
 }
 old.traveled=(old.traveled+d)%spacing;old.x=pos.x;old.y=pos.y
}
function renderRain175(x,y,scale,time,players){
 if(forestStream){
  drops175.position.set(0,0);drops175.scale.set(1);drops175.visible=!!sky175.rain||truck173?.airMode==='toxic'
  if(!drops175.visible)return
  const ctx=forestScreen(rain175);ctx.setTransform(scale,0,0,scale,x,y)
  weather175(ctx,time,sky175,truck173,forestBounds(x,y,scale));ctx.setTransform(1,0,0,1,0,0);drops175.texture.source.update();return
 }

 drops175.position.set(x,y);drops175.scale.set(scale)
 if(time-lastRain175<33)return
 const dt=time-lastRain175;lastRain175=time
 if(F.epoch!==waterEpoch175||dt>500){waterHits175.length=0;waterTracks175.clear();waterEpoch175=F.epoch}
 if(F.paused){waterWasPaused175=true;return}
 if(waterWasPaused175){waterTracks175.clear();waterWasPaused175=false}
 waterClock175+=Math.min(dt,100)
 const ctx=rain175.getContext('2d'),seen=new Set(),swift=view179?.swift
 if(swift)rig173.swiftWheels.forEach(([wx,wy],i)=>{
  if(swift.tyres?.[i]!==0)trackWater175(ctx,'wheel'+i,rig173.transform(swift,wx,wy),9,true,Math.sign(wy),dt,seen)
 })
 for(const p of players){
  if(!view179||p.deck||rig173.seated(view179,p.id)||p.health===0||p.prone||p.rider>=0)continue
  if(p.id!==F.id&&!Fe(ft,p,players,F.fields))continue
  trackWater175(ctx,p.id,p,14,false,0,dt,seen)
 }
 for(const key of waterTracks175.keys())if(!seen.has(key))waterTracks175.delete(key)
 while(waterHits175.length&&(waterClock175-waterHits175[0].at>1000||waterHits175.length>120))waterHits175.shift()
 drops175.visible=!!sky175.rain||truck173?.airMode==='toxic'||waterHits175.length>0
 if(!drops175.visible)return
 ctx.clearRect(0,0,mapWidth187,mapHeight187)
 weather175(ctx,time,sky175,truck173,[-x/scale,-y/scale,(innerWidth-x)/scale,(innerHeight-y)/scale])
 for(const hit of waterHits175){
  const age=(waterClock175-hit.at)/1000,power=hit.strength
  ctx.save();ctx.clip(hit.pool.path)
  const radius=1+age*17*power
  ctx.strokeStyle='rgba(183,207,210,'+(.63*(1-age))+')';ctx.lineWidth=1
  ctx.beginPath();ctx.ellipse(hit.x,hit.y,radius,Math.max(1,radius*.52),0,0,2*Math.PI);ctx.stroke()
  ctx.restore()
  if(age>.36)continue
  ctx.fillStyle='rgba(200,219,219,'+(.78*(1-age/.36))+')'
  for(let i=1;i<=(hit.wheel?5:2);i++){
   const spread=age*(14+7*i)*power,lift=age*(.36-age)*(120+18*i)*power
   ctx.fillRect(Math.round(hit.x+hit.nx*spread-hit.dx*age*i*6),Math.round(hit.y+hit.ny*spread-hit.dy*age*i*6-lift),i%2+1,1)
  }
 }
 drops175.texture.source.update()
}
let motor179,view179,previous179=0,ready179=false,fromDesk179=true
function ambience179(time,muted){
 if(!O)return
 if(!motor179){
  const engine=O.createGain(),filter=O.createBiquadFilter()
  filter.type='lowpass';filter.frequency.value=380
  engine.gain.value=0;engine.connect(filter).connect(O.destination)
  const tones=[1,2,3,4.01,6].map((harmonic,index)=>{
   const osc=O.createOscillator(),gain=O.createGain()
   osc.type=index===0?'sawtooth':'triangle'
   gain.gain.value=[.52,.38,.14,.12,.08][index]
   osc.connect(gain).connect(engine);osc.start()
   return {osc,harmonic}
  })
  const layers={}
  motor179={tones,engine,layers,last:-200}
 }
 const audio=motor179
 const rate=!muted&&!document.hidden&&F&&!F.paused&&truck173&&T.bag?.geiger?T.radRate:0
 if(rate>0&&O.state==='running'){
  if(!audio.click){
   const buf=O.createBuffer(1,Math.floor(O.sampleRate*.016),O.sampleRate),samples=buf.getChannelData(0)
   for(let i=0;i<samples.length;i++){
    const t=i/O.sampleRate
    samples[i]=(.38*Math.sin(13200*t)+.48*(Math.random()*2-1))*Math.exp(-420*t)
   }
   audio.click=buf
  }
  if(time>=(audio.nextClick||0)){
   const source=O.createBufferSource()
   source.buffer=audio.click;source.connect(O.destination);source.start()
   audio.nextClick=time+(850+300*Math.random())/(.5+rate*8)
  }
 }else audio.nextClick=0
 if(time-audio.last<65&&!muted)return
 audio.last=time
 const off=muted||document.hidden||!F||F.paused
 const car=truck173?.swift
 const nearby=m=>Math.hypot(T.x-m.x,T.y-m.y)
 const motor=car?.running&&(!truck173.running||nearby(car)<nearby(truck173))?car:truck173
 const speed=Math.min(1,Math.abs(motor?.speed||0)/152)
 const rev=(car&&motor===car?49:34)+speed*43+Math.sin(time/125)*.65
 for(const {osc,harmonic} of audio.tones)osc.frequency.setTargetAtTime(rev*harmonic,O.currentTime,.09)
 const range=motor?nearby(motor):999
 const volume=!off&&motor?.running?(.17+.10*speed)*Math.max(0,1-range/560)*(T.deck===1?.5:1):0
 audio.engine.gain.setTargetAtTime(volume,O.currentTime,.12)
 const inside=T.deck===1||T.deck===3||truck173&&rig173.seated(truck173,T.id)||roofs175.some(([x,y,w,h])=>T.x>=x&&T.x<x+w&&T.y>=y&&T.y<y+h)
 const name=off||!sky175.rain?'':(sky175.rain===2?'rainHeavy':'rainMed')+(inside?'Inside':'')
 if(name&&!audio.layers[name]&&time>=(audio.retry||0)){
  const gain=O.createGain();gain.gain.value=0;gain.connect(O.destination);audio.layers[name]=gain
  fetch(location.origin+'/'+name+'179.ogg').then(r=>r.arrayBuffer()).then(data=>O.decodeAudioData(data)).then(buffer=>{
   const source=O.createBufferSource();source.loop=true;source.buffer=buffer;source.connect(gain);source.start()
  }).catch(()=>{audio.retry=time+30000;delete audio.layers[name];gain.disconnect()})
 }
 for(const [key,g] of Object.entries(audio.layers))g.gain.setTargetAtTime(key===name?.42:0,O.currentTime,.23)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&motor179)ambience179(performance.now(),true)})
function easeTruck179(time){
 const v=truck173
 if(!v)return
 const dt=time-previous179;previous179=time
 if(v.seats[0]===T.id||v.swift?.seats[0]===T.id){
  // Only smooth server corrections. Fresh input reaches this frame directly.
  const decay=dt>240?0:Math.exp(-dt/55)
  const adjust=(b,d)=>{
   if(!d)return {...b}
   d.x*=decay;d.y*=decay;d.a*=decay
   return {...b,x:b.x+d.x,y:b.y+d.y,a:b.a+d.a}
  }
  view179=adjust(v,offset195?.d)
  if(v.swift)view179.swift=adjust(v.swift,offset195?.swift)
  const trailer=adjust(v.trailer,offset195?.t)
  view179.trailer=trailer.attached?{...trailer,...rig173.tanker(view179,trailer.a)}:trailer
  return
 }
 const blend=1-Math.exp(-dt/38)
 function ease(a,b){
  if(!a||dt>240||Math.hypot(a.x-b.x,a.y-b.y)>90)return b
  const mix=(x,y)=>Math.abs(x-y)<.001?y:x+(y-x)*blend
  return {...b,x:mix(a.x,b.x),y:mix(a.y,b.y),a:mix(a.a,b.a+Math.round((a.a-b.a)/(2*Math.PI))*2*Math.PI)}
 }
 view179={...ease(view179,v),swift:v.swift&&ease(view179?.swift,v.swift),trailer:ease(view179?.trailer,v.trailer)}
 if(v.trailer.attached)view179.trailer={...view179.trailer,...rig173.tanker(view179,view179.trailer.a)}
}

addEventListener('message',event=>{if(event.source===parent&&event.data==='field-suspend'&&motor179)ambience179(performance.now(),true)})
function render173(x,y,scale,time,players){
 if(forestStream){
  view174={x,y,s:scale};sprite173.position.set(0,0);sprite173.scale.set(1)
  const ctx=forestScreen(surface173);ctx.setTransform(scale,0,0,scale,x,y)
  const hover=truck173.loose.find(t=>t.by==null&&Math.hypot((bt-x)/scale-t.x,(be-y)/scale-t.y)<14&&Fe(ft,t,players,F.fields))
  rig173.paint(ctx,view179,time,players,hover,T.deck,Wr,F.grid,visible137);ctx.setTransform(1,0,0,1,0,0);sprite173.texture.source.update();return
 }

 view174={x,y,s:scale};sprite173.position.set(x,y);sprite173.scale.set(scale)
 const carrier=players.find(t=>t.id===truck173.hose||t.id===truck173.line)
 const hover=truck173.loose.find(t=>t.by==null&&Math.hypot((bt-x)/scale-t.x,(be-y)/scale-t.y)<14&&Fe(ft,t,players,F.fields))
 const key=[F.grid.off,F.grid.broken,F.grid.day,F.grid.rain,F.doors,he.length,Lf,rig173.swiftReady,view179.swift?.x,view179.swift?.y,view179.swift?.a,view179.x,view179.y,view179.a,view179.trailer.x,view179.trailer.y,view179.trailer.a,truck173.running||truck173.swift?.running||truck173.swift?.engine<3||truck173.engine<3||time<rig173.clearSmokeUntil?Math.floor(time/55):0,T.deck,hover?.id,carrier?.x,carrier?.y,carrier?.a,carrier?Math.floor(time/35):0].join('/')+JSON.stringify(truck173)+String(rig173.ready())+ (truck173.seats.some(x=>x!=null)?Math.floor(time/130):'')
 if(key===dirty173)return
 dirty173=key
 const c=surface173.getContext('2d')
 c.clearRect(0,0,mapWidth187,mapHeight187)
 yardWater175(c,view179,F.grid)
 // Collision footprints already carry the caster height, including edited terrain.
 if(F.grid.day){
  const sunScale=.075/(1+(F.grid.rain||0))
  c.save();c.fillStyle='rgba(19,21,28,'+(.22/(1+(F.grid.rain||0)))+')'
  for(const block of he){
   if(block.spriteKey&&re[block.spriteKey])continue
   const [bx,by,w,h]=block,height=top137(block)*sunScale
   if(roofs175.some(([rx,ry,rw,rh])=>bx+w/2>=rx&&by+h/2>=ry&&bx+w/2<rx+rw&&by+h/2<ry+rh))continue
   c.beginPath();rig173.projectShadow(c,bx+w/2,by+h/2,w,h,0,height*.42,height*.62);c.fill()
  }
  c.restore()
 }
 rig173.paint(c,view179,time,players,hover,T.deck,Wr,F.grid,visible137)
 surface173.vehicleRevision=(surface173.vehicleRevision||0)+1
 sprite173.texture.source.update()
}
function ka(y){let C=Math.min(.25,Math.max(0,(y-Hc)/1e3));ambience179(y,!!F?.desk?.overview)
 if(Hc=y,F?.desk?.overview){visor181.hide();fromDesk179=true;prompt138.hidden=true;active138=null;requestAnimationFrame(ka);return}if(fromDesk179||r.width!==innerWidth||r.height!==innerHeight){
  n()
  if(F&&fromDesk179){U=qi=T.x;b=Zi=T.y;view179=null;fromDesk179=false}
 }
 Lr>=0&&(!Ve()||F.turn>=0||T.action||!T.ammo||Lr!==T.slot?Lr=-1:y>=Nc&&(Be("fire"),Nc=y+jt[Lr].delay+6));let I=innerWidth,pt=innerHeight,W=le=>Number(Ce.has(le)),ot=W("AltLeft")?42:W("ShiftLeft")||W("ShiftRight")?148:gaitSeat===F?.id?gaitSpeeds[gait]:88;if(Y.hidden||(T.vx=T.vy=0,Qi=0,qi=T.x,Zi=T.y),Ve())for(Qi+=C;Qi+1e-10>=ts;){if(Ps.length>=120){Qi=0;break}qi=T.x,Zi=T.y;let le=[W("KeyD")-W("KeyA"),W("KeyS")-W("KeyW"),ot,++Fc],Se=predict195(T,le,F.turn);T.distance+=Se,Cs.push(le),Ps.push(le),Cs.length>=4&&In(),Vc+=Se,Wf+=Se*Math.PI/17,Vc>=17&&(Vc-=17,Zt()),Qi-=ts}
 easeTruck179(y)
 let rt=qi+(T.x-qi)*Qi/ts,Z=Zi+(T.y-Zi)*Qi/ts,at=1-Math.exp(-C*11);
 if(view179&&F){
  const seat=truck173.seats.indexOf(F.id)
  if(seat>=0){
   const pos=rig173.point(view179,19,seat?14:-14)
   rt=pos.x;Z=pos.y
  }else if(view179.swift?.seats.includes(F.id)){
   const pos=rig173.transform(view179.swift,31,view179.swift.seats[0]===F.id?-10:10)
   rt=pos.x;Z=pos.y
  }else if(T.deck){
   const local=rig173.local(rig173.deckBody(truck173,T),{x:rt,y:Z}),pos=rig173.transform(rig173.deckBody(view179,T),local.x,local.y)
   rt=pos.x;Z=pos.y
  }
 }
 const vehicle197=F&&view179?.swift?.seats.includes(F.id)?view179.swift:view179
 const driving191=!!F&&!!vehicle197&&vehicle197.seats[0]===F.id
 const lead191=driving191?Math.max(-145,Math.min(55,vehicle197.speed*.85-42)):0
 K+=((driving191?Rt*.76:Rt)-K)*at;let q=K*Math.max(.7,Math.min(1.4,I/1100,pt/640));const look=cameraLook(bt-I/2,be-pt/2,q),follow=1-Math.exp(-C*8);
 U+=(rt+(driving191?lead191*Math.cos(vehicle197.a):look.x)-U)*follow
 b+=(Z+(driving191?lead191*Math.sin(vehicle197.a):look.y)-b)*follow;
 let Te=I/2-U*q,zt=pt/2-b*q,Ft=Te+rt*q,gt=zt+Z*q,tt=T.action?.name==="vault",X=Math.max(0,1-(y-(Bn.get(F?.id)??-500))/145),dt=F?.desk?.preview||tt||T.health===0?T.a:Math.atan2(be-gt,bt-Ft),kt=jt[T.slot??0].range;Bs=Math.hypot(bt-Ft,be-gt)/q;let Ie=Je(T.slot),fe=q*(Ie?Un(T,T.slot,dt,Bs):Math.min(shot137({...T,x:rt,y:Z},dt,kt,F?[...F.players,...F.bots]:[]).len,Bs));if(M.render(Te,zt,q,y),v(Te,zt,q),(forestStream?(forestDrawGround(l,Te,zt,q),h.position.set(0,0),h.scale.set(1),h.texture.source.update()):(h.position.set(Te,zt),h.scale.set(q))),!F){requestAnimationFrame(ka);return}visor181.update(Ft,gt,Te,zt,q);ft={...T,x:rt,y:Z,a:dt},Q=[ft,...F.players.filter(le=>le.id!==F.id)];let Qe=Qr[!Ie&&Ve()?Fa(ft,dt,Bs,ke(rt,Z,dt,kt,gun137(T)),F.grid.broken):-1];V.visible=!!Qe&&Fe(ft,{x:Qe[0],y:Qe[1]},Q,F.fields),Qe&&(V.position.set(Te+Qe[0]*q,zt+Qe[1]*q),V.scale.set(q)),!F.desk?.preview&&!F.desk?.overview&&!Ve()&&!me&&!fi&&y-wt>45&&(wt=y,Er.send({cmd:"look",a:dt,epoch:F.epoch})),truck173&&render173(Te,zt,q,y,Q),(forestStream?(c.draw(Te,zt,q,ft,truck173?[...Q,...rig173.beams(truck173)]:Q,sky175.day),k.position.set(0,0),k.scale.set(1),k.texture.source.update(),u.visible=false):(c.update(ft,truck173?[...Q,...rig173.beams(truck173)]:Q,F.resetID,y,ve,F.fields,view179)&&(k.texture.source.update(),u.texture.source.update()),u.position.set(Te+c.x*q,zt+c.y*q),u.scale.set(q),k.position.set(Te,zt),k.scale.set(q*2))),renderRain175(Te,zt,q,y,Q),document.body.classList.toggle("nv",!!ft.nv),document.body.classList.toggle("lamp",!!ft.light);showBattery();let Me=Math.min(1,Math.hypot(T.vx,T.vy)/68);me||(B+=C*5);let qr=Math.floor(Wf*7/Math.PI)%14;S.visible=G.visible=!1,S=(F.id===0?se:ee)[Me>.1?qr:0];let Ii=F.id===0?null:Ri.get(F.id)??Df(F.id);Ii&&!Ri.has(F.id)&&Ri.set(F.id,Ii),Ot.visible=!1,Ot=Dc(F.id,T,Me>.1,y,!0)??(Me>.1?vt[qr]:Tt[Math.floor(B)%12]),G=Dc(F.id,T,Me>.1,y)??(Me>.1?(Ii?.run??ue)[qr]:(Ii?.idle??pe)[Math.floor(B)%12]);dress186(G,T,false,F.id);dress186(S,T,true,F.id);const cast=drawCast(actorShade,T,rt,Z,Ft,gt,q);Ot.position.set(Ft+cast.x*q,gt+cast.y*q);Ot.alpha=cast.alpha*.70;Ot.rotation=bodyFacing(T,dt)+Math.PI/2,Ot.scale.set(q*1.32),actorShade.visible=Ot.visible=G.visible=!(truck173&&rig173.seated(truck173,F.id))&&!T.drag&&!["strike","takedown"].includes(T.action?.name)&&T.rider<0&&T.carrying<0,S.visible=G.visible&&!G.fullBody&&!T.prone&&!tt,S.position.set(Ft,gt),S.rotation=(Me>.1?Math.atan2(T.vy,T.vx):dt)+Math.PI/2,S.scale.set(q*(T.crouch?1.18:1.42)),S.tint=cast.tint,G.tint=P.get(F.id)>y?16734266:cast.tint,G.position.set(Ft-Math.cos(dt)*X*4*q,gt-Math.sin(dt)*X*4*q-(T.action?.leap?Math.sin(T.action.progress*Math.PI)*12*q:0)),G.rotation=(T.job175?T.workAngle175:bodyFacing(T,dt))+Math.PI/2-X*.055,G.scale.set(q*((T.crouch&&!T.prone?1.16:1.32)+(tt?.21*Math.sin(T.action.progress*Math.PI):0))),(()=>{const bunk=bunkAnchor(T);if(bunk){G.position.set(Te+bunk.x*q,zt+bunk.y*q);G.rotation=bunk.rotation;actorShade.visible=Ot.visible=false}})(),Oc.visible=!T.holstered&&!T.job175&&T.health>0&&!T.drag&&T.carrying<0&&Ie&&!T.action,Oc.alpha=fe/q<22?.35:1,Oc.position.set(Ft+Math.cos(dt)*fe,gt+Math.sin(dt)*fe),Vt.visible=St.visible=!T.holstered&&!T.job175&&!(truck173&&(rig173.seated(truck173,F.id)||rig173.held(truck173,F.id)))&&T.health>0&&!T.drag&&T.carrying<0&&!Ie&&!T.action&&Fe(ft,{x:rt+Math.cos(dt)*fe/q,y:Z+Math.sin(dt)*fe/q},Q,F.fields),Vt.position.set(Ft,gt),Vt.rotation=dt,Vt.scale.set(fe,1.25),St.position.set(Ft+Math.cos(dt)*fe,gt+Math.sin(dt)*fe);for(let le of D){let Se=le.dot;Se.visible=Fe(ft,le,Q,F.fields),Se.position.set(Te+le.x*q,zt+le.y*q),Se.scale.set(q),Se.alpha=.22+.74*Math.pow(.5+.5*Math.sin(4*B/5+le.y),4)}if(L.forEach((le,Se)=>{let Ji=B/5+Se*31;le.position.set(Te+q*(275+(Se*77+B*1.6)%710),zt+q*(275+Se*127%310+8*Math.sin(Ji))),le.visible=Math.hypot((le.x-Ft)/q,(le.y-gt)/q)<45,le.alpha=.09+.18*Math.sin(Ji*.7)**2,le.scale.set(q)}),P2(Te,zt,q,y),As=dt,I2(Te,zt,q,C,y),J.position.set(bt,be),e)e.render(i);else{s.fillStyle="#000000",s.fillRect(0,0,I,pt);for(let{s:le,img:Se,ax:Ji,ay:Nr}of o)if(le.visible){if(s.save(),(le===u||le===k)&&(s.imageSmoothingEnabled=true),le===u&&(s.globalCompositeOperation="lighter"),s.translate(le.x,le.y),s.rotate(le.rotation),s.scale(le.scale.x,le.scale.y),s.globalAlpha=le.alpha,le.tint===16734266){let Fi=z.get(Se);Fi||(Fi=oe(Se.width,Se.height,(Gi,Fn)=>{Fn.drawImage(Se,0,0),Fn.globalCompositeOperation="source-in",Gi(0,0,Se.width,Se.height,"#ee5438")}),z.set(Se,Fi)),s.drawImage(Fi,-Ji*Se.width,-Nr*Se.height)}else s.drawImage(Se,-Ji*Se.width,-Nr*Se.height);s.restore()}}zc++,y-Wc>=400&&(Mr.textContent=(e?"GL":"2D")+" \xB7 "+Math.round(zc*1e3/(y-Wc))+" FPS \xB7 "+(me?"PAUSE":Me===0?"IDLE":T.prone?"CRAWL":T.crouch?"CROUCH":ot===42?"WALK":ot===88?"RUN":"SPRINT")+" \xB7 "+(T.distance/20).toFixed(1)+" m"+(forestStream?" · CHUNKS "+forestStream.stats().visible+"/"+forestStream.stats().total:""),zc=0,Wc=y),requestAnimationFrame(ka)}requestAnimationFrame(ka)}Iw().catch(error=>{
 const message=error.message||String(error)
 const pause=document.querySelector("#pause")
 if(pause)pause.textContent=message
 if(parent!==window)parent.postMessage({fieldStartupError:message},location.origin)
});
})();}catch(error){
 const message=error?.message||String(error)
 const pause=document.querySelector("#pause")
 if(pause)pause.textContent=message
 if(parent!==window)parent.postMessage({fieldStartupError:message},location.origin)
 console.error("Field initialization failed:",error)
}
