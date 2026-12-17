/* Кіру анимациясы, тақырып статистикасы, аккаунттармен синхрондау, әкімші панелі, рұқсаттар */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const g=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const KEYS=['fz-stats','fz-mocks','fz-mist','fz-real-best','fz-real-run','fz-gen-run','fz-acct'];

const COL=['#2f5bff','#ff5c39','#ffc83d','#18c29c','#0b0b12'];

/* ---------------- КІРУ АНИМАЦИЯСЫ ---------------- */
(function intro(){
 const box=$('intro');if(!box)return;
 const stage=box.querySelector('.stage'),num=$('iNum'),arc=$('iArc');
 const title=$('iTitle'),sub=$('iSub');
 title.innerHTML=[...title.textContent].map(c=>c===' '?' ':`<span>${esc(c)}</span>`).join('');
 let closed=false;
 function close(){if(closed)return;closed=true;box.classList.add('out');setTimeout(()=>box.remove(),500)}
 box.onclick=close;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){num.textContent='50';arc.style.strokeDashoffset=0;title.querySelectorAll('span').forEach(s=>{s.style.opacity=1;s.style.transform='none'});sub.style.opacity=1;setTimeout(close,900);return}
 const W=stage.clientWidth,R=W/2*0.88,FAR=Math.max(innerWidth,innerHeight)*0.75;
 // формулалар ұшып өтеді
 ['F = ma','E = mc²','v = s/t','p = mv','U = IR','λ = v/ν','pV = νRT','Q = cmΔt'].forEach((f,i)=>{
  const c=document.createElement('div');c.className='chip';c.textContent=f;stage.appendChild(c);
  const a=Math.random()*Math.PI*2,a2=a+Math.PI+(Math.random()-.5);
  c.animate([{transform:`translate(-50%,-50%) translate(${Math.cos(a)*FAR}px,${Math.sin(a)*FAR}px) rotate(${(Math.random()-.5)*60}deg)`,opacity:0},
   {opacity:1,offset:.25},{opacity:1,offset:.7},
   {transform:`translate(-50%,-50%) translate(${Math.cos(a2)*FAR}px,${Math.sin(a2)*FAR}px) rotate(${(Math.random()-.5)*60}deg)`,opacity:0}],
   {duration:2600,delay:i*120,easing:'cubic-bezier(.3,.7,.4,1)',fill:'both'});
 });
 // 50 бөлшек сақинаға келіп қонады
 let n=0;
 for(let i=0;i<50;i++){
  const p=document.createElement('div');p.className='p';p.style.background=COL[i%4];stage.appendChild(p);
  const t=-Math.PI/2+i/50*Math.PI*2,tx=Math.cos(t)*R,ty=Math.sin(t)*R;
  const a=Math.random()*Math.PI*2,sx=Math.cos(a)*FAR,sy=Math.sin(a)*FAR;
  const mx=(sx+tx)/2+(Math.random()-.5)*220,my=(sy+ty)/2+(Math.random()-.5)*220;
  const an=p.animate([{transform:`translate(${sx}px,${sy}px) scale(.3)`,opacity:0},{transform:`translate(${mx}px,${my}px) scale(1.4)`,opacity:1,offset:.55},{transform:`translate(${tx}px,${ty}px) scale(1)`,opacity:1}],
   {duration:900,delay:200+i*30,easing:'cubic-bezier(.25,.8,.3,1)',fill:'both'});
  an.onfinish=()=>{n++;num.textContent=n;arc.style.strokeDashoffset=552.9*(1-n/50);
   p.animate([{transform:`translate(${tx}px,${ty}px) scale(1.8)`},{transform:`translate(${tx}px,${ty}px) scale(1)`}],{duration:260,fill:'forwards'});
   if(n===50)finale()};
 }
 function finale(){
  num.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:520,easing:'cubic-bezier(.3,1.6,.5,1)'});
  stage.querySelectorAll('.p').forEach((p,i)=>{const t=-Math.PI/2+i/50*Math.PI*2;
   p.animate([{transform:`translate(${Math.cos(t)*R}px,${Math.sin(t)*R}px)`},{transform:`translate(${Math.cos(t)*R*1.12}px,${Math.sin(t)*R*1.12}px)`},{transform:`translate(${Math.cos(t)*R}px,${Math.sin(t)*R}px)`}],{duration:600,delay:i*6,easing:'ease-out'})});
  title.querySelectorAll('span').forEach((s,i)=>s.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:420,delay:120+i*45,easing:'cubic-bezier(.2,.9,.3,1.3)',fill:'forwards'}));
  sub.animate([{opacity:0},{opacity:1}],{duration:400,delay:700,fill:'forwards'});
  setTimeout(close,2000);
 }
 setTimeout(close,6500);
})();

/* ---------------- ТАҚЫРЫП СТАТИСТИКАСЫ ---------------- */
function scaled(h){return h&&h.mx?Math.round(h.p/h.mx*50):0}
function headStats(){
 const hist=g('fz-mocks',[]),mist=g('fz-mist',[]),st=g('fz-stats',{});
 let best=null;hist.forEach(h=>{if(h.mx){const v=scaled(h);if(best===null||v>best)best=v}});
 let n=0,k=0;Object.values(st).forEach(x=>{n+=x.n||0;k+=x.k||0});
 $('hTests').textContent=hist.length;$('hMist').textContent=mist.length;
 $('hAcc').textContent=n?Math.round(k/n*100)+'%':'—';
 const last=hist[hist.length-1];$('hLast').textContent=last?scaled(last)+'/50':'—';
 $('hBest').textContent=best===null?'—':best;
 $('hArc').style.strokeDashoffset=339.3*(1-(best||0)/50);
 const b=document.querySelector('#tabs button[data-t=mist]');if(b)b.innerHTML='Қателерім'+(mist.length?'<span class="dot">'+mist.length+'</span>':'');
 resumeBar();
}
function resumeBar(){
 const el=$('resumeBar');const rr=g('fz-real-run',null),gr=g('fz-gen-run',null);
 const inExam=!$('real').hidden||(!$('mock').hidden&&document.querySelector('#mock .nav40'));
 let h='';
 if(rr&&window.fzReal&&fzReal.setById(rr.id)){const s=fzReal.setById(rr.id);const d=s.items.filter((x,i)=>fzReal.done(x,rr.resp[i])).length;
  h=`<div><span><b>Аяқталмаған сынақ:</b> ${esc(s.title)} · ${d}/${s.items.length} жауап берілген</span><button class="btn main" id="rbGo">Жалғастыру</button></div>`}
 else if(gr){const d=(gr.resp||[]).filter(r=>r.sel&&r.sel.some(v=>v>=0)).length;h=`<div><span><b>Аяқталмаған құрастырылған сынақ:</b> ${esc(gr.v)}-нұсқа · ${d}/40 жауап</span><button class="btn main" id="rbGen">Жалғастыру</button></div>`}
 el.hidden=!h||!!inExam;el.innerHTML=h;
 const a=$('rbGo');if(a)a.onclick=()=>fzReal.resume();
 const b=$('rbGen');if(b)b.onclick=()=>{document.querySelector('#tabs button[data-t=mock]').click();fzGen.resume()};
}
headStats();setTimeout(()=>{if(window.fzReal)fzReal.load().then(headStats)},50);
document.addEventListener('click',()=>setTimeout(headStats,80),true);
$('hArc').style.transition='stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1) .4s';

/* ---------------- SUPABASE: АККАУНТ ЖӘНЕ СИНХРОНДАУ ---------------- */
const CFG=window.FZ_CFG||{};
async function rpc(fn,args){
 const h={'Content-Type':'application/json',apikey:CFG.key};if(/^eyJ/.test(CFG.key||''))h.Authorization='Bearer '+CFG.key;
 const r=await fetch(String(CFG.url).replace(/\/+$/,'')+'/rest/v1/rpc/'+fn,{method:'POST',headers:h,body:JSON.stringify(args||{})});
 const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch(e){}
 if(!r.ok){const m=(j&&j.message)||('HTTP '+r.status);const e=new Error(m);e.code=m;throw e}
 return j;
}
let SYNCED=false,UID=null,ADMIN=false,SESS=null,lastSent='',writing=false,ACCESS=null,ACC=[],STU=[],SEC={},timersOn=false;
function snap(){const o={};KEYS.forEach(k=>o[k]=g(k,null));return o}
function applyRemote(d){KEYS.forEach(k=>{try{if(d[k]==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(d[k]))}catch(e){}})}
async function push(force){
 if(!SESS||writing)return;
 const o=snap();const s=JSON.stringify(o);if(s===lastSent&&!force)return;
 writing=true;
 try{o.upd=Date.now();await rpc('fz_me_save',{t:SESS.token,d:o});lastSent=s}
 catch(e){if(e.code==='auth'){writing=false;return expired()}}
 writing=false;
}
function note(t){const w=$('who2');if(!w)return;let n=$('fzNote');if(!n){n=document.createElement('small');n.id='fzNote';n.style.cssText='margin-right:8px;color:var(--mute)';w.prepend(n)}n.textContent=t}
window.fzAccess=id=>{if(ADMIN||!ACCESS)return true;const r=ACCESS[id];if(!r||r.mode==='all'||!r.mode)return true;if(r.mode==='none')return false;const ids=r.ids||[];if(UID&&ids.includes('a:'+UID))return true;const ac=g('fz-acct',null);return !!(ac&&ac.cls&&ids.includes('c:'+ac.cls))};
function expired(){SESS=null;ADMIN=false;try{localStorage.removeItem('fz-sess')}catch(e){}refreshAuth()}
function remount(){headStats();if(!$('mist').hidden&&window.fzReal)fzReal.mist();if(!$('mock').hidden&&$('realBox')&&window.fzReal)fzReal.mount($('realBox'))}
async function initAccount(){
 document.querySelector('#tabs button[data-t=adm]').addEventListener('click',drawAdm);
 if(!CFG.url||!CFG.key||/PASTE/.test(CFG.key)){document.body.insertAdjacentHTML('beforeend','<div id="gate"><form><h2>Сайт әлі бапталмаған</h2><p class="mute">config.js файлына Supabase кілтін қойыңыз.</p></form></div>');return}
 SESS=g('fz-sess',null);
 if(!SESS){refreshAuth();return}
 await afterLogin();
}
async function afterLogin(){
 let d=null,off=false;
 try{d=await rpc('fz_me_get',{t:SESS.token})}catch(e){if(e.code==='auth')return expired();off=true}
 UID=SESS.login;ADMIN=SESS.role==='admin';
 const owner=g('fz-uid',null);
 if(owner!==UID)KEYS.forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
 if(d&&Object.keys(d).length){
  if(owner===UID){const lm=(g('fz-mocks',[])||[]).length,rm=(d['fz-mocks']||[]).length;if(rm>lm||!localStorage.getItem('fz-stats'))applyRemote(d)}
  else applyRemote(d);
 }
 localStorage.setItem('fz-uid',JSON.stringify(UID));
 localStorage.setItem('fz-acct',JSON.stringify({login:SESS.login,name:SESS.name,cls:SESS.cls||'',role:SESS.role}));
 try{const c=await rpc('fz_config_get',{t:SESS.token});ACCESS=(c&&c.sets)||{};NOTICE=(c&&c.notice)||null}catch(e){ACCESS=ACCESS||{}}
 showNotice();
 refreshAuth();remount();
 if(off)note('Интернет жоқ: нәтижелер кейін сақталады.');
 await push(true);SYNCED=true;
 if(!timersOn){timersOn=true;
  setInterval(()=>push(false),5000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')push(false)});
  addEventListener('pagehide',()=>push(false));
  setInterval(()=>{if(ADMIN&&!$('adm').hidden&&(admView==='stu'||admView==='ov'||admView==='res'))loadAdm()},30000);
 }
}
setTimeout(initAccount,0);

/* ---------------- ӘКІМШІ ПАНЕЛІ ---------------- */
let sel=null,admView='ov',admErr='',NOTICE=null,admQ='',admCls='',stuSort='upd';
function showNotice(){let b=$('notice');const n=NOTICE;const seen=g('fz-notice-seen',0);
 if(!n||!n.text||(!ADMIN&&seen===n.ts)){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='notice';const top=$('skTop');if(top)top.insertAdjacentElement('afterend',b);else{const t=document.querySelector('.tabbar')||$('tabs');t.parentNode.insertBefore(b,t)}}
 b.innerHTML=`<div><b>Хабарландыру</b><span></span></div><button class="btn" aria-label="Жабу">✕</button>`;b.querySelector('span').textContent=n.text;
 b.querySelector('button').onclick=()=>{try{localStorage.setItem('fz-notice-seen',JSON.stringify(n.ts))}catch(e){}b.remove()}}
const stuName=(r,ps)=>{const ac=r.d['fz-acct'];const p=(ps||{})[r.id]||{};return (ac&&ac.name)||p.name||r.d.nick||'Аты белгісіз'};
const stuCls=r=>{const ac=r.d['fz-acct'];const a=ac&&ACC.find(x=>x.login===ac.login);return a&&a.cls||''};
const classes=()=>[...new Set(ACC.map(a=>a.cls).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'kk'));
function filt(rows,nameOf,clsOf){const q=admQ.trim().toLowerCase();return rows.filter(r=>(!admCls||clsOf(r)===admCls)&&(!q||nameOf(r).toLowerCase().includes(q)))}
function filterBar(){const cl=classes();return `<div class="row" style="margin:10px 0 4px"><input id="admQ" type="search" placeholder="Аты бойынша іздеу" value="${esc(admQ)}" style="flex:1 1 200px" aria-label="Іздеу">${cl.length?`<div class="chips"><button class="chip ${!admCls?'on':''}" data-cls="">Барлық сынып</button>${cl.map(c=>`<button class="chip ${admCls===c?'on':''}" data-cls="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:''}</div>`}
function bindFilter(box,redraw){const q=box.querySelector('#admQ');if(q)q.oninput=()=>{admQ=q.value;clearTimeout(q._t);q._t=setTimeout(()=>{redraw();const n=$('admQ');if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length)}},250)};
 box.querySelectorAll('[data-cls]').forEach(b=>b.onclick=()=>{admCls=b.dataset.cls;redraw()})}
function realBest(d){return d['fz-real-best']||{}}
const stuCls2=stuCls;
async function loadAdm(){
 try{const t=SESS.token;const [s,a,c]=await Promise.all([rpc('fz_adm_students',{t}),rpc('fz_adm_accounts',{t}),rpc('fz_config_get',{t})]);
  STU=(s||[]).map(x=>({id:x.login,d:x.data||{}})).filter(r=>!(r.d['fz-acct']&&r.d['fz-acct'].role==='admin'));ACC=(a||[]).map(x=>({login:x.login,name:x.name,cls:x.cls,created:x.created}));SEC={};(a||[]).forEach(x=>SEC[x.login]=x.pw);ACCESS=(c&&c.sets)||{};NOTICE=(c&&c.notice)||null;showNotice();admErr=''}
 catch(e){if(e.code==='auth')return expired();admErr='Байланыс жоқ, деректер жаңартылмады.'}
 if(!$('adm').hidden)renderAdm();
}
async function names(ids){return {}}
function bestOf(d){let b=null;(d['fz-mocks']||[]).forEach(h=>{const v=scaled(h);if(b===null||v>b)b=v});return b}
function ago(t){if(!t)return '—';const m=Math.round((Date.now()-t)/60000);if(m<1)return 'қазір';if(m<60)return m+' мин бұрын';const h=Math.round(m/60);if(h<24)return h+' сағ бұрын';return Math.round(h/24)+' күн бұрын'}
function drawAdm(){
 const el=$('adm');
 if(!ADMIN){el.innerHTML='';return}
 el.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Басқару панелі</h2><div class="seg">${[['ov','Шолу'],['stu','Оқушылар'],['res','Нәтижелер'],['acc','Аккаунттар'],['perm','Рұқсаттар']].map(([k,t])=>`<button data-v="${k}" class="${admView===k?'on':''}">${t}</button>`).join('')}</div></div>
<p class="mute" style="margin:8px 0 0">«Аккаунттар» бөлімінде оқушыларға логин ашыңыз. Олар сайтқа тек сол логин мен құпиясөз арқылы кіреді, ал нәтижелері осында көрінеді.${admErr?'<br><b style="color:var(--bad)">'+esc(admErr)+'</b>':''}</p></div><div id="admBody"></div>`;
 el.querySelector('.seg').querySelectorAll('button').forEach(b=>b.onclick=()=>{admView=b.dataset.v;sel=null;drawAdm()});
 renderAdm();loadAdm();
}
function renderAdm(){if(admView==='ov')return drawOverview();if(admView==='res')return drawResults();if(admView==='perm')return drawPerms();if(admView==='acc')return drawAcc();if(sel)return drawStudent(sel);drawStudents()}
async function drawStudents(){
 const box=$('admBody');if(!box)return;
 if(!STU.length){box.innerHTML='<div class="card"><p class="mute">Әзірге ешкім кірген жоқ немесе деректер жүктеліп жатыр.</p></div>';return}
 const ps=await names(STU.map(x=>x.id));
 const srt={upd:(a,b)=>(b.d.upd||0)-(a.d.upd||0),best:(a,b)=>(bestOf(b.d)??-1)-(bestOf(a.d)??-1),name:(a,b)=>stuName(a,ps).localeCompare(stuName(b,ps),'kk'),mist:(a,b)=>(b.d['fz-mist']||[]).length-(a.d['fz-mist']||[]).length}[stuSort];
 const rows=filt(STU.slice(),r=>stuName(r,ps),stuCls).sort(srt);
 box.innerHTML=`<div class="card"><h2 style="margin-top:0">Оқушылар (${rows.length}/${STU.length})</h2>${filterBar()}<div class="row" style="margin-bottom:6px"><span class="mute">Сұрыптау:</span><div class="seg" id="stuSort">${[['upd','Соңғы кіру'],['best','Нәтиже'],['mist','Қателер'],['name','Аты']].map(([k,t])=>`<button data-s="${k}" class="${stuSort===k?'on':''}">${t}</button>`).join('')}</div></div><div class="scroll"><table class="adm-t"><thead><tr><th>Оқушы</th><th class="hm">Соңғы кіру</th><th class="n">Сынақ</th><th class="n">Ең жақсы</th><th class="n">Қате</th></tr></thead><tbody>${rows.map(r=>{
  const p=ps[r.id]||{};const ac=r.d['fz-acct'];const nm=(ac&&ac.name)||p.name||r.d.nick||'Аты белгісіз';const run=r.d['fz-real-run']||r.d['fz-gen-run'];const b=bestOf(r.d);
  return `<tr class="cl" data-id="${esc(r.id)}"><td><span class="av" style="background:${esc(p.color||'#2f5bff')}">${p.avatarUrl?`<img alt="" src="${esc(p.avatarUrl)}">`:esc(nm[0]||'?')}</span>${esc(nm)}${stuCls(r)?` <span class="mute">${esc(stuCls(r))}</span>`:''}${run?'<span class="live">сынақ жазып жатыр</span>':''}</td><td class="hm">${esc(ago(r.d.upd))}</td><td class="n">${(r.d['fz-mocks']||[]).length}</td><td class="n">${b===null?'—':b+'/50'}</td><td class="n">${(r.d['fz-mist']||[]).length}</td></tr>`}).join('')}</tbody></table></div></div>`;
 box.querySelectorAll('tr.cl').forEach(t=>t.onclick=()=>{sel=t.dataset.id;drawStudent(sel);window.scrollTo(0,$('adm').offsetTop-60)});
 bindFilter(box,drawStudents);box.querySelectorAll('#stuSort button').forEach(b=>b.onclick=()=>{stuSort=b.dataset.s;drawStudents()});
}
async function drawStudent(id){
 const box=$('admBody');const r=STU.find(x=>x.id===id);if(!r){sel=null;return drawStudents()}
 const ps=await names([id]);const p=ps[id]||{};const nm=(r.d['fz-acct']&&r.d['fz-acct'].name)||p.name||r.d.nick||'Аты белгісіз';const d=r.d;
 const hist=(d['fz-mocks']||[]).slice().reverse();
 const st=d['fz-stats']||{};let n=0,k=0;Object.values(st).forEach(x=>{n+=x.n||0;k+=x.k||0});
 const rr=d['fz-real-run'],gr=d['fz-gen-run'];let runTxt='';
 if(rr&&window.fzReal&&fzReal.setById(rr.id)){const s=fzReal.setById(rr.id);runTxt=`${s.title}: ${s.items.filter((x,i)=>fzReal.done(x,rr.resp[i])).length}/${s.items.length} жауап, ${Math.round((rr.el||0)/60000)} мин`}
 else if(gr)runTxt=`Құрастырылған ${gr.v}-нұсқа: ${(gr.resp||[]).filter(x=>x.sel&&x.sel.length).length}/40 жауап`;
 box.innerHTML=`<div class="card"><button class="btn" id="aBack">← Барлық оқушылар</button>
<h2 style="margin:14px 0 4px"><span class="av" style="background:${esc(p.color||'#2f5bff')}">${p.avatarUrl?`<img alt="" src="${esc(p.avatarUrl)}">`:esc(nm[0]||'?')}</span><span id="aNm"></span></h2>
<div class="rmeta"><span>Соңғы кіру: ${esc(ago(d.upd))}</span><span>Жаттығу: ${n} есеп, дәлдігі ${n?Math.round(k/n*100)+'%':'—'}</span><span>Ең жақсы: ${bestOf(d)??'—'}/50</span></div>
${runTxt?`<p><span class="live">Қазір жазып жатыр</span> ${esc(runTxt)}</p>`:''}
${(()=>{const rb=realBest(d);const sets=window.fzReal?fzReal.sets():[];const done=sets.filter(x=>rb[x.id]);return `<h2 style="font-size:18px">Нағыз нұсқалар: ${done.length}/${sets.length} тапсырылды</h2>${done.length?`<div class="vgrid">${sets.filter(x=>rb[x.id]).map(x=>{const b=rb[x.id];const pc=Math.round(b.p/b.mx*100);return `<span class="vc ${pc>=70?'hi':pc>=40?'mid':'lo'}" title="${esc(x.title)}">${esc(x.title.replace('-нұсқа','').replace('Жаңа ','Ж'))}<b>${b.p}</b></span>`}).join('')}</div>`:''}`})()}
<h2 style="font-size:18px">Сынақтар тарихы</h2>${hist.length?`<div class="bars">${hist.slice(0,15).map(h=>`<div class="bar"><div>${esc(h.d||'')} · ${esc(h.gen?'Құрастырылған '+h.v+'-нұсқа':(h.v||''))}<div class="tr"><i style="width:${h.mx?Math.round(h.p/h.mx*100):0}%"></i></div></div><div class="v">${h.p}/${h.mx}</div></div>`).join('')}</div>`:'<p class="mute">Әлі сынақ тапсырмаған.</p>'}
<h2 style="font-size:18px">Қателер дәптері (${(d['fz-mist']||[]).length})</h2><div id="aMist"><p class="mute">Жүктеліп жатыр…</p></div></div>`;
 $('aNm').textContent=nm;$('aBack').onclick=()=>{sel=null;drawStudents()};
 if(window.fzReal)fzReal.mistRO($('aMist'),d['fz-mist']||[]);
}
let permBusy=false;
async function savePerm(id,val){
 if(permBusy)return;permBusy=true;
 const sets=Object.assign({},ACCESS||{});sets[id]=val;ACCESS=sets;drawPerms();
 try{await rpc('fz_adm_config_set',{t:SESS.token,d:{sets,notice:NOTICE}})}catch(e){alertBox('Сақтау мүмкін болмады: '+(e&&e.code||''))}
 permBusy=false;
}
function alertBox(t){const b=$('admBody');if(b){const d=document.createElement('p');d.className='mute';d.textContent=t;b.prepend(d)}}
async function drawPerms(){
 const box=$('admBody');if(!box||admView!=='perm')return;
 if(window.fzReal)await fzReal.load();
 const sets=window.fzReal?fzReal.sets():[];const ps=await names(STU.map(x=>x.id));
 const PEOPLE=ACC.slice().sort((a,b)=>(a.name||'').localeCompare(b.name||'')).map(a=>({id:'a:'+a.login,nm:a.name||a.login})).concat(STU.filter(x=>!x.d['fz-acct']).map(x=>({id:x.id,nm:((ps[x.id]||{}).name||x.d.nick||'Аты белгісіз')+' (аккаунтсыз)'})));
 const A=ACCESS||{};
 box.innerHTML=`<div class="card"><h2 style="margin-top:0">Нағыз нұсқаларға рұқсат</h2><p class="mute">«Барлығына» — кез келген оқушы ашады. «Жабық» — ешкім көрмейді. «Таңдалғандарға» — тек белгіленген оқушылар немесе сыныптар көреді. Сіз (әкімші) барлығын көресіз.</p>
<div class="row"><button class="btn" id="pAllOpen">Барлығын ашу</button><button class="btn" id="pAllClose">Барлығын жабу</button></div>
${sets.map(s=>{const r=A[s.id]||{mode:'all'};const m=r.mode||'all';return `<div class="perm" data-id="${esc(s.id)}"><div><b>${esc(s.title)}</b> <span class="mute">${esc(s.sub||'')}</span></div>
<div class="seg">${[['all','Барлығына'],['none','Жабық'],['some','Таңдалғандарға']].map(([k,t])=>`<button data-m="${k}" class="${m===k?'on':''}">${t}</button>`).join('')}</div>
${m==='some'?`<div class="who2">${classes().map(c=>{const on=(r.ids||[]).includes('c:'+c);return `<button class="chip ${on?'on':''}" data-u="c:${esc(c)}">Сынып: ${esc(c)}</button>`}).join('')}${PEOPLE.length?PEOPLE.map(x=>{const on=(r.ids||[]).includes(x.id);return `<button class="chip ${on?'on':''}" data-u="${esc(x.id)}">${esc(x.nm)}</button>`}).join(''):'<span class="mute">Әлі аккаунт жоқ. «Аккаунттар» бөлімінде оқушыларға аккаунт ашыңыз.</span>'}</div>`:''}</div>`}).join('')}</div>`;
 box.querySelectorAll('.perm').forEach(row=>{const id=row.dataset.id;const r=A[id]||{mode:'all'};
  row.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>savePerm(id,{mode:b.dataset.m,ids:r.ids||[]}));
  row.querySelectorAll('.chip[data-u]').forEach(c=>c.onclick=()=>{const ids=new Set(r.ids||[]);ids.has(c.dataset.u)?ids.delete(c.dataset.u):ids.add(c.dataset.u);savePerm(id,{mode:'some',ids:[...ids]})});
 });
 const bulk=mode=>{if(permBusy)return;const o={};sets.forEach(s=>o[s.id]={mode,ids:(A[s.id]||{}).ids||[]});permBusy=true;ACCESS=o;drawPerms();rpc('fz_adm_config_set',{t:SESS.token,d:{sets:o,notice:NOTICE}}).catch(()=>{}).finally(()=>permBusy=false)};
 $('pAllOpen').onclick=()=>bulk('all');$('pAllClose').onclick=()=>bulk('none');
}

/* ---------------- ШОЛУ ---------------- */
async function drawOverview(){
 const box=$('admBody');if(!box||admView!=='ov')return;
 if(window.fzReal)await fzReal.load().catch(()=>{});
 const ps=await names(STU.map(x=>x.id));const now=Date.now();
 const act7=STU.filter(r=>r.d.upd&&now-r.d.upd<7*864e5).length,act1=STU.filter(r=>r.d.upd&&now-r.d.upd<864e5).length;
 const tests=STU.reduce((a,r)=>a+(r.d['fz-mocks']||[]).length,0);
 const bests=STU.map(r=>bestOf(r.d)).filter(x=>x!==null);const avg=bests.length?Math.round(bests.reduce((a,b)=>a+b,0)/bests.length):null;
 const live=STU.filter(r=>r.d['fz-real-run']||r.d['fz-gen-run']);
 const bound=new Set(STU.map(r=>r.d['fz-acct']&&r.d['fz-acct'].login).filter(Boolean));const never=ACC.filter(a=>!bound.has(a.login));
 // ең көп қате жіберілген тапсырмалар
 const cnt={};STU.forEach(r=>(r.d['fz-mist']||[]).forEach(m=>{if(m.src!=='real'||!m.key)return;(cnt[m.key]=cnt[m.key]||{n:0,set:m.set}).n++}));
 const top=Object.entries(cnt).map(([k,v])=>{const s=window.fzReal&&fzReal.setById(v.set);if(!s)return null;const p=k.slice(k.indexOf(':')+1);const i=s.items.findIndex(x=>String(x.p)===p);if(i<0)return null;return {k,n:v.n,s,i}}).filter(Boolean).sort((a,b)=>b.n-a.n).slice(0,10);
 const lead=STU.map(r=>({r,b:bestOf(r.d)})).filter(x=>x.b!==null).sort((a,b)=>b.b-a.b).slice(0,10);
 box.innerHTML=`<div class="card"><h2 style="margin-top:0">Жалпы көрініс</h2><div class="tiles">
<div><b>${ACC.length}</b><span>аккаунт</span></div><div><b>${STU.length}</b><span>оқушы кірген</span></div><div><b>${act1}</b><span>бүгін белсенді</span></div><div><b>${act7}</b><span>7 күнде белсенді</span></div><div><b>${tests}</b><span>тапсырылған сынақ</span></div><div><b>${avg===null?'—':avg+'/50'}</b><span>орташа ең жақсы балл</span></div></div>
${live.length?`<p><span class="live">Қазір сынақ жазып жатыр</span> ${live.map(r=>esc(stuName(r,ps))).join(', ')}</p>`:''}
${never.length?`<p class="mute">Әлі кірмеген аккаунттар (${never.length}): ${never.slice(0,12).map(a=>esc(a.name)).join(', ')}${never.length>12?'…':''}</p>`:''}</div>
<div class="card"><h2 style="margin-top:0">Хабарландыру барлық оқушыға</h2><p class="mute">Мысалы: «Жұмаға дейін 12-нұсқаны тапсырыңыз». Хабар сайттың жоғарғы жағында шығады.</p>
<textarea id="ntText" rows="3" style="width:100%;font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line)" maxlength="400" placeholder="Хабар мәтіні">${esc(NOTICE&&NOTICE.text||'')}</textarea>
<div class="row" style="margin-top:8px"><button class="btn main" id="ntSave">Жариялау</button>${NOTICE&&NOTICE.text?'<button class="btn" id="ntDel">Хабарды өшіру</button>':''}<span class="mute" id="ntMsg">${NOTICE&&NOTICE.ts?'Соңғы жарияланғаны: '+esc(ago(NOTICE.ts)):''}</span></div></div>
<div class="card"><h2 style="margin-top:0">Ең көп қате жіберілген тапсырмалар</h2>${top.length?`<p class="mute">Сабақта осы есептерді бірге талдаңыз. Басқанда есептің өзі мен шешімі ашылады.</p><div id="topM">${top.map((t,j)=>`<div class="topm"><button class="tmb" data-j="${j}"><span><b>${esc(t.s.title)}</b>, ${t.i+1}-тапсырма${t.s.sub?` <span class="mute">· ${esc(t.s.sub)}</span>`:''}</span><span class="pill">${t.n} оқушы</span></button><div class="tmv" hidden></div></div>`).join('')}</div>`:'<p class="mute">Әзірге дерек жоқ.</p>'}</div>
<div class="card"><h2 style="margin-top:0">Үздіктер</h2>${lead.length?`<ol class="lead">${lead.map(x=>`<li><span>${esc(stuName(x.r,ps))}${stuCls(x.r)?` <span class="mute">${esc(stuCls(x.r))}</span>`:''}</span><b>${x.b}/50</b></li>`).join('')}</ol>`:'<p class="mute">Әзірге дерек жоқ.</p>'}</div>`;
 $('ntSave').onclick=async()=>{const t=$('ntText').value.trim();if(!t)return;const nv={text:t,ts:Date.now()};try{await rpc('fz_adm_config_set',{t:SESS.token,d:{sets:ACCESS||{},notice:nv}});NOTICE=nv;showNotice();$('ntMsg').textContent='Жарияланды.'}catch(e){$('ntMsg').textContent='Сақтау мүмкін болмады.'}};
 const nd=$('ntDel');if(nd)nd.onclick=async()=>{try{await rpc('fz_adm_config_set',{t:SESS.token,d:{sets:ACCESS||{},notice:null}});NOTICE=null;showNotice();drawOverview()}catch(e){}};
 box.querySelectorAll('.tmb').forEach(b=>b.onclick=()=>{const t=top[+b.dataset.j];const v=b.nextElementSibling;v.hidden=!v.hidden;if(!v.hidden&&!v.dataset.f){v.dataset.f=1;fzReal.preview(v,t.s.id,t.i)}});
}
/* ---------------- НӘТИЖЕЛЕР КЕСТЕСІ ---------------- */
async function drawResults(){
 const box=$('admBody');if(!box||admView!=='res')return;
 if(window.fzReal)await fzReal.load().catch(()=>{});
 const sets=window.fzReal?fzReal.sets():[];const ps=await names(STU.map(x=>x.id));
 const rows=filt(STU.slice(),r=>stuName(r,ps),stuCls).sort((a,b)=>stuName(a,ps).localeCompare(stuName(b,ps),'kk'));
 const avgOf=s=>{const v=rows.map(r=>realBest(r.d)[s.id]).filter(Boolean);return v.length?Math.round(v.reduce((a,b)=>a+b.p,0)/v.length):null};
 box.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Нәтижелер кестесі</h2><button class="btn main" id="resCsv" ${rows.length?'':'disabled'}>Excel-ге (CSV) жүктеу</button></div>
<p class="mute" style="margin:6px 0 0">Әр нұсқа бойынша ең жақсы балл (50-ден). Жасыл — 35+, сары — 20–34, қызыл — 20-дан төмен.</p>${filterBar()}<p class="mute" id="resMsg" role="status"></p>
${rows.length?`<div class="scroll mtx"><table class="adm-t mt"><thead><tr><th class="sticky">Оқушы</th><th class="n">Тапс.</th><th class="n">Орт.</th>${sets.map(s=>`<th class="n" title="${esc(s.title+(s.sub?' · '+s.sub:''))}">${esc(s.title.replace('-нұсқа',''))}</th>`).join('')}</tr></thead><tbody>
${rows.map(r=>{const rb=realBest(r.d);const vals=sets.map(s=>rb[s.id]);const dn=vals.filter(Boolean);const av=dn.length?Math.round(dn.reduce((a,b)=>a+b.p,0)/dn.length):null;
 return `<tr class="cl" data-id="${esc(r.id)}"><td class="sticky">${esc(stuName(r,ps))}</td><td class="n">${dn.length}</td><td class="n"><b>${av??'—'}</b></td>${vals.map(b=>`<td class="n ${b?(b.p>=35?'hi':b.p>=20?'mid':'lo'):''}">${b?b.p:''}</td>`).join('')}</tr>`}).join('')}
<tr><td class="sticky"><b>Орташа</b></td><td></td><td></td>${sets.map(s=>`<td class="n"><b>${avgOf(s)??''}</b></td>`).join('')}</tr></tbody></table></div>`:'<p class="mute">Әзірге дерек жоқ.</p>'}</div>`;
 bindFilter(box,drawResults);
 box.querySelectorAll('tr.cl').forEach(t=>t.onclick=()=>{admView='stu';sel=t.dataset.id;drawAdm()});
 const b=$('resCsv');if(b)b.onclick=async()=>{const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const head=['Оқушы','Сынып','Логин','Соңғы кіру','Тапсырылған нұсқа','Орташа балл',...sets.map(s=>s.title)];
  const lines=[head.map(q).join(';')].concat(rows.map(r=>{const rb=realBest(r.d);const ac=r.d['fz-acct']||{};const dn=sets.map(s=>rb[s.id]).filter(Boolean);
   return [stuName(r,ps),stuCls(r),ac.login||'',r.d.upd?new Date(r.d.upd).toLocaleString('kk-KZ'):'',dn.length,dn.length?Math.round(dn.reduce((a,x)=>a+x.p,0)/dn.length):'',...sets.map(s=>rb[s.id]?rb[s.id].p:'')].map(q).join(';')}));
  download('physics50-50 natizheler'+(admCls?' '+admCls:'')+'.csv','\ufeff'+lines.join('\r\n'),'text/csv;charset=utf-8');$('resMsg').textContent='Файл жүктелді. Оны Excel немесе Google Sheets-те ашыңыз.'};
}

/* ---------------- АККАУНТТАР (логин/құпиясөз) ---------------- */
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const TR={'а':'a','ә':'a','б':'b','в':'v','г':'g','ғ':'g','д':'d','е':'e','ё':'e','ж':'zh','з':'z','и':'i','й':'i','к':'k','қ':'k','л':'l','м':'m','н':'n','ң':'n','о':'o','ө':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ұ':'u','ү':'u','ф':'f','х':'h','һ':'h','ц':'ts','ч':'ch','ш':'sh','щ':'sh','ъ':'','ы':'y','і':'i','ь':'','э':'e','ю':'yu','я':'ya'};
function translit(n){return [...n.toLowerCase()].map(c=>TR[c]!==undefined?TR[c]:/[a-z0-9]/.test(c)?c:c===' '?'.':'').join('').replace(/\.+/g,'.').replace(/^\.|\.$/g,'').slice(0,18)||'oqushy'}
function genPw(){const a='abcdefghjkmnpqrstuvwxyz23456789';const r=crypto.getRandomValues(new Uint32Array(7));return [...r].map(x=>a[x%a.length]).join('')}
function credText(a){return `physics50/50 — https://physics-50.netlify.app\n\nАты-жөні: ${a.name}\nЛогин: ${a.login}\nҚұпиясөз: ${a.pw||'(белгісіз)'}\n\nСайтты ашып, «Кіру» терезесіне осы логин мен құпиясөзді енгізіңіз.`}
async function loadSecrets(){}
let accMsg='',accSel=new Set();
async function drawAcc(){
 const box=$('admBody');if(!box||admView!=='acc')return;
 const list=filt(ACC.slice(),a=>a.name||a.login,a=>a.cls||'').sort((a,b)=>(b.created||0)-(a.created||0));
 const bound={};STU.forEach(x=>{const ac=x.d['fz-acct'];if(ac)bound[ac.login]=x});
 box.innerHTML=`<div class="card"><h2 style="margin-top:0">Жаңа аккаунт ашу</h2>
<p class="mute">Әр жолға бір оқушының аты-жөнін жазыңыз. Логин мен құпиясөз автоматты түрде жасалады.</p>
<textarea id="accNames" rows="4" style="width:100%;font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line)" placeholder="Мысалы:&#10;Айдана Серікқызы&#10;Нұрлан Ахметов"></textarea>
<div class="row" style="margin-top:8px"><input id="accCls" placeholder="Сынып / топ (міндетті емес)" style="flex:1 1 200px;font:inherit;font-size:16px;padding:9px 12px;border-radius:12px;border:1.5px solid var(--line);min-height:44px"><button class="btn main" id="accMake">Аккаунт ашу</button></div>
${accMsg?`<p class="verdict ok">${esc(accMsg)}</p>`:''}</div>
<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Аккаунттар (${list.length})</h2>
<div class="row"><button class="btn" id="accCopyAll" ${list.length?'':'disabled'}>Көшіру</button><button class="btn" id="accCards" ${list.length?'':'disabled'}>Қиып алатын карточкалар</button><button class="btn main" id="accFile" ${list.length?'':'disabled'}>PDF (әр оқушыға бір бет)</button></div></div>
<p class="mute" style="margin:6px 0 0">${accSel.size?`Таңдалған: ${accSel.size} оқушы. `:'Ешкім таңдалмаса, тізімдегі барлық оқушы алынады. '}Бір оқушыға жіберу үшін оның жанындағы «Жіберу» (WhatsApp, Telegram) немесе «PDF» батырмасын басыңыз: файлда тек соның өз логині мен құпиясөзі болады.</p>
${filterBar()}<p class="mute" id="accNote" role="status" style="margin:4px 0 0"></p>
${list.length?list.map(a=>`<div class="acc" data-l="${esc(a.login)}"><input type="checkbox" class="aSel" ${accSel.has(a.login)?'checked':''} aria-label="Таңдау" style="width:22px;height:22px;margin-top:2px"><div><b>${esc(a.name)}</b> <span class="tag">Оқушы</span>${a.cls?` <span class="mute">${esc(a.cls)}</span>`:''} · ${bound[a.login]?'<span style="color:var(--ok)">кірді</span>':'<span class="mute">әлі кірмеген</span>'}<div class="cred"><span>Логин: ${esc(a.login)}</span><span>Құпиясөз: ${esc(SEC[a.login]||'—')}</span></div></div><div class="acts"><button class="chip on" data-a="share">Жіберу</button><button class="chip" data-a="file">PDF</button><button class="chip" data-a="copy">Көшіру</button><button class="chip" data-a="reset">Жаңа құпиясөз</button><button class="chip" data-a="del">Жою</button></div></div>`).join(''):'<p class="mute">Әзірге аккаунт жоқ.</p>'}</div>`;
 $('accMake').onclick=makeAcc;
 box.querySelectorAll('.aSel').forEach(c=>c.onchange=()=>{const l=c.closest('.acc').dataset.l;c.checked?accSel.add(l):accSel.delete(l);drawAcc()});
 const pick=()=>(accSel.size?list.filter(a=>accSel.has(a.login)):list).map(a=>({...a,pw:SEC[a.login]}));
 $('accCopyAll').onclick=()=>copy(pick().map(credText).join('\n\n———————————\n\n'));
 const bulk=mode=>{const L=pick().sort((a,b)=>(a.name||'').localeCompare(b.name||'','kk'));const cls=[...new Set(L.map(a=>a.cls||''))];const c=cls.length===1&&cls[0]?cls[0]:'';savePdf(`physics50-50 ${c?c+' ':''}${mode==='cards'?'kartochkalar':'kiru derekteri'}.pdf`,L,c,mode,false)};
 $('accFile').onclick=()=>bulk('pages');$('accCards').onclick=()=>bulk('cards');bindFilter(box,drawAcc);
 box.querySelectorAll('.acc .chip').forEach(b=>b.onclick=async()=>{const l=b.closest('.acc').dataset.l;const a=ACC.find(x=>x.login===l);if(!a)return;const full={...a,pw:SEC[l]};
  if(b.dataset.a==='copy')copy(credText(full));
  else if(b.dataset.a==='file'||b.dataset.a==='share')savePdf(`${a.name} - physics50-50 kiru.pdf`,[full],a.cls||'','pages',b.dataset.a==='share');
  else if(b.dataset.a==='reset'){const pw=genPw();try{await rpc('fz_adm_reset',{t:SESS.token,l,p:pw})}catch(e){accMsg='Қате: сақталмады';return drawAcc()}SEC[l]=pw;accMsg=a.name+' үшін жаңа құпиясөз: '+pw;drawAcc()}
  else if(b.dataset.a==='del'){if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Растау: жою';return}try{await rpc('fz_adm_delete',{t:SESS.token,l})}catch(e){accMsg='Қате: жойылмады';return drawAcc()}ACC=ACC.filter(x=>x.login!==l);STU=STU.filter(x=>x.id!==l);delete SEC[l];accSel.delete(l);accMsg=a.name+' аккаунты жойылды.';drawAcc()}
 });
}
function strip(a){const o={...a};delete o.login;return o}
async function makeAcc(){
 const names=$('accNames').value.split('\n').map(x=>x.trim()).filter(Boolean);const cls=$('accCls').value.trim();
 if(!names.length)return;
 const btn=$('accMake');btn.disabled=true;btn.textContent='Жасалып жатыр…';
 const taken=new Set(ACC.map(a=>a.login));const made=[];
 for(const nm of names){let base=translit(nm),l;do{l=base+(10+Math.floor(Math.random()*90))}while(taken.has(l));taken.add(l);
  const pw=genPw();
  try{await rpc('fz_adm_create',{t:SESS.token,l,n:nm,c:cls,p:pw});ACC.push({login:l,name:nm,cls,created:Date.now()});SEC[l]=pw;made.push(l)}catch(e){accMsg='Қате: '+(e&&e.code==='login_taken'?'логин бос емес, қайталап көріңіз':'сақталмады');break}}
 if(made.length){accMsg=made.length+' аккаунт ашылды және таңдалды. «PDF (әр оқушыға бір бет)» арқылы жүктеңіз немесе әр оқушының жанындағы «Жіберу» батырмасын басыңыз.';accSel=new Set(made)}
 drawAcc();
}
async function copy(t){const n=$('accNote');try{await navigator.clipboard.writeText(t);if(n)n.textContent='Көшірілді! Енді WhatsApp не Telegram-ға қойып жіберіңіз.'}catch(e){if(n)n.textContent='Көшіру мүмкін болмады. Файлмен жүктеуді қолданыңыз.'}}
async function saveFile(name,text){download(name,text,'text/plain;charset=utf-8');const n=$('accNote');if(n)n.textContent='Файл жүктелді.'}

/* ---------------- КІРУ / ШЫҒУ ---------------- */
function refreshAuth(){
 const tb=document.querySelector('#tabs button[data-t=adm]');tb.hidden=!ADMIN;
 if(!ADMIN&&!$('adm').hidden)document.querySelector('#tabs button[data-t=prac]').click();
 const w=$('who2');w.innerHTML='';
 if(SESS){$('hello').innerHTML='Сәлем, <b></b>!';$('hello').querySelector('b').textContent=SESS.name||SESS.login;
  const btn=document.createElement('button');btn.textContent='Шығу';btn.onclick=logout;w.appendChild(btn)}
 else{$('hello').textContent='Сәлем!';gate()}
}
async function logout(){
 await push(true);try{await rpc('fz_logout',{t:SESS.token})}catch(e){}
 ['fz-sess','fz-uid',...KEYS].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
 location.reload();
}
async function gate(){
 if($('gate'))return;
 const d=document.createElement('div');d.id='gate';document.body.appendChild(d);document.body.style.overflow='hidden';
 d.innerHTML='<form><h2>Кіру</h2><p class="mute">Жүктеліп жатыр…</p></form>';
 let setup=false;try{setup=!(await rpc('fz_admin_exists'))}catch(e){}
 d.innerHTML=`<form id="gForm" autocomplete="on"><h2>${setup?'Әкімші аккаунтын жасау':'physics50/50 · Кіру'}</h2><p class="mute" style="margin:0">${setup?'Сайтты басқару үшін өзіңізге логин мен құпиясөз ойлап табыңыз. Кейін әр кірген сайын соларды енгізесіз.':'Мұғалім берген логин мен құпиясөзді енгізіңіз.'}</p>
<label>Логин<input id="gUser" name="username" autocomplete="username" required autocapitalize="off" autocorrect="off" spellcheck="false"></label>
<label>Құпиясөз<input id="gPass" name="password" type="password" autocomplete="${setup?'new-password':'current-password'}" required minlength="${setup?6:1}"></label>
${setup?'<label>Құпиясөзді қайталаңыз<input id="gPass2" type="password" autocomplete="new-password" required></label>':''}
<p id="gErr" role="alert"></p><button class="btn main" type="submit">${setup?'Жасау және кіру':'Кіру'}</button></form>`;
 $('gForm').onsubmit=async e=>{e.preventDefault();const l=$('gUser').value.trim().toLowerCase(),p=$('gPass').value;const err=t=>{$('gErr').textContent=t;$('gPass').value=''};
  const btn=$('gForm').querySelector('button[type=submit]');btn.disabled=true;
  let r=null;
  try{
   if(setup){if(p!==$('gPass2').value){btn.disabled=false;return err('Құпиясөздер сәйкес емес.')}r=await rpc('fz_admin_setup',{l,p})}
   else r=await rpc('fz_login',{l,p});
  }catch(x){btn.disabled=false;return err(x.code==='login_taken'?'Бұл логин бос емес, басқасын таңдаңыз.':x.code==='too_short'?'Құпиясөз кемінде 6 таңба болсын.':x.code==='admin_exists'?'Әкімші бұрын жасалған. Бетті жаңартыңыз.':'Байланыс жоқ. Қайталап көріңіз.')}
  btn.disabled=false;
  if(!r)return err('Логин немесе құпиясөз қате.');
  SESS=r;localStorage.setItem('fz-sess',JSON.stringify(r));d.remove();document.body.style.overflow='';await afterLogin()};
 setTimeout(()=>{const u=$('gUser');if(u)u.focus()},100);
}
function download(name,data,type){const b=new Blob([data],{type});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}

/* ---------------- PDF карточкалар ---------------- */

function wrap(c,t,maxW){const w=t.split(' '),L=[];let cur='';for(const x of w){const n=cur?cur+' '+x:x;if(c.measureText(n).width>maxW&&cur){L.push(cur);cur=x}else cur=n}if(cur)L.push(cur);return L}
const SITE_URL='https://physics-50.netlify.app';
function rrect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function fitFont(c,txt,weight,size,fam,maxW){let f=size;c.font=`${weight} ${f}px ${fam}`;while(c.measureText(txt).width>maxW&&f>14){f-=2;c.font=`${weight} ${f}px ${fam}`}return f}
/* Бір оқушыға арналған бет (үлгі: көк тақырып, логин/құпиясөз қораптары, сайт сілтемесі) */
function credPage(a,cls){
 const cv=document.createElement('canvas');cv.width=1240;cv.height=1754;const c=cv.getContext('2d');
 c.fillStyle='#fff';c.fillRect(0,0,1240,1754);
 const M=110,W=1240-2*M,SANS='"PT Sans", "Segoe UI", Arial, sans-serif',MONO='"PT Mono", "DejaVu Sans Mono", Menlo, monospace';
 c.fillStyle='#1f49b0';c.fillRect(0,0,1240,280);
 c.fillStyle='#fff';fitFont(c,'physics50/50: физика дайындық','800',62,'Montserrat, '+SANS,W);c.fillText('physics50/50: физика дайындық',M,138);
 c.font=`400 34px ${SANS}`;c.fillStyle='#dfe7ff';c.fillText('Сайтқа кіру деректері',M,200);
 let y=400;c.fillStyle='#1c2240';c.font=`400 34px ${SANS}`;c.fillText('Пайдаланушы:',M,y);
 y+=62;c.fillStyle='#14204a';fitFont(c,a.name||a.login,'800',54,'Montserrat, '+SANS,W);c.fillText(a.name||a.login,M,y);
 if(cls){y+=50;c.fillStyle='#6b7083';c.font=`400 30px ${SANS}`;c.fillText(cls,M,y)}
 const box=(lab,val,yy)=>{c.fillStyle='#eef4fd';rrect(c,M,yy,W,150,26);c.fill();
  c.fillStyle='#6b7083';c.font=`400 30px ${SANS}`;c.fillText(lab,M+40,yy+50);
  c.fillStyle='#14204a';fitFont(c,val,'400',62,MONO,W-80);c.fillText(val,M+40,yy+120)};
 y+=70;box('Логин',a.login,y);y+=190;box('Құпиясөз',a.pw||'—',y);
 y+=230;c.fillStyle='#1c2240';c.font=`400 34px ${SANS}`;c.fillText('Сайт:',M,y);
 y+=52;c.fillStyle='#1f49b0';const fs=fitFont(c,SITE_URL,'400',32,SANS,W);c.fillText(SITE_URL,M,y);const lw=c.measureText(SITE_URL).width;
 c.fillRect(M,y+6,lw,2);const link={x:M,y:y-fs,w:lw,h:fs+12,url:SITE_URL};
 y+=90;c.fillStyle='#1c2240';c.font=`700 30px ${SANS}`;c.fillText('Қалай кіру керек:',M,y);
 c.font=`400 29px ${SANS}`;c.fillStyle='#3a3d4a';
 ['1. Жоғарыдағы сілтемені ашыңыз.','2. «Кіру» терезесіне логин мен құпиясөзді дәл осылай жазыңыз.','3. Кіргеннен кейін сынақтарды тапсырып, қателеріңізді «Қателерім» бөлімінен қараңыз.'].forEach(t=>wrap(c,t,W).forEach(l=>{y+=42;c.fillText(l,M,y)}));
 y+=80;c.fillStyle='#6b7083';c.font=`400 27px ${SANS}`;
 ['Құпиясөзді дәл осылай, бос орынсыз жазыңыз.','Бұл парақты басқа адамға бермеңіз.'].forEach(t=>{c.fillText(t,M,y);y+=38});
 return {cv,links:[link]};
}
/* Қиып алатын карточкалар (бір бетте 8) */
function card(c,x,y,w,h,a,cls){
 const pad=26,SANS='"PT Sans", Arial, sans-serif';c.fillStyle='#fff';c.fillRect(x,y,w,h);
 c.fillStyle='#1f49b0';c.fillRect(x,y,w,58);c.fillStyle='#fff';c.font=`800 24px Montserrat, ${SANS}`;c.fillText('physics50/50 · кіру деректері',x+pad,y+38);
 let yy=y+104;c.fillStyle='#14204a';fitFont(c,a.name||a.login,'800',30,'Montserrat, '+SANS,w-2*pad);c.fillText(a.name||a.login,x+pad,yy);
 if(cls){c.fillStyle='#6b7083';c.font=`400 19px ${SANS}`;c.fillText(cls,x+pad,yy+28)}
 const b=(lab,val,by)=>{c.fillStyle='#eef4fd';rrect(c,x+pad,by,w-2*pad,74,14);c.fill();c.fillStyle='#6b7083';c.font=`400 17px ${SANS}`;c.fillText(lab,x+pad+16,by+25);c.fillStyle='#14204a';fitFont(c,val,'400',30,'"PT Mono", monospace',w-2*pad-32);c.fillText(val,x+pad+16,by+62)};
 b('Логин',a.login,y+150);b('Құпиясөз',a.pw||'—',y+236);
 c.fillStyle='#6b7083';c.font=`400 15px ${SANS}`;c.fillText('Сайт: '+SITE_URL.replace('https://',''),x+pad,y+344);
}
function page(){const cv=document.createElement('canvas');cv.width=1240;cv.height=1754;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,1240,1754);return [cv,c]}
async function makePdf(list,cls,mode){
 try{await document.fonts.load('800 30px Montserrat');await document.fonts.load('400 20px "PT Sans"');await document.fonts.load('400 20px "PT Mono"');await document.fonts.ready}catch(e){}
 const pages=[];
 if(mode!=='cards')list.forEach(a=>pages.push(credPage(a,cls||a.cls||'')));
 else{const M=70,W=1240-2*M,per=8,cw=W/2,ch=(1754-M-170)/4;
  for(let p=0;p<list.length;p+=per){const [cv,c]=page();
   c.fillStyle='#14204a';c.font='800 36px Montserrat, sans-serif';c.fillText(`${cls?cls+' · ':''}physics50/50 · кіру деректері`,M,M+40);
   c.fillStyle='#3a3d4a';c.font='400 22px "PT Sans", sans-serif';c.fillText('Әр карточканы қиып, оқушыға жеке беріңіз. Код тек осы оқушыға арналған.',M,M+80);
   const top=M+110;list.slice(p,p+per).forEach((a,i)=>{const x=M+(i%2)*cw,y=top+Math.floor(i/2)*ch;card(c,x,y,cw,ch,a,cls||a.cls||'');c.strokeStyle='#9a9caa';c.lineWidth=2;c.setLineDash([10,7]);c.strokeRect(x,y,cw,ch);c.setLineDash([])});
   c.fillStyle='#9a9caa';c.font='400 18px "PT Sans", sans-serif';c.fillText(`${p/per+1}/${Math.ceil(list.length/per)}`,1240-M-40,1754-30);
   pages.push({cv,links:[]})}}
 return buildPdf(pages.map(pg=>({jpg:atob(pg.cv.toDataURL('image/jpeg',0.92).split(',')[1]),links:pg.links})));
}
const safeName=t=>t.replace(/[\\/:*?"<>|#&']/g,'').replace(/\s+/g,' ').trim();
async function savePdf(name,list,cls,mode,share){
 const n=$('accNote');if(n)n.textContent='PDF дайындалып жатыр…';
 const pdf=await makePdf(list,cls,mode);name=safeName(name);
 if(share){try{const f=new File([pdf],name,{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});if(n)n.textContent='Файл жіберілді.';return}}catch(e){if(e&&e.name==='AbortError'){if(n)n.textContent='Жіберу тоқтатылды.';return}}
  if(n)n.textContent='Бұл құрылғыда тікелей жіберу қолжетімсіз, сондықтан файл жүктеледі. Оны WhatsApp не Telegram-ға тіркеп жіберіңіз.'}
 download(name,pdf,'application/pdf');if(n&&!share)n.textContent='PDF жүктелді. Енді WhatsApp не Telegram арқылы жібере аласыз.';
}
function buildPdf(pages){
 const parts=[],offs=[];let len=0;const enc=new TextEncoder();
 const add=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 const bin=s=>{const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
 const obj=(i,body)=>{offs[i]=len;add(`${i} 0 obj\n`);body();add('\nendobj\n')};
 add('%PDF-1.4\n%\xE2\xE3\n');const N=pages.length,K=4;const S=595.28/1240;
 obj(1,()=>add('<< /Type /Catalog /Pages 2 0 R >>'));
 obj(2,()=>add(`<< /Type /Pages /Count ${N} /Kids [${pages.map((_,i)=>`${3+i*K} 0 R`).join(' ')}] >>`));
 pages.forEach((pg,i)=>{const p=3+i*K,ct=p+1,im=p+2,an=p+3,j=pg.jpg;const cs='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
  obj(p,()=>add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${ct} 0 R /Annots ${an} 0 R >>`));
  obj(ct,()=>add(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
  obj(im,()=>{add(`<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.length} >>\nstream\n`);add(bin(j));add('\nendstream')});
  obj(an,()=>add('['+(pg.links||[]).map(l=>{const x1=(l.x*S).toFixed(2),y1=(841.89-(l.y+l.h)*S).toFixed(2),x2=((l.x+l.w)*S).toFixed(2),y2=(841.89-l.y*S).toFixed(2);return `<< /Type /Annot /Subtype /Link /Rect [${x1} ${y1} ${x2} ${y2}] /Border [0 0 0] /A << /S /URI /URI (${l.url}) >> >>`}).join(' ')+']'));
 });
 const total=3+N*K;const x=len;add(`xref\n0 ${total}\n0000000000 65535 f \n`);for(let i=1;i<total;i++)add(String(offs[i]).padStart(10,'0')+' 00000 n \n');
 add(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`);
 const out=new Uint8Array(len);let o=0;parts.forEach(b=>{out.set(b,o);o+=b.length});return out;
}

}
