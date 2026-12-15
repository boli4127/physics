/* physics50/50 — v6 «Ақ bento» дизайны: сол жақта қара мәзір, Басты бет, Нәтижелерім */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const g=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ORIG=['prac','mock','form','game','plan','real','mist','adm'];

/* ---------- иконкалар (бір стильдегі жіңішке сызықтар) ---------- */
const ICONS={
home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
pen:'<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M14.5 7.5l2 2"/>',
test:'<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
x:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5l5 5M14.5 9.5l-5 5"/>',
fx:'<path d="M15 4c-2.2 0-3.2 1.2-3.7 3.4L8.8 17c-.5 2.2-1.5 3-3.3 3M7.5 10H15M15 13l5 6M20 13l-5 6"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
graph:'<path d="M4 4v16h16"/><path d="M7 15l4-5 3 3 5-6"/>',
trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8.5 21h7M10 17h4"/>',
bars:'<path d="M6 20V11M12 20V5M18 20v-6"/>',
book:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 7h6"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
out:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/>',
arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
chev:'<path d="M9 6l6 6-6 6"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
play:'<path d="M8 5v14l11-7z"/>',
flame:'<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-3.6 3-5.6 3.6-9 2 1.3 3 3 3.2 4.6C13.5 9.4 14.3 8 14.6 6c2.4 2 3.9 5 3.9 8.2C18.5 18.2 16 21 12 21z"/><path d="M12 21c-1.7 0-2.8-1.1-2.8-2.7 0-1.7 1.4-2.6 2.8-4.3 1.4 1.7 2.8 2.6 2.8 4.3 0 1.6-1.1 2.7-2.8 2.7z"/>',
atom:'<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'
};
const spr=document.createElementNS('http://www.w3.org/2000/svg','svg');spr.setAttribute('width','0');spr.setAttribute('height','0');spr.style.position='absolute';spr.setAttribute('aria-hidden','true');
spr.innerHTML=Object.entries(ICONS).map(([k,v])=>`<symbol id="ski-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('');
document.body.insertBefore(spr,document.body.firstChild);
const I=n=>`<svg class="ski" aria-hidden="true"><use href="#ski-${n}"/></svg>`;

const NAV=[['home','home','Басты'],['prac','pen','Жаттығу'],['mock','test','ҰБТ'],['mist','x','Қателер'],['form','fx','Формула'],['game','target','Ойындар'],['graf','graph','Графиктер'],['olymp','trophy','Олимпиада'],['hard','flame','Күрделі'],['res','bars','Нәтиже'],['plan','book','Әдіс'],['adm','gear','Басқару']];
const TITLE={home:'Басты бет',prac:'Жаттығу',mock:'Сынақ ҰБТ',real:'Сынақ ҰБТ',mist:'Қателерім',form:'Формулалар',game:'Формула ойындары',graf:'Графиктер',olymp:'Олимпиада',hard:'Күрделі олимпиада есептері',res:'Нәтижелерім',plan:'Әдіс және нәтиже',adm:'Басқару'};
const DAYS=['Жексенбі','Дүйсенбі','Сейсенбі','Сәрсенбі','Бейсенбі','Жұма','Сенбі'];
const MON=['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'];
let CUR='home';

/* ---------- каркас ---------- */
document.body.classList.add('sk');
const fr=document.createElement('div');fr.id='skFrame';
fr.innerHTML=`<aside id="side" aria-label="Мәзір">
<div class="skLogo" title="physics 50/50">${I('atom')}</div>
<div id="skNav" role="navigation">${NAV.map(([id,ic,t])=>`<button data-p="${id}"${id==='adm'?' hidden':''} title="${TITLE[id]}"><span class="skIb">${I(ic)}</span><span class="skLb">${t}</span><span class="bd" hidden></span></button>`).join('')}</div>
<div class="skSp"></div>
<button id="skOut" hidden title="Шығу"><span class="skIb">${I('out')}</span><span class="skLb">Шығу</span></button>
</aside>
<div id="skMain"><div id="skTop"><div class="skTt"><h1 id="skTitle">Басты бет</h1><div id="skDate"></div></div><div class="skGrow"></div>
<div class="skBrand"><b>physics</b><span>50/50</span></div>
<div class="skUser"><span class="skAv" id="skAv">Φ</span><span class="skWho"><b id="skHi">Сәлем!</b><small id="skCls"></small></span></div></div></div>`;
const main=document.querySelector('main');
document.body.insertBefore(fr,main);
const sm=$('skMain');sm.appendChild($('resumeBar'));sm.appendChild(main);
const CUST=['home','res','graf','olymp','hard'];
CUST.slice().reverse().forEach(id=>{const s=document.createElement('section');s.id='sk_'+id;s.hidden=true;main.insertBefore(s,main.firstChild)});
(function(){const d=new Date();$('skDate').textContent=`${DAYS[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]}`})();

function mark(p){CUR=p;$('skTitle').textContent=TITLE[p]||'';document.body.dataset.page=p;
 document.querySelectorAll('#skNav button').forEach(b=>b.classList.toggle('on',b.dataset.p===(p==='real'?'mock':p)));
 const nv=$('skNav'),on=nv.querySelector('button.on');if(on&&nv.scrollWidth>nv.clientWidth+4)nv.scrollTo({left:on.offsetLeft-nv.clientWidth/2+on.offsetWidth/2,behavior:'smooth'})}
function go(p){
 if(CUST.includes(p)){ORIG.forEach(id=>{const e=$(id);if(e)e.hidden=true});document.querySelectorAll('#tabs button').forEach(b=>b.classList.remove('on'));
  CUST.forEach(c=>$('sk_'+c).hidden=c!==p);mark(p);
  if(p==='home')drawHome();else if(p==='res')drawRes();else if(p==='graf'&&window.fzGraf)fzGraf.draw($('sk_graf'));else if(p==='olymp'&&window.fzOlymp)fzOlymp.draw($('sk_olymp'));else if(p==='hard'&&window.fzHard)fzHard.draw($('sk_hard'));
  window.scrollTo(0,0);return}
 const b=document.querySelector(`#tabs button[data-t="${p}"]`);if(b)b.click();window.scrollTo(0,0);
}
document.querySelectorAll('#tabs button').forEach(b=>b.addEventListener('click',()=>{CUST.forEach(c=>$('sk_'+c).hidden=true);mark(b.dataset.t)}));
document.querySelectorAll('#skNav button').forEach(b=>b.onclick=()=>go(b.dataset.p));
$('skOut').onclick=()=>{const b=$('who2')&&$('who2').querySelector('button');if(b)b.click()};

/* ---------- деректер ---------- */
const pct=h=>h&&h.mx?Math.round(h.p/h.mx*100):0;
function openSets(){if(!window.fzReal)return 0;try{return fzReal.sets().filter(s=>fzReal.can(s.id)).length}catch(e){return 0}}
function dayKey(t){const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function tsOf(h){if(h.ts)return h.ts;const t=Date.parse(h.d);return isNaN(t)?0:t}
function weekStart(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()}
function title(h){return h.gen?`Құрастырылған ${h.v}-нұсқа`:(h.v||'Сынақ')}
function when(h){const t=tsOf(h);if(!t)return esc(h.d||'');const d=new Date(t),z=n=>String(n).padStart(2,'0');return `${z(d.getDate())}.${z(d.getMonth()+1)}.${d.getFullYear()} ${z(d.getHours())}:${z(d.getMinutes())}`}
function first(n){return String(n||'').trim().split(/\s+/)[0]||''}
function solved(){const st=g('fz-stats',{});let n=0,k=0;for(const t in st){n+=(st[t]&&st[t].n)||0;k+=(st[t]&&st[t].k)||0}const a=g('fz-graf-st',{})||{},b=g('fz-ol-st',{})||{};return{n:n+(a.n||0)+(b.n||0),k:k+(a.k||0)+(b.k||0)}}
/* күнделікті санағыш: шешілген есептің жалпы саны өскенде, айырмасы бүгінгі күнге жазылады */
function track(){const D=g('sk-days',{});const ac=g('fz-acct',null);if(!ac||!ac.login)return D;
 const T=solved().n,d=dayKey(Date.now()),now=Date.now();let b=g('sk-base',null);
 // жаңа аккаунт немесе серверден деректер жүктеліп жатқан алғашқы секундтар — санамаймыз, тек негізді жаңартамыз
 if(!b||b.u!==ac.login||T<b.t){b={t:T,u:ac.login,c:now};sv('sk-base',b);return D}
 if(now-b.c<15000){if(T!==b.t){b.t=T;sv('sk-base',b)}return D}
 const diff=T-b.t;
 if(diff>0){if(diff<=40)D[d]=(D[d]||0)+diff;b.t=T;
  const lim=Date.now()-70*864e5;for(const k in D){const p=k.split('-');if(new Date(+p[0],p[1]-1,+p[2]).getTime()<lim)delete D[k]}
  sv('sk-days',D)}
 sv('sk-base',b);return D}
function streak(ms,D){const days=new Set(ms.map(tsOf).filter(Boolean).map(dayKey));for(const k in D)if(D[k]>0)days.add(k);let n=0;const d=new Date();if(!days.has(dayKey(d)))d.setDate(d.getDate()-1);while(days.has(dayKey(d))){n++;d.setDate(d.getDate()-1)}return n}

/* ---------- күн есебі: күн сайын бір графикті есеп (күнге байланған кездейсоқтық) ---------- */
let DQ=null;
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function dayProblem(){const d=dayKey(Date.now());if(DQ&&DQ.d===d)return DQ.it;if(!window.fzGraf||!fzGraf.gen)return null;
 let h=7;for(const c of d)h=Math.imul(h^c.charCodeAt(0),16777619);
 const M=Math.random;Math.random=rng(h);let it=null;
 try{for(let i=0;i<40;i++){const x=fzGraf.gen();if(x&&x.g&&!x.gopts&&x.opts&&x.opts.length===4&&x.opts.every(o=>String(o).length<=18)){it=x;break}}}catch(e){it=null}finally{Math.random=M}
 DQ={d,it};return it}

/* ---------- Басты бет ---------- */
function drawHome(){
 const ms=g('fz-mocks',[]),ac=g('fz-acct',null),mist=g('fz-mist',[]),D=track(),S=solved();
 const nm=first(ac&&ac.name);const open=openSets();
 const ws=weekStart(),thisWeek=ms.filter(h=>tsOf(h)>=ws).length;
 const avg=ms.length?Math.round(ms.reduce((a,h)=>a+pct(h),0)/ms.length):null;
 const l5=ms.slice(-5),avg5=l5.length?Math.round(l5.reduce((a,h)=>a+pct(h),0)/l5.length):null;
 let best=null;ms.forEach(h=>{if(!best||pct(h)>pct(best))best=h});
 const sk=streak(ms,D);const today=dayKey(Date.now());
 const tdN=D[today]||0,tdT=ms.filter(h=>dayKey(tsOf(h))===today).length;
 const dq=g('sk-dq',{})||{};const dqDone=dq.d===today;
 const hr=new Date().getHours(),hi=hr<5?'Қайырлы түн':hr<12?'Қайырлы таң':hr<18?'Қайырлы күн':'Қайырлы кеш';
 const gauge=best?pct(best):0,RC=2*Math.PI*84;
 const DN=['Дс','Сс','Ср','Бс','Жм','Сн','Жс'];const wk=[];for(let i=0;i<7;i++)wk.push(D[dayKey(ws+i*864e5+432e5)]||0);
 const wSum=wk.reduce((a,b)=>a+b,0),mx=Math.max(1,...wk),tIx=(new Date().getDay()+6)%7;
 let pk=-1;wk.forEach((v,i)=>{if(v&&(pk<0||v>=wk[pk]))pk=i});
 const GOAL=10,gN=Math.min(tdN,GOAL);
 const todo=[[tdN>=GOAL,`${GOAL} есеп шығару`,`${gN}/${GOAL}`,'prac'],[tdT>0,'1 сынақ тест тапсыру',`${Math.min(tdT,1)}/1`,'mock'],[mist.length===0,mist.length?'Қателерді қайталау':'Қателер жоқ',mist.length?String(mist.length):'0','mist'],[dqDone,'Күн есебін шығару',dqDone?'1/1':'0/1','dq']];
 const sp=ms.slice(-8).map(pct);let spark='';if(sp.length>1){const lo=Math.min(...sp),r=Math.max(1,Math.max(...sp)-lo);spark=`<svg class="skSpark" viewBox="0 0 64 24"><path d="${sp.map((v,i)=>(i?'L':'M')+(1+i*62/(sp.length-1)).toFixed(1)+' '+(21-(v-lo)/r*18).toFixed(1)).join(' ')}" fill="none" stroke="#0c0c10" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
 const dlt=avg!=null&&l5.length?avg5-avg:null;
 const acc=S.n?Math.round(S.k/S.n*100):null;
 const st=g('fz-stats',{});let pn=0,pk2=0;for(const t in st){pn+=(st[t]&&st[t].n)||0;pk2+=(st[t]&&st[t].k)||0}
 const gs=g('fz-graf-st',{})||{},os=g('fz-ol-st',{})||{};
 const cnt=(o,k)=>{try{return o&&o[k]?o[k]():0}catch(e){return 0}};
 const cont=[['prac','pen','#efeaff','Жаттығу','Тақырып бойынша есептер',pn,pk2],['graf','graph','#e3f0ff','Графиктер',`${cnt(window.fzGraf,'count')||80} түрлі график`,gs.n||0,gs.k||0],['olymp','trophy','#dff6ec','Олимпиада','Әдістер мен есептер',os.n||0,os.k||0],['game','target','#ffefdf','Формула ойындары','Формуланы ойнап жатта',null,null]];
 const it=dayProblem();const L='ABCD';
 const dqHTML=it?`<div class="skGw">${fzGraf.plot(it.g)}</div><p class="skQ">${esc(it.q)}</p>
<div class="skAns">${it.opts.map((o,i)=>{let c='';if(dqDone){if(i===it.ai)c='ok';else if(i===dq.sel)c='bad'}return `<button data-a="${i}" class="${c}"${dqDone?' disabled':''}><small>${L[i]}</small>${esc(o)}</button>`}).join('')}</div>
${dqDone?`<div class="skDqV ${dq.sel===it.ai?'ok':'bad'}"><span>${dq.sel===it.ai?'Дұрыс! Ертең жаңа есеп.':'Қате. Дұрыс жауап: '+L[it.ai]}</span><button data-go="graf">Әдісін оқу${I('chev')}</button></div>`:''}`:'<p class="skEmpty">Есеп жүктелмеді.</p>';

 $('sk_home').innerHTML=`<div class="skBento">
<section class="skC skHero"><div class="skHtx">
 <span class="skKick"><i></i>${open?`${open} ҰБТ нұсқасы ашық`:hi}</span>
 <h2>${nm?esc(nm)+', сәлем!':'Сәлем!'}<br><em>50/50</em>-ге бір қадам жақында</h2>
 <p>${dlt>0?`Соңғы тесттерде нәтижең ${dlt}%-ға өсті. Келесі нұсқаны тапсырып, рекордыңды жаңарт.`:open?'Нұсқаны таңда да, нағыз ҰБТ форматында өзіңді сына. Әр есептің толық шешу жолы бар.':'Бүгін жаттығудан бастайық: әр есептің толық шешу жолы мен әдісі бар.'}</p>
 <div class="skAct"><button class="skBtn" id="skGo">${open?'Тестті бастау':'Жаттығуды бастау'}<span class="skAr">${I('arrow')}</span></button><button class="skBtn l" data-go="game">Формула ойыны</button>
 <span class="skMeta"><span><b>${S.n}</b> есеп</span><span><b>${ms.length}</b> тест</span></span></div></div>
 <div class="skRing"><div class="skGlass"></div><svg viewBox="0 0 200 200"><defs><linearGradient id="skRg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14b88a"/><stop offset=".5" stop-color="#6b5bff"/><stop offset="1" stop-color="#0c0c10"/></linearGradient></defs><circle cx="100" cy="100" r="84" fill="none" stroke="rgba(12,12,16,.07)" stroke-width="12"/>${best?`<circle cx="100" cy="100" r="84" fill="none" stroke="url(#skRg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${Math.max(1,gauge/100*RC).toFixed(1)} ${RC.toFixed(1)}" transform="rotate(-90 100 100)"/>`:''}</svg>
 <div class="skRc">${best?`<b>${best.p}<small>/${best.mx}</small></b>`:'<b>—</b>'}<span>ең жақсы нәтиже</span></div>
 <div class="skBest">${I('star')}${best?`${gauge}%`:'Алғашқы тестті тапсыр'}</div></div>
</section>

<section class="skC skGoal"><div class="skH3">Бүгінгі мақсат<span class="skChip dk" style="--d:#ffb547">${sk?sk+' күн қатарынан':'Серияны баста'}</span></div>
 <div class="skSub">Күніне ${GOAL} есеп — тұрақтылық маңызды</div>
 <div class="skBig"><b>${gN}</b><span>/ ${GOAL} есеп</span><em>${tdN>=GOAL?'Орындалды!':`${GOAL-gN} қалды`}</em></div>
 <div class="skSeg">${Array.from({length:GOAL},(_,i)=>`<i class="${i<gN?'f':''}"></i>`).join('')}</div>
 <div class="skTodo">${todo.map(([ok,t,v,p])=>`<button data-${p==='dq'?'dq':'go'}="${p}" class="${ok?'dn':''}"><span class="skCb">${ok?I('check'):''}</span><span class="skTt2">${t}</span><small>${v}</small></button>`).join('')}</div>
 <button class="skBtn w" data-go="prac">Жалғастыру<span class="skAr">${I('arrow')}</span></button>
</section>

<div class="skStats">
 <section class="skC k1"><div class="skLb2"><span class="skIc">${I('target')}</span>Орташа нәтиже</div><div class="skV">${avg==null?'—':avg+'<small>%</small>'}</div><div class="skFt">${dlt==null?'<span>әлі тест жоқ</span>':`<span class="${dlt>=0?'skUp':'skDn'}">${dlt>=0?'↑':'↓'} ${Math.abs(dlt)}%</span>`}${spark}</div></section>
 <section class="skC"><div class="skLb2"><span class="skIc">${I('test')}</span>Тест саны</div><div class="skV">${ms.length}</div><div class="skFt"><span>осы аптада <b>${thisWeek}</b></span></div></section>
 <section class="skC"><div class="skLb2"><span class="skIc">${I('check')}</span>Шешілген есеп</div><div class="skV">${S.n}</div><div class="skFt"><span>${acc==null?'әлі есеп жоқ':'дәлдік'}</span>${acc==null?'':`<span class="${acc>=70?'skUp':acc>=50?'':'skDn'}">${acc}%</span>`}</div></section>
 <section class="skC"><div class="skLb2"><span class="skIc">${I('x')}</span>Қателерім</div><div class="skV">${mist.length}</div><div class="skFt">${mist.length?`<button class="skLink" data-go="mist">Қайталау керек →</button>`:'<span>бәрі түзетілген</span>'}</div></section>
</div>

<section class="skC skCont"><div class="skH3">Жалғастыру<button class="skMore" data-go="plan">Әдіс және нәтиже${I('chev')}</button></div>
 <div class="skRows">${cont.map(([p,ic,bg,t,d,n,k])=>{const a=n?Math.round(k/n*100):0;return `<button class="skRow2" data-go="${p}"><span class="skTile" style="background:${bg}">${I(ic)}</span><span class="skNm"><b>${t}</b><span>${d}</span></span>${n==null?'<span class="skChip ghost" style="--d:#ff9f43">Ойын</span>':n?`<span class="skPb"><span class="skTr"><i style="width:${a}%"></i></span><small>${k}/${n} дұрыс</small></span>`:'<span class="skChip ghost" style="--d:#5b6bff">Жаңа</span>'}<span class="skGo">${I('arrow')}</span></button>`}).join('')}</div>
</section>

<section class="skC skActv"><div class="skH3">Белсенділік<span class="skMore">осы апта</span></div>
 <div class="skTot"><b>${wSum}</b><span>${wSum?'есеп шығарылды':'есеп — бүгін бастайық'}</span></div>
 <div class="skBars2">${wk.map((v,i)=>`<div class="${i===tIx?'td':''}"><i class="${i>tIx?'fu':v?'':'z'}${i===pk?' on':''}" style="height:${i>tIx?26:v?Math.max(12,Math.round(v/mx*84)):7}%">${i===pk?`<span class="skTip">${v} есеп</span>`:''}</i><span>${DN[i]}</span></div>`).join('')}</div>
</section>

<section class="skC skDq"><div class="skH3">Күн есебі<span class="skChip" style="--d:#5b6bff">График</span></div>${dqHTML}</section>
</div>`;
 const H=$('sk_home');
 H.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
 H.querySelectorAll('[data-dq]').forEach(b=>b.onclick=()=>{const e=H.querySelector('.skDq');if(e)e.scrollIntoView({behavior:'smooth',block:'center'})});
 $('skGo').onclick=()=>go(open?'mock':'prac');
 H.querySelectorAll('.skAns button').forEach(b=>b.onclick=()=>{if((g('sk-dq',{})||{}).d===dayKey(Date.now()))return;sv('sk-dq',{d:dayKey(Date.now()),sel:+b.dataset.a});drawHome()});
}

/* ---------- Нәтижелерім ---------- */
function drawRes(){
 const ms=g('fz-mocks',[]).slice().reverse();
 const cls=p=>p>=80?'':p>=50?' mid':' low';
 $('sk_res').innerHTML=ms.length?`<section class="skC skRes"><div class="skH3">Барлық тест<span class="skMore">${ms.length} нәтиже</span></div>${ms.map((h,i)=>`<div class="skIt"><span class="skTile" style="background:${h.gen?'#efeaff':'#e3f0ff'}">${I(h.gen?'pen':'test')}</span><span class="skNm"><b>${esc(title(h))}</b><span>${when(h)}</span></span><span class="skPb"><span class="skTr"><i style="width:${pct(h)}%"></i></span><small>${pct(h)}%</small></span><span class="skSc${cls(pct(h))}">${h.p}<span>/${h.mx}</span></span><button class="skGo" data-i="${i}" aria-label="Қайта тапсыру">${I('play')}</button></div>`).join('')}</section>`
 :`<section class="skC skHero skEmptyH"><div class="skHtx"><span class="skKick"><i></i>Нәтижелер</span><h2>Әлі нәтиже жоқ</h2><p>«Сынақ ҰБТ» бөлімінде тест тапсырсаң, нәтижелерің осында жиналады.</p><div class="skAct"><button class="skBtn" id="skToMock">Тестті бастау<span class="skAr">${I('arrow')}</span></button></div></div></section>`;
 $('sk_res').querySelectorAll('.skGo[data-i]').forEach(b=>b.onclick=()=>{const h=ms[+b.dataset.i];go('mock');if(!h.gen&&h.id&&window.fzReal&&fzReal.can(h.id))fzReal.load().then(()=>fzReal.start(h.id))});
 const t=$('skToMock');if(t)t.onclick=()=>go('mock');
}

/* ---------- жаңарту ---------- */
let last='';
function refresh(){
 const ac=g('fz-acct',null),ms=g('fz-mocks',[]),mist=g('fz-mist',[]),open=openSets();
 const nm=ac&&ac.name||'';
 $('skAv').textContent=nm?nm.trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase():'Φ';
 $('skHi').textContent=nm||'Сәлем!';
 $('skCls').textContent=ac?(ac.role==='admin'?'Мұғалім':(ac.cls?ac.cls+' сынып':'')):'';
 const ob=document.querySelector('#tabs button[data-t=adm]');document.querySelector('#skNav button[data-p=adm]').hidden=!ob||ob.hidden;
 const bd=(p,n)=>{const e=document.querySelector(`#skNav button[data-p=${p}] .bd`);e.hidden=!n;e.textContent=n};
 bd('mock',open);bd('mist',mist.length);
 const wb=$('who2')&&$('who2').querySelector('button');$('skOut').hidden=!(wb&&wb.textContent==='Шығу');
 const S=solved();track();
 const key=JSON.stringify([ms.length,ms.length&&ms[ms.length-1].ts,S.n,mist.length,nm,open,(g('sk-dq',{})||{}).d]);
 if(key!==last){last=key;if(CUR==='home')drawHome();if(CUR==='res')drawRes()}
}
setInterval(refresh,1500);
if(window.fzReal)fzReal.load().then(refresh).catch(()=>{});
go('home');refresh();
})();
