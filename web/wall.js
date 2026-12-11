'use strict';
const projects=['全部','Animate UI','Motion Primitives','Uiverse','Lucide Animated','NumberFlow','Sonner'];
const captions={'liquid-button':'液体填充按钮','flip-button':'翻转按钮','ripple-button':'水波按钮','spring':'弹簧拖拽','gradient':'流动渐变','gradient-text':'渐变文字','Input':'数量步进器','Motion':'数值切换','Activity':'互动计数','Countdown':'倒计时','Group':'数字组合','Slider':'数字滑块','success':'成功通知','error':'错误通知','warning':'警告通知','action':'可撤销通知','promise':'异步通知','apple-style-dock':'悬浮放大 Dock','segmented-control':'分段切换','clock':'滚动时钟','scrolling-number':'滚动数字','alarm-clock':'动态闹钟','airplane':'纸上飞行','bubble':'气泡背景','stars':'流动星空','checkbox':'复选框','switch':'开关','slider':'滑块','tabs':'标签页','accordion':'折叠面板','drawer':'抽屉','tooltip':'提示气泡','dialog':'弹窗','dropdown-menu':'下拉菜单','magnetic':'磁吸','tilt':'倾斜','fireworks':'烟花','copy-button':'复制按钮','pinned-list':'置顶列表','animated-tabs':'滑动标签','button':'按压按钮','image-zoom':'图片缩放','ripple':'水波','fireworks-circle':'环形烟花'};
const uvGroups={'Buttons':'按钮','Toggle-switches':'开关','Checkboxes':'复选框','Radio-buttons':'单选框','Forms':'表单','Inputs':'输入框','Tooltips':'提示气泡','Cards':'卡片','Notifications':'通知','Patterns':'纹理','loaders':'加载动画'};
const starters=['Uiverse/Toggle-switches/Galahhad_strong-squid-82','Uiverse/loaders/gustavofusco_rare-pug-90','Animate UI/animate-ui/flip-button','NumberFlow/numbers/Input','Animate UI/animate-ui/spring','Motion Primitives/animated-background/segmented-control','Animate UI/backgrounds/gradient','Uiverse/loaders/G4b413l_big-bulldog-8','Animate UI/animate-ui/ripple-button','Motion Primitives/sliding-number/clock','Uiverse/Toggle-switches/Adir-SL_warm-falcon-58','Sonner/toast/success','Animate UI/backgrounds/fireworks','Lucide Animated/icons/alarm-clock','Animate UI/animate-ui/pinned-list','Motion Primitives/dock/apple-style-dock','Animate UI/animate-ui/liquid-button','NumberFlow/numbers/Activity'];
const types=['全部类型','按钮','开关与表单','导航与浮层','卡片与布局','文字与数字','加载与通知','背景与特效','图标'];
function category(item){
 const s=(item.g+' '+item.n).toLowerCase();
 if(['icons','hugeicons'].includes(item.g)) return '图标';
 if(/button|magnetic|copy/.test(s)&&!s.includes('radio'))return '按钮';
 if(/switch|input|check|radio|form|toggle|slider|questionnaire|select|combobox/.test(s)&&item.p!=='NumberFlow')return '开关与表单';
 if(/toast|notificat|loader|progress/.test(s))return '加载与通知';
 if(/menu|nav|popover|dock|toolbar|sheet|sidebar|drawer|dialog|tooltip|tabs|pagination|segmented/.test(s))return '导航与浮层';
 if(/text|number|count|clock/.test(s)||item.p==='NumberFlow')return '文字与数字';
 if(/card|panel|list|layout|accordion|collaps|carousel|disclos|image|scroll|group|transition/.test(s))return '卡片与布局';
 return '背景与特效';
}
const polish=s=>s.split(/[-_ ]/).map(w=>w[0]?.toUpperCase()+w.slice(1)).join(' ');
const featuredLabels={'Uiverse/Toggle-switches/Galahhad_strong-squid-82':'日夜切换','Uiverse/loaders/gustavofusco_rare-pug-90':'铅笔加载动画','Uiverse/loaders/G4b413l_big-bulldog-8':'双点轨道','Uiverse/Toggle-switches/Adir-SL_warm-falcon-58':'滑动开关'};
const catalog=window.CATALOG.map(x=>({...x,t:category(x),label:featuredLabels[x.id]||(x.p==='Uiverse'?uvGroups[x.g]+' · '+polish(x.n):captions[x.n]||polish(x.n))}));
const order=new Map(starters.map((s,i)=>[s,i]));
function rank(x){if(order.has(x.id))return order.get(x.id);if(x.t==='图标')return 600;return {'Animate UI':100,'Motion Primitives':200,'NumberFlow':250,'Sonner':260,'Uiverse':400}[x.p]||300}
catalog.sort((a,b)=>rank(a)-rank(b));
const $=s=>document.querySelector(s),grid=$('#grid'),modal=$('#expanded');
const colors=['#edf2db','#e9e5fa','#f8e8d5','#e4f0f7','#f6e2df','#e0eee7','#e8e9fa','#faefd6'];
let project='全部',type='全部类型',items=[],cursor=0;
const icon={repeat:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',expand:'<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7"/>'};
function tabs(parent,names,selected,onSelect){parent.replaceChildren();for(const s of names){const b=document.createElement('button');b.textContent=s;b.classList.toggle('active',s===selected);b.setAttribute('aria-pressed',String(s===selected));b.onclick=()=>onSelect(s);parent.append(b)}}
function iframe(x){const el=document.createElement('iframe');el.title=x.label;el.setAttribute('sandbox',x.url?'allow-same-origin':'allow-scripts allow-same-origin');el.src=x.url||('preview.html?id='+encodeURIComponent(x.id));el.setAttribute('allow','clipboard-write');return el}
const mounts=new IntersectionObserver(entries=>{for(const e of entries){const v=e.target;if(e.isIntersecting){if(!v.firstChild)v.append(iframe(v.item))}else if(!v.contains(document.activeElement)){v.replaceChildren()}}},{rootMargin:'150px 0px'});
function expand(x,tone){$('#modal-title').textContent=x.label+' · '+x.p;$('#stage').style.background=tone;$('#stage').replaceChildren(iframe(x));modal.showModal()}
function tool(name,label,callback){const b=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icon[name]+'</svg>';b.onclick=callback;return b}
function append(){
 const part=items.slice(cursor,cursor+24),frag=document.createDocumentFragment();
 for(const [i,x] of part.entries()){
 const a=document.createElement('article');a.className='card';
 const v=document.createElement('div');v.className='viewport';v.item=x;const tone=colors[(cursor+i)%colors.length];v.style.background=tone;
 const foot=document.createElement('div');foot.className='card-foot';const names=document.createElement('div');names.className='names';
 const label=document.createElement('strong');label.textContent=x.label;const small=document.createElement('small');small.textContent=x.p+(x.author?' · '+x.author:['base-ui','radix-ui','react-aria','hugeicons'].includes(x.g)?' · '+polish(x.g):'');names.append(label,small);
 const tools=document.createElement('div');tools.className='tools';tools.append(tool('repeat','重播',()=>v.replaceChildren(iframe(x))),tool('expand','放大预览',()=>expand(x,tone)));foot.append(names,tools);a.append(v,foot);frag.append(a);mounts.observe(v)}
 grid.append(frag);cursor+=part.length;
}
function refresh(){
 const query=$('#search').value.toLowerCase().trim();const pool=catalog.filter(x=>project==='全部'||x.p===project);
 const available=types.filter(t=>t==='全部类型'||pool.some(x=>x.t===t));if(!available.includes(type))type='全部类型';
 tabs($('#projects'),projects,project,s=>{project=s;type='全部类型';refresh()});tabs($('#types'),available,type,s=>{type=s;refresh()});
 items=pool.filter(x=>(type==='全部类型'||type===x.t)&&(!query||[x.id,x.t,x.label,x.author].join(' ').toLowerCase().includes(query)));
 mounts.disconnect();grid.replaceChildren();cursor=0;$('#count').textContent=items.length.toLocaleString();$('#empty').hidden=!!items.length;window.scrollTo(0,0);append();
}
$('#search').oninput=refresh;$('#clear').onclick=()=>{project='全部';type='全部类型';$('#search').value='';refresh()};$('#close').onclick=()=>modal.close();modal.onclose=()=>$('#stage').replaceChildren();modal.onclick=e=>{if(e.target===modal)modal.close()};
new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&cursor<items.length)append()},{rootMargin:'500px'}).observe($('#sentinel'));
refresh();
