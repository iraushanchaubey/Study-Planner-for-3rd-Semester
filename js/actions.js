/* Every button, checkbox and input action (A) plus event delegation. */
const dd=()=>S.pd||today(),pln=()=>S.plan[dd()]=S.plan[dd()]||[];
const A={
nav:e=>{S.v=e.dataset.v;return 1},sub:e=>{S.sub=+e.dataset.i;return 1},
theme:()=>{const d=S.th?S.th=="dark":matchMedia("(prefers-color-scheme:dark)").matches;S.th=d?"light":"dark";document.documentElement.dataset.theme=S.th},
open:e=>{S.open[e.dataset.k]=!S.open[e.dataset.k]},det:e=>{S.det[e.dataset.id]=!S.det[e.dataset.id]},
all:()=>{const ks=SYL[S.sub].u.map((_,i)=>S.sub+"-"+i),v=!ks.every(k=>S.open[k]);ks.forEach(k=>S.open[k]=v)},
note:e=>{g(e.dataset.id).n=e.value;save();return -1},
ren:e=>{const v=e.value.trim();v?S.nm[e.dataset.id]=v:delete S.nm[e.dataset.id]},
add:e=>{const k=e.dataset.k,v=$("#a-"+k).value.trim();if(!v)return;(S.add[k]=S.add[k]||[]).push({id:"x"+uid(),t:v});S.open[k]=1;build()},
del:e=>{const t=tb(e.dataset.id);if(!t)return;S.add[t.key]=S.add[t.key].filter(a=>a.id!=t.id);delete S.st[t.id];delete S.nm[t.id];build()},
exam:e=>{S.exam=e.value||S.exam},pd:e=>{S.pd=e.value||today()},
fill:()=>{const p=pln();T.filter(t=>o(t.id).s!=2&&!p.includes(t.id)).slice(0,target()).forEach(t=>p.push(t.id))},
addp:()=>{const v=$("#pick").value,p=pln();if(v&&!p.includes(v))p.push(v)},
rmp:e=>{S.plan[dd()]=pln().filter(x=>x!=e.dataset.id)},
move:()=>{const d=today(),p=S.plan[d]=S.plan[d]||[];Object.keys(S.plan).filter(k=>k<d).forEach(k=>{S.plan[k]=S.plan[k].filter(id=>{if(!tb(id)||o(id).s==2)return true;if(!p.includes(id))p.push(id);S.mv++;return false})});S.pd=d},
ps:e=>{S.ps=+e.value},py:e=>{S.py=+e.value},
prev:async e=>{const f=S.pf.find(x=>x.id==e.dataset.id);try{const b=await idb("readonly",s=>s.get(f.id));if(pv)URL.revokeObjectURL(pv);pv=URL.createObjectURL(b);pn=f.name}catch(x){msg="Could not open that PDF."}render();return -1},
closep:()=>{pv=""},
dl:async e=>{const f=S.pf.find(x=>x.id==e.dataset.id);try{const b=await idb("readonly",s=>s.get(f.id)),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=f.name;a.click()}catch(x){msg="Download failed.";render()}return -1},
delf:e=>{S.pf=S.pf.filter(x=>x.id!=e.dataset.id);idb("readwrite",s=>s.delete(e.dataset.id)).catch(()=>0)},
addq:()=>{const v=$("#qt").value.trim();if(!v){msg="Type the question first.";return}S.q.push({id:uid(),sub:S.ps,yr:S.py,t:v,tp:$("#qtp").value,s:0,i:0})},
solved:e=>{S.q.find(q=>q.id==e.dataset.id).s=e.checked?1:0},imp:e=>{const q=S.q.find(q=>q.id==e.dataset.id);q.i=q.i?0:1},
delq:e=>{S.q=S.q.filter(q=>q.id!=e.dataset.id)},
copy:()=>{const t=$("#bk");t.select();let ok=0;try{ok=document.execCommand("copy")}catch(x){}msg=ok?"Backup copied.":"Select the text and copy it manually."},
restore:()=>{try{const j=JSON.parse($("#rs").value);if(!j||typeof j.st!="object")throw 0;const pf=S.pf;Object.assign(S,j,{pf});build();msg="Backup restored."}catch(x){msg="That text is not a valid backup."}},
tog:e=>mark(e,e.checked?2:0),stat:e=>mark(e,+e.value),
rev:e=>{g(e.dataset.id).r[+e.dataset.i]=e.checked?today():0;if(e.checked){const r=e.getBoundingClientRect();boom(r.left+9,r.top+9,22)}},
go:e=>{S.sub=+e.dataset.i;S.v="syl";return 1},ps2:e=>{S.ps=+e.dataset.i},pps:e=>{S.pps=+e.value},
log:()=>{const m=+$("#sm").value;if(!(m>0)){msg="Enter the minutes studied.";return}S.sess.push({d:S.pd||today(),m,t:$("#st").value});msg=m+" minutes logged."},
col:()=>{S.col=S.col?0:1},colp:()=>{S.col=S.col?0:1},rm:e=>{S.rm=e.checked?1:0},name:e=>{S.name=e.value.trim()||"Raushan Chaubey"},
mode:e=>{S.th=e.value;const d=document.documentElement.dataset;S.th?d.theme=S.th:delete d.theme},
upl:async e=>{const fs=[...e.files].filter(f=>f.type=="application/pdf"||/\.pdf$/i.test(f.name)),y=+e.dataset.y||S.py;if(!fs.length){msg="Choose PDF files.";return}busy=1;render();
try{for(const f of fs){const id=uid();await idb("readwrite",s=>s.put(f,id));S.pf.push({id,sub:S.ps,yr:y,name:f.name,sz:f.size})}msg=fs.length+" PDF(s) saved."}catch(x){msg="This browser blocked file storage, so the PDF was not saved."}busy=0;render();return -1}};
const run=el=>{const r=A[el.dataset.a](el);if(r!==-1)render(r===1)};
document.addEventListener("click",e=>{const b=e.target.closest("button[data-a]");if(b)run(b)});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset&&t.dataset.a&&t.tagName!="BUTTON"&&t.dataset.a!="note")run(t)});
document.addEventListener("input",e=>{if(e.target.dataset&&e.target.dataset.a=="note")run(e.target)});
