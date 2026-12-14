"use strict";
(()=>{if(window.self!==window.top)document.documentElement.classList.add("embedded-site");const toggle=document.getElementById("sidebarToggle"),more=document.getElementById("mobileMore");const key="architectural-consultancy.sidebar-collapsed";
function setCollapsed(value){document.body.classList.toggle("nav-collapsed",value);toggle.setAttribute("aria-expanded",String(!value));const label=value?"توسيع القائمة الجانبية":"طي القائمة الجانبية";toggle.setAttribute("aria-label",label);toggle.title=label}
let initial=false;try{initial=localStorage.getItem(key)==="1"}catch{}setCollapsed(initial);
toggle.addEventListener("click",()=>{const value=!document.body.classList.contains("nav-collapsed");setCollapsed(value);try{localStorage.setItem(key,value?"1":"0")}catch{}});
document.addEventListener("click",event=>{if(more.open&&!more.contains(event.target))more.open=false});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&more.open){more.open=false;more.querySelector("summary").focus()}});
const wide=window.matchMedia("(min-width:1100px)");const close=event=>{if(event.matches)more.open=false};if(wide.addEventListener)wide.addEventListener("change",close);else if(wide.addListener)wide.addListener(close);
})();