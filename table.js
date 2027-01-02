// Tabelle und Ergebnisse vom Wochenende: vier eigene Designs, dazu die Leiste mit den Sponsoren.
const TSTY={
 tafel:{n:'Anzeigetafel',h:['400','Anton'],t:['600','Barlow Condensed']},
 karten:{n:'Karten',h:['900','Inter'],t:['600','Barlow Condensed']},
 streifen:{n:'Streifen',h:['italic 800','Barlow Condensed'],t:['600','Barlow Condensed']},
 plakat:{n:'Plakat',h:['400','Anton'],t:['600','Barlow Condensed']}};
const stOf=s=>STYLES[s]||TSTY[s];
const ZONE=['#12994f','#d42a37'];
const onBg=(b,f)=>{const o=P;P={...P,bg:b};f();P=o};
const signed=n=>n>0?'+'+n:n<0?'−'+-n:'0';
// Spalten von rechts nach links; schmale Flächen bekommen nur Spiele, Differenz, Punkte
function tCols(w){return w>=860&&!(D.rows||[]).some(r=>r.r)?[['Pkt',r=>r.p,1.25],['Diff',r=>signed(r.t-r.g),1.3],['N',r=>r.n,.85],['U',r=>r.u,.85],['S',r=>r.s,.85],['Sp',r=>r.sp,1]]:[['Pkt',r=>r.p,1.2],['Diff',r=>signed(r.t-r.g),1.25],['Sp',r=>r.sp,1]]}
const tCap=h=>Math.min(40,h<62?h*.52:h*.42),tCw=(w,cap)=>Math.min(cap*2.5,w*.092);
// Alle Namen einer Liste gleich groß, nur sehr lange dürfen darunter liegen
const evenCap=(names,cap,max)=>Math.max(cap*.7,Math.min(...names.map(n=>fit(n,cap,max,BC))));
function tHead(x,y,w,cap,cw,col){let r=x+w;for(const[l,,k]of tCols(w)){r-=cw*k;txt(tr(l),r+cw*k/2,y,cap,cw*k-6,{f:BM,col,al:'center'})}}
function tRow(q,x,y,w,h,{tc,pc=tc,back}){const cap=tCap(h),cw=tCw(w,cap),Y=y+(h-cap)/2,cs=Math.min(h*.72,cap*2),p=Math.min(22,h*.3);
 if(q.z)box(x+5,y+h*.2,7,h*.6,3,ZONE[q.z-1]);
 txt(q.i,x+p+cap*.75,Y,cap*.92,cap*1.7,{f:BC,col:tc,al:'center'});const cx=x+p+cap*1.8;onBg(back,()=>crest(q.team,cx+cs/2,y+h/2,cs));
 let r=x+w;for(const[l,f,k]of tCols(w)){r-=cw*k;const big=l==='Pkt';txt(f(q),r+cw*k/2,big?Y-cap*.06:Y,big?cap*1.12:cap*.9,cw*k-6,{f:big?BC:BM,col:big?pc:tc,al:'center'})}
 const nx=cx+cs+cap*.5;const e=evenCap(D.rows.map(q=>q.team.n),cap,r-nx-10);txt(q.team.n,nx,y+(h-e)/2,e,r-nx-10,{f:BC,col:tc})}
function rRow(q,x,y,w,h,{tc,back,sb,sc,skew=0}){if(D.tore)return sRow(q,x,y,w,h,{tc,back,sc:sb&&con(sb,back)>=3?sb:tc});const cap=Math.min(38,h*.32),cs=Math.min(h*.7,92),bw=Math.min(170,w*.2),bh=Math.min(h*.66,84),c=x+w/2,p=skew?34:18;
 if(sb){const a=skew/2;poly([[c-bw/2+a,y+(h-bh)/2],[c+bw/2+a,y+(h-bh)/2],[c+bw/2-a,y+(h+bh)/2],[c-bw/2-a,y+(h+bh)/2]],sb)}
 txt(q.x==null?'–:–':q.x+':'+q.y,c,y+(h-bh*.56)/2,bh*.56,bw-20,{nh:1,f:ST.h,col:sc,al:'center'});
 onBg(back,()=>{crest(q.a,x+p+cs/2,y+h/2,cs);crest(q.b,x+w-p-cs/2,y+h/2,cs)});const nw=w/2-bw/2-p-cs-34,all=D.res.flatMap(q=>[q.a.n,q.b.n]),L=n=>fit(n,cap,nw,BC)<cap*.8?half(n):[n],e=evenCap(all.flatMap(L),Math.min(cap,h*.27),nw);
 [[q.a.n,x+p+cs+16,'left'],[q.b.n,x+w-p-cs-16,'right']].forEach(([n,X,al])=>{const l=L(n),g_=e*.38,t=l.length*e+(l.length-1)*g_;l.forEach((v,i)=>txt(v,X,y+(h-t)/2+i*(e+g_),e,nw,{f:BC,col:tc,al}))})}
// Lange Namen möglichst gleichmäßig auf zwei Zeilen
function half(n){const w=n.split(' ');if(w.length<2)return[n];let b=1,m=1e9;for(let i=1;i<w.length;i++){const q=Math.max(w.slice(0,i).join(' ').length,w.slice(i).join(' ').length);if(q<m){m=q;b=i}}return[w.slice(0,b).join(' '),w.slice(b).join(' ')]}
function drawTable(){
 const tt=f=>mov('titel',f,{t:1}),zl=f=>mov('zeile',f,{t:1}),wp=f=>mov('verein',f),tb=f=>mov('tabelle',f);
 const s=D.tsty,story=D.fmt==='story',sq=D.fmt==='quad',tab=!!D.rows,L=D.rows||D.tore||D.res,n=Math.max(1,L.length),M=60;
 const top=story?150:sq?46:60,bot=H-(story?150:sq?40:56),head=D.head,k=story?1.15:sq?.8:1;
 const area=(y0,y1,max,gap)=>{const h=Math.min(max,(y1-y0+gap)/n),used=h*n-gap;return{h,y:y0+(tab?0:Math.max(0,(y1-y0-used)*.4))}};
 const max=tab?(story?132:108):(story?190:160);
 if(s==='plakat'){
  const c=posterCols();P={...P,bg:c.base,fg:c.tc};posterBg(c);const wh=posterWord(head,M-14,top,bot,sq?130:170,c),x=M+wh+26,w=W-x-40;
  const cs=92*k;wp(()=>crest(D.club,W-40-cs/2,top+cs/2,cs));zl(()=>{txt(D.lname||D.club.n,x+10,top+cs*.1,34*k,w-cs-30,{f:BC,col:c.tc});if(D.sub)txt(D.sub,x+10,top+cs*.6,26*k,w-cs-30,{f:BM,col:c.tc})});
  tb(()=>{let y0=top+cs+24*k;const hc=20*k;if(tab){const a=area(y0+hc+14,bot,max,8);tHead(x,y0,w,hc,tCw(w,tCap(a.h-8)),alpha(c.tc,.75));y0+=hc+14}
  const a=area(y0,bot,max,8);L.forEach((q,i)=>{const y=a.y+i*a.h,h=a.h-8,b=mix(c.base,q.own?c.word:c.tc,q.own?1:.1),on=q.own?best(b,['#ffffff',c.base],2.9):c.tc;box(x,y,w,h,6,q.own?b:alpha(c.tc,.1));tab?tRow(q,x,y,w,h,{tc:on,back:b}):rRow(q,x,y,w,h,{tc:on,back:b,sc:on})})});return}
 if(s==='karten'){
  const hb=(sq?150:story?330:236),dark=lum(P.bg)<.3,page=dark?mix(P.bg,'#000000',.35):mix(P.bg,lum(P.bg)>.8?P.glow:'#ffffff',lum(P.bg)>.8?.07:.3),card=dark?mix(P.bg,'#ffffff',.1):'#ffffff',tc=best(card,[P.fg,'#101216'],5),hd=dark||lum(P.bg)<.8?P.bg:best(P.bg,[P.ac,P.glow],2.5),ho=best(hd,[P.fg,'#ffffff'],4);
  g.fillStyle=page;g.fillRect(0,0,W,H);const hy=(story?110:0)+hb;g.save();g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,hy);g.quadraticCurveTo(W/2,hy+90*k,0,hy);g.closePath();g.fillStyle=hd;g.fill();g.clip();if(D.bg){onBg(hd,()=>bgIn(0,0,W,hy+90,.45))}g.restore();
  const cs=(sq?92:124),cy=(story?150:sq?28:50);wp(()=>crest(D.club,M+cs/2,cy+cs/2+(sq?0:8),cs));const tx=M+cs+30,tw=W-tx-M,hc=fit(up(head),(sq?64:88),tw,ST.h);
  zl(()=>txt([D.lname,D.sub].filter(Boolean).join('  |  '),tx,cy+2,(sq?24:28),tw,{f:BM,col:ho}));tt(()=>txt(headUp(head,true),tx,cy+(sq?38:48),hc,tw,{f:ST.h,col:ho}));
  tb(()=>{let y0=hy+(sq?-8:14);const m=44,w=W-2*m;if(tab){y0+=sq?34:58;const a=area(y0+30,bot,max,10);tHead(m,y0-4,w,sq?17:21,tCw(w,tCap(a.h-10)),mix(best(page,[P.fg],3),page,.25));y0+=sq?22:30}else y0+=sq?30:60;
  const a=area(y0,bot,max,10),oc=best(card,[P.ac,P.glow,P.bg],1.6),oo=best(oc,[card,'#ffffff'],4);
  L.forEach((q,i)=>{const y=a.y+i*a.h,h=a.h-10,b=q.own?oc:card;g.save();g.shadowColor='rgba(0,0,0,.14)';g.shadowBlur=14;g.shadowOffsetY=4;box(m,y,w,h,Math.min(22,h*.32),b);g.restore();const t=q.own?oo:tc;tab?tRow(q,m,y,w,h,{tc:t,back:b}):rRow(q,m,y,w,h,{tc:t,back:b,sc:t,sb:mix(b,t,.1)})})});return}
 if(s==='streifen'){
  const base=P.bg;g.fillStyle=base;g.fillRect(0,0,W,H);bgIn(0,0,W,H,.62);
  poly([[W*.7,0],[W,0],[W,H*.17],[W*.44,H*.42]].map(p=>p),alpha(P.glow,D.bg?.25:.16));for(const[a,b]of[[.0,.05],[.07,.085]])poly([[W*(.62+a),0],[W*(.62+b),0],[W*(.2+b),H*.5],[W*(.2+a),H*.5]],alpha(P.ac,.3));
  const hc=fit(headUp(head,true),(sq?100:story?170:140),W-2*M-150,ST.h),cs=(sq?96:128);zl(()=>txt([D.lname,D.sub].filter(Boolean).join('  |  '),M,top,28*k,W-2*M-cs-20,{f:BC,col:P.fg}));tt(()=>txt(headUp(head,true),M,top+46*k,hc,W-2*M-150,{f:ST.h,col:con(P.ac,base)>=5?P.ac:P.fg}));wp(()=>crest(D.club,W-M-cs/2,top+cs/2,cs));
  tb(()=>{let y0=top+46*k+hc+44*k;const m=46,w=W-2*m;if(tab){const a=area(y0+34*k,bot,max,8);tHead(m+22,y0,w-44,20*k,tCw(w-44,tCap(a.h-8)),P.fg);y0+=34*k}
  const a=area(y0,bot,max,8),alt=[mix(base,P.fg,.1),mix(base,P.fg,.17)];
  L.forEach((q,i)=>{const y=a.y+i*a.h,h=a.h-8,sk=h*.3,b=q.own?P.ac:alt[i%2],t=q.own?P.on:P.fg,x=q.own?m-20:m,ww=q.own?w+40:w;poly([[x+sk,y],[x+ww,y],[x+ww-sk,y+h],[x,y+h]],b);tab?tRow(q,m+22,y,w-44,h,{tc:t,back:b}):rRow(q,m,y,w,h,{tc:t,back:b,sb:q.own?P.on:P.ac,sc:q.own?P.ac:P.on,skew:h*.2})})});return}
 // Anzeigetafel
 const base=P.bg;g.fillStyle=base;g.fillRect(0,0,W,H);bgIn(0,0,W,H,.35);if(D.bg)grad(0,H*.1,0,H*.45,0,0,W,H,base,[[0,.25],[1,.72]]);
 const cs=(sq?104:140)*(story?1.1:1),hh=headUp(head,true),hc=fit(hh,(sq?104:story?190:150),W-2*M-cs-40,ST.h);wp(()=>crest(D.club,W-M-cs/2,top+cs/2,cs));
 tt(()=>txt(hh,M,top,hc,W-2*M-cs-36,{f:ST.h}));zl(()=>txt([D.lname,D.sub].filter(Boolean).join('  |  '),M,top+hc+26*k,30*k,W-2*M-(hc+26*k<cs?cs+20:0),{f:BM}));
 tb(()=>{let y0=top+hc+(26+30+40)*k;if(tab){const a=area(y0+34*k,bot,max,0);tHead(M,y0,W-2*M,20*k,tCw(W-2*M,tCap(a.h)),P.fg);y0+=34*k}
 const a=area(y0,bot,max,0),dk=mix(base,P.fg,.08);g.fillStyle=alpha(P.fg,.35);g.fillRect(M,a.y-2,W-2*M,3);
 L.forEach((q,i)=>{const y=a.y+i*a.h,h=a.h;if(q.own)box(M-26,y+2,W-2*M+52,h-4,10,P.ac);else if(i<n-1&&!L[i+1].own){g.fillStyle=alpha(P.fg,.18);g.fillRect(M,y+h-1,W-2*M,2)}
  const t=q.own?P.on:P.fg,b=q.own?P.ac:base;tab?tRow(q,M,y,W-2*M,h,{tc:t,back:b}):rRow(q,M,y,W-2*M,h,{tc:t,back:b,sb:q.own?P.on:dk,sc:q.own?P.ac:P.fg})})})}

/* Sponsoren: eigene Leiste ganz unten, die Grafik selbst wird um so viel niedriger gezeichnet */
const sponH=d=>d.spons&&d.spons.length?{story:140,post:108,quad:88}[d.fmt]:0;
function drawSpons(d){const h=sponH(d);if(!h)return;const y=FORMATS[d.fmt].h-h,l=d.spons,m=44,gp=36,mh=h*.68;g.fillStyle=d.sponDark?'#14161a':'#ffffff';g.fillRect(0,y,W,h);
 const sz=l.map(i=>{const r=Math.min(mh/i.height,330/i.width);return[i.width*r,i.height*r]}),sum=sz.reduce((a,b)=>a+b[0],0),f=Math.min(1,(W-2*m-gp*(l.length-1))/sum),free=(W-2*m-sum*f)/(l.length+1);let x=m+free;
 if(l.length===1)x=(W-sz[0][0])/2;l.forEach((i,j)=>{const w=sz[j][0]*f,hh=sz[j][1]*f;g.drawImage(i,x,y+(h-hh)/2,w,hh);x+=w+free})}
