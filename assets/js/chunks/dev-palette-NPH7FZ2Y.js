import{a as j}from"./chunk-D2POHMN6.js";import{d as N,e as A,s as T,w as v}from"./chunk-F3HTO4QX.js";import{c as O}from"./chunk-SE3S7FNX.js";import"./chunk-E236XEKG.js";import{e as L}from"./chunk-S4WOYMKB.js";import"./chunk-RB4BLVU5.js";var z=`
.omega-devbar-tab {
  position: fixed;
  top: 50%;
  right: 0;
  z-index: 2000;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 3.25rem;
  padding: 0;
  color: #1a1a19;
  background: #facc15;
  border: 1px solid rgba(0, 0, 0, 0.25);
  border-right: 0;
  border-radius: 12px 0 0 12px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22);
  transition: width 140ms ease, background 140ms ease;
}
.omega-devbar-tab:hover { background: #fde047; width: 3.125rem; }
.omega-devbar {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 2001;
  width: min(20rem, 90vw);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.125rem 1.125rem 1.5rem;
  overflow-y: auto;
  color: var(--omega-ink, #1a1a19);
  background: var(--omega-surface, #fff);
  border-left: 1px solid var(--omega-line, #e8e8e6);
  box-shadow: -18px 0 44px rgba(0, 0, 0, 0.14);
  transform: translateX(100%);
  transition: transform 180ms ease;
}
.omega-devbar[data-open="true"] { transform: translateX(0); }
.omega-devbar__head { display: flex; align-items: center; gap: 0.5rem; }
.omega-devbar__badge {
  padding: 0.1875rem 0.5rem;
  font: 700 0.625rem/1 var(--omega-font-ui, system-ui);
  letter-spacing: 0.12em;
  color: #1a1a19;
  background: #facc15;
  border-radius: 4px;
}
.omega-devbar__title { font-weight: 650; font-size: 0.875rem; }
.omega-devbar__close {
  margin-left: auto;
  padding: 0.125rem 0.5rem;
  font-size: 0.875rem;
  color: var(--omega-ink-muted, #6d6d6c);
  background: transparent;
  border: 1px solid var(--omega-line, #e8e8e6);
  border-radius: 6px;
  cursor: pointer;
}
.omega-devbar__label {
  font: 650 0.625rem/1 var(--omega-font-ui, system-ui);
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--omega-ink-faint, #a1a19e);
}
.omega-devbar__who {
  padding: 0.5rem 0.625rem;
  font-size: 0.8125rem;
  background: var(--omega-surface-2, #ececeb);
  border: 1px solid var(--omega-line, #e8e8e6);
  border-radius: 8px;
  overflow-wrap: anywhere;
  white-space: pre-line;
}
.omega-devbar__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.375rem; }
.omega-devbar__btn {
  padding: 0.4375rem 0.5rem;
  font-size: 0.78125rem;
  text-align: center;
  text-decoration: none;
  color: var(--omega-ink, #1a1a19);
  background: var(--omega-surface, #fff);
  border: 1px solid var(--omega-line-strong, #d8d8d5);
  border-radius: 8px;
  cursor: pointer;
}
.omega-devbar__btn:hover { background: var(--omega-surface-2, #ececeb); }
.omega-devbar__btn[data-busy="true"],
.omega-devbar__select[data-busy="true"] { opacity: 0.55; pointer-events: none; }
.omega-devbar__toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4375rem 0.5rem;
  font-size: 0.78125rem;
  background: var(--omega-surface, #fff);
  border: 1px solid var(--omega-line-strong, #d8d8d5);
  border-radius: 8px;
  cursor: pointer;
}
.omega-devbar__section { display: flex; flex-direction: column; gap: 0.375rem; }
.omega-devbar__extras { display: contents; }
.omega-devbar__fields { display: flex; flex-direction: column; gap: 0.375rem; }
.omega-devbar__field { display: flex; flex-direction: column; gap: 0.1875rem; }
.omega-devbar__field-label {
  font-size: 0.6875rem;
  color: var(--omega-ink-muted, #6d6d6c);
}
.omega-devbar__select {
  padding: 0.3125rem 1.75rem 0.3125rem 0.5rem;
  font-size: 0.78125rem;
  color: var(--omega-ink, #1a1a19);
  background: var(--omega-surface, #fff);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%236d6d6c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.5rem center;
  background-size: 0.625rem auto;
  border: 1px solid var(--omega-line-strong, #d8d8d5);
  border-radius: 6px;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
}
.omega-devbar__select:focus-visible {
  outline: 2px solid var(--omega-accent, currentColor);
  outline-offset: 2px;
}
`;var R=new Map;function P(){return[...R.values()].filter(t=>t.appliesTo())}var I='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M288 0L128 0C110.3 0 96 14.3 96 32s14.3 32 32 32L128 215.5 7.5 426.3C2.6 435 0 444.7 0 454.7 0 486.4 25.6 512 57.3 512l333.4 0c31.6 0 57.3-25.6 57.3-57.3 0-10-2.6-19.8-7.5-28.4L320 215.5 320 64c17.7 0 32-14.3 32-32S337.7 0 320 0L288 0zM192 215.5l0-151.5 64 0 0 151.5c0 11.1 2.9 22.1 8.4 31.8l41.6 72.7-164 0 41.6-72.7c5.5-9.7 8.4-20.6 8.4-31.8z"/></svg>';function S(t,n,a=""){let s=t.createElement("button");return s.type="button",s.className=`omega-devbar__btn ${a}`.trim(),s.textContent=n,s.style.marginTop="0.375rem",s.style.width="100%",s}function C(t,n,a,s){let e=t.createElement("div");e.className="omega-devbar__section",e.dataset.section=n;let l=t.createElement("div");return l.className="omega-devbar__label",l.textContent=a,e.append(l,s),e}function D(t,{buildAccount:n,sections:a=[],styles:s=""}={}){let e=document;if(e.querySelector(".omega-devbar-tab"))return;let l=e.createElement("style");l.textContent=`${z}${s}`,e.head.appendChild(l);let m=e.createElement("button");m.type="button",m.className="omega-devbar-tab",m.innerHTML=I,m.setAttribute("aria-label","Open the dev palette"),m.title="Dev palette";let o=e.createElement("aside");o.className="omega-devbar",o.setAttribute("aria-label","Dev palette");let g=e.createElement("div");g.className="omega-devbar__head";let d=e.createElement("span");d.className="omega-devbar__badge",d.textContent="DEV";let b=e.createElement("span");b.className="omega-devbar__title",b.textContent="Palette";let c=e.createElement("button");c.type="button",c.className="omega-devbar__close",c.textContent="\u2715",c.setAttribute("aria-label","Close the dev palette"),g.append(d,b,c);let f=e.createElement("div");f.className="omega-devbar__who";let _=e.createElement("span");_.textContent="Checking auth\u2026",f.append(_);let w=S(e,"Sign out","omega-signout"),k=a.map(r=>({...r,node:r.buildNode(e)})),E=r=>k.filter(p=>!!p.last===r).map(p=>C(e,p.id,p.title,p.node)),x=()=>{k.forEach(r=>{let p=r.buildNode(e);p!==r.node&&(r.node.replaceWith(p),r.node=p)})},i=e.createElement("div");i.className="omega-devbar__extras",o.append(g,C(e,"auth","Signed in as",f),w,...E(!1),i,...E(!0));let u=new Set,h=()=>{P().forEach(r=>{if(u.has(r.id))return;u.add(r.id);let p=r.buildNode(e),$=o.querySelector(`[data-section="${CSS.escape(r.id)}"]`);$?$.append(p):i.append(C(e,r.id,r.title,p))})},y=r=>{o.dataset.open=String(r),m.style.display=r?"none":"",r&&(x(),h())};m.addEventListener("click",()=>y(!0)),c.addEventListener("click",()=>y(!1)),e.addEventListener("keydown",r=>{r.key==="Escape"&&o.dataset.open==="true"&&y(!1)}),e.body.append(m,o),w.before(...n?n(o):[S(e,"Switch account","omega-signin")]),t.auth.listen(({user:{email:r,plan:p}})=>{_.textContent=r?`${r} \xB7 ${p}`:"Signed out"})}var Y="omega-test-password",W=2e3,q=`
.omega-devbar__starting {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.625rem;
  font-size: 0.78125rem;
  color: var(--omega-ink-muted, #6d6d6c);
  background: var(--omega-surface-2, #ececeb);
  border: 1px solid var(--omega-line, #e8e8e6);
  border-radius: 8px;
}
.omega-devbar__starting[hidden] { display: none; }
.omega-devbar__spinner {
  flex: none;
  width: 0.875rem;
  height: 0.875rem;
  border: 2px solid var(--omega-line-strong, #d8d8d5);
  border-top-color: currentColor;
  border-radius: 50%;
  animation: omega-devbar-spin 700ms linear infinite;
}
@keyframes omega-devbar-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .omega-devbar__spinner { animation: none; }
}
.omega-devbar__note { font-size: 0.6875rem; color: var(--omega-ink-faint, #a1a19e); }
`;function U(t){return(0,j.resolvedBrandHost)(t)||window.location.hostname}function F(t){return(t||"").startsWith("_test.")}function B(t,n){let a=document,s=U(t.config),e=a.createElement("div");e.className="omega-devbar__starting",e.hidden=!0,e.setAttribute("role","status");let l=a.createElement("span");l.className="omega-devbar__spinner",l.setAttribute("aria-hidden","true");let m=a.createElement("span");m.textContent="Backend starting\u2026",e.append(l,m),n.querySelector(".omega-devbar__head").after(e);let o=a.createElement("p");o.className="omega-devbar__note",o.textContent=`Personas are seeded by the backend emulator (npm start at the brand root) against ${s}; they all use the shared test password.`,n.append(o);let g=a.createElement("span");n.querySelector(".omega-devbar__who").append(g);let d=i=>{g.textContent=`
\u2715 ${i.message.replace(/\.$/,"")}. Is the backend emulator running? (npm start at the brand root)`},b=async(i,u,{reset:h})=>{i.dataset.busy="true";try{h&&await t.request("/omega/test/reset-account",{method:"POST"}),await t.auth.signInWithEmailAndPassword(u,Y),window.location.reload()}catch(y){i.dataset.busy="false",d(y)}},c=a.createElement("select");c.className="omega-devbar__select",c.setAttribute("aria-label","Switch account");let f=a.createElement("option");f.value="",f.disabled=!0,f.selected=!0,f.textContent="Switch account\u2026",c.appendChild(f),c.addEventListener("change",()=>{let i=c.value;i&&b(c,`${i}@${s}`,{reset:!1})});let _=[],w=null,k=()=>{let i=(w||"").split("@")[0];c.value=_.some(u=>u.localpart===i)?i:""},E=async()=>{try{_=(await t.request("/omega/test/roster",{auth:!1}))?.personas||[],_.forEach(u=>{let h=a.createElement("option");h.value=u.localpart,h.textContent=u.label,h.title=`${u.localpart}@${s}`,c.appendChild(h)}),k(),e.hidden||(e.hidden=!0,g.textContent="")}catch(i){d(i),e.hidden=!1,window.setTimeout(E,W)}},x=S(a,"Reset to seed");return x.hidden=!0,x.addEventListener("click",async()=>{let{email:i}=await t.auth.getUser();i&&b(x,i,{reset:!0})}),E(),t.auth.listen(({user:i})=>{w=i.email,x.hidden=!F(w),k()}),[C(a,"personas","Switch account",c),x]}var M=O("dev-palette");function G(t){let n=t.createElement("div");n.className="omega-devbar__fields";let a=t.createElement("select");a.className="omega-devbar__select",a.setAttribute("aria-label","Storage target");let s=()=>{let o=Object.keys(v.storage.get()||{}),g=a.value;L(a);let d=t.createElement("option");d.value="",d.textContent=`All (${o.length} ${o.length===1?"key":"keys"})`,a.append(d),o.forEach(b=>{let c=t.createElement("option");c.value=b,c.textContent=b,a.append(c)}),a.value=o.includes(g)?g:""},e=t.createElement("button");e.type="button",e.className="omega-devbar__btn",e.textContent="Log",e.addEventListener("click",()=>{let o=a.value;o?M.log(`storage.${o}:`,v.storage.get([o])):M.log("storage:",v.storage.get())});let l=t.createElement("button");l.type="button",l.className="omega-devbar__btn",l.textContent="Clear",l.addEventListener("click",()=>{let o=a.value;o?v.storage.remove([o]):v.storage.clear(),s()});let m=t.createElement("div");return m.className="omega-devbar__grid",m.append(e,l),n.append(a,m),()=>(s(),n)}function H(t){let n={};try{n=T()}catch{n={}}let a=A(),s=v.storage.get("attribution",{})||{},e=s.last||s.first||{},l=[["gtag",typeof gtag=="function"],["fbq",typeof fbq=="function"],["ttq",typeof ttq<"u"]],m=Object.values(N).filter(d=>a[d]),o=Object.values(N).filter(d=>!a[d]),g=t.createElement("div");return g.className="omega-devbar__who",g.textContent=[`consent: ${Object.keys(n).filter(d=>n[d]===!0).join(", ")||"none granted"}`,`pixels: ${l.filter(([,d])=>d).map(([d])=>d).join(", ")||"none loaded"}`,`cookies: ${m.join(", ")||"none"}${o.length?` (missing ${o.join(", ")})`:""}`,`attribution: ${[...Object.keys(e.tags||{}),...Object.keys(e.clickIds||{})].join(", ")||"none stored"}`].join(`
`),g}function K(t){let n=t.createElement("div");return n.className="omega-devbar__grid",[["Styleguide","/test/styleguide"],["Components","/test/components"],["Admin","/admin"],["Account","/dashboard/account"],["Emulator UI","http://127.0.0.1:4050"]].forEach(([a,s])=>{let e=t.createElement("a");e.className="omega-devbar__btn",e.textContent=a,e.href=s,s.startsWith("http")&&(e.target="_blank",e.rel="noopener"),n.appendChild(e)}),n}function V(){D(v,{buildAccount:t=>B(v,t),sections:[{id:"storage",title:"Storage",buildNode:G(document)},{id:"match",title:"Ad match keys",buildNode:H},{id:"links",title:"Go to",buildNode:K,last:!0}],styles:q})}export{V as default};
//# sourceMappingURL=dev-palette-NPH7FZ2Y.js.map
