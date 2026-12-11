import concurrent.futures, hashlib, json, pathlib, re, subprocess
from urllib.parse import urlparse
base=pathlib.Path('dist/assets/media')
base.mkdir(parents=True, exist_ok=True)
hosts={'64.media.tumblr.com','cdn.cosmos.so','i.pinimg.com','i.scdn.co','images.beta.cosmos.so','m.media-amazon.com'}
urls=sorted({u for p in pathlib.Path('sources/mp/app/docs').rglob('*.tsx') for u in re.findall(r'https?://[^\s"\'<>\x60)]+',p.read_text()) if urlparse(u).hostname in hosts})
def fetch(url):
 name=hashlib.sha256(url.encode()).hexdigest()[:20]+'.jpg'
 p=base/name
 for addr in dict.fromkeys([url,url.replace('images.beta.cosmos.so','cdn.cosmos.so').replace('.?format','?format')]):
  result=subprocess.run(['curl','-fsSL','--retry','1','--max-time','25','--max-filesize','16000000',addr,'-o',str(p)],capture_output=True)
  if not result.returncode and p.stat().st_size>100 and p.read_bytes()[:10].lstrip()[:1]!=b'<':return (url,'/assets/media/'+name)
 return (url,None)
with concurrent.futures.ThreadPoolExecutor(10) as pool: results=dict(pool.map(fetch,urls))
pathlib.Path('build/media.json').write_text(json.dumps(results))
print('Cached',sum(bool(x) for x in results.values()),'of',len(results),'remote preview images')
