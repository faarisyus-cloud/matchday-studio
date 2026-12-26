// Spieler freistellen: läuft neben der Seite, damit sie nicht hängt. Bekommt Bildpunkte, gibt Deckkraft und bereinigte Farben zurück.
importScripts('ort.wasm.min.js');ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=location.href.replace(/[^/]*$/,'');
const N=320,ME=[.485,.456,.406],SD=[.229,.224,.225];
let sess;const load=()=>sess||(sess=ort.InferenceSession.create('u2netp.onnx',{executionProviders:['wasm']}));
// Ausschnitt auf 320 x 320 verkleinern, jeder Zielpunkt ist der Mittelwert seiner Fläche
function small(d,w,r){const o=new Float32Array(3*N*N),sx=r.w/N,sy=r.h/N;let m=1;
 for(let j=0;j<N;j++){const y0=r.y+Math.floor(j*sy),y1=Math.max(y0+1,r.y+Math.floor((j+1)*sy));for(let i=0;i<N;i++){const x0=r.x+Math.floor(i*sx),x1=Math.max(x0+1,r.x+Math.floor((i+1)*sx));let R=0,G=0,B=0,n=0;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const p=(y*w+x)*4;R+=d[p];G+=d[p+1];B+=d[p+2];n++}const k=j*N+i;R/=n;G/=n;B/=n;o[k]=R;o[k+N*N]=G;o[k+2*N*N]=B;if(R>m)m=R;if(G>m)m=G;if(B>m)m=B}}
 for(let c=0;c<3;c++)for(let k=0;k<N*N;k++)o[c*N*N+k]=(o[c*N*N+k]/m-ME[c])/SD[c];return o}
async function net(d,w,r){const s=await load(),t=new ort.Tensor('float32',small(d,w,r),[1,3,N,N]),q=await s.run({[s.inputNames[0]]:t}),y=q[s.outputNames[0]].data;let a=1e9,b=-1e9;for(const v of y){if(v<a)a=v;if(v>b)b=v}
 const m=new Float32Array(N*N),peak=b;for(let i=0;i<m.length;i++)m[i]=(y[i]-a)/(b-a+1e-6);return{m,peak}}
// Zusammenhängende Flächen finden; kleine Reste neben der Person fallen weg
function parts(m,min){const id=new Int32Array(N*N),L=[null];for(let s=0;s<N*N;s++){if(id[s]||m[s]<.4)continue;const k=L.length,st=[s],c={n:0,x0:N,y0:N,x1:0,y1:0};id[s]=k;while(st.length){const i=st.pop(),x=i%N,y=i/N|0;c.n++;if(x<c.x0)c.x0=x;if(x>c.x1)c.x1=x;if(y<c.y0)c.y0=y;if(y>c.y1)c.y1=y;
   if(x&&!id[i-1]&&m[i-1]>=.4){id[i-1]=k;st.push(i-1)}if(x<N-1&&!id[i+1]&&m[i+1]>=.4){id[i+1]=k;st.push(i+1)}if(y&&!id[i-N]&&m[i-N]>=.4){id[i-N]=k;st.push(i-N)}if(y<N-1&&!id[i+N]&&m[i+N]>=.4){id[i+N]=k;st.push(i+N)}}L.push(c)}
 if(L.length<2)return null;const big=Math.max(...L.slice(1).map(c=>c.n)),ok=L.map(c=>c&&c.n>=big*min),keep=L.filter((c,i)=>ok[i]);
 // weiche Ränder behalten: gelöscht wird nur, was näher an einer verworfenen Fläche liegt
 const near=Int32Array.from(id),fr=[];for(let i=0;i<N*N;i++)if(id[i])fr.push(i);for(let h=0;h<fr.length;h++){const i=fr[h],x=i%N,k=near[i];if(x&&!near[i-1]){near[i-1]=k;fr.push(i-1)}if(x<N-1&&!near[i+1]){near[i+1]=k;fr.push(i+1)}if(i>=N&&!near[i-N]){near[i-N]=k;fr.push(i-N)}if(i<N*(N-1)&&!near[i+N]){near[i+N]=k;fr.push(i+N)}}
 for(let i=0;i<N*N;i++)if(!ok[near[i]])m[i]=0;
 return{x0:Math.min(...keep.map(c=>c.x0)),y0:Math.min(...keep.map(c=>c.y0)),x1:Math.max(...keep.map(c=>c.x1))+1,y1:Math.max(...keep.map(c=>c.y1))+1,big}}
function grow(m,r,w,h){const o=new Float32Array(w*h);for(let y=r.y;y<r.y+r.h;y++){const v=Math.min(N-1.001,Math.max(0,(y-r.y+.5)*N/r.h-.5)),j=v|0,f=v-j;for(let x=r.x;x<r.x+r.w;x++){const u=Math.min(N-1.001,Math.max(0,(x-r.x+.5)*N/r.w-.5)),i=u|0,g=u-i,k=j*N+i;o[y*w+x]=(m[k]*(1-g)+m[k+1]*g)*(1-f)+(m[k+N]*(1-g)+m[k+N+1]*g)*f}}return o}
// Mittelwert in einem Quadrat mit Radius r, je Punkt nur wenige Rechenschritte
function blur(a,w,h,r){const t=new Float32Array(w*h),o=new Float32Array(w*h);for(let y=0;y<h;y++){let s=0,n=0;for(let x=0;x<Math.min(r,w);x++){s+=a[y*w+x];n++}for(let x=0;x<w;x++){if(x+r<w){s+=a[y*w+x+r];n++}if(x-r-1>=0){s-=a[y*w+x-r-1];n--}t[y*w+x]=s/n}}
 for(let x=0;x<w;x++){let s=0,n=0;for(let y=0;y<Math.min(r,h);y++){s+=t[y*w+x];n++}for(let y=0;y<h;y++){if(y+r<h){s+=t[(y+r)*w+x];n++}if(y-r-1>=0){s-=t[(y-r-1)*w+x];n--}o[y*w+x]=s/n}}return o}
// Kante an die echten Bildkanten ziehen (guided filter auf der Helligkeit)
function snap(m,d,w,h,r,eps){const n=w*h,I=new Float32Array(n),a=new Float32Array(n),b=new Float32Array(n);for(let i=0;i<n;i++)I[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;
 const mI=blur(I,w,h,r),mp=blur(m,w,h,r);for(let i=0;i<n;i++){a[i]=I[i]*m[i];b[i]=I[i]*I[i]}const Ip=blur(a,w,h,r),II=blur(b,w,h,r);for(let i=0;i<n;i++){a[i]=(Ip[i]-mI[i]*mp[i])/(II[i]-mI[i]*mI[i]+eps);b[i]=mp[i]-a[i]*mI[i]}
 const A=blur(a,w,h,r),B=blur(b,w,h,r);for(let i=0;i<n;i++)a[i]=A[i]*I[i]+B[i];return a}
async function run({d,w,h},step){const full={x:0,y:0,w,h};step(1);let{m}=await net(d,w,full),r=full,b=parts(m,.12);if(!b||b.big<N*N*.004)return null;
 // Zweiter Durchgang nur auf der Person: feinere Kanten
 const px=(b.x1-b.x0)*w/N,py=(b.y1-b.y0)*h/N,e=Math.max(px,py)*.1,x0=Math.max(0,Math.floor(b.x0*w/N-e)),y0=Math.max(0,Math.floor(b.y0*h/N-e)),c={x:x0,y:y0,w:Math.min(w,Math.ceil(b.x1*w/N+e))-x0,h:Math.min(h,Math.ceil(b.y1*h/N+e))-y0};
 if(self.once!==1&&c.w*c.h<w*h*.8){step(2);const q=await net(d,w,c),p=parts(q.m,.12);if(p){const o=grow(m,full,w,h),z=grow(q.m,c,w,h);let s=0,u=0;for(let i=0;i<z.length;i++){if(z[i]>.5&&o[i]>.5)s++;if(z[i]>.5||o[i]>.5)u++}if(s/u>.7){m=q.m;r=c}}}
 step(3);let a=grow(m,r,w,h);const R=Math.max(2,Math.round(Math.max(r.w,r.h)/N*1.6)),g=snap(a,d,w,h,R,2e-4),n=w*h,al=new Uint8ClampedArray(n),W=new Float32Array(n);
 for(let i=0;i<n;i++){let v=a[i]>.97&&g[i]>.8?1:a[i]<.03?0:(g[i]-.18)/.64;v=v<0?0:v>1?1:v;v=v*v*(3-2*v);al[i]=v*255;W[i]=v>.97?1:0}
 // Farbsaum des alten Hintergrunds am Rand durch die Farbe der Person ersetzen
 const col=new Uint8ClampedArray(d),rr=Math.max(3,R*2),bw=blur(W,w,h,rr),t=new Float32Array(n);for(let k=0;k<3;k++){for(let i=0;i<n;i++)t[i]=d[i*4+k]*W[i];const f=blur(t,w,h,rr);for(let i=0;i<n;i++){const v=al[i]/255;if(v>.02&&v<.97&&bw[i]>.02)col[i*4+k]=d[i*4+k]*v*v+f[i]/bw[i]*(1-v*v)}}
 return{al,col}}
onmessage=async e=>{const q=e.data;try{if(q.load){await load();return postMessage({ready:1})}const o=await run(q,s=>postMessage({id:q.id,step:s}));if(!o)return postMessage({id:q.id,none:1});postMessage({id:q.id,al:o.al,col:o.col},[o.al.buffer,o.col.buffer])}catch(x){postMessage({id:q.id,err:String(x&&x.message||x)})}};
