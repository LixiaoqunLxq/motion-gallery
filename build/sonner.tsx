import React from 'react';
import { Toaster, toast } from '../sources/sonner/src';
export default function Notifications({mode='success'}) {
  function show() {
    const msg={success:'已保存更改',error:'保存失败',info:'有一条新消息',warning:'存储空间即将用尽',default:'收到通知'};
    if(mode==='promise') toast.promise(new Promise(r=>setTimeout(r,900)),{loading:'正在上传…',success:'上传完成'});
    else if(mode==='action') toast('已归档',{action:{label:'撤销',onClick:()=>toast.success('已撤销')}});
    else if(mode==='description') toast('操作完成',{description:'你的更改已保存到本地。'});
    else if(mode==='custom') toast.custom(()=> <div className="rounded-xl bg-indigo-600 px-4 py-3 text-white">✓　已收到反馈</div>);
    else if(mode==='default') toast(msg.default);
    else toast[mode](msg[mode]);
  }
  return <><button className="rounded-full bg-zinc-900 px-5 py-2.5 font-medium text-white" onClick={show}>触发通知</button><Toaster position="bottom-center" richColors /></>;
}
