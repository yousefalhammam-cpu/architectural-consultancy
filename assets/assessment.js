"use strict";
const axes=[{"title":"كفاءة توزيع المساحات","intro":"هل يخدم توزيع الغرف احتياجات الأسرة؟","qs":[["هل تتناسب أحجام الغرف مع احتياجات أفراد الأسرة؟","راجع أبعاد الغرف مع عدد المستخدمين والأثاث الفعلي قبل اعتماد المخطط."],["هل يخلو المخطط قدر الإمكان من المساحات المهدرة والممرات غير الضرورية؟","أعد دراسة الممرات والفراغات غير المستغلة لتحسين كفاءة المساحة."],["هل يمكن وضع الأثاث الأساسي دون تعطيل استخدام الغرف؟","جرّب مخطط أثاث بأبعاد واقعية وتحقق من فراغات الحركة وفتح الأبواب."]],"service":"تحسين المساحات وتوزيع الأثاث"},{"title":"الخصوصية والوظائف","intro":"كيف يتعامل المخطط مع الحياة اليومية والضيوف؟","qs":[["هل تتحقق خصوصية غرف النوم عن مناطق استقبال الضيوف؟","ادرس الفصل بين مناطق النوم والاستقبال ومسارات الوصول إليها."],["هل يحافظ المدخل على خصوصية الفراغات العائلية؟","راجع خطوط الرؤية من المدخل إلى الفراغات الخاصة وأضف معالجة مناسبة."],["هل ترتبط المرافق والخدمات بالغرف التي تحتاجها بسهولة؟","راجع قرب المطبخ ودورات المياه والتخزين من مناطق الاستخدام مع مراعاة الخصوصية."]],"service":"دراسة المخططات المعمارية"},{"title":"الإضاءة والتهوية الطبيعية","intro":"هل تدعم الفتحات جودة البيئة الداخلية؟","qs":[["هل تصل الإضاءة الطبيعية إلى الفراغات الرئيسية نهارًا؟","راجع مواقع النوافذ والعوائق المحيطة وتوزيع الإضاءة الطبيعية."],["هل توجد فتحات مناسبة للتهوية الطبيعية عندما تسمح الظروف الخارجية؟","ادرس مسارات الهواء وإمكان التهوية المتقاطعة مع مراعاة المناخ وجودة الهواء."],["هل يمكن التحكم في وهج الشمس المباشرة عبر النوافذ؟","ادرس اتجاه النوافذ والتظليل والستائر والزجاج المناسب للحد من الوهج."]],"service":"دراسة المخططات والاستشارات المعمارية"},{"title":"الحركة وسهولة الوصول","intro":"هل يمكن استخدام المبنى والتنقل داخله بسهولة؟","qs":[["هل توجد مسارات حركة واضحة بين الغرف والمداخل؟","راجع تسلسل الحركة والتقاطعات والعوائق في المسارات الرئيسية."],["هل تتوفر إمكانية وصول مناسبة لكبار السن والأشخاص محدودي الحركة؟","راجع المداخل والأبواب والمناسيب ودورات المياه وفق احتياجات المستخدمين مع مختص."],["هل يمكن فتح الأبواب واستخدام الممرات دون تعارض مع الأثاث؟","تحقق من اتجاه فتح الأبواب وعروض الحركة الفعلية في المخطط."]],"service":"دراسة المخططات وتحسين المساحات"},{"title":"الراحة الحرارية وكفاءة الطاقة","intro":"هل يأخذ التصميم مناخ الموقع والراحة الحرارية في الاعتبار؟","qs":[["هل أخذ تصميم النوافذ والواجهات اتجاه الشمس في الاعتبار؟","ادرس اتجاهات الواجهات ومساحات الزجاج والتظليل وفق مناخ الموقع."],["هل تم تحديد العزل الحراري المناسب للجدران والأسقف؟","تحقق من مواصفات العزل والزجاج مع مختص وفق المتطلبات المحلية."],["هل تمت مراعاة توزيع التكييف بما يناسب استخدام الغرف وأحمالها؟","اطلب حساب الأحمال الحرارية وتنسيق مخطط التكييف مع التصميم المعماري."]],"service":"تطوير الواجهات والاستشارات المعمارية"}];
function evaluate(answers, axes){const dims=axes.map((a,i)=>{const values=answers[i].filter(x=>x===0||x===1||x===2);return {known:values.length,score:values.length>=2?Math.round(values.reduce((s,x)=>s+x,0)/(2*values.length)*100):null}});const known=dims.reduce((s,x)=>s+x.known,0);const score=known>=12&&dims.every(x=>x.score!==null)?Math.round(dims.reduce((s,x)=>s+x.score,0)/dims.length):null;return {dims,known,score}}
const choices=[{v:"2",label:"نعم"},{v:"1",label:"جزئيًا"},{v:"0",label:"لا"},{v:"unknown",label:"غير متأكد"}];
const answers=axes.map(a=>a.qs.map(()=>undefined));
let step=0;
const $=id=>document.getElementById(id);
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const labelScore=n=>n===null?"معلومات غير كافية":n>=80?"جيد مبدئيًا":n>=60?"فرص للتحسين":"يحتاج مراجعة";
function render(focus=false){
const a=axes[step];
$("stepNum").textContent="المحور "+(step+1)+" من "+axes.length;
$("progress").value=answers.flat().filter(x=>x!==undefined).length;
$("answered").textContent=$("progress").value+" / 15 سؤالًا";
$("axisTitle").textContent=a.title;$("axisIntro").textContent=a.intro;
$("questions").innerHTML=a.qs.map((q,j)=>'<fieldset class="assess-question"><legend>'+esc(q[0])+'</legend><div class="assess-options">'+choices.map(c=>{const v=answers[step][j],checked=c.v==="unknown"?v===null:String(v)===c.v;return '<label class="assess-option"><input type="radio" name="q'+j+'" value="'+c.v+'" '+(checked?"checked":"")+' required><span>'+c.label+'</span></label>'}).join("")+'</div></fieldset>').join("");
$("prev").hidden=step===0;$("next").textContent=step===axes.length-1?"عرض النتيجة":"التالي";$("error").textContent="";
if(focus)$("axisTitle").focus();
}
$("questions").addEventListener("change",e=>{if(e.target.matches('input[type=radio]')){const j=Number(e.target.name.slice(1));answers[step][j]=e.target.value==="unknown"?null:Number(e.target.value);$("progress").value=answers.flat().filter(x=>x!==undefined).length;$("answered").textContent=$("progress").value+" / 15 سؤالًا";$("error").textContent=""}});
$("prev").addEventListener("click",()=>{if(step>0){step--;render(true)}});
$("assessmentForm").addEventListener("submit",e=>{e.preventDefault();if(answers[step].some(x=>x===undefined)){$("error").textContent="أجب عن جميع أسئلة هذا المحور أو اختر غير متأكد.";return}if(step<axes.length-1){step++;render(true)}else showResults()});
function showResults(){
const r=evaluate(answers,axes);
$("quiz").hidden=true;$("results").hidden=false;
$("totalScore").textContent=r.score===null?"—":r.score+"٪";
$("resultLabel").textContent=labelScore(r.score);
$("coverage").textContent="إجابات محددة: "+r.known+" من 15. تم استبعاد إجابات غير متأكد من الدرجات.";
$("scoreExplain").textContent=r.score===null?"لا يمكن إصدار درجة إجمالية موثوقة وفق هذه الأداة. يلزم 12 إجابة محددة على الأقل وإجابتان في كل محور.":"النتيجة متوسط متساوي الأوزان للمحاور الخمسة، وهي مؤشر ذاتي وليست قياسًا هندسيًا.";
$("axisResults").innerHTML=axes.map((a,i)=>{const d=r.dims[i];return '<div class="axis-result"><div><strong>'+esc(a.title)+'</strong><span>'+ (d.score===null?"غير كافٍ":d.score+"٪")+'</span></div>'+(d.score===null?'<p>يلزم استكمال المعلومات.</p>':'<progress max="100" value="'+d.score+'" aria-label="'+esc(a.title)+'"></progress><p>'+labelScore(d.score)+'</p>')+'</div>'}).join("");
const tips=[];axes.forEach((a,i)=>a.qs.forEach((q,j)=>{const v=answers[i][j];if(v!==2)tips.push({rank:v===0?0:v===1?1:2,text:(v===null?"تحقق من هذه النقطة: ":"")+q[1],axis:a.title})}));tips.sort((a,b)=>a.rank-b.rank);
$("recommendations").innerHTML=tips.length?tips.map(t=>'<li><span>'+esc(t.axis)+'</span>'+esc(t.text)+'</li>').join(""):'<li>تشير إجاباتك إلى نتيجة جيدة مبدئيًا. راجع المخطط والأبعاد والاشتراطات مع مهندس مختص قبل التنفيذ.</li>';
const needs=axes.map((a,i)=>({a,d:r.dims[i],risk:answers[i].filter(v=>v===0).length,unknown:answers[i].filter(v=>v===null).length})).sort((x,y)=>y.risk-x.risk||(x.d.score??-1)-(y.d.score??-1)||y.unknown-x.unknown);
$("suggestedService").textContent=r.score===100&&r.known===15?"دراسة المخططات المعمارية للتحقق النهائي":needs[0].a.service;
$("resultsTitle").focus();$("results").scrollIntoView({block:"start"});
}
$("restart").addEventListener("click",()=>{answers.forEach(a=>a.fill(undefined));step=0;$("results").hidden=true;$("quiz").hidden=false;render(true);$("quiz").scrollIntoView({block:"start"})});
$("editAnswers").addEventListener("click",()=>{step=0;$("results").hidden=true;$("quiz").hidden=false;render(true);$("quiz").scrollIntoView({block:"start"})});
$("printResults").addEventListener("click",()=>window.print());
render();