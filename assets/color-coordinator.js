(()=>{"use strict";
const roles={wall:"الجدران",floor:"الأرضية",furniture:"الأثاث",curtain:"الستائر"}, order=Object.keys(roles);
// Original, adaptable palettes inspired by documented design traditions.
const styles=[
 {
  "slug": "scandinavian",
  "name": "إسكندنافي",
  "note": "أبيض دافئ وخشب فاتح وكتان",
  "group": "modern",
  "palette": [
   "#F8F5EF",
   "#D6BC98",
   "#AFB8AB",
   "#F0EDE5"
  ],
  "materials": [
   "matte",
   "oak",
   "fabric",
   "linen"
  ]
 },
 {
  "slug": "bauhaus",
  "name": "باوهاوس",
  "note": "محايد وظيفي مع أحمر وأزرق أساسيين",
  "group": "modern",
  "palette": [
   "#F3F1EA",
   "#A5A6A3",
   "#B74236",
   "#456A95"
  ],
  "materials": [
   "matte",
   "porcelain",
   "painted",
   "cotton"
  ]
 },
 {
  "slug": "de-stijl",
  "name": "دي ستيل",
  "note": "تباين هندسي مع أزرق وأصفر وأسود",
  "group": "modern",
  "palette": [
   "#F8F8F5",
   "#35373B",
   "#2456A5",
   "#E3BC43"
  ],
  "materials": [
   "matte",
   "porcelain",
   "painted",
   "cotton"
  ]
 },
 {
  "slug": "midcentury-modern",
  "name": "حداثة منتصف القرن",
  "note": "خشب جوز وزيتوني وخردلي",
  "group": "modern",
  "palette": [
   "#EDE5D5",
   "#815D42",
   "#73805A",
   "#C9A34C"
  ],
  "materials": [
   "matte",
   "walnut",
   "fabric",
   "linen"
  ]
 },
 {
  "slug": "minimalism",
  "name": "المينيمالية",
  "note": "أبيض ورمادي دافئ وتدرجات هادئة",
  "group": "modern",
  "palette": [
   "#F2F0EB",
   "#B8B5AD",
   "#8F8C84",
   "#E5E2DB"
  ],
  "materials": [
   "matte",
   "porcelain",
   "fabric",
   "sheer"
  ]
 },
 {
  "slug": "art-deco",
  "name": "آرت ديكو",
  "note": "زمردي وخشب داكن وذهبي معتّق",
  "group": "historic",
  "palette": [
   "#E8DFD0",
   "#514038",
   "#28594D",
   "#C5A86C"
  ],
  "materials": [
   "satin",
   "marble",
   "velvet",
   "velvet"
  ]
 },
 {
  "slug": "neoclassical",
  "name": "كلاسيكية جديدة",
  "note": "عاجي ورخام بيج وأزرق رمادي",
  "group": "historic",
  "palette": [
   "#F0E8D9",
   "#C9BDA7",
   "#768D9C",
   "#C9B99B"
  ],
  "materials": [
   "satin",
   "marble",
   "velvet",
   "linen"
  ]
 },
 {
  "slug": "victorian",
  "name": "فيكتوري",
  "note": "خشب داكن وعنابي وأخضر عميق",
  "group": "historic",
  "palette": [
   "#D7C1A9",
   "#654735",
   "#813F4F",
   "#51694B"
  ],
  "materials": [
   "wallpaper",
   "walnut",
   "velvet",
   "velvet"
  ]
 },
 {
  "slug": "arts-crafts",
  "name": "الفنون والحرف",
  "note": "بلوط دافئ وألوان نباتية وطينية",
  "group": "historic",
  "palette": [
   "#E4D8BD",
   "#AD8153",
   "#687B52",
   "#AF7157"
  ],
  "materials": [
   "matte",
   "oak",
   "fabric",
   "linen"
  ]
 },
 {
  "slug": "industrial",
  "name": "صناعي",
  "note": "رمادي خرساني وجلد بني وفحمي",
  "group": "historic",
  "palette": [
   "#D9DADA",
   "#8B8C88",
   "#A56D46",
   "#545B60"
  ],
  "materials": [
   "plaster",
   "limestone",
   "leather",
   "linen"
  ]
 },
 {
  "slug": "japandi",
  "name": "ياباندي",
  "note": "جريج دافئ وخشب داكن وكتان",
  "group": "regional",
  "palette": [
   "#E9E2D5",
   "#8D745C",
   "#595B4D",
   "#C9BDA6"
  ],
  "materials": [
   "plaster",
   "walnut",
   "fabric",
   "linen"
  ]
 },
 {
  "slug": "mediterranean",
  "name": "متوسطي",
  "note": "أوف وايت وتيراكوتا وزيتوني",
  "group": "regional",
  "palette": [
   "#F5EFE3",
   "#BD795B",
   "#78815B",
   "#DCC7A9"
  ],
  "materials": [
   "plaster",
   "porcelain",
   "fabric",
   "linen"
  ]
 },
 {
  "slug": "coastal",
  "name": "ساحلي",
  "note": "رمل وأزرق بحري وأبيض نسيجي",
  "group": "regional",
  "palette": [
   "#F4F3EC",
   "#D1BE9F",
   "#7296A5",
   "#DFE6E2"
  ],
  "materials": [
   "matte",
   "oak",
   "fabric",
   "sheer"
  ]
 },
 {
  "slug": "farmhouse",
  "name": "ريفي حديث",
  "note": "كريمي وخشب طبيعي وأخضر مريمي",
  "group": "regional",
  "palette": [
   "#EFE7DA",
   "#AB9072",
   "#88917C",
   "#E5D8BB"
  ],
  "materials": [
   "matte",
   "oak",
   "fabric",
   "cotton"
  ]
 },
 {
  "slug": "bohemian",
  "name": "بوهيمي",
  "note": "رملي وتيراكوتا ومغرة وخامات منسوجة",
  "group": "regional",
  "palette": [
   "#E6D3B6",
   "#9C7355",
   "#B75F44",
   "#C6A04E"
  ],
  "materials": [
   "plaster",
   "oak",
   "fabric",
   "cotton"
  ]
 }
];
const $=id=>document.getElementById(id);

const rooms={
 living:{label:"غرفة معيشة",tile:[0,0],materials:["دهان مطفي","خشب أو بورسلان","قماش منسوج","كتان أو قماش خفيف"]},
 majlis:{label:"مجلس",tile:[1,0],materials:["دهان مطفي","خشب أو بورسلان","قماش تنجيد أو مخمل","قماش منسوج"]},
 bedroom:{label:"غرفة نوم",tile:[0,1],materials:["دهان مطفي","خشب أو بورسلان","قماش تنجيد ومفارش","كتان أو قماش تعتيم"]},
 office:{label:"مكتب",tile:[1,1],materials:["دهان مطفي","خشب أو بورسلان","خشب مطلي وقماش","قماش أو ستائر ترشيح"]},
 dining:{label:"غرفة طعام",tile:[0,0],extra:true},
 kitchen:{label:"مطبخ",tile:[1,0],extra:true}
};
// Material IDs are stable sharing values; effects are illustrative, not product samples.
const finishes={
 matte:{label:"دهان مطفي",kind:"matte",note:"سطح هادئ بلمعة منخفضة."},
 satin:{label:"دهان ساتان",kind:"satin",note:"لمعة خفيفة وملمس ناعم."},
 plaster:{label:"لياسة زخرفية",kind:"stone",note:"تفاوت طفيف في الملمس والدرجة."},
 wallpaper:{label:"ورق جدران نسيجي",kind:"fabric",note:"نسيج دقيق يضيف عمقًا للجدار."},
 porcelain:{label:"بورسلان مطفي",kind:"tile",note:"مظهر بلاط هادئ وفواصل منتظمة."},
 oak:{label:"خشب بلوط",kind:"wood",note:"عروق خشبية واضحة بدرجات طبيعية."},
 walnut:{label:"خشب جوز",kind:"wooddark",note:"عروق خشبية أعمق وتباين أكبر."},
 marble:{label:"رخام",kind:"marble",note:"عروق حجرية متغيرة ومظهر مصقول."},
 limestone:{label:"حجر طبيعي",kind:"stone",note:"ملمس حجري وتفاوت طفيف."},
 vinyl:{label:"فينيل خشبي",kind:"wood",note:"محاكاة لعروق الخشب."},
 carpet:{label:"موكيت",kind:"fabric",note:"نسيج ناعم ومتقارب."},
 fabric:{label:"قماش منسوج",kind:"fabric",note:"ملمس نسيجي دقيق."},
 velvet:{label:"مخمل",kind:"velvet",note:"تدرج ناعم يتغير مع اتجاه الضوء."},
 leather:{label:"جلد",kind:"leather",note:"ملمس محبب ولمعة خفيفة."},
 painted:{label:"خشب مطلي",kind:"matte",note:"مظهر خشبي بطلاء متجانس."},
 laminate:{label:"لامينيت مطفي",kind:"matte",note:"تشطيب موحد ولمعة منخفضة."},
 veneer:{label:"قشرة خشب",kind:"wood",note:"عروق خشبية طولية."},
 gloss:{label:"لامينيت لامع",kind:"satin",note:"لمعة تقريبية؛ لا تحاكي انعكاس الضوء الحقيقي."},
 linen:{label:"كتان",kind:"linen",note:"نسيج واضح وخفيف."},
 cotton:{label:"قطن",kind:"fabric",note:"ملمس قماشي ناعم."},
 sheer:{label:"قماش شفاف",kind:"linen",note:"نسيج خفيف؛ الشفافية في الصورة تقريبية."},
 blackout:{label:"قماش تعتيم",kind:"fabric",note:"نسيج كثيف؛ لا تحاكي الصورة نفاذية الضوء."},
 roller:{label:"ستارة رول",kind:"fabric",note:"نسيج منتظم لستائر المطبخ."}
};
const materialOptions=(which,k)=>k==="wall"?["matte","satin","plaster","wallpaper"]:k==="floor"?(which==="kitchen"?["porcelain","marble","limestone","vinyl"]:["porcelain","oak","walnut","marble","limestone","vinyl","carpet"]):k==="furniture"?(which==="kitchen"?["laminate","veneer","painted","gloss"]:["fabric","velvet","leather","oak","walnut","painted"]):(which==="kitchen"?["roller","linen","cotton","sheer"]:["linen","cotton","velvet","sheer","blackout"]);
const defaults={living:["matte","oak","fabric","linen"],majlis:["matte","porcelain","velvet","linen"],bedroom:["matte","oak","fabric","blackout"],office:["matte","oak","painted","linen"],dining:["matte","porcelain","oak","linen"],kitchen:["satin","porcelain","laminate","roller"]};
const materialOverrides={};
const materialId=(k,which=room)=>{
 const manual=materialOverrides[which]?.[k];if(manual)return manual;
 let proposal=styles[selected]?.materials[order.indexOf(k)];
 if(which==="kitchen"&&k==="furniture")proposal=["oak","walnut","leather"].includes(proposal)?"veneer":proposal==="painted"?"painted":"laminate";
 if(which==="kitchen"&&k==="curtain")proposal="roller";
 if(which==="bedroom"&&k==="curtain")proposal="blackout";
 return materialOptions(which,k).includes(proposal)?proposal:defaults[which][order.indexOf(k)];
};
const finish=(k,which=room)=>finishes[materialId(k,which)];
const roleName=k=>k==="furniture"&&room==="kitchen"?"الخزائن":roles[k];
let role="wall",room="living",locks={wall:"#FFFFFF"},selected=0,shown=null;
const params=new URLSearchParams(location.search);
if(Object.hasOwn(rooms,params.get("room")))room=params.get("room");
const namedStyle=styles.findIndex(s=>s.slug===params.get("style"));
if(namedStyle>=0)selected=namedStyle;
else if(params.has("scheme")){
 // Preserve older shared links as closely as possible (old scheme IDs 0–11).
 const legacy=[4,8,1,5,2,13,11,9,0,10,12,5],n=Number(params.get("scheme"));
 if(Number.isInteger(n)&&n>=0&&n<legacy.length)selected=legacy[n];
}
if(params.get("palette")==="1"){locks={};order.forEach(k=>{let c=params.get(k);if(c&&/^#[0-9a-f]{6}$/i.test(c))locks[k]=c.toUpperCase()})}
order.forEach(k=>{const m=params.get("mat-"+k);if(materialOptions(room,k).includes(m)){(materialOverrides[room]??={})[k]=m}});
function fromHex(hex){const [r,g,b]=hex.slice(1).match(/../g).map(s=>parseInt(s,16)/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));if(max===r)h=((g-b)/d)%6;else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4;h=((h*60)+360)%360;}return [h,s,l]}
function hex(h,s,l){h=((h%360)+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;const rgb=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return "#"+rgb.map(n=>Math.round((n+m)*255).toString(16).padStart(2,"0")).join("").toUpperCase()}
// Adapt each design school's palette to the user's locked colors without
// overwriting selections or treating a school as a fixed paint standard.
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const deltaHue=(from,to)=>((to-from+540)%360)-180;
const hueDistance=(a,b)=>Math.abs(deltaHue(a,b));
const isChromatic=(h,s,l)=>s>.105&&l>.055&&l<.965&&(1-Math.abs(2*l-1))*s>.10&&!(l>.82&&h>=20&&h<=65&&(1-Math.abs(2*l-1))*s<.20);
function multiplePalettes(fixed,which){
 const lockedKeys=order.filter(k=>fixed[k]);
 const chromatic=lockedKeys.map(k=>fromHex(fixed[k])).filter(([h,s,l])=>isChromatic(h,s,l)).map(([h])=>h);
 const spread=chromatic.length>1?Math.max(...chromatic.flatMap(a=>chromatic.map(b=>hueDistance(a,b)))):0;
 const contrastSchool=s=>["bauhaus","de-stijl","art-deco","victorian","bohemian"].includes(s.slug);
 return styles.map(style=>{
  const v={};
  for(const [i,k] of order.entries()){
   if(fixed[k]){v[k]=fixed[k];continue}
   let [h,s,l]=fromHex(style.palette[i]);
   // Keep neutral finishes and the characteristic hues of each style.
   // Nudge accent hues only moderately toward harmony with fixed colors.
   if(chromatic.length&&s>.12&&(k==="furniture"||k==="curtain")){
    const candidates=chromatic.flatMap(a=>[a,a-30,a+30,a+150,a+180,a+210]);
    const best=candidates.reduce((a,b)=>hueDistance(b,h)<hueDistance(a,h)?b:a);
    const limit=contrastSchool(style)?12:23;
    h+=clamp(deltaHue(h,best)*.60,-limit,limit);
    if(spread>90&&!contrastSchool(style))s*=.85;
   }
   if(fixed.wall&&fromHex(fixed.wall)[2]<.25){
    if(k==="curtain"&&!contrastSchool(style))l=Math.max(l,.65);
    if(k==="floor"&&!contrastSchool(style))l=Math.max(l,.47);
   }
   if(fixed.floor&&fromHex(fixed.floor)[2]<.18&&k==="wall")l=Math.max(l,.80);
   if(which==="bedroom"&&!contrastSchool(style)){s*=.87;if(k==="wall")l=Math.max(l,.84)}
   if(which==="kitchen"&&!contrastSchool(style)){if(k==="wall")l=Math.max(l,.84);if(k==="floor")s*=.85}
   if(which==="office"&&!contrastSchool(style))s*=.90;
   v[k]=hex(h,clamp(s,0,1),clamp(l,.025,.98));
  }
  return v;
 });
}
function available(p){
 // Even identical colors can represent different style/material suggestions.
 // Only hide suggestions when there are no free color elements.
 return order.every(k=>locks[k])?[]:p.map((v,i)=>({v,i}));
}

// A generated studio reference uses dedicated hues for the four editable materials.
// The canvas maps them to a chosen palette while retaining shadows and texture.
const sceneSrc="./assets/color-rooms-v3.webp";
const sceneImage=new Image(), extraImage=new Image(), sceneCache=new Map();
const isSceneReady=()=>rooms[room].extra?extraLoaded:loaded;
let extraLoaded=false,extraFailed=false;
let loaded=false,failed=false,photoJob=0,lastPhotoKey="",photoFade=null;
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
const photoBuffer=document.createElement("canvas");
const pointerAction=e=>Boolean(e&&e.detail>0&&!reducedMotion.matches);
function stopPhotoFade(){
 if(photoFade){photoFade.cancel();photoFade=null}
 $("previousRoomCanvas").hidden=true;
}
function snapshotPhoto(){
 const canvas=$("roomCanvas"),old=$("previousRoomCanvas");
 if(canvas.hidden||!canvas.width||!canvas.height||!canvas.animate)return false;
 photoBuffer.width=canvas.width;photoBuffer.height=canvas.height;
 const ctx=photoBuffer.getContext("2d");
 if(!ctx)return false;
 ctx.drawImage(canvas,0,0);
 if(photoFade&&!old.hidden){
  ctx.globalAlpha=Number(getComputedStyle(old).opacity);
  ctx.drawImage(old,0,0,canvas.width,canvas.height);
  ctx.globalAlpha=1;
 }
 stopPhotoFade();
 old.width=canvas.width;old.height=canvas.height;
 const out=old.getContext("2d");if(!out)return false;
 out.drawImage(photoBuffer,0,0);return true;
}
function fadePreviousPhoto(){
 const old=$("previousRoomCanvas");old.hidden=false;
 const anim=old.animate([{opacity:1},{opacity:0}],{duration:150,easing:"ease",fill:"both"});
 photoFade=anim;
 anim.onfinish=()=>{if(photoFade===anim){old.hidden=true;photoFade=null;anim.cancel()}};
}
reducedMotion.addEventListener?.("change",e=>{if(e.matches)stopPhotoFade()});
function prepareScene(which){
 if(sceneCache.has(which))return sceneCache.get(which);
 const roomKey=which,extra=rooms[which].extra,image=extra?extraImage:sceneImage;
 const [ix,iy]=rooms[which].tile,w=image.naturalWidth/2,fullH=extra?image.naturalHeight:image.naturalHeight/2,h=extra?Math.min(fullH,w):fullH;
 const y=extra?Math.max(0,Math.round((fullH-h)*.67)):iy*h;
 const temp=document.createElement("canvas");temp.width=w;temp.height=h;
 const c=temp.getContext("2d",{willReadFrequently:true});c.drawImage(image,ix*w,y,w,h,0,0,w,h);
 const img=c.getImageData(0,0,w,h),data=img.data,n=w*h,ids=new Int8Array(n),strength=new Float32Array(n),light=new Float32Array(n);
 ids.fill(-1);const hist=Array.from({length:4},()=>new Uint32Array(100)),counts=[0,0,0,0],keys=[120,25,209,325];
 for(let i=0;i<n;i++){
  const j=i*4,r=data[j]/255,g=data[j+1]/255,b=data[j+2]/255,ma=Math.max(r,g,b),mi=Math.min(r,g,b),d=ma-mi,l=(ma+mi)/2;
  if(d<.055)continue;let hue=ma===r?((g-b)/d)%6:ma===g?(b-r)/d+2:(r-g)/d+4;hue=(hue*60+360)%360;
  let which=0,dist=Infinity;for(let k=0;k<4;k++){const dx=hueDistance(keys[k],hue);if(dx<dist){dist=dx;which=k}}
  if(dist>53)continue;
  if(roomKey==="office"&&i/w>h*.77&&which===3)which=1;
  const a=clamp((d-.055)/.095,0,1)*clamp((55-dist)/15,0,1);
  if(a<.05)continue;ids[i]=which;strength[i]=a;light[i]=l;
  if(a>.8){hist[which][Math.min(99,Math.floor(l*100))]++;counts[which]++}
 }
 const med=hist.map((v,k)=>{let total=0;for(let i=0;i<100;i++){total+=v[i];if(total>=counts[k]*.5)return (i+.5)/100}return .5});
 const out={w,h,data,ids,strength,light,med};sceneCache.set(which,out);return out;
}
function hslRgb(h,s,l){h=((h%360)+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let a=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return a.map(n=>Math.round((n+m)*255))}
// The sample patterns are deterministic. Apply lightness only on the corresponding
// color-keyed surface, leaving the scene's existing geometry and shadows in place.
function tone(kind,x,y,w=80,h=80,k=""){
 const noise=((Math.imul((x|0)+17,73856093)^Math.imul((y|0)+31,19349663))>>>0)%101/100-.5;
 const xx=x/w*80,yy=y/h*80;
 const a=k==="floor"?xx*(1.35-.45*y/h):xx;
 if(kind==="wood"||kind==="wooddark"){
  const warp=a*.48+Math.sin(yy*.049+a*.021)*1.3+Math.sin(yy*.016+a*.085)*.74;
  const band=Math.floor(warp),frac=warp-band,seed=((Math.imul(band+733,1103515245)>>>16)%97)/97;
  const line=Math.exp(-Math.pow((frac-.25)/(.085+.10*seed),2));
  return (seed-.5)*(kind==="wooddark"?13:9)-line*(2+seed*7)+noise*3+Math.sin(a*.095+yy*.016)*2;
 }
 if(kind==="marble"){
  const z=a*.065+yy*.084+Math.sin(yy*.031+a*.022)*2.1+Math.sin(a*.076-yy*.035)*.85;
  const dist=Math.abs(((z%16)+16)%16-6.2);
  const vein=Math.exp(-dist*dist*23),cloud=Math.exp(-dist*dist*.38);
  return vein*(8+4*Math.sin(yy*.032+a*.019))-cloud*3+noise*2+Math.sin(a*.043+yy*.053)*1.7;
 }
 if(kind==="tile"){return (yy%25<.45||a%28<.45?-19:0)+noise*3}
 if(kind==="stone"){return 6*Math.sin(a*.31+Math.sin(yy*.17))+noise*16}
 if(kind==="linen"||kind==="fabric"){return 8*Math.sin(xx*3.1)+7*Math.sin(yy*2.9)+noise*7}
 if(kind==="velvet"){return 9*Math.sin(xx*.25+yy*.08)+noise*6}
 if(kind==="leather"){return noise*13+3*Math.sin(xx*2+yy*2)}
 if(kind==="satin"){return 6*Math.sin(xx*.04+yy*.11)+noise*1.5}
 return noise*2;
}
const swatchCache=new Map();
function swatch(color,id){
 const key=color+"|"+id;if(swatchCache.has(key))return swatchCache.get(key);
 const c=document.createElement("canvas");c.width=80;c.height=80;const ctx=c.getContext("2d"),img=ctx.createImageData(80,80),rgb=color.slice(1).match(/../g).map(x=>parseInt(x,16)),kind=finishes[id].kind;
 for(let y=0;y<80;y++)for(let x=0;x<80;x++){const val=tone(kind,x,y);const j=(y*80+x)*4;for(let q=0;q<3;q++)img.data[j+q]=clamp(rgb[q]+val,0,255);img.data[j+3]=255}
 ctx.putImageData(img,0,0);const url=c.toDataURL();if(swatchCache.size>120)swatchCache.clear();swatchCache.set(key,url);return url;
}
function photoKey(v){return room+"|"+order.map(k=>v[k]+":"+materialId(k)).join("|")}
function paintPhoto(v){
 if(!isSceneReady())return false;const src=prepareScene(room),canvas=$("roomCanvas");canvas.width=src.w;canvas.height=src.h;const ctx=canvas.getContext("2d"),out=ctx.createImageData(src.w,src.h),dst=out.data;dst.set(src.data);
 const targets=order.map(k=>{let [h,s,l]=fromHex(v[k]);return [h,s,clamp(l,.035,.96)]});
 // Build 100-level lookup tables, preserving contrast even on white and black finishes.
 const lut=targets.map(([h,s,l],k)=>Array.from({length:101},(_,i)=>{
   const med=clamp(src.med[k],.12,.9),x=i/100,shade=x<med?(x-med)/med:(x-med)/(1-med);
   const dark=clamp(l*.63+.11,.09,.60),bright=clamp((1-l)*.40+.06,.07,.41);
   const nl=clamp(l+(shade<0?shade*dark:shade*bright),.018,.985);
   return hslRgb(h,s,nl);
 }));
 const kinds=order.map(k=>finish(k).kind);
 for(let i=0;i<src.ids.length;i++){const k=src.ids[i];if(k<0)continue;const rgb=lut[k][Math.round(src.light[i]*100)],a=src.strength[i],j=i*4;
 // Limit the effect so original shadows and chosen colors remain legible.
 const x=i%src.w,y=Math.floor(i/src.w),t=tone(kinds[k],x,y,160,160,order[k])*.66;
 for(let q=0;q<3;q++)dst[j+q]=Math.round(src.data[j+q]*(1-a)+clamp(rgb[q]+t,0,255)*a)}

 ctx.putImageData(out,0,0);canvas.hidden=false;$("roomStage").dataset.photo="true";lastPhotoKey=photoKey(v);if($("photoStatus").textContent!=="معاينة واقعية تقريبية")$("photoStatus").textContent="معاينة واقعية تقريبية";return true;
}
function refreshPhoto(v,motion=false){
 const task=++photoJob;const key=photoKey(v);
 requestAnimationFrame(()=>{
  if(task!==photoJob)return;
  if(isSceneReady()&&lastPhotoKey===key&&!$("roomCanvas").hidden){if(!motion)stopPhotoFade();return}
  try{
   let fade=false;
   if(motion&&!reducedMotion.matches&&!document.hidden&&isSceneReady()&&lastPhotoKey.startsWith(room+"|")){try{fade=snapshotPhoto()}catch(e){stopPhotoFade()}}
   else stopPhotoFade();
   if(!paintPhoto(v)){stopPhotoFade();$("roomCanvas").hidden=true;$("roomStage").removeAttribute("data-photo");$("photoStatus").textContent=(rooms[room].extra?extraFailed:failed)?"المعاينة التوضيحية متاحة":"جارٍ تجهيز المعاينة الواقعية…";return}
   if(fade){try{fadePreviousPhoto()}catch(e){stopPhotoFade()}}
  }catch(e){stopPhotoFade();failed=true;lastPhotoKey="";$("photoStatus").textContent="المعاينة التوضيحية متاحة";$("roomStage").removeAttribute("data-photo");$("roomCanvas").hidden=true}
 });
}
sceneImage.onload=()=>{loaded=true;failed=false;if(shown)refreshPhoto(shown)};
sceneImage.onerror=()=>{failed=true;$("photoStatus").textContent="المعاينة التوضيحية متاحة"};sceneImage.src=sceneSrc;
extraImage.onload=()=>{extraLoaded=true;extraFailed=false;if(shown&&rooms[room].extra)refreshPhoto(shown)};
extraImage.onerror=()=>{extraFailed=true;if(rooms[room].extra)$("photoStatus").textContent="المعاينة التوضيحية متاحة"};
extraImage.src="./assets/color-dining-kitchen.webp";
function chosenName(){return order.every(k=>locks[k])?"تنسيق مخصص":styles[selected].name}
function renderPreview(p,motion=false){
 document.querySelector(".color-tool").dataset.previewMotion=String(motion&&!reducedMotion.matches);
 const v=p[selected];shown={...v};order.forEach(k=>$("roomStage").style.setProperty("--"+k,v[k]));$("roomStage").dataset.tall=String(Boolean(rooms[room].extra));$("roomStage").setAttribute("aria-label","معاينة "+rooms[room].label+": "+order.map(k=>roleName(k)+" "+v[k]+"، "+finish(k).label).join("؛ "));
 $("styleName").textContent=chosenName();$("selectedTip").textContent=order.every(k=>locks[k])?"ثبّتّ جميع العناصر. ألغ تثبيت أحدها لاستكشاف تنسيقات أخرى.":styles[selected].note;
 const palette=$("paletteCurrent");
 if(palette.children.length!==order.length){
  palette.replaceChildren(...order.map(()=>{const d=document.createElement("div");d.className="color-detail";const sw=document.createElement("div");sw.className="color-swatch";sw.setAttribute("aria-hidden","true");const b=document.createElement("b"),c=document.createElement("code"),m=document.createElement("small");m.className="material-note";d.append(sw,b,c,m);return d}));
 }
 const setText=(el,value)=>{if(el.textContent!==value)el.textContent=value};
 order.forEach((k,i)=>{const d=palette.children[i];d.children[0].style.setProperty("--swatch",v[k]);d.children[0].style.backgroundImage='url("'+swatch(v[k],materialId(k))+'")';setText(d.children[1],roleName(k)+(locks[k]?" · ثابت":""));setText(d.children[2],v[k]);setText(d.children[3],finish(k).label)});
 $("copyResult").textContent="";refreshPhoto(v,motion);syncControls();
}
function syncControls(){
 if(!shown)return;
 document.querySelectorAll(".color-role").forEach(b=>{const k=b.dataset.role;b.setAttribute("aria-pressed",String(k===role));b.querySelector(".role-swatch").style.background=shown[k];b.querySelector(".role-status").textContent=locks[k]?"مثبت":"مقترح";b.setAttribute("aria-label",roleName(k)+(locks[k]?" مثبت ":" مقترح ")+shown[k])});
 document.querySelectorAll(".room-choice").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.room===room)));
 $("lockToggle").setAttribute("aria-pressed",String(Boolean(locks[role])));$("lockToggle").textContent=locks[role]?"إلغاء تثبيت لون "+roleName(role):"تثبيت لون "+roleName(role);
 $("furnitureRoleLabel").textContent=roleName("furniture");
 $("colorTarget").textContent="لون "+roleName(role);
 $("materialLabel").textContent="خامة "+roleName(role);
 const select=$("materialSelect"),opts=materialOptions(room,role);
 if(select.dataset.options!==opts.join("|")){select.replaceChildren(...opts.map(id=>new Option(finishes[id].label,id)));select.dataset.options=opts.join("|")}
 select.value=materialId(role);$("materialSample").style.setProperty("--swatch",shown[role]);$("materialSample").style.backgroundImage='url("'+swatch(shown[role],materialId(role))+'")';$("materialDescription").textContent=finish(role).note;
 $("lockCount").textContent="الألوان المثبتة: "+order.filter(k=>locks[k]).length+" من 4";
 let current=shown[role];
 $("customPicker").value=current.toLowerCase();$("hexColor").value=current;$("hexColor").removeAttribute("aria-invalid");
 document.querySelectorAll(".color-preset").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.color===current)));
}
function render(motion=false){
 const p=multiplePalettes(locks,room),opts=available(p);
 if(opts.length&&!opts.some(x=>x.i===selected))selected=opts[0].i;
 $("optionTitle").textContent=opts.length?"تنسيقات مقترحة ("+opts.length+")":"تنسيقات مقترحة";
 $("optionHelp").textContent=opts.length?"اختر التنسيق لمعاينته":"كل الألوان مثبتة. ألغ تثبيت لون لإظهار البدائل.";
 const cards=opts.map(({v,i})=>{const style=styles[i],b=document.createElement("button");b.type="button";b.className="color-option";b.dataset.styleIndex=String(i);b.setAttribute("aria-pressed",String(i===selected));b.setAttribute("aria-label",style.name+"، "+order.map(k=>roleName(k)+" "+v[k]).join("، "));
 const title=document.createElement("span");title.className="option-name";title.textContent=style.name;
 const current=document.createElement("span");current.className="option-selected";current.textContent=i===selected?"محدد":"";title.append(current);
 const palette=document.createElement("span");palette.className="mini-palette";palette.setAttribute("aria-hidden","true");order.forEach(k=>{let sw=document.createElement("span");sw.style.backgroundColor=v[k];sw.title=roleName(k)+" "+v[k];palette.append(sw)});
 const note=document.createElement("small");note.textContent=style.note;b.append(title,palette,note);
 b.addEventListener("click",e=>{selected=i;document.querySelectorAll(".color-option").forEach(x=>{const active=Number(x.dataset.styleIndex)===i;x.setAttribute("aria-pressed",String(active));x.querySelector(".option-selected").textContent=active?"محدد":""});renderPreview(p,pointerAction(e));if(e.detail>0&&window.matchMedia("(max-width: 900px)").matches)$("preview-title").scrollIntoView({block:"start",behavior:"auto"})});
 return {b,group:style.group};
 });
 // Keep compatibility with the previous embedded HTML while the updated page deploys.
 const groups=[["modern","theoryOptions","المدارس الحديثة"],["historic","interiorOptions","مدارس وأنماط تاريخية"],["regional","regionalOptions","أنماط إقليمية ومعاصرة"]];
 groups.forEach(([group,id,label])=>{
  let target=$(id);
  if(!target){
   const section=document.createElement("section"),heading=document.createElement("h3");
   section.className="color-style-group";heading.id=id+"Title";heading.textContent=label;section.setAttribute("aria-labelledby",heading.id);
   target=document.createElement("div");target.id=id;target.className="color-options";target.setAttribute("role","group");section.append(heading,target);
   $("interiorOptions").closest("section").after(section);
  }
  const section=target.closest("section");section.querySelector("h3").textContent=label;section.querySelector("p")?.remove();
  target.setAttribute("aria-label",label);
  const row=cards.filter(x=>x.group===group).map(x=>x.b);target.replaceChildren(...row);section.hidden=!row.length;
 });
 renderPreview(p,motion);$("colorNote").textContent="";
}
$("materialSelect").addEventListener("change",e=>{const id=e.target.value;if(!materialOptions(room,role).includes(id))return;(materialOverrides[room]??={})[role]=id;renderPreview(multiplePalettes(locks,room),false)});
function setBase(c,motion=false){locks[role]=c.toUpperCase();render(motion)}
document.querySelectorAll(".color-role").forEach(b=>b.addEventListener("click",()=>{role=b.dataset.role;syncControls();$("colorNote").textContent=""}));
document.querySelectorAll(".room-choice").forEach(b=>b.addEventListener("click",e=>{room=b.dataset.room;render(pointerAction(e))}));
document.querySelectorAll(".color-preset").forEach(b=>b.addEventListener("click",e=>setBase(b.dataset.color,pointerAction(e))));
$("customPicker").addEventListener("input",e=>setBase(e.target.value));
$("lockToggle").addEventListener("click",e=>{if(locks[role])delete locks[role];else locks[role]=shown[role];render(pointerAction(e))});
$("resetLocks").addEventListener("click",e=>{locks={};render(pointerAction(e))});
function applyHex(e){let x=$("hexColor").value.trim();if(/^#?[0-9a-f]{6}$/i.test(x)){setBase("#"+x.replace("#",""),pointerAction(e));}else{$("hexColor").setAttribute("aria-invalid","true");$("colorNote").textContent="أدخل رمزًا من ست خانات، مثل #AABBCC.";}}
$("applyHex").addEventListener("click",applyHex);$("hexColor").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();applyHex()}});$("hexColor").addEventListener("input",()=>{$("hexColor").removeAttribute("aria-invalid");$("colorNote").textContent=""});
async function copyText(txt){if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(txt);return}catch(e){}}const t=document.createElement("textarea");t.value=txt;t.style.position="fixed";t.style.opacity="0";document.body.append(t);t.select();const ok=document.execCommand("copy");t.remove();if(!ok)throw Error("copy")}
$("copyPalette").addEventListener("click",async()=>{try{await copyText(rooms[room].label+" | "+chosenName()+"\n"+order.map(k=>roleName(k)+": "+shown[k]+"، "+finish(k).label).join("\n"));$("copyResult").textContent="تم نسخ الألوان والخامات."}catch(e){$("copyResult").textContent="تعذر النسخ؛ يمكنك نسخ الأكواد الظاهرة."}});
function shareUrl(){
 const url=new URL("https://yousefalhammam-cpu.github.io/architectural-consultancy/colors.html");url.searchParams.set("palette","1");url.searchParams.set("room",room);url.searchParams.set("style",styles[selected].slug);order.forEach(k=>{if(locks[k])url.searchParams.set(k,locks[k]);url.searchParams.set("mat-"+k,materialId(k))});return url.href;
}
function buildBoard(){
 const w=1440,h=1350,c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.fillStyle="#F3F1ED";x.fillRect(0,0,w,h);x.fillStyle="#2B2D31";
 function rtl(t,px,py,size,weight="normal",color="#2B2D31"){x.font=weight+" "+size+"px \"IBM Plex Sans Arabic\", \"Noto Sans Arabic\", Tahoma, Arial, sans-serif";x.fillStyle=color;x.direction="rtl";x.textAlign="right";x.textBaseline="middle";x.fillText(t,px,py)}
 rtl("لوحة التصميم",1380,72,48,"bold");rtl(rooms[room].label+"، "+chosenName(),1380,135,31);
 const y=180,iw=1320,ih=880;
 if(isSceneReady()){paintPhoto(shown);const image=$("roomCanvas"),scale=Math.min(iw/image.width,ih/image.height),pw=image.width*scale,ph=image.height*scale;x.fillStyle="#E4E0D9";x.fillRect(60,y,iw,ih);x.drawImage(image,60+(iw-pw)/2,y+(ih-ph)/2,pw,ph)}
 else{order.forEach((k,i)=>{x.fillStyle=shown[k];x.fillRect(60+i*330,y,330,ih)})}
 // Four swatches in RTL order, exact digital codes and proposed materials.
 const gap=12,cw=(1320-36)/4,sy=1080;
 order.forEach((k,i)=>{const px=60+(3-i)*(cw+gap);x.fillStyle=shown[k];x.fillRect(px,sy,cw,84);
 const kind=finish(k).kind,im=x.getImageData(px,sy,cw,84);for(let j=0;j<im.data.length;j+=4){const n=j/4,delta=tone(kind,n%im.width,Math.floor(n/im.width),80,80);for(let q=0;q<3;q++)im.data[j+q]=clamp(im.data[j+q]+delta,0,255)}x.putImageData(im,px,sy);x.strokeStyle="#9b9b9b";x.lineWidth=2;x.strokeRect(px,sy,cw,84);rtl(roleName(k),px+cw,sy+110,25,"bold");x.direction="ltr";x.textAlign="right";x.font="22px Arial, \"DejaVu Sans\", sans-serif";x.fillStyle="#444";x.fillText(shown[k],px+cw,sy+142);rtl(finish(k).label,px+cw,sy+172,18);});
 rtl("يوسف ال همام للاستشارات المعمارية، معاينة تقريبية للألوان والخامات",1380,1320,19,"normal","#575960");
 return c;
}
let boardObjectUrl=null;
function saveBoard(e){try{stopPhotoFade();const c=buildBoard(),raw=atob(c.toDataURL("image/png").split(",")[1]),data=Uint8Array.from(raw,ch=>ch.charCodeAt(0));if(boardObjectUrl)URL.revokeObjectURL(boardObjectUrl);boardObjectUrl=URL.createObjectURL(new Blob([data],{type:"image/png"}));$("boardImage").src=boardObjectUrl;$("downloadBoard").href=boardObjectUrl;$("downloadBoard").download="color-moodboard-"+room+".png";$("boardDialog").dataset.motion=String(pointerAction(e));$("boardDialog").showModal();$("copyResult").textContent="لوحة التصميم جاهزة للتنزيل."}catch(e){$("copyResult").textContent="تعذر إعداد الصورة. يمكنك مشاركة رابط التنسيق."}}
$("closeBoard").addEventListener("click",e=>{$("boardDialog").dataset.motion=String(pointerAction(e));$("boardDialog").close()});
$("boardDialog").addEventListener("cancel",()=>{$("boardDialog").dataset.motion="false"});
$("saveBoard").addEventListener("click",saveBoard);
$("shareBoard").addEventListener("click",async()=>{const url=shareUrl();try{if(navigator.share){let data={title:"لوحة تصميم "+rooms[room].label,text:chosenName(),url};if(navigator.canShare&&isSceneReady()){try{const raw=atob(buildBoard().toDataURL("image/png").split(",")[1]);const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));const file=new File([bytes],"color-moodboard-"+room+".png",{type:"image/png"});if(navigator.canShare({files:[file]}))data={title:data.title,text:data.text,files:[file]}}catch(e){}}await navigator.share(data);$("copyResult").textContent="تم فتح المشاركة."}else{await copyText(url);$("copyResult").textContent="تم نسخ رابط التنسيق."}}catch(e){if(e?.name==="AbortError")return;try{await copyText(url);$("copyResult").textContent="تم نسخ رابط التنسيق."}catch(e2){$("shareLink").href=url;$("shareLink").hidden=false;$("copyResult").textContent="افتح رابط التنسيق للمشاركة."}}});
render();
})();
