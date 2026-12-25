import struct,zipfile,zlib,collections
def decode(b):
 p=0;seen=[]
 def read():
  nonlocal p
  c=b[p];p+=1
  if c<192:return c-27
  if c<224 or c==244:
   n=c-192 if c<224 else read()
   s=b[p:p+n].decode('utf8','replace');p+=n;seen.append(s);return s
  if c<240 or c==243:return seen[c-224 if c<240 else read()]
  if c==240:
   t={};seen.append(t)
   for i in range(read()):t[i+1]=read()
   for _ in range(read()):
    k=read();v=read();t[k]=v
   return t
  if c in (245,246,250):
   fmt={245:'<i',246:'<d',250:'<h'}[c];v=struct.unpack_from(fmt,b,p)[0];p+=struct.calcsize(fmt);return v
  if c in (247,248,249):return c==249
  raise ValueError(c,p,b[p:p+30])
 t=read();assert p==len(b),(p,len(b));return t,seen
