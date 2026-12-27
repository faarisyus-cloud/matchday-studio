/* Einleitung: Seiten zum Wischen, auf jeder läuft eine kleine Vorführung der App.
   pic(canvas,ansicht,breite) zeichnet ein echtes Bild mit dem Beispielverein. */
let IN=null;
const inCv=(o,w=360)=>`<canvas data-in='${JSON.stringify(o)}' data-w="${w}" width="${w}" height="${Math.round(w*16/9)}"></canvas>`;
// Bild mit eigenem Hintergrund; m='beides' stellt den Spieler davor
const inB=(o,b,m='beides',w)=>inCv({...o,bg:{[o.tpl]:b},mode:{[o.tpl]:m}},w);
const IN_PICK={spieltag:['flutlicht','bild'],aufstellung:['kabine'],tor:['dorfplatz'],endstand:['tunnel'],geburtstag:['rauch']};
const IN_BGS=['rauch','flutlicht','dorfplatz','ball','tunnel'];
const inD=s=>`style="animation-delay:${s}s"`;
const inCrest=(a,b)=>`<svg class="in-cr" viewBox="0 0 20 24" aria-hidden="true"><path d="M1 1h18v13c0 4-4 7-9 9-5-2-9-5-9-9z" fill="${a}"/><path d="M10 1h9v13c0 4-4 7-9 9z" fill="${b}"/></svg>`;
const IN_CLUBS=[['SV Musterstadt','#0b7a3e','#ffffff',43],['FC Nordstern','#004b9c','#ffffff',41],['TSV Waldhausen','#c8102e','#ffffff',36],['FC Hafenkante','#0d1b3d','#f2b705',32],['SC Bergdorf','#6a1b9a','#ffffff',27]];
const IN_STYLES=[['verlauf','Verlauf'],['poster','Poster'],['panel','Panel'],['diagonal','Diagonale'],['schatten','Schatten']];
const IN_SLIDES=[
 ['Willkommen bei Matchday Studio','Aus eurem Verein werden in Sekunden fertige Bilder für Instagram, WhatsApp und Co.',
  ()=>`<div class="in-fan"><div class="f1">${inB({tpl:'neu',pid:'p7'},'tunnel')}</div><div class="f3">${inB({tpl:'geburtstag',pid:'p14'},'kabine')}</div><div class="f2">${inB({tpl:'tor',pid:'p10'},'dorfplatz')}</div></div>`],
 ['Ein Bildschirmfoto reicht','Lade eure Tabelle hoch, zum Beispiel von fussball.de. Vereine, Punkte und Wappen kommen von selbst.',
  ()=>`<div class="in-shot"><div class="in-tab">${IN_CLUBS.map((c,i)=>`<p>${i+1}<i style="background:${c[1]}"></i><span>${c[0]}</span><b>${c[3]}</b></p>`).join('')}<em></em></div><div class="in-got">${IN_CLUBS.map((c,i)=>`<div ${inD(1.7+i*.2)}>${inCrest(c[1],c[2])}<span>${c[0]}</span></div>`).join('')}</div></div>`],
 ['Antippen, fertig','Spieltag, Aufstellung, Tor, Ergebnis, Neuzugang, Geburtstag: Für jeden Anlass gibt es eine Vorlage.',
  ()=>`<div class="in-pick"><div class="in-chips">${['spieltag','aufstellung','tor','endstand','geburtstag'].map((k,i)=>`<span data-s="${i}">${tr(TPL[k].n)}</span>`).join('')}</div><div class="in-stack">${['spieltag','aufstellung','tor','endstand','geburtstag'].map((k,i)=>`<div data-s="${i}">${inB({tpl:k,pid:k==='geburtstag'?'p14':'p10'},...IN_PICK[k])}</div>`).join('')}</div></div>`,{step:5,ms:1500}],
 ['Tor! Und schon ist es gepostet','Während des Spiels tippst du nur den Torschützen an. Spielstand und Bild entstehen sofort.',
  ()=>`<div class="in-goal"><div class="in-score"><span>FC Nordstern</span><b><i class="o">1:1</i><i class="n">2:1</i></b><span>SV Falkenberg</span></div><div class="in-tap">${tr('Tor eintragen')}<u></u></div><div class="in-res">${inB({tpl:'tor',pid:'p10'},'dorfplatz')}</div><div class="in-conf">${Array.from({length:18},(_,i)=>`<i style="left:${(i*53)%100}%;background:${['#fff','#3b82f6','#fde100','#e11d48'][i%4]};animation-delay:${1.6+(i%6)*.07}s"></i>`).join('')}</div></div>`],
 ['Dein Stil, deine Farben','Fünf Stile, viele Hintergründe, eigene Schriften und Farben. Keine Lust zu wählen? Der Zufallsknopf macht es für dich.',
  ()=>`<div class="in-pick"><div class="in-chips">${IN_STYLES.map((s,i)=>`<span data-s="${i}">${tr(s[1])}</span>`).join('')}</div><div class="in-stack">${IN_STYLES.map((s,i)=>`<div data-s="${i}">${inB({tpl:'neu',pid:'p0',style:s[0]},IN_BGS[i])}</div>`).join('')}</div></div>`,{step:5,ms:1300}],
 ['Liga, Ergebnisse, Tabelle','Du trägst nur die neuen Ergebnisse ein. Die Tabelle rechnet sich selbst weiter und wird zum Bild.',
  ()=>`<div class="in-two"><div class="a">${inB({tpl:'ergebnisse'},'ball','bild')}</div><div class="b">${inB({tpl:'tabelle'},'muster','bild')}</div></div>`],
 ['Der Text kommt gleich mit','Zu jedem Bild gibt es einen fertigen Text mit Hashtags. Speichern, teilen, fertig.',
  ()=>`<div class="in-post"><div class="in-pic">${inB({tpl:'spieltag'},'ball','bild')}</div><div class="in-cap" data-type="${tr('⚽ Spieltag! FC Nordstern gegen SV Falkenberg. Kommt vorbei! 💙 #Matchday #FCNordstern')}"></div><div class="in-more">${['Spieler freistellen','Sponsoren','Eigene Hintergründe','Deutsch und Englisch'].map((t,i)=>`<span ${inD(1+i*.2)}>${tr(t)}</span>`).join('')}</div></div>`]];
function introOpen(pic,done,lang){
 const el=document.getElementById('intro'),N=IN_SLIDES.length;if(IN)IN.t.forEach(clearTimeout);IN={pic,done,lang,i:-1,t:[],el};
 el.innerHTML=`<div class="in-top"><button data-in-a="lang">${LANG==='de'?'EN':'DE'}</button><button data-in-a="skip">${tr('Überspringen')}</button></div><div class="in-run">${IN_SLIDES.map((s,i)=>`<section aria-label="${i+1} / ${N}"><div class="in-stage">${s[2]()}</div><h2>${tr(s[0])}</h2><p>${tr(s[1])}</p></section>`).join('')}</div><div class="in-bot"><div class="in-dots">${IN_SLIDES.map(()=>'<i></i>').join('')}</div><button data-in-a="next"></button></div>`;
 el.hidden=false;document.body.style.overflow='hidden';
 const run=el.querySelector('.in-run');let t;run.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{if(IN&&run.clientWidth)introShow(Math.round(run.scrollLeft/run.clientWidth))},90)});
 introShow(0);
}
function introDraw(i){const s=IN&&IN.el.querySelectorAll('section')[i];if(!s||s.dataset.drawn)return;s.dataset.drawn=1;s.querySelectorAll('canvas[data-in]').forEach(c=>IN.pic(c,JSON.parse(c.dataset.in),+c.dataset.w))}
function introShow(i){
 if(!IN||i===IN.i)return;const all=IN.el.querySelectorAll('section'),s=all[i];if(!s)return;IN.i=i;IN.t.forEach(clearTimeout);IN.t=[];
 introDraw(i);IN.t.push(setTimeout(()=>{introDraw(i+1)},250));
 all.forEach(x=>x.classList.remove('on'));void s.offsetWidth;s.classList.add('on');
 IN.el.querySelectorAll('.in-dots i').forEach((d,k)=>d.className=k===i?'on':'');
 IN.el.querySelector('[data-in-a=next]').textContent=tr(i===all.length-1?"Los geht’s":'Weiter');
 const c=IN_SLIDES[i][3];if(c){let k=0;const set=()=>{s.querySelectorAll('[data-s]').forEach(e=>e.classList.toggle('now',+e.dataset.s===k));k=(k+1)%c.step;IN.t.push(setTimeout(set,c.ms))};set()}
 const cap=s.querySelector('[data-type]');if(cap){const txt=[...cap.dataset.type];let k=0;cap.textContent='';const type=()=>{k+=matchMedia('(prefers-reduced-motion:reduce)').matches?txt.length:2;cap.textContent=txt.slice(0,k).join('');if(k<txt.length)IN.t.push(setTimeout(type,45))};IN.t.push(setTimeout(type,900))}
}
function introClose(){if(!IN)return;IN.t.forEach(clearTimeout);const d=IN.done;IN.el.querySelectorAll('canvas').forEach(c=>{c.width=c.height=0});IN.el.hidden=true;IN.el.innerHTML='';IN=null;document.body.style.overflow='';try{localStorage.setItem('intro','1')}catch(e){}d()}
function introGo(a){const run=IN.el.querySelector('.in-run');if(a==='skip')return introClose();if(IN.i>=IN_SLIDES.length-1)return introClose();const x=(IN.i+1)*run.clientWidth;if(run.scrollTo&&'scrollBehavior'in document.documentElement.style)run.scrollTo({left:x,behavior:'smooth'});else{run.scrollLeft=x;introShow(IN.i+1)}}
document.addEventListener('click',e=>{const b=IN&&e.target.closest('[data-in-a]');if(!b)return;const a=b.dataset.inA;a==='lang'?IN.lang():introGo(a)});
