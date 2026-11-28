/* Small helpers: DOM lookup, dates, HTML escaping, ids and the <option> builder. */
const $=s=>document.querySelector(s),today=()=>new Date().toLocaleDateString("en-CA"),
addDays=(d,n)=>{const x=new Date(d+"T12:00");x.setDate(x.getDate()+n);return x.toLocaleDateString("en-CA")},
daysTo=d=>Math.round((new Date(d+"T12:00")-new Date(today()+"T12:00"))/864e5),
esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),
uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const op=(a,sel)=>a.map(([v,l])=>`<option value="${v}"${v==sel?" selected":""}>${esc(l)}</option>`).join("");
