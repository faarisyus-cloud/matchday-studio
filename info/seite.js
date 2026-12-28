// Sprache: dieselbe Wahl wie in der App
(function(){var h=document.documentElement,b=document.getElementById('sprache');
function setze(l){h.lang=l;b.textContent=l==='de'?'EN':'DE';b.setAttribute('aria-label',l==='de'?'Switch to English':'Auf Deutsch umschalten')}
var l='de';try{l=localStorage.getItem('lang')||((navigator.language||'de').slice(0,2)==='de'?'de':'en')}catch(e){}
setze(l==='en'?'en':'de');
b.onclick=function(){var n=h.lang==='de'?'en':'de';try{localStorage.setItem('lang',n)}catch(e){}setze(n)}})();
