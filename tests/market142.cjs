const fs=require('node:fs'),assert=require('node:assert/strict')
const worker=fs.readFileSync('public/_worker.js','utf8')
const frames=JSON.parse(worker.split('function marketArt142(){return ')[1].split('}\n')[0])
const market=Function(fs.readFileSync('public/market141.js','utf8')+';return globalThis.market141')()
const img={}
for(let [key,data] of Object.entries(frames)){
 const bytes=Buffer.from(data,'base64')
 assert.equal(bytes.toString('ascii',1,4),'PNG',key)
 img[key]={width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20)}
}
for(let key of Object.keys(img))if(!key.startsWith('nm_'))assert.deepEqual(img[key],img['nm_'+key],key)
const ctx={drawImage(im){assert.ok(im)},save(){},restore(){},translate(){},rotate(){},beginPath(){},rect(){},clip(){},fillText(){}}
const make=(width,height,draw)=>{const canvas={width,height};draw(()=>{},{...ctx,canvas});return canvas}
market.furniture(make,img)
for(const [,,,,k] of market.props)if(k.startsWith('bm_'))assert.ok(img[k]&&img['nm_'+k],k)
const shared=/^(concrete_\d+|asphalt_\d+|sidewalk_1_\d+|grass_\d+|bush_3_\d+|decal_tire_\d+|paper_garbage|decal_crack_\d+|stain_petrol)$/
const art=new Proxy(img,{get(t,k){if(shared.test(k))return {width:16,height:16};assert.ok(t[k],k);return t[k]}})
for(const s of [()=>0,n=>n-1])market.paint(ctx,()=>{},art,s,()=>{},false)
market.signs(ctx,()=>{},art)
console.log('Validated street assets and paired normal maps')
