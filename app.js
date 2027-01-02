{
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Math.random().toString(36).slice(2,9),last=n=>{const w=String(n).trim().split(/\s+/);return w[w.length-1]||''};
const opt=(v,l,s)=>`<option value="${esc(v)}"${String(v)===String(s)?' selected':''}>${esc(l)}</option>`;

/* ---------- Daten ---------- */
const club=n=>{const c=CLUBS.find(c=>c.n===n);return{name:c.n,short:c.s,c:[...c.c],crest:'',crestRaw:'',crestCut:null}};
// Beispiel-Liga, damit Tabelle und Ergebnisse gleich etwas zeigen
// Erfundene Vereine für alle Beispiele, keine echten Namen
const DEMO_US={name:'FC Nordstern',short:'FCN',c:['#004b9c','#ffffff'],crest:'',crestRaw:'',crestCut:null},DEMO_OPP={name:'SV Falkenberg',short:'SVF',c:['#c8102e','#111111'],crest:'',crestRaw:'',crestCut:null};
const demoTeam=t=>({...t,c:[...t.c]});
function demoLeague(){const T=[['SV Musterstadt','#0b7a3e','#ffffff',12,4,3,41,20],['TSV Waldhausen','#c8102e','#ffffff',11,3,5,38,24],['FC Hafenkante','#0d1b3d','#f2b705',9,5,5,33,27],['SC Bergdorf','#6a1b9a','#ffffff',7,6,6,29,28],['SpVgg Seefeld','#0288d1','#ffffff',6,5,8,25,31],['TuS Altenau','#ef6c00','#111111',5,4,10,22,36],['VfB Lindental','#8d1b1b','#f5d547',3,3,13,17,45]],bv=demoTeam(DEMO_OPP),base={club:{s:11,u:5,n:3,t:39,g:19},tbvb:{s:10,u:5,n:4,t:36,g:23}};
 const teams=[{id:'tbvb',venue:'',...bv},...T.map(([n,a,b],i)=>({id:'t'+i,venue:'',name:n,short:initials(n),c:[a,b],crest:'',crestRaw:'',crestCut:null}))];T.forEach((t,i)=>{const[s,u,n,x,g]=t.slice(3);base['t'+i]={s,u,n,t:x,g}});
 return{name:tr('Kreisliga A'),demo:1,up:2,down:2,teams,games:[],base,rounds:[{id:'r19',name:tr('19. Spieltag'),date:'',g:[{a:'t0',b:'t5',x:3,y:0},{a:'t2',b:'t1',x:1,y:1},{a:'t6',b:'t3',x:0,y:2},{a:'club',b:'t4',x:4,y:1}]}]}}
// Erfundene, mit KI erzeugte Spielerfotos für das Beispiel und die Einleitung (schon freigestellt)
const DEMO_FOTOS={p10:'intro/jubel.png',p7:'intro/stuermer.png',p0:'intro/torwart.png',p14:'intro/spielerin.png'},LEA={id:'p14',no:'12',name:'Lea Sommer',photo:DEMO_FOTOS.p14,cut:true,zoom:1,oy:.2};
// Ältere gespeicherte Beispielstände bekommen die Fotos einmal nachgetragen; eigene Namen und Fotos bleiben
function demoFotos(){if(!S.sample||S.fotos||!['FC Nordstern','FC Schalke 04'].includes(S.club.name))return;const neu=sample().players;S.players.forEach(p=>{const q=neu.find(x=>x.id===p.id);if(q&&q.photo&&!p.photo&&p.name===q.name){p.photo=q.photo;p.cut=true}});if(S.players.some(p=>p.id==='p10'&&p.photo===DEMO_FOTOS.p10)&&!S.players.some(p=>p.id==='p14'))S.players.push({...LEA});S.fotos=1}
function sample(){
 const names=['1 Jonas Brandt','4 Emre Yildiz','5 Lukas Hartwig','15 Malik Osei','23 Tim Kowalski','6 Noah Lindner','8 Can Demir','10 Leon Vogt','7 Samuel Adeyemo','11 Felix Reuter','9 Marko Petrović','21 Finn Albers','17 Ilias Benali','14 David Krause'];
 const players=names.map((t,i)=>({id:'p'+i,no:t.split(' ')[0],name:t.replace(/^\d+ /,''),photo:DEMO_FOTOS['p'+i]||'',cut:!!DEMO_FOTOS['p'+i],zoom:1,oy:.2}));players.push({...LEA});
 const d=new Date();d.setDate(d.getDate()+((6-d.getDay()+7)%7||7));
 return{v:1,sample:true,fotos:1,club:{...demoTeam(DEMO_US),coach:'Ralf Beispiel',venue:tr('Heimstadion')},players,
  league:demoLeague(),
  match:{ht:'1:0',capt:'p6',opp:demoTeam(DEMO_OPP),home:true,date:[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-'),time:'15:30',venue:tr('Heimstadion'),comp:tr('20. Spieltag'),us:2,them:1,goals:[{pid:'p10',min:'23'},{pid:'p7',min:'67'}],form:'4-2-3-1',lineup:players.slice(0,11).map(p=>p.id)},
  ui:{tab:'start',tpl:'tor',assist:'p7',style:'verlauf',way:0,fmt:'story',pid:'p10',pid2:'p11',min:'67',card:'gelb',photo:true,view:'liste',note:'',heads:{}}}}
const blank=()=>({v:1,sample:false,club:{name:'',short:'',c:['#1f4e8c','#ffffff'],crest:'',coach:''},players:[],
 match:{opp:{name:'',short:'',c:['#6b7078','#ffffff'],crest:''},home:true,date:'',time:'15:00',venue:'',comp:'',us:0,them:0,ht:'',capt:'',goals:[],form:'4-4-2',lineup:[]},
 ui:{tab:'setup',step:1,tpl:'spieltag',style:'verlauf',way:0,fmt:'story',pid:'',pid2:'',assist:'',min:'',card:'gelb',photo:true,view:'liste',note:'',heads:{}}});
const okTy=t=>t==null||typeof t==='object'&&(!t.f||!!FONTS[t.f])&&['k','u','s','g'].every(k=>t[k]==null||typeof t[k]==='boolean')&&['c1','c2'].every(k=>!t[k]||/^#[0-9a-f]{6}$/i.test(t[k]));
const okPic=v=>v&&STYLES[v.style]&&FORMATS[v.fmt]&&Number.isInteger(v.way||0)&&okTy(v.ty)&&okFx(v.fx)&&okFo(v.foto)&&['pid','pid2','assist','min','card','note','view','head','bg','mode'].every(k=>v[k]==null||typeof v[k]==='string')&&okVote(v.vote);
const okVote=v=>v==null||Array.isArray(v)&&v.length<5&&v.every(x=>/^\w+$/.test(x));
const okFo=o=>o==null||typeof o==='object'&&Object.values(o).every(e=>e&&typeof(e.i||'')==='string'&&['z','x','y'].every(k=>e[k]==null||Number.isFinite(e[k])));
const okRounds=l=>{const has=i=>i==='club'||l.teams.some(t=>t.id===i),num=v=>v==null||Number.isInteger(v);return(!l.base||Object.entries(l.base).every(([k,b])=>has(k)&&b&&Object.values(b).every(num)))&&num(l.up)&&num(l.down)&&(!l.rounds||Array.isArray(l.rounds)&&l.rounds.every(r=>r&&/^\w+$/.test(r.id)&&typeof r.name==='string'&&typeof(r.date||'')==='string'&&Array.isArray(r.g)&&r.g.every(q=>q&&(q.gid?l.games.some(x=>x.id===q.gid):has(q.a)&&has(q.b))&&num(q.x)&&num(q.y))))};
const okLeague=(l,team)=>{const str=(o,...k)=>k.every(x=>o[x]==null||typeof o[x]==='string'),id=x=>typeof x==='string'&&/^\w+$/.test(x);
 return str(l,'name')&&Array.isArray(l.teams)&&l.teams.every(t=>team(t)&&id(t.id)&&str(t,'short','venue'))&&Array.isArray(l.games)&&l.games.every(g=>g&&id(g.id)&&id(g.tid)&&l.teams.some(t=>t.id===g.tid)&&str(g,'date','time','comp','venue','ht','capt')&&Number.isInteger(g.us)&&Number.isInteger(g.them)&&Array.isArray(g.goals)&&(!g.g||Object.entries(g.g).every(([k,v])=>TPL[k]&&okPic(v)))&&(!g.lineup||Array.isArray(g.lineup)&&g.lineup.every(x=>typeof x==='string')&&FORMS[g.form]!=null))&&okRounds(l)};
// Sicherungsdatei prüfen, bevor sie die Daten ersetzt
function check(d){const col=c=>Array.isArray(c)&&c.length>1&&c.length<4&&c.every(x=>/^#[0-9a-f]{6}$/i.test(x)),pic=x=>x===''||/^data:image\/(png|jpeg);base64,/.test(x),team=t=>t&&typeof t.name==='string'&&col(t.c)&&pic(t.crest)&&(!t.crestRaw||pic(t.crestRaw))&&(!t.crestCut||CUTS[t.crestCut.shape]&&['z','ox','oy','r','a','tol'].every(k=>Number.isFinite(t.crestCut[k])));
 return d&&d.v===1&&okTm(d.tm)&&(!d.torder||Array.isArray(d.torder))&&(!d.teams||Array.isArray(d.teams)&&d.teams.length<13&&d.tm&&d.teams.every(t=>t&&t.tm&&!t.teams&&check(t))&&new Set([d,...d.teams].map(t=>t.tm.id)).size===d.teams.length+1)&&team(d.club)&&d.match&&team(d.match.opp)&&Array.isArray(d.players)&&d.players.every(p=>typeof p.id==='string'&&/^\w+$/.test(p.id)&&typeof p.name==='string'&&(p.gb==null||Number.isInteger(p.gb))&&(pic(p.photo)||/^intro\/[a-z]+\.png$/.test(p.photo))&&(!p.photo2||pic(p.photo2))&&(!p.raw||pic(p.raw))&&(!p.pics||Array.isArray(p.pics)&&p.pics.every(f=>f&&[f.id,f.k].every(x=>/^\w+$/.test(x))&&/^\w*$/.test(f.r||'')&&pic(f.th)&&(!f.at||Array.isArray(f.at)&&f.at.every(Number.isFinite))))&&(!p.at||Array.isArray(p.at)&&p.at.every(Number.isFinite)))&&Array.isArray(d.match.goals)&&Array.isArray(d.match.lineup)&&d.match.lineup.every(x=>typeof x==='string')&&FORMS[d.match.form]!=null&&Number.isInteger(d.match.us)&&Number.isInteger(d.match.them)&&d.ui&&TPL[d.ui.tpl]&&STYLES[d.ui.style]&&FORMATS[d.ui.fmt]&&typeof d.ui.heads==='object'&&okFr(d.ui.fr)&&okVote(d.ui.vote)&&(!d.ui.ty||Object.values(d.ui.ty).every(okTy))&&(!d.ui.fx||typeof d.ui.fx==='object'&&Object.values(d.ui.fx).every(okFx))&&(!d.ui.foto||typeof d.ui.foto==='object'&&Object.values(d.ui.foto).every(okFo))&&(!d.bilder||typeof d.bilder==='object'&&Object.entries(d.bilder).every(([k,v])=>/^\w+$/.test(k)&&(v&&pic(v)||/^intro\/[a-z]+\.png$/.test(v))))&&(!d.pics||Array.isArray(d.pics)&&d.pics.every(b=>b&&/^\w+$/.test(b.id)&&b.src&&pic(b.src)))&&(!d.bgs||Array.isArray(d.bgs)&&d.bgs.every(b=>/^\w+$/.test(b.id)&&pic(b.src)))&&(d.tags==null||typeof d.tags==='string')&&(!d.ui.tsty||!!TSTY[d.ui.tsty])&&(!d.sponsors||Array.isArray(d.sponsors)&&d.sponsors.every(b=>b&&/^\w+$/.test(b.id)&&b.src&&pic(b.src)))&&(!d.league||okLeague(d.league,team))&&(d.match.opp.id==null||/^\w*$/.test(d.match.opp.id))&&(!d.bgset||Object.values(d.bgset).every(b=>b&&Object.values(b).every(v=>typeof v==='number')))}
const modeOf=(t,u=S.ui)=>u.mode&&u.mode[t]||(TPL[t].lg?'bild':u.style==='voll'&&t!=='wechsel'?'bild':['spieltag','anpfiff','absage','abstimmung','frei'].includes(t)?(u.photo===false?'ohne':'bild'):TPL[t].f.includes('photo')&&u.photo===false?'ohne':'spieler');
const bgId=(t,u=S.ui)=>{const i=u.bg&&u.bg[t];return i&&(MOTIFS[i]||(S.bgs||[]).some(b=>b.id===i))?i:t==='frei'?ANL[anlOf(u)].bg:'eckfahne'};
// Hintergründe aus dem eigenen Wappen: einmal groß, einmal als Muster. Ohne hochgeladenes Wappen das Schild in Vereinsfarben.
const crestBg={};
const motifSrc=k=>MOTIF_FOTOS.includes(k)?'bg/'+k+'.jpg':'';
function bgPic(k){if(motifSrc(k))return img(motifSrc(k));if(k!=='wappen'&&k!=='muster')return motif(k);
 const t=team(S.club),key=JSON.stringify([t.c,t.s,S.club.crest,!!t.img]);if(crestBg[k]&&crestBg[k].key===key)return crestBg[k].c;
 const c=document.createElement('canvas'),W=c.width=1200,H=c.height=1600,old=[g,P,D,EC],a=t.c[0];g=c.getContext('2d');P={bg:a,fg:'#fff',ac:'#fff',glow:a};D={};EC='';
 const q=g.createLinearGradient(0,0,W*.4,H);q.addColorStop(0,mix(a,'#ffffff',.14));q.addColorStop(.5,a);q.addColorStop(1,mix(a,'#000000',.55));g.fillStyle=q;g.fillRect(0,0,W,H);
 if(k==='wappen'){const l=g.createRadialGradient(W/2,H*.4,0,W/2,H*.4,W*.75);l.addColorStop(0,'rgba(255,255,255,.3)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(0,0,W,H);g.globalAlpha=.5;crest0(t,W/2,H*.4,900)}
 else{g.globalAlpha=.2;g.translate(W/2,H/2);g.rotate(-.21);for(let y=-5,n=0;y<=5;y++,n++)for(let x=-4;x<=4;x++)crest0(t,x*280+(n%2?140:0),y*250,150)}
 [g,P,D,EC]=old;crestBg[k]={key,c};return c}
const bgSet=i=>{const s={tint:i==='wappen'||i==='muster'?0:MOTIFS[i]?.75:.2,y:.5,z:1,...((S.bgset||{})[i]||{})};if(s.x===.5&&!s.m)delete s.x;return s}; // ohne x wählt die Vorlage die Lage selbst
const bgPut=o=>{const i=bgId(S.ui.tpl);S.bgset=S.bgset||{};S.bgset[i]={...(S.bgset[i]||{}),...o,...('x'in o?{m:1}:{})}};
const hasBg=()=>['bild','beides'].includes(modeOf(S.ui.tpl));
let S,edit=null,crestCols=null,before=null;
const dbp=new Promise(r=>{try{const q=indexedDB.open('matchday-studio',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch{r(null)}});
const load=async()=>{const d=await dbp;if(!d)return null;return new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get('state');q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)})};
let st,warned;const save=()=>{sync();clearTimeout(st);st=setTimeout(put,250)};
const put=async()=>{clearTimeout(st);st=0;const d=await dbp;const bad=()=>{if(!warned){warned=1;toast('Speichern auf diesem Gerät klappt gerade nicht. Eingaben gehen beim Schließen verloren.')}};if(!d)return bad();try{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(before||S,'state');t.onerror=t.onabort=bad}catch{bad()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&st)put()});

/* ---------- Liga: Gegner und Spiele merken ----------
 S.match ist immer das geöffnete Spiel, S.match.opp eine Kopie des Gegners. sync() hält beides mit S.league gleich. */
const NEUTRAL=['#6b7078','#ffffff'],nn=x=>String(x||'').trim().toLowerCase();
const tm=id=>S.league.teams.find(t=>t.id===id),byName=n=>S.league.teams.find(t=>nn(t.name)===nn(n)),game=id=>S.league.games.find(x=>x.id===id);
const played=m=>!!(m.us||m.them||m.ht||m.goals.length);
const cpTeam=(a,b)=>Object.assign(a,{short:b.short,c:[...b.c],crest:b.crest||'',crestRaw:b.crestRaw||'',crestCut:b.crestCut||null});
const oppOf=t=>cpTeam({name:t.name,id:t.id},t);
function newTeam(n){n=n.trim().slice(0,60);const h=CLUBS.find(c=>nn(c.n)===nn(n)),t={id:uid(),venue:'',...(h?club(h.n):{name:n,short:initials(n),c:[...NEUTRAL],crest:'',crestRaw:'',crestCut:null})};S.league.teams.push(t);return t}
function mig(){if(S.league)return;S.league={name:'',teams:[],games:[]};if(S.match.home&&S.club.venue==null)S.club.venue=S.match.venue}
function stash(){const m=S.match,x=game(m.gid);if(x)Object.assign(x,{tid:m.opp.id,home:m.home,date:m.date,time:m.time,comp:m.comp,venue:m.venue,us:m.us,them:m.them,ht:m.ht||'',goals:m.goals.map(q=>({...q})),form:m.form,capt:m.capt||'',lineup:[...m.lineup]});if(x)keepPic(x)}
// Jedes Spiel merkt sich je Vorlage, wie das Bild eingestellt ist (x.g). ok: Bild wurde gespeichert.
const GK=['style','way','fmt','pid','pid2','assist','min','card','note','view','vote'];let opened='';
const noGame=k=>!!(TPL[k].lg||TPL[k].fr);
const picNow=(u=S.ui)=>{const o={};GK.forEach(k=>o[k]=u[k]);return JSON.parse(JSON.stringify({...o,way:o.way||0,mode:(u.mode||{})[u.tpl],bg:(u.bg||{})[u.tpl],head:u.heads[u.tpl]||'',ty:(u.ty||{})[u.tpl],fx:(u.fx||{})[u.tpl],foto:(u.foto||{})[u.tpl]}))};
function uiOf(tpl,x=game(S.match.gid)){const u=S.ui,p=x&&x.g&&x.g[tpl];if(!p)return{...u,tpl,vote:tpl===u.tpl?u.vote:undefined,foto:{...u.foto,[tpl]:undefined}};const o={...u,tpl,mode:{...u.mode},bg:{...u.bg},heads:{...u.heads},ty:{...u.ty},fx:{...u.fx},foto:{...u.foto}};GK.forEach(k=>{if(p[k]!=null)o[k]=p[k]});o.vote=p.vote;
 for(const[k,v]of[['mode',p.mode],['bg',p.bg],['heads',p.head],['ty',p.ty],['fx',p.fx],['foto',p.foto]])if(v)o[k][tpl]=JSON.parse(JSON.stringify(v));else delete o[k][tpl];return o}
function enter(tpl){justGoal=null;bggr='';S.ui=uiOf(tpl);fill();opened=JSON.stringify(picNow())}
function keepPic(x){if(S.ui.tab!=='make'||noGame(S.ui.tpl))return;const k=S.ui.tpl,p=picNow(),old=x.g&&x.g[k],j=JSON.stringify(p);if(!old&&j===opened)return;const{ok,...o}=old||{};x.g={...x.g,[k]:ok&&JSON.stringify(o)===j?old:p}}
const reuse=x=>{const o={};for(const k in x.g||{}){const{ok,foto,vote,...p}=x.g[k];o[k]={...p,min:'',note:''}}return o};
function sync(){if(!S.league)return;const o=S.match.opp,t=o.id&&tm(o.id);if(t){if(S.ui.tab==='league'){o.name=t.name;cpTeam(o,t)}else cpTeam(t,o)}stash()}
// Tabelle und Spieltage: 'club' ist der eigene Verein, sonst die id aus S.league.teams
const whoT=id=>id==='club'?S.club:tm(id),whoN=id=>(whoT(id)||{}).name||'–',rounds=()=>S.league.rounds||(S.league.rounds=[]);
const ended=x=>!!(x.fin||played(x)||x.date&&x.date<today());
function entry(q){const x=q.gid&&game(q.gid);if(!x)return q;const e=ended(x),a=['club',x.tid],r=e?[x.us,x.them]:[null,null];if(!x.home){a.reverse();r.reverse()}return{gid:q.gid,a:a[0],b:a[1],x:r[0],y:r[1]}}
const inTable=()=>['club',...S.league.teams.filter(t=>!t.out&&t.name.trim()).map(t=>t.id)];
const standings=()=>tableSort(tableOf(S.league,inTable(),entry),whoN);
const roundNow=(u=S.ui)=>rounds().find(r=>r.id===u.rid)||rounds()[rounds().length-1];
// Ergebnis eines eigenen Spiels festhalten, bevor das Spiel gelöscht wird
const unlink=id=>rounds().forEach(r=>r.g=r.g.map(q=>{if(q.gid!==id)return q;const{gid,...o}=entry(q);return o}));
function venueFor(){const m=S.match,t=tm(m.opp.id),v=m.home?S.club.venue:t&&t.venue;if(v)m.venue=v;else if([S.club.venue,...S.league.teams.map(x=>x.venue)].includes(m.venue))m.venue=''}
function openGame(x){const m=S.match;if(m.gid===x.id)return;sync();S.ui.min=S.ui.note='';delete S.ui.vote;delete m.g0;Object.assign(m,{gid:x.id,home:x.home,date:x.date||'',time:x.time||'',comp:x.comp||'',venue:x.venue||'',us:x.us,them:x.them,ht:x.ht||'',goals:x.goals.map(q=>({...q})),opp:oppOf(tm(x.tid))});if(x.lineup)Object.assign(m,{form:x.form,capt:x.capt||'',lineup:[...x.lineup]});if(!x.venue)venueFor();fill();if(S.ui.tab==='make')enter(S.ui.tpl)}
const noNr=c=>/\d/.test(c||'')?'':c||''; // „20. Spieltag“ gilt nur für ein Spiel
function clearMatch(){S.match.comp=noNr(S.match.comp);Object.assign(S.match,{gid:'',us:0,them:0,goals:[],ht:'',home:true,opp:{name:'',short:'',c:[...NEUTRAL],crest:''},date:'',time:''});delete S.match.g0;S.ui.min=S.ui.note='';delete S.ui.vote;venueFor()}
function keepGame(){const m=S.match;if(m.opp.id&&!game(m.gid)){m.gid=uid();S.league.games.push({id:m.gid,tid:m.opp.id,g:m.g0||{}});delete m.g0;stash()}}
// Gegner im geöffneten Spiel setzen
function oppTo(t){if(S.match.opp.id===t.id)return;S.match.opp=oppOf(t);venueFor();keepGame()}
// Getippten Gegner in die Liga übernehmen oder dort wiederfinden
function adopt(){const m=S.match,o=m.opp;if(!S.league||S.ui.tab==='league'||!o.name.trim())return;const t=o.id&&tm(o.id);
 if(t&&nn(t.name)!==nn(o.name)){const n=o.name;o.name=t.name;return oppTo(byName(n)||newTeam(n))}
 if(t)o.name=t.name;
 if(!t){let f=byName(o.name);const own=o.crest||o.c.join()!==NEUTRAL.join();
  if(f){if(own)cpTeam(f,o)}else{f=newTeam(o.name);if(own)cpTeam(f,o)}
  m.opp=oppOf(f);if(!m.home&&m.venue&&!f.venue)f.venue=m.venue;else venueFor()}
 keepGame()}

/* ---------- Bilder ---------- */
const imgs=new Map();
const img=src=>{if(!src)return null;const i=imgs.get(src);if(i)return i.ok?i:null;const n=new Image();imgs.set(src,n);n.onload=()=>{n.ok=1;paint();if(frOpen)frDraw()};n.src=src;return null};
const ready=src=>new Promise(r=>{if(!src)return r();const i=new Image();i.onload=()=>{i.ok=1;imgs.set(src,i);r(i)};i.onerror=()=>r();i.src=src});
async function shrink(file,max){
 const u=URL.createObjectURL(file),i=await ready(u);imgs.delete(u);URL.revokeObjectURL(u);if(!i)throw 0;
 const r=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,i.width*r);c.height=Math.max(1,i.height*r);const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,c.width,c.height);return[c,x]}
function trim(c,x){const{width:w,height:h}=c,d=x.getImageData(0,0,w,h).data;let a=w,b=h,e=0,f=0;for(let i=0;i<w*h;i++)if(d[i*4+3]>30){const X=i%w,Y=i/w|0;a=Math.min(a,X);e=Math.max(e,X);b=Math.min(b,Y);f=Math.max(f,Y)}
 if(e<=a||f<=b)return c;const o=document.createElement('canvas');o.width=e-a+1;o.height=f-b+1;o.getContext('2d').drawImage(c,-a,-b);return o}
async function readPhoto(file){const[c,x]=await shrink(file,1300),d=x.getImageData(0,0,c.width,c.height).data;let t=0;for(let i=3;i<d.length;i+=4)if(d[i]<40)t++;
 const cut=t/(d.length/4)>.06;return{photo:cut?trim(c,x).toDataURL('image/png'):c.toDataURL('image/jpeg',.88),cut}}
function crestColors(d){
 const m={};for(let i=0;i<d.length;i+=4){if(d[i+3]<200)continue;const k=[d[i]>>4,d[i+1]>>4,d[i+2]>>4].join();const b=m[k]||(m[k]=[0,0,0,0]);b[0]++;b[1]+=d[i];b[2]+=d[i+1];b[3]+=d[i+2]}
 const all=Object.values(m).sort((a,b)=>b[0]-a[0]),n=all.reduce((s,b)=>s+b[0],0),out=[];
 for(const b of all){const p=b.slice(1).map(v=>v/b[0]),near=out.find(o=>o.p.reduce((s,v,i)=>s+(v-p[i])**2,0)<4800);if(near)near.n+=b[0];else out.push({p,n:b[0]})}
 const cols=out.filter(o=>o.n/n>.05).map(o=>({h:hex(o.p),w:o.n*(1+(Math.max(...o.p)-Math.min(...o.p))/90)})).sort((a,b)=>b.w-a.w).slice(0,4).map(o=>o.h);
 return cols}

/* ---------- Bild zusammenstellen ---------- */
const P_=id=>S.players.find(p=>p.id===id);
const NOPL=['absage','abstimmung']; // Vorlagen ohne einzelnes Spielerfoto
// Torjäger: Tore aus allen Spielen plus p.gb, was von Hand dazukommt oder abgezogen wird
const goalSum=()=>{const r={},m=S.match;for(const x of[...S.league.games.map(x=>x.id===m.gid?m:x),...(game(m.gid)?[]:[m])])for(const q of x.goals||[])r[q.pid]=(r[q.pid]||0)+1;return r};
const goalsOf=(p,r=goalSum())=>Math.max(0,(r[p.id]||0)+(p.gb||0));
function scorers(n){const r=goalSum(),l=S.players.map(p=>({p,n:goalsOf(p,r)})).sort((a,b)=>b.n-a.n||last(a.p.name).localeCompare(last(b.p.name),'de')),mit=l.filter(x=>x.n),z=(mit.length?mit:l.slice(0,3)).slice(0,n);return z.map(x=>({...x,i:1+z.filter(y=>y.n>x.n).length}))}
// Wer steht zur Wahl: eigene Auswahl, sonst Torschützen und Spieler mit Foto
function voteOf(u=S.ui){const own=(u.vote||[]).filter(P_);if(own.length>1)return own.slice(0,4);const l=[...S.match.goals.map(x=>x.pid),...S.match.lineup.filter(i=>P_(i)?.photo),...S.players.filter(p=>p.photo).map(p=>p.id),...S.match.lineup,...S.players.map(p=>p.id)].filter(P_);return[...new Set(l)].slice(0,4)}
/* ---------- Mehrere Fotos je Spieler ----------
   p.pics: {id, k: Schlüssel des Fotos, r: Schlüssel des Originals vor dem Freistellen, cut, at, th: kleine Vorschau}
   Die großen Fotos liegen einzeln im Gerätespeicher ('f:'+k), damit die Vereinsdaten klein bleiben. Ein Schlüssel ändert nie seinen Inhalt.
   ui.foto[Vorlage][Spieler]: {i: gewähltes Foto, leer = Hauptfoto, z, x, y: Größe und Lage nur auf dieser Grafik} */
const FO_MAX=10,foMem=new Map(),foTx=(d,m)=>d.transaction('kv',m).objectStore('kv');
async function foLoad(k){if(foMem.has(k))return foMem.get(k);const d=await dbp;if(!d)return'';const v=await new Promise(r=>{const q=foTx(d).get('f:'+k);q.onsuccess=()=>r(q.result||'');q.onerror=()=>r('')});if(v)foMem.set(k,v);return v}
async function foWrite(src){const k=uid(),d=await dbp;if(d)await new Promise((ja,nein)=>{const s=foTx(d,'readwrite');s.put(src,'f:'+k);s.transaction.oncomplete=ja;s.transaction.onerror=s.transaction.onabort=nein});foMem.set(k,src);return k}
const foKeys=s=>s.players.flatMap(p=>(p.pics||[]).flatMap(f=>[f.k,f.r].filter(Boolean)));
// Beim Start: Fotos löschen, die zu keinem Spieler mehr gehören
async function foClean(){try{const d=await dbp;if(!d)return;const ks=await kvKeys(),andere=await Promise.all(ks.filter(k=>k.startsWith('team:')).map(kvGet)),da=new Set([S,...andere].flatMap(foKeys).map(k=>'f:'+k)),weg=ks.filter(k=>k.startsWith('f:')&&!da.has(k)&&!foMem.has(k.slice(2)));if(weg.length)await kvAll(s=>weg.forEach(k=>s.delete(k)))}catch(e){}} // geht beim Lesen etwas schief, wird nichts gelöscht
const foOf=(p,u=S.ui)=>{const e=((u.foto||{})[u.tpl]||{})[p.id];return{e,f:e&&e.i&&(p.pics||[]).find(x=>x.id===e.i)||null}};
function foSrc(f){const v=foMem.get(f.k);if(v)return v;foLoad(f.k).then(s=>{if(s)img(s);paint()});return''}
function foFor(p,u){const{e,f}=foOf(p,u),m=e&&e.z?{x:e.x,y:e.y}:null;return{...p,img:img(f?foSrc(f):p.photo),cut:f?f.cut:p.cut,zoom:m?e.z:f?1:p.zoom,oy:f?.2:p.oy,mv:m}}
const foSet=(id,o)=>{const u=S.ui,a=u.foto=u.foto||{};a[u.tpl]={...a[u.tpl],[id]:o}};
async function foThumb(src,cut){const i=await ready(src);if(!i)throw 0;imgs.delete(src);const r=Math.min(1,240/Math.min(i.width,i.height)),w=Math.round(i.width*r),h=Math.min(Math.round(i.height*r),Math.round(w*1.5)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(cut){x.fillStyle='#8d949e';x.fillRect(0,0,w,h)}x.drawImage(i,0,0,w,Math.round(i.height*r));return c.toDataURL('image/jpeg',.8)}
const foShow=(u=S.ui)=>!TPL[u.tpl].lg&&!NOPL.includes(u.tpl)&&['spieler','beides'].includes(modeOf(u.tpl,u))&&(u.tpl!=='aufstellung'||STYLES[u.style].neu&&(u.view||'liste')==='liste');
const foWho=()=>foShow()?[S.ui.pid,S.ui.tpl==='wechsel'&&S.ui.pid2].map(i=>i&&P_(i)).filter(Boolean):[];
const foUp=(p,add)=>(p.pics||[]).length<FO_MAX?`<label class="up fo neu" aria-label="${tr('Fotos hinzufügen')+': '+esc(p.name||'')}">${ico('kamera')}<input type="file" accept="image/*" multiple data-f="foto|${p.id}|${add}"></label>`:'';
const foAll=(p,cur,a)=>(p.pics||[]).map((f,n)=>`<button class="fo" data-a="${a}" data-v="${p.id},${f.id}" aria-pressed="${cur===f.id}" aria-label="Foto ${n+1}"><img src="${esc(f.th)}" alt=""></button>`).join('');
// Im Editor: Foto antippen, schon ist es auf der Grafik
function fotoUI(){return foWho().map(p=>{const{f}=foOf(p),da=f||p.photo,nach=f?!f.cut||f.r:p.photo&&(!p.cut||p.raw);
 return`<h3 class="foh">${tr('Fotos von')} ${esc(p.name||tr('Ohne Namen'))}</h3><div class="strip fos">${foUp(p,1)}${p.photo?`<button class="fo" data-a="fopick" data-v="${p.id}," aria-pressed="${!f}" aria-label="Hauptfoto"><img src="${esc(p.photo)}" alt=""><span>Hauptfoto</span></button>`:''}${foAll(p,f?f.id:'','fopick')}</div>
 ${da?`<div class="row" style="margin-bottom:16px"><button class="btn" data-a="fofit" data-v="${p.id}" id="fofit${p.id}">Foto verschieben</button>${nach?`<button class="btn alt" data-a="foman" data-v="${p.id},${f?f.id:''}">${(f||p).cut?'Freistellung nachbessern':'Spieler freistellen'}</button>`:''}</div>`:'<p class="mute">Tippe auf die Kamera und füge Fotos aus deinen Spielen hinzu.</p>'}`}).join('')}
// Im Kader: Fotos sammeln, freistellen, zum Hauptfoto machen, löschen
let foSel='';
function fotoKader(p){const f=(p.pics||[]).find(x=>x.id===foSel);return`<div><h3 style="margin-top:4px">Weitere Fotos</h3><p class="mute">Sammle hier Bilder aus deinen Spielen, bis zu 10 Stück. Beim Posten suchst du unter „Foto“ eins davon aus.</p><div class="strip fos">${foUp(p,'')}${foAll(p,foSel,'fosel')}</div>${f?`<div class="row"><button class="btn" data-a="fomain" data-v="${p.id},${f.id}">Als Hauptfoto</button>${!f.cut||f.r?`<button class="btn alt" data-a="foman" data-v="${p.id},${f.id}">${f.cut?'Freistellung nachbessern':'Spieler freistellen'}</button>`:''}<button class="btn alt" data-a="fodel" data-v="${p.id},${f.id}">Foto löschen</button></div>`:''}</div>`}
async function foAdd(id,files,pick){let neu='',haupt=0,n=0,bad=0,voll=0,frei=null;const u0=S.ui.tpl;navigator.storage?.persist?.().catch(()=>{});
 for(const file of files){const p=P_(id);if(!p)return;if(p.photo&&(p.pics||[]).length>=FO_MAX){voll=1;break}
  if(files.length>1)toast(tr('Fotos werden gespeichert:')+' '+(n+bad+1)+'/'+files.length);
  let r;try{r=await readPhoto(file)}catch{bad++;continue}
  if(!p.photo){await ready(r.photo);Object.assign(P_(id)||{},r,{zoom:1,oy:.2,raw:'',at:null});haupt=1;n++;frei=r.cut?null:'';continue}
  try{const f={id:uid(),k:await foWrite(r.photo),r:'',cut:r.cut,at:null,th:await foThumb(r.photo,r.cut)},q=P_(id);if(!q)return;q.pics=[...(q.pics||[]),f];neu=f.id;n++;frei=r.cut?null:f.id}catch{done();return toast('Der Speicher auf diesem Gerät ist voll. Lösche zuerst ein paar Fotos.')}}
 if(n&&pick&&S.ui.tab==='make'&&S.ui.tpl===u0)foSet(id,{i:neu});else if(neu)foSel=neu;
 if(pick&&neu){const f=P_(id).pics.find(x=>x.id===neu);await ready(foMem.get(f.k))}
 done();if(!n)return toast(voll?'Mehr als 10 Fotos pro Spieler gehen nicht. Lösche zuerst eins.':'Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.');
 toast(voll?'Mehr als 10 Fotos pro Spieler gehen nicht. Lösche zuerst eins.':bad?'Nicht alle Bilder ließen sich öffnen.':n===1?'Foto gespeichert.':'Fotos gespeichert.');if(n===1&&files.length===1&&frei!=null)foMan(id,frei,false)}
async function foMan(id,fid,go){if(!fid)return manAsk(id,go);const f=(P_(id)?.pics||[]).find(x=>x.id===fid);if(!f)return;const old=f.cut&&f.r,src=await foLoad(old?f.r:f.k),im=await ready(src),oi=old?await ready(await foLoad(f.k)):null;if(!im||old&&!oi)return toast('Das Foto lässt sich nicht öffnen.');
 manOpen(im,go,async(photo,at)=>{if(!photo&&!old)return;let n;try{n=photo?{k:await foWrite(photo),r:old?f.r:f.k,cut:true,at,th:await foThumb(photo,true)}:{k:f.r,r:'',cut:false,at:null,th:await foThumb(src,false)}}catch{return toast('Der Speicher auf diesem Gerät ist voll. Lösche zuerst ein paar Fotos.')}
  await ready(foMem.get(n.k));const q=P_(id),o=snap();if(!q||!(q.pics||[]).some(x=>x.id===fid))return;q.pics=q.pics.map(x=>x.id===fid?{...x,...n}:x);const e=foOf(q).e;if(e&&e.i===fid)foSet(id,{i:fid});done();toast(photo?'Spieler freigestellt.':'Foto mit Hintergrund gespeichert.',o)},old?{im:oi,at:f.at||[0,0]}:null)}
const team=c=>({n:c.name,s:c.short||initials(c.name),c:c.c,img:img(c.crest)});
function data(u=S.ui){
 const t=TPL[u.tpl],m=S.match,us=team(S.club),op=team(m.opp),p=P_(u.pid)||S.players[0],p2=P_(u.pid2);
 const pd=p&&{...foFor(p,u),last:last(p.name),img2:u.style==='poster'&&p.photo2?img(p.photo2):null},en=LANG!=='de',min=u.min?(en?'Minute '+u.min:u.min+'. Minute'):'',loc=en?'en-GB':'de-DE';
 const score=m.home?`${m.us}:${m.them}`:`${m.them}:${m.us}`,date=m.date?new Date(m.date+'T12:00').toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long'}):'';
 const w=ways(S.club.c),way=w[u.way]||w[0];
 const o={tpl:u.tpl,ty:(u.ty||{})[u.tpl],style:u.style,way,fmt:u.fmt,club:us,min:'',home:m.home?us:op,away:m.home?op:us,comp:m.comp,head:u.heads[u.tpl]||(en&&u.tpl==='aufstellung'&&m.lineup.length!==11?'Line-up':tr(t.head)),score,shape:'player',photo:pd,bar:score};
 const fx=(u.fx||{})[u.tpl];if(fx){o.mv=(fx.m||{})[fxKey(u)];o.ex=(fx.ex||[]).map(e=>e.k==='b'?{...e,im:img((S.pics||[]).find(p=>p.id===e.p)?.src)}:e)}
 o.spons=S.sponoff?[]:(S.sponsors||[]).map(x=>img(x.src)).filter(Boolean);o.sponDark=!!S.spondark;o.mark=S.markoff?'':tr('Erstellt mit Kickpost');
 if(u.tpl==='frei'){const a=ANL[anlOf(u)];o.solo=1;o.comp='';o.head=u.heads.frei||tr(a.h)}
 if(t.lg){const l=S.league,r=roundNow(u),dt=r&&r.date?new Date(r.date+'T12:00').toLocaleDateString(loc,{day:'numeric',month:'long'}):'';o.tsty=TSTY[u.tsty]?u.tsty:'tafel';o.lname=l.name;o.shape='table';
  if(u.tpl==='tabelle'){const s=standings(),n=s.length,done=rounds().filter(r=>r.g.map(entry).some(q=>q.x!=null)).pop();o.sub=done?tr('Stand: ')+done.name:'';o.rows=s.map((z,i)=>({...z,i:i+1,team:team(whoT(z.id)),own:z.id==='club',z:i<(l.up||0)?1:n>(l.up||0)+(l.down||0)&&i>=n-(l.down||0)?2:0}))}
  else if(u.tpl==='schuetzen'){o.sub=S.club.name;o.tore=scorers({story:9,post:7,quad:5}[u.fmt]).map(x=>({...foFor(x.p,{tpl:'schuetzen'}),name:x.p.name,i:x.i,n:x.n,own:x.i===1&&x.n>0}))}
  else{const g_=r?r.g.map(entry):[];o.sub=[r?r.name:m.comp,dt].filter(Boolean).join(', ');o.res=g_.filter(q=>whoT(q.a)&&whoT(q.b)).map(q=>({a:team(whoT(q.a)),b:team(whoT(q.b)),x:q.x,y:q.y,own:q.a==='club'||q.b==='club'}));if(!r&&m.opp.name)o.res=[{a:o.home,b:o.away,x:m.home?m.us:m.them,y:m.home?m.them:m.us,own:true}]}
  if(modeOf(u.tpl,u)==='bild'){const i=bgId(u.tpl,u),im=MOTIFS[i]?bgPic(i):img((S.bgs.find(b=>b.id===i)||{}).src);if(im)o.bg={img:im,...bgSet(i)}}
  return o}
 const ev=()=>{o.name=pd?.name;o.sub=[pd?.no&&tr('Nummer '+pd.no),min].filter(Boolean).join(' · ')};
 switch(u.tpl){
  case'spieltag':o.name=date;o.sub=m.venue;o.bar=m.time||'VS'; break;
  case'anpfiff':o.name=tr('Es geht los');o.sub=m.venue;o.bar='0:0'; break;
  case'absage':o.name=date;o.sub=u.note||tr('Neuer Termin folgt');o.bar='VS';break;
  case'tor':ev();break;
  case'wechsel':o.subs=[p,p2].map(q=>q?{...foFor(q,u),last:last(q.name),first:q.name.trim().split(/\s+/).slice(0,-1).join(' ')}:{no:'',last:'–',first:''});o.min=u.min;o.subHead=u.heads.wechsel||tr('Wechsel');break;
  case'karte':ev();o.card=u.card==='rot'?'#d81e2c':'#ffd500';o.head=u.heads.karte||tr(u.card==='rot'?'Rote Karte':'Gelbe Karte');break;
  case'abstimmung':o.shape='lineup';o.bar='';o.sub=`${o.home.n} ${score} ${o.away.n}`;o.wahl=voteOf(u).map(i=>{const q=P_(i);return{...foFor(q,{tpl:'abstimmung'}),last:last(q.name)}});o.call=tr(u.fmt==='story'?'Stimmt jetzt ab!':'Schreib die Nummer in die Kommentare');break;
  case'frei':{const f=frText(u);o.name=[f.w,f.o].filter(Boolean).join(', ');o.sub=f.t;o.bar='';break}
  case'motm':o.name=pd?.name;o.sub=pd?.no?tr('Nummer '+pd.no):'';break;
  case'neu':o.name=pd?.name;o.sub=u.note||(pd?.no?(en?'Wears number ':'Trägt ab sofort die ')+pd.no:'');o.bar='';break;
  case'geburtstag':o.name=pd?.name;o.sub=u.note||tr('Das ganze Team gratuliert');o.bar='';break;
  case'halbzeit':case'endstand':o.shape='score';o.bar='';
   o.scorers=Object.values(m.goals.reduce((a,x)=>{const q=P_(x.pid);if(q)(a[x.pid]=a[x.pid]||{n:last(q.name),t:[]}).t.push(x.min?x.min+'’':'');return a},{})).map(x=>(x.n+' '+x.t.filter(Boolean).join(', ')).trim());break;
  case'aufstellung':o.shape='lineup';o.bar=m.time||'VS';o.form=m.form;o.view=u.view;o.lineup=m.lineup.map(i=>{const q=P_(i);return q&&{no:q.no,name:q.name,last:last(q.name),first:q.name.trim().split(/\s+/).slice(0,-1).join(' '),img:img(q.photo),cut:q.cut,zoom:q.zoom,oy:q.oy,capt:m.capt===q.id}});o.coach=S.club.coach||'';
   o.bench=S.players.filter(q=>!m.lineup.includes(q.id)).map(q=>last(q.name)).slice(0,9).join(', ')}
 // Texte für die Stile Verlauf, Schatten, Panel, Diagonale
 const own=u.heads[u.tpl],dd=m.date?new Date(m.date+'T12:00'):null,day=dd?en?dd.toLocaleDateString(loc,{day:'numeric',month:'short'}):dd.getDate()+'.'+(dd.getMonth()+1)+'.':'',when=[dd&&dd.toLocaleDateString(loc,{weekday:'long'}),m.time&&m.time+(en?'':' Uhr')].filter(Boolean).join('  |  ');
 const nm=pd?.name?[...(pd.name.trim().split(/\s+/).length>1?[pd.name.trim().split(/\s+/).slice(0,-1).join(' ')]:[]),pd.last]:[],who=nm.length>1?{pre:nm[0],names:[nm[1]]}:{names:nm};
 const mi=u.min?u.min+(en?'’':'.'):'',as=P_(u.assist),N=m.lineup.length;
 const E={spieltag:{lab:own||'Matchday',big:day||tr('Spieltag'),s2:when,ghost:(dd?String(dd.getDate()):'')||'VS',names:[o.home.n,o.away.n],foot:m.venue,bar:''},
  aufstellung:{lab:own||(en?(ROMAN[N]?'Starting':'Line-up'):'Startelf'),big:ROMAN[N]||'Team',ghost:ROMAN[N]||N,foot:[day,m.time,m.venue].filter(Boolean).join('  |  ')},
  anpfiff:{lab:tr('Anpfiff'),big:own||tr('Los geht’s!'),ghost:'0:0',names:[o.home.n,o.away.n],foot:m.venue,bar:''},
  tor:{lab:(en?'Goal for ':'Tor für ')+S.club.name,big:own||tr('Tor!'),ghost:tr('Tor'),...who,info:[min,as&&as.id!==u.pid&&(en?'Assist: ':'Vorlage: ')+as.name].filter(Boolean)},
  wechsel:{},
  karte:{lab:o.head,big:mi||tr('Karte'),ghost:tr(u.card),...who,info:[pd?.no&&tr('Nummer '+pd.no)].filter(Boolean)},
  halbzeit:{lab:own||tr('Halbzeit'),big:score,ghost:score,names:[o.home.n,o.away.n],foot:m.comp},
  endstand:{lab:own||tr('Endergebnis'),big:score,ghost:score,names:[o.home.n,o.away.n],info:m.ht?[tr('Halbzeit')+' '+m.ht]:[],foot:[m.comp,m.venue].filter(Boolean).join('  |  ')},
  motm:{lab:own||tr('Spieler des Spiels'),big:'MVP',ghost:pd?.no||'MVP',...who,info:[pd?.no&&tr('Nummer '+pd.no)].filter(Boolean)},
  neu:{lab:tr('Neuzugang'),big:own||tr('Willkommen'),ghost:pd?.no||tr('Neu'),...who,info:[o.sub].filter(Boolean)},
  geburtstag:{lab:tr('Geburtstag'),big:own||tr('Alles Gute!'),ghost:pd?.no||tr('Hoch'),...who,info:[o.sub].filter(Boolean)},
  absage:{lab:tr('Spielabsage'),big:own||tr('Abgesagt'),s2:when,ghost:'X',names:[o.home.n,o.away.n],info:[o.sub],bar:''},
  abstimmung:{},
  frei:(f=>({lab:S.club.name,big:o.head,ghost:S.club.short,names:[f.w,f.o].filter(Boolean),info:f.t.length>34?half(f.t):[f.t].filter(Boolean),bar:''}))(frText(u))}[u.tpl];
 if(STYLES[u.style].neu)Object.assign(o,E);
 const mo=modeOf(u.tpl,u);if(mo==='ohne'||NOPL.includes(u.tpl)&&mo!=='bild')o.photo=null;if(mo==='bild')o.photo={none:1};
 o.showP=mo==='spieler'||mo==='beides';
 o.duo=['spieltag','anpfiff','absage'].includes(u.tpl);
 if(mo==='bild'||mo==='beides'){const i=bgId(u.tpl,u),im=MOTIFS[i]?bgPic(i):img((S.bgs.find(b=>b.id===i)||{}).src);if(im)o.bg={img:im,...bgSet(i)}}
 return o}
function render(cv,u,width,rec){const h=FORMATS[u.fmt].h;cv.width=width;cv.height=Math.round(width*h/1080);const x=cv.getContext('2d');x.scale(width/1080,width/1080);draw(x,rec?{...data(u),rec}:data(u))}
let raf,tt;const seen={};
const FT=[PF,BM,...Object.values(STYLES).flatMap(s=>[s.h,s.t]),['800','Barlow Condensed'],['400','Anton']];
function glyphs(){ // Schriften und Sonderzeichen in Namen nachladen, eigene Schriftarten erst bei Bedarf
 const all=[...new Set('ÄHß1'+JSON.stringify([S.club.name,S.match.opp.name,S.match.venue,S.match.comp,S.players.map(p=>p.name+up(p.name)),S.league.teams.map(t=>t.name),S.league.name,rounds().map(r=>r.name),S.ui.heads,S.ui.note,S.ui.fr]))],x=game(S.match.gid);
 const own=[...Object.values(S.ui.ty||{}),...Object.values(x&&x.g||{}).map(p=>p.ty)].filter(Boolean).flatMap(t=>{const b=FONTS[t.f];return b?[b.slice(1),plain(b.slice(1)),['italic '+plain(b.slice(1))[0],b[2]]]:[plain(PF)]});
 const l=[...FT,...own].map(f=>{const k=f.join(),t=all.filter(c=>!(seen[k]||'').includes(c)).join('');seen[k]=(seen[k]||'')+t;return t&&document.fonts.load(font(f,40),t).catch(()=>{})}).filter(Boolean);
 if(l.length)Promise.all(l).then(()=>{for(const k in capR)delete capR[k];paint()})}
function paint(){glyphs();cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
 const l=$('#logo').getContext('2d');l.clearRect(0,0,162,162);g=l;P={bg:appCols()[0],fg:'#fff',ac:'#fff'};crest(team(S.club),81,81,158);
 const v=$('#view');if(v)render(v,S.ui,1080);
 clearTimeout(tt);tt=setTimeout(()=>{document.querySelectorAll('[data-th]').forEach(c=>{if(c.getClientRects().length){const o=JSON.parse(c.dataset.th);render(c,{...(o.tpl&&!o.pid?uiOf(o.tpl):S.ui),...o},+c.dataset.w||260)}});document.querySelectorAll('[data-bgth]').forEach(c=>{const i=c.dataset.bgth,im=MOTIFS[i]?bgPic(i):img(S.bgs.find(b=>b.id===i)?.src);if(im){const w=ways(S.club.c);g=c.getContext('2d');P=w[S.ui.way]||w[0];D={bg:{...bgSet(i),img:im}};bgIn(0,0,180,240)}});const soft=getComputedStyle(document.documentElement).getPropertyValue('--soft').trim();document.querySelectorAll('[data-cr]').forEach(c=>{const k=c.dataset.cr,t=k==='club'?S.club:k==='opp'?S.match.opp:tm(k);if(!t)return;g=c.getContext('2d');g.clearRect(0,0,132,132);P={bg:c.dataset.on?S.club.c[0]:soft,fg:'#fff',ac:'#fff'};crest(team(t),66,66,126)});
  document.querySelectorAll('[data-sh]').forEach(c=>{const p=P_(c.dataset.sh);if(!p)return;g=c.getContext('2d');g.clearRect(0,0,240,272);D={club:{c:S.club.c}};shirt(120,4,232,p.no,last(p.name),soft)});},v?60:0)})}

/* ---------- Bildschirm „Frei gestalten“ ---------- */
// S.ui.fx[Vorlage]={m:{'Stil|Format':{Teil:Änderung}},ex:[eigene Texte und Bilder]}. Die Lage gilt je Stil und Format, weil jeder Stil anders aufgebaut ist.
const FXK=['x','y','s','r'],FXN={spieler:'Spieler',spieler0:'Spieler oben',spieler1:'Spieler unten',text0:'Text oben',text1:'Text unten',titel:'Überschrift',zeile:'Kleine Zeile',verein:'Vereinswappen',vereinsname:'Vereinsname',wettbewerb:'Wettbewerb',wappen:'Beide Wappen',wappen2:'Beide Wappen',leiste:'Leiste mit den Vereinen',info:'Zusatz',karte:'Kartensymbol',heim:'Wappen links',gast:'Wappen rechts',stand:'Spielstand',tore:'Torschützen',bank:'Ersatzbank',vs:'VS',feld:'Ganzes Spielfeld',namen:'Namen der Spieler',raster:'Alle Spieler',strich:'Strich',datum:'Datum',vorname:'Vorname',ort:'Ort und Zeit',trainer:'Trainer',schrift:'Große blasse Schrift',schatten:'Blasses Wappen',wort:'Hochkante Schrift',wahl0:'Spieler 1',wahl1:'Spieler 2',wahl2:'Spieler 3',wahl3:'Spieler 4',foto:'Zweites Foto',minute:'Minute',tabelle:'Tabelle'};
const fxKey=u=>[TPL[u.tpl].lg?styOf(u):u.style,u.fmt,...(u.tpl==='aufstellung'?[u.view,...(u.view==='feld'?[S.match.form]:[])]:[])].join('|');
const fxOf=(u=S.ui)=>(u.fx||{})[u.tpl]||{};
const okFx=f=>{const num=o=>o&&typeof o==='object'&&FXK.every(k=>o[k]==null||Number.isFinite(o[k]))&&(!o.c||/^#[0-9a-f]{6}$/i.test(o.c));return f==null||typeof f==='object'&&(!f.m||typeof f.m==='object'&&Object.values(f.m).every(q=>q&&typeof q==='object'&&Object.values(q).every(num)))&&(!f.ex||Array.isArray(f.ex)&&f.ex.length<=20&&f.ex.every(e=>num(e)&&/^\w+$/.test(e.id)&&(e.k==='t'&&typeof e.t==='string'||e.k==='b'&&typeof e.p==='string')))};
let frS='',frR=[],frU=[],frRaf,frP=new Map(),frD=null,frG=[],frOpen=false;
const frW=()=>{const u=S.ui;u.fx=u.fx||{};const f=u.fx[u.tpl]=u.fx[u.tpl]||{};f.m=f.m||{};f.ex=f.ex||[];return f};
const frX=id=>/^x/.test(id)&&(fxOf().ex||[]).find(e=>'x'+e.id===id);
const frGet=id=>frX(id)||((fxOf().m||{})[fxKey(S.ui)]||{})[id]||{};
function frPut(id,o){const f=frW(),x=frX(id);if(x)return Object.assign(x,o);const k=fxKey(S.ui),q=f.m[k]=f.m[k]||{};q[id]={...q[id],...o}}
const frSnap=()=>JSON.stringify((S.ui.fx||{})[S.ui.tpl]||null);
function frKeep(j=frSnap()){if(frU[frU.length-1]!==j)frU.push(j);if(frU.length>60)frU.shift()}
function frName(id){const x=frX(id);if(x)return x.k==='b'?tr('Eigenes Bild'):(LANG==='de'?'„':'“')+(x.t||'…').slice(0,18)+(LANG==='de'?'“':'”');const m=/^mann(\d+)$/.exec(id);if(m){const p=P_(S.match.lineup[m[1]-1]);return p?p.name:tr('Spieler')}const r=/^name/.test(id)&&frR.find(r=>r.id===id);return r&&r.n?r.n:tr(FXN[id]||'Name')}
const frMid=q=>[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2];
function frDraw(){cancelAnimationFrame(frRaf);frRaf=requestAnimationFrame(frNow)}
function frNow(){if(!frOpen)return;const cv=$('#freev'),rec=[];render(cv,S.ui,864,rec);frR=rec;const c=cv.getContext('2d'),h=FORMATS[S.ui.fmt].h;if(frS&&!rec.some(r=>r.id===frS))frS='';
 const u=1080/Math.max(80,cv.getBoundingClientRect().width),line=(q,w,col)=>{c.beginPath();q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.lineWidth=w;c.strokeStyle=col;c.stroke()};
 if(!frS)for(const r of rec)if(r.q){c.setLineDash([5*u,5*u]);line(r.q,1.2*u,'rgba(255,255,255,.55)');c.lineDashOffset=5*u;line(r.q,1.2*u,'rgba(0,0,0,.4)');c.lineDashOffset=0}c.setLineDash([]);
 for(const[a,b,x,y]of frG){c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.lineWidth=2*u;c.strokeStyle='#ff2d9b';c.stroke()}
 const r=rec.find(r=>r.id===frS);if(r&&r.q){line(r.q,4.5*u,'rgba(0,0,0,.55)');line(r.q,2.2*u,'#ffffff');const[x,y]=frGrip(r.q,h);c.beginPath();c.arc(x,y,9*u,0,7);c.fillStyle='#ffffff';c.fill();c.lineWidth=3*u;c.strokeStyle='#ff2d9b';c.stroke()}
 frUI()}
const frGrip=(q,h)=>[Math.min(1050,Math.max(30,q[2][0])),Math.min(h-30,Math.max(30,q[2][1]))];
const frZ=s=>Math.round(Math.log(s)/Math.log(4)*100);
function frUI(){const m=frS?frGet(frS):{},r=frR.find(r=>r.id===frS),x=frS&&frX(frS),e=$('#freesel'),l=[['',tr('Teil auswählen')],...frR.map(r=>[r.id,frName(r.id)+(r.h?' ('+tr('ausgeblendet')+')':'')])],j=JSON.stringify([l,frS]);
 if(e.dataset.j!==j){e.dataset.j=j;e.innerHTML=l.map(([k,n])=>`<option value="${esc(k)}"${k===frS?' selected':''}>${esc(n)}</option>`).join('')}
 const on=!!r&&!r.h;for(const[k,v]of[['s',frZ(m.s||1)],['r',m.r||0]]){const i=$('#frees'+k);i.disabled=!on;if(document.activeElement!==i||frP.size)i.value=v}
 $('#freehide').textContent=tr(x?'Löschen':r&&r.h?'Einblenden':'Ausblenden');$('#freehide').disabled=!r;$('#freeone').disabled=!r||!!x||!Object.keys(m).length;$('#freeundo').disabled=!frU.length;
 $('#freehint').textContent=!r?tr('Tippe ein Teil an und schieb es an seinen neuen Platz.'):r.h?tr('Dieses Teil ist ausgeblendet.'):tr('Schieben mit einem Finger. Größer und drehen mit zwei Fingern oder am runden Punkt.');
 const cols=on&&r.t?['#ffffff','#101216',...S.club.c.map(v5)].filter((c,i,a)=>a.indexOf(c)===i):[],cj=[frS,on,x&&x.k,cols,m.c].join();const c=$('#freec');
 if(c.dataset.j!==cj&&!(c.contains(document.activeElement)&&document.activeElement.tagName==='INPUT'&&c.dataset.s===frS)){c.dataset.j=cj;c.dataset.s=frS;
  c.innerHTML=trHtml((x&&x.k==='t'?`<input type="text" id="freet" data-free="t" maxlength="90" aria-label="Eigener Text" value="${esc(x.t)}">`:'')+(cols.length?`<button class="chip" data-a="freecol" data-v="" aria-pressed="${!m.c}">Standard</button>${cols.map(q=>`<button class="dot" style="background:${esc(q)}" data-a="freecol" data-v="${esc(q)}" aria-pressed="${m.c===q}" aria-label="Farbe ${esc(q)}"></button>`).join('')}<label class="up">Eigene Farbe<input type="color" id="freeci" data-free="c" value="${esc(m.c||'#ffffff')}"></label>`:''))}}
const frAt=e=>{const cv=$('#freev'),b=cv.getBoundingClientRect(),f=1080/b.width;return{x:(e.clientX-b.left)*f,y:(e.clientY-b.top)*f,f}};
const frIn=(q,x,y,pad)=>{const[a,b,,d]=q,ux=b[0]-a[0],uy=b[1]-a[1],vx=d[0]-a[0],vy=d[1]-a[1],U=Math.hypot(ux,uy)||1,V=Math.hypot(vx,vy)||1,s=((x-a[0])*ux+(y-a[1])*uy)/U,t=((x-a[0])*vx+(y-a[1])*vy)/V;return s>=-pad&&s<=U+pad&&t>=-pad&&t<=V+pad};
const frHits=p=>{const area=q=>Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1])*Math.hypot(q[3][0]-q[0][0],q[3][1]-q[0][1]),l=frR.filter(r=>r.q).reverse(),a=l.filter(r=>frIn(r.q,p.x,p.y,0)),b=l.filter(r=>!a.includes(r)&&area(r.q)<120000&&frIn(r.q,p.x,p.y,16*p.f));return[...a,...b].map(r=>r.id)};
// Merkt sich den Stand beim Aufsetzen der Finger; alles Weitere rechnet von dort, so springt nichts
function frStart(){const l=[...frP.values()],m=frGet(frS),r=frR.find(r=>r.id===frS);frD=r&&r.q&&l.length?{l:l.map(p=>({...p})),x:m.x||0,y:m.y||0,s:m.s||1,r:m.r||0,mid:frMid(r.q),T:r.T0,grip:frD&&frD.grip&&l.length===1}:null}
function frDown(e){e.preventDefault();const a=document.activeElement;if(a&&a.blur)a.blur();try{e.target.setPointerCapture(e.pointerId)}catch(x){}
 const p=frAt(e);if(frP.size>=2)return;frP.set(e.pointerId,p);
 if(frP.size===1){frD=null;const h=FORMATS[S.ui.fmt].h,r=frR.find(r=>r.id===frS),gr=r&&r.q&&frGrip(r.q,h),grip=gr&&Math.hypot(p.x-gr[0],p.y-gr[1])<24*p.f;let hit=[],was=frS;
  if(!grip){hit=frHits(p);if(!hit.includes(frS))frS=hit[0]||''}
  frStart();if(frD)frD.grip=grip;frP.tap={hit,was,x:p.x,y:p.y,f:p.f,j:frSnap(),moved:false}}else{if(frP.tap)frP.tap.moved=true;frStart()}
 frDraw()}
const frTurn=r=>{r=((r+180)%360+360)%360-180;const n=Math.round(r/45)*45;return Math.round(Math.abs(r-n)<3.5?(n===-180?180:n):r)};
function frMove(e){if(!frP.has(e.pointerId))return;const p=frAt(e);frP.set(e.pointerId,p);const t=frP.tap,d=frD;if(!d||!frS)return;
 if(t&&!t.moved){if(Math.hypot(p.x-t.x,p.y-t.y)<6*p.f)return;t.moved=true}
 const l=[...frP.values()],a=d.l,o={},lim=(v,a,z)=>Math.min(z,Math.max(a,v)),h=FORMATS[S.ui.fmt].h;let dx=0,dy=0;frG=[];
 if(d.grip){const[cx,cy]=d.mid,D=(q)=>Math.hypot(q.x-cx,q.y-cy),A=q=>Math.atan2(q.y-cy,q.x-cx);o.s=lim(d.s*D(l[0])/Math.max(20,D(a[0])),.2,5);o.r=frTurn(d.r+(A(l[0])-A(a[0]))*180/Math.PI)}
 else{const n=Math.min(l.length,a.length),av=q=>[q.slice(0,n).reduce((s,p)=>s+p.x,0)/n,q.slice(0,n).reduce((s,p)=>s+p.y,0)/n],[x0,y0]=av(a),[x1,y1]=av(l);dx=x1-x0;dy=y1-y0;
  if(n===2){const v=q=>[q[1].x-q[0].x,q[1].y-q[0].y],[ax,ay]=v(a),[bx,by]=v(l);o.s=lim(d.s*Math.hypot(bx,by)/Math.max(20,Math.hypot(ax,ay)),.2,5);o.r=frTurn(d.r+(Math.atan2(by,bx)-Math.atan2(ay,ax))*180/Math.PI)}
  let X=lim(d.mid[0]+dx,20,1060),Y=lim(d.mid[1]+dy,20,h-20);const z=7*p.f;if(Math.abs(X-540)<z){X=540;frG.push([540,0,540,h])}if(Math.abs(Y-h/2)<z){Y=h/2;frG.push([0,h/2,1080,h/2])}
  dx=X-d.mid[0];dy=Y-d.mid[1];const T=d.T,det=T.a*T.d-T.b*T.c||1;o.x=Math.round(d.x+(T.d*dx-T.c*dy)/det);o.y=Math.round(d.y+(T.a*dy-T.b*dx)/det)} // T: ein Spieler im verschobenen Spielfeld rechnet in dessen Maßen
 frPut(frS,o);frDraw()}
function frUp(e){if(!frP.delete(e.pointerId))return;const t=frP.tap;frG=[];
 if(!frP.size){if(t&&!t.moved&&t.hit.length>1&&t.was===frS){frS=t.hit[(t.hit.indexOf(frS)+1)%t.hit.length]}// noch einmal tippen: das Teil darunter
  if(t&&t.j!==frSnap()){frKeep(t.j);save()}frP.tap=null;frD=null}else frStart();frDraw()}
function frKey(e){if(!frOpen)return;const t=document.activeElement;if(e.key==='Escape')return frClose();if(!frS||t&&/INPUT|SELECT/.test(t.tagName))return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();const m=frGet(frS),k=e.shiftKey?40:8;frKeep();frPut(frS,{x:(m.x||0)+d[0]*k,y:(m.y||0)+d[1]*k});save();frDraw()}}
function frClean(){const u=S.ui,f=(u.fx||{})[u.tpl];if(!f)return;for(const k in f.m||{}){for(const i in f.m[k])if(!Object.keys(f.m[k][i]).length)delete f.m[k][i];if(!Object.keys(f.m[k]).length)delete f.m[k]}f.ex=(f.ex||[]).filter(e=>e.k==='b'||e.t.trim());if(!Object.keys(f.m||{}).length&&!f.ex.length)delete u.fx[u.tpl]}
function frClose(){if(!frOpen)return;frOpen=false;$('#free').hidden=true;document.body.style.overflow='';frP.clear();frP.tap=null;frClean();const c=$('#freev');c.width=c.height=0;done();const b=$('#freebtn');if(b)b.focus({preventScroll:true})}
// Regler, Textfeld und Farbe
function frSet(t,ev){const k=t.dataset.free;if(k==='sel'){frS=t.value;return frDraw()}if(!frS)return;if(!frSet.j)frSet.j=frSnap();
 if(k==='s')frPut(frS,{s:+Math.pow(4,t.value/100).toFixed(3)});if(k==='r')frPut(frS,{r:frTurn(+t.value)});if(k==='t')frPut(frS,{t:t.value});if(k==='c')frPut(frS,{c:v5(t.value)});
 if(ev==='change'){if(frSet.j!==frSnap())frKeep(frSet.j);frSet.j=null}save();frDraw()}
const usedPics=()=>{const l=new Set(),a=f=>f&&(f.ex||[]).forEach(e=>e.p&&l.add(e.p));Object.values(S.ui.fx||{}).forEach(a);S.league.games.forEach(x=>Object.values(x.g||{}).forEach(p=>a(p.fx)));return l};
async function frPic(file){const[c,x]=await shrink(file,900),d=x.getImageData(0,0,c.width,c.height).data;let a=0;for(let i=3;i<d.length;i+=4)if(d[i]<250){a=1;break}const src=a?trim(c,x).toDataURL('image/png'):c.toDataURL('image/jpeg',.88);await ready(src);
 const used=usedPics();S.pics=(S.pics||[]).filter(p=>used.has(p.id));if(S.pics.length>=12)return toast('Mehr als 12 eigene Bilder gehen nicht. Lösche zuerst eins.');const id=uid();S.pics.push({id,src});frAdd({k:'b',p:id})}
function frAdd(o){frKeep();const f=frW();if(f.ex.length>=20)return toast('Mehr als 20 eigene Teile gehen nicht.');const id=uid();f.ex.push({id,x:0,y:0,...o});frS='x'+id;save();frNow()}
const FREE_ACT={
 free(){sync();frS='';frU=[];frG=[];frOpen=true;$('#free').hidden=false;document.body.style.overflow='hidden';$('#freeok').focus({preventScroll:true});frNow()},
 freeok(){frClose()},
 freeundo(){if(!frU.length)return;const j=JSON.parse(frU.pop());S.ui.fx=S.ui.fx||{};if(j)S.ui.fx[S.ui.tpl]=j;else delete S.ui.fx[S.ui.tpl];frSet.j=null;$('#freec').dataset.j='';save();frDraw()},
 freehide(){if(!frS)return;frKeep();const x=frX(frS);if(x){const f=frW();f.ex=f.ex.filter(e=>e!==x);frS=''}else frPut(frS,{h:frGet(frS).h?undefined:1});save();frDraw()},
 freeone(){if(!frS||frX(frS))return;frKeep();delete frW().m[fxKey(S.ui)][frS];save();frDraw()},
 freeall(){if(frSnap()==='null')return;frKeep();delete S.ui.fx[S.ui.tpl];frS='';save();frDraw()},
 freecol(v){if(!frS)return;frKeep();frPut(frS,{c:v||undefined});save();frDraw()},
 freetext(){frAdd({k:'t',t:tr('Dein Text')});const i=$('#freet');if(i){i.focus();i.select&&i.select()}},
 zufall(){zuGo()},zurueck(){zuBack()}};

/* ---------- Zufallsknopf ---------- */
// Ändert nur das Aussehen: Stil, Farben, Schrift, Hintergrund und Ansicht. Namen, Ergebnis und Format bleiben.
let zuL=[],zuT='';
const zuNow=()=>{const u=S.ui,t=u.tpl;return JSON.stringify({style:u.style,tsty:TSTY[u.tsty]?u.tsty:'tafel',way:u.way,view:u.view,mode:(u.mode||{})[t],bg:(u.bg||{})[t],ty:(u.ty||{})[t]})};
function zuPut(o){const u=S.ui,t=u.tpl;for(const k of['style','tsty','way','view'])if(o[k]!=null)u[k]=o[k];for(const k of['mode','bg','ty']){u[k]={...u[k]};if(o[k])u[k][t]=o[k];else delete u[k][t]}}
function zuPick(){const u=S.ui,t=TPL[u.tpl],any=l=>l[Math.random()*l.length|0],p=Math.random,o={},w=ways(S.club.c),last=zuL.slice(-3).map(j=>JSON.parse(j)),old=t.lg?styOf(u):u.style;
 const not=(l,k,n)=>{const r=[old,...last.map(q=>q[k])].slice(0,1+n);return any(l.filter(x=>!r.includes(x)))||any(l)};
 if(t.lg)o.tsty=not(Object.keys(TSTY),'tsty',0);else o.style=not(Object.keys(STYLES),'style',3);
 o.way=w.length>1&&p()<.8?any(w.map((_,i)=>i).filter(i=>i!==(u.way||0))):any(w.map((_,i)=>i));
 const motifs=[...Object.keys(MOTIFS),...(S.bgs||[]).map(b=>b.id)];o.bg=any(motifs);
 const pl=P_(u.pid),pf=pl&&(foOf(pl).f||pl.photo&&pl),photo=!!pf,cut=photo&&pf.cut;
 if(t.lg)o.mode=p()<.7?'bild':'ohne';else if(NOPL.includes(u.tpl))o.mode=p()<.8?'bild':'ohne';else if(t.fr)o.mode=p()<.8?'bild':'beides';
 else if(u.tpl==='wechsel')o.mode=p()<.6?'beides':'spieler';
 else if(u.tpl==='aufstellung')o.mode=any(cut?['beides','beides','spieler','bild']:photo?['spieler','bild']:['bild','beides','spieler']);
 else if(['spieltag','anpfiff','halbzeit','endstand'].includes(u.tpl))o.mode=any(cut?['beides','beides','bild','spieler']:photo?['bild','spieler']:['bild','bild','ohne']);
 else o.mode=any(cut?['beides','beides','spieler']:photo?['spieler']:['beides','spieler','bild']);
 if(u.tpl==='aufstellung')o.view=any(['liste','liste','feld','raster']);
 const ty={},way=w[o.way],st=o.style||'',tab=!!t.lg;
 if(p()<.65){ty.f=any(Object.keys(FONTS).filter(f=>!tab||['wucht','schmal','modern','elegant'].includes(f)));if(p()<.3&&!['hand','elegant'].includes(ty.f))ty.k=true}
 if(p()<.35&&lum(way.fg)>.5&&st!=='panel')ty.s=true; // auf hellem Grund wirkt ein Schatten schmutzig
 if(!tab&&!photo&&p()<.12&&['wucht','schmal','modern','kraft'].includes(ty.f)&&['clean','schatten','licht'].includes(st))ty.u=true;
 if(p()<.35&&!['panel','poster','kurve','licht','voll'].includes(st)&&!tab){const l=[...S.club.c.map(v5),v5(way.ac)].filter(c=>con(c,way.bg)>=4.5&&con(c,way.fg)>1.3);if(l.length)ty.c1=any(l)}
 if(Object.keys(ty).length)o.ty=ty;return o}
function zuGo(){const k=S.ui.tpl+S.match.gid;if(zuT!==k){zuT=k;zuL=[]}sync();const was=zuNow();const o=zuPick();zuL.push(was);if(zuL.length>40)zuL.shift();zuPut(o);done()}
function zuBack(){const j=zuL.pop();if(j){zuPut(JSON.parse(j));done()}}
const zuHas=()=>zuT===S.ui.tpl+S.match.gid&&zuL.length>0;

/* ---------- Oberfläche ---------- */
const TABS={start:'Posten',match:'Spiele',club:'Verein'},UNTER={squad:'club',settings:'club',league:'match'}; // Kader liegt unter Verein, Liga unter Spiele
const tabT=k=>{const t=tr(TABS[k]);return t[0].toUpperCase()+t.slice(1)};
const upUI=()=>`<button class="mz up_" data-a="tab" data-v="${UNTER[S.ui.tab]}">${ico('back')}<span>${tabT(UNTER[S.ui.tab])}</span></button>`;
// Ein großer Knopf statt vieler kleiner: erst nach dem Antippen kommt die Frage, wie es gehen soll
const addUI=(k,t,rows)=>edit==='+'+k?`<div class="ll wahl" tabindex="-1"><div class="wh"><b>${t}</b><button class="ic" data-a="closep" aria-label="Schließen">${ico('zu')}</button></div>${rows}</div>`:`<button class="teil neu" data-a="wahl" data-v="${k}" id="wahl-${k}">${t}</button>`;
const goUp=(f,t,d)=>`<label class="lz lm fl"><span class="lt"><b>${t}</b><span>${d}</span></span>${ico('kamera')}<input type="file" accept="image/*" multiple data-f="${f}|x" aria-label="${t}"></label>`;
const goUI=(at,t,d)=>`<button class="lz lm" ${at}><span class="lt"><b>${t}</b><span>${d}</span></span>${ico('pfeil')}</button>`;
const IC={kamera:'M4 8h3l2-3h6l2 3h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1zM12 17a3.500 3.500 0 100-7 3.500 3.500 0 000 7z',gross:'M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7',klein:'M20 10h-6V4M14 10l7-7M4 14h6v6M10 14l-7 7',zufall:'M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2zM8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01',pfeil:'M5 12h14M13 6l6 6-6 6',zu:'M6 6l12 12M18 6L6 18',frei:'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',undo:'M8 5L4 9l4 4M4 9h10a5 5 0 010 10H9',text:'M4 5h16v11H9l-5 4zM8 9h8M8 12.5h5',start:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',match:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8l4 3-1.5 4.5h-5L8 11zM12 3v5M20.500 10L16 11M17.500 19l-3-3.500M6.500 19l3-3.500M3.500 10L8 11',squad:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-7 7-7s7 3 7 7M16 3.500a4 4 0 010 7M18.500 14.500c2.200 1 3.500 3.300 3.500 6.500',league:'M7 4h10v5a5 5 0 01-10 0zM7 5H4v2a3 3 0 003 3M17 5h3v2a3 3 0 01-3 3M12 14v5M8 20h8',club:'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z',
 inhalt:'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4',schrift:'M5 6V4h14v2M12 4v16M9 20h6',plus:'M12 5v14M5 12h14',check:'M5 13l4 4L19 7',stil:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',farbe:'M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z',foto:'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15.500 9h.01',format:'M7 3h10v18H7z',back:'M15 5l-7 7 7 7',down:'M6 9l6 6 6-6',right:'M9 5l7 7-7 7'};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
/* Aussehen der App: gilt für das Gerät, nicht für den Verein */
// Design (Aufbau) und Farbe sind getrennt wählbar; accent '' = Vereinsfarbe
const TONES={dark:'Dunkel',light:'Hell',color:'Farbig'},SURF={dark:'#17181b',light:'#ffffff',color:'#ffffff'};
const ACCENTS=['#1f6feb','#c8102e','#12994f','#f2b705','#ec6608','#e6007e','#6a1b9a','#111111'];
let tone=document.documentElement.dataset.tone,accent='';if(!TONES[tone])tone='dark';
try{const a=localStorage.getItem('accent');if(/^#[0-9a-f]{6}$/i.test(a||''))accent=a}catch(e){}
const appCols=()=>accent?[accent,'#ffffff']:S.club.c;
const keepLook=()=>{try{localStorage.setItem('tone',tone);localStorage.setItem('accent',accent)}catch(e){}ui()};
function dress(){
 const R=document.documentElement,cs=appCols(),c=cs[0],main=cs.find(x=>lum(x)<.8&&lum(x)>.012),sf=SURF[tone];
 const lift=(a,to,min)=>{for(let t=0;t<1;t+=.08){const m=mix(a,to,t);if(con(m,sf)>=min)return m}return to};
 const acc=tone==='light'?(main?lift(main,'#0f1114',4.5):'#0f1114'):tone==='dark'?(main?lift(main,'#ffffff',3):'#ffffff'):cs.find(x=>con(x,sf)>=1.2)||'#12161c';
 const v={club:c,onclub:best(c,[cs[1]||'#ffffff'],4.5),acc,onacc:tone==='light'?'#ffffff':best(acc,[...cs,'#ffffff'],4.5),act:tone==='dark'?'#ffffff':tone==='light'?'#0f1114':lift(main||c,'#12161c',4.5),tint:mix(main||'#8a9099',sf,tone==='dark'?.72:.8)};
 if(accent)v.act=acc;R.setAttribute('data-own',accent?'1':'0');R.dataset.tone=tone;for(const k in v)R.style.setProperty('--'+k,v[k]);
 if(tone==='color')R.style.setProperty('--soft',mix(main||'#8a9099','#ffffff',.9));else R.style.removeProperty('--soft');
 $('meta[name=theme-color]').content=c}
let navHtml='';
function shell(){
 dress();const setup=S.ui.tab==='setup',m=S.match;document.body.dataset.tab=S.ui.tab;tipUI();
 $('#cname').textContent=S.club.name||tr('Dein Verein');$('#mline').textContent=setup?tr('Einrichtung'):(TEAMS.length>1?tr(S.tm.n)+', ':'')+tr(m.home?'gegen ':'bei ')+(m.opp.name||'…')+(m.time?', '+m.time:'');
 const post=S.ui.tab==='start';document.body.classList.toggle('post',post);if(post){$('#cname').textContent=tr('Was willst du posten?');
  $('#mline').textContent=m.opp.name?[m.date?(d=>d.toLocaleDateString(LANG==='de'?'de-DE':'en-GB',Math.abs(d-new Date(today()+'T12:00'))<6.5*864e5&&m.date>=today()?{weekday:'long'}:{weekday:'short',day:'numeric',month:'short'}))(new Date(m.date+'T12:00')):'',m.time&&m.time+(LANG==='de'?' Uhr':'')].filter(Boolean).join(', ')+' '+tr(m.home?'gegen ':'bei ')+m.opp.name:S.club.name}
 $('#nav').hidden=setup;const nv=Object.entries(TABS).map(([k,v])=>`<button role="tab" data-a="tab" data-v="${k}" aria-selected="${(UNTER[S.ui.tab]||S.ui.tab)===k}">${tabT(k)}</button>`).join('');if(nv!==navHtml)$('#nav').innerHTML=navHtml=nv; // sonst geht ein Tipp auf den Reiter verloren, während ein Feld verlassen wird
 $('#gear').hidden=setup;$('#gear').setAttribute('aria-label',tr('Einstellungen'));$('#gear').setAttribute('aria-pressed',S.ui.tab==='settings');
 $('#lang').hidden=!setup;$('#lang').textContent=LANG==='de'?'EN':'DE';$('#lang').setAttribute('aria-label',LANG==='de'?'Switch to English':'Auf Deutsch umstellen')}
// Kleine Abbilder der drei Designs: [oben, links, Breite, Höhe, Farbe] in Prozent, in der gewählten Farbe
const tonePic=k=>`<i class="tp_" style="background:${SURF[k]}">${k==='color'?`<i style="background:${esc(appCols()[0])}"></i>`:''}</i>`;
const lookUI=()=>`<h3>Hintergrund</h3><div class="sug">${Object.entries(TONES).map(([k,v])=>`<button class="chip" data-a="tone" data-v="${k}" aria-pressed="${tone===k}">${tonePic(k)}${v}</button>`).join('')}</div>
 <h3>Farbe der App</h3><div class="sug sw"><button class="chip" data-a="accent" data-v="" aria-pressed="${!accent}">Vereinsfarbe</button>${ACCENTS.map(x=>`<button class="dot" style="background:${x}" data-a="accent" data-v="${x}" aria-label="Farbe ${x}" aria-pressed="${accent===x}"></button>`).join('')}<label class="up" for="accown">Eigene Farbe<input type="color" id="accown" data-accent value="${esc(accent||S.club.c[0])}"></label></div>`;
const GROUPS={vor:['Vor dem Spiel','Vorher',['spieltag','aufstellung','anpfiff','absage']],live:['Während des Spiels','Live',['tor','wechsel','karte','halbzeit']],nach:['Nach dem Spiel','Danach',['endstand','motm','abstimmung','ergebnisse','tabelle','schuetzen']],team:['Rund ums Team','Team',['frei','neu','geburtstag']]};
let allT=false,allG=false,cview='',tool='',bggr='',justGoal=null; // justGoal: das eben gezählte Tor, Änderungen im Bild gehören dazu
const counted=()=>S.match.goals.includes(justGoal)||S.match.goals.some(x=>x.pid===S.ui.pid&&x.min===S.ui.min);
const goalAdd=()=>counted()?'<p class="mute" style="margin:16px 0 8px">✓ Dieses Tor ist gezählt.</p><div class="row" style="margin-bottom:16px"><button class="btn alt" data-a="goalv">Nächstes Tor eintragen</button></div>':'<div class="row" style="margin:16px 0"><button class="btn" data-a="goal">Tor eintragen, Spielstand +1</button></div>';
// Unter dem Bild stehen nur vier Wörter, alles Seltenere liegt unter „Mehr“. tool '' heißt: nichts offen, das Bild ist groß
const TOOLS={inhalt:'Text',stil:'Aussehen',foto:'Foto',mehr:'Mehr'},MORE={farbe:'Farbe',schrift:'Schrift',format:'Format',text:'Text für den Post'};
const wide=()=>matchMedia('(min-width:900px),(min-width:560px) and (max-height:500px)').matches;
const firstTool=k=>wide()||k==='schuetzen'||k==='abstimmung'||TPL[k].f.includes('player')&&!['spieltag','anpfiff','aufstellung','halbzeit','endstand'].includes(k)?'inhalt':'';
const shareT=()=>phone&&navigator.canShare&&!window.claude?'Teilen':'Speichern';
const thumb=(k,w=260)=>`<canvas data-th='{"tpl":"${k}","fmt":"story"}' data-w="${w}" width="${w}" height="${Math.round(w*16/9)}" aria-hidden="true"></canvas>`;
// Startseite: die fünf häufigsten Bilder zuerst, der Rest klappt auf
const MAIN={spieltag:'Datum, Uhrzeit, Gegner',aufstellung:'Deine Startelf',tor:'Schütze antippen, fertig',endstand:'Nach dem Abpfiff',neu:'Ein neuer Spieler ist da'},
 MORET={anpfiff:'Gleich geht es los',absage:'Das Spiel fällt aus',wechsel:'Wer kommt, wer geht',karte:'Gelb oder Rot',halbzeit:'Der Stand zur Pause',motm:'Wer war der Beste?',abstimmung:'Die Fans wählen den Besten',schuetzen:'Wer hat am meisten getroffen?',frei:'Training, Vereinsfest, Helfer gesucht',ergebnisse:'Alle Spiele vom Spieltag',tabelle:'So steht ihr in der Liga',geburtstag:'Glückwunsch vom Verein'};
const startUI=()=>{const m=S.match,rest=Object.values(GROUPS).flatMap(g=>g[2]).filter(k=>!MAIN[k]),z=(at,t,d,pic)=>`<button class="lz" ${at}><span class="lp">${pic}</span><span class="lt"><b>${t}</b>${d?`<span>${d}</span>`:''}</span>${ico('pfeil')}</button>`,row=k=>z(k==='tor'&&m.gid&&S.players.length?'data-a="goalv"':`data-a="ui" data-v="tpl,${k}"`,TPL[k].n,MAIN[k]||MORET[k],thumb(k,168));
 return`${m.opp.name?'':'<button class="teil neu" data-a="newmatch">Spiel eintragen</button>'}<div class="ll">${Object.keys(MAIN).map(row).join('')}${m.opp.name?z('data-a="paket"','Spieltag-Paket','Alle Bilder zum Spiel auf einmal',thumb('anpfiff',168)):''}${allT?rest.map(row).join(''):`<button class="lz lm" data-a="allt" id="allt"><span class="lt"><b>Weitere Bilder</b><span>Torjäger, Fan-Abstimmung, Training und mehr</span></span>${ico('down')}</button>`}</div>`};
const sel=(id,path,list,val,l)=>`<label for="${id}">${l}<select id="${id}" data-s="${path}">${list}</select></label>`;
const inp=(id,path,val,l,x='')=>`<label for="${id}">${l}<input id="${id}" data-s="${path}" value="${esc(val)}" ${x}></label>`;
const none=v=>`<option value=""${v?'':' selected'}>Keine Angabe</option>`+pls(v);
const pls=v=>S.players.map(p=>opt(p.id,(p.no?p.no+'  ':'')+p.name,v)).join('');
const scoreUI=()=>`<div class="score">${[['us',S.club.name],['them',S.match.opp.name]].map(([k,n])=>`<div>${esc(n)}<div class="row"><button class="ic" data-a="pt" data-v="${k},-1" aria-label="Ein Tor weniger für ${esc(n)}">−</button><b>${S.match[k]}</b><button class="ic" data-a="pt" data-v="${k},1" aria-label="Ein Tor mehr für ${esc(n)}">+</button></div></div>`).join('')}</div>`;
const goalsUI=()=>S.match.goals.length?`<div class="sug">${S.match.goals.map((x,i)=>`<button class="chip" data-a="delgoal" data-v="${i}" aria-label="Tor löschen">${esc(last(P_(x.pid)?.name||'?'))} ${esc(x.min)}’ ×</button>`).join('')}</div>`:'<p class="mute">Noch keine Torschützen eingetragen.</p>';
const lineUI=()=>`<div class="grid">${sel('form','match.form',Object.entries(FORMS).map(([k,v])=>opt(k,k+(v?' ('+v+')':''),S.match.form)).join(''),0,'Formation')}${sel('capt','match.capt',none(S.match.capt),0,'Kapitän')}${inp('coach','club.coach',S.club.coach||'','Trainer','maxlength="40"')}</div><h3>Startelf</h3><div class="lineup">${S.match.lineup.map((id,i)=>`<label for="lu${i}"><span>${posn(i)}</span><select id="lu${i}" data-lu="${i}"><option value="">Frei</option>${pls(id)}</select></label>`).join('')}</div>`;
const voteUI=()=>{const v=voteOf();return`<h3>Wer steht zur Wahl?</h3><div class="grid">${[0,1,2,3].map(i=>`<label for="vo${i}">${esc(tr('Spieler')+' '+(i+1))}<select id="vo${i}" data-vo="${i}">${i>1?none(v[i]||''):pls(v[i])}</select></label>`).join('')}</div><p class="mute">${S.ui.fmt==='story'?'Unten ist Platz frei. Setz dort bei Instagram den Umfrage-Sticker hin.':'Die Fans schreiben die Nummer in die Kommentare.'}</p>`};
const goalUI=()=>{const r=goalSum();return`<h3>Tore</h3><p class="mute">Tore aus deinen Spielen zählen von selbst. Fehlen welche, tippe auf Plus.</p>${S.players.map(p=>`<div class="pl tz"><span>${esc(p.name||tr('Ohne Namen'))}</span><button class="ic" data-a="tz" data-v="${p.id},-1" aria-label="${esc(tr('Ein Tor weniger für #').replace('#',p.name))}">−</button><b>${goalsOf(p,r)}</b><button class="ic" data-a="tz" data-v="${p.id},1" aria-label="${esc(tr('Ein Tor mehr für #').replace('#',p.name))}">+</button></div>`).join('')}`};
const posn=i=>{const f=S.match.form.split('-').map(Number);if(!i)return'Tor';let k=i-1;for(let r=0;r<f.length;r++){if(k<f[r])return r===0?'Abwehr':r===f.length-1?'Angriff':'Mitte';k-=f[r]}};
const ways_=()=>ways(S.club.c);
const sug=(q,who)=>{q=q.trim().toLowerCase();if(!q)return'';const n=s=>s.toLowerCase();const mine=who==='opp'?S.league.teams.filter(t=>n(t.name).includes(q)&&n(t.name)!==q).slice(0,6):[],l=CLUBS.filter(c=>!mine.some(t=>n(t.name)===n(c.n))&&n(c.n).includes(q)||n(c.s)===q).slice(0,6);if(!mine.length&&l.length===1&&n(l[0].n)===q)return'';return mine.map(t=>`<button class="chip" data-a="opp" data-v="${t.id}">${crv(t.id,30)}${esc(t.name)}</button>`).join('')+l.map(c=>`<button class="chip" data-a="pick" data-v="${who}|${esc(c.n)}">${dots(c.c)}${esc(c.n)}</button>`).join('')};
const crv=(id,px)=>`<canvas data-cr="${id}" width="132" height="132" style="width:${px}px;height:${px}px" aria-hidden="true"></canvas>`;
const dots=c=>`<span class="dots">${c.map(x=>`<i style="background:${esc(x)}"></i>`).join('')}</span>`;
const teamUI=(who,c)=>`${inp(who+'name',who+'.name',c.name,who==='club'?'Vereinsname':'Gegner','autocomplete="off" placeholder="Zum Beispiel FC Musterdorf"')}<div class="sug" id="sug-${who}" style="margin:10px 0"></div>
 <div class="row" style="margin:12px 0">${c.crest?`<img src="${esc(c.crest)}" alt="Wappen" style="height:64px;max-width:90px">`:''}<label class="up">${c.crest?'Wappen ersetzen':'Wappen hochladen'}<input type="file" accept="image/*" data-f="crest|${who}" id="cr-${who}"></label>${c.crest?`<button class="btn alt" data-a="cut" data-v="${who}">Wappen zuschneiden</button><button class="btn alt" data-a="nocrest" data-v="${who}">Entfernen</button>`:''}</div>
 <div class="row">${c.c.map((x,i)=>`<label for="${who}c${i}">Farbe ${i+1}<input type="color" id="${who}c${i}" data-c="${who},${i}" value="${esc(x)}"></label>`).join('')}${c.c.length<3?`<button class="btn alt" data-a="addcol" data-v="${who}">Dritte Farbe</button>`:`<button class="btn alt" data-a="delcol" data-v="${who}">Dritte entfernen</button>`}</div>
 ${crestCols?.who===who&&crestCols.sets.length?`<h3>Aus dem Wappen erkannt</h3><div class="sug">${crestCols.sets.map((s,i)=>`<button class="chip" data-a="cols" data-v="${who},${i}">${dots(s)} Übernehmen</button>`).join('')}</div>`:''}
 <div class="grid" style="margin-top:12px">${inp(who+'short',who+'.short',c.short,'Kürzel','maxlength="4"')}</div>`;

const byAbc=()=>[...S.league.teams].sort((a,b)=>a.name.localeCompare(b.name,'de'));
const oppStrip=()=>S.league.teams.length>1?`<div class="strip">${byAbc().map(t=>`<button class="tile" data-a="opp" data-v="${t.id}" aria-pressed="${S.match.opp.id===t.id}">${crv(t.id,56)}<span>${esc(t.name)}</span></button>`).join('')}</div>`:'<p class="mute">Unter „Spiele“ trägst du alle Gegner einmal ein. Danach tippst du sie hier nur noch an.</p>';
let ng=null; // Formular für ein neues Spiel im Spielplan
let byHand=false; // Einrichtung: nächstes Spiel von Hand
const today=()=>{const d=new Date();return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
const gameRow=x=>{const t=tm(x.tid),en=LANG!=='de',d=x.date?new Date(x.date+'T12:00').toLocaleDateString(en?'en-GB':'de-DE',{weekday:'short',day:'numeric',month:'short'}):tr('Ohne Datum'),on=S.match.gid===x.id;
 return`<div class="pl"><span class="pic">${crv(t.id,48)}</span><button data-a="open" data-v="${x.id}"${on?' aria-current="true"':''}>${esc(tr(x.home?'gegen ':'bei ')+t.name)}<br><span class="mute">${esc([d,x.time&&x.time+(en?'':' Uhr'),played(x)&&(x.home?x.us+':'+x.them:x.them+':'+x.us),on&&tr('geöffnet')].filter(Boolean).join(', '))}</span></button><button class="ic" data-a="delgame" data-v="${x.id}" aria-label="Spiel löschen">×</button></div>`};
const BULK=n=>`<label for="bulk">Ein Spieler pro Zeile, Nummer zuerst<textarea id="bulk" rows="${n}" placeholder="1 Max Muster&#10;4 Ali Beispiel"></textarea></label>`;
const addLines=()=>{const l=$('#bulk').value.split('\n').map(x=>x.trim()).filter(Boolean);let n=0;for(const t of l){const m=t.match(/^(\d{1,3})?[\s.,;:)\-]*(.*)$/);if(m[2]){n++;S.players.push({id:uid(),no:m[1]||'',name:m[2].slice(0,40),photo:'',cut:false,zoom:1,oy:.2})}}return n};
const MODES={bild:'Hintergrundbild',spieler:'Spieler',beides:'Spieler vor Hintergrund',ohne:'Ohne Bild'};
// Text zum Posten: capV merkt sich die Fassung je Vorlage, capE eigene Änderungen
const capV={},capE={};
function capCtx(){const u=S.ui,m=S.match,q=P_(u.pid),q2=P_(u.pid2),as=P_(u.assist),en=LANG!=='de',loc=en?'en-GB':'de-DE',day=x=>x?new Date(x+'T12:00').toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long'}):'',n=x=>x&&x.name.trim(),lg=S.league,s=u.tpl==='tabelle'?standings():[],i=s.findIndex(z=>z.id==='club'),r=u.tpl==='tabelle'?rounds().filter(r=>r.g.map(entry).some(x=>x.x!=null)).pop():roundNow(u),me=s[i],up=lg.up||0;let gap='';
 if(me&&i>0&&me.sp&&up&&i>=up){const g=s[up-1].p-me.p;gap=en?`${g} ${g===1?'point':'points'} behind the top ${up}`:g?`Abstand auf Platz ${up}: ${g} ${g===1?'Punkt':'Punkte'}`:`Punktgleich mit Platz ${up}`}
 return{tpl:u.tpl,us:S.club.name.trim()||tr('Dein Verein'),club:S.club.name.trim(),usS:S.club.short,opp:m.opp.name.trim(),oppS:m.opp.short,home:m.home,venue:m.venue,comp:m.comp,time:m.time,day:day(m.date),today:!!m.date&&m.date===today(),my:m.us,their:m.them,ht:m.ht,min:String(u.min||'').trim(),assist:as&&as.id!==u.pid?n(as):'',p:n(q),no:q&&q.no,p2:n(q2),red:u.card==='rot',note:u.note,coach:S.club.coach,
  scorers:Object.values(m.goals.reduce((a,x)=>{const z=P_(x.pid);if(z)(a[x.pid]=a[x.pid]||{n:last(z.name),t:[]}).t.push(x.min?x.min+(en?'’':'.'):'');return a},{})).map(x=>{const t=x.t.filter(Boolean);return x.n+(t.length?` (${t.join(', ')})`:x.t.length>1?` (${x.t.length})`:'')}),
  line:m.lineup.map(P_).filter(Boolean).map(z=>[z.no,z.name.trim()].filter(Boolean).join(' ')+(m.capt===z.id?' (C)':'')),league:lg.name,round:r?r.name:'',res:u.tpl==='ergebnisse'&&r?r.g.map(entry).filter(x=>whoT(x.a)&&whoT(x.b)).map(x=>`${whoN(x.a)} ${x.x==null||x.y==null?'–':x.x+':'+x.y} ${whoN(x.b)}`):[],pos:me&&me.sp?i+1:0,pts:me?me.p:0,gap,tags:S.tags,emoji:!S.noemo,fr:frText(u),frh:u.heads.frei||tr(ANL[anlOf(u)].h),tore:u.tpl==='schuetzen'?scorers(9).filter(x=>x.n).map(x=>`${x.i}. ${x.p.name.trim()} (${x.n})`):[],wahl:u.tpl==='abstimmung'?voteOf(u).map((i,k)=>`${k+1}: ${P_(i).name.trim()}`):[]}}
function capNow(){const c=capCtx(),en=LANG!=='de';return{body:capText(c,capV[S.ui.tpl]||0,en),tags:capTags(c,en)}}
const capFull=()=>{const c=capNow();return capE[c.body]!=null?capE[c.body]:c.body+'\n\n'+c.tags};
const capUI=()=>`<div class="row capb" style="margin-bottom:12px"><button class="btn" data-a="capc">Text kopieren</button><button class="btn alt" data-a="capn">Anderer Text</button></div><label for="cap">Text zum Posten<textarea id="cap" data-cap="1" rows="8">${esc(capFull())}</textarea></label><div class="sug" style="margin:12px 0 14px"><button class="chip" data-a="capm" aria-pressed="${!S.noemo}">Emojis</button>${capE[capNow().body]!=null?'<button class="chip" data-a="capo">Meine Änderungen verwerfen</button>':''}</div><label for="tags">Eigene Hashtags, immer dabei<input id="tags" data-tags="1" value="${esc(S.tags||'')}" maxlength="200" placeholder="#MeinVerein #NurZusammen" autocapitalize="off" autocorrect="off"></label>`;
// Ältere Geräte können die Zwischenablage nur über ein markiertes Textfeld füllen
async function capPut(t,box){try{await navigator.clipboard.writeText(t);return true}catch{}const e=document.createElement('textarea');e.value=t;e.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';(box||document.body).append(e);e.select();e.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch{}e.remove();return ok}
async function capCopy(){toast(await capPut(capFull())?'Text kopiert. Füge ihn jetzt in deinem Beitrag ein.':'Kopieren klappt hier nicht. Markiere den Text und kopiere ihn von Hand.')}
const manBtn=p=>p.photo&&(!p.cut||p.raw)?`<button class="btn${p.cut?' alt':''}" data-a="man" data-v="${p.id}">${p.cut?'Freistellung nachbessern':'Spieler freistellen'}</button>`:'';
async function manAsk(id,go){const p=P_(id),old=p.cut&&p.raw,src=old?p.raw:p.photo,im=await ready(src),oi=old?await ready(p.photo):null;if(!im||old&&!oi)return toast('Das Foto lässt sich nicht öffnen.');manOpen(im,go,(photo,at)=>{const o=snap(),q=P_(id);if(!q)return;if(photo)Object.assign(q,{photo,cut:true,raw:src,at,zoom:1,oy:.2});else if(old)Object.assign(q,{photo:src,cut:false,raw:'',at:null,zoom:1,oy:.2});done();toast(photo?'Spieler freigestellt.':'Foto mit Hintergrund gespeichert.',photo||old?o:undefined)},old?{im:oi,at:p.at||[0,0]}:null)}
// Stil Poster: Spielerfoto und kleines zweites Foto direkt im Editor
function posterUI(){const u=S.ui,p=P_(u.pid);if(u.style!=='poster'||!p||u.tpl==='wechsel'||NOPL.includes(u.tpl)||TPL[u.tpl].lg||!['spieler','beides'].includes(modeOf(u.tpl)))return'';
 const f=(k,n,m)=>`<label class="up">${n}<input type="file" id="${k}q" accept="image/*" data-f="${k}|${p.id}"></label>${m}`;
 return`${(foOf(p).f||p).cut?'':`<p class="mute">Dieses Design wirkt am besten mit einem freigestellten Spieler. Die App schneidet den Hintergrund für dich weg.</p>`}
 <div class="row" style="margin-bottom:16px">${u.tpl==='aufstellung'?'':f('photo2',p.photo2?'Zweites Foto ersetzen':'Zweites Foto dazu',p.photo2?`<button class="btn alt" data-a="nophoto2" data-v="${p.id}">Zweites Foto entfernen</button>`:'')}</div>`}
const BGG={foto:'Fotos',gemalt:'Gezeichnet',wappen:'Wappen',eigen:'Eigene'},bgGroup=k=>MOTIF_FOTOS.includes(k)?'foto':k==='wappen'||k==='muster'?'wappen':MOTIFS[k]?'gemalt':'eigen';
function bgUI(){const t=S.ui.tpl,mo=modeOf(t),i=bgId(t),b=bgSet(i),own=!MOTIFS[i],pl=P_(S.ui.pid);
 const list=[...(S.bgs||[]).map((x,n)=>[x.id,'Foto '+(n+1)]).reverse(),...Object.entries(MOTIFS)];
 const da=Object.keys(BGG).filter(g=>list.some(([k])=>bgGroup(k)===g)),gr=da.includes(bggr)?bggr:bgGroup(i);
 return`<div class="sug eine" style="margin-bottom:8px">${Object.entries(MODES).filter(([k])=>!NOPL.includes(t)&&!TPL[t].lg||k==='bild'||k==='ohne').map(([k,v])=>`<button class="chip" data-a="mode" data-v="${k}" aria-pressed="${mo===k}">${v}</button>`).join('')}</div>${fotoUI()}
 ${mo==='bild'||mo==='beides'?`<div class="sug bgg">${da.map(g=>`<button class="chip" data-a="bggr" data-v="${g}" aria-pressed="${gr===g}">${BGG[g]}</button>`).join('')}</div>
 <div class="strip">${list.filter(([k])=>bgGroup(k)===gr).map(([k,v])=>`<button class="th" data-a="bg" data-v="${k}" aria-pressed="${i===k}"><canvas data-bgth="${k}" width="180" height="240" aria-hidden="true"></canvas>${v}</button>`).join('')}</div>
 <div class="row" style="margin:6px 0 12px"><button class="btn" data-a="fit" id="fitbtn">Bild verschieben</button>${own?'<button class="btn alt" data-a="delbg">Foto löschen</button>':''}</div>
 ${mo==='beides'&&pl&&(foOf(pl).f||pl).photo!==''&&!(foOf(pl).f||pl).cut?'<p class="mute">Das Foto dieses Spielers hat noch seinen eigenen Hintergrund und verdeckt das Bild. Tippe oben auf „Spieler freistellen“.</p>':''}
 `:''}${posterUI()}<label class="up">Foto als Hintergrund<input type="file" id="bgquick" accept="image/*" data-f="bg|x"></label>`}
/* Anpassen: Vorschau und Regler zusammen auf einem Bildschirm, Verschieben mit dem Finger */
let fitP='',fitB=null,fitRaf,fingers=new Map();
const FIT=[['z','Größe',1,3],['x','Links oder rechts',0,1],['y','Oben oder unten',0,1],['tint','Vereinsfarbe',0,1]];
function fitDraw(){cancelAnimationFrame(fitRaf);fitRaf=requestAnimationFrame(()=>{if($('#fit').hidden)return;render($('#fitv'),S.ui,900);if(fitP)return foDraw();fitB=D.bg&&D.bg.box;if(!fitB)return;const b=bgSet(bgId(S.ui.tpl)),r={x:fitB.rx>2,y:fitB.ry>2};
 for(const[k]of FIT){const e=$('#fit'+k);if(document.activeElement!==e||fingers.size)e.value=k==='x'?1-fitB.x:k==='y'?1-b.y:b[k];if(k==='x'||k==='y')e.disabled=!r[k]}
 $('#fithint').textContent=tr(r.x&&r.y?'Schieb das Bild mit dem Finger. Mit zwei Fingern machst du es größer.':'Schieb das Bild mit dem Finger. Größer geht es in alle Richtungen.')})}
function fitClose(){$('#fit').hidden=true;document.body.style.overflow='';fingers.clear();done();const b=$(fitP?'#fofit'+fitP:'#fitbtn');fitP='';if(b)b.focus({preventScroll:true})}
// Dasselbe Fenster für das Spielerfoto. Ohne eigene Lage gilt die vom Hauptfoto
function foLage(){const p=P_(fitP),{e,f}=foOf(p),b=FOB[fitP]||{};if(e&&e.z)return{z:e.z,x:e.x,y:e.y};const z=f?1:p.zoom||1,oy=f?.2:p.oy??.2;return{z,x:.5,y:!b.cut?1-oy:z>1?.5+(b.h-b.ih)*(oy-1)/b.h:.5}}
function foPut(o){const l={...foLage(),...o},c=(v,a,z)=>Math.min(z,Math.max(a,v));foSet(fitP,{i:(foOf(P_(fitP)).e||{}).i||'',z:c(l.z,(FOB[fitP]||{}).cut?.5:1,3),x:c(l.x,0,1),y:c(l.y,0,1)})}
function foDraw(){const b=FOB[fitP];if(!b)return;const l=foLage(),r={x:b.cut||b.rx>2,y:b.cut||b.ry>2};$('#fitz').min=b.cut?.5:1;for(const k of['z','x','y']){const e=$('#fit'+k);if(document.activeElement!==e||fingers.size)e.value=l[k];if(k!=='z')e.disabled=!r[k]}
 $('#fithint').textContent=tr(r.x&&r.y?'Schieb das Bild mit dem Finger. Mit zwei Fingern machst du es größer.':'Schieb das Bild mit dem Finger. Größer geht es in alle Richtungen.')}
function foMove(o,n,e){const l=[...fingers.values()],b=FOB[fitP],a=foLage();if(!b)return;if(l.length===2){const q=l[0]===o?l[1]:l[0],d=a=>Math.hypot(a.x-q.x,a.y-q.y);foPut({z:a.z*d(n)/Math.max(20,d(o))})}
 else if(l.length===1){const f=1080/$('#fitv').getBoundingClientRect().width,p={};if(b.rx>2)p.x=a.x+(n.x-o.x)*f/b.rx;if(b.ry>2)p.y=a.y+(n.y-o.y)*f/b.ry;foPut(p)}fingers.set(e.pointerId,n);fitDraw()}
function fitMove(e){const o=fingers.get(e.pointerId);if(o&&fitP)return foMove(o,{x:e.clientX,y:e.clientY},e);if(!o||!fitB)return;const l=[...fingers.values()],n={x:e.clientX,y:e.clientY},b=bgSet(bgId(S.ui.tpl)),lim=(v,a,z)=>Math.min(z,Math.max(a,v));
 if(l.length===2){const q=l[0]===o?l[1]:l[0],d=(a)=>Math.hypot(a.x-q.x,a.y-q.y);bgPut({z:lim(b.z*d(n)/Math.max(20,d(o)),1,3)})}
 else if(l.length===1){const f=1080/$('#fitv').getBoundingClientRect().width,p={};if(fitB.rx>2)p.x=fitB.x=lim(fitB.x-(n.x-o.x)*f/fitB.rx,0,1);if(fitB.ry>2)p.y=lim(b.y-(n.y-o.y)*f/fitB.ry,0,1);bgPut(p)}
 fingers.set(e.pointerId,n);fitDraw()}
const TYC=[['c1','Farbe der Überschrift'],['c2','Farbe der übrigen Texte']];
const allBtn=k=>`<button class="btn alt" data-a="all" data-v="${k}" style="margin-top:12px">Für alle Bilder übernehmen</button>`;
const styOf=u=>TPL[u.tpl].lg?TSTY[u.tsty]?u.tsty:'tafel':u.style;
function typeUI(){const u=S.ui,ty=(u.ty||{})[u.tpl]||{},e=tyNow(ty,styOf(u),u.tpl),w=ways(S.club.c),way=w[u.way]||w[0],cols=[...new Set(['#ffffff','#101216',...S.club.c.map(v5),v5(way.ac)])];
 return`<div class="strip">${[['','Standard',headFont(styOf(u))],...Object.entries(FONTS).map(([k,[n,...f]])=>[k,n,f])].map(([k,n,f])=>`<button class="fn" data-a="ty" data-v="f,${k}" aria-pressed="${(ty.f||'')===k}"><span style="font:${f[0]} 27px/1.2 '${f[1]}',sans-serif" aria-hidden="true">Aa</span>${n}</button>`).join('')}</div>
 <div class="sug" style="margin-top:12px">${[['k','Kursiv'],['u','Umriss'],['s','Schatten'],['g','Großbuchstaben']].map(([k,n])=>`<button class="chip" data-a="ty" data-v="${k}," aria-pressed="${!!e[k]}">${n}</button>`).join('')}</div>
 ${TYC.map(([k,n])=>`<h3>${n}</h3><div class="sug sw"><button class="chip" data-a="ty" data-v="${k}," aria-pressed="${!ty[k]}">Standard</button>${cols.map(c=>`<button class="dot" style="background:${esc(c)}" data-a="ty" data-v="${k},${esc(c)}" aria-pressed="${ty[k]===c}" aria-label="Farbe ${esc(c)}"></button>`).join('')}<label class="up">Eigene Farbe<input type="color" data-ty="${k}" value="${esc(ty[k]||'#ffffff')}"></label></div>`).join('')}
 <div class="row">${allBtn('ty')}<button class="btn alt" data-a="ty" data-v="reset," style="margin-top:12px">Zurücksetzen</button></div>`}
/* Spiele: Liste, Spielseite mit allen Bildern, Bearbeiten */
let mview='list',from='start';
const dShort=x=>x.date?new Date(x.date+'T12:00').toLocaleDateString(LANG==='de'?'de-DE':'en-GB',{weekday:'short',day:'numeric',month:'short'}):tr('Ohne Datum');
const resOf=x=>x.home?x.us+':'+x.them:x.them+':'+x.us;
const over=x=>!!x.date&&x.date<today();
function gameCard(x,big){const t=tm(x.tid),cr=k=>`<canvas data-cr="${k}" width="132" height="132" aria-hidden="true"></canvas>`,side=[[ 'club',S.club.name],[t.id,t.name]];if(!x.home)side.reverse();
 const n=Object.values(x.g||{}),ok=n.filter(p=>p.ok).length,inf=ok?ok===1?tr('1 Bild gespeichert'):ok+tr(' Bilder gespeichert'):n.length?tr('Bilder begonnen'):tr('Noch keine Bilder');
 const h=side.map(([k,l])=>`<span class="gt">${cr(k)}<span>${esc(l)}</span></span>`);
 return`${h[0]}<span class="gm"><b>${esc(played(x)||over(x)?resOf(x):x.time||'VS')}</b><span>${esc(dShort(x))}</span></span>${h[1]}${big?'':`<span class="gi">${esc([x.comp,inf].filter(Boolean).join(', '))}</span>`}`}
const sortGames=()=>{const gs=[...S.league.games].sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:1);return[gs.filter(x=>!over(x)),gs.filter(over).reverse()]};
const gameOpts=()=>sortGames().flat().map(x=>opt(x.id,tr(x.home?'gegen ':'bei ')+tm(x.tid).name+', '+dShort(x),S.match.gid)).join('');
/* Schnelles Tor: Minute steht schon da, Torschütze antippen, Bild ist fertig */
let qmin='';
function minuteNow(){const m=S.match;if(m.date!==today()||!m.time)return'';const d=(Date.now()-new Date(m.date+'T'+m.time))/6e4;return d<0||d>135?'':String(Math.max(1,d<=62?Math.min(45,Math.ceil(d)):Math.min(90,Math.ceil(d-17))))}
function goalView(){const m=S.match,l=[...new Set([...m.lineup,...S.players.map(p=>p.id)])].map(P_).filter(Boolean),names=[S.club.name,m.opp.name||tr('Gegner')];if(!m.home)names.reverse();
 return`<div class="row hd"><button class="btn alt bk" data-a="goalx">${ico('back')}Zurück</button></div><div class="gnow"><span>${esc(names[0])}</span><b>${m.home?m.us+':'+m.them:m.them+':'+m.us}</b><span>${esc(names[1])}</span></div>
 <div class="gmin"><label for="qmin">Minute</label><button class="ic" data-a="qm" data-v="-1" aria-label="Eine Minute weniger">−</button><input id="qmin" data-q="1" value="${esc(qmin)}" inputmode="numeric" maxlength="5"><button class="ic" data-a="qm" data-v="1" aria-label="Eine Minute mehr">+</button></div>
 <h2>Wer hat getroffen?</h2><div class="gp">${l.map(p=>`<button data-a="qg" data-v="${p.id}"><b>${esc(p.no||'–')}</b>${esc(last(p.name)||p.name)}</button>`).join('')}</div>
 <div class="row" style="margin-top:16px"><button class="btn alt" data-a="qg" data-v="-">Ohne Torschütze oder Eigentor</button><button class="btn alt" data-a="qg" data-v="them">${esc(tr('Tor für ')+(m.opp.name||tr('Gegner')))}</button></div>${m.goals.length?`<h3>Bisherige Tore</h3>${goalsUI()}`:''}`}
/* Liga: Tabelle, Ergebnisse, Spielplan, Gegner */
let lview='table',rsel='',tedit='',pair='';
const LV={table:'Tabelle',res:'Ergebnisse',plan:'Spielplan',teams:'Vereine'};
const segUI=()=>`<div class="seg lseg">${Object.entries(LV).map(([k,v])=>`<button data-a="lv" data-v="${k}" aria-pressed="${lview===k}">${v}</button>`).join('')}</div>`;
const numIn=(id,at,v,l,x='')=>`<input id="${id}" ${at} value="${v==null?'':v}" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${esc(l)}" ${x}>`;
const LEAGUE={
table(){const l=S.league,s=standings(),n=s.length,z=i=>i<(l.up||0)?' z1':n>(l.up||0)+(l.down||0)&&i>=n-(l.down||0)?' z2':'';
 if(!l.teams.length)return`<h2>Tabelle</h2><p class="mute">Trage zuerst die Vereine deiner Liga ein. Am schnellsten geht es mit einem Bildschirmfoto der Tabelle, zum Beispiel von fussball.de. Die App liest Vereine, Punkte und Wappen daraus.</p><div class="row">${scUp('Aus Bildschirmfoto',' main')}<button class="btn alt" data-a="lv" data-v="teams">Vereine eintragen</button><button class="btn alt" data-a="pastetb">Tabelle einfügen</button></div>${pasteTb()}`;
 return`<div class="row hd"><h2>Tabelle</h2><button class="btn" data-a="ui" data-v="tpl,tabelle">Bild erstellen</button></div>
 ${demoBtn()}
 <div class="tb"><div class="tr th_"><span></span><span></span><span></span><span>Sp</span><span>Diff</span><span>Pkt</span></div>${s.map((q,i)=>`<button class="tr${q.id==='club'?' me':''}${z(i)}" data-a="te" data-v="${q.id}" aria-expanded="${tedit===q.id}"><span>${i+1}</span>${crv(q.id,34)}<span class="tn">${esc(whoN(q.id))}</span><span>${q.sp}</span><span>${signed(q.t-q.g)}</span><b>${q.p}</b></button>${tedit===q.id?`<div class="edit"><div class="g6">${[['s','Siege',q.s],['u','Remis',q.u],['n','Niederlagen',q.n],['t','Tore',q.t],['g','Gegentore',q.g],['p','Punkte',q.p]].map(([k,t,v])=>`<label for="tb${k}">${t}${numIn('tb'+k,`data-tb="${k}"`,v,t)}</label>`).join('')}</div><p class="mute" style="margin:0">Trag den Stand so ein, wie er jetzt ist. Neue Ergebnisse zählen dann von hier weiter.</p><div class="row"><button class="btn" data-a="te" data-v="">Fertig</button>${q.id==='club'?'':`<button class="btn alt" data-a="tout" data-v="${q.id}">Aus der Tabelle nehmen</button>`}</div></div>`:''}`).join('')}</div>
 <p class="mute" style="margin-top:14px">Sie rechnet sich aus deinen Ergebnissen selbst weiter. Tippe einen Verein an, um seine Werte zu ändern.</p>
 ${addUI('tab','Neue Tabelle einlesen',goUp('scan','Aus Bildschirmfoto','Zum Beispiel von FUSSBALL.DE')+goUI('data-a="pastetb"','Tabelle einfügen','Als Text, eine Zeile pro Verein'))}${pasteTb()}
 <h3>Auf- und Abstieg</h3><div class="grid">${['up','down'].map((k,j)=>`<label for="l${k}">${['Plätze oben, grün','Plätze unten, rot'][j]}<select id="l${k}" data-ln="${k}">${[0,1,2,3,4,5,6].map(v=>opt(v,v,l[k]||0)).join('')}</select></label>`).join('')}</div>
 ${l.teams.some(t=>t.out)?`<h3>Nicht in der Tabelle</h3><div class="sug">${l.teams.filter(t=>t.out).map(t=>`<button class="chip" data-a="tin" data-v="${t.id}">${crv(t.id,30)}${esc(t.name)} +</button>`).join('')}</div>`:''}`},
res(){const l=rounds(),r=l.find(x=>x.id===rsel)||l[l.length-1];if(r)rsel=r.id;
 if(!S.league.teams.length)return`<h2>Ergebnisse</h2><p class="mute">Lies deinen Spieltag per Bildschirmfoto ein, dann kommen die Vereine von selbst. Oder trage sie zuerst von Hand ein.</p><div class="row">${rsUp('Aus Bildschirmfoto')}<button class="btn alt" data-a="lv" data-v="teams">Vereine eintragen</button></div>`;
 const h=`<h2>Ergebnisse</h2>${demoBtn()}${addUI('erg','Spieltag hinzufügen',goUp('res','Aus Bildschirmfoto','Alle Ergebnisse auf einmal')+goUI('data-a="addr"','Von Hand eintragen','Partie für Partie'))}${r&&r.inTab!==undefined?'<div class="sug" style="margin-bottom:12px"><button class="chip" data-a="rsint" aria-pressed="true">Steht schon in der Tabelle</button></div>':''}`;if(!r)return h+'<p class="mute">Lege einen Spieltag an und trage alle Ergebnisse ein. Die Tabelle rechnet sich dann selbst aus.</p>';
 const E=r.g.map(entry),used=E.flatMap(q=>[q.a,q.b]),free=inTable().filter(i=>!used.includes(i));if(pair&&!free.includes(pair))pair='';
 return h+`${l.length>1?`<div class="strip" id="rstrip">${l.map(x=>`<button class="chip" data-a="rs" data-v="${x.id}" aria-pressed="${x===r}">${esc(x.name||'Ohne Namen')}</button>`).join('')}</div>`:''}
 <div class="grid" style="margin:8px 0 14px"><label for="rname">Spieltag<input id="rname" data-r="name" value="${esc(r.name)}" maxlength="24"></label><label for="rdate">Datum<input id="rdate" type="date" data-r="date" value="${esc(r.date||'')}"></label></div>
 ${E.map((q,i)=>`<div class="rr${q.a==='club'||q.b==='club'?' me':''}"><span class="rt">${crv(q.a,34)}<span>${esc(whoN(q.a))}</span></span><span class="rs">${numIn('rx'+i,`data-rx="${i},x"`,q.x,tr('Tore ')+whoN(q.a))}<i>:</i>${numIn('ry'+i,`data-rx="${i},y"`,q.y,tr('Tore ')+whoN(q.b))}</span><span class="rt">${crv(q.b,34)}<span>${esc(whoN(q.b))}</span></span><button class="ic" data-a="delr" data-v="${i}" aria-label="Partie entfernen">×</button></div>`).join('')}
 ${free.length>1?`<h3>${pair?esc(whoN(pair))+' '+tr('gegen wen?'):'Partie hinzufügen'}</h3><p class="mute">${pair?'Tippe jetzt den Auswärtsverein an.':'Tippe zuerst den Heimverein an, dann den Gegner.'}</p><div class="sug">${free.map(i=>`<button class="chip" data-a="pr" data-v="${i}" aria-pressed="${pair===i}">${crv(i,30)}${esc(whoN(i))}</button>`).join('')}</div>`:''}
 <div class="row" style="margin-top:22px">${r.g.length?'<button class="btn" data-a="rimg">Bild erstellen</button><button class="btn alt" data-a="lv" data-v="table">Tabelle ansehen</button>':''}<button class="btn alt" data-a="delround">Spieltag löschen</button></div>`}};
const demoBtn=()=>S.league.demo?'<p class="mute">Das sind Beispiele. <button class="lnk" data-a="nodemo">Beispiele löschen</button></p>':'';
const pasteTb=()=>edit==='pastetb'?`<div class="edit"><label for="tbt">Eine Zeile pro Verein: Platz, Name, Spiele, Siege, Unentschieden, Niederlagen, Tore, Punkte<textarea id="tbt" rows="8" placeholder="1 SV Muster 19 12 4 3 41:20 40&#10;2 TuS Beispiel 19 11 3 5 38:24 36"></textarea></label><div class="row"><button class="btn" data-a="tbok">Übernehmen</button><button class="btn alt" data-a="closep">Abbrechen</button></div></div>`:'';
const sponUI=()=>{const l=S.sponsors||[];return`<h2>Sponsoren</h2><p class="mute">Lade die Logos einmal hoch, dann stehen sie unten auf jedem Bild. Am besten mit durchsichtigem Hintergrund.</p>
 ${l.length?`<div class="sp${S.spondark?' dk':''}">${l.map(x=>`<span><img src="${esc(x.src)}" alt="Logo"><button class="ic" data-a="delsp" data-v="${x.id}" aria-label="Logo löschen">×</button></span>`).join('')}</div>`:''}
 <div class="row"><label class="up">Logo hochladen<input type="file" id="sponq" accept="image/*" data-f="spon|x"></label></div>${l.length?`<div class="sug" style="margin-top:12px">${sponChip()}<button class="chip" data-a="spd" aria-pressed="${!!S.spondark}">Dunkle Leiste für helle Logos</button></div>`:''}`};
const sponChip=()=>`<button class="chip" data-a="spo" aria-pressed="${!S.sponoff}">Sponsoren auf den Bildern</button>`;
const MATCH={
list(){const[next,past]=sortGames(),card=x=>`<button class="gc" data-a="open" data-v="${x.id}">${gameCard(x)}</button>`;
 return`${teamBar()}<div class="ll" style="margin-bottom:24px">${goUI('data-a="lv" data-v="table"','Tabelle','So steht ihr in der Liga')}${goUI('data-a="lv" data-v="res"','Ergebnisse','Alle Spiele vom Spieltag')}</div><div class="lw"><h2>Deine Spiele</h2>${addUI('spiel','Spiel hinzufügen',goUp('plan','Spielplan einlesen','Alle Spiele aus einem Bildschirmfoto')+goUI('data-a="newmatch"','Einzeln eintragen','Gegner, Datum, Uhrzeit'))}
 ${next.length+past.length?'':'<p class="mute">Noch kein Spiel eingetragen. Lege dein erstes Spiel an, dann entstehen die Bilder dazu von selbst.</p>'}
 ${next.length?`<div class="gl">${(allG?next:next.slice(0,3)).map(card).join('')}</div>`:''}${past.length?`<h3>Vorbei</h3><div class="gl">${(allG?past:past.slice(0,2)).map(card).join('')}</div>`:''}${!allG&&(next.length>3||past.length>2)?`<button class="lz lm" data-a="allg"><span class="lt"><b>${esc(tr('Alle # Spiele zeigen').replace('#',next.length+past.length))}</b></span>${ico('down')}</button>`:''}</div>`},
game(){const x=game(S.match.gid);if(!x)return MATCH.list();const end=over(x);
 const next=`<div class="ll">${goUI('data-a="rematch"','Rückspiel anlegen','Gleicher Gegner, Heim und Auswärts getauscht')}${goUI('data-a="again"','Neues Spiel, gleiche Bilder','Du wählst nur den nächsten Gegner')}${goUI(`data-a="delgame" data-v="${x.id}"`,'Spiel löschen','Mit allen Bildern dazu')}</div>`;
 return`<div class="row hd"><button class="btn alt bk" data-a="mv" data-v="list">${ico('back')}Alle Spiele</button><button class="btn alt" data-a="mv" data-v="edit">Bearbeiten</button></div>
 <div class="gc gcb">${gameCard(x,1)}<span class="gi">${esc([x.comp,x.venue].filter(Boolean).join(', '))}</span></div>
 ${end?`<div class="edit"><b>Das Spiel ist vorbei.</b><span class="mute">Es bleibt gespeichert, bis du es löschst.</span>${next}</div>`:''}
 <button class="teil neu" data-a="goalv">Tor eintragen</button>
 <div class="ll">${goUI('data-a="paket"','Spieltag-Paket','Alle Bilder zum Spiel auf einmal')}</div>
 <h2 style="margin-top:24px">Bilder</h2><div class="gg">${Object.keys(TPL).filter(k=>!noGame(k)).map(k=>{const p=(x.g||{})[k];return`<button class="mini" data-a="ui" data-v="tpl,${k}"><span class="mt">${thumb(k)}${p&&p.ok?`<i>${ico('check')}</i>`:''}</span>${TPL[k].n}${p?`<span class="mute">${p.ok?'Gespeichert':'Bearbeitet'}</span>`:''}</button>`}).join('')}</div>
 <div class="two" style="margin-top:28px"><section><h2>Spielstand</h2>${scoreUI()}</section><section><h2>Torschützen</h2>${goalsUI()}</section></div>
 ${end?'':`<h2 style="margin-top:28px">Wie geht es weiter?</h2>${next}`}`},
edit(){const m=S.match,x=game(m.gid);return`<div class="row hd"><button class="btn alt bk" data-a="mv" data-v="${x?'game':'list'}">${ico('back')}Zurück</button></div>
 <h2>${x?'Spiel bearbeiten':'Neues Spiel'}</h2><div class="two"><section><h3 style="margin-top:0">Gegner</h3>${oppStrip()}${teamUI('opp',m.opp)}</section><section><h3 style="margin-top:0">Wann und wo</h3><div class="grid">${sel('home','match.home',opt('1','Heimspiel',m.home?1:0)+opt('0','Auswärtsspiel',m.home?1:0),0,'Wo')}${inp('comp','match.comp',m.comp,'Wettbewerb','maxlength="30" placeholder="21. Spieltag"')}${inp('date','match.date',m.date,'Datum','type="date"')}${inp('time','match.time',m.time,'Anstoß','type="time"')}${inp('venue','match.venue',m.venue,'Spielort','maxlength="40"')}</div><button class="btn" data-a="mdone" style="margin-top:20px">Fertig, zu den Bildern</button></section></div>`}};
const VIEWS={
// Einrichtung in drei Schritten: Tabelle, Spielplan, Kader. Alles geht per Bildschirmfoto, alles lässt sich überspringen oder tippen
setup(){const k=S.ui.step,m=S.match,l=S.league,nav=(t,back=1)=>`<div class="row snav"><button class="btn" data-a="next">${t}</button>${back?'<button class="btn alt" data-a="back">Zurück</button>':''}</div>${before||k===1?`<div class="row" style="margin-top:4px"><button class="btn alt" data-a="cancel">${before?'Abbrechen':'Erst mit Beispiel ansehen'}</button></div>`:''}`,
 got=t=>`<p class="got">${ico('check')}<span>${esc(t)}</span></p>`,quick=(t,btn)=>`<div class="quick"><p>${t}</p>${btn}</div>`,
 hand=byHand||!l.games.length&&!!m.opp.name,nx=[...l.games].filter(x=>x.date>=today()&&!played(x)).sort(byWhen)[0];
 return`<div style="max-width:640px;margin:auto"><p class="mute" style="margin-top:0">Schritt ${k} von 3</p>${k===1?`<h2>Wie heißt dein Verein?</h2>
 ${l.teams.length?got(tr('# Gegner sind eingetragen.').replace('#',l.teams.length)):quick('Am schnellsten geht es mit einem Bildschirmfoto eurer Tabelle: Verein, Gegner, Wappen und Farben sind dann da.',scUp('Tabelle hochladen'))}
 ${teamUI('club',S.club)}${nav('Weiter zum Spielplan',0)}`:
 k===2?`<h2>Wann spielt ihr?</h2>
 ${l.games.length?got(tr('# Spiele sind eingetragen.').replace('#',l.games.length))+(nx?`<p>${esc(tr('Nächstes Spiel')+': '+tr(nx.home?'gegen ':'bei ')+tm(nx.tid).name+', '+new Date(nx.date+'T12:00').toLocaleDateString(LANG==='de'?'de-DE':'en-GB',{weekday:'short',day:'numeric',month:'short'})+(nx.time?', '+nx.time:''))}</p>`:'')+`<div class="row">${plUp('Weiteres Bild')}</div>`:
 quick('Mach ein Bildschirmfoto vom Spielplan, zum Beispiel bei FUSSBALL.DE: Alle Spiele mit Datum und Uhrzeit sind dann eingetragen.',plUp('Spielplan hochladen'))+(hand?`<h3>Nächstes Spiel</h3>${teamUI('opp',m.opp)}<div class="grid" style="margin-top:12px">${sel('home','match.home',opt('1','Heimspiel',m.home?1:0)+opt('0','Auswärtsspiel',m.home?1:0),0,'Wo')}${inp('date','match.date',m.date,'Datum','type="date"')}${inp('time','match.time',m.time,'Anstoß','type="time"')}${inp('venue','match.venue',m.venue,'Spielort','maxlength="40"')}${inp('comp','match.comp',m.comp,'Wettbewerb','maxlength="30" placeholder="Zum Beispiel Kreisliga A"')}</div>`:'<div class="row"><button class="btn alt" data-a="byhand">Nächstes Spiel von Hand eintragen</button></div>')}
 ${nav(l.games.length||hand?'Weiter zum Kader':'Überspringen')}`:
 `<h2>Wer spielt mit?</h2>
 ${S.players.length?got(tr('# Spieler im Kader').replace('#',S.players.length)+': '+S.players.map(p=>last(p.name)).join(', '))+`<div class="row">${luUp('Weiteres Bild')}</div>`:quick('Mach ein Bildschirmfoto vom Kader oder einer Aufstellung bei FUSSBALL.DE oder Transfermarkt: Die Spieler sind dann angelegt.',luUp('Kader hochladen'))}
 <div style="margin-top:16px">${BULK(5)}</div><p class="mute">Oder kopiere die Liste einfach aus WhatsApp oder den Notizen. Fotos fügst du danach unter „Verein“ hinzu.</p>${nav('Fertig')}`}</div>`},
start(){return teamBar()+bakUI()+nextUI()+startUI()},
goal(){return goalView()},
make(){const u=S.ui,t=TPL[u.tpl],f=t.f,has=x=>f.includes(x);
 const th=(k,v,l,on,o)=>`<button class="th" data-a="ui" data-v="${k},${v}" aria-pressed="${on}"><canvas data-th='${JSON.stringify(o)}' width="260" height="${Math.round(260*FORMATS[u.fmt].h/1080)}" aria-hidden="true"></canvas>${l}</button>`;
 const pan=(k,h)=>`<div role="tabpanel"${tool===k?'':' hidden'}>${h}</div>`;
 const sub=(k,h)=>pan(k,`<button class="mz" data-a="tool" data-v="mehr">${ico('back')}<span>${MORE[k]}</span></button>${h}`),mr=(at,t,x='')=>`<div class="mr"><button ${at}><span>${t}</span>${x?'':ico('pfeil')}</button>${x}</div>`;
 return`<div class="ed"><div class="edh"><div class="tp"><span>${t.n}</span>${ico('down')}<select id="tplsel" data-tpl="1" aria-label="Vorlage wählen">${Object.entries(TPL).map(([k,v])=>opt(k,v.n,u.tpl)).join('')}</select></div><button class="ic back" data-a="edback" aria-label="Schließen">${ico('zu')}</button></div>
 <div class="edv"><canvas id="view" role="img" aria-label="Vorschau ${t.n}"${hasBg()?' data-a="fit" style="cursor:pointer"':foWho().some(p=>foOf(p).f||p.photo)?` data-a="fofit" data-v="${foWho().find(p=>foOf(p).f||p.photo).id}" style="cursor:pointer"`:''}></canvas></div>
 <div class="edp"><div class="wz${tool?' auf':''}" role="tablist">${Object.entries(TOOLS).map(([k,v])=>`<button role="tab" id="tool-${k}" data-a="tool" data-v="${k}" aria-selected="${tool===k||k==='mehr'&&!!MORE[tool]}">${v}</button>`).join('')}</div>
 <div class="pan" id="pan"${tool?'':' hidden'}>
 ${pan('mehr',Object.entries(MORE).map(([k,v])=>mr(`data-a="tool" data-v="${k}"`,v)).join('')+mr('data-a="free" id="freebtn"','Frei gestalten')+mr('data-a="zufall" id="zubtn"','Zufall',zuHas()?`<button class="chip" data-a="zurueck" id="zubk">Vorheriges Design</button>`:''))}
 ${pan('stil',t.lg?`<div class="strip">${Object.entries(TSTY).map(([k,v])=>th('tsty',k,v.n,styOf(u)===k,{tsty:k})).join('')}</div>`:`<div class="strip">${Object.entries(STYLES).map(([k,v])=>th('style',k,v.n,u.style===k,{style:k})).join('')}</div>${allBtn('style')}`)}
 ${sub('farbe',`<div class="strip">${ways_().map((w,i)=>th('way',i,w.n,(u.way||0)===i,{way:i})).join('')}</div>${allBtn('way')}`)}
 ${sub('text',capUI())}
 ${sub('schrift',typeUI())}
 ${pan('foto',bgUI())}
 ${sub('format',`<div class="row" style="flex-wrap:nowrap">${Object.entries(FORMATS).map(([k,v])=>`<button class="fm" data-a="ui" data-v="fmt,${k}" aria-pressed="${u.fmt===k}"><i style="height:${Math.round(30*v.h/1080)}px"></i>${v.n} ${v.s}</button>`).join('')}</div>`)}
 ${pan('inhalt',`${u.tpl==='frei'?`<h3 style="margin-top:0">Worum geht es?</h3><div class="sug" style="margin-bottom:14px">${Object.entries(ANL).map(([k,a])=>`<button class="chip" data-a="anl" data-v="${k}" aria-pressed="${anlOf(u)===k}">${a.n}</button>`).join('')}</div>`:''}<div class="grid">
 ${u.tpl==='ergebnisse'&&rounds().length?`<label for="rsel">Spieltag<select id="rsel" data-s="ui.rid">${rounds().map(r=>opt(r.id,r.name||tr('Ohne Namen'),roundNow().id)).join('')}</select></label>`:''}
 ${!noGame(u.tpl)&&S.league.games.length>1?`<label for="gamesel">Spiel<select id="gamesel" data-op="1">${S.match.gid?'':'<option value="">Keine Angabe</option>'}${gameOpts()}</select></label>`:''}
 ${has('player')&&(!['spieltag','anpfiff','aufstellung','halbzeit','endstand','frei'].includes(u.tpl)||['spieler','beides'].includes(modeOf(u.tpl)))?sel('pid','ui.pid',pls(u.pid),0,u.tpl==='wechsel'?'Kommt rein':'Spieler'):''}${has('player2')?sel('pid2','ui.pid2',pls(u.pid2),0,'Geht raus'):''}
 ${has('min')?inp('min','ui.min',u.min,'Minute','inputmode="numeric" maxlength="5"'):''}
 ${has('assist')?sel('assist','ui.assist',none(u.assist),0,'Vorlage'):''}
 ${u.tpl==='endstand'?inp('ht','match.ht',S.match.ht||'','Halbzeitstand','placeholder="1:0" maxlength="7"'):''}
 ${has('card')?sel('card','ui.card',opt('gelb','Gelb',u.card)+opt('rot','Rot',u.card),0,'Karte'):''}
 ${has('note')?inp('note','ui.note',u.note,'Text darunter','maxlength="60"'):''}
 ${has('lineup')?sel('viewsel','ui.view',opt('liste',STYLES[u.style].neu?'Liste mit Spielerfoto':'Liste',u.view)+opt('feld','Spielfeld',u.view)+opt('raster','Foto-Raster',u.view),0,'Darstellung'):''}
 ${inp('headin','ui.heads.'+u.tpl,u.heads[u.tpl]||'','Überschrift',`placeholder="${esc(u.tpl==='frei'?ANL[anlOf(u)].h:t.head)}" maxlength="24"`)}
 ${u.tpl==='frei'?(f=>inp('frw','ui.fr.w',f.w,'Wann','maxlength="40" placeholder="Zum Beispiel Dienstag, 19 Uhr"')+inp('fro','ui.fr.o',f.o,'Wo','maxlength="40" placeholder="Zum Beispiel Sportplatz"')+inp('frt','ui.fr.t',f.t,'Text darunter','maxlength="70"'))(frText(u)):''}
</div>${u.tpl==='abstimmung'?voteUI():''}${u.tpl==='schuetzen'?goalUI():''}
 ${has('addgoal')?goalAdd():''}
 ${has('score')?'<h3>Spielstand</h3>'+scoreUI():''}${u.tpl==='halbzeit'||u.tpl==='endstand'||has('addgoal')?'<h3>Torschützen</h3>'+goalsUI():''}
 ${has('lineup')?'<div style="margin-top:14px">'+lineUI()+'</div>':''}
 ${t.lg&&u.tpl!=='schuetzen'?`<div class="row" style="margin-top:16px"><button class="btn" data-a="lgo">${u.tpl==='tabelle'?'Tabelle bearbeiten':'Ergebnisse bearbeiten'}</button></div>`:''}${(S.sponsors||[]).length?`<div class="sug" style="margin-top:16px">${sponChip()}</div>`:''}
 ${S.sample?'<p class="mute">Spieler, Gegner und Ergebnis sind Beispiele. Trage unter „Verein“ und „Spiele“ deine eigenen Daten ein.</p>':''}`)}
 </div>${u.tpl==='tor'&&!window.claude?`<div class="tlr"><button class="teil" data-a="save" id="savebtn">${shareT()}</button><button class="teil vid" data-a="video" id="vidbtn">Als Video</button></div>`:`<button class="teil" data-a="save" id="savebtn">${shareT()}</button>`}</div></div>`},
match(){return MATCH[mview]()},
squad(){const ohne=S.players.filter(p=>!p.photo).length;return upUI()+`<div class="lw"><h2>${S.players.length} Spieler im Kader</h2>${S.sample?'<p class="mute">Das sind Beispiele. <button class="lnk" data-a="clearp">Beispielspieler löschen</button></p>':ohne?'<p class="mute">Tippe auf die Kamera und wähle ein normales Foto. Den Hintergrund schneidet die App auf Wunsch weg.</p>':''}
 ${addUI('kader','Spieler hinzufügen',goUp('lu','Aus Bildschirmfoto','Zum Beispiel von FUSSBALL.DE')+goUI('data-a="addp"','Einzeln eintippen','Nummer und Name')+goUI('data-a="paste"','Liste einfügen','Zum Beispiel aus WhatsApp'))}
 ${edit==='paste'?`<div class="edit">${BULK(7)}<div class="row"><button class="btn" data-a="bulk">Übernehmen</button><button class="btn alt" data-a="closep">Abbrechen</button></div></div>`:''}
 <div class="sq">${S.players.map(p=>edit===p.id?`<div class="edit"><div class="grid">${inp('pn','p.no',p.no,'Nummer','inputmode="numeric" maxlength="3"')}${inp('pname','p.name',p.name,'Name','maxlength="40"')}</div>
 <div class="row">${p.photo?`<img class="pic" src="${esc(p.photo)}" alt="" style="height:90px">`:''}<label class="up">${p.photo?'Foto ersetzen':'Foto hochladen'}<input id="pf" type="file" accept="image/*" data-f="photo|${p.id}"></label>${manBtn(p)}${p.photo?'<button class="btn alt" data-a="nophoto">Foto entfernen</button>':''}</div>
 ${fotoKader(p)}${p.photo?`<div class="grid">${inp('pz','p.zoom',p.zoom,'Größe','type="range" min="1" max="2.2" step="0.05"')}${inp('po','p.oy',p.oy,'Ausschnitt oben bis unten','type="range" min="0" max="1" step="0.02"')}</div><canvas data-th='${esc(JSON.stringify({tpl:'tor',pid:p.id,foto:{}}))}' style="width:170px;border-radius:8px"></canvas>`:''}
 <div class="row"><button class="btn" data-a="closep">Fertig</button><button class="btn alt" data-a="delp" data-v="${p.id}">Spieler löschen</button></div></div>`:
 `<div class="pw${p.photo?'':' of'}"><button class="pc" data-a="editp" data-v="${p.id}"><b class="no">${esc(p.no||'')}</b><span class="pic">${p.photo?`<img src="${esc(p.photo)}" alt="">`:`<canvas data-sh="${p.id}" width="240" height="272" aria-hidden="true"></canvas>`}</span><span>${esc(p.name||'Ohne Namen')}<br><span class="mute">${p.photo?(p.no?'Nummer '+esc(p.no):'Ohne Nummer'):'Foto fehlt'}</span></span></button>${p.photo?'':`<label class="up pf" aria-label="${tr('Foto hochladen')+': '+esc(p.name||'')}">${ico('kamera')}<input type="file" accept="image/*" data-f="photo|${p.id}"></label>`}</div>`).join('')}</div></div>`},
league(){return upUI()+segUI()+(LEAGUE[lview]?`<div class="lw">${LEAGUE[lview]()}</div>`:VIEWS.lteams())},
lteams(){const l=S.league,now=today(),gs=[...l.games].sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:1),next=gs.filter(x=>!x.date||x.date>=now),past=gs.filter(x=>x.date&&x.date<now).reverse();
 return`<div class="lw">${lview==='teams'?`<section><h2>Deine Liga</h2>${inp('lname','league.name',l.name,'Name der Liga','maxlength="30" placeholder="Zum Beispiel Kreisliga A"')}
 <h3>${l.teams.length} Gegner gespeichert</h3><p class="mute">Wappen, Farben und Platz bleiben gespeichert. Gegner, die du unter „Spiele“ einträgst, kommen von selbst dazu.</p>
 ${addUI('team','Gegner hinzufügen',goUp('scan','Aus Bildschirmfoto','Alle Vereine aus der Tabelle')+goUI('data-a="addt"','Einzeln eintippen','Name, Wappen, Farben')+goUI('data-a="pastet"','Liste einfügen','Ein Verein pro Zeile'))}
 ${edit==='pastet'?`<div class="edit"><label for="bulkt">Ein Verein pro Zeile<textarea id="bulkt" rows="8" placeholder="SV Muster&#10;TuS Beispiel"></textarea></label><div class="row"><button class="btn" data-a="bulkt">Übernehmen</button><button class="btn alt" data-a="closep">Abbrechen</button></div></div>`:''}
 <div style="margin-top:12px">${byAbc().sort((a,b)=>!!a.name-!!b.name).map(t=>edit===t.id?`<div class="edit" id="tedit">${teamUI('team',t)}<div class="grid">${inp('tvenue','team.venue',t.venue||'','Platz bei Auswärtsspielen','maxlength="40"')}</div><div class="row"><button class="btn" data-a="closet">Fertig</button><button class="btn alt" data-a="delt" data-v="${t.id}">Gegner löschen</button></div></div>`:
 `<div class="pl tm"><span class="pic">${crv(t.id,48)}</span><button data-a="editt" data-v="${t.id}">${esc(t.name||'Ohne Namen')}<br><span class="mute">${t.crest?'Wappen gespeichert':'Noch kein Wappen'}</span></button>${t.crest?'':`<label class="up">Wappen<input type="file" accept="image/*" data-f="crest|${t.id}" aria-label="Wappen hochladen"></label>`}</div>`).join('')}</div></section>`:`
 <section><h2>Spielplan</h2>${ng?'':addUI('plan','Spiel hinzufügen',goUp('plan','Aus Bildschirmfoto','Alle Spiele mit Datum, Uhrzeit und Wappen')+(l.teams.length?goUI('data-a="addg"','Einzeln eintragen','Gegner, Datum, Uhrzeit'):''))}${l.teams.length?`${ng?`<div class="edit"><div class="grid">${sel('ngt','ng.tid',byAbc().map(t=>opt(t.id,t.name,ng.tid)).join(''),0,'Gegner')}${sel('ngh','ng.home',opt('1','Heimspiel',ng.home?1:0)+opt('0','Auswärtsspiel',ng.home?1:0),0,'Wo')}${inp('ngd','ng.date',ng.date,'Datum','type="date"')}${inp('ngz','ng.time',ng.time,'Anstoß','type="time"')}${inp('ngc','ng.comp',ng.comp,'Wettbewerb','maxlength="30"')}</div><div class="row"><button class="btn" data-a="saveg">Spiel speichern</button><button class="btn alt" data-a="closeg">Schließen</button></div></div>`:''}`:'<p class="mute">Trage zuerst einen Gegner ein.</p>'}
 ${next.length?'<h3>Nächste Spiele</h3><p class="mute">Tippe ein Spiel an, dann siehst du alle Bilder dazu.</p>'+next.map(gameRow).join(''):''}${past.length?'<h3>Gespielt</h3>'+past.map(gameRow).join(''):''}</section>`}</div>`},
club(){const zu=`<button class="mz up_" data-a="cv" data-v="">${ico('back')}<span>${tabT('club')}</span></button>`,n=(S.sponsors||[]).length;
 if(!cview)return`${teamBar()}<div class="ll">${goUI('data-a="tab" data-v="squad"','Kader',esc(tr('# Spieler im Kader').replace('#',S.players.length)))}${goUI('data-a="cv" data-v="teams"','Mannschaften',TEAMS.length>1?esc(TEAMS.map(t=>tr(t.n)).join(', ')):'Zweite, Frauen oder Jugend anlegen')}${goUI('data-a="cv" data-v="daten"','Name, Wappen, Farben',esc(S.club.name||tr('Noch nicht eingetragen')))}${goUI('data-a="cv" data-v="spons"','Sponsoren',n===1?'1 Logo':n?esc(tr('# Logos').replace('#',n)):'Stehen unten auf jedem Bild')}${goUI('data-a="tab" data-v="settings"','Einstellungen','Aussehen, Sprache, Sicherung')}</div>`;
 if(cview==='teams')return zu+teamsUI();
 if(cview==='spons')return zu+`<div class="lw">${sponUI()}${n?teamAll('spons'):''}</div>`;
 return zu+`<div class="two"><section><h2>Dein Verein</h2><p class="mute">Tippe den Namen ein und wähle deinen Verein, dann kommen die Farben von selbst. Steht er nicht in der Liste, lade das Wappen hoch: Die App liest die Farben daraus.</p>${teamUI('club',S.club)}${teamAll('club')}</section>
 <section><h2>So sehen deine Designs aus</h2><div class="strip">${Object.keys(STYLES).slice(0,4).map((k,i)=>`<button class="th" data-a="go" data-v="${k},${i%ways_().length}"><canvas data-th='${JSON.stringify({style:k,way:i%ways_().length,tpl:'tor',fmt:'story'})}' style="height:230px"></canvas>${STYLES[k].n}</button>`).join('')}</div><p class="mute">Verein, Kader und Fotos bleiben auf diesem Gerät. Fotos und Wappen brauchst du mit Erlaubnis, bei Kindern die der Eltern.</p></section></div>`},
settings(){return upUI()+`<div class="two"><section><h2>Aussehen der App</h2>${lookUI()}<p class="mute">Deine Grafiken bleiben gleich, nur die App sieht anders aus.</p><div class="row" style="margin-top:20px"><button class="btn alt" data-a="intro">Einleitung ansehen</button><button class="btn alt" data-a="tipagain">Hinweise nochmal zeigen</button></div><p class="mute" style="margin-top:14px"><a href="info/impressum.html" style="color:inherit">Impressum</a> · <a href="info/datenschutz.html" style="color:inherit">Datenschutz</a></p><h2 style="margin-top:28px">Deine Grafiken</h2><div class="row"><button class="chip" data-a="mark" aria-pressed="${!S.markoff}">„Erstellt mit Kickpost“ zeigen</button></div><p class="mute">Steht klein unten rechts auf deinen Bildern. Damit hilfst du uns, bekannter zu werden.</p><h2 style="margin-top:28px">Sprache</h2><div class="row">${[['de','Deutsch'],['en','English']].map(([k,v])=>`<button class="chip" data-a="setlang" data-v="${k}" aria-pressed="${LANG===k}">${v}</button>`).join('')}</div></section>
 ${appUI()}<section><h2>Daten</h2><p class="mute">${esc(bakWann())}</p><div class="row"><button class="btn alt" data-a="backup">Sicherung speichern</button><label class="up">Sicherung laden<input type="file" id="restore" accept=".json,application/json" data-f="restore|x"></label><button class="btn alt" data-a="setup">Neuen Verein einrichten</button></div><p class="mute">Mit der Sicherung nimmst du alles auf ein anderes Gerät mit. Ein neuer Verein ersetzt den jetzigen, sichere ihn also vorher.</p></section></div>`}};
let shown='';
/* Kurze Hinweise: jeder Bereich erklärt sich beim ersten Besuch, nach „Verstanden“ nie wieder */
const TIPS={start:['So geht’s los','Tippe ein Bild an, um es zu bearbeiten. Mit „Spieltag-Paket“ teilst du alle Bilder zum Spiel auf einmal.'],
make:['Mach das Bild zu deinem','Tippe unter dem Bild auf Text, Aussehen oder Foto. Nochmal tippen, und das Bild ist wieder groß. Farbe, Schrift und Format findest du unter „Mehr“.'],
match:['Deine Spiele','Tippe ein Spiel an: Dort trägst du Tore ein und findest alle Bilder dazu. Ein ganzer Spielplan lässt sich per Bildschirmfoto einlesen.'],
squad:['Fotos für deine Spieler','Tippe auf die Kamera neben einem Namen. Die App schneidet auf Wunsch den Hintergrund weg, und dein Spieler erscheint auf den Grafiken.'],
league:['Tabelle ohne Tippen','Lies Tabelle, Ergebnisse und Spielplan per Bildschirmfoto ein. Aus den Ergebnissen rechnet sich die Tabelle selbst weiter.'],
club:['Dein Auftritt','Name, Wappen und Farben gelten für alle Grafiken. Hier kannst du auch eure Sponsoren einfügen.']};
const tipsSeen=()=>{try{return(localStorage.getItem('tips')||'').split(',')}catch(e){return['aus']}};
const tipsPut=l=>{try{localStorage.setItem('tips',l.join(','))}catch(e){}};
let tipNow='';
function tipUI(){const k=S.ui.tab,s=tipsSeen(),el=$('#tip'),t=TIPS[k]&&!s.includes('aus')&&!s.includes(k)?k:'';if(t===tipNow&&(!t||el.dataset.l===LANG))return;tipNow=t;el.hidden=!t;el.dataset.l=LANG;
 el.innerHTML=t?trHtml(`<b>${TIPS[t][0]}</b><p>${TIPS[t][1]}</p><div><button class="btn" data-a="tipok">Verstanden</button><button class="tipaus" data-a="tipoff">Keine Hinweise mehr</button></div>`):''}

function ui(){const key=S.ui.tab+(S.ui.tab==='make'?tool:tone+accent+mview+lview+cview),same=key===shown,Q='.strip,.slides',sc=[...document.querySelectorAll(Q)].map(e=>e.scrollLeft),ps=$('#pan')?.scrollTop,f=document.activeElement?.id;shown=key;shell();document.querySelectorAll('#main canvas').forEach(c=>{c.width=c.height=0});/* Bildspeicher sofort freigeben, sonst läuft er auf älteren iPhones voll */$('#main').innerHTML=trHtml(VIEWS[S.ui.tab]());
 if(same){document.querySelectorAll(Q).forEach((e,i)=>e.scrollLeft=sc[i]||0);if($('#pan'))$('#pan').scrollTop=ps||0}
 else if(S.ui.tab==='make')document.querySelectorAll('.pan [aria-pressed=true]').forEach(e=>{const q=e.closest('.strip');if(q&&e.offsetParent)q.scrollLeft=e.offsetLeft-q.offsetLeft-q.clientWidth/2+e.offsetWidth/2});
 if(f)document.getElementById(f)?.focus({preventScroll:true});paint();enterAnim(same)}
// Bewegung nur beim Wechsel der Ansicht, nicht bei jeder Eingabe
let animT;function enterAnim(same){const m=$('#main');clearTimeout(animT);m.classList.remove('enter');if(same)return;void m.offsetWidth;m.classList.add('enter');animT=setTimeout(()=>m.classList.remove('enter'),900)}
// Kleiner Jubel beim Tor
function cheer(){const d=document.createElement('div');d.className='cheer';d.setAttribute('aria-hidden','true');const c=['#ffffff',S.club.c[0],S.club.c[1]||'#ffd500','#ffd500'];d.innerHTML=`<b>${tr('Tor!')}</b>`+Array.from({length:36},(_,i)=>`<i style="left:${(i*37+7)%100}%;background:${esc(c[i%4])};animation-delay:${(i%9)*.05}s;-webkit-transform:rotate(${i*47}deg)"></i>`).join('');document.body.appendChild(d);setTimeout(()=>d.remove(),1900)}
document.addEventListener('touchstart',()=>{},{passive:true}); // damit iPhones das Eindrücken der Knöpfe zeigen
let toastT,undo;function toast(t,u){const e=$('#toast'),f=typeof u==='function';e.children[0].textContent=tr(t);e.children[1].textContent=tr(f?'Text kopieren':'Rückgängig');e.children[1].hidden=!u;undo=u;e.hidden=false;clearTimeout(toastT);e.classList.toggle('info',!u);toastAt=Date.now();toastT=setTimeout(()=>e.hidden=true,u?6000:2500)}
// Eine Meldung verschwindet beim nächsten Antippen, damit sie nichts verdeckt
let toastAt=0;document.addEventListener('click',e=>{const t=$('#toast');if(!t.hidden&&Date.now()-toastAt>400&&!t.contains(e.target))t.hidden=true},true);
$('#toast').children[1].onclick=()=>{if(typeof undo==='function')return undo();S=undo;if(S.ui.tab==='match'&&mview!=='list')mview=game(S.match.gid)?'game':'list';opened=JSON.stringify(picNow());$('#toast').hidden=true;done()};
const snap=()=>JSON.parse(JSON.stringify(S));
const done=()=>{adopt();save();ui()};
const T_=w=>w==='club'?S.club:w==='opp'?S.match.opp:tm(w==='team'?edit:w)||S.match.opp;
const goalsN=()=>1+S.match.form.split('-').reduce((a,b)=>a+ +b,0);
function setTeam(who,n){if(who==='opp'){S.match.opp.name=n;crestCols=null;return done()}const c=CLUBS.find(c=>c.n===n),o=snap(),t=T_(who),lost=t.crest;Object.assign(t,club(c.n));if(who==='club')S.ui.way=0;crestCols=null;done();if(lost)toast('Wappen des vorigen Vereins entfernt.',o)}

// Außerhalb von Claude: am Handy teilen (dort „Bild sichern“), sonst normal herunterladen
const phone=/iP(hone|ad|od)|Android/.test(navigator.userAgent);
async function out(name,blob){
 if(phone&&window.File&&navigator.canShare){const f=new File([blob],name,{type:blob.type});if(navigator.canShare({files:[f]}))try{await navigator.share({files:[f]});return true}catch(e){if(e.name==='AbortError')return'nein'}}
 if(phone&&blob.type==='image/png')return false;
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return true}
function crestSave(w,r,cols,fresh,o){const tm=T_(w),known=CLUBS.some(c=>c.n===tm.name);Object.assign(tm,r);const[a,b,c,d]=cols,sets=[[a,b||'#ffffff'],b&&c&&[a,b,c],b&&[b,a],c&&[a,c],d&&[a,b,d]].filter(Boolean);crestCols={who:w,sets:a?sets:[]};
 const take=fresh&&!known&&a;if(take){tm.c=[...(sets[1]?.length===3?sets[1]:sets[0])];if(w==='club')S.ui.way=0}done();toast(take?'Farben aus dem Wappen übernommen.':'Wappen gespeichert.',o)}
const picOk=()=>{const x=game(S.match.gid);if(x&&!noGame(S.ui.tpl)){x.g={...x.g,[S.ui.tpl]:{...picNow(),ok:1}};save()}};
// Neuen Stand eines Vereins setzen: gespeichert wird nur der Unterschied zu den eingetragenen Ergebnissen
function putRow(id,v){const l=S.league,b=(l.base=l.base||{})[id]=l.base[id]||{},z=tableOf(l,[...new Set([...inTable(),id])],entry).find(r=>r.id===id);for(const k in v)b[k]=(b[k]||0)+v[k]-z[k]}
/* Tabelle aus einem Bildschirmfoto: lesen, zeigen, prüfen lassen, übernehmen */
let sc=null;
const scKey=n=>String(n||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]/g,'');
const scTeam=n=>(/ (I{1,3}|IV|[2-5])$/.exec(' '+String(n||'').trim())||['',''])[1].replace(/^I+$/,s=>s.length).replace('1','');
function scSame(a,b){if(scTeam(a)!==scTeam(b))return false;a=scKey(a);b=scKey(b);if(!a||!b)return false;if(a===b)return true;const m=Math.floor(Math.min(a.length,b.length)/8);if(!m||Math.abs(a.length-b.length)>m)return false;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]<=m}
function scCut(c,b){const k=Math.max(1,Math.min(4,220/Math.max(b.w,b.h))),raw=document.createElement('canvas');raw.width=Math.round(b.w*k);raw.height=Math.round(b.h*k);const x=raw.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,b.x,b.y,b.w,b.h,0,0,raw.width,raw.height);
 const q={...cutStart(raw),tol:.1},[o,y]=cutOut(q,raw,220),all=o.width*o.height,d=y.getImageData(0,0,o.width,o.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>128)n++;
 if(n<all*.3){q.tol=0;const[o2,y2]=cutOut(q,raw,220);return{crest:o2.toDataURL('image/png'),crestRaw:raw.toDataURL('image/png'),crestCut:q,cols:scColors(y2.getImageData(0,0,o2.width,o2.height).data)}}
 return{crest:trim(o,y).toDataURL('image/png'),crestRaw:raw.toDataURL('image/png'),crestCut:q,cols:scColors(d)}}
async function scGo(files,add){const old_=add&&sc&&sc.st==='ok'?sc:null,had=old_?old_.rows.length:0,me=sc=old_?{...old_,st:'busy',prev:old_,rows:old_.rows.map(r=>({...r}))}:{st:'busy',rows:[],title:'',own:'',gone:[],no:0};$('#scan').hidden=false;document.body.style.overflow='hidden';scUI();let seen=0;
 try{for(const f of files){let c;try{[c]=await shrink(f,2600)}catch(e){continue}seen++;const w=await scWords(c);if(sc!==me)return;const r=scRows(w,c.width),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;const bs=scCrests(d,c.width,c.height,r);let l=r.rows.map((z,i)=>({...z,b:bs[i]}));
   if(!r.table){const m=l.filter(z=>z.b);l=m.length>=l.length*.5?m:[]}// ohne Zahlen: nur Zeilen mit Wappen, sonst wären es Menüpunkte
   me.title=me.title||r.title;for(const z of l){if(me.gone.some(n=>scSame(n,z.name)))continue;const old=me.rows.find(q=>scSame(q.raw,z.name)||scSame(q.name,z.name));if(old){if(old.pts==null&&z.pts!=null)for(const k of ['sp','s','u','n','t','g','d','pts'])old[k]=z[k];if(!old.crest&&z.b)Object.assign(old,scCut(c,z.b));continue}me.rows.push({...z,b:null,raw:z.name,id:me.no++,...(z.b?scCut(c,z.b):{})})}c.width=0}
  if(sc!==me)return;if(!seen)throw new Error('bild');me.st=me.rows.length?'ok':'leer';const o=me.rows.find(r=>scSame(r.name,S.club.name));if(!old_||me.own===''||me.own==='-'&&o)me.own=o?String(o.id):scTake()?'':'-';if(old_){delete me.prev;const n=me.rows.length-had;toast(n===1?'1 neuer Verein dazugekommen.':n?n+tr(' neue Vereine dazugekommen.'):'Auf dem Bild war kein neuer Verein.')}}
 catch(e){if(sc!==me)return;if(old_){sc=old_;toast(e.message==='bild'?'Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.':'Das Lesen hat nicht geklappt. Prüfe deine Internetverbindung und versuch es noch einmal.')}else me.st=e.message==='bild'?'bild':'netz'}scLater();scUI()}
const scTake=()=>!S.club.name.trim()||!!S.sample&&(!!S.league.demo||['FC Nordstern','FC Schalke 04'].includes(S.club.name)); // Beispielverein oder noch keiner: dann wird der gewählte Verein deiner
function scUI(){const s=sc;if(s.kind){$('#scan').innerHTML=trHtml(s.kind==='res'?rsUI():s.kind==='lu'?luUI():plUI());return}const B=(a,l,k)=>`<button class="btn${k?'':' alt'}" data-a="${a}">${l}</button>`,more='<label class="up">Anderes Bild<input type="file" accept="image/*" multiple data-f="scan|x"></label>';
 const num=r=>[r.sp!=null?r.sp+' '+tr('Spiele'):'',r.t!=null?r.t+':'+r.g:r.d!=null?signed(r.d):'',r.pts!=null?r.pts+' '+tr('Punkte'):''].filter(Boolean).join(', ');
 $('#scan').innerHTML=trHtml(s.st==='busy'?`<div class="scm"><p role="status">Die Tabelle wird gelesen …</p><p class="mute">Beim ersten Mal dauert es etwas länger. Dein Bild bleibt auf diesem Gerät.</p></div><div class="row">${B('scx','Abbrechen')}</div>`:
 s.st!=='ok'?`<div class="scm"><p role="status">${{leer:'Auf diesem Bild habe ich keine Tabelle gefunden.',bild:'Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.',netz:'Das Lesen hat nicht geklappt. Prüfe deine Internetverbindung und versuch es noch einmal.'}[s.st]}</p>${s.st==='leer'?'<p class="mute">Mach das Bildschirmfoto so, dass alle Vereinsnamen ganz zu sehen sind.</p>':''}</div><div class="row">${B('scx','Abbrechen')}${more}</div>`:
 `<div class="scl"><h2 id="sch">${s.rows.length} Vereine gefunden</h2><p class="mute">Schau kurz drüber. Falsch gelesene Namen kannst du hier gleich verbessern.</p>
 <div class="scq"><label for="scown">Welcher Verein ist deiner?<select id="scown" data-sc="own"><option value="">Bitte auswählen</option>${s.rows.map(r=>opt(r.id,r.name,s.own)).join('')}${opt('-','Keiner davon',s.own)}</select></label><label for="sclg">Name der Liga<input id="sclg" data-sc="title" maxlength="30" value="${esc(s.title)}"></label></div>
 <div class="scm2"><label class="up">Weiteres Bild dazunehmen<input type="file" accept="image/*" multiple data-f="scan|add"></label><p class="mute">Passt die Tabelle nicht auf ein Bild? Nimm die nächsten Bilder dazu. Vereine, die doppelt sind, zählen nur einmal.</p></div>
 <div class="scr">${s.rows.map(r=>`<div>${r.crest?`<img src="${esc(r.crest)}" alt="">`:'<i></i>'}<span><input data-sc="n${r.id}" value="${esc(r.name)}" maxlength="60" autocomplete="off" aria-label="Vereinsname"><small>${r.crest?dots(scCol(r)):''}${esc(num(r))}</small></span><button class="ic" data-a="scdel" data-v="${r.id}" aria-label="Verein weglassen">×</button></div>`).join('')}</div></div><div class="row scb">${B('scx','Abbrechen')}${B('scok','Übernehmen',1)}</div>`)}
/* Spielplan aus Bildschirmfotos: lesen, zeigen, übernehmen */
const plUp=(l,k)=>`<label class="up${k||''}">${l}<input type="file" accept="image/*" multiple data-f="plan|x"></label>`;
async function plGo(files,add){const old_=add&&sc&&sc.kind==='plan'&&sc.st==='ok'?sc:null,had=old_?old_.rows.length:0,me=sc=old_?{...old_,st:'busy',prev:old_,rows:old_.rows.map(r=>({...r})),crests:{...old_.crests}}:{kind:'plan',st:'busy',rows:[],crests:{},own:'',cut:0,no:0,gone:[]};$('#scan').hidden=false;document.body.style.overflow='hidden';scUI();let seen=0;
 try{for(const f of files){let c;try{[c]=await shrink(f,2600)}catch(e){continue}seen++;const w=await scWords(c);if(sc!==me)return;const r=scPlan(w,c.width),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;me.cut=r.cut;
   for(const g of r.games){for(const[n,y]of[[g.a,g.ya],[g.b,g.yb]]){const k=scKey(n);if(!me.crests[k]){const b=scCrest(d,c.width,c.height,{y},r.edge,r.pitch);if(b)me.crests[k]=scCut(c,b)}}
    const key=[scKey(g.a),scKey(g.b),g.date].join();if(!me.gone.includes(key)&&!me.rows.some(q=>q.key===key))me.rows.push({a:g.a,b:g.b,date:g.date,time:g.time,comp:g.comp,key,id:me.no++})}c.width=0}
  if(sc!==me)return;if(!seen)throw new Error('bild');me.st=me.rows.length?'ok':'leer';me.rows.sort((a,b)=>(a.date+a.time)<(b.date+b.time)?-1:1);
  // Der eigene Verein: der eingetragene, sonst der, der in den meisten Spielen vorkommt
  const n=plNames(me.rows);if(!me.own||!n.includes(me.own))me.own=n.find(x=>scSame(x,S.club.name))||n[0]||'';
  if(old_){delete me.prev;const k=me.rows.length-had;toast(k===1?'1 neues Spiel dazugekommen.':k?tr('# neue Spiele dazugekommen.').replace('#',k):'Auf dem Bild war kein neues Spiel.')}}
 catch(e){if(sc!==me)return;if(old_){sc=old_;toast(e.message==='bild'?'Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.':'Das Lesen hat nicht geklappt. Prüfe deine Internetverbindung und versuch es noch einmal.')}else me.st=e.message==='bild'?'bild':'netz'}scLater();scUI()}
const plNames=rows=>{const c={};rows.forEach(r=>[r.a,r.b].forEach(n=>c[n]=(c[n]||0)+1));return Object.keys(c).sort((a,b)=>c[b]-c[a])};
const plMine=()=>sc.rows.filter(r=>r.a===sc.own||r.b===sc.own);
function plUI(){const s=sc,B=(a,l,k)=>`<button class="btn${k?'':' alt'}" data-a="${a}">${l}</button>`;
 if(s.st==='busy')return`<div class="scm"><p role="status">Der Spielplan wird gelesen …</p><p class="mute">Beim ersten Mal dauert es etwas länger. Dein Bild bleibt auf diesem Gerät.</p></div><div class="row">${B('scx','Abbrechen')}</div>`;
 if(s.st!=='ok')return`<div class="scm"><p role="status">${{leer:'Auf diesem Bild habe ich keinen Spielplan gefunden.',bild:'Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.',netz:'Das Lesen hat nicht geklappt. Prüfe deine Internetverbindung und versuch es noch einmal.'}[s.st]}</p>${s.st==='leer'?'<p class="mute">Am besten klappt ein Bildschirmfoto vom Spielplan bei FUSSBALL.DE.</p>':''}</div><div class="row">${B('scx','Abbrechen')}${plUp('Anderes Bild')}</div>`;
 const l=plMine(),en=LANG!=='de',day=d=>new Date(d+'T12:00').toLocaleDateString(en?'en-GB':'de-DE',{weekday:'short',day:'numeric',month:'short'});
 return`<div class="scl"><h2 id="sch">${l.length===1?tr('1 Spiel gefunden'):tr('# Spiele gefunden').replace('#',l.length)}</h2><p class="mute">Schau kurz drüber. Falsch gelesene Namen kannst du hier gleich verbessern.</p>
 ${s.cut?'<p class="mute">Am Bildrand war ein Spiel nicht ganz zu sehen. Falls es in der Liste fehlt, nimm das nächste Bild dazu.</p>':''}
 <div class="scq"><label for="scown">Welcher Verein ist deiner?<select id="scown" data-sc="own">${plNames(s.rows).map(n=>opt(n,n,s.own)).join('')}</select></label></div>
 <div class="scm2"><label class="up">Weiteres Bild dazunehmen<input type="file" accept="image/*" multiple data-f="plan|add"></label></div>
 <div class="scr">${l.map(r=>{const home=r.a===s.own,o=home?r.b:r.a,cr=s.crests[scKey(o)];return`<div>${cr?`<img src="${esc(cr.crest)}" alt="">`:'<i></i>'}<span><input data-sc="p${r.id}" value="${esc(o)}" maxlength="60" autocomplete="off" aria-label="Vereinsname"><small>${esc([day(r.date),r.time,tr(home?'Heimspiel':'Auswärtsspiel'),r.comp].filter(Boolean).join(', '))}</small></span><button class="ic" data-a="pldel" data-v="${r.id}" aria-label="Spiel weglassen">×</button></div>`}).join('')}</div></div><div class="row scb">${B('scx','Abbrechen')}${B('plok','Übernehmen',1)}</div>`}
const liga=c=>/liga|klasse|staffel|league|division/i.test(c);
function plPut(){const rows=plMine().filter(r=>r.a.trim()&&r.b.trim());if(!rows.length)return toast('Für diesen Verein steht kein Spiel in der Liste.');
 sync();const o=snap(),take=scTake(),own=sc.own,put=(t,cr,mine)=>{if(!cr)return;const plain=t.c.join()===NEUTRAL.join();if(!t.crest)Object.assign(t,{crest:cr.crest,crestRaw:cr.crestRaw,crestCut:cr.crestCut});if(plain||mine)t.c=scCol(cr)};
 if(take){if(S.sample||S.league.demo){Object.assign(S.club,{coach:'',venue:''});S.league={name:'',teams:[],games:[]};clearMatch();S.match.comp=S.match.venue=''}
  if(!scSame(S.club.name,own)){const k=CLUBS.find(c=>nn(c.n)===nn(own));Object.assign(S.club,k?club(k.n):{name:own,short:initials(own),c:[...NEUTRAL],crest:'',crestRaw:'',crestCut:null});S.ui.way=0;put(S.club,sc.crests[scKey(own)],!k)}}
 put(S.club,sc.crests[scKey(own)]);
 const l=S.league,m=S.match,league=new Set(rows.filter(r=>liga(r.comp)).map(r=>scKey(r.a===own?r.b:r.a)));let add=0,upd=0;
 if(!l.name){const c=rows.find(r=>liga(r.comp));if(c)l.name=c.comp}
 for(const r of rows){const home=r.a===own,n=(home?r.b:r.a).trim();let t=byName(n)||l.teams.find(t=>scSame(t.name,n));
  if(!t){t=newTeam(n);if(!league.has(scKey(n)))t.out=1}else if(league.has(scKey(n)))delete t.out;
  put(t,sc.crests[scKey(n)]);
  const x=l.games.find(x=>x.tid===t.id&&(x.date===r.date||!x.date&&x.home===home));
  if(x){if(!played(x)){const v={home,date:r.date,time:r.time||x.time,comp:r.comp||x.comp};Object.assign(x,v);if(m.gid===x.id)Object.assign(m,v);upd++}}
  else{l.games.push({id:uid(),tid:t.id,home,date:r.date,time:r.time,comp:r.comp,venue:'',us:0,them:0,ht:'',goals:[]});add++}}
 const nx=nextGame();if(nx&&(!m.opp.name||m.date&&m.date<today()))openGame(nx);
 const setup=S.ui.tab==='setup';scClose();if(!setup){S.ui.tab='league';lview='plan'}edit=ng=null;done();if(!setup)scrollTo(0,0);
 toast(add===1?'1 Spiel übernommen.':add?tr('# Spiele übernommen.').replace('#',add):'Diese Spiele standen schon im Spielplan.',setup||!add&&!upd?null:o)}
// Das nächste Spiel aus dem Spielplan, wenn das geöffnete vorbei ist oder noch keins gewählt ist
const byWhen=(a,b)=>(a.date+(a.time||''))<(b.date+(b.time||''))?-1:1;
const nextGame=()=>{const m=S.match;return S.league.games.filter(x=>x.date>=today()&&!x.fin&&!played(x)&&x.id!==m.gid&&(!m.date||!m.opp.name||x.date+(x.time||'')>m.date+(m.time||''))).sort(byWhen)[0]};
function nextUI(){const m=S.match,x=game(m.gid),nx=nextGame();if(!nx)return'';const t=tm(nx.tid),d=new Date(),jetzt=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),
 vorbei=!m.opp.name||!!m.date&&m.date<today()||!!x&&!!x.fin||m.date===today()&&nx.date===today()&&!!m.time&&jetzt>m.time;
 return vorbei&&t?`<div class="bak"><span><b>Nächstes Spiel</b><br>${esc(tr(nx.home?'gegen ':'bei ')+t.name)}<br>${esc([new Date(nx.date+'T12:00').toLocaleDateString(LANG==='de'?'de-DE':'en-GB',{weekday:'short',day:'numeric',month:'short'}),nx.time].filter(Boolean).join(', '))}</span><button class="btn" data-a="open" data-v="${nx.id}">Vorbereiten</button></div>`:''}

/* Ergebnisse eines Spieltags aus Bildschirmfotos: lesen, zeigen, übernehmen */
const rsUp=(l,k)=>`<label class="up${k||''}">${l}<input type="file" accept="image/*" multiple data-f="res|x"></label>`;
async function rsGo(files,add){const old_=add&&sc&&sc.kind==='res'&&sc.st==='ok'?sc:null,had=old_?old_.rows.length:0,me=sc=old_?{...old_,st:'busy',prev:old_,rows:old_.rows.map(r=>({...r})),crests:{...old_.crests}}:{kind:'res',st:'busy',rows:[],crests:{},own:null,md:0,title:'',end:null,inTab:null,cut:0,no:0,gone:[]};$('#scan').hidden=false;document.body.style.overflow='hidden';scUI();let seen=0,other=0;
 try{for(const f of files){let c;try{[c]=await shrink(f,2600)}catch(e){continue}seen++;const w=await scWords(c);if(sc!==me)return;const r=scResults(w,c.width),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
   // Jeder Durchgang nimmt genau einen Spieltag
   if(r.md&&me.md&&r.md!==me.md){other++;c.width=0;continue}me.md=me.md||r.md;me.title=me.title||r.title;me.end=me.end||r.end;me.cut=r.cut;
   for(const g of r.rows){for(const[n,y]of[[g.a,g.ya],[g.b,g.yb]]){const k=scKey(n);if(!me.crests[k]){const b=scCrest(d,c.width,c.height,{y},r.edge,r.pitch);if(b)me.crests[k]=scCut(c,b)}}
    const key=[scKey(g.a),scKey(g.b)].join();if(me.gone.includes(key))continue;const q=me.rows.find(q=>q.key===key);if(!q)me.rows.push({a:g.a,b:g.b,x:g.x,y:g.y,note:g.note,key,id:me.no++});else if(q.x==null&&g.x!=null)Object.assign(q,{x:g.x,y:g.y,note:''})}c.width=0}
  if(sc!==me)return;if(!seen)throw new Error('bild');me.st=me.rows.length?'ok':'leer';
  if(me.own==null){const n=me.rows.flatMap(r=>[r.a,r.b]);me.own=n.find(x=>scSame(x,S.club.name))||(scTake()?'':'-')}
  // Ein schon angelegter Spieltag behält seine Einstellung, sonst würde er beim zweiten Einlesen aus der Tabelle fallen
  if(me.inTab==null){const r=rsFind(me.md);me.inTab=r?!!r.inTab:rsHas(me)}
  if(old_){delete me.prev;const k=me.rows.length-had;toast(other?'Das Bild gehört zu einem anderen Spieltag. Lies es danach einzeln ein.':k===1?'1 neues Spiel dazugekommen.':k?tr('# neue Spiele dazugekommen.').replace('#',k):'Auf dem Bild war kein neues Spiel.')}else if(other)toast('Das Bild gehört zu einem anderen Spieltag. Lies es danach einzeln ein.')}
 catch(e){if(sc!==me)return;if(old_){sc=old_;toast(e.message==='bild'?'Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.':'Das Lesen hat nicht geklappt. Prüfe deine Internetverbindung und versuch es noch einmal.')}else me.st=e.message==='bild'?'bild':'netz'}scLater();scUI()}
// Hat die Tabelle diesen Spieltag schon? Dann haben die Vereine darin schon so viele Spiele
const rsNum=r=>+((/\d+/.exec(r.name)||[0])[0]),rsFind=md=>md?rounds().find(r=>rsNum(r)===md&&/spieltag|matchday/i.test(r.name)):null;
const rsReset=()=>!!(S.sample||S.league.demo)&&scTake();
function rsHas(s){if(!s.md||rsReset())return false;const z=standings(),sp=s.rows.filter(r=>r.x!=null).flatMap(r=>[r.a,r.b]).map(n=>{const id=scSame(n,S.club.name)?'club':(S.league.teams.find(t=>scSame(t.name,n))||{}).id;return(z.find(q=>q.id===id)||{}).sp}).filter(v=>v>0).sort((a,b)=>a-b);return sp.length>1&&sp[sp.length>>1]>=s.md}
function rsUI(){const s=sc,B=(a,l,k)=>`<button class="btn${k?'':' alt'}" data-a="${a}">${l}</button>`;
 if(s.st==='busy')return`<div class="scm"><p role="status">Die Ergebnisse werden gelesen …</p><p class="mute">Beim ersten Mal dauert es etwas länger. Dein Bild bleibt auf diesem Gerät.</p></div><div class="row">${B('scx','Abbrechen')}</div>`;
 if(s.st!=='ok')return`<div class="scm"><p role="status">${{leer:'Auf diesem Bild habe ich keine Ergebnisse gefunden.',bild:'Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.',netz:'Das Lesen hat nicht geklappt. Prüfe deine Internetverbindung und versuch es noch einmal.'}[s.st]}</p>${s.st==='leer'?'<p class="mute">Am besten klappt ein Bildschirmfoto vom Reiter „Spieltag“ bei FUSSBALL.DE.</p>':''}</div><div class="row">${B('scx','Abbrechen')}${rsUp('Anderes Bild')}</div>`;
 const cr=n=>{const c=s.crests[scKey(n)];return c?`<img src="${esc(c.crest)}" alt="">`:'<i></i>'},line=(r,k,v)=>`<div class="rsl">${cr(r[k])}<input data-sc="t${k}${r.id}" value="${esc(r[k])}" maxlength="60" autocomplete="off" aria-label="Vereinsname"><input class="rsn" data-sc="${v}${r.id}" value="${r[v]==null?'':r[v]}" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="Tore"></div>`;
 return`<div class="scl"><h2 id="sch">${s.rows.length===1?tr('1 Spiel gefunden'):tr('# Spiele gefunden').replace('#',s.rows.length)}</h2><p class="mute">Schau kurz drüber. Falsch gelesene Namen und Tore kannst du hier gleich verbessern.</p>
 ${s.cut?'<p class="mute">Am Bildrand war ein Spiel nicht ganz zu sehen. Falls es in der Liste fehlt, nimm das nächste Bild dazu.</p>':''}
 <div class="scq"><label for="scmd">Spieltag<input id="scmd" data-sc="md" value="${s.md||''}" inputmode="numeric" maxlength="2"></label><label for="scown">Welcher Verein ist deiner?<select id="scown" data-sc="own">${s.own===''?'<option value="">Bitte auswählen</option>':''}${[...new Set(s.rows.flatMap(r=>[r.a,r.b]))].map(n=>opt(n,n,s.own)).join('')}${opt('-','Keiner davon',s.own)}</select></label></div>
 <div class="sug" style="margin-top:14px"><button class="chip" data-a="rsin" aria-pressed="${!!s.inTab}">Steht schon in der Tabelle</button></div><p class="mute">${s.inTab?'Die Tabelle bleibt, wie sie ist.':'Die Tabelle rechnet diese Ergebnisse dazu.'}</p>
 <div class="scm2"><label class="up">Weiteres Bild dazunehmen<input type="file" accept="image/*" multiple data-f="res|add"></label></div>
 <div class="scr rsr">${s.rows.map(r=>`<div><span>${line(r,'a','x')}${line(r,'b','y')}${r.x==null&&r.note?`<small>${esc(tr({abgesagt:'Abgesagt',verlegt:'Verlegt',ausgefallen:'Ausgefallen'}[r.note]))}</small>`:''}</span><button class="ic" data-a="rsdel" data-v="${r.id}" aria-label="Spiel weglassen">×</button></div>`).join('')}</div></div><div class="row scb">${B('scx','Abbrechen')}${B('rsok','Übernehmen',1)}</div>`}
function rsPut(){if(sc.own===''){toast('Wähle zuerst aus, welcher Verein deiner ist.');const e=$('#scown');e.scrollIntoView({block:'center'});return e.focus()}
 const rows=sc.rows.filter(r=>r.a.trim()&&r.b.trim());if(!rows.length)return;
 sync();const o=snap(),own=sc.own,md=sc.md,put=(t,cr,mine)=>{if(!cr)return;const plain=t.c.join()===NEUTRAL.join();if(!t.crest)Object.assign(t,{crest:cr.crest,crestRaw:cr.crestRaw,crestCut:cr.crestCut});if(plain||mine)t.c=scCol(cr)};
 if(own!=='-'&&scTake()){if(rsReset()){Object.assign(S.club,{coach:'',venue:''});S.league={name:'',teams:[],games:[]};clearMatch();S.match.comp=S.match.venue=''}
  if(!scSame(S.club.name,own)){const k=CLUBS.find(c=>nn(c.n)===nn(own));Object.assign(S.club,k?club(k.n):{name:own,short:initials(own),c:[...NEUTRAL],crest:'',crestRaw:'',crestCut:null});S.ui.way=0;put(S.club,sc.crests[scKey(own)],!k)}}
 const l=S.league,m=S.match;if(!l.name&&sc.title)l.name=sc.title;
 const team=n=>{if(own!=='-'&&n===own){put(S.club,sc.crests[scKey(n)]);return'club'}let t=byName(n)||l.teams.find(t=>scSame(t.name,n));if(!t)t=newTeam(n);delete t.out;put(t,sc.crests[scKey(n)]);return t.id};
 const name=md?(LANG==='de'?md+'. Spieltag':'Matchday '+md):tr('Spieltag');let date='';
 if(sc.end){const now=new Date();let y=now.getFullYear();if(new Date(y,sc.end.mon-1,sc.end.day)>+now+60*864e5)y--;date=[y,sc.end.mon,sc.end.day].map(v=>String(v).padStart(2,'0')).join('-')}
 let r=rsFind(md);const all=rounds();
 if(!r){r={id:uid(),name,date,g:[]};const i=md?all.findIndex(q=>rsNum(q)>md):-1;i<0?all.push(r):all.splice(i,0,r)}
 if(sc.inTab)r.inTab=true;else delete r.inTab;
 const linked=()=>all.flatMap(r=>r.g.map(q=>q.gid));
 for(const q of rows){const a=team(q.a.trim()),b=team(q.b.trim()),done_=q.x!=null&&q.y!=null;
  const at=r.g.findIndex(z=>{const e=entry(z);return e.a===a&&e.b===b});
  let x=at>=0?r.g[at].gid&&game(r.g[at].gid):(a==='club'||b==='club')&&l.games.find(x=>x.tid===(a==='club'?b:a)&&x.home===(a==='club')&&!linked().includes(x.id)&&(!date||!x.date||x.date<=today()));
  if(x){if(done_){const v={us:a==='club'?q.x:q.y,them:a==='club'?q.y:q.x};Object.assign(x,v,{fin:1});if(m.gid===x.id)Object.assign(m,v)}if(at<0)r.g.push({gid:x.id})}
  else{const v={a,b,x:done_?q.x:null,y:done_?q.y:null};if(at<0)r.g.push(v);else if(done_)r.g[at]=v}}
 rsel=r.id;S.ui.rid=r.id;scClose();S.ui.tab='league';lview='res';edit=ng=null;pair='';done();scrollTo(0,0);toast(rows.length===1?'1 Ergebnis übernommen.':tr('# Ergebnisse übernommen.').replace('#',rows.length),o)}

/* Kader und Aufstellung aus Bildschirmfotos: lesen, zeigen, übernehmen */
const luUp=(l,k)=>`<label class="up${k||''}">${l}<input type="file" accept="image/*" multiple data-f="lu|x"></label>`;
const demoP=()=>S.players.filter(p=>/^p\d+$/.test(p.id));
async function luGo(files,add){const old_=add&&sc&&sc.kind==='lu'&&sc.st==='ok'?sc:null,had=old_?old_.rows.length:0,me=sc=old_?{...old_,st:'busy',prev:old_,rows:old_.rows.map(r=>({...r}))}:{kind:'lu',st:'busy',rows:[],start:false,line:true,demo:true,other:'',no:0,gone:[]};$('#scan').hidden=false;document.body.style.overflow='hidden';scUI();let seen=0;
 try{for(const f of files){let c;try{[c]=await shrink(f,2600)}catch(e){continue}seen++;const w=await scWords(c);if(sc!==me)return;const r=scLineup(w,c.width),x=c.getContext('2d'),W=c.width;if(r.tm){await scCircles(c,r.rows,r.left);if(sc!==me)return}
   const px=(a,b)=>x.getImageData(Math.max(0,Math.min(W-1,Math.round(a))),Math.max(0,Math.min(c.height-1,Math.round(b))),1,1).data,satt=d=>Math.max(d[0],d[1],d[2])-Math.min(d[0],d[1],d[2])>60;
   // Grünes Dreieck an der Nummer: Torwart (erste Zeile) oder Kapitän
   r.rows.forEach((g,i)=>{const mark=r.start&&[.945,.955].some(a=>[.018,.028,.036].some(b=>satt(px(W*a,g.ny+W*b))));const key=scKey(g.name);if(me.gone.includes(key))return;const q=me.rows.find(q=>scKey(q.name)===key||q.key===key);
    if(q){if(!q.no&&g.no)q.no=g.no}else me.rows.push({key,name:g.name,no:g.no,bench:g.bench,capt:mark&&i>0&&!g.bench,id:me.no++})});
   // Wurde aus Versehen die Mannschaft des Gegners offen gelassen? Der gewählte Reiter ist farbig hinterlegt
   if(r.head&&r.head.length){const y=Math.max(...r.head.map(q=>q.y1))+W*.02,side=[.06,.94].map(a=>satt(px(W*a,y)));if(side[0]!==side[1]){const n=scName(r.head.filter(q=>(q.x0+q.x1)/2<W/2!==side[0]).sort((p,q)=>p.x0-q.x0));if(n&&S.club.name&&scSame(n,S.club.name))me.other=n}}
   me.start=me.start||r.start;c.width=0}
  if(sc!==me)return;if(!seen)throw new Error('bild');me.st=me.rows.length?'ok':'leer';
  if(old_){delete me.prev;const k=me.rows.length-had;toast(k===1?'1 neuer Spieler dazugekommen.':k?tr('# neue Spieler dazugekommen.').replace('#',k):'Auf dem Bild war kein neuer Spieler.')}}
 catch(e){if(sc!==me)return;if(old_){sc=old_;toast(e.message==='bild'?'Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.':'Das Lesen hat nicht geklappt. Prüfe deine Internetverbindung und versuch es noch einmal.')}else me.st=e.message==='bild'?'bild':'netz'}scLater();scUI()}
function luUI(){const s=sc,B=(a,l,k)=>`<button class="btn${k?'':' alt'}" data-a="${a}">${l}</button>`;
 if(s.st==='busy')return`<div class="scm"><p role="status">Die Spieler werden gelesen …</p><p class="mute">Beim ersten Mal dauert es etwas länger. Dein Bild bleibt auf diesem Gerät.</p></div><div class="row">${B('scx','Abbrechen')}</div>`;
 if(s.st!=='ok')return`<div class="scm"><p role="status">${{leer:'Auf diesem Bild habe ich keine Spieler gefunden.',bild:'Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.',netz:'Das Lesen hat nicht geklappt. Prüfe deine Internetverbindung und versuch es noch einmal.'}[s.st]}</p>${s.st==='leer'?'<p class="mute">Es klappt mit „Aufstellung“ und „Kader“ bei FUSSBALL.DE und mit der Kaderliste bei Transfermarkt.</p>':''}</div><div class="row">${B('scx','Abbrechen')}${luUp('Anderes Bild')}</div>`;
 const chip=(a,on,l)=>`<button class="chip" data-a="${a}" aria-pressed="${on}">${l}</button>`,row=r=>`<div><span class="rsl"><input class="rsn" data-sc="m${r.id}" value="${esc(r.no)}" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="Nummer" placeholder="Nr."><input data-sc="v${r.id}" value="${esc(r.name)}" maxlength="40" autocomplete="off" aria-label="Name">${r.capt?'<b class="cap">C</b>':''}</span><button class="ic" data-a="ludel" data-v="${r.id}" aria-label="Spieler weglassen">×</button></div>`,
 a=s.rows.filter(r=>!r.bench),b=s.rows.filter(r=>r.bench);
 return`<div class="scl"><h2 id="sch">${s.rows.length===1?tr('1 Spieler gefunden'):tr('# Spieler gefunden').replace('#',s.rows.length)}</h2><p class="mute">Schau kurz drüber. Namen und Nummern kannst du hier gleich verbessern.</p>
 ${s.other?`<p class="warn">${esc(tr('Das sieht nach der Aufstellung des Gegners aus. Tippe dort oben auf deine Mannschaft und mach das Bild neu.'))}</p>`:''}
 <div class="sug">${s.start?chip('luline',s.line,'Als Aufstellung übernehmen'):''}${demoP().length?chip('ludemo',s.demo,'Beispielspieler löschen'):''}</div>
 <div class="scm2"><label class="up">Weiteres Bild dazunehmen<input type="file" accept="image/*" multiple data-f="lu|add"></label></div>
 ${a.length?`<div class="scr rsr">${s.start?`<h3>${tr('Startelf')} (${a.length})</h3>`:''}${a.map(row).join('')}</div>`:''}${b.length?`<div class="scr rsr"><h3>${tr('Ersatzbank')} (${b.length})</h3>${b.map(row).join('')}</div>`:''}</div><div class="row scb">${B('scx','Abbrechen')}${B('luok','Übernehmen',1)}</div>`}
function luPut(){const rows=sc.rows.filter(r=>r.name.trim());if(!rows.length)return;
 sync();const o=snap();if(sc.demo&&demoP().length){S.players=S.players.filter(p=>!/^p\d+$/.test(p.id));S.match.goals=[];S.match.lineup=S.match.lineup.map(i=>P_(i)?i:'');S.match.capt='';S.sample=false;if(S.club.coach==='Ralf Beispiel')S.club.coach=''}
 let add=0,capt='';const ids=[];
 for(const r of rows){const k=scKey(r.name);let p=S.players.find(p=>scKey(p.name)===k);if(p){if(r.no)p.no=r.no}else{p={id:uid(),no:r.no,name:r.name.trim().slice(0,40),photo:'',cut:false,zoom:1,oy:.2};S.players.push(p);add++}
  if(!r.bench)ids.push(p.id);if(r.capt)capt=p.id}
 S.players.sort((a,b)=>(+a.no||999)-(+b.no||999));
 if(sc.start&&sc.line&&ids.length){S.match.lineup=ids.slice(0,11);if(capt)S.match.capt=capt}
 const lined=sc.start&&sc.line,setup=S.ui.tab==='setup';fill();scClose();if(!setup)S.ui.tab='squad';edit=null;done();if(!setup)scrollTo(0,0);toast((!add?tr('Der Kader ist aktuell.'):add===1?tr('1 Spieler neu im Kader.'):tr('# Spieler neu im Kader.').replace('#',add))+(lined?' '+tr('Die Aufstellung steht.'):''),setup?null:o)}

const scCol=r=>{const[a,b,c]=r.cols||[];return a?[a,b||'#ffffff',...(c?[c]:[])]:[...NEUTRAL]};
function scClose(){const b=sc&&sc.st==='busy';sc=null;$('#scan').hidden=true;$('#scan').innerHTML='';document.body.style.overflow='';if(b)scEnd()}
function scPut(){const o=snap(),l=S.league,rows=sc.rows.filter(r=>r.name.trim()),full=rows.some(r=>r.pts!=null),take=scTake();
 if(l.demo){const inUse=t=>l.games.some(x=>x.tid===t.id);l.teams=l.teams.filter(t=>inUse(t)||!/^t(\d|bvb)$/.test(t.id));l.teams.forEach(t=>{if(/^t(\d|bvb)$/.test(t.id))t.out=1});l.base={};l.rounds=[];l.name='';l.up=l.down=0;delete l.demo}
 if(sc.title.trim())l.name=sc.title.trim().slice(0,30);
 const put=(t,r,own)=>{const k=CLUBS.find(c=>scSame(c.n,r.name)&&scKey(c.n)===scKey(r.name)),plain=t.c.join()===NEUTRAL.join();if(r.crest&&!t.crest)Object.assign(t,{crest:r.crest,crestRaw:r.crestRaw,crestCut:r.crestCut});if(!k&&r.crest&&(plain||own))t.c=scCol(r)};
 for(const r of rows){let id='club';if(String(r.id)===sc.own){if(take){if(S.sample){Object.assign(S.club,{coach:'',venue:''});S.match.venue=''}const n=r.name.trim(),k=CLUBS.find(c=>nn(c.n)===nn(n));Object.assign(S.club,k?club(k.n):{name:n,short:initials(n),c:[...NEUTRAL],crest:'',crestRaw:'',crestCut:null});S.ui.way=0;put(S.club,r,1)}else put(S.club,r,0)}
  else{const t=byName(r.name)||l.teams.find(t=>scSame(t.name,r.name))||newTeam(r.name);if(full)delete t.out;put(t,r,0);id=t.id}
  if(r.pts!=null&&r.sp!=null){const k=r.s!=null,t=r.t!=null?r.t:Math.max(0,r.d||0),g=r.t!=null?r.g:Math.max(0,-(r.d||0));putRow(id,{s:k?r.s:0,u:k?r.u:0,n:k?r.n:0,r:k?0:r.sp,t,g});putRow(id,{p:r.pts})}}
 const n=rows.length,setup=S.ui.tab==='setup';scClose();if(!setup){S.ui.tab='league';lview=full?'table':'teams'}edit=null;done();if(!setup)scrollTo(0,0);toast(n+tr(' Vereine übernommen.'),setup?null:o)}
const scUp=(l,k)=>`<label class="up${k||''}">${l}<input type="file" accept="image/*" multiple data-f="scan|x"></label>`;

const ACT={
intro(){intro()},
scx(){if(sc&&sc.prev){sc=sc.prev;scEnd();return scUI()}scClose()},
scdel(i){const x=sc.rows.find(r=>String(r.id)===i);if(x)sc.gone.push(x.raw);sc.rows=sc.rows.filter(r=>String(r.id)!==i);if(sc.own===i)sc.own='';if(!sc.rows.length)sc.st='leer';const t=$('.scl'),y=t?t.scrollTop:0;scUI();if($('.scl'))$('.scl').scrollTop=y},
luline(){const t=$('.scl'),y=t.scrollTop;sc.line=!sc.line;scUI();$('.scl').scrollTop=y},ludemo(){const t=$('.scl'),y=t.scrollTop;sc.demo=!sc.demo;scUI();$('.scl').scrollTop=y},
ludel(i){const r=sc.rows.find(r=>String(r.id)===i);if(r)sc.gone.push(r.key);sc.rows=sc.rows.filter(r=>String(r.id)!==i);if(!sc.rows.length)sc.st='leer';const t=$('.scl'),y=t?t.scrollTop:0;scUI();if($('.scl'))$('.scl').scrollTop=y},
luok(){luPut()},
rsin(){const t=$('.scl'),y=t?t.scrollTop:0;sc.inTab=!sc.inTab;scUI();$('.scl').scrollTop=y},
rsdel(i){const r=sc.rows.find(r=>String(r.id)===i);if(r)sc.gone.push(r.key);sc.rows=sc.rows.filter(r=>String(r.id)!==i);if(!sc.rows.length)sc.st='leer';const t=$('.scl'),y=t?t.scrollTop:0;scUI();if($('.scl'))$('.scl').scrollTop=y},
rsok(){rsPut()},
rsint(){const r=rounds().find(r=>r.id===rsel);if(!r)return;if(r.inTab)delete r.inTab;else r.inTab=true;done()},
pldel(i){const r=sc.rows.find(r=>String(r.id)===i);if(r)sc.gone.push(r.key);sc.rows=sc.rows.filter(r=>String(r.id)!==i);if(!sc.rows.length)sc.st='leer';const t=$('.scl'),y=t?t.scrollTop:0;scUI();if($('.scl'))$('.scl').scrollTop=y},
plok(){plPut()},
scok(){if(sc.own===''){toast('Wähle zuerst aus, welcher Verein deiner ist.');const e=$('#scown');e.scrollIntoView({block:'center'});return e.focus()}scPut()},

tone(v){tone=v;keepLook()},
accent(v){accent=v;keepLook()},
setlang(v){if(v!==LANG)ACT.lang()},
video(){moOpen()},vidclose(){moClose()},vidshare(){moShare()},
team(v){teamTo(v)},teamadd(v){teamAdd(v||$('#tmneu').value)},teamdel(v){teamDel(v)},teamall(v){teamCopy(v)},
wahl(v){edit='+'+v;ng=null;ui();$('.wahl')?.focus({preventScroll:true})},allg(){allG=true;ui()},cv(v){adopt();sync();cview=v;edit=null;crestCols=null;done();scrollTo(0,0)},
allt(){allT=true;ui();document.querySelectorAll('.lz')[Object.keys(MAIN).length+(S.match.opp.name?1:0)]?.focus({preventScroll:true})},
tool(v){tool=v===tool&&!wide()?'':v;ui()},
paket(){pkOpen()},pkclose(){pkClose()},pkph(v){pk.ph=v;pk.pics={};pk.on={};pkUI();pkDraw()},pkgl(){pk.gleich=!pk.gleich;pk.pics={};pkUI();pkDraw()},pktog(v){pk.on[v]=!pkOn(v);pkUI()},pkshare(){pkShare()},pkcopy(){pkCopy()},
baklater(){bakPut({next:Date.now()+3*TAG});ui()},
einbau(){if(!einbau)return;einbau.prompt();einbau=null;ui()},
bggr(v){bggr=v;ui()},
lang(){const sm=S.sample&&[['venue','Heimstadion'],['comp','20. Spieltag']].filter(([k,v])=>S.match[k]===tr(v));LANG=LANG==='de'?'en':'de';try{localStorage.setItem('lang',LANG)}catch(e){}if(sm){const same=S.club.venue===S.match.venue;sm.forEach(([k,v])=>S.match[k]=tr(v));if(same)S.club.venue=S.match.venue}trPage();$('#toast').hidden=true;done()},
cut(w){const t=T_(w);const src=t.crestRaw||t.crest;ready(src).then(im=>cutOpen(w,src,t.crestRaw&&t.crestCut,im)).catch(()=>toast('Das Wappen lässt sich nicht öffnen.'))},
man(id){manAsk(id,true)},
capn(){capV[S.ui.tpl]=((capV[S.ui.tpl]||0)+1)%CAPN;ui()},capo(){delete capE[capNow().body];ui()},capm(){S.noemo=!S.noemo;done()},capc(){capCopy()},
mango(){manRun()},mankeep(){manClose()},manraw(){const f=man.cb;manClose();f(null)},
manmode(v){man.mode=v;manUI()},manundo(){manBack();manUI()},
async manok(){const q=manResult();if(!q)return void($('#manhint').textContent=tr('So bleibt vom Spieler nichts übrig. Hol ihn mit „Zurückholen“ wieder.'));const f=man.cb;await ready(q.photo);manClose();f(q.photo,q.at)},
cutshape(v){const q=cutS.q;q.shape=v;if(v==='rund')q.a=0;if(v==='schild')q.a=-.19;cutDraw()},
cutreset(){document.activeElement.blur();cutS.q=cutStart(cutS.im);cutDraw()},
cutno(){cutClose()},
async cutok(){const{who:w,src,im,q,fresh}=cutS,[c,x]=cutOut(q,im,500),d=x.getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>30)n++;
 if(n<200)return $('#cuthint').textContent=tr('So bleibt vom Wappen nichts übrig. Stell „Hintergrund weg“ niedriger.');
 const o=snap(),cols=crestColors(d),crest=trim(c,x).toDataURL('image/png');await ready(crest);cutClose();crestSave(w,{crest,crestRaw:src,crestCut:q},cols,fresh,o)},
fofit(id){if(!P_(id))return;delete FOB[id];ACT.fit(id)},
fopick(v){const[id,i]=v.split(','),f=(P_(id).pics||[]).find(x=>x.id===i);if(!f){foSet(id,{i:''});return done()}foLoad(f.k).then(s=>{if(!s)return toast('Das Foto lässt sich nicht öffnen.');return ready(s).then(()=>{if(S.ui.tab==='make'&&P_(id)){foSet(id,{i});done()}})})},
foman(v){const[id,i]=v.split(',');foMan(id,i,true)},
fosel(v){const i=v.split(',')[1];foSel=foSel===i?'':i;ui()},
fodel(v){const[id,i]=v.split(','),o=snap(),p=P_(id);p.pics=p.pics.filter(f=>f.id!==i);foSel='';done();toast('Foto gelöscht.',o)},
// Tauschen: das bisherige Hauptfoto kommt in die Sammlung
async fomain(v){const[id,i]=v.split(','),p=P_(id),f=p.pics.find(x=>x.id===i),src=await foLoad(f.k),raw=f.r?await foLoad(f.r):'';if(!src)return toast('Das Foto lässt sich nicht öffnen.');let alt=null;try{if(p.photo)alt={id:uid(),k:await foWrite(p.photo),r:p.raw?await foWrite(p.raw):'',cut:!!p.cut,at:p.at||null,th:await foThumb(p.photo,p.cut)}}catch{return toast('Der Speicher auf diesem Gerät ist voll. Lösche zuerst ein paar Fotos.')}
 await ready(src);const o=snap(),q=P_(id);if(!q||!(q.pics||[]).some(x=>x.id===i))return;Object.assign(q,{photo:src,cut:!!f.cut,raw,at:f.at||null,zoom:1,oy:.2,pics:q.pics.flatMap(x=>x.id===i?alt?[alt]:[]:[x])});foSel='';done();toast('Das ist jetzt das Hauptfoto.',o)},
fit(id){fitP=id||'';const f=$('#fit');$('#fitr').innerHTML=FIT.filter(([k])=>!fitP||k!=='tint').map(([k,l,a,z])=>`<label for="fit${k}">${tr(l)}<input type="range" id="fit${k}" data-bg="${k}" min="${a}" max="${z}" step="0.01"></label>`).join('');f.hidden=false;document.body.style.overflow='hidden';$('#fitok').focus({preventScroll:true});fitDraw()},
fitok(){fitClose()},
fitreset(){if(fitP){foSet(fitP,{i:(foOf(P_(fitP)).e||{}).i||''});document.activeElement.blur();save();return fitDraw()}const i=bgId(S.ui.tpl);if(S.bgset)delete S.bgset[i];document.activeElement.blur();save();fitDraw()},
mode(v){(S.ui.mode=S.ui.mode||{})[S.ui.tpl]=v;done()},
bg(v){(S.ui.bg=S.ui.bg||{})[S.ui.tpl]=v;done()},
delbg(){const o=snap(),i=bgId(S.ui.tpl);S.bgs=S.bgs.filter(b=>b.id!==i);if(S.bgset)delete S.bgset[i];done();toast('Foto gelöscht.',o)},
byhand(){byHand=true;ui()},
setup(){before=snap();byHand=false;const b=blank();b.tm=S.tm;S=b;crestCols=null;fill();done();scrollTo(0,0)},
next(){const u=S.ui;$('#toast').hidden=true;if(u.step===1&&!S.club.name.trim()){toast('Trage zuerst den Vereinsnamen ein.');return $('#clubname').focus()}const end=u.step===3;if(end){addLines();fill()}crestCols=null;
 if(!end)u.step++;else{u.tab=S.match.opp.name?'make':'start';before=null}done();scrollTo(0,0);if(end)toast('Dein Verein ist angelegt.')},
back(){$('#toast').hidden=true;if(S.ui.step===3){addLines();fill()}S.ui.step--;crestCols=null;done();scrollTo(0,0)},
cancel(){const tm_=S.tm;S=before||{...sample(),tm:tm_};before=null;fill();done();scrollTo(0,0)},
async backup(){let rest;try{rest=await teamsRest()}catch(e){rest=[]}if(rest.length<TEAMS.length-1)return toast('Die anderen Mannschaften lassen sich gerade nicht lesen. Starte die App neu und versuch es noch einmal.');const ks=[S,...rest].flatMap(foKeys),bilder={};for(const[i,v]of(await Promise.all(ks.map(foLoad))).entries())if(v)bilder[ks[i]]=v;const data=new Blob([JSON.stringify({...S,...(ks.length?{bilder}:{}),...(rest.length?{teams:rest,torder:TEAMS.map(t=>t.id)}:{})})],{type:'application/json'});if(!window.claude){if(await out('matchday-sicherung.json',data)===true){bakDone();ui()}return}if(!dl)return toast('Sichern geht nur, wenn du die App bei Claude angemeldet öffnest.');try{await dl.save({filename:'matchday-sicherung.json',data});toast('Sicherung gespeichert.')}catch{toast('Die Sicherung wurde nicht gespeichert.')}},
tab(v){adopt();sync();mview='list';cview='';allG=false;S.league.teams=S.league.teams.filter(t=>t.name.trim()||t.id===S.match.opp.id||S.league.games.some(x=>x.tid===t.id));S.ui.tab=v;edit=null;ng=null;crestCols=null;done();scrollTo(0,0)},
ui(v){const[k,x]=v.split(',');if(k!=='tpl'){S.ui[k]=k==='way'?+x:x;return done()}adopt();sync();if(S.ui.tab!=='make'){from=['match','league'].includes(S.ui.tab)?S.ui.tab:'start';tool=firstTool(x)}enter(x);S.ui.tab='make';done()},
go(v){const[a,b]=v.split(',');enter(S.ui.tpl);from='start';Object.assign(S.ui,{style:a,way:+b,tab:'make'});tool='stil';done();scrollTo(0,0)},
tz(v){const[id,n]=v.split(','),p=P_(id);p.gb=Math.max(-(goalSum()[id]||0),(p.gb||0)+ +n);done()},
anl(k){const u=S.ui,f=u.fr||{},a=anlOf(u);if(a===k)return;const alt={...f.alt,[a]:{h:u.heads.frei||'',w:f.w,o:f.o,t:f.t}},z=alt[k]||{w:f.w,o:f.o};u.heads.frei=z.h||'';u.fr={k,w:z.w,o:z.o,t:z.t,alt};done()},
pt(v){const[k,n]=v.split(',');S.match[k]=Math.max(0,S.match[k]+ +n);done()},
tipok(){tipsPut([...tipsSeen(),tipNow]);tipUI()},tipoff(){tipsPut(['aus']);tipUI();toast('Hinweise sind aus. In den Einstellungen kannst du sie wieder einschalten.')},tipagain(){tipsPut([]);toast('Die Hinweise kommen wieder.')},
goalv(){adopt();if(!S.match.gid)return toast('Lege zuerst ein Spiel an.');qmin=minuteNow();from=S.ui.tab==='match'?'match':'start';S.ui.tab='goal';done();scrollTo(0,0)},
goalx(){ACT.edback()},
qm(n){qmin=String(Math.max(1,Math.min(130,(parseInt(qmin)||0)+ +n)));$('#qmin').value=qmin},
qg(id){const o=snap(),m=S.match,sc=()=>m.home?m.us+':'+m.them:m.them+':'+m.us;if(id==='them'){m.them++;done();return toast(tr('Es steht ')+sc()+'.',o)}m.us++;if(id==='-'){done();cheer();return toast(tr('Es steht ')+sc()+'.',o)}
 const tor={pid:id,min:qmin};m.goals.push(tor);m.goals.sort((a,b)=>parseInt(a.min)-parseInt(b.min));sync();enter('tor');justGoal=tor;Object.assign(S.ui,{tab:'make',pid:id,min:qmin,assist:'',note:''});tool=wide()?'inhalt':'';done();scrollTo(0,0);cheer();toast(tr('Tor! Es steht ')+sc()+'.',o)},
lv(v){adopt();lview=v;edit=ng=null;tedit=pair='';crestCols=null;if(S.ui.tab!=='league')S.ui.tab='league';done();scrollTo(0,0)},
lgo(){sync();const t=S.ui.tpl;if(t==='ergebnisse'&&roundNow())rsel=roundNow().id;S.ui.tab='league';ACT.lv(t==='tabelle'?'table':'res')},
te(v){tedit=tedit===v?'':v;ui()},
tout(id){tm(id).out=1;tedit='';done()},tin(id){delete tm(id).out;done()},
pastetb(){edit='pastetb';ui();$('#tbt').focus()},
tbok(){const o=snap(),l=parseTable($('#tbt').value),ok=l.filter(Boolean);if(!ok.length)return toast('Das konnte ich nicht lesen. Schau dir das Beispiel im Feld an.');
 for(const r of ok){let id='club';if(nn(r.name)!==nn(S.club.name)){const t=byName(r.name)||newTeam(r.name);delete t.out;id=t.id}putRow(id,{s:r.s,u:r.u,n:r.n,t:r.t,g:r.g,r:0});putRow(id,{p:r.pts})}
 edit=null;done();toast(ok.length+tr(' Vereine übernommen.')+(l.length>ok.length?tr(' Nicht lesbar: ')+(l.length-ok.length)+'.':''),o)},
nodemo(){const o=snap(),l=S.league,keep=t=>l.games.some(x=>x.tid===t.id)||!/^t(\d|bvb)$/.test(t.id);l.teams=l.teams.filter(keep);l.base={};l.rounds=[];l.name=l.name===tr('Kreisliga A')?'':l.name;delete l.demo;done();toast('Beispiele gelöscht.',o)},
rs(v){rsel=v;pair='';ui()},
addr(){edit=null;const l=rounds(),linked=l.flatMap(r=>r.g.map(q=>q.gid)),gs=S.league.games.filter(x=>!linked.includes(x.id)&&x.tid&&!tm(x.tid).out).sort((a,b)=>(a.date||'9')<(b.date||'9')?1:-1),x=gs.find(ended)||gs[gs.length-1],mx=Math.max(0,...standings().map(z=>z.sp)),pn=l.length&&l[l.length-1].name.match(/\d+/),num=x&&/\d/.test(x.comp||'')&&!l.some(r=>r.name===x.comp)?x.comp:pn?LANG==='de'?+pn[0]+1+'. Spieltag':'Matchday '+(+pn[0]+1):mx?LANG==='de'?mx+1+'. Spieltag':'Matchday '+(mx+1):tr('Spieltag');
 const r={id:uid(),name:num.slice(0,24),date:x&&x.date||'',g:x?[{gid:x.id}]:[]};l.push(r);rsel=r.id;pair='';done();const e=$('#rstrip');if(e)e.scrollLeft=9999},
delround(){const o=snap();S.league.rounds=rounds().filter(r=>r.id!==rsel);rsel='';done();toast('Spieltag gelöscht. Die Tabelle ist neu berechnet.',o)},
pr(id){if(!pair){pair=id;return ui()}if(pair===id){pair='';return ui()}const a=pair,b=id,linked=rounds().flatMap(r=>r.g.map(q=>q.gid)),own=a==='club'||b==='club',x=own&&S.league.games.find(x=>x.tid===(a==='club'?b:a)&&x.home===(a==='club')&&!linked.includes(x.id));pair='';const g=rounds().find(r=>r.id===rsel).g;g.push(x?{gid:x.id}:{a,b,x:null,y:null});done();const f=$('#rx'+(g.length-1));if(f)f.focus()},
delr(i){const o=snap();rounds().find(r=>r.id===rsel).g.splice(+i,1);done();toast('Partie entfernt.',o)},
rimg(){S.ui.rid=rsel;ACT.ui('tpl,ergebnisse')},
spo(){S.sponoff=!S.sponoff;done()},mark(){S.markoff=!S.markoff;done()},spd(){S.spondark=!S.spondark;done()},
delsp(id){const o=snap();S.sponsors=S.sponsors.filter(x=>x.id!==id);done();toast('Logo gelöscht.',o)},
goal(){const u=S.ui;if(!P_(u.pid))return toast('Lege zuerst einen Spieler an.');const o=snap(),tor={pid:u.pid,min:u.min};justGoal=tor;S.match.goals.push(tor);S.match.goals.sort((a,b)=>parseInt(a.min)-parseInt(b.min));S.match.us++;done();cheer();toast('Tor eingetragen.',o)},
delgoal(v){const o=snap();S.match.goals.splice(+v,1);S.match.us=Math.max(0,S.match.us-1);done();toast('Tor gelöscht.',o)},
opp(id){const o=snap(),t=tm(id),old=S.match.opp.id;if(old===id){S.match.opp.name=t.name;return done()}if(old)S.match.opp.name=tm(old).name;crestCols=null;oppTo(t);done();if(old)toast('Gegner geändert.',o)},
open(id){adopt();if(S.ui.tab==='make'){openGame(game(id));return done()}openGame(game(id));S.ui.tab='match';mview='game';edit=ng=null;crestCols=null;done();scrollTo(0,0)},
mv(v){adopt();mview=v;crestCols=null;done();scrollTo(0,0)},
mdone(){adopt();if(!S.match.gid){toast('Trage zuerst einen Gegner ein.');return $('#oppname').focus()}ACT.mv('game')},
edback(){sync();S.ui.tab=from;if(from==='match')mview=game(S.match.gid)?'game':'list';done();scrollTo(0,0)},
rematch(){const o=snap(),x=game(S.match.gid),y={id:uid(),tid:x.tid,home:!x.home,date:'',time:x.time||'',comp:noNr(x.comp),venue:'',us:0,them:0,ht:'',goals:[],g:reuse(x)};S.league.games.push(y);openGame(y);mview='edit';done();scrollTo(0,0);toast('Rückspiel angelegt. Trag noch das Datum ein.',o)},
again(){const o=snap(),g=reuse(game(S.match.gid));sync();clearMatch();S.match.g0=g;mview='edit';done();scrollTo(0,0);toast('Wähle den nächsten Gegner. Die Bilder sehen aus wie eben.',o)},
ty(v){const u=S.ui,[k,x]=v.split(',');u.ty=u.ty||{};const t=u.ty[u.tpl]={...u.ty[u.tpl]};if(k==='reset')delete u.ty[u.tpl];else if('kusg'.includes(k))t[k]=!tyNow(t,styOf(u),u.tpl)[k];else if(x)t[k]=x;else delete t[k];if(k==='f')delete t.k;done()},
all(k){const o=snap(),u=S.ui,x=game(S.match.gid),v=k==='ty'?(u.ty||{})[u.tpl]:u[k];if(k==='ty'){u.ty={};if(v)for(const q in TPL)u.ty[q]={...v}}
 if(x)for(const q in x.g||{}){const{ok,...p}=x.g[q];x.g[q]={...p,[k]:v&&typeof v==='object'?{...v}:v}}done();toast('Für alle Bilder dieses Spiels übernommen.',o)},
addt(){const t=newTeam('');edit=t.id;crestCols=null;done();$('#teamname').focus()},
editt(v){edit=v;crestCols=null;ui()},
closet(){const t=tm(edit);if(t&&!t.name.trim())return $('#teamname').focus();edit=null;crestCols=null;done()},
pastet(){edit='pastet';ui();$('#bulkt').focus()},
bulkt(){const o=snap();let n=0;for(const x of $('#bulkt').value.split('\n').map(x=>x.trim()).filter(Boolean))if(!byName(x)&&nn(x)!==nn(S.club.name)){newTeam(x);n++}edit=null;done();toast(n+' Gegner übernommen.',o)},
delt(id){const o=snap(),gs=S.league.games.filter(x=>x.tid===id),cur=S.match.opp.id===id;S.league.games=S.league.games.filter(x=>x.tid!==id);S.league.teams=S.league.teams.filter(t=>t.id!==id);rounds().forEach(r=>r.g=r.g.filter(q=>q.gid?game(q.gid):q.a!==id&&q.b!==id));if(S.league.base)delete S.league.base[id];if(cur)ACT.after();edit=null;ng=null;done();toast(gs.length?'Gegner und seine Spiele gelöscht.':'Gegner gelöscht.',o)},
delgame(id){const o=snap();unlink(id);S.league.games=S.league.games.filter(x=>x.id!==id);if(S.match.gid===id)ACT.after();mview='list';done();toast('Spiel gelöscht.',o)},
after(){S.match.gid='';const x=S.league.games.filter(x=>!played(x)).sort((a,b)=>(a.date||'9')<(b.date||'9')?-1:1)[0];if(x)openGame(x);else clearMatch()},
addg(){edit=null;const l=byAbc(),m=S.match;ng={tid:(l.find(t=>!S.league.games.some(x=>x.tid===t.id))||l[0]).id,home:true,date:'',time:m.time||'15:00',comp:S.league.name||m.comp||''};ui()},
closeg(){ng=null;ui()},
saveg(){const o=snap();S.league.games.push({id:uid(),...ng,venue:'',us:0,them:0,ht:'',goals:[]});const l=byAbc();ng.tid=(l.find(t=>!S.league.games.some(x=>x.tid===t.id))||l[(l.findIndex(t=>t.id===ng.tid)+1)%l.length]).id;ng.home=!ng.home;
 if(ng.date){const d=new Date(ng.date+'T12:00');d.setDate(d.getDate()+7);ng.date=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')}done();toast('Spiel gespeichert.',o)},
newmatch(){edit=null;adopt();sync();clearMatch();crestCols=null;S.ui.tab='match';mview='edit';done();scrollTo(0,0)},
pick(v){const[w,n]=v.split('|');setTeam(w,n)},
nocrest(w){const o=snap();Object.assign(T_(w),{crest:'',crestRaw:'',crestCut:null});crestCols=null;done();toast('Wappen entfernt.',o)},
addcol(w){T_(w).c.push('#111111');done()},delcol(w){T_(w).c.length=2;if(w==='club')S.ui.way=0;done()},
cols(v){const[w,i]=v.split(',');T_(w).c=[...crestCols.sets[i]];if(w==='club')S.ui.way=0;done()},
addp(){const p={id:uid(),no:'',name:'',photo:'',cut:false,zoom:1,oy:.2};S.players.unshift(p);edit=p.id;done();$('#pn').focus()},
editp(v){edit=v;ui()},closep(){edit=null;done()},paste(){edit='paste';ui();$('#bulk').focus()},
bulk(){const o=snap(),n=addLines();edit=null;fill();done();toast(n+' Spieler übernommen.',o)},
delp(v){const o=snap();edit=null;S.players=S.players.filter(p=>p.id!==v);S.match.lineup=S.match.lineup.map(i=>i===v?'':i);done();toast('Spieler gelöscht.',o)},
clearp(){const o=snap();S.players=S.players.filter(p=>!/^p\d+$/.test(p.id));S.match.goals=[];S.match.lineup=S.match.lineup.map(i=>P_(i)?i:'');S.sample=false;fill();done();toast('Beispielspieler gelöscht.',o)},
nophoto2(id){const o=snap();P_(id).photo2='';done();toast('Foto entfernt.',o)},
nophoto(){const o=snap();Object.assign(P_(edit),{photo:'',cut:false,raw:'',at:null});done();toast('Foto entfernt.',o)},
async save(){const c=document.createElement('canvas');await assets(S.ui);render(c,S.ui,1080);
 const name=[S.ui.tpl,S.club.short||'team',S.ui.fmt].join('-').toLowerCase().replace(/[^a-z0-9-]/g,'')+'.png';
 const bin=atob(c.toDataURL('image/png').split(',')[1]),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);const blob=new Blob([buf],{type:'image/png'}); // toBlob wartet nach einem Tippen teils Sekunden
 if(dl)try{await dl.save({filename:name,data:blob});picOk();return toast('Bild gespeichert.',()=>capCopy())}catch{}
 else if(!window.claude){const w=await out(name,blob);if(w===true){picOk();toast('Dazu gibt es einen fertigen Text.',()=>capCopy())}if(w)return}
 picOk();
 $('#dlgc').textContent=tr('Text kopieren');$('#dlg img').src=c.toDataURL('image/png');$('#dlg').showModal?$('#dlg').showModal():$('#dlg').setAttribute('open','')}};
function fill(){mig();const n=goalsN(),l=S.match.lineup;l.length=Math.min(l.length,n);while(l.length<n)l.push('');for(let i=0;i<n;i++)if(!P_(l[i]))l[i]=S.players.find(p=>!l.includes(p.id))?.id||'';if(!P_(S.ui.pid))S.ui.pid=S.players[0]?.id||'';if(!P_(S.ui.pid2))S.ui.pid2=S.players[1]?.id||'';if(!S.ui.fr)S.ui.fr={k:'training'};if(!S.tm)S.tm=TEAMS.length?{...TEAMS[0]}:{id:'t1',n:'Erste'}}
$('#fitv').addEventListener('pointerdown',e=>{e.preventDefault();document.activeElement.blur();try{e.target.setPointerCapture(e.pointerId)}catch(x){}fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})});
$('#fitv').addEventListener('pointermove',fitMove);['pointerup','pointercancel'].forEach(n=>$('#fitv').addEventListener(n,e=>{if(fingers.delete(e.pointerId))save()}));
$('#cutv').addEventListener('pointerdown',e=>{e.preventDefault();document.activeElement.blur();try{e.target.setPointerCapture(e.pointerId)}catch(x){}cutF.set(e.pointerId,{x:e.clientX,y:e.clientY})});
$('#cutv').addEventListener('pointermove',cutMove);['pointerup','pointercancel'].forEach(n=>$('#cutv').addEventListener(n,e=>cutF.delete(e.pointerId)));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cutS)cutClose()});
$('#manv').addEventListener('pointerdown',manDown);$('#manv').addEventListener('pointermove',manMove);['pointerup','pointercancel'].forEach(n=>$('#manv').addEventListener(n,manUp));$('#manv').addEventListener('wheel',manWheel,{passive:false});addEventListener('resize',()=>man&&manDraw());document.addEventListener('keydown',e=>{if(e.key==='Escape'&&man)manClose()});
Object.assign(ACT,FREE_ACT);$('#freev').addEventListener('pointerdown',frDown);$('#freev').addEventListener('pointermove',frMove);['pointerup','pointercancel'].forEach(n=>$('#freev').addEventListener(n,frUp));document.addEventListener('keydown',frKey);addEventListener('resize',()=>frOpen&&frDraw());
$('#fit').addEventListener('change',()=>save());document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#fit').hidden)fitClose();if(e.key==='Escape'&&sc)scClose();if(e.key==='Escape'&&IN)introClose();if(e.key==='Escape')pkClose()});
$('#dlgc').onclick=async()=>{$('#dlgc').textContent=tr(await capPut(capFull(),$('#dlg'))?'Kopiert':'Kopieren klappt hier nicht')};
$('#dlgx').onclick=()=>$('#dlg').close?$('#dlg').close():$('#dlg').removeAttribute('open');
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)ACT[b.dataset.a](b.dataset.v)});
const int=v=>/^\d+$/.test(v.trim())?+v:null;
const set=(e)=>{const t=e.target,d=t.dataset;
 if(d.q){qmin=t.value;return}
 if(d.tb){const v=/^-?\d+$/.test(t.value.trim())?+t.value:null;if(v!=null){const z=standings().find(z=>z.id===tedit);if(z&&z.r&&'sun'.includes(d.tb)){const p=z.p;putRow(tedit,{[d.tb]:v,r:Math.max(0,z.r-(v-z[d.tb]))});putRow(tedit,{p})}else putRow(tedit,{[d.tb]:v})}save();if(d.tb!=='p'){const p=$('#tbp');if(p)p.value=standings().find(z=>z.id===tedit).p}return e.type==='change'?setTimeout(()=>{if(!document.activeElement||!document.activeElement.dataset.tb)ui()},60):0}
 if(d.ln){S.league[d.ln]=+t.value;return done()}
 if(d.r){const r=rounds().find(r=>r.id===rsel);if(r)r[d.r]=t.value;return save()}
 if(d.rx){const[i,k]=d.rx.split(','),q=rounds().find(r=>r.id===rsel).g[i],v=int(t.value),x=q.gid&&game(q.gid);
  if(x){const us=(k==='x')===x.home,o=x.id===S.match.gid?S.match:x,both=int($('#rx'+i).value)!=null&&int($('#ry'+i).value)!=null;o[us?'us':'them']=v||0;x[us?'us':'them']=v||0;if(both)x.fin=1;else delete x.fin}else q[k]=v;return save()}
 if(d.s){let[a,b,c]=d.s.split('.'),v=t.value;const o=a==='ui'?S.ui:a==='match'?S.match:a==='p'?P_(edit):a==='league'?S.league:a==='ng'?ng:a==='tm'?S.tm:T_(a);
  if(b==='home'||b==='photo')v=v==='1';if(b==='zoom'||b==='oy')v=+v;if(c)o[b][c]=v;else o[b]=v;
  if(a==='ui'&&(b==='pid'||b==='min')&&S.match.goals.includes(justGoal)){justGoal[b]=v;if(b==='min'&&e.type==='change')setTimeout(()=>{if(!document.activeElement||!document.activeElement.dataset.s){S.match.goals.sort((x,y)=>parseInt(x.min)-parseInt(y.min));done()}},60)}
  if(a==='tm')teamName(v);
  if(d.s==='match.venue'){if(S.match.home)S.club.venue=v;else if(tm(S.match.opp.id))tm(S.match.opp.id).venue=v}
  if(d.s==='team.venue'&&S.match.opp.id===edit&&!S.match.home)S.match.venue=v;
  if(d.s==='match.home')venueFor();
  if(d.s==='opp.name'&&e.type==='change')setTimeout(()=>{const m=S.match;if(m.opp.name!==v||S.ui.tab==='league')return;const k=()=>JSON.stringify([m.opp.name,m.opp.short,m.opp.c,m.opp.crest.length,m.date,m.venue]),x=k();adopt();if(k()!==x){crestCols=null;done()}else save()},400);
  if(b==='name'&&['club','opp','team'].includes(a)){o.short=initials(v);const s=$('#'+a+'short');if(s)s.value=o.short;const hit=CLUBS.find(c=>c.n.toLowerCase()===v.trim().toLowerCase());if(e.type==='change'){if(hit&&a!=='opp')setTimeout(()=>{if(T_(a).name!==hit.n||T_(a).c.join()!==hit.c.join())setTeam(a,hit.n)},250)}else{$('#sug-'+a).innerHTML=sug(v,a);paint()}}
  if(b==='form'){fill();done();return}
  if(t.tagName==='SELECT'){done();return}shell();save();paint()}
 if(d.c){const[w,i]=d.c.split(',');T_(w).c[i]=v5(t.value);if(w==='club'&&e.type==='change')S.ui.way=0;shell();save();paint()}
 if(d.tpl){return e.type==='change'?ACT.ui('tpl,'+t.value):0}
 if(d.op){if(t.value&&e.type==='change')ACT.open(t.value);return}
 if(d.ty){const u=S.ui;u.ty={...u.ty,[u.tpl]:{...(u.ty||{})[u.tpl],[d.ty]:v5(t.value)}};return e.type==='change'?done():(save(),paint())}
 if(d.cap){capE[capNow().body]=t.value;return}
 if(d.tags!=null){const o=capNow().tags;S.tags=t.value;const n=capNow();if(capE[n.body]!=null)capE[n.body]=capE[n.body].includes(o)?capE[n.body].replace(o,()=>n.tags):capE[n.body]+'\n\n'+n.tags;$('#cap').value=capFull();return save()}
 if(d.sc&&sc.kind==='lu'){const r=sc.rows.find(r=>String(r.id)===d.sc.slice(1));if(d.sc[0]==='m')r.no=t.value.replace(/\D/g,'');else r.name=t.value;return}
 if(d.sc&&sc.kind==='res'){const k=d.sc;if(k==='own'){sc.own=t.value;return}if(k==='md'){sc.md=+t.value.replace(/\D/g,'')||0;const r=rsFind(sc.md);sc.inTab=r?!!r.inTab:rsHas(sc);const c=$('[data-a=rsin]');c.setAttribute('aria-pressed',sc.inTab);c.parentNode.nextElementSibling.textContent=tr(sc.inTab?'Die Tabelle bleibt, wie sie ist.':'Die Tabelle rechnet diese Ergebnisse dazu.');return}
  const team=k[0]==='t',s=team?k[1]:k[0],r=sc.rows.find(r=>String(r.id)===k.slice(team?2:1));
  if(!team){r[s]=int(t.value);return}const alt=r[s],n=t.value,key=scKey(alt);if(sc.crests[key])sc.crests[scKey(n)]=sc.crests[key];r[s]=n;const e=$('#scown'),q=[...e.options].find(q=>q.value===alt);if(q){q.value=q.textContent=n;if(sc.own===alt)sc.own=n}return}
 if(d.sc&&sc.kind==='plan'){if(d.sc==='own'){sc.own=t.value;return scUI()}const r=sc.rows.find(r=>'p'+r.id===d.sc),k=r.a===sc.own?'b':'a',alt=scKey(r[k]),n=t.value;if(sc.crests[alt])sc.crests[scKey(n)]=sc.crests[alt];sc.rows.forEach(q=>['a','b'].forEach(s=>{if(scKey(q[s])===alt&&q[s]!==sc.own)q[s]=n}));return}
 if(d.sc){if(d.sc==='own'||d.sc==='title')sc[d.sc]=t.value;else{const r=sc.rows.find(r=>'n'+r.id===d.sc);r.name=t.value;const e=[...$('#scown').options].find(q=>q.value===String(r.id));if(e)e.textContent=t.value}return}
 if(d.accent!==undefined){if(e.type==='change'){accent=t.value;keepLook()}return}
 if(d.free)return frSet(t,e.type);
 if(d.man){man.size=+t.value;return}
 if(d.cut)return cutSet(d.cut,+t.value);
 if(d.bg&&fitP){foPut({[d.bg]:+t.value});return fitDraw()}
 if(d.bg){bgPut({[d.bg]:'xy'.includes(d.bg)?1-t.value:+t.value});return fitDraw()}
 if(d.vo!=null){if(e.type!=='change')return;const l=voteOf(),j=l.indexOf(t.value),i=+d.vo;if(!t.value)l.splice(i,1);else if(i>=l.length){if(j<0)l.push(t.value)}else{if(j>=0)l[j]=l[i];l[i]=t.value}S.ui.vote=l;return done()}
 if(d.lu!=null&&e.type==='change'){const l=S.match.lineup,j=l.indexOf(t.value);if(t.value&&j>=0)l[j]=l[d.lu];l[d.lu]=t.value;done()}};
const v5=x=>x.toLowerCase();
document.addEventListener('input',e=>{if(e.target.tagName!=='SELECT')set(e)});
document.addEventListener('change',e=>e.target.dataset.f?upload(e.target):set(e));
// Wird die Ansicht neu gezeichnet, solange die Fotoauswahl offen ist, meldet sich das alte Feld nur noch direkt
document.addEventListener('click',e=>{const t=e.target;if(t.type==='file')t.onchange=()=>{if(!document.contains(t))upload(t)}});
async function upload(t){const f=t.dataset.f;const file=t.files[0];if(!file)return;const[k,w,x0]=f.split('|');
 if(k==='foto'){const l=[...t.files];t.value='';return foAdd(w,l,!!x0)}
 if(k==='lu'){const l=[...t.files];t.value='';return l.length?luGo(l,w==='add'):0}
 if(k==='res'){const l=[...t.files];t.value='';return l.length?rsGo(l,w==='add'):0}
 if(k==='plan'){const l=[...t.files];t.value='';return l.length?plGo(l,w==='add'):0}
 if(k==='scan'){const l=[...t.files];t.value='';return l.length?scGo(l,w==='add'):0}
 try{if(k==='restore'){let d;try{d=JSON.parse(await file.text())}catch{}if(!check(d))return toast('Das ist keine gültige Sicherung aus Kickpost.');const tl=d.teams||[];if(tl.length&&!S.sample&&!confirm(tr('Die Sicherung enthält mehrere Mannschaften und ersetzt alles, was jetzt in der App ist. Weiter?')))return;const b=d.bilder||{};delete d.bilder;delete d.teams;const neu={};try{for(const k in b)neu[k]=await foWrite(b[k])}catch{return toast('Der Speicher auf diesem Gerät ist voll. Lösche zuerst ein paar Fotos.')}
  for(const z of[d,...tl])z.players.forEach(p=>{if(p.pics)p.pics=p.pics.filter(f=>neu[f.k]).map(f=>({...f,k:neu[f.k],r:neu[f.r]||''}))});if(tl.length){const l=[d,...tl].map(z=>({id:z.tm.id,n:z.tm.n})),o=d.torder||l.map(t=>t.id);l.sort((a,b)=>o.indexOf(a.id)-o.indexOf(b.id));delete d.torder;try{const weg=(await kvKeys()).filter(k=>k.startsWith('team:'));clearTimeout(st);st=0;await kvAll(s=>{weg.forEach(k=>s.delete(k));tl.forEach(z=>s.put(z,'team:'+z.tm.id));s.put(l,'teams');s.put(d,'state')})}catch{return toast('Der Speicher auf diesem Gerät ist voll. Lösche zuerst ein paar Fotos.')}
   S=d;TEAMS=l;delete S.match.g0;bakDone();teamShow('start');return toast('Sicherung geladen.')}
  const o=snap();d.tm={...S.tm};S=d;delete S.match.g0;S.ui.tab='start';fill();bakDone();done();return toast('Sicherung geladen.',o)}
 if(k==='bg'){if((S.bgs||[]).length>=12)return toast('Mehr als 12 Fotos gehen nicht. Lösche zuerst eins.');const[c]=await shrink(file,1600),src=c.toDataURL('image/jpeg',.82);await ready(src);const id=uid();S.bgs=[...(S.bgs||[]),{id,src}];(S.ui.bg=S.ui.bg||{})[S.ui.tpl]=id;if(modeOf(S.ui.tpl)!=='beides')(S.ui.mode=S.ui.mode||{})[S.ui.tpl]='bild';done();return ACT.fit()}
 if(k==='eigen'){await frPic(file);t.value='';return}
 if(k==='spon'){if((S.sponsors||[]).length>=8)return toast('Mehr als 8 Logos gehen nicht. Lösche zuerst eins.');const[c,x]=await shrink(file,700),d=x.getImageData(0,0,c.width,c.height).data;let a=0;for(let i=3;i<d.length;i+=4)if(d[i]<250){a=1;break}const src=a?trim(c,x).toDataURL('image/png'):c.toDataURL('image/jpeg',.9);await ready(src);S.sponsors=[...(S.sponsors||[]),{id:uid(),src}];S.sponoff=false;done();return toast('Logo gespeichert. Es steht jetzt auf jedem Bild.')}
 if(k==='photo2'){const[c]=await shrink(file,900),src=c.toDataURL('image/jpeg',.85);await ready(src);P_(w).photo2=src;done();return toast('Foto gespeichert.')}
 if(k==='photo'){const r=await readPhoto(file);await ready(r.photo);Object.assign(P_(w),r,{zoom:1,oy:.2,raw:'',at:null});done();toast(r.cut?'Freigestelltes Foto erkannt.':'Foto gespeichert.');if(!r.cut)manAsk(w,false)}
 else{const[c,x]=await shrink(file,900),d=x.getImageData(0,0,c.width,c.height).data;let a=0;for(let i=3;i<d.length;i+=4)if(d[i]<250){a=1;break}const src=a?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.9);cutOpen(w,src,null,await ready(src))}}
 catch{toast('Dieses Bild lässt sich nicht öffnen. Nimm ein JPG oder PNG.')}}

// Einleitung: Bilder mit dem Beispielverein zeichnen, ohne die eigenen Daten anzufassen
let demoS=null;
function introPic(cv,o,w){const keep=S;demoS=demoS&&demoS.l===LANG?demoS:{l:LANG,s:{...sample(),bgs:[],bgset:Object.fromEntries(MOTIF_FOTOS.map(k=>[k,{tint:.25}]))}};S=demoS.s;try{render(cv,{...S.ui,mode:{},bg:{},ty:{},fx:{},heads:{},...o},w)}finally{S=keep}}
const intro=()=>{const go=()=>introOpen(introPic,()=>{scrollTo(0,0);ui()},()=>{ACT.lang();go()});(document.fonts&&document.fonts.load?Promise.all(['400 40px Anton','700 40px "Barlow Condensed"','600 40px Barlow','800 40px Inter'].map(f=>document.fonts.load(f).catch(()=>{}))):Promise.resolve()).then(()=>Promise.all([...Object.values(DEMO_FOTOS),...MOTIF_FOTOS.map(motifSrc)].map(ready))).then(go,go)};

const assets=u=>Promise.all([...(S.sponsors||[]).map(x=>x.src),...(TPL[u.tpl].lg?S.league.teams.map(t=>t.crest):[]),S.club.crest,S.match.opp.crest,(S.bgs||[]).find(b=>b.id===bgId(u.tpl))?.src||motifSrc(bgId(u.tpl)),...[u.pid,u.pid2].map(P_).filter(Boolean).map(p=>foOf(p,u).f).filter(Boolean).map(f=>foMem.get(f.k)||foLoad(f.k)),P_(u.pid)?.photo,P_(u.pid)?.photo2,P_(u.pid2)?.photo,...S.match.lineup.map(i=>P_(i)?.photo),...(u.tpl==='schuetzen'?S.players.map(p=>p.photo):u.tpl==='abstimmung'?voteOf(u).map(i=>P_(i).photo):[])].map(async q=>{const s=typeof q==='string'?q:await q;return s&&!imgs.get(s)?.ok?ready(s):0}));
/* ---------- Spieltag-Paket: alle Bilder zum Spiel auf einmal ---------- */
// Die Bilder werden gleich beim Öffnen gezeichnet: Das iPhone teilt nur direkt nach dem Antippen, nicht erst nach langem Rechnen
let pk=null;
const PKL={vor:['spieltag','aufstellung','anpfiff'],nach:['endstand','ergebnisse','tabelle','motm']};
const pkHas=k=>k==='aufstellung'?S.match.lineup.some(i=>P_(i)):k==='tabelle'?S.league.teams.length>0:k==='motm'?S.players.length>0:true;
const pkList=()=>PKL[pk.ph].filter(pkHas);
// Ergebnisse und Tabelle nur vorwählen, wenn der neueste Spieltag dieses Spiel enthält: sonst wäre es der Stand von letzter Woche
const pkFresh=()=>{const r=rounds().filter(r=>r.g.map(entry).some(x=>x.x!=null)).pop();return!!r&&r.g.map(entry).some(x=>x.x!=null&&(x.a==='club'||x.b==='club')&&whoN(x.a==='club'?x.b:x.a)===S.match.opp.name)};
const pkDef=k=>k==='motm'?false:k==='ergebnisse'||k==='tabelle'?pkFresh():true;
function pkU(k){const base=uiOf(pk.ph==='vor'?'spieltag':'endstand'),u=uiOf(k);if(pk.gleich){if(!TPL[k].lg){u.style=base.style;u.way=base.way}u.fmt=base.fmt}return u}
function pkOpen(){const m=S.match,t=today();pk={ph:m.date&&(m.date<t||m.date===t&&(m.fin||m.us||m.them))?'nach':'vor',on:{},pics:{},n:0,gleich:true};$('#paket').hidden=false;document.body.style.overflow='hidden';pkUI();pkDraw()}
function pkClose(){if(!pk)return;pk=null;$('#paket').hidden=true;$('#paket').innerHTML='';document.body.style.overflow=''}
const pkOn=k=>pk.on[k]==null?pkDef(k):pk.on[k];
function pkUI(){const sel=pkList().filter(pkOn),ready_=sel.every(k=>pk.pics[k]),y=$('.pks')?$('.pks').scrollTop:0;
 $('#paket').innerHTML=trHtml(`<div class="pkh"><h2>Spieltag-Paket</h2><button class="btn alt" data-a="pkclose">Schließen</button></div>
<div class="sug pkc"><button class="chip" data-a="pkph" data-v="vor" aria-pressed="${pk.ph==='vor'}">Vor dem Spiel</button><button class="chip" data-a="pkph" data-v="nach" aria-pressed="${pk.ph==='nach'}">Nach dem Spiel</button><button class="chip" data-a="pkgl" aria-pressed="${pk.gleich}">Gleicher Stil</button></div>
<div class="pks"><p class="mute">Tippe auf ein Bild, um es wegzulassen oder dazuzunehmen.</p><div class="pkg">${pkList().map(k=>`<button class="mini" data-a="pktog" data-v="${k}" aria-pressed="${pkOn(k)}"><span class="pkb">${pk.pics[k]?`<img src="${pk.pics[k].url}" alt="">`:'<em>…</em>'}<i>${ico('check')}</i></span><b></b></button>`).join('')}</div></div>
<div class="pkf"><button class="btn" data-a="pkshare"${sel.length&&ready_?'':' disabled'}></button><button class="btn alt" data-a="pkcopy"${sel.length?'':' disabled'}>Text kopieren</button></div>`);
 document.querySelectorAll('#paket .pkg b').forEach((b,i)=>b.textContent=tr(TPL[pkList()[i]].n));
 $('#paket [data-a=pkshare]').textContent=!sel.length?tr('Nichts ausgewählt'):ready_?(sel.length===1?tr('1 Bild teilen'):tr('# Bilder teilen').replace('#',sel.length)):tr('Bilder werden erstellt …');
 $('.pks').scrollTop=y}
async function pkDraw(){const me=pk,n=++pk.n;for(const k of pkList()){if(pk!==me||me.n!==n)return;if(me.pics[k])continue;const u=pkU(k);await assets(u);await new Promise(r=>setTimeout(r,30));if(pk!==me||me.n!==n)return;
  const c=document.createElement('canvas');render(c,u,1080);const url=c.toDataURL('image/png'),bin=atob(url.split(',')[1]),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);c.width=c.height=0;
  me.pics[k]={url,u,blob:new Blob([buf],{type:'image/png'}),name:[k,S.club.short||'team',u.fmt].join('-').toLowerCase().replace(/[^a-z0-9-]/g,'')+'.png'};pkUI()}}
const pkDone=l=>{const x=game(S.match.gid);if(!x)return;l.forEach(k=>{if(!TPL[k].lg)x.g={...x.g,[k]:{...picNow(pk.pics[k].u),ok:1}}});save()};
async function pkShare(){const l=pkList().filter(k=>pkOn(k)&&pk.pics[k]);if(!l.length)return;
 if(phone&&window.File&&navigator.canShare){const files=l.map(k=>new File([pk.pics[k].blob],pk.pics[k].name,{type:'image/png'}));if(navigator.canShare({files}))try{await navigator.share({files});pkDone(l);return toast('Geteilt. Den Text kannst du unten kopieren.')}catch(e){if(e.name==='AbortError')return}}
 if(phone)return toast('Teilen geht hier nicht. Halte ein Bild gedrückt, um es zu sichern.');
 l.forEach(k=>{const a=document.createElement('a');a.href=URL.createObjectURL(pk.pics[k].blob);a.download=pk.pics[k].name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)});pkDone(l);toast('Bilder gespeichert.')}
function pkCopy(){const k=pkList().filter(pkOn)[0];if(!k)return;const keep=S.ui;S.ui=pkU(k);let t;try{t=capFull()}finally{S.ui=keep}
 capPut(t,$('#paket')).then(ok=>toast(ok?'Text kopiert. Füge ihn jetzt in deinem Beitrag ein.':'Kopieren klappt hier nicht. Markiere den Text und kopiere ihn von Hand.'))}

/* ---------- Sicherung: ab und zu erinnern, weil alles nur auf diesem Gerät liegt ---------- */
const TAG=864e5,bakGet=()=>{try{return JSON.parse(localStorage.getItem('bak'))||{}}catch(e){return{}}},bakPut=o=>{try{localStorage.setItem('bak',JSON.stringify({...bakGet(),...o}))}catch(e){}};
const bakDone=()=>bakPut({last:Date.now(),next:Date.now()+14*TAG});
function bakDue(){if(!S.club.name||!S.players.length||S.sample&&['FC Nordstern','FC Schalke 04'].includes(S.club.name))return false;const b=bakGet();if(!b.next){bakPut({next:Date.now()+TAG});return false}return Date.now()>b.next}
const bakWann=()=>{const b=bakGet();return b.last?tr('Letzte Sicherung: ')+new Date(b.last).toLocaleDateString(LANG==='de'?'de-DE':'en-GB',{day:'numeric',month:'long'}):tr('Noch nie gesichert.')};
const bakUI=()=>bakDue()?`<div class="bak"><span><b>Verein sichern</b><br>${esc(bakWann())}</span><button class="btn" data-a="backup">Sichern</button><button class="btn alt" data-a="baklater">Später</button></div>`:'';

/* ---------- Als App: auf den Home-Bildschirm und ohne Internet ---------- */
if('serviceWorker'in navigator&&(location.protocol==='https:'||localStorage.getItem('swtest')))navigator.serviceWorker.register('sw.js').catch(()=>{});
let einbau=null; // Android und Chrome bieten das Installieren selbst an, das iPhone nicht
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();einbau=e;if(S&&S.ui.tab==='settings')ui()});
const alsApp=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const appUI=()=>alsApp()?'':`<section><h2>Als App aufs Handy</h2>${einbau?'<div class="row" style="margin-bottom:10px"><button class="btn" data-a="einbau">App installieren</button></div>':''}
<p class="mute">iPhone: Öffne diese Seite in Safari, tippe auf das Teilen-Symbol und dann auf „Zum Home-Bildschirm“.</p><p class="mute">Android: Tippe im Browser auf die drei Punkte und dann auf „App installieren“.</p><p class="mute">Die App startet dann auch ohne Internet. Freisteller und Tabellen-Scanner brauchst du dafür einmal mit Internet.</p><p class="mute"><b>Wichtig beim iPhone:</b> Die neue App startet leer. Speichere vorher unter „Daten“ eine Sicherung und lade sie in der neuen App.</p></section>`;

/* ---------- Tor als Video ---------- */
// Der Ablauf steht in motion.js. Hier wird er in Echtzeit gezeichnet und dabei aufgenommen, alles auf dem Gerät.
let mo=null;
async function moOpen(){if(!moKann())return toast('Dieses Gerät kann keine Videos erstellen. Das Bild kannst du ganz normal teilen.');if(mo)return;
 const u=JSON.parse(JSON.stringify(S.ui));mo={st:'los'};$('#video').hidden=false;document.body.style.overflow='hidden';moUI();await assets(u);if(!mo)return;await new Promise(r=>setTimeout(r,60));if(!mo)return;
 const d=data(u),m=S.match,v=m.us-1,t=d.bar&&m.us>0?m.home?`${v}:${m.them}`:`${m.them}:${v}`:'';Object.assign(mo,{d:{...d,mk:{}},vor:t,u,name:['tor',S.club.short||'team',u.fmt].join('-').toLowerCase().replace(/[^a-z0-9-]/g,'')});
 // Kurz messen: Schafft das Gerät die volle Größe nicht flüssig, wird das Video etwas kleiner
 const c=$("#vidc"),mass=w=>{c.width=w;c.height=Math.round(w*FORMATS[u.fmt].h/1080/2)*2;moDraw(MO_LEN)};mass(1080);const a=performance.now();for(let i=0;i<5;i++){moDraw(1.3+i*.1);c.getContext('2d').getImageData(0,0,1,1)}const ms=(performance.now()-a)/5;if(ms>24)mass(720);mo.ms=ms;moRec()}
function moDraw(t){const c=$('#vidc'),x=c.getContext('2d'),k=c.width/1080;x.setTransform(k,0,0,k,0,0);moFrame(x,mo.d,mo.vor,t)}
function moRec(){const me=mo,c=$('#vidc'),typ=moTyp(),teile=[];if(me.url)URL.revokeObjectURL(me.url);me.url=me.blob=null;me.st='rec';moUI();moDraw(0);let still=null;
 let r;try{r=new MediaRecorder(c.captureStream(30),{mimeType:typ,videoBitsPerSecond:c.width>900?9e6:5e6})}catch(e){moClose();return toast('Das Video ließ sich nicht erstellen. Das Bild kannst du ganz normal teilen.')}
 me.r=r;r.ondataavailable=e=>{if(e.data&&e.data.size)teile.push(e.data)};r.onerror=()=>{if(mo===me){moClose();toast('Das Video ließ sich nicht erstellen. Das Bild kannst du ganz normal teilen.')}};
 r.onstop=()=>{if(mo!==me)return;const b=new Blob(teile,{type:typ.split(';')[0]});if(me.weg||b.size<2000){moClose();return toast(me.weg?'Das Video wurde unterbrochen. Lass die App dabei bitte offen.':'Das Video ließ sich nicht erstellen. Das Bild kannst du ganz normal teilen.')}me.blob=b;me.url=URL.createObjectURL(b);me.st='da';moUI()};
 r.start();const t0=performance.now();const lauf=()=>{if(mo!==me||r.state==='inactive')return;const t=(performance.now()-t0)/1000;
  // Nach dem Konfetti steht das Bild: dann nur noch das fertige Bild zeigen, das spart Kraft
  if(t>MO_FLIP+2.62){if(!still){moDraw(MO_LEN);still=1}const x=c.getContext('2d');x.fillStyle='rgba(0,0,0,.004)';x.fillRect(0,0,1,1)}else moDraw(t);const b=$('#vidp');if(b)b.style.width=Math.min(100,t/MO_LEN*100)+'%';
  if(t>=MO_LEN){r.stop();r.stream.getTracks().forEach(t=>t.stop())}else requestAnimationFrame(lauf)};requestAnimationFrame(lauf)}
function moClose(){const me=mo;if(!me)return;mo=null;try{if(me.r&&me.r.state!=='inactive')me.r.stop()}catch(e){}if(me.url)setTimeout(()=>URL.revokeObjectURL(me.url),60000);const v=$('#vidv');v.pause();v.removeAttribute('src');v.load();$('#vidc').width=$('#vidc').height=0;$('#video').hidden=true;document.body.style.overflow='';const b=$('#vidbtn');if(b)b.focus({preventScroll:true})}
function moUI(){const da=mo.st==='da',v=$('#vidv');$('#vidc').hidden=da;v.hidden=!da;if(da){v.src=mo.url;v.play&&v.play().catch(()=>{})}
 $('#vidt').textContent=tr(da?(/mp4/.test(mo.blob.type)?'Musik kannst du danach bei Instagram oder TikTok dazunehmen.':'Dein Browser erstellt Videos im Format WebM. Instagram nimmt das nicht immer an, aktualisiere dann deinen Browser.'):'Dein Video entsteht. Lass die App kurz offen …');
 $('#vidb').hidden=da;$('#vidr').innerHTML=trHtml(da?`<button class="btn" data-a="vidshare" id="vidshare">${phone&&navigator.canShare?'Video teilen':'Video speichern'}</button><button class="btn alt" data-a="vidclose">Schließen</button>`:'<button class="btn alt" data-a="vidclose">Abbrechen</button>')}
async function moShare(){if(!mo||!mo.blob)return;const w=await out(mo.name+(/mp4/.test(mo.blob.type)?'.mp4':'.webm'),mo.blob);if(w===true){picOk();if(mo)toast('Dazu gibt es einen fertigen Text.',()=>capCopy())}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mo&&mo.st==='rec'){mo.weg=1;try{mo.r.stop()}catch(e){}}});document.addEventListener('keydown',e=>{if(e.key==='Escape')moClose()});

/* ---------- Mehrere Mannschaften ---------- */
// Jede hat ihren eigenen Stand (Kader, Spiele, Liga, Bilder).
// Im Gerätespeicher: 'state' ist immer die geöffnete, 'team:<id>' sind die anderen, 'teams' ist die Liste mit den Namen.
let TEAMS=[],teamBusy=false;
const TEAMN={Erste:'',Zweite:'II',Dritte:'III',Frauen:'Frauen','Alte Herren':'AH','A-Jugend':'A-Jugend','B-Jugend':'B-Jugend','C-Jugend':'C-Jugend','D-Jugend':'D-Jugend','E-Jugend':'E-Jugend'};
const okTm=t=>t==null||typeof t==='object'&&/^\w+$/.test(t.id)&&typeof t.n==='string'&&(t.b==null||typeof t.b==='string');
const kvGet=k=>dbp.then(d=>new Promise((ja,nein)=>{if(!d)return ja();const q=foTx(d).get(k);q.onsuccess=()=>ja(q.result);q.onerror=nein}));
const kvKeys=()=>dbp.then(d=>new Promise((ja,nein)=>{if(!d)return ja([]);const q=foTx(d).getAllKeys();q.onsuccess=()=>ja(q.result.map(String));q.onerror=nein}));
// Mehrere Änderungen auf einmal: Entweder klappt alles oder es bleibt alles, wie es war
async function kvAll(f){const d=await dbp;if(!d)throw 0;return new Promise((ja,nein)=>{const s=foTx(d,'readwrite'),t=s.transaction;t.oncomplete=()=>ja();t.onerror=t.onabort=()=>nein(t.error);try{f(s)}catch(e){try{t.abort()}catch(x){}nein(e)}})}
// Beim Start: Liste laden und mit dem abgleichen, was wirklich gespeichert ist
async function teamLoad(){if(!S.tm)S.tm={id:'t1',n:'Erste'};const l=await kvGet('teams').catch(()=>null)||[],da=(await kvKeys().catch(()=>[])).filter(k=>k.startsWith('team:')).map(k=>k.slice(5)).filter(id=>id!==S.tm.id);
 TEAMS=l.filter(t=>t.id===S.tm.id||da.includes(t.id)).map(t=>t.id===S.tm.id?{id:t.id,n:S.tm.n}:t);if(!TEAMS.some(t=>t.id===S.tm.id))TEAMS.unshift({id:S.tm.id,n:S.tm.n});
 for(const id of da)if(!TEAMS.some(t=>t.id===id)){const s=await kvGet('team:'+id).catch(()=>null);if(s)TEAMS.push({id,n:s.tm&&s.tm.n||''})}}
const teamsRest=()=>Promise.all(TEAMS.filter(t=>t.id!==S.tm.id).map(t=>kvGet('team:'+t.id))).then(l=>l.filter(Boolean));
// Ansicht zurücksetzen, damit nichts von der alten Mannschaft offen bleibt
function teamShow(tab){edit=ng=crestCols=justGoal=null;mview='list';cview='';allG=false;zuT='';zuL=[];tedit=rsel=pair=foSel='';undo=null;$('#toast').hidden=true;S.ui.tab=tab;fill();adopt();done();scrollTo(0,0)}
async function teamTo(id){if(teamBusy||id===S.tm.id)return;teamBusy=true;const tab=S.ui.tab;
 try{const neu=await kvGet('team:'+id);if(!neu)throw 0;adopt();sync();clearTimeout(st);st=0;const alt=S;
  const w=kvAll(s=>{s.put(alt,'team:'+alt.tm.id);s.put(neu,'state');s.delete('team:'+id)});await dbp;S=neu;teamShow(tab);
  try{await w}catch(e){S=alt;teamShow(tab);throw e}}
 catch(e){toast('Der Wechsel hat nicht geklappt. Versuch es noch einmal.')}finally{teamBusy=false}}
async function teamAdd(n){n=String(n||'').trim().slice(0,24);if(!n||teamBusy)return;if(TEAMS.some(t=>nn(t.n)===nn(n)))return toast('Diese Mannschaft gibt es schon.');if(TEAMS.length>=12)return toast('Mehr als 12 Mannschaften gehen nicht.');teamBusy=true;
 adopt();sync();const alt=S,b=blank(),base=alt.tm.b!=null?alt.tm.b:alt.club.name.trim(),suf=TEAMN[n]==null?n:TEAMN[n],c=JSON.parse(JSON.stringify(alt)),liste=TEAMS;
 b.tm={id:uid(),n,b:base};b.club={...c.club,name:base?(base+' '+suf).trim().slice(0,60):'',coach:''};for(const k of['sponsors','spondark','sponoff','markoff','bgs','bgset','pics','noemo'])if(c[k]!=null)b[k]=c[k];
 Object.assign(b.ui,{style:c.ui.style,way:c.ui.way,fmt:c.ui.fmt,...(c.ui.tsty?{tsty:c.ui.tsty}:{})});delete b.ui.step;
 try{clearTimeout(st);st=0;TEAMS=[...liste,{id:b.tm.id,n}];const w=kvAll(s=>{s.put(alt,'team:'+alt.tm.id);s.put(b,'state');s.put(TEAMS,'teams')});await dbp;S=b;teamShow('squad');
  try{await w}catch(e){S=alt;TEAMS=liste;teamShow('club');throw e}toast('Mannschaft angelegt. Trage jetzt den Kader ein.')}
 catch(e){toast('Der Speicher auf diesem Gerät ist voll. Lösche zuerst ein paar Fotos.')}finally{teamBusy=false}}
async function teamDel(id){const t=TEAMS.find(t=>t.id===id);if(!t||id===S.tm.id||teamBusy)return;if(!confirm(tr('„#“ mit Kader, Spielen und Bildern löschen? Das lässt sich nicht rückgängig machen.').replace('#',()=>tr(t.n))))return;
 const l=TEAMS.filter(x=>x.id!==id);try{await kvAll(s=>{s.delete('team:'+id);s.put(l,'teams')});TEAMS=l;ui();toast('Mannschaft gelöscht.')}catch(e){toast('Löschen hat nicht geklappt.')}}
const teamName=v=>{S.tm.n=v;TEAMS=TEAMS.map(t=>t.id===S.tm.id?{...t,n:v}:t);kvAll(s=>s.put(TEAMS,'teams')).catch(()=>{})};
// Wappen und Farben oder Sponsoren auf alle anderen Mannschaften übertragen
async function teamCopy(k){const c=JSON.parse(JSON.stringify(k==='spons'?{sponsors:S.sponsors||[],spondark:!!S.spondark}:{c:S.club.c,crest:S.club.crest||'',crestRaw:S.club.crestRaw||'',crestCut:S.club.crestCut||null}));
 try{await kvAll(s=>{for(const t of TEAMS)if(t.id!==S.tm.id){const q=s.get('team:'+t.id);q.onsuccess=()=>{const z=q.result;if(!z)return;if(k==='spons')Object.assign(z,c);else{Object.assign(z.club,c);z.ui.way=0}s.put(z,'team:'+t.id)}}});toast('Für alle Mannschaften übernommen.')}catch(e){toast('Das hat nicht geklappt. Versuch es noch einmal.')}}
const teamBar=()=>TEAMS.length>1?`<div class="strip tmb" role="group" aria-label="Mannschaften">${TEAMS.map(t=>`<button class="chip" data-a="team" data-v="${t.id}" aria-pressed="${t.id===S.tm.id}">${esc(t.n||tr('Ohne Namen'))}</button>`).join('')}</div>`:'';
const teamAll=k=>TEAMS.length>1?`<div class="row" style="margin-top:16px"><button class="btn alt" data-a="teamall" data-v="${k}">${k==='spons'?'Sponsoren für alle Mannschaften übernehmen':'Wappen und Farben für alle Mannschaften übernehmen'}</button></div>`:'';
const teamsUI=()=>`<div class="lw"><h2>Mannschaften</h2><p class="mute">Jede Mannschaft hat ihren eigenen Kader und ihre eigenen Spiele. Tippe eine an, um zu wechseln.</p>
 ${TEAMS.map(t=>{const on=t.id===S.tm.id;return`<div class="pl tmz"><button data-a="team" data-v="${t.id}"${on?' aria-current="true"':''}>${esc(t.n||tr('Ohne Namen'))}${on?'<br><span class="mute">geöffnet</span>':''}</button>${on?'<span></span>':`<button class="ic" data-a="teamdel" data-v="${t.id}" aria-label="Mannschaft löschen">×</button>`}</div>`}).join('')}
 ${TEAMS.length>1?`<div class="grid" style="margin-top:16px">${inp('tmn','tm.n',S.tm.n,'Name der geöffneten Mannschaft','maxlength="24"')}</div>`:''}
 <h3>Mannschaft hinzufügen</h3><p class="mute">Wappen, Farben und Sponsoren werden übernommen.</p><div class="sug">${Object.keys(TEAMN).filter(n=>!TEAMS.some(t=>nn(t.n)===nn(n))).map(n=>`<button class="chip" data-a="teamadd" data-v="${n}">${n}</button>`).join('')}</div>
 <div class="row" style="margin-top:14px;align-items:flex-end;flex-wrap:nowrap"><label for="tmneu" style="flex:1">Anderer Name<input id="tmneu" maxlength="24" autocomplete="off"></label><button class="btn" data-a="teamadd" data-v="">Anlegen</button></div></div>`;

/* ---------- Start ---------- */
let dl=null;window.claude?.use?.('downloads').then(d=>dl=d).catch(()=>{});
(async()=>{const da=await load();S=da||blank();await teamLoad();if(da)foClean();if(S.ui.tab==='make'||S.ui.tab==='goal'||!VIEWS[S.ui.tab])S.ui.tab='start';demoFotos();await Promise.all(Object.values(DEMO_FOTOS).map(ready));fill();adopt();trPage();ui();
 let seen;try{seen=localStorage.getItem('intro')}catch(e){seen=1}if(!seen)intro();
})();
}
