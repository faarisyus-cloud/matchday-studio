// Auswechslung: zwei Spieler übereinander, oben kommt rein (grün), unten geht raus (rot).
const SUBCOL=['#12994f','#d42a37'];
function arrow(cx,cy,s,up,col){const d=up?1:-1,Y=a=>cy-a*s*d,X=a=>cx+a*s;poly([[X(0),Y(.5)],[X(.46),Y(.02)],[X(.18),Y(.02)],[X(.18),Y(-.5)],[X(-.18),Y(-.5)],[X(-.18),Y(.02)],[X(-.46),Y(.02)]],col)}
// Grundfläche für Auswechslung und Abstimmung
function ground(s,story,sq){
 const neu=ST.neu;
 let base=P.bg,tc=P.fg,M=64,top=(story?140:sq?44:54)+(s==='schal'?46:s==='licht'&&!story?26:0),bot=H-(story?150:44)-(s==='schal'?46:0);
 // Grund
 if(!neu)bg();else{if(s==='poster'){const c=posterCols();base=c.base;tc=c.tc;P={...P,ac:c.word};posterBg(c)}else{g.fillStyle=base;g.fillRect(0,0,W,H)}
  if(s==='panel'){const o=story?90:34,hue=P.glow;g.fillStyle=mix(hue,'#ffffff',.2);g.fillRect(0,0,W,H);g.strokeStyle=alpha('#ffffff',.22);g.lineWidth=2;for(let j=-H;j<W;j+=62){g.beginPath();g.moveTo(j,H);g.lineTo(j+H*.4,0);g.stroke()}
   base=mix(hue,'#ffffff',.91);tc=light1(hue,base);bgIn(0,0,W,H);g.fillStyle=base;g.fillRect(40,o,W-80,H-2*o);M=80;top=o+(sq?36:56);bot=H-o-(sq?30:46)}}
 return{base,tc,M,top,bot}}
function drawSub(){
 const s=D.style,story=D.fmt==='story',sq=D.fmt==='quad',neu=ST.neu,k=story?1.18:sq?.86:1;
 const{base,tc,M,top,bot}=ground(s,story,sq);
 const wide_=['verlauf','voll','schatten','diagonal'].includes(s),slant=s==='diagonal'?(story?120:56):s==='voll'?(story?-110:-56):s==='kurve'?70:0,rad=s==='clean'?32:s==='schal'?44:s==='licht'?20:0;
 const old=P;P={...P,bg:base,fg:tc,ac:s==='panel'?best(base,D.club.c,4):P.ac};
 // Kopf: Titel, Wappen und Minute
 const hc=(sq?88:120)*(story?1.2:1),cs=hc*1.15;
 mov('verein',()=>crest(D.club,W-M-cs/2,top+hc/2,cs));
 const min=D.min?D.min+(LANG==='de'?'.':'’'):'',mw=min?hc*1.7:0;
 const f=neu&&s!=='diagonal'&&s!=='poster'?PF:ST.h,title=headUp(D.subHead,!neu||s==='diagonal'||s==='poster');
 mov('titel',()=>txt(title,M,top,hc,W-2*M-cs-mw-50,{f,col:tc}),{t:1});
 if(min)mov('minute',()=>txt(min,W-M-cs-26,top+hc*.2,hc*.6,mw,{f:BC,col:tc,al:'right'}),{t:1});
 // Fuß
 const bh=(sq?92:116)*(story?1.1:1);let y0=top+hc+(sq?28:44)*k,y1=bot;
 if(D.bar){y1=bot-bh-(sq?20:34)*k}
 // Zwei Felder
 const gap=wide_?0:sq?16:24,h=(y1-y0-gap)/2,x=wide_?0:M,w=wide_?W:W-2*M;
 const fill0=wide_?mix(P.glow,'#ffffff',lum(P.glow)>.5?.35:.12):P.bg2&&con(P.bg2,base)>1.12&&s!=='panel'?P.bg2:mix(base,tc,.12);
 D.subs.forEach((p,i)=>{
  const y=y0+i*(h+gap),fl=i?mix(fill0,'#0d1117',lum(fill0)>.3?.78:.5):fill0,up_=!i,col=SUBCOL[i];
  const path=()=>{const a=slant/2;if(!slant){g.beginPath();g.roundRect(x,y,w,h,rad);return}
   poly(wide_?[[0,y+(i?a:0)],[W,y-(i?a:0)],[W,y+h-(i?0:a)],[0,y+h+(i?0:a)]]:[[x+a*.6,y],[x+w,y],[x+w-a*.6,y+h],[x,y+h]])};
  g.save();path();g.clip();g.fillStyle=fl;g.fillRect(0,y-80,W,h+160);
  if(D.bg)bgIn(x,y-80,w,h+160,.25);
  if(s==='schatten'&&p.no)txt(p.no,W*.3,y-h*.1,h*1.2,W*.75,{f:BC,col:alpha('#ffffff',.08)});
  const rect=p.img&&!p.cut,px=x+w*.47,pw=w*.53,ih=Math.min(h*(rect?1:.97),h);
  if(D.showP){
   if(!rect){const c=px+pw*.5,m=y+h*.5,q=g.createRadialGradient(c,m,h*.1,c,m,h*.85);q.addColorStop(0,alpha(col,.85));q.addColorStop(1,alpha(col,0));g.fillStyle=q;g.fillRect(x,y-80,w,h+160)}
   if(rect){const r=Math.max((pw+40)/p.img.width,(h+Math.abs(slant))/p.img.height)*(p.zoom||1),iw=p.img.width*r,ih2=p.img.height*r,[ix,iy]=foPos(p,px-40,y-Math.abs(slant)/2,pw+40,h+Math.abs(slant),iw,ih2);mov('spieler'+i,()=>{g.save();g.beginPath();g.rect(px-40,y-80,pw+40,h+160);g.clip();mark(px-40,y,pw+40,h);g.drawImage(p.img,ix,iy,iw,ih2);g.restore()});grad(px-41,0,px+pw*.45,0,px-42,y-80,pw*.45+42,h+160,fl)}
   else if(p.img){const r=Math.min(pw*1.05/p.img.width,ih/p.img.height)*(p.zoom||1),iw=p.img.width*r,ih2=p.img.height*r;const[ix,iy]=foPos(p,px,y,pw,h,iw,ih2);mov('spieler'+i,()=>{mark(ix,iy,iw,ih2);g.drawImage(p.img,ix,iy,iw,ih2)})}
   else{const sw=Math.min(pw*.8,h*.84);mov('spieler'+i,()=>shirt(px+pw*.5,y+(h-sw*1.12)/2,sw,p.no,p.last,fl))}
   if(i){g.globalCompositeOperation='saturation';g.fillStyle='rgba(128,128,128,.5)';g.fillRect(x,y-80,w,h+160);g.globalCompositeOperation='source-over';g.fillStyle=alpha('#0d1117',.2);g.fillRect(x,y-80,w,h+160)}
  }
  grad(x,0,x+w*.62,0,x,y-80,w*.62,h+160,fl,[[0,D.bg||rect?.9:0],[.6,D.bg||rect?.7:0],[1,0]]);
  g.restore();
  // Schrift
  const ink=best(fl,[tc,'#ffffff','#101216'],4.5),tx=wide_?M:x+(sq?30:40),tw=(D.showP?w*.5:w*.9)-(tx-x)*.6;
  const bs=Math.min(h*.24,120),nc=Math.min(h*.19,96),lc=Math.min(h*.085,40),fc=nc*.52;
  const nf=neu?BC:ST.h,nm=neu?up(p.last):p.last,tot=bs+h*.09+(p.first?fc+fc*.55:0)+nc+(p.no?lc+h*.06:0);let ty=y+(h-tot)/2+(slant<0&&!i?slant*.3:wide_&&slant>0&&i?slant*.3:0);
  const t0=ty;mov('text'+i,()=>{let ty=t0;mark(tx,ty,bs,bs);
  g.beginPath();g.arc(tx+bs/2,ty+bs/2,bs/2,0,7);g.fillStyle=col;g.fill();g.lineWidth=5;g.strokeStyle='#fff';g.stroke();arrow(tx+bs/2,ty+bs/2,bs*.62,up_,'#ffffff');
  txt(tr(i?'Geht raus':'Kommt rein'),tx+bs+20,ty+bs*.32,bs*.36,tw-bs-20,{f:BC,col:ink});ty+=bs+h*.09;
  if(p.first){txt(p.first,tx,ty,fc,tw,{f:BM,col:ink});ty+=fc*1.55}
  txt(nm,tx,ty,nc,tw,{f:nf,nh:!neu,col:ink});ty+=nc+h*.06;
  if(p.no)txt(tr('Nummer '+p.no),tx,ty,lc,tw,{f:BM,col:ink})},{t:1});
 });
 if(slant&&wide_){g.beginPath();g.moveTo(0,y0+h+slant/2);g.lineTo(W,y0+h-slant/2);g.lineWidth=8;g.strokeStyle='#fff';g.stroke()}
 if(D.bar){mov('leiste',()=>neu?wide(M,W-2*M,bh,tc,P.ac,base).draw(bot-bh):bar(bot-bh,bh,D.bar))}
 P=old}
