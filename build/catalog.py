from pathlib import Path
import re,json,shutil,html
out=Path('dist'); entries=[]; wrappers={}
def add(project,group,label,path,export='default',kind='demo',slug=None,props=None):
 key=slug or path.stem
 identity=f'{project}/{group}/{key}'
 entries.append(dict(id=identity,p=project,g=group,n=label))
 wrappers[identity]=dict(path=str(path),export=export,kind=kind,props=props or {})
v2=Path('sources/animate/apps/v2')
for p in sorted((v2/'demos').glob('*/*.tsx')):
 add('Animate UI',p.parent.name,p.stem,p)
for typ in ['icons','hugeicons']:
 for p in sorted((v2/'registry'/typ).glob('*/index.tsx')):
  s=p.read_text()
  m=re.search(r'export \{\s*animations,\s*(\w+)',s)
  if not m: raise ValueError(p)
  add('Animate UI',typ,p.parent.name,p,m[1],'aicon',p.parent.name)
for p in sorted(Path('sources/mp/app/docs').glob('*/*.tsx')):
 m=re.search(r'export (default )?(?:function|const) (\w+)',p.read_text())
 add('Motion Primitives',p.parent.name,p.stem,p,'default' if m[1] else m[2])
for p in sorted(Path('sources/icons/icons').glob('*.tsx')):
 s=p.read_text()
 m=re.search(r'export (?:\{[^}]*?\b|const )(\w+Icon)\s*[,}=]',s)
 if not m: raise ValueError(p)
 add('Lucide Animated','icons',p.stem,p,m[1],'licon')
for p in sorted(Path('sources/numbers/site/src/pages').rglob('examples/*/react/index.tsx')):
 name=p.parents[1].name[1:]
 add('NumberFlow','numbers',name,p,slug=name)
for mode in ['success','error','info','warning','default','promise','action','description','custom']:
 add('Sonner','toast',mode,Path('build/sonner.tsx'),slug=mode,props={'mode':mode})
uv=out/'uiverse';uv.mkdir(exist_ok=True)
for i,p in enumerate(sorted(Path('sources/uv').glob('*/*.html'))):
 s=p.read_text(errors='replace')
 s=s.replace('https://uiverse.io/build/_assets/astronaut-WTFWARES.png','../assets/media/card-art.jpg').replace('https://via.placeholder.com/150','../assets/media/card-art.jpg').replace('https://uiverse.io/logo-png.png','../assets/media/ui-mark.svg')
 s=re.sub(r"""https://s3-alpha-sig[.]figma[.]com/[^'"\s)]+""",'../assets/media/card-art.jpg',s)
 s=re.sub(r'https://static[.]cdninstagram[.]com/[^&\s)]+','../assets/media/ui-mark.svg',s)
 group=p.parent.name
 filepath=f'uiverse/{i}.html'
 author=p.stem.split('_')[0]
 entries.append(dict(id=f'Uiverse/{group}/{p.stem}',p='Uiverse',g=group,n=p.stem.split('_')[-1],author=author,url=filepath))
 css='<link rel="stylesheet" href="../assets/uiverse.css">' if not re.search(r'<style\b',s,re.I) or 'tailwind' in s[:500].lower() else ''
 doc='<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data:; font-src \'self\' data:; form-action \'none\'; base-uri \'none\'">'+css+'<style>*{box-sizing:border-box}html,body{margin:0;min-height:100%;font-family:system-ui,sans-serif}body{min-height:100vh;display:grid;place-items:center;padding:14px}button,label,input[type=checkbox],input[type=radio],a{cursor:pointer}button,input,select{font:inherit}</style></head><body>'+s+'</body></html>'
 (out/filepath).write_text(doc)
(out/'catalog.js').write_text('window.CATALOG='+json.dumps(entries,ensure_ascii=False,separators=(',',':'))+';')
Path('build/entries.json').write_text(json.dumps(wrappers))
for p in Path('sources/mp/public').glob('*'):
 if p.is_file(): shutil.copy(p,out/p.name)
for name in ['avatars','demos']:
 shutil.copytree(v2/'public'/name,out/name,dirs_exist_ok=True)
style=(v2/'app/global.css').read_text()
css='@import "tailwindcss" source(none);\n@import "./shadcn.css";\n'+''.join('@source "../'+p+'";\n' for p in ['sources/animate/apps/v2/demos','sources/animate/apps/v2/registry','sources/animate/apps/v2/components/ui','sources/animate/packages/react/src','sources/mp/app/docs','sources/mp/components/core','sources/numbers/site/src/pages','build/sonner.tsx'])+'@custom-variant dark (&:is(.dark *));\n'
Path('build/demos.css').write_text(css+style[style.index(':root {'):])
Path('build/uiverse.css').write_text('@import "tailwindcss" source(none);\n@source "../dist/uiverse";\n')
print('Catalog:',len(entries),'React:',len(wrappers))
