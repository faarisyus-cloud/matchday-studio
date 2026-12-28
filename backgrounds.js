// Hintergrundbilder: drei gezeichnete Motive und das Einmischen in die Vereinsfarbe.
// Fotos aus bg/ (mit KI erzeugt, ohne Personen und Logos)
const MOTIF_FOTOS=['flutlicht','dorfplatz','kabine','rauch','ball','tunnel','eckfahne','tornetz','schuhe','regen','winter','konfetti','bank','kurve','pokal','streifen'];
const MOTIFS={flutlicht:'Flutlicht',dorfplatz:'Dorfplatz',kabine:'Kabine',rauch:'Rauch',ball:'Ball',tunnel:'Tunnel',eckfahne:'Eckfahne',tornetz:'Tornetz',schuhe:'Schuhe',regen:'Regen',winter:'Winter',konfetti:'Konfetti',bank:'Trainerbank',kurve:'Fankurve',pokal:'Pokal',streifen:'Lichtstreifen',stadion:'Stadion',fans:'Fans',rasen:'Rasen',wappen:'Wappen',muster:'Wappen-Muster'}; // die beiden letzten zeichnet app.js aus dem Vereinswappen
const motifCache={};
function motif(k){
 if(motifCache[k])return motifCache[k];
 const c=document.createElement('canvas'),w=c.width=1200,h=c.height=1600,q=c.getContext('2d');let n=7;const rnd=()=>(n=(n*16807)%2147483647)/2147483647;
 const pg=(p,f)=>{q.beginPath();p.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();q.fillStyle=f;q.fill()};
 const lin=(y0,y1,...s)=>{const l=q.createLinearGradient(0,y0,0,y1);s.forEach((v,i)=>l.addColorStop(i/(s.length-1),v));return l};
 const glow=(x,y,r,a)=>{const l=q.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,`rgba(255,255,255,${a})`);l.addColorStop(.25,`rgba(255,255,255,${a*.35})`);l.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=l;q.fillRect(x-r,y-r,2*r,2*r)};
 if(k==='stadion'){
  q.fillStyle=lin(0,760,'#0c1420','#2c4058','#8ba0b8');q.fillRect(0,0,w,h);
  for(let i=0;i<26;i++){const x=rnd()*w,y=90+rnd()*430,r=90+rnd()*170;q.fillStyle='rgba(190,205,225,.05)';q.beginPath();q.ellipse(x,y,r*1.7,r*.32,0,0,7);q.fill()}
  const crowd=(p,rows,x0,x1,top,bot)=>{q.save();pg(p,'#1b2531');q.clip();for(let r=0;r<rows;r++)for(let x=x0;x<x1;x+=11){const t=(x-x0)/(x1-x0),a=top(t),b=bot(t),y=a+(b-a)*(r+.5)/rows,v=60+rnd()*150|0,s=2.6+rnd()*2.4;q.fillStyle=`rgb(${v},${v+6},${v+14})`;q.beginPath();q.arc(x+rnd()*6,y+rnd()*4,s,0,7);q.fill()}
   q.fillStyle='rgba(8,12,18,.55)';for(const f of[.46,.5])for(let x=x0;x<x1;x+=6){const t=(x-x0)/(x1-x0);q.fillRect(x,top(t)+(bot(t)-top(t))*f,7,9)}q.restore()};
  crowd([[330,640],[870,640],[870,880],[330,880]],17,330,870,()=>640,()=>880);
  crowd([[0,420],[340,640],[340,880],[0,1090]],24,0,340,t=>420+220*t,t=>1090-210*t);
  crowd([[1200,420],[860,640],[860,880],[1200,1090]],24,860,1200,t=>640-220*t,t=>880+210*t);
  pg([[0,250],[390,560],[810,560],[1200,250],[1200,400],[850,630],[350,630],[0,400]],'#111923');pg([[0,372],[352,606],[848,606],[1200,372],[1200,400],[850,630],[350,630],[0,400]],'#c9d4e0');
  for(let i=0;i<9;i++){const x=390+i*52.5;q.fillStyle='#fff';q.fillRect(x-9,596,18,7);glow(x,600,46,.5)}
  pg([[340,880],[860,880],[1200,1090],[1200,1130],[866,906],[334,906],[0,1130],[0,1090]],'#e6ecf2');
  for(let i=0;i<9;i++){q.fillStyle=i%2?'#17202a':'#8794a3';q.fillRect(346+i*57,884,44,17)}
  q.save();q.beginPath();q.moveTo(334,906);q.lineTo(866,906);q.lineTo(1200,1130);q.lineTo(1200,h);q.lineTo(0,h);q.lineTo(0,1130);q.closePath();q.clip();
  let y=906,d=14;for(let i=0;y<h;i++){q.fillStyle=i%2?'#4c7a4d':'#3e693f';q.fillRect(0,y,w,d+1);y+=d;d*=1.27}
  q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=5;q.beginPath();q.moveTo(0,1190);q.lineTo(w,1190);q.stroke();q.beginPath();q.ellipse(600,1190,250,74,0,0,7);q.stroke();q.lineWidth=3;q.strokeRect(470,914,260,40);q.lineWidth=4;q.beginPath();q.moveTo(554,922);q.lineTo(554,880);q.lineTo(646,880);q.lineTo(646,922);q.stroke();
  q.fillStyle=lin(906,h,'rgba(255,255,255,.12)','rgba(0,0,0,.45)');q.fillRect(0,900,w,h);q.restore();
  for(const s of[1,-1]){const X=a=>s>0?a:w-a;q.fillStyle='#0b1119';q.fillRect(X(128)-6,140,12,250);for(let r=0;r<3;r++)for(let i=0;i<4;i++){q.fillStyle='#fff';q.beginPath();q.arc(X(83+i*30),80+r*28,10,0,7);q.fill()}glow(X(128),108,420,.75);
   const l=q.createLinearGradient(X(128),108,X(620),1250);l.addColorStop(0,'rgba(255,255,255,.2)');l.addColorStop(1,'rgba(255,255,255,0)');pg([[X(128),100],[X(480),1250],[X(860),1200]],l)}
 }
 if(k==='fans'){
  q.fillStyle=lin(0,h,'#1a2430','#7f93a8','#dfe7ef','#4a5868');q.fillRect(0,0,w,h);glow(600,620,700,.8);
  for(let i=0;i<40;i++){const x=rnd()*w,y=150+rnd()*650,r=80+rnd()*170;const l=q.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,'rgba(255,255,255,.12)');l.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=l;q.fillRect(x-r,y-r,2*r,2*r)}
  const flag=(x,y,s,a,c1,c2)=>{q.save();q.translate(x,y);q.rotate(a);q.fillStyle='#10161d';q.fillRect(-4*s,0,8*s,620*s);for(let j=0;j<2;j++){q.beginPath();q.moveTo(0,j*85*s);q.bezierCurveTo(110*s,(j*85-50)*s,190*s,(j*85+55)*s,310*s,(j*85-8)*s);q.lineTo(310*s,(j*85+77)*s);q.bezierCurveTo(190*s,(j*85+140)*s,110*s,(j*85+35)*s,0,(j*85+85)*s);q.fillStyle=j?c2:c1;q.fill()}q.restore()};
  flag(190,330,1.15,-.12,'#33475c','#c4d0dc');flag(880,250,1,.14,'#c4d0dc','#33475c');flag(560,470,.75,-.05,'#536a82','#dbe3ea');
  const cols=['#66788b','#3f4e5e','#232e39','#0d1319'];
  cols.forEach((col,r)=>{const s=.62+r*.26,yy=820+r*190;for(let x=-40-r*30;x<w+60;x+=104*s){const cx=x+rnd()*26,cy=yy+rnd()*50,R=33*s;q.fillStyle=col;q.strokeStyle=col;q.lineCap='round';q.lineJoin='round';
   q.beginPath();q.arc(cx,cy,R,0,7);q.fill();q.beginPath();q.ellipse(cx,cy+R*3.3,R*1.75,R*2.4,0,0,7);q.fill();q.fillRect(cx-R*1.75,cy+R*3,R*3.5,900);
   const m=rnd();q.lineWidth=R*.62;if(m<.34){for(const e of[-1,1]){q.beginPath();q.moveTo(cx+e*R*1.3,cy+R*1.9);q.lineTo(cx+e*R*2,cy+R*.1);q.lineTo(cx+e*R*1.75,cy-R*2.3);q.stroke()}q.fillStyle=r<2?'#e9eef3':'#8fa0b1';q.beginPath();q.moveTo(cx-R*2.3,cy-R*2.8);q.quadraticCurveTo(cx,cy-R*1.9,cx+R*2.3,cy-R*2.8);q.lineTo(cx+R*2.3,cy-R*1.9);q.quadraticCurveTo(cx,cy-R*1,cx-R*2.3,cy-R*1.9);q.fill()}
   else if(m<.62){const e=m<.48?1:-1;q.beginPath();q.moveTo(cx+e*R*1.3,cy+R*1.9);q.lineTo(cx+e*R*1.9,cy);q.lineTo(cx+e*R*1.5,cy-R*2.4);q.stroke();q.beginPath();q.arc(cx+e*R*1.5,cy-R*2.6,R*.42,0,7);q.fill()}}});
  q.fillStyle=lin(1200,h,'rgba(0,0,0,0)','rgba(0,0,0,.6)');q.fillRect(0,1200,w,400);
 }
 if(k==='rasen'){
  for(let i=0;i<8;i++){q.fillStyle=i%2?'#56835a':'#416b46';q.fillRect(0,i*200,w,200)}
  for(let i=0;i<26000;i++){const x=rnd()*w,y=rnd()*h;q.strokeStyle=rnd()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.1)';q.lineWidth=1.6;q.beginPath();q.moveTo(x,y);q.lineTo(x+rnd()*6-3,y-6-rnd()*8);q.stroke()}
  q.strokeStyle='rgba(255,255,255,.88)';q.lineWidth=20;q.beginPath();q.moveTo(0,800);q.lineTo(w,800);q.stroke();q.beginPath();q.arc(700,800,390,0,7);q.stroke();q.fillStyle='#fff';q.beginPath();q.arc(700,800,24,0,7);q.fill();
  const l=q.createRadialGradient(700,700,200,600,800,1100);l.addColorStop(0,'rgba(255,255,255,.18)');l.addColorStop(.5,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(0,0,0,.6)');q.fillStyle=l;q.fillRect(0,0,w,h);
 }
 return motifCache[k]=c}
// Bild in eine Fläche legen und in die Vereinsfarbe tauchen
function bgIn(x,y,w,h,veil=0){const b=D.bg;if(!b)return;const im=b.img,r=Math.max(w/im.width,h/im.height)*b.z,iw=im.width*r,ih=im.height*r;
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const rx=iw-w,auto=D.shape==='lineup'&&D.view==='liste'&&w===W&&rx>1?Math.max(0,.5-.24*w/rx):.5,bx=b.x==null?auto:b.x; // ohne eigene Einstellung: Bildmitte neben die Namen
 b.box={x:bx,rx,ry:ih-h};g.drawImage(im,x-rx*bx,y+(h-ih)*b.y,iw,ih);
 g.globalCompositeOperation='color';g.fillStyle=alpha(P.glow,b.tint);g.fillRect(x,y,w,h);g.globalCompositeOperation='source-over';
 g.fillStyle=alpha(P.glow,b.tint*.22);g.fillRect(x,y,w,h);if(veil){g.fillStyle=alpha(P.bg,veil);g.fillRect(x,y,w,h)}g.restore()}
