/* الفيديوهات: مكتبة مختارة + أحدث فيديوهات القناة + مشغّل داخلي تجريبي مع بدائل */
(()=>{"use strict";const {$,$$,ls,AR,ic,norm,getJSON,setRecent,star}=QH;
const LIBRARY=[
{id:"X2YnP50cwNU",t:"سورة البقرة كاملة",w:"مشاري راشد العفاسي",d:"2:21:21",c:"tilawa"},
{id:"b4i7j6U7Ul8",t:"سورة البقرة (النسخة الأصلية)",w:"ماهر المعيقلي",d:"1:33:32",c:"tilawa"},
{id:"fLHVCOLU_WI",t:"سورة الكهف كاملة",w:"مشاري راشد العفاسي",d:"39:37",c:"tilawa"},
{id:"dZTfXiPSZyE",t:"سورة الرحمن",w:"مشاري راشد العفاسي",d:"22:58",c:"tilawa"},
{id:"z8e7fi03ZlA",t:"سورة يس (مرتل)",w:"عبد الباسط عبد الصمد",d:"30:36",c:"tilawa"},
{id:"QaQuR4Xr5zQ",t:"سورة الملك (مجوَّد)",w:"محمد صديق المنشاوي",d:"13:33",c:"tilawa"},
{id:"68kwwq0NWeM",t:"سورة مريم كاملة",w:"أحمد العجمي",d:"28:45",c:"tilawa"},
{id:"MO7tbUxaqwY",t:"سورة يوسف كاملة",w:"عبد الباسط عبد الصمد",d:"1:05:21",c:"tilawa"},
{id:"WVO2Dx10d7E",t:"سورة طه",w:"مشاري راشد العفاسي",d:"48:12",c:"tilawa"},
{id:"wRWcSKHabeQ",t:"سورة الفجر",w:"عبد الباسط عبد الصمد",d:"8:11",c:"tilawa"},
{id:"qRRB3HP0Ahk",t:"سورة ق (مرتّل)",w:"محمود خليل الحصري",d:"12:50",c:"tilawa"},
{id:"aGErsLzFq70",t:"سورة الواقعة",w:"مشاري راشد العفاسي",d:"17:17",c:"tilawa"},
{id:"TzLbwJmqe1w",t:"سورة الإسراء كاملة",w:"أحمد العجمي",d:"39:17",c:"tilawa"},
{id:"VdkNBdfi14Y",t:"سورة النبأ (مجوَّد)",w:"محمد صديق المنشاوي",d:"10:09",c:"tilawa"},
{id:"1GrJkluQK_o",t:"كيف تعيش مرتاحًا في هذا الزمان الصعب",w:"محمد راتب النابلسي",d:"55:42",c:"dars"},
{id:"eKuM3DJNelY",t:"الوصول إلى الله - درس مهم لكل مسلم",w:"محمد راتب النابلسي",d:"44:31",c:"dars"},
{id:"yHI3pABLEuI",t:"هكذا عرفناهم ولهذا اتبعناهم",w:"عمر عبد الكافي",d:"42:19",c:"dars"},
{id:"9CAFyojGeH0",t:"بالمؤمنين رؤوف رحيم",w:"عمر عبد الكافي",d:"38:07",c:"dars"},
{id:"Gb4S3cPr1Rs",t:"معجزات الأنبياء عليهم السلام",w:"محمد العريفي",d:"1:12:45",c:"dars"},
{id:"RJzlSvjRhm4",t:"لمن أراد أن يرضى الله عنه",w:"عائض القرني",d:"33:56",c:"dars"},
{id:"I2xe6p5nsms",t:"أسباب السعادة في الدارين",w:"عبداللطيف الشاماني",d:"58:20",c:"dars"},
{id:"pBqCT3DEHlQ",t:"أسباب السعادة في الإسلام",w:"فريد تريكي",d:"47:33",c:"dars"},
{id:"jRP7vbRxJX0",t:"دعاء ليلة ٢٧ رمضان",w:"مشاري راشد العفاسي",d:"14:41",c:"dua"},
{id:"S3W_xx9Cpbg",t:"دعاء القنوت",w:"مشاري راشد العفاسي",d:"7:52",c:"dua"},
{id:"DwoBqmejUWI",t:"دعاء الوتر",w:"مشاري راشد العفاسي",d:"11:26",c:"dua"},
{id:"MOcZO_c7fuY",t:"أدعية تريح القلب",w:"مشاري راشد العفاسي",d:"30:14",c:"dua"},
{id:"_x-MfPJVIE4",t:"الرقية الشرعية كاملة",w:"مشاري راشد العفاسي",d:"1:59:03",c:"dua"},
{id:"4mxByRIiRxM",t:"الرقية الشرعية (النسخة الأصلية)",w:"ماهر المعيقلي",d:"1:44:10",c:"dua"},
{id:"LYWia1KToEE",t:"دعاء يوم الجمعة",w:"أدعية مأثورة",d:"12:35",c:"dua"},
{id:"K_tBdjoA1Vo",t:"أجمل دعاء تسمعه",w:"مشاري راشد العفاسي",d:"18:47",c:"dua"}
];
 
const CH="UCtj1kKh-VMChmLGux7noToQ",CHURL="https://www.youtube.com/@eltareekelaallah1",HOSTS=["https://www.youtube-nocookie.com","https://www.youtube.com"],PER=8;
const CATS=[["all","الكل"],["tilawa","تلاوات"],["dars","دروس"],["dua","أدعية"]],yt_=id=>"https://www.youtube.com/watch?v="+id;
let vf="all",vq="",vp=1,playingId=null,VT,yt=null,vh=0;
const fmtD=d=>{const t=new Date(String(d||"").replace(" ","T"));return isNaN(t)?"":t.toLocaleDateString("ar",{year:"numeric",month:"long",day:"numeric"})};
const favIds=()=>QH.fav.all().filter(x=>x.t==="video").map(x=>x.id);
const vfilter=()=>LIBRARY.filter(v=>(vf==="all"||(vf==="fav"?favIds().includes(v.id):v.c===vf))&&(!vq||norm(v.t+" "+v.w).includes(vq)));
function renderTabs(){const cats=CATS.slice();if(favIds().length)cats.push(["fav","★ المفضلة"]);if(!cats.some(c=>c[0]===vf))vf="all";$("#vTabs").innerHTML=cats.map(c=>`<button class="tab" role="tab" data-f="${c[0]}" aria-selected="${c[0]===vf}">${c[1]}</button>`).join("")}
function stopYT(){clearTimeout(VT);try{yt&&yt.destroy&&yt.destroy()}catch(e){}yt=null}
function card(v){const c=document.createElement("article");c.className="vcard";c.dataset.id=v.id;
 c.innerHTML=`<div class="vmedia"><a class="vthumb" target="_blank" rel="noopener" href="${yt_(v.id)}"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg"><span class="vplay">${ic("play")}</span>${v.d?'<span class="vdur"></span>':""}</a></div><div class="vinfo"><h3 class="vt"></h3><p class="vw"></p>${v.d?'<button class="btn out sm vp" type="button" data-play>تشغيل داخل الموقع (تجريبي)</button>':""}</div>`;
 if(v.d)$(".vdur",c).textContent=v.d;$(".vt",c).textContent=v.t;$(".vw",c).textContent=v.w||fmtD(v.dt);$(".vthumb img",c).onerror=e=>e.target.remove();$(".vthumb",c).setAttribute("aria-label","فتح على يوتيوب: "+v.t);
 if(v.d)$(".vmedia",c).append(star("video",v.id,{t:v.t,w:v.w},"fav"));return c}
function renderVideos(){stopYT();playingId=null;const l=vfilter(),pages=Math.max(1,Math.ceil(l.length/PER));if(vp>pages)vp=pages;const g=$("#vGrid");g.textContent="";
 l.slice((vp-1)*PER,vp*PER).forEach(v=>g.append(card(v)));$("#vEmpty").hidden=l.length>0;
 const p=$("#vPager");p.textContent="";if(pages>1){const mk=(t,n,dis,cur)=>{const b=document.createElement("button");b.className="pg";b.type="button";b.textContent=t;b.disabled=dis;if(cur)b.setAttribute("aria-current","page");b.onclick=()=>{vp=n;renderVideos();$("#vGrid").scrollIntoView({behavior:"smooth",block:"start"})};p.append(b)};
  mk("السابق",vp-1,vp===1);for(let i=1;i<=pages;i++)mk(AR(i),i,false,i===vp);mk("التالي",vp+1,vp===pages)}}
/* المشغّل الداخلي: nocookie ثم youtube.com، وبطاقة بديلة عند الفشل */
function ytApi(){return window.YT&&YT.Player?Promise.resolve():new Promise((ok,no)=>{window.onYouTubeIframeAPIReady=ok;const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";s.onerror=no;document.head.append(s);setTimeout(no,8000)})}
function vfail(c,id){stopYT();$(".vfr",c).innerHTML=`<div class="vfail"><p>تعذّر تشغيل الفيديو داخل الموقع (غالبًا بسبب شبكتك أو الـVPN).</p><a class="btn big" target="_blank" rel="noopener" href="${yt_(id)}">شاهد على يوتيوب ${ic("ext")}</a></div>`}
async function mountVid(c,id,hi){stopYT();vh=hi;const m=$(".vfr",c);m.innerHTML='<div id="yp"></div>';let ok=false;
 try{await ytApi()}catch(e){m.innerHTML=`<iframe title="" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="${HOSTS[hi]}/embed/${id}?autoplay=1&rel=0"></iframe>`;return}
 if(playingId!==id||vh!==hi)return;const pv={autoplay:1,rel:0,playsinline:1};if(/^https?:/.test(location.protocol))pv.origin=location.origin;
 yt=new YT.Player("yp",{host:HOSTS[hi],videoId:id,playerVars:pv,events:{onStateChange:e=>{if(e.data===1||e.data===3){ok=true;clearTimeout(VT)}},onAutoplayBlocked:()=>{ok=true;clearTimeout(VT)},onError:()=>vfail(c,id)}});
 VT=setTimeout(()=>{if(!ok)vfail(c,id)},8000)}
function openVideo(id){const v=LIBRARY.find(x=>x.id===id);if(!v)return;QH.stopOthers("video");if(playingId&&playingId!==id)renderVideos();
 const c=$(`.vcard[data-id="${id}"]`);if(!c)return;playingId=id;c.classList.add("playing");
 $(".vmedia",c).innerHTML=`<div class="vtop"><a class="btn sm" target="_blank" rel="noopener" href="${yt_(id)}">فتح على يوتيوب ${ic("ext")}</a><button class="btn out sm" type="button" data-alt>جرّب مشغّلاً آخر</button><button class="btn out sm" type="button" data-stop>إيقاف</button></div><div class="vfr"></div><p class="vnote">إن ظهر لك طلب التحقق فهو من يوتيوب بسبب شبكتك أو شبكة الـVPN، افتح الفيديو على يوتيوب مباشرة.</p>`;
 setRecent(v.t+" — "+v.w);c.scrollIntoView({behavior:"smooth",block:"nearest"});mountVid(c,id,0)}
QH.stoppers.video=()=>{if(playingId)renderVideos()};
$("#vGrid").addEventListener("click",e=>{const c=e.target.closest(".vcard");if(!c)return;const id=c.dataset.id,v=LIBRARY.find(x=>x.id===id);
 if(e.target.closest(".vthumb"))setRecent(v.t+" — "+v.w);else if(e.target.closest("[data-play]"))openVideo(id);else if(e.target.closest("[data-stop]"))renderVideos();else if(e.target.closest("[data-alt]"))mountVid(c,id,1-vh)});
$("#vTabs").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;vf=b.dataset.f;vp=1;renderTabs();renderVideos()});
$("#vSearch").addEventListener("input",e=>{vq=norm(e.target.value.trim());vp=1;renderVideos()});
QH.on("fav",()=>{renderTabs();if(vf==="fav")renderVideos()});
/* أحدث فيديوهات القناة (RSS الرسمي عبر وسيط JSON مجاني؛ يُخزَّن ٦ ساعات) */
async function latest(){const c=ls.j("qh_lv",null);if(c&&Date.now()-c.t<216e5)return c.v;
 try{const j=await getJSON("https://api.rss2json.com/v1/api.json?rss_url="+encodeURIComponent("https://www.youtube.com/feeds/videos.xml?channel_id="+CH),12000);
  const v=(j.items||[]).map(i=>({id:((i.link||"").match(/[?&]v=([\w-]{11})/)||[])[1],t:i.title,dt:i.pubDate})).filter(x=>x.id);if(!v.length)throw new Error("empty");ls.sj("qh_lv",{t:Date.now(),v});return v}
 catch(e){return c?c.v:[]}}
let LV=null;
async function fillLatest(){if(LV===null)LV=await latest();const fill=(box,n,fallbackLib)=>{if(!box)return;box.textContent="";const L=LV.length?LV.slice(0,n):(fallbackLib?LIBRARY.slice(0,n):[]);
  if(!L.length){box.innerHTML=`<p class="note">تعذّر تحميل أحدث الفيديوهات الآن. يمكنك مشاهدتها على <a href="${CHURL}" target="_blank" rel="noopener">قناة اليوتيوب</a>.</p>`;return}
  L.forEach(v=>{const x=card({id:v.id,t:v.t,w:v.w,dt:v.dt,d:LV.length?"":v.d});if(LV.length)$(".vinfo .vp",x)?.remove();box.append(x)})};
 fill($("#vLatest"),6,false);fill($("#hVideos"),6,true);const n=$("#vLNote");if(n)n.textContent=LV.length?"أحدث ما نُشر على قناتك":"تعذّر الاتصال بخلاصة القناة"}
QH.on("route",({id})=>{if(id==="videos"||id==="home")fillLatest()});
QH.videoLib=LIBRARY;QH.index(LIBRARY.map(v=>({t:v.t,s:"فيديو — "+v.w,x:v.w+" فيديو",f:()=>window.open(yt_(v.id),"_blank","noopener")})));
renderTabs();renderVideos();
})();
 
