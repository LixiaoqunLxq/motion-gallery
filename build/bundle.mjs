import fs from 'node:fs';
import path from 'node:path';
import {build} from 'esbuild';
const specs=JSON.parse(fs.readFileSync('build/entries.json'));
const media=fs.existsSync('build/media.json')?JSON.parse(fs.readFileSync('build/media.json')):{};
const q=JSON.stringify;
const cwd=process.cwd();
const defaultProps=(id,spec)=>{
 if(spec.kind==='aicon') return 'size:52,animateOnHover:true,animateOnTap:true,animateOnView:true';
 if(spec.kind==='licon') return 'size:52';
 return Object.entries(spec.props).map(([k,v])=>q(k)+':'+q(v)).join(',');
};
const resolver={
 name:'gallery-sources',
 setup(b){
  b.onResolve({filter:/^gallery:/},a=>({path:a.path.slice(8),namespace:'demo'}));
  b.onLoad({filter:/.*/,namespace:'demo'},a=>{
   const spec=specs[a.path], location='./'+spec.path;
   let statement=spec.export==='default'?'import Demo from '+q(location):'import {'+spec.export+' as Demo} from '+q(location);
   let setup='';
   if(a.path==='NumberFlow/numbers/Countdown')setup='import {$inView} from '+q(location.replace('react/index.tsx','stores.ts'))+'; $inView.set(true);';
   const load=spec.kind==='licon'?
    'function Preview(){const ref=useRef(null);return <button aria-label="播放图标动画" onMouseEnter={()=>ref.current?.startAnimation()} onMouseLeave={()=>ref.current?.stopAnimation()} onClick={()=>{ref.current?.stopAnimation();requestAnimationFrame(()=>ref.current?.startAnimation())}}><Demo ref={ref} size={52}/></button>}':
    'function Preview(){return <Demo {...{'+defaultProps(a.path,spec)+'}}/>}';
   return {resolveDir:cwd,loader:'tsx',contents:statement+';import React,{useRef} from "react";'+setup+load+'export default Preview;'};
  });
  b.onResolve({filter:/^@animate-ui\/react\//},a=>({path:path.resolve('sources/animate/packages/react/src',a.path.slice('@animate-ui/react/'.length),'index.tsx')}));
  b.onResolve({filter:/^next\/navigation$/},()=>({path:'route',namespace:'route'}));
  b.onLoad({filter:/.*/,namespace:'route'},()=>({contents:'export const usePathname=()=>location.pathname;'}));
  b.onResolve({filter:/^next\/(image|link)$/},a=>({path:a.path,namespace:'next-local'}));
  b.onLoad({filter:/.*/,namespace:'next-local'},a=>({resolveDir:cwd,contents:'export {'+(a.path.endsWith('image')?'LocalImage':'LocalLink')+' as default} from "./build/next.tsx"'}));
  b.onResolve({filter:/^@\//},async a=>{
    const source=a.importer.includes('/sources/numbers/')?'sources/numbers/site/src':a.importer.includes('/sources/icons/')?'sources/icons':a.importer.includes('/sources/mp/')?'sources/mp':'sources/animate/apps/v2';
    return b.resolve(path.resolve(source,a.path.slice(2)),{kind:a.kind,resolveDir:cwd});
  });
  b.onLoad({filter:/\/sources\/mp\/app\/docs\/.*\.tsx$/},a=>{
    let s=fs.readFileSync(a.path,'utf8');
    for(const [url,local] of Object.entries(media)) if(local) s=s.replaceAll(url,local);
    return {contents:s,loader:'tsx',resolveDir:path.dirname(a.path)};
  });
 }
};
const imports=Object.keys(specs).map(key=>q(key)+':()=>import('+q('gallery:'+key)+')').join(',\n');
const source='import React from "react";import {createRoot} from "react-dom/client";import {ThemeProvider} from "next-themes";const components={'+imports+'};'+fs.readFileSync('build/render.jsx','utf8');
await build({stdin:{contents:source,resolveDir:cwd,loader:'jsx'},entryNames:'runner',chunkNames:'parts/[hash]',outdir:'dist/assets',bundle:true,format:'esm',splitting:true,jsx:'automatic',minify:true,plugins:[resolver],logLevel:'error',tsconfigRaw:{compilerOptions:{jsx:'react-jsx',useDefineForClassFields:true}},define:{'process.env.NODE_ENV':'"production"'},loader:{'.wasm':'file','.css':'empty'},target:'es2022',legalComments:'eof'});
