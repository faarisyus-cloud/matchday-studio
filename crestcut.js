// Wappen zuschneiden: Ausschnitt wählen, Form ausstanzen, einfarbigen Hintergrund entfernen.
const CUTS={frei:'Rechteck',rund:'Rund',schild:'Schild'};
const CUTR=[['z','Größe',1,6],['tol','Hintergrund weg',0,1],['a','Rahmenbreite',-1,1],['r','Drehen',-45,45]];
const cut$=s=>document.querySelector(s);
let cutS=null,cutRaf;const cutF=new Map();
const cutFrame=q=>{const a=Math.pow(2.5,q.a);return[Math.min(1,a),Math.min(1,1/a)]}; // Anteil an der Kantenlänge
function cutPath(x,shape,w,h){x.beginPath();if(shape==='rund')x.ellipse(w/2,h/2,w/2,h/2,0,0,7);else if(shape==='schild'){x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w,h*.52);x.quadraticCurveTo(w,h*.84,w/2,h);x.quadraticCurveTo(0,h*.84,0,h*.52);x.closePath()}else x.rect(0,0,w,h)}
// Bild so legen, dass es bei Größe 1 ganz in den Rahmen passt; ox und oy in Anteilen der Kantenlänge
function cutPlace(x,q,im,N){const[fw,fh]=cutFrame(q),r=Math.min(fw*N/im.width,fh*N/im.height)*q.z;x.rotate(q.r*Math.PI/180);x.drawImage(im,-im.width*r/2,-im.height*r/2,im.width*r,im.height*r)}
function cutOut(q,im,N){const[fw,fh]=cutFrame(q),w=Math.round(fw*N),h=Math.round(fh*N),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});
 x.save();x.translate(w/2+q.ox*N,h/2+q.oy*N);cutPlace(x,q,im,N);x.restore();
 if(q.tol>0)cutClear(x,w,h,q.tol);
 if(q.shape!=='frei'){x.globalCompositeOperation='destination-in';cutPath(x,q.shape,w,h);x.fill();x.globalCompositeOperation='source-over'}
 return[c,x]}
function cutClear(x,w,h,tol){ // häufigste Randfarbe von außen nach innen löschen
 const I=x.getImageData(0,0,w,h),d=I.data,rim=[];for(let i=0;i<w;i++)rim.push(i,(h-1)*w+i);for(let j=0;j<h;j++)rim.push(j*w,j*w+w-1);
 const m={};for(const i of rim){if(d[i*4+3]<200)continue;const k=[d[i*4]>>5,d[i*4+1]>>5,d[i*4+2]>>5].join(),b=m[k]||(m[k]=[0,0,0,0]);b[0]++;for(let c=0;c<3;c++)b[c+1]+=d[i*4+c]}
 const t=Object.values(m).sort((a,b)=>b[0]-a[0])[0];if(!t)return;const R=t[1]/t[0],G=t[2]/t[0],B=t[3]/t[0],L=(12+tol*170)**2;
 const seen=new Uint8Array(w*h),st=[],go=i=>{if(seen[i])return;seen[i]=1;const p=i*4;if(d[p+3]<40||(d[p]-R)**2+(d[p+1]-G)**2+(d[p+2]-B)**2<L)st.push(i)};
 rim.forEach(go);while(st.length){const i=st.pop(),X=i%w;d[i*4+3]=0;if(X)go(i-1);if(X<w-1)go(i+1);if(i>=w)go(i-w);if(i<w*(h-1))go(i+w)}
 x.putImageData(I,0,0)}
function cutDraw(){cancelAnimationFrame(cutRaf);cutRaf=requestAnimationFrame(()=>{if(!cutS)return;const{q,im}=cutS,v=cut$('#cutv'),V=720,N=560;v.width=v.height=V;const x=v.getContext('2d'),[fw,fh]=cutFrame(q),w=Math.round(fw*N),h=Math.round(fh*N);
 x.save();x.globalAlpha=.28;x.translate(V/2+q.ox*N,V/2+q.oy*N);cutPlace(x,q,im,N);x.restore();
 x.save();x.translate((V-w)/2,(V-h)/2);cutPath(x,q.shape,w,h);x.save();x.clip();for(let j=0;j*20<h;j++)for(let i=0;i*20<w;i++){x.fillStyle=(i+j)%2?'#c9ccd1':'#eceef0';x.fillRect(i*20,j*20,20,20)}x.restore();
 x.drawImage(cutOut(q,im,N)[0],0,0);cutPath(x,q.shape,w,h);x.lineWidth=6;x.strokeStyle='#14171c';x.stroke();x.lineWidth=3;x.strokeStyle='#fff';x.stroke();x.restore();
 for(const[k]of CUTR){const e=cut$('#cut-'+k);if(document.activeElement!==e)e.value=q[k]}
 document.querySelectorAll('[data-a=cutshape]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===q.shape))})}
const cutStart=im=>({z:1,ox:0,oy:0,r:0,a:Math.max(-1,Math.min(1,Math.log(im.width/im.height)/Math.log(2.5))),tol:0,shape:'frei'});
function cutAuto(q,im){const[c,x]=cutOut({...q,tol:0},im,200),d=x.getImageData(0,0,c.width,c.height).data,w=c.width,h=c.height;return[0,w-1,(h-1)*w,w*h-1].every(i=>d[i*4+3]>200&&d[i*4]>238&&d[i*4+1]>238&&d[i*4+2]>238)?.12:0}
function cutOpen(who,src,old,im){if(!im)throw 0;const q=old?{...old}:cutStart(im);if(!old)q.tol=cutAuto(q,im);
 cutS={who,src,im,q,fresh:!old};cut$('#cuts').innerHTML=Object.entries(CUTS).map(([k,v])=>`<button class="chip" data-a="cutshape" data-v="${k}">${tr(v)}</button>`).join('');
 cut$('#cutr').innerHTML=CUTR.map(([k,l,a,z])=>`<label for="cut-${k}">${tr(l)}<input type="range" id="cut-${k}" data-cut="${k}" min="${a}" max="${z}" step="0.01"></label>`).join('');
 cut$('#cut').hidden=false;document.body.style.overflow='hidden';cut$('#cutok').focus({preventScroll:true});cutDraw()}
function cutClose(){cut$('#cut').hidden=true;document.body.style.overflow='';cutS=null;cutF.clear()}
const cutLim=(v,a,z)=>Math.min(z,Math.max(a,v));
function cutMove(e){const o=cutF.get(e.pointerId);if(!o||!cutS)return;const l=[...cutF.values()],n={x:e.clientX,y:e.clientY},q=cutS.q;
 if(l.length===2){const p=l[0]===o?l[1]:l[0],d=a=>Math.hypot(a.x-p.x,a.y-p.y),z=cutLim(q.z*d(n)/Math.max(20,d(o)),1,6),f=z/q.z;q.ox*=f;q.oy*=f;q.z=z}
 else if(l.length===1){const f=720/560/cut$('#cutv').getBoundingClientRect().width,m=q.z*.6;q.ox=cutLim(q.ox+(n.x-o.x)*f,-m,m);q.oy=cutLim(q.oy+(n.y-o.y)*f,-m,m)}
 cutF.set(e.pointerId,n);cutDraw()}
function cutSet(k,v){const q=cutS.q;if(k==='z'){const f=v/q.z;q.ox*=f;q.oy*=f}q[k]=v;cutDraw()}
