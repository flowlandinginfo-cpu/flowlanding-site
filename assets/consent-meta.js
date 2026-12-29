/* FlowLanding — opt-in marketing measurement only. No CAPI, no automatic advanced matching. */
(()=>{"use strict";
const PIXEL="1180381041569838",key="flowlanding-marketing-consent-v2";
const page=document.body.dataset.page||"",root=document.body.dataset.root||"";
const routes=new Set(["home","ai","property","content","web","store","work","insights","about","contact","kai","biz","propertycase","webcase","dashboard"]);
const contentPages=new Set(["ai","property","content","web","work","kai","biz","propertycase","webcase","dashboard","store"]);
let decision=null,live=false,initialized=false,stored=false;
const sent=new Set(),events=[];
try{decision=localStorage.getItem(key)}catch{}
if(!["accept","reject"].includes(decision))decision=null;
const panel=document.createElement("aside");panel.id="cookie-consent";panel.setAttribute("role","region");panel.setAttribute("aria-label","ตั้งค่าคุกกี้การตลาด");
panel.innerHTML='<strong>คุกกี้การตลาด</strong><p>เมื่อยินยอม เราจะใช้ Meta Pixel ส่งข้อมูลการเข้าชมและการกดติดต่อให้ Meta เพื่อวัดผลและแสดงโฆษณาที่เกี่ยวข้อง <a href="'+root+'marketing-privacy/index.html">รายละเอียด</a></p><div class="consent-actions"><button type="button" data-consent="accept">Accept / ยอมรับ</button><button type="button" data-consent="reject">Reject / ปฏิเสธ</button></div>';
document.body.append(panel);panel.hidden=decision!==null;
// Never initialize on unknown/parameterized URLs, non-production hosts, or a conflicting existing pixel.
function safePage(){return location.protocol==="https:"&&["flowlanding.co","www.flowlanding.co"].includes(location.hostname)&&routes.has(page)&&!location.search&&!location.hash&&(!document.referrer||!/[?#]/.test(document.referrer));}
function start(){
 if(decision!=="accept"||!safePage()||initialized||window.fbq||window._fbq)return;
 const n=window.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
 window._fbq=n;n.push=n;n.loaded=true;n.version="2.0";n.queue=[];
 n("consent","grant");n("set","autoConfig",false,PIXEL);n("init",PIXEL);
 const s=document.createElement("script");s.async=true;s.src="https://connect.facebook.net/en_US/fbevents.js";s.referrerPolicy="no-referrer";
 document.head.append(s);initialized=true;live=true;
}
function event(name){if(decision!=="accept"||!live||!safePage()||sent.has(name))return;sent.add(name);events.push(name);window.fbq("trackSingle",PIXEL,name);}
function identify(){start();event("PageView");if(contentPages.has(page))event("ViewContent");}
function eraseCookies(){for(const cookie of ["_fbp","_fbc"]){for(const domain of ["",".flowlanding.co",location.hostname]){document.cookie=cookie+"=; Max-Age=0; Path=/; SameSite=Lax; Secure"+(domain?"; Domain="+domain:"");}}}
function choose(value){
 if(!["accept","reject"].includes(value))return;
 decision=value;stored=false;
 try{localStorage.setItem(key,value);stored=localStorage.getItem(key)===value}catch{}
 panel.hidden=true;
 if(value==="reject"){if(live&&window.fbq){window.fbq("consent","revoke");live=false;eraseCookies();if(stored)location.reload();}else eraseCookies();}
 else identify();
}
panel.addEventListener("click",e=>{const b=e.target.closest("[data-consent]");if(b)choose(b.dataset.consent);});
document.addEventListener("click",e=>{
 if(e.target.closest("[data-cookie-settings]")){panel.hidden=false;panel.querySelector("button").focus();}
 const a=e.target.closest("a[href]");if(a&&(a.hasAttribute("data-contact")||a.href.startsWith("mailto:")||a.href.startsWith("tel:")))event("Contact");
});
window.addEventListener("storage",e=>{if(e.key===key&&e.newValue!=="accept"&&live){decision="reject";window.fbq("consent","revoke");live=false;eraseCookies();location.reload();}});
if(decision==="accept")identify();
Object.defineProperty(window,"flowConsentPreview",{value:()=>({mode:"opt-in",pixelConfigured:true,decision,events:[...events],live}),configurable:false});
})();
