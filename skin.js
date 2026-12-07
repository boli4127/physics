/* physics50/50 — жаңа дизайн: сайдбар, Басты бет, Нәтижелерім */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const g=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const ORIG=['prac','mock','form','game','plan','real','mist','adm'];
const NAV=[['home','⌂','Басты бет'],['prac','✎','Жаттығу'],['mock','⚛','Сынақ ҰБТ'],['mist','✗','Қателерім'],['form','ƒ','Формулалар'],['game','◎','Формула ойындары'],['res','▥','Нәтижелерім'],['plan','☰','Әдіс және нәтиже'],['adm','⚙','Басқару']];
const TITLE={home:'Басты бет',prac:'Жаттығу',mock:'Сынақ ҰБТ',real:'Сынақ ҰБТ',mist:'Қателерім',form:'Формулалар',game:'Формула ойындары',res:'Нәтижелерім',plan:'Әдіс және нәтиже',adm:'Басқару'};
let CUR='home';

/* ---------- каркас ---------- */
document.body.classList.add('sk');
const app=document.createElement('div');app.id='skApp';
app.innerHTML=`<aside id="side" aria-label="Мәзір"><div class="skAv" id="skAv">Φ</div><div class="skHi" id="skHi">Сәлем!</div><div class="skCls" id="skCls"></div>
<nav id="skNav">${NAV.map(([id,ic,t])=>`<button data-p="${id}"${id==='adm'?' hidden':''}><span class="ic" aria-hidden="true">${ic}</span><span>${t}</span><span class="bd" hidden></span></button>`).join('')}</nav>
<div class="skPromo"><div class="fx">fx</div><b>Формулаларды жатта</b><p>Ойын арқылы формулаларды тез есте сақта</p><button id="skPlay">Ойнау</button></div>
<button class="skOut" id="skOut" hidden>Шығу</button></aside>
<div id="skMain"><div id="skTop"><div class="skTop1"><button id="skBurger" aria-label="Мәзір">☰</button><h1 id="skTitle">Басты бет</h1></div><span class="skPill" id="skPill" hidden></span></div></div>`;
const main=document.querySelector('main');
document.body.insertBefore(app,main);
const sm=$('skMain');sm.appendChild($('resumeBar'));sm.appendChild(main);
['home','res'].forEach(id=>{const s=document.createElement('section');s.id='sk_'+id;s.hidden=true;main.insertBefore(s,main.firstChild)});

function mark(p){CUR=p;$('skTitle').textContent=TITLE[p]||'';document.querySelectorAll('#skNav button').forEach(b=>b.classList.toggle('on',b.dataset.p===(p==='real'?'mock':p)));document.body.classList.remove('skOpen')}
function go(p){
 if(p==='home'||p==='res'){ORIG.forEach(id=>{const e=$(id);if(e)e.hidden=true});document.querySelectorAll('#tabs button').forEach(b=>b.classList.remove('on'));
  $('sk_home').hidden=p!=='home';$('sk_res').hidden=p!=='res';mark(p);p==='home'?drawHome():drawRes();window.scrollTo(0,0);return}
 const b=document.querySelector(`#tabs button[data-t="${p}"]`);if(b)b.click();window.scrollTo(0,0);
}
// бастапқы қойындыны басқанда (кодтың ішінен де) жаңа мәзір ілесіп отырады
document.querySelectorAll('#tabs button').forEach(b=>b.addEventListener('click',()=>{$('sk_home').hidden=true;$('sk_res').hidden=true;mark(b.dataset.t)}));
document.querySelectorAll('#skNav button').forEach(b=>b.onclick=()=>go(b.dataset.p));
$('skBurger').onclick=()=>document.body.classList.toggle('skOpen');
document.addEventListener('click',e=>{if(document.body.classList.contains('skOpen')&&!e.target.closest('#side')&&!e.target.closest('#skBurger'))document.body.classList.remove('skOpen')});
$('skPlay').onclick=()=>go('game');
$('skOut').onclick=()=>{const b=$('who2')&&$('who2').querySelector('button');if(b)b.click()};

/* ---------- деректер ---------- */
const pct=h=>h&&h.mx?Math.round(h.p/h.mx*100):0;
function openSets(){if(!window.fzReal)return 0;return fzReal.sets().filter(s=>fzReal.can(s.id)).length}
function dayKey(t){const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function tsOf(h){if(h.ts)return h.ts;const t=Date.parse(h.d);return isNaN(t)?0:t}
function weekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()}
function streak(ms){const days=new Set(ms.map(tsOf).filter(Boolean).map(dayKey));let n=0;const d=new Date();if(!days.has(dayKey(d)))d.setDate(d.getDate()-1);while(days.has(dayKey(d))){n++;d.setDate(d.getDate()-1)}return n}
function title(h){return h.gen?`Құрастырылған ${h.v}-нұсқа`:(h.v||'Сынақ')}
function when(h){const t=tsOf(h);if(!t)return esc(h.d||'');const d=new Date(t),z=n=>String(n).padStart(2,'0');return `${z(d.getDate())}.${z(d.getMonth()+1)}.${d.getFullYear()} ${z(d.getHours())}:${z(d.getMinutes())}`}
function first(n){return String(n||'').trim().split(/\s+/)[0]||''}

/* ---------- Басты бет ---------- */
function drawHome(){
 const ms=g('fz-mocks',[]),st=g('fz-stats',{}),ac=g('fz-acct',null);
 const hr=new Date().getHours(),hi=hr<5?'Қайырлы түн':hr<12?'Қайырлы таң':hr<18?'Қайырлы күн':'Қайырлы кеш';
 const nm=first(ac&&ac.name);const open=openSets();
 const ws=weekStart(),thisWeek=ms.filter(h=>tsOf(h)>=ws).length;
 const avg=ms.length?Math.round(ms.reduce((a,h)=>a+pct(h),0)/ms.length):null;
 const l5=ms.slice(-5),avg5=l5.length?Math.round(l5.reduce((a,h)=>a+pct(h),0)/l5.length):null;
 let best=null;ms.forEach(h=>{if(!best||pct(h)>pct(best))best=h});
 const sk=streak(ms);
 // апта
 const DN=['Дс','Сс','Ср','Бс','Жм','Сб','Жс'];const cnt=[0,0,0,0,0,0,0];ms.forEach(h=>{const t=tsOf(h);if(t>=ws&&t<ws+7*864e5)cnt[Math.floor((t-ws)/864e5)]++});
 const mx=Math.max(1,...cnt);const today=(new Date().getDay()+6)%7;
 // түрлері
 const real=ms.filter(h=>!h.gen),gen=ms.filter(h=>h.gen);
 const av=a=>a.length?Math.round(a.reduce((s,h)=>s+pct(h),0)/a.length):0;
 const parts=[['Нағыз ҰБТ нұсқа',real,'#2f6fb5'],['Құрастырылған сынақ',gen,'#d9902a']];
 let off=0;const C=2*Math.PI*52;
 const arcs=ms.length?parts.filter(p=>p[1].length).map(([,a,c])=>{const L=a.length/ms.length*C;const s=`<circle cx="70" cy="70" r="52" fill="none" stroke="${c}" stroke-width="20" stroke-dasharray="${L} ${C-L}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"/>`;off+=L;return s}).join(''):'';
 // әлсіз тақырыптар
 const T=window.fzTopics||[];
 const weak=Object.entries(st).filter(([,x])=>x&&x.n>=3).map(([t,x])=>({t:T[t]||('Тақырып '+t),a:Math.round(x.k/x.n*100),n:x.n})).sort((a,b)=>a.a-b.a).slice(0,5);
 const col=a=>a>=80?'#2c9a5a':a>=50?'#d9902a':'#d2502a';
 $('sk_home').innerHTML=`<div class="skHero"><h2>${hi}${nm?', '+esc(nm):''}!</h2>
<p>${open?`Сені ${open} ашық нұсқа күтіп тұр.`:'Бүгін жаттығудан бастайық.'}</p><button class="go" id="skGo">▶ ${open?'Тестті бастау':'Жаттығуды бастау'}</button>
<div class="skTiles" aria-hidden="true"><span style="left:0;top:8px;width:84px;height:84px;background:#8fd0c8;color:#1c4f5e;--r:-6deg">F</span><span style="left:118px;top:36px;width:110px;height:110px;background:#f4f6f9;color:#1c2d48;font-size:44px;--r:4deg">λ</span><span style="right:0;top:0;width:74px;height:74px;background:#a99be8;color:#fff;--r:5deg">Σ</span><span style="left:30px;top:128px;width:70px;height:70px;background:#eef1f5;color:#1c2d48;font-size:24px;--r:-4deg">v²</span><span style="right:6px;top:118px;width:68px;height:68px;background:#f0b43c;color:#fff;--r:6deg">∫</span><span style="left:226px;top:166px;width:44px;height:44px;border-radius:50%;background:#e7ebf1;color:#1c2d48;font-size:18px">%</span></div></div>
<div class="skStats">
<div class="skStat mint"><div class="si">📝</div><div class="sl">Тапсырылған тест</div><div class="sv">${ms.length}</div><div class="ss">+${thisWeek} осы аптада</div></div>
<div class="skStat"><div class="si">⏱</div><div class="sl">Орташа нәтиже</div><div class="sv">${avg==null?'—':avg+'%'}</div><div class="ss">${avg==null?'Әлі тест жоқ':(avg5-avg>=0?'+':'')+(avg5-avg)+'% соңғы 5 тестте'}</div></div>
<div class="skStat"><div class="si">🏆</div><div class="sl">Ең жақсы нәтиже</div><div class="sv">${best?pct(best)+'%':'—'}</div><div class="ss">${best?esc(title(best))+' · '+best.p+' балл':'Әлі тест жоқ'}</div></div>
<div class="skStat lav"><div class="si">🔥</div><div class="sl">Серия</div><div class="sv">${sk}</div><div class="ss">күн қатарынан</div></div></div>
<div class="skRow"><div class="card"><h3>Апталық белсенділік</h3><div class="mute" style="font-size:14px;margin-top:4px">Күн сайын тапсырылған тест саны</div>
<div class="skBars">${cnt.map((c,i)=>`<div>${c?`<b>${c}</b>`:''}<i class="${c?'':'z'}" style="height:${c?Math.max(10,c/mx*120):6}px"></i><small style="${i===today?'color:var(--ink);font-weight:700':''}">${DN[i]}</small></div>`).join('')}</div></div>
<div class="card"><h3>Тест түрлері</h3>${ms.length?`<div class="skDonut"><svg viewBox="0 0 140 140"><circle cx="70" cy="70" r="52" fill="none" stroke="#e6ebf2" stroke-width="20"/>${arcs}<text x="70" y="70" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="28" fill="#1d2b45">${ms.length}</text><text x="70" y="90" text-anchor="middle" font-size="13" fill="#6c7890">тест</text></svg>
<div class="skLeg">${parts.map(([n,a,c])=>`<div><i style="background:${c}"></i><span><b>${n}</b><small>${a.length} тест</small></span><b>${a.length?av(a)+'%':'—'}</b></div>`).join('')}<small class="mute">% = орташа нәтиже</small></div></div>`:'<p class="skEmpty">Тест тапсырсаң, осында көрінеді.</p>'}</div></div>
<div class="card skWeak"><h3 style="margin:0;font:800 21px Montserrat,sans-serif">Тақырыптар: ең әлсіздері</h3>${weak.length?weak.map(w=>`<div class="wr"><span>${esc(w.t)} <small class="mute">· ${w.n} есеп</small></span><div class="tr"><i style="width:${w.a}%;background:${col(w.a)}"></i></div><b style="text-align:right;color:${col(w.a)}">${w.a}%</b></div>`).join(''):'<p class="skEmpty">«Жаттығу» бөлімінде есеп шығарсаң, қай тақырып әлсіз екені осында көрінеді.</p>'}</div>`;
 $('skGo').onclick=()=>go(open?'mock':'prac');
}

/* ---------- Нәтижелерім ---------- */
function drawRes(){
 const ms=g('fz-mocks',[]).slice().reverse();
 const cls=p=>p>=80?'':p>=50?' mid':' low';
 $('sk_res').innerHTML=ms.length?`<div class="card skRes">${ms.map((h,i)=>`<div class="it"><span class="skIcon${h.gen?' g':''}">${h.gen?'Құр':'Физ'}</span><div><b>${esc(title(h))}</b><small>${when(h)}</small></div><div class="sc${cls(pct(h))}">${h.p}<span>/${h.mx}</span></div><button class="skPlay" data-i="${i}" aria-label="Қайта тапсыру">▶</button></div>`).join('')}</div>`
 :'<div class="card"><h2 style="margin-top:0">Әлі нәтиже жоқ</h2><p class="mute">«Сынақ ҰБТ» бөлімінде тест тапсырсаң, нәтижелерің осында жиналады.</p><button class="btn main" id="skToMock">▶ Тестті бастау</button></div>';
 $('sk_res').querySelectorAll('.skPlay').forEach(b=>b.onclick=()=>{const h=ms[+b.dataset.i];go('mock');if(!h.gen&&h.id&&window.fzReal&&fzReal.can(h.id))fzReal.load().then(()=>fzReal.start(h.id))});
 const t=$('skToMock');if(t)t.onclick=()=>go('mock');
}

/* ---------- сайдбарды жаңарту ---------- */
let last='';
function refresh(){
 const ac=g('fz-acct',null),ms=g('fz-mocks',[]),mist=g('fz-mist',[]),open=openSets();
 const nm=ac&&ac.name||'';
 $('skAv').textContent=nm?nm.trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase():'Φ';
 $('skHi').textContent=nm?`Сәлем, ${first(nm)}!`:'Сәлем!';
 $('skCls').textContent=ac?(ac.role==='admin'?'Мұғалім':(ac.cls||'')):'';
 const pill=$('skPill');pill.hidden=!nm;pill.textContent=nm+(ac&&ac.cls?' · '+ac.cls:'');
 const ob=document.querySelector('#tabs button[data-t=adm]');document.querySelector('#skNav button[data-p=adm]').hidden=!ob||ob.hidden;
 const bd=(p,n)=>{const e=document.querySelector(`#skNav button[data-p=${p}] .bd`);e.hidden=!n;e.textContent=n};
 bd('mock',open);bd('mist',mist.length);
 const wb=$('who2')&&$('who2').querySelector('button');$('skOut').hidden=!(wb&&wb.textContent==='Шығу');
 const key=JSON.stringify([ms.length,ms.length&&ms[ms.length-1].ts,Object.keys(g('fz-stats',{})).length,JSON.stringify(g('fz-stats',{})).length,nm,open]);
 if(key!==last){last=key;if(CUR==='home')drawHome();if(CUR==='res')drawRes()}
}
setInterval(refresh,1200);
if(window.fzReal)fzReal.load().then(refresh).catch(()=>{});
go('home');refresh();
})();
