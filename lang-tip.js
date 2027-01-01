/* Fans whose phone is not in English get one small tip, in their language, on using the browser's own translator.
   It also marks song titles, member names and site names so the translator leaves them alone.
   English phones: nothing happens, nothing loads. Nothing is counted or sent anywhere. */
(()=>{
const T={ // [read this page in..., browser step, step inside the Threads / Instagram / TikTok app, close]
es:["Lee esta página en español","Abre el menú del navegador y toca Traducir.","Toca ••• y abre la página en tu navegador. Después toca Traducir en el menú.","Cerrar"],
pt:["Leia esta página em português","Abra o menu do navegador e toque em Traduzir.","Toque em ••• e abra a página no navegador. Depois toque em Traduzir no menu.","Fechar"],
fr:["Lisez cette page en français","Ouvrez le menu du navigateur et touchez Traduire.","Touchez ••• et ouvrez la page dans votre navigateur. Touchez ensuite Traduire dans le menu.","Fermer"],
de:["Lies diese Seite auf Deutsch","Öffne das Browser-Menü und tippe auf Übersetzen.","Tippe auf ••• und öffne die Seite im Browser. Tippe dann im Menü auf Übersetzen.","Schließen"],
id:["Baca halaman ini dalam bahasa Indonesia","Buka menu browser, lalu ketuk Terjemahkan.","Ketuk ••• dan buka halaman ini di browser. Lalu ketuk Terjemahkan di menu.","Tutup"],
ms:["Baca halaman ini dalam bahasa Melayu","Buka menu pelayar, kemudian ketik Terjemah.","Ketik ••• dan buka halaman ini dalam pelayar. Kemudian ketik Terjemah dalam menu.","Tutup"],
vi:["Đọc trang này bằng tiếng Việt","Mở menu trình duyệt rồi chạm Dịch.","Chạm ••• và mở trang trong trình duyệt. Sau đó chạm Dịch trong menu.","Đóng"],
th:["อ่านหน้านี้เป็นภาษาไทย","เปิดเมนูของเบราว์เซอร์ แล้วแตะ แปล","แตะ ••• แล้วเปิดหน้านี้ในเบราว์เซอร์ จากนั้นแตะ แปล ในเมนู","ปิด"],
ko:["이 페이지를 한국어로 읽어 보세요","브라우저 메뉴를 열고 번역을 누르세요.","•••를 눌러 브라우저에서 페이지를 연 다음, 메뉴에서 번역을 누르세요.","닫기"],
ja:["このページを日本語で読めます","ブラウザのメニューを開いて「翻訳」をタップしてください。","••• をタップしてブラウザで開き、メニューの「翻訳」をタップしてください。","閉じる"],
"zh-Hant":["用中文閱讀此頁面","開啟瀏覽器選單，然後點一下「翻譯」。","點一下 ••• 並在瀏覽器中開啟此頁面，再點選單中的「翻譯」。","關閉"],
"zh-Hans":["用中文阅读此页面","打开浏览器菜单，然后点按“翻译”。","点按 ••• 并在浏览器中打开此页面，再点按菜单中的“翻译”。","关闭"]};
const NAMES="DJ Spin That|DJ Flip It|DJ Spin TV|ARMY Zone|ARMY|BTS|ARIRANG|After Hours|The Straw Bar|The Side Bar|B-Sides|Bias Wrecker|RM|Jin|SUGA|Suga|j-hope|J-Hope|Jimin|V|Jung Kook|Yoongi|Hobi|Namjoon|Taehyung|OT7".split("|");
const KEY="dj-lang-tip-off",root=document.documentElement,ua=navigator.userAgent;
const inApp=/Instagram|Barcelona|Threads|FBAN|FBAV|musical_ly|BytedanceWebview|TikTok/i.test(ua);
const safari=/Safari\//.test(ua)&&!/Chrome|CriOS|FxiOS|EdgiOS|Android/.test(ua);
function code(l){l=String(l||"");if(/^zh/i.test(l))return /hant|tw|hk|mo/i.test(l)?"zh-Hant":"zh-Hans";l=l.toLowerCase().split("-")[0];return T[l=l==="in"?"id":l]?l:""}
function show(c){const o=document.getElementById("djLang");if(o)o.remove();const t=T[c];if(!t)return;
  const b=document.createElement("aside");b.id="djLang";b.lang=c;b.setAttribute("translate","no");b.className="notranslate";
  b.style.cssText="position:relative;z-index:1;display:flex;align-items:center;gap:12px;padding:12px 16px;background:#2a1740;color:#fff;border-bottom:2px solid #b48cff;font:500 17px/1.45 Lexend,system-ui,sans-serif;text-align:start";
  const p=document.createElement("p");p.style.cssText="margin:0;flex:1;min-width:0;font-size:17px;color:#fff";const s=document.createElement("b");s.style.cssText="display:block;font-size:18px;color:#fff";s.textContent="🌐 "+t[0];p.append(s,inApp?t[2]:t[1]);
  const x=document.createElement("button");x.type="button";x.textContent=t[3];x.style.cssText="flex:none;min-height:48px;padding:8px 16px;border-radius:10px;border:2px solid #b48cff;background:transparent;color:#fff;font:600 17px Lexend,system-ui,sans-serif;cursor:pointer";
  x.onclick=()=>{b.remove();try{localStorage.setItem(KEY,"1")}catch(e){}};b.append(p,x);document.body.prepend(b)}
let set=new Set(NAMES);
function keep(r){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const e=n.parentElement,t=n.data.trim();if(!t||!e||e.children.length||e.translate===false||/^(SCRIPT|STYLE|TEXTAREA)$/.test(e.tagName))continue;
  if(t.split(/\s*[×·]\s*/).every(x=>set.has(x))){e.setAttribute("translate","no");e.classList.add("notranslate")}}}
function protect(){let q=0;const go=()=>{q=0;keep(document.body)};go();
  new MutationObserver(()=>{if(!q)q=setTimeout(go,300)}).observe(document.body,{childList:true,subtree:true});
  fetch("/songs.json").then(r=>r.json()).then(a=>{a.forEach(x=>{set.add(x.album);x.songs.forEach(s=>set.add(s[0]))});go()}).catch(()=>{})}
window.DJLang={show,keep,T};
const first=(navigator.languages&&navigator.languages[0])||navigator.language||"en";
if(window.__PREVIEW_LANG||/^en/i.test(first))return;
const start=()=>{protect();const c=code(first);let off=0;try{off=localStorage.getItem(KEY)}catch(e){}
  if(!c||off||(safari&&c==="ms"))return; /* Safari can't translate to Malay */
  show(c);new MutationObserver(()=>{if(/translated-/.test(root.className)){const b=document.getElementById("djLang");if(b)b.remove()}}).observe(root,{attributes:true,attributeFilter:["class"]})};
document.body?start():addEventListener("DOMContentLoaded",start)})();
