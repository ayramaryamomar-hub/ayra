/* Sleep & Wake-up songs for Ayra Maryam */
(function(){
const SONGS={
 wake:[{f:'songs/wake-1.mp3',n:'⭐ Favourite'},{f:'songs/wake-2.mp3',n:'💛 Song 2'},{f:'songs/wake-3.mp3',n:'💛 Song 3'}],
 sleep:[{f:'songs/sleep-1.mp3',n:'⭐ Favourite'},{f:'songs/sleep-2.mp3',n:'💜 Song 2'},{f:'songs/sleep-3.mp3',n:'💜 Song 3'}]};
const KEY='ayra-songs-v1';let st={rep:{wake:false,sleep:true}};
try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const au=new Audio();au.preload='none';let cur=null;
au.onended=()=>{cur=null;paint()};
function play(kind,i){const s=SONGS[kind][i];if(cur&&cur.k===kind&&cur.i===i&&!au.paused){au.pause();cur=null;paint();return}
 au.src=s.f;au.loop=!!st.rep[kind];au.play().catch(()=>{});cur={k:kind,i};paint()}
function stop(){au.pause();cur=null;paint()}
const css=`.ay-songs{background:linear-gradient(135deg,#2b1d6b,#7c5cff 55%,#ff7eb6);color:#fff;border-radius:22px;padding:16px 18px;margin:12px 0;box-shadow:0 6px 18px rgba(60,40,140,.25)}
.ay-songs h3{margin:0 0 4px;font-size:20px}.ay-songs .ay-sub{opacity:.85;font-size:14px;margin:0 0 10px}
.ay-row{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px}
.ay-row button{background:rgba(255,255,255,.18);color:#fff;border:2px solid rgba(255,255,255,.35);border-radius:16px;padding:10px 14px;font-weight:700;font-size:16px;min-height:48px}
.ay-row button.on{background:#fff;color:#5a3fd6;border-color:#fff}
.ay-k{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;font-weight:800;font-size:17px}
.ay-k label{font-weight:600;font-size:14px;display:inline-flex;align-items:center;gap:6px;opacity:.95}
.ay-k input{width:auto;padding:0;margin:0}
.ay-stop{margin-top:10px;background:#fff;color:#5a3fd6;border-radius:14px;padding:8px 14px;font-weight:800}`;
const stEl=document.createElement('style');stEl.textContent=css;document.head.appendChild(stEl);
function html(){const sec=(k,t)=>`<div class="ay-k"><span>${t}</span><label><input type="checkbox" data-ayrep="${k}" ${st.rep[k]?'checked':''}> 🔁 Repeat</label></div><div class="ay-row">${SONGS[k].map((s,i)=>`<button type="button" data-ayplay="${k}:${i}" class="${cur&&cur.k===k&&cur.i===i?'on':''}">${cur&&cur.k===k&&cur.i===i?'⏸':'▶'} ${s.n}</button>`).join('')}</div>`;
 const h=new Date().getHours(),night=h>=17||h<5;
 return `<h3>${night?'🌙 Sleep & ☀️ Wake-up songs':'☀️ Wake-up & 🌙 Sleep songs'}</h3><p class="ay-sub">Songs sung for Ayra Maryam. Tap a song to play, tap again to pause.</p>${night?sec('sleep','🌙 Sleep songs')+sec('wake','☀️ Wake-up songs'):sec('wake','☀️ Wake-up songs')+sec('sleep','🌙 Sleep songs')}${cur?'<button type="button" class="ay-stop" data-aystop="1">⏹ Stop</button>':''}`}
function paint(){document.querySelectorAll('.ay-songs').forEach(el=>el.innerHTML=html())}
document.addEventListener('click',e=>{const p=e.target.closest('[data-ayplay]');if(p){const [k,i]=p.dataset.ayplay.split(':');play(k,+i);return}if(e.target.closest('[data-aystop]'))stop()});
document.addEventListener('change',e=>{const r=e.target.dataset&&e.target.dataset.ayrep;if(r){st.rep[r]=e.target.checked;save();if(cur&&cur.k===r)au.loop=e.target.checked}});
function onHome(){const b=document.querySelector('#tabs button');return !!(b&&b.classList.contains('on'))}
let busy=false;
function place(){if(busy)return;const app=document.getElementById('app');if(!app)return;
 const have=app.querySelector('.ay-songs');
 if(!onHome()){return}
 if(have)return;busy=true;
 const el=document.createElement('div');el.className='ay-songs';el.innerHTML=html();
 const hdr=app.querySelector('header.top');
 if(hdr&&hdr.parentNode)hdr.parentNode.insertBefore(el,hdr.nextSibling);else app.insertBefore(el,app.firstChild);
 busy=false}
const mo=new MutationObserver(()=>place());
function start(){const app=document.getElementById('app'),tabs=document.getElementById('tabs');if(app)mo.observe(app,{childList:true,subtree:false});if(tabs)mo.observe(tabs,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});place()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
