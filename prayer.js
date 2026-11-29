/* مواقيت الصلاة (Aladhan) + اتجاه القبلة والبوصلة */
(()=>{"use strict";const {$,$$,ls,AR,ic,norm,dkey,getJSON}=QH;
const MN={1:"جامعة العلوم الإسلامية بكراتشي",2:"الجمعية الإسلامية لأمريكا الشمالية (ISNA)",3:"رابطة العالم الإسلامي",4:"جامعة أم القرى بمكة",5:"الهيئة المصرية العامة للمساحة",9:"الكويت",10:"قطر",13:"رئاسة الشؤون الدينية التركية",15:"لجنة رؤية الهلال",16:"دبي"};
const PN=[["Fajr","الفجر","moon"],["Sunrise","الشروق","sunrise"],["Dhuhr","الظهر","sun"],["Asr","العصر","sun"],["Maghrib","المغرب","sunrise"],["Isha","العشاء","moon"]];
const CITIES=[["القاهرة","مصر",30.0444,31.2357,"Africa/Cairo","EG"],["الإسكندرية","مصر",31.2001,29.9187,"Africa/Cairo","EG"],["الجيزة","مصر",30.0131,31.2089,"Africa/Cairo","EG"],["الرياض","السعودية",24.7136,46.6753,"Asia/Riyadh","SA"],["جدة","السعودية",21.4858,39.1925,"Asia/Riyadh","SA"],["مكة المكرمة","السعودية",21.3891,39.8579,"Asia/Riyadh","SA"],["المدينة المنورة","السعودية",24.5247,39.5692,"Asia/Riyadh","SA"],["دبي","الإمارات",25.2048,55.2708,"Asia/Dubai","AE"],["أبوظبي","الإمارات",24.4539,54.3773,"Asia/Dubai","AE"],["الدوحة","قطر",25.2854,51.531,"Asia/Qatar","QA"],["الكويت","الكويت",29.3759,47.9774,"Asia/Kuwait","KW"],["عمّان","الأردن",31.9454,35.9284,"Asia/Amman","JO"],["بغداد","العراق",33.3152,44.3661,"Asia/Baghdad","IQ"],["بيروت","لبنان",33.8938,35.5018,"Asia/Beirut","LB"],["دمشق","سوريا",33.5138,36.2765,"Asia/Damascus","SY"],["الخرطوم","السودان",15.5007,32.5599,"Africa/Khartoum","SD"],["الرباط","المغرب",34.0209,-6.8416,"Africa/Casablanca","MA"],["الدار البيضاء","المغرب",33.5731,-7.5898,"Africa/Casablanca","MA"],["الجزائر","الجزائر",36.7538,3.0588,"Africa/Algiers","DZ"],["تونس","تونس",36.8065,10.1815,"Africa/Tunis","TN"],["طرابلس","ليبيا",32.8872,13.1913,"Africa/Tripoli","LY"],["صنعاء","اليمن",15.3694,44.191,"Asia/Aden","YE"],["مسقط","عُمان",23.588,58.3829,"Asia/Muscat","OM"],["المنامة","البحرين",26.2285,50.586,"Asia/Bahrain","BH"],["القدس","فلسطين",31.7683,35.2137,"Asia/Jerusalem","PS"],["غزة","فلسطين",31.5017,34.4668,"Asia/Gaza","PS"],["إسطنبول","تركيا",41.0082,28.9784,"Europe/Istanbul","TR"]];
const METH={EG:5,SA:4,KW:9,QA:10,AE:16,TR:13},TZCC={"Africa/Cairo":"EG","Asia/Riyadh":"SA","Asia/Kuwait":"KW","Asia/Qatar":"QA","Asia/Dubai":"AE","Europe/Istanbul":"TR"};
const DIRS=["شمال","شمال شرق","شرق","جنوب شرق","جنوب","جنوب غرب","غرب","شمال غرب"];
const cityObj=c=>({label:c[0]+"، "+c[1],lat:c[2],lon:c[3],tz:c[4],cc:c[5]});
const P={place:ls.j("qh_pplace3",null)||cityObj(CITIES[0]),data:null,retry:null,dk:dkey(new Date()),sug:[],method:+ls.get("qh_pm")||0};
const pm=m=>$("#pMsg").textContent=m||"";
const secs=s=>{const [h,m]=s.split(" ")[0].split(":").map(Number);return h*3600+m*60};
const t12=s=>{const [h,m]=s.split(" ")[0].split(":").map(Number);return new Date(2000,0,1,h,m).toLocaleTimeString("ar-EG",{hour:"numeric",minute:"2-digit"})};
const tzNow=tz=>{try{return new Date(new Date().toLocaleString("en-US",{timeZone:tz}))}catch(e){return new Date()}};
function qibla(p){const r=Math.PI/180,f1=p.lat*r,f2=21.4225*r,dl=(39.8262-p.lon)*r;let b=Math.atan2(Math.sin(dl)*Math.cos(f2),Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl))/r;b=(b+360)%360;
$("#qArrow").style.transform=`rotate(${b}deg)`;$("#qTxt").textContent=`اتجاه القبلة: ${AR(Math.round(b))}° من الشمال (${DIRS[Math.round(b/45)%8]})`}
async function loadPrayer(){clearTimeout(P.retry);const pl=P.place,m=P.method||METH[pl.cc]||3,key=`${pl.lat},${pl.lon}|${m}|${dkey(new Date())}`,c=ls.j("qh_pt4",null);$("#pLabel").textContent=pl.label;qibla(pl);QH.emit("place");
if(c&&c.k===key){P.data=c;buildPrayer();pm("");return}
try{const j=await getJSON(`https://api.aladhan.com/v1/timings/${Math.floor(Date.now()/1e3)}?latitude=${pl.lat}&longitude=${pl.lon}&method=${m}`),t=j.data&&j.data.timings;if(!t||!t.Fajr)throw new Error("bad");
P.data={k:key,t,tz:pl.tz||(j.data.meta&&j.data.meta.timezone)||"",h:j.data.date&&j.data.date.hijri,pk:pl.label};ls.sj("qh_pt4",P.data);buildPrayer();pm("")}
catch(e){if(c&&c.pk===pl.label){P.data=c;buildPrayer();pm("تعذّر تحديث المواقيت الآن، نعرض آخر مواقيت محفوظة. ستُعاد المحاولة تلقائيًا بعد 30 ثانية.")}
else{P.data=null;$("#pGrid").textContent="";$("#pHij").textContent="";$("#pnName").textContent="—";$("#pnCd").textContent="--:--:--";$("#sPrayer").textContent="تعذّر التحميل";pm("تعذّر تحميل مواقيت الصلاة الآن، تحقق من اتصالك. ستُعاد المحاولة تلقائيًا بعد 30 ثانية.")}
P.retry=setTimeout(loadPrayer,30000)}}
function buildPrayer(){methCap();greg();const h=P.data.h;$("#pHij").textContent=h&&h.month?`${h.weekday&&h.weekday.ar?h.weekday.ar+" ":""}${AR(h.day)} ${h.month.ar} ${AR(h.year)} هـ`:"";
$("#pGrid").innerHTML=PN.map(([k,n,i])=>`<div class="pc" data-k="${k}">${ic(i)}<b>${n}</b><span>${t12(P.data.t[k])}</span></div>`).join("");tick(true)}
let lastCur="";
function tick(force){const d=P.data;if(!d)return;if(dkey(new Date())!==P.dk){P.dk=dkey(new Date());loadPrayer();return}
const n=d.tz?tzNow(d.tz):new Date(),now=n.getHours()*3600+n.getMinutes()*60+n.getSeconds();
let nk=null,nt=0;for(const k of ["Fajr","Dhuhr","Asr","Maghrib","Isha"]){const s=secs(d.t[k]);if(s>now){nk=k;nt=s;break}}
let diff;if(!nk){nk="Fajr";diff=86400-now+secs(d.t.Fajr)}else diff=nt-now;
const hh=String(Math.floor(diff/3600)).padStart(2,"0"),mm=String(Math.floor(diff%3600/60)).padStart(2,"0"),ss=String(diff%60).padStart(2,"0");
$("#pnName").textContent=PN.find(x=>x[0]===nk)[1];$("#pnCd").textContent=`بعد ${hh}:${mm}:${ss}`;$("#pnAt").textContent="الساعة "+t12(d.t[nk]);
$$(".pc").forEach(e=>e.classList.toggle("on",e.dataset.k===nk));
let cur="Isha";for(const [k] of PN){if(secs(d.t[k])<=now)cur=k}
if(force||cur!==lastCur){lastCur=cur;$("#sPrayer").textContent="الآن: "+(cur==="Sunrise"?"بعد الشروق":PN.find(x=>x[0]===cur)[1])}}
setInterval(tick,1000);
let sq=0,sdeb;
function showSug(L,note){const u=$("#pSug");u.textContent="";P.sug=L;if(!L.length&&!note){u.hidden=true;return}
L.forEach(c=>{const li=document.createElement("li"),b=document.createElement("button");b.type="button";b.setAttribute("role","option");b.textContent=c.label;b.onclick=()=>pick(c);li.append(b);u.append(li)});
if(note){const li=document.createElement("li");li.className="note";li.textContent=note;u.append(li)}u.hidden=false}
function pick(c){P.place=c;ls.sj("qh_pplace3",c);$("#pSug").hidden=true;$("#pCity").value="";pm("جارٍ التحميل…");loadPrayer()}
const localMatch=q=>{const n=norm(q);return CITIES.filter(c=>norm(c[0]).includes(n)||norm(c[1]).includes(n)).map(cityObj)};
$("#pCity").addEventListener("input",e=>{const q=e.target.value.trim();clearTimeout(sdeb);const id=++sq;if(q.length<2){showSug([]);return}
const loc=localMatch(q);showSug(loc);
sdeb=setTimeout(async()=>{try{const j=await getJSON("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(q)+"&count=8&language=ar&format=json",8000);if(id!==sq)return;
const R=(j.results||[]).map(r=>({label:[r.name,r.admin1,r.country].filter(Boolean).join("، "),lat:r.latitude,lon:r.longitude,tz:r.timezone,cc:r.country_code}));
if(R.length)showSug(R);else if(!loc.length)showSug([],"لا توجد نتائج مطابقة")}
catch(err){if(id===sq)showSug(loc,loc.length?"تعذّر البحث عبر الإنترنت — نتائج من القائمة المحلية":"تعذّر البحث الآن، تحقق من اتصالك")}},350)});
$("#pForm").addEventListener("submit",e=>{e.preventDefault();if(P.sug.length)pick(P.sug[0]);else pm("اكتب اسم مدينة أو دولة (عربي أو English) ثم اختر من الاقتراحات.")});
document.addEventListener("click",e=>{if(!e.target.closest("#pForm"))$("#pSug").hidden=true});
$("#pGeo").addEventListener("click",()=>{if(!navigator.geolocation){pm("متصفحك لا يدعم تحديد الموقع.");return}pm("جارٍ تحديد موقعك… يرجى السماح بالوصول إلى الموقع.");
navigator.geolocation.getCurrentPosition(p=>{let tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
P.place={label:"موقعك الحالي",lat:+p.coords.latitude.toFixed(3),lon:+p.coords.longitude.toFixed(3),tz,cc:TZCC[tz]||""};ls.sj("qh_pplace3",P.place);loadPrayer()},
er=>pm(er.code===1?"تم رفض إذن الموقع. يمكنك البحث عن مدينتك يدويًا.":"تعذّر تحديد موقعك. ابحث عن مدينتك يدويًا."),{timeout:10000,maximumAge:36e5})});
loadPrayer();
 
function methCap(){const id=P.method||METH[P.place.cc]||3;$("#pMeth").textContent="طريقة الحساب: "+(MN[id]||("رقم "+id))+(P.method?" (من اختيارك)":" (تلقائيًا حسب الدولة)")}
function greg(){const tz=P.data&&P.data.tz;let g;try{g=new Date().toLocaleDateString("ar-EG",{weekday:"long",year:"numeric",month:"long",day:"numeric",timeZone:tz||undefined})}catch(e){g=new Date().toLocaleDateString("ar-EG")}$("#pGreg").textContent=g}
$("#pMethSel").innerHTML='<option value="0">تلقائي حسب الدولة</option>'+Object.keys(MN).map(k=>`<option value="${k}">${MN[k]}</option>`).join("");$("#pMethSel").value=String(P.method);
$("#pMethSel").onchange=e=>{P.method=+e.target.value;ls.set("qh_pm",String(P.method));loadPrayer()};
QH.index([{t:"مواقيت الصلاة",s:"أوقات الصلوات الخمس والوقت المتبقي",h:"#prayer",x:"فجر ظهر عصر مغرب عشاء"},{t:"اتجاه القبلة",s:"البوصلة وزاوية القبلة من موقعك",h:"#qibla",x:"قبلة كعبة بوصلة"}]);
/* القبلة */
const bearing=p=>{const r=Math.PI/180,f1=p.lat*r,f2=21.4225*r,dl=(39.8262-p.lon)*r;return((Math.atan2(Math.sin(dl)*Math.cos(f2),Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl))/r)+360)%360};
let B=bearing(P.place),H=null,on=false;
const qm=t=>$("#qbMsg").textContent=t||"";
function drawQ(){B=bearing(P.place);$("#qbPlace").textContent=P.place.label;$("#qbAngle").textContent=`${AR(Math.round(B))}° من الشمال (${DIRS[Math.round(B/45)%8]})`;
 const h=H==null?0:H;$("#qbDial").style.transform=`rotate(${-h}deg)`;$("#qbNeedle").style.transform=`rotate(${B-h}deg)`;
 const ok=on&&H!=null&&Math.abs(((B-H+540)%360)-180)<5;$("#qbBox").classList.toggle("ok",ok);if(on&&H!=null)qm(ok?"أنت متجه نحو القبلة ✓":"أدِر هاتفك حتى يشير السهم إلى أعلى الشاشة")}
QH.on("place",drawQ);QH.on("route",({id})=>{if(id==="qibla")drawQ()});drawQ();
function onOri(e){const h=e.webkitCompassHeading!=null?e.webkitCompassHeading:(e.absolute&&e.alpha!=null?360-e.alpha:null);if(h==null)return;H=h;drawQ()}
$("#qbBtn").onclick=async()=>{try{if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"){const r=await DeviceOrientationEvent.requestPermission();if(r!=="granted"){qm("لم تُمنح صلاحية البوصلة. اعتمد على الزاوية المعروضة.");return}}
 if(!("ondeviceorientationabsolute" in window)&&!("ondeviceorientation" in window)){qm("جهازك أو متصفحك لا يدعم البوصلة. اعتمد على الزاوية المعروضة.");return}
 on=true;$("#qbBtn").textContent="البوصلة تعمل";window.addEventListener("deviceorientationabsolute",onOri,true);window.addEventListener("deviceorientation",onOri,true);qm("ضع الهاتف أفقيًا وابتعد عن المعادن. جارٍ قراءة الاتجاه…");
 setTimeout(()=>{if(H==null)qm("لم نستقبل قراءة من البوصلة. اعتمد على الزاوية المعروضة مع بوصلة خارجية.")},3500)}catch(e){qm("تعذّر تشغيل البوصلة على هذا الجهاز.")}};
QH.place=()=>P.place;
})();
 
