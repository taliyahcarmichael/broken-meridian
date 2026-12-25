// Run with Node from the repository root. No browser or campaign state needed.
const fs=require('node:fs'),assert=require('node:assert/strict')
const read=file=>fs.readFileSync('public/'+file,'utf8')
const survey=read('leteria-survey.js')
const {volkovLine:line,leteria:{towns}}=Function('screen','on','railLayer','zoom','W','H',survey+';return {volkovLine,leteria}')(
 ([x,y])=>[(x+4320)/10,(y+2042)/10],()=>true,{},1,1024,509)
const {nodes,greatCircuit}=Function(read('survey.js')+'\n'+read('regions.js')+';return {nodes,greatCircuit}')()
assert.equal(towns.length,899)
assert.equal(new Set(towns.map(t=>t[2])).size,towns.length)
assert(towns.every(t=>Number.isInteger(t[4])))
const streams=JSON.parse(survey.match(/const streams=(.*?);/)[1])
assert.equal(new Set(streams.map(a=>a[0])).size,70)
const main=line.sections.filter(([kind])=>kind!=='branch')
for(const [i,leg] of main.entries())assert.equal(leg.at(-1),main[(i+1)%main.length][1])
for(const [key,id] of Object.entries(greatCircuit.ids)){
 const stop=line.stops[key]
 assert.equal(stop[2],nodes[id][2])
 assert(line.sections.some(leg=>leg.includes(key)))
 assert.equal(line.hit([(stop[0]+4320)/10,(stop[1]+2042)/10]),stop)
}
console.log('Great Railway loop, station files, fixes and survey names passed')
