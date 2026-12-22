const vocab={";": 1, ":": 2, ",": 3, ".": 4, "!": 5, "?": 6, "—": 9, "…": 10, "\"": 11, "(": 12, ")": 13, "“": 14, "”": 15, " ": 16, "̃": 17, "ʣ": 18, "ʥ": 19, "ʦ": 20, "ʨ": 21, "ᵝ": 22, "ꭧ": 23, "A": 24, "I": 25, "O": 31, "Q": 33, "S": 35, "T": 36, "W": 39, "Y": 41, "ᵊ": 42, "a": 43, "b": 44, "c": 45, "d": 46, "e": 47, "f": 48, "h": 50, "i": 51, "j": 52, "k": 53, "l": 54, "m": 55, "n": 56, "o": 57, "p": 58, "q": 59, "r": 60, "s": 61, "t": 62, "u": 63, "v": 64, "w": 65, "x": 66, "y": 67, "z": 68, "ɑ": 69, "ɐ": 70, "ɒ": 71, "æ": 72, "β": 75, "ɔ": 76, "ɕ": 77, "ç": 78, "ɖ": 80, "ð": 81, "ʤ": 82, "ə": 83, "ɚ": 85, "ɛ": 86, "ɜ": 87, "ɟ": 90, "ɡ": 92, "ɥ": 99, "ɨ": 101, "ɪ": 102, "ʝ": 103, "ɯ": 110, "ɰ": 111, "ŋ": 112, "ɳ": 113, "ɲ": 114, "ɴ": 115, "ø": 116, "ɸ": 118, "θ": 119, "œ": 120, "ɹ": 123, "ɾ": 125, "ɻ": 126, "ʁ": 128, "ɽ": 129, "ʂ": 130, "ʃ": 131, "ʈ": 132, "ʧ": 133, "ʊ": 135, "ʋ": 136, "ʌ": 138, "ɣ": 139, "ɤ": 140, "χ": 142, "ʎ": 143, "ʒ": 147, "ʔ": 148, "ˈ": 156, "ˌ": 157, "ː": 158, "ʰ": 162, "ʲ": 164, "↓": 169, "→": 171, "↗": 172, "↘": 173, "ᵻ": 177};
import * as ort from './kokoro/ort.wasm.min.mjs'
import {phonemize} from './kokoro/phonemizer.js'
import {Mp3Encoder} from './kokoro/lamejs.js'
ort.env.wasm.numThreads=1
ort.env.wasm.wasmPaths=new URL('kokoro/',location.href).href
let session
const status=message=>postMessage({message})
async function bytes(file){
 const r=await fetch('/kokoro/'+file,{cache:'force-cache'})
 if(!r.ok)throw Error('Download failed: '+file)
 return new Uint8Array(await r.arrayBuffer())
}
async function init(){
 const weights=new Uint8Array(92361116)
 for(let i=0;i<5;i++){
  status('Loading Kokoro · reel '+(i+1)+' / 5')
  weights.set(await bytes('model-0'+i),i*20000000)
 }
 status('Warming up the voice engine…')
 return ort.InferenceSession.create(weights,{executionProviders:['wasm']})
}
self.onmessage=async({data:{voice,text,speed}})=>{
 try{
  session??=await init()
  const style=new Float32Array((await bytes(voice+'.bin')).buffer)
  const encoder=new Mp3Encoder(1,24000,64),parts=[]
  const lines=text.match(/[^.!?\n]+[.!?]*/g)?.filter(x=>x.trim())||[]
  for(const [index,line] of lines.entries()){
   status('Recording · '+(index+1)+' / '+lines.length)
   const ipa=(await phonemize(line,voice[0]==='b'?'en-gb':'en-us')).join(', ').replaceAll('tʃ','ʧ').replaceAll('dʒ','ʤ').replaceAll('ɫ','l').replaceAll('ɚ','əɹ')
   const tokens=Array.from(ipa+(line.trim().match(/[!?]$/)?.[0]||'.'),c=>vocab[c]).filter(Boolean)
   while(tokens.length){
    let count=Math.min(240,tokens.length)
    if(tokens.length>count)count=Math.max(1,tokens.lastIndexOf(16,count)) > 100 ? tokens.lastIndexOf(16,count):count
    const chunk=tokens.splice(0,count)
    const feeds={input_ids:new ort.Tensor('int64',BigInt64Array.from([0,...chunk,0],BigInt),[1,count+2]),style:new ort.Tensor('float32',style.slice((count-1)*256,count*256),[1,256]),speed:new ort.Tensor('float32',Float32Array.of(speed),[1])}
    const results=await session.run(feeds)
    const wave=results[session.outputNames[0]].data
    const pcm=new Int16Array(wave.length+7200)
    for(let j=0;j<wave.length;j++)pcm[j]=32767*Math.tanh(wave[j]*1.35)
    for(let j=0;j<pcm.length;j+=1152)parts.push(encoder.encodeBuffer(pcm.subarray(j,j+1152)))
    for(const t of [...Object.values(feeds),...Object.values(results)])t.dispose()
   }
  }
  if(!parts.length)throw Error('Enter spoken words.')
  parts.push(encoder.flush())
  postMessage({blob:new Blob(parts,{type:'audio/mpeg'})})
 }catch(e){postMessage({error:e.message})}
}
