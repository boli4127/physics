/* Нағыз ҰБТ/ҰТО нұсқалары + «Қателерім» папкасы */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const LET='ABCDEFGH';
const css=`
.rgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin-top:10px}
.rset{background:var(--paper);border:1.5px solid var(--line);border-radius:16px;padding:14px;display:grid;gap:6px;align-content:start}
.rset h3{margin:0;font:700 17px/1.25 "PT Sans Caption",sans-serif}
.rset .row{margin-top:4px}
.rimg{display:block;width:100%;height:auto;border-radius:12px;border:1px solid var(--line);background:#fff;margin:10px 0}
.rbtns{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.rb{font:700 17px "PT Sans",sans-serif;min-width:52px;min-height:48px;border-radius:12px;border:1.5px solid var(--line);background:var(--paper);color:var(--ink);cursor:pointer;padding:6px 12px}
.rb.sel{border-color:var(--blue);background:var(--blue);color:#fff}
.rb.ok{border-color:var(--ok);background:var(--okbg);color:var(--ok)}
.rb.bad{border-color:var(--bad);background:var(--badbg);color:var(--bad)}
.rb.miss{border-color:var(--ok);border-style:dashed;color:var(--ok)}
.rb.txt{font-weight:400;font-size:15px;text-align:left;flex:1 1 220px}
.rsub{margin-top:10px;padding-top:8px;border-top:1px dashed var(--line)}
.rsub b{font-size:15px}
.rmeta{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:14px;color:var(--mute)}
.rans{margin-top:10px;font-size:16px}.rans b{color:var(--ok)}
.mcard{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:14px;margin-top:12px}
.mcard .row{margin-top:8px}
.rconf{background:var(--paper);border:2px solid var(--amber);border-radius:14px;padding:12px;margin-top:10px}
.folders{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:14px 0 4px}
.fold{display:flex;gap:12px;align-items:center;text-align:left;border:1.5px solid var(--line);background:var(--paper);border-radius:16px;padding:14px 16px;font:inherit;color:var(--ink);cursor:pointer;min-height:64px}
.fold svg{color:#f5b301;flex:none}.fold b{display:block;font-size:17px}.fold small{color:var(--mute);font-size:13px}
.fold.on{border-color:var(--blue);box-shadow:0 0 0 3px rgba(47,91,255,.15)}
.rnote{background:#fff8e1;border:1.5px solid #ffd666;border-radius:12px;padding:8px 12px;margin-top:8px;font-size:15px;line-height:1.45}
.rq{margin:12px 0 6px;font-size:17px;line-height:1.5;white-space:pre-line}
.rctx{background:#f4f7ff;border:1px solid #dbe4ff;border-radius:12px;padding:10px 12px;margin-top:10px;font-size:15px;line-height:1.5}
.rctx b{display:block;margin-bottom:4px;color:var(--blue)}
.tag.add{background:#fff4e0;color:#a15c00}
`;
const sty=document.createElement('style');sty.textContent=css;document.head.appendChild(sty);

let DATA=null,loading=null;
function load(){if(DATA)return Promise.resolve(DATA);if(!loading)loading=fetch('real.json?v=20261217').then(r=>r.json()).then(d=>{DATA=d;return d});return loading}
const setById=id=>DATA.sets.find(s=>s.id===id);
function fixI(m){if(m.src!=='real'||!DATA)return m;const s=setById(m.set);if(!s)return m;const p=m.key.slice(m.key.indexOf(':')+1);const i=s.items.findIndex(x=>String(x.p)===p);m.i=i;return m}
function okRun(p){const s=p&&setById(p.id);return !!(s&&p.resp&&p.resp.length===s.items.length)}
const IMG={};function imgs(sid){if(!IMG[sid])IMG[sid]=fetch('img_'+sid+'.json').then(r=>r.json()).catch(()=>{delete IMG[sid];return {}});return IMG[sid]}
function fill(root){root.querySelectorAll('img[data-sid]').forEach(im=>imgs(im.dataset.sid).then(m=>{const u=m[im.dataset.p];if(u){im.src=u;im.style.minHeight=''}}))}
const imgTag=(sid,it,alt)=>it.q?`${it.cx?`<div class="rctx"><b>Контекст: ${esc(it.ctx||'')}</b>${esc(it.cx)}</div>`:''}<div class="rq">${esc(it.q)}</div>`:`<img class="rimg" data-sid="${esc(sid)}" data-p="${it.p}" alt="${esc(alt)}" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" style="min-height:160px">${it.nt?`<div class="rnote">${esc(it.nt)}</div>`:''}`;
const nOpt=(set,it)=>it.o&&it.t!=='x'?it.o.length:it.n||(it.t==='m'?set.dm:set.ds);
const maxPts=it=>it.t==='s'?1:2;
function pts(it,my){
 if(!my)return 0;
 if(it.t==='s')return my===it.a?1:0;
 if(it.t==='m'){const a=new Set(it.a.split('')),b=new Set(my.split(''));let e=0;for(const c of LET){if(a.has(c)!==b.has(c))e++}return e===0?2:e===1?1:0}
 let g=0;it.a.forEach((c,i)=>{if(my[i]===c)g++});return g;
}
const done=(it,my)=>it.t==='x'?(my&&my.some(Boolean)):!!my;
function fmtAns(it,v){if(!v||(Array.isArray(v)&&!v.some(Boolean)))return '—';if(it.t==='x')return v.map((c,i)=>(it.o?it.o[i][0]:(i+1)+'-бөлім')+': '+(c?(it.o?c+' ('+it.o[i][1][LET.indexOf(c)]+')':(i&&it.xo?LET[LET.indexOf(c)+it.xo]:c)):'—')).join('; ');return v.split('').map(c=>it.o&&it.t!=='x'?c+') '+it.o[LET.indexOf(c)]:c).join('; ')}

/* ---------- нұсқалар тізімі (Сынақ ҰБТ ішінде) ---------- */
function mount(box){
 box.innerHTML='<div class="card plain"><h2 style="margin-top:0">Нағыз ҰБТ нұсқалары</h2><p class="mute">Жүктеліп жатыр…</p></div>';
 load().then(()=>{
  const best=st.get('fz-real-best',{}),prog0=st.get('fz-real-run',null),prog=okRun(prog0)?prog0:null;
  const can=id=>window.fzAccess?window.fzAccess(id):true;const vis=DATA.sets;
  const cnt={new:vis.filter(s=>s.folder==='new').length,old:vis.filter(s=>s.folder!=='new').length};
  let fold=st.get('fz-real-fold','new');if(!cnt[fold])fold=cnt.new?'new':'old';
  const groups={};vis.filter(s=>(s.folder==='new')===(fold==='new')).forEach(s=>{(groups[s.g]=groups[s.g]||[]).push(s)});
  const fic='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.2l2 2h8.8A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" fill="currentColor"/></svg>';
  const fdone=f=>vis.filter(s=>(s.folder==='new')===(f==='new')&&best[s.id]).length;
  box.innerHTML=`<div class="card plain"><h2 style="margin-top:0">Нағыз ҰБТ нұсқалары</h2>
<p>Нағыз ҰБТ/ҰТО нұсқалары. Тапсырма түпнұсқадағыдай сурет болып көрсетіледі, сіз тек әріпті таңдайсыз. Соңында балл шығады, әр есептің толық шешімі көрсетіледі, ал қате шыққан есептер «Қателерім» папкасына өзі жиналады.</p>
${prog&&setById(prog.id)?`<div class="rconf"><b>Аяқталмаған сынақ:</b> ${esc(setById(prog.id).title)} (${prog.resp.filter((v,i)=>done(setById(prog.id).items[i],v)).length}/${setById(prog.id).items.length} жауап) <div class="row" style="margin-top:8px"><button class="btn main" id="rCont">Жалғастыру</button><button class="btn" id="rDrop">Тастап кету</button></div></div>`:''}
<div class="folders">${[['new','Жаңа нұсқалар'],['old','Ескі нұсқалар']].filter(([k])=>cnt[k]).map(([k,t])=>`<button class="fold ${fold===k?'on':''}" data-fold="${k}" aria-pressed="${fold===k}">${fic}<span><b>${t}</b><small>${cnt[k]} нұсқа · ${fdone(k)} тапсырылды</small></span></button>`).join('')}</div>
${Object.entries(groups).map(([g,ss])=>`<h2 style="font-size:18px">${esc(g)}</h2><div class="rgrid">${ss.map(s=>{const b=best[s.id];const lk=!can(s.id);const mx=s.items.reduce((a,it)=>a+maxPts(it),0);return `<div class="rset${lk?' lock':''}"><div class="rtop"><span class="ricon">Физ</span><span class="rbadge${lk?'':' open'}">${lk?'Жабық':'Ашық'}</span></div><h3>${esc(s.title)}</h3><div class="mute">${s.sub?esc(s.sub)+' · ':''}${s.items.length} сұрақ · ${mx} балл</div>${b?`<div class="rbest">Ең жақсы: <b>${b.p}/${b.mx}</b> <span class="mute">· ${b.n} рет</span></div>`:'<div class="rbest mute">Әлі тапсырылмаған</div>'}${lk?'':`<div class="row"><button class="btn main go" data-go="${esc(s.id)}">▶ Бастау</button></div>`}</div>`}).join('')}</div>`).join('')}
</div><h2>Құрастырылған сынақ</h2>`;
  box.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>start(b.dataset.go));
  box.querySelectorAll('[data-fold]').forEach(b=>b.onclick=()=>{st.set('fz-real-fold',b.dataset.fold);mount(box)});
  const c=$('rCont');if(c)c.onclick=()=>{R=prog;R.t0=Date.now()-(prog.el||0);open()};
  const d=$('rDrop');if(d)d.onclick=()=>{st.set('fz-real-run',null);mount(box)};
 }).catch(()=>{box.innerHTML='<div class="card plain"><h2 style="margin-top:0">Нағыз ҰБТ нұсқалары</h2><p>Нұсқалар файлын жүктеу мүмкін болмады. Бетті жаңартып көріңіз.</p></div>'});
}

/* ---------- сынақ ---------- */
let R=null,timer=null;
function start(id){if(window.fzAccess&&!window.fzAccess(id))return;imgs(id);const s=setById(id);R={id,resp:s.items.map(it=>it.t==='x'?it.a.map(()=>''):''),cur:0,t0:Date.now(),fin:false};save();open()}
function resume(){return load().then(()=>{const p=st.get('fz-real-run',null);if(!okRun(p))return false;document.querySelector('#tabs button[data-t=mock]').click();R=p;R.t0=Date.now()-(p.el||0);imgs(p.id);open();return true})}
function show(on){$('mock').hidden=on;$('real').hidden=!on}
function open(){show(true);clearInterval(timer);timer=setInterval(tick,1000);draw();window.scrollTo(0,0)}
function save(){if(!R||R.fin)return;R.el=Date.now()-R.t0;st.set('fz-real-run',R)}
function tick(){const e=$('rTime');if(!e||!R||R.fin)return;const s=Math.floor((Date.now()-R.t0)/1000);e.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function total(s){let p=0,mx=0;s.items.forEach((it,i)=>{p+=pts(it,R.resp[i]);mx+=maxPts(it)});return {p,mx}}
function ansBlock(set,it,my,mode){
 // mode: 'test' | 'review' | 'retry'
 const n=nOpt(set,it),rev=mode==='review';
 const cls=(on,good)=>rev?(good&&on?'ok':on?'bad':good?'miss':''):(on?'sel':'');
 if(it.t==='s'||it.t==='m'){
  let h=`<div class="mute">${it.t==='s'?'Бір дұрыс жауап':'Бір немесе бірнеше дұрыс жауап (ең көбі 3)'}${it.o?'':' — суреттегі әріпті таңдаңыз'}</div><div class="rbtns">`;
  for(let k=0;k<n;k++){const c=LET[k];const on=it.t==='s'?my===c:my.includes(c);h+=`<button class="rb ${it.o?'txt':''} ${cls(on,it.a.includes(c))}" data-c="${c}" ${rev?'disabled':''} aria-pressed="${on}">${it.o?c+') '+esc(it.o[k]):c}</button>`}
  return h+'</div>';
 }
 let h=`<div class="mute">Сәйкестендіру: әр бөлімге бір жауап. ${it.o?'':it.xo?'Бірінші бөлімге A–D, екінші бөлімге E–H әріптерінің бірін таңдаңыз.':'Нұсқалар суреттегі ретімен: жоғарыдан төмен қарай A, B, C, D.'}</div>`;
 it.a.forEach((a,i)=>{const lab=it.o?it.o[i][0]:(i+1)+'-бөлім (суреттегі '+(i===0?'бірінші':'екінші')+' сұрақ)';const opts=it.o?it.o[i][1]:['A','B','C','D'];
  h+=`<div class="rsub"><b>${esc(lab)}</b><div class="rbtns">${opts.map((t,k)=>{const c=LET[k];const on=my[i]===c;const sh=LET[k+(i?it.xo||0:0)];return `<button class="rb ${it.o?'txt':''} ${cls(on,a===c)}" data-s="${i}" data-c="${c}" ${rev?'disabled':''} aria-pressed="${on}">${it.o?sh+') '+esc(t):sh}</button>`}).join('')}</div></div>`});
 return h;
}
function bindAns(root,it,get,set,after){
 root.querySelectorAll('.rb[data-c]').forEach(b=>b.onclick=()=>{const c=b.dataset.c;let v=get();
  if(it.t==='s')v=v===c?'':c;
  else if(it.t==='m'){v=v.includes(c)?v.replace(c,''):(v+c).split('').sort().join('')}
  else{v=v.slice();const i=+b.dataset.s;v[i]=v[i]===c?'':c}
  set(v);after()})}
function draw(){
 const s=setById(R.id),it=s.items[R.cur],my=R.resp[R.cur],el=$('real');
 const tp=it.t==='s'?'Бір жауапты · 1 балл':it.t==='m'?'Бірнеше жауапты · 2 балл':'Сәйкестендіру · 2 балл';
 let head;
 if(R.fin){const {p,mx}=total(s);const nok=s.items.filter((x,i)=>pts(x,R.resp[i])===maxPts(x)).length;
  head=`<div class="card plain"><div class="row" style="justify-content:space-between"><div><div class="mute">${esc(s.title)}${s.sub?' ('+esc(s.sub)+')':''} · нәтиже</div><div class="big">${p} / ${mx}</div></div><div class="rmeta"><span>${Math.round(p/mx*100)}%</span><span>Толық дұрыс: ${nok}/${s.items.length}</span><span>Уақыт: ${esc(R.time||'')}</span></div></div>
<p>${R.saved?`Қате немесе жартылай дұрыс <b>${R.saved}</b> есеп «Қателерім» папкасына сақталды.`:'Барлық есеп дұрыс — қателер папкасына ештеңе қосылмады.'} Төмендегі нөмірлерді басып, әр есептің шешімін қараңыз: жасыл — дұрыс, сары — жартылай, қызыл — қате.</p>
<div class="row"><button class="btn main" id="rMist">Қателерім папкасы</button><button class="btn" id="rAgain">Қайта тапсыру</button><button class="btn" id="rBack">Нұсқалар тізімі</button></div></div>`}
 else head=`<div class="row" style="justify-content:space-between;margin-top:4px"><b>${esc(s.title)}</b><span class="timer">⏱ <span id="rTime">00:00</span></span><button class="btn" id="rEnd">Аяқтау</button></div>`;
 const nav='<div class="nav40">'+s.items.map((x,i)=>{let c='';if(R.fin){const q=pts(x,R.resp[i]);c=q===maxPts(x)?'r-ok':q>0?'r-half':'r-bad'}else if(done(x,R.resp[i]))c='done';return `<button class="${c} ${i===R.cur?'cur':''}" data-i="${i}">${i+1}</button>`}).join('')+'</div>';
 let card=`<div class="card plain"><div><span class="tag l">${R.cur+1}-тапсырма</span><span class="tag">${tp}</span>${it.gen&&s.fill?'<span class="tag add">Қосымша тапсырма</span>':''}</div>${imgTag(s.id,it,(R.cur+1)+'-тапсырма')}`;
 card+=ansBlock(s,it,my,R.fin?'review':'test');
 if(R.fin){const q=pts(it,my);card+=`<div class="verdict ${q===maxPts(it)?'ok':'bad'}">${q===maxPts(it)?'Дұрыс!':q>0?'Жартылай дұрыс ('+q+' балл)':'Қате'}</div><div class="rans">Сіздің жауабыңыз: ${esc(fmtAns(it,my))}<br>Дұрыс жауап: <b>${esc(fmtAns(it,it.a))}</b></div><div class="sol">${esc(it.s)}</div>`}
 card+=`<div class="row" style="margin-top:14px;justify-content:space-between"><button class="btn" id="rPrev" ${R.cur===0?'disabled':''}>← Артқа</button><span class="mute">${R.cur+1} / ${s.items.length}</span><button class="btn main" id="rNext" ${R.cur===s.items.length-1?'disabled':''}>Келесі →</button></div></div>`;
 el.innerHTML=head+nav+card;fill(el);
 el.querySelectorAll('.nav40 button').forEach(b=>b.onclick=()=>{R.cur=+b.dataset.i;save();draw()});
 $('rPrev').onclick=()=>{R.cur--;save();draw()};$('rNext').onclick=()=>{R.cur++;save();draw();window.scrollTo(0,el.offsetTop-10)};
 if(!R.fin){bindAns(el,it,()=>R.resp[R.cur],v=>{R.resp[R.cur]=v;save()},draw);$('rEnd').onclick=confirmEnd;tick()}
 else{$('rMist').onclick=()=>{document.querySelector('#tabs button[data-t=mist]').click()};$('rAgain').onclick=()=>start(R.id);$('rBack').onclick=back}
}
function back(){clearInterval(timer);R=null;show(false);document.querySelector('#tabs button[data-t=mock]').click()}
function confirmEnd(){
 const s=setById(R.id),left=s.items.filter((x,i)=>!done(x,R.resp[i])).length;
 const box=document.createElement('div');box.className='rconf';
 box.innerHTML=`<p style="margin:0 0 8px">${left?`Жауапсыз ${left} тапсырма қалды. `:''}Сынақты аяқтайсыз ба?</p><div class="row"><button class="btn main" id="rYes">Иә, аяқтау</button><button class="btn" id="rNo">Жалғастыру</button></div>`;
 $('rEnd').parentNode.after(box);$('rNo').onclick=()=>box.remove();$('rYes').onclick=finish;
}
function finish(){
 const s=setById(R.id);R.fin=true;clearInterval(timer);const sec=Math.floor((Date.now()-R.t0)/1000);R.time=Math.floor(sec/60)+' мин '+sec%60+' с';
 const mist=st.get('fz-mist',[]);let saved=0;
 s.items.forEach((it,i)=>{if(pts(it,R.resp[i])<maxPts(it)){saved++;const key=s.id+':'+it.p;const old=mist.find(m=>m.key===key);
  if(old){old.my=R.resp[i];old.ts=Date.now();old.k=(old.k||1)+1}else mist.push({key,src:'real',set:s.id,i,my:R.resp[i],ts:Date.now(),k:1})}});
 st.set('fz-mist',mist);R.saved=saved;
 const {p,mx}=total(s);const best=st.get('fz-real-best',{});const b=best[s.id]||{p:-1,n:0};best[s.id]={p:Math.max(b.p,p),mx,n:b.n+1};st.set('fz-real-best',best);
 const hist=st.get('fz-mocks',[]);hist.push({d:new Date().toLocaleDateString('sv'),p,mx,v:s.title,id:s.id,ts:Date.now()});st.set('fz-mocks',hist.slice(-30));
 st.set('fz-real-run',null);R.cur=0;draw();window.scrollTo(0,0);
}

/* ---------- құрастырылған тапсырмалардың қателері ---------- */
function addGen(item,resp,label){
 const mist=st.get('fz-mist',[]);const key='g:'+item.q+'|'+(item.ctx||'');const old=mist.find(m=>m.key===key);
 if(old){old.my=resp&&resp.sel;old.ts=Date.now();old.k=(old.k||1)+1}else mist.push({key,src:'gen',item,my:resp&&resp.sel,label,ts:Date.now(),k:1});
 st.set('fz-mist',mist.slice(-400));
}
function genHtml(m){const it=m.item;const sel=m.my||[];let h='';
 if(it.ctx)h+=`<div class="ctx"><b>${esc(it.ctt||'')}</b><br>${esc(it.ctx)}</div>`;
 h+=`<p class="q">${esc(it.q)}</p>`;
 if(it.kind==='s'||it.kind==='m'){h+='<div class="opts">'+it.opts.map((o,i)=>{const good=it.kind==='s'?o===it.a:it.cor[i];const on=sel.includes(i);return `<div class="opt ${good?'ok':on?'bad':''}"><b>${LET[i]}</b><span>${esc(o)}</span></div>`}).join('')+'</div>'}
 else{h+='<div class="opts">'+it.lefts.map((lf,i)=>`<div class="opt ok"><b>${i+1}</b><span>${esc(lf)} → ${esc(it.rights[it.ans[i]])}${sel[i]!==it.ans[i]?' (сіз: '+(sel[i]>=0&&sel[i]!==undefined?esc(it.rights[sel[i]]):'—')+')':''}</span></div>`).join('')+'</div>'}
 return h+`<div class="sol">${esc(it.s||'')}</div>`}

/* ---------- ҚАТЕЛЕРІМ ---------- */
let MF='all';const RT={};
function mist(){
 const el=$('mist');el.innerHTML='<div class="card plain"><h2 style="margin-top:0">Қателерім</h2><p class="mute">Жүктеліп жатыр…</p></div>';
 load().catch(()=>null).then(()=>{
  let list=st.get('fz-mist',[]).map(fixI).filter(m=>m.src==='gen'||(DATA&&setById(m.set)&&setById(m.set).items[m.i]));
  const srcs=[...new Set(list.map(m=>m.src==='real'?m.set:'gen'))];
  const name=k=>k==='gen'?'Құрастырылған тапсырмалар':setById(k).title;
  const shown=list.filter(m=>MF==='all'||(m.src==='real'?m.set:'gen')===MF).sort((a,b)=>b.ts-a.ts);
  el.innerHTML=`<div class="card plain"><h2 style="margin-top:0">Қателерім</h2>
<p>Сынақтарда және жаттығуда қате немесе жартылай дұрыс шыққан барлық есеп осында жиналады. Әрқайсысын қайта шешіп көріңіз: дұрыс шешсеңіз, есеп папкадан өзі шығады.</p>
<div class="rmeta"><span>Барлығы: <b>${list.length}</b> есеп</span></div>
${list.length?`<div class="chips"><button class="chip ${MF==='all'?'on':''}" data-f="all">Барлығы (${list.length})</button>${srcs.map(k=>`<button class="chip ${MF===k?'on':''}" data-f="${esc(k)}">${esc(name(k))} (${list.filter(m=>(m.src==='real'?m.set:'gen')===k).length})</button>`).join('')}</div>
<div class="row" style="margin-top:10px"><button class="btn" id="mxClr">Папканы тазалау</button></div>`:'<p class="mute">Әзірге бос. Нағыз нұсқаны немесе құрастырылған сынақты тапсырғаннан кейін қателер осында пайда болады.</p>'}</div>
<div id="mxList">${shown.map(m=>mcard(m)).join('')}</div>`;fill(el);
  el.querySelectorAll('.chip[data-f]').forEach(b=>b.onclick=()=>{MF=b.dataset.f;mist()});
  const c=$('mxClr');if(c)c.onclick=()=>{const box=document.createElement('div');box.className='rconf';box.innerHTML='<p style="margin:0 0 8px">Папкадағы барлық есепті өшіресіз бе?</p><div class="row"><button class="btn main" id="mxY">Иә, өшіру</button><button class="btn" id="mxN">Жоқ</button></div>';c.parentNode.after(box);$('mxN').onclick=()=>box.remove();$('mxY').onclick=()=>{st.set('fz-mist',[]);mist()}};
  el.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>act(b.dataset.act,b.dataset.k));
  el.querySelectorAll('.mcard[data-rk]').forEach(card=>{const m=list.find(x=>x.key===card.dataset.rk);if(!m||!RT[m.key]||RT[m.key].done)return;const s=setById(m.set),it=s.items[m.i];
   bindAns(card,it,()=>RT[m.key].v,v=>{RT[m.key].v=v;RT[m.key].msg=''},mist)});
 });
}
function mcard(m){
 const when=new Date(m.ts).toLocaleDateString('kk-KZ');
 if(m.src==='gen')return `<div class="mcard"><div class="rmeta"><span>${esc(m.label||'Құрастырылған')}</span><span>${when}</span>${m.k>1?`<span>${m.k} рет қате</span>`:''}</div>${genHtml(m)}<div class="row"><button class="btn" data-act="del" data-k="${esc(m.key)}">Папкадан шығару</button></div></div>`;
 const s=setById(m.set),it=s.items[m.i],rt=RT[m.key];
 let h=`<div class="mcard" data-rk="${esc(m.key)}"><div class="rmeta"><span><b>${esc(s.title)}</b>, ${m.i+1}-тапсырма</span><span>${when}</span>${m.k>1?`<span>${m.k} рет қате</span>`:''}</div>${imgTag(s.id,it,(m.i+1)+'-тапсырма')}`;
 if(rt&&!rt.done){h+=`<div class="rwrap">${ansBlock(s,it,rt.v,'retry')}</div><div class="row"><button class="btn main" data-act="chk" data-k="${esc(m.key)}">Тексеру</button><button class="btn" data-act="cancel" data-k="${esc(m.key)}">Бас тарту</button></div>${rt.msg?`<div class="verdict bad">${esc(rt.msg)}</div>`:''}`}
 else if(rt&&rt.done)h+=`<div class="verdict ok">Дұрыс! Есеп папкадан шығарылды.</div><div class="sol">${esc(it.s)}</div>`;
 else{h+=`<div class="rans">Сіздің жауабыңыз: ${esc(fmtAns(it,m.my))}</div>`;
  if(m.open)h+=`<div class="rans">Дұрыс жауап: <b>${esc(fmtAns(it,it.a))}</b></div><div class="sol">${esc(it.s)}</div>`;
  h+=`<div class="row"><button class="btn main" data-act="retry" data-k="${esc(m.key)}">Қайта шешу</button><button class="btn" data-act="sol" data-k="${esc(m.key)}">${m.open?'Шешімді жасыру':'Шешімін көру'}</button><button class="btn" data-act="del" data-k="${esc(m.key)}">Папкадан шығару</button></div>`}
 return h+'</div>';
}
function act(a,key){
 const list=st.get('fz-mist',[]).map(fixI);const m=list.find(x=>x.key===key);if(!m)return mist();
 if(a==='del'){st.set('fz-mist',list.filter(x=>x.key!==key));delete RT[key]}
 else if(a==='sol'){m.open=!m.open;st.set('fz-mist',list)}
 else if(a==='retry'){const it=setById(m.set).items[m.i];RT[key]={v:it.t==='x'?it.a.map(()=>''):''}}
 else if(a==='cancel')delete RT[key];
 else if(a==='chk'){const it=setById(m.set).items[m.i];const v=RT[key].v;
  if(pts(it,v)===maxPts(it)){RT[key].done=true;mist();return setTimeout(()=>{st.set('fz-mist',st.get('fz-mist',[]).filter(x=>x.key!==key));delete RT[key];if(!$('mist').hidden)mist()},2500)}
  RT[key].msg=done(it,v)?'Әлі қате. Тағы ойланып көріңіз немесе шешімін ашыңыз.':'Алдымен жауап таңдаңыз.'}
 mist();
}

/* әкімші үшін: оқушының қателер дәптерін тек оқу режимінде көрсету */
function mistRO(el,list){
 load().catch(()=>null).then(()=>{
  list=(list||[]).map(fixI).filter(m=>m.src==='gen'||(DATA&&setById(m.set)&&setById(m.set).items[m.i])).sort((a,b)=>(b.ts||0)-(a.ts||0));
  if(!list.length){el.innerHTML='<p class="mute">Қателер дәптері бос.</p>';return}
  el.innerHTML=list.map(m=>{const when=m.ts?new Date(m.ts).toLocaleDateString('kk-KZ'):'';
   if(m.src==='gen')return `<div class="mcard"><div class="rmeta"><span>${esc(m.label||'Құрастырылған')}</span><span>${when}</span>${m.k>1?`<span>${m.k} рет қате</span>`:''}</div>${genHtml(m)}</div>`;
   const s=setById(m.set),it=s.items[m.i];
   return `<div class="mcard"><div class="rmeta"><span><b>${esc(s.title)}</b>, ${m.i+1}-тапсырма</span><span>${when}</span>${m.k>1?`<span>${m.k} рет қате</span>`:''}</div>${imgTag(s.id,it,(m.i+1)+'-тапсырма')}<div class="rans">Оқушы жауабы: ${esc(fmtAns(it,m.my))}<br>Дұрыс жауап: <b>${esc(fmtAns(it,it.a))}</b></div><details><summary>Шешімі</summary><div class="sol">${esc(it.s)}</div></details></div>`}).join('');
  fill(el);
 });
}
function preview(el,sid,i){load().then(()=>{const s=setById(sid),it=s&&s.items[i];if(!it){el.innerHTML='';return}el.innerHTML=`${imgTag(s.id,it,(i+1)+'-тапсырма')}<div class="rans">Дұрыс жауап: <b>${esc(fmtAns(it,it.a))}</b></div><div class="sol">${esc(it.s)}</div>`;fill(el)})}
window.fzReal={start,can:id=>window.fzAccess?window.fzAccess(id):true,mount,preview,mist,addGen,resume,mistRO,load,setById:id=>DATA&&setById(id),sets:()=>DATA?DATA.sets:[],total:id=>{const s=setById(id);return s?s.items.reduce((a,it)=>a+maxPts(it),0):0},done,refresh:()=>{if(!$('mist').hidden)mist()}};
})();
