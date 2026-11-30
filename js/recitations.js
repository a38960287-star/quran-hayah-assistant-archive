/* التلاوات: قراء mp3quran.net + مشغّل صوتي + قائمة تشغيل */
(()=>{"use strict";const {$,$$,ls,AR,ic,norm,toast,getJSON,setRecent,surahList}=QH;
const rau=$("#rau"),URL_="https://www.mp3quran.net/api/v3/reciters?language=ar",POP=["العفاسي","المعيقلي","عبد الباسط","المنشاوي","الحصري","السديس","الشريم","الغامدي","الدوسري","العجمي","القطامي","البلوشي"];
let L=[],SUR=[],loaded=false,shown=48,q="",ctx=null,queue=ls.j("qh_queue",[]),qi=-1,now=null,seeking=false;
const msg=t=>$("#rMsg").textContent=t||"",pad=n=>String(n).padStart(3,"0"),fmt=s=>{if(!isFinite(s))return"00:00";s=Math.floor(s);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
const sn=n=>(SUR[n-1]&&SUR[n-1].name)||("سورة "+AR(n)),url=(sv,n)=>(sv.endsWith("/")?sv:sv+"/")+pad(n)+".mp3";
const avail=m=>{if(m.l==="*")return Array.from({length:114},(_,i)=>i+1);return m.l.split(",").map(Number).filter(Boolean)};
async function load(){if(loaded)return;msg("جارٍ تحميل قائمة القراء…");SUR=(await surahList())||[];
 let c=ls.j("qh_rcl2",null);if(c&&Date.now()-c.t<6048e5){L=c.L}else{try{const j=await getJSON(URL_,25000);L=(j.reciters||[]).map(r=>({id:r.id,name:r.name,m:(r.moshaf||[]).slice(0,5).map(m=>({n:m.name,s:m.server,l:m.surah_total>=114?"*":m.surah_list}))})).filter(r=>r.m.length);ls.sj("qh_rcl2",{t:Date.now(),L})}
  catch(e){if(c)L=c.L;else{msg("تعذّر تحميل قائمة القراء الآن، تحقق من اتصالك ثم أعد فتح القسم.");return}}}
 loaded=true;msg("");QH.index(L.map(r=>({t:r.name,s:"قارئ — التلاوات",h:"#recite",x:"قارئ تلاوة قرآن"})));renderList()}
function renderList(){const g=$("#rGrid");g.textContent="";const F=L.filter(r=>!q||norm(r.name).includes(norm(q)));
 if(!F.length){msg("لا يوجد قارئ بهذا الاسم.");$("#rMore").hidden=true;return}msg("");
 F.slice(0,shown).forEach(r=>{const b=document.createElement("button");b.type="button";b.className="rc";const av=document.createElement("span"),n=document.createElement("b"),s=document.createElement("small");av.className="av";av.textContent=[...r.name.replace(/^(الشيخ|الدكتور|د\.)\s*/,"")][0]||"ق";n.textContent=r.name;s.textContent=r.m.length>1?AR(r.m.length)+" مصاحف/روايات":"مصحف مرتّل";b.append(av,n,s);b.onclick=()=>openReciter(r);g.append(b)});
 $("#rMore").hidden=F.length<=shown}
$("#rMore").onclick=()=>{shown+=48;renderList()};
$("#rSearch").addEventListener("input",e=>{q=e.target.value.trim();shown=48;renderList()});
$("#rChips").innerHTML=POP.map(p=>`<button type="button" class="tab">${p}</button>`).join("");
$("#rChips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;q=b.textContent;$("#rSearch").value=q;shown=48;renderList()});
/* صفحة القارئ */
function openReciter(r){$("#rList").hidden=true;const d=$("#rDetail");d.hidden=false;$("#rdName").textContent=r.name;const sel=$("#rMos");sel.innerHTML=r.m.map((m,i)=>`<option value="${i}">${m.n}</option>`).join("");
 const draw=()=>{const m=r.m[+sel.value],A=avail(m),box=$("#rSur");box.textContent="";ctx={r,m,A};
  A.forEach(n=>{const w=document.createElement("div"),b=document.createElement("button"),a=document.createElement("button");w.className="sb";b.type="button";b.textContent=`${AR(n)}. ${sn(n)}`;b.onclick=()=>playNow({rn:r.name,mn:m.n,sv:m.s,n},-1);a.type="button";a.className="ad";a.textContent="＋";a.setAttribute("aria-label","إضافة إلى قائمة التشغيل");a.onclick=()=>{addQ({rn:r.name,mn:m.n,sv:m.s,n});};w.append(b,a);box.append(w)});
  $("#rdInfo").textContent=`${AR(A.length)} سورة متاحة لهذا المصحف`};
 sel.onchange=draw;draw();scrollTo(0,0)}
$("#rBack").onclick=()=>{$("#rDetail").hidden=true;$("#rList").hidden=false};
/* القائمة والتشغيل */
function addQ(it){if(queue.some(x=>x.sv===it.sv&&x.n===it.n)){toast("موجودة في القائمة");return}queue.push(it);ls.sj("qh_queue",queue);toast("أُضيفت إلى قائمة التشغيل");drawQ()}
function drawQ(){const b=$("#rqList");b.textContent="";$("#rpQn").textContent=queue.length?AR(queue.length):"";if(!queue.length){b.innerHTML='<p class="note">القائمة فارغة. أضف سورًا بزر ＋ في صفحة القارئ.</p>';return}
 queue.forEach((it,i)=>{const r=document.createElement("div"),p=document.createElement("button"),d=document.createElement("button");r.className="mk";p.className="o";p.type="button";p.textContent=`${sn(it.n)} — ${it.rn}`;if(i===qi)p.classList.add("cur");p.onclick=()=>playNow(it,i);d.className="d";d.type="button";d.setAttribute("aria-label","حذف");d.innerHTML=ic("trash");d.onclick=()=>{queue.splice(i,1);if(qi>=i)qi--;ls.sj("qh_queue",queue);drawQ()};r.append(p,d);b.append(r)})}
$("#rqClear").onclick=()=>{queue=[];qi=-1;ls.sj("qh_queue",queue);drawQ()};
function playNow(it,i){QH.stopOthers("recite");now=it;qi=i;$("#rplayer").hidden=false;document.body.classList.add("hasp");rau.src=url(it.sv,it.n);rau.play().catch(()=>{});
 $("#rpTitle").textContent=`${sn(it.n)} — ${it.rn}`;setRecent(`${sn(it.n)} — ${it.rn}`);QH.hit("r:"+it.rn);drawQ();
 if("mediaSession" in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:sn(it.n),artist:it.rn,album:"القرآن حياة"})}catch(e){}}}
QH.stoppers.recite=()=>rau.pause();
function step(d){if(!now)return;if(qi>=0){const n=qi+d;if(n>=0&&n<queue.length)playNow(queue[n],n);return}
 if(ctx&&ctx.m.s===now.sv){const A=ctx.A,k=A.indexOf(now.n)+d;if(k>=0&&k<A.length)playNow({rn:now.rn,mn:now.mn,sv:now.sv,n:A[k]},-1)}}
rau.addEventListener("ended",()=>{const hasNext=qi>=0?qi+1<queue.length:(ctx&&ctx.m.s===now.sv&&ctx.A.indexOf(now.n)+1<ctx.A.length);if(hasNext)step(1);else setPlay(false)});
rau.addEventListener("error",()=>{if(rau.getAttribute("src")){toast("تعذّر تشغيل هذه التلاوة الآن، جرّب غيرها أو تحقق من اتصالك");setPlay(false)}});
const setPlay=p=>{$("#rpPlay").innerHTML=ic(p?"pause":"play");$("#rpPlay").setAttribute("aria-label",p?"إيقاف مؤقت":"تشغيل")};
rau.addEventListener("playing",()=>setPlay(true));rau.addEventListener("pause",()=>setPlay(false));
rau.addEventListener("timeupdate",()=>{$("#rpTime").textContent=fmt(rau.currentTime)+" / "+fmt(rau.duration);if(!seeking&&rau.duration)$("#rpProg").value=Math.round(rau.currentTime/rau.duration*1000)});
$("#rpProg").addEventListener("input",()=>{seeking=true});$("#rpProg").addEventListener("change",e=>{seeking=false;if(isFinite(rau.duration))rau.currentTime=e.target.value/1000*rau.duration});
$("#rpVol").addEventListener("input",e=>{rau.volume=e.target.value/100});
$("#rpPlay").onclick=()=>{if(!rau.getAttribute("src"))return;rau.paused?(QH.stopOthers("recite"),rau.play().catch(()=>{})):rau.pause()};
$("#rpPrev").onclick=()=>step(-1);$("#rpNext").onclick=()=>step(1);
$("#rpClose").onclick=()=>{rau.pause();rau.removeAttribute("src");rau.load();$("#rplayer").hidden=true;document.body.classList.remove("hasp");now=null};
if("mediaSession" in navigator){try{navigator.mediaSession.setActionHandler("play",()=>rau.play());navigator.mediaSession.setActionHandler("pause",()=>rau.pause());navigator.mediaSession.setActionHandler("previoustrack",()=>step(-1));navigator.mediaSession.setActionHandler("nexttrack",()=>step(1))}catch(e){}}
drawQ();QH.on("route",({id})=>{if(id==="recite")load()});
})();
 
