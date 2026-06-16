export const API='http://localhost:3001/api';
export async function api(path:string, options:RequestInit={}){const r=await fetch(API+path,{credentials:'include',headers:{'Content-Type':'application/json',...(options.headers||{})},...options}); if(!r.ok) throw new Error(await r.text()); return r.json();}
export const post=(p:string,b:any)=>api(p,{method:'POST',body:JSON.stringify(b)}); export const put=(p:string,b:any)=>api(p,{method:'PUT',body:JSON.stringify(b)}); export const del=(p:string)=>api(p,{method:'DELETE'});
