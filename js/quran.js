/* القرآن الكريم: سور/أجزاء/صفحات + بحث + تفسير + ترجمات + تلاوة آية بآية + مفضلة وعلامات */
(()=>{"use strict";const {$,$$,ls,AR,ic,toast,getJSON,copyTxt,share,stripBsm,fav,setRecent,surahList}=QH;
const REC=[{k:"alafasy",n:"مشاري العفاسي",s:[["ar.alafasy",128]]},{k:"minshawi",n:"المنشاوي (مجوَّد)",s:[["ar.minshawimujawwad",64],["ar.minshawi",128]]},{k:"husary",n:"الحصري",s:[["ar.husary",128]]},{k:"basit",n:"عبد الباسط (مرتّل)",s:[["ar.abdulbasit",192],["ar.abdulbasitmurattal",128]]},{k:"maher",n:"ماهر المعيقلي",s:[["ar.mahermuaiqly",128]]},{k:"ajamy",n:"أحمد العجمي",s:[["ar.ajamy",128],["ar.ahmedajamy",128]]}];
const TR=[["","بدون ترجمة"],["en.sahih","English — Saheeh International"],["fr.hamidullah","Français — Hamidullah"],["es.cortes","Español — Cortés"],["de.aburida","Deutsch — Abu Rida"],["tr.diyanet","Türkçe — Diyanet"],["id.indonesian","Indonesia"],["ur.jalandhry","اردو — جالندھری"],["ru.kuliev","Русский — Кулиев"]];
const TAF=[["ar.muyassar","التفسير الميسر"],["ar.jalalayn","تفسير الجلالين"]];
const LIM={surah:114,juz:30,page:604};
let SUR=[],cur=null,mode="surah",marks=ls.j("qh_marks",[]),mf=+ls.get("qh_mf")||0,seeking=false,inited=false,amI=0,tafI=0;
const au=$("#au"),pg=$("#mPage"),A={i:-1,k:0,best:0,rep:false,auto:ls.get("qh_auto")!=="0",sp:1},JC=new Map();
const mm_=t=>$("#mMsg").textContent=t||"",rec=()=>REC.find(r=>r.k===$("#recSel").value)||REC[0],sname=s=>(SUR[s-1]&&SUR[s-1].name)||("سورة "+AR(s));
const ayEl=i=>pg.querySelector(`.ay[data-i="${i}"]`),setPlay=p=>{$("#aPlay").innerHTML=ic(p?"pause":"play");$("#aPlay").setAttribute("aria-label",p?"إيقاف مؤقت":"تشغيل")};
const setPos=(n,a)=>ls.sj("qh_pos",{n,a});
const pack=I=>I.map(x=>[x.g,x.s,x.n,x.t,x.h?x.h.name:0,x.h?x.h.b:"",x.pg,x.j]),unpack=A=>A.map(a=>({g:a[0],s:a[1],n:a[2],t:a[3],h:a[4]?{name:a[4],b:a[5]}:null,pg:a[6],j:a[7]}));
const mk=(Y,sn,sname)=>Y.map(x=>{const s=x.surah?x.surah.number:sn,nm=x.surah?x.surah.name:sname;let t=x.text,h=null;if(x.numberInSurah===1){const r=(s!==1&&s!==9)?stripBsm(t):{b:"",rest:t};t=r.rest;h={name:nm,b:r.b}}return{g:x.number,s,n:x.numberInSurah,t,h,pg:x.page,j:x.juz}});
async function fetchUnit(kind,n){const key=kind==="juz"?null:`qh_${kind[0]}4_${n}`,c=key&&ls.j(key,null);
 if(c)return{title:c.title,items:unpack(c.a)};if(kind==="juz"&&JC.has(n))return JC.get(n);
 const j=await getJSON(`https://api.alquran.cloud/v1/${kind}/${n}/quran-uthmani`,20000),d=j.data,Y=d.ayahs;if(!Y||!Y.length)throw new Error("empty");
 const items=kind==="surah"?mk(Y,n,d.name):mk(Y);const title=kind==="surah"?d.name:kind==="juz"?"الجزء "+AR(n):"الصفحة "+AR(n),o={title,items};
 if(key)ls.sj(key,{title,a:pack(items)});else JC.set(n,o);return o}
/* الواجهة */
if(mf)pg.style.setProperty("--mf",mf+"rem");$("#aAuto").setAttribute("aria-pressed",A.auto);
function fz(d){const t=pg.querySelector(".mtext"),b=mf||(t?parseFloat(getComputedStyle(t).fontSize)/16:2);mf=Math.min(3.6,Math.max(1.1,+(b+d).toFixed(2)));ls.set("qh_mf",String(mf));pg.style.setProperty("--mf",mf+"rem")}
$("#fPlus").onclick=()=>fz(.15);$("#fMinus").onclick=()=>fz(-.15);
function setModeUI(){$$("#qModes button").forEach(b=>b.setAttribute("aria-selected",b.dataset.m===mode));["surah","juz","page","find"].forEach(m=>{$("#qb-"+m).hidden=m!==mode})}
function render(){const it0=cur.items[0];pg.textContent="";const h=document.createElement("h2");h.textContent=cur.title;pg.append(h);
 const meta=document.createElement("p");meta.className="note qmeta";const ps=cur.items.map(x=>x.pg).filter(Boolean);meta.textContent=`الجزء ${AR(it0.j)} · ${ps.length?"الصفحة "+AR(ps[0])+(ps[ps.length-1]!==ps[0]?"–"+AR(ps[ps.length-1]):""):""}`;pg.append(meta);
 let tx=null;const newTx=()=>{tx=document.createElement("div");tx.className="mtext";tx.lang="ar";pg.append(tx)};
 cur.items.forEach((it,i)=>{if(it.h){if(!(cur.kind==="surah"&&i===0)){const sh=document.createElement("h3");sh.className="shd";sh.textContent=it.h.name;pg.append(sh)}if(it.h.b){const b=document.createElement("p");b.className="bsm";b.textContent=it.h.b;pg.append(b)}tx=null}
  if(!tx)newTx();const s=document.createElement("span");s.className="ay";s.dataset.i=i;s.append(it.t+" ");const an=document.createElement("span");an.className="an";an.textContent="﴿"+AR(it.n)+"﴾";
  const b=document.createElement("button");b.className="mn";b.type="button";b.textContent="⋯";b.setAttribute("aria-label","خيارات الآية "+AR(it.n));s.append(an,b);tx.append(s," ")});
 pg.classList.toggle("withtr",!!$("#trSel").value);if($("#trSel").value)applyTr()}
async function load(kind,n,a){n=+n;stopAudio();cur=null;mode=kind;setModeUI();$("#surahSel").value=kind==="surah"?n:$("#surahSel").value;if(kind==="juz")$("#juzSel").value=n;if(kind==="page")$("#pageIn").value=n;
 pg.innerHTML='<p class="note">جارٍ التحميل…</p>';let d;
 try{d=await fetchUnit(kind,n)}catch(e){pg.innerHTML='<p class="note">تعذّر تحميل النص الآن. لا نعرض نصًا ناقصًا — تحقق من اتصالك ثم حاول مرة أخرى.</p>';return}
 cur={kind,id:n,title:d.title,items:d.items};render();ls.sj("qh_view",{k:kind,n});QH.hit("q:"+kind+n);
 if(a>0){const i=cur.items.findIndex(x=>x.n===a);if(i>=0){ayEl(i).classList.add("last");ayEl(i).scrollIntoView({block:"center"})}}}
const openSurah=(n,a)=>load("surah",n,a);
/* الترجمة */
async function getTr(ed,s){const k=`qh_tr_${ed}_${s}`,c=ls.j(k,null);if(c)return c;const j=await getJSON(`https://api.alquran.cloud/v1/surah/${s}/${ed}`,15000),T=j.data.ayahs.map(a=>a.text);ls.sj(k,T);return T}
async function applyTr(){$$(".trl",pg).forEach(e=>e.remove());const ed=$("#trSel").value;pg.classList.toggle("withtr",!!ed);ls.set("qh_tr",ed);if(!ed||!cur)return;
 try{const M={};await Promise.all([...new Set(cur.items.map(x=>x.s))].map(async s=>{M[s]=await getTr(ed,s)}));
  cur.items.forEach((x,i)=>{const e=ayEl(i);if(!e)return;const sp=document.createElement("span");sp.className="trl";sp.lang=ed.slice(0,2);sp.dir=ed.startsWith("ur")?"rtl":"ltr";sp.textContent=M[x.s][x.n-1]||"";e.append(sp)})}
 catch(e){mm_("تعذّر تحميل الترجمة الآن، تحقق من اتصالك.");$("#trSel").value="";pg.classList.remove("withtr")}}
/* التفسير */
async function loadTaf(){const it=cur&&cur.items[tafI];if(!it)return;const ed=$("#tafEd").value,k=`qh_tf_${ed}_${it.g}`,box=$("#tafX");ls.set("qh_ted",ed);
 $("#tafT").textContent=`${sname(it.s)} · الآية ${AR(it.n)}`;$("#tafA").textContent=it.t;let t=ls.j(k,null);
 if(!t){box.textContent="جارٍ تحميل التفسير…";try{const j=await getJSON(`https://api.alquran.cloud/v1/ayah/${it.g}/${ed}`);t=j.data.text;if(!t)throw 0;ls.sj(k,t)}catch(e){box.textContent="تعذّر تحميل التفسير الآن، تحقق من اتصالك ثم أعد الفتح.";return}}
 box.textContent=t}
function showTaf(i){tafI=i;$$(".sheet").forEach(s=>s.hidden=true);$("#sheetTaf").hidden=false;document.body.classList.add("sh");loadTaf()}
$("#tafEd").onchange=loadTaf;
/* العلامات */
function renderMarks(){const m=$("#mMarks");m.textContent="";if(!marks.length){const p=document.createElement("p");p.className="note";p.style.textAlign="start";p.textContent="لا توجد علامات محفوظة بعد.";m.append(p);return}
 marks.forEach(x=>{const r=document.createElement("div"),o=document.createElement("button"),d=document.createElement("button");r.className="mk";o.className="o";o.type="button";o.textContent=`${AR(x.n)}. ${x.name||sname(x.n)} — آية ${AR(x.a||1)}`;o.onclick=()=>openSurah(x.n,x.a||0);
  d.className="d";d.type="button";d.setAttribute("aria-label","حذف العلامة");d.innerHTML=ic("trash");d.onclick=()=>{marks=marks.filter(y=>!(y.n===x.n&&(y.a||1)===(x.a||1)));ls.sj("qh_marks",marks);renderMarks()};r.append(o,d);m.append(r)})}
function saveMark(i){const it=cur.items[i];if(marks.some(x=>x.n===it.s&&(x.a||1)===it.n)){toast("العلامة محفوظة مسبقًا");return}marks.push({n:it.s,a:it.n,name:sname(it.s)});ls.sj("qh_marks",marks);setPos(it.s,it.n);renderMarks();toast("تم حفظ العلامة")}
$("#mAdd").onclick=()=>{if(cur)saveMark(A.i>=0?A.i:0)};
/* الصوت: ملف لكل آية؛ نجرّب الجودة/الإصدار البديل عند الفشل */
const cands=()=>{const o=[];rec().s.forEach(([ed,br])=>[br,128,64,192].forEach(b=>{if(!o.some(x=>x[0]===ed&&x[1]===b))o.push([ed,b])}));return o};
function mark(i){$$(".ay.now,.ay.last",pg).forEach(e=>e.classList.remove("now","last"));const e=ayEl(i);if(e){e.classList.add("now");e.scrollIntoView({block:"center",behavior:"smooth"})}}
function playAy(i,k){if(!cur||i<0||i>=cur.items.length)return;QH.stopOthers("quran");const cs=cands();if(k==null)k=Math.min(A.best,cs.length-1);
 if(k>=cs.length){au.removeAttribute("src");au.load();setPlay(false);mm_("تعذّر تشغيل التلاوة الآن، تحقق من اتصالك أو جرّب قارئًا آخر.");return}
 const it=cur.items[i];A.i=i;A.k=k;mark(i);setPos(it.s,it.n);au.src=`https://cdn.islamic.network/quran/audio/${cs[k][1]}/${cs[k][0]}/${it.g}.mp3`;au.defaultPlaybackRate=au.playbackRate=A.sp;au.play().catch(()=>{})}
function stopAudio(){au.pause();au.removeAttribute("src");au.load();A.i=-1;setPlay(false);$$(".ay.now",pg).forEach(e=>e.classList.remove("now"));$("#aProg").value=0}
QH.stoppers.quran=()=>au.pause();
const isPlaying=()=>!au.paused&&!!au.getAttribute("src");
function tapAy(i){if(A.i===i&&au.getAttribute("src")&&!au.ended)au.paused?au.play().catch(()=>{}):au.pause();else playAy(i)}
async function unit(d,play){if(!cur)return;const n=cur.id+d;if(n<1||n>LIM[cur.kind])return;await load(cur.kind,n);if(play&&cur&&cur.id===n)playAy(0)}
au.addEventListener("error",()=>{if(au.getAttribute("src"))playAy(A.i,A.k+1)});
au.addEventListener("playing",()=>{A.best=A.k;setPlay(true);mm_("");const it=cur.items[A.i];setRecent(`${sname(it.s)} · الآية ${AR(it.n)} — ${rec().n}`)});
au.addEventListener("pause",()=>setPlay(false));
au.addEventListener("ended",()=>{if(!cur)return;if(A.rep)playAy(A.i,A.k);else if(A.i+1<cur.items.length)playAy(A.i+1,A.k);else if(A.auto&&cur.id<LIM[cur.kind])unit(1,true);else{setPlay(false);mark(-1)}});
au.addEventListener("timeupdate",()=>{if(!cur||A.i<0)return;$("#aTime").textContent=`آية ${AR(A.i+1)} / ${AR(cur.items.length)}`;if(!seeking)$("#aProg").value=Math.round((A.i+(au.duration?au.currentTime/au.duration:0))/cur.items.length*1000)});
$("#aProg").addEventListener("input",()=>{seeking=true});$("#aProg").addEventListener("change",e=>{seeking=false;if(cur)playAy(Math.min(cur.items.length-1,Math.floor(e.target.value/1000*cur.items.length)))});
$("#aVol").addEventListener("input",e=>{au.volume=e.target.value/100});
$("#aSpd").onchange=e=>{A.sp=+e.target.value;au.playbackRate=au.defaultPlaybackRate=A.sp};
$("#aRep").onclick=e=>{A.rep=!A.rep;e.currentTarget.setAttribute("aria-pressed",A.rep)};
$("#aAuto").onclick=e=>{A.auto=!A.auto;ls.set("qh_auto",A.auto?"1":"0");e.currentTarget.setAttribute("aria-pressed",A.auto)};
$("#aPlay").onclick=()=>{if(au.getAttribute("src")&&A.i>=0&&!au.ended)au.paused?au.play().catch(()=>{}):au.pause();else{const p=ls.j("qh_pos",{}),i=cur?cur.items.findIndex(x=>x.s===p.n&&x.n===p.a):-1;playAy(i>=0?i:0)}};
$("#aPrev").onclick=()=>playAy(Math.max(0,(A.i>=0?A.i:0)-1));$("#aNext").onclick=()=>cur&&playAy(Math.min(cur.items.length-1,A.i+1));
$("#sPrev").onclick=()=>unit(-1,isPlaying());$("#sNext").onclick=()=>unit(1,isPlaying());
$("#surahSel").onchange=e=>load("surah",e.target.value);$("#juzSel").onchange=e=>load("juz",e.target.value);
$("#pageGo").onclick=()=>{const n=Math.round(+$("#pageIn").value);if(n>=1&&n<=604)load("page",n);else toast("اكتب رقم صفحة من ١ إلى ٦٠٤")};$("#pageIn").addEventListener("keydown",e=>{if(e.key==="Enter")$("#pageGo").click()});
$("#recSel").onchange=e=>{ls.set("qh_rec",e.target.value);A.best=0;if(isPlaying())playAy(A.i)};
$("#trSel").onchange=applyTr;
$$("#qModes button").forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(m==="find"){mode="find";setModeUI();$("#qfIn").focus();return}if(m===mode&&cur&&cur.kind===m)return;load(m,m==="surah"?$("#surahSel").value:m==="juz"?$("#juzSel").value:($("#pageIn").value||1))});
/* البحث في القرآن (نص مبسّط للبحث؛ تُقرأ الآية بالرسم العثماني عند فتحها) */
async function qSearch(q){const k=encodeURIComponent(q.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"").trim());if(!k)return[];
 try{const j=await getJSON(`https://api.alquran.cloud/v1/search/${k}/all/quran-simple`,15000);return(j.data&&j.data.matches||[]).map(m=>({s:m.surah.number,n:m.numberInSurah,sn:m.surah.name,text:m.text}))}catch(e){if(/404/.test(e.message))return[];throw e}}
QH.setQS(qSearch);
async function doFind(){const q=$("#qfIn").value.trim(),box=$("#qfRes");box.textContent="";if(q.length<2){box.innerHTML='<p class="note">اكتب كلمة من الآية (بدون تشكيل) للبحث.</p>';return}box.innerHTML='<p class="note">جارٍ البحث…</p>';
 try{const R=await qSearch(q);box.textContent="";if(!R.length){box.innerHTML='<p class="note">لا توجد نتائج لهذه الكلمة.</p>';return}
  const h=document.createElement("p");h.className="note";h.textContent=`${AR(R.length)} نتيجة${R.length>50?" — تُعرض أول ٥٠":""}. النص المعروض هنا مبسّط للبحث؛ افتح الآية لقراءتها بالرسم العثماني.`;box.append(h);
  R.slice(0,50).forEach(r=>{const b=document.createElement("button");b.type="button";b.className="ri";const t=document.createElement("b"),s=document.createElement("small");t.textContent=r.text;s.textContent=`${r.sn} · الآية ${AR(r.n)}`;b.append(t,s);b.onclick=()=>openSurah(r.s,r.n);box.append(b)})}
 catch(e){box.innerHTML='<p class="note">تعذّر البحث الآن، تحقق من اتصالك.</p>'}}
$("#qfGo").onclick=doFind;$("#qfIn").addEventListener("keydown",e=>{if(e.key==="Enter")doFind()});
/* قائمة الآية بتفويض الأحداث */
const am=document.createElement("div");am.className="amenu";am.hidden=true;document.body.append(am);
const ayTxt=i=>{const it=cur.items[i];return`﴿ ${it.t} ﴾\n[${sname(it.s)} : ${AR(it.n)}]\n— القرآن حياة`};
[["نسخ الآية",i=>copyTxt(ayTxt(i))],["مشاركة الآية",i=>share(ayTxt(i),location.href.split("#")[0])],["تفسير الآية",i=>showTaf(i)],["إضافة/إزالة من المفضلة",i=>{const it=cur.items[i];const o=fav.toggle("ayah",`${it.s}:${it.n}`,{text:it.t,name:sname(it.s),s:it.s,a:it.n});toast(o?"أُضيفت الآية إلى المفضلة":"أُزيلت من المفضلة")}],["حفظ علامة عند هذه الآية",i=>saveMark(i)]].forEach(([t,f])=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=()=>{am.hidden=true;if(cur)f(amI)};am.append(b)});
let amT=0;function menu(i,a){if(!cur)return;amI=i;amT=Date.now();const r=a.getBoundingClientRect();am.hidden=false;am.style.left=Math.max(8,Math.min(innerWidth-216,r.left))+"px";am.style.top=Math.max(8,Math.min(innerHeight-230,r.bottom+6))+"px"}
document.addEventListener("click",e=>{if(!e.target.closest(".amenu,.mn"))am.hidden=true});addEventListener("scroll",()=>{if(Date.now()-amT>600)am.hidden=true},{passive:true});document.addEventListener("keydown",e=>{if(e.key==="Escape")am.hidden=true});
let lp=null,skip=false;
pg.addEventListener("click",e=>{if(skip){skip=false;return}const s=e.target.closest(".ay");if(!s)return;const i=+s.dataset.i,b=e.target.closest(".mn");if(b){menu(i,b);return}tapAy(i)});
pg.addEventListener("touchstart",e=>{const s=e.target.closest(".ay");if(!s)return;clearTimeout(lp);lp=setTimeout(()=>{skip=true;setTimeout(()=>{skip=false},800);menu(+s.dataset.i,s)},550)},{passive:true});
["touchend","touchmove","touchcancel"].forEach(t=>pg.addEventListener(t,()=>clearTimeout(lp),{passive:true}));
pg.addEventListener("contextmenu",e=>{const s=e.target.closest(".ay");if(s){e.preventDefault();menu(+s.dataset.i,s)}});
/* التهيئة عند أول دخول للقسم */
async function init(){if(inited)return;inited=true;$("#recSel").innerHTML=REC.map(r=>`<option value="${r.k}">${r.n}</option>`).join("");$("#recSel").value=ls.get("qh_rec")||"alafasy";
 $("#trSel").innerHTML=TR.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join("");$("#trSel").value=ls.get("qh_tr")||"";
 $("#tafEd").innerHTML=TAF.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join("");$("#tafEd").value=ls.get("qh_ted")||TAF[0][0];
 $("#juzSel").innerHTML=Array.from({length:30},(_,i)=>`<option value="${i+1}">الجزء ${AR(i+1)}</option>`).join("");
 let L=await surahList();if(!L){L=Array.from({length:114},(_,i)=>({n:i+1,name:"سورة رقم "+AR(i+1)}));mm_("تعذّر تحميل أسماء السور الآن. يمكنك الاختيار بالرقم.")}
 SUR=L;$("#surahSel").innerHTML=L.map(s=>`<option value="${s.n}">${AR(s.n)}. ${s.name}</option>`).join("");renderMarks();
 const v=ls.j("qh_view",null),p=ls.j("qh_pos",null);
 if(p&&p.n&&(!v||v.k==="surah"))load("surah",p.n,p.a||0);else if(v)load(v.k,v.n);else load("surah",1)}
QH.on("route",({id})=>{if(id==="quran")init()});
QH.openAyah=async(s,a)=>{location.hash="#quran";await init();openSurah(s,a)};
QH.openSurah=async(s,a)=>{location.hash="#quran";await init();openSurah(s,a)};
QH.quranIndex=async()=>{const L=await surahList();return L};
})();
 
