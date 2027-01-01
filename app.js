(function(){
const C = window.YOK_CONFIG, COURSES = window.YOK.courses;
const $app = document.getElementById('app');
const LS = 'yok.progress.v1', AUTH = 'yok.auth.v1';
const matnBox = (h,l)=> h? `<div class="explain" style="background:var(--card);border:1px solid var(--line)"><b>📜 ${l}</b><br>${h}</div>`:'';
// Past class dates and class numbers are never shown (the app does not name classes or dates). Future dates stay.
const SD='(?:(?:Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?) \\d{1,2}|Dec(?:ember)? (?:[1-9]|1[0-7]))(?!\\d)';
const SCRUB=[
 [new RegExp('\\s*\\(\\s*'+SD+'(?:\\s*(?:,|and|to|–|-|&)\\s*'+SD+')*\\s*\\)','g'),''],
 [new RegExp('\\s*\\b(?:from|in|of|on|at) (?:the )?[Cc]lass(?:es)? \\d+(?:\\s*(?:[-–]|to|and|&)\\s*\\d+)?','g'),''],
 [new RegExp(',?\\s*(?:on |from |of |in )?'+SD+'(?:\\s*(?:,|and|to|–|-)\\s*'+SD+')*(?= class\\b)','g'),''],
 [new RegExp(',\\s*'+SD+'(?:\\s*(?:,|and|to|–|-)\\s*'+SD+')*','g'),''],
 [new RegExp('\\s+(?:on|from|of|in|since) '+SD+'(?:\\s*(?:,|and|to|–|-)\\s*'+SD+')*','g'),''],
 [new RegExp('\\b[Cc]lass(?:es)? \\d+(?:\\s*(?:[-–]|to|and|&)\\s*\\d+)?\\s*[·:]\\s*','g'),''],
 [new RegExp('\\b[Cc]lass(?:es)? \\d+(?:\\s*(?:[-–]|to|and|&)\\s*\\d+)?\\b','g'),'class'],
 [new RegExp('\\b'+SD+'\\b','g'),''],
 [/ {2,}/g,' '],[/\s+([.,;:)])/g,'$1'],[/\(\s*\)/g,''],
];
function scrub(t){ t=String(t); if(!/(?:Sep|Oct|Nov|Dec|[Cc]lass)/.test(t)) return t; for(const [r,x] of SCRUB) t=t.replace(r,x); return t; }
const esc = s => scrub(String(s==null?'':s)).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const L = 'abcdefghijklmnop';
// ---------- storage (per device) ----------
let store; try { store = JSON.parse(localStorage.getItem(LS)) || {}; } catch(e){ store = {}; }
const mem = {}; // fallback if storage is blocked
function save(){ try{ localStorage.setItem(LS, JSON.stringify(store)); }catch(e){} }
function st(id){ return store[id] || (store[id] = {w:0,r:0,s:0}); }
function record(id, ok){ const o = st(id); if(ok){o.r++; o.s++;} else {o.w++; o.s=0;} o.t = Date.now(); save(); }
const inDrill = id => { const o = store[id]; return o && o.w>0 && o.s < C.masteryStreak; };
// ---------- where you left off (per device) ----------
const POS='yok.pos.v1'; let pos; try{ pos=JSON.parse(localStorage.getItem(POS))||{}; }catch(e){ pos={}; }
function savePos(){ try{ localStorage.setItem(POS, JSON.stringify(pos)); }catch(e){} }
// ---------- content indexing ----------
function allItems(course){
  const out = [];
  (course.quizzes||[]).forEach(z => z.qs.forEach((q,i) => out.push(Object.assign({id:`${course.id}.${z.id}.${i+1}`, quiz:z.title, quizNote:z.note, course:course.id}, q))));
  (course.cards||[]).forEach((c,i) => out.push({id:`${course.id}.card.${c.id||i+1}`, t:'card', q:c.front, answer:c.back, why:c.why, src:c.src, tag:c.tag, ar:c.ar, exam:c.exam, quiz:'Flashcards', course:course.id}));
  return out;
}
COURSES.forEach(c => c.items = allItems(c));

// ---------- Matn tutor: units and practice items (English-only blanks, like the real quizzes) ----------
const MT_STOP=new Set('about after again against allah because before being between could does from have into more most other should their there these they this those through under until very were what when where which while whom will with would your that than then them such only been both each also'.split(' '));
function matnUnits(c){ const out=[]; ((c&&c.cards)||[]).forEach(k=>{ if(k.tag!=='Matn') return; const lines=[]; String(k.back||'').split('\n').forEach(l=>{ const m=l.match(/^Matn\s+(\d+)\s*:\s*(.+)$/); if(m) lines.push({n:+m[1],t:m[2].trim()}); }); if(lines.length) out.push({id:k.id,front:k.front,ar:k.ar||'',lines,why:k.why||'',src:k.src||''}); }); out.sort((x,y)=>x.lines[0].n-y.lines[0].n); return out; }
function mtSent(t){ const out=[]; let cur='', q=0, par=0; const abbr=/(?:\b(?:pg|pp|vol|no|i\.e|e\.g|al|ibn|cf|st)\.?|\d)$/i; for(let i=0;i<t.length;i++){ const ch=t[i]; cur+=ch; if(ch==='"'||ch==='“'||ch==='”') q=(ch==='“')?1:(ch==='”')?0:1-q; if(ch==='(') par++; if(ch===')') par=Math.max(0,par-1); if((ch==='.'||ch==='?'||ch==='!'||ch===';')&&!q&&!par&&/\s/.test(t[i+1]||'')&&/[A-Z"“(0-9]/.test((t.slice(i+1).trim()[0])||'')&&!(ch==='.'&&/\b(?:pg|pp|vol|no|cf|i\.e|e\.g)$/i.test(cur.slice(0,-1)))){ out.push(cur.trim()); cur=''; } } if(cur.trim()) out.push(cur.trim()); const m=[]; out.forEach(x=>{ if(m.length&&x.length<35) m[m.length-1]+=' '+x; else m.push(x); }); return m; }
function mtSections(why){ const ex=/^##\s/m.test(String(why||'')); const secs=[]; let cur=null;
  const add=l=>{ if(!cur){ cur={head:'',pts:[]}; secs.push(cur); } cur.pts.push(l); };
  String(why||'').split(/\n+/).map(x=>x.trim()).filter(Boolean).forEach(l=>{
    if(/^##\s+/.test(l)){ cur={head:l.replace(/^##\s+/,''),pts:[]}; secs.push(cur); return; }
    l=l.replace(/^[•\-–]\s*/,'');
    if(ex){ (l.length>330?mtSent(l):[l]).forEach(add); return; }
    const m=l.match(/^(Matns? [0-9][0-9\-–, and]*|[A-Z][^:.]{2,58}):\s+(.+)$/);
    if(m&&l.length>170){ cur={head:m[1],pts:mtSent(m[2])}; secs.push(cur); } else add(l); });
  return secs.filter(x=>x.pts.length); }
function mtCands(text){ const parts=text.split(/(\s+)/), idx=[]; parts.forEach((w,i)=>{ const core=w.replace(/[^\p{L}'’\-]/gu,''); if(core.length>=5&&!MT_STOP.has(core.toLowerCase())) idx.push(i); }); return {parts,idx}; }
function mtBlank(text,level){ const {parts,idx}=mtCands(text); if(!idx.length) return {html:text,answers:[],text}; const take=Math.max(1,Math.round(idx.length*[0.3,0.55,0.8][Math.min(2,Math.max(0,level-1))])); const pick=new Set(); for(let k=0;k<take;k++) pick.add(idx[Math.floor(k*idx.length/take)]);
  const answers=[]; const parts2=parts.map((w,i)=>{ if(!pick.has(i)) return {t:w}; const m=w.match(/^([^\p{L}]*)(.*?)([^\p{L}]*)$/u); answers.push(m[2]); return {pre:m[1],a:m[2],post:m[3]}; }); return {parts:parts2,answers,text}; }
function buildMatnItems(){ const c=COURSES.find(x=>x.id==='aqeedah'); if(!c) return; const units=matnUnits(c); if(!units.length) return; const lines=[]; units.forEach(u=>u.lines.forEach(l=>lines.push({n:l.n,t:l.t,u}))); const items=[];
  lines.forEach(l=>{ const {parts,idx}=mtCands(l.t); if(!idx.length) return; const k=idx.length>=5?2:1; const pick=[]; for(let j=0;j<k;j++) pick.push(idx[Math.floor((j+0.5)*idx.length/k)]); const ans=[]; const q=parts.map((w,i)=>{ if(pick.indexOf(i)<0) return w; const m=w.match(/^([^\p{L}]*)(.*?)([^\p{L}]*)$/u); ans.push(m[2]); return m[1]+'______'+m[3]; }).join('');
    const a=ans.join(', '); items.push({id:`aqeedah.mtf.${l.n}`,t:'fill',q:`Matn ${l.n}: ${q}`+(ans.length>1?' (two blanks, separate with a comma)':''),answer:a,accept:[a],why:`Matn ${l.n}: ${l.t}`,src:l.u.src||'Aqeedah class guides',quiz:'Matn tutor: word for word',course:'aqeedah'}); });
  const heads=units.map(u=>({u,topic:String(u.front).replace(/^Matn[^:]*:\s*/,'')}));
  heads.forEach((h,hi)=>{ const own=h.u.lines[0]; const others=lines.filter(l=>l.u!==h.u&&l.t.length<150); if(others.length<3) return; const rot=[]; for(let j=1;rot.length<3&&j<others.length*2;j++){ const o=others[(hi*7+j*5)%others.length]; if(!rot.some(x=>x.u===o.u)) rot.push(o); } if(rot.length<3) return; const short=t=>t.length>140?t.slice(0,140).replace(/\s\S*$/,'')+'…':t; const opts=[short(own.t)].concat(rot.map(o=>short(o.t))); const order=[0,1,2,3].sort((a,b)=>((a*5+hi*3)%7)-((b*5+hi*3)%7)); const ans=order.indexOf(0);
    items.push({id:`aqeedah.mtm.${hi+1}`,t:'mcq',q:`Which matn teaches this idea: ${h.topic}?`,opts:order.map(o=>opts[o]),ans:[ans],why:h.u.why||`Matn ${own.n}: ${own.t}`,src:h.u.src||'Aqeedah class guides',quiz:'Matn tutor: meaning',course:'aqeedah'}); });
  const corpus=' '+cnorm(lines.map(l=>l.t).join(' ')+' '+c.items.filter(i=>i.quiz&&i.t!=='card').map(i=>(i.q||'')+' '+(i.opts||[]).join(' ')+' '+(i.answer||'')).join(' '))+' '; const terms=(c.cards||[]).filter(k=>k.tag==='Arabic term'&&k.front&&k.back&&cnorm(k.front).length>=4&&corpus.indexOf(' '+cnorm(k.front)+' ')>=0); const fs=t=>{ const x=String(t).replace(/\s+/g,' ').trim(); const m=x.match(/^.*?[.!?](?=\s|$)/); return (m?m[0]:x).slice(0,130); };
  const pool=(c.cards||[]).filter(k=>k.tag==='Arabic term'&&k.front&&k.back); terms.forEach((k,ti)=>{ const others=pool.filter(o=>o.front!==k.front&&fs(o.back)!==fs(k.back)); if(others.length<3) return; const ds=[others[(ti*3)%others.length],others[(ti*3+1)%others.length],others[(ti*3+2)%others.length]]; const arAdd=k.ar?` (${k.ar})`:'';
    const opts=[fs(k.back)].concat(ds.map(o=>fs(o.back))); const order=[0,1,2,3].sort((a,b)=>((a*3+ti)%5)-((b*3+ti)%5));
    items.push({id:`aqeedah.mtk.${ti+1}`,t:'mcq',q:`What does "${k.front}"${arAdd} mean?`,opts:order.map(o=>opts[o]),ans:[order.indexOf(0)],why:`${k.front}: ${k.back}`,src:k.src||'Class terms',quiz:'Matn tutor: key words',course:'aqeedah'});
    const cf=t=>String(t).replace(/\s*\([^)]*\)/g,'').trim(); const opts2=[cf(k.front)].concat(ds.map(o=>cf(o.front))); const ord2=[0,1,2,3].sort((a,b)=>((a*5+ti*2)%7)-((b*5+ti*2)%7));
    items.push({id:`aqeedah.mtr.${ti+1}`,t:'mcq',q:`Which Arabic word means: ${fs(k.back)}`,opts:ord2.map(o=>opts2[o]),ans:[ord2.indexOf(0)],why:`${k.front}${arAdd}: ${k.back}`,src:k.src||'Class terms',quiz:'Matn tutor: key words',course:'aqeedah'}); });
  c.items=c.items.concat(items); }
const itemById = {}; COURSES.forEach(c => c.items.forEach(i => itemById[i.id]=i));
// ---------- gate ----------
async function sha(s){ const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''); }
function authed(){ try{ return C.passwordHash && localStorage.getItem(AUTH) === C.passwordHash; }catch(e){ return false; } }
function gate(msg){
  $app.innerHTML = `<div style="padding-top:8vh;text-align:center"><svg class="logo" viewBox="0 0 120 100" role="img" aria-label="Balance scale"><g fill="none" stroke="#3A5A88" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M60 14v66M30 22l60-6"/><path d="M14 56l16-34 16 34M14 56a16 8 0 0 0 32 0z" fill="#BCD0E6"/><path d="M74 52l16-36 16 36M74 52a16 8 0 0 0 32 0z" fill="#BCD0E6"/><path d="M44 86h32M50 80h20"/></g><circle cx="30" cy="54" r="4" fill="#D98A86"/><circle cx="60" cy="14" r="3" fill="#3A5A88"/></svg><h1>${esc(C.appName)}</h1><p class="mut">For YOK students only</p><hr class="rule">
  <div class="card">${C.passwordHash? `<div style="display:flex;gap:8px;align-items:stretch"><input id="pw" type="password" placeholder="Enter class password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" style="flex:1;min-width:0"><button type="button" class="btn s" id="eye" aria-label="Show password" aria-pressed="false" style="width:auto;padding:0 14px">👁 Show</button></div><div style="height:10px"></div><button class="btn p" id="go">Open the app</button><p id="err" class="mut" style="color:var(--bad)">${esc(msg||'')}</p>` : `<p><b>Password not set yet.</b></p><p class="mut">The app owner needs to add a password hash in <code>data/config.js</code> (see README).</p>`}</div>
  ${installCard(true)}<p class="mut" style="font-size:.88rem">This is a private study aid made by a student for personal use. It is <b>not affiliated with, endorsed by, or an official resource of Jannah Institute</b>. It is shared only with students registered in the Year of Knowledge program. Please share it only with registered YOK sisters, for example in the YOK Telegram group.</p><p class="mut" style="font-size:.78rem">The password is a light gate to keep casual visitors out, not strong security.</p></div>`;
  const go = async()=>{ const h = await sha(C.salt+':'+document.getElementById('pw').value.trim().toLowerCase()); if(h===C.passwordHash){ try{localStorage.setItem(AUTH,h);}catch(e){} home(); } else gate('Wrong password. Try again.'); };
  wireInstall(); const eye=document.getElementById('eye'); if(eye) eye.onclick=()=>{ const i=document.getElementById('pw'), show=i.type==='password'; i.type=show?'text':'password'; eye.textContent=show?'🙈 Hide':'👁 Show'; eye.setAttribute('aria-pressed',show); eye.setAttribute('aria-label',show?'Hide password':'Show password'); i.focus(); };
  const b = document.getElementById('go'); if(b){ b.onclick=go; document.getElementById('pw').addEventListener('keydown',e=>{if(e.key==='Enter')go();}); }
}
// ---------- UI helpers ----------
// ---- Back and resume: bottom bar, phone Back button, remembered scroll ----
const trail=[], scrollMem={}; let navSfx='', navGoingBack=false, navWentBack=false, curTitle=null, curBack=null, navLeaving=false;
function navAfterShell(title0,back,tab){ const title=title0+navSfx; navSfx='';
  if(curTitle!=null) scrollMem[curTitle]=window.__lastY||0;
  const isHome0=(tab==='home'&&!back);
  if(isHome0){ trail.length=0; trail.push(title); navGoingBack=false; }
  else if(navWentBack){ navGoingBack=true; if(trail.length>1) trail.pop(); if(trail[trail.length-1]!==title) trail.push(title); }
  else if(trail[trail.length-1]!==title||true){ if(trail[trail.length-1]!==title) trail.push(title); else trail[trail.length-1]=title; }
  navWentBack=false; if(trail.length>30) trail.shift();
  curTitle=title; curBack=back||null;
  const isHome=(tab==='home'&&!back), prev=((back&&back.label)||(trail.length>1&&trail[trail.length-2])||'Home').replace(/\u0001s$/,'');
  let bar=document.getElementById('bbar'); if(!bar){ bar=document.createElement('div'); bar.id='bbar'; document.body.appendChild(bar); }
  let html='';
  if(isHome){ html=''; bar._go=null; /* Home already shows the Your next step card */
  } else { html=''; /* Option B: no floating pill; the ‹ arrow in the page header goes back */ }
  bar.innerHTML=html; bar.hidden=!html; document.body.classList.toggle('hasbar',!!html);
  const g=document.getElementById('bb-go'); if(g) g.onclick=()=>bar._go&&bar._go();
  const b=document.getElementById('bb-back'); if(b) b.onclick=()=>{ navWentBack=true; back(); }; const tb=document.getElementById('bk'); if(tb) tb.onclick=()=>{ navWentBack=true; back(); };
}
window.addEventListener('scroll',()=>{ window.__lastY=window.scrollY; },{passive:true});
function leaveAsk(){ if(document.getElementById('leaveq')) return; const d=document.createElement('div'); d.id='leaveq'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true');
  d.innerHTML='<div class="sheet-bg"></div><div class="sheet-body" style="max-height:none"><h2 style="margin-top:0">Leave the app?</h2><p>You are on the Home screen. Your place is saved, so you can come back any time.</p><button type="button" class="btn p" id="lv-stay">Stay</button><button type="button" class="btn s" id="lv-go">Leave</button></div>';
  document.body.appendChild(d); document.getElementById('lv-stay').focus(); document.getElementById('lv-stay').onclick=()=>d.remove(); d.querySelector('.sheet-bg').onclick=()=>d.remove();
  document.getElementById('lv-go').onclick=()=>{ navLeaving=true; d.remove(); history.back(); }; }
try{ history.pushState({yok:1},''); window.addEventListener('popstate',()=>{ if(navLeaving) return; history.pushState({yok:1},'');
  const lq=document.getElementById('leaveq'); if(lq){ lq.remove(); return; }
  if(document.getElementById('sheet')){ closeSheet(); return; }
  if(curBack){ navWentBack=true; curBack(); return; }
  if(authed()) leaveAsk(); }); }catch(e){}
// ---- Floating "Top" button for pages and sheets ----
(function(){ const t=document.createElement('button'); t.type='button'; t.id='totop'; t.hidden=true; t.setAttribute('aria-label','Back to the top'); t.textContent='↑ Top'; document.body.appendChild(t);
  const upd=()=>{ const sb=document.querySelector('#sheet .sheet-body'); const y=sb?sb.scrollTop:window.scrollY; t.hidden=y<500; };
  t.onclick=()=>{ const sb=document.querySelector('#sheet .sheet-body'); let rm=false; try{ rm=matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){} const o={top:0,behavior:rm?'auto':'smooth'}; if(sb) sb.scrollTo(o); else window.scrollTo(o); };
  window.addEventListener('scroll',upd,{passive:true}); document.addEventListener('scroll',upd,true); setInterval(upd,700); })();
function shell(title, body, back, tab){
  $app.innerHTML = `<div class="top">${back?`<button class="back" id="bk" aria-label="Back">‹</button>`:''}<div class="title">${esc(title)}</div></div>${body}`
    + `<div class="mut" style="text-align:center;font-size:.82rem;margin-top:18px">Private student study aid · not affiliated with Jannah Institute<br>Found a mistake or something not working? Message Ināyah Inābah on Telegram: <a href="https://t.me/inayahinabah786" target="_blank" rel="noopener" style="color:var(--acc);font-weight:700">@inayahinabah786</a></div><div class="nav"><button data-n="home" class="${tab==='home'?'on':''}">🏠<br>Home</button><button data-n="drillall" class="${tab==='drillall'?'on':''}">🪔<br>Review${totalDrill()?` (${totalDrill()})`:''}</button><button data-n="cal" class="${tab==='cal'?'on':''}">📅<br>Calendar</button><button data-n="about" class="${tab==='about'?'on':''}">ℹ️<br>About</button></div>`;
  if(back) document.getElementById('bk').onclick = back;
  navAfterShell(title,back,tab);
  $app.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>({home,drillall:()=>drillList(null),cal:calendarPage,about})[b.dataset.n]());
  rtlPass();
  window.scrollTo(0,navGoingBack?(scrollMem[title]||0):0); navGoingBack=false;
}
// Right-align Arabic text blocks (leaf elements that are mostly Arabic script).
function rtlPass(){
  const AR=/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/g, LT=/[A-Za-z]/g;
  $app.querySelectorAll('div,p,li,span,b,i,td,summary').forEach(el=>{
    if([...el.children].some(ch=>!/^(BR|B|I|EM|SPAN)$/.test(ch.tagName)&&el.children.length)) return;
    const t=el.textContent||''; const a=(t.match(AR)||[]).length; if(!a) return;
    const l=(t.match(LT)||[]).length; if(a<l) return;
    el.setAttribute('dir','rtl'); el.style.textAlign='right'; el.classList.add('ar');
  });
}
const baseShell = shell;
const totalDrill = () => COURSES.reduce((n,c)=>n+c.items.filter(i=>inDrill(i.id)).length,0);
const pct = (a,b)=> b? Math.round(100*a/b):0;
function courseStats(c){ const done = c.items.filter(i=>store[i.id] && store[i.id].r+store[i.id].w>0).length; return {done, total:c.items.length, drill:c.items.filter(i=>inDrill(i.id)).length}; }
const HERO='yok.hero.hidden';
function heroHidden(){ try{return localStorage.getItem(HERO)==='1';}catch(e){return false;} }
// ---------- screens ----------
const EXAMS={quran:'Sun, Jan 31',hadith:'Tue, Feb 2',fiqh:'Thu, Feb 4',aqeedah:'Sat, Feb 6'};
function isDef(i){ return (i.t==='card'&&i.tag==='Definition')||(i.t==='recall'&&(i.id.includes('.d.')||(!i.id.includes('.w.')&&/\bdefine\b|^definition/i.test(i.q||'')))); }
function examGuide(){
  return `<details class="card" style="border-color:var(--acc)"><summary><b>📝 How the final exam works</b> <span class="mut">(tap to open)</span></summary>
  <p class="mut" style="font-size:.85rem">From the Student Hub talk (Dec 7).</p>
  <ul style="padding-left:1.2em">
  <li><b>Same format as your quizzes, just longer</b>: true/false, fill in the blank, multiple choice, matching, definitions, and a few short answers (not many).</li>
  <li><b>Most questions are worth 2 to 3 marks</b>; a short answer can be worth up to 5. Each final is out of 100.</li>
  <li><b>Many questions are recycled or reworded from the quizzes.</b> Re-read the answer key even when you got full marks, and memorize the definitions.</li>
  <li><b>Definitions</b> (especially Fiqh and Qur'anic Sciences) are the ones your teacher pointed out. The number one Qur'anic Sciences question: define the Qur'an.</li>
  <li><b>Slides first</b>: the slides show what the teacher wants you to know. Textbook second.</li>
  <li><b>Bonus reflection question, last on every exam</b>: write it ahead of time and keep it in your own document. The prompt: "In 3-5 sentences, please explain how the subject this semester has inspired change in your life." Up to 5 bonus marks, never above 100%. Draft yours on each course page.</li>
  <li><b>During the exam</b>: message your TA in the Zoom chat (do not unmute or raise your hand). She cannot answer exam questions but can clarify wording. If a marked answer looks right, ask your TA to re-check it.</li>
  <li><b>When</b> (live, proctored, 9:00 to 11:00 AM CT): Qur'anic Sciences Sun Jan 31, Hadith Tue Feb 2, Fiqh Thu Feb 4, Aqeedah Sat Feb 6. Alternative time 6 PM CT the same day; request it through the form in the student portal. Tazkiyah has no final exam: it is assessed through assignments that ask for reflection and understanding of the readings and class.</li></ul></details>`;
}
// ---- Du'a card with Listen and learn (word audio from Quran.com, Alafasy; texts checked on Quran.com) ----
const DUA_WORDS=[{ar:'وَقُل',tr:'waqul',en:'and say',f:'016'},{ar:'رَّبِّ',tr:'rabbi',en:'My Lord',f:'017'},{ar:'زِدْنِى',tr:"zid'nī",en:'increase me',f:'018'},{ar:'عِلْمًا',tr:"ʿil'man",en:'in knowledge',f:'019'}];
let duaAudio=null, duaRun=0;
function duaStop(){ duaRun++; clearInterval(duaTimer); if(duaAudio){ try{duaAudio.pause();}catch(e){} duaAudio=null; } document.querySelectorAll('.dw.on').forEach(x=>x.classList.remove('on')); document.querySelectorAll('[data-ll="listen-ar"]').forEach(x=>x.textContent='🔊 Hear it word by word'); document.querySelectorAll('[data-ll="verse"]').forEach(x=>x.textContent='🎧 Hear the whole verse'); }
// Word timings (ms) for Ta-Ha 20:114 in the al-Afasy recitation, from the Quran.com segments API (words 14-17 of the verse).
const DUA_SEG=[[13640,14330],[14340,14970],[14980,15970],[15980,17270]];
let duaTimer=null;
function duaPlay(idx){ // idx: one word, or -1 for all four words in turn. One recording, so tiles and sound always match.
  duaStop(); const run=++duaRun;
  const from=idx<0?0:idx, to=idx<0?DUA_SEG.length-1:idx, t0=DUA_SEG[from][0], t1=DUA_SEG[to][1]+120;
  if(idx<0) document.querySelectorAll('[data-ll="listen-ar"]').forEach(x=>x.textContent='⏹ Stop');
  const au=new Audio('https://verses.quran.com/Alafasy/mp3/020114.mp3'); duaAudio=au;
  const fail=m=>{ duaStop(); document.querySelectorAll('.dmsg').forEach(x=>x.textContent=m); };
  au.onerror=()=>fail('The audio could not load. The words above are still here to read.');
  let started=false;
  const go=()=>{ if(started||run!==duaRun) return; started=true; try{au.currentTime=t0/1000;}catch(e){}
    au.play().catch(()=>fail('Tap again to start the audio.'));
    clearInterval(duaTimer); duaTimer=setInterval(()=>{ if(run!==duaRun){ clearInterval(duaTimer); return; }
      const t=au.currentTime*1000; let w=from; for(let i=from;i<=to;i++) if(t>=DUA_SEG[i][0]-30) w=i;
      document.querySelectorAll('.dw').forEach(x=>x.classList.toggle('on',+x.dataset.i===w));
      if(t>=t1||au.ended){ clearInterval(duaTimer); duaStop(); } },40); };
  au.addEventListener('loadedmetadata',go); au.addEventListener('canplay',go); au.load();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-ll]'); if(!b) return; const k=b.dataset.ll;
  document.querySelectorAll('.dmsg').forEach(x=>x.textContent='');
  if(k==='listen-ar'){ if(duaAudio&&b.textContent.indexOf('Stop')>=0) duaStop(); else duaPlay(-1); }
  else if(k==='word'){ duaPlay(+b.dataset.i); }
  else if(k==='verse'){ if(duaAudio&&b.textContent.indexOf('Stop')>=0){ duaStop(); return; } duaStop(); b.textContent='⏹ Stop'; const au=new Audio('https://verses.quran.com/Alafasy/mp3/020114.mp3'); duaAudio=au; au.onended=()=>duaStop(); au.onerror=()=>{ duaStop(); document.querySelectorAll('.dmsg').forEach(x=>x.textContent='The audio could not load. The words above are still here to read.'); }; au.play().catch(()=>{ duaStop(); }); }
});
function duaCard(){
  return `<div class="card duacard"><div class="mut" style="font-size:.88rem;letter-spacing:.04em;text-transform:uppercase;text-align:center">Before you study: a du'a</div>
  <div class="dwords" dir="rtl">${DUA_WORDS.map((w,i)=>`<button type="button" class="dw" data-ll="word" data-i="${i}" aria-label="Hear ${w.tr}, ${w.en}"><span class="ar" lang="ar">${w.ar}</span><span class="dtr">${w.tr}</span><span class="den">${w.en}</span></button>`).join('')}</div>
  <div style="text-align:center;font-size:1.02em"><i>"My Lord, increase me in knowledge."</i></div>
  <div class="qact"><button type="button" class="btn p" data-ll="listen-ar">🔊 Hear it word by word</button><button type="button" class="btn s" data-ll="verse">🎧 Hear the whole verse</button></div>
  <div class="mut dmsg" role="status" style="text-align:center;font-size:.85rem"></div>
  <div class="mut" style="font-size:.8rem;margin-top:4px;text-align:center"><span class="vref">Surah Ta-Ha 20:114</span> (Sahih International). Words and meanings from Quran.com; whole verse recited by Mishary Rashid al-Afasy.</div></div>`;
}
// ---- Lamp of light: fills as you learn. The light only grows; it never dims. ----
function lightPct(items){ const n=items.length||1; return Math.round(100*items.filter(i=>store[i.id]&&store[i.id].r>0).length/n); }
const RAY_ANG=[0,180,-35,-145,35,145,-15,-165,15,165,-55,-125];
function lampSVG(pct,size,id){
  const p=Math.max(0,Math.min(100,pct)), y=78-(p/100)*50, op=(0.15+0.85*p/100).toFixed(2);
  const nr=p===0?0:Math.min(12,2+Math.floor(p/9)), len=5+p*0.14, ro=(0.45+0.55*p/100).toFixed(2);
  let rays=''; for(let k=0;k<nr;k++){ const a=RAY_ANG[k]*Math.PI/180, r0=29, r1=r0+len, cx=40, cy=52; rays+=`<line x1="${(cx+r0*Math.cos(a)).toFixed(1)}" y1="${(cy+r0*Math.sin(a)).toFixed(1)}" x2="${(cx+r1*Math.cos(a)).toFixed(1)}" y2="${(cy+r1*Math.sin(a)).toFixed(1)}"/>`; }
  const star=(x,yy,r)=>`<path class="sp" d="M${x} ${yy-r}Q${x} ${yy} ${x+r} ${yy}Q${x} ${yy} ${x} ${yy+r}Q${x} ${yy} ${x-r} ${yy}Q${x} ${yy} ${x} ${yy-r}z" fill="#F2B84B"/>`;
  const spark=p>=100?star(4,18,5)+star(76,14,4)+star(2,70,3.5)+star(78,66,5):'';
  return `<svg class="lamp" width="${size}" height="${Math.round(size*1.25)}" viewBox="-14 -9 108 135" role="img" aria-label="Lamp of light, ${p} percent lit"><defs><clipPath id="lc${id}"><path d="M24 28h32l6 30a22 22 0 0 1-44 0z"/></clipPath><radialGradient id="lg${id}"><stop offset="0" stop-color="#FFE9A8"/><stop offset="1" stop-color="#F2B84B"/></radialGradient><radialGradient id="lh${id}"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".95"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>
  <circle cx="40" cy="52" r="${(26+p*0.34).toFixed(1)}" fill="url(#lh${id})" opacity="${(p/100*0.9).toFixed(2)}"/>
  <g stroke="#F2B84B" stroke-width="${p>=60?2.4:1.8}" stroke-linecap="round" opacity="${ro}">${rays}</g>${spark}
  <path d="M40 6v8M34 14h12M28 20q12-10 24 0v8H28z" fill="none" stroke="#3A5A88" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M24 28h32l6 30a22 22 0 0 1-44 0z" fill="#FFFDF9" stroke="#3A5A88" stroke-width="2.2" stroke-linejoin="round"/>
  <g clip-path="url(#lc${id})"><rect class="lfill" x="10" y="${y}" width="60" height="60" fill="url(#lg${id})" opacity="${op}"/></g>
  <path d="M30 80h20l3 8H27z" fill="#BCD0E6" stroke="#3A5A88" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
}
let lastRe=null;
function backList(c){ const r=lastRe; const f=()=>{ course(c.id); if(r) r.fn(); }; if(r) f.label=r.label; return f; }
function openSheet(title,html,backLabel){
  closeSheet();
  const d=document.createElement('div'); d.id='sheet'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true'); d.setAttribute('aria-label',title);
  d.innerHTML=`<div class="sheet-bg"></div><div class="sheet-body"><button class="pillbtn" id="sheet-x">← Back to ${esc(backLabel||'Home')}</button><h2 style="margin-top:8px">${esc(title)}</h2>${html}</div>`;
  document.body.appendChild(d); document.body.classList.add('sheet-open');
  d.querySelector('.sheet-bg').onclick=closeSheet; document.getElementById('sheet-x').onclick=closeSheet; document.getElementById('sheet-x').focus();
  document.addEventListener('keydown',sheetEsc);
}
function sheetEsc(e){ if(e.key==='Escape') closeSheet(); }
function closeSheet(){ const d=document.getElementById('sheet'); if(d) d.remove(); document.body.classList.remove('sheet-open'); document.removeEventListener('keydown',sheetEsc); }
function nextStep(){
  let best=null; COURSES.forEach(c=>{ const k=pos.last&&pos.last[c.id], p=k&&pos[k]; if(p&&p.n>0&&p.n<p.ids.length&&(!best||(p.t||0)>(best.p.t||0))) best={c,k,p}; });
  if(best){ const z=best.k.split(':')[1]; return {label:'Continue where you left off', title:`${best.c.name}, question ${best.p.n+1} of ${best.p.ids.length}`, go:()=>{ course(best.c.id); const b=document.querySelector(`[data-z="${z}"]:not([data-f])`); if(b) b.click(); }}; }
  const fresh=COURSES.filter(c=>c.items.length&&courseStats(c).done===0)[0] || COURSES.slice().sort((a,b)=>lightPct(a.items)-lightPct(b.items)).filter(c=>c.items.length)[0];
  return {label:'Bismillah, begin here', title:fresh?`${fresh.name}: ${fresh.sub||'start a lesson'}`:'Pick a course', go:()=>fresh&&course(fresh.id)};
}
function introText(){ return `<p>Your private space to quiz yourself on what we've covered, learn <i>why</i> each answer is right or wrong, and revisit what you'd like to review.</p>
  <ul style="padding-left:1.2em"><li><b>Pick any course</b> and any section, in any order. Go back whenever you wish.</li><li><b>📖 Study</b>: after each answer you see why the right option is right and why every wrong option is wrong.</li><li><b>🪔 Review</b>: questions you'd like another look at are gathered gently here, and they clear as you get them right (${C.masteryStreak} times in a row).</li><li><b>Tazkiyah</b> has no quizzes or final: it uses notes, cards and reflection.</li></ul>
  <p class="mut" style="font-size:.88rem">Sources, updates and the not-affiliated note are under About.</p>`; }
// ---------- install card ----------
let deferredInstall=null; window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); deferredInstall=e; const c=document.getElementById('inst'); if(c){ c.outerHTML=installCard(c.tagName==='DETAILS'); wireInstall(); } });
window.addEventListener('appinstalled',()=>{ deferredInstall=null; const c=document.getElementById('inst'); if(c) c.remove(); });
function isInstalled(){ return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true; }
function installCard(gateMode){ let off=false; try{ off=localStorage.getItem('yok.installoff')==='1'; }catch(e){}
  if(isInstalled()||(off&&!gateMode)||!/^https?:$/.test(location.protocol)) return '';
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  const body=deferredInstall? `<button class="btn p" id="inst-go">Put this app on my phone</button>`
    : ios? `<ol style="margin:.4em 0 .6em;padding-left:1.3em"><li>Tap the <b>Share</b> button (the square with an arrow) at the bottom of Safari.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. The app now opens like any other app.</li></ol>`
    : `<ol style="margin:.4em 0 .6em;padding-left:1.3em"><li>If you opened this link inside another app (such as Telegram or WhatsApp), tap the three dots and choose <b>Open in Chrome</b> first.</li><li>In Chrome, open the menu (the three dots).</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Tap <b>Install</b>. The app now opens like any other app.</li></ol>`;
  if(gateMode) return `<details class="card" id="inst"><summary><b>📱 Put this app on your phone</b> <span class="mut">(tap to see how)</span></summary><p class="mut" style="margin:.5em 0 .3em">One tap to open it next time. Free, and it takes a few seconds.</p>${body}</details>`;
  return `<div class="card" id="inst" style="border-color:var(--acc)"><b>📱 Keep this on your phone</b><p class="mut" style="margin:.3em 0 .6em">One tap to open it, with no link to hunt for. It is free and takes a few seconds.</p>${body}<div class="qact"><button class="btn s" id="inst-no">Not now</button></div></div>`; }
function wireInstall(){ const g=document.getElementById('inst-go'); if(g) g.onclick=async()=>{ if(!deferredInstall) return; deferredInstall.prompt(); try{ await deferredInstall.userChoice; }catch(e){} deferredInstall=null; const c=document.getElementById('inst'); if(c) c.remove(); };
  const n=document.getElementById('inst-no'); if(n) n.onclick=()=>{ try{ localStorage.setItem('yok.installoff','1'); }catch(e){} const c=document.getElementById('inst'); if(c) c.remove(); }; }
function home(){
  const all=COURSES.flatMap(c=>c.items), lit=lightPct(all), ns=nextStep();
  const dr=COURSES.map(c=>({c,n:c.items.filter(i=>inDrill(i.id)).length})).filter(x=>x.n);
  const intro=heroHidden()?'':`<div class="card introbox"><b>Welcome, Dear Sister 🌿</b><p style="margin:.3em 0">Take it one small step at a time. There is no rush and no pressure.</p><div class="qact"><button class="btn s" id="rm">How this app works</button><button class="btn s" id="hh">Hide this note</button></div></div>`;
  const dr_html=dr.length?`<div class="card"><h2 style="margin-top:0">🪔 Worth another look</h2><p class="mut" style="margin-top:0">A few questions you may want to revisit. No rush, and they clear as you get them right.</p>${dr.map(x=>`<button class="btn" data-dr="${x.c.id}">${esc(x.c.name)} <small>${x.n} to revisit</small></button>`).join('')}</div>`:'';
  shell('', `<a class="skip" href="#main">Skip to courses</a>
  <div class="hero2"><div class="lampwrap">${lampSVG(lit,92,'h')}</div><h1>${esc(C.appName)}</h1><p style="margin:0 0 6px;font-weight:700;font-size:1.2rem;letter-spacing:.04em;color:var(--acc)">YOK 26/27</p><p class="mut" style="margin:0">A free study companion for YOK sisters: quiz yourself, learn why each answer is right, and review at your own pace.</p><div class="mut" style="font-size:.9rem;margin-top:4px">The more you learn, the more your light grows.<br>${lit>0?`Your lamp is ${lit}% full.`:'Your lamp is ready to be lit.'}</div></div>
  <button class="next" id="nx"><small>Your next step</small><b>${esc(ns.label)}</b><span>${esc(ns.title)}</span></button>
  ${installCard()}
  ${duaCard()}
  ${intro}${heroHidden()?`<p class="mut"><a href="#" id="hs">Show the welcome note</a></p>`:''}
  ${dr_html}
  <h2 id="main">Choose a door</h2><p class="mut" style="margin-top:0">Each door opens a course. Go in any order you like.</p><div class="grid doorgrid">`+
    COURSES.map(c=>{ const s=courseStats(c); const lp=lightPct(c.items); return `<button class="btn courseb doortile" data-c="${c.id}"><span class="cl">${lampSVG(lp,34,'c'+c.id)}</span><span><b>${c.icon||''} ${esc(c.name)}</b> <small>${esc(c.sub||'')}</small><span class="bar" style="display:block;margin:8px 0 4px"><i style="width:${lp}%"></i></span><small>${lp>0?`Light ${lp}% · ${s.done} of ${s.total} tried`:'Not started yet. Tap to begin'}</small></span></button>`; }).join('')+`</div>`
  +`${examGuide()}`, null, 'home');
  $app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>course(b.dataset.c));
  $app.querySelectorAll('[data-dr]').forEach(b=>b.onclick=()=>drillList(b.dataset.dr));
  document.getElementById('nx').onclick=ns.go;
  wireInstall();
  const rm=document.getElementById('rm'); if(rm) rm.onclick=()=>openSheet('About this app',introText(),'Home');
  const hh=document.getElementById('hh'); if(hh) hh.onclick=()=>{ try{localStorage.setItem(HERO,'1');}catch(e){} home(); };
  const hs=document.getElementById('hs'); if(hs) hs.onclick=e=>{ e.preventDefault(); try{localStorage.removeItem(HERO);}catch(x){} home(); };
}
// (second scroll-up button removed: the '↑ Top' pill is the only one)
// ---- Doors by topic ----
const dnorm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[ʿʾ’'`]/g,'');
function doorsFor(c){
  if(c._doors) return c._doors; const defs=(YOK.doors||{})[c.id]; if(!defs) return null;
  const res=defs.map(d=>({d,re:d.kw?new RegExp(dnorm(d.kw),'g'):null,cards:[],qs:[]}));
  const surahD=res.find(r=>r.d.surah), examD=res.find(r=>r.d.exam)||res[res.length-1];
  c.items.forEach(i=>{
    const z=i.id.split('.')[1]||''; let to;
    if(i.tag==='📖 Essential surahs'||/^es/.test(z)) to=surahD||examD;
    else if((i.tag||'').startsWith('⭐')||/^(w|d)$/.test(z)||isDef(i)) to=examD;
    else { const t=dnorm([i.q,(i.opts||[]).join(' '),i.answer].join(' ')); let bs=0; res.forEach(r=>{ if(!r.re) return; const n=(t.match(r.re)||[]).length; if(n>bs){bs=n;to=r;} }); if(!to) to=examD; }
    (i.t==='card'?to.cards:to.qs).push(i);
  });
  return c._doors=res;
}
function doorUnits(c,r){ return r.d.notes.map(k=>c.notes[k]).filter(Boolean).map(n=>({head:n.title,sub:n.sub,full:n.body,pts:splitPoints(n.body),src:n.src})); }
function openDoor(c,r){
  const units=doorUnits(c,r), np=units.reduce((a,u)=>a+u.pts.length,0), isEx=!!r.d.exam;
  const btn=(k,cls,txt)=>`<button type="button" class="btn ${cls}" data-dp="${k}" style="margin-bottom:10px">${txt}</button>`;
  let h=`<p class="mut" style="margin-top:0">${isEx?'Must Knows, definitions, written answers and anything that does not belong to one topic. Choose how you would like to study it.':'Choose how you would like to study this topic. Start anywhere.'}</p>`;
  if(np) h+=btn('learn','p',`📖 Learn it<br><small>${np} points, one at a time</small>`);
  if(r.cards.length) h+=btn('flash',np?'s':'p',`🃏 Flashcards<br><small>${r.cards.length} ${r.cards.length===1?'card':'cards'}</small>`);
  if(r.qs.length) h+=btn('quiz','s',`❓ Quiz me<br><small>${r.qs.length} ${r.qs.length===1?'question':'questions'}</small>`);
  if(!np&&!r.cards.length&&!r.qs.length) h+='<p class="mut">Nothing here yet. It grows as the classes move on.</p>';
  openSheet(dtitle(r.d.t),h,c.name);
  document.querySelectorAll('#sheet [data-dp]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.dp; closeSheet(); window.__fresh=true;
    if(k==='learn'){ const learn=()=>deckPage(c,'door-'+r.d.id,r.d.t,'Swipe or tap Next to go one point at a time, or switch to Full text.',units,learn); learn(); }
    else session(c, k==='flash'?r.cards:r.qs, true, ()=>course(c.id), 'Study');
  });
}
const dtitle=t=>t;
function zLabel(c,lz){ const nm={all:'Mix everything',cards:'Flashcards',know:"Shaykah's Must Knows",defs:'Definitions',terms:'Key terms',surahs:'Essential surahs'}; const a=String(lz).split('@'); let t=nm[a[0]]||a[0];
  if(a[1]){ const DR0=c.id!=='companions'?doorsFor(c):null; const r=DR0&&DR0.find(x=>x.d.id===a[1]); if(r) t+=': '+r.d.t; } return t; }
function course(id){ try{ localStorage.setItem('yok.lastcourse',id); }catch(e){}
  const c = COURSES.find(x=>x.id===id), s=courseStats(c);
  const resumeTxt=z=>{ const p=pos[c.id+':'+z]; return p&&p.n>0&&p.n<p.ids.length? `<br><span class="badge">▶ resume at question ${p.n+1} of ${p.ids.length}</span>`:''; };
  let b = c.blurb?`<p class="mut">${esc(c.blurb)}</p>`:'';
  const lastKey=pos.last&&pos.last[c.id], lp=lastKey&&pos[lastKey];
  if(lp&&lp.n>0&&lp.n<lp.ids.length){ const lz=lastKey.split(':')[1]; const zt=(c.quizzes||[]).find(q=>q.id===lz); b += `<button class="btn p" data-z="${lz}">▶ Continue where you left off<br><small>${esc(zt?zt.title:zLabel(c,lz))} · question ${lp.n+1} of ${lp.ids.length}</small></button>`; }
  b += duaCard();
  if(c.id!=='companions'){
    const today=new Date().toISOString().slice(0,10), up=((YOK.upcoming||{})[c.id]||[]).filter(u=>!u.date||u.date>=today);
    const hasFinal=up.some(u=>/final exam/i.test(u.title)); const fin=hasFinal?'':EXAMS[c.id]?`<li>📝 <b>Final exam</b>: ${EXAMS[c.id]}, 9:00 to 11:00 AM CT (alternative time 6 PM CT)</li>`:(c.id==='tazkiyah'?`<li>📝 <b>No final exam</b>: assessed through assignments</li>`:'');
    b += `<div class="card comingup"><div class="nh">📅 Coming up</div><ul>${up.length?up.map(u=>`<li><b>${esc(u.title)}</b> · ${esc(u.when)}${u.scope?`<br><span class="mut">${esc(u.scope)}</span>`:''}</li>`).join(''):`<li>Quiz or assignment: <span class="mut">not announced yet</span></li>`}${fin}</ul></div>`;
  }
  if(c.notice) b += `<div class="notice" role="note"><div class="nh"><span class="ni">🎯</span> ${esc(c.notice.h)}</div><ul>${c.notice.t.map(x=>`<li>${escH(x)}</li>`).join('')}</ul></div>`;
  const DR=c.id!=='companions'?doorsFor(c):null;
  const isPrac=z=>z.id==='w'||z.id==='d'||/p$/.test(z.id);
  const qBtn=z=>`<button class="btn" data-z="${z.id}"><b>${escH(z.title)}</b> <small>${z.qs.length} questions</small><br><small>${escG(z.scope||'')}</small>${resumeTxt(z.id)}${z.note?`<br><span class="badge warn">${escG(z.note)}</span>`:''}</button>`;
  const past=(c.quizzes||[]).filter(z=>!isPrac(z)), prac=(c.quizzes||[]).filter(z=>isPrac(z)&&z.id!=='d'), defq=(c.quizzes||[]).filter(z=>z.id==='d');
  const kn = (c.cards||[]).filter(x=>x.tag&&x.tag.startsWith('⭐')).length;
  const ns = (c.cards||[]).filter(x=>x.tag==='📖 Essential surahs').length;
  const nt = (c.cards||[]).filter(x=>x.tag==='Arabic term').length;
  const fc = (c.cards||[]).length - kn - ns;
  const nd = c.items.filter(isDef).length;
  const nb=(z,t,sub,extra)=>`<button class="btn" data-z="${z}" style="border-color:var(--acc)"><b>${t}</b> <small>${sub}</small>${extra||''}</button>`;
  // ----- Learn tab -----
  let learn='';
  if(DR) learn += `<h2 id="doors">Choose a door</h2><p class="mut" style="margin-top:0">Each door is one topic. Open any door, in any order, then choose how to study it.</p><div class="grid doorgrid">${DR.map((r,k)=>{ const all=r.cards.concat(r.qs), lp=lightPct(all), np=doorUnits(c,r).reduce((a,u)=>a+u.pts.length,0); return `<button type="button" class="btn doortile" data-door="${k}"><span class="dico" aria-hidden="true">${r.d.ico}</span><b>${escH(r.d.t)}</b><span class="bar" style="display:block;margin:8px auto 4px"><i style="width:${lp}%"></i></span><small>${lp>0?`Light ${lp}%`:'Not started yet. Tap to open'}</small></button>`; }).join('')}</div>`;;
  if(c.id==='companions') learn=companionsLearn(c);
  if(!learn) learn='<p class="mut">Nothing here yet. It grows as the classes move on.</p>';
  // ----- Resources tab: doors -----
  const tz=c.id==='tazkiyah';
  const RK='yok.refl.'+c.id; let rv=''; try{rv=localStorage.getItem(RK)||'';}catch(e){}
  const reflHTMLf=()=>{ try{rv=localStorage.getItem(RK)||'';}catch(e){} return `<div class="card"><p class="mut" style="font-size:.88rem;margin-top:0">${c.id==='tazkiyah'?'Tazkiyah has no final. Use this space to gather your own reflections on how the course is changing you, for your assignments. Saved on this device only. For the exam subjects, the last question on every exam:':'The last question on every exam:'} "In 3-5 sentences, please explain how the subject this semester has inspired change in your life." Write it in your own words now, then copy and paste it into your own document ahead of time. Saved on this device only.</p><textarea id="rf" rows="5" style="width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)">${esc(rv)}</textarea><div style="height:8px"></div><button class="btn s" id="rc">Copy</button> <span class="mut" id="rm"></span></div>`; };
  const doorTile=(attr,k,ico,t,sub)=>`<button type="button" class="btn doortile" ${attr}="${k}"><span class="dico" aria-hidden="true">${ico}</span><b>${t}</b><small>${sub}</small></button>`;
  const RD=[];
  if((c.notes||[]).length) RD.push(['notes','📓','Class notes',`${c.notes.length} ${c.notes.length===1?'topic':'topics'}`]);
  if(matnUnits(c).length) RD.push(['matns','📜','Learn your matns',`${matnUnits(c).length} groups, with meaning`]);
  if(kn) RD.push(['know','⭐',"Shaykah's Must Knows",`${kn} items`]);
  if(nd) RD.push(['defs','📘','Definitions',`${nd} items`]);
  if(nt) RD.push(['terms','🔤','Key terms',`${nt} terms`]);
  if(ns) RD.push(['surahs','📖','Essential surahs',`${ns} surahs and verses`]);
  if(fc>0) RD.push(['cards','🃏','Flashcards',`${fc} cards`]);
  const GDX=(window.YOK.guideIdx&&YOK.guideIdx[c.id])||[];
  if(GDX.length) RD.push(['gd','📚','Full study guides',`${GDX.length} guides, section by section`]);
  const FGL=((window.YOK.lessons&&YOK.lessons[c.id])||[]).filter(L=>/^hf_/.test(L.id));
  if(FGL.length) RD.push(['fg','🎓','Final exam guide',`${FGL.length} lessons: Part 1 and Hadiths 1 to 19`]);
  if(c.id!=='companions'&&!tz) RD.push(['exam','📝','How the final works','Format and tips']);
  RD.push(['refl','✍️',tz?'Reflection draft':'Bonus reflection','Saved on this device']);
  RD.push(['src','📚','Sources','Books and collections']);
  const resb=`<p class="mut" style="margin-top:0">Everything we have learned in class so far, in one place. It grows as the classes move on.</p><div class="grid doorgrid">${RD.map(r=>doorTile('data-rd',r[0],r[1],escH(r[2]),r[3])).join('')}</div>`;
  const RDESC={know:'Things your shaykahs or TAs said you must know or will be tested on.',defs:'Exam definitions are usually the ones your teacher pointed out. Memorize these.',surahs:'The surahs your class mentioned or quizzed on, the key verses quoted, and why each one matters.',cards:'Flip, then tell yourself honestly: knew it / missed it.',terms:'Each term with its transliteration and meaning. Flip, then tell yourself honestly: knew it / missed it.'};
  // ----- Test yourself tab: doors -----
  const pnote='Whenever a quiz is announced along with what it will cover, a matching practice quiz is added here so you can prepare in time.';
  const writ=prac.find(z=>z.id==='w'), pracOnly=prac.filter(z=>z.id!=='w');
  const TD=[];
  TD.push(['drill','🪔','Worth another look',s.drill?`${s.drill} to revisit`:'Nothing yet']);
  TD.push(['prac','📝','Practice quizzes',`${pracOnly.length} ${pracOnly.length===1?'set':'sets'}`]);
  if(writ) TD.push(['w','✍️','Written answers',`${writ.qs.length} questions`]);
  if(matnUnits(c).length) TD.push(['matn','📜','Matn tutor','Blanks, meaning, key words']);
  if(past.length) TD.push(['past','🗂','Past quizzes',`${past.length} ${past.length===1?'quiz':'quizzes'}`]);
  TD.push(['final',tz?'✍️':'🏁',tz?'Assignment practice':'Final exam practice','Definitions and a mix']);
  const test=`<p class="mut" style="margin-top:0">Check what you know. Nothing here is graded, and misses simply wait for a gentle second look.</p><div class="grid doorgrid">${TD.map(r=>doorTile('data-td',r[0],r[1],escH(r[2]),r[3])).join('')}</div>`;
  // ----- sheets -----
  const baseItems=z=>{ if(z==='all') return c.items.slice(); if(z==='cards') return c.items.filter(i=>i.t==='card'&&!(i.tag||'').startsWith('⭐')&&i.tag!=='📖 Essential surahs'); if(z==='surahs') return c.items.filter(i=>i.t==='card'&&i.tag==='📖 Essential surahs'); if(z==='terms') return c.items.filter(i=>i.t==='card'&&i.tag==='Arabic term'); if(z==='defs') return c.items.filter(isDef); if(z==='know') return c.items.filter(i=>i.t==='card'&&(i.tag||'').startsWith('⭐')); if(z==='mtx') return c.items.filter(i=>/^aqeedah\.mt[fmkr]\./.test(i.id)); if(z==='mtw') return c.items.filter(i=>/^aqeedah\.mt[kr]\./.test(i.id)); return c.items.filter(i=>i.id.startsWith(`${c.id}.${z}.`)); };
  // topic of each card/definition, by the same keywords the doors use (unmatched go to the exam door)
  let tmap=null; const topicOf=i=>{ if(!DR) return null; if(!tmap){ tmap={}; const ex=DR.find(r=>r.d.exam)||DR[DR.length-1]; c.items.forEach(it=>{ const t=dnorm([it.q,(it.opts||[]).join(' '),it.answer].join(' ')); let bs=0,to=null; DR.forEach(r=>{ if(!r.re) return; const n=(t.match(r.re)||[]).length; if(n>bs){bs=n;to=r;} }); tmap[it.id]=(to||ex).d.id; }); } return tmap[i.id]; };
  const mtGroupItems=(t,g)=>{ const us=matnUnits(c), u=us[g]; if(!u) return []; const ns=new Set(u.lines.map(l=>l.n)), txt=' '+cnorm(u.lines.map(l=>l.t).join(' '))+' ';
    const f=i=>{ const m=i.id.match(/^aqeedah\.mt([fmkr])\.(\d+)$/); if(!m) return false; if(m[1]==='f') return ns.has(+m[2]); if(m[1]==='m') return +m[2]===g+1; const fr=cnorm(String(i.why||'').split(':')[0].replace(/\s*\([^)]*\)/g,'')); return fr.length>=4&&txt.indexOf(' '+fr+' ')>=0; };
    return baseItems(t).filter(f); };
  const itemsFor=z=>{ const w=String(z).split('~'); if(w[1]!==undefined) return mtGroupItems(w[0],+w[1]); const a=String(z).split('@'); const base=baseItems(a[0]); return a[1]?base.filter(i=>topicOf(i)===a[1]):base; };
  const startZ=(z,fresh)=>{ const b0=String(z).split('@')[0].split('~')[0]; window.__fresh=!!fresh; const mtT=/^mt[fmwx]~/.test(String(z)), mtE=()=>{ course(id); testDoor('matn'); setTimeout(()=>pickMatn(String(z).split('~')[0]),0); }; session(c, itemsFor(z), b0==='all'||b0==='cards'||b0==='defs'||b0==='mtx'||b0==='mtw', mtT?mtE:(()=>{ const re=window.__shB; window.__shB=null; const ex=()=>{ course(id); if(re) setTimeout(re,0); }; if(re&&re.label) ex.label=re.label; return ex; })(), 'Study', c.id+':'+z); };
  const startBtns=z=>{ const p=pos[c.id+':'+z], prog=p&&p.n>0&&p.n<p.ids.length, lad=/^(know|defs|terms|surahs|cards)(@|$)/.test(String(z));
    const ln=t=>`<small class="mut" style="display:block;margin:2px 0 8px">${t}</small>`;
    const learn=lad?`<button type="button" class="btn p" data-lad="${z}">🪜 Learn it step by step</button>${ln('Short cards, one idea at a time, with the meaning of each word. Best the first time.')}`:'';
    const practise=prog?`<button type="button" class="btn ${lad?'s':'p'}" data-sz="${z}">▶ Resume at question ${p.n+1} of ${p.ids.length}</button>${ln('Carry on where you stopped.')}<button type="button" class="btn s" data-sz="${z}" data-f="1">Start over</button>`:`<button type="button" class="btn ${lad?'s':'p'}" data-sz="${z}" data-f="1">${lad?'✍️ Test myself':'Bismillah, start'}</button>${ln(lad?'Questions one at a time. You see the answer and why after each one. Misses come back under Worth another look.':'Questions one at a time. You see the answer and why after each one.')}`;
    return `<div class="qact cmp" style="flex-direction:column;align-items:flex-start">${learn}${practise}</div>`; };
  const bindSz=re=>{ document.querySelectorAll('#sheet [data-sz]').forEach(b=>b.onclick=()=>{ window.__shB=re||null; closeSheet(); startZ(b.dataset.sz,!!b.dataset.f); }); document.querySelectorAll('#sheet [data-lad]').forEach(b=>b.onclick=()=>{ const z=b.dataset.lad; closeSheet(); lessonOpen(c,autoLesson(c,z,itemsFor(z))); }); };
  const qLine=z=>{ if(z.id==='w') return 'Write your own answer first, then compare it with the model answer.'; if(z.id==='d') return 'Say the plain and the technical meaning, then compare.';
    let t=String(z.scope||'').replace(/\s*NOT (?:a|the) real[^.]*\.?/i,'').replace(/\s*Not (?:a|the) real[^.]*\.?/i,'').replace(/\s*\([^)]{40,}\)/g,'').trim();
    t=t.replace(/^Practice (?:from|on|for) (?:the )?/i,m=>m.replace(/Practice (?:from|on|for) (?:the )?/i,'')).replace(/^class review sheet:\s*/i,'');
    t=t.charAt(0).toUpperCase()+t.slice(1); const fs=t.search(/\.\s/); if(fs>20) t=t.slice(0,fs+1);
    if(t.length>120){ t=t.slice(0,120).replace(/[,;:\s][^,;:\s]*$/,'')+'…'; } return t; };
  const qFull=z=>{ if(z.id==='w'||z.id==='d') return ''; const t=String(z.scope||'').replace(/\s*NOT (?:a|the) real[^.]*\.?/i,'').trim(); const nz=x=>x.toLowerCase().replace(/[^a-z0-9]/g,''); return t&&nz(t)!==nz(qLine(z))?`<details class="morewrap"><summary>What it covers</summary><p style="margin:6px 0">${escH(t)}</p></details>`:''; };
  const zRow=(z)=>`<div class="card qcard"><b>${escH(z.title)}</b> <small>${z.qs.length} questions</small><br><small>${escH(qLine(z))}</small>${qFull(z)}${(!isPrac(z)&&z.note)?`<br><span class="badge warn">${escG(z.note)}</span>`:''}${startBtns(z.id)}</div>`;
  const zTopic=z=>{ if(!DR) return null; if(z.topic&&DR.some(r=>r.d.id===z.topic)) return z.topic; const n={}; z.qs.forEach((q,k)=>{ const it=c.items.find(i=>i.id===`${c.id}.${z.id}.${k}`)||c.items.find(i=>i.id.startsWith(`${c.id}.${z.id}.`)&&i.q===q.q); const t=it&&topicOf(it); if(t) n[t]=(n[t]||0)+1; }); let b=null,bn=0; for(const k in n) if(n[k]>bn){b=k;bn=n[k];} return b; };
  const zMt=z=>{ if(c.id!=='aqeedah') return ''; if(z.matns) return `<br><small class="mut">Matns tested: ${escH(z.matns)}</small>`; const S=new Set(); const tx=z.title+' '+z.qs.map(q=>[q.q,(q.opts||[]).join(' '),q.answer||''].join(' ')).join(' '); for(const m of tx.matchAll(/[Mm]atns? (\d+)(?:\s*(?:-|–|to)\s*(\d+))?/g)){ const a=+m[1], b=m[2]?+m[2]:a; if(b>=a&&b<=119) for(let n=a;n<=b;n++) S.add(n); } const v=[...S].sort((x,y)=>x-y); if(!v.length) return ''; const runs=[]; v.forEach(n=>{ const r=runs[runs.length-1]; if(r&&n===r[1]+1) r[1]=n; else runs.push([n,n]); }); if(runs.length>6) return `<br><small class="mut">Matns tested: spread across the course (${v[0]}-${v[v.length-1]})</small>`; return `<br><small class="mut">Matns tested: ${runs.map(r=>r[0]===r[1]?r[0]:r[0]+'-'+r[1]).join(', ')}</small>`; };
  const zRowC=z=>{ const p=pos[c.id+':'+z.id], prog=p&&p.n>0&&p.n<p.ids.length; return `<div class="qrowc"><button type="button" class="btn qrow" data-sz="${z.id}" ${prog?'':'data-f="1"'}><span><b>${escH(z.title)}</b><small> ${z.qs.length} questions</small><br><small class="mut">${escH(qLine(z))}</small>${zMt(z)}</span><span class="go">${prog?'▶ Resume '+(p.n+1)+'/'+p.ids.length:'Start ›'}</span></button>${prog?`<button type="button" class="lnk" data-sz="${z.id}" data-f="1">Start over</button>`:''}</div>`; };
  const dlab=d=>(d.mt?d.mt+': ':'')+d.t;
  const quizDoors=(title,intro,list,extra)=>{ extra=extra||''; const again=()=>quizDoors(title,intro,list,extra); again.label=title; const groups={}; list.forEach(z=>{ const t=zTopic(z)||'_'; (groups[t]=groups[t]||[]).push(z); });
    const pinned=(()=>{ if(title!=='Practice quizzes') return ''; const today=new Date().toISOString().slice(0,10); const u=((YOK.upcoming||{})[c.id]||[]).find(x=>x.practice&&(!x.date||x.date>=today)); if(!u) return ''; const zs=u.practice.map(id=>list.find(z=>z.id===id)).filter(Boolean); if(!zs.length) return ''; return `<div class="card" style="border-color:var(--acc)"><b>⭐ Your next quiz: ${escH(u.title)}${u.matns?' · '+escH(u.matns):''}</b><br><small class="mut">${escH(u.when||'')}${u.note?' · '+escH(u.note):''}</small>${zs.map(zRowC).join('')}</div>`; })();
    const mtStart=k=>{ if(k==='_') return 999; const d=DR.find(r=>r.d.id===k); if(!d||d.d.exam) return 998; const m=String(d.d.mt||'').match(/\d+/); return m?+m[0]:DR.indexOf(d); };
    const keys=Object.keys(groups).sort((a,b)=>mtStart(a)-mtStart(b)); if(list.length<=4||keys.length<2){ openSheet(title,`${pinned}<p class="mut" style="margin-top:0">${intro}</p>${list.map(zRowC).join('')||'<p class="mut">None yet.</p>'}${extra}`,c.name); return bindSz(again); }
    const rows=keys.map(k=>{ const d=k==='_'?null:DR.find(r=>r.d.id===k); return `<button type="button" class="btn" data-qd="${k}" style="margin-bottom:10px">${d?d.d.ico:'📓'} <b>${d?escH(dlab(d.d)):'More quizzes'}</b> <small>${groups[k].length} ${groups[k].length===1?'quiz':'quizzes'}</small></button>`; }).join('');
    openSheet(title,`${pinned}<p class="mut" style="margin-top:0">${intro} Or choose a topic${c.id==='aqeedah'?', in matn order':''}.</p>${rows}${extra}`,c.name); bindSz(again);
    document.querySelectorAll('#sheet [data-qd]').forEach(b=>b.onclick=()=>{ const k=b.dataset.qd, d=k==='_'?null:DR.find(r=>r.d.id===k); const topic=()=>{ openSheet((d?dlab(d.d):'More quizzes'),`${groups[k].map(zRowC).join('')}`,title); bindSz(topic); document.getElementById('sheet-x').onclick=again; }; topic.label=(d?dlab(d.d):'More quizzes'); topic(); }); };
  const topicGroups=items=>{ if(!DR) return null; const n={}; items.forEach(i=>{ const t=topicOf(i); n[t]=(n[t]||0)+1; }); const g=DR.filter(r=>n[r.d.id]).map(r=>({d:r.d,n:n[r.d.id]})); return g.length>1?g:null; };
  const topicSheet=(k,title,desc)=>{ const items=baseItems(k), g=topicGroups(items), r0=RD.find(x=>x[0]===k);
    if(!g||items.length<=15) return openStudy(k,title,desc,r0?r0[3]:'');
    const unit=k==='cards'||k==='know'||k==='terms'?['card','cards']:['item','items'];
    openSheet(title,`<p class="mut" style="margin-top:0">${desc} Choose a topic.</p>`+g.map(x=>`<button type="button" class="btn" data-door="${k}@${x.d.id}" style="margin-bottom:10px">${x.d.ico} <b>${escH(x.d.t)}</b> <small>${x.n} ${x.n===1?unit[0]:unit[1]}</small></button>`).join('')+`<button type="button" class="btn" data-door="${k}" data-all="1" style="margin-bottom:10px">🔀 <b>Everything, shuffled</b> <small>${items.length} ${unit[1]}</small></button>`,c.name);
    document.querySelectorAll('#sheet [data-door]').forEach(b=>b.onclick=()=>{ const z=b.dataset.door, nm=b.querySelector('b').textContent; const inner=()=>{ openSheet(nm,startBtns(z),title); bindSz(inner); document.getElementById('sheet-x').onclick=()=>topicSheet(k,title,desc); }; inner.label=nm; inner(); }); };
  const notesDoor=()=>{ if(!DR) return notesPage(c);
    if(!c.__gnr){ c.__gnr=1; (c.notes||[]).forEach((n,k)=>{ if(!/^gn/.test(n.id)) return; const t=(n.title+' '+n.body.slice(0,200)).normalize('NFKD').replace(/[\u0300-\u036f'’ʿʾ]/g,'').toLowerCase(); const r=DR.find(r=>r.d.kw&&r.d.notes&&new RegExp(r.d.kw,'i').test(n.title.normalize('NFKD').replace(/[\u0300-\u036f'’ʿʾ]/g,'').toLowerCase()))||DR.find(r=>r.d.kw&&r.d.notes&&new RegExp(r.d.kw,'i').test(t)); if(r&&!r.d.notes.includes(k)) r.d.notes.push(k); }); }
    const used={}; const rows=DR.filter(r=>r.d.notes.length).map(r=>{ r.d.notes.forEach(k=>used[k]=1); const np=doorUnits(c,r).reduce((a,u)=>a+u.pts.length,0); return `<button type="button" class="btn" data-nd="${r.d.id}" style="margin-bottom:10px">${r.d.ico} <b>${escH(r.d.t)}</b> <small>${np} points</small></button>`; });
    ((window.YOK.lessons&&YOK.lessons[c.id])||[]).filter(L=>!/^hf_/.test(L.id)).slice().reverse().forEach(L=>rows.unshift(`<button type="button" class="btn" data-nd="ls:${L.id}" style="margin-bottom:10px">${L.ico||'🪜'} <b>${escH(L.title)}</b> <small>${L.steps.length} steps · guided lesson</small></button>`));
    const rest=(c.notes||[]).filter((n,k)=>!used[k]); if(rest.length) rows.push(`<button type="button" class="btn" data-nd="__rest" style="margin-bottom:10px">📓 <b>More class notes</b> <small>${rest.reduce((a,n)=>a+splitPoints(n.body).length,0)} points</small></button>`);
    openSheet('Class notes',`<p class="mut" style="margin-top:0">Choose a topic. Guided lessons (🪜) open a ladder with Meaning, Example and Proof for each step; the rest open one point at a time.</p>`+rows.join(''),c.name);
    document.querySelectorAll('#sheet [data-nd]').forEach(b=>b.onclick=()=>{ closeSheet(); window.__fresh=true; const id0=b.dataset.nd; if(id0.slice(0,3)==='ls:') return lessonOpen(c,id0.slice(3));
      if(id0==='__rest'){ const u=rest.map(n=>({head:n.title,sub:n.sub,full:n.body,pts:splitPoints(n.body),src:n.src})); const again=()=>deckPage(c,'notes-more','More class notes','Swipe or tap Next to go one point at a time, or switch to Full text.',u,again); return again(); }
      const r=DR.find(x=>x.d.id===id0), u=doorUnits(c,r); const again=()=>deckPage(c,'door-'+r.d.id,r.d.t,'Swipe or tap Next to go one point at a time, or switch to Full text.',u,again); again(); }); };
  const openStudy=(z,title,desc,count)=>{ openSheet(title,`<p class="mut" style="margin-top:0">${desc} <small>(${count})</small></p>${startBtns(z)}`,c.name); bindSz(); };
  const bindRefl=()=>{ const rf=document.getElementById('rf'); if(!rf) return; rf.oninput=()=>{ try{localStorage.setItem(RK,rf.value);}catch(e){} };
    document.getElementById('rc').onclick=()=>{ const m=document.getElementById('rm'); rf.select(); try{ (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(rf.value):Promise.reject()).then(()=>m.textContent='Copied.',()=>{ try{document.execCommand('copy');m.textContent='Copied.';}catch(e){m.textContent='Select the text and copy it.';} }); }catch(e){ m.textContent='Select the text and copy it.'; } }; };
  const MPT={mtf:['✍️ Word for word','Choose the matns to fill in.'],mtm:['💡 Meaning','Choose the matns to test the meaning of.'],mtw:['🔤 Key words','Choose the matns whose key words you want.'],mtx:['🏁 Exam mix','Choose the matns for a shuffled mix.']};
  const pickMatn=t=>{ const us=matnUnits(c); const all=baseItems(t).length;
    const rows=us.map((u,g)=>{ const n=itemsFor(t+'~'+g).length; return n?`<button type="button" class="btn" data-sz="${t}~${g}" data-f="1" style="margin-bottom:10px;text-align:left">📖 <b>${escH(u.front)}</b><br><small class="mut">${n} ${n===1?'question':'questions'}</small></button>`:''; }).join('');
    openSheet(MPT[t][0],`<p class="mut" style="margin-top:0">${MPT[t][1]} Same groups and order as Learn your matns.</p><button type="button" class="btn p" data-sz="${t}" data-f="1" style="margin-bottom:14px">🌿 All matns <small>(${all} questions)</small></button>`+rows,'Matn tutor');
    document.getElementById('sheet-x').onclick=()=>testDoor('matn'); bindSz(); };
  const resDoor=k=>{
    { const ent=RD.find(x=>x[0]===k); lastRe={fn:()=>resDoor(k),label:ent?ent[2]:'the list'}; }
    if(k==='notes') return notesDoor();
    if(k==='matns') return matnSheet(c);
    if(k==='gd'){ const list=GDX.map(g=>`<button type="button" class="btn" data-gd="${g.id}" style="margin-bottom:10px">📚 <b>${escH(g.title)}</b> <small>${g.k} sections</small></button>`).join('');
      openSheet('Full study guides',`<p class="mut" style="margin-top:0">Every class study guide, one section at a time. Open a guide, then swipe through its cards. These hold the full detail behind the short notes and quizzes. Where a teacher said something that is not in the textbook, it is labelled as a class view.</p>`+list,c.name);
      const gclean=t=>String(t||'').replace(/\s*\((?:[^()]*?)(?:\b(?:Sep|Oct|Nov|Dec|Jan)[a-z]*\.? \d|[Cc]lass|[Ww]eek \d|[Ss]lides?|transcript)(?:[^()]*?)\)/g,'').replace(/\b(?:Sep|Oct|Nov|Dec)[a-z]*\.? \d{1,2}(?:, 2026)?/g,'').replace(/ {2,}/g,' ');
      const gsrc=t=>String(t||'').split(/(?<=\.)\s+/).filter(x=>x&&!/[Cc]lass|[Ss]lides?|[Ww]eek|transcript|Sep|Oct|Nov|Dec/.test(x)).join(' ');
      const openG=id=>{ const g=((YOK.guides&&YOK.guides[c.id])||[]).find(x=>x.id===id); if(!g) return; closeSheet(); window.__fresh=true;
        const u=g.sections.filter(x=>!/^•\s*Sources?:/.test(x.body.trim())||x.body.trim().split('\n').length>2).map(x=>{ const bd=gclean(x.body).replace(/^•\s*Sources?:[^\n]*\n?/,''); return {head:gclean(x.head),sub:'',full:bd,pts:splitPoints(bd),src:gsrc(g.src)}; }); const again=()=>deckPage(c,'gd-'+id,g.title,'Swipe or tap Next to go one point at a time, or switch to Full text.',u,again); again(); };
      document.querySelectorAll('#sheet [data-gd]').forEach(b=>b.onclick=()=>{ const id=b.dataset.gd; if(YOK.guides&&YOK.guides[c.id]) return openG(id); b.disabled=true; b.querySelector('small').textContent='loading...'; const sc=document.createElement('script'); sc.src='data/guides_'+c.id+'.js?v='+Date.now(); sc.onload=()=>openG(id); sc.onerror=()=>{ b.disabled=false; b.querySelector('small').textContent='could not load; check your connection'; }; document.head.appendChild(sc); });
      return; }
    if(k==='fg'){ const part=(t,list)=>`<h3 style="margin:14px 0 8px">${t}</h3>`+list.map(L=>`<button type="button" class="btn" data-fg="${L.id}" style="margin-bottom:10px">${L.ico||'📜'} <b>${escH(L.title)}</b> <small>${L.steps.length} steps · guided lesson</small></button>`).join('');
      openSheet('Final exam guide',`<p class="mut" style="margin-top:0">Built from the TA's study guide for the final. Part 1 is the scholars, terms and types of hadith. Part 2 gives, for each hadith, the narrator, source, matn with its key words, main topic, main lessons and how to apply it. Go in any order; open a lesson, then try the practice tests under Test yourself.</p>`+part('Part 1: the basics',FGL.filter(L=>/^hf_p1/.test(L.id)))+part('Part 2: Hadiths 1 to 19',FGL.filter(L=>/^hf_h/.test(L.id))),c.name);
      document.querySelectorAll('#sheet [data-fg]').forEach(b=>b.onclick=()=>{ closeSheet(); window.__fresh=true; lessonOpen(c,b.dataset.fg); }); return; }
    if(k==='src') return about();
    if(k==='exam') return openSheet('How the final exam works',examGuide().replace(/<summary>.*?<\/summary>/s,'').replace('<details','<details open'),c.name);
    if(k==='refl'){ openSheet(tz?'Reflection draft':'Bonus reflection draft',reflHTMLf(),c.name); return bindRefl(); }
    const r=RD.find(x=>x[0]===k); const cnt=r?r[3]:''; if(k==='cards'||k==='know'||k==='defs'||k==='terms') return topicSheet(k,r?r[2]:'Study',RDESC[k]||''); openStudy(k,r?r[2]:'Study',RDESC[k]||'',cnt); };
  const testDoor=k=>{
    if(k==='drill'){ if(s.drill) return drillList(c.id); return openSheet('Worth another look','<p class="mut" style="margin-top:0">When a question trips you up in a quiz, it waits here for a gentle second look. Nothing to review yet.</p>',c.name); }
    if(k==='matn'){ const row=(z,t,d)=>`<div class="card qcard"><b>${t}</b><br><small class="mut">${d}</small><div class="qact cmp" style="flex-direction:column;align-items:flex-start"><button type="button" class="btn p" data-mp="${z}">Choose which matns</button></div></div>`;
      lastRe={fn:()=>testDoor('matn'),label:'Matn tutor'};
      openSheet('Matn tutor',`<p class="mut" style="margin-top:0">Practise the way the quizzes ask. Blanks are always English words, never Arabic. Pick a kind of practice, then pick the matns you want to be tested on. Nothing is graded; misses wait under Worth another look.</p>`+row('mtf','✍️ Word for word','Fill the missing English words of each matn, as the quiz does.')+row('mtm','💡 Meaning','Which matn teaches this idea?')+row('mtw','🔤 Key words','Arabic word to English meaning, and back again.')+row('mtx','🏁 Exam mix','All three, shuffled.'),c.name);
      document.querySelectorAll('#sheet [data-mp]').forEach(b=>b.onclick=()=>pickMatn(b.dataset.mp)); return; }
    if(k==='prac') return quizDoors('Practice quizzes',`Practice sets are built from class material. They are not the real quizzes, which can differ, and some real quizzes are open book. ${pnote}`,pracOnly);
    if(k==='w'){ openSheet(writ.title,`<p class="mut" style="margin-top:0">${escG(writ.scope||'')}</p>${startBtns('w')}`,c.name); return bindSz(); }
    if(k==='past') return quizDoors('Past quizzes','The quizzes we have already taken, with why each answer is right or wrong.',past);
    if(k==='final'){ const mix=`<div class="card qcard"><b>Mix everything (shuffled)</b> <small>${c.items.length} items</small>${startBtns('all')}</div>`;
      return quizDoors(tz?'Assignment practice':'Final exam practice',tz?'Tazkiyah has no final. Mix everything to check your understanding before an assignment.':'Definitions and a shuffled mix of everything, to prepare for the final.',defq,mix); } };
  const CT=window.__ct=window.__ct||{}; const cur=CT[c.id]||'learn';
  const tab=(k,t)=>`<button type="button" role="tab" class="tabb ${cur===k?'on':''}" id="tab-${k}" aria-selected="${cur===k}" aria-controls="panel-${k}" data-tab="${k}">${t}</button>`;
  b += `<div class="tabs" role="tablist" aria-label="${esc(c.name)} sections">${tab('learn','Learn')}${tab('res','Resources')}${tab('test','Test yourself')}</div>`
    +`<div role="tabpanel" id="panel-learn" aria-labelledby="tab-learn" ${cur==='learn'?'':'hidden'}>${learn}</div>`
    +`<div role="tabpanel" id="panel-res" aria-labelledby="tab-res" ${cur==='res'?'':'hidden'}>${resb}</div>`
    +`<div role="tabpanel" id="panel-test" aria-labelledby="tab-test" ${cur==='test'?'':'hidden'}>${test}</div>`;
  shell(c.name, b, home, 'home');
  $app.querySelectorAll('button.btn[data-z]').forEach(x=>{
    const z=x.dataset.z; if(z==='profiles'||z==='notes'||/Continue where you left off/.test(x.textContent)) return;
    const p=pos[c.id+':'+z], prog=p&&p.n>0&&p.n<p.ids.length;
    const d=document.createElement('div'); d.className='card qcard'; if(x.getAttribute('style')) d.setAttribute('style',x.getAttribute('style'));
    d.innerHTML=x.innerHTML.replace(/(<br>)?<span class="badge">▶[^<]*<\/span>/,'');
    const row=document.createElement('div'); row.className='qact';
    row.innerHTML=prog?`<button class="btn p" data-z="${z}">▶ Resume at question ${p.n+1} of ${p.ids.length}</button><button class="btn s" data-z="${z}" data-f="1">Bismillah, start over</button>`:`<button class="btn p" data-z="${z}" data-f="1">Bismillah, start</button>`;
    d.appendChild(row); x.replaceWith(d);
  });
  $app.querySelectorAll('[data-z]').forEach(x=>x.onclick=()=>{
    const z=x.dataset.z;
    if(z==='profiles') return profiles(c);
    if(z==='notes') return notesPage(c);
    startZ(z,!!x.dataset.f);
  });
  $app.querySelectorAll('[data-door]').forEach(x=>x.onclick=()=>{ const r0=DR[+x.dataset.door]; lastRe={fn:()=>openDoor(c,r0),label:dtitle(r0.d.t)}; openDoor(c,r0); });
  const drb=document.getElementById('dr'); if(drb) drb.onclick=()=>drillList(c.id);
  $app.querySelectorAll('[data-tab]').forEach(x=>x.onclick=()=>{ const k=x.dataset.tab; window.__ct[c.id]=k; $app.querySelectorAll('[data-tab]').forEach(y=>{ const on=y.dataset.tab===k; y.classList.toggle('on',on); y.setAttribute('aria-selected',on); }); ['learn','res','test'].forEach(p=>{ document.getElementById('panel-'+p).hidden=p!==k; }); });
  $app.querySelectorAll('[data-rd]').forEach(x=>x.onclick=()=>resDoor(x.dataset.rd));
  $app.querySelectorAll('[data-td]').forEach(x=>x.onclick=()=>testDoor(x.dataset.td));
  if(c.id==='companions'){
    const order=companionPath(c);
    document.getElementById('cpath').onclick=()=>profiles(c,order,'path','The Companions: guided path');
    $app.querySelectorAll('[data-comp]').forEach(x=>x.onclick=()=>{ const i=+x.dataset.comp; compOpened(i); profiles(c,[i],'one-'+i,c.cards[i].front); });
    let filt='all'; const cf=document.getElementById('cfind');
    const apply=()=>{ const q=cnorm(cf.value); let any=false; const active=q||filt!=='all';
      $app.querySelectorAll('#clist [data-comp]').forEach(x=>{ let ok=!q||x.dataset.q.indexOf(q)>=0; if(ok&&filt!=='all') ok=filt==='w'?x.dataset.w==='1':('g'+x.dataset.g)===filt; x.hidden=!ok; if(ok) any=true; });
      const rc=document.getElementById('crecent'); if(rc) rc.hidden=!!active; document.getElementById('cnone').hidden=any; };
    cf.oninput=apply;
    $app.querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>{ filt=x.dataset.f; $app.querySelectorAll('[data-f]').forEach(y=>{ const on=y===x; y.classList.toggle('on',on); y.setAttribute('aria-pressed',on); }); apply(); });
  }
}
// ---- Card view: one point per card, tap or swipe through ----
function splitPoints(body){
  const lines=String(body||'').split('\n'), pts=[]; let cur=null;
  lines.forEach(l=>{ if(!l.trim()){ return; } if(/^\s*[•\-–]\s/.test(l)||/^\s*\d+[.)]\s/.test(l)||!cur){ cur=l.trim(); pts.push(cur); } else { pts[pts.length-1]+='\n'+l.trim(); } });
  const out=[]; pts.forEach(q=>{ if(q.length<=230||q.indexOf('\n')>0){ out.push(q); return; }
    const segs=q.split(/(?<=[.;])\s+(?=[A-Z][A-Za-z'’ʿ ()\/,\-]{2,45}:\s)/); if(segs.length<2){ out.push(q); return; }
    segs.forEach((x,i)=>out.push(i&&!/^[•\-–]/.test(x)?'• '+x:x)); });
  return out.reduce((a,q)=>a.concat(q.indexOf('\n')>0?[q]:shortPts([q])),[]);
}
function viewPref(){ try{return localStorage.getItem('yok.view')||'cards';}catch(e){return 'cards';} }
function setViewPref(v){ try{localStorage.setItem('yok.view',v);}catch(e){} }
function deckPage(c, kind, title, intro, units, rerender){
  const view=viewPref();
  const tog=`<div class="viewtog"><button class="btn ${view==='cards'?'p':'s'}" data-v="cards">Card view</button><button class="btn ${view==='full'?'p':'s'}" data-v="full">Full text</button></div>`;
  let body;
  if(view==='full'){ body=tog+`<p class="mut">${intro}</p>`+units.map(u=>`<details class="card"><summary><b>${escH(u.head)}</b>${u.sub?`<br><span class="mut">${escG(u.sub)}</span>`:''}</summary><div style="white-space:pre-line;margin-top:8px">${escG(u.full)}</div>${srcBox(u.src)}</details>`).join(''); }
  else{
    const cards=[]; units.forEach((u,ui)=>{ u.pts.forEach((p,pi)=>cards.push({u,ui,p,pi,n:u.pts.length})); });
    const KEY='yok.deck.'+c.id+'.'+kind; let i=0; try{ i=Math.min(cards.length-1,Math.max(0,+localStorage.getItem(KEY)||0)); }catch(e){}
    body=tog+`<p class="mut">${intro}</p><div id="deck"></div>`;
    setTimeout(()=>{
      const el=document.getElementById('deck'); if(!el) return;
      function show(){
        const k=cards[i]; if(!k){ el.innerHTML='<div class="card">Nothing here yet.</div>'; return; }
        try{localStorage.setItem(KEY,String(i));}catch(e){}
        el.innerHTML=`<div class="mut" style="text-align:center">Card ${i+1} of ${cards.length}</div><div class="bar" style="margin:6px 0 10px"><i style="width:${Math.round((i+1)/cards.length*100)}%"></i></div>
        <div class="card deckcard"><div class="mut" style="font-size:.85rem;text-transform:uppercase;letter-spacing:.04em">${escH(k.u.head)} · point ${k.pi+1} of ${k.n}</div>
        <div style="font-size:1.05rem;margin-top:8px">${bl(k.p)}</div>${srcBox(k.u.src)}</div>
        <div class="qact"><button class="btn s" id="dk-b" ${i===0?'disabled':''}>← Back</button><button class="btn p" id="dk-n" ${i===cards.length-1?'disabled':''}>Next card →</button></div>
        <div class="qact"><button class="btn s" id="dk-s" ${k.ui===0&&i===0?'disabled':''}>⇤ Previous topic</button><button class="btn s" id="dk-t">${cards.some(x=>x.ui>k.ui)?'Next topic ⇥':'Done: back to '+escH(c.name)}</button></div>${i===cards.length-1?celebrate('Alhamdulillah, you reached the end')+`<button type="button" class="next" id="dk-end"><span style="opacity:.9;font-size:.85rem">Your next step</span><br><b>Back to ${escH(c.name)}</b></button>`:''}`;
        const de=document.getElementById('dk-end'); if(de) de.onclick=()=>course(c.id);
        document.getElementById('dk-b').onclick=()=>{ if(i>0){i--;show();} };
        document.getElementById('dk-n').onclick=()=>{ if(i<cards.length-1){i++;show();} };
        document.getElementById('dk-t').onclick=()=>{ const u=cards[i].ui; const j=cards.findIndex(x=>x.ui>u); if(j>=0){i=j;show();window.scrollTo(0,0);} else course(c.id); };
        document.getElementById('dk-s').onclick=()=>{ const u=cards[i].ui; const first=cards.findIndex(x=>x.ui===u); i= (i>first)? first : Math.max(0,cards.findIndex(x=>x.ui===u-1)); show(); };
      }
      let x0=null; el.addEventListener('touchstart',e=>{ x0=e.touches[0].clientX; },{passive:true});
      el.addEventListener('touchend',e=>{ if(x0==null) return; const dx=e.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)>60){ if(dx<0&&i<cards.length-1){i++;show();} else if(dx>0&&i>0){i--;show();} } },{passive:true});
      show();
    },0);
  }
  shell(title, body, backList(c), 'home');
  $app.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{ setViewPref(x.dataset.v); rerender(); });
}
function notesPage(c){
  const units=(c.notes||[]).map(n=>({head:n.title,sub:n.sub,full:n.body,pts:splitPoints(n.body),src:n.src}));
  deckPage(c,'notes',c.name+' · class notes','Swipe or tap Next to go one point at a time, or switch to Full text. Notes come from your class study guides and finals handouts, and grow as the classes move on.',units,()=>notesPage(c));
}
function shortPts(pts){
  const out=[];
  pts.forEach(p=>{
    if(p.length<=210){ out.push(p); return; }
    const m=p.match(/^([A-Z][^:\n]{2,45}):\s*/), label=m?m[1]:'', body=m?p.slice(m[0].length):p;
    const parts=body.replace(/([.;])\s+(?=[A-Z'"“(]|al-|an-)/g,'$1\u0001').split('\u0001');
    const chunks=[]; let cur='';
    parts.forEach(x=>{ if(cur&&(cur+' '+x).length>200){ chunks.push(cur); cur=x; } else cur=cur?cur+' '+x:x; });
    if(cur) chunks.push(cur);
    chunks.forEach((ch,i)=>{ ch=ch.replace(/;\s*$/,'.'); out.push(label?(i?label+' (continued): ':label+': ')+ch:ch); });
  });
  return out;
}
function compLabel(p){ const f=String(p.front); if(/^Ahl /.test(f)) return f; const fem=/\bbint\b|^Umm /.test(f), pre=fem?'Sayyidatuna ':'Sayyiduna ', hn=fem?HON_F:HON_M;
  return f.split(' and ').map(n=>{ n=n.trim(); return /^Sayyid/.test(n)?n:pre+n+' ('+hn+')'; }).join(' and '); }
function profileUnit(p){ const lines=String(p.back).split('\n'); const rest=lines.slice(2).join('\n'); const first=lines[0];
  return {head:compLabel(p),sub:first,full:rest+(p.why?'\n\n'+p.why:''),pts:shortPts([first].concat(splitPoints(rest),splitPoints(p.why||''))),src:p.src}; }
function profiles(c,idxs,kind,title){
  const list=idxs?idxs.map(i=>c.cards[i]).filter(Boolean):(c.cards||[]);
  const units=list.map(profileUnit);
  const k=kind||'profiles', t=title||(c.name+' · profiles');
  const again=()=>profiles(c,idxs,kind,title);
  deckPage(c,k,t,'Swipe or tap Next to go through each profile one point at a time, or switch to Full text.',units,again);
}
function companionPath(c){ const base=(YOK.compGroups||[]).flatMap(g=>g.ids.map(n=>n-1)); const rest=[]; (c.cards||[]).forEach((p,i)=>{ if(base.indexOf(i)<0) rest.push(i); }); return base.concat(rest); }
function compSeen(){ try{return JSON.parse(localStorage.getItem('yok.comp.seen')||'[]');}catch(e){return [];} }
function compMark(i){ const s=compSeen(); if(s.indexOf(i)<0){ s.push(i); try{localStorage.setItem('yok.comp.seen',JSON.stringify(s));}catch(e){} } }
function compNext(c){ // where the guided path is up to
  const order=companionPath(c), units=order.map(i=>profileUnit(c.cards[i])); let idx=0; try{ idx=+localStorage.getItem('yok.deck.companions.path')||0; }catch(e){}
  let acc=0; for(let k=0;k<units.length;k++){ if(idx<acc+units[k].pts.length) return {k,idx:order[k],name:c.cards[order[k]].front,total:order.length,started:idx>0}; acc+=units[k].pts.length; }
  return {k:0,idx:order[0],name:c.cards[order[0]].front,total:order.length,started:false};
}
const cnorm=t=>dnorm(t).replace(/ay/g,'ai').replace(/aw/g,'au').replace(/\bbin\b/g,'ibn').replace(/h\b/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const CSHORT=['Caliphs','Mothers of the Believers','Qur\'an','Great narrators','Hadiths we studied','More'];
function compRecent(){ try{return JSON.parse(localStorage.getItem('yok.comp.recent')||'[]');}catch(e){return [];} }
function compOpened(i){ compMark(i); let r=compRecent().filter(x=>x!==i); r.unshift(i); r=r.slice(0,3); try{localStorage.setItem('yok.comp.recent',JSON.stringify(r));}catch(e){} }
function companionsLearn(c){
  const G=YOK.compGroups||[], seen=compSeen(), nx=compNext(c), rec=compRecent();
  const gof={}; G.forEach((g,k)=>g.ids.forEach(n=>gof[n-1]=k)); c.cards.forEach((p,i)=>{ if(gof[i]==null) gof[i]=G.length-1; });
  const isW=p=>/\bbint\b|^Umm /.test(p.front);
  const sortKey=p=>dnorm(p.front).replace(/^(al|an|as|ad|ar|ash|at|az) ?-?/,'');
  const order=c.cards.map((p,i)=>i).sort((a,b)=>sortKey(c.cards[a]).localeCompare(sortKey(c.cards[b])));
  const row=i=>{ const p=c.cards[i], first=String(p.back).split('\n')[0];
    return `<button type="button" class="btn cdoor" data-comp="${i}" data-g="${gof[i]==null?'':gof[i]}" data-w="${isW(p)?1:0}" data-q="${esc(cnorm(p.front))}"><b>${escH(compLabel(p))}</b>${seen.indexOf(i)>=0?' <small class="mut">✓ met</small>':''}<br><small>${escG(first)}</small></button>`; };
  let h=`<div class="card next" style="margin-bottom:12px"><div style="font-size:.85rem;opacity:.9">Guided path</div><div style="font-weight:700;margin:4px 0 8px">${nx.started?'Continue with':'Begin with'} ${escH(compLabel(c.cards[nx.idx]))} <small>(${nx.k+1} of ${nx.total})</small></div><div style="font-size:.88rem;margin-bottom:10px">Meet the Companions step by step: the Rightly Guided Caliphs first, then the Mothers of the Believers, the Companions of the Qur'an, great narrators and more. One short card at a time.</div><button type="button" class="btn p" id="cpath" style="background:#fff;color:#3A5A88">${nx.started?'Continue the path':'Start the path'}</button></div>`;
  h+=`<h2>Pick a Companion</h2><p class="mut" style="margin-top:0">Need one quickly? Search, or open any door. They are in alphabetical order.</p><input type="search" id="cfind" placeholder="Search, for example Aisha or Huraira" aria-label="Search for a Companion" autocomplete="off" style="width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);margin-bottom:8px">`;
  h+=`<div class="chips" role="group" aria-label="Filter Companions"><button type="button" class="chip on" data-f="all">All</button>${G.map((g,k)=>`<button type="button" class="chip" data-f="g${k}">${esc(CSHORT[k]||g.t)}</button>`).join('')}<button type="button" class="chip" data-f="w">Women</button></div>`;
  if(rec.length) h+=`<div id="crecent"><h3 style="margin:12px 0 6px">Recently opened</h3><div class="grid">${rec.map(i=>c.cards[i]?row(i):'').join('')}</div></div>`;
  h+=`<div class="grid" id="clist" style="margin-top:10px">${order.map(row).join('')}</div><p class="mut" id="cnone" hidden>No Companion matches that. Try another spelling or another filter.</p>`;
  return h;
}
function drillList(cid){
  const cs = cid? COURSES.filter(c=>c.id===cid):COURSES;
  const items = cs.flatMap(c=>c.items.filter(i=>inDrill(i.id))).sort((a,b)=>st(b.id).w-st(a.id).w);
  const nm=cid? COURSES.find(c=>c.id===cid).name:'all your courses';
  let b=`<div class="hero2"><div class="lampwrap">${lampSVG(lightPct(cs.flatMap(c=>c.items)),70,'dl')}</div><h1>Worth another look</h1><p class="mut" style="margin:0">${items.length?`These questions are worth a second look in ${esc(nm)}. They wait here, gently, until they feel familiar.`:'Nothing is waiting right now. When a question is worth a second look, it will wait here for you.'}</p></div>`;
  if(items.length){
    b+=`<button type="button" class="next" id="st"><span style="opacity:.9;font-size:.85rem">Your next step</span><br><b>Look again at ${items.length} ${items.length===1?'question':'questions'}</b></button>`;
    b+=`<details class="card"><summary><b>See the questions</b> <span class="mut">(tap to open)</span></summary>`+items.slice(0,40).map(i=>`<div class="card"><span class="badge">${esc(COURSES.find(c=>c.id===i.course).name)}</span><div>${escH(i.q)}</div></div>`).join('')+`</details>`;
  } else b+=celebrate('Alhamdulillah, all clear');
  shell(cid? COURSES.find(c=>c.id===cid).name+' · Worth another look':'Worth another look', b, cid? ()=>course(cid):home, 'drillall');
  if(items.length) document.getElementById('st').onclick=()=>session(null, items, false, ()=>drillList(cid), 'Drill');
}
function calendarPage(){
  const K=YOK.calendar||{}, today=new Date().toISOString().slice(0,10);
  const live=a=>(a||[]).filter(i=>!i.date||i.date>=today);
  const quizzes=K.quizzes||[], sessions=live(K.sessions), exams=live(K.exams);
  const join=K.meet?`<a class="btn p" style="display:block;text-align:center;text-decoration:none;margin-top:10px" href="${esc(K.meet)}" target="_blank" rel="noopener">Join on Google Meet</a>`:'<div class="mut" style="font-size:.88rem;margin-top:8px">The Google Meet link is in the study group chat.</div>';
  const DOORS={
   qz:{ico:'📝',t:'Assignments and quizzes',sub:quizzes.length?quizzes.length+' coming up':'None posted yet',body:()=>quizzes.length?quizzes.map(q=>`<div class="card"><span class="badge">${esc(q.course||'')}</span> <b>${esc(q.title)}</b><br><span>${esc(q.when)}</span></div>`).join(''):'<div class="card"><span class="mut">No quiz or assignment due dates are posted on the portal yet. New ones appear under Assignments and Quizzes on each course page, and they will be added here.</span></div>'},
   ss:{ico:'👭',t:'Study sessions',sub:sessions.length+' planned',body:()=>sessions.map(x=>`<div class="card"><span class="badge">Tentative</span> <b>${esc(x.title)}</b><br><span>${esc(x.when)}</span><ul>${x.topics.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${x.note?`<div class="mut" style="font-size:.88rem">${esc(x.note)}</div>`:''}${join}</div>`).join('')||'<div class="card mut">No study sessions are planned right now.</div>'},
   ex:{ico:'🎓',t:'Exams and deadlines',sub:exams.length+' dates',body:()=>exams.map(i=>`<div class="card"><span class="badge">${esc(i.kind)}</span> <b>${esc(i.title)}</b><br><span>${esc(i.when)}</span><br><span class="mut">${esc(i.what)}</span></div>`).join('')||'<div class="card mut">Nothing coming up.</div>'},
   gk:{ico:'💡',t:'Good to know',sub:'Time zones and more',body:()=>`<div class="card"><ul>${(K.notes||[]).map(n=>`<li>${esc(n)}</li>`).join('')}</ul></div>`}
  };
  const tiles=Object.keys(DOORS).map(k=>{const d=DOORS[k];return `<button type="button" class="btn doortile" data-cal="${k}"><span class="dico" aria-hidden="true">${d.ico}</span><b>${esc(d.t)}</b><small>${esc(d.sub)}</small></button>`;}).join('');
  shell('Calendar', `<p class="mut" style="margin-top:0">What do you need to find? Open a door. Last checked ${esc(K.checked)}, and the portal always comes first.</p><div class="grid doorgrid">${tiles}</div>`, home, 'cal');
  $app.querySelectorAll('[data-cal]').forEach(b=>b.onclick=()=>{ const d=DOORS[b.dataset.cal]; openSheet(d.t,d.body(),'Calendar'); });
}
function about(){
  shell('About & sources', `<div class="card" id="faq"><h3 style="margin-top:0">Questions you may have</h3><ul>
  <li><b>Is it free?</b> Yes. It is free, with no ads and no account to make.</li>
  <li><b>Is my progress private?</b> Yes. Your answers, notes and lamp are saved on this device only. They are not shared or synced.</li>
  <li><b>Does it replace class?</b> No. It is a study aid. Class and your teachers come first.</li>
  <li><b>What if something looks wrong?</b> Please tell Ināyah on Telegram (see the box at the end of this page). Every answer names its source, so you can check it.</li>
  <li><b>Who is it for?</b> Sisters registered in the Year of Knowledge program, including those who are new to these subjects.</li></ul></div><div class="card" style="border-color:var(--acc)"><b>Not an official resource</b><br><span class="mut">This is a private study aid made by a student for personal use. It is <b>not affiliated with, endorsed by, or an official resource of Jannah Institute</b>. It is shared only with students registered in the Year of Knowledge program. Please share it only with registered YOK sisters, for example in the YOK Telegram group. Always check the official class materials and your teachers.</span></div><div class="card"><h3>How it works</h3><p class="mut" style="font-size:.88rem;margin-top:0">${esc(C.appName)}. Content updated ${esc(C.contentUpdated)}.</p><ul>
  <li><b>Choose a course, then a door.</b> Each course has three tabs: <b>Learn</b> (one door for every topic, then <i>Learn it</i>, <i>Flashcards</i> or <i>Quiz me</i>), <b>Resources</b> (class notes, Must Knows, definitions, essential surahs) and <b>Test yourself</b> (practice quizzes, past quizzes and final exam practice).</li>
  <li><b>Study:</b> every answer explains why the right option is right and why each wrong option is wrong.</li>
  <li><b>Worth another look:</b> questions you miss are saved on this device only (not shared, not synced) and come back gently until you get them right ${C.masteryStreak} times in a row.</li>
  <li><b>Your lamp:</b> the more you learn, the more your light grows. It only ever grows.</li>
  <li><b>Get the latest version:</b> new quizzes, Must Knows and notes are added in step with the classes. On your phone, (1) swipe the app away to close it completely, then (2) open it again. You now have the latest version.</li></ul></div>
  <div class="card" data-nofn="1"><h3>Our sources</h3><p class="mut" style="font-size:.88rem;margin-top:0">Books and collections only. Every answer says where it comes from.</p>
  <ul><li><b>Fiqh:</b> <i>Fiqh al-Sunnah</i> by Sayyid Sabiq.</li>
  <li><b>Qur'anic Sciences:</b> <i>An Approach to the Qur'anic Sciences</i> by Mufti Muhammad Taqi Usmani; <i>An Introduction to the Sciences of the Qur'aan</i> by Shaykh Yasir Qadhi; <i>al-Itqan fi ʿUlum al-Qurʾan</i> by Imam Jalal al-Din al-Suyuti; <i>Manahil al-ʿIrfan fi ʿUlum al-Qurʾan</i> by Muhammad ʿAbd al-ʿAzim al-Zarqani.</li>
  <li><b>Aqeedah:</b> <i>al-ʿAqidah al-Tahawiyyah</i> by Imam al-Tahawi, with <i>A Commentary on the Creed of Imam al-Tahawi</i> by Shaykh Salih al-Fawzan.</li>
  <li><b>Hadith:</b> <i>The Forty Hadith</i> by Imam Yahya ibn Sharaf al-Nawawi, with <i>Jamiʿ al-ʿUlum wa'l-Hikam</i> by Imam Zayn al-Din Ibn Rajab al-Hanbali.</li>
  <li><b>Tazkiyah:</b> <i>Madarij al-Salikin</i> by Imam Ibn al-Qayyim al-Jawziyyah, <i>Manazil al-Sa'irin</i> by al-Harawi, and <i>The Inner Secrets of Worship</i> by Imam Ibn Qudamah al-Maqdisi.</li>
  <li><b>Companion profiles:</b> <i>al-Tabaqat al-Kubra</i> (Ibn Saʿd), <i>Tahdhib al-Tahdhib</i> (Ibn Hajar), <i>Usd al-Ghabah</i> (Ibn al-Athir), <i>al-Bidaya wa al-Nihaya</i> (Ibn Kathir), <i>al-ʿIqd al-Thamin</i> (al-Taqi al-Fasi) and <i>Muʿjam al-Mufassirin</i>.</li>
  <li><b>Hadith collections:</b> Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud, Jamiʿ al-Tirmidhi, Sunan Ibn Majah, Sunan al-Nasa'i, Muwatta' Malik and Musnad Ahmad.</li>
  <li><b>Checking tools:</b> Quran.com (Sahih International), Sunnah.com, Qaf, Turath.io and IslamQA for fatwas, plus the course slides, lecture notes and finals handouts.</li>
  <li><b>Titles:</b> Sayyiduna (our master) is used for male Companions and Sayyidatuna for female Companions, with the Arabic prayer after each name, and ﷺ after the Prophet. See <b>Symbols and titles</b> below.</li></ul></div>
<div class="card" data-nofn="1" id="symbols"><h3>Symbols and titles</h3><p class="mut" style="font-size:.88rem;margin-top:0">What each symbol means, how it is said, and when it is used.</p><dl style="margin:0"><dt style="margin-top:10px;font-weight:700">ﷺ &nbsp;<span style="font-weight:600">ṣallā Allāhu ʿalayhi wa sallam</span></dt><dd style="margin:2px 0 0 0">May Allah send blessings and peace upon him. <span class="mut">After the name of the Prophet Muhammad.</span></dd><dt style="margin-top:10px;font-weight:700">ﷻ &nbsp;<span style="font-weight:600">jalla jalāluhu</span></dt><dd style="margin:2px 0 0 0">Majestic is His glory. <span class="mut">After the name of Allah.</span><br><span class="mut">Other phrases used after Allah's name: ʿazza wa jalla, subḥānahu wa taʿālā, taʿālā.</span></dd><dt style="margin-top:10px;font-weight:700"><span lang="ar" dir="rtl" style="font-size:1.2em">رضي الله عنه</span> &nbsp;<span style="font-weight:600">raḍiyAllāhu ʿanhu</span></dt><dd style="margin:2px 0 0 0">May Allah be pleased with him. <span class="mut">After a male Companion.</span></dd><dt style="margin-top:10px;font-weight:700"><span lang="ar" dir="rtl" style="font-size:1.2em">رضي الله عنها</span> &nbsp;<span style="font-weight:600">raḍiyAllāhu ʿanhā</span></dt><dd style="margin:2px 0 0 0">May Allah be pleased with her. <span class="mut">After a female Companion.</span></dd><dt style="margin-top:10px;font-weight:700"><span lang="ar" dir="rtl" style="font-size:1.2em">رضي الله عنهم</span> &nbsp;<span style="font-weight:600">raḍiyAllāhu ʿanhum</span></dt><dd style="margin:2px 0 0 0">May Allah be pleased with them. <span class="mut">After a group of Companions.</span></dd><dt style="margin-top:10px;font-weight:700"><span lang="ar" dir="rtl" style="font-size:1.2em">رضي الله عنهما</span> &nbsp;<span style="font-weight:600">raḍiyAllāhu ʿanhumā</span></dt><dd style="margin:2px 0 0 0">May Allah be pleased with the two of them. <span class="mut">After two Companions, such as a father and son.</span></dd><dt style="margin-top:10px;font-weight:700"><span lang="ar" dir="rtl" style="font-size:1.2em">عليه السلام</span> &nbsp;<span style="font-weight:600">ʿalayhi as-salām</span></dt><dd style="margin:2px 0 0 0">Peace be upon him. <span class="mut">After a prophet or an angel.</span></dd><dt style="margin-top:10px;font-weight:700"><span lang="ar" dir="rtl" style="font-size:1.2em">رحمه الله</span> &nbsp;<span style="font-weight:600">raḥimahullāh</span></dt><dd style="margin:2px 0 0 0">May Allah have mercy on him. <span class="mut">After a scholar or righteous person who has passed away.</span></dd><dt style="margin-top:10px;font-weight:700">Sayyiduna / Sayyidatuna &nbsp;<span style="font-weight:600">sayyidunā / sayyidatunā</span></dt><dd style="margin:2px 0 0 0">Our master / our lady. <span class="mut">A title of respect before the name of a Companion.</span></dd></dl></div>
  <div class="card"><h3>How we check</h3><ul><li>Where class and a textbook differ, the app shows what was taught in class and marks the textbook view separately, because the class stressed it.</li>
  <li>Qur'an verses were checked against Quran.com (Sahih International).</li>
  <li>Hadith in Sahih al-Bukhari and Sahih Muslim are accepted as authentic by consensus. Grades for other collections are from sunnah.com, with the grader named: al-Albani (Abu Dawud); Darussalam (Tirmidhi, Ibn Majah, Nasa'i).</li>
  <li>Where a quiz answer key was not released, the answer is derived from the class handout and is badged as such.</li></ul></div>
  <div class="card" style="border-color:var(--acc)"><b>💬 Found an issue?</b><br><span class="mut">If you spot a mistake, a wrong answer or something that is not working, please contact Ināyah Inābah on Telegram (<a href="https://t.me/inayahinabah786" target="_blank" rel="noopener" style="color:var(--acc);font-weight:700">@inayahinabah786</a>) so it can be fixed for everyone.</span></div><h2>On this device</h2>
  <div class="card"><h3>My bonus reflections</h3><p class="mut" style="font-size:.88rem;margin-top:0">Copies all your saved reflection drafts, one per course, so you can paste them into your own document ahead of time.</p><button class="btn s" id="ra">Copy all my reflections</button> <span class="mut" id="rn"></span></div>
  <div class="card"><button class="btn s" id="rs">Reset my progress on this device</button><div style="height:8px"></div><button class="btn s" id="lo">Lock the app</button></div>`, null, 'about');
  let armed=false; const rs=document.getElementById('rs'); rs.onclick=()=>{ if(!armed){armed=true; rs.textContent='Tap again to erase ALL progress on this device'; return;} store={}; save(); home(); };
  document.getElementById('ra').onclick=()=>{ const n=document.getElementById('rn'); let t=''; COURSES.forEach(c=>{ let v=''; try{v=localStorage.getItem('yok.refl.'+c.id)||'';}catch(e){} if(v.trim()) t+=c.name+'\n'+v.trim()+'\n\n'; }); if(!t){ n.textContent='No reflections saved yet.'; return; } try{ navigator.clipboard.writeText(t).then(()=>n.textContent='Copied.',()=>n.textContent='Could not copy. Copy from each course page instead.'); }catch(e){ n.textContent='Could not copy. Copy from each course page instead.'; } };
  document.getElementById('lo').onclick=()=>{ try{localStorage.removeItem(AUTH);}catch(e){} gate(); };
}
// Honorifics: shown after the first mention of a Companion or the Prophet in a displayed text (display only; stored answers are unchanged).
const HON_M='رضي الله عنه', HON_F='رضي الله عنها';
const HON_NAMES=[
 ['Abdullah ibn Umar',0],['Abdullah ibn Abbas',0],['Ibn Umar',0],['Abu Bakr',0],['Umar(?! (?:ibn|b\\.) Abd)',0],['Uthman(?![a-z])',0],['Ali(?! Imran)(?![a-z])',0],
 ['Zayd(?! ibn Amr)',0],['Abu Zayd',0],['Abu Hurayrah',0],['Anas',0],['Ibn Abbas',0],['Ibn Mas\'ud',0],
 ['Ubayy(?! ibn Khalaf)',0],['Mu[ʿ\'’]?[aā]dh(?!ah)',0],['Abu Khuzaymah',0],['Khuzaymah ibn Thabit',0],['Abu ad-Darda\'?',0],
 ['Talhah',0],['Sa\'d ibn Abi Waqqas',0],['Abdullah ibn Mas\'ud',0],['Hudhayfah',0],['Abdur?-?Rahman ibn Awf',0],
 ['Hafsah',1],['Aisha',1],['A\'ishah',1],['Khadijah',1],['Fatimah',1],['Umm Salamah',1]
];
const HON_RE=new RegExp('\\b('+HON_NAMES.map(n=>n[0]).join('|')+')(?:( ibn| bint| b\\.) ((?:al-)?[A-Z][\\w\'’-]*(?: Bakr)?)(?: (?:ibn|b\\.|al-|Al-) ?[A-Z][\\w\'’-]*)?)?(\\\'s)?(?!\\w)','');
const HON_FEM=new RegExp('^('+HON_NAMES.filter(n=>n[1]).map(n=>n[0]).join('|')+')');
const HON_GLOSS={'Abu Bakr':[/Caliph/,'the first Caliph'],'Umar':[/Caliph/,'the second Caliph'],'Uthman':[/Caliph/,'the third Caliph'],'Ali':[/Caliph|cousin/,'the fourth Caliph and cousin of the Prophet ﷺ'],
 'Zayd':[/scribe/i,'the Prophet\'s ﷺ chief scribe of revelation'],'Hafsah':[/wife|daughter of/i,'daughter of Umar and wife of the Prophet ﷺ'],'Aisha':[/wife/i,'wife of the Prophet ﷺ'],
 'Khadijah':[/wife/i,'the Prophet\'s ﷺ first wife'],'Fatimah':[/daughter/i,'daughter of the Prophet ﷺ']};
const SCH_GLOSS=[[/\b(?:al-)?Usmani\b/,/Taqi/,'Mufti Muhammad Taqi Usmani','author of An Approach to the Qur\'anic Sciences'],
 [/\bQadhi\b/,/Yasir/,'Shaykh Yasir Qadhi','author of An Introduction to the Sciences of the Qur\'aan'],
 [/\b(?:al-)?Suyuti\b/,/Jalal|Imam/,'Imam Jalal al-Din al-Suyuti','author of al-Itqan fi ʿUlum al-Qurʾan'],
 [/\b(?:al-)?Zarqani\b/,/Abd|ʿAbd|Muhammad/,'Muhammad ʿAbd al-ʿAzim al-Zarqani','author of Manahil al-ʿIrfan fi ʿUlum al-Qurʾan']];
const SCH=[
 {re:/\bQadhi\b/g,pre:/(Yasir|Shaykh|Sheikh|Sh\.) $/,first:'Shaykh Yasir Qadhi',later:'Shaykh Yasir Qadhi',book:"An Introduction to the Sciences of the Qur'aan"},
 {re:/\b(?:al-)?Usmani\b/g,pre:/(Taqi|Mufti) $/,first:'Mufti Muhammad Taqi Usmani',later:'Mufti Taqi Usmani',book:"An Approach to the Qur'anic Sciences"},
 {re:/\b(?:al-)?Suyuti\b/g,pre:/(Imam|Din) $/,first:'Imam Jalal al-Din al-Suyuti',later:'Imam al-Suyuti',book:'al-Itqan fi ʿUlum al-Qurʾan'},
 {re:/\b(?:al-)?Zarqani\b/g,pre:/(Azim|Muhammad) $/,first:'Muhammad ʿAbd al-ʿAzim al-Zarqani',later:'al-Zarqani',book:'Manahil al-ʿIrfan fi ʿUlum al-Qurʾan'},
  {re:/\bSabiq\b/g,pre:/(Sayyid|Syed) $/,first:'Sayyid Sabiq',later:'Sayyid Sabiq',book:'Fiqh al-Sunnah'},
  {re:/\b(?:al-)?Fawzan\b/g,pre:/(Salih|Shaykh|Sheikh|Sh\.|Dr\.) $/,first:'Shaykh Salih al-Fawzan',later:'Shaykh al-Fawzan',book:'A Commentary on the Creed of Imam al-Tahawi'},
  {re:/\bIbn Rajab\b/g,pre:/(Imam|Hafiz|Zayn al-Din) $/,first:'Imam Zayn al-Din Ibn Rajab al-Hanbali',later:'Imam Ibn Rajab',book:null},
  {re:/\b(?:al-|an-)?Nawawi\b/g,pre:/(Imam|Yahya|Sharaf|Shaykh) $/,first:'Imam Yahya ibn Sharaf al-Nawawi',later:'Imam al-Nawawi',book:null},
  {re:/\bIbn (?:al-)?Qayyim\b/g,pre:/(Imam|Shams al-Din) $/,first:'Imam Ibn al-Qayyim al-Jawziyyah',later:'Imam Ibn al-Qayyim',book:null},
  {re:/\bIbn Qudamah\b/g,pre:/(Imam|Muwaffaq al-Din) $/,first:'Imam Ibn Qudamah al-Maqdisi',later:'Imam Ibn Qudamah',book:null}];
function fullNames(root){
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{ const p=n.parentElement; if(!p||p.closest('script,style,textarea,input,[data-nofn]')) return NodeFilter.FILTER_REJECT; return /Usmani|Qadhi|Suyuti|Zarqani|Sabiq|Fawzan|Ibn Rajab|Nawawi|Qayyim|Qudamah/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT; }});
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  if(!nodes.length) return; const all=root.textContent||'';
  const st=SCH.map(()=>({first:true}));
  nodes.forEach(n=>{ let v=n.nodeValue, ch=false;
    SCH.forEach((S,k)=>{ v=v.replace(S.re,(m,off,str)=>{ const pre=str.slice(Math.max(0,off-14),off); if(S.pre.test(pre)){ st[k].first=false; return m; }
      let r=st[k].first?S.first:S.later; const after=str.slice(off+m.length);
      if(st[k].first&&S.book&&all.indexOf(S.book.slice(0,18))<0) r += /^,?\s*(ch\.|chapter|pp?\.|ch\b)/i.test(after)? ', '+S.book+(/^,/.test(after)?'':',') : ' ('+S.book+')';
      st[k].first=false; ch=true; return r; }); });
    if(ch) n.nodeValue=v; });
}
window.__fullNames=fullNames;
function salWrap(root){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{ const p=n.parentElement; if(!p||p.closest('script,style,textarea,input,.sal')) return NodeFilter.FILTER_REJECT; return n.nodeValue.indexOf('\uFDFA')>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT; }});
  const ns=[]; while(w.nextNode()) ns.push(w.currentNode);
  ns.forEach(n=>{ const parts=n.nodeValue.split('\uFDFA'), f=document.createDocumentFragment();
    parts.forEach((t,i)=>{ if(i){ const sp=document.createElement('span'); sp.className='sal'; sp.setAttribute('lang','ar'); sp.textContent='\uFDFA'; f.appendChild(sp); } if(t) f.appendChild(document.createTextNode(t)); });
    n.parentNode.replaceChild(f,n); });
}
window.__salWrap=salWrap;

// ---- Tappable hadith references: "Bukhari 79" opens the full hadith (text from sunnah.com, stored in data/hadith_text.js)
const HCOL={'Bukhari':['bukhari','Sahih al-Bukhari'],'Muslim':['muslim','Sahih Muslim'],'Tirmidhi':['tirmidhi','Jami at-Tirmidhi'],'Abu Dawud':['abudawud','Sunan Abi Dawud'],'Ibn Majah':['ibnmajah','Sunan Ibn Majah'],"Nasa'i":['nasai',"Sunan an-Nasa'i"],'Ahmad':['ahmad','Musnad Ahmad']};
function hadithOpen(key){ const h=(YOK.hadithText||{})[key]; if(!h) return; const m=Object.keys(HCOL).find(k=>HCOL[k][0]===key.split(':')[0]);
  openSheet('The hadith: '+(m||'')+' '+key.split(':')[1], `<div class="hadithbox"><p class="mut" style="margin-top:0"><b>${esc(h.ref||'')}</b>${h.narrator?` · ${/\b(reported|narrated|said|It is|It has|It was)\b/i.test(h.narrator)?'':'Narrated by '}${esc(h.narrator)}`:''}</p><div style="white-space:pre-line">${esc(h.text)}</div>${h.grade?`<p class="badge">${esc(h.grade)}</p>`:''}</div><p class="mut"><small>Wording from sunnah.com (English translation). Read it together with the class explanation.</small></p>`, 'the lesson'); }
function hadithLink(root){
  const T=YOK.hadithText; if(!T||!Object.keys(T).length) return;
  const re=/\b(Bukhari|Muslim|Tirmidhi|Abu Dawud|Ibn Majah|Nasa['’]i|Ahmad)\s+(\d{1,5}[a-z]?)\b/g;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{ const p=n.parentElement; if(!p||p.closest('script,style,textarea,input,button,summary,.hlink,.hadithbox,h1,h2,h3')) return NodeFilter.FILTER_REJECT; re.lastIndex=0; return re.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT; }});
  const ns=[]; while(w.nextNode()) ns.push(w.currentNode);
  ns.forEach(n=>{ const t=n.nodeValue; let last=0, f=document.createDocumentFragment(), any=false; re.lastIndex=0; let m;
    while((m=re.exec(t))){ const col=HCOL[m[1].replace('’',"'")]; const key=col[0]+':'+m[2]; if(!T[key]) continue; any=true; if(m.index>last) f.appendChild(document.createTextNode(t.slice(last,m.index)));
      const b=document.createElement('button'); b.type='button'; b.className='hlink'; b.dataset.h=key; b.textContent=m[0]; b.title='Read the full hadith'; f.appendChild(b); last=m.index+m[0].length; }
    if(!any) return; if(last<t.length) f.appendChild(document.createTextNode(t.slice(last))); n.parentNode.replaceChild(f,n); });
}
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('.hlink'); if(b){ e.preventDefault(); hadithOpen(b.dataset.h); } });
let fnBusy=false; const fnObs=new MutationObserver(()=>{ if(fnBusy) return; fnBusy=true; Promise.resolve().then(()=>{ try{ fullNames(document.body); salWrap(document.body); hadithLink(document.body); }catch(e){} fnBusy=false; }); });
fnObs.observe(document.body,{childList:true,subtree:true});
const HON_FULL={'Abu Bakr':'Abu Bakr al-Siddiq','Umar':'Umar ibn al-Khattab','Uthman':'Uthman ibn Affan','Ali':'Ali ibn Abi Talib','Aisha':'Aisha bint Abu Bakr','Hafsah':'Hafsah bint Umar','Khadijah':'Khadijah bint Khuwaylid'};
function hon(t,g,st){
  t=String(t==null?'':t); st=st||{gl:{}};
  if(t.indexOf('\n')>=0) return t.split('\n').map(x=>hon(x,g,st)).join('\n');
  if(!/[A-Za-z]/.test(t)) return t;
  t=t.replace(/(^|[\s(\["])['ʿ‘’](?=(?:A'ishah|Umar|Uthman|Ali\b|Abdullah|Abd\b|Abbas|Amr\b|Awf))/g,'$1');
  t=t.replace(/\s*\((?:RA|R\.A\.|ra|RAA)\)/g,'');
  t=t.replace(/\b(the Messenger of Allah|the Prophet Muhammad|the Prophet|Prophet Muhammad|the Messenger(?! of Allah)|Rasulullah|Rasul Allah)(?!(?:'|’)s?\s*\(?ﷺ)(?!\s*\(?ﷺ)((?:'|’)s)?(?!\s*\(?ﷺ)/g,(m,a,b)=>a+(b||'')+' ﷺ');
  const seen={}; let out='', last=0, m; const re=new RegExp(HON_RE.source+'(?: (?:al|as|ad|an|ar|ash)-[A-Z][\\w\'’]+)?','g'); const whole=t;
  while((m=re.exec(t))){
    const end=m.index+m[0].length, after=t.slice(end,end+10), key=m[1];
    if(key==='Ali'&&/^ Imran/.test(t.slice(end))) continue;
    const firstMention=!seen[key]; seen[key]=1;
    const before=t.slice(Math.max(0,m.index-14),m.index);
    const fem=HON_FEM.test(key);
    const titled=/(Sayyid(?:una|atuna|ina)|Caliph|Imam|Sheikh|Sh\.|Umm|Mother of the Believers|Companion|Prophet) $/i.test(before);
    const done=/^\s*\(?(RA|ra|ر|ؓ|may|radi)/i.test(after);
    let gl='';
    if(g&&HON_GLOSS[key]&&!st.gl[key]&&!HON_GLOSS[key][0].test(whole)&&!(key==='Zayd'&&/ ibn (Harithah|Amr)/.test(m[0]))){ gl=' ['+HON_GLOSS[key][1]+']'; st.gl[key]=1; }
    let nm=t.slice(m.index,end); if(firstMention&&HON_FULL[key]&&nm===key&&!/^\s*(?:\(|ibn\b|bint\b|b\.|al-)/.test(after)) nm=HON_FULL[key];
    let ms=m.index; if(!titled&&ms>last&&/['ʿ’‘]/.test(t[ms-1])) ms--;
    out+=t.slice(last,ms)+(titled?'':(fem?'Sayyidatuna ':'Sayyiduna '))+t.slice(ms,m.index)+nm+(done?'':' ('+(fem?HON_F:HON_M)+')')+gl; last=end;
  }
  out+=t.slice(last);
  out=out.replace(/\b(?:Sh\.|Sheikh|Shaykh) Yasir Qadhi\b/g,'Qadhi');
  SCH.forEach(S=>{ let first=true; out=out.replace(S.re,(m,off,str)=>{ const pre=str.slice(Math.max(0,off-14),off); if(S.pre.test(pre)) { first=false; return m; }
    const after=str.slice(off+m.length); let r=first?S.first:S.later;
    if(first){ first=false; if(S.book&&str.indexOf(S.book.slice(0,18))<0){ r += /^,?\s*(ch\.|chapter|pp?\.|ch\b)/i.test(after)? ', '+S.book+(/^,/.test(after)?'':',') : ' ('+S.book+')'; } }
    return r; }); });
  return out;
}
const HFOOT=`<div class="mut" style="font-size:.8rem;margin-top:6px">Hadith in Sahih al-Bukhari and Sahih Muslim are accepted as authentic by consensus. Grades for other collections are from sunnah.com, with the grader named.</div>`;
const hasH=it=>/Bukhari|Muslim|Tirmidhi|Abu Dawud|Ibn Majah|Nasa|Ahmad|hadith/i.test([it.why,it.answer,it.q,it.src].join(' '));
const AR_HON=t=>typeof t==='string'?t.replace(/\s*\(\s*رضي الله عنهما\s*\)/g,' (raḍiyAllāhu ʿanhumā)').replace(/\s*\(\s*رضي الله عنها\s*\)/g,' (raḍiyAllāhu ʿanhā)').replace(/\s*\(\s*رضي الله عنهم\s*\)/g,' (raḍiyAllāhu ʿanhum)').replace(/\s*\(\s*رضي الله عنه\s*\)/g,' (raḍiyAllāhu ʿanhu)'):t;
const escH = s => esc(hon(AR_HON(s)));
const escG = s => esc(hon(s,true));

// ---------- quiz / drill / flashcard session ----------
function shuffle(a){ for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
// Shuffle the answer options of a question so the right answer is not always near the top.
// Left in order when the wording depends on order (True/False, "all of the above", letter references).
function shuffled(it){
  const n=it.opts.length; if(n<3) return it;
  const txt=it.opts.join(' | ')+' '+(it.why||'')+' '+Object.values(it.wrong||{}).join(' ');
  if(/\b(all|none|both|neither|any) of the (above|these|options)|\b(both|all) [A-D]\b|\b(option|answer|choice)s? [A-E]\b|\b[A-E]\)|\b[A-E] (and|&) [A-E]\b/i.test(txt)) return it;
  const perm=shuffle([...Array(n).keys()]);
  const inv=[]; perm.forEach((o,i)=>inv[o]=i);
  const wrong={}; for(const k in (it.wrong||{})) wrong[inv[+k]]=it.wrong[k];
  return Object.assign({},it,{opts:perm.map(o=>it.opts[o]), ans:it.ans.map(a=>inv[a]), wrong});
}
function celebrate(msg){
  return `<div class="card celeb"><div class="mut" style="text-align:center;font-size:.85rem">${msg||'Alhamdulillah'}</div><div class="ar" lang="ar" dir="rtl" style="font-size:1.6em;text-align:center;margin:6px 0">رَّبِّ زِدْنِى عِلْمًا</div><div style="text-align:center"><b>rabbi zid'nī ʿil'man</b><br><i>"My Lord, increase me in knowledge."</i> <span class="mut">(Surah Ta-Ha, verse 114)</span></div></div>`;
}

// ---- student-facing source lines: book / collection terms only ----
function srcTxt(s0){
  let s=String(s0||'');
  const BOOK=/Qadhi|Fawzan|Fiqh us-Sunnah|Fiqh al-Sunnah|Sabiq|sunnah\.com|Quran\.com|Qur['’]an \d|\bMatn\b|\bmatn\b|Usmani|Madarij|Ibn Rajab|Nawawi|Suyuti|Zarqani|Bukhari|Muslim \d|Tirmidhi|Abu Dawud|Nasa|Ibn Majah|Hadith \d|Ahmad|Tahawi|Qudamah|Qayyim|\bpp?\. ?\d/;
  const INTERNAL=/finals?\b.*(?:handout|review)|review (?:handout|sheet)|handout|\bguides?\b|quiz key|model answer|answer key|score-release|e-?mail|\bDrive\b|\.md\b|revision quiz|\bPart [A-Z]\b|\bnotes? [a-z]\d+|\bslides?\b|^§|Quiz \d.*scope|Quiz \d, Q\d+|gap audit|^Quiz \d|^[A-Za-z ']*Quiz\b/i;
  s=s.replace(/\bclass transcripts?\b/ig,'Class').replace(/\b((?:Aqeedah|Hadith|Qur['’]an|Quran Sciences|Tazkiyah|Fiqh) )transcripts?\b/ig,'$1class').replace(/\s*\((?:gap audit[^)]*|verified|checked[^)]*)\)/ig,'').replace(/\s*,?\s*(?:verses )?checked(?: on [A-Za-z.]+)?(?: \d{4}-\d{2}-\d{2})?/ig,'').replace(/\s*\(verified\)/ig,'').replace(/;?\s*verified on Quran\.com/ig,'; Quran.com');
  s=s.replace(/\s*\([Pp]arts? [^)]*\)/g,'').replace(/,?\s*Quiz \d+ key/g,'').replace(/\s*\([^()]*§[^()]*\)/g,'').replace(/,?\s*[^;,()]*§[^;,()]*/g,'').replace(/\bClass (Oct|Nov|Dec|Sep) /g,'Class, $1 ');
  const segs=s.split(/;\s*/).map(seg=>{ let t=seg.trim(); if(!t) return '';
    if(INTERNAL.test(t)){
      const par=[...t.matchAll(/\(([^)]*)\)/g)].map(m=>m[1]).filter(q=>BOOK.test(q)&&!/handout|guide|\.md/i.test(q));
      const outside=t.replace(/\([^)]*\)/g,'').trim();
      if(par.length) return par.join('; ');
      if(BOOK.test(outside)&&!/(guide|handout)/i.test(outside)) return outside;
      return ''; }
    return t; });
  const seen={}; let out=segs.filter(x=>x&&!seen[x]&&(seen[x]=1)).join('; ');
  const op=(out.match(/\(/g)||[]).length, cp=(out.match(/\)/g)||[]).length; if(op!==cp) out=out.replace(/[()]/g,'');
  out=out.replace(/^[,;\s]+|[,;\s]+$/g,'').replace(/^matns?$/i,'');
  return out||'Class review';
}
function srcBox(src){ if(!src) return ''; return `<details class="srcd"><summary>Sources</summary><div>${escG(srcTxt(src))}</div></details>`; }
// ---- typed-answer key-point check (on this device, no AI) ----
const KSTOP=new Set('a an the and or of to in on for with by is are was were be been it its this that these those as at from not no but also which who whom than then so if into his her their he she they them you your we our can may must should will would one two three four five six seven eight nine ten first second third give state define defined definition means mean meaning called known about each both any all some more most such there where when what how why do does did has have had al an ash ad ar as at'.split(' '));
function ktoks(t){ return String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[ʿʾ’'`‘]/g,'').toLowerCase().replace(/(.)\1+/g,'$1').replace(/ee|ii/g,'i').replace(/oo|uu/g,'u').split(/[^a-z]+/).filter(w=>w.length>2&&!KSTOP.has(w)); }
function lev(a,b){ if(Math.abs(a.length-b.length)>2) return 9; const d=[]; for(let i=0;i<=a.length;i++){ d[i]=[i]; } for(let j=1;j<=b.length;j++) d[0][j]=j; for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[a.length][b.length]; }
function kmatch(a,b){ if(a===b) return true; if(a.length>=5&&b.length>=5&&(a.slice(0,5)===b.slice(0,5)||lev(a,b)<=(a.length>=8?2:1))) return true; return false; }
function keyPoints(ans){
  let t=String(ans||'').replace(/\s*\((\d)\)\s*/g,'\u0001').replace(/(^|\s)(\d)\)\s/g,'$1\u0001').replace(/([.;])\s+(?=[A-Z"“'(])/g,'$1\u0001').replace(/\n+/g,'\u0001');
  let segs=t.split('\u0001').map(x=>x.trim()).filter(Boolean).map(x=>({text:x,tk:[...new Set(ktoks(x))]}));
  const out=[]; segs.forEach(g=>{ if(g.tk.length<2&&out.length){ out[out.length-1].text+=' '+g.text; g.tk.forEach(w=>{ if(out[out.length-1].tk.indexOf(w)<0) out[out.length-1].tk.push(w); }); } else out.push(g); });
  if(out.length>1&&out[0].tk.length<2){ const f=out.shift(); out[0].text=f.text+' '+out[0].text; f.tk.forEach(w=>{ if(out[0].tk.indexOf(w)<0) out[0].tk.push(w); }); }
  while(out.length>8){ let k=0,m=1e9; for(let i=0;i<out.length-1;i++){ const l=out[i].tk.length+out[i+1].tk.length; if(l<m){m=l;k=i;} } out[k].text+=' '+out[k+1].text; out[k].tk=out[k].tk.concat(out[k+1].tk.filter(w=>out[k].tk.indexOf(w)<0)); out.splice(k+1,1); }
  return out;
}
function checkAnswer(ans,typed){
  const pts=keyPoints(ans), ut=[...new Set(ktoks(typed))];
  const res=pts.map(p=>{ const hit=p.tk.filter(w=>ut.some(u=>kmatch(u,w))); const need=p.tk.length>8?0.5:0.6; return {text:p.text,ok:p.tk.length?hit.length/p.tk.length>=need:true,miss:p.tk.filter(w=>hit.indexOf(w)<0)}; });
  const n=res.filter(r=>r.ok).length; return {pts:res,n:n,ok:res.length?n/res.length>=0.66:false};
}
function shortKP(t){ t=String(t).replace(/\s+/g,' ').trim(); if(t.length>150) t=t.slice(0,150).replace(/[,;:\s][^,;:\s]*$/,'')+'…'; return t; }
function kpHTML(r,val){
  const tot=r.pts.length, head=tot===1?(r.n?'You covered the main idea.':'A key idea is still missing. Have another look below.'):(r.n===tot?`Alhamdulillah, you covered all ${tot} key points.`:`You covered ${r.n} of ${tot} key points.`+(r.n?' Well done so far.':' A good start; here is what to look at.'));
  return `<div class="kpbox"><b>${head}</b>${val?`<div class="mut" style="margin:6px 0"><small>You wrote:</small> <i>${esc(shortKP(val))}</i></div>`:''}${tot>1?`<ul class="kplist">${r.pts.map(x=>`<li class="${x.ok?'kp-ok':'kp-miss'}"><span aria-hidden="true">${x.ok?'✓':'○'}</span> <span class="sr">${x.ok?'Covered: ':'To review: '}</span>${escH(shortKP(x.text))}</li>`).join('')}</ul>`:''}</div>`;
}
function bl(t){ t=String(t==null?'':t).replace(/^\s*[•\-–]\s+/,''); let f=/\n/.test(t.trim())?t.split(/\n+/).map(x=>x.trim()).filter(Boolean):splitFacts(t); const o=[]; f.forEach(x=>{ if(x.length>200&&x.indexOf('; ')>0){ x.split(/;\s+/).forEach(y=>{ if(y) o.push(y); }); } else o.push(x); });
  if(o.length<2&&t.length<170) return escG(t); return '<ul class="bl">'+o.map(x=>`<li>${escG(x.replace(/^[•\-–]\s+/,''))}</li>`).join('')+'</ul>'; }
function ansBlock(label,ans,why){ return `<div class="ansl"><b>${label}</b> ${bl(ans)}</div>${why?`<div class="whyl"><b>Why</b>${bl(why)}</div>`:''}`; }
function jumpFb(){ const go=()=>{ const e=document.getElementById('fbk'); if(!e) return; try{ if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); }catch(x){} let rm=false; try{ rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(x){} try{ e.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'}); }catch(x){ e.scrollIntoView(); } }; setTimeout(go,60); setTimeout(go,420); }
function splitFacts(t){ const parts=String(t||'').replace(/\n+/g,'\u0001').replace(/([.;])\s+(?=[A-Z"“'(])/g,'$1\u0001').split('\u0001').map(x=>x.trim()).filter(Boolean); const out=[]; parts.forEach(x=>{ if(out.length&&(x.length<40||/^["“']/.test(x)&&x.length<70)) out[out.length-1]+=' '+x; else out.push(x); }); return out; }
function session(c, items, shuf, exit, mode, key){
  const shell=(...a)=>{ navSfx='\u0001s'; baseShell(...a); wireNav(); };
  let list, n=0; const results={};
  function build(fresh){
    const p = key&&!fresh? pos[key]:null;
    if(p && p.ids && p.ids.length && p.ids.every(id=>items.some(i=>i.id===id)) && p.n<p.ids.length){
      list = p.ids.map(id=>items.find(i=>i.id===id)); n=p.n; return; }
    list = shuf||mode==='Drill' ? shuffle(items.slice()) : items.slice(); n=0;
  }
  build(!!window.__fresh); window.__fresh=false;
  function persist(){ if(!key) return; pos[key]={ids:list.map(i=>i.id), n, t:Date.now()}; pos.last=pos.last||{}; if(c) pos.last[c.id]=key; savePos(); }
  function clearPos(){ if(!key) return; delete pos[key]; if(pos.last&&c&&pos.last[c.id]===key) delete pos.last[c.id]; savePos(); }
  const right=()=>Object.values(results).filter(v=>v).length;
  const missedList=()=>list.filter((it,i)=>results[i]===false);
  function navBar(){ return `<div class="qnav"><button type="button" class="qn" id="pv" ${n?'':'disabled'}>‹ Previous</button><button type="button" class="qn" id="sk2">Skip ›</button><button type="button" class="qn" id="so">↺ Start over</button></div>`; }
  function wireNav(){
    const pv=document.getElementById('pv'); if(!pv) return;
    pv.onclick=()=>{ if(n>0){ n--; show(); } };
    document.getElementById('sk2').onclick=()=>{ n++; show(); };
    document.getElementById('so').onclick=()=>{ for(const k in results) delete results[k]; clearPos(); build(true); show(); };
  }
  // Long quiz notes (flags, scope, what is not checked) show once on an opening page, not above every question.
  const longNote=t=>String(t||'').length>=120;
  function noteParts(t){ t=String(t||'').trim(); const m=t.match(/^([\s\S]*?)\bFlags:\s*([\s\S]*)$/); if(m){ const fl=m[2].split(/\s*\(\d+\)\s+/).map(x=>x.trim()).filter(Boolean); return {lead:m[1].trim(), flags:fl, num:true}; } return {lead:'', flags:splitFacts(t), num:false}; }
  function intro(){
    const seen={}, ns=[]; list.forEach(it=>{ if(longNote(it.quizNote)&&!seen[it.quiz]){ seen[it.quiz]=1; ns.push({quiz:it.quiz,note:it.quizNote}); } });
    if(!ns.length) return false;
    const cards=ns.map(x=>{ const P=noteParts(x.note); const tagL=P.num?'ol':'ul'; return `<div class="card introcard nocite"><b>${escH(x.quiz)}</b>${P.lead?`<p style="margin:8px 0 4px"><b>${esc(P.lead)}</b></p>`:''}${P.flags.length?`<${tagL} class="bl">${P.flags.map(f=>`<li>${esc(f.charAt(0).toUpperCase()+f.slice(1))}</li>`).join('')}</${tagL}>`:''}</div>`; }).join('');
    shell(c?c.name:'Drill', `<div class="hero2"><h1>Before you start</h1><p class="mut" style="margin:0">Please read these notes once. They will not appear again while you answer the questions.</p></div>${cards}<button type="button" class="btn p" id="introgo">Start the questions (${list.length}) ›</button>`, exit, null);
    document.getElementById('introgo').onclick=()=>show();
    return true;
  }
  function show(){
    if(n>=list.length) return done();
    persist();
    const it=list[n], head = `<div class="mut qhead">${mode==='Drill'?'Worth another look':'Study'} · ${n+1} of ${list.length}${c?'':` · ${esc(COURSES.find(x=>x.id===it.course).name)}`}<div class="bar" style="margin-top:4px"><i style="width:${pct(n,list.length)}%"></i></div></div>`+navBar();
    const tag = `<span class="badge">${esc(it.quiz)}</span>${(it.quizNote&&!longNote(it.quizNote))?`<span class="badge warn">${esc(it.quizNote)}</span>`:''}`;
    if(it.t==='card') return card(it, head);
    if(it.t==='fill') return fill(it, head, tag);
    if(it.t==='recall') return recall(it, head, tag);
    return choice(it, head, tag);
  }
  function fin(it, ok){ if(!(n in results)) record(it.id, ok); results[n]=ok; n++; show(); }
  function foot(it){ return `${hasH(it)?HFOOT:''}${srcBox(it.src)}${it.flag?`<div class="flag">⚠️ ${esc(it.flag)}</div>`:''}`; }
  const NRM=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[ʿʾ'’`]/g,'').toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
  const firstSent=t=>{ const x=String(t||'').replace(/\s+/g,' ').trim(); const m=x.match(/^.*?[.!?](?=\s|$)/); return (m?m[0]:x).slice(0,220); };
  let GLOS=null;
  const glossary=()=>{ if(GLOS) return GLOS; GLOS=[]; const seen={}; (window.YOK.courses||[]).forEach(cc=>(cc.cards||[]).forEach(k=>{ if(k.tag!=='Arabic term') return; const key=NRM(k.front); if(key.length<4||seen[key]) return; seen[key]=1; GLOS.push({key,term:k.front,def:firstSent((()=>{ const ls=String(k.back||'').split(/\n+/).filter(Boolean); const mine=ls.find(l=>NRM(l).startsWith(key+' ')); return (mine||ls[0]||'').replace(/^(Linguistic|Linguistically):\s*/i,'').replace(/^[A-Za-zāīūʿʾ' ]{2,20}:\s+/,''); })())}); })); GLOS.sort((a,b)=>b.key.length-a.key.length); return GLOS; };
  const wordsIn=it=>{ const text=' '+NRM([it.q].concat(it.opts||[]).join(' '))+' '; const out=[]; glossary().forEach(g=>{ if(out.length<4 && text.includes(' '+g.key+' ') && !out.some(o=>o.key.includes(g.key))) out.push(g); }); return out; };
  const whyNotFull=(it,i)=>{ const base=String(it.wrong&&it.wrong[i]||'').trim(); if(base.split(/\s+/).filter(Boolean).length>=14) return base;
    const right=it.ans.map(k=>it.opts[k]).join(' and '); const b=base?(/[.!?]$/.test(base)?base:base+'.'):'This one does not fit what the question asks.';
    return `${b} The correct answer is "${right}": ${firstSent(it.why)}`; };
  function choice(it, head, tag){
    it = shuffled(it);
    const multi = it.t==='multi', sel = new Set(); let locked=false;
    const draw = ()=>{
      let h = head+tag+matnBox(it.pre,'The matn (from the text)')+`<div class="q">${escH(it.q)}</div>${multi?'<div class="mut">Select all that apply.</div>':''}<div class="grid" id="ops">`;
      it.opts.forEach((o,i)=>{ const isR=it.ans.includes(i); let cls='opt btn'; let why='';
        if(locked){ if(isR) {cls+=' right'; } else if(sel.has(i)) cls+=' wrong'; if(isR&&!sel.has(i)) cls+=' miss'; if(!isR) why = whyNotFull(it,i); }
        else if(sel.has(i)) cls+=' sel';
        const mark = locked? (isR? (sel.has(i)?'✓ ':'✓ (you missed this) '): (sel.has(i)?'✗ ':'')) : '';
        h += `<button class="${cls}" data-i="${i}"><span class="k">${L[i]})</span><span>${mark}${escH(o)}${why?`<span class="why">Why not: ${escH(why)}</span>`:''}</span></button>`; });
      h += `</div>`;
      if(!locked && multi) h += `<div style="height:10px"></div><button class="btn p" id="ck">Check my answer</button>`;
      if(locked){ const ok = [...sel].sort().join()===it.ans.slice().sort().join();
        h += `<div class="explain" id="fbk"><b>${ok?'✓ Correct':'✗ Not quite'}</b><div class="ansl">${bl(it.why)}</div></div><button class="btn p nxbig" id="nx">${n+1>=list.length?'Finish and see my results':'Next question ›'}</button>${(()=>{ const w=wordsIn(it); return w.length?`<div class="explain"><b>Words in this question</b><ul>${w.map(g=>`<li><b>${escH(g.term)}</b>: ${escH(g.def)}</li>`).join('')}</ul></div>`:''; })()}${matnBox(it.post,'The matn (from the text)')}${foot(it)}`; }
      shell(c?c.name:'Drill', h, exit, null);
      $app.querySelectorAll('#ops .btn').forEach(b=>b.onclick=()=>{ if(locked) return; const i=+b.dataset.i;
        if(multi){ sel.has(i)?sel.delete(i):sel.add(i); draw(); } else { sel.add(i); lock(); } });
      const ck=document.getElementById('ck'); if(ck) ck.onclick=()=>{ if(sel.size) lock(); };
      const nx=document.getElementById('nx'); if(nx) nx.onclick=()=>fin(it, [...sel].sort().join()===it.ans.slice().sort().join());
      if(locked) jumpFb();
    };
    const lock=()=>{ locked=true; draw(); };
    draw();
  }
  function fill(it, head, tag){
    let checked=false, ok=false, val='';
    const norm=x=>String(x).toLowerCase().replace(/[^\p{L}\p{N} ]/gu,'').replace(/\s+/g,' ').trim();
    const draw=()=>{
      let h = head+tag+matnBox(it.pre,'The matn (from the text)')+`<div class="q">${escH(it.q)}</div>`;
      if(!checked) h += `<input type="text" id="fi" placeholder="Type your answer" autocomplete="off" autocapitalize="none" value="${esc(val)}"><div style="height:10px"></div><button class="btn p" id="ck">Check my answer</button><div style="height:8px"></div><button class="btn s" id="sk">I don't know: show me</button>`;
      else {
        h += `<div class="explain" id="fbk"><b>${ok?'✓ Correct':'✗ Not quite'}</b>${val?` &nbsp;You wrote: <i>${esc(val)}</i>`:''}${ansBlock('Answer:',it.answer,it.why)}</div>`;
        h += ok? `<button class="btn p nxbig" id="nx">${n+1>=list.length?'Finish and see my results':'Next question ›'}</button>` : `<div class="row"><button class="btn s nxbig" id="ov">I was actually right</button><button class="btn p nxbig" id="nx">${n+1>=list.length?'Finish and see my results':'Next question ›'}</button></div>`;
        h += `${matnBox(it.post,'The matn (from the text)')}${foot(it)}`;
      }
      shell(c?c.name:'Drill', h, exit, null);
      const fi=document.getElementById('fi'); if(fi){ fi.focus(); fi.addEventListener('keydown',e=>{ if(e.key==='Enter') go(); }); }
      const ck=document.getElementById('ck'); if(ck) ck.onclick=go;
      const sk=document.getElementById('sk'); if(sk) sk.onclick=()=>{ val=''; checked=true; ok=false; draw(); };
      const ov=document.getElementById('ov'); if(ov) ov.onclick=()=>{ ok=true; draw(); };
      const nx=document.getElementById('nx'); if(nx) nx.onclick=()=>fin(it, ok);
      if(checked) jumpFb();
    };
    const go=()=>{ val=document.getElementById('fi').value; checked=true; ok=it.accept.some(a=>norm(a)===norm(val)) && norm(val)!==''; draw(); };
    draw();
  }
  function recall(it, head, tag){
    let shown=false, val='', res=null, msg='';
    const draw=()=>{
      let h = head+tag+matnBox(it.pre,'The matn (from the text)')+`<div class="q">${escH(it.q)}</div>`;
      if(!shown) h += `<label class="mut" for="ta" style="display:block;margin:6px 0">Write your answer in your own words, then check it.</label><textarea id="ta" rows="5" class="ans" placeholder="Type your answer here">${esc(val)}</textarea>${msg?`<p class="mut" role="status">${msg}</p>`:''}<div style="height:8px"></div><button class="btn p" id="ck">Check my answer</button><div style="height:8px"></div><button class="btn s" id="rv">I'll say it aloud instead: show the answer</button>`;
      else { h += `<div class="explain" id="fbk">${res?kpHTML(res,val)+ansBlock('Model answer:',it.answer,it.why):ansBlock('Answer:',it.answer,it.why)}</div>`;
        if(res) h += `<div class="row">${res.ok?'':'<button class="btn s nxbig" id="yes">I actually had it</button>'}<button class="btn p nxbig" id="no">${res.ok?'Next question ›':'Next, review later ›'}</button></div>`;
        else h += `<p class="mut" style="margin-bottom:6px">Be honest: did you have it?</p><div class="row"><button class="btn s nxbig" id="no">✗ Missed it</button><button class="btn s nxbig" id="yes">✓ Got it</button></div>`;
        h += `${matnBox(it.post,'The matn (from the text)')}${foot(it)}`;
        if(res) h += `<p class="mut"><small>This is a simple key-point check on your device, not a marker. It looks for the main terms, so please judge your own answer too.</small></p>`; }
      shell(c?c.name:'Drill', h, exit, null);
      const ck=document.getElementById('ck'); if(ck) ck.onclick=()=>{ val=document.getElementById('ta').value; if(val.trim().length<3){ msg='Write a little first, or choose to say it aloud.'; return draw(); } res=checkAnswer(it.answer,val); shown=true; draw(); };
      const rv=document.getElementById('rv'); if(rv) rv.onclick=()=>{ val=(document.getElementById('ta')||{}).value||''; res=null; shown=true; draw(); };
      if(shown){ const y=document.getElementById('yes'); if(y) y.onclick=()=>fin(it,true); document.getElementById('no').onclick=()=>fin(it,res?res.ok:false); jumpFb(); }
    }; draw();
  }
  function card(it, head){
    let flip=false, pg=0;
    const stress=(it.tag||'').startsWith('⭐');
    const facts=splitFacts(it.answer); const pages=facts.slice(); if(it.why&&facts.length>1) pages.push(it.why);
    const pager=pages.length>1&&!it.exam;
    const draw=()=>{
      let back;
      if(pager){ const isNote=it.why&&pg===pages.length-1; back=`<div><div class="mut" style="font-size:.85rem">${isNote?'Grade and note':`Fact ${pg+1} of ${facts.length}`}</div>${it.ar&&pg===0?`<div class="ar" dir="rtl" style="font-size:1.5em">${esc(it.ar)}</div>`:''}<div class="${stress&&!isNote?'stressed':''}" style="text-align:left;margin:8px 0">${isNote?bl(pages[pg]):escG(pages[pg])}</div><div class="qact"><button type="button" class="btn s" id="pg-b" ${pg?'':'disabled'}>‹ Back</button><button type="button" class="btn s" id="pg-n" ${pg<pages.length-1?'':'disabled'}>Next fact ›</button></div></div>`; }
      else back=`<div>${it.ar?`<div class="ar" dir="rtl" style="font-size:1.5em">${esc(it.ar)}</div><b>${escH(it.q)}</b>`:''}<div class="${stress?'stressed':''}" style="text-align:left">${bl(it.answer)}</div>${it.why?`<div class="mut" style="text-align:left">${bl(it.why)}</div>`:''}</div>`;
      let h = head+(flip&&stress?`<p class="stresslbl"><span class="stressed">Stressed in class</span> means your class said to know it or that it will be tested.</p>`:'')+`<div class="card flash" id="fl">${flip? back : `<div>${it.tag?`<span class="badge">${esc(it.tag)}</span><br>`:''}${it.ar?`<div class="ar" dir="rtl" style="font-size:1.8em">${esc(it.ar)}</div>`:''}<b>${escH(it.q)}</b><p class="mut">Tap to flip</p></div>`}</div>`;
      if(flip) h += srcBox(it.src)+`<div class="row"><button class="btn s" id="no">✗ Again</button><button class="btn s" id="yes">✓ Knew it</button></div>`;
      shell(c?c.name:'Drill', h, exit, null);
      document.getElementById('fl').onclick=e=>{ if(e.target.closest&&e.target.closest('button')) return; if(!flip){flip=true;draw();} };
      if(flip){ document.getElementById('yes').onclick=()=>fin(it,true); document.getElementById('no').onclick=()=>fin(it,false);
        const pb=document.getElementById('pg-b'), pn=document.getElementById('pg-n'); if(pb) pb.onclick=e=>{ e.stopPropagation(); if(pg>0){ pg--; draw(); } }; if(pn) pn.onclick=e=>{ e.stopPropagation(); if(pg<pages.length-1){ pg++; draw(); } }; }
    }; draw();
  }
  function done(){
    clearPos(); const missed=missedList(), right_=right(), mix=c?c.items:COURSES.flatMap(x=>x.items);
    const title=mode==='Drill'?'Worth another look':'You finished';
    shell(title, `<div class="hero2"><div class="lampwrap">${lampSVG(lightPct(mix),74,'dn')}</div><h1>Alhamdulillah, well done</h1><p class="mut" style="margin:0">You went through ${list.length} ${list.length===1?'question':'questions'}. ${right_} ${right_===1?'was':'were'} right the first time.</p><p class="mut" style="margin:6px 0 0">The more you learn, the more your light grows.</p></div>`
      +celebrate('Say it with gratitude')
      +(missed.length? `<button type="button" class="next" id="nxs"><span style="opacity:.9;font-size:.85rem">Your next step</span><br><b>Take a gentle second look at ${missed.length} ${missed.length===1?'question':'questions'}</b></button>`:`<button type="button" class="next" id="ex"><span style="opacity:.9;font-size:.85rem">Your next step</span><br><b>Back to ${c?escH(c.name):'home'}</b></button>`)
      +(missed.length? `<details class="card"><summary><b>Read why, for the ${missed.length} to look at again</b> <span class="mut">(tap to open)</span></summary>`+missed.map(m=>`<div class="card"><div class="mut">${esc(m.quiz)}</div><b>${escH(m.q)}</b><div class="explain">${esc(m.t==='mcq'||m.t==='multi'? m.ans.map(i=>L[i]+') '+m.opts[i]).join(' · '): m.answer)}<br><br>${escG(m.why||'')}</div></div>`).join('')+`</details>`:'')
      +(list.some(hasH)?HFOOT:'')+`<div class="row"><button class="btn s" id="pv2">‹ Last question</button><button class="btn s" id="so2">↺ Go again</button>${missed.length?`<button class="btn s" id="ex">Back</button>`:''}</div>`, null, null);
    document.getElementById('pv2').onclick=()=>{ n=list.length-1; show(); };
    document.getElementById('so2').onclick=()=>{ for(const k in results) delete results[k]; build(true); show(); };
    const ex=document.getElementById('ex'); if(ex) ex.onclick=exit;
    const nxs=document.getElementById('nxs'); if(nxs) nxs.onclick=()=>session(c, missed, true, exit, 'Drill');
  }
  if(!(n===0&&intro())) show();
}

// ---------- verse citations: add the surah name and quote the verse(s) ----------
const VKEY='yok.verse.v1', VMAX=6, VWEEK=7*864e5;
let vcache; try{ vcache=JSON.parse(localStorage.getItem(VKEY))||{}; }catch(e){ vcache={}; }
function vsave(){ try{ localStorage.setItem(VKEY,JSON.stringify(vcache)); }catch(e){} }
async function getAyah(s,a){
  const k=s+':'+a, c=vcache[k];
  if(c && Date.now()-c.t<VWEEK) return c;
  try{
    const r=await fetch('https://api.quran.com/api/v4/verses/by_key/'+k+'?fields=text_uthmani&translations=20');
    if(!r.ok) throw 0;
    const j=(await r.json()).verse, tr=(j.translations||[])[0];
    const o={t:Date.now(), ar:j.text_uthmani, en:tr?String(tr.text).replace(/<sup[^>]*>.*?<\/sup>/g,'').replace(/<[^>]+>/g,'').trim():''};
    vcache[k]=o; vsave(); return o;
  }catch(e){ return c||null; }
}
function vname(s){ return window.YOK.surahName(s); }
function vlabel(s,a,b){ return 'Surah '+vname(s)+' '+s+':'+a+(b&&b!==a?'-'+b:''); }
const VRE=/(?<![\d:\/.\w])(\d{1,3}):(\d{1,3})(?:\s?[-–]\s?(\d{1,3}))?(?![\d:])(?!\s?(?:[AaPp]\.?[Mm]\b|pm|am))/g;
function validRef(s,a,b){ s=+s;a=+a;b=b?+b:a; return s>=1&&s<=114&&a>=1&&b>=a&&b<=window.YOK.surahCount(s)&&a<=window.YOK.surahCount(s); }
// Recitation for any verse reference: Mishary Rashid al-Afasy, streamed from Quran.com's audio host (nothing is stored).
let vAud=null, vBtn=null, vRun=0;
function vStop(){ vRun++; if(vAud){ try{vAud.pause();}catch(e){} vAud=null; } if(vBtn){ vBtn.textContent='🎧 Listen · Mishary al-Afasy'; vBtn=null; } }
function vPlay(s,a,b,btn){
  const same=vBtn===btn; vStop(); if(same) return; const run=++vRun; vBtn=btn; btn.textContent='⏹ Stop';
  const p3=n=>String(n).padStart(3,'0');
  (function next(v){
    if(run!==vRun) return; if(v>b){ vStop(); return; }
    const au=new Audio('https://verses.quran.com/Alafasy/mp3/'+p3(s)+p3(v)+'.mp3'); vAud=au;
    au.onended=()=>next(v+1); au.onerror=()=>{ vStop(); btn.title='The audio could not load. Try again when online.'; btn.textContent='🎧 Audio unavailable, tap to retry'; };
    au.play().catch(()=>{ vStop(); });
  })(a);
}
let vbusy=false;
function enhance(){
  if(vbusy||!window.YOK.surahName) return; vbusy=true;
  try{
    const walker=document.createTreeWalker($app,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
      const p=n.parentElement; if(!p||p.closest('.verse,script,style,textarea,input,.vref,.nocite')) return NodeFilter.FILTER_REJECT;
      return /\d:\d/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT; }});
    const nodes=[]; let n; while(n=walker.nextNode()) nodes.push(n);
    const perBlock=new Map();
    for(const node of nodes){
      const txt=node.nodeValue; VRE.lastIndex=0; let m, last=0, out=null;
      while((m=VRE.exec(txt))){
        if(!validRef(m[1],m[2],m[3])) continue;
        const before=txt.slice(0,m.index);
        const named=/Sur(?:ah|at|a)\s+[^\d]{1,40}$/i.test(before);
        out=out||document.createDocumentFragment();
        out.appendChild(document.createTextNode(txt.slice(last,m.index)));
        const sp=document.createElement('span'); sp.className='vref';
        sp.textContent=(named?'':'Surah '+vname(+m[1])+' ')+m[0]; out.appendChild(sp);
        last=m.index+m[0].length;
        let blk=node.parentElement.closest('button,li,p,.card,.explain,.q,div')||node.parentElement;
        const btn=node.parentElement.closest('button'); if(btn) blk=btn;
        const list=perBlock.get(blk)||[]; const key=m[1]+':'+m[2]+'-'+(m[3]||m[2]);
        if(!list.some(x=>x.key===key)) list.push({key,s:+m[1],a:+m[2],b:m[3]?+m[3]:+m[2]}); perBlock.set(blk,list);
      }
      if(out){ out.appendChild(document.createTextNode(txt.slice(last))); node.parentNode.replaceChild(out,node); }
    }
    for(const [blk,list] of perBlock){
      let anchor=blk;
      for(const r of list){
        const fold=list.length>3, box=document.createElement(fold?'details':'div'); box.className='verse'; box.setAttribute('dir','ltr');
        const end=Math.min(r.b,r.a+VMAX-1);
        box.innerHTML=(fold?'<summary class="vh" style="cursor:pointer">📖 '+esc(vlabel(r.s,r.a,r.b))+' (tap to read)</summary>':'<div class="vh">📖 '+esc(vlabel(r.s,r.a,r.b))+'</div>')+'<div class="body mut">Loading the verse…</div>';
        anchor.insertAdjacentElement('afterend',box); anchor=box;
        (async()=>{
          const parts=[]; for(let i=r.a;i<=end;i++) parts.push(await getAyah(r.s,i));
          const body=box.querySelector('.body');
          const link='https://quran.com/'+r.s+'/'+r.a+(r.b>r.a?'-'+r.b:'');
          if(parts.some(p=>!p)){ body.className='body'; body.innerHTML='<a href="'+link+'" target="_blank" rel="noopener">Open '+esc(vlabel(r.s,r.a,r.b))+' on Quran.com</a> (the text will show here when you are online).'; return; }
          body.className='body';
          body.innerHTML=parts.map((p,i)=>'<div class="ar" lang="ar">'+esc(p.ar)+' ﴿'+(r.a+i).toLocaleString('ar-EG')+'﴾</div><div class="en">'+(parts.length>1||r.b>r.a?'<b>'+(r.a+i)+'.</b> ':'')+esc(p.en)+'</div>').join('')
            +(r.b>end?'<div class="mut" style="margin-top:4px">Continues to '+r.s+':'+r.b+'. <a href="'+link+'" target="_blank" rel="noopener">Read all on Quran.com</a></div>':'')
            +'<div class="mut" style="font-size:.78rem;margin-top:4px">Sahih International · Quran.com</div>';
          const pb=document.createElement('button'); pb.type='button'; pb.className='btn s vplay'; pb.textContent='🎧 Listen · Mishary al-Afasy'; pb.setAttribute('aria-label','Listen to '+vlabel(r.s,r.a,end)+' recited by Mishary al-Afasy'); pb.onclick=()=>vPlay(r.s,r.a,end,pb); body.appendChild(pb);
        })();
      }
    }
  }finally{ setTimeout(()=>{vbusy=false;},0); }
}
let vtimer; new MutationObserver(()=>{ if(vbusy) return; clearTimeout(vtimer); vtimer=setTimeout(enhance,30); }).observe($app,{childList:true,subtree:true});
// ---------- start ----------
try{ buildMatnItems(); }catch(e){}
if(authed()) home(); else gate();

// ---------- Guided lessons: ladder + tabbed sheets ----------
function lsState(){ try{ return JSON.parse(localStorage.getItem('yok.lessons.v1'))||{seen:{},again:{}}; }catch(e){ return {seen:{},again:{}}; } }
function lsSave(st){ try{ localStorage.setItem('yok.lessons.v1',JSON.stringify(st)); }catch(e){} }
function autoLesson(c,z,items){
  const k=String(z).split('@')[0], nm={know:"Shaykah's Must Knows",defs:'Definitions',terms:'Key terms',surahs:'Essential surahs',cards:'Flashcards'}[k]||'Topic';
  const bl=t=>{ let a=String(t||'').split(/\n+/).map(x=>x.replace(/^\s*[•\-]\s*/,'').trim()).filter(Boolean); if(a.length===1) a=a[0].split(/(?<=[.!?])\s+(?=[A-Z"(0-9])/).map(x=>x.trim()).filter(Boolean); return a; };
  const steps=items.map((i,n)=>{ const w=bl(i.answer); return {n:n+1,t:String(i.q||''),ar:i.ar||'',one:w[0]||'',what:w,ex:bl(i.why),proof:[],defend:''}; });
  const rc=steps.filter(x=>x.what.length).slice(0,3).map(x=>['What is: '+x.t+'?',x.what.join(' ')]);
  return {id:'auto:'+c.id+':'+z,title:nm+(String(z).includes('@')?'':': all'),intro:'One item at a time. Open each step, read the meaning, then the reason it matters. Open them in any order.',labels:['Meaning','Why it matters'],steps,recap:rc,terms:[],src:'See the Sources tap on the course page.'};
}
function lessonOpen(c,id){
  const L=(typeof id==='object')?id:((window.YOK.lessons&&YOK.lessons[c.id])||[]).find(x=>x.id===id); if(!L||!L.steps.length) return;
  openSheet(L.title,'<div id="lsb"></div>',c.name);
  const box=document.getElementById('lsb'); const lab=L.labels||['Meaning','Example','Proof'];
  const ul=a=>a.length?'<ul>'+a.map(x=>'<li>'+escH(x)+'</li>').join('')+'</ul>':'<p class="mut">Nothing more to add for this one.</p>';
  const top=()=>{ box.scrollIntoView&&0; const sh=document.querySelector('#sheet .sheet-body'); if(sh) sh.scrollTop=0; };
  const ladder=()=>{ const st=lsState(), seen=st.seen[L.id]||[], again=(st.again[L.id]||[]).length;
    box.innerHTML=`<p class="mut" style="margin-top:0">${escH(L.intro)}</p><div class="lsbar" aria-hidden="true"><i style="width:${Math.round(100*seen.length/L.steps.length)}%"></i></div><p class="mut" style="font-size:.85rem;margin:0 0 6px">${seen.length} of ${L.steps.length} opened. Your light only grows. Open the steps in any order.</p>`
     +L.steps.map((t,i)=>`<button type="button" class="lsstep ${seen.includes(i)?'done':''}" data-i="${i}" style="margin-left:${Math.min(i,6)*4}px;width:calc(100% - ${Math.min(i,6)*4}px)"><span class="num">${t.n}</span><span><b>${escH(t.t)}</b><br><small class="mut">${escH(t.one)}</small></span></button>`).join('')
     +`<div class="card" style="margin-top:12px">${(L.recap||[]).length?'<button type="button" class="btn" id="lsr">Check yourself</button> ':''}${(L.terms||[]).length?'<button type="button" class="pillbtn" id="lst">Words to know</button>':''}${again?`<p class="mut" style="margin:8px 0 0;font-size:.85rem">${again} question${again>1?'s':''} worth another look (suggested, never forced).</p>`:''}<details><summary class="mut" style="margin-top:10px;cursor:pointer">Sources</summary><p class="mut" style="font-size:.85rem">${escH(L.src||'')}</p></details></div>`;
    box.querySelectorAll('.lsstep').forEach(b=>b.onclick=()=>step(+b.dataset.i,0)); const r1=document.getElementById('lsr'), t1=document.getElementById('lst'); if(r1) r1.onclick=recap; if(t1) t1.onclick=terms; top(); };
  const back=()=>`<button type="button" class="pillbtn" id="lsback">← Back to ${escH(L.title)}</button>`;
  const step=(i,tab)=>{ const t=L.steps[i], st=lsState(); st.seen[L.id]=st.seen[L.id]||[]; if(!st.seen[L.id].includes(i)) st.seen[L.id].push(i); lsSave(st);
    const panes=[ul(t.what),ul(t.ex||[]),(t.proof||[]).map(p=>`<div class="lsq"><b>${escH(p[0])}</b>${escH(p[1])}</div>`).join('')+`<h3>${escH(L.guard||'How to guard')}</h3><p>${escH(t.defend)}</p>`];
    box.innerHTML=back()+`<div class="lsar">${t.ar||''}</div><h3 style="margin-top:4px">Step ${t.n} of ${L.steps.length}: ${escH(t.t)}</h3><p><b>${escH(t.one)}</b></p><div class="lstabs" role="tablist">${lab.map((x,k)=>`<button type="button" class="lstab" role="tab" aria-selected="${k===tab}" data-k="${k}">${escH(x)}</button>`).join('')}</div><div class="card">${panes[tab]}</div><div style="display:flex;gap:8px;justify-content:space-between;margin-top:12px"><button type="button" class="btn" style="background:transparent;color:var(--acc);border:1px solid var(--acc)" id="lsp" ${i===0?'disabled':''}>Previous</button><button type="button" class="btn" id="lsn">${i===L.steps.length-1?((L.recap||[]).length?'Check yourself':'Done'):'Next'}</button></div>`;
    document.getElementById('lsback').onclick=ladder; box.querySelectorAll('.lstab').forEach(b=>b.onclick=()=>step(i,+b.dataset.k));
    document.getElementById('lsp').onclick=()=>step(i-1,0); document.getElementById('lsn').onclick=()=>i===L.steps.length-1?((L.recap||[]).length?recap():ladder()):step(i+1,0); top(); };
  const recap=()=>{ const st=lsState(); const ag=st.again[L.id]||[];
    box.innerHTML=back()+`<h3>Check yourself</h3><p class="mut">Think of your answer first, then tap to see it. Mark a question to look at again, or not. Nothing here is a score.</p>`+L.recap.map((r,k)=>`<details class="card" style="margin:8px 0"><summary><b>${escH(r[0])}</b></summary><p>${escH(r[1])}</p><button type="button" class="pillbtn" data-g="${k}">${ag.includes(k)?'Marked: worth another look':'Mark: worth another look'}</button></details>`).join('');
    document.getElementById('lsback').onclick=ladder;
    box.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{ const s2=lsState(); const a=s2.again[L.id]=s2.again[L.id]||[]; const k=+b.dataset.g; const ix=a.indexOf(k); if(ix<0){ a.push(k); b.textContent='Marked: worth another look'; } else { a.splice(ix,1); b.textContent='Mark: worth another look'; } lsSave(s2); });
    top(); };
  const terms=()=>{ box.innerHTML=back()+'<h3>Words to know</h3><ul>'+L.terms.map(x=>'<li><b>'+escH(x[0])+'</b>: '+escH(x[1])+'</li>').join('')+'</ul>'; document.getElementById('lsback').onclick=ladder; top(); };
  ladder();
}

// ---- Learn your matns (Resources) ----
const MTK='yok.matn.v1';
function mtState(){ try{ return JSON.parse(localStorage.getItem(MTK))||{seen:[],again:[]}; }catch(e){ return {seen:[],again:[]}; } }
function mtSave(x){ try{ localStorage.setItem(MTK,JSON.stringify(x)); }catch(e){} }
function mtMark(id,key){ const x=mtState(); x[key]=x[key]||[]; if(x[key].indexOf(id)<0) x[key].push(id); mtSave(x); }
function matnSheet(c){ const us=matnUnits(c), st0=mtState();
  openSheet('Learn your matns',`<p class="mut" style="margin-top:0">Pick a matn. Each has four short steps: read it, fill in missing words, say it from memory, then understand its meaning. The Arabic is for reading; practice blanks are in English.</p>`+us.map((u,k)=>`<button type="button" class="btn" data-mu="${k}" style="margin-bottom:10px">📖 <b>${escH(u.front)}</b>${st0.seen.indexOf(u.id)>=0?' <small class="mut">✓ read</small>':''}${st0.again.indexOf(u.id)>=0?' <small class="mut">○ worth another look</small>':''}</button>`).join(''),c.name);
  document.querySelectorAll('#sheet [data-mu]').forEach(b=>b.onclick=()=>{ closeSheet(); matnLearn(c,us[+b.dataset.mu],0,1); }); }
function matnLearn(c,u,tab,level){
  mtMark(u.id,'seen');
  const tabs=['Read','Fill in','Recall','Meaning'];
  const tabsHtml=`<div class="lstabs" role="tablist">${tabs.map((t,k)=>`<button type="button" role="tab" class="lstab ${k===tab?'on':''}" data-t="${k}" aria-selected="${k===tab}">${k+1} ${t}</button>`).join('')}</div>`;
  const lineHtml=l=>`<div class="card" style="margin:8px 0"><small class="mut">Matn ${l.n}</small><div>${escH(l.t)}</div></div>`;
  let body='';
  if(tab===0) body=(u.ar?`<div class="card lsar" lang="ar" dir="rtl" style="font-size:1.35rem;line-height:2">${esc(u.ar)}</div>`:'')+u.lines.map(lineHtml).join('')+`<p class="mut">Read it slowly, aloud if you can. Then go to Fill in.</p>`;
  if(tab===1){ body=`<p class="mut" style="margin-top:0">Type the missing English words. Blank level ${level} of 3.</p>`+u.lines.map((l,li)=>{ const b=mtBlank(l.t,level); return `<div class="card" style="margin:8px 0"><small class="mut">Matn ${l.n}</small><div style="line-height:2.3">${(b.parts||[{t:l.t}]).map(x=>x.a!=null?`${esc(x.pre)}<input type="text" class="mtb" data-a="${esc(x.a)}" size="${Math.max(4,x.a.length+1)}" autocomplete="off" autocapitalize="none" aria-label="Missing word" style="width:auto;min-width:4.5em;display:inline-block;padding:2px 6px">${esc(x.post)}`:escH(x.t)).join('')}</div></div>`; }).join('')+`<div class="qact cmp"><button type="button" class="btn p" id="mt-ck">Check</button><button type="button" class="btn s" id="mt-more">More blanks</button><button type="button" class="btn s" id="mt-less">Fewer blanks</button></div><div id="mt-fb"></div>`; }
  if(tab===2) body=`<p class="mut" style="margin-top:0">Say the matn from memory, then type it (in English) to check the key words.</p><textarea id="mt-ta" rows="5" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border-radius:12px;border:1px solid var(--line)" placeholder="Type the matn in your own memory"></textarea><div class="qact cmp"><button type="button" class="btn p" id="mt-rc">Check</button></div><div id="mt-fb"></div>`;
  if(tab===3){ const txt=u.lines.map(l=>l.t).join(' '); const glos=[]; const seen={}; (YOK.courses||[]).forEach(cc=>(cc.cards||[]).forEach(k=>{ if(k.tag!=='Arabic term') return; const key=cnorm(k.front); if(key.length<4||seen[key]) return; seen[key]=1; if((' '+cnorm(txt)+' ').indexOf(' '+key+' ')>=0) glos.push(k); }));
    const secs=mtSections(u.why); const npts=secs.reduce((n,x)=>n+x.pts.length,0);
    body=`<h3 style="margin:0 0 6px">What it means</h3>`+(secs.length?`<button type="button" class="btn p" id="mt-sw" style="margin-bottom:10px">▶ Swipe through it, one point at a time <small>(${npts} points)</small></button><p class="mut" style="margin:0 0 8px;font-size:.88rem">Or read it here, one section at a time. Tap a heading to open or close it.</p>`+secs.map((x,xi)=>`<details class="card"${xi===0?' open':''}>${x.head?`<summary><b>${escG(x.head)}</b> <small class="mut">${x.pts.length} ${x.pts.length===1?'point':'points'}</small></summary>`:`<summary><b>Meaning</b></summary>`}<ul class="bl">${x.pts.map(p=>`<li>${escG(p)}</li>`).join('')}</ul></details>`).join(''):bl('Meaning notes for this matn are not added yet.'))+(glos.length?`<div class="explain"><b>Words in this matn</b><ul>${glos.slice(0,5).map(k=>`<li><b>${escH(k.front)}</b>: ${escG(String(k.back).split('\n')[0].replace(/^(Linguistic|Linguistically):\s*/i,''))}</li>`).join('')}</ul></div>`:'')+(u.src?`<details class="card"><summary><b>Sources</b></summary><p>${escG(u.src)}</p></details>`:''); }
  const nxt=tab<3?`<button type="button" class="btn p" id="mt-n">Next: ${tabs[tab+1]} →</button>`:`<button type="button" class="btn p" id="mt-done">Alhamdulillah, done: back to the matn list</button>`;
  shell(u.front, `<div class="lsbar" aria-hidden="true"><i style="width:${(tab+1)*25}%"></i></div>`+tabsHtml+body+`<div style="height:10px"></div>`+nxt, backList(c), null);
  document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>matnLearn(c,u,+b.dataset.t,level));
  const n=document.getElementById('mt-n'); if(n) n.onclick=()=>matnLearn(c,u,tab+1,level);
  const d=document.getElementById('mt-done'); if(d) d.onclick=()=>backList(c)();
  const sw=document.getElementById('mt-sw'); if(sw) sw.onclick=()=>{ const units=mtSections(u.why).map(x=>({head:x.head||u.front,sub:u.front,full:x.pts.map(p=>'• '+p).join('\n'),pts:x.pts,src:u.src})); const again=()=>deckPage(c,'mtm-'+u.id,u.front,'Swipe or tap Next to go one point at a time, or switch to Full text.',units,again); window.__fresh=true; again(); };
  const mo=document.getElementById('mt-more'); if(mo) mo.onclick=()=>matnLearn(c,u,1,Math.min(3,level+1));
  const le=document.getElementById('mt-less'); if(le) le.onclick=()=>matnLearn(c,u,1,Math.max(1,level-1));
  const ck=document.getElementById('mt-ck'); if(ck) ck.onclick=()=>{ const nz=x=>String(x).toLowerCase().replace(/[^\p{L}\p{N}]/gu,''); let miss=0,tot=0; document.querySelectorAll('.mtb').forEach(i=>{ tot++; const ok=nz(i.value)===nz(i.dataset.a); i.style.borderColor=ok?'#3a8a5a':'#c0504d'; if(!ok){ miss++; i.value=i.dataset.a; i.disabled=true; } });
    const fb=document.getElementById('mt-fb'); if(miss){ mtMark(u.id,'again'); } fb.innerHTML=`<div class="explain" id="fbk"><b>${miss?`${tot-miss} of ${tot} right.`:'Alhamdulillah, all right.'}</b> ${miss?'The words you missed are filled in for you, and this matn is saved under "worth another look". Try again whenever you like.':'Tap More blanks to make it a little harder.'}</div>`; jumpFb(); };
  const rc=document.getElementById('mt-rc'); if(rc) rc.onclick=()=>{ const val=document.getElementById('mt-ta').value; const ans=u.lines.map(l=>l.t).join(' '); const r=checkAnswer(ans,val); if(!r.ok) mtMark(u.id,'again'); document.getElementById('mt-fb').innerHTML=kpHTML(r,val)+`<div class="explain" id="fbk"><b>The matn</b>${u.lines.map(lineHtml).join('')}<small class="mut">This checks key words only. It is not a marker.</small></div>`; jumpFb(); };
}
})();
