/* App state (localStorage), topic model, status helpers and progress maths. */
const K="syl3-v1";
let S={};try{S=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
S=Object.assign({st:{},add:{},nm:{},plan:{},q:[],pf:[],open:{},det:{},v:"dash",sub:0,th:"",exam:addDays(today(),30),ps:0,py:new Date().getFullYear(),mv:0,name:"Raushan Chaubey",col:0,rm:0,sess:[],pps:0},S);
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
let T=[],msg="",pv="",pn="";
const build=()=>{T=[];SYL.forEach((s,si)=>s.u.forEach((u,ui)=>{const key=si+"-"+ui;u[3].split("|").forEach((t,i)=>T.push({id:key+"-"+i,si,ui,t,key}));(S.add[key]||[]).forEach(a=>T.push({id:a.id,si,ui,t:a.t,key,x:1}))}))};
const nm=t=>S.nm[t.id]||t.t,o=id=>S.st[id]||{s:0,r:[0,0,0],n:""},g=id=>S.st[id]||(S.st[id]={s:0,r:[0,0,0],n:""}),tb=id=>T.find(t=>t.id==id),
setS=(id,s)=>{const x=g(id);x.s=s;x.d=s==2?today():null},
cnt=f=>{const c=[0,0,0];T.forEach(t=>{if(f(t))c[o(t.id).s]++});return c},
tot=c=>c[0]+c[1]+c[2],pc=c=>tot(c)?Math.round(c[2]/tot(c)*1000)/10:0,
target=()=>Math.ceil((T.length-cnt(()=>1)[2])/Math.max(1,daysTo(S.exam))),
yrs=()=>{const y=new Date().getFullYear();return[y,y-1,y-2]};
