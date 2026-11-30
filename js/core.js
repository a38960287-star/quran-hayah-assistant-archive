/* القرآن حياة — النواة المشتركة: أدوات، تخزين، توجيه، مفضلة، بحث، إعدادات، PWA */
window.QH=(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},j(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},sj(k,v){this.set(k,JSON.stringify(v))},d(k){try{localStorage.removeItem(k)}catch(e){}}};
const AR=n=>Number(n).toLocaleString("ar-EG");
const ic=(n,c="")=>`<svg class="ic ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const norm=x=>String(x).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"").replace(/[ٱأإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").toLowerCase();
const dkey=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
const bus=new EventTarget(),emit=(n,d)=>bus.dispatchEvent(new CustomEvent(n,{detail:d})),on=(n,f)=>bus.addEventListener(n,e=>f(e.detail));
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2400)}
async function getJSON(u,ms=10000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw new Error("http "+r.status);return await r.json()}finally{clearTimeout(t)}}
async function copyTxt(x){try{await navigator.clipboard.writeText(x);toast("تم النسخ")}catch(e){const t=document.createElement("textarea");t.value=x;document.body.append(t);t.select();try{document.execCommand("copy");toast("تم النسخ")}catch(_){toast("تعذّر النسخ")}t.remove()}}
async function share(x,u){if(navigator.share){try{await navigator.share(u?{text:x,url:u}:{text:x});return}catch(e){if(e&&e.name==="AbortError")return}}copyTxt(u?x+"\n"+u:x)}
/* إيقاف الوسائط الأخرى عند تشغيل وسيط جديد */
const stoppers={};const stopOthers=k=>Object.keys(stoppers).forEach(x=>{if(x!==k)try{stoppers[x]()}catch(e){}});
/* نص القرآن: من alquran.cloud فقط */
const stripBsm=t=>{const w=t.trim().split(/\s+/);return norm(w.slice(0,4).join(" "))==="بسم الله الرحمن الرحيم"?{b:w.slice(0,4).join(" "),rest:w.slice(4).join(" ")}:{b:"",rest:t}};
async function fetchAyah(s,a){const k=`qh_ay_${s}_${a}`,c=ls.j(k,null);if(c)return c;const j=await getJSON(`https://api.alquran.cloud/v1/ayah/${s}:${a}/quran-uthmani`),d=j.data;let t=d.text;if(!t)throw new Error("empty");
 if(d.numberInSurah===1&&s!==1&&s!==9)t=stripBsm(t).rest;const o={t,sn:d.surah.name,n:d.numberInSurah,g:d.number};ls.sj(k,o);return o}
async function fetchRef(ref){const [s,r]=ref.split(":"),[a,b]=r.split("-").map(Number),ns=[];for(let i=a;i<=(b||a);i++)ns.push(i);const ps=await Promise.all(ns.map(n=>fetchAyah(+s,n)));
 return{text:ps.map(p=>ps.length>1?`${p.t} ﴿${AR(p.n)}﴾`:p.t).join(" "),label:`${ps[0].sn} · ${ps.length>1?"الآيات":"الآية"} ${AR(a)}${b?"–"+AR(b):""}`}}
async function surahList(){let L=ls.j("qh_list3",null);if(L&&L.length===114)return L;try{const j=await getJSON("https://api.alquran.cloud/v1/surah");L=j.data.map(s=>({n:s.number,name:s.name,c:s.numberOfAyahs,t:s.revelationType}));if(L.length!==114)throw 0;ls.sj("qh_list3",L);return L}catch(e){return null}}
/* المفضلة الموحّدة: ayah | adhkar | book | video */
let F=ls.j("qh_fav2",null);if(!F){F=ls.j("qh_favs",[]).map(id=>({t:"video",id,ts:Date.now()}));ls.sj("qh_fav2",F)}
const fav={all:()=>F,has:(t,id)=>F.some(x=>x.t===t&&x.id===id),count:t=>t?F.filter(x=>x.t===t).length:F.length,
 toggle(t,id,meta){const i=F.findIndex(x=>x.t===t&&x.id===id);let o;if(i<0){F.push({t,id,ts:Date.now(),...meta});o=true}else{F.splice(i,1);o=false}ls.sj("qh_fav2",F);emit("fav");return o}};
function star(t,id,meta,cls="fvb"){const b=document.createElement("button");b.type="button";b.className=cls;b.innerHTML=ic("star");const sync=()=>{b.setAttribute("aria-pressed",fav.has(t,id));b.setAttribute("aria-label",fav.has(t,id)?"إزالة من المفضلة":"إضافة إلى المفضلة")};sync();
 b.onclick=e=>{e.stopPropagation();const o=fav.toggle(t,id,meta);sync();toast(o?"أُضيف إلى المفضلة":"أُزيل من المفضلة")};return b}
const hit=k=>{const c=ls.j("qh_hits",{});c[k]=(c[k]||0)+1;ls.sj("qh_hits",c)};
/* آخر استماع */
function setRecent(t){ls.set("qh_recent",t);const e=$("#sRecent");if(e){e.textContent=t;e.title=t}const h=ls.j("qh_rhist",[]).filter(x=>x!==t);h.unshift(t);ls.sj("qh_rhist",h.slice(0,6));emit("recent")}
/* الثيم وحجم الخط */
const root=document.documentElement;
function setTheme(t){root.dataset.theme=t;ls.set("qh_theme",t);$$("[data-theme-btn]").forEach(b=>{b.innerHTML=ic(t==="dark"?"sun":"moon")+(b.hasAttribute("data-lbl")?`<span>${t==="dark"?"نهاري":"ليلي"}</span>`:"");b.setAttribute("aria-label",t==="dark"?"التبديل إلى الوضع النهاري":"التبديل إلى الوضع الليلي")})}
function setFs(x){x=Math.min(1.35,Math.max(.85,+x.toFixed(2)));ls.set("qh_fs",String(x));root.style.setProperty("--fs",x);const e=$("#fsv");if(e)e.textContent=AR(Math.round(x*100))+"٪"}
/* التوجيه عبر hash: #القسم أو #القسم/فرعي */
const VIEWS=$$(".view").map(v=>v.id);
function closeSheets(){$$(".sheet").forEach(s=>s.hidden=true);document.body.classList.remove("sh")}
function route(){const [n,sub]=(location.hash.slice(1)||"home").split("/"),id=VIEWS.includes(n)?n:"home";
 $$(".view").forEach(v=>v.hidden=v.id!==id);$$("[data-v]").forEach(a=>a.classList.toggle("on",a.dataset.v===id));
 document.title=(id==="home"?"":$("#"+id).dataset.t+" | ")+"القرآن حياة";closeSheets();hit("v:"+id);
 const e=sub&&document.getElementById(id+"-"+sub);e?e.scrollIntoView():scrollTo(0,0);emit("route",{id,sub})}
/* البحث الشامل */
const IDX=[],index=a=>IDX.push(...a);let qs=null;
function sec(title,L,box){if(!L.length)return;const h=document.createElement("h3");h.className="rh";h.textContent=title;box.append(h);
 L.forEach(x=>{const a=document.createElement(x.f?"button":"a");a.className="ri";if(x.f){a.type="button";a.onclick=x.f}else a.href=x.h;const b=document.createElement("b"),s=document.createElement("small");b.textContent=x.t;s.textContent=x.s||"";a.append(b,s);box.append(a)})}
function doSearch(){const q=$("#gq").value.trim(),box=$("#gres");box.textContent="";if(q.length<2){box.innerHTML='<p class="note">اكتب كلمتين على الأقل للبحث في الموقع وفي القرآن الكريم.</p>';return}
 const n=norm(q),id=++doSearch.id;sec("في الموقع",IDX.filter(x=>norm(x.t+" "+(x.s||"")+" "+(x.x||"")).includes(n)).slice(0,30),box);
 if(qs){const w=document.createElement("p");w.className="note";w.textContent="جارٍ البحث في القرآن الكريم…";box.append(w);
  qs(q).then(R=>{if(id!==doSearch.id)return;w.remove();if(!R.length){const p=document.createElement("p");p.className="note";p.textContent="لا نتائج في نص القرآن لهذه الكلمة.";box.append(p);return}
   sec(`في القرآن الكريم (${AR(R.length)} نتيجة، يُعرض أول ${AR(Math.min(R.length,30))})`,R.slice(0,30).map(r=>({t:r.text,s:`${r.sn} · الآية ${AR(r.n)}`,f:()=>QH.openAyah(r.s,r.n)})),box)}).catch(()=>{if(id!==doSearch.id)return;w.textContent="تعذّر البحث في القرآن الآن. تحقق من اتصالك."})}}
doSearch.id=0;
/* تشغيل */
function start(){
 setTheme(root.dataset.theme==="light"?"light":"dark");setFs(+ls.get("qh_fs")||1);
 $$("[data-theme-btn]").forEach(b=>b.onclick=()=>setTheme(root.dataset.theme==="dark"?"light":"dark"));
 $("#fsP").onclick=()=>setFs((+ls.get("qh_fs")||1)+.05);$("#fsM").onclick=()=>setFs((+ls.get("qh_fs")||1)-.05);
 document.addEventListener("click",e=>{const b=e.target.closest("[data-sheet]");if(b){e.preventDefault();const s=$("#"+b.dataset.sheet),o=s.hidden;closeSheets();if(o){s.hidden=false;document.body.classList.add("sh")}return}if(e.target.classList.contains("sbd")||e.target.closest("[data-close]"))closeSheets()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSheets()});
 addEventListener("hashchange",route);
 $("#burger").onclick=()=>{const s=$("#sheetSec");const o=s.hidden;closeSheets();if(o){s.hidden=false;document.body.classList.add("sh")}};
 let t;$("#gq").addEventListener("input",()=>{clearTimeout(t);t=setTimeout(doSearch,350)});$("#gform").addEventListener("submit",e=>{e.preventDefault();doSearch()});
 on("route",({id})=>{if(id==="search"){setTimeout(()=>$("#gq").focus(),50);doSearch()}});
 /* سجل الأيام المتتالية */
 const td=dkey(new Date()),last=ls.get("qh_visit");let n=+ls.get("qh_streak")||0;if(last!==td){const y=new Date();y.setDate(y.getDate()-1);n=(last===dkey(y)&&n>0)?n+1:1;ls.set("qh_visit",td);ls.set("qh_streak",String(n))}
 $("#sStreak").textContent=AR(n||1)+" يوم متتالي";setRecent.skip=1;$("#sRecent").textContent=ls.get("qh_recent")||"لم تستمع بعد";
 const uf=()=>{$("#sFav").textContent=AR(fav.count())+" عنصر"};uf();on("fav",uf);
 /* غير متصل + تثبيت + مشاركة */
 const offl=()=>{$("#off").hidden=navigator.onLine!==false};addEventListener("online",offl);addEventListener("offline",offl);offl();
 $$("[data-share]").forEach(b=>b.onclick=()=>share("القرآن حياة — نور في قلبك .. وهداية في دربك",location.href.split("#")[0]));
 let dip;addEventListener("beforeinstallprompt",e=>{e.preventDefault();dip=e;$("#instBtn").hidden=false});$("#instBtn").onclick=async()=>{if(!dip)return;dip.prompt();try{await dip.userChoice}catch(e){}dip=null;$("#instBtn").hidden=true};
 if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});
 route()}
return{$,$$,ls,AR,ic,norm,dkey,bus,emit,on,toast,getJSON,copyTxt,share,stoppers,stopOthers,stripBsm,fetchAyah,fetchRef,surahList,fav,star,hit,setRecent,index,start,route,setQS:f=>{qs=f},openAyah:()=>{}}})();
 
