// Stil Poster: Name hochkant und riesig, Spieler freigestellt davor, Rauch in Vereinsfarbe, dazu ein kleines zweites Foto.
let smokeImg,smokeCv,wordCv;
function smokeMask(){ // Wolken aus geglättetem Zufall, nur einmal berechnet
 if(smokeImg)return smokeImg;const w=216,h=384,c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d'),d=q.createImageData(w,h);let n=11;const rnd=()=>(n=(n*16807)%2147483647)/2147483647;
 const oct=[[72,.5],[34,.27],[15,.15],[6,.08]].map(([s,a])=>{const cw=Math.ceil(w/s)+2,ch=Math.ceil(h/s)+2;return{s,a,cw,v:Array.from({length:cw*ch},rnd)}}),e=t=>t*t*(3-2*t);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0;for(const o of oct){const X=x/o.s,Y=y/o.s,i=X|0,j=Y|0,a=e(X-i),b=e(Y-j),k=j*o.cw+i;v+=o.a*((o.v[k]*(1-a)+o.v[k+1]*a)*(1-b)+(o.v[k+o.cw]*(1-a)+o.v[k+o.cw+1]*a)*b)}
  d.data[(y*w+x)*4+3]=255*Math.min(1,Math.max(0,(v-.36)*2.7))}
 q.putImageData(d,0,0);return smokeImg=c}
function smoke(col,a,x,y,w,h){const m=smokeMask();if(!smokeCv){smokeCv=document.createElement('canvas');smokeCv.width=m.width;smokeCv.height=m.height}const q=smokeCv.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(m,0,0);q.globalCompositeOperation='source-in';q.fillStyle=col;q.fillRect(0,0,m.width,m.height);
 g.save();g.globalAlpha=a;g.imageSmoothingQuality='high';g.drawImage(smokeCv,x,y,w,h);g.restore()}
function posterCols(){const light=lum(P.bg)>.3,base=light?P.bg:mix(P.bg,'#04060a',lum(P.bg)>.04?.72:.4),tc=TY&&TY.c2||(light?P.fg:'#ffffff');
 const main=P.glow,sat=mix(main,hex(rgb(main).map(v=>v*255/Math.max(...rgb(main),1))),.6),word=light?best(base,[P.ac,P.fg],2.2):best(base,[main,sat,mix(sat,'#ffffff',.15),mix(sat,'#ffffff',.3),mix(sat,'#ffffff',.5)],4.2);
 return{light,base,tc,word,fog:light?mix(base,lum(base)>.8?main:'#000000',.24):sat}}
function posterBg(c){g.fillStyle=c.base;g.fillRect(0,0,W,H);
 if(D.bg){bgIn(0,0,W,H,.3);g.fillStyle=alpha(c.base,.5);g.fillRect(0,0,W,H)}
 smoke(c.fog,D.bg?.45:c.light?.72:.95,-W*.1,-H*.05,W*1.25,H*1.15);
 const q=g.createRadialGradient(W*.6,H*.42,W*.2,W*.6,H*.42,H*.72);q.addColorStop(0,alpha(c.base,0));q.addColorStop(1,alpha(c.base,.82));g.fillStyle=q;g.fillRect(0,0,W,H);
 let n=5;const rnd=()=>(n=(n*16807)%2147483647)/2147483647;for(let i=0;i<34;i++){const x=rnd()*W,y=rnd()*H,r=1.5+rnd()*4;g.fillStyle=alpha(c.light?c.tc:c.word,.2+rnd()*.5);g.beginPath();g.ellipse(x,y,r,r*.6,rnd()*3,0,7);g.fill()}}
// Wort von unten nach oben; x linke Kante der Buchstaben, y0..y1 Länge
function posterWord(s,x,y0,y1,cap,c){return mov('wort',()=>posterWord0(s,x,y0,y1,cap,c),{t:1})}
function posterWord0(s,x,y0,y1,cap,c){s=up(s);const L=y1-y0,h=fit(s,cap,L,ST.h),pad=40,w=Math.ceil(h+2*pad+h*.35),l=Math.ceil(L+2*pad);
 if(!wordCv)wordCv=document.createElement('canvas');wordCv.width=l;wordCv.height=w;const G=g;g=wordCv.getContext('2d');
 txt(s,pad,w-pad-h,h,L+4,{f:ST.h,col:c.word});g.globalCompositeOperation='source-atop';smoke(c.light?'#ffffff':c.base,c.light?.28:.42,-l*.1,-w,l*1.2,w*3);g.globalCompositeOperation='source-over';g=G;
 g.save();g.translate(x-w+pad+h,y1+pad);g.rotate(-Math.PI/2);mark(pad,w-pad-h,l-2*pad,h);g.drawImage(wordCv,0,0);g.restore();return h}
function posterShot(im,x,y,w,h,c){g.save();g.translate(x+w/2,y+h/2);g.rotate(.045);mark(-w/2-9,-h/2-9,w+18,h+18);g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=34;g.shadowOffsetY=10;g.fillStyle='#ffffff';g.fillRect(-w/2-9,-h/2-9,w+18,h+18);g.shadowColor='transparent';g.fillStyle=c.base;g.fillRect(-w/2,-h/2,w,h);
 g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();const r=Math.max(w/im.width,h/im.height),iw=im.width*r,ih=im.height*r;g.drawImage(im,-iw/2,-h/2+(h-ih)*.3,iw,ih);g.restore()}
// Foto mit eigenem Hintergrund: links und unten weich auslaufen lassen
function posterPhoto(p,x,h){if(!wordCv)wordCv=document.createElement('canvas');const w=W-x,G=g;h=Math.round(h);wordCv.width=w;wordCv.height=h;g=wordCv.getContext('2d');person(p,0,0,w,h);g.globalCompositeOperation='destination-in';
 for(const[a,b,c,d,e]of[[0,0,w,0,.4],[0,h,0,0,.3]]){const q=g.createLinearGradient(a,b,c,d);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(e,'#000');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,w,h)}g=G;mark(x,0,w,h);g.drawImage(wordCv,x,0)}
function drawPoster(){
 const story=D.fmt==='story',sq=D.fmt==='quad',k=story?1.18:sq?.84:1,M=60,line=D.shape==='lineup',score=D.shape==='score',c=posterCols(),{base,tc}=c;
 P={...P,bg:base,fg:tc,ac:c.word};
 const top=story?150:sq?48:60,bot=H-(story?170:sq?48:60),ph=D.photo&&!D.photo.none?D.photo:null,rect=ph&&ph.img&&!ph.cut,names_=D.names||[],person1=!line&&!score&&!D.duo&&!D.solo&&names_.length;
 posterBg(c);
 // Texte unten
 const B=[],neu=D.tpl==='neu',bw=W-2*M,add=(id,s,cap,gap,f,col=tc,o={})=>s&&B.push({id,s,cap:Math.min(cap,fit(s,cap,bw,f)),gap,f,col,...o});
 const bar=y=>{mark(M,y,150*k,8);g.fillStyle=c.word;g.fillRect(M,y,150*k,8)};
 if(line){for(const l of D.bench?wrap(tr('Ersatzbank')+': '+D.bench,20*k,bw,BM,2):[])add('bank',l,20*k,14*k,BM);if(D.coach)add('trainer',tr('Trainer')+': '+D.coach,20*k,14*k,BC);if(!sq)add('ort',D.foot,20*k,0,BM)}
 else{
  const big=headUp(D.big,true),full=[D.pre,...names_].filter(Boolean).join(' ');
  B.push({id:'strich',cap:8,gap:24*k,draw:bar});
  if(neu){add('titel',big,38*k,22*k,BC);add('vorname',D.pre,34*k,18*k,BM);const n=up(names_[0]||D.lab);add('name',n,(sq?96:124)*k,28*k,ST.h)}
  else{if(!score&&!D.duo)add('zeile',up(D.lab),32*k,22*k,BC);add('titel',big,(sq?104:score?170:132)*k,28*k,ST.h);add('datum',D.s2,30*k,24*k,BM);
   if(names_.length===2)add('name',up(names_.join(D.duo?'  –  ':'  –  ')),46*k,22*k,BC);else add('name',up(full),46*k,22*k,BC)}
  if(score&&D.scorers.length)wrap(tr('Tore')+': '+D.scorers.join(', '),26*k,bw,BM,2).forEach(l=>add('tore',l,26*k,18*k,BM));
  for(const l of D.info||[])add('info',l,(D.solo?34:26)*k,18*k,BM);
  if(D.bar&&!score){B.push({cap:0,gap:8*k,draw(){}});B.push(wide(M,bw,100*k,tc,c.word,base))}
  add('ort',D.foot,21*k,0,BM)}
 while(B.length&&B[B.length-1].gap&&!B[B.length-1].draw)B[B.length-1].gap=0;
 const bt=bot-high(B),cs=(sq?84:104)*(story?1.15:1);
 // Großes blasses Wappen hinter allem
 mov('schatten',()=>{g.save();g.globalAlpha=.12;crest(D.club,W*.66,top+(bt-top)*.36,Math.min(W*.62,(bt-top)*.62));g.restore()});
 const word=person1?names_[0]:D.lab,wy1=line?bot-high(B)-26:bt-34*k,cap=line?(sq?130:170):sq?210:story?330:270;
 const px=line?W*(ph&&!ph.img?.66:.57):W*.17,pw=W*1.04-px,foot=line?H:Math.min(H,bt+(sq?150:210)*k);
 if(rect)mov('spieler',()=>posterPhoto(ph,line?W*.4:W*.2,line?H:Math.min(H,bt+210*k)));
 const wh=posterWord(word,M-6,top,wy1,cap,c);
 if(ph&&!rect){g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=50;person(ph,px,top+(sq?0:20),pw,foot-top-(sq?0:20),base);g.restore()}
 else if(!ph&&!line&&!(D.solo&&D.bg))away2(M+wh+30,top+(sq?60:90),W-M-wh-30-20,bt-top-(sq?80:120),base);
 // Unten abdunkeln, damit die Schrift lesbar bleibt
 {const y=bt-150*k,h=H-y;grad(0,H,0,y,0,y,W,h,base,[[0,1],[Math.min(.9,(H-bt)/h),line?.75:.86],[1,0]])}
 // Kopf rechts
 mov('verein',()=>crest(D.club,W-M-cs/2,top+cs/2,cs));
 if(line){const x=M+wh+44,y=top+(sq?0:10);names(x,y,W*.4,wy1-y,tc,c.light?tc:c.word)}
 // Zweites Foto
 if(ph&&ph.img2&&!line){const w=(sq?190:250)*(story?1.15:1),h=w*1.3;mov('foto',()=>posterShot(ph.img2,W-M-w,bt-h-(sq?0:10),w,h,c))}
 if(D.card){const z=(sq?110:150)*k;mov('karte',()=>{g.save();g.translate(W-M-z*.9,bt+10);g.rotate(.12);mark(0,0,z*.72,z);g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=24;box(0,0,z*.72,z,10,D.card);g.restore()})}
 stack(B,M,bt,bw,'left')}
