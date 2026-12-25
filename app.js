(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LS={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const J=async(u,nc)=>{const r=await fetch(u,nc?{cache:'no-store'}:{});if(!r.ok)throw new Error(u);return r.json()};
let TOC,CH={},TERMS,SRCH,NEWS,cache={};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
// theme + font
const th=LS.g('th')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
document.documentElement.dataset.theme=th;
let fs=+LS.g('fs')||17;document.documentElement.style.setProperty('--fs',fs+'px');
$('#themeBtn').onclick=()=>{const d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;LS.s('th',d)};
$('#fsBtn').onclick=()=>{fs=fs>=23?15:fs+2;document.documentElement.style.setProperty('--fs',fs+'px');LS.s('fs',fs)};
// side
const side=$('#side'),scrim=$('#scrim');
const openSide=o=>{side.classList.toggle('open',o);scrim.hidden=!o};
$('#menuBtn').onclick=()=>openSide(true);$('#sideX').onclick=scrim.onclick=()=>openSide(false);
function buildSide(){let h='';for(const g of TOC.groups){h+=`<h4>${g.icon} ${esc(g.name)}</h4>`;for(const id of g.ids){const c=CH[id];h+=`<a href="#/ch/${id}" data-id="${id}">${esc(c.title)}</a>`}}$('#sideBody').innerHTML=h;$('#sideBody').onclick=e=>{if(e.target.closest('a'))openSide(false)}}
// speech
document.addEventListener('click',e=>{const b=e.target.closest('.spk');if(!b)return;const u=new SpeechSynthesisUtterance(b.dataset.say||'');u.lang='en-US';u.rate=.85;try{speechSynthesis.cancel();speechSynthesis.speak(u)}catch(x){}});
// progress
addEventListener('scroll',()=>{const h=document.documentElement;$('#prog').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'},{passive:true});
function tab(t){$$('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===t))}
const BN={book:['📚','الكتاب','٥٩ بابًا من الاستقبال للتسليم'],terms:['🔤','قاموس المصطلحات','الإنجليزي ونطقه بالمصري ومعناه'],forms:['📝','النماذج الجاهزة','افتح أو اطبع'],news:['📰','جديد التشطيبات والمطابخ والحدائق','أخبار بالمصري مع المصطلح ونطقه']};
const banner=t=>`<div class="tban" style="background-image:url(img/tabs/${t}.webp)"><div><b>${BN[t][0]} ${BN[t][1]}</b><span>${BN[t][2]}</span></div></div>`;
const chLabel=c=>c.num&&c.num!==c.title?c.num:'';
const chCard=c=>`<a href="#/ch/${c.id}"><span class="n">${esc(chLabel(c)||'مقدمة')}</span><span class="t">${esc(c.title)}<small>${AR(c.mins)} دقيقة قراءة · ${AR(c.secs.length)} قسم</small></span></a>`;
const GI=['tabs/forms','c_i02','c_i04','c_i01','c_i08','c_i11','c_i14','c_i13','c_i19','c_i23','c_i18'];
function groupsHTML(){return TOC.groups.map((g,i)=>`<div class="grp"><div class="gban" style="background-image:url(img/${GI[i]}.webp)"><h3>${g.icon} ${esc(g.name)}</h3></div><div class="chl">${g.ids.map(id=>chCard(CH[id])).join('')}</div></div>`).join('')}
async function loadNews(){if(!NEWS){try{NEWS=await J('data/news.json?t='+Date.now(),1)}catch(e){NEWS={items:[],updated:''}}}return NEWS}
const catN={finishing:'تشطيبات',kitchens:'مطابخ',gardens:'حدائق'};
const dAr=d=>{try{return new Date(d).toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'})}catch(e){return d}};
function newsCard(n){return `<article class="nw"><div class="meta"><span class="cat">${catN[n.cat]||n.cat}</span><span>${dAr(n.date)}</span><span>${esc(n.publisher)}</span></div><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><div class="nt">${n.terms.map(t=>`<div><b>${esc(t.en)} <button class="spk" data-say="${esc(t.en)}" title="انطق">🔊</button></b><i>${esc(t.pr)}</i> — ${esc(t.ar)}</div>`).join('')}</div>${n.note?`<div class="note">${esc(n.note)}</div>`:''}<p style="margin:.6rem 0 0"><a class="btn" href="${esc(n.url)}" target="_blank" rel="noopener">المصدر الأصلي ↗</a></p></article>`}
// views
async function home(){
 tab('home');const nw=await loadNews();const last=LS.g('last');
 const paths=[['موظف استقبال','#/ch/c1d'],['رافع مقاسات','#/ch/c1d/c1d-s9'],['مالك شركة','#/ch/c1a'],['كهرباء','#/ch/c7'],['سباكة','#/ch/c8'],['مطابخ','#/ch/c14a'],['حدائق','#/ch/c15c'],['عقد جاهز','#/ch/c1c'],['التسليم','#/ch/c18']];
 $('#app').innerHTML=`<section class="hero"><div style="font-size:.9rem;color:var(--gold2)">كتاب تفاعلي بالمصري · نسخة 2026</div><h1>مدير شركة <em>تشطيبات</em> محترف</h1><p>كل بند من الاستلام للتسليم، بالمصطلح الإنجليزي ونطقه بالمصري ومعناه. مع نماذج جاهزة وأخبار جديدة.</p><form class="hsearch" id="hs"><input placeholder="ابحث: عزل، كابل سويدي، فوجة، Back-buttering…" aria-label="بحث"><button>بحث</button></form><div class="stats"><span><b>${AR(TOC.chapters.length)}</b> بابًا</span><span><b>${AR(TERMS?TERMS.length:762)}</b> مصطلحًا</span><span><b>${AR(Object.keys(CH).length?'١٤٤':'')}</b> صورة</span><span><b>٢</b> نموذج تشغيل جاهز</span></div></section>
 ${last&&CH[last]?`<h2 class="sec">كمّل من حيث وقفت</h2><div class="chl">${chCard(CH[last])}</div>`:''}
 <section class="credit"><div class="orn">❖ ﷽ ❖</div><h2>علم ينتفع به</h2><p class="dua">صدقة جارية على روح أمي. اللهم ارحمها واغفر لها، وأنزلها منازل الأبرار، واجعل هذا العمل في ميزان حسناتها.</p><p>الكتاب ده <b>ترجمة وإعداد م. سامح هباش</b>، اتجمّع من مصادر عالمية موثوقة (أدلة المصنّعين، ومعايير الصناعة، ومراجع المقاولات)، واتحوّل للمصري ومعاه المصطلح الإنجليزي ونطقه ومعناه، علشان أي صاحب شقة أو فيلا أو مقاول يستفيد منه.</p><p class="sm">اللي يستفيد منه يدعي لها بالرحمة، وكل من ينشره له أجر إن شاء الله.</p></section>
 <h2 class="sec">أنا عايز…</h2><div class="path">${paths.map(p=>`<a href="${p[1]}">${p[0]}</a>`).join('')}</div>
 <h2 class="sec">جديد التشطيبات والمطابخ والحدائق</h2><div class="grid">${nw.items.slice(0,3).map(n=>`<a class="card" href="#/news"><div class="ic">📰</div><h3>${esc(n.title)}</h3><p>${catN[n.cat]} · ${dAr(n.date)}</p></a>`).join('')}</div>
 <h2 class="sec">أبواب الكتاب</h2>${groupsHTML()}`;
 $('#hs').onsubmit=e=>{e.preventDefault();openSearch($('#hs input').value)};
}
function book(){tab('book');$('#app').innerHTML=banner('book')+`${groupsHTML()}`}
async function chapter(id,sec){
 tab('book');const c=CH[id];if(!c){location.hash='#/';return}
 LS.s('last',id);$('#app').innerHTML='<div class="skel"><i></i><i></i><i></i></div>';
 if(!cache[id])cache[id]=await (await fetch(`ch/${id}.html`)).text();
 const all=TOC.chapters.map(x=>x.id),i=all.indexOf(id),pv=CH[all[i-1]],nx=CH[all[i+1]];
 $('#app').innerHTML=`<div class="chhead"><div class="k">${esc(chLabel(c)||'مقدمة')}</div><h1>${esc(c.title)}</h1><div class="chbar"><button id="pr">🖨 طباعة الباب</button><a class="btn" href="#/terms">📖 قاموس المصطلحات</a><span class="btn">⏱ ${AR(c.mins)} دقيقة</span></div></div>
 <div class="mini" id="mini">${c.secs.map(s=>`<a href="#/ch/${id}/${s[0]}" data-s="${s[0]}">${esc(s[1].replace(/^[^:]{1,14}:\s*/,''))}</a>`).join('')}</div>
 <div class="prose" id="prose">${cache[id]}</div>
 <div class="pn">${nx?`<a href="#/ch/${nx.id}"><small>التالي ←</small>${esc(nx.title)}</a>`:'<span></span>'}${pv?`<a href="#/ch/${pv.id}"><small>→ السابق</small>${esc(pv.title)}</a>`:''}</div>`;
 $$('#prose h2').forEach(h=>{const b=document.createElement('button');b.className='btn';b.textContent='🖨';b.title='اطبع هذا القسم';b.style.cssText='float:left;font-size:.75rem;padding:.1rem .6rem';b.onclick=()=>printSec(h);h.prepend(b)});
 $('#pr').onclick=()=>{$('#printArea').innerHTML=`<h1>${esc(c.title)}</h1>`+$('#prose').innerHTML;setTimeout(()=>print(),50)};
 $$('#sideBody a').forEach(a=>a.classList.toggle('on',a.dataset.id===id));
 if(sec){const el=document.getElementById(sec);el&&setTimeout(()=>el.scrollIntoView(),30)}else scrollTo(0,0);
 const hs=$$('#prose h2');const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){$$('#mini a').forEach(a=>a.classList.toggle('on',a.dataset.s===e.target.id));const a=$('#mini a.on');a&&a.scrollIntoView({inline:'center',block:'nearest'})}})},{rootMargin:'-60px 0px -75% 0px'});hs.forEach(h=>io.observe(h));
}
function printSec(h){const w=document.createElement('div');let n=h.cloneNode(true);n.querySelectorAll('button').forEach(b=>b.remove());w.appendChild(n);let x=h.nextElementSibling;while(x&&x.tagName!=='H2'){w.appendChild(x.cloneNode(true));x=x.nextElementSibling}$('#printArea').innerHTML=w.innerHTML;setTimeout(()=>print(),50)}
async function terms(q0){
 tab('terms');if(!TERMS)TERMS=await J('data/terms.json');
 $('#app').innerHTML=banner('terms')+`<h2 class="sec">${AR(TERMS.length)} مصطلحًا</h2><div class="tbar"><input id="tq" placeholder="ابحث بالإنجليزي أو النطق أو المعنى…" value="${esc(q0||'')}"><div class="az" id="az"></div></div><div id="tl"></div><p style="text-align:center"><button class="btn" id="more" hidden>عرض المزيد</button></p>`;
 let letter='',lim=60,list=[];
 const L=['الكل',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
 $('#az').innerHTML=L.map(l=>`<button data-l="${l==='الكل'?'':l}" class="${l==='الكل'?'on':''}">${l}</button>`).join('');
 const draw=()=>{const q=norm($('#tq').value.trim());list=TERMS.filter(t=>(!letter||t.en[0].toUpperCase()===letter)&&(!q||norm(t.en+' '+t.pr+' '+t.ar).includes(q)));$('#tl').innerHTML=list.slice(0,lim).map(t=>`<div class="tm"><div class="en">${esc(t.en)} <button class="spk" data-say="${esc(t.en)}">🔊</button></div><div class="pr">${esc(t.pr)}</div><div class="ar">${esc(t.ar)}</div><a href="#/ch/${t.c}">← ${esc(t.t)}</a></div>`).join('')||'<p>مفيش نتيجة.</p>';$('#more').hidden=list.length<=lim};
 $('#tq').oninput=()=>{lim=60;draw()};$('#more').onclick=()=>{lim+=100;draw()};
 $('#az').onclick=e=>{const b=e.target.closest('button');if(!b)return;letter=b.dataset.l;lim=60;$$('#az button').forEach(x=>x.classList.toggle('on',x===b));draw()};draw();
}
function forms(){
 tab('forms');
 const F=[['📝','نموذج ١: استمارة استقبال طلب شغل','تتملى مع العميل في المحادثة (فيسبوك / إنستجرام / موقع)',/نموذج \(١\)/],['📏','نموذج ٢: ورقة رفع المقاسات','للمهندس أو الفني في الموقع',/نموذج \(٢\)/],['🧮','ورقة الحصر (Quantity Take-off)','حساب الكميات والهالك',/ورقة الحصر/],['📃','عقد مقاولة تشطيب كامل','نموذج العقد مع الملاحق',/عقد مقاولة أعمال تشطيب/],['🔎','محضر حالة الموقع قبل البدء','ملحق (٩) من العقد',/ملحق \(9\)/],['🔑','محضر استلام ابتدائي','ملحق (٧)',/ملحق \(7\)/],['🔁','أمر تغيير / ملحق','ملحق (٦)',/ملحق \(6\)/],['✅','قايمة الملاحظات (Snag List)','قبل التسليم النهائي',/قايمة الملاحظات/]];
 let h=banner('forms')+'<p style="color:var(--mut)">افتح النموذج أو اطبعه مباشرة (🖨) وهيطلع لوحده من غير باقي الصفحة.</p>';
 for(const [ic,t,d,re] of F){let hit;for(const c of TOC.chapters){const s=c.secs.find(s=>re.test(s[1]));if(s){hit=[c.id,s[0]];break}}if(!hit)continue;h+=`<div class="fc"><span class="ic">${ic}</span><div><h3>${t}</h3><p>${d}</p></div><a class="btn" href="#/ch/${hit[0]}/${hit[1]}">فتح</a><button class="btn" data-pf="${hit[0]}|${hit[1]}">🖨 طباعة</button></div>`}
 $('#app').innerHTML=h;
 $('#app').onclick=async e=>{const b=e.target.closest('[data-pf]');if(!b)return;const [c,s]=b.dataset.pf.split('|');if(!cache[c])cache[c]=await (await fetch(`ch/${c}.html`)).text();const d=document.createElement('div');d.innerHTML=cache[c];const hh=d.querySelector('#'+s);const w=document.createElement('div');w.appendChild(hh.cloneNode(true));let x=hh.nextElementSibling;while(x&&x.tagName!=='H2'){w.appendChild(x.cloneNode(true));x=x.nextElementSibling}$('#printArea').innerHTML=w.innerHTML;setTimeout(()=>print(),50)};
}
async function news(){
 tab('news');$('#app').innerHTML='<div class="skel"><i></i><i></i></div>';const n=await loadNews();LS.s('seen',n.updated||'');$('#newsDot').hidden=true;
 let cat='';
 const draw=()=>{$('#nl').innerHTML=n.items.filter(x=>!cat||x.cat===cat).map(newsCard).join('')||'<p>مفيش أخبار دلوقتي.</p>'};
 $('#app').innerHTML=banner('news')+`<p style="color:var(--mut)">آخر تحديث: <b>${n.updated?dAr(n.updated):'—'}</b> · ${esc(n.note||'')}</p><div class="chips" id="ch"><button class="on" data-c="">الكل</button><button data-c="finishing">تشطيبات</button><button data-c="kitchens">مطابخ</button><button data-c="gardens">حدائق</button></div><div id="nl"></div>`;
 $('#ch').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;$$('#ch button').forEach(x=>x.classList.toggle('on',x===b));draw()};draw();
}
// search
async function openSearch(q){$('#srch').hidden=false;$('#q').value=q||'';$('#q').focus();if(!SRCH){$('#qres').innerHTML='<div class="skel"><i></i></div>';[SRCH,TERMS]=await Promise.all([J('data/search.json'),TERMS||J('data/terms.json')])}doSearch()}
function doSearch(){
 const q=$('#q').value.trim();if(q.length<2){$('#qres').innerHTML='<p style="color:var(--mut);text-align:center">اكتب كلمتين على الأقل…</p>';return}
 const tk=norm(q).split(/\s+/).filter(Boolean);
 const tm=TERMS.filter(t=>{const s=norm(t.en+' '+t.pr+' '+t.ar);return tk.every(k=>s.includes(k))}).slice(0,6);
 const r=[];for(const c of SRCH){const a=norm(c.st+' '+c.ct),b=norm(c.x);if(!tk.every(k=>a.includes(k)||b.includes(k)))continue;let sc=0;tk.forEach(k=>{if(a.includes(k))sc+=5;sc+=Math.min(3,b.split(k).length-1)});r.push([sc,c])}
 r.sort((x,y)=>y[0]-x[0]);
 const hl=s=>{let o=esc(s);tk.forEach(k=>{});return o};
 const snip=c=>{const n=norm(c.x);const i=n.indexOf(tk[0]);const st=Math.max(0,(i<0?0:i)-60);return esc(c.x.slice(st,st+170))};
 $('#qres').innerHTML=(tm.length?`<h4>مصطلحات</h4>${tm.map(t=>`<a class="hit" href="#/terms?q=${encodeURIComponent(t.en)}"><b style="direction:ltr;display:block;text-align:left">${esc(t.en)}</b><small>${esc(t.pr)}</small><p>${esc(t.ar)}</p></a>`).join('')}`:'')+`<h4>في الكتاب (${AR(r.length)})</h4>`+(r.slice(0,40).map(([,c])=>`<a class="hit" href="#/ch/${c.c}/${c.s}"><small>${esc(c.ct)}</small><br><b>${esc(c.st)}</b><p>…${snip(c)}…</p></a>`).join('')||'<p>مفيش نتيجة. جرّب كلمة تانية.</p>');
}
$('#srchBtn').onclick=()=>openSearch('');$('#qx').onclick=()=>{$('#srch').hidden=true};$('#q').oninput=doSearch;
addEventListener('keydown',e=>{if(e.key==='Escape')$('#srch').hidden=true;if(e.key==='/'&&document.activeElement.tagName!=='INPUT'){e.preventDefault();openSearch('')}});
$('#qres').addEventListener('click',e=>{if(e.target.closest('a'))$('#srch').hidden=true});
async function route(){
 const h=location.hash.replace(/^#\/?/,'');const [p,qs]=h.split('?');const parts=p.split('/');
 try{
  if(parts[0]==='ch')await chapter(parts[1],parts[2]);
  else if(parts[0]==='terms')await terms(new URLSearchParams(qs||'').get('q'));
  else if(parts[0]==='forms')forms();else if(parts[0]==='news')await news();else if(parts[0]==='book')book();else await home();
 }catch(e){$('#app').innerHTML='<p style="text-align:center">حصلت مشكلة في التحميل. أعد المحاولة.</p>';console.error(e)}
}
addEventListener('hashchange',route);
(async()=>{
 TOC=await J('data/toc.json');TOC.chapters.forEach(c=>CH[c.id]=c);buildSide();
 loadNews().then(n=>{if(n.updated&&n.updated!==LS.g('seen'))$('#newsDot').hidden=false});
 route();
})();
})();
