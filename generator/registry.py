import json,re,collections,math,statistics
from pathlib import Path
db=json.load(open('V2/catalogue.json'));maps=json.load(open('scan.json'))
roles={'bed':'bed_\\d+','desk':'table_office_\\d+','seat':'office_chair_\\d+','chair':'chair_\\d+','cold':'fridge_home_(large|short)\\d+','locker':'locker_\\d+','sink':'sink_\\d+','wc':'toilet_\\d+','shelf':'storeshelf_(wood|metal)(_old)?_\\d+','tools':'toolbox_(small_)?\\d+','crate':'box_wood_\\d+','counter':'cash_desk_metal_[12]','books':'bookshelf_\\d+','sofa':'sofa_1x1_\\d+','table':'table_wood_\\d+','bench':'park_bench_\\d+'}
roles.update({x:'%s_\\d+'%x for x in ['wood_parquet_1','concrete','tile_1','wood_1']})
idx={};names=collections.defaultdict(set)
for r in db['assets']:
 s=r['id'].split('/')[0];t=db['sheets'][s]
 if t['kind']!='scene':continue
 k=r['names'][0].lower();role=next((a for a,b in roles.items() if re.fullmatch(b,k) and (s=='bs_objects' if a not in ['wood_parquet_1','concrete','tile_1','wood_1'] else s=='bs_floors_walls' and r['rect'][2:]==[16,16])),None)
 idx[r['id']]=dict(id=r['id'],key=r['names'][0],aliases=r['names'][1:],rect=r['rect'],sheet=s,role=role or 'review',normal=bool(t['normal']))
 for n in r['names']:names[n.lower()].add(r['id'])
lookup={n:next(iter(v)) for n,v in names.items() if len(v)==1}
near=collections.defaultdict(list);counts=collections.Counter();angles=collections.defaultdict(collections.Counter)
for m in maps:
 groups=collections.defaultdict(list)
 for k,x,y,a,w,h in m:
  if k not in lookup:continue
  i=lookup[k];counts[i]+=1;angles[i][round(a*2/math.pi)%4]+=1
  role=idx[i]['role']
  if role!='review':groups[role].append((x,y))
 for a,b in [('desk','seat'),('sink','wc'),('tools','crate'),('bed','locker'),('shelf','counter'),('cold','sink')]:
  for x,y in groups[a]:
   d=min((math.hypot(x-u,y-v) for u,v in groups[b]),default=999)
   if 10<d<=96:near[a+'-'+b].append(d)
for i,r in idx.items():r.update(samples=counts[i],turns=[angles[i][j] for j in range(4)])
gaps=Path('V2/unmatched.txt').read_text().splitlines()
d=dict(version=1,assets=list(idx.values()),sheets={k:t for k,t in db['sheets'].items() if t['kind']=='scene'},spacing={k:[len(v),round(statistics.median(v))] for k,v in near.items()},legacy={k:lookup.get(k) for k in gaps})
print(collections.Counter(r['role'] for r in idx.values()),d['spacing'],d['legacy'],sum(counts.values()))
for r in d['assets']:
 k=r['key'].lower()
 r['family']=re.sub(r'(_?\d+)+$','',k) or k
 r['category']=next((c for c,pat in [('surface','floors_walls'),('door','door'),('animation','object_animations'),('vegetation','tree|bush|plant|grass|flower|log_'),('transport','car_|vehicle|tire|truck|train'),('lighting','light|lamp|candle'),('decal','blood|stain|decal|splash|dirt'),('storage','shel|locker|box|crate|cupboard|cabinet|container|basket'),('furniture','chair|table|bed|sofa|bench|desk'),('utility','sink|toilet|bath|fridge|kitchen|pipe'),('equipment','tool|barbell|world_|weapon') ] if re.search(pat,r['sheet']+' '+k)),'other')
Path('registry.json').write_text(json.dumps(d,separators=(',',':')))
