import{b as c}from"../chunks/chunk-LK3ZNQAT.js";import{b as d}from"../chunks/chunk-4VNMUX3F.js";import"../chunks/chunk-F3HTO4QX.js";import"../chunks/chunk-SE3S7FNX.js";import"../chunks/chunk-E236XEKG.js";import"../chunks/chunk-S4WOYMKB.js";import"../chunks/chunk-RB4BLVU5.js";var r="/notes",l=async({omega:t})=>{let s={$form:document.getElementById("notes-form"),$list:document.getElementById("notes-list"),$empty:document.getElementById("notes-empty")},i=e=>t.utilities.showNotification(e.message,{type:"danger"});s.$list.addEventListener("click",async e=>{let n=e.target.closest("[data-note-delete]");if(n){n.disabled=!0;try{await t.request(r,{method:"DELETE",body:{id:n.dataset.noteDelete}}),await o({omega:t,...s}).catch(i)}catch(u){n.disabled=!1,i(u)}}}),new c(t,s.$form,{resetOnSuccess:!0}).on("submit",async({data:e})=>{await t.request(r,{method:"POST",body:{text:e.text}}),await o({omega:t,...s}).catch(i)}),t.auth.listen(({user:e},n)=>{t.bindings.update({notes:{created:e.notes?.created||0}}),n?.user.uid!==e.uid&&(s.$list.replaceChildren(),s.$empty.hidden=!0,e.authenticated&&o({omega:t,...s}).catch(i))})};async function o({omega:t,$list:s,$empty:i}){let{authenticated:a,uid:e}=await t.auth.getUser();if(!a)return[];let{notes:n}=await t.request(`${r}?limit=20`);return(await t.auth.getUser()).uid===e&&m({omega:t,$list:s,$empty:i,notes:n}),n}function m({omega:t,$list:s,$empty:i,notes:a}){let{escapeHTML:e}=t.utilities;s.innerHTML=a.map(n=>`
    <li class="notes-list__item">
      <div>
        <span class="notes-list__text">${e(n.text)}</span>
        <small class="notes-list__date">${e(new Date(n.metadata.created.timestamp).toLocaleString())}</small>
      </div>
      <button type="button" class="btn btn-sm btn-outline-adaptive" data-note-delete="${e(n.id)}">Delete</button>
    </li>
  `).join(""),i.hidden=a.length>0}d(l);
//# sourceMappingURL=notes.site-6J3AJSBB.js.map
