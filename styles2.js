// Die vier Lieblingsstile aus dem Matchday Pack: Verlauf, Schatten, Panel, Diagonale.
const BC=['800','Barlow Condensed'],BM=['600','Barlow Condensed'],PF=['italic 400','DM Serif Display'],BI=['italic 800','Barlow Condensed'];
const ROMAN={11:'XI',9:'IX',7:'VII'};
function wrap(s,cap,max,f,n){g.font=font(f,cap/ratio(f));const out=[];let l='';for(const w of String(s).split(' ')){const t=l?l+' '+w:w;if(l&&g.measureText(t).width>max){out.push(l);l=w}else l=t}if(l)out.push(l);if(out.length>n){out.length=n;out[n-1]=out[n-1].replace(/,?$/,' …')}return out}
// Zeilen untereinander; aufeinander folgende Zeilen mit gleicher id sind zusammen ein Teil
function stack(items,x,y,max,al){for(let a=0;a<items.length;){const id=items[a].id;let b=a+1;while(id&&b<items.length&&items[b].id===id)b++;const l=items.slice(a,b),y0=y;
  mov(id,()=>{let yy=y0;for(const i of l){if(i.draw)i.draw(yy);else txt(i.s,x,yy,i.cap,max,{f:i.f,col:i.col,al,out:i.out});yy+=i.cap+i.gap}},{t:!l.some(i=>i.draw)});y+=high(l);a=b}return y}
const high=l=>l.reduce((a,i)=>a+i.cap+i.gap,0);
function grad(x0,y0,x1,y1,x,y,w,h,col,stops=[[0,1],[1,0]]){const q=g.createLinearGradient(x0,y0,x1,y1);stops.forEach(([p,a])=>q.addColorStop(p,alpha(col,a)));g.fillStyle=q;g.fillRect(x,y,w,h)}
function person(p,x,y,w,h,back){if(p&&!p.none)mov('spieler',()=>person0(p,x,y,w,h,back))} // Foto füllt die Fläche, Freigestellte stehen unten auf, sonst Trikot
function person0(p,x,y,w,h,back){
 const im=p.img,cx=x+w/2,z=p.zoom||1;
 if(!im){const s=Math.min(w*.94,h*.8);shirt(cx,y+(h-s*1.12)*.52,s,p.no,p.last,back);return}
 g.save();g.beginPath();g.rect(p.cut?0:x,p.cut?0:y,p.cut?W:w,p.cut?y+h:h);g.clip();
 const r=(p.cut?Math.min(w*1.12/im.width,h/im.height):Math.max(w/im.width,h/im.height))*z,iw=im.width*r,ih=im.height*r,[ix,iy]=foPos(p,x,y,w,h,iw,ih);
 g.drawImage(im,ix,iy,iw,ih);if(p.cut)mark(ix,iy,iw,ih);else mark(x,y,w,h);g.restore()}
function crests(x,y,s,al,back){const old=P;P={...P,bg:back};const l=D.solo?[D.club]:[D.home,D.away],w=s*l.length+14*(l.length-1);let cx=al==='center'?x-w/2:x;for(const t of l){crest(t,cx+s/2,y+s/2,s);cx+=s+14}P=old}
function mini(x,w,h,al,tc,ac,back){return{id:'leiste',cap:h,gap:0,draw(y){const old=P;P={...P,bg:back};const s=h,sc=D.bar,mw=Math.min(w-2*s-30,190),tot=2*s+mw+30,x0=al==='center'?x-tot/2:x;crest(D.home,x0+s/2,y+h/2,s);crest(D.away,x0+tot-s/2,y+h/2,s);txt(sc,x0+tot/2,y+h*.2,h*.6,mw,{f:BC,col:tc,al:'center'});P=old}}}
function wide(x,w,h,tc,ac,back){return{id:'leiste',cap:h,gap:0,draw(y){const old=P;P={...P,bg:back};mark(x,y,w,h);g.fillStyle=ac;g.fillRect(x,y,w,4);const s=h*.62,cy=y+h/2+4;
 crest(D.home,x+s/2,cy,s);crest(D.away,x+w-s/2,cy,s);const mw=190,nw=w/2-mw/2-s-26;txt(up(D.home.n),x+s+18,cy-14,28,nw,{f:BC,col:tc});txt(up(D.away.n),x+w-s-18,cy-14,28,nw,{f:BC,col:tc,al:'right'});txt(D.bar,x+w/2,cy-27,54,mw,{f:BC,col:tc,al:'center'});P=old}}}
// Helle Tafel im Stil Panel: gewählte Farben nur, wenn man sie dort noch lesen kann
function light1(hue,base){if(TY&&TY.c1&&con(TY.c1,base)<1.5)TY.c1='';return TY&&TY.c2&&con(TY.c2,base)>=1.5?TY.c2:mix(hue,'#0a0d14',.78)}
function drawNew(){
 const s=D.style,story=D.fmt==='story',sq=D.fmt==='quad',line=D.shape==='lineup',light=lum(P.bg)>.35;
 const top=story?150:60,bot=H-(story?170:56),k=story?1.18:sq?.86:1;
 let base=P.bg,tc=P.fg,ac=P.ac,M=68;
 const PH=light?(con(P.glow,base)>1.3?mix(P.glow,'#ffffff',.5):mix(base,'#ffffff',.55)):(c=>con(c,base)>=1.5?c:mix(base,'#ffffff',.38))(mix(P.glow,'#ffffff',.3));
 if(s==='poster'){const c=posterCols();base=c.base;tc=c.tc;ac=c.word;posterBg(c)}else{g.fillStyle=base;g.fillRect(0,0,W,H)}
 const HF=s==='diagonal'?BI:s==='poster'?ST.h:PF,full=line&&D.view!=='liste'; // Raster und Spielfeld brauchen die ganze Breite
 let al='left',X=M,cw=W*.47,bw=W-2*M,fr=null;
 // Flächen je Stil
 if(s==='panel'){
  const py=story?170:66,ph=H-2*py,pw=full?W-108:W*.5;
  g.fillStyle=light?PH:mix(base,'#ffffff',.14);g.fillRect(0,0,W,H);g.strokeStyle=alpha('#ffffff',.22);g.lineWidth=2;for(let j=-H;j<W;j+=62){g.beginPath();g.moveTo(j,H);g.lineTo(j+H*.4,0);g.stroke()}
  const hue=light&&con(P.glow,base)<1.3?base:P.glow;base=mix(hue,'#ffffff',.91);tc=light1(hue,base);
  ac=[...D.club.c,mix(hue,'#000000',.45)].find(c=>con(c,base)>=4)||tc;
  g.fillStyle=PH;g.fillRect(54,py,W-108,ph);fr=[54+pw,py,W-108-pw,ph,ph,PH];
  if(D.bg){if(full)bgIn(0,0,W,H);else{g.save();bgIn(54+pw-31,py,W-108-pw+31,ph);g.restore()}}
  const deco=()=>{g.fillStyle=tc;g.fillRect(54,py-6,W-108,12);g.fillRect(54,py+ph-6,W-108,12)};
  if(!full){g.save();g.beginPath();g.rect(54,py,W-108,ph);g.clip();person(D.photo||null,54+pw-50,py+(D.photo&&D.photo.img&&!D.photo.cut?0:ph*.1),W-108-pw+50,D.photo&&D.photo.img&&!D.photo.cut?ph:ph*.9,PH);if(!D.photo)away2(54+pw,py,W-108-pw,ph,PH);g.restore()}
  g.fillStyle=base;g.fillRect(54,py,full?W-108:pw-30,ph);if(!full)grad(54+pw-31,0,54+pw+70,0,54+pw-31,py,102,ph,base);deco();
  al='center';X=full?W/2:54+pw/2-6;cw=full?W-200:pw-76;bw=cw}
 const pTop=py=>py;let ty=top,by=bot;
 if(s==='panel'){ty=(story?170:66)+(sq?44:60);by=H-(story?170:66)-(sq?40:56)}
 // Texte
 const lab=D.lab,big=headUp(D.big,s==='diagonal'||s==='poster'),lc=(s==='diagonal'?40:s==='verlauf'?34:44)*k,bc=(line?(sq?104:130):D.shape==='score'?(sq?170:230):sq?130:story?210:170)*k;
 const col=s==='diagonal'?W*.43:s!=='panel'&&!line?W*.385:cw;
 const A=[];
 if(s!=='panel')A.push({id:'wappen',cap:(sq?76:92)*(story?1.15:1),gap:(sq?30:44)*k,draw:y=>crests(X,y,(sq?76:92)*(story?1.15:1),al,base)});
 A.push({id:'zeile',s:s==='verlauf'?lab:up(lab),cap:lc,gap:(s==='schatten'?22:26)*k,f:s==='verlauf'?BM:BC,col:tc});
 if(s==='schatten')A.push({id:'strich',cap:9,gap:34*k,draw:y=>{mark(X,y,130,9);g.fillStyle=ac;g.fillRect(X,y,130,9)}});
 const BL=D.solo&&fit(big,bc,col,HF)<bc*.7?half(big):[big],BZ=Math.min(bc*(BL.length>1?.8:1),...BL.map(t=>fit(t,bc,col,HF)));
 BL.forEach((t,i)=>A.push({id:'titel',s:t,cap:BZ,gap:i<BL.length-1?BZ*.34:34*k,f:HF,col:s==='diagonal'?best(base,[ac,mix(ac,'#ffffff',.4),mix(ac,'#ffffff',.6),tc],5.5):s==='schatten'&&!light?mix(ac,'#ffffff',.72):tc,out:s==='diagonal'}));
 if(D.card)A.push({id:'karte',cap:(sq?92:130)*k,gap:20*k,draw(y){const z=(sq?92:130)*k,kx=al==='center'?X-z*.36:X+10;g.save();g.translate(kx,y);g.rotate(.1);mark(-4,-4,z*.72+8,z+8);box(-4,-4,z*.72+8,z+8,13,alpha(tc,.55));box(0,0,z*.72,z,10,D.card);g.restore()}});
 if(D.s2)A.push({id:'datum',s:D.s2,cap:30*k,gap:30*k,f:BC,col:tc});
 const duo=!line&&!D.solo&&(s==='panel'||s==='diagonal')&&(D.names||[]).length===2; // Partien: Wappen groß in die Spalte
 const B=[],nameCap=(sq?58:72)*k,fw=s==='panel'||s==='diagonal';const nmax=fw?(s==='diagonal'?W*.4:cw):bw;
 if(D.pre)B.push({id:'vorname',s:D.pre,cap:30*k,gap:20*k,f:BM,col:tc});
 for(const n of D.names||[])B.push({id:'name'+B.length,s:up(n),cap:Math.min(nameCap,fit(up(n),nameCap,nmax,BC)),gap:26*k,f:BC,col:tc});
 for(const l of D.info||[])B.push({id:'info',s:l,cap:(sq?24:28)*k*(D.solo?1.35:1),gap:20*k,f:BM,col:s==='panel'?ac:tc});
 if(D.bar&&!line&&D.shape!=='score'){B.push({cap:0,gap:14*k,draw(){}});B.push(fw?mini(X,nmax,86*k,al,tc,ac,base):wide(M,bw,110*k,tc,ac,base))}
 if(D.shape==='score'&&D.scorers.length){B.push({id:'tore',s:tr('Tore'),cap:24*k,gap:18*k,f:BC,col:ac});const n=sq?3:6;D.scorers.slice(0,n).forEach((t,i)=>B.push({id:'tore',s:t+(i===n-1&&D.scorers.length>n?' …':''),cap:30*k,gap:18*k,f:BM,col:tc}))}
 if(D.foot&&!(line&&sq))B.push({cap:0,gap:10,draw(){}},{id:'ort',s:D.foot,cap:20*k,gap:0,f:BM,col:tc});
 if(s==='panel'&&!D.bar&&!duo)B.push({cap:0,gap:26*k,draw(){}},{id:'wappen2',cap:64*k,gap:0,draw:y=>crests(X,y,64*k,al,base)});
 if(line){B.length=0;const sc=(sq?18:22)*k,rows=t=>wrap(t,sc,full?W-2*M-60:(s==='diagonal'?W*.4:cw),BM,full?2:3).forEach((l,i,a)=>B.push({id:'bank',s:l,cap:sc,gap:(i===a.length-1?22:12)*k,f:BM,col:tc}));
  if(D.bench){B.push({id:'bank',s:tr('Ersatzbank'),cap:24*k,gap:14*k,f:BC,col:s==='panel'?ac:tc});rows(D.bench)}
  if(D.coach&&!(D.view==='raster'))B.push({id:'trainer',s:tr('Trainer')+': '+D.coach,cap:sc,gap:18*k,f:BC,col:tc});
  if(!sq)B.push({id:'ort',s:D.foot,cap:20*k,gap:0,f:BM,col:tc});
  if(s==='panel'&&!sq)B.push({cap:0,gap:22,draw(){}},{id:'wappen2',cap:56*k,gap:0,draw:y=>crests(X,y,56*k,al,base)})}
 while(B.length&&B[B.length-1].gap&&!B[B.length-1].draw)B[B.length-1].gap=0;
 const bh=high(B),bt=by-bh;
 const rect=D.photo&&D.photo.img&&!D.photo.cut;
 // Foto
 if(!full&&s==='verlauf'||!full&&s==='schatten'){
  const x0=W*(line?.4:.32),fh=line?H:bt+bh*.45;const c0=s==='schatten'?mix(PH,base,.35):PH;
  g.fillStyle=c0;g.fillRect(x0,0,W-x0,H);grad(x0,0,W*.98,0,x0-1,0,W-x0+1,H,base,[[0,1],[.12,.92],[1,0]]);
  if(D.bg){bgIn(0,0,W,H);grad(0,0,W,0,0,0,W,H,base,line?[[0,.95],[.42,.8],[.8,.12],[1,.04]]:[[0,.9],[.4,.66],[1,.06]])}
  if(s==='schatten')ghost(base);
  const px=W*(line?.46:.4),py=rect?0:line?H*.12:H*.07;
  if(D.photo)person(D.photo,rect?x0:px,py,rect?W-x0:W-px+20,rect?(line?H:Math.max(fh,H*.8)):fh-py,c0);else away2(px,top+130,W-px-40,bt-top-160,c0);
  if(rect)grad(x0-1,0,x0+W*.34,0,x0-1,0,W*.34+1,H,base,[[0,1],[.2,.85],[1,0]]);
  if(!line)grad(0,H,0,bt-190*k,0,bt-190*k,W,H-bt+190*k,base,[[0,1],[Math.min(.86,bh/(H-bt+190*k)+.16),.93],[1,0]]);else grad(0,H,0,H*.72,0,H*.72,W,H*.28+1,base,[[0,.9],[1,0]])}
 if(!full&&s==='voll'){ // Foto über die ganze Fläche, nur hinter der Schrift abgedunkelt oder aufgehellt
  g.fillStyle=PH;g.fillRect(0,0,W,H);bgIn(0,0,W,H);
  if(rect)person(D.photo,0,0,W,H,PH);else if(D.photo)person(D.photo,W*(line?.46:.4),H*.1,W-W*(line?.46:.4)+20,line?H*.9:bt+bh*.45-H*.1,PH);
  grad(0,0,W,0,0,0,W,H,base,line?[[0,.86],[.4,.7],[.72,.12],[1,0]]:[[0,.74],[.4,.5],[.75,.08],[1,0]]);
  if(!line)grad(0,H,0,bt-190*k,0,bt-190*k,W,H-bt+190*k,base,[[0,.95],[Math.min(.86,bh/(H-bt+190*k)+.1),.78],[1,0]]);
  if(!D.bg&&!D.photo)away2(W*.4,top+130,W*.56,bt-top-160,PH)}
 if(full&&s!=='panel'&&s!=='poster')bgIn(0,0,W,H,s==='voll'?.55:.72);
 if(full&&s==='schatten')ghost(base);
 if(!full&&s==='diagonal'){
  const a=W*.65,b=W*.455;g.save();poly([[b,H],[W,H],[W,0],[a,0]]);g.clip();g.fillStyle=PH;g.fillRect(0,0,W,H);bgIn(b,0,W-b,H);grad(b,0,W*.86,0,0,0,W,H,mix(P.glow,'#000000',.45),[[0,.75],[1,0]]);
  if(D.photo)person(D.photo,rect?b:W*.5,rect?0:H*.14,rect?W-b:W*.54,rect?H:H*.86,PH);else away2(W*.6,H*.25,W*.36,H*.5,PH);
  g.restore();g.beginPath();g.moveTo(b,H);g.lineTo(a,0);g.lineWidth=8;g.strokeStyle=light?tc:'#ffffff';g.stroke()}
 if(s==='diagonal'&&duo&&D.photo)A.shift();
 const ye=stack(A,X,ty,col,al);
 if(!line&&(s==='panel'||s==='diagonal')){const gp=bt-ye,cwid=s==='diagonal'?W*.4:cw;if(duo&&!D.photo);else if(duo){const z=Math.min(cwid*.46,gp*.62);if(z>60)mov('wappen2',()=>crests(X,ye+(gp-z)/2,z,al,base))}else if(gp>240&&D.photo){const c=Math.min(gp*.6,330);mov('schrift',()=>txt(up(D.ghost),X,ye+(gp-c)/2,c,cwid*.95,{f:BC,col:alpha(tc,.09),al}))}}
 if(line){const h=bt-ye-(sq?14:34)*k,y=ye+6;
  if(D.view==='feld'){const o=P;P={...P,bg:base,fg:tc,ac,bg2:mix(base,tc,.13)};pitch(s==='panel'?96:M,y,s==='panel'?W-192:W-2*M,h);P=o}
  else if(D.view==='raster')raster(s==='panel'?96:M,y,s==='panel'?W-192:W-2*M,h,base,tc,ac,PH);
  else names(s==='panel'?X-cw*.42:X,y,s==='diagonal'?W*.42:s==='panel'?cw*.92:W*.46,h,tc,s==='panel'?ac:s==='schatten'?best(base,[ac,mix(ac,'#ffffff',.4)],4.5):tc)}
 stack(B,X,bt,full?W-2*M:nmax,al);
}
function ghost(base){const t=up(D.ghost),c=fit(t,H*.42,W*.94,BC);mov('schrift',()=>txt(t,24,H*.34,c,W*.96,{f:BC,col:alpha(P.fg,.09),top:1}))}
function away2(x,y,w,h,back){const o=P;P={...P,bg:back};if(D.solo){mov('verein',()=>crest(D.club,x+w/2,y+h/2,Math.min(h*.6,w*.9)));P=o;return}const s=Math.min(h*.36,w*.62);mov('heim',()=>crest(D.home,x+w/2,y+h/2-s*.6,s));mov('gast',()=>crest(D.away,x+w/2,y+h/2+s*.6,s));P=o}
function names(x,y,w,h,tc,nc){mov('namen',()=>names0(x,y,w,h,tc,nc),{t:1})}
function names0(x,y,w,h,tc,nc){const l=D.lineup,rh=h/l.length,cap=Math.min(H>1500?46:36,rh*.58),nw=cap*1.9;l.forEach((p,i)=>{if(!p)return;const cy=y+i*rh+(rh-cap)/2;txt(p.no,x,cy+cap*.12,cap*.76,nw*.8,{f:BM,col:nc});
 const f=p.first?p.first+' ':'';g.font=font(BM,cap/ratio(BM));let fw=g.measureText(f).width;const c=p.capt?' (C)':'';g.font=font(BC,cap/ratio(BC));const lw=g.measureText(up(p.last)+c).width,show=fw+lw<=w-nw;if(show)txt(f,x+nw,cy,cap,9999,{f:BM,col:tc});else fw=0;txt(up(p.last)+c,x+nw+fw,cy,cap,w-nw-fw,{f:BC,col:tc})})}
function raster(x,y,w,h,base,tc,ac,PH){mov('raster',()=>{mark(x,y,w,h);raster0(x,y,w,h,base,tc,ac,PH)})}
function raster0(x,y,w,h,base,tc,ac,PH){
 const l=D.lineup.slice();if(D.coach)l.push({no:'',last:D.coach,name:D.coach,trainer:1});const n=l.length,cols=H>1500?3:4,rows=Math.ceil(n/cols),gp=16,cwid=(w-gp*(cols-1))/cols,ch=(h-gp*(rows-1))/rows,nh=Math.min(56,ch*.26);
 l.forEach((p,i)=>{if(!p)return;const r=i/cols|0,inRow=Math.min(cols,n-r*cols),cx=x+(i%cols)*(cwid+gp)+(cols-inRow)*(cwid+gp)/2,cy=y+r*(ch+gp),ih=ch-nh;
  g.save();g.beginPath();g.roundRect(cx,cy,cwid,ch,12);g.clip();g.fillStyle=mix(PH,base,.25);g.fillRect(cx,cy,cwid,ch);
  if(p.img){const cut=p.cut,q=Math.max(cwid/p.img.width,cut?0:ih/p.img.height)*(cut?.8:1)*(p.zoom||1),iw=p.img.width*q,h2=p.img.height*q;g.drawImage(p.img,cx+(cwid-iw)/2,cut?cy+ih*.06:cy+(ih-h2)*(p.oy==null?.2:p.oy),iw,h2)}
  else if(p.trainer){g.fillStyle=alpha(tc,.35);g.beginPath();g.arc(cx+cwid/2,cy+ih*.4,ih*.2,0,7);g.fill();g.beginPath();g.ellipse(cx+cwid/2,cy+ih*1.08,ih*.44,ih*.42,0,0,7);g.fill()}
  else shirt(cx+cwid/2,cy+ih*.07,Math.min(cwid*.9,ih*.86),p.no,'',mix(PH,base,.25));
  const nb=tc;g.fillStyle=nb;g.fillRect(cx,cy+ih,cwid,nh);const on=best(nb,[base],4.5),cap=nh*.42;txt(p.trainer?tr('Trainer'):p.no,cx+12,cy+ih+(nh-cap)/2,cap*(p.trainer?.8:1),cwid*.3,{f:BM,col:on});const off=p.trainer?cwid*.3+18:cap*2.1+8;txt(up(p.last)+(p.capt?' (C)':''),cx+off,cy+ih+(nh-cap)/2,cap,cwid-off-10,{f:BC,col:on});g.restore()})}
