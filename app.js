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
window.fzAccess=id=>{if(ADMIN||!ACCESS)return true;const r=ACCESS[id];if(!r||r.mode==='all'||!r.mode)return true;if(r.mode==='none')return false;return !!(UID&&(r.ids||[]).includes('a:'+UID))};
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
 try{const c=await rpc('fz_config_get',{t:SESS.token});ACCESS=(c&&c.sets)||{}}catch(e){ACCESS=ACCESS||{}}
 refreshAuth();remount();
 if(off)note('Интернет жоқ: нәтижелер кейін сақталады.');
 await push(true);SYNCED=true;
 if(!timersOn){timersOn=true;
  setInterval(()=>push(false),5000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')push(false)});
  addEventListener('pagehide',()=>push(false));
  setInterval(()=>{if(ADMIN&&!$('adm').hidden&&admView==='stu')loadAdm()},30000);
 }
}
setTimeout(initAccount,0);

/* ---------------- ӘКІМШІ ПАНЕЛІ ---------------- */
let sel=null,admView='stu',admErr='';
async function loadAdm(){
 try{const t=SESS.token;const [s,a,c]=await Promise.all([rpc('fz_adm_students',{t}),rpc('fz_adm_accounts',{t}),rpc('fz_config_get',{t})]);
  STU=(s||[]).map(x=>({id:x.login,d:x.data||{}}));ACC=(a||[]).map(x=>({login:x.login,name:x.name,cls:x.cls,created:x.created}));SEC={};(a||[]).forEach(x=>SEC[x.login]=x.pw);ACCESS=(c&&c.sets)||{};admErr=''}
 catch(e){if(e.code==='auth')return expired();admErr='Байланыс жоқ, деректер жаңартылмады.'}
 if(!$('adm').hidden)renderAdm();
}
async function names(ids){return {}}
function bestOf(d){let b=null;(d['fz-mocks']||[]).forEach(h=>{const v=scaled(h);if(b===null||v>b)b=v});return b}
function ago(t){if(!t)return '—';const m=Math.round((Date.now()-t)/60000);if(m<1)return 'қазір';if(m<60)return m+' мин бұрын';const h=Math.round(m/60);if(h<24)return h+' сағ бұрын';return Math.round(h/24)+' күн бұрын'}
function drawAdm(){
 const el=$('adm');
 if(!ADMIN){el.innerHTML='';return}
 el.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Басқару панелі</h2><div class="seg"><button data-v="stu" class="${admView==='stu'?'on':''}">Оқушылар</button><button data-v="acc" class="${admView==='acc'?'on':''}">Аккаунттар</button><button data-v="perm" class="${admView==='perm'?'on':''}">Сынақ рұқсаттары</button></div></div>
<p class="mute" style="margin:8px 0 0">«Аккаунттар» бөлімінде оқушыларға логин ашыңыз. Олар сайтқа тек сол логин мен құпиясөз арқылы кіреді, ал нәтижелері осында көрінеді.${admErr?'<br><b style="color:var(--bad)">'+esc(admErr)+'</b>':''}</p></div><div id="admBody"></div>`;
 el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{admView=b.dataset.v;sel=null;drawAdm()});
 renderAdm();loadAdm();
}
function renderAdm(){if(admView==='perm')return drawPerms();if(admView==='acc')return drawAcc();if(sel)return drawStudent(sel);drawStudents()}
async function drawStudents(){
 const box=$('admBody');if(!box)return;
 if(!STU.length){box.innerHTML='<div class="card"><p class="mute">Әзірге ешкім кірген жоқ немесе деректер жүктеліп жатыр.</p></div>';return}
 const ps=await names(STU.map(x=>x.id));
 const rows=STU.slice().sort((a,b)=>(b.d.upd||0)-(a.d.upd||0));
 box.innerHTML=`<div class="card"><h2 style="margin-top:0">Оқушылар (${rows.length})</h2><div class="scroll"><table class="adm-t"><thead><tr><th>Оқушы</th><th class="hm">Соңғы кіру</th><th class="n">Сынақ</th><th class="n">Ең жақсы</th><th class="n">Қате</th></tr></thead><tbody>${rows.map(r=>{
  const p=ps[r.id]||{};const ac=r.d['fz-acct'];const nm=(ac&&ac.name)||p.name||r.d.nick||'Аты белгісіз';const run=r.d['fz-real-run']||r.d['fz-gen-run'];const b=bestOf(r.d);
  return `<tr class="cl" data-id="${esc(r.id)}"><td><span class="av" style="background:${esc(p.color||'#2f5bff')}">${p.avatarUrl?`<img alt="" src="${esc(p.avatarUrl)}">`:esc(nm[0]||'?')}</span>${esc(nm)}${run?'<span class="live">сынақ жазып жатыр</span>':''}</td><td class="hm">${esc(ago(r.d.upd))}</td><td class="n">${(r.d['fz-mocks']||[]).length}</td><td class="n">${b===null?'—':b+'/50'}</td><td class="n">${(r.d['fz-mist']||[]).length}</td></tr>`}).join('')}</tbody></table></div></div>`;
 box.querySelectorAll('tr.cl').forEach(t=>t.onclick=()=>{sel=t.dataset.id;drawStudent(sel);window.scrollTo(0,$('adm').offsetTop-60)});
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
<h2 style="font-size:18px">Сынақтар тарихы</h2>${hist.length?`<div class="bars">${hist.slice(0,15).map(h=>`<div class="bar"><div>${esc(h.d||'')} · ${esc(h.gen?'Құрастырылған '+h.v+'-нұсқа':(h.v||''))}<div class="tr"><i style="width:${h.mx?Math.round(h.p/h.mx*100):0}%"></i></div></div><div class="v">${h.p}/${h.mx}</div></div>`).join('')}</div>`:'<p class="mute">Әлі сынақ тапсырмаған.</p>'}
<h2 style="font-size:18px">Қателер дәптері (${(d['fz-mist']||[]).length})</h2><div id="aMist"><p class="mute">Жүктеліп жатыр…</p></div></div>`;
 $('aNm').textContent=nm;$('aBack').onclick=()=>{sel=null;drawStudents()};
 if(window.fzReal)fzReal.mistRO($('aMist'),d['fz-mist']||[]);
}
let permBusy=false;
async function savePerm(id,val){
 if(permBusy)return;permBusy=true;
 const sets=Object.assign({},ACCESS||{});sets[id]=val;ACCESS=sets;drawPerms();
 try{await rpc('fz_adm_config_set',{t:SESS.token,d:{sets}})}catch(e){alertBox('Сақтау мүмкін болмады: '+(e&&e.code||''))}
 permBusy=false;
}
function alertBox(t){const b=$('admBody');if(b){const d=document.createElement('p');d.className='mute';d.textContent=t;b.prepend(d)}}
async function drawPerms(){
 const box=$('admBody');if(!box||admView!=='perm')return;
 if(window.fzReal)await fzReal.load();
 const sets=window.fzReal?fzReal.sets():[];const ps=await names(STU.map(x=>x.id));
 const PEOPLE=ACC.slice().sort((a,b)=>(a.name||'').localeCompare(b.name||'')).map(a=>({id:'a:'+a.login,nm:a.name||a.login})).concat(STU.filter(x=>!x.d['fz-acct']).map(x=>({id:x.id,nm:((ps[x.id]||{}).name||x.d.nick||'Аты белгісіз')+' (аккаунтсыз)'})));
 const A=ACCESS||{};
 box.innerHTML=`<div class="card"><h2 style="margin-top:0">Нағыз нұсқаларға рұқсат</h2><p class="mute">«Барлығына» — кез келген оқушы ашады. «Жабық» — ешкім көрмейді. «Таңдалғандарға» — тек белгіленген оқушылар көреді. Сіз (әкімші) барлығын көресіз.</p>
<div class="row"><button class="btn" id="pAllOpen">Барлығын ашу</button><button class="btn" id="pAllClose">Барлығын жабу</button></div>
${sets.map(s=>{const r=A[s.id]||{mode:'all'};const m=r.mode||'all';return `<div class="perm" data-id="${esc(s.id)}"><div><b>${esc(s.title)}</b> <span class="mute">${esc(s.sub||'')}</span></div>
<div class="seg">${[['all','Барлығына'],['none','Жабық'],['some','Таңдалғандарға']].map(([k,t])=>`<button data-m="${k}" class="${m===k?'on':''}">${t}</button>`).join('')}</div>
${m==='some'?`<div class="who2">${PEOPLE.length?PEOPLE.map(x=>{const on=(r.ids||[]).includes(x.id);return `<button class="chip ${on?'on':''}" data-u="${esc(x.id)}">${esc(x.nm)}</button>`}).join(''):'<span class="mute">Әлі аккаунт жоқ. «Аккаунттар» бөлімінде оқушыларға аккаунт ашыңыз.</span>'}</div>`:''}</div>`}).join('')}</div>`;
 box.querySelectorAll('.perm').forEach(row=>{const id=row.dataset.id;const r=A[id]||{mode:'all'};
  row.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>savePerm(id,{mode:b.dataset.m,ids:r.ids||[]}));
  row.querySelectorAll('.chip[data-u]').forEach(c=>c.onclick=()=>{const ids=new Set(r.ids||[]);ids.has(c.dataset.u)?ids.delete(c.dataset.u):ids.add(c.dataset.u);savePerm(id,{mode:'some',ids:[...ids]})});
 });
 const bulk=mode=>{if(permBusy)return;const o={};sets.forEach(s=>o[s.id]={mode,ids:(A[s.id]||{}).ids||[]});permBusy=true;ACCESS=o;drawPerms();rpc('fz_adm_config_set',{t:SESS.token,d:{sets:o}}).catch(()=>{}).finally(()=>permBusy=false)};
 $('pAllOpen').onclick=()=>bulk('all');$('pAllClose').onclick=()=>bulk('none');
}

/* ---------------- АККАУНТТАР (логин/құпиясөз) ---------------- */
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const TR={'а':'a','ә':'a','б':'b','в':'v','г':'g','ғ':'g','д':'d','е':'e','ё':'e','ж':'zh','з':'z','и':'i','й':'i','к':'k','қ':'k','л':'l','м':'m','н':'n','ң':'n','о':'o','ө':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ұ':'u','ү':'u','ф':'f','х':'h','һ':'h','ц':'ts','ч':'ch','ш':'sh','щ':'sh','ъ':'','ы':'y','і':'i','ь':'','э':'e','ю':'yu','я':'ya'};
function translit(n){return [...n.toLowerCase()].map(c=>TR[c]!==undefined?TR[c]:/[a-z0-9]/.test(c)?c:c===' '?'.':'').join('').replace(/\.+/g,'.').replace(/^\.|\.$/g,'').slice(0,18)||'oqushy'}
function genPw(){const a='abcdefghjkmnpqrstuvwxyz23456789';const r=crypto.getRandomValues(new Uint32Array(7));return [...r].map(x=>a[x%a.length]).join('')}
function credText(a){return `physics50/50\n\nАты-жөні: ${a.name}\nЛогин: ${a.login}\nҚұпиясөз: ${a.pw||'(белгісіз)'}\n\nСайтты ашып, «Кіру» терезесіне осы логин мен құпиясөзді енгізіңіз.`}
async function loadSecrets(){}
let accMsg='',accSel=new Set();
async function drawAcc(){
 const box=$('admBody');if(!box||admView!=='acc')return;
 const list=ACC.slice().sort((a,b)=>(b.created||0)-(a.created||0));
 const bound={};STU.forEach(x=>{const ac=x.d['fz-acct'];if(ac)bound[ac.login]=x});
 box.innerHTML=`<div class="card"><h2 style="margin-top:0">Жаңа аккаунт ашу</h2>
<p class="mute">Әр жолға бір оқушының аты-жөнін жазыңыз. Логин мен құпиясөз автоматты түрде жасалады.</p>
<textarea id="accNames" rows="4" style="width:100%;font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line)" placeholder="Мысалы:&#10;Айдана Серікқызы&#10;Нұрлан Ахметов"></textarea>
<div class="row" style="margin-top:8px"><input id="accCls" placeholder="Сынып / топ (міндетті емес)" style="flex:1 1 200px;font:inherit;font-size:16px;padding:9px 12px;border-radius:12px;border:1.5px solid var(--line);min-height:44px"><button class="btn main" id="accMake">Аккаунт ашу</button></div>
${accMsg?`<p class="verdict ok">${esc(accMsg)}</p>`:''}</div>
<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Аккаунттар (${list.length})</h2>
<div class="row"><button class="btn" id="accCopyAll" ${list.length?'':'disabled'}>${accSel.size?'Таңдалғанды':'Барлығын'} көшіру</button><button class="btn main" id="accFile" ${list.length?'':'disabled'}>${accSel.size?'Таңдалғанды':'Барлығын'} PDF-пен жүктеу</button></div></div>
<p class="mute" id="accNote" style="margin:6px 0 0">Ортақ PDF-те әр оқушының жеке карточкасы болады: басып шығарып, қиып, әрқайсысына өзінікін беріңіз. Оқушыға WhatsApp-пен жіберу үшін оның жанындағы «PDF» батырмасын басыңыз: файлда тек соның өз коды болады.</p>
${list.length?list.map(a=>`<div class="acc" data-l="${esc(a.login)}"><input type="checkbox" class="aSel" ${accSel.has(a.login)?'checked':''} aria-label="Таңдау" style="width:22px;height:22px;margin-top:2px"><div><b>${esc(a.name)}</b>${a.cls?` <span class="mute">${esc(a.cls)}</span>`:''} · ${bound[a.login]?'<span style="color:var(--ok)">кірді</span>':'<span class="mute">әлі кірмеген</span>'}<div class="cred"><span>Логин: ${esc(a.login)}</span><span>Құпиясөз: ${esc(SEC[a.login]||'—')}</span></div></div><div class="acts"><button class="chip" data-a="copy">Көшіру</button><button class="chip" data-a="file">PDF (тек өзіне)</button><button class="chip" data-a="reset">Жаңа құпиясөз</button><button class="chip" data-a="del">Жою</button></div></div>`).join(''):'<p class="mute">Әзірге аккаунт жоқ.</p>'}</div>`;
 $('accMake').onclick=makeAcc;
 box.querySelectorAll('.aSel').forEach(c=>c.onchange=()=>{const l=c.closest('.acc').dataset.l;c.checked?accSel.add(l):accSel.delete(l);drawAcc()});
 const pick=()=>(accSel.size?list.filter(a=>accSel.has(a.login)):list).map(a=>({...a,pw:SEC[a.login]}));
 $('accCopyAll').onclick=()=>copy(pick().map(credText).join('\n\n———————————\n\n'));
 $('accFile').onclick=()=>{const L=pick().sort((a,b)=>(a.name||'').localeCompare(b.name||'','kk'));const cls=[...new Set(L.map(a=>a.cls||''))];const c=cls.length===1&&cls[0]?cls[0]:'';savePdf(`${c?c+' · ':''}Кабинетке кіру кодтары.pdf`,L,c,false)};
 box.querySelectorAll('.acc .chip').forEach(b=>b.onclick=async()=>{const l=b.closest('.acc').dataset.l;const a=ACC.find(x=>x.login===l);if(!a)return;const full={...a,pw:SEC[l]};
  if(b.dataset.a==='copy')copy(credText(full));
  else if(b.dataset.a==='file')savePdf(`${a.name} · кіру коды.pdf`,[full],a.cls||'',true);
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
 if(made.length){accMsg=made.length+' аккаунт ашылды. Төмендегі «Файлмен жүктеу» немесе «Көшіру» арқылы оқушыларға жіберіңіз.';accSel=new Set(made)}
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
function card(c,x,y,w,h,a,cls,big){
 const pad=big?44:30;c.fillStyle='#fff';c.fillRect(x,y,w,h);
 c.fillStyle='#0b0b12';c.font=`800 ${big?46:30}px Montserrat, "PT Sans", sans-serif`;
 let yy=y+pad+(big?44:30);wrap(c,a.name,w-2*pad).slice(0,2).forEach(l=>{c.fillText(l,x+pad,yy);yy+=big?52:34});
 c.fillStyle='#6b7083';c.font=`400 ${big?26:19}px "PT Sans", sans-serif`;c.fillText(`${cls?cls+' · ':''}physics50/50 · Физика`,x+pad,yy);yy+=big?66:44;
 const row=(lab,val,sz)=>{c.fillStyle='#0b0b12';c.font=`400 ${big?28:20}px "PT Sans", sans-serif`;c.fillText(lab,x+pad,yy);const lw=c.measureText(lab).width+10;
  c.font=`800 ${sz}px Montserrat, monospace`;let f=sz;while(c.measureText(val).width>w-2*pad-lw&&f>14){f-=2;c.font=`800 ${f}px Montserrat, monospace`}c.fillText(val,x+pad+lw,yy);yy+=big?64:44};
 row('Логин:',a.login,big?36:26);row('Құпиясөз:',a.pw||'—',big?48:34);
 c.fillStyle='#6b7083';c.font=`400 ${big?24:17}px "PT Sans", sans-serif`;
 wrap(c,`Сілтемені ашыңыз → логин мен құпиясөзді жазыңыз. Ешкімге бермеңіз.`,w-2*pad).forEach(l=>{c.fillText(l,x+pad,yy);yy+=big?32:23});
}
function page(){const cv=document.createElement('canvas');cv.width=1240;cv.height=1754;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,1240,1754);return [cv,c]}
async function savePdf(name,list,cls,single){
 const n=$('accNote');if(n)n.textContent='PDF дайындалып жатыр…';
 try{await document.fonts.load('800 30px Montserrat');await document.fonts.load('400 20px "PT Sans"');await document.fonts.ready}catch(e){}
 const pages=[];const M=80,W=1240-2*M;
 if(single){const [cv,c]=page();c.fillStyle='#0b0b12';c.font='800 50px Montserrat, sans-serif';c.fillText('physics50/50 · Физикане кіру',M,M+60);
  c.fillStyle='#6b7083';c.font='400 26px "PT Sans", sans-serif';wrap(c,'Бұл код тек сізге арналған. Оны ешкімге бермеңіз және топ чатына жібермеңіз.',W).forEach((l,i)=>c.fillText(l,M,M+120+i*34));
  c.strokeStyle='#0b0b12';c.lineWidth=3;card(c,M,M+190,W,430,list[0],cls,true);c.strokeRect(M,M+190,W,430);pages.push(cv)}
 else{const per=8,cw=W/2,ch=(1754-M-260)/4;
  for(let p=0;p<list.length;p+=per){const [cv,c]=page();
   c.fillStyle='#0b0b12';c.font='800 46px Montserrat, sans-serif';let ty=M+52;wrap(c,`${cls?cls+' · ':''}physics50/50 · Физикане кіру кодтары`,W).forEach(l=>{c.fillText(l,M,ty);ty+=56});
   c.fillStyle='#3a3d4a';c.font='400 24px "PT Sans", sans-serif';wrap(c,'Әр карточканы қиып, оқушыға жеке беріңіз. Код тек осы оқушыға арналған: оны топ чатына жібермеңіз.',W).forEach(l=>{c.fillText(l,M,ty);ty+=32});
   const top=ty+14;list.slice(p,p+per).forEach((a,i)=>{const x=M+(i%2)*cw,y=top+Math.floor(i/2)*ch;card(c,x,y,cw,ch,a,cls,false);c.strokeStyle='#9a9caa';c.lineWidth=2;c.setLineDash([10,7]);c.strokeRect(x,y,cw,ch);c.setLineDash([])});
   c.fillStyle='#9a9caa';c.font='400 18px "PT Sans", sans-serif';c.fillText(`${p/per+1}/${Math.ceil(list.length/per)}`,1240-M-40,1754-40);
   pages.push(cv)}}
 const pdf=buildPdf(pages.map(cv=>atob(cv.toDataURL('image/jpeg',0.92).split(',')[1])));
 download(name,pdf,'application/pdf');if(n)n.textContent='PDF жүктелді. Енді WhatsApp арқылы жібере аласыз.'
}
function buildPdf(jpgs){
 const parts=[],offs=[];let len=0;const enc=new TextEncoder();
 const add=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 const bin=s=>{const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u};
 const obj=(i,body)=>{offs[i]=len;add(`${i} 0 obj\n`);body();add('\nendobj\n')};
 add('%PDF-1.4\n%\xE2\xE3\n');const N=jpgs.length;
 obj(1,()=>add('<< /Type /Catalog /Pages 2 0 R >>'));
 obj(2,()=>add(`<< /Type /Pages /Count ${N} /Kids [${jpgs.map((_,i)=>`${3+i*3} 0 R`).join(' ')}] >>`));
 jpgs.forEach((j,i)=>{const p=3+i*3,ct=p+1,im=p+2;const cs='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
  obj(p,()=>add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${ct} 0 R >>`));
  obj(ct,()=>add(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
  obj(im,()=>{add(`<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.length} >>\nstream\n`);add(bin(j));add('\nendstream')});
 });
 const total=3+N*3;const x=len;add(`xref\n0 ${total}\n0000000000 65535 f \n`);for(let i=1;i<total;i++)add(String(offs[i]).padStart(10,'0')+' 00000 n \n');
 add(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`);
 const out=new Uint8Array(len);let o=0;parts.forEach(b=>{out.set(b,o);o+=b.length});return out;
}

}
