// Tabelle aus einem Bildschirmfoto lesen: Texterkennung (ocr/, läuft auf dem Gerät), daraus Vereine, Zahlen und Wappen.
let scW=null,scOff=0;
const scNum=/^[+\-−–]?\d{1,4}$|^\d{1,3}:\d{1,3}$/;
const scMed=l=>{const s=[...l].sort((a,b)=>a-b);return s.length?s[s.length>>1]:0};
const scMode=(l,tol)=>{let b=null,n=0;for(const a of l){const q=l.filter(v=>Math.abs(v-a)<=tol).length;if(q>n){n=q;b=a}}return b==null?null:{v:scMed(l.filter(v=>Math.abs(v-b)<=tol)),n}};
// Erkennung laden: ältere Geräte ohne SIMD bekommen die einfache Fassung
const scSimd=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))}catch(e){return false}};
const scLib=()=>window.Tesseract?Promise.resolve():new Promise((r,j)=>{const s=document.createElement('script');s.src='ocr/tesseract.min.js';s.onload=()=>r();s.onerror=()=>{s.remove();j(new Error('laden'))};document.head.appendChild(s)});
function scWorker(){clearTimeout(scOff);if(scW)return scW;const u=location.href.replace(/[?#].*$/,'').replace(/[^/]*$/,'')+'ocr';
 scW=scLib().then(()=>new Promise((r,j)=>{Tesseract.createWorker('deu',1,{workerPath:u+'/worker.min.js',corePath:u+'/tesseract-core'+(scSimd()?'-simd':'')+'-lstm.wasm.js',langPath:u,workerBlobURL:false,cacheMethod:'none',errorHandler:j}).then(r,j)}));scW.catch(()=>{scW=null});return scW}
const scEnd=()=>{const w=scW;scW=null;clearTimeout(scOff);if(w)w.then(q=>q.terminate()).catch(()=>{})};
const scLater=()=>{clearTimeout(scOff);scOff=setTimeout(scEnd,45e3)};
async function scWords(c){ // Für die Erkennung grau, dunkle Seiten umgedreht, kleine Bilder vergrößert
 const k=c.width<1100?1100/c.width:1,o=document.createElement('canvas');o.width=Math.round(c.width*k);o.height=Math.round(c.height*k);const x=o.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(c,0,0,o.width,o.height);
 const I=x.getImageData(0,0,o.width,o.height),d=I.data;let sum=0,n=0;for(let i=0;i<d.length;i+=4){const v=d[i]*.3+d[i+1]*.59+d[i+2]*.11;d[i]=d[i+1]=d[i+2]=v;const y=(i>>2)/o.width/o.height;if(!(i&252)&&y>.25&&y<.75){sum+=v;n++}}
 if(sum/n<110)for(let i=0;i<d.length;i+=4)d[i]=d[i+1]=d[i+2]=255-d[i];x.putImageData(I,0,0);
 const wp=scWorker(),w=await wp,on=()=>{if(scW!==wp)throw new Error('ende')},run=async m=>{on();await w.setParameters({tessedit_pageseg_mode:m});on();const r=await w.recognize(o,{},{blocks:true,text:false}),l=[];for(const b of r.data.blocks||[])for(const p of b.paragraphs)for(const q of p.lines)for(const z of q.words)l.push({t:z.text.trim(),c:z.confidence,x0:z.bbox.x0/k,x1:z.bbox.x1/k,y0:z.bbox.y0/k,y1:z.bbox.y1/k});return l};
 const a=await run('11'),b=await run('6');o.width=0;return scMerge(a,b)}
// Zwei Durchgänge: a liest Namen und lange Zahlen besser, b findet auch einzeln stehende Ziffern
function scMerge(a,b){const hit=(p,q)=>Math.min(p.x1,q.x1)-Math.max(p.x0,q.x0)>.3*Math.min(p.x1-p.x0,q.x1-q.x0)&&Math.min(p.y1,q.y1)-Math.max(p.y0,q.y0)>.3*Math.min(p.y1-p.y0,q.y1-q.y0),digit=w=>/^\d+\.?$/.test(w.t);
 const out=[],used=new Set();
 // Tore, die a in zwei Zahlen zerlegt hat: Doppelpunkt aus b, Ziffern aus a
 for(const q of b){const m=/(\d+):(\d+)$/.exec(q.t);if(!m)continue;const l=a.filter(p=>/^\d+$/.test(p.t)&&hit(p,q)).sort((x,y)=>x.x0-y.x0),[u,v]=l.slice(-2);if(v&&v.t.length===m[2].length&&m[1].length>=u.t.length&&v.x0-u.x1<(v.y1-v.y0)*1.6){a=a.filter(p=>p!==u&&p!==v).concat({t:u.t+':'+v.t,c:Math.min(u.c,v.c),x0:u.x0,x1:v.x1,y0:Math.min(u.y0,v.y0),y1:Math.max(u.y1,v.y1)});used.add(q)}}
 for(const p of a){const l=b.filter(q=>hit(p,q));if(digit(p)&&l.length>1&&l.every(digit)&&l.map(q=>q.t.length).reduce((x,y)=>x+y,0)>=p.t.length-1){continue}if(digit(p)&&l.some(q=>!used.has(q)&&/^\d{1,3}:\d{1,3}$/.test(q.t)))continue;if(p.c<50&&l.length===1&&l[0].c>p.c+15)continue;out.push(p);l.forEach(q=>used.add(q))}
 return out.concat(b.filter(q=>!used.has(q)&&q.c>30))}
// „78 : 11“ und „78: 11“ zu „78:11“ zusammenziehen
function scJoin(l){const o=[];for(const w of l){const p=o[o.length-1];if(p&&w.x0-p.x1<(w.y1-w.y0)*1.2&&(/^\d+:?$/.test(p.t)&&/^:\d*$/.test(w.t)||/^\d+:$/.test(p.t)&&/^\d+$/.test(w.t))&&!(/:$/.test(p.t)&&/^:/.test(w.t))){p.t+=w.t;p.x1=w.x1;p.y0=Math.min(p.y0,w.y0);p.y1=Math.max(p.y1,w.y1)}else o.push({...w})}return o}
function scName(l){let s=l.map(w=>w.t).join(' ').replace(/ [Il1|!]{3}$/,' III').replace(/ (?!11$)[Il1|!]{2}$/,' II').replace(/ l$/,' I').replace(/[|_~=<>«»„“"*®©@#§]/g,' ').replace(/(\.{2,}|…)$/,'').replace(/^[^\p{L}\d]+/u,'').replace(/[^\p{L}\d.)]+$/u,'').replace(/\s+/g,' ').trim();
 return s.slice(0,60)}
// Wörter mit Lage -> {title,rows:[{name,y,sp,s,u,n,t,g,d,pts}]}
function scRows(words,W){
 const big=words.filter(w=>/[\p{L}\d]/u.test(w.t)&&w.c>25),mh=scMed(big.filter(w=>/\d{2}|\p{L}{3}/u.test(w.t)).map(w=>w.y1-w.y0))||20,ok=big.filter(w=>{const h=w.y1-w.y0;return h>mh*.55&&h<mh*1.9}).concat(words.filter(w=>w.t===':')).map(w=>({...w,yc:(w.y0+w.y1)/2})).sort((a,b)=>a.yc-b.yc);
 const L=[];for(const w of ok){const r=L[L.length-1];if(r&&Math.abs(w.yc-r.yc)<mh*.55){r.w.push(w);r.yc=scMed(r.w.map(z=>z.yc))}else L.push({yc:w.yc,w:[w]})}
 for(const r of L)r.w=scJoin(r.w.sort((a,b)=>a.x0-b.x0)).map(w=>({...w,yc:(w.y0+w.y1)/2,xc:(w.x0+w.x1)/2,t:w.x0<W*.3?w.t:/^[\dOoSIl]{1,3}[:;.][\dOoSIl]{1,3}$/.test(w.t)&&/\d/.test(w.t)?w.t.replace(/[Oo]/g,'0').replace(/[Il]/g,'1').replace(/S/g,'5').replace(/[;.]/,':'):w.t.replace(/^([+\-−–]?\d+)[.,]$/,'$1').replace(/^[Oo]$/,'0')}));
 const letters=w=>/\p{L}{2}/u.test(w.t),nums=L.flatMap(r=>r.w.filter(w=>w.x0>W*.3&&scNum.test(w.t)).map(w=>({w,r}))),cols=[];
 // Spalten: Zahlen, die in vielen Zeilen an derselben Stelle stehen
 let rest=nums.slice();while(rest.length){let b=[];for(const p of rest){const q=rest.filter(z=>Math.abs(z.w.xc-p.w.xc)<=W*.017);if(q.length>b.length)b=q}if(b.length<3)break;cols.push({x:scMed(b.map(z=>z.w.xc)),n:b.length,l:b});rest=rest.filter(z=>!b.includes(z)&&Math.abs(z.w.xc-scMed(b.map(q=>q.w.xc)))>W*.02)}
 const top=Math.max(0,...cols.map(c=>c.n)),C=cols.filter(c=>c.n>=top*.45).sort((a,b)=>a.x-b.x),N=C.length,at=(r,c)=>r.w.find(w=>scNum.test(w.t)&&Math.abs(w.xc-c.x)<=W*.022&&!C.some(o=>o!==c&&o.x>w.x0&&o.x<w.x1)),tab=N>1?L.filter(r=>C.filter(c=>at(r,c)).length>=Math.max(2,N*.5)):[],title=scTitle(L,(tab[0]||{yc:1e9}).yc,W);
 if(tab.length>=3){const X0=Math.min(...C[0].l.map(z=>z.w.x0))-W*.005,left=scMode(tab.map(r=>(r.w.find(letters)||{}).x0).filter(v=>v!=null&&v<X0),W*.02);if(!left)return{title,rows:[]};
  const gaps=tab.slice(1).map((r,i)=>r.yc-tab[i].yc),pitch=scMed(gaps),rows=[];
  for(const r of tab){const nm=L.filter(q=>q===r||!tab.includes(q)&&Math.abs(q.yc-r.yc)<pitch*.42).flatMap(q=>q.w.filter(w=>w.x0>=left.v-W*.015&&w.x1<X0)),name=scName(nm);if(!/\p{L}{2}/u.test(name))continue;rows.push({name,y:r.yc,v:C.map(c=>{const w=at(r,c);return w?w.t.replace(/[−–]/,'-'):''})})}
  scCols(rows,N);return{title,rows,left:left.v,pitch,table:true}}
 // Nur eine Liste von Vereinen, ohne Zahlen
 const l=L.filter(r=>r.w.some(letters)),left=scMode(l.map(r=>r.w.find(letters).x0),W*.015);if(!left||left.n<3)return{title,rows:[]};
 const rows=l.filter(r=>r.w.some(w=>Math.abs(w.x0-left.v)<=W*.02)).map(r=>({name:scName(r.w.filter(w=>w.x0>=left.v-W*.02)),y:r.yc,v:[]})).filter(r=>r.name.length>3),ys=rows.map(r=>r.y);
 return{title,rows,left:left.v,pitch:scMed(ys.slice(1).map((y,i)=>y-ys[i]))||mh*3,table:false}}
function scTitle(L,top,W){const r=L.find(r=>r.yc<top&&r.w.some(w=>/liga|klasse|staffel|division/i.test(w.t)));if(!r)return'';const s=scName(r.w.filter(w=>w.c>15&&/^[\p{L}\d][\p{L}\d.\-]*$/u.test(w.t)&&w.x0<r.w[0].x0+W*.8).map(w=>({...w,t:w.t.replace(/^([A-Z]\d)[lI|]$/,'$1')})));return s.toLowerCase().replace(/(^|[\s-])\p{L}/gu,c=>c.toUpperCase()).slice(0,30)}
// Was die Spalten bedeuten: Spiele, (Siege, Remis, Niederlagen), Tore, (Differenz), Punkte
function scCols(rows,N){const num=s=>/^[+-]?\d+$/.test(s||'')?+s:null,most=f=>{const l=rows.map(f).filter(v=>v!=null);return l.length>=Math.max(2,rows.length*.4)&&l.filter(Boolean).length>=l.length*.75};
 let gi=-1,best=0,two=false;for(let i=0;i<N;i++){const c=rows.filter(r=>/:/.test(r.v[i])).length;if(c>best){best=c;gi=i}}
 // Doppelpunkt nicht gelesen: zwei Spalten, deren Unterschied genau die Spalte danach ist
 if(best<rows.length*.4){gi=-1;for(let i=1;i+3<N;i++)if(most(r=>{const[a,b,d]=[0,1,2].map(k=>num(r.v[i+k]));return a==null||b==null||d==null?null:a-b===d})){gi=i;two=true;break}}
 const b=gi>=0?gi:N>=6?4:1,di=gi>=0?gi+(two?2:1):N>=3?N-2:-1,sun=b>=4;
 for(const r of rows){const v=r.v;r.pts=num(v[N-1]);r.sp=b>=1?num(v[0]):null;if(r.sp>60||r.sp<0)r.sp=null;const d=di>0&&di<N-1?num(v[di]):null;
  if(two){r.t=num(v[gi]);r.g=num(v[gi+1]);if(r.t==null&&r.g!=null&&d!=null)r.t=r.g+d;if(r.g==null&&r.t!=null&&d!=null)r.g=r.t-d;if(r.t==null||r.g==null||r.t<0||r.g<0)r.t=r.g=null}
  else if(gi>=0){const m=/^(\d+):(\d+)$/.exec(v[gi].replace(/^(\d\d)(\d\d)$/,'$1:$2'));if(m){r.t=+m[1];r.g=+m[2]}}
  if(r.t==null&&d!=null)r.d=d;
  // Unmögliche Werte lieber weglassen als falsch übernehmen
  if(r.pts!=null&&(r.pts<-30||r.sp!=null&&r.pts>r.sp*3))r.pts=null;
  if(sun&&r.sp!=null){const k=[1,2,3].map(i=>num(v[i])),ok=[];if(k.every(z=>z!=null)&&k[0]+k[1]+k[2]===r.sp)ok.push(k);
   else for(let s=0;s<=r.sp;s++)for(let u=0;s+u<=r.sp;u++){const z=[s,u,r.sp-s-u];if((r.pts==null||3*s+u===r.pts)&&z.filter((q,i)=>q===k[i]).length>=(r.pts==null?2:1)&&z.every((q,i)=>k[i]==null||k[i]>r.sp||q===k[i]))ok.push(z)}
   if(ok.length===1){[r.s,r.u,r.n]=ok[0];if(r.pts==null)r.pts=3*r.s+r.u}}}}
// Wappen: letzte zusammenhängende Fläche links vom Namen
function scCrest(d,W,H,r,left,pitch){const y0=Math.max(0,Math.round(r.y-pitch*.45)),y1=Math.min(H-1,Math.round(r.y+pitch*.45)),xr=Math.round(left-3),xl=Math.max(0,Math.round(left-pitch*2.4)),m={};
 for(let y=y0;y<=y1;y++)for(let x=Math.max(xl,xr-6);x<=xr;x++){const p=(y*W+x)*4,k=[d[p]>>3,d[p+1]>>3,d[p+2]>>3].join(),b=m[k]||(m[k]=[0,0,0,0]);b[0]++;for(let c=0;c<3;c++)b[c+1]+=d[p+c]}
 const t=Object.values(m).sort((a,b)=>b[0]-a[0])[0];if(!t)return null;const bg=[1,2,3].map(c=>t[c]/t[0]),ink=(x,y)=>{const p=(y*W+x)*4;return Math.abs(d[p]-bg[0])+Math.abs(d[p+1]-bg[1])+Math.abs(d[p+2]-bg[2])>42};
 const col=x=>{let n=0;for(let y=y0;y<=y1;y++)if(ink(x,y))n++;return n>=2};let x=xr;while(x>xl&&!col(x))x--;if(xr-x>pitch*.8)return null;const b=x,gap=Math.max(3,Math.round(pitch*.045));let a=x,miss=0;while(x>xl&&miss<gap){x--;if(col(x)){a=x;miss=0}else miss++}
 const w=b-a+1;if(w<pitch*.22||w>pitch*1.25)return null;const line=y=>{let n=0;for(let i=a;i<=b;i++)if(ink(i,y))n++;return n};let c=y0,e=y1;while(c<e&&!line(c))c++;while(e>c&&!line(e))e--;const h=e-c+1;if(h<pitch*.22||w/h>1.7||h/w>2.2)return null;
 return{x:Math.max(0,a-1),y:Math.max(0,c-1),w:w+2,h:h+2}}
// Vereinsfarben aus einem kleinen Wappen. Verwaschene Übergänge zählen nicht mit: nur Schwarz, Weiß und kräftige Töne
function scColors(d,soft){const B={};let n=0;const add=(k,p,w)=>{const b=B[k]||(B[k]={k,n:0,l:[]});b.n+=w;b.l.push(p)};
 for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;const p=[d[i],d[i+1],d[i+2]],M=Math.max(...p),m=Math.min(...p),s=M-m;n++;if(m>205)add('w',p,1);else if(M<62)add('b',p,1);else if(s>(soft?22:70)||s>M*.55){const[r,g,b]=p,h=(M===r?((g-b)/s+6)%6:M===g?(b-r)/s+2:(r-g)/s+4)*60;add('h'+Math.round(h/36)%10,p,1)}}
 if(!n)return[];const hue=Object.values(B).filter(b=>b.k[0]==='h').sort((a,b)=>b.n-a.n),big=[];
 // Nachbartöne (Rot und Orangerot) gehören zusammen, wenn einer davon klein ist
 for(const b of hue){const h=+b.k.slice(1),q=big.find(z=>{const e=Math.abs(+z.k.slice(1)-h);return Math.min(e,10-e)===1&&b.n<z.n*.45});if(q)q.n+=b.n;else big.push({...b})}
 const mid=b=>{const sat=p=>Math.max(...p)-Math.min(...p),l=[...b.l].sort((x,y)=>sat(y)-sat(x)).slice(0,Math.max(1,Math.ceil(b.l.length*.5)));return hex([0,1,2].map(c=>{const v=l.map(p=>p[c]).sort((x,y)=>x-y);return v[v.length>>1]}))};
 const W_=(B.w||{n:0}).n/n,K=(B.b||{n:0}).n/n,c=big.filter(b=>b.n/n>(soft?.03:.07)).slice(0,3).map(b=>({c:mid(b),n:b.n/n}));if(K>.1)c.push({c:'#111111',n:K});c.sort((a,b)=>b.n-a.n);
 if(c.length>1&&c[0].c==='#111111'&&c[1].n>.12)c.push(c.shift());if(!big.length&&!soft&&K<.1)return scColors(d,1);const o=[];for(const x of c)if(!o.some(y=>[1,3,5].reduce((s,i)=>s+Math.abs(parseInt(x.c.slice(i,i+2),16)-parseInt(y.slice(i,i+2),16)),0)<90))o.push(x.c);if(!o.length)return[];if(W_>.08||o.length<2)o.splice(Math.min(1,o.length),0,'#ffffff');
 if(o.length>1&&o[1]==='#ffffff'&&c.length>1&&c[1].n>W_*.8)[o[1],o[2]]=[o[2],o[1]];return[...new Set(o)].slice(0,3)}
// Alle Wappen einer Tabelle: wo eins nicht zu greifen ist (schwarz auf dunkel), gilt die Stelle der anderen
function scCrests(d,W,H,o){const l=o.rows.map(r=>scCrest(d,W,H,r,o.left,o.pitch)),f=l.map((b,i)=>b&&{x:b.x+b.w/2,y:b.y+b.h/2-o.rows[i].y,w:b.w,h:b.h}).filter(Boolean);if(f.length<3||f.length<l.length*.5)return l;
 const m=k=>scMed(f.map(b=>b[k])),x=m('x'),y=m('y'),w=m('w'),h=m('h');return l.map((b,i)=>{if(b&&Math.abs(b.x+b.w/2-x)<w*.3)return b;const q={x:Math.max(0,Math.round(x-w/2)),y:Math.round(o.rows[i].y+y-h/2),w:Math.round(w),h:Math.round(h)};if(q.y<0||q.y+q.h>H)return null;
  let a=0,s=0,n=0;for(let v=q.y;v<q.y+q.h;v+=2)for(let u=q.x;u<q.x+q.w;u+=2){const p=(v*W+u)*4,g=d[p]+d[p+1]+d[p+2];a+=g;s+=g*g;n++}return s/n-(a/n)*(a/n)>150?q:null})}
// Spielplan (Karten wie bei FUSSBALL.DE: links oben der Gastgeber, darunter der Gast, rechts Datum und Uhrzeit, darüber der Wettbewerb)
const scMonths=['januar','februar','märz','april','mai','juni','juli','august','september','oktober','november','dezember'];
function scPlan(words,W,now){
 const w=words.filter(q=>(q.c>20||/^\p{Lu}{2,4}$/u.test(q.t))&&q.t).map(q=>({...q,yc:(q.y0+q.y1)/2})),days=[];
 for(const q of w){const m=/(?:^|\D)(\d{1,2})[.,](\d{1,2})(?:[.,](\d{2}|\d{4}))?[.,]?$/.exec(q.t);if(!m||q.x0<W*.55)continue;const day=+m[1],mon=+m[2];if(day<1||day>31||mon<1||mon>12||days.some(d=>Math.abs(d.yc-q.yc)<(q.y1-q.y0)))continue;days.push({day,mon,year:m[3]?+(m[3].length===2?'20'+m[3]:m[3]):0,yc:q.yc,x0:q.x0,x1:q.x1,h:q.y1-q.y0})}
 days.sort((a,b)=>a.yc-b.yc);
 for(const d of days){const t=w.filter(q=>/^\d{1,2}[:.]\d{2}(uhr)?$/i.test(q.t)&&q.yc>d.yc+d.h*.6&&q.yc<d.yc+d.h*3&&q.x1>d.x0-W*.02&&q.x0<d.x1+W*.02).sort((a,b)=>a.yc-b.yc)[0];if(t){const[h,m]=t.t.replace(/uhr/i,'').split(/[:.]/).map(Number);if(h<24&&m<60){d.time=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');d.u=t.yc-d.yc}}}
 const u=scMed(days.map(d=>d.u).filter(Boolean))||W*.033,x0=Math.min(...days.map(d=>d.x0)),heads=[];
 for(const q of w){const m=scMonths.indexOf(q.t.toLowerCase())+1,y=m&&w.find(z=>/^20\d\d$/.test(z.t)&&Math.abs(z.yc-q.yc)<q.y1-q.y0&&z.x0>q.x0);if(y)heads.push({m,y:+y.t,yc:q.yc})}
 const cards=days.map(d=>{const mid=d.yc+u/2,l=w.filter(q=>Math.abs(q.yc-mid)<u*1.7&&q.x1<x0-W*.01&&!(q.x0>W*.55&&/^(mo|di|mi|do|fr|sa|so)\b[.,]*$/i.test(q.t)));return{d,mid,top:l.filter(q=>q.yc<mid),bot:l.filter(q=>q.yc>=mid)}});
 // Alle Namen beginnen an derselben Kante: was links davon steht, ist das Wappen
 const starts=cards.flatMap(c=>[c.top,c.bot]).map(l=>(l.filter(q=>/\p{L}{2}/u.test(q.t)&&q.x0>W*.07).sort((a,b)=>a.x0-b.x0)[0]||{}).x0).filter(v=>v!=null),left=(scMode(starts,W*.012)||{}).v;
 const name=l=>scName(l.filter(q=>q.x1>left+W*.02).map(q=>q.x0<left?{...q,x0:left}:q).sort((a,b)=>a.x0-b.x0)).replace(/^v(?=f[BLR]\b)/i,'V'),games=[];let cut=0;
 for(const c of cards){const a=left!=null?name(c.top):'',b=left!=null?name(c.bot):'',d=c.d;if(!/\p{L}{2}/u.test(a)||!/\p{L}{2}/u.test(b)){cut++;continue}
  let year=d.year||([...heads].reverse().find(h=>h.yc<d.yc&&h.m===d.mon)||heads.find(h=>h.m===d.mon)||{}).y;if(!year){const n=now||new Date();year=n.getFullYear();if(new Date(year,d.mon-1,d.day)<n-120*864e5)year++}
  const comp=scName(w.filter(q=>q.yc>c.mid-u*3.4&&q.yc<c.mid-u*1.8&&q.x1<x0-W*.01).sort((p,q)=>p.x0-q.x0)),y=l=>scMed(l.map(q=>q.yc));
  games.push({a,b,ya:y(c.top),yb:y(c.bot),date:[year,d.mon,d.day].map(v=>String(v).padStart(2,'0')).join('-'),time:d.time||'',comp:/\p{L}{3}/u.test(comp)?comp.slice(0,30):''})}
 return{games,cut,left,edge:left-u*.25,pitch:u*2}}
// Ergebnisse eines Spieltags: je Karte zwei Vereine untereinander (oben Heim), rechts der Endstand oder „Abse.“
function scResults(words,W){
 const w=words.filter(q=>(q.c>15||/^\p{Lu}{2,4}$/u.test(q.t))&&q.t).map(q=>({...q,yc:(q.y0+q.y1)/2})).sort((a,b)=>a.yc-b.yc),L=[];
 for(const q of w){const r=L[L.length-1];if(r&&Math.abs(q.yc-r.yc)<W*.018){r.w.push(q);r.yc=scMed(r.w.map(z=>z.yc))}else L.push({yc:q.yc,w:[q]})}
 for(const r of L)r.w.sort((a,b)=>a.x0-b.x0);
 let md=0,title='',end=null,headY=0;
 for(const r of L){const t=r.w.map(q=>q.t).join(' '),m=/(\d{1,2})\s*[.,]?\s*spieltag/i.exec(t),d=/\d{1,2}\.\d{1,2}\.?\s*[-–—]\s*(\d{1,2})[.,](\d{1,2})/.exec(t);if(m&&!md){md=+m[1];headY=r.yc}if(d&&!end)end={day:+d[1],mon:+d[2]};
  if(!title&&/liga|klasse|staffel/i.test(t))title=scName(r.w.filter(q=>/^[\p{L}\d][\p{L}\d.\-]+$/u.test(q.t)&&!/^(herren|frauen|damen)$/i.test(q.t))).toLowerCase().replace(/(^|[\s-])\p{L}/gu,c=>c.toUpperCase()).slice(0,30)}
 const starts=L.map(r=>(r.w.find(q=>/\p{L}{2}/u.test(q.t)&&q.x0>W*.06&&q.x0<W*.3)||{}).x0).filter(v=>v!=null),left=(scMode(starts,W*.012)||{}).v,none={rows:[],md,title,end,cut:0};if(left==null)return none;
 const N=L.filter(r=>r.yc>headY).map(r=>{const l=r.w.filter(q=>q.x1>left+W*.02&&q.x1<W*.68).map(q=>q.x0<left?{...q,x0:left}:q);return{yc:r.yc,l,name:l.length&&l[0].x0<left+W*.02?scName(l).replace(/^v(?=f[BLR]\b)/i,'V'):''}}).filter(r=>/\p{L}{2}/u.test(r.name));
 const rows=[];let cut=0;
 for(let i=0;i<N.length;i++){const a=N[i],b=N[i+1];if(!b||b.yc-a.yc>W*.085){cut++;continue}i++;const mid=(a.yc+b.yc)/2,re=w.filter(q=>q.x0>W*.62&&Math.abs(q.yc-mid)<W*.055).sort((p,q)=>p.x0-q.x0),t=re.map(q=>q.t).join(''),
  dated=re.some(q=>/\d{1,2}\.\d{1,2}\./.test(q.t)),m=!dated&&/(?:^|\D)(\d{1,2})[:;](\d{1,2})(?!\d)/.exec(t.replace(/[Oo]/g,'0'));
  rows.push({a:a.name,b:b.name,ya:a.yc,yb:b.yc,x:m?+m[1]:null,y:m?+m[2]:null,note:m?'':/abs|abg/i.test(t)?'abgesagt':/verl/i.test(t)?'verlegt':/aus[gf]/i.test(t)?'ausgefallen':''})}
 return{rows,md,title,end,cut,left,edge:left-W*.008,pitch:W*.055}}
// Aufstellung: je Zeile ein Spieler (Foto, Name, rechts die Nummer), darüber „Startaufstellung“ und „Ersatzbank“
function scLineup(words,W){
 const w=words.filter(q=>q.t).map(q=>({...q,yc:(q.y0+q.y1)/2})).sort((a,b)=>a.yc-b.yc),good=w.filter(q=>q.c>20||/^\p{Lu}\p{L}+$/u.test(q.t)),L=[];
 for(const q of good){const r=L[L.length-1];if(r&&Math.abs(q.yc-r.yc)<W*.025){r.w.push(q);r.yc=scMed(r.w.map(z=>z.yc))}else L.push({yc:q.yc,w:[q]})}
 for(const r of L)r.w.sort((a,b)=>a.x0-b.x0);
  const tm=scSquadTM(w,W);if(tm)return tm;
 const txt=r=>r.w.map(q=>q.t).join(' '),start=L.find(r=>/startaufstellung|startelf/i.test(txt(r))),bench=L.find(r=>/ersatzbank|auswechselspieler|ersatzspieler/i.test(txt(r))),coach=L.find(r=>/^(trainer|betreuer|cheftrainer)/i.test(txt(r))),
  from=start?start.yc:bench?0:-1,first=r=>r.w.find(q=>q.x0>W*.11&&q.x0<W*.3&&/\p{L}{2}/u.test(q.t)),
  body=L.filter(r=>r.yc>from&&r!==bench&&r!==start&&(!coach||r.yc<coach.yc)),left=(scMode(body.map(r=>(first(r)||{}).x0).filter(v=>v!=null),W*.015)||{}).v;
 if(left==null)return{rows:[],start:!!start};
 const lines=[];
 for(const r of body){const f=first(r);if(!f||Math.abs(f.x0-left)>W*.02)continue;const parts=[];for(const q of r.w.filter(q=>q.x0>=left-W*.015&&q.x1<W*.64&&/\p{L}/u.test(q.t)).sort((a,b)=>a.yc-b.yc)){const z=parts[parts.length-1];if(z&&q.yc-z[0].yc<W*.02)z.push(q);else parts.push([q])}
  const name=scName(parts.flatMap(z=>z.sort((a,b)=>a.x0-b.x0)));if(name.replace(/[^\p{L}]/gu,'').length<3||/^(jetzt|die heimat|anzeige)/i.test(name))continue;
  const p=lines[lines.length-1];if(p&&r.yc-p.last<W*.062&&(!bench||(p.y>bench.yc)===(r.yc>bench.yc))){p.name=(p.name+' '+name).slice(0,60);p.y=(p.y+r.yc)/2;p.last=r.yc}else lines.push({name,y:r.yc,last:r.yc})}
 // Stehen neben der letzten Spalte noch weitere Zahlen, ist es eine Statistik und keine Rückennummer
 const num=(a,b,y)=>w.filter(q=>q.x0>W*a&&q.x0<W*b&&Math.abs(q.yc-y)<W*.035&&/^\d/.test(q.t)).sort((p,q)=>p.x0-q.x0)[0],stats=!start&&lines.filter(l=>num(.55,.83,l.y)).length>lines.length*.5;
 const rows=lines.map(l=>{const n=!stats&&num(.85,1,l.y);return{name:l.name,no:n?/^\d{1,2}/.exec(n.t)[0]:'',bench:!!bench&&l.y>bench.yc,y:l.y,ny:n?n.yc:l.y}});
 // Die Überschriften der beiden Mannschaften, um zu merken, wessen Aufstellung offen ist
 const head=start&&L.filter(r=>r.yc<start.yc).pop();
 return{rows,start:!!start,left,head:head?head.w:[]}}
// Transfermarkt: links die Nummer im Kreis, daneben der Name und darunter die Position
const scPos=/^(torwart|abwehr|mittelfeld|sturm|st(ü|u)rmer|innenverteidiger|(linker|rechter) verteidiger|(defensives|zentrales|offensives|linkes|rechtes) mittelfeld|(links|rechts)au(ß|ss|b)en|mittelst(ü|u)rmer|h(ä|a)ngende spitze)$/i;
function scSquadTM(w,W){
 // Nur die Namensspalte zu Zeilen fassen: Alter und Marktwert stehen auf halber Höhe und würden Name und Position verbinden
 const L=[];for(const q of w.filter(q=>q.c>40&&q.x0>W*.17&&q.x1<W*.56&&/\p{L}{2}/u.test(q.t))){const r=L[L.length-1];if(r&&Math.abs(q.yc-r.yc)<W*.016){r.w.push(q);r.yc=scMed(r.w.map(z=>z.yc))}else L.push({yc:q.yc,w:[q]})}
 const line=r=>[...r.w].sort((a,b)=>a.x0-b.x0),pos=L.filter(r=>scPos.test(line(r).map(q=>q.t).join(' ')));if(pos.length<3)return null;
 const left=scMed(pos.map(r=>line(r)[0].x0)),rows=[];
 for(const p of pos){const n=[...L].reverse().find(r=>r.yc<p.yc-W*.02&&r.yc>p.yc-W*.115&&line(r).length&&Math.abs(line(r)[0].x0-left)<W*.02);if(!n)continue;const name=scName(line(n)).replace(/(\s+\p{Lu}{1,2})+$/u,'');if(scPos.test(name)||name.replace(/[^\p{L}]/gu,'').length<3)continue;
  rows.push({name,no:'',bench:false,y:(n.yc+p.yc)/2,ny:(n.yc+p.yc)/2})}
 return rows.length?{rows,start:false,tm:true,left,head:[]}:null}
// Weiße Nummern im dunklen Kreis liest der erste Durchgang nicht: jeden Kreis ausschneiden, umdrehen und einzeln lesen
async function scCircles(c,rows,left){const W=c.width,s=Math.round(W*.031),x=left-W*.166-s/2,wk=await scWorker(),o=document.createElement('canvas'),k=Math.max(2,Math.round(140/s));o.width=s*k+80;o.height=s*k+80;const g=o.getContext('2d',{willReadFrequently:true});
 await wk.setParameters({tessedit_pageseg_mode:'7',tessedit_char_whitelist:'0123456789'});
 try{for(const r of rows){g.fillStyle='#fff';g.fillRect(0,0,o.width,o.height);g.drawImage(c,x,r.y-s/2,s,s,40,40,s*k,s*k);const I=g.getImageData(40,40,s*k,s*k),d=I.data;for(let i=0;i<d.length;i+=4)d[i]=d[i+1]=d[i+2]=d[i]*.3+d[i+1]*.59+d[i+2]*.11>140?0:255;g.putImageData(I,40,40);
   const t=(await wk.recognize(o)).data.text.replace(/\D/g,'');r.no=t.length&&t.length<3?t:''}}
 finally{await wk.setParameters({tessedit_char_whitelist:''});o.width=0}}
