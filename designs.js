// Zeichnet alle Vorlagen auf ein Canvas. Breite immer 1080.
const FORMATS={story:{n:'Story',s:'9:16',h:1920},post:{n:'Beitrag',s:'4:5',h:1350},quad:{n:'Quadrat',s:'1:1',h:1080}};
const STYLES={
 poster:{n:'Poster',neu:1,h:['400','Anton'],t:['600','Barlow Condensed']},
 verlauf:{n:'Verlauf',neu:1,h:['italic 400','DM Serif Display'],t:['600','Barlow Condensed']},
 voll:{n:'Vollbild',neu:1,h:['italic 400','DM Serif Display'],t:['600','Barlow Condensed']},
 schatten:{n:'Schatten',neu:1,h:['italic 400','DM Serif Display'],t:['600','Barlow Condensed']},
 panel:{n:'Panel',neu:1,h:['italic 400','DM Serif Display'],t:['600','Barlow Condensed']},
 diagonal:{n:'Diagonale',neu:1,h:['italic 800','Barlow Condensed'],t:['600','Barlow Condensed']},
 clean:{n:'Clean',h:['900','Inter'],t:['700','Inter']},
 kurve:{n:'Kurve',h:['400','Anton'],t:['600','Barlow Condensed']},
 licht:{n:'Strahler',h:['italic 800','Barlow Condensed'],t:['600','Barlow Condensed'],mid:1},
 schal:{n:'Schal',h:['400','Alfa Slab One'],t:['700','Barlow'],mid:1}};
const FORMS={'4-4-2':0,'4-3-3':0,'4-2-3-1':0,'3-5-2':0,'3-4-3':0,'5-3-2':0,'3-3-2':'9er','2-3-1':'7er'};
const TPL={
 spieltag:{n:'Spieltag',head:'Spieltag',f:['photo','player']},
 aufstellung:{n:'Aufstellung',head:'Startelf',f:['lineup','player']},
 anpfiff:{n:'Anpfiff',head:'Anpfiff',f:['photo','player']},
 tor:{n:'Tor',head:'Tooor!',f:['player','min','assist','score','addgoal']},
 wechsel:{n:'Wechsel',head:'Wechsel',f:['player','player2','min','score']},
 karte:{n:'Karte',head:'Karte',f:['card','player','min','score']},
 halbzeit:{n:'Halbzeit',head:'Halbzeit',f:['score','photo','player']},
 endstand:{n:'Endstand',head:'Endstand',f:['score','photo','player']},
 motm:{n:'Spieler des Spiels',head:'Spieler des Spiels',f:['player','score']},
 neu:{n:'Neuzugang',head:'Willkommen',f:['player','note']},
 geburtstag:{n:'Geburtstag',head:'Alles Gute!',f:['player','note']},
 absage:{n:'Spielabsage',head:'Abgesagt',f:['note']},
 abstimmung:{n:'Fan-Abstimmung',head:'Wer war der Beste?',f:['score']},
 frei:{n:'Freie Vorlage',head:'Aktuelles',f:['player'],fr:1}, // fr: gehört zu keinem Spiel
 ergebnisse:{n:'Ergebnisse',head:'Ergebnisse',f:[],lg:1},
 tabelle:{n:'Tabelle',head:'Tabelle',f:[],lg:1},
 schuetzen:{n:'Torjäger',head:'Unsere Torjäger',f:[],lg:1}}; // lg: gehört zur Liga, nicht zu einem Spiel

if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(r||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
/* ---------- Farben ---------- */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);return hex(a.map((v,i)=>v+(b[i]-v)*t))};
const lum=h=>{const[r,g,b]=rgb(h).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const con=(a,b)=>{a=lum(a);b=lum(b);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
const best=(bg,list,min)=>list.find(c=>con(bg,c)>=min)||(con(bg,'#ffffff')>con(bg,'#101216')?'#ffffff':'#101216');
const alpha=(h,a)=>`rgba(${rgb(h)},${a})`;
function ways(c){
 const[a,b,d]=[c[0],c[1]||'#ffffff',c[2]];
 const main=[a,b,d].filter(Boolean).find(x=>lum(x)<.8&&lum(x)>.012)||b;
 const mk=(n,bg,fgs,acs)=>{const fg=best(bg,fgs,4.5);let ac=acs.filter(Boolean).find(x=>x!==bg&&con(bg,x)>=2.6)||fg;
  return{n,bg,fg,ac,glow:main,on:best(ac,[bg,...c],4.5),bg2:mix(bg,lum(bg)>.5?main:'#000000',lum(bg)>.5?.12:.24)}};
 const night=mix(main,'#05070c',lum(main)>.4?.9:.8);
 const l=[mk('Vereinsfarbe',a,[b,'#ffffff','#101216'],[b,d,main]),
  mk('Zweitfarbe',b,[a,d||a,'#ffffff','#101216'],[a,d]),
  mk('Nacht',night,['#ffffff'],[main,d,mix(main,'#ffffff',.3),mix(main,'#ffffff',.5),b]),
  mk('Hell','#f5f6f4',[mix(main,'#0b0f16',.75)],[main,d,b])];
 if(d)l.push(mk('Drittfarbe',d,[a,b],[a,b]));
 l.push(mk('Tiefton',mix(main,'#000000',.45),['#ffffff'],[lum(b)>lum(main)?b:a,mix(main,'#ffffff',.6)]));
 const seen=[];
 return l.filter(w=>{const dup=seen.some(s=>rgb(s.bg).reduce((n,v,i)=>n+Math.abs(v-rgb(w.bg)[i]),0)<40);if(!dup)seen.push(w);return!dup});
}

/* ---------- Text: alles über Versalhöhe ---------- */
const capR={};let g,W=1080,H,P,ST,D,C;
// Eigene Schrift je Bild: f Schriftart, k kursiv, u Umriss, s Schatten, g Großbuchstaben, c1 Farbe der Überschrift, c2 Farbe der übrigen Texte
const FONTS={wucht:['Wuchtig','400','Anton'],schmal:['Schmal','800','Barlow Condensed'],modern:['Modern','900','Inter'],kraft:['Kräftig','400','Alfa Slab One'],sport:['Sportlich','400','Russo One'],college:['College','400','Graduate'],elegant:['Elegant','italic 400','DM Serif Display'],hand:['Handschrift','400','Caveat Brush']};
let TY=null;
const isHead=f=>f===ST.h||f===PF||f===BI,plain=f=>[f[0].replace('italic ',''),f[1]];
const headFont=(st,tpl)=>stOf(st).neu&&st!=='poster'?st==='diagonal'?BI:PF:stOf(st).h;
function tyNow(ty,st,tpl){ty=ty||{};const neu=stOf(st).neu,d=st==='diagonal',b=FONTS[ty.f]?FONTS[ty.f][1]:headFont(st)[0];return{k:ty.k==null?/italic/.test(b):ty.k,u:ty.u==null?d&&tpl!=='wechsel':ty.u,g:ty.g==null?!neu||d||st==='poster':ty.g,s:!!ty.s}}
const fm=f=>{if(!TY)return f;if(isHead(f)){const b=TY.f||f;return TY.k==null?b:[(TY.k?'italic ':'')+plain(b)[0],b[1]]}return TY.f&&f===BC?plain(TY.f):f};
const headUp=(s,def)=>(TY&&TY.g!=null?TY.g:def)?up(s):String(s??'');
const font=(f,s)=>{f=fm(f);return`${f[0]} ${s}px "${f[1]}",sans-serif`};
function ratio(f){const k=fm(f).join();if(capR[k])return capR[k];g.font=font(f,200);return capR[k]=g.measureText('H').actualBoundingBoxAscent/200}
const up=s=>String(s??'').toLocaleUpperCase('de');
function fit(s,cap,max,f){const z=cap/ratio(f);g.font=font(f,z);const w=g.measureText(s).width;return w>max?cap*max/w:cap}
function txt(s,x,y,cap,max,{f=ST.t,col=P.fg,al='left',top,out,nh,on}={}){ // zentriert vertikal im Feld y..y+cap; nh: Überschriftschrift, aber kein Titel
 s=String(s??'');if(!s)return 0;let big=false,sh=false;
 if(TY&&!/^rgba/.test(col)){big=!nh&&isHead(f);sh=TY.s&&(big||nh||f===BC);if(big){if(TY.c1&&(!on||con(TY.c1,on)>=1.5))col=TY.c1;if(TY.u!=null)out=TY.u}}
 if(EC&&!/^rgba/.test(col))col=EC;
 if(nh)f=TY&&TY.f?plain(TY.f):[...f];
 const h=fit(s,cap,max,f),b=y+(top?h:(cap+h)/2);g.font=font(f,h/ratio(f));g.fillStyle=col;g.textAlign=al;g.textBaseline='alphabetic';
 if(CUR){if(!CUR.s)CUR.s=s;const w=g.measureText(s).width;mark(al==='center'?x-w/2:al==='right'?x-w:x,b-h,w,h)}
 if(sh){g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=h*.22;g.shadowOffsetY=h*.05}
 if(out){g.save();g.lineJoin='round';g.lineWidth=Math.max(3,h*.05);g.strokeStyle=col;g.strokeText(s,x,b);g.restore()}else g.fillText(s,x,b);
 if(sh)g.restore();return h}
const box=(x,y,w,h,r,col)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=col;g.fill()};
const poly=(p,col)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(col){g.fillStyle=col;g.fill()}};

/* ---------- Bausteine ---------- */
const initials=n=>{const w=String(n||'?').replace(/[^\p{L}\p{N} ]/gu,' ').split(/\s+/).filter(Boolean);return up(w.length>1?w.filter(x=>!/^\d+$/.test(x)).slice(0,3).map(x=>x[0]).join(''):w[0]?.slice(0,3)||'?')};
function crest(t,cx,cy,s){ // Wappen oder neutrales Schild in Vereinsfarben
 const ec=EC;EC='';mark(cx-s*.42,cy-s/2,s*.84,s);crest0(t,cx,cy,s);EC=ec}
function crest0(t,cx,cy,s){
 if(t.img){const r=Math.min(s/t.img.width,s/t.img.height),w=t.img.width*r,h=t.img.height*r;g.drawImage(t.img,cx-w/2,cy-h/2,w,h);return}
 const[a,b]=[t.c[0],t.c[1]||'#ffffff'],w=s*.84,h=s,x=cx-w/2,y=cy-h/2;
 const sh=(i,col)=>{g.beginPath();g.moveTo(x+i,y+i);g.lineTo(x+w-i,y+i);g.lineTo(x+w-i,y+h*.52);g.quadraticCurveTo(x+w-i,y+h*.84-i*.4,cx,y+h-i*1.15);g.quadraticCurveTo(x+i,y+h*.84-i*.4,x+i,y+h*.52);g.closePath();g.fillStyle=col;g.fill()};
 sh(0,con(b,P.bg)>1.4?b:best(P.bg,[a],1.4));sh(s*.045,a);
 g.save();sh(s*.045,a);g.clip();g.fillStyle=alpha(b,.22);g.fillRect(cx,y,w,h);g.restore();
 txt(t.s,cx,cy-s*.17,s*.26,w*.74,{f:['800','Barlow Condensed'],col:best(a,[b],3),al:'center'})}
function shirt(cx,y,w,no,name,back){const ec=EC;EC='';mark(cx-w/2,y,w,w*1.12);shirt0(cx,y,w,no,name,back);EC=ec}
function shirt0(cx,y,w,no,name,back){
 const u=w/100,x=cx-w/2,cs=[...D.club.c,'#ffffff'];let m=cs[0];if(con(m,back)<1.35)m=cs.find(c=>con(c,back)>=1.35)||'#fff';
 const s=cs.find(c=>c!==m&&con(c,m)>1.6)||'#101216',ink=best(m,[s],3);
 const X=a=>x+a*u,Y=a=>y+a*u;
 const body=()=>{g.beginPath();g.moveTo(X(36),Y(4));g.quadraticCurveTo(X(50),Y(11),X(64),Y(4));g.lineTo(X(78),Y(10));g.lineTo(X(80),Y(40));g.quadraticCurveTo(X(77),Y(75),X(79),Y(108));g.quadraticCurveTo(X(50),Y(113),X(21),Y(108));g.quadraticCurveTo(X(23),Y(75),X(20),Y(40));g.lineTo(X(22),Y(10));g.closePath()};
 const slv=k=>{const q=a=>k?100-a:a;g.beginPath();g.moveTo(X(q(23)),Y(9.4));g.quadraticCurveTo(X(q(10)),Y(15),X(q(6)),Y(30));g.lineTo(X(q(1)),Y(45));g.quadraticCurveTo(X(q(9)),Y(51),X(q(18)),Y(50));g.lineTo(X(q(22)),Y(36));g.closePath()};
 for(const k of[0,1]){slv(k);g.fillStyle=mix(m,'#000000',.1+.08*k);g.fill();g.save();slv(k);g.clip();const q=a=>k?100-a:a;poly([[X(q(-3)),Y(40)],[X(q(20)),Y(46)],[X(q(20)),Y(54)],[X(q(-3)),Y(54)]],s);g.restore()}
 body();g.fillStyle=m;g.fill();g.save();body();g.clip();
 let gr=g.createLinearGradient(X(20),0,X(80),0);gr.addColorStop(0,'rgba(255,255,255,.12)');gr.addColorStop(.35,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,.24)');g.fillStyle=gr;g.fillRect(X(0),Y(0),w,Y(115)-y);
 g.fillStyle=s;g.fillRect(X(0),Y(104),w,2.4*u);
 g.strokeStyle='rgba(0,0,0,.09)';g.lineWidth=2.4*u;for(const[a,b,c]of[[26,60,34],[74,56,65],[30,96,42]]){g.beginPath();g.moveTo(X(a),Y(b));g.quadraticCurveTo(X((a+c)/2),Y(b+9),X(c),Y(b+22));g.stroke()}
 g.restore();
 g.beginPath();g.moveTo(X(36),Y(4));g.quadraticCurveTo(X(50),Y(11),X(64),Y(4));g.quadraticCurveTo(X(50),Y(1),X(36),Y(4));g.fillStyle=mix(m,'#000000',.45);g.fill();
 g.beginPath();g.moveTo(X(36),Y(4));g.quadraticCurveTo(X(50),Y(11),X(64),Y(4));g.strokeStyle=s;g.lineWidth=2.2*u;g.stroke();
 if(name)txt(up(name),cx,Y(20),6*u,48*u,{f:['800','Barlow Condensed'],col:ink,al:'center'});
 txt(no,cx,Y(name?33:30),(name?38:44)*u,46*u,{f:['400','Anton'],col:ink,al:'center'})}
function photo(p,x,y,w,h){
 if(!p)return;
 if(p.none&&(D.style==='kurve'||D.style==='licht')){if(D.duo)duel(x,y,w,h);return}
 mov('spieler',()=>{mark(x,y,w,h);photo0(p,x,y,w,h)})}
// Lage eines Spielerfotos. p.mv {x,y}: für diese eine Grafik verschoben, 0.5 ist die Mitte. FOB merkt sich die Maße für das Verschieben mit dem Finger.
const FOB={};
function foPos(p,x,y,w,h,iw,ih){const z=p.zoom||1,oy=p.oy??.2,m=p.mv;if(p.id)FOB[p.id]={w,h,ih,cut:!!p.cut,rx:p.cut?w:iw-w,ry:p.cut?h:ih-h};
 if(m)return p.cut?[x+(w-iw)/2+(m.x-.5)*w,y+h-ih+(m.y-.5)*h]:[x+(w-iw)*(1-m.x),y+(h-ih)*(1-m.y)];
 return[x+(w-iw)/2,p.cut&&z<=1?y+h-ih:y+(h-ih)*oy]}
function photo0(p,x,y,w,h){
 const im=p.img,cx=x+w/2,round=D.style==='schal',R=Math.min(w,h)/2;
 const frame=()=>{g.beginPath();if(round)g.arc(cx,y+h/2,R,0,7);else if(D.style==='kurve'){const k=h*.12;g.moveTo(x+k,y);g.lineTo(x+w,y);g.lineTo(x+w-k,y+h);g.lineTo(x,y+h);g.closePath()}else g.roundRect(x,y,w,h,D.style==='clean'?32:0)};
 const panel=D.style==='clean'||round;
 if(panel){if(round){g.beginPath();g.arc(cx,y+h/2,R+14,0,7);g.fillStyle=P.ac;g.fill()}frame();g.fillStyle=P.bg2;g.fill();if(D.bg){g.save();frame();g.clip();bgIn(x,y,w,h);g.restore()}}
 if(p.none)return;
 if(!im){const s=Math.min(w*.94,h/1.13)*(panel?(round?.8:.88):1);
  if(panel){g.save();frame();g.clip()}shirt(cx,y+(h-s*1.12)/2,s,p.no,p.last,panel?P.bg2:P.bg);if(panel)g.restore();return}
 const z=p.zoom||1;
 if(p.cut){ // freigestellt: steht unten auf
  const r=Math.min(w/im.width,h/im.height)*z,iw=im.width*r,ih=im.height*r;g.save();
  if(panel){frame();g.clip()}else{g.beginPath();g.rect(0,0,W,y+h);g.clip()}
  g.drawImage(im,...foPos(p,x,y,w,h,iw,ih),iw,ih);g.restore();return}
 const r=Math.max(w/im.width,h/im.height)*z,iw=im.width*r,ih=im.height*r,[ix,iy]=foPos(p,x,y,w,h,iw,ih);
 if(D.style==='licht'){const o=document.createElement('canvas');o.width=w;o.height=h;const q=o.getContext('2d');q.drawImage(im,ix-x,iy-y,iw,ih);q.globalCompositeOperation='destination-in';
  for(const v of[[0,0,0,h],[0,0,w,0]]){const gr=q.createLinearGradient(...v);gr.addColorStop(0,v[3]?'#000':'transparent');gr.addColorStop(v[3]?.7:.12,'#000');gr.addColorStop(v[3]?.72:.88,'#000');gr.addColorStop(1,'transparent');q.fillStyle=gr;q.fillRect(0,0,w,h)}
  g.drawImage(o,x,y);return}
 g.save();frame();g.clip();g.drawImage(im,ix,iy,iw,ih);g.restore()}
function bar(y,h,mid){ // Heim | Mitte | Gast
 const x=64,w=W-128,s=D.style,col=s==='kurve'?P.on:P.fg,t=h*.56;
 if(s==='kurve')poly([[x+20,y],[x+w,y],[x+w-20,y+h],[x,y+h]],P.ac);
 else if(s==='licht'){box(x,y,w,h,14,alpha(P.fg,.1))}
 else if(s==='schal')box(x,y,w,h,h/2,P.bg2);
 else{g.fillStyle=P.fg;g.fillRect(x,y,w,4)}
 const pad=s==='clean'?6:36,mw=200;
 [[D.home,x+pad+t/2,'left',1],[D.away,x+w-pad-t/2,'right',-1]].forEach(([tm,cx,al,d])=>{crest(tm,cx,y+h/2,t);txt(tm.n,cx+d*(t/2+18),y+h/2-14,28,w/2-mw/2-t-pad-30,{al,col})});
 const inv=s==='licht'||s==='schal';if(inv)box(W/2-mw/2+10,y+(s==='licht'?-8:12),mw-20,h+(s==='licht'?16:-24),s==='schal'?h/2:10,P.ac);
 txt(mid,W/2,y+h/2-25,50,mw-50,{nh:1,f:ST.h,al:'center',col:inv?P.on:s==='kurve'?P.on:P.ac})}

/* ---------- Hintergründe ---------- */
function bg(){
 g.fillStyle=P.bg;g.fillRect(0,0,W,H);
 if(D.shape==='lineup'&&(D.style==='clean'||D.style==='schal')){bgIn(0,0,W,H,.3);if(D.bg)grad(0,0,W,0,0,0,W,H,P.bg,[[0,.7],[.5,.55],[1,0]])}
 if(D.style==='clean'){g.fillStyle=P.ac;g.fillRect(0,0,20,H)}
 if(D.style==='kurve'){bgIn(0,0,W,H,.5);
  poly([[W*.62,0],[W,0],[W,H*.2],[W*.12,H],[0,H],[0,H*.74]],D.bg?alpha(P.bg2,.35):P.bg2);
  poly([[W,H*.24],[W,H*.38],[W*.36,H],[W*.18,H]],alpha(P.ac,.9));
  poly([[W,H*.41],[W,H*.435],[W*.43,H],[W*.4,H]],P.ac);
 }
 if(D.style==='licht'){
  const dark=lum(P.bg)<.4,li=dark?'#ffffff':P.ac;
  let gr=g.createRadialGradient(W/2,H*.42,0,W/2,H*.42,H*.62);gr.addColorStop(0,mix(P.bg,dark?(lum(P.glow)<lum(P.bg)*1.3?'#ffffff':P.glow):'#ffffff',dark?.55:.5));gr.addColorStop(1,dark?mix(P.bg,'#000000',.45):P.bg2);g.fillStyle=gr;g.fillRect(0,0,W,H);if(D.bg)bgIn(0,0,W,H,.45);
  for(const k of[0,1]){const q=a=>k?W-a:a;
   for(const[a,b]of[[.15,.62],[.45,1.02],[-.25,.2]]){gr=g.createLinearGradient(q(60),40,q(W*(a+b)/2),H*.8);gr.addColorStop(0,alpha(li,.2));gr.addColorStop(1,alpha(li,0));poly([[q(60),30],[q(W*a),H*.85],[q(W*b),H*.85]],gr)}
   for(let r=0;r<2;r++)for(let c=0;c<4;c++){g.beginPath();g.arc(q(26+c*30),22+r*30,10,0,7);g.fillStyle=dark?'#ffffff':P.ac;g.fill()}}
  g.save();g.strokeStyle=alpha(P.fg,.16);g.lineWidth=5;const y=H*.8;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.moveTo(W/2,y);g.lineTo(W/2,H);g.stroke();g.beginPath();g.ellipse(W/2,y,300,110,0,0,Math.PI);g.stroke();g.restore();
 }
 if(D.style==='schal')for(const y of[0,H-56]){const n=18,w=W/n;for(let i=0;i<n;i++){g.fillStyle=i%2?P.ac:P.bg2;g.fillRect(i*w,y,w+1,56)}g.fillStyle=P.ac;g.fillRect(0,y?y-14:60,W,6)}
}

/* ---------- Aufbau ---------- */
function pitch(x,y,w,h){mov('feld',()=>{mark(x,y,w,h);pitch0(x,y,w,h)})}
function pitch0(x,y,w,h){
 const f=D.form.split('-').map(Number),rows=[1,...f],s=D.style;
 const line=alpha(P.fg,.32);
 g.save();g.beginPath();g.roundRect(x,y,w,h,20);g.clip();
 g.fillStyle=P.bg2;g.fillRect(x,y,w,h);for(let i=0;i<8;i+=2){g.fillStyle=alpha(P.fg,.05);g.fillRect(x,y+i*h/8,w,h/8)}
 g.strokeStyle=line;g.lineWidth=4;g.strokeRect(x+18,y+18,w-36,h-36);g.strokeRect(x+w*.25,y+h-18-h*.14,w*.5,h*.14);
 g.strokeRect(x+w*.38,y+h-18-h*.055,w*.24,h*.055);g.beginPath();g.moveTo(x+18,y+20+h*.06);g.lineTo(x+w-18,y+20+h*.06);g.stroke();g.beginPath();g.arc(x+w/2,y+20+h*.06,w*.14,0,Math.PI);g.stroke();g.restore();
 let i=0;const rh=(h-40)/rows.length,sz=Math.min(rh*.6,w/5*.62);
 rows.forEach((n,r)=>{const cy=y+h-20-rh*(r+.5);for(let k=0;k<n;k++){const p=D.lineup[i++],nr=i;const cx=x+w*(k+.5)/n*.96+w*.02;if(!p)continue;
  const slot=w/Math.max(n,3)-14;mov('mann'+nr,()=>{shirt(cx,cy-rh*.44,sz,p.no,'',P.bg2);const ny=cy-rh*.44+sz*1.12+rh*.05,cap=Math.min(24,rh*.12);txt(p.last,cx,ny,cap,slot,{al:'center'})})}})}
function list(x,y,w,h){mov('namen',()=>list0(x,y,w,h),{t:1})}
function list0(x,y,w,h){const n=D.lineup.length||11,two=h/n<44,per=two?Math.ceil(n/2):n,rh=h/per,cw=two?w/2-20:w,cap=Math.min(40,rh*.46);
 D.lineup.forEach((p,i)=>{if(!p)return;const cx=x+(two&&i>=per?w/2+20:0),cy=y+(i%per)*rh;
  if(D.style==='kurve'&&i%2===0)box(cx,cy+2,cw,rh-4,0,alpha(P.bg,.55));
  txt(p.no,cx+44,cy+(rh-cap)/2,cap,70,{nh:1,f:ST.h,col:D.style==='kurve'?P.fg:P.ac,al:'center'});txt(p.name,cx+104,cy+(rh-cap*.9)/2,cap*.9,cw-120);
  if(D.style!=='kurve'){g.fillStyle=alpha(P.fg,.2);g.fillRect(cx,cy+rh-2,cw,2)}})}
function draw(ctx,d){const t=d.ty;MV=d.mv||null;REC=d.rec||null;RB=REC&&ctx.getTransform().inverse();CUR=null;EC='';TY=t?{...t,f:FONTS[t.f]&&FONTS[t.f].slice(1)}:null;try{drawAll(ctx,d);if(d.ex&&d.ex.length){g.save();drawExtra();g.restore()}}finally{TY=MV=REC=CUR=null;EC=''}drawSpons(d);if(d.mark&&ctx.getTransform().a>.5)drawMark(ctx,d)}
// Kleiner Hinweis am unteren Rand, hell oder dunkel je nach Untergrund
function drawMark(ctx,d){const y=FORMATS[d.fmt].h-sponH(d)-(d.style==='schal'&&!d.tsty?75:13),k=ctx.getTransform().a;ctx.save();ctx.font="600 21px 'Barlow Condensed',Arial,sans-serif";ctx.textAlign='right';ctx.textBaseline='alphabetic';ctx.shadowColor='transparent';ctx.filter='none';const w=ctx.measureText(d.mark).width;let l=0;
 if(d.mk&&d.mk.l!=null)l=d.mk.l;else try{const p=ctx.getImageData(Math.round((1052-w)*k),Math.round((y-15)*k),Math.max(1,Math.round(w*k)),Math.max(1,Math.round(15*k))).data;let n=0;for(let i=0;i<p.length;i+=64){l+=p[i]*.3+p[i+1]*.59+p[i+2]*.11;n++}l/=n;if(d.mk)d.mk.l=l}catch(e){}
 ctx.fillStyle=l>150?'rgba(10,14,22,.72)':'rgba(255,255,255,.78)';ctx.fillText(d.mark,1052,y);ctx.restore()}
function drawAll(ctx,d){
 g=ctx;D=d;ST=stOf(d.tsty||d.style);P=TY&&TY.c2?{...d.way,fg:TY.c2}:d.way;H=FORMATS[d.fmt].h-sponH(d);if(d.tsty){g.save();drawTable();g.restore();return}const s=d.style,story=d.fmt==='story',sq=d.fmt==='quad',mid=ST.mid,M=64;
 if(D.subs){g.save();drawSub();g.restore();return}
 if(D.wahl){g.save();drawVote();g.restore();return}
 if(ST.neu){g.save();s==='poster'&&(D.shape!=='lineup'||D.view==='liste')?drawPoster():drawNew();g.restore();return}
 g.save();bg();
 const top=(story?130:44)+(s==='schal'?46:s==='licht'&&!story?20:0),bot=H-(story?150:44)-(s==='schal'?46:0),hs=sq?92:110;
 // Kopfzeile
 const kopf=(a,b,c)=>{mov('verein',a);mov('vereinsname',b,{t:1});mov('wettbewerb',c,{t:1})};
 if(mid)kopf(()=>crest(D.club,W/2,top+hs/2,hs*1.1),()=>txt(D.club.n,M,top+hs/2-12,24,W/2-M-100),()=>txt(D.comp,W-M,top+hs/2-12,24,W/2-M-100,{al:'right'}));
 else kopf(()=>crest(D.club,M+hs/2,top+hs/2,hs),()=>txt(D.club.n,M+hs+22,top+hs/2-14,28,480),()=>txt(D.comp,W-M,top+hs/2-12,24,280,{al:'right',col:s==='clean'?P.ac:P.fg}));
 let y=top+hs+(sq?30:46),end=bot,drawBar;
 // Fuß
 if(D.bar){const h=sq?104:124;drawBar=()=>mov('leiste',()=>bar(bot-h,h,D.bar));end-=h+(sq?26:40)}
 const X=mid?W/2:M,al=mid?'center':'left',HD=headUp(D.head,true);
 const side=sq&&D.shape==='player';
 const cw=side?W*.5-M:W-2*M,cx=side?(mid?M+cw/2:M):X;
 const hmax=story?(s==='kurve'?330:250):sq?(D.shape==='player'?150:120):190;
 // lange Titel auf zwei Zeilen
 const words=HD.split(' ');let L=[HD];if(words.length>1&&HD.length>11){let b=1,m=1e9;for(let i=1;i<words.length;i++){const q=Math.max(words.slice(0,i).join(' ').length,words.slice(i).join(' ').length);if(q<m){m=q;b=i}}L=[words.slice(0,b).join(' '),words.slice(b).join(' ')]}
 const hcap=Math.min(...L.map(t=>fit(t,hmax/(L.length>1?1.6:1),cw,ST.h))),lg=hcap*.24;
 const hcol=s==='licht'&&D.bg?P.fg:s==='clean'&&D.shape==='player'||s==='licht'?P.ac:P.fg;
 const hh=L.length*hcap+(L.length-1)*lg+(/[ÄÖÜ]/.test(L[0])?hcap*.2:0);
 const headAt=yy=>mov('titel',()=>L.forEach((t,i)=>txt(t,cx,yy+(hh-(L.length*hcap+(L.length-1)*lg))+i*(hcap+lg),hcap,cw+4,{f:ST.h,col:hcol,al})),{t:1});

 if(D.shape==='player'){
  const nc=sq?58:story?86:70,sc=sq?28:34,nb=(D.name?nc+34:0)+(D.sub?sc+(sq?20:34):0);
  if(side){
   const tot=hh+46+nb;let ty=y+Math.max(0,(end-y-tot)/2);headAt(ty);ty+=hh+46;
   if(D.name){mov('name',()=>txt(D.name,cx,ty,nc,cw,{nh:1,f:ST.h,al}),{t:1});ty+=nc+34}if(D.sub)mov('info',()=>txt(D.sub,cx,ty,sc,cw,{al}),{t:1});
   const px=M+cw+30,pw=W-M-px;D.photo?photo(D.photo,px,y,pw,end-y):duel(px,y,pw,end-y)
  }else{
   headAt(y);let py=y+hh+(s==='schal'?54:40);const flat=D.photo&&(!D.photo.img||D.photo.cut);
   if(s==='kurve'&&flat)py-=hh*.38; if(s==='licht'&&flat)py-=hh*.12;
   const ph=end-nb-(s==='schal'?44:26)-py;
   D.photo?photo(D.photo,M,py,W-2*M,ph):duel(M,py,W-2*M,ph);
   let ty=end-nb+(D.sub?4:0);floor(ty-22);
   if(D.name){mov('name',()=>txt(D.name,X,ty,nc,W-2*M,{nh:1,f:ST.h,al}),{t:1});ty+=nc+34}if(D.sub)mov('info',()=>txt(D.sub,X,ty,sc,W-2*M,{al}),{t:1})}
  if(D.card){const z=sq?96:150,kx=W-M-z*.9,ky=sq?y+(end-y)*.16:y+hh+70;mov('karte',()=>{g.save();g.translate(kx,ky);g.rotate(.14);mark(0,0,z*.72,z);g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=24;box(0,0,z*.72,z,10,D.card);g.restore()})}
 }
 if(D.shape==='score'){
  headAt(y);y+=hh+(sq?36:56);
  const sl=D.scorers,lc=sq?26:30,lh=lc+22,n=Math.min(sl.length,sq?3:5),scap=sq?190:story?250:200,ch=sq?190:220;
  const bh=scap+34+30+44+(n?n*lh+20:0);
  let by;if(D.photo&&end-y-bh>300){photo(D.photo,M,y,W-2*M,end-y-bh-50);by=end-bh}else by=y+Math.max(0,(end-y-bh)/2);
  const bw=W-2*M;
  const c2=s==='kurve'?P.on:P.fg;
  floor(by+scap+28);if(s==='kurve')poly([[M-30,by-28],[W-M+30,by-28],[W-M,by+scap+28],[M-60,by+scap+28]],P.ac);
  mov('heim',()=>crest(D.home,M+ch/2,by+scap/2,ch));mov('gast',()=>crest(D.away,W-M-ch/2,by+scap/2,ch));
  mov('stand',()=>txt(D.score,W/2,by,scap,bw-2*ch-50,{f:ST.h,al:'center',col:s==='clean'?P.ac:c2,on:s==='kurve'?P.ac:''}),{t:1});
  let ty=by+scap+44;mov('name1',()=>txt(D.home.n,M,ty,30,bw/2-30),{t:1});mov('name2',()=>txt(D.away.n,W-M,ty,30,bw/2-30,{al:'right'}),{t:1});ty+=30+44;
  mov('tore',()=>{for(let i=0;i<n;i++)txt(sl[i]+(i===n-1&&sl.length>n?' …':''),W/2,ty+i*lh,lc,bw,{al:'center'})},{t:1});
 }
 if(D.shape==='lineup'){
  floor(end-40);headAt(y);y+=hh+(sq?24:36);const bc=24;if(D.bench){const b=(LANG==='de'?'Bank: ':'Subs: ')+D.bench;mov('bank',()=>txt(b,X,end-bc,bc,W-2*M,{al}),{t:1});end-=bc+26}
  D.view==='raster'?raster(M,y,W-2*M,end-y,P.bg,P.fg,P.ac,P.bg2):D.view==='liste'?list(M,y,W-2*M,end-y):pitch(M,y,W-2*M,end-y)}
 drawBar?.();g.restore()}
const floor=y=>{if(D.style==='kurve')poly([[0,y],[W,y-70],[W,H],[0,H]],P.bg)};
function duel(x,y,w,h){if(D.solo){mov('verein',()=>crest(D.club,x+w/2,y+h/2,Math.min(h*.8,w*.6)));return}const s=Math.min(h*.72,w*.4),cy=y+h/2;if(D.style==='kurve'){g.beginPath();g.arc(x+w/2,cy,(w-2*s)*.42,0,7);g.fillStyle=P.bg;g.fill()}mov('heim',()=>crest(D.home,x+s*.5+w*.02,cy,s));mov('gast',()=>crest(D.away,x+w-s*.5-w*.02,cy,s));mov('vs',()=>txt('VS',x+w/2,cy-s*.12,s*.24,w-2*s-20,{nh:1,f:ST.h,al:'center'}),{t:1})}
