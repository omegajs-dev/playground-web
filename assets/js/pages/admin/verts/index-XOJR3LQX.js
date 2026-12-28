import{a as L}from"../../../chunks/chunk-2UNOWD57.js";import{a as k}from"../../../chunks/chunk-O54Y27HX.js";import{b as E}from"../../../chunks/chunk-LK3ZNQAT.js";import{b as $}from"../../../chunks/chunk-4VNMUX3F.js";import{w as l}from"../../../chunks/chunk-F3HTO4QX.js";import"../../../chunks/chunk-SE3S7FNX.js";import"../../../chunks/chunk-E236XEKG.js";import"../../../chunks/chunk-S4WOYMKB.js";import"../../../chunks/chunk-RB4BLVU5.js";var c=null,p=null,a=[],F=100,U=k(),x=()=>new Promise(async function(t){await l.dom.ready();let{authenticated:e}=await l.auth.getUser();return e&&(D(),h()),t()});function D(){let t=document.getElementById("btn-refresh-verts");t&&t.addEventListener("click",()=>h());let e=document.getElementById("btn-new-vert");e&&e.addEventListener("click",()=>I(null))}async function h(){let t=U(),e=[],n=null;j();try{do{let s=new URL(`${l.getApiUrl()}/omega/verts`);s.searchParams.set("limit",F),n&&s.searchParams.set("startAfter",n);let o=await l.request(s.toString(),{method:"GET",timeout:3e4,tries:1,log:!0});if(!t())return;e.push(...Array.isArray(o?.verts)?o.verts:[]),n=o?.nextCursor||null}while(n);if(a=e,v(),a.length===0){b("No verts yet");return}y()}catch(s){console.error("Failed to load verts:",s),t()&&b(`Failed to load verts: ${s.message||"Unknown error"}`)}}function v(){let t=a.filter(e=>e.enabled!==!1).length;f("stat-total-verts",a.length),f("stat-enabled-verts",t),f("stat-disabled-verts",a.length-t)}function f(t,e){let n=document.getElementById(t);n&&(n.textContent=String(e))}function y(){let t=document.getElementById("verts-loading"),e=document.getElementById("verts-empty"),n=document.getElementById("verts-table"),s=document.getElementById("verts-tbody"),o=document.getElementById("verts-footer"),d=document.getElementById("verts-count");t&&t.classList.add("d-none"),e&&e.classList.add("d-none"),n&&n.classList.remove("d-none"),o&&o.classList.remove("d-none"),s&&(s.innerHTML=""),a.forEach(u=>{s.appendChild(T(u))}),d&&(d.textContent=`${a.length} vert${a.length!==1?"s":""} in inventory`)}function T(t){let e=l.utilities.escapeHTML,n=t.enabled!==!1,s="\u2014";try{s=new URL(t.link).host}catch{s=t.link||"\u2014"}let o=[].concat(t.targeting?.sites||[],t.targeting?.categories||[],t.targeting?.keywords||[]).filter(Boolean),d=o.slice(0,3).map(r=>`<span class="omega-chip">${e(String(r))}</span>`).join(" "),u=o.length>3?` <span class="text-muted small">+${o.length-3}</span>`:"",w=t.whitelist?.length||t.blacklist?.length?`<div class="text-muted mt-1" style="font-size: 0.7rem;">WL ${t.whitelist?.length||0} \xB7 BL ${t.blacklist?.length||0}</div>`:"",S=o.length?`${d}${u}${w}`:`<span class="text-muted small">\u2014</span>${w}`,C=n?'<span class="omega-status"><span class="omega-dot omega-dot--ok"></span>Enabled</span>':'<span class="omega-status"><span class="omega-dot"></span>Disabled</span>',m=document.createElement("tr");return m.innerHTML=`
    <td>
      <div class="d-flex align-items-center gap-2">
        <span class="omega-icon-chip omega-icon-chip--neutral"><i class="fa-solid fa-rectangle-list fa-sm"></i></span>
        <div class="min-w-0">
          <div class="text-truncate fw-semibold" style="max-width: 220px;">${e(t.title||"Untitled")}</div>
          <div class="font-monospace text-muted text-truncate" style="max-width: 220px; font-size: 0.7rem;">${e(t.id||"")}</div>
        </div>
      </div>
    </td>
    <td class="text-muted small">${e(s)}</td>
    <td>${S}</td>
    <td class="text-muted small">${e(String(t.weight||1))}</td>
    <td>${C}</td>
    <td>
      <div class="dropdown">
        <button class="omega-iconbtn" type="button" data-bs-toggle="dropdown" aria-label="Vert actions">
          <i class="fa-solid fa-ellipsis-vertical fa-sm"></i>
        </button>
        <ul class="dropdown-menu dropdown-menu-end">
          <li><a class="dropdown-item small btn-edit-vert" href="#">
            <i class="fa-solid fa-pen fa-sm me-2"></i>
            Edit vert
          </a></li>
          <li><a class="dropdown-item small btn-toggle-vert" href="#">
            ${n?'<i class="fa-solid fa-toggle-off fa-sm me-2"></i> Disable vert':'<i class="fa-solid fa-toggle-on fa-sm me-2"></i> Enable vert'}
          </a></li>
          <li><hr class="dropdown-divider"></li>
          <li><a class="dropdown-item small text-danger btn-delete-vert" href="#">
            <i class="fa-solid fa-trash fa-sm me-2"></i>
            Delete vert
          </a></li>
        </ul>
      </div>
    </td>
  `,m.querySelector(".btn-edit-vert").addEventListener("click",r=>{r.preventDefault(),I(t)}),m.querySelector(".btn-toggle-vert").addEventListener("click",r=>{r.preventDefault(),P(t)}),m.querySelector(".btn-delete-vert").addEventListener("click",r=>{r.preventDefault(),q(t)}),m}function I(t){let e=document.getElementById("vert-editor-modal-label");e&&(e.textContent=t?"Edit vert":"New vert"),c?c.reset():A(),p=t?.id||null,i("vert-enabled",t?t.enabled!==!1:!0),i("vert-title",t?.title||""),i("vert-description",t?.description||""),i("vert-button",t?.button||""),i("vert-weight",t?.weight||1),i("vert-link",t?.link||""),i("vert-image",t?.image||""),i("vert-footer",t?.footer||""),i("vert-targeting-sites",(t?.targeting?.sites||[]).join(", ")),i("vert-targeting-categories",(t?.targeting?.categories||[]).join(", ")),i("vert-targeting-keywords",(t?.targeting?.keywords||[]).join(", ")),i("vert-whitelist",(t?.whitelist||[]).join(", ")),i("vert-blacklist",(t?.blacklist||[]).join(", ")),new bootstrap.Modal(document.getElementById("vert-editor-modal")).show()}function i(t,e){let n=document.getElementById(t);n&&(n.type==="checkbox"?n.checked=e===!0:n.value=e)}function A(){c=new E(l,"#vert-editor-form",{allowResubmit:!0,submittingText:"Saving..."});let t=L(c,"vert-editor-modal");c.$form.addEventListener("reset",()=>{p=null}),c.on("submit",async({data:e})=>{let n=e?.vert||{},s=p,o=t(),d={enabled:!!n.enabled,title:(n.title||"").trim(),description:(n.description||"").trim(),button:(n.button||"").trim(),link:(n.link||"").trim(),image:(n.image||"").trim(),footer:(n.footer||"").trim(),weight:parseInt(n.weight,10)||1,targeting:{sites:g(n.targeting?.sites),categories:g(n.targeting?.categories),keywords:g(n.targeting?.keywords)},whitelist:g(n.whitelist),blacklist:g(n.blacklist)};s&&(d.id=s),await l.request("/omega/verts",{method:s?"PUT":"POST",timeout:3e4,tries:1,log:!0,body:d}),o(),c.showSuccess(s?"Vert updated":"Vert created"),await h()})}function g(t){return String(t||"").split(",").map(e=>e.trim()).filter(Boolean)}async function P(t){let e=t.enabled===!1;try{await l.request("/omega/verts",{method:"PUT",timeout:3e4,tries:1,log:!0,body:{id:t.id,enabled:e}}),t.enabled=e,v(),y()}catch(n){console.error("Failed to update vert:",n),alert(`Failed to ${e?"enable":"disable"} vert: ${n.message||"Unknown error"}`)}}async function q(t){if(confirm(`Delete vert "${t.title||t.id}"?

It will stop serving immediately and cannot be recovered.`))try{await l.request("/omega/verts",{method:"DELETE",timeout:3e4,tries:1,log:!0,body:{id:t.id}}),a=a.filter(e=>e.id!==t.id),v(),a.length===0?b("No verts yet"):y()}catch(e){console.error("Failed to delete vert:",e),alert(`Failed to delete vert: ${e.message||"Unknown error"}`)}}function j(){B();let t=document.getElementById("verts-loading");t&&t.classList.remove("d-none")}function b(t){B();let e=document.getElementById("verts-empty");e&&(e.classList.remove("d-none"),e.textContent=t||"No verts yet")}function B(){["verts-loading","verts-empty"].forEach(n=>{let s=document.getElementById(n);s&&s.classList.add("d-none")});let t=document.getElementById("verts-table"),e=document.getElementById("verts-footer");t&&t.classList.add("d-none"),e&&e.classList.add("d-none")}$(x);
//# sourceMappingURL=index-XOJR3LQX.js.map
