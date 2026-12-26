// Spieler freistellen: das Rechnen macht cutout/worker.js, hier sind Anzeige und Pinsel zum Nachbessern.
let man=null,manW=null,manOff=0,manN=0,manRaf;const manF=new Map(),man$=s=>document.querySelector(s);
const manWorker=()=>{clearTimeout(manOff);return manW||(manW=new Worker('cutout/worker.js?v=13'))};
const manKill=()=>{clearTimeout(manOff);if(manW)manW.terminate();manW=null};
const manCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// im: Foto mit Hintergrund. old: schon freigestelltes Bild samt Lage im Foto, dann geht es gleich mit dem Pinsel weiter
function manOpen(im,go,cb,old){const w=im.width,h=im.height,c=manCv(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);
 man={im,w,h,cb,O:x.getImageData(0,0,w,h),pic:c,x,z:1,ox:0,oy:0,mode:'weg',size:22,undo:[],st:'ask'};man$('#man').hidden=false;document.body.style.overflow='hidden';
 if(old){x.clearRect(0,0,w,h);x.drawImage(old.im,old.at[0],old.at[1]);man.P=x.getImageData(0,0,w,h);man.st='edit'}manUI();if(old)requestAnimationFrame(manFit);if(go&&!old)manRun();else man$('#manb .btn:last-child').focus({preventScroll:true})}
function manClose(){const b=man&&man.st==='busy';if(man){man.pic.width=0;man$('#manv').width=0}man=null;manF.clear();man$('#man').hidden=true;document.body.style.overflow='';if(b)manKill();else{clearTimeout(manOff);manOff=setTimeout(manKill,45e3)}}
function manUI(t){const s=man.st,b=(a,l,k)=>`<button class="btn${k?'':' alt'}" data-a="${a}">${tr(l)}</button>`;
 man$('#manhint').textContent=tr(t||{ask:'Soll die App den Hintergrund wegschneiden? Dein Foto bleibt dabei auf diesem Gerät.',edit:man.mode==='weg'?'Wisch weg, was nicht zum Spieler gehört. Mit zwei Fingern vergrößern.':'Wisch über Stellen, die fehlen. Mit zwei Fingern vergrößern.',busy:'Einen Moment …',err:''}[s]);
 man$('#mant').hidden=s!=='edit';document.querySelectorAll('[data-a=manmode]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.v===man.mode));man$('#manundo').disabled=!man.undo.length;
 man$('#manb').innerHTML=s==='busy'?b('mankeep','Abbrechen'):s==='edit'?b('manraw','Original behalten')+b('manok','Fertig',1):b('mankeep','So lassen')+b('mango',s==='err'?'Nochmal':'Freistellen',1);man$('#man').setAttribute('aria-busy',s==='busy');manDraw()}
function manRun(){const m=man,id=++manN,fail=t=>{if(man!==m||manN!==id)return;m.st='err';manUI(t)};m.st='busy';manUI('Das Freistellen wird geladen. Beim ersten Mal dauert das etwas.');
 let k;try{k=manWorker()}catch{return fail('Auf diesem Gerät klappt das Freistellen leider nicht.')}
 k.onerror=()=>{manKill();fail('Das Freistellen konnte nicht geladen werden. Prüfe deine Internetverbindung.')};
 k.onmessage=e=>{const q=e.data;if(q.id!==id||man!==m)return;if(q.step)return void(man$('#manhint').textContent=tr(['','Der Spieler wird gesucht …','Die Umrisse werden genauer …','Die Kanten werden sauber gemacht …'][q.step]));
  if(q.none)return fail('Hier konnte die App keinen Spieler finden. Nimm am besten ein Foto, auf dem er groß zu sehen ist.');if(q.err){manKill();return fail(/fetch|network|load|404|status/i.test(q.err)?'Das Freistellen konnte nicht geladen werden. Prüfe deine Internetverbindung.':'Auf diesem Gerät klappt das Freistellen leider nicht.')}
  for(let i=0;i<q.al.length;i++)q.col[i*4+3]=q.al[i];m.P=new ImageData(q.col,m.w,m.h);m.x.putImageData(m.P,0,0);m.st='edit';manUI();requestAnimationFrame(manFit)};
 k.postMessage({id,d:m.O.data,w:m.w,h:m.h})}
// Lage des Bildes in der Anzeige, in Punkten der Zeichenfläche
function manAt(){const v=man$('#manv'),f=Math.min(v.width/man.w,v.height/man.h)*man.z;return{f,x:v.width/2+man.ox*v.width-man.w*f/2,y:v.height/2+man.oy*v.width-man.h*f/2}}
// Anzeige so vergrößern, dass der freigestellte Spieler sie ausfüllt
function manFit(){if(!man||!man.P)return;const b=manBox();if(!b)return;const v=man$('#manv'),r=v.parentNode.getBoundingClientRect(),W=r.width,H=r.height,f=Math.min(W/man.w,H/man.h),z=Math.min(4,Math.max(1,Math.min(W*.92/(b[2]*f),H*.92/(b[3]*f))));man.z=z;man.ox=-(b[0]+b[2]/2-man.w/2)*f*z/W;man.oy=-(b[1]+b[3]/2-man.h/2)*f*z/W;manDraw()}
function manBox(){const{w,h,P}=man,d=P.data;let a=w,b=h,e=-1,f=-1;for(let i=0;i<w*h;i++)if(d[i*4+3]>12){const x=i%w,y=i/w|0;if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}return e-a<20||f-b<20?null:[a,b,e-a+1,f-b+1]}
function manDraw(){cancelAnimationFrame(manRaf);manRaf=requestAnimationFrame(()=>{if(!man)return;const v=man$('#manv'),b=v.parentNode.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1),W=Math.max(1,Math.round(b.width*d)),H=Math.max(1,Math.round(b.height*d));if(v.width!==W||v.height!==H){v.width=W;v.height=H}
 const x=v.getContext('2d'),a=manAt(),w=man.w*a.f,h=man.h*a.f;x.clearRect(0,0,W,H);x.save();x.beginPath();x.rect(a.x,a.y,w,h);x.clip();
 if(man.P){const q=14*d;for(let j=Math.max(0,Math.floor(-a.y/q));j*q<h&&a.y+j*q<H;j++)for(let i=Math.max(0,Math.floor(-a.x/q));i*q<w&&a.x+i*q<W;i++){x.fillStyle=(i+j)%2?'#c9ccd1':'#eceef0';x.fillRect(a.x+i*q,a.y+j*q,q,q)}if(man.mode==='her'){x.globalAlpha=.4;x.drawImage(man.im,a.x,a.y,w,h);x.globalAlpha=1}}
 x.drawImage(man.pic,a.x,a.y,w,h);if(man.st==='busy'){x.fillStyle='rgba(16,18,22,.45)';x.fillRect(a.x,a.y,w,h)}x.restore();
 if(man.dot){x.beginPath();x.arc(man.dot.x,man.dot.y,man.size*d,0,7);x.lineWidth=3*d;x.strokeStyle='#14171c';x.stroke();x.lineWidth=1.5*d;x.strokeStyle='#fff';x.stroke()}})}
function manPos(e){const v=man$('#manv'),r=v.getBoundingClientRect();return{x:(e.clientX-r.left)*v.width/r.width,y:(e.clientY-r.top)*v.height/r.height}}
// Ein Tupfer mit weichem Rand
function manDab(px,py,r){const{w,h,P,O,mode}=man,x0=Math.max(0,Math.floor(px-r)),y0=Math.max(0,Math.floor(py-r)),x1=Math.min(w,Math.ceil(px+r)+1),y1=Math.min(h,Math.ceil(py+r)+1);if(x1<=x0||y1<=y0)return;
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const s=Math.min(1,Math.max(0,(r-Math.hypot(x-px,y-py))/(r*.3)));if(!s)continue;const i=(y*w+x)*4,d=P.data;if(mode==='weg')d[i+3]=Math.min(d[i+3],255*(1-s));else{const v=Math.max(d[i+3],255*s);if(v>d[i+3]||d[i+3]<255){d[i]=O.data[i];d[i+1]=O.data[i+1];d[i+2]=O.data[i+2]}d[i+3]=v}}
 man.x.putImageData(P,0,0,x0,y0,x1-x0,y1-y0)}
function manLine(a,b){const t=manAt(),d=Math.min(2,window.devicePixelRatio||1),r=Math.max(1.5,man.size*d/t.f),n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/t.f/(r*.3)));for(let i=a===b?0:1;i<=n;i++)manDab((a.x+(b.x-a.x)*i/n-t.x)/t.f,(a.y+(b.y-a.y)*i/n-t.y)/t.f,r)}
// Tippen auf eine zweite Person oder ein einzelnes Stück entfernt es ganz
function manPart(p){const{w,h,P}=man,t=manAt(),X=Math.floor((p.x-t.x)/t.f),Y=Math.floor((p.y-t.y)/t.f),d=P.data;if(X<0||Y<0||X>=w||Y>=h||d[(Y*w+X)*4+3]<100)return false;const seen=new Uint8Array(w*h),st=[Y*w+X],l=[];seen[st[0]]=1;
 while(st.length){const i=st.pop(),x=i%w;l.push(i);for(const j of[x?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<w*h&&!seen[j]&&d[j*4+3]>25){seen[j]=1;st.push(j)}}
 let rest=0;for(let i=0;i<w*h;i++)if(!seen[i]&&d[i*4+3]>100)rest++;if(rest<l.length*.2)return false;for(const i of l)d[i*4+3]=0;man.x.putImageData(P,0,0);return true}
const manKeep=()=>{man.undo.push(new Uint8ClampedArray(man.P.data));if(man.undo.length>6)man.undo.shift()};
function manBack(){const u=man.undo.pop();if(u){man.P.data.set(u);man.x.putImageData(man.P,0,0)}}
function manDown(e){e.preventDefault();if(!man)return;document.activeElement.blur();try{e.target.setPointerCapture(e.pointerId)}catch(x){}const p=manPos(e);manF.set(e.pointerId,p);
 if(manF.size===1&&man.st==='edit'){manKeep();man.line=p;man.moved=0;man.t=Date.now();man.dot=p}else if(man.line){manBack();man.line=man.dot=null}manDraw()}
function manMove(e){const o=manF.get(e.pointerId);if(!o||!man)return;const n=manPos(e),v=man$('#manv');
 if(manF.size===2){const p=[...manF.entries()].find(q=>q[0]!==e.pointerId)[1],D=a=>Math.hypot(a.x-p.x,a.y-p.y),z=Math.min(8,Math.max(1,man.z*D(n)/Math.max(20,D(o)))),k=z/man.z,mx=(o.x+p.x)/2-v.width/2,my=(o.y+p.y)/2-v.height/2;
  man.ox=(mx+(man.ox*v.width-mx)*k+(n.x-o.x)/2)/v.width;man.oy=(my+(man.oy*v.width-my)*k+(n.y-o.y)/2)/v.width;man.z=z;manLim()}
 else if(man.line){man.moved+=Math.hypot(n.x-o.x,n.y-o.y);if(man.moved>6){manLine(man.line,n);man.line=n}man.dot=n}
 manF.set(e.pointerId,n);manDraw()}
function manLim(){const v=man$('#manv'),m=man.z<=1?0:man.z*.6;man.ox=Math.min(m,Math.max(-m,man.ox));man.oy=Math.min(m*v.height/v.width,Math.max(-m*v.height/v.width,man.oy))}
function manUp(e){if(!manF.delete(e.pointerId)||!man)return;if(man.line){if(e.type==='pointercancel')manBack();else if(man.moved<=6&&!(man.mode==='weg'&&manPart(man.line)))manLine(man.line,man.line);man.line=null;manUI()}man.dot=null;manDraw()}
function manWheel(e){if(!man)return;e.preventDefault();const v=man$('#manv'),p=manPos(e),z=Math.min(8,Math.max(1,man.z*Math.exp(-e.deltaY*.002))),k=z/man.z,mx=p.x-v.width/2,my=p.y-v.height/2;man.ox=(mx+(man.ox*v.width-mx)*k)/v.width;man.oy=(my+(man.oy*v.width-my)*k)/v.width;man.z=z;manLim();manDraw()}
// Fertiges Bild auf den Spieler zuschneiden; at merkt sich, wo es im Foto lag
function manResult(){const q=manBox();if(!q)return null;const[a,b,w,h]=q,o=manCv(w,h);o.getContext('2d').drawImage(man.pic,-a,-b);return{photo:o.toDataURL('image/png'),at:[a,b]}}
