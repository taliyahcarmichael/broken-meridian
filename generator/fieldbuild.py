from pathlib import Path
import base64,json
def bundle(g):
 pub=g.parent/'public'
 workshop=(pub/'workshop172.js').read_text()
 rig=workshop[workshop.index('globalThis.fieldScene172.tractor='):]
 rig=rig.replace("label(r.rack,'FITTINGS',gold);label(r.source,'WATER',blue)","")
 rig=rig[:rig.index(' const leavingBay=')]+' const leavingBay=()=>false\n'+rig[rig.index('\n',rig.index(' const leavingBay=')):]
 rig=rig.replace("location.origin+'/swift171.webp'","'data:image/webp;base64,"+base64.b64encode((pub/'swift171.webp').read_bytes()).decode()+"'")
 rig=rig[:rig.index('  // South drum manifold')]+rig[rig.index('  for(const t of v.loose){',rig.index('  // South drum manifold')):]
 sim=(pub/'room127.js').read_text().split('function room(storage')[0]
 client=(pub/'client127.js').read_text()
 head=client[client.index('function natashaHead'):client.index('function up(',client.index('function natashaHead'))]
 actor=json.loads((pub/'natasha216.json').read_text())
 profile={k:actor[k] for k in ['name','call','STR','AGL','Driving','Mobility','Stamina']}
 return 'const fieldOperator='+json.dumps(profile)+';'+(g/'field.js').read_text()+"""
function launchField(plan){
 const fieldScene172=fieldScene(plan), globalThis={fieldScene172,activeMarket141:fieldScene172}
 """+rig+"""
 const engine=(()=>{
 """+sim+"""
 return {move,clear,blocked:obstructs137,blocks,doors:applyDoors,player:()=>soldier(1),vehicle:init=>truck173=rig173.create(init)}
 })()
 return startField(plan,fieldScene172,engine)
}
"""+head+(pub/'natasha-poses.js').read_text()
if __name__=='__main__':Path('field-runtime.js').write_text(bundle(Path(__file__).resolve().parent))
