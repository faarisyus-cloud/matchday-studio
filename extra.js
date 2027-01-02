// Torjägerliste, freie Vorlage und Fan-Abstimmung.
/* Freie Vorlage: fertige Anlässe als Starthilfe. Alles, was hier steht, kann der Verein überschreiben. */
const ANL={
 training:{n:'Training',h:'Training',t:'Neue Spieler sind willkommen',bg:'dorfplatz',e:'🏃'},
 fest:{n:'Vereinsfest',h:'Vereinsfest',t:'Kommt vorbei und feiert mit uns',bg:'konfetti',e:'🎉'},
 helfer:{n:'Helfer gesucht',h:'Helfer gesucht',t:'Jede Hand hilft',bg:'bank',e:'🙌'},
 spieler:{n:'Spieler gesucht',h:'Spieler gesucht',t:'Komm in unser Team',bg:'kabine',e:'🔎'},
 eigen:{n:'Eigenes Thema',h:'Aktuelles',t:'',bg:'eckfahne',e:'📣'}};
const anlOf=u=>ANL[(u.fr||{}).k]?u.fr.k:'training';
const frText=u=>{const f=u.fr||{},a=ANL[anlOf(u)];return{k:anlOf(u),w:f.w||'',o:f.o||'',t:f.t==null?tr(a.t):f.t}};
const okFr=f=>f==null||typeof f==='object'&&['k','w','o','t'].every(k=>f[k]==null||typeof f[k]==='string')&&(!f.alt||typeof f.alt==='object'&&Object.values(f.alt).every(a=>a&&['h','w','o','t'].every(k=>a[k]==null||typeof a[k]==='string')));

/* Eine Zeile der Torjägerliste. Die Designs kommen aus table.js */
function face(p,cx,cy,r,back){g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.fillStyle=mix(back,lum(back)>.5?'#000000':'#ffffff',.16);g.fill();g.clip();const i=p.img;
 if(i){const k=p.cut?Math.max(2*r/i.width,2*r/i.height)*1.02:Math.max(2*r/i.width,2*r/i.height),w=i.width*k,h=i.height*k;g.drawImage(i,cx-w/2,p.cut?cy-r*.92:cy-r-(h-2*r)*(p.oy??.2),w,h)}else shirt(cx,cy-r*.78,r*1.5,p.no,'',back);g.restore()}
function sRow(q,x,y,w,h,{tc,back,sc}){const cap=Math.min(46,h*.34),r=Math.min(h*.41,64),p=Math.min(34,h*.28),nc=Math.min(h*.5,76),tw=nc*1.5;
 txt(q.i+'.',x+p+cap*.9,y+(h-cap)/2,cap,cap*1.9,{f:BC,col:tc,al:'center'});const cx=x+p+cap*2.1+r;face(q,cx,y+h/2,r,back);
 txt(q.n,x+w-p-tw/2,y+(h-nc)/2-(h>90?nc*.12:0),nc,tw,{nh:1,f:ST.h,col:sc||tc,al:'center'});if(h>90)txt(tr(q.n===1?'Tor':'Tore'),x+w-p-tw/2,y+h/2+nc*.5,Math.min(19,h*.13),tw,{f:BM,col:tc,al:'center'});
 const nx=cx+r+cap*.6,nw=x+w-p-tw-nx-16,e=evenCap(D.tore.map(z=>z.name),cap,nw);txt(q.name,nx,y+(h-e)/2,e,nw,{f:BC,col:tc})}

/* Fan-Abstimmung: zwei bis vier Spieler mit Nummer, im Story-Format bleibt unten Platz für den Umfrage-Sticker */
function drawVote(){
 const s=D.style,story=D.fmt==='story',sq=D.fmt==='quad',neu=ST.neu,G=ground(s,story,sq),{base,tc,M,top,bot}=G;
 if(neu&&s!=='panel')bgIn(0,0,W,H,.6);
 if(s==='kurve'){g.fillStyle=P.bg;g.fillRect(0,0,W,H);bgIn(0,0,W,H,.5)}
 const old=P,ac=s==='panel'?best(base,D.club.c,4):P.ac;P={...P,bg:base,fg:tc,ac};
 const f=neu&&s!=='diagonal'&&s!=='poster'?PF:ST.h,t=headUp(D.head,!neu||s==='diagonal'||s==='poster'),hc=(sq?74:104)*(story?1.15:1),cs=hc*1.25,mw=W-2*M-cs-34;
 const L=fit(t,hc,mw,f)<hc*.72?half(t):[t],ec=Math.min(hc*(L.length>1?.72:1),...L.map(l=>fit(l,hc,mw,f))),hh=L.length*ec+(L.length-1)*ec*.34;
 mov('verein',()=>crest(D.club,W-M-cs/2,top+cs/2,cs));
 mov('titel',()=>L.forEach((l,i)=>txt(l,M,top+i*ec*1.34,ec,mw+4,{f,col:tc})),{t:1});
 const zc=sq?24:30;let y=top+Math.max(hh,L.length>1?0:cs*.55)+zc;if(D.sub){mov('zeile',()=>txt(D.sub,M,y,zc,W-2*M-(y<top+cs?cs+20:0),{f:BM,col:tc}),{t:1});y+=zc}y=Math.max(y,top+cs*.9)+(sq?24:36);
 const fc=story?44:sq?28:34,end=bot-(story?250:0)-fc-(sq?22:34);
 const n=D.wahl.length,rows=n===4?[2,2]:n===3?(story?[2,1]:[3]):[n],gap=sq?14:20,cw=(W-2*M-gap*((n===3&&!story?3:2)-1))/(n===3&&!story?3:2),ch=(end-y-gap*(rows.length-1))/rows.length;
 const fl=P.bg2&&con(P.bg2,base)>1.12&&!neu?P.bg2:mix(P.glow||base,lum(P.glow||base)>.5?'#ffffff':'#000000',.28),dk=mix(fl,'#05070c',.72),rad=s==='clean'?28:s==='schal'?36:s==='licht'?18:neu?14:0;let i=0;
 rows.forEach((c,r)=>{const x0=M+(W-2*M-c*cw-(c-1)*gap)/2;for(let k=0;k<c;k++){const p=D.wahl[i],nr=i+1,x=x0+k*(cw+gap),yy=y+r*(ch+gap);i++;
  mov('wahl'+(nr-1),()=>{mark(x,yy,cw,ch);g.save();g.beginPath();g.roundRect(x,yy,cw,ch,rad);g.clip();g.fillStyle=fl;g.fillRect(x,yy,cw,ch);
   {const q=g.createRadialGradient(x+cw/2,yy+ch*.42,0,x+cw/2,yy+ch*.42,Math.max(cw,ch)*.62);q.addColorStop(0,'rgba(255,255,255,.3)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x,yy,cw,ch)}
   const im=p.img,nc=Math.min(ch*.1,cw*.1,sq?30:44),z=p.zoom||1;
   if(im){const rr=(p.cut?Math.min(cw*1.02/im.width,ch*.97/im.height):Math.max(cw/im.width,ch/im.height))*z,iw=im.width*rr,ih=im.height*rr;g.drawImage(im,x+(cw-iw)/2,p.cut&&z<=1?yy+ch-ih:yy+(ch-ih)*(p.oy??.2),iw,ih)}
   else{const w=Math.min(cw*.74,(ch-nc*2.4)*.84);shirt(x+cw/2,yy+(ch-nc*2-w*1.12)*.55,w,p.no,'',fl)}
   grad(0,yy+ch,0,yy+ch*.58,x,yy+ch*.58,cw,ch*.42+1,dk,[[0,.96],[.45,.8],[1,0]]);
   txt(up(p.last),x+cw/2,yy+ch-nc*1.75,nc,cw-28,{f:BC,col:best(dk,['#ffffff'],3),al:'center'});
   const b=Math.min(cw*.13,ch*.13,46);g.beginPath();g.arc(x+b+14,yy+b+14,b,0,7);g.fillStyle=ac;g.fill();g.lineWidth=4;g.strokeStyle='#ffffff';g.stroke();txt(nr,x+b+14,yy+14+b*.5,b,b*1.6,{f:['400','Anton'],col:best(ac,['#ffffff','#101216'],4),al:'center'});g.restore()})}});
 mov('info',()=>txt(D.call,W/2,end+(sq?22:34),fc,W-2*M,{f:BC,col:tc,al:'center'}),{t:1});P=old}
