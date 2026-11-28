/* IndexedDB wrapper that stores the uploaded PYQ PDFs. */
const db=new Promise((ok,no)=>{const r=indexedDB.open("syl3pdf",1);r.onupgradeneeded=()=>r.result.createObjectStore("f");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}),
idb=(m,f)=>db.then(d=>new Promise((ok,no)=>{const q=f(d.transaction("f",m).objectStore("f"));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}));
