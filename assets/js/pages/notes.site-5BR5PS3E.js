import{a as l}from"../chunks/chunk-HN47OF53.js";import{b as d}from"../chunks/chunk-OCI2CMAQ.js";import"../chunks/chunk-36I6G5T3.js";import"../chunks/chunk-GUCTIQEW.js";import"../chunks/chunk-62WNAX6Q.js";import"../chunks/chunk-EI6B6FHA.js";import"../chunks/chunk-E236XEKG.js";import"../chunks/chunk-S4WOYMKB.js";import"../chunks/chunk-RB4BLVU5.js";var r="/notes",c=async({omega:t})=>{let s={$form:document.getElementById("notes-form"),$list:document.getElementById("notes-list"),$empty:document.getElementById("notes-empty")};s.$list.addEventListener("click",async n=>{let e=n.target.closest("[data-note-delete]");if(e){e.disabled=!0;try{await t.request(r,{method:"DELETE",body:{id:e.dataset.noteDelete}}),await o({omega:t,...s})}catch(i){e.disabled=!1,t.utilities.showNotification(i.message,{type:"danger"})}}}),new l(t,s.$form,{resetOnSuccess:!0,warnOnUnsavedChanges:!1}).on("submit",async({data:n})=>{await t.request(r,{method:"POST",body:{text:n.text}}),await o({omega:t,...s})}),t.auth.listen(({user:n},e)=>{t.bindings.update({notes:{created:n.notes?.created||0}}),e?.user.uid!==n.uid&&(s.$list.replaceChildren(),s.$empty.hidden=!0,n.authenticated&&o({omega:t,...s}).catch(i=>t.utilities.showNotification(i.message,{type:"danger"})))})};async function o({omega:t,$list:s,$empty:a}){let{uid:n}=t.auth.user,{notes:e}=await t.request(`${r}?limit=20`);return t.auth.user.uid===n&&u({omega:t,$list:s,$empty:a,notes:e}),e}function u({omega:t,$list:s,$empty:a,notes:n}){let{escapeHTML:e}=t.utilities;s.innerHTML=n.map(i=>`
    <li class="notes-list__item">
      <div>
        <span class="notes-list__text">${e(i.text)}</span>
        <small class="notes-list__date">${e(new Date(i.metadata.created.timestamp).toLocaleString())}</small>
      </div>
      <button type="button" class="btn btn-sm btn-outline-adaptive" data-note-delete="${e(i.id)}">Delete</button>
    </li>
  `).join(""),a.hidden=n.length>0}d(c);
//# sourceMappingURL=notes.site-5BR5PS3E.js.map
