const fs=require('node:fs'),assert=require('node:assert/strict')
const worker=fs.readFileSync('public/_worker.js','utf8')
const frames=JSON.parse(worker.split('function marketArt142(){return ')[1].split('}\n')[0])
const img={}
for(let [key,data] of Object.entries(frames)){
 const bytes=Buffer.from(data,'base64')
 assert.equal(bytes.toString('ascii',1,4),'PNG',key)
 img[key]={width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20)}
}
for(let key of Object.keys(img))if(!key.startsWith('nm_'))assert.deepEqual(img[key],img['nm_'+key],key)
