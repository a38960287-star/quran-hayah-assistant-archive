/* نموذج التواصل عبر FormSubmit */
(()=>{"use strict";const {$,$$,ls,AR}=QH;
let rate=0;const cnt=()=>$("#cCnt").textContent=AR($("#cMsg").value.length)+" / "+AR(1000);
$("#cMsg").addEventListener("input",cnt);
const paintRate=()=>$$(".sr").forEach(x=>{const v=+x.dataset.v;x.classList.toggle("on",v<=rate);x.setAttribute("aria-pressed",v===rate)});
$("#cRate").addEventListener("click",e=>{const b=e.target.closest(".sr");if(!b)return;const v=+b.dataset.v;rate=rate===v?0:v;paintRate()});
$("#cAgain").onclick=()=>{$("#cForm").reset();rate=0;paintRate();cnt();$("#cSt").textContent="";$("#cOk").hidden=true;$("#cForm").hidden=false};
$("#cForm").addEventListener("submit",async e=>{e.preventDefault();const st=$("#cSt"),say=(x,c)=>{st.textContent=x;st.className="fst "+(c||"")},V=id=>$("#"+id).value.trim();
const bad=(id,m)=>{say(m,"er");const el=$("#"+id);el.setAttribute("aria-invalid","true");el.focus()};
$$("#cForm [aria-invalid]").forEach(x=>x.removeAttribute("aria-invalid"));
const type=V("cType"),subj=V("cSubj"),msg=V("cMsg"),name=V("cName"),mail=V("cMail"),tel=V("cTel"),loc=V("cLoc"),pref=$("input[name=pref]:checked").value;
if(!type)return bad("cType","يرجى اختيار نوع الرسالة.");
if(subj.length<3)return bad("cSubj","يرجى كتابة موضوع الرسالة (٣ أحرف على الأقل).");
if(msg.length<10)return bad("cMsg","يرجى كتابة رسالتك (١٠ أحرف على الأقل).");
if(name.length<2)return bad("cName","يرجى إدخال الاسم.");
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail))return bad("cMail","يرجى إدخال بريد إلكتروني صحيح.");
if(tel&&!/^\+?[\d\s()\-]{7,20}$/.test(tel))return bad("cTel","رقم الهاتف غير صحيح.");
if(pref==="واتساب"&&!tel)return bad("cTel","اكتب رقم واتساب ما دمت تفضّل التواصل عبره.");
const hv=$("#cHoney").value;if(hv)return;
const w=3e4-(Date.now()-(+ls.get("qh_cs")||0));if(w>0){say(`يرجى الانتظار ${AR(Math.ceil(w/1e3))} ثانية قبل إرسال رسالة أخرى.`,"er");return}
let tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(x){}
const o={"نوع الرسالة":type,"الموضوع":subj,"الرسالة":msg,"الاسم":name,"البريد الإلكتروني":mail,email:mail,"الهاتف/واتساب":tel||"—","الدولة والمدينة":loc||"—","طريقة التواصل المفضلة":pref,"تقييم الموقع":rate?`${rate} من 5`:"—",
"وقت الإرسال (بتوقيت القاهرة)":new Date().toLocaleString("ar-EG",{timeZone:"Africa/Cairo",dateStyle:"full",timeStyle:"short"}),
"الصفحة/القسم الذي أُرسلت منه":"تواصل معنا (#contact) — "+location.href.split("#")[0],"لغة المتصفح والمنطقة الزمنية":`${navigator.language||"—"} — ${tz||"—"}`};
if($("#cDev").checked)o["الجهاز والمتصفح ودقة الشاشة"]=`${navigator.userAgent} — ${screen.width}×${screen.height}`;
Object.assign(o,{_subject:`📩 ${type} — ${subj} — من ${name}`,_template:"table",_captcha:"false",_honey:hv,_autoresponse:"السلام عليكم ورحمة الله وبركاته،\nشكرًا لتواصلك مع «القرآن حياة». وصلتنا رسالتك وسنقرؤها بإذن الله. جزاك الله خيرًا."});
const b=$("#cBtn");b.disabled=true;say("جارٍ الإرسال...");
try{const r=await fetch("https://formsubmit.co/ajax/a38960287@gmail.com",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(o)});
const j=await r.json().catch(()=>({}));if(!r.ok||!(j.success===true||j.success==="true"))throw new Error("fail");
ls.set("qh_cs",String(Date.now()));$("#cForm").hidden=true;$("#cOk").hidden=false}
catch(x){say("تعذّر الإرسال، يمكنك مراسلتنا عبر تعليقات قناة اليوتيوب","er")}
b.disabled=false});
})();
 
