const g=require('./rooms'),assert=require('node:assert/strict'),r=g.registry(require(require('node:path').resolve(process.argv[2]||'registry.json')))
for(const [type,feature] of Object.entries({'Petrol station':'Pump',Farmhouse:'Tractor',Warehouse:'Freight','Roadside store':'Seating','Roadside diner':'Seating'})){
 for(let i=0;i<250;i++){
  const args=[r,i,[.5,.75,1][i%3],['linear','cross','offset','auto'][i%4],type,[0,.6,1,2][i%4]]
  const p=g.site(...args)
  if(i<3)assert.deepEqual(p,g.site(...args))
  assert.equal(p.rooms.length,g.types[type].length)
  for(const key of [feature,'Wreck'])assert(p.outside.some(a=>a.role===key),type+i+key)
  for(const [j,a] of p.props.entries()){
    assert(![p.road,p.drive,...p.walls,...p.props.slice(j+1)].some(b=>g.hits(a,b)))
    assert(r.lookup(a[4]))
  }
  if(i===0){p.props.push([...p.drive,'block']);assert(!g.validate(p))}
 }
 console.log(type,'250 pass')
}
