// Rechnen für Tabelle und Spieltage. Gespeichert wird ein Startstand je Verein plus alle Ergebnisse; die Tabelle ist immer die Summe.
const TF=['s','u','n','t','g','p','r']; // r: Spiele, von denen nur die Zahl bekannt ist, nicht ob Sieg, Remis oder Niederlage
function tableOf(L,ids,entry){const r={};for(const id of ids){const b=(L.base||{})[id]||{};r[id]={id};TF.forEach(k=>r[id][k]=b[k]||0)}
 for(const q of(L.rounds||[]).filter(x=>!x.inTab).flatMap(x=>x.g).map(entry)){if(q.x==null||q.y==null||!r[q.a]||!r[q.b])continue;for(const[id,f,a]of[[q.a,q.x,q.y],[q.b,q.y,q.x]]){const z=r[id];z.t+=f;z.g+=a;z[f>a?'s':f<a?'n':'u']++}}
 return Object.values(r).map(z=>({...z,adj:z.p,p:z.s*3+z.u+z.p,sp:z.s+z.u+z.n+z.r}))}
const tableSort=(l,name)=>l.sort((a,b)=>b.p-a.p||(b.t-b.g)-(a.t-a.g)||b.t-a.t||name(a.id).localeCompare(name(b.id),'de'));
// Eingefügte Tabelle: Platz, Name, Spiele, S, U, N, Tore:Gegentore, Differenz, Punkte
function parseTable(s){const l=s.split('\n').map(x=>x.replace(/[−–]/g,'-').trim()).filter(Boolean),rank=l.every((x,i)=>new RegExp('^'+(i+1)+'[.\\s]').test(x));
 return l.map(x=>{const m=(rank?x.replace(/^\d+\.?\s+/,''):x).match(/^(.*?\D.*?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*:\s*(\d+)(?:\s+[+-]?\d+)?\s+(-?\d+)$/);if(!m)return null;const[sp,S_,u,n,t,g_,p]=m.slice(2).map(Number);return{name:m[1].trim(),sp,s:S_,u,n,t,g:g_,pts:p}})}
