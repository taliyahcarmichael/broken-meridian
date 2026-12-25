from pathlib import Path
import json,base64
g=Path(__file__).resolve().parent
out=Path('Meridian-Site-Planner-V8.html')
db=Path('registry.json').read_text()
art={s:'data:image/png;base64,'+base64.b64encode(Path('V2/textures/spritesheets/'+s+'.png').read_bytes()).decode() for s in ['bs_objects','bs_floors_walls']}
data='const DB='+db+',ATLAS='+json.dumps(art)
html=(g/'preview.html').read_text().replace('<script src="data.js"></script>','<script>'+data.replace('</','<\\/')+'</script>').replace('<script src="rooms.js"></script>','<script>'+(g/'rooms.js').read_text()+'</script>')
html=html.replace('<script src="salvage.js"></script>','<script>'+(g/'salvage.js').read_text()+'</script>')
html=html.replace('<script src="utilities.js"></script>','<script>'+(g/'utilities.js').read_text()+'</script>')
from fieldbuild import bundle
runtime=bundle(g) if (g.parent/'public/room127.js').exists() else (g/'field-runtime.js').read_text()
html=html.replace('<script src="field-runtime.js"></script>','<script>'+runtime+'</script>').replace('<script src="rehearsal.js"></script>','<script>'+(g/'rehearsal.js').read_text()+'</script>')
out.write_text(html)
