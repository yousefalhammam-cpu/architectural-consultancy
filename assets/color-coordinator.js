(()=>{"use strict";
const roles={wall:"الجدران",floor:"الأرضية",furniture:"الأثاث",curtain:"الستائر"}, order=Object.keys(roles);
const styles=[{name:"هادئ ومتوازن",note:"درجات ناعمة وتناغم بصري"},{name:"دافئ وطبيعي",note:"درجات ترابية وخامات طبيعية"},{name:"تباين عصري",note:"تباين أوضح ولمسات لونية"}];
const $=id=>document.getElementById(id);
let role="wall",base="#FFFFFF",selected=0;
function fromHex(hex){const [r,g,b]=hex.slice(1).match(/../g).map(s=>parseInt(s,16)/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));if(max===r)h=((g-b)/d)%6;else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4;h=((h*60)+360)%360;}return [h,s,l]}
function hex(h,s,l){h=((h%360)+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;const rgb=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return "#"+rgb.map(n=>Math.round((n+m)*255).toString(16).padStart(2,"0")).join("").toUpperCase()}
function recommendations(anchor,key){let [h,s,l]=fromHex(anchor), neutral=s<.13||l<.1||l>.94;let p;
if(neutral){p=[
{wall:"#F4F1EB",floor:"#BCA28B",furniture:"#747F78",curtain:"#D8D1C6"},
{wall:"#EFE5D8",floor:"#B28B63",furniture:"#A68368",curtain:"#E1CEB8"},
{wall:"#ECEDEB",floor:"#998A7D",furniture:"#536D7D",curtain:"#CED6D7"}];
if(l<.22){p[0].floor="#BFAE98";p[0].furniture="#C0B7A8";p[1].furniture="#C79B73";p[2].furniture="#91A9B3";}}
else{p=[
{wall:hex(h,.12,.91),floor:hex(h+24,.14,.69),furniture:hex(h,.23,l<.35?.64:.43),curtain:hex(h,.15,.81)},
{wall:"#F2E9DC",floor:"#B18B65",furniture:hex(h+25,.25,.46),curtain:hex(35,.25,.82)},
{wall:hex(h,.08,.93),floor:"#A69A8C",furniture:hex(h+180,.28,.45),curtain:hex(h+180,.14,.80)}];
if(key==="furniture"){p[1].curtain=hex(h+35,.20,.78);p[2].curtain=hex(h+180,.23,.73);}
if(l<.25){p[0].furniture=hex(h,.21,.68);p[1].furniture=hex(h+25,.27,.65);p[2].furniture=hex(h+180,.28,.63);}}
return p.map(v=>({...v,[key]:anchor}));}
function renderPreview(p){let v=p[selected];order.forEach(k=>$("roomStage").style.setProperty("--"+k,v[k]));$("roomStage").setAttribute("aria-label","معاينة غرفة: "+order.map(k=>roles[k]+" "+v[k]).join("، "));$("styleName").textContent=styles[selected].name;$("paletteCurrent").replaceChildren(...order.map(k=>{let d=document.createElement("div");d.className="color-detail";let sw=document.createElement("div");sw.className="color-swatch";sw.style.setProperty("--swatch",v[k]);sw.setAttribute("aria-hidden","true");let b=document.createElement("b");b.textContent=roles[k];let c=document.createElement("code");c.textContent=v[k];d.append(sw,b,c);return d}));$("copyResult").textContent="";}
function render(){let p=recommendations(base,role);document.querySelectorAll(".color-role").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.role===role)));document.querySelectorAll(".color-preset").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.color===base)));$("customPicker").value=base.toLowerCase();$("hexColor").value=base;$("hexColor").removeAttribute("aria-invalid");$("colorNote").textContent="";$("colorOptions").replaceChildren(...styles.map((style,i)=>{const b=document.createElement("button");b.type="button";b.className="color-option";b.setAttribute("aria-pressed",String(i===selected));const title=document.createElement("span");title.className="option-name";title.textContent=style.name;const current=document.createElement("span");current.className="option-selected";current.textContent=i===selected?"محدد":"";title.append(current);const palette=document.createElement("span");palette.className="mini-palette";palette.setAttribute("aria-hidden","true");order.forEach(k=>{let sw=document.createElement("span");sw.style.backgroundColor=p[i][k];palette.append(sw)});const note=document.createElement("small");note.textContent=style.note;b.append(title,palette,note);b.addEventListener("click",()=>{selected=i;document.querySelectorAll(".color-option").forEach((x,j)=>{x.setAttribute("aria-pressed",String(j===i));x.querySelector(".option-selected").textContent=j===i?"محدد":""});renderPreview(p)});return b}));renderPreview(p)}
function setBase(c){base=c.toUpperCase();render()}
document.querySelectorAll(".color-role").forEach(b=>b.addEventListener("click",()=>{role=b.dataset.role;render()}));
document.querySelectorAll(".color-preset").forEach(b=>b.addEventListener("click",()=>setBase(b.dataset.color)));
$("customPicker").addEventListener("input",e=>setBase(e.target.value));
function applyHex(){let x=$("hexColor").value.trim();if(/^#?[0-9a-f]{6}$/i.test(x)){setBase("#"+x.replace("#",""));}else{$("hexColor").setAttribute("aria-invalid","true");$("colorNote").textContent="أدخل رمزًا من ست خانات، مثل #AABBCC.";}}
$("applyHex").addEventListener("click",applyHex);$("hexColor").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();applyHex()}});$("hexColor").addEventListener("input",()=>{$("hexColor").removeAttribute("aria-invalid");$("colorNote").textContent=""});
$("copyPalette").addEventListener("click",async()=>{let v=recommendations(base,role)[selected],txt=styles[selected].name+"\n"+order.map(k=>roles[k]+": "+v[k]).join("\n");try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(txt)}else{const t=document.createElement("textarea");t.value=txt;t.style.position="fixed";t.style.opacity="0";document.body.append(t);t.select();const ok=document.execCommand("copy");t.remove();if(!ok)throw Error("copy")} $("copyResult").textContent="تم نسخ أكواد الألوان."}catch(e){$("copyResult").textContent="تعذر النسخ؛ يمكنك نسخ الأكواد الظاهرة."}});
render();
})();