(function(){if(document.getElementById("contactPolish041"))return;const st=document.createElement("style");st.id="contactPolish041";st.textContent=`
.contact-flags{display:flex!important;align-items:center!important;gap:18px!important;flex-wrap:nowrap!important;white-space:nowrap!important}
.contact-flags label{display:inline-flex!important;align-items:center!important;gap:6px!important;font-size:11px!important;font-weight:800!important;line-height:1.2!important;white-space:nowrap!important}
.contact-flags input[type="checkbox"]{width:15px!important;height:15px!important;flex:0 0 15px!important}
.contact-admin-grid label>span{white-space:nowrap!important}
@media(max-width:1100px){.contact-flags{flex-wrap:wrap!important}}
`;document.head.appendChild(st)})();

(function(){
  if(document.getElementById("backofficeSmartUI"))return;
  const st=document.createElement("style");
  st.id="backofficeSmartUI";
  st.textContent=`
    :root{--bo-yellow:#f3c900;--bo-ink:#111318;--bo-muted:#7c8490;--bo-line:#e8e9ec;--bo-bg:#f4f5f7}
    body{background:var(--bo-bg)!important}
    #content{max-width:1480px;margin:0 auto;padding-bottom:90px}
    .panel{border:1px solid var(--bo-line)!important;border-radius:16px!important;box-shadow:0 5px 18px rgba(15,20,30,.04)!important;background:#fff!important}
    .cards{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important}
    .card{border-radius:15px!important;border:1px solid var(--bo-line)!important;padding:16px!important;background:#fff!important;box-shadow:none!important}
    .card strong{font-size:28px!important;line-height:1!important}
    .card .muted,.muted{color:var(--bo-muted)!important}
    .dashboard-health-grid{display:grid;grid-template-columns:1.35fr .9fr;gap:14px;margin-top:14px}
    .smart-list{display:grid;gap:8px}
    .smart-item{display:grid;grid-template-columns:minmax(180px,1fr) auto;gap:12px;align-items:center;padding:11px 12px;border:1px solid #eceef1;border-radius:12px;background:#fbfcfd}
    .smart-item-main{min-width:0}.smart-item-main b{display:block;font-size:13px}.smart-item-main small{display:block;color:#8b929b;margin-top:2px}
    .smart-badges{display:flex;gap:6px;align-items:center;justify-content:flex-end;flex-wrap:wrap}
    .smart-badge{display:inline-flex;align-items:center;padding:4px 8px;border-radius:999px;background:#f0f2f5;color:#59616c;font-size:10px;font-weight:850}
    .smart-badge.ok{background:#e9f8ef;color:#16814b}.smart-badge.warn{background:#fff5d4;color:#8b6800}.smart-badge.bad{background:#ffe9e7;color:#b42318}
    .health-row{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #eee}.health-row:last-child{border-bottom:0}
    .health-dot{width:9px;height:9px;border-radius:50%;display:inline-block;margin-right:7px}.health-dot.ok{background:#22b573}.health-dot.warn{background:#f3c900}.health-dot.bad{background:#d92d20}
    .dashboard-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
    .dashboard-actions button{min-height:38px}
    .settings-grid{grid-template-columns:1fr!important}
    .settings-card{padding:18px!important}
    .dynamic-contact-panel{overflow:hidden}
    #contactManagerRows{overflow:auto;border:1px solid #eceef1;border-radius:14px}
    .contact-admin-item{display:grid!important;grid-template-columns:52px 1fr!important;padding:12px 14px!important;margin:0!important;border:0!important;border-bottom:1px solid #eceef1!important;border-radius:0!important;background:#fff!important}
    .contact-admin-item:last-child{border-bottom:0!important}
    .contact-admin-top{grid-column:1;grid-row:1;margin:0!important;display:block!important}
    .contact-admin-icon-preview{width:42px!important;height:42px!important}
    .contact-admin-title{display:none!important}.contact-admin-top .danger{display:block!important;width:42px!important;margin-top:6px!important;padding:5px!important;font-size:9px!important}
    .contact-admin-grid{grid-column:2;grid-row:1;display:grid!important;grid-template-columns:1.05fr 1.1fr .72fr .88fr 90px 74px 1.45fr!important;gap:8px!important;align-items:end}
    .contact-admin-grid input,.contact-admin-grid select{width:100%;min-width:0}
    .contact-admin-grid label>span{font-size:9px!important;color:#777!important}
    .contact-icon-field{grid-column:auto!important}
    .contact-icon-field .upload-field{display:flex;gap:5px}.contact-icon-field .upload-field input{min-width:70px}
    .contact-flags{grid-column:1/-1!important;padding-top:6px;border-top:1px dashed #eceef1}
    .contact-flags label{font-size:10px!important}
    .contact-admin-item{position:relative}
    
    .settings-save{position:sticky!important;bottom:12px!important;z-index:40;background:rgba(255,255,255,.94)!important;backdrop-filter:blur(10px);border:1px solid #e6e7ea;border-radius:14px;padding:10px 12px!important;box-shadow:0 12px 35px rgba(0,0,0,.12)}
    .cat-toolbar{position:sticky;top:0;z-index:20;background:rgba(244,245,247,.94);backdrop-filter:blur(10px);padding:8px 0}
    .dashboard-store-wrap{margin-bottom:14px}
    .dashboard-store-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}
    .dashboard-store-head h2{margin:0}
    .dashboard-store-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
    .dashboard-store-stat{border:1px solid #eceef1;border-radius:14px;padding:14px;background:#fbfcfd}
    .dashboard-store-stat span{display:block;color:#7c8490;font-size:11px;font-weight:800}
    .dashboard-store-stat strong{display:block;font-size:26px;line-height:1;margin-top:7px}
    .dashboard-store-stat small{display:block;margin-top:6px;color:#8b929b;font-size:10px;line-height:1.45}
    .dashboard-store-latest{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
    .dashboard-store-box{border:1px solid #eceef1;border-radius:14px;padding:13px;background:#fff}
    .dashboard-store-box .label{font-size:10px;color:#7c8490;font-weight:850;margin-bottom:6px}
    .dashboard-store-box b{display:block;font-size:13px}
    .dashboard-store-box small{display:block;margin-top:4px;color:#7c8490;line-height:1.5}
    .dashboard-store-empty{color:#8b929b;font-size:12px;padding:6px 0}
    .store-overview-hero{display:grid;grid-template-columns:1.35fr .65fr;gap:12px;margin-bottom:12px}
    .store-overview-main{padding:18px}
    .store-overview-main h2{margin:0 0 6px;font-size:18px}
    .store-overview-main p{margin:0;color:#727985;font-size:12px;line-height:1.6}
    .store-overview-alert{padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:12px}
    .store-overview-alert strong{font-size:32px;line-height:1}
    .store-overview-alert .warning{color:#9a6700}
    .store-overview-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
    .store-overview-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-bottom:12px}
    .store-overview-card{cursor:pointer;border:1px solid #e5e7eb;border-radius:16px;padding:15px;background:#fff;transition:.15s}
    .store-overview-card:hover{transform:translateY(-1px);box-shadow:0 8px 24px rgba(0,0,0,.05)}
    .store-overview-card span{display:block;color:#7b838f;font-size:11px;font-weight:800}
    .store-overview-card strong{display:block;margin-top:8px;font-size:26px;line-height:1}
    .store-overview-card small{display:block;color:#9097a1;font-size:10px;margin-top:7px;line-height:1.4}
    .store-overview-sections{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .store-overview-section{padding:16px}
    .store-overview-section h3{margin:0 0 12px;font-size:14px}
    .store-mini-list{display:grid;gap:8px}
    .store-mini-row{border:1px solid #eceef1;border-radius:12px;padding:11px 12px;background:#fcfcfd}
    .store-mini-row b{display:block;font-size:12px}
    .store-mini-row small{display:block;margin-top:4px;color:#7f8792;font-size:10px;line-height:1.5}
    .store-mini-row .metric{font-weight:900;color:#111827}
    .store-manage-tools{display:grid;grid-template-columns:minmax(220px,1.2fr) repeat(3,minmax(140px,.6fr)) auto;gap:8px;margin:10px 0 14px}
    .store-manage-tools input,.store-manage-tools select{width:100%;min-height:42px;border:1px solid #dfe3e8;border-radius:12px;padding:0 12px;background:#fff}
    .store-manage-tools button{min-height:42px}
    .store-card-click{cursor:pointer}
    .store-card-click:hover{background:#fcfcfd}
    .store-detail-overlay{position:fixed;inset:0;background:rgba(17,24,39,.45);z-index:9998;display:flex;justify-content:flex-end}
    .store-detail-drawer{width:min(560px,96vw);height:100%;overflow:auto;background:#fff;padding:20px;box-shadow:-18px 0 50px rgba(0,0,0,.16)}
    .store-detail-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:14px}
    .store-detail-head h2{margin:0;font-size:22px}
    .store-detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .store-detail-box{border:1px solid #e7e9ed;border-radius:14px;padding:12px}
    .store-detail-box span{display:block;color:#7d8590;font-size:10px;font-weight:800}
    .store-detail-box b{display:block;margin-top:5px;font-size:13px;word-break:break-word}
    .store-detail-usage{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
    .store-detail-usage .store-detail-box b{font-size:20px}
    .store-detail-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
    @media(max-width:1100px){
      .cards{grid-template-columns:repeat(2,minmax(0,1fr))!important}
      .dashboard-health-grid{grid-template-columns:1fr}
      .dashboard-store-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .store-overview-cards{grid-template-columns:repeat(3,minmax(0,1fr))}
      .store-manage-tools{grid-template-columns:1fr 1fr}
      .contact-admin-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
    }
    @media(max-width:700px){
      .cards{grid-template-columns:1fr!important}
      .dashboard-store-grid,.dashboard-store-latest,.store-overview-hero,.store-overview-sections{grid-template-columns:1fr}
      .store-overview-cards{grid-template-columns:repeat(2,minmax(0,1fr))}
      .store-manage-tools,.store-detail-grid,.store-detail-usage{grid-template-columns:1fr}
      .contact-admin-item{grid-template-columns:44px 1fr!important;padding:10px!important}
      .contact-admin-grid{grid-template-columns:1fr!important}
    }
  `;
  document.head.appendChild(st);
})();

const ADMIN_CODE="451520210", AUTH_KEY="leeplus_admin_until";
function authOK(){return Number(sessionStorage.getItem(AUTH_KEY)||0)>Date.now()}
function showGate(){const g=document.querySelector("#loginGate");if(g)g.classList.remove("hidden");setTimeout(()=>document.querySelector("#adminCode")?.focus(),50)}
function hideGate(){document.querySelector("#loginGate")?.classList.add("hidden")}
const loginForm=document.querySelector("#loginForm");
if(loginForm){
  loginForm.onsubmit=function(e){
    e.preventDefault();
    const el=document.querySelector("#adminCode"),err=document.querySelector("#loginError");
    if(err)err.textContent="";
    if(el && el.value===ADMIN_CODE){
      sessionStorage.setItem(AUTH_KEY,String(Date.now()+12*60*60*1000));
      el.value="";
      hideGate();
    }else{
      if(err)err.textContent="รหัสไม่ถูกต้อง";
      if(el){el.value="";el.focus()}
    }
  };
}
document.querySelector("#logoutBtn")?.addEventListener("click",()=>{sessionStorage.removeItem(AUTH_KEY);showGate()});
if(authOK())hideGate();else showGate();

const SHEET_API="https://script.google.com/macros/s/AKfycbxqUpwXOo05dZ1iv9BP29pVR273Qj1d8fXwYZnn29A9cpNfrAtE0IKL7uqO-DXopIgUYA/exec";
let sheetTabs=[], sheetLoadState="idle";

let categoryApiData=[];

// Backoffice data layer: cache reads, dedupe identical in-flight requests, and always bypass cache for writes.
const BO_CACHE_PREFIX="leeplus_bo_api_v2:";
const BO_READ_TTL={
  categoriesAdmin:5*60*1000, tabs:5*60*1000, media:10*60*1000, siteMedia:5*60*1000,
  brands:5*60*1000, adminSettings:5*60*1000, storesAdmin:60*1000, storeAnalyticsSummary:2*60*1000,
  analyticsSummary:2*60*1000
};
const boInflight=new Map();
function boCacheKey(params){
  const clean=Object.entries(params||{}).filter(([k])=>k!=="__force").sort(([a],[b])=>a.localeCompare(b));
  return BO_CACHE_PREFIX+new URLSearchParams(clean).toString();
}
function boCacheRead(key,ttl){
  try{const x=JSON.parse(sessionStorage.getItem(key)||"null");if(x&&Date.now()-Number(x.at||0)<ttl)return x.data}catch(_){}
  return null;
}
function boCacheWrite(key,data){try{sessionStorage.setItem(key,JSON.stringify({at:Date.now(),data}))}catch(_){}}
function invalidateApiCache(actions){
  const wanted=actions?new Set([].concat(actions)):null;
  try{for(let i=sessionStorage.length-1;i>=0;i--){const k=sessionStorage.key(i);if(!k||!k.startsWith(BO_CACHE_PREFIX))continue;if(!wanted){sessionStorage.removeItem(k);continue}const q=k.slice(BO_CACHE_PREFIX.length),a=new URLSearchParams(q).get("action");if(wanted.has(a))sessionStorage.removeItem(k)}}catch(_){}
}
async function apiGet(params){
  params={...(params||{})};
  const force=!!params.__force; delete params.__force;
  const action=String(params.action||"");
  const ttl=BO_READ_TTL[action]||0;
  const key=boCacheKey(params);
  if(ttl&&!force){const hit=boCacheRead(key,ttl);if(hit!==null)return hit}
  if(ttl&&!force&&boInflight.has(key))return boInflight.get(key);
  const task=(async()=>{
    const q=new URLSearchParams(params);
    // Only forced reads/writes get a cache-buster. Normal reads are browser/cache friendly.
    if(force||!ttl)q.set("t",String(Date.now()));
    const r=await fetch(`${SHEET_API}?${q.toString()}`,ttl&&!force?{cache:"default"}:{cache:"no-store"});
    if(!r.ok) throw new Error(`HTTP ${r.status}`);
    const j=await r.json();
    if(j && j.success===false) throw new Error(j.message||"API error");
    if(ttl)boCacheWrite(key,j); else invalidateApiCache(); // any write may affect several admin views
    return j;
  })();
  if(ttl)boInflight.set(key,task);
  try{return await task}finally{if(ttl)boInflight.delete(key)}
}
async function loadCategoryApi(force=false){
  try{
    const j=await apiGet({action:"categoriesAdmin",__force:force});
    categoryApiData=Array.isArray(j.data)?j.data:[];
  }catch(e){
    console.warn("categoriesAdmin not ready:",e);
    categoryApiData=[];
  }
}
let mediaFiles=[], mediaState="idle";
async function loadMediaLibrary(force=false){mediaState="loading";try{const j=await apiGet({action:"media",kind:"image",__force:force});mediaFiles=Array.isArray(j.data)?j.data:[];mediaState="ok"}catch(e){console.warn(e);mediaFiles=[];mediaState="error"}}
function mediaUsage(url){return cats().filter(c=>String(c.image||"")===String(url||""))}
function mediaCards(){if(mediaState==="loading")return '<div class="empty">กำลังโหลดรูป...</div>';if(mediaState==="error")return '<div class="api-needed"><b>ยังอ่าน Media Library ไม่ได้</b><div>ตรวจสอบว่า Deploy Code.gs ของ Phase 4A แล้ว</div></div>';if(!mediaFiles.length)return '<div class="empty">ยังไม่มีรูปใน Media Library</div>';return `<div class="media-grid">${mediaFiles.map(f=>{const used=mediaUsage(f.url);return `<div class="media-card"><div class="media-image"><img src="${esc(f.url)}"></div><div class="media-body"><b title="${esc(f.name)}">${esc(f.name)}</b><div class="muted">${used.length?`ใช้อยู่: ${used.map(x=>esc(x.titleTH||x.titleEN)).join(", ")}`:"ยังไม่ถูกใช้กับหมวด"}</div><div class="media-actions"><button class="secondary media-copy" data-url="${esc(f.url)}">คัดลอก URL</button><a class="media-open" href="${esc(f.url)}" target="_blank">เปิดรูป</a></div></div></div>`}).join("")}</div>`}
function bindMediaActions(){document.querySelectorAll(".media-copy").forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.url);const o=b.textContent;b.textContent="คัดลอกแล้ว";setTimeout(()=>b.textContent=o,1200)}catch(e){prompt("คัดลอก URL นี้",b.dataset.url)}})}
async function uploadFromMedia(file){if(!file)return;const msg=document.querySelector("#mediaMsg"),btn=document.querySelector("#mediaUploadBtn"),old=btn.textContent;btn.disabled=true;btn.textContent="กำลังอัปโหลด...";try{await uploadFile(file,"image");await renderMediaView()}catch(e){msg.className="media-msg error";msg.textContent="อัปโหลดไม่สำเร็จ: "+e.message}finally{btn.disabled=false;btn.textContent=old}}
async function renderMediaView(){
  title.textContent='รูปและสื่อ';
  subtitle.textContent='จัดการสื่อหน้าแรก โลโก้แบรนด์ และคลังรูปในจุดเดียว';
  await Promise.all([loadSheetTabs(),loadCategoryApi()]);
  // Warm independent media data together; brand manager reuses the in-flight/cached result.
  const mapped=liveCats().filter(c=>catTab(c));
  if(!mapped.some(c=>catTab(c)===activeBrandTab))activeBrandTab=mapped.length?catTab(mapped[0]):"";
  await Promise.all([loadSiteMedia(),loadMediaLibrary(),activeBrandTab?loadBrandsForTab(activeBrandTab):Promise.resolve()]);
  const heroHtml=await renderHeroManager();
  const brandHtml=await renderBrandManager();
  content.innerHTML=`${heroHtml}${brandHtml}
  <div id="libraryPicker" class="picker-modal hidden">
    <div class="picker-card">
      <div class="modal-head"><div><h2 id="pickerTitle">เลือกจากคลัง</h2><div class="muted" id="pickerSubtitle"></div></div><button type="button" id="closePicker" class="icon-btn">×</button></div>
      <div id="pickerBody" class="picker-body"><div class="empty">กำลังโหลด...</div></div>
    </div>
  </div>
  <div class="media-toolbar">
    <div><button class="primary" id="mediaUploadBtn">+ อัปโหลดรูปเข้าคลัง</button><input id="mediaFile" class="file-hidden" type="file" accept="image/png,image/jpeg,image/webp,image/gif"></div>
    <button class="secondary" id="mediaRefresh">รีเฟรชคลังรูป</button>
  </div>
  <div id="mediaMsg" class="media-msg"></div>
  <div class="panel"><div class="media-panel-head"><h2>คลังรูปทั้งหมด</h2><span class="muted" id="mediaCount"></span></div><div id="mediaLibrary"><div class="empty">กำลังโหลดรูป...</div></div></div>`;

  document.querySelector("#closePicker")?.addEventListener("click",closeLibraryPicker);
  document.querySelector("#libraryPicker")?.addEventListener("click",e=>{if(e.target.id==="libraryPicker")closeLibraryPicker()});

  await loadMediaLibrary();
  document.querySelector("#mediaLibrary").innerHTML=mediaCards();
  document.querySelector("#mediaCount").textContent=`${mediaFiles.length} ไฟล์`;
  document.querySelector("#mediaUploadBtn").onclick=()=>document.querySelector("#mediaFile").click();
  document.querySelector("#mediaFile").onchange=e=>uploadFromMedia(e.target.files[0]);
  document.querySelector("#mediaRefresh").onclick=()=>{invalidateApiCache(["media","siteMedia","brands","categoriesAdmin","tabs"]);sheetLoadState="idle";renderMediaView()};
  bindMediaActions();
  bindHeroRows();
  document.querySelector("#addHeroSlide").onclick=()=>{
    document.querySelector("#heroSlides").insertAdjacentHTML("beforeend",heroSlideRow({},document.querySelectorAll(".hero-slide-row").length));
    bindHeroRows();
  };
  document.querySelector("#saveHero").onclick=async()=>{
    const msg=document.querySelector("#heroMsg");msg.textContent="กำลังบันทึก...";
    try{await saveSiteMedia();msg.className="media-msg success";msg.textContent="บันทึกสื่อหน้าแรกแล้ว"}
    catch(e){msg.className="media-msg error";msg.textContent="บันทึกไม่สำเร็จ: "+e.message}
  };
  document.querySelector("#brandTabSelect")?.addEventListener("change",async e=>{
    activeBrandTab=e.target.value;
    await loadBrandsForTab(activeBrandTab);
    document.querySelector("#brandLogoArea").innerHTML=brandLogoCards();
    bindBrandLogoCards();
  });
  bindBrandLogoCards();
}

let pdfFiles=[], pdfState="idle";

async function loadPdfLibrary(force=false){
  pdfState="loading";
  try{
    const j=await apiGet({action:"media",kind:"pdf",__force:force});
    pdfFiles=Array.isArray(j.data)?j.data:[];
    pdfState="ok";
  }catch(e){
    console.warn("PDF API error:",e);
    pdfFiles=[];
    pdfState="error";
  }
}

function pdfUsage(url){return liveCats().filter(c=>String(c.pdf_url||"")===String(url||""))}
function formatBytes(n){n=Number(n||0);if(n<1024)return n+" B";if(n<1048576)return (n/1024).toFixed(1)+" KB";return (n/1048576).toFixed(1)+" MB"}
function pdfCards(){
  if(pdfState==="loading")return '<div class="empty">กำลังโหลด PDF...</div>';
  if(pdfState==="error")return '<div class="api-needed"><b>ยังอ่าน PDF Library ไม่ได้</b><div>ตรวจสอบ Apps Script ที่ใช้อยู่</div></div>';
  if(!pdfFiles.length)return '<div class="empty">ยังไม่มีไฟล์ PDF</div>';
  return `<div class="pdf-list">${pdfFiles.map(f=>{
    const used=pdfUsage(f.url);
    return `<div class="pdf-item"><div class="pdf-icon">PDF</div><div class="pdf-info grow"><b>${esc(f.name||"PDF")}</b><div class="muted">${formatBytes(f.size)} · ${used.length?`ใช้อยู่: ${used.map(x=>esc(x.titleTH||x.titleEN)).join(", ")}`:"ยังไม่ถูกใช้กับหมวด"}</div></div><div class="pdf-actions"><button class="secondary pdf-copy" data-url="${esc(f.url)}">คัดลอก URL</button><a class="media-open" href="${esc(f.url)}" target="_blank">เปิด PDF</a></div></div>`;
  }).join("")}</div>`;
}
async function uploadFromPdfLibrary(file){
  if(!file)return;
  const msg=document.querySelector("#pdfMsg"),btn=document.querySelector("#pdfUploadBtn");
  const old=btn.textContent;btn.disabled=true;btn.textContent="กำลังอัปโหลด...";msg.textContent="";
  try{
    await uploadFile(file,"pdf");
    await loadPdfLibrary();
    msg.className="media-msg success";msg.textContent="อัปโหลดสำเร็จ";
    document.querySelector("#pdfLibrary").innerHTML=pdfCards();
    document.querySelector("#pdfCount").textContent=`${pdfFiles.length} ไฟล์`;
    bindPdfActions();
  }catch(e){msg.className="media-msg error";msg.textContent="อัปโหลดไม่สำเร็จ: "+e.message}
  finally{btn.disabled=false;btn.textContent=old}
}
function bindPdfActions(){
  document.querySelectorAll(".pdf-copy").forEach(b=>b.onclick=async()=>{
    try{await navigator.clipboard.writeText(b.dataset.url);const old=b.textContent;b.textContent="คัดลอกแล้ว";setTimeout(()=>b.textContent=old,1200)}
    catch(e){prompt("คัดลอก URL นี้",b.dataset.url)}
  });
}
async function renderPdfView(){
  title.textContent='ไฟล์ PDF';
  subtitle.textContent='จัดการเอกสาร PDF ที่ใช้ในเว็บใบราคา';
  content.innerHTML=`<div class="media-toolbar"><div><button class="primary" id="pdfUploadBtn">+ อัปโหลด PDF</button><input id="pdfLibraryFile" class="file-hidden" type="file" accept="application/pdf"></div><button class="secondary" id="pdfRefresh">รีเฟรช</button></div><div id="pdfMsg" class="media-msg"></div><div class="panel"><div class="media-panel-head"><h2>PDF ทั้งหมด</h2><span class="muted" id="pdfCount"></span></div><div id="pdfLibrary"><div class="empty">กำลังโหลด PDF...</div></div></div>`;
  await loadPdfLibrary();
  document.querySelector("#pdfLibrary").innerHTML=pdfCards();
  document.querySelector("#pdfCount").textContent=`${pdfFiles.length} ไฟล์`;
  document.querySelector("#pdfUploadBtn").onclick=()=>document.querySelector("#pdfLibraryFile").click();
  document.querySelector("#pdfLibraryFile").onchange=e=>uploadFromPdfLibrary(e.target.files[0]);
  document.querySelector("#pdfRefresh").onclick=()=>{invalidateApiCache(["media"]);renderPdfView()};
  bindPdfActions();
}


let siteMediaConfig={coverSlides:[],coverInterval:3};
let brandLogoRows=[];
let activeBrandTab="";

async function loadSiteMedia(force=false){
  try{
    const j=await apiGet({action:"siteMedia",__force:force});
    siteMediaConfig={
      coverSlides:Array.isArray(j.coverSlides)?j.coverSlides:[],
      coverInterval:Number(j.coverInterval||3)||3
    };
  }catch(e){
    console.warn("siteMedia load failed",e);
    siteMediaConfig={coverSlides:[],coverInterval:3};
  }
}
async function saveSiteMedia(){
  const slides=[...document.querySelectorAll(".hero-slide-row")].map(row=>({
    image:row.querySelector("[data-field=image]")?.value.trim()||"",
    headline:row.querySelector("[data-field=headline]")?.value.trim()||"",
    subtext:row.querySelector("[data-field=subtext]")?.value.trim()||"",
    link:row.querySelector("[data-field=link]")?.value.trim()||""
  })).filter(x=>x.image);
  const interval=Math.max(2,Math.min(10,Number(document.querySelector("#heroInterval")?.value||3)));
  const r=await apiGet({action:"saveSiteMedia",coverSlides:JSON.stringify(slides),coverInterval:String(interval)});
  siteMediaConfig={coverSlides:slides,coverInterval:interval};
  return r;
}
function heroSlideRow(s={},i=0){
  return `<div class="hero-slide-row">
    <div class="hero-preview">${s.image?`<img src="${esc(s.image)}" alt="">`:'<span>1600 × 500 px</span>'}</div>
    <div class="hero-fields">
      <label>รูป Banner <div class="upload-field"><input data-field="image" value="${esc(s.image||"")}" placeholder="เลือกรูป 1600 × 500 px"><button type="button" class="library-btn hero-pick">เลือกจากคลัง</button></div></label>
      <label>หัวข้อ <input data-field="headline" value="${esc(s.headline||"")}" placeholder="เว้นว่างได้"></label>
      <label>ข้อความรอง <input data-field="subtext" value="${esc(s.subtext||"")}" placeholder="เว้นว่างได้"></label>
      <label>ลิงก์เมื่อคลิก <input data-field="link" value="${esc(s.link||"")}" placeholder="https://... (ไม่บังคับ)"></label>
    </div>
    <button type="button" class="danger hero-remove">ลบ</button>
  </div>`;
}
function bindHeroRows(){
  document.querySelectorAll(".hero-pick").forEach(btn=>btn.onclick=async()=>{
    const row=btn.closest(".hero-slide-row");
    await openMediaPickerForTarget("image",url=>{
      row.querySelector("[data-field=image]").value=url;
      const box=row.querySelector(".hero-preview");
      box.innerHTML=`<img src="${esc(url)}" alt="">`;
    });
  });
  document.querySelectorAll(".hero-remove").forEach(btn=>btn.onclick=()=>{
    btn.closest(".hero-slide-row").remove();
  });
}
async function renderHeroManager(){
  await loadSiteMedia();
  const slides=siteMediaConfig.coverSlides||[];
  return `<div class="panel media-section">
    <div class="section-head">
      <div><h2>สื่อหน้าแรก / Hero Banner</h2><div class="spec-note"><b>ขนาดแนะนำ 1600 × 500 px (16:5)</b> · Safe Area กลางประมาณ 1400 × 420 px · หน้าเว็บใช้ object-fit: cover</div></div>
      <button class="primary" id="addHeroSlide">+ เพิ่ม Banner</button>
    </div>
    <div class="hero-settings"><label>เวลาเปลี่ยนสไลด์ <input id="heroInterval" type="number" min="2" max="10" value="${esc(siteMediaConfig.coverInterval||3)}"> วินาที</label></div>
    <div id="heroSlides">${slides.length?slides.map(heroSlideRow).join(""):heroSlideRow({},0)}</div>
    <div class="section-save"><button class="primary" id="saveHero">บันทึกสื่อหน้าแรก</button><span id="heroMsg" class="media-msg"></span></div>
  </div>`;
}
async function loadBrandsForTab(tab,force=false){
  if(!tab){brandLogoRows=[];return}
  try{
    const j=await apiGet({action:"brands",tab,__force:force});
    brandLogoRows=Array.isArray(j.data)?j.data:[];
  }catch(e){brandLogoRows=[];console.warn(e)}
}
function brandLogoCards(){
  if(!activeBrandTab)return '<div class="empty">เลือกหมวดสินค้าเพื่อดูรายชื่อแบรนด์</div>';
  if(!brandLogoRows.length)return '<div class="empty">ยังไม่พบแบรนด์ใน Tab นี้</div>';
  return `<div class="brand-logo-grid">${brandLogoRows.map(b=>`
    <div class="brand-logo-card" data-brand="${esc(b.brand)}">
      <div class="brand-logo-preview">${b.logo?`<img src="${esc(b.logo)}" alt="">`:'<span>ไม่มีรูป</span>'}</div>
      <div class="brand-logo-name"><b>${esc(b.brand)}</b><small>256 × 256 px (1:1)</small></div>
      <div class="brand-logo-actions">
        <button type="button" class="secondary brand-pick">เลือกจากคลัง</button>
        <button type="button" class="upload-btn brand-upload">อัปโหลด</button>
        <input class="file-hidden brand-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif">
      </div>
    </div>`).join("")}</div>`;
}
async function selectBrandLogo(card,url){
  const brand=card.dataset.brand;
  const msg=document.querySelector("#brandMsg");
  msg.textContent="กำลังบันทึก...";
  try{
    await apiGet({action:"saveBrandLogo",brand,url});
    card.querySelector(".brand-logo-preview").innerHTML=`<img src="${esc(url)}" alt="">`;
    msg.className="media-msg success";msg.textContent=`บันทึกโลโก้ ${brand} แล้ว`;
  }catch(e){
    msg.className="media-msg error";msg.textContent="บันทึกไม่สำเร็จ: "+e.message;
  }
}
function bindBrandLogoCards(){
  document.querySelectorAll(".brand-logo-card").forEach(card=>{
    card.querySelector(".brand-pick").onclick=()=>openMediaPickerForTarget("image",url=>selectBrandLogo(card,url));
    const fileInput=card.querySelector(".brand-file");
    card.querySelector(".brand-upload").onclick=()=>fileInput.click();
    fileInput.onchange=async e=>{
      const file=e.target.files[0]; if(!file)return;
      const msg=document.querySelector("#brandMsg");msg.textContent="กำลังอัปโหลด...";
      try{
        const j=await uploadFile(file,"image");
        await selectBrandLogo(card,j.url);
      }catch(err){msg.className="media-msg error";msg.textContent="อัปโหลดไม่สำเร็จ: "+err.message}
    };
  });
}
async function openMediaPickerForTarget(kind,onSelect){
  const modal=document.querySelector("#libraryPicker");
  const body=document.querySelector("#pickerBody");
  if(!modal || !body) throw new Error("ไม่พบหน้าต่างเลือกไฟล์ กรุณารีเฟรชหน้า Backoffice");
  document.querySelector("#pickerTitle").textContent=kind==="image"?"เลือกรูปจากคลัง":"เลือก PDF จากคลัง";
  document.querySelector("#pickerSubtitle").textContent=kind==="image"?"เลือกรูปที่ต้องการใช้งาน":"เลือก PDF ที่ต้องการใช้งาน";
  modal.classList.remove("hidden");
  body.innerHTML='<div class="empty">กำลังโหลด...</div>';
  if(kind==="image"){
    await loadMediaLibrary();
    body.innerHTML=mediaFiles.length?`<div class="picker-grid">${mediaFiles.map(f=>`
      <button type="button" class="picker-image-item target-picker" data-url="${esc(f.url)}">
        <span class="picker-thumb"><img src="${esc(f.url)}" alt=""></span>
        <span class="picker-name">${esc(f.name||"รูป")}</span>
      </button>`).join("")}</div>`:'<div class="empty">ยังไม่มีรูปในคลัง</div>';
  }else{
    await loadPdfLibrary();
    body.innerHTML=pdfFiles.length?`<div class="picker-pdf-list">${pdfFiles.map(f=>`
      <button type="button" class="picker-pdf-item target-picker" data-url="${esc(f.url)}">
        <span class="picker-pdf-icon">PDF</span><span class="picker-pdf-text"><b>${esc(f.name||"PDF")}</b><small>${formatBytes(f.size)}</small></span><span class="picker-select">เลือก</span>
      </button>`).join("")}</div>`:'<div class="empty">ยังไม่มี PDF ในคลัง</div>';
  }
  body.querySelectorAll(".target-picker").forEach(b=>b.onclick=()=>{onSelect(b.dataset.url);closeLibraryPicker()});
}
async function renderBrandManager(){
  const mappedCats=liveCats().filter(c=>catTab(c));
  const seen=new Set();
  const items=mappedCats.map(c=>({
    tab:catTab(c),
    label:c.titleTH||c.titleEN||catTab(c)
  })).filter(x=>{
    const k=String(x.tab).toLowerCase();
    if(!x.tab || seen.has(k))return false;
    seen.add(k);return true;
  });

  if(!items.some(x=>x.tab===activeBrandTab)){
    activeBrandTab=items.length?items[0].tab:"";
  }

  await loadBrandsForTab(activeBrandTab);

  return `<div class="panel media-section">
    <div class="section-head"><div><h2>โลโก้แบรนด์</h2><div class="spec-note"><b>ขนาดแนะนำ 256 × 256 px (1:1)</b> · PNG/WebP พื้นหลังโปร่งใส · รายชื่อแบรนด์อ่านจากข้อมูลสินค้าใน Sheet จริง</div></div></div>
    <div class="brand-toolbar"><label>หมวดสินค้า <select id="brandTabSelect">${items.map(x=>`<option value="${esc(x.tab)}" ${x.tab===activeBrandTab?"selected":""}>${esc(x.label)} — ${esc(x.tab)}</option>`).join("")}</select></label><span id="brandMsg" class="media-msg"></span></div>
    <div id="brandLogoArea">${items.length?brandLogoCards():'<div class="empty">ยังไม่มีหมวดที่เชื่อมกับ Google Sheet</div>'}</div>
  </div>`;
}


let siteSettings={};
async function loadSiteSettings(force=false){
  try{const j=await apiGet({action:"adminSettings",__force:force});siteSettings=j.data||{}}
  catch(e){console.warn("adminSettings failed",e);siteSettings={}}
}
async function saveSiteSettings(){
  return await apiGet({
    action:"saveSettings",
    facebookUrl:document.querySelector("#settingFacebook")?.value.trim()||"",
    facebookEnabled:document.querySelector("#settingFacebookEnabled")?.checked?"TRUE":"FALSE",
    lineUrl:document.querySelector("#settingLine")?.value.trim()||"",
    lineEnabled:document.querySelector("#settingLineEnabled")?.checked?"TRUE":"FALSE",
    phone:document.querySelector("#settingPhone")?.value.trim()||"",
    phoneEnabled:document.querySelector("#settingPhoneEnabled")?.checked?"TRUE":"FALSE",
    dealerCode:document.querySelector("#settingDealerCode")?.value.trim()||"",
    logoUrl:document.querySelector("#settingLogoUrl")?.value.trim()||"",
    promoEnabled:document.querySelector("#promoEnabled")?.checked?"TRUE":"FALSE",
    promoImage:document.querySelector("#promoImage")?.value.trim()||"",
    promoStart:document.querySelector("#promoStart")?.value||"",
    promoEnd:document.querySelector("#promoEnd")?.value||"",
    promoAudience:document.querySelector("#promoAudience")?.value||"BOTH",
    promoFrequency:document.querySelector("#promoFrequency")?.value||"DAILY",
    contacts:JSON.stringify(collectContactRows())
  });
}

function defaultContactItems(s){
  if(Array.isArray(s?.contacts) && s.contacts.length) return s.contacts.map((x,i)=>({
    id:String(x.id||("contact_"+Date.now()+"_"+i)),
    name:String(x.name||""),
    subtext:String(x.subtext||""),
    url:String(x.url||""),
    actionType:String(x.actionType||"URL").toUpperCase()==="TEL"?"TEL":"URL",
    icon:String(x.icon||""),
    accent:String(x.accent||"#F3C900"),
    enabled:String(x.enabled??"TRUE").toUpperCase()!=="FALSE",
    showCard:String(x.showCard??"TRUE").toUpperCase()!=="FALSE",
    showBottom:String(x.showBottom??"FALSE").toUpperCase()==="TRUE",
    sort:Number(x.sort||i+1)
  })).sort((a,b)=>a.sort-b.sort);

  const legacy=[];
  if(s?.lineUrl) legacy.push({id:"line",name:"LINE",subtext:"สอบถามผ่านแชท",url:s.lineUrl,actionType:"URL",icon:"",accent:"#06C755",enabled:String(s.lineEnabled??"TRUE").toUpperCase()!=="FALSE",showCard:true,showBottom:true,sort:1});
  if(s?.facebookUrl) legacy.push({id:"facebook",name:"Facebook",subtext:"ติดตามข่าวสาร",url:s.facebookUrl,actionType:"URL",icon:"",accent:"#1877F2",enabled:String(s.facebookEnabled??"TRUE").toUpperCase()!=="FALSE",showCard:true,showBottom:false,sort:2});
  if(s?.phone) legacy.push({id:"phone",name:"โทร "+s.phone,subtext:"แตะเพื่อโทรออก",url:s.phone,actionType:"TEL",icon:"",accent:"#F3C900",enabled:String(s.phoneEnabled??"TRUE").toUpperCase()!=="FALSE",showCard:true,showBottom:false,sort:3});
  return legacy;
}
let contactItems=[];

function contactRowHtml(c,index){
  return `<div class="contact-admin-item" data-contact-index="${index}">
    <div class="contact-admin-top">
      <div class="contact-admin-icon-preview">${c.icon?`<img src="${esc(c.icon)}" onerror="this.remove()">`:`<span>${index+1}</span>`}</div>
      <div class="contact-admin-title"><b>${esc(c.name||"ช่องทางใหม่")}</b><small>ลำดับ ${index+1}</small></div>
      <button type="button" class="danger contact-remove" data-index="${index}">ลบ</button>
    </div>
    <div class="contact-admin-grid">
      <label><span>ชื่อช่องทาง</span><input class="contact-name" value="${esc(c.name||"")}" placeholder="LINE / Facebook / โทร / WhatsApp"></label>
      <label><span>ข้อความรอง</span><input class="contact-subtext" value="${esc(c.subtext||"")}" placeholder="สอบถามผ่านแชท"></label>
      <label><span>ประเภท Action</span><select class="contact-action"><option value="URL" ${c.actionType!=="TEL"?"selected":""}>เปิดลิงก์</option><option value="TEL" ${c.actionType==="TEL"?"selected":""}>โทรศัพท์</option></select></label>
      <label><span>ลิงก์ / เบอร์โทร</span><input class="contact-url" value="${esc(c.url||"")}" placeholder="https://... หรือ 097..."></label>
      <label><span>สี Accent</span><input class="contact-accent" type="color" value="${/^#[0-9a-f]{6}$/i.test(c.accent||"")?esc(c.accent):"#F3C900"}"></label>
      <label><span>ลำดับ</span><input class="contact-sort" type="number" min="1" value="${Number(c.sort||index+1)}"></label>
      <label class="contact-icon-field"><span>Icon</span><div class="upload-field"><input class="contact-icon-url" value="${esc(c.icon||"")}" placeholder="URL รูป Icon"><button type="button" class="secondary contact-icon-upload" data-index="${index}">อัปโหลด Icon</button><input class="contact-icon-file file-hidden" data-index="${index}" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml"></div></label>
      <div class="contact-flags">
        <label><input class="contact-enabled" type="checkbox" ${c.enabled!==false?"checked":""}> เปิดใช้งาน</label>
        <label><input class="contact-show-card" type="checkbox" ${c.showCard!==false?"checked":""}> แสดง Contact Card</label>
        <label><input class="contact-show-bottom" type="checkbox" ${c.showBottom===true?"checked":""}> แสดงแถบด้านล่าง</label>
      </div>
    </div>
  </div>`;
}
function renderContactManager(){
  const box=document.querySelector("#contactManagerRows");
  if(!box)return;
  contactItems.sort((a,b)=>Number(a.sort||999)-Number(b.sort||999));
  box.innerHTML=contactItems.length?contactItems.map(contactRowHtml).join(""):'<div class="empty">ยังไม่มีช่องทางติดต่อ</div>';
  bindContactManager();
}
function collectContactRows(){
  const rows=[...document.querySelectorAll(".contact-admin-item")];
  return rows.map((row,i)=>({
    id:contactItems[i]?.id||("contact_"+Date.now()+"_"+i),
    name:row.querySelector(".contact-name")?.value.trim()||"",
    subtext:row.querySelector(".contact-subtext")?.value.trim()||"",
    actionType:row.querySelector(".contact-action")?.value||"URL",
    url:row.querySelector(".contact-url")?.value.trim()||"",
    icon:row.querySelector(".contact-icon-url")?.value.trim()||"",
    accent:row.querySelector(".contact-accent")?.value||"#F3C900",
    enabled:!!row.querySelector(".contact-enabled")?.checked,
    showCard:!!row.querySelector(".contact-show-card")?.checked,
    showBottom:!!row.querySelector(".contact-show-bottom")?.checked,
    sort:Number(row.querySelector(".contact-sort")?.value||i+1)
  })).filter(x=>x.name);
}
function syncContactItemsFromDom(){contactItems=collectContactRows()}
function bindContactManager(){
  document.querySelectorAll(".contact-remove").forEach(b=>b.onclick=()=>{
    syncContactItemsFromDom();contactItems.splice(Number(b.dataset.index),1);contactItems.forEach((x,i)=>x.sort=i+1);renderContactManager();
  });
  document.querySelectorAll(".contact-icon-upload").forEach(b=>b.onclick=()=>document.querySelector(`.contact-icon-file[data-index="${b.dataset.index}"]`)?.click());
  document.querySelectorAll(".contact-icon-file").forEach(inp=>inp.onchange=async e=>{
    const file=e.target.files?.[0];if(!file)return;
    const idx=Number(inp.dataset.index),btn=document.querySelector(`.contact-icon-upload[data-index="${idx}"]`);
    if(btn)btn.disabled=true;
    try{
      const r=await uploadFile(file,"image");
      const row=document.querySelector(`.contact-admin-item[data-contact-index="${idx}"]`);
      if(row){row.querySelector(".contact-icon-url").value=r.url;const pv=row.querySelector(".contact-admin-icon-preview");pv.innerHTML=`<img src="${esc(r.url)}">`;}
    }catch(err){alert("อัปโหลด Icon ไม่สำเร็จ: "+err.message)}
    finally{if(btn)btn.disabled=false;e.target.value=""}
  });
}


(function(){
  if(document.getElementById("dynamicContactAdminStyle"))return;
  const st=document.createElement("style");st.id="dynamicContactAdminStyle";st.textContent=`
    .contact-manager-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:14px}
    .contact-admin-item{border:1px solid #e4e4e4;border-radius:14px;padding:14px;margin:10px 0;background:#fafafa}
    .contact-admin-top{display:flex;align-items:center;gap:10px;margin-bottom:12px}
    .contact-admin-icon-preview{width:44px;height:44px;border-radius:12px;background:#111;display:grid;place-items:center;overflow:hidden;color:#f3c900;font-weight:900}
    .contact-admin-icon-preview img{width:100%;height:100%;object-fit:contain}
    .contact-admin-title{display:flex;flex-direction:column;flex:1}.contact-admin-title small{color:#888}
    .contact-admin-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
    .contact-admin-grid label>span{display:block;font-size:11px;font-weight:800;margin-bottom:5px}
    .contact-icon-field{grid-column:span 2}.contact-flags{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
    .contact-flags label{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:800}
    @media(max-width:900px){.contact-admin-grid{grid-template-columns:1fr}.contact-icon-field{grid-column:auto}.contact-manager-head{flex-direction:column}}
  `;document.head.appendChild(st);
})();


(function ensureAnalyticsAdminStyles(){
  if(document.getElementById("analyticsAdminStyle"))return;
  const st=document.createElement("style");
  st.id="analyticsAdminStyle";
  st.textContent=`
    .analytics-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}
    .analytics-toolbar .left{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
    .analytics-toolbar select{min-width:120px}
    .analytics-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:14px}
    .analytics-stat{background:#fff;border:1px solid #e9e9e9;border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:6px;min-height:112px}
    .analytics-stat span{font-size:11px;color:#777;font-weight:800}
    .analytics-stat strong{font-size:28px;line-height:1;color:#111}
    .analytics-stat small{font-size:11px;color:#888}
    .analytics-layout{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(320px,.8fr);gap:14px}
    .analytics-list{display:grid;gap:8px}
    .analytics-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #eee}
    .analytics-row:last-child{border-bottom:0}
    .analytics-row b{font-size:13px}
    .analytics-row span{font-size:12px;color:#666;font-weight:800}
    .analytics-bars{display:grid;gap:9px}
    .analytics-bar-row{display:grid;grid-template-columns:88px minmax(0,1fr) 44px;gap:9px;align-items:center}
    .analytics-bar-label{font-size:11px;color:#666;white-space:nowrap}
    .analytics-bar-track{height:9px;background:#eee;border-radius:999px;overflow:hidden}
    .analytics-bar-fill{height:100%;background:#111;border-radius:999px}
    .analytics-bar-value{text-align:right;font-size:11px;font-weight:900}
    .analytics-empty{padding:18px;text-align:center;color:#888;border:1px dashed #ddd;border-radius:12px}
    .analytics-note{font-size:11px;color:#888}
    .analytics-chart-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:4px 0 12px}
    .analytics-chart-summary span{background:#f7f7f8;border:1px solid #ececee;border-radius:12px;padding:9px 10px;display:flex;align-items:baseline;gap:7px}
    .analytics-chart-summary b{font-size:17px;color:#111}.analytics-chart-summary small{font-size:10px;color:#777}
    .analytics-chart-scroll{width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}
    .analytics-line-chart{display:block;width:100%;min-width:620px;height:auto;max-height:260px}
    .analytics-chart-grid{stroke:#e9eaec;stroke-width:1}
    .analytics-chart-y{font-size:10px;fill:#888;text-anchor:end}
    .analytics-chart-x{font-size:10px;fill:#777;text-anchor:middle}
    .analytics-chart-area{fill:rgba(17,17,17,.055)}
    .analytics-chart-line{fill:none;stroke:#111;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
    .analytics-chart-dot{fill:#fff;stroke:#111;stroke-width:2.5}
    .analytics-province-list{display:grid}
    .analytics-province-head,.analytics-province-row{display:grid;grid-template-columns:30px minmax(0,1fr);gap:10px;align-items:center}
    .analytics-province-head{padding:0 0 8px;color:#888;font-size:10px;font-weight:800;border-bottom:1px solid #eee}
    .analytics-province-head span:nth-child(n+2){text-align:right}.analytics-province-rank{width:26px;height:26px;border-radius:8px;background:#f3f4f5;display:grid;place-items:center;font-size:11px;font-weight:900;color:#555}
    .analytics-province-row{padding:10px 0;border-bottom:1px solid #f0f0f0}
    .analytics-province-row:last-child{border-bottom:0}
    .analytics-province-name b{font-size:12px}
    .analytics-province-track{height:4px;background:#efefef;border-radius:999px;overflow:hidden;margin-top:6px}
    .analytics-province-track i{display:block;height:100%;background:#111;border-radius:999px}
    .analytics-province-meta{font-size:10px;color:#777;margin-top:2px;font-weight:700}
    @media(max-width:1100px){.analytics-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.analytics-layout{grid-template-columns:1fr}}
    @media(max-width:650px){
      .analytics-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
      .analytics-stat{min-height:96px;padding:12px}.analytics-stat strong{font-size:23px}
      .analytics-chart-summary{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
      .analytics-chart-summary span{padding:7px;display:block}.analytics-chart-summary b{font-size:15px;display:block}.analytics-chart-summary small{font-size:9px}
      .analytics-line-chart{min-width:560px}
      .analytics-province-head,.analytics-province-row{grid-template-columns:28px minmax(0,1fr)}
    }
  `;
  document.head.appendChild(st);
})();


(function ensureStoreAccessAdminStyles(){
  if(document.getElementById("storeAccessAdminStyle"))return;
  const st=document.createElement("style");
  st.id="storeAccessAdminStyle";
  st.textContent=`
    .store-toolbar{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}
    .store-filters{display:flex;gap:7px;flex-wrap:wrap}
    .store-summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px}
    .store-summary .panel{padding:14px}.store-summary strong{display:block;font-size:25px;margin-top:5px}
    .store-list{display:grid;gap:9px}.store-row{border:1px solid #e8e9ec;border-radius:14px;padding:13px;background:#fff}
    .store-row-top{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:start}
    .store-name{font-size:14px;font-weight:900}.store-meta{font-size:11px;color:#777;margin-top:4px;line-height:1.65}
    .store-actions{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;align-items:center}
    .store-status{display:inline-flex;padding:4px 8px;border-radius:999px;font-size:10px;font-weight:900}
    .store-status.pending{background:#fff4cc;color:#7a5b00}.store-status.approved{background:#e7f7ed;color:#147a45}
    .store-status.rejected,.store-status.revoked{background:#ffe9e7;color:#b42318}
    .store-duplicate{display:inline-flex;margin-left:6px;padding:3px 7px;border-radius:999px;background:#fff0d5;color:#9a5c00;font-size:9px;font-weight:900}
    .store-empty{padding:26px;text-align:center;color:#888;border:1px dashed #ddd;border-radius:14px}
    .store-activity{margin-top:10px;padding-top:9px;border-top:1px dashed #eceef1;display:flex;gap:7px;flex-wrap:wrap;align-items:center}
    .store-activity-chip{display:inline-flex;padding:4px 7px;border-radius:999px;background:#f3f5f7;color:#5e6672;font-size:9px;font-weight:850}
    .store-activity-chip.live{background:#e9f8ef;color:#16814b}
    .store-tabs-line{margin-top:6px;color:#7c8490;font-size:10px}
    @media(max-width:800px){.store-summary{grid-template-columns:repeat(2,minmax(0,1fr))}.store-row-top{grid-template-columns:1fr}.store-actions{justify-content:flex-start}}
  `;
  document.head.appendChild(st);
})();

async function renderSettingsView(){
  title.textContent='ตั้งค่าเว็บไซต์';
  subtitle.textContent='ช่องทางติดต่อและการเข้าถึงราคาตัวแทนจำหน่าย';
  content.innerHTML='<div class="panel"><div class="empty">กำลังโหลดการตั้งค่า...</div></div>';
  await loadSiteSettings();
  const s=siteSettings||{};
  contactItems=defaultContactItems(s);
  content.innerHTML=`
    <div class="settings-grid">
      <div class="panel settings-card">
        <h2>โลโก้เว็บไซต์</h2>
        <div class="settings-note"><b>ขนาดแนะนำ 512 × 512 px (1:1)</b> · PNG/WebP พื้นหลังโปร่งใส · ใช้ทั้งหน้าปกติและหน้าตัวแทน</div>
        <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:14px">
          <div id="siteLogoPreview" style="width:120px;height:64px;border:1px solid #ddd;border-radius:10px;background:#111;display:grid;place-items:center;overflow:hidden">${s.logoUrl?`<img src="${esc(s.logoUrl)}" style="max-width:100%;max-height:100%;object-fit:contain">`:'<span style="color:#888;font-size:11px">ยังไม่ได้ตั้งโลโก้</span>'}</div>
          <div style="flex:1;min-width:260px">
            <input id="settingLogoUrl" value="${esc(s.logoUrl||"")}" placeholder="URL โลโก้" style="width:100%;margin-bottom:8px">
            <button type="button" class="secondary" id="uploadSiteLogoBtn">อัปโหลดโลโก้</button>
            <input id="siteLogoFile" class="file-hidden" type="file" accept="image/png,image/jpeg,image/webp">
            <span id="siteLogoMsg" class="media-msg"></span>
          </div>
        </div>
      </div>
      <div class="panel settings-card dynamic-contact-panel">
        <div class="contact-manager-head">
          <div><h2>ช่องทางการติดต่อ</h2><div class="settings-note">เพิ่ม/ลบช่องทางเองได้ · Icon อัปโหลดเอง · ใช้ข้อมูลชุดเดียวกับ Contact Cards และแถบด้านล่าง</div></div>
          <button type="button" class="primary" id="addContactBtn">+ เพิ่มช่องทาง</button>
        </div>
        <div id="contactManagerRows"></div>
      </div>
      <div class="panel settings-card promo-settings-card">
        <h2>Promotion Popup</h2>
        <div class="settings-note"><b>Artwork 1:1 แนะนำ 1080 × 1080 px</b> · ไม่มี CTA · แสดงกลางจอและปิดได้ด้วย X/คลิกพื้นที่ด้านนอก</div>
        <div class="promo-admin-grid">
          <label class="promo-toggle"><input id="promoEnabled" type="checkbox" ${String(s.promoEnabled||"FALSE").toUpperCase()==="TRUE"?"checked":""}> <b>เปิดใช้งาน Popup</b></label>
          <label><span>แสดงที่</span><select id="promoAudience"><option value="BOTH" ${String(s.promoAudience||"BOTH")==="BOTH"?"selected":""}>Retail + Dealer</option><option value="RETAIL" ${String(s.promoAudience)==="RETAIL"?"selected":""}>Retail เท่านั้น</option><option value="DEALER" ${String(s.promoAudience)==="DEALER"?"selected":""}>Dealer เท่านั้น</option></select></label>
          <label><span>ความถี่</span><select id="promoFrequency"><option value="ALWAYS" ${String(s.promoFrequency)==="ALWAYS"?"selected":""}>ทุกครั้งที่เข้าเว็บ</option><option value="DAILY" ${String(s.promoFrequency||"DAILY")==="DAILY"?"selected":""}>วันละครั้ง</option><option value="ONCE" ${String(s.promoFrequency)==="ONCE"?"selected":""}>ครั้งเดียว</option></select></label>
          <label><span>วันเริ่ม</span><input id="promoStart" type="date" value="${esc(s.promoStart||"")}"></label>
          <label><span>วันสิ้นสุด</span><input id="promoEnd" type="date" value="${esc(s.promoEnd||"")}"></label>
        </div>
        <div class="promo-image-admin">
          <div id="promoPreview" class="promo-preview">${s.promoImage?`<img src="${esc(s.promoImage)}">`:'<span>ยังไม่มี Artwork</span>'}</div>
          <div class="promo-image-actions">
            <input id="promoImage" value="${esc(s.promoImage||"")}" placeholder="URL รูปโปรโมชั่น">
            <div><button type="button" class="secondary" id="promoUploadBtn">อัปโหลดรูป</button> <button type="button" class="secondary" id="promoLibraryBtn">เลือกจาก Media Library</button></div>
            <input id="promoFile" class="file-hidden" type="file" accept="image/png,image/jpeg,image/webp">
            <span id="promoMsg" class="media-msg"></span>
          </div>
        </div>
      </div>
      <div class="panel settings-card">
        <h2>ราคาตัวแทนจำหน่าย</h2>
        <div class="settings-note">ปุ่มราคาตัวแทนหน้าเว็บจะให้กรอกรหัสก่อนเข้าเหมือนระบบเดิม</div>
        <label class="setting-block"><b>ตั้ง/เปลี่ยนรหัสตัวแทน</b><input id="settingDealerCode" type="password" placeholder="${s.hasDealerCode?"มีรหัสใช้งานอยู่แล้ว — เว้นว่างถ้าไม่เปลี่ยน":"กรอกรหัสตัวแทน"}"><small>เว้นว่างไว้หากไม่ต้องการเปลี่ยนรหัสเดิม</small></label>
      </div>
    </div>
    <div class="settings-save"><button class="primary" id="saveSettingsBtn">บันทึกการตั้งค่า</button><span id="settingsMsg" class="media-msg"></span></div>`;
  renderContactManager();
  document.querySelector("#addContactBtn")?.addEventListener("click",()=>{
    syncContactItemsFromDom();
    contactItems.push({id:"contact_"+Date.now(),name:"",subtext:"",url:"",actionType:"URL",icon:"",accent:"#F3C900",enabled:true,showCard:true,showBottom:false,sort:contactItems.length+1});
    renderContactManager();
  });
  document.querySelector("#uploadSiteLogoBtn")?.addEventListener("click",()=>document.querySelector("#siteLogoFile")?.click());
  document.querySelector("#siteLogoFile")?.addEventListener("change",async e=>{
    const file=e.target.files?.[0]; if(!file)return;
    const btn=document.querySelector("#uploadSiteLogoBtn"),msg=document.querySelector("#siteLogoMsg");
    btn.disabled=true; msg.textContent="กำลังอัปโหลด...";
    try{const r=await uploadFile(file,"image");document.querySelector("#settingLogoUrl").value=r.url;document.querySelector("#siteLogoPreview").innerHTML=`<img src="${esc(r.url)}" style="max-width:100%;max-height:100%;object-fit:contain">`;msg.className="media-msg success";msg.textContent="อัปโหลดแล้ว — กดบันทึกการตั้งค่า"}
    catch(err){msg.className="media-msg error";msg.textContent="อัปโหลดไม่สำเร็จ: "+err.message}
    finally{btn.disabled=false;e.target.value=""}
  });

  const updatePromoPreview=(url)=>{
    const p=document.querySelector("#promoPreview");
    if(p)p.innerHTML=url?`<img src="${esc(url)}">`:'<span>ยังไม่มี Artwork</span>';
  };
  document.querySelector("#promoImage")?.addEventListener("input",e=>updatePromoPreview(e.target.value.trim()));
  document.querySelector("#promoUploadBtn")?.addEventListener("click",()=>document.querySelector("#promoFile")?.click());
  document.querySelector("#promoFile")?.addEventListener("change",async e=>{
    const file=e.target.files?.[0];if(!file)return;
    const btn=document.querySelector("#promoUploadBtn"),msg=document.querySelector("#promoMsg");
    btn.disabled=true;msg.textContent="กำลังอัปโหลด...";
    try{
      const r=await uploadFile(file,"image");
      document.querySelector("#promoImage").value=r.url;updatePromoPreview(r.url);
      msg.className="media-msg success";msg.textContent="อัปโหลดแล้ว — กดบันทึกการตั้งค่า";
    }catch(err){msg.className="media-msg error";msg.textContent="อัปโหลดไม่สำเร็จ: "+err.message}
    finally{btn.disabled=false;e.target.value=""}
  });
  document.querySelector("#promoLibraryBtn")?.addEventListener("click",async()=>{
    const msg=document.querySelector("#promoMsg");msg.textContent="กำลังเปิด Media Library...";
    try{
      await loadMediaLibrary();
      if(!mediaFiles.length){msg.textContent="ยังไม่มีรูปใน Media Library";return}
      const overlay=document.createElement("div");overlay.className="promo-picker-overlay";
      overlay.innerHTML=`<div class="promo-picker-box"><div class="promo-picker-head"><b>เลือก Artwork โปรโมชั่น</b><button type="button" class="secondary promo-picker-close">ปิด</button></div><div class="promo-picker-grid">${mediaFiles.map(f=>`<button type="button" class="promo-picker-item" data-url="${esc(f.url)}"><img src="${esc(f.url)}"><span>${esc(f.name||"รูป")}</span></button>`).join("")}</div></div>`;
      document.body.appendChild(overlay);
      const close=()=>overlay.remove();
      overlay.querySelector(".promo-picker-close").onclick=close;
      overlay.onclick=e=>{if(e.target===overlay)close()};
      overlay.querySelectorAll(".promo-picker-item").forEach(b=>b.onclick=()=>{
        document.querySelector("#promoImage").value=b.dataset.url;updatePromoPreview(b.dataset.url);msg.textContent="เลือกรูปแล้ว — กดบันทึกการตั้งค่า";close();
      });
    }catch(err){msg.className="media-msg error";msg.textContent="โหลด Media Library ไม่สำเร็จ: "+err.message}
  });

  document.querySelector("#saveSettingsBtn").onclick=async()=>{
    const btn=document.querySelector("#saveSettingsBtn"),msg=document.querySelector("#settingsMsg");
    btn.disabled=true;msg.textContent="กำลังบันทึก...";
    try{await saveSiteSettings();document.querySelector("#settingDealerCode").value="";msg.className="media-msg success";msg.textContent="บันทึกการตั้งค่าแล้ว"}
    catch(e){msg.className="media-msg error";msg.textContent="บันทึกไม่สำเร็จ: "+e.message}
    finally{btn.disabled=false}
  };
}


let storeAccessRows=[];
let storeAccessFilter="PENDING";
let storeAnalyticsMap={};

function storeStatus(v){return String(v||"PENDING").trim().toUpperCase()}
function storeDate(v){
  if(!v)return "—";
  const d=new Date(v); if(Number.isNaN(d.getTime()))return String(v);
  return d.toLocaleString("th-TH",{dateStyle:"short",timeStyle:"short"});
}
function storeDuplicate(r){return r?.duplicate_name===true||String(r?.duplicate_name||"").toUpperCase()==="TRUE"}

async function loadStoreAccessRows(force=false){
  const [storesJ,analyticsJ]=await Promise.all([
    apiGet({action:"storesAdmin",__force:force}),
    apiGet({action:"storeAnalyticsSummary",days:"30",__force:force}).catch(()=>({data:[]}))
  ]);
  storeAccessRows=(Array.isArray(storesJ?.data)?storesJ.data:[]).map(r=>({...r,__status:storeStatus(r.status)}));
  storeAnalyticsMap={};
  (Array.isArray(analyticsJ?.data)?analyticsJ.data:[]).forEach(x=>{if(x?.store_id)storeAnalyticsMap[x.store_id]=x});
}
function storeCount(status){return storeAccessRows.filter(r=>r.__status===status).length}

function storeRowHtml(r){
  const status=r.__status, id=r.store_id||"", phone=r.phone||"";
  const buttons=status==="PENDING"
    ? `<button class="primary store-action" data-id="${esc(id)}" data-action="APPROVED">อนุมัติ</button><button class="danger store-action" data-id="${esc(id)}" data-action="REJECTED">ปฏิเสธ</button>`
    : status==="APPROVED"
      ? `<button class="danger store-action" data-id="${esc(id)}" data-action="REVOKED">ระงับสิทธิ์</button>`
      : `<button class="secondary store-action" data-id="${esc(id)}" data-action="APPROVED">อนุมัติ</button>`;
  return `<div class="store-row">
    <div class="store-row-top">
      <div>
        <div><span class="store-name">${esc(r.store_name||"ไม่ระบุชื่อร้าน")}</span>${storeDuplicate(r)?'<span class="store-duplicate">⚠ ชื่อร้านซ้ำ</span>':""}</div>
        <div class="store-meta"><b>${esc(phone||"—")}</b>${r.contact_name?` · ${esc(r.contact_name)}`:""}${r.province?` · ${esc(r.province)}`:""}${r.contact_detail?`<br>${esc(r.contact_detail)}`:""}<br>ส่งคำขอ ${esc(storeDate(r.created_at))}</div>
        ${(()=>{
          const a=storeAnalyticsMap[id]||{};
          const tabs=Array.isArray(a.top_tabs)?a.top_tabs:[];
          return `<div class="store-activity">
            <span class="store-activity-chip ${a.last_active?"live":""}">ล่าสุด ${esc(a.last_active?storeDate(a.last_active):"ยังไม่มีข้อมูล")}</span>
            <span class="store-activity-chip">${Number(a.sessions||0)} sessions</span>
            <span class="store-activity-chip">${Number(a.views||0)} views / 30 วัน</span>
          </div>${tabs.length?`<div class="store-tabs-line">หมวดที่ดู: ${tabs.map(x=>`${esc(x.name)} (${Number(x.count||0)})`).join(" · ")}</div>`:""}`;
        })()}
      </div>
      <div class="store-actions"><span class="store-status ${status.toLowerCase()}">${esc(status)}</span>${buttons}</div>
    </div>
  </div>`;
}

function bindStoreActions(){
  document.querySelectorAll(".store-action").forEach(btn=>btn.onclick=async()=>{
    const next=btn.dataset.action, id=btn.dataset.id;
    const label=next==="APPROVED"?"อนุมัติ":next==="REJECTED"?"ปฏิเสธ":"ระงับสิทธิ์";
    if(!confirm(`${label}ร้านนี้?`))return;
    btn.disabled=true;
    try{
      await apiGet({action:"storeSetStatus",storeId:id,status:next});
      await renderStoreManagementView();
    }catch(e){alert("อัปเดตไม่สำเร็จ: "+e.message);btn.disabled=false}
  });
}


function storeOverviewUsageRows(){
  return storeAccessRows.map(r=>{
    const a=storeAnalyticsMap[r.store_id]||{};
    return {...r,__a:a,__lastMs:dashboardStoreMs(a.last_active),__views:Number(a.views||0),__sessions:Number(a.sessions||0)};
  });
}
async function renderStoreOverview(){
  title.textContent="ร้านค้า / Store Access";
  subtitle.textContent="ภาพรวมร้านค้า สิทธิ์ใช้งาน และ Retail Usage";
  content.innerHTML='<div class="panel"><div class="empty">กำลังโหลดภาพรวมร้านค้า...</div></div>';
  try{await loadStoreAccessRows()}
  catch(e){content.innerHTML=`<div class="panel"><div class="api-needed"><b>ยังอ่าน Store Access ไม่ได้</b><div>${esc(e.message)}</div></div></div>`;return}

  const rows=storeOverviewUsageRows();
  const total=rows.length;
  const pending=storeCount("PENDING"), approved=storeCount("APPROVED");
  const now=Date.now(), d7=7*86400000, d30=30*86400000;
  const active7=rows.filter(r=>r.__lastMs && now-r.__lastMs<=d7).length;
  const active30=rows.filter(r=>r.__lastMs && now-r.__lastMs<=d30).length;
  const usageViews=rows.reduce((n,r)=>n+r.__views,0);
  const usageSessions=rows.reduce((n,r)=>n+r.__sessions,0);

  const newest=[...rows].sort((a,b)=>dashboardStoreMs(b.created_at)-dashboardStoreMs(a.created_at)).slice(0,4);
  const recent=[...rows].filter(r=>r.__lastMs).sort((a,b)=>b.__lastMs-a.__lastMs).slice(0,4);
  const top=[...rows].filter(r=>r.__views>0).sort((a,b)=>b.__views-a.__views).slice(0,4);

  const mini=(r,mode)=>{
    if(!r)return "";
    const a=r.__a||{};
    if(mode==="usage") return `<div class="store-mini-row"><b>${esc(r.store_name||"ไม่ระบุชื่อร้าน")}</b><small>ล่าสุด ${esc(a.last_active?storeDate(a.last_active):"—")} · <span class="metric">${r.__sessions} sessions / ${r.__views} views</span></small></div>`;
    if(mode==="top") return `<div class="store-mini-row"><b>${esc(r.store_name||"ไม่ระบุชื่อร้าน")}</b><small><span class="metric">${r.__views} views</span> · ${r.__sessions} sessions / 30 วัน</small></div>`;
    return `<div class="store-mini-row"><b>${esc(r.store_name||"ไม่ระบุชื่อร้าน")}</b><small>${esc(r.province||"ไม่ระบุจังหวัด")} · ${esc(r.__status)} · สมัคร ${esc(storeDate(r.created_at))}</small></div>`;
  };

  content.innerHTML=`
    <div class="store-overview-hero">
      <div class="panel store-overview-main">
        <h2>Store Overview</h2>
        <p>ดูสถานะร้านค้าและการใช้งานก่อน แล้วค่อยเข้าไปจัดการคำขอหรือสิทธิ์ของแต่ละร้าน</p>
        <div class="store-overview-actions">
          <button class="primary" id="storeGoPending">ดูคำขอสิทธิ์${pending?` (${pending})`:""}</button>
          <button class="secondary" id="storeGoAll">ดูร้านค้าทั้งหมด</button>
          <button class="secondary" id="storeOverviewRefresh">รีเฟรช</button>
        </div>
      </div>
      <div class="panel store-overview-alert">
        <div><span class="muted">รอตรวจสอบ</span><strong class="${pending?"warning":""}">${pending}</strong></div>
        <small class="muted">${pending?`มี ${pending} ร้านรอพี่ตรวจสอบ`:"ไม่มีคำขอค้าง"}</small>
      </div>
    </div>

    <div class="store-overview-cards">
      <div class="store-overview-card" data-store-filter="ALL"><span>ร้านทั้งหมด</span><strong>${total}</strong><small>ทุกสถานะในระบบ</small></div>
      <div class="store-overview-card" data-store-filter="PENDING"><span>รอตรวจสอบ</span><strong>${pending}</strong><small>คำขอที่ต้องดำเนินการ</small></div>
      <div class="store-overview-card" data-store-filter="APPROVED"><span>อนุมัติแล้ว</span><strong>${approved}</strong><small>ร้านที่เปิดดูราคาได้</small></div>
      <div class="store-overview-card"><span>Active 7 วัน</span><strong>${active7}</strong><small>ร้านที่กลับมาใช้งานล่าสุด</small></div>
      <div class="store-overview-card"><span>Active 30 วัน</span><strong>${active30}</strong><small>${usageSessions} sessions · ${usageViews} views</small></div>
    </div>

    <div class="store-overview-sections">
      <div class="panel store-overview-section">
        <h3>ร้านสมัครล่าสุด</h3>
        <div class="store-mini-list">${newest.length?newest.map(r=>mini(r,"new")).join(""):'<div class="store-empty">ยังไม่มีข้อมูลร้านค้า</div>'}</div>
      </div>
      <div class="panel store-overview-section">
        <h3>Active ล่าสุด</h3>
        <div class="store-mini-list">${recent.length?recent.map(r=>mini(r,"usage")).join(""):'<div class="store-empty">ยังไม่มี Store Analytics</div>'}</div>
      </div>
      <div class="panel store-overview-section">
        <h3>Usage สูงสุด / 30 วัน</h3>
        <div class="store-mini-list">${top.length?top.map(r=>mini(r,"top")).join(""):'<div class="store-empty">ยังไม่มี Usage</div>'}</div>
      </div>
      <div class="panel store-overview-section">
        <h3>สถานะระบบ</h3>
        <div class="store-mini-list">
          <div class="store-mini-row"><b>Approved Rate</b><small><span class="metric">${total?Math.round((approved/total)*100):0}%</span> ของร้านทั้งหมด</small></div>
          <div class="store-mini-row"><b>Active 30D Rate</b><small><span class="metric">${approved?Math.round((active30/approved)*100):0}%</span> ของร้านที่อนุมัติแล้ว</small></div>
        </div>
      </div>
    </div>`;

  document.querySelector("#storeGoPending").onclick=()=>{storeAccessFilter="PENDING";renderStoreManagementView()};
  document.querySelector("#storeGoAll").onclick=()=>{storeAccessFilter="ALL";renderStoreManagementView()};
  document.querySelector("#storeOverviewRefresh").onclick=()=>{invalidateApiCache(["storesAdmin","storeAnalyticsSummary"]);renderStoreOverview()};
  document.querySelectorAll("[data-store-filter]").forEach(el=>el.onclick=()=>{storeAccessFilter=el.dataset.storeFilter;renderStoreManagementView()});
}


function storeCsvEscape(v){
  const s=String(v??"");
  return /[",\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s;
}
function downloadStoreCsv(rows){
  const head=["store_id","status","store_name","contact_name","phone","province","contact_detail","created_at","approved_at","last_active","sessions_30d","views_30d"];
  const body=rows.map(r=>{
    const a=storeAnalyticsMap[r.store_id]||{};
    return [r.store_id,r.__status,r.store_name,r.contact_name,r.phone,r.province,r.contact_detail,r.created_at,r.approved_at,a.last_active,a.sessions||0,a.views||0]
      .map(storeCsvEscape).join(",");
  });
  const blob=new Blob(["\ufeff"+[head.join(","),...body].join("\n")],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob), a=document.createElement("a");
  a.href=url;a.download=`leeplus-stores-${new Date().toISOString().slice(0,10)}.csv`;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function openStoreDetail(storeId){
  const r=storeAccessRows.find(x=>String(x.store_id)===String(storeId));
  if(!r)return;
  const a=storeAnalyticsMap[r.store_id]||{};
  document.querySelector("#storeDetailOverlay")?.remove();
  const overlay=document.createElement("div");
  overlay.id="storeDetailOverlay";
  overlay.className="store-detail-overlay";
  overlay.innerHTML=`<div class="store-detail-drawer">
    <div class="store-detail-head">
      <div><h2>${esc(r.store_name||"ไม่ระบุชื่อร้าน")}</h2><div class="muted" style="margin-top:5px">${esc(r.__status||storeStatus(r.status))}${r.duplicate_name?` · ⚠️ ชื่อร้านซ้ำ`:""}</div></div>
      <button class="secondary" id="storeDetailClose">ปิด</button>
    </div>
    <div class="store-detail-grid">
      <div class="store-detail-box"><span>ผู้ติดต่อ</span><b>${esc(r.contact_name||"—")}</b></div>
      <div class="store-detail-box"><span>เบอร์โทร</span><b>${esc(r.phone||"—")}</b></div>
      <div class="store-detail-box"><span>จังหวัด</span><b>${esc(r.province||"—")}</b></div>
      <div class="store-detail-box"><span>LINE / Facebook / ช่องทางติดต่อ</span><b>${esc(r.contact_detail||"—")}</b></div>
      <div class="store-detail-box"><span>สมัคร</span><b>${esc(storeDate(r.created_at))}</b></div>
      <div class="store-detail-box"><span>อนุมัติ</span><b>${esc(r.approved_at?storeDate(r.approved_at):"—")}</b></div>
    </div>
    <div class="store-detail-usage">
      <div class="store-detail-box"><span>Sessions / 30 วัน</span><b>${Number(a.sessions||0)}</b></div>
      <div class="store-detail-box"><span>Views / 30 วัน</span><b>${Number(a.views||0)}</b></div>
      <div class="store-detail-box"><span>ล่าสุด</span><b style="font-size:12px">${esc(a.last_active?storeDate(a.last_active):"ยังไม่มีข้อมูล")}</b></div>
    </div>
    <div class="store-detail-box"><span>หมวดที่ดู</span><b>${esc(Array.isArray(a.top_tabs)?a.top_tabs.map(x=>`${x.tab} (${x.count})`).join(" · "):(a.top_tabs||"ยังไม่มีข้อมูล"))}</b></div>
    <div class="store-detail-actions">
      <button class="secondary" id="storeCopyPhone">คัดลอกเบอร์</button>
      ${r.__status==="PENDING"?`<button class="primary" data-detail-status="APPROVED">อนุมัติ</button><button class="danger" data-detail-status="REJECTED">ปฏิเสธ</button>`:""}
      ${r.__status==="APPROVED"?`<button class="danger" data-detail-status="REVOKED">ระงับสิทธิ์</button>`:""}
    </div>
  </div>`;
  document.body.appendChild(overlay);
  document.querySelector("#storeDetailClose").onclick=()=>overlay.remove();
  overlay.addEventListener("click",e=>{if(e.target===overlay)overlay.remove()});
  document.querySelector("#storeCopyPhone").onclick=async()=>{try{await navigator.clipboard.writeText(String(r.phone||""));showToast?.("คัดลอกเบอร์แล้ว")}catch{}};
  overlay.querySelectorAll("[data-detail-status]").forEach(btn=>btn.onclick=async()=>{
    const st=btn.dataset.detailStatus;
    await setStoreStatus(r.store_id,st);
    overlay.remove();
    await renderStoreManagementView();
  });
}

async function renderStoreManagementView(){
  title.textContent="จัดการร้านค้า / คำขอสิทธิ์";
  subtitle.textContent="ตรวจสอบ อนุมัติ ปฏิเสธ และระงับสิทธิ์ร้านค้า";
  content.innerHTML='<div class="panel"><div class="empty">กำลังโหลดข้อมูลร้านค้า...</div></div>';
  try{await loadStoreAccessRows()}
  catch(e){content.innerHTML=`<div class="panel"><div class="api-needed"><b>ยังอ่าน Store Access ไม่ได้</b><div>${esc(e.message)}</div></div></div>`;return}
  const shown=storeAccessFilter==="ALL"?storeAccessRows:storeAccessRows.filter(r=>r.__status===storeAccessFilter);
  content.innerHTML=`
    <div class="store-summary">
      <div class="panel"><span class="muted">รอตรวจสอบ</span><strong>${storeCount("PENDING")}</strong></div>
      <div class="panel"><span class="muted">อนุมัติแล้ว</span><strong>${storeCount("APPROVED")}</strong></div>
      <div class="panel"><span class="muted">ปฏิเสธ</span><strong>${storeCount("REJECTED")}</strong></div>
      <div class="panel"><span class="muted">ระงับสิทธิ์</span><strong>${storeCount("REVOKED")}</strong></div>
    </div>
    <div class="store-toolbar">
      <div class="store-filters"><button class="secondary" id="storeBackOverview">← ภาพรวม</button>${["PENDING","APPROVED","REJECTED","REVOKED","ALL"].map(x=>`<button class="${storeAccessFilter===x?"primary":"secondary"} store-filter" data-filter="${x}">${x==="ALL"?"ทั้งหมด":x}</button>`).join("")}</div>
      <button class="secondary" id="storeRefresh">รีเฟรช</button>
    </div>
    <div class="store-manage-tools">
      <input id="storeSearch" type="search" placeholder="ค้นหา ชื่อร้าน / เบอร์ / ผู้ติดต่อ / จังหวัด">
      <select id="storeProvinceFilter"><option value="">ทุกจังหวัด</option></select>
      <select id="storeActivityFilter">
        <option value="">ทุกการใช้งาน</option>
        <option value="ACTIVE30">Active 30 วัน</option>
        <option value="INACTIVE30">ไม่เคลื่อนไหว 30 วัน</option>
      </select>
      <select id="storeSort">
        <option value="NEWEST">สมัครล่าสุด</option>
        <option value="ACTIVE">ใช้งานล่าสุด</option>
        <option value="VIEWS">Views สูงสุด</option>
        <option value="NAME">ชื่อร้าน A-Z</option>
      </select>
      <button class="secondary" id="storeExportCsv">Export CSV</button>
    </div>
    <div class="panel"><div class="store-list">${shown.length?shown.map(storeRowHtml).join(""):'<div class="store-empty">ยังไม่มีรายการในสถานะนี้</div>'}</div></div>`;
  document.querySelector("#storeBackOverview").onclick=()=>renderStoreOverview();
  document.querySelectorAll(".store-filter").forEach(b=>b.onclick=()=>{storeAccessFilter=b.dataset.filter;renderStoreManagementView()});
  document.querySelector("#storeRefresh").onclick=()=>{invalidateApiCache(["storesAdmin","storeAnalyticsSummary"]);renderStoreManagementView()};
  const provinces=[...new Set(storeAccessRows.map(r=>String(r.province||"").trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"th"));
  const pf=document.querySelector("#storeProvinceFilter");
  if(pf){const current=pf.value;pf.innerHTML='<option value="">ทุกจังหวัด</option>'+provinces.map(p=>`<option value="${esc(p)}">${esc(p)}</option>`).join("");pf.value=current}
  const rerender=()=>renderStoreManagementView();
  document.querySelector("#storeSearch")?.addEventListener("input",()=>{clearTimeout(window.__storeSearchTimer);window.__storeSearchTimer=setTimeout(rerender,180)});
  document.querySelector("#storeProvinceFilter")?.addEventListener("change",rerender);
  document.querySelector("#storeActivityFilter")?.addEventListener("change",rerender);
  document.querySelector("#storeSort")?.addEventListener("change",rerender);
  document.querySelector("#storeExportCsv")?.addEventListener("click",()=>downloadStoreCsv(rows));
  document.querySelectorAll("[data-store-id]").forEach(card=>card.addEventListener("click",e=>{
    if(e.target.closest("button"))return;
    openStoreDetail(card.dataset.storeId);
  }));
  bindStoreActions();
}

function ensureStoreAccessNav(){
  const nav=document.querySelector("aside nav");
  if(!nav||nav.querySelector('[data-view="stores"]'))return;
  const btn=document.createElement("button");
  btn.className="nav";btn.dataset.view="stores";btn.textContent="ร้านค้า / คำขอสิทธิ์";
  const analyticsBtn=nav.querySelector('[data-view="analytics"]');
  const settingsBtn=nav.querySelector('[data-view="settings"]');
  if(analyticsBtn)nav.insertBefore(btn,analyticsBtn);
  else if(settingsBtn)nav.insertBefore(btn,settingsBtn);
  else nav.appendChild(btn);
  btn.onclick=()=>render("stores");
}

function val(v){return v==null?"":String(v)}
function esc(v){return val(v).replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[s]))}
function activeText(v){return String(v||"").toUpperCase()==="ACTIVE"}

function safeFileName(name){
  const p=name.split(".");
  const ext=(p.length>1?p.pop():"").toLowerCase().replace(/[^a-z0-9]/g,"");
  const base=p.join(".").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,45)||"file";
  return `${base}-${Date.now()}${ext?"."+ext:""}`;
}
function fileToBase64(file){
  return new Promise((resolve,reject)=>{
    const r=new FileReader();
    r.onload=()=>resolve(String(r.result).split(",")[1]||"");
    r.onerror=reject;
    r.readAsDataURL(file);
  });
}
async function uploadFile(file,kind){
  if(!file) throw new Error("กรุณาเลือกไฟล์");
  const max=kind==="pdf"?20*1024*1024:8*1024*1024;
  if(file.size>max) throw new Error(kind==="pdf"?"PDF ต้องไม่เกิน 20 MB":"รูปต้องไม่เกิน 8 MB");
  const filename=safeFileName(file.name);
  const base64=await fileToBase64(file);
  const r=await fetch(SHEET_API,{
    method:"POST",
    headers:{"Content-Type":"text/plain;charset=utf-8"},
    body:JSON.stringify({action:"uploadFile",kind,filename,mimeType:file.type||"",base64})
  });
  if(!r.ok) throw new Error(`HTTP ${r.status}`);
  const j=await r.json();
  if(!j.success) throw new Error(j.message||"Upload failed");
  invalidateApiCache(["media"]);
  return j;
}

async function saveCategory(payload){
  return await apiGet({
    action:"saveCategory",
    row:payload.__row||"",
    titleTH:payload.titleTH||"",
    titleEN:payload.titleEN||"",
    categoryType:payload.categoryType||"PRICE",
    sheetTab:payload.sheetTab||"",
    status:payload.status||"ACTIVE",
    dealerEnabled:payload.dealerEnabled||"TRUE",
    sort:payload.sort||"",
    image:payload.image||"",
    pdf_url:payload.pdf_url||"",
    dealer_pdf_url:payload.dealer_pdf_url||"",
    price_url:payload.price_url||"",
    autoCreate:payload.autoCreate||"0"
  });
}
async function deleteCategoryRow(row){
  return await apiGet({action:"deleteCategory",row:String(row)});
}
async function saveCategoryOrder(rows){
  return await apiGet({action:"saveCategoryOrder",rows:JSON.stringify(rows)});
}


async function loadSheetTabs(force=false){
  if(sheetLoadState==="loading"&&!force)return;
  if(sheetLoadState==="ok"&&!force)return;
  sheetLoadState="loading";
  try{
    const j=await apiGet({action:"tabs",__force:force});
    const raw=Array.isArray(j)?j:(j.tabs||j.data||j.sheets||[]);
    if(!Array.isArray(raw)) throw new Error("รูปแบบข้อมูล tabs ไม่ถูกต้อง");
    sheetTabs=raw.map(x=>typeof x==="string"?x:(x.name||x.title||x.sheetTab||"")).map(x=>String(x).trim()).filter(Boolean);
    sheetLoadState="ok";
  }catch(e){
    console.warn("Tabs API not ready:",e);
    sheetTabs=[];sheetLoadState="unsupported";
  }
}

function liveCats(){return categoryApiData.length?categoryApiData:cats()}
function catTab(c){return String(c.sheetTab||sheetFromUrl(c.price_url)||"").trim()}
function sheetStatus(){
  const currentCats=liveCats();
  const mapped=new Set(currentCats.map(catTab).filter(Boolean));
  const tabs=new Set(sheetTabs);
  return {
    linked:sheetTabs.filter(t=>mapped.has(t)),
    unmapped:sheetTabs.filter(t=>!mapped.has(t)),
    missing:[...mapped].filter(t=>!tabs.has(t)),
    tabs:sheetTabs
  };
}
function badge(txt,type=""){return `<span class="status ${type}">${txt}</span>`}
function sheetRows(){
  if(sheetLoadState==="loading") return '<div class="empty">กำลังอ่าน Google Sheet...</div>';
  if(sheetLoadState==="unsupported") return `<div class="api-needed"><b>รอเพิ่ม Tabs API ที่ Google Apps Script</b><div>Backoffice พร้อมแล้ว แต่ Apps Script ปัจจุบันยังไม่มี <code>action=tabs</code></div></div>`;
  const s=sheetStatus();
  if(!sheetTabs.length) return '<div class="empty">ไม่พบ Sheet Tab</div>';
  return sheetTabs.map(t=>{
    const c=liveCats().find(x=>catTab(x)===t);
    return `<div class="sheet-row"><div class="grow"><b>${t}</b><div class="muted">${c?`เชื่อมกับ ${c.titleTH||c.titleEN}`:"ยังไม่มีหมวดเชื่อม"}</div></div>${c?badge("เชื่อมแล้ว","ok"):badge("รอเชื่อม","wait")}</div>`
  }).join("");
}

const content=document.querySelector('#content'), title=document.querySelector('#title'), subtitle=document.querySelector('#subtitle');let db={categories:[]};
async function load(){await Promise.all([loadCategoryApi(),(async()=>{try{const r=await fetch('../categories.json',{cache:'default'});db=await r.json()}catch(e){console.error(e)}})()]);sheetLoadState="idle";render('dashboard')}
function cats(){return db.categories||[]}

const DASHBOARD_CACHE_KEY="leeplus_bo_dashboard_v1";
let dashboardRunId=0;

function readDashboardCache(){
  try{
    const raw=localStorage.getItem(DASHBOARD_CACHE_KEY);
    if(!raw)return null;
    const obj=JSON.parse(raw);
    return obj&&obj.data?obj:null;
  }catch(_){return null}
}
function writeDashboardCache(data){
  try{localStorage.setItem(DASHBOARD_CACHE_KEY,JSON.stringify({savedAt:Date.now(),data:data}))}catch(_){}
}
function formatDashboardDate(value){
  const s=String(value||"").trim();
  if(!s||s==="-")return "-";
  const d=new Date(s);
  if(!Number.isNaN(d.getTime())){
    return new Intl.DateTimeFormat("th-TH",{day:"2-digit",month:"2-digit",year:"numeric"}).format(d);
  }
  return s;
}
function dashboardCacheAgeText(savedAt){
  if(!savedAt)return "ยังไม่เคยคำนวณ";
  const mins=Math.max(0,Math.floor((Date.now()-savedAt)/60000));
  if(mins<1)return "อัปเดตเมื่อสักครู่";
  if(mins<60)return `อัปเดตเมื่อ ${mins} นาทีที่แล้ว`;
  const hrs=Math.floor(mins/60);
  if(hrs<24)return `อัปเดตเมื่อ ${hrs} ชั่วโมงที่แล้ว`;
  return `อัปเดตเมื่อ ${Math.floor(hrs/24)} วันที่แล้ว`;
}
function buildLightDashboard(){
  const cats=liveCats();
  const active=cats.filter(c=>String(c.status||"ACTIVE").toUpperCase()==="ACTIVE");
  return {
    total:cats.length,active:active.length,items:null,newCount:null,tagCount:null,
    emptySheets:null,
    noImage:active.filter(c=>!String(c.image||"").trim()).length,
    noPdf:active.filter(c=>!String(c.pdf_url||"").trim()).length,
    dealerIssues:active.filter(c=>String(c.dealerEnabled??"TRUE").toUpperCase()!=="FALSE"&&!String(c.dealer_pdf_url||"").trim()).length,
    lastUpdated:"-",apiOk:true,isLight:true,
    categories:active.map(c=>({
      title:c.titleTH||c.titleEN||catTab(c)||"หมวด",tab:catTab(c),
      type:String(c.categoryType||"PRICE").toUpperCase(),count:null,updated:"-",
      image:!!String(c.image||"").trim(),pdf:!!String(c.pdf_url||"").trim(),
      dealer:String(c.dealerEnabled??"TRUE").toUpperCase()!=="FALSE",
      dealerPdf:!!String(c.dealer_pdf_url||"").trim(),empty:false,error:false
    }))
  };
}
async function loadDashboardLive(runId){
  const cats=liveCats();
  const active=cats.filter(c=>String(c.status||"ACTIVE").toUpperCase()==="ACTIVE");
  const result={total:cats.length,active:active.length,items:0,newCount:0,tagCount:0,emptySheets:0,noImage:0,noPdf:0,dealerIssues:0,lastUpdated:"-",categories:[],apiOk:true,isLight:false};
  const dates=[];
  for(let i=0;i<active.length;i+=3){
    if(runId!==dashboardRunId)throw new Error("__DASHBOARD_CANCELLED__");
    const batch=active.slice(i,i+3);
    const items=await Promise.all(batch.map(async c=>{
      const tab=catTab(c),type=String(c.categoryType||"PRICE").toUpperCase();
      const item={title:c.titleTH||c.titleEN||tab||"หมวด",tab,type,count:0,updated:"-",image:!!String(c.image||"").trim(),pdf:!!String(c.pdf_url||"").trim(),dealer:String(c.dealerEnabled??"TRUE").toUpperCase()!=="FALSE",dealerPdf:!!String(c.dealer_pdf_url||"").trim(),empty:false,error:false};
      if(!item.image)result.noImage++;
      if(!item.pdf)result.noPdf++;
      if(item.dealer&&!item.dealerPdf)result.dealerIssues++;
      if(!tab){item.empty=true;result.emptySheets++;return item}
      try{
        const j=await apiGet({action:"prices",tab:tab});
        const rows=(Array.isArray(j.data)?j.data:[]).filter(r=>Object.values(r||{}).some(v=>String(v??"").trim()!==""));
        item.count=rows.length;item.empty=!rows.length;result.items+=rows.length;if(item.empty)result.emptySheets++;
        rows.forEach(r=>{
          const text=String(r.model||r.models||"");
          if(/\bNEW\b/i.test(text))result.newCount++;
          if(/\([^()]+\)\s*$/.test(text))result.tagCount++;
          const u=String(r.updated||"").trim();if(u)dates.push(u);
        });
        const upd=rows.find(r=>String(r.updated||"").trim())?.updated;if(upd)item.updated=String(upd);
      }catch(_){item.error=true;result.apiOk=false}
      return item;
    }));
    result.categories.push(...items);
    await new Promise(r=>setTimeout(r,0));
  }
  if(runId!==dashboardRunId)throw new Error("__DASHBOARD_CANCELLED__");
  if(dates.length)result.lastUpdated=dates.sort().slice(-1)[0];
  result.categories.sort((a,b)=>String(a.title).localeCompare(String(b.title),"th"));
  writeDashboardCache(result);
  return result;
}


function dashboardStoreMs(v){
  const d=new Date(v||"");
  return Number.isNaN(d.getTime())?0:d.getTime();
}
function dashboardStoreSnapshotHtml(s){
  const latest=s.latestStore;
  const latestUsage=s.latestUsage;
  return `<div class="panel dashboard-store-wrap">
    <div class="dashboard-store-head">
      <div><h2>ร้านค้า / Store Access</h2><div class="muted" style="font-size:10px;margin-top:3px">สถานะล่าสุดของร้านค้าและการใช้งาน Retail</div></div>
      <button class="secondary" id="dashboardOpenStores">จัดการร้านค้า</button>
    </div>
    <div class="dashboard-store-grid">
      <div class="dashboard-store-stat"><span>รอตรวจสอบ</span><strong>${s.pending}</strong><small>${s.pending?`มี ${s.pending} ร้านที่ต้องดำเนินการ`:"ไม่มีคำขอค้าง"}</small></div>
      <div class="dashboard-store-stat"><span>อนุมัติแล้ว</span><strong>${s.approved}</strong><small>ร้านที่เปิดดูราคา Retail ได้</small></div>
      <div class="dashboard-store-stat"><span>Active 30 วัน</span><strong>${s.active30}</strong><small>ร้านที่มีการใช้งาน Retail ใน 30 วัน</small></div>
      <div class="dashboard-store-stat"><span>Usage 30 วัน</span><strong>${s.views}</strong><small>${s.sessions} sessions · views จากร้านที่ระบุตัวตนได้</small></div>
    </div>
    <div class="dashboard-store-latest">
      <div class="dashboard-store-box">
        <div class="label">ร้านล่าสุด</div>
        ${latest?`<b>${esc(latest.store_name||"ไม่ระบุชื่อร้าน")}</b><small>${esc(latest.province||"ไม่ระบุจังหวัด")} · ${esc(storeStatus(latest.status))}<br>สมัคร ${esc(storeDate(latest.created_at))}</small>`:'<div class="dashboard-store-empty">ยังไม่มีข้อมูลร้านค้า</div>'}
      </div>
      <div class="dashboard-store-box">
        <div class="label">Usage ล่าสุด</div>
        ${latestUsage?`<b>${esc(latestUsage.store_name||"ไม่ระบุชื่อร้าน")}</b><small>ล่าสุด ${esc(storeDate(latestUsage.last_active))}<br>${Number(latestUsage.sessions||0)} sessions · ${Number(latestUsage.views||0)} views / 30 วัน</small>`:'<div class="dashboard-store-empty">ยังไม่มี Store Analytics</div>'}
      </div>
    </div>
  </div>`;
}
async function loadDashboardStoreSnapshot(force=false){
  const host=document.querySelector("#dashboardStoreSnapshot");
  if(!host)return;
  try{
    const [storesJ,analyticsJ]=await Promise.all([
      apiGet({action:"storesAdmin",__force:force}),
      apiGet({action:"storeAnalyticsSummary",days:"30",__force:force}).catch(()=>({data:[]}))
    ]);
    const stores=(Array.isArray(storesJ?.data)?storesJ.data:[]).map(r=>({...r,__status:storeStatus(r.status)}));
    const analytics=Array.isArray(analyticsJ?.data)?analyticsJ.data:[];
    const storeById={}; stores.forEach(r=>{if(r.store_id)storeById[r.store_id]=r});
    const approved=stores.filter(r=>r.__status==="APPROVED").length;
    const pending=stores.filter(r=>r.__status==="PENDING").length;
    const activeRows=analytics.filter(a=>dashboardStoreMs(a.last_active)>0);
    const active30=new Set(activeRows.map(a=>a.store_id).filter(Boolean)).size;
    const views=analytics.reduce((n,a)=>n+Number(a.views||0),0);
    const sessions=analytics.reduce((n,a)=>n+Number(a.sessions||0),0);
    const latestStore=[...stores].sort((a,b)=>dashboardStoreMs(b.created_at)-dashboardStoreMs(a.created_at))[0]||null;
    const latestA=[...activeRows].sort((a,b)=>dashboardStoreMs(b.last_active)-dashboardStoreMs(a.last_active))[0]||null;
    const latestUsage=latestA?{...latestA,store_name:storeById[latestA.store_id]?.store_name||latestA.store_id}:null;
    host.innerHTML=dashboardStoreSnapshotHtml({pending,approved,active30,views,sessions,latestStore,latestUsage});
    document.querySelector("#dashboardOpenStores")?.addEventListener("click",()=>render("stores"));
  }catch(err){
    console.warn("Dashboard Store Snapshot failed:",err);
    host.innerHTML=`<div class="panel dashboard-store-wrap"><div class="dashboard-store-head"><div><h2>ร้านค้า / Store Access</h2><div class="muted" style="font-size:10px;margin-top:3px">โหลดข้อมูลร้านค้าไม่สำเร็จ</div></div><button class="secondary" id="dashboardOpenStores">จัดการร้านค้า</button></div></div>`;
    document.querySelector("#dashboardOpenStores")?.addEventListener("click",()=>render("stores"));
  }
}

function dashboardBadge(text,type=""){return `<span class="smart-badge ${type}">${text}</span>`}
function dashboardValue(v){return v===null||v===undefined?"—":v}
function renderDashboardData(d,meta={}){
  const issueCount=(Number(d.emptySheets)||0)+(Number(d.noImage)||0)+(Number(d.dealerIssues)||0);
  content.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;flex-wrap:wrap">
      <div class="muted" style="font-size:11px">${meta.cacheText||""}${d.isLight?" · แสดงข้อมูลพื้นฐานก่อนเพื่อให้ Backoffice เปิดเร็ว":""}</div>
      <button class="primary" id="refreshDashboardBtn">รีเฟรชข้อมูล Dashboard</button>
    </div>
    <div id="dashboardStoreSnapshot"><div class="panel dashboard-store-wrap"><div class="dashboard-store-head"><div><h2>ร้านค้า / Store Access</h2><div class="muted" style="font-size:10px;margin-top:3px">กำลังโหลดสถานะร้านค้า...</div></div><button class="secondary" data-go="stores">จัดการร้านค้า</button></div></div></div>
    <div class="cards">
      <div class="card"><span class="muted">หมวดเปิดใช้งาน</span><strong>${dashboardValue(d.active)}</strong><small>จากทั้งหมด ${dashboardValue(d.total)} หมวด</small></div>
      <div class="card"><span class="muted">รายการข้อมูลรวม</span><strong>${dashboardValue(d.items)}</strong><small>${d.isLight?"กดรีเฟรชเพื่อคำนวณ":"ข้อมูลจากทุก Sheet"}</small></div>
      <div class="card"><span class="muted">NEW / Tag</span><strong>${dashboardValue(d.newCount)} / ${dashboardValue(d.tagCount)}</strong><small>รายการใหม่ / ข้อความเน้นในวงเล็บ</small></div>
      <div class="card"><span class="muted">ต้องตรวจสอบ</span><strong>${d.isLight?"—":issueCount}</strong><small>Sheet ว่าง / รูป / Dealer</small></div>
    </div>
    <div class="dashboard-health-grid">
      <div class="panel">
        <h2>สถานะหมวดสินค้า</h2>
        <div class="smart-list">
          ${(d.categories||[]).map(c=>`<div class="smart-item">
            <div class="smart-item-main"><b>${esc(c.title)}</b><small>${esc(c.tab||"ยังไม่เชื่อม Sheet")} · ${c.type==="COMPATIBILITY"?"Compatibility":c.type==="VISUAL_CATALOG"?"Visual Catalog":"Price List"} · อัปเดต ${esc(formatDashboardDate(c.updated))}</small></div>
            <div class="smart-badges">
              ${c.count===null?dashboardBadge("ยังไม่คำนวณ"):dashboardBadge(c.count+" รายการ",c.empty?"warn":"ok")}
              ${dashboardBadge(c.image?"รูป ✓":"ไม่มีรูป",c.image?"ok":"warn")}
              ${dashboardBadge(c.pdf?"PDF ✓":"ไม่มี PDF",c.pdf?"ok":"warn")}
              ${c.dealer?dashboardBadge(c.dealerPdf?"Dealer ✓":"Dealer PDF ?",c.dealerPdf?"ok":"warn"):dashboardBadge("Dealer ปิด")}
              ${c.error?dashboardBadge("API Error","bad"):""}
            </div>
          </div>`).join("")}
        </div>
      </div>
      <div>
        <div class="panel" style="margin-bottom:14px">
          <h2>System Health</h2>
          <div class="health-row"><span><i class="health-dot ${d.apiOk?"ok":"bad"}"></i>Google Sheet API</span><b>${d.apiOk?"พร้อมใช้งาน":"มีข้อผิดพลาด"}</b></div>
          <div class="health-row"><span><i class="health-dot ${Number(d.emptySheets)?"warn":"ok"}"></i>Sheet ว่าง</span><b>${dashboardValue(d.emptySheets)}</b></div>
          <div class="health-row"><span><i class="health-dot ${Number(d.noImage)?"warn":"ok"}"></i>หมวดไม่มีรูป</span><b>${dashboardValue(d.noImage)}</b></div>
          <div class="health-row"><span><i class="health-dot ${Number(d.noPdf)?"warn":"ok"}"></i>หมวดไม่มี PDF</span><b>${dashboardValue(d.noPdf)}</b></div>
          <div class="health-row"><span><i class="health-dot ${Number(d.dealerIssues)?"warn":"ok"}"></i>Dealer ยังไม่ครบ</span><b>${dashboardValue(d.dealerIssues)}</b></div>
          <div class="health-row"><span><i class="health-dot ok"></i>อัปเดตข้อมูลล่าสุด</span><b>${esc(formatDashboardDate(d.lastUpdated))}</b></div>
        </div>
        <div class="panel">
          <h2>เข้าถึงงานเร็ว</h2>
          <div class="dashboard-actions">
            <button class="primary" data-go="categories">จัดการหมวด</button>
            <button class="secondary" data-go="media">รูปและสื่อ</button>
            <button class="secondary" data-go="pdf">ไฟล์ PDF</button>
            <button class="secondary" data-go="settings">ตั้งค่าเว็บไซต์</button>
          </div>
        </div>
      </div>
    </div>`;
  document.querySelector("#refreshDashboardBtn")?.addEventListener("click",refreshDashboardHeavy);
  document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>render(b.dataset.go));
  loadDashboardStoreSnapshot();
}
function renderLiveDashboard(){
  title.textContent='ภาพรวม';subtitle.textContent='สถานะระบบและข้อมูลล่าสุดจาก Google Sheet';
  const cached=readDashboardCache();
  if(cached?.data)renderDashboardData(cached.data,{cacheText:dashboardCacheAgeText(cached.savedAt)});
  else renderDashboardData(buildLightDashboard(),{cacheText:"ยังไม่มี Dashboard cache"});
}
async function refreshDashboardHeavy(){
  const runId=++dashboardRunId;
  const btn=document.querySelector("#refreshDashboardBtn");if(btn){btn.disabled=true;btn.textContent="กำลังคำนวณ..."}
  try{
    const d=await loadDashboardLive(runId);
    const active=[...document.querySelectorAll(".nav")].some(b=>b.dataset.view==="dashboard"&&b.classList.contains("active"));
    if(active)renderDashboardData(d,{cacheText:"อัปเดตเมื่อสักครู่"});
  }catch(err){
    if(String(err?.message||err)!=="__DASHBOARD_CANCELLED__")console.warn(err);
  }finally{if(btn){btn.disabled=false;btn.textContent="รีเฟรชข้อมูล Dashboard"}}
}


function ensureAnalyticsNav(){
  const nav=document.querySelector("aside nav");
  if(!nav||nav.querySelector('[data-view="analytics"]'))return;
  const btn=document.createElement("button");
  btn.className="nav";
  btn.dataset.view="analytics";
  btn.textContent="Analytics";
  const settingsBtn=nav.querySelector('[data-view="settings"]');
  if(settingsBtn)nav.insertBefore(btn,settingsBtn);
  else nav.appendChild(btn);
  btn.onclick=()=>render("analytics");
}

function formatAnalyticsNumber(v){
  const n=Number(v||0);
  return Number.isFinite(n)?new Intl.NumberFormat("th-TH").format(n):"0";
}

function formatAnalyticsSeconds(v){
  const s=Math.max(0,Number(v||0));
  if(s<60)return `${Math.round(s)} วิ`;
  const m=Math.floor(s/60),sec=Math.round(s%60);
  return `${m} นาที ${sec} วิ`;
}

function analyticsDateLabel(s){
  const d=new Date(String(s||"")+"T00:00:00");
  if(Number.isNaN(d.getTime()))return String(s||"");
  return new Intl.DateTimeFormat("th-TH",{day:"2-digit",month:"2-digit"}).format(d);
}

function analyticsListHtml(items,emptyText){
  if(!Array.isArray(items)||!items.length)return `<div class="analytics-empty">${emptyText}</div>`;
  return `<div class="analytics-list">${items.map(x=>`
    <div class="analytics-row">
      <b>${esc(x.name||"-")}</b>
      <span>${formatAnalyticsNumber(x.count)}</span>
    </div>`).join("")}</div>`;
}

function analyticsDailyChartHtml(items){
  if(!Array.isArray(items)||!items.length)return '<div class="analytics-empty">ยังไม่มีข้อมูลรายวัน</div>';
  // ตัดวันว่างก่อน Analytics เริ่มมีข้อมูลจริงออก เพื่อไม่ให้กราฟ 30/90 วันมีเส้น 0 ยาวเกินจำเป็น
  const firstActive=items.findIndex(x=>Number(x.views||0)>0 || Number(x.visitors||0)>0);
  if(firstActive<0)return '<div class="analytics-empty">ยังไม่มี Views ในช่วงเวลานี้</div>';
  items=items.slice(firstActive);
  const values=items.map(x=>Math.max(0,Number(x.views||0)));
  const max=Math.max(1,...values);
  const W=760,H=230,padL=42,padR=18,padT=18,padB=38;
  const plotW=W-padL-padR,plotH=H-padT-padB;
  const x=i=>items.length<=1?padL+plotW/2:padL+(i/(items.length-1))*plotW;
  const y=v=>padT+plotH-(Math.max(0,v)/max)*plotH;
  const points=values.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area=`${padL},${padT+plotH} ${points} ${x(items.length-1).toFixed(1)},${padT+plotH}`;
  const ticks=4;
  const grid=Array.from({length:ticks+1},(_,i)=>{
    const val=Math.round(max*(ticks-i)/ticks);
    const yy=padT+(plotH*i/ticks);
    return `<line x1="${padL}" y1="${yy}" x2="${W-padR}" y2="${yy}" class="analytics-chart-grid"/>
      <text x="${padL-8}" y="${yy+4}" class="analytics-chart-y">${formatAnalyticsNumber(val)}</text>`;
  }).join("");
  const step=Math.max(1,Math.ceil(items.length/6));
  const labels=items.map((it,i)=>{
    if(i!==0 && i!==items.length-1 && i%step!==0)return "";
    return `<text x="${x(i)}" y="${H-10}" class="analytics-chart-x">${esc(analyticsDateLabel(it.date))}</text>`;
  }).join("");
  const dots=items.map((it,i)=>{
    const cx=x(i),cy=y(values[i]);
    const title=`${analyticsDateLabel(it.date)} · ${formatAnalyticsNumber(values[i])} Views · ${formatAnalyticsNumber(it.visitors||0)} Users`;
    return `<circle cx="${cx}" cy="${cy}" r="4.5" class="analytics-chart-dot"><title>${esc(title)}</title></circle>`;
  }).join("");
  const latest=values.length?values[values.length-1]:0;
  const best=Math.max(...values);
  const avg=values.length?values.reduce((a,b)=>a+b,0)/values.length:0;
  return `
    <div class="analytics-chart-summary">
      <span><b>${formatAnalyticsNumber(latest)}</b><small>ล่าสุด</small></span>
      <span><b>${formatAnalyticsNumber(best)}</b><small>สูงสุด/วัน</small></span>
      <span><b>${formatAnalyticsNumber(avg.toFixed(1))}</b><small>เฉลี่ย/วัน</small></span>
    </div>
    <div class="analytics-chart-scroll">
      <svg class="analytics-line-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="กราฟ Views รายวัน">
        ${grid}
        <polygon points="${area}" class="analytics-chart-area"></polygon>
        <polyline points="${points}" class="analytics-chart-line"></polyline>
        ${dots}
        ${labels}
      </svg>
    </div>`;
}

function analyticsProvinceHtml(items){
  if(!Array.isArray(items)||!items.length)return '<div class="analytics-empty">เริ่มเก็บข้อมูลจังหวัดแล้ว · ข้อมูลเก่าก่อนเปิด Geo จะไม่แสดงจังหวัด</div>';
  const ranked=items.slice().sort((a,b)=>(Number(b.users||0)-Number(a.users||0))||(Number(b.views||0)-Number(a.views||0))).slice(0,12);
  const maxUsers=Math.max(1,...ranked.map(x=>Number(x.users||0)));
  return `<div class="analytics-province-list">
    ${ranked.map((x,i)=>{
      const pct=Math.max(3,Math.round(Number(x.users||0)/maxUsers*100));
      return `<div class="analytics-province-row">
        <div class="analytics-province-rank">${i+1}</div>
        <div class="analytics-province-name"><b>${esc(x.name||"-")}</b><div class="analytics-province-meta">${formatAnalyticsNumber(x.users)} ผู้ใช้ · ${formatAnalyticsNumber(x.views)} Views</div><div class="analytics-province-track"><i style="width:${pct}%"></i></div></div>
      </div>`;
    }).join("")}
  </div>`;
}

async function loadAnalyticsSummary(days=30,force=false){
  const j=await apiGet({action:"analyticsSummary",days:String(days),__force:force});
  if(!j||j.success===false)throw new Error(j?.message||"Analytics API failed");
  return j.data||{};
}

function renderAnalyticsData(d,days){
  const totalViews=Number(d.views||0);
  const retail=Number(d.retailViews||0);
  const dealer=Number(d.dealerViews||0);
  const retailPct=totalViews?Math.round(retail/totalViews*100):0;
  const dealerPct=totalViews?Math.round(dealer/totalViews*100):0;
  const peak=d.peakHour===null||d.peakHour===undefined?"—":`${String(d.peakHour).padStart(2,"0")}:00–${String((Number(d.peakHour)+1)%24).padStart(2,"0")}:00`;

  content.innerHTML=`
    <div class="analytics-toolbar">
      <div class="left">
        <label><b>ช่วงข้อมูล</b> 
          <select id="analyticsDays">
            <option value="7" ${Number(days)===7?"selected":""}>7 วัน</option>
            <option value="30" ${Number(days)===30?"selected":""}>30 วัน</option>
            <option value="90" ${Number(days)===90?"selected":""}>90 วัน</option>
          </select>
        </label>
        <span class="analytics-note">อัปเดตจาก Analytics Sheet โดยตรง</span>
      </div>
      <button class="primary" id="refreshAnalyticsBtn">รีเฟรช</button>
    </div>

    <div class="analytics-grid">
      <div class="analytics-stat"><span>ผู้ใช้วันนี้</span><strong>${formatAnalyticsNumber(d.todayVisitors)}</strong><small>Unique Visitors</small></div>
      <div class="analytics-stat"><span>Views วันนี้</span><strong>${formatAnalyticsNumber(d.todayViews)}</strong><small>Page views</small></div>
      <div class="analytics-stat"><span>Sessions วันนี้</span><strong>${formatAnalyticsNumber(d.todaySessions)}</strong><small>Session 30 นาที</small></div>
      <div class="analytics-stat"><span>ผู้ใช้ ${days} วัน</span><strong>${formatAnalyticsNumber(d.uniqueVisitors)}</strong><small>${formatAnalyticsNumber(d.views)} views ทั้งหมด</small></div>
      <div class="analytics-stat"><span>Retail</span><strong>${formatAnalyticsNumber(retail)}</strong><small>${retailPct}% ของ Views</small></div>
      <div class="analytics-stat"><span>Dealer</span><strong>${formatAnalyticsNumber(dealer)}</strong><small>${dealerPct}% ของ Views</small></div>
      <div class="analytics-stat"><span>เวลาใช้งานเฉลี่ย</span><strong>${formatAnalyticsSeconds(d.avgEngagementSec)}</strong><small>จาก engagement event</small></div>
      <div class="analytics-stat"><span>ช่วงเวลาคนเข้าเยอะสุด</span><strong style="font-size:22px">${esc(peak)}</strong><small>อิงจาก Views</small></div>
    </div>

    <div class="analytics-layout">
      <div>
        <div class="panel" style="margin-bottom:14px">
          <h2>Views รายวัน</h2>
          ${analyticsDailyChartHtml(d.daily)}
        </div>
        <div class="panel" style="margin-bottom:14px">
          <h2>พื้นที่ผู้ใช้งาน</h2>
          <div class="analytics-note" style="margin-bottom:10px">นับผู้ใช้แบบ Unique Visitor · จังหวัดจาก Geo-IP · ไม่เก็บ IP</div>
          ${analyticsProvinceHtml(d.provinces)}
        </div>
        <div class="panel">
          <h2>หมวดที่เปิดดูมากที่สุด</h2>
          ${analyticsListHtml(d.topCategories,"ยังไม่มีข้อมูลหมวด")}
        </div>
      </div>
      <div>
        <div class="panel" style="margin-bottom:14px">
          <h2>Event ที่เกิดมากที่สุด</h2>
          ${analyticsListHtml(d.topEvents,"ยังไม่มี Event")}
        </div>
        <div class="panel">
          <h2>สรุปช่วง ${days} วัน</h2>
          <div class="health-row"><span>Total Events</span><b>${formatAnalyticsNumber(d.totalEvents)}</b></div>
          <div class="health-row"><span>Total Views</span><b>${formatAnalyticsNumber(d.views)}</b></div>
          <div class="health-row"><span>Unique Visitors</span><b>${formatAnalyticsNumber(d.uniqueVisitors)}</b></div>
          <div class="health-row"><span>Sessions</span><b>${formatAnalyticsNumber(d.sessions)}</b></div>
        </div>
      </div>
    </div>`;

  document.querySelector("#analyticsDays")?.addEventListener("change",e=>renderAnalyticsView(Number(e.target.value)||30));
  document.querySelector("#refreshAnalyticsBtn")?.addEventListener("click",()=>renderAnalyticsView(days,true));
}

async function renderAnalyticsView(days=30,force=false){
  title.textContent="Analytics";
  subtitle.textContent="ดูจำนวนผู้ใช้งานและพฤติกรรมการเข้าเว็บ LEEPLUS";
  content.innerHTML='<div class="panel"><div class="empty">กำลังโหลด Analytics...</div></div>';
  try{
    const d=await loadAnalyticsSummary(days,force);
    renderAnalyticsData(d,days);
  }catch(err){
    console.warn("Analytics load failed:",err);
    content.innerHTML=`<div class="panel"><div class="empty">โหลด Analytics ไม่สำเร็จ<br><small>${esc(err?.message||String(err))}</small></div></div>`;
  }
}




// =========================================================
// PRODUCT DATABASE / STOCK MANAGEMENT 1.3
// Control Center: Sheet -> Supabase Sync + Retail/Dealer price + Stock override
// =========================================================
(function ensureProductDbStyles(){
  if(document.getElementById("productDbAdminStyle"))document.getElementById("productDbAdminStyle").remove();
  const st=document.createElement("style");
  st.id="productDbAdminStyle";
  st.textContent=`
    .pdb-syncbar{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:10px;align-items:center;background:#111318;color:#fff;border-radius:14px;padding:12px 14px;margin-bottom:10px}
    .pdb-sync-title{font-size:12px;font-weight:950}.pdb-sync-meta{font-size:9px;color:#b8bec7;margin-top:3px}.pdb-sync-state{display:inline-flex;align-items:center;gap:6px}.pdb-dot{width:7px;height:7px;border-radius:50%;background:#22b573;display:inline-block}
    .pdb-syncbar button{height:38px;white-space:nowrap}.pdb-syncbar .pdb-sync-btn{background:#f3c900!important;color:#111!important;border-color:#f3c900!important;font-weight:950}.pdb-syncbar .pdb-sync-btn:disabled{opacity:.65;cursor:wait}
    .product-db-toolbar{display:grid;grid-template-columns:minmax(260px,1.2fr) minmax(190px,.7fr) minmax(150px,.5fr) auto;gap:8px;margin-bottom:8px;position:sticky;top:0;z-index:4;background:#f6f7f9;padding:6px 0}
    .product-db-toolbar input,.product-db-toolbar select{width:100%;height:38px;border:1px solid #dfe3e8;border-radius:9px;padding:0 11px;background:#fff;font-size:11px}.product-db-toolbar button{height:38px;white-space:nowrap}
    .product-db-summary{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:6px}.product-db-stat{border:1px solid #eceef1;border-radius:9px;padding:7px 10px;background:#fff;display:flex;align-items:center;justify-content:space-between;gap:8px}.product-db-stat span{color:#7c8490;font-size:8px;font-weight:850}.product-db-stat strong{font-size:17px;line-height:1}
    .product-db-note{font-size:8px;color:#7c8490;margin:0 0 7px}.product-db-msg{font-size:9px;font-weight:850;min-height:14px;margin:0 0 5px}.product-db-msg.ok{color:#16814b}.product-db-msg.bad{color:#b42318}
    .product-db-head,.product-db-row{display:grid;grid-template-columns:minmax(250px,1fr) 92px 92px 92px 150px;gap:10px;align-items:center}.product-db-head{padding:0 10px 5px;color:#7c8490;font-size:8px;font-weight:900}.product-db-head div:nth-child(n+2){text-align:right}.product-db-head div:nth-child(4){text-align:center}
    .product-db-list{display:grid;gap:4px}.product-db-row{border:1px solid #e8eaed;border-radius:9px;padding:7px 10px;background:#fff;min-height:46px;transition:.15s ease}.product-db-row:hover{border-color:#d4d8de}.product-db-row.is-out{background:#fff8f8;border-color:#f0c7cb}
    .product-db-main{min-width:0}.product-db-main b{display:block;font-size:11px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.product-db-main small{display:block;color:#8a919b;font-size:8px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .product-db-price{text-align:right;font-size:11px;font-weight:950;white-space:nowrap}.product-db-price.dealer{color:#5c6570}.product-db-status{text-align:center;white-space:nowrap}.product-db-action{text-align:right}
    .stock-pill{display:inline-flex;align-items:center;justify-content:center;padding:4px 7px;border-radius:999px;font-size:8px;font-weight:950;white-space:nowrap}.stock-pill.in{background:#e9f8ef;color:#16814b}.stock-pill.out{background:#ffe8ea;color:#b42336}.stock-pill.hidden{background:#eceef1;color:#59616c}
    .stock-toggle{height:30px;min-width:136px;padding:0 9px;border-radius:8px;font-size:9px;white-space:nowrap}.product-db-row.is-out .stock-toggle{background:#fff;border-color:#e2a7ad;color:#9f2936}
    .product-db-empty{padding:22px;text-align:center;color:#858c96;border:1px dashed #dfe3e8;border-radius:11px;background:#fff}
    @media(max-width:980px){.pdb-syncbar{grid-template-columns:1fr auto}.pdb-syncbar .pdb-refresh-btn{display:none}.product-db-toolbar{grid-template-columns:1fr 1fr}.product-db-head{display:none}.product-db-row{grid-template-columns:minmax(180px,1fr) 80px 80px 88px 130px}.product-db-summary{grid-template-columns:repeat(2,1fr)}}
    @media(max-width:650px){.pdb-syncbar{grid-template-columns:1fr}.pdb-syncbar button{width:100%}.product-db-toolbar{grid-template-columns:1fr;position:static}.product-db-row{grid-template-columns:minmax(0,1fr) auto auto;padding:8px}.product-db-main{grid-column:1/-1}.product-db-price{text-align:left}.product-db-status{text-align:right}.product-db-action{grid-column:1/-1;text-align:right}.stock-toggle{width:100%}}
  `;
  document.head.appendChild(st);
})();

let productDbCategories=[];
let productDbCategory="";
let productDbSearch="";
let productDbStatus="ALL";
let productDbTimer=null;
let productDbSyncInfo={last_successful_sync:"",last_successful_sync_at:""};

async function productDbRequest(path="",options={}){
  const method=String(options.method||"GET").toUpperCase();
  if(method==="POST"){
    let payload={};
    try{payload=options.body?JSON.parse(options.body):{}}catch(_){throw new Error("Invalid ProductDB payload")}
    const isSync=payload.action==="syncNow";
    const body=isSync?{action:"adminProductSync",adminCode:ADMIN_CODE}:{
      action:"adminProductSetStock",adminCode:ADMIN_CODE,
      category_sheet_tab:payload.category_sheet_tab||"",brand:payload.brand||"",model:payload.model||"",
      stock_status:payload.stock_status||"",note:payload.note||""
    };
    const r=await fetch(SHEET_API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body),cache:"no-store"});
    let j=null;try{j=await r.json()}catch(_){throw new Error(`HTTP ${r.status}`)}
    if(!r.ok||j?.success===false)throw new Error(j?.message||j?.error||`HTTP ${r.status}`);return j;
  }
  const incoming=new URLSearchParams(String(path||"").replace(/^\?/,""));
  const mode=incoming.get("mode")||"products";
  const params={action:mode==="categories"?"adminProductCategories":mode==="syncStatus"?"adminProductSyncStatus":"adminProducts",adminCode:ADMIN_CODE};
  if(params.action==="adminProducts"){params.category=incoming.get("category")||"";params.q=incoming.get("q")||"";params.status=incoming.get("status")||"ALL";params.limit=incoming.get("limit")||"200"}
  const q=new URLSearchParams(params);q.set("t",String(Date.now()));
  const r=await fetch(`${SHEET_API}?${q.toString()}`,{cache:"no-store"});let j=null;try{j=await r.json()}catch(_){throw new Error(`HTTP ${r.status}`)}
  if(!r.ok||j?.success===false)throw new Error(j?.message||j?.error||`HTTP ${r.status}`);return j;
}

async function loadProductDbCategories(){const j=await productDbRequest("?mode=categories");productDbCategories=Array.isArray(j.categories)?j.categories:[];if(!productDbCategories.some(x=>x.sheet_tab===productDbCategory))productDbCategory=productDbCategories[0]?.sheet_tab||""}
async function loadProductDbSyncStatus(){try{productDbSyncInfo=await productDbRequest("?mode=syncStatus")}catch(_){productDbSyncInfo={last_successful_sync:"",last_successful_sync_at:""}}return productDbSyncInfo}
function productSyncTimeText(v){if(!v)return "ยังไม่มีข้อมูล";const d=new Date(v);if(Number.isNaN(d.getTime()))return esc(v);return d.toLocaleString("th-TH",{dateStyle:"short",timeStyle:"medium"})}
function productStockLabel(status){if(status==="OUT_OF_STOCK")return '<span class="stock-pill out">สินค้าหมด</span>';if(status==="HIDDEN")return '<span class="stock-pill hidden">ซ่อน</span>';return '<span class="stock-pill in">มีสินค้า</span>'}
function productPrice(v){if(v==null||v==="")return "-";const n=Number(String(v).replace(/,/g,""));return Number.isFinite(n)?n.toLocaleString("th-TH")+" ฿":esc(v)}
async function fetchProductDbRows(){if(!productDbCategory)return {rows:[],summary:{total:0,in_stock:0,out_of_stock:0,hidden:0}};const q=new URLSearchParams({category:productDbCategory,q:productDbSearch,status:productDbStatus,limit:"700"});return await productDbRequest("?"+q.toString())}

async function setProductStock(row,status){const msg=document.querySelector("#productDbMsg");if(msg){msg.className="product-db-msg";msg.textContent="กำลังบันทึก..."}try{await productDbRequest("",{method:"POST",body:JSON.stringify({action:"setStock",category_sheet_tab:row.category_sheet_tab,brand:row.brand||"",model:row.model||"",stock_status:status})});if(msg){msg.className="product-db-msg ok";msg.textContent=status==="OUT_OF_STOCK"?"ตั้งเป็นสินค้าหมดแล้ว":"เปลี่ยนเป็นมีสินค้าแล้ว"}await refreshProductDbRows()}catch(e){if(msg){msg.className="product-db-msg bad";msg.textContent="บันทึกไม่สำเร็จ: "+e.message}}}

function productDbRowsHtml(rows){if(!rows.length)return '<div class="product-db-empty">ไม่พบสินค้าในเงื่อนไขนี้</div>';return `<div class="product-db-head"><div>สินค้า</div><div>ราคาปลีก</div><div>ราคาตัวแทน</div><div>สถานะ</div><div>จัดการ</div></div><div class="product-db-list">${rows.map((r,i)=>`<div class="product-db-row ${r.stock_status==="OUT_OF_STOCK"?"is-out":""}" data-i="${i}"><div class="product-db-main"><b>${esc(r.model||"-")}</b><small>${esc(r.brand||"ไม่ระบุแบรนด์")} · ${esc(r.category_sheet_tab||"")}</small></div><div class="product-db-price">${productPrice(r.retail_price)}</div><div class="product-db-price dealer">${productPrice(r.dealer_price)}</div><div class="product-db-status">${productStockLabel(r.stock_status)}</div><div class="product-db-action"><button class="secondary stock-toggle" data-i="${i}" data-next="${r.stock_status==="OUT_OF_STOCK"?"IN_STOCK":"OUT_OF_STOCK"}">${r.stock_status==="OUT_OF_STOCK"?"เปลี่ยนเป็นมีสินค้า":"ตั้งเป็นสินค้าหมด"}</button></div></div>`).join("")}</div>`}

async function refreshProductDbRows(){const box=document.querySelector("#productDbRows");if(!box)return;box.innerHTML='<div class="product-db-empty">กำลังโหลดสินค้า...</div>';try{const j=await fetchProductDbRows();const rows=Array.isArray(j.rows)?j.rows:[];const s=j.summary||{};document.querySelector("#productDbTotal").textContent=Number(s.total||0).toLocaleString("th-TH");document.querySelector("#productDbIn").textContent=Number(s.in_stock||0).toLocaleString("th-TH");document.querySelector("#productDbOut").textContent=Number(s.out_of_stock||0).toLocaleString("th-TH");document.querySelector("#productDbHidden").textContent=Number(s.hidden||0).toLocaleString("th-TH");box.innerHTML=productDbRowsHtml(rows);box.querySelectorAll(".stock-toggle").forEach(b=>b.onclick=()=>setProductStock(rows[Number(b.dataset.i)],b.dataset.next))}catch(e){box.innerHTML=`<div class="product-db-empty">โหลด Product Database ไม่สำเร็จ<br><small>${esc(e.message)}</small></div>`}}

async function syncProductDatabase(){const btn=document.querySelector("#productDbSync");const msg=document.querySelector("#productDbMsg");if(!btn)return;const old=btn.textContent;btn.disabled=true;btn.textContent="กำลัง Sync...";if(msg){msg.className="product-db-msg";msg.textContent="กำลังส่งข้อมูลจาก Google Sheet ไป Supabase กรุณารอสักครู่..."}try{const j=await productDbRequest("",{method:"POST",body:JSON.stringify({action:"syncNow"})});const x=j.sync||{};if(msg){msg.className="product-db-msg ok";msg.textContent=`Sync สำเร็จ · ${Number(x.categories_count||0)} หมวด · ${Number(x.rows_count||0).toLocaleString("th-TH")} แถว · ${Number(x.duration_sec||0)} วินาที`}await Promise.all([loadProductDbCategories(),loadProductDbSyncStatus()]);const t=document.querySelector("#productDbLastSync");if(t)t.textContent=productSyncTimeText(productDbSyncInfo.last_successful_sync_at);await refreshProductDbRows()}catch(e){if(msg){msg.className="product-db-msg bad";msg.textContent="Sync ไม่สำเร็จ: "+e.message}}finally{btn.disabled=false;btn.textContent=old}}

async function renderProductDatabaseView(){title.textContent="ฐานข้อมูลสินค้า";subtitle.textContent="Sync ฐานข้อมูลจาก Google Sheet · ตรวจราคา · จัดการสถานะสินค้า";content.innerHTML='<div class="panel"><div class="product-db-empty">กำลังเชื่อม Product Database...</div></div>';try{await Promise.all([loadProductDbCategories(),loadProductDbSyncStatus()])}catch(e){content.innerHTML=`<div class="panel"><div class="product-db-empty">เชื่อม Product Database ไม่สำเร็จ<br><small>${esc(e.message)}</small></div></div>`;return}content.innerHTML=`
  <div class="pdb-syncbar"><div><div class="pdb-sync-title"><span class="pdb-sync-state"><span class="pdb-dot"></span> Product Database พร้อมใช้งาน</span></div><div class="pdb-sync-meta">Sync ล่าสุด: <b id="productDbLastSync">${productSyncTimeText(productDbSyncInfo.last_successful_sync_at)}</b> · Google Sheet → Supabase</div></div><button class="pdb-sync-btn" id="productDbSync">↻ Sync จาก Google Sheet</button><button class="secondary pdb-refresh-btn" id="productDbRefreshTop">รีเฟรชข้อมูล</button></div>
  <div class="product-db-toolbar"><input id="productDbSearch" placeholder="ค้นหา รุ่น / แบรนด์" value="${esc(productDbSearch)}"><select id="productDbCategory">${productDbCategories.map(c=>`<option value="${esc(c.sheet_tab)}" ${c.sheet_tab===productDbCategory?"selected":""}>${esc(c.title_th||c.title_en||c.sheet_tab)}</option>`).join("")}</select><select id="productDbStatus"><option value="ALL">ทุกสถานะ</option><option value="IN_STOCK">มีสินค้า</option><option value="OUT_OF_STOCK">สินค้าหมด</option><option value="HIDDEN">ซ่อน</option></select><button class="secondary" id="productDbRefresh">รีเฟรช</button></div>
  <div class="product-db-summary"><div class="product-db-stat"><span>สินค้าทั้งหมด</span><strong id="productDbTotal">-</strong></div><div class="product-db-stat"><span>มีสินค้า</span><strong id="productDbIn">-</strong></div><div class="product-db-stat"><span>สินค้าหมด</span><strong id="productDbOut">-</strong></div><div class="product-db-stat"><span>ซ่อน</span><strong id="productDbHidden">-</strong></div></div>
  <div class="product-db-note">Stock Override แยกจาก Google Sheet Sync · การ Sync ใหม่จะไม่ล้างสถานะสินค้าหมด</div><div id="productDbMsg" class="product-db-msg"></div><div id="productDbRows"></div>`;
  const status=document.querySelector("#productDbStatus");status.value=productDbStatus;document.querySelector("#productDbCategory").onchange=e=>{productDbCategory=e.target.value;refreshProductDbRows()};status.onchange=e=>{productDbStatus=e.target.value;refreshProductDbRows()};document.querySelector("#productDbSearch").oninput=e=>{productDbSearch=e.target.value;clearTimeout(productDbTimer);productDbTimer=setTimeout(refreshProductDbRows,180)};document.querySelector("#productDbRefresh").onclick=refreshProductDbRows;document.querySelector("#productDbRefreshTop").onclick=refreshProductDbRows;document.querySelector("#productDbSync").onclick=syncProductDatabase;await refreshProductDbRows()}

function ensureProductDbNav(){
  const nav=document.querySelector("aside nav");
  if(!nav||nav.querySelector('[data-view="products"]'))return;
  const btn=document.createElement("button");
  btn.className="nav";btn.dataset.view="products";btn.textContent="ฐานข้อมูลสินค้า";
  const cat=nav.querySelector('[data-view="categories"]');
  if(cat?.nextSibling)nav.insertBefore(btn,cat.nextSibling);else nav.appendChild(btn);
  btn.onclick=()=>render("products");
}



// =========================================================
// BILLING 1.7 — old billing flow restored + inline fast rows
// =========================================================
let billDraft={customer_name:"",customer_phone:"",price_type:"RETAIL",bill_date:billTodayLocal(),due_date:"",items:[],discount:0,shipping:0,note:""};
function billTodayLocal(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
let billHistory=[];
let billProductCache=[];
let billProductCachePromise=null;
let billLastSaved=null;
function money(n){return Number(n||0).toLocaleString("th-TH",{minimumFractionDigits:0,maximumFractionDigits:2})}
function billNorm(v){return String(v??"").toLowerCase().trim()}
function billBlankItem(){return {source:"EXTERNAL",name:"",brand:"",category:"",qty:1,unit_price:0,product_key:""}}
function billTotals(){const subtotal=billDraft.items.reduce((n,x)=>n+(Number(x.qty||0)*Number(x.unit_price||0)),0);const discount=Math.max(0,Number(billDraft.discount||0));const shipping=Math.max(0,Number(billDraft.shipping||0));return {subtotal,discount,shipping,total:Math.max(0,subtotal-discount+shipping)}}
async function billApi(action,payload={}){const write=["adminBillSave","adminBillUpdateDates","adminCompanyCN"].includes(action);if(write){const r=await fetch(SHEET_API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action,adminCode:ADMIN_CODE,...payload}),cache:"no-store"});const j=await r.json();if(!r.ok||j?.success===false)throw new Error(j?.message||j?.error||`HTTP ${r.status}`);return j}const q=new URLSearchParams({action,adminCode:ADMIN_CODE,...payload,t:String(Date.now())});const r=await fetch(`${SHEET_API}?${q}`,{cache:"no-store"});const j=await r.json();if(!r.ok||j?.success===false)throw new Error(j?.message||j?.error||`HTTP ${r.status}`);return j}
function billSearchCompact(v){
  const raw=String(v||"").toLowerCase().trim();
  if(!raw)return "";
  if(raw.startsWith("ip")&&!raw.startsWith("iphone")){
    const rest=raw.slice(2);
    return ("iphone"+rest).replace(/[^a-z0-9]+/g,"");
  }
  return raw.replace(/[^a-z0-9]+/g,"");
}
function billSearchTokens(v){return String(v||"").toLowerCase().trim().split(/\s+/).filter(Boolean)}
function billSearchProducts(q,category=""){
  const qCompact=billSearchCompact(q);
  const qTokens=billSearchTokens(q);
  if(!qCompact&&!qTokens.length)return [];
  return billProductCache.filter(r=>{
    if(String(r.stock_status||"").toUpperCase()==="HIDDEN")return false;
    if(category&&String(r.category_sheet_tab||"")!==category)return false;
    const hay=`${r.brand||""} ${r.model||""}`.toLowerCase();
    const hayCompact=billSearchCompact(hay);
    if(qCompact&&hayCompact.includes(qCompact))return true;
    return qTokens.length&&qTokens.every(t=>hay.includes(t));
  });
}
function billGroupedSearchHtml(rows){
  if(!rows.length)return '<div class="bill-search-empty">ไม่พบสินค้าที่ตรงกับคำค้น</div>';
  const groups=new Map();
  rows.forEach(r=>{const c=String(r.category_sheet_tab||"ไม่ระบุหมวด");if(!groups.has(c))groups.set(c,[]);groups.get(c).push(r)});
  return [...groups.entries()].map(([cat,list])=>`<section class="bill-search-group"><div class="bill-search-group-head"><b>${esc(cat)}</b><span>${list.length.toLocaleString("th-TH")} รายการ</span></div>${list.map(r=>{const key=r.id||`${r.category_sheet_tab||""}|${r.brand||""}|${r.model||""}`;const out=String(r.stock_status||"").toUpperCase()==="OUT_OF_STOCK";return `<div class="bill-search-result"><div class="bill-search-main"><b>${esc(r.model||"-")}</b><small>${esc(r.brand||"")} · ${esc(cat)}${out?' · <strong class="bill-stock-out">สินค้าหมด</strong>':' · มีสินค้า'}</small></div><div class="bill-search-prices"><span>ปลีก <b>${money(r.retail_price)} ฿</b></span><span>Dealer <b>${money(r.dealer_price)} ฿</b></span></div><button type="button" class="primary bill-search-add" data-product-key="${esc(key)}">เพิ่ม</button></div>`}).join("")}</section>`).join("");
}
function renderBillSearchResults(){
  const q=document.querySelector("#billProductSearch")?.value.trim()||"";
  const cat=document.querySelector("#billCategoryFilter")?.value||"";
  const box=document.querySelector("#billSearchResults");
  const count=document.querySelector("#billSearchCount");
  if(!box)return;
  if(q.length<2){box.innerHTML='';box.classList.add("hidden");if(count)count.textContent="พิมพ์อย่างน้อย 2 ตัวอักษร";return}
  const rows=billSearchProducts(q,cat);
  if(count)count.textContent=`พบ ${rows.length.toLocaleString("th-TH")} รายการ${cat?` · ${cat}`:" · ทุกหมวด"}`;
  box.innerHTML=billGroupedSearchHtml(rows);box.classList.remove("hidden");
  box.querySelectorAll(".bill-search-add").forEach(btn=>btn.onclick=()=>{
    const key=btn.dataset.productKey;
    const r=billProductCache.find(p=>(p.id&&String(p.id)===key)||`${p.category_sheet_tab||""}|${p.brand||""}|${p.model||""}`===key);
    if(!r)return;
    const price=billDraft.price_type==="DEALER"?r.dealer_price:r.retail_price;
    const existingIndex=billDraft.items.findIndex(x=>x.source==="SYSTEM"&&String(x.product_key||"")===String(key));
    let addedIndex;
    if(existingIndex>=0){
      billDraft.items[existingIndex].qty=Number(billDraft.items[existingIndex].qty||0)+1;
      addedIndex=existingIndex;
    }else{
      billDraft.items.push({source:"SYSTEM",name:r.model||"-",brand:r.brand||"",category:r.category_sheet_tab||"",qty:1,unit_price:Number(String(price||0).replace(/,/g,""))||0,product_key:key});
      addedIndex=billDraft.items.length-1;
    }
    renderBillItems(addedIndex);renderBillSummary();
    btn.textContent=existingIndex>=0?"✓ +1 แล้ว":"✓ เพิ่มแล้ว";btn.classList.add("is-added");
    setTimeout(()=>{if(btn.isConnected){btn.textContent=existingIndex>=0?"+1":"เพิ่ม";btn.classList.remove("is-added")}},800);
  });
}
function bindBillProductSearch(){
  const input=document.querySelector("#billProductSearch"),cat=document.querySelector("#billCategoryFilter"),box=document.querySelector("#billSearchResults");
  if(!input||!cat||!box)return;
  input.oninput=renderBillSearchResults;cat.onchange=renderBillSearchResults;
  input.onkeydown=e=>{if(e.key==="Escape"){box.classList.add("hidden");input.blur()}};
}
function fillBillCategoryFilter(){
  const sel=document.querySelector("#billCategoryFilter");if(!sel)return;
  const cats=[...new Set(billProductCache.map(r=>String(r.category_sheet_tab||"").trim()).filter(Boolean))];
  sel.innerHTML='<option value="">ทุกหมวด</option>'+cats.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join("");
}
async function preloadBillProducts(force=false){
  if(billProductCache.length&&!force)return billProductCache;
  if(billProductCachePromise&&!force)return billProductCachePromise;
  billProductCachePromise=(async()=>{
    await loadProductDbCategories();
    const cats=productDbCategories.map(c=>c.sheet_tab).filter(Boolean);
    const packs=await Promise.all(cats.map(async category=>{
      try{
        const q=new URLSearchParams({category,q:"",status:"ALL",limit:"5000"});
        const j=await productDbRequest("?"+q.toString());
        return Array.isArray(j.rows)?j.rows:[];
      }catch(_){return []}
    }));
    const seen=new Set();
    billProductCache=packs.flat().filter(r=>{
      if(String(r.stock_status||"").toUpperCase()==="HIDDEN")return false;
      const k=`${r.category_sheet_tab||""}|${r.brand||""}|${r.model||""}`;
      if(seen.has(k))return false;
      seen.add(k);
      return true;
    });
    return billProductCache;
  })().finally(()=>billProductCachePromise=null);
  return billProductCachePromise;
}
function billItemHtml(x,i){
  const meta=x.source==="SYSTEM"?`${esc(x.brand||"")} · ${esc(x.category||"")}`:"สินค้านอกรายการ";
  const name=x.source==="SYSTEM"?`<div class="bill-fixed-name"><b>${esc(x.name||"-")}</b><small>${meta}</small></div>`:`<div class="bill-manual-name"><input class="bill-name" value="${esc(x.name||"")}" placeholder="พิมพ์ชื่อสินค้านอกรายการ"><small>${meta}</small></div>`;
  return `<div class="bill-line" data-i="${i}">${name}<input class="bill-qty" type="number" min="0.001" step="1" value="${esc(x.qty||1)}"><input class="bill-price" type="number" min="0" step="0.01" value="${esc(x.unit_price||0)}"><b class="bill-item-total">${money(Number(x.qty||0)*Number(x.unit_price||0))}</b><button type="button" class="bill-remove">×</button></div>`;
}
function renderBillItems(focusIndex=-1){
  const box=document.querySelector("#billItems");if(!box)return;
  box.innerHTML=`<div class="bill-line-head"><span>สินค้า / รุ่น</span><span>จำนวน</span><span>ราคา/หน่วย</span><span>รวม</span><span></span></div>`+(billDraft.items.length?billDraft.items.map(billItemHtml).join(""):'<div class="bill-items-empty">ยังไม่มีสินค้าในบิล · ค้นหาด้านบนแล้วกด “เพิ่ม” หรือเพิ่มสินค้านอกรายการ</div>')+`<button type="button" class="bill-add-row" id="billAddRow">+ สินค้านอกรายการ</button>`;
  box.querySelectorAll(".bill-line").forEach(row=>{
    const i=Number(row.dataset.i),name=row.querySelector(".bill-name");
    if(name)name.oninput=e=>{billDraft.items[i].name=e.target.value};
    row.querySelector(".bill-qty").oninput=e=>{billDraft.items[i].qty=Math.max(.001,Number(e.target.value||1));row.querySelector(".bill-item-total").textContent=money(billDraft.items[i].qty*billDraft.items[i].unit_price);renderBillSummary()};
    row.querySelector(".bill-price").oninput=e=>{billDraft.items[i].unit_price=Math.max(0,Number(e.target.value||0));row.querySelector(".bill-item-total").textContent=money(billDraft.items[i].qty*billDraft.items[i].unit_price);renderBillSummary()};
    row.querySelector(".bill-remove").onclick=()=>{billDraft.items.splice(i,1);renderBillItems();renderBillSummary()};
  });
  document.querySelector("#billAddRow").onclick=()=>addBillRow();
  if(focusIndex>=0)setTimeout(()=>{
    const row=box.querySelector(`.bill-line[data-i="${focusIndex}"]`);
    if(!row)return;
    row.classList.add("bill-line-added");
    row.querySelector(".bill-name")?.focus();
    setTimeout(()=>row.classList.remove("bill-line-added"),1100);
  },0);
}
function addBillRow(){billDraft.items.push(billBlankItem());renderBillItems(billDraft.items.length-1);renderBillSummary()}
function renderBillSummary(){const t=billTotals(),box=document.querySelector("#billSummary");if(box)box.innerHTML=`<div><span>รวมสินค้า</span><b>${money(t.subtotal)} ฿</b></div><div><span>ส่วนลด</span><b>- ${money(t.discount)} ฿</b></div><div><span>ค่าจัดส่ง</span><b>${money(t.shipping)} ฿</b></div><div class="total"><span>ยอดสุทธิ</span><strong>${money(t.total)} ฿</strong></div>`}
function billHistoryHtml(){if(!billHistory.length)return '<div class="bill-empty">ยังไม่มีประวัติบิล</div>';return `<div class="bill-history-tools"><input id="billHistorySearch" placeholder="ค้นหาเลขบิล / ชื่อลูกค้า / เบอร์โทร"></div><div class="bill-history-list" id="billHistoryList">${billHistoryRowsHtml(billHistory)}</div>`}
function billHistoryRowsHtml(rows){return rows.map(b=>`<div class="bill-history-row"><div><b>${esc(b.bill_no||"-")}</b><small>${(b.bill_date?new Date(b.bill_date+"T12:00:00").toLocaleDateString("th-TH"):new Date(b.created_at).toLocaleString("th-TH"))} · ${esc(b.customer_name||"ลูกค้าทั่วไป")} ${b.customer_phone?`· ${esc(b.customer_phone)}`:""}</small></div><strong>${money(b.total)} ฿</strong><button class="secondary bill-view" data-id="${esc(b.id||"")}" data-no="${esc(b.bill_no||"")}">ดูบิล</button></div>`).join("")||'<div class="bill-empty">ไม่พบบิล</div>'}
function bindHistoryRows(){document.querySelectorAll(".bill-view").forEach(btn=>btn.onclick=()=>viewBill(btn.dataset.id,btn.dataset.no))}
async function loadBillHistory(){const box=document.querySelector("#billHistory");if(!box)return;box.innerHTML='<div class="bill-empty">กำลังโหลดประวัติบิล...</div>';try{const j=await billApi("adminBills",{limit:"300"});billHistory=Array.isArray(j.data)?j.data.filter(b=>String(b.status||"ACTIVE").toUpperCase()!=="VOID"):[];box.innerHTML=billHistoryHtml();bindHistoryRows();const q=box.querySelector("#billHistorySearch");if(q)q.oninput=()=>{const n=billNorm(q.value),rows=!n?billHistory:billHistory.filter(b=>billNorm(`${b.bill_no} ${b.customer_name} ${b.customer_phone}`).includes(n));box.querySelector("#billHistoryList").innerHTML=billHistoryRowsHtml(rows);bindHistoryRows()};bindBillCustomerSearch()}catch(e){box.innerHTML=`<div class="bill-empty">ยังเชื่อม Billing API ไม่ได้<br><small>${esc(e.message)}</small></div>`}}
function bindBillCustomerSearch(){const input=document.querySelector("#billCustomer"),box=document.querySelector("#billCustomerSuggestions");if(!input||!box)return;input.oninput=()=>{billDraft.customer_name=input.value;const q=billNorm(input.value);if(!q){box.classList.add("hidden");return}const seen=new Set(),rows=billHistory.filter(b=>billNorm(`${b.customer_name} ${b.customer_phone}`).includes(q)).filter(b=>{const k=`${b.customer_name}|${b.customer_phone}`.toLowerCase();if(seen.has(k))return false;seen.add(k);return true}).slice(0,8);if(!rows.length){box.classList.add("hidden");return}box.innerHTML=rows.map((b,i)=>`<button type="button" data-customer="${i}"><b>${esc(b.customer_name||"-")}</b><small>${esc(b.customer_phone||"-")}</small></button>`).join("");box.classList.remove("hidden");box.querySelectorAll("[data-customer]").forEach(btn=>btn.onmousedown=e=>{e.preventDefault();const b=rows[Number(btn.dataset.customer)];input.value=b.customer_name||"";document.querySelector("#billPhone").value=b.customer_phone||"";billDraft.customer_name=b.customer_name||"";billDraft.customer_phone=b.customer_phone||"";box.classList.add("hidden")})}}
function billPrintableHtml(b){
  const items=b.items||[],subtotal=Number(b.subtotal||items.reduce((n,x)=>n+Number(x.qty||0)*Number(x.unit_price||0),0)),total=Number(b.total??(subtotal-Number(b.discount||0)+Number(b.shipping||0)));
  const date=b.bill_date?new Date(b.bill_date+"T12:00:00"):(b.created_at?new Date(b.created_at):new Date());
  const priceLabel=String(b.price_type||"").toUpperCase()==="DEALER"?"Dealer":"ราคาส่ง";
  return `<!doctype html><html lang="th"><head><meta charset="utf-8"><title>${esc(b.bill_no||"Bill")}</title><style>
  @page{size:A4;margin:12mm}*{box-sizing:border-box}body{font-family:Arial,"Noto Sans Thai",sans-serif;color:#111827;margin:0;font-size:12px}.sheet{max-width:190mm;margin:auto}.brand{display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:14px;border-bottom:3px solid #f2c300}.brand h1{margin:0;font-size:28px;letter-spacing:-.5px}.brand .sub{margin-top:3px;color:#6b7280;font-size:12px}.doc{text-align:right}.doc h2{margin:0 0 5px;font-size:18px}.doc div{line-height:1.6}.info{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}.box{border:1px solid #e5e7eb;border-radius:10px;padding:11px 13px}.box .label{font-size:10px;color:#6b7280;margin-bottom:4px}.box b{font-size:14px}.meta-line{display:flex;gap:16px;flex-wrap:wrap;margin-top:5px;color:#4b5563}table{width:100%;border-collapse:collapse;margin-top:12px}thead th{background:#111827;color:#fff;padding:9px 7px;font-size:11px}tbody td{padding:9px 7px;border-bottom:1px solid #e5e7eb;vertical-align:top}.num{text-align:right;white-space:nowrap}.item-name{font-weight:700}.item-meta{font-size:10px;color:#6b7280;margin-top:2px}.summary{width:78mm;margin:14px 0 0 auto}.summary>div{display:flex;justify-content:space-between;padding:5px 2px}.summary .grand{border-top:2px solid #111827;margin-top:5px;padding-top:10px;font-size:18px;font-weight:800}.note{margin-top:16px;border:1px solid #e5e7eb;border-radius:9px;padding:10px 12px}.note b{display:block;margin-bottom:4px}.footer{margin-top:24px;padding-top:10px;border-top:1px solid #e5e7eb;display:flex;justify-content:space-between;color:#6b7280;font-size:10px}.no-print-hint{margin-top:8px;color:#9ca3af;font-size:9px}@media print{.sheet{max-width:none}.no-print-hint{display:none}}
  </style></head><body><div class="sheet"><div class="brand"><div><h1>Jack Leeplus</h1><div class="sub">ใบเปิดบิล / ใบสรุปรายการสินค้า</div></div><div class="doc"><h2>${esc(b.bill_no||"ยังไม่บันทึก")}</h2><div>${date.toLocaleDateString("th-TH",{year:"numeric",month:"2-digit",day:"2-digit"})} ${date.toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit"})}</div></div></div><div class="info"><div class="box"><div class="label">ลูกค้า / ร้านค้า</div><b>${esc(b.customer_name||"ลูกค้าทั่วไป")}</b><div class="meta-line"><span>โทร ${esc(b.customer_phone||"-")}</span></div></div><div class="box"><div class="label">ข้อมูลบิล</div><b>${priceLabel}</b><div class="meta-line"><span>${items.length.toLocaleString("th-TH")} รายการ</span></div></div></div><table><thead><tr><th style="width:34px">#</th><th>สินค้า / รุ่น</th><th class="num" style="width:62px">จำนวน</th><th class="num" style="width:90px">ราคา/หน่วย</th><th class="num" style="width:92px">รวม</th></tr></thead><tbody>${items.map((x,i)=>`<tr><td>${i+1}</td><td><div class="item-name">${esc(x.name||x.product_name||"-")}</div><div class="item-meta">${esc(x.source==="EXTERNAL"?"สินค้านอกรายการ":[x.brand,x.category||x.category_sheet_tab].filter(Boolean).join(" · "))}</div></td><td class="num">${money(x.qty)}</td><td class="num">${money(x.unit_price)}</td><td class="num"><b>${money(Number(x.qty||0)*Number(x.unit_price||0))}</b></td></tr>`).join("")}</tbody></table><div class="summary"><div><span>รวมสินค้า</span><b>${money(subtotal)} ฿</b></div><div><span>ส่วนลด</span><b>- ${money(b.discount||0)} ฿</b></div><div><span>ค่าจัดส่ง</span><b>${money(b.shipping||0)} ฿</b></div><div class="grand"><span>ยอดสุทธิ</span><span>${money(total)} ฿</span></div></div>${b.note?`<div class="note"><b>หมายเหตุ</b>${esc(b.note)}</div>`:""}<div class="footer"><span>Jack Leeplus</span><span>เลขบิล ${esc(b.bill_no||"-")}</span></div><div class="no-print-hint">ใช้คำสั่ง Print ของเบราว์เซอร์เพื่อพิมพ์หรือเลือก “Save as PDF”</div></div></body></html>`;
}
function printBillData(b){
  const w=window.open("","_blank","width=980,height=760");
  if(!w){alert("เบราว์เซอร์บล็อกหน้าพิมพ์ กรุณาอนุญาต Pop-up");return}
  const items=(b.items||[]).filter(x=>String(x.name||x.product_name||"").trim());
  const subtotal=Number(b.subtotal??items.reduce((s,x)=>s+Number(x.qty||0)*Number(x.unit_price||0),0));
  const discount=Number(b.discount||0),shipping=Number(b.shipping||0);
  const total=Number(b.total??Math.max(0,subtotal-discount+shipping));
  const dt=b.bill_date?new Date(b.bill_date+"T12:00:00"):(b.created_at?new Date(b.created_at):new Date());
  const dateText=b.bill_date?dt.toLocaleDateString("th-TH",{dateStyle:"medium"}):dt.toLocaleString("th-TH",{dateStyle:"medium",timeStyle:"short"});
  const dueText=b.due_date?new Date(b.due_date+"T12:00:00").toLocaleDateString("th-TH",{dateStyle:"medium"}):"";
  const billNo=b.bill_no||billLastSaved?.bill_no||"ยังไม่บันทึก";
  const priceText=(b.price_type||billDraft.price_type)==="DEALER"?"Dealer":"ราคาส่ง";
  const customer=[b.customer_name||"ลูกค้าทั่วไป",b.customer_phone||"",priceText].filter(Boolean).join("  •  ");
  const note=String(b.note||"").trim();
  const rows=items.map(x=>`<tr><td><b>${esc(x.name||x.product_name||"-")}</b><small>${esc(x.source==="EXTERNAL"?"สินค้านอกรายการ":[x.brand,x.category||x.category_sheet_tab].filter(Boolean).join(" · "))}</small></td><td class="num">${money(x.qty)}</td><td class="num">${money(x.unit_price)}</td><td class="num strong">${money(Number(x.qty||0)*Number(x.unit_price||0))}</td></tr>`).join("");
  w.document.write(`<!doctype html><html lang="th"><head><meta charset="utf-8"><title>${esc(billNo)} - Jack Leeplus</title><style>
  *{box-sizing:border-box}body{font-family:Arial,"Noto Sans Thai",sans-serif;color:#15181d;margin:0;background:#fff;font-size:12px}.page{width:100%;max-width:820px;margin:0 auto;padding:28px 32px}
  .top{display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:12px;border-bottom:3px solid #f2c300}h1{font-size:23px;margin:0 0 3px}.muted{color:#727984;font-size:10px}.billno{text-align:right}.billno b{font-size:14px;display:block;margin-bottom:4px}
  .customer{padding:12px 0 10px;font-size:12px}.customer b{font-size:13px}table{width:100%;border-collapse:collapse}th{text-align:left;font-size:10px;color:#737b86;font-weight:700;border-bottom:1px solid #dfe3e8;padding:7px 6px}td{padding:9px 6px;border-bottom:1px solid #edf0f3;vertical-align:top}td small{display:block;color:#858c96;font-size:9px;margin-top:2px}.num{text-align:right;white-space:nowrap}.strong{font-weight:800}
  .bottom{display:flex;justify-content:flex-end;margin-top:12px}.sum{width:290px}.sum div{display:flex;justify-content:space-between;padding:4px 0}.sum .grand{font-size:18px;font-weight:900;border-top:2px solid #15181d;margin-top:5px;padding-top:9px}.note{margin-top:14px;padding:10px 12px;background:#f7f8fa;border-radius:8px}.note b{display:block;margin-bottom:3px}
  @page{size:A4;margin:12mm}@media print{.page{max-width:none;padding:0}}</style></head><body><div class="page">
  <div class="top"><div><h1>Jack Leeplus</h1><div class="muted">สรุปรายการสินค้า</div></div><div class="billno"><b>${esc(billNo)}</b><span class="muted">วันที่ออกบิล ${esc(dateText)}</span>${dueText?`<br><span class="muted">ครบกำหนด ${esc(dueText)}</span>`:""}</div></div>
  <div class="customer"><b>${esc(customer)}</b></div><table><thead><tr><th>สินค้า / รุ่น</th><th class="num">จำนวน</th><th class="num">ราคา/หน่วย</th><th class="num">รวม</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="bottom"><div class="sum"><div><span>รวมสินค้า</span><b>${money(subtotal)} ฿</b></div>${discount?`<div><span>ส่วนลด</span><b>- ${money(discount)} ฿</b></div>`:""}${shipping?`<div><span>ค่าจัดส่ง</span><b>${money(shipping)} ฿</b></div>`:""}<div class="grand"><span>ยอดสุทธิ</span><span>${money(total)} ฿</span></div></div></div>
  ${note?`<div class="note"><b>หมายเหตุ</b>${esc(note)}</div>`:""}</div><script>window.onload=()=>{setTimeout(()=>window.print(),120)}<\/script></body></html>`);
  w.document.close()
}
function currentBillData(){const t=billTotals();return {bill_no:billLastSaved?.bill_no||"ยังไม่บันทึก",created_at:billLastSaved?.created_at||new Date().toISOString(),bill_date:document.querySelector("#billDate")?.value||billDraft.bill_date||billTodayLocal(),due_date:document.querySelector("#billDueDate")?.value||billDraft.due_date||"",customer_name:document.querySelector("#billCustomer")?.value||billDraft.customer_name,customer_phone:document.querySelector("#billPhone")?.value||billDraft.customer_phone,price_type:billDraft.price_type,items:billDraft.items.filter(x=>x.name).map(x=>({...x})),discount:billDraft.discount,shipping:billDraft.shipping,note:document.querySelector("#billNote")?.value||billDraft.note,...t}}
async function viewBill(id,billNo){const btn=[...document.querySelectorAll(".bill-view")].find(x=>x.dataset.id===String(id)&&x.dataset.no===String(billNo));if(btn){btn.disabled=true;btn.textContent="กำลังเปิด..."}try{let j;for(let n=0;n<3;n++){try{j=await billApi("adminBillGet",{id,bill_no:billNo});break}catch(err){if(n===2)throw err;await new Promise(done=>setTimeout(done,500*(n+1)))}}if(!j.data||!j.data.bill_no)throw new Error("ไม่พบรายละเอียดบิล");const known=billHistory.find(x=>x.bill_no===j.data.bill_no);openBillDetail({...j.data,id:j.data.id||known?.id||id})}catch(e){const fallback=billHistory.find(x=>(id&&String(x.id)===String(id))||(billNo&&x.bill_no===billNo));if(fallback&&Array.isArray(fallback.items)&&fallback.items.length){openBillDetail(fallback)}else{alert("เปิดบิลไม่สำเร็จ: "+e.message+"\nกรุณาส่งภาพข้อความนี้ให้ยิ้มตรวจสอบ API")}}finally{if(btn){btn.disabled=false;btn.textContent="ดูบิล"}}}
function openBillDetail(b){document.querySelector("#billDetailOverlay")?.remove();const ov=document.createElement("div");ov.id="billDetailOverlay";ov.className="bill-detail-overlay";ov.innerHTML=`<div class="bill-detail-card"><div class="bill-detail-head"><div><h2>${esc(b.bill_no||"บิล")}</h2><small>${b.bill_date?new Date(b.bill_date+"T12:00:00").toLocaleDateString("th-TH"):(b.created_at?new Date(b.created_at).toLocaleString("th-TH"):"")}</small></div><button class="icon-btn" data-close>×</button></div><div class="bill-detail-customer"><b>${esc(b.customer_name||"ลูกค้าทั่วไป")}</b><span>${esc(b.customer_phone||"")}</span></div><div class="bill-detail-items">${(b.items||[]).map(x=>`<div><span><b>${esc(x.name||x.product_name||"-")}</b><small>${esc([x.brand,x.category||x.category_sheet_tab].filter(Boolean).join(" · "))}</small></span><span>${money(x.qty)} × ${money(x.unit_price)}</span><strong>${money(Number(x.qty||0)*Number(x.unit_price||0))} ฿</strong></div>`).join("")}</div><div class="bill-detail-summary"><div><span>รวมสินค้า</span><b>${money(b.subtotal)} ฿</b></div><div><span>ส่วนลด</span><b>${money(b.discount)} ฿</b></div><div><span>ค่าจัดส่ง</span><b>${money(b.shipping)} ฿</b></div><div class="total"><span>ยอดสุทธิ</span><strong>${money(b.total)} ฿</strong></div></div>${b.note?`<div class="bill-detail-note"><b>หมายเหตุ</b><div>${esc(b.note)}</div></div>`:""}<div class="bill-detail-actions"><button class="primary" data-print>พิมพ์ / บันทึก PDF</button><button class="secondary" data-edit-dates>แก้ไขวันที่บิล</button><button class="secondary" data-copy>ทำบิลใหม่จากบิลนี้</button><button class="secondary" data-company-cn>CN บริษัท</button><button class="secondary" data-close>ปิด</button></div></div>`;document.body.appendChild(ov);ov.querySelectorAll("[data-close]").forEach(x=>x.onclick=()=>ov.remove());ov.onclick=e=>{if(e.target===ov)ov.remove()};ov.querySelector("[data-print]").onclick=()=>printBillData(b);ov.querySelector("[data-edit-dates]").onclick=()=>{const old=ov.querySelector(".bill-date-editor");if(old){old.remove();return;}const editor=document.createElement("div");editor.className="bill-date-editor";editor.style.cssText="padding:14px;border:1px solid #e5e7eb;border-radius:10px;margin:12px 0;display:flex;flex-wrap:wrap;align-items:end;gap:10px";editor.innerHTML=`<label>วันที่ออกบิล<input type="date" data-bill-date value="${esc(b.bill_date||String(b.created_at||"").slice(0,10)||billTodayLocal())}"></label><label>ครบกำหนดชำระ<input type="date" data-due-date value="${esc(b.due_date||"")}"></label><button class="primary" data-save-dates>บันทึกวันที่</button><span data-status></span>`;ov.querySelector(".bill-detail-actions").before(editor);editor.querySelector("[data-save-dates]").onclick=async()=>{const btn=editor.querySelector("[data-save-dates]"),status=editor.querySelector("[data-status]");btn.disabled=true;status.textContent="กำลังบันทึก...";try{const date=editor.querySelector("[data-bill-date]").value,due=editor.querySelector("[data-due-date]").value;const saved=billHistory.find(x=>x.bill_no===b.bill_no);const numericId=Number(b.id||saved?.id);if(!Number.isSafeInteger(numericId)||numericId<=0)throw new Error("ไม่พบรหัสบิลในประวัติ กรุณาโหลดประวัติใหม่");const result=await billApi("adminBillUpdateDates",{id:numericId,bill_no:b.bill_no||"",bill_date:date,due_date:due});b.bill_date=result.data?.bill_date||date;b.due_date=result.data?.due_date||due;ov.remove();openBillDetail(b);await loadBillHistory()}catch(e){status.textContent="บันทึกไม่สำเร็จ: "+e.message}finally{btn.disabled=false}}};ov.querySelector("[data-company-cn]").onclick=()=>openCompanyCN(b,ov.querySelector("[data-company-cn]"));ov.querySelector("[data-copy]").onclick=()=>{billDraft={customer_name:b.customer_name||"",customer_phone:b.customer_phone||"",price_type:b.price_type||"RETAIL",bill_date:b.bill_date||billTodayLocal(),due_date:b.due_date||"",items:(b.items||[]).map(x=>({source:x.source||"EXTERNAL",name:x.name||x.product_name||"",brand:x.brand||"",category:x.category||x.category_sheet_tab||"",qty:Number(x.qty||1),unit_price:Number(x.unit_price||0),product_key:x.product_key||""})),discount:Number(b.discount||0),shipping:Number(b.shipping||0),note:b.note||""};billLastSaved=null;ov.remove();renderBillingView()}}
async function saveBill(){const msg=document.querySelector("#billMsg");const items=billDraft.items.filter(x=>String(x.name||"").trim());if(!items.length){msg.className="bill-msg bad";msg.textContent="กรุณาเพิ่มสินค้าอย่างน้อย 1 รายการ";return}billDraft.customer_name=document.querySelector("#billCustomer").value.trim();billDraft.customer_phone=document.querySelector("#billPhone").value.trim();billDraft.price_type=document.querySelector("#billPriceType").value;billDraft.discount=Math.max(0,Number(document.querySelector("#billDiscount").value||0));billDraft.shipping=Math.max(0,Number(document.querySelector("#billShipping").value||0));billDraft.note=document.querySelector("#billNote").value.trim();billDraft.bill_date=document.querySelector("#billDate").value;billDraft.due_date=document.querySelector("#billDueDate").value;msg.className="bill-msg";msg.textContent="กำลังบันทึกบิล...";try{const snapshot={...billDraft,items:items.map(x=>({...x})),...billTotals()};const j=await billApi("adminBillSave",{bill:snapshot});billLastSaved={bill_no:j.bill_no||"",created_at:new Date().toISOString(),bill_date:j.bill_date||billDraft.bill_date,due_date:j.due_date||billDraft.due_date};msg.className="bill-msg ok";msg.textContent=`บันทึกแล้ว ${j.bill_no||""}`;await loadBillHistory()}catch(e){msg.className="bill-msg bad";msg.textContent="บันทึกไม่สำเร็จ: "+e.message}}
async function renderBillingView(){
  title.textContent="เปิดบิล";subtitle.textContent="ค้นหาสินค้าฝั่งซ้าย · รายการบิลอยู่ฝั่งขวาและเห็นทันที";
  content.innerHTML=`
  <div class="bill-v19">
    <div class="bill-toolbar bill-toolbar-wide">
      <button class="primary" id="billNew">+ บิลใหม่</button>
      <div class="bill-cache-status" id="billCacheStatus">กำลังเตรียมฐานสินค้า...</div>
      <button class="secondary" id="billPrint">พิมพ์ / บันทึก PDF</button>
      <button class="secondary" id="billRefresh">รีเฟรชประวัติ</button>
    </div>

    <div class="bill-workspace">
      <section class="panel bill-left-panel">
        <div class="bill-section-title"><h2>ข้อมูลลูกค้า</h2></div>
        <div class="bill-customer-grid">
          <label class="bill-customer-wrap">ชื่อลูกค้า / ร้านค้า
            <input id="billCustomer" value="${esc(billDraft.customer_name)}" placeholder="พิมพ์ชื่อลูกค้าเดิมหรือชื่อใหม่">
            <div id="billCustomerSuggestions" class="bill-customer-suggestions hidden"></div>
          </label>
          <label>เบอร์โทร
            <input id="billPhone" inputmode="numeric" value="${esc(billDraft.customer_phone)}" placeholder="08xxxxxxxx">
          </label>
          <label>วันที่ออกบิล<input id="billDate" type="date" value="${esc(billDraft.bill_date||billTodayLocal())}"></label>
          <label>ครบกำหนดชำระ<input id="billDueDate" type="date" value="${esc(billDraft.due_date||"")}"></label>
          <label>ประเภทราคา
            <select id="billPriceType"><option value="RETAIL">ราคาส่ง</option><option value="DEALER">ราคา Dealer</option></select>
          </label>
        </div>

        <div class="bill-search-section">
          <div class="bill-section-title"><h2>ค้นหาสินค้า</h2><span id="billSearchCount">พิมพ์อย่างน้อย 2 ตัวอักษร</span></div>
          <div class="bill-product-search-head">
            <label class="bill-search-input-label">ค้นหา
              <input id="billProductSearch" autocomplete="off" placeholder="รุ่น / ยี่ห้อ เช่น 11, iphone12, a57 batt">
            </label>
            <label>หมวดสินค้า
              <select id="billCategoryFilter"><option value="">ทุกหมวด</option></select>
            </label>
          </div>
          <div id="billSearchResults" class="bill-search-results hidden"></div>
          <div class="bill-search-help">กด “เพิ่ม” แล้วสินค้าจะเข้าบิลฝั่งขวาทันที</div>
        </div>

        <div class="bill-left-extra">
          <label>หมายเหตุ
            <textarea id="billNote" placeholder="หมายเหตุท้ายบิล">${esc(billDraft.note||"")}</textarea>
          </label>
        </div>
      </section>

      <section class="panel bill-invoice-panel">
        <div class="bill-invoice-head">
          <div><h2>Jack Leeplus</h2><small>รายการในบิล</small></div>
          <div class="bill-live-badge">กำลังเปิดบิล</div>
        </div>

        <div id="billItems" class="bill-items bill-items-right"></div>

        <div class="bill-invoice-bottom">
          <div class="bill-money-inputs">
            <label>ส่วนลดท้ายบิล<input id="billDiscount" type="number" min="0" step="0.01" value="${esc(billDraft.discount||0)}"></label>
            <label>ค่าจัดส่ง<input id="billShipping" type="number" min="0" step="0.01" value="${esc(billDraft.shipping||0)}"></label>
          </div>
          <div class="bill-summary bill-summary-right" id="billSummary"></div>
        </div>

        <div id="billMsg" class="bill-msg"></div>
        <div class="bill-save-actions bill-save-actions-wide">
          <button class="primary bill-save" id="billSave">บันทึกบิล</button>
          <button class="secondary" id="billPrintBottom">พิมพ์ / บันทึก PDF</button>
        </div>
      </section>
    </div>

    <section class="panel bill-history-panel">
      <div class="bill-section-title"><h2>ประวัติบิล</h2><span>ค้นเลขบิล / ชื่อลูกค้า / เบอร์โทร</span></div>
      <div id="billHistory"></div>
    </section>
  </div>`;

  document.querySelector("#billPriceType").value=billDraft.price_type;
  document.querySelector("#billPriceType").onchange=e=>{
    billDraft.price_type=e.target.value;
    billDraft.items.forEach(x=>{
      if(x.source==="SYSTEM"){
        const r=billProductCache.find(p=>(p.id&&String(p.id)===String(x.product_key))||`${p.category_sheet_tab||""}|${p.brand||""}|${p.model||""}`===x.product_key);
        if(r){
          const price=billDraft.price_type==="DEALER"?r.dealer_price:r.retail_price;
          x.unit_price=Number(String(price||0).replace(/,/g,""))||0
        }
      }
    });
    renderBillItems();renderBillSummary();renderBillSearchResults()
  };
  document.querySelector("#billDate").onchange=e=>billDraft.bill_date=e.target.value;
  document.querySelector("#billDueDate").onchange=e=>billDraft.due_date=e.target.value;
  document.querySelector("#billPhone").oninput=e=>billDraft.customer_phone=e.target.value;
  document.querySelector("#billDiscount").oninput=e=>{billDraft.discount=Number(e.target.value||0);renderBillSummary()};
  document.querySelector("#billShipping").oninput=e=>{billDraft.shipping=Number(e.target.value||0);renderBillSummary()};
  document.querySelector("#billNote").oninput=e=>billDraft.note=e.target.value;
  document.querySelector("#billSave").onclick=saveBill;
  document.querySelector("#billRefresh").onclick=loadBillHistory;
  document.querySelector("#billPrint").onclick=()=>printBillData(currentBillData());
  document.querySelector("#billPrintBottom").onclick=()=>printBillData(currentBillData());
  document.querySelector("#billNew").onclick=()=>{
    if(billDraft.items.some(x=>x.name)&&!confirm("ล้างบิลที่กำลังทำอยู่?"))return;
    billDraft={customer_name:"",customer_phone:"",price_type:"RETAIL",items:[],discount:0,shipping:0,note:""};
    billLastSaved=null;renderBillingView()
  };

  renderBillItems();renderBillSummary();loadBillHistory();bindBillProductSearch();
  preloadBillProducts().then(rows=>{
    fillBillCategoryFilter();
    const el=document.querySelector("#billCacheStatus");
    if(el)el.textContent=`พร้อมค้นหา ${rows.length.toLocaleString("th-TH")} รายการ / ทุกหมวด`
  }).catch(e=>{
    const el=document.querySelector("#billCacheStatus");
    if(el)el.textContent="โหลดฐานสินค้าไม่สำเร็จ: "+e.message
  });
}
function ensureBillingNav(){const nav=document.querySelector("aside nav");if(!nav||nav.querySelector('[data-view="billing"]'))return;const btn=document.createElement("button");btn.className="nav";btn.dataset.view="billing";btn.textContent="เปิดบิล";const products=nav.querySelector('[data-view="products"]');const stores=nav.querySelector('[data-view="stores"]');if(stores)nav.insertBefore(btn,stores);else if(products?.nextSibling)nav.insertBefore(btn,products.nextSibling);else nav.appendChild(btn);btn.onclick=()=>render("billing")}
document.addEventListener("mousedown",e=>{if(!e.target.closest(".bill-customer-wrap"))document.querySelector("#billCustomerSuggestions")?.classList.add("hidden")});

const views={dashboard(){renderLiveDashboard()},products(){renderProductDatabaseView()},billing(){renderBillingView()},claims(){window.renderClaimsView?.()},analytics(){renderAnalyticsView(30)},stores(){renderStoreOverview()},categories(){title.textContent='หมวดสินค้า';subtitle.textContent='เพิ่ม แก้ไข เปิด-ปิด และเชื่อม Sheet Tab';content.innerHTML=`
<div class="cat-toolbar"><button class="primary" id="addCategory">+ เพิ่มหมวดสินค้า</button><button class="secondary" id="reloadCats">รีเฟรช</button></div>
<div class="panel"><h2>รายการหมวดสินค้า</h2><div id="catAdminRows">${categoryAdminRows()}</div></div>
<div id="categoryModal" class="modal hidden"><div class="modal-card">
  <div class="modal-head"><h2 id="modalTitle">เพิ่มหมวดสินค้า</h2><button id="closeModal" class="icon-btn">×</button></div>
  <form id="categoryForm">
    <input type="hidden" id="catRow">
    <div class="form-grid">
      <label>ชื่อหมวดภาษาไทย<input id="catTH" required></label>
      <label>ชื่อหมวดภาษาอังกฤษ<input id="catEN"></label>
      <label>รูปแบบรายการ
        <select id="catType">
          <option value="PRICE">รายการราคา</option>
          <option value="COMPATIBILITY">รายการรุ่น / Compatibility</option>\n          <option value="VISUAL_CATALOG">Visual Catalog / รูป + รุ่น + สี</option>
        </select>
        <small class="field-note">หมวดใหม่จะสร้าง Google Sheet ตามรูปแบบที่เลือก</small>
      </label>
      <label id="catTabField">Google Sheet Tab<select id="catTab"><option value="">-- ยังไม่เชื่อม --</option></select><small class="field-note">ใช้สำหรับสลับหมวดเดิมไปยัง Sheet Tab อื่น</small></label>
      <label>สถานะ<select id="catStatus"><option value="ACTIVE">เปิดใช้งาน</option><option value="INACTIVE">ปิดใช้งาน</option></select></label><label>หน้าตัวแทนจำหน่าย<select id="catDealerEnabled"><option value="TRUE">แสดงราคาตัวแทน</option><option value="FALSE">ซ่อนจากหน้าตัวแทน</option></select><small class="field-note">ถ้าปิด Card หมวดนี้จะไม่แสดงในหน้า Dealer</small></label>
      <label>ลำดับ<input id="catSort" type="number" min="1"></label>
      <label>รูปหมวด
        <div class="upload-field"><input id="catImage" placeholder="/assets/... หรือ https://..."><button type="button" class="library-btn" data-picker="image">เลือกจากคลัง</button><button type="button" class="upload-btn" data-kind="image">อัปโหลดรูป</button></div>
        <input id="imageFile" class="file-hidden" type="file" accept="image/png,image/jpeg,image/webp,image/gif">
        <div id="imagePreview" class="upload-preview"></div>
      </label>
      <label>ไฟล์ PDF
        <div class="upload-field"><input id="catPdf" placeholder="/assets/uploads/pdfs/..."><button type="button" class="library-btn" data-picker="pdf">เลือกจากคลัง</button><button type="button" class="upload-btn" data-kind="pdf">อัปโหลด PDF</button></div>
        <input id="pdfFile" class="file-hidden" type="file" accept="application/pdf"><input id="dealerPdfFile" class="file-hidden" type="file" accept="application/pdf">
        <div id="pdfPreview" class="upload-preview"></div>
      </label>
<label>PDF ราคาตัวแทนจำหน่าย
  <div class="upload-field">
    <input id="catDealerPdf" placeholder="เลือก PDF สำหรับหน้าตัวแทน">
    <button type="button" class="library-btn" data-picker="dealerPdf">เลือกจากคลัง</button>
    <button type="button" class="upload-btn dealer-pdf-upload">อัปโหลด PDF</button>
  </div>
  <div id="dealerPdfPreview" class="upload-preview"></div>
  <small class="field-note">ถ้าไม่เลือก PDF หน้าตัวแทนจะไม่แสดงปุ่ม PDF</small>
</label>
      <input id="catPrice" type="hidden">
    </div>
    <div class="form-actions"><button type="button" class="danger hidden" id="deleteCat">ลบหมวด</button><div class="spacer"></div><button type="button" class="secondary" id="cancelCat">ยกเลิก</button><button type="submit" class="primary">บันทึก</button></div>
    <div id="formMsg" class="form-msg"></div>
  </form>
</div></div>
<div id="libraryPicker" class="picker-modal hidden">
  <div class="picker-card">
    <div class="modal-head"><div><h2 id="pickerTitle">เลือกจากคลัง</h2><div class="muted" id="pickerSubtitle"></div></div><button type="button" id="closePicker" class="icon-btn">×</button></div>
    <div id="pickerBody" class="picker-body"><div class="empty">กำลังโหลด...</div></div>
  </div>
</div>`;
bindCategoryAdmin()},media(){renderMediaView()},pdf(){renderPdfView()},async sheet(){
    await loadCategoryApi();title.textContent='Google Sheet';subtitle.textContent='ตรวจสอบการเชื่อมหมวดสินค้ากับ Tab ใน Google Sheet';const s=sheetStatus();content.innerHTML=`<div class="sheet-tools"><button class="refresh-sheet" id="refreshSheet">รีเฟรชจาก Google Sheet</button><div class="sheet-counts">${badge(`เชื่อมแล้ว ${s.linked.length}`,"ok")} ${badge(`Tab ยังไม่ผูก ${s.unmapped.length}`,"wait")} ${badge(`Mapping หา Tab ไม่เจอ ${s.missing.length}`,"bad")}</div></div><div class="panel"><h2>Sheet Tabs</h2><div id="sheetRows">${sheetRows()}</div></div>${s.missing.length?`<div class="panel"><h2>Mapping ที่หา Tab ไม่เจอ</h2>${s.missing.map(t=>`<div class="sheet-row"><div class="grow"><b>${t}</b><div class="muted">ตรวจชื่อ Tab หรือแก้ Mapping</div></div>${badge("ไม่พบ Tab","bad")}</div>`).join("")}</div>`:""}`;document.querySelector("#refreshSheet")?.addEventListener("click",async()=>{sheetLoadState="idle";await Promise.all([loadSheetTabs(true),loadCategoryApi(true)]);views.sheet()})},
settings(){renderSettingsView()}
};
function rows(a){return a.length?a.map(x=>`<div class="row">${x.image?`<img class="thumb" src="${x.image}">`:'<div class="thumb"></div>'}<div class="grow"><b>${x.titleTH||x.titleEN||'-'}</b><div class="muted">${x.titleEN||''}</div></div><span class="tag">${x.sheetTab||sheetFromUrl(x.price_url)||'ยังไม่ผูก Sheet'}</span></div>`).join(''):'<div class="empty">ยังไม่มีข้อมูล</div>'}
function sheetFromUrl(u=''){try{return new URL(u,location.href).searchParams.get('tab')||''}catch{return''}}

function categoryAdminRows(){
  const arr=categoryApiData.length?categoryApiData:cats().map((x,i)=>({...x,__row:i+2}));
  if(!arr.length) return '<div class="empty">ยังไม่มีหมวดสินค้า</div>';
  return arr.map((x,i)=>`<div class="cat-admin-row" data-i="${i}" data-row="${esc(x.__row||"")}" draggable="true">\n    <div class="cat-order drag-handle" title="ลากเพื่อจัดลำดับ">⠿</div>
    ${x.image?`<img class="thumb" src="${esc(x.image)}">`:'<div class="thumb"></div>'}
    <div class="grow"><b>${esc(x.titleTH||x.titleEN||"-")}</b><div class="muted">${esc(x.titleEN||"")} · ${esc(x.sheetTab||sheetFromUrl(x.price_url)||"ยังไม่ผูก Sheet")}</div></div>
    ${activeText(x.status||"ACTIVE")?badge("เปิด","ok"):badge("ปิด","bad")} ${String(x.dealerEnabled??x.dealer_enabled??"TRUE").toUpperCase()==="FALSE"?badge("Dealer ปิด","bad"):badge("Dealer เปิด","ok")}
    <button class="edit-cat" data-i="${i}">แก้ไข</button>
  </div>`).join("");
}

async function handleUpload(file,kind){
  if(!file)return;
  const msg=document.querySelector("#formMsg"), btn=document.querySelector(`.upload-btn[data-kind="${kind}"]`);
  const old=btn.textContent;btn.disabled=true;btn.textContent="กำลังอัปโหลด...";msg.textContent="";
  try{
    const j=await uploadFile(file,kind);
    const input=document.querySelector(kind==="image"?"#catImage":"#catPdf");
    input.value=j.url;
    updateUploadPreview(kind,j.url);
    msg.classList.add("success");msg.textContent="อัปโหลดสำเร็จ";
  }catch(err){
    msg.classList.remove("success");msg.textContent="อัปโหลดไม่สำเร็จ: "+err.message;
  }finally{btn.disabled=false;btn.textContent=old}
}
function updateUploadPreview(kind,url){
  const box=document.querySelector(kind==="image"?"#imagePreview":kind==="dealerPdf"?"#dealerPdfPreview":"#pdfPreview");
  if(!box)return;
  if(!url){box.innerHTML="";return}
  box.innerHTML=kind==="image"?`<img src="${esc(url)}"><span>ไฟล์พร้อมใช้งาน</span>`:`<a href="${esc(url)}" target="_blank">เปิด PDF ที่อัปโหลด</a>`;
}


async function openLibraryPicker(kind){
  const modal=document.querySelector("#libraryPicker");
  const body=document.querySelector("#pickerBody");
  const titleEl=document.querySelector("#pickerTitle");
  const sub=document.querySelector("#pickerSubtitle");
  modal.classList.remove("hidden");
  titleEl.textContent=kind==="image"?"เลือกรูปจากคลัง":"เลือก PDF จากคลัง";
  sub.textContent=kind==="image"?"เลือกรูปแล้วระบบจะผูกเข้าหมวดทันทีในฟอร์ม":"เลือก PDF แล้วระบบจะผูกเข้าหมวดทันทีในฟอร์ม";
  body.innerHTML='<div class="empty">กำลังโหลด...</div>';

  try{
    if(kind==="image"){
      await loadMediaLibrary();
      if(!mediaFiles.length){
        body.innerHTML='<div class="empty">ยังไม่มีรูปในคลัง</div>';
      }else{
        body.innerHTML=`<div class="picker-grid">${mediaFiles.map(f=>`
          <button type="button" class="picker-image-item" data-url="${esc(f.url)}">
            <span class="picker-thumb"><img src="${esc(f.url)}" alt=""></span>
            <span class="picker-name">${esc(f.name||"รูป")}</span>
          </button>`).join("")}</div>`;
        body.querySelectorAll(".picker-image-item").forEach(b=>b.onclick=()=>{
          document.querySelector("#catImage").value=b.dataset.url;
          updateUploadPreview("image",b.dataset.url);
          closeLibraryPicker();
        });
      }
    }else{
      await loadPdfLibrary();
      if(!pdfFiles.length){
        body.innerHTML='<div class="empty">ยังไม่มี PDF ในคลัง</div>';
      }else{
        body.innerHTML=`<div class="picker-pdf-list">${pdfFiles.map(f=>`
          <button type="button" class="picker-pdf-item" data-url="${esc(f.url)}">
            <span class="picker-pdf-icon">PDF</span>
            <span class="picker-pdf-text"><b>${esc(f.name||"PDF")}</b><small>${formatBytes(f.size)}</small></span>
            <span class="picker-select">เลือก</span>
          </button>`).join("")}</div>`;
        body.querySelectorAll(".picker-pdf-item").forEach(b=>b.onclick=()=>{
          const target=kind==="dealerPdf"?"#catDealerPdf":"#catPdf";
          document.querySelector(target).value=b.dataset.url;
          updateUploadPreview(kind==="dealerPdf"?"dealerPdf":"pdf",b.dataset.url);
          closeLibraryPicker();
        });
      }
    }
  }catch(err){
    body.innerHTML=`<div class="api-needed">โหลดคลังไม่สำเร็จ: ${esc(err.message||err)}</div>`;
  }
}
function closeLibraryPicker(){
  document.querySelector("#libraryPicker")?.classList.add("hidden");
}

function bindCategoryAdmin(){
  document.querySelector("#addCategory")?.addEventListener("click",()=>openCategoryModal());
  document.querySelector("#reloadCats")?.addEventListener("click",async()=>{sheetLoadState="idle";await Promise.all([loadCategoryApi(true),loadSheetTabs(true)]);views.categories()});
  document.querySelectorAll(".edit-cat").forEach(b=>b.addEventListener("click",()=>openCategoryModal(categoryApiData[Number(b.dataset.i)])));
  bindCategoryDragSort();
}
function bindCategoryDragSort(){
  const list=document.querySelector(".cat-admin-list");
  const rows=[...document.querySelectorAll(".cat-admin-row")];
  if(!rows.length)return;
  let dragging=null;
  rows.forEach(row=>{
    row.addEventListener("dragstart",e=>{dragging=row;row.classList.add("dragging");e.dataTransfer.effectAllowed="move"});
    row.addEventListener("dragend",()=>{row.classList.remove("dragging");dragging=null;saveCurrentCategoryOrder()});
    row.addEventListener("dragover",e=>{
      e.preventDefault();if(!dragging||dragging===row)return;
      const rect=row.getBoundingClientRect(),after=e.clientY>rect.top+rect.height/2;
      row.parentNode.insertBefore(dragging,after?row.nextSibling:row);
    });
    row.addEventListener("touchstart",()=>row.classList.add("touch-ready"),{passive:true});
  });
}
let categoryOrderSaving=false;
async function saveCurrentCategoryOrder(){
  if(categoryOrderSaving)return;
  const rows=[...document.querySelectorAll(".cat-admin-row")].map((el,i)=>({row:Number(el.dataset.row||0),sort:i+1})).filter(x=>x.row>=2);
  if(!rows.length)return;
  categoryOrderSaving=true;
  const msg=document.querySelector("#categoryOrderMsg");if(msg)msg.textContent="กำลังบันทึกลำดับ...";
  try{
    await saveCategoryOrder(rows);
    await loadCategoryApi();
    if(msg){msg.className="media-msg success";msg.textContent="บันทึกลำดับแล้ว"}
  }catch(err){
    if(msg){msg.className="media-msg error";msg.textContent="บันทึกลำดับไม่สำเร็จ: "+err.message}
  }finally{categoryOrderSaving=false}
}
async function openCategoryModal(x=null){
  const modal=document.querySelector("#categoryModal"), del=document.querySelector("#deleteCat");
  modal.classList.remove("hidden");
  document.querySelector("#modalTitle").textContent=x?"แก้ไขหมวดสินค้า":"เพิ่มหมวดสินค้า";
  document.querySelector("#catRow").value=x?.__row||"";
  document.querySelector("#catTH").value=x?.titleTH||"";
  document.querySelector("#catEN").value=x?.titleEN||"";
  const catTypeEl=document.querySelector("#catType");
  {
    const t=String(x?.categoryType||"PRICE").toUpperCase();
    catTypeEl.value=["PRICE","COMPATIBILITY","VISUAL_CATALOG"].includes(t)?t:"PRICE";
  }
  catTypeEl.disabled=!!x?.__row;
  const tabField=document.querySelector("#catTabField"), tabSelect=document.querySelector("#catTab");
  if(x){
    tabField.classList.remove("hidden");
    await loadSheetTabs();
    const currentTab=x?.sheetTab||sheetFromUrl(x?.price_url)||"";
    const allTabs=[...new Set([currentTab,...sheetTabs].filter(Boolean))];
    tabSelect.innerHTML='<option value="">-- ยังไม่เชื่อม --</option>'+allTabs.map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join("");
    tabSelect.value=currentTab;
  }else{
    tabField.classList.add("hidden");
    tabSelect.innerHTML='<option value="">-- สร้าง Tab อัตโนมัติ --</option>';
    tabSelect.value="";
  }
  document.querySelector("#catStatus").value=(x?.status||"ACTIVE").toUpperCase()==="ACTIVE"?"ACTIVE":"INACTIVE";document.querySelector("#catDealerEnabled").value=String(x?.dealerEnabled??x?.dealer_enabled??"TRUE").toUpperCase()==="FALSE"?"FALSE":"TRUE";
  document.querySelector("#catSort").value=x?.sort||"";
  document.querySelector("#catImage").value=x?.image||"";
  document.querySelector("#catPdf").value=x?.pdf_url||"";
  document.querySelector("#catDealerPdf").value=x?.dealer_pdf_url||"";
  document.querySelector("#catPrice").value=x?.price_url||"";
  updateUploadPreview("image",x?.image||"");updateUploadPreview("pdf",x?.pdf_url||"");
  document.querySelectorAll(".upload-btn").forEach(btn=>btn.onclick=()=>document.querySelector(btn.dataset.kind==="image"?"#imageFile":"#pdfFile").click());
  document.querySelector(".dealer-pdf-upload")?.addEventListener("click",()=>document.querySelector("#dealerPdfFile")?.click());
  document.querySelectorAll(".library-btn").forEach(btn=>btn.onclick=()=>openLibraryPicker(btn.dataset.picker));
  document.querySelector("#closePicker").onclick=closeLibraryPicker;
  document.querySelector("#libraryPicker").onclick=e=>{if(e.target.id==="libraryPicker")closeLibraryPicker()};
  document.querySelector("#imageFile").onchange=e=>handleUpload(e.target.files[0],"image");
  document.querySelector("#pdfFile").onchange=e=>handleUpload(e.target.files[0],"pdf");
  document.querySelector("#dealerPdfFile").onchange=async e=>{
    const file=e.target.files[0]; if(!file)return;
    const result=await uploadFile(file,"pdf");
    document.querySelector("#catDealerPdf").value=result.url;
    updateUploadPreview("dealerPdf",result.url);
    e.target.value="";
  };
  del.classList.toggle("hidden",!x?.__row);
  const close=()=>modal.classList.add("hidden");
  document.querySelector("#closeModal").onclick=close;document.querySelector("#cancelCat").onclick=close;
  document.querySelector("#categoryForm").onsubmit=async e=>{
    e.preventDefault();const msg=document.querySelector("#formMsg");msg.textContent="กำลังบันทึก...";
    try{
      const tab=document.querySelector("#catTab").value;
      let price=document.querySelector("#catPrice").value.trim();
      if(tab && !price) price=`price_sheet.html?tab=${encodeURIComponent(tab)}`;
      await saveCategory({
        __row:document.querySelector("#catRow").value,
        titleTH:document.querySelector("#catTH").value.trim(),
        titleEN:document.querySelector("#catEN").value.trim(),
        categoryType:document.querySelector("#catType").value,
        sheetTab:tab,
        status:document.querySelector("#catStatus").value,
        dealerEnabled:document.querySelector("#catDealerEnabled").value,
        sort:document.querySelector("#catSort").value,
        image:document.querySelector("#catImage").value.trim(),
        pdf_url:document.querySelector("#catPdf").value.trim(),
        dealer_pdf_url:document.querySelector("#catDealerPdf").value.trim(),
        price_url:price,
        autoCreate:document.querySelector("#catRow").value?"0":"1"
      });
      await loadCategoryApi();close();views.categories();
    }catch(err){msg.textContent="บันทึกไม่สำเร็จ: "+err.message}
  };
  del.onclick=async()=>{
    if(!confirm("ลบหมวดนี้ออกจาก Sheet categories ใช่หรือไม่?"))return;
    const msg=document.querySelector("#formMsg");msg.textContent="กำลังลบ...";
    try{await deleteCategoryRow(document.querySelector("#catRow").value);await loadCategoryApi();close();views.categories()}catch(err){msg.textContent="ลบไม่สำเร็จ: "+err.message}
  };
}

function render(v){if(v!=="dashboard")dashboardRunId++;document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.view===v));if(typeof views[v]==='function'){views[v]()}else{console.error('Unknown admin view:',v)}};ensureAnalyticsNav();ensureStoreAccessNav();ensureProductDbNav();ensureBillingNav();(function(){const nav=document.querySelector("aside nav");if(!nav||nav.querySelector('[data-view="claims"]'))return;const btn=document.createElement("button");btn.className="nav";btn.dataset.view="claims";btn.textContent="บันทึกของเคลม";const billing=nav.querySelector('[data-view="billing"]');if(billing)billing.after(btn);else nav.appendChild(btn)})();document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>render(b.dataset.view));load();

async function openCompanyCN(b,btn){
 const id=b.id||billHistory.find(x=>x.bill_no===b.bill_no)?.id;if(!id){alert("ไม่พบรหัสบิล กรุณาโหลดประวัติใหม่");return}
 btn.disabled=true;btn.textContent="กำลังดึงต้นทุน...";
 try{
 const j=await billApi("adminCompanyCN",{id});const d=j.data;if(!d||!Array.isArray(d.items))throw Error("API ไม่ส่งรายการ CN บริษัท");
 document.querySelector("#companyCNOverlay")?.remove();const ov=document.createElement("div");ov.id="companyCNOverlay";ov.className="bill-detail-overlay";ov.style.zIndex="99999";
 ov.innerHTML='<div class="bill-detail-card"><div class="bill-detail-head"><div><h2>CN บริษัท</h2><small>อ้างอิง '+esc(d.source_bill_no)+'</small></div><button class="icon-btn" data-close>×</button></div><div class="bill-detail-items">'+d.items.map((x,i)=>'<div><span><b>'+esc(x.name)+'</b><small>'+esc(x.category)+' · '+esc(x.brand)+'</small></span><span style="display:flex;align-items:center;gap:6px;justify-content:flex-end">'+money(x.qty)+' × <input data-cn-cost="'+i+'" type="number" min="0" step="0.01" inputmode="decimal" aria-label="ต้นทุน '+esc(x.name)+'" placeholder="ใส่ทุน" value="'+esc(x.cost_price==null?'':x.cost_price)+'" style="width:85px;max-width:100%;padding:6px;border:1px solid #ccc;border-radius:6px;text-align:right"></span><strong data-cn-line="'+i+'">—</strong></div>').join("")+'</div><div class="bill-detail-summary"><div class="total"><span>ยอด CN บริษัท</span><strong data-cn-total>—</strong></div></div><p data-cn-status></p><div class="bill-detail-actions"><button class="primary" data-print disabled>พิมพ์ / บันทึก PDF</button><button class="secondary" data-close>ปิด</button></div></div>';
 document.body.appendChild(ov);ov.querySelectorAll("[data-close]").forEach(x=>x.onclick=()=>ov.remove());const inputs=[...ov.querySelectorAll("[data-cn-cost]")];const printBtn=ov.querySelector("[data-print]");
 const recalc=()=>{let cents=0,missing=0;inputs.forEach((el,i)=>{const x=d.items[i],v=el.value.trim(),n=Number(v);const ok=v!==""&&el.validity.valid&&Number.isFinite(n)&&n>=0; x.cost_price=ok?n:null;x.line_total=ok?Math.round(n*Number(x.qty)*100)/100:null;if(ok)cents+=Math.round(x.line_total*100);else missing++;el.style.borderColor=ok?"#ccc":"#e5a000";ov.querySelector('[data-cn-line="'+i+'"]').textContent=ok?money(x.line_total)+" ฿":"—";});d.total=cents/100;d.missing_cost_count=missing;ov.querySelector("[data-cn-total]").textContent=money(d.total)+" ฿";ov.querySelector("[data-cn-status]").textContent=missing?"กรอกต้นทุนอีก "+missing+" รายการ (ยอดรวมเฉพาะรายการที่ครบ)":"แก้ต้นทุนได้เฉพาะเอกสารนี้ ไม่เปลี่ยน Google Sheet หรือบิลเดิม";printBtn.disabled=missing>0||!inputs.length;};inputs.forEach(el=>el.addEventListener("input",recalc));recalc();
 printBtn.onclick=()=>{recalc();if(printBtn.disabled)return;
 const w=window.open("","_blank");if(!w){alert("กรุณาอนุญาตป๊อปอัป");return}
 w.document.write('<!doctype html><html lang="th"><meta charset="utf-8"><title>CN บริษัท '+esc(d.source_bill_no)+'</title><style>@page{size:A4;margin:15mm}body{font:14px Tahoma,Arial,sans-serif;color:#111}table{width:100%;border-collapse:collapse}td,th{border-bottom:1px solid #ccc;padding:9px;text-align:left}td:nth-child(n+2),th:nth-child(n+2){text-align:right}</style><h1>LEEPLUS — CN บริษัท</h1><p>อ้างอิงบิล '+esc(d.source_bill_no)+' · วันที่ '+esc(billTodayLocal())+'</p><table><thead><tr><th>สินค้า</th><th>จำนวน</th><th>ต้นทุน</th><th>รวม</th></tr></thead><tbody>'+d.items.map(x=>'<tr><td>'+esc([x.category,x.brand,x.name].filter(Boolean).join(" · "))+'</td><td>'+money(x.qty)+'</td><td>'+money(x.cost_price)+'</td><td>'+money(x.line_total)+'</td></tr>').join("")+'</tbody></table><h2 style="text-align:right">รวม '+money(d.total)+' บาท</h2></html>');w.document.close();w.focus();setTimeout(()=>w.print(),250);
 };
 }catch(e){alert("เปิด CN บริษัทไม่สำเร็จ: "+e.message)}finally{btn.disabled=false;btn.textContent="CN บริษัท"}
}
