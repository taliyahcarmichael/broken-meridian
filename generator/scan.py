from maps import *
import json,math
keys={k.lower() for r in json.load(open('V2/catalogue.json'))['assets'] for k in r['names']}
out=[]
for f in ['base','ref.bin']:
 z=zipfile.ZipFile(f)
 for n in z.namelist():
  if not n.endswith('gdsmap'):continue
  try:t,l=decode(zlib.decompress(z.read(n)))
  except Exception as e:raise ValueError(n) from e
  a=[]
  for o in l:
   if isinstance(o,dict) and isinstance(o.get('quad'),str):
    k=o['quad'].lower()
    x,y=o.get('x',o.get(119)),o.get('y',o.get(120))
    if k in keys and isinstance(x,(int,float)) and isinstance(y,(int,float)):a.append([k,x,y,o.get('angle',o.get(107,0)),o.get('w'),o.get('h')])
  out.append(a)
print(len(out),sum(map(len,out)),len({r[0] for a in out for r in a}));print(collections.Counter(r[0] for a in out for r in a).most_common(15));json.dump(out,open('scan.json','w'))
