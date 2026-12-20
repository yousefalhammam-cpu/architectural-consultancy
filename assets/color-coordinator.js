(()=>{"use strict";
const roles={wall:"الجدران",floor:"الأرضية",furniture:"الأثاث",curtain:"الستائر"}, order=Object.keys(roles);
const styles=[
{name:"أحادي اللون",note:"درجات فاتحة ومتوسطة وعميقة من عائلة واحدة",group:"theory"},
{name:"متجاور",note:"درجات قريبة على دائرة الألوان",group:"theory"},
{name:"متكامل",note:"لونان متقابلان مع خلفية هادئة",group:"theory"},
{name:"متكامل منقسم",note:"درجتان حول اللون المقابل",group:"theory"},
{name:"ثلاثي",note:"ثلاث عائلات لونية موزعة على الدائرة",group:"theory"},
{name:"دافئ وطبيعي",note:"بيج وخشب دافئ وكتان",group:"interior"},
{name:"ترابي",note:"طيني وزيتوني مع درجات رملية",group:"interior"},
{name:"حجري بارد",note:"رمادي معدني ولمسات هادئة",group:"interior"},
{name:"إسكندنافي",note:"خلفيات فاتحة وخشب طبيعي",group:"interior"},
{name:"ياباندي",note:"حياد دافئ وتباين خشبي أعمق",group:"interior"},
{name:"ساحلي",note:"رمل وأبيض وألوان مستوحاة من البحر",group:"interior"},
{name:"كلاسيكي فاخر",note:"درجات عميقة ومحايدة ولمسات غنية",group:"interior"}
];
const $=id=>document.getElementById(id);
let role="wall",base="#FFFFFF",selected=1;
function fromHex(hex){const [r,g,b]=hex.slice(1).match(/../g).map(s=>parseInt(s,16)/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));if(max===r)h=((g-b)/d)%6;else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4;h=((h*60)+360)%360;}return [h,s,l]}
function hex(h,s,l){h=((h%360)+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;const rgb=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return "#"+rgb.map(n=>Math.round((n+m)*255).toString(16).padStart(2,"0")).join("").toUpperCase()}
// Theoretical schemes are HSL approximations of the traditional color wheel.
// Neutral anchors have no meaningful hue: use an independent, coordinated hue family.
const curated=[
{wall:"#F1E5D5",floor:"#B59068",furniture:"#9A785C",curtain:"#E8D8C0"},
{wall:"#E6D6BC",floor:"#AE886B",furniture:"#778064",curtain:"#C48F76"},
{wall:"#E5E7E6",floor:"#A0A3A5",furniture:"#536B78",curtain:"#C9D1D2"},
{wall:"#F8F5EF",floor:"#D6BC98",furniture:"#AFB8AB",curtain:"#F0EDE5"},
{wall:"#E9E2D5",floor:"#8D745C",furniture:"#595B4D",curtain:"#C9BDA6"},
{wall:"#F4F3EC",floor:"#D1BE9F",furniture:"#7296A5",curtain:"#DFE6E2"},
{wall:"#E8E0D2",floor:"#765743",furniture:"#364F54",curtain:"#BEA988"}
];
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const deltaHue=(from,to)=>((to-from+540)%360)-180;
const hueDistance=(a,b)=>Math.abs(deltaHue(a,b));
function recommendations(anchor,key){
 const [h,s,l]=fromHex(anchor),neutral=s<.105||l<.055||l>.965;
 const root=neutral?35:h, sat=neutral?.16:clamp(s*.52,.17,.42);
 const result=[];
 // Anchor remains exact. Allocate the color accents to the remaining furniture and textiles first.
 const first=key==="furniture"?"curtain":"furniture",second=key==="furniture"||key==="curtain"?"wall":"curtain";
 function theory(offsets,neutralHue,scheme){
  const u=neutral?neutralHue:root, mono=scheme==="mono", gray=neutral&&mono;
  const chroma=gray?0:sat;
  const roleLight={wall:.91,floor:.64,furniture:.42,curtain:.80};
  if(l<.26){roleLight.furniture=.63;roleLight.floor=.71}
  if(l>.82){roleLight.furniture=.39;roleLight.floor=.60}
  if(key==="wall"&&l<.26)roleLight.curtain=.79;
  if(key==="floor"&&l>.84)roleLight.wall=.89;
  const near=hex(u,gray?0:Math.min(chroma,.13),roleLight.wall);
  let v={wall:near,floor:hex(u,gray?0:Math.min(chroma,.17),roleLight.floor),furniture:hex(u,chroma,roleLight.furniture),curtain:hex(u,gray?0:Math.min(chroma,.20),roleLight.curtain)};
  if(offsets.length){v[first]=hex(u+offsets[0],clamp(chroma*1.08,.18,.46),roleLight[first]);v[second]=hex(u+offsets[1],second==="wall"?.13:clamp(chroma*.72,.13,.32),roleLight[second]);}
  return {...v,[key]:anchor};
 }
 result.push(theory([],35,"mono"));
 result.push(theory([-30,30],105,"analogous"));
 result.push(theory([180,180],32,"complementary"));
 result.push(theory([150,210],34,"split"));
 result.push(theory([120,240],28,"triadic"));
 // Design-style palettes are original interpretations, not branded paint formulas.
 // Preserve naturally compatible hues, soften unrelated accents when the anchor is chromatic.
 curated.forEach((template,i)=>{
  const v={...template};
  if(!neutral){
   for(const k of order){
    if(k===key)continue;
    let [th,ts,tl]=fromHex(v[k]);
    // The flooring and other broad surfaces keep material-like saturation.
    if(k==="floor"||k==="wall"){v[k]=hex(th,Math.min(ts,k==="floor"?.27:.21),tl);continue;}
    if(ts<.12)continue;
    const compatible=[h,h+30,h-30,h+180,h+150,h+210].map(x=>(x+360)%360);
    let target=compatible.reduce((a,b)=>hueDistance(b,th)<hueDistance(a,th)?b:a);
    const dist=hueDistance(th,target);
    if(dist>8)v[k]=hex(th+deltaHue(th,target)*.72,Math.min(ts,.34),tl);
   }
  }
  if(key==="wall"&&l<.25&&i!==6){const [fh,fs,fl]=fromHex(v.furniture);if(fl<.53)v.furniture=hex(fh,Math.min(fs,.27),.63)}
  if(key==="floor"&&l<.18){const [wh,ws,wl]=fromHex(v.wall);if(wl<.85)v.wall=hex(wh,Math.min(ws,.16),.89)}
  result.push({...v,[key]:anchor});
 });
 return result;
}
function renderPreview(p){let v=p[selected];order.forEach(k=>$("roomStage").style.setProperty("--"+k,v[k]));$("roomStage").setAttribute("aria-label","معاينة غرفة: "+order.map(k=>roles[k]+" "+v[k]).join("، "));$("styleName").textContent=styles[selected].name;$("selectedTip").textContent=styles[selected].note;$("paletteCurrent").replaceChildren(...order.map(k=>{let d=document.createElement("div");d.className="color-detail";let sw=document.createElement("div");sw.className="color-swatch";sw.style.setProperty("--swatch",v[k]);sw.setAttribute("aria-hidden","true");let b=document.createElement("b");b.textContent=roles[k];let c=document.createElement("code");c.textContent=v[k];d.append(sw,b,c);return d}));$("copyResult").textContent="";}
function render(){let p=recommendations(base,role);document.querySelectorAll(".color-role").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.role===role)));document.querySelectorAll(".color-preset").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.color===base)));$("customPicker").value=base.toLowerCase();$("hexColor").value=base;$("hexColor").removeAttribute("aria-invalid");$("colorNote").textContent="";const cards=styles.map((style,i)=>{
const b=document.createElement("button");b.type="button";b.className="color-option";b.dataset.styleIndex=String(i);b.setAttribute("aria-pressed",String(i===selected));b.setAttribute("aria-label",style.name+"، "+order.map(k=>roles[k]+" "+p[i][k]).join("، "));
const title=document.createElement("span");title.className="option-name";title.textContent=style.name;
const current=document.createElement("span");current.className="option-selected";current.textContent=i===selected?"محدد":"";title.append(current);
const palette=document.createElement("span");palette.className="mini-palette";palette.setAttribute("aria-hidden","true");
order.forEach(k=>{let sw=document.createElement("span");sw.style.backgroundColor=p[i][k];sw.title=roles[k]+" "+p[i][k];palette.append(sw)});
const note=document.createElement("small");note.textContent=style.note;b.append(title,palette,note);
b.addEventListener("click",()=>{selected=i;document.querySelectorAll(".color-option").forEach(x=>{const active=Number(x.dataset.styleIndex)===i;x.setAttribute("aria-pressed",String(active));x.querySelector(".option-selected").textContent=active?"محدد":""});renderPreview(p);if(window.matchMedia("(max-width: 900px)").matches)$("preview-title").scrollIntoView({block:"start",behavior:"auto"})});return b});
$("theoryOptions").replaceChildren(...cards.filter((_,i)=>styles[i].group==="theory"));$("interiorOptions").replaceChildren(...cards.filter((_,i)=>styles[i].group==="interior"));renderPreview(p)}
function setBase(c){base=c.toUpperCase();render()}
document.querySelectorAll(".color-role").forEach(b=>b.addEventListener("click",()=>{role=b.dataset.role;render()}));
document.querySelectorAll(".color-preset").forEach(b=>b.addEventListener("click",()=>setBase(b.dataset.color)));
$("customPicker").addEventListener("input",e=>setBase(e.target.value));
function applyHex(){let x=$("hexColor").value.trim();if(/^#?[0-9a-f]{6}$/i.test(x)){setBase("#"+x.replace("#",""));}else{$("hexColor").setAttribute("aria-invalid","true");$("colorNote").textContent="أدخل رمزًا من ست خانات، مثل #AABBCC.";}}
$("applyHex").addEventListener("click",applyHex);$("hexColor").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();applyHex()}});$("hexColor").addEventListener("input",()=>{$("hexColor").removeAttribute("aria-invalid");$("colorNote").textContent=""});
$("copyPalette").addEventListener("click",async()=>{let v=recommendations(base,role)[selected],txt=styles[selected].name+"\n"+order.map(k=>roles[k]+": "+v[k]).join("\n");try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(txt)}else{const t=document.createElement("textarea");t.value=txt;t.style.position="fixed";t.style.opacity="0";document.body.append(t);t.select();const ok=document.execCommand("copy");t.remove();if(!ok)throw Error("copy")} $("copyResult").textContent="تم نسخ أكواد الألوان."}catch(e){$("copyResult").textContent="تعذر النسخ؛ يمكنك نسخ الأكواد الظاهرة."}});
render();
})();