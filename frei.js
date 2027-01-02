// Frei gestalten: jedes Teil einer Grafik läuft durch mov(). So kann es verschoben, gedreht, vergrößert, gefärbt oder ausgeblendet werden.
// MV: Änderungen je Teil {x,y,s,r,h,c}. REC: Liste, in die beim Zeichnen die Lage jedes Teils geschrieben wird. Ohne beides zeichnet mov() einfach.
let MV=null,REC=null,CUR=null,EC='',DRY=0,RB,dryCv;
const mvPt=(T,x,y)=>[T.a*x+T.c*y+T.e,T.b*x+T.d*y+T.f];
function mark(x,y,w,h){if(!CUR||CUR.g!==g)return;const T=CUR.inv.multiply(g.getTransform()),b=CUR.b;for(const[X,Y]of[[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){const[p,q]=mvPt(T,X,Y);b[0]=Math.min(b[0],p);b[1]=Math.min(b[1],q);b[2]=Math.max(b[2],p);b[3]=Math.max(b[3],q)}}
const mvEl=()=>({g,inv:g.getTransform().inverse(),b:[1e9,1e9,-1e9,-1e9]});
// Nur messen: auf eine winzige Fläche zeichnen, damit die Mitte des Teils bekannt ist
function mvDry(fn){if(!dryCv){dryCv=document.createElement('canvas');dryCv.width=dryCv.height=1}const G=g,c=CUR,p=P;g=dryCv.getContext('2d');g.setTransform(1,0,0,1,0,0);DRY++;const e=CUR=mvEl();g.save();const ret=fn();g.restore();DRY--;g=G;CUR=c;P=p;return{b:e.b,ret}}
function mov(id,fn,o={}){if(!id||!MV&&!REC&&!o.m||DRY||CUR&&CUR.id===id)return fn();const m=o.m||MV&&MV[id],T0=g.getTransform(),up_=CUR,ec=EC;let c=null;
 if(m&&(m.h||m.r||m.s&&m.s!==1)){const d=mvDry(fn);c=d.b;if(m.h){if(REC)REC.push({id,h:1});return d.ret}}
 g.save();if(m&&m.a!=null)g.globalAlpha*=m.a;if(m){const x=m.x||0,y=m.y||0;if(c&&c[0]<=c[2]){const X=(c[0]+c[2])/2,Y=(c[1]+c[3])/2;g.translate(X+x,Y+y);g.rotate((m.r||0)*Math.PI/180);g.scale(m.s||1,m.s||1);g.translate(-X,-Y)}else g.translate(x,y)}
 CUR=mvEl();CUR.id=id;if(o.t)EC=m&&m.c||'';const me=CUR,T1=g.getTransform(),ix=REC?REC.push({id})-1:-1,r=fn();CUR=up_;EC=ec;g.restore();const b=me.b;
 if(ix>=0){if(b[0]>b[2])REC.splice(ix,1);else{const T=RB.multiply(T1);REC[ix]={id,n:me.s,t:!!o.t,T0:RB.multiply(T0),q:[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]].map(p=>mvPt(T,...p))}}}return r}
// Eigene Texte und Bilder, liegen über allem. x und y zählen von der Bildmitte
function drawExtra(){const col=D.style==='panel'&&!D.tsty&&!D.subs?light1(P.glow,mix(P.glow,'#ffffff',.91)):P.fg;for(const e of D.ex||[]){const lim=H/2-20,m={...e,y:Math.max(-lim,Math.min(lim,e.y||0)),x:Math.max(-W/2+20,Math.min(W/2-20,e.x||0))};
 mov('x'+e.id,()=>{if(e.k==='b'){const i=e.im;if(!i)return;const r=Math.min(420/i.width,420/i.height),w=i.width*r,h=i.height*r;g.drawImage(i,W/2-w/2,H/2-h/2,w,h);mark(W/2-w/2,H/2-h/2,w,h);return}
  const cap=56,l=wrap(e.t||'…',cap,W*.86,ST.h,4),st=cap*1.5;g.shadowColor=lum(EC||col)>.35?'rgba(0,0,0,.55)':'rgba(255,255,255,.7)';g.shadowBlur=14;l.forEach((t,i)=>txt(t,W/2,H/2-(l.length*st-cap*.5)/2+i*st,cap,W*.9,{nh:1,f:ST.h,col,al:'center'}))},{m,t:e.k!=='b'})}}
