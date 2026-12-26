const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '../public/terminal.html'), 'utf8');
for (const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) new vm.Script(m[1]);
assert.match(html, /<div id="glass"><section id="archiveRX" hidden/);
assert.doesNotMatch(html, /<dialog id="archiveRX"|rx\.showModal/);
assert.match(html, /function shutdown\(\)\{releaseCell\(\);closeRX\(\);leave\(\)/);
assert.match(html, /if\(!rx\.hidden\)return;const key=e\.target\.dataset\.key/);
assert.match(html, /if\(rx\.hidden&&!rx\.contains\(e\.target\)&&writer\.hidden/);
const els = {};
class El {
 constructor(id){this.id=id;this.hidden=['archiveRX','writer','captureRX','filesRX'].includes(id);this.style={};this.inert=false;this.attributes={};this.classList={toggle(){}};this.scrollTop=0;this.clientHeight=140;this.handlers={};this.options=[];this.tagName='DIV';this.offsetTop=100;}
 setAttribute(k,v){this.attributes[k]=v}
 addEventListener(k,fn){this.handlers[k]=fn}
 focus(){this.focused=true}
 add(o){this.options.push(o)}
 scrollBy(o){this.scrollTop+=o.top}
 set textContent(t){this._text=t;if(this.id==='filesRX'){delete els.chooseRX;delete els.readerRX;delete els.rollRX;delete els['filesRX pre']}}
 get textContent(){return this._text??''}
 set innerHTML(s){
  this._html=s;
  for(const id of ['chooseRX','readerRX','rollRX'])delete els[id];
  for(const match of s.matchAll(/<(select|button)[^>]*id="([^"]+)"([^>]*)>/g)){
   const el=els[match[2]]=new El(match[2]);el.disabled=/\bdisabled\b/.test(match[3]);el.tagName=match[1].toUpperCase()
  }
  if(s.includes('<pre>'))els['filesRX pre']=new El('filesRX pre')
 }
 get innerHTML(){return this._html??''}
}
for(const id of ['archiveRX','cipher','captureRX','display','writer','signalRX','signalPaneRX','filesRX','signalTabRX','archiveTabRX','bodyRX','syncRX','leaveRX','outRX'])els[id]=new El(id);
const calls=[];
let rows=[];
const hit={id:'r1',source:'Bell Rock',f:2910};
const record={...hit,book:'Book A',score:0,mod:1,captured:0,retry:0,attempt:'Locked'};
const roster=[{file:'natasha',name:'Natasha',books:['Book A']},{file:'tereza',name:'Tereza',books:[]}];
const ctx=vm.createContext({
 $:sel=>els[sel.slice(1)],display:els.display,writer:els.writer,
 online:true,listening:false,coarse:2910,fine:0,strength:60,range49:()=>40,refresh(){vm.runInContext("rxLabel()",ctx)},hz:n=>n,
 localStorage:{getItem:()=> 'crew'},clickSound(){},wholeRows(){},leave(){els.writer.hidden=true},Option:class{constructor(text,value){this.text=text;this.value=value}},
 reduced:{matches:true},article:new El('article'),
 dispatchCall:async(op,fields={})=>{
  calls.push({op,...fields});if(op==='scan')return [hit];
  if(op==='capture')rows=[record];
  if(op==='roll')rows=[{...record,score:2,text:'Decoded message',extra:'Intelligence'}];
  return {rows,roster};
 }
});
const code=html.slice(html.indexOf('const signalEscape='),html.indexOf("document.addEventListener('contextmenu'"));
vm.runInContext(code,ctx);
vm.runInContext(html.match(/function scrollByPage\(sign\)\{[^\n]+/)[0],ctx);
const evaluate=s=>vm.runInContext(s,ctx);
(async()=>{
 evaluate('openRX()');await new Promise(setImmediate);
 assert.equal(els.archiveRX.hidden,false);assert.equal(els.display.inert,true);
 assert.equal(els.filesRX.hidden,false);assert.equal(els.filesRX.textContent,'No intercepts filed.');
 evaluate("listening=true;showRX('signal');");await evaluate('checkAir()');
 assert.equal(els.captureRX.hidden,false);assert.equal(els.captureRX.disabled,true);
 evaluate('strength=75;rxLabel()');assert.equal(els.captureRX.disabled,false);
 els.captureRX.onclick();await new Promise(setImmediate);
 assert.deepEqual(calls.find(x=>x.op==='capture'),{op:'capture',id:'r1',f:2910});
 assert.equal(els.filesRX.hidden,false);
 els.readerRX.value='tereza';els.readerRX.onchange();assert.equal(els.rollRX.disabled,true);
 els.readerRX.value='natasha';els.readerRX.onchange();assert.equal(els.rollRX.disabled,false);
 els.rollRX.onclick();assert.equal(els.syncRX.disabled,true);await new Promise(setImmediate);
 assert.equal(calls.find(x=>x.op==='roll').file,'natasha');
 assert.match(els.filesRX.innerHTML,/Decoded message/);assert.match(els.filesRX.innerHTML,/Intelligence/);
 assert.equal(els.outRX.textContent,'Tech test complete.');assert.equal(els.cipher.attributes['aria-pressed'],'true');
 evaluate('scrollByPage(1)');assert(els.bodyRX.scrollTop>100);
 els.archiveRX.handlers.keydown({key:'Escape',preventDefault(){},stopPropagation(){}});
 assert.equal(els.archiveRX.hidden,true);assert.equal(els.display.inert,false);
 assert.equal(els.cipher.attributes['aria-pressed'],'false');
 console.log('PASS: CRT placement, signal capture threshold, codebook gating, Tech test, decoded result, scrolling, Escape restoration.');
})().catch(e=>{console.error(e);process.exitCode=1});
