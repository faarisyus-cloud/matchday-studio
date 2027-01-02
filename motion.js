// Bewegte Tor-Grafik: zeichnet die fertige Vorlage Bild für Bild, jedes Teil kommt zu seiner Zeit herein.
// Gearbeitet wird mit denselben Teilen wie bei „Frei gestalten“ (siehe mov in frei.js).
const MO_LEN=5.2,MO_FLIP=2.5;
const moT=(t,a,d)=>Math.min(1,Math.max(0,(t-a)/d)),moOut=x=>1-(1-x)**3,moBack=x=>1+2.3*(x-1)**3+1.3*(x-1)**2;
// Lage eines Teils zur Zeit t: {x,y,s,a}
function moPart(id,t,H){const auf=(a,d,x,y)=>{const k=moOut(moT(t,a,d));return{x:x*(1-k),y:y*(1-k),a:moT(t,a,d*.6)}};
 if(/^(spieler|text)/.test(id)){const k=moBack(moT(t,.2,.62));return{x:620*(1-k),a:moT(t,.2,.2)}}
 if(id==='titel'){const k=moT(t,.95,.24);return{s:2.3-1.3*k*k,a:moT(t,.95,.12)}}
 if(id==='wort')return auf(.45,.6,0,H*.7);
 if(id==='schrift'||id==='schatten')return{a:moT(t,.5,.6)};
 if(id==='zeile'||id==='strich')return auf(1.3,.38,-260,0);
 if(/^(name|vorname)/.test(id))return auf(1.42,.38,-420,0);
 if(id==='info'||id==='ort')return auf(1.6,.38,-320,0);
 if(id==='foto')return auf(1.5,.45,0,300);
 if(id==='leiste'){if(t<MO_FLIP){const o=auf(1.85,.4,0,260);return o}const k=moT(t,MO_FLIP,.42);return{s:1+.16*Math.sin(Math.PI*k)*(1-k*.4)}}
 return null}
const MO_IDS=['spieler','spieler0','titel','wort','schrift','schatten','zeile','strich','name','name0','name1','name2','vorname','info','ort','foto','leiste'];
// d: fertige Angaben zum Bild, vor: Spielstand vor dem Tor ('' = keiner)
function moFrame(ctx,d,vor,t){const H_=FORMATS[d.fmt].h,m={...(d.mv||{})};
 for(const id of MO_IDS){const p=moPart(id,t,H_);if(!p)continue;const o=m[id]||{};m[id]={...o,x:(o.x||0)+(p.x||0),y:(o.y||0)+(p.y||0),s:(o.s||1)*(p.s||1),a:p.a==null?1:p.a}}
 const q={...d,mv:m};if(vor&&t<MO_FLIP)q.bar=vor;if(d.bg)q.bg={...d.bg,z:(d.bg.z||1)*(1+.16*(1-moOut(moT(t,0,2.4))))};if(d.ex)q.ex=d.ex.map(e=>({...e,a:moT(t,1.6,.4)}));
 const w=moT(t,1.19,.5),z=w>0&&w<1?(1-w)*16:0;ctx.save();if(z){const s=1+z/260;ctx.translate(540*(1-s)+Math.sin(t*95)*z,H_/2*(1-s)+Math.cos(t*81)*z);ctx.scale(s,s)}draw(ctx,q);ctx.restore();
 if(w>0&&w<1){ctx.fillStyle=`rgba(255,255,255,${(.75*(1-w)**2).toFixed(3)})`;ctx.fillRect(0,0,1080,H_)}
 moKonf(ctx,d,t,H_)}
function moKonf(ctx,d,t,H_){const a=t-MO_FLIP;if(a<0||a>2.6)return;const c=['#ffffff',...d.club.c,d.way.ac];ctx.save();for(let i=0;i<90;i++){const r=n=>{const v=Math.sin(i*127.1+n*311.7)*43758.5453;return v-Math.floor(v)},l=i%2,vx=(l?-1:1)*(160+r(1)*780),vy=-(700+r(2)*1150),x=(l?1100:-20)+vx*a*(1-a*.14),y=H_*.72+vy*a+620*a*a;if(y>H_+30)continue;
  ctx.save();ctx.globalAlpha=Math.min(1,(2.6-a)*2);ctx.translate(x,y);ctx.rotate(r(3)*6+a*(r(4)*14-7));ctx.scale(1,Math.cos(a*(5+r(5)*8)));ctx.fillStyle=c[i%c.length];const s=20+r(6)*20;ctx.fillRect(-s/2,-s*.32,s,s*.64);ctx.restore()}ctx.restore()}
const moKann=()=>!!(window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream&&moTyp());
const moTyp=()=>['video/mp4;codecs=avc1.640028','video/mp4;codecs=avc1.42E028','video/mp4','video/webm;codecs=h264','video/webm;codecs=vp9','video/webm'].find(x=>{try{return MediaRecorder.isTypeSupported(x)}catch(e){return false}})||'';
