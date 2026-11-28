/* Study logic: marking topics (with celebrations), streak, revision schedule and history. */
function mark(e,s){const id=e.dataset.id,t=tb(id),sn=()=>[pc(cnt(x=>x.key==t.key)),pc(cnt(x=>x.si==t.si)),pc(cnt(()=>1))],b=sn(),r=e.getBoundingClientRect();setS(id,s);g(id).t=Date.now();if(s!=2)return;just=id;const a=sn(),ms=[25,50,75,100].find(v=>b[2]<v&&a[2]>=v);let n=14,m="";
if(a[0]>=100&&b[0]<100){n=45;m="Unit complete! Nice work."}if(a[1]>=100&&b[1]<100){n=120;m=SYL[t.si].n+" is complete!"}if(ms){n=160;m=ms+"% of the syllabus is done!"}
boom(r.left+r.width/2,r.top+r.height/2,n);if(n>100){boom(innerWidth*.25,innerHeight*.4,70);boom(innerWidth*.75,innerHeight*.4,70)}if(m)toast(m)}
const acts=()=>{const s=new Set();T.forEach(t=>{const x=o(t.id);if(x.s==2&&x.d)s.add(x.d);x.r.forEach(v=>{if(typeof v=="string")s.add(v)})});S.sess.forEach(v=>s.add(v.d));return s};
const streak=()=>{const a=acts();let d=today(),n=0;if(!a.has(d))d=addDays(d,-1);while(a.has(d)){n++;d=addDays(d,-1)}return n};
const dueList=()=>{const L=[];T.forEach(t=>{const x=o(t.id);if(x.s!=2||!x.d)return;const i=x.r.findIndex(v=>!v);if(i<0)return;const b=i&&typeof x.r[i-1]=="string"?x.r[i-1]:x.d;L.push({t,i,due:addDays(b,OFF[i])})});return L.sort((a,b)=>a.due<b.due?-1:1)};
const dueTag=d=>{const n=daysTo(d);return n<0?["Overdue","od"]:n==0?["Due today","dt"]:["In "+n+"d","up"]};
const hist=()=>{const L=[];T.forEach(t=>o(t.id).r.forEach((v,i)=>{if(v)L.push({t,i,d:typeof v=="string"?v:(o(t.id).d||"")})}));return L.sort((a,b)=>a.d<b.d?1:-1)};
