(function(){
'use strict';
var API='https://zujlajyakkddydaydqhg.supabase.co/functions/v1/career-switch';
var KEY='sb_publishable_nTiFaYQHVBSboK_uzxOtkQ_BCurnPES';
try{var o=new URLSearchParams(location.search).get('api');if(o&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname))API=o;}catch(e){}
var WA='918088648210';
var DOMAINS=['Azure Cloud','AWS Cloud','DevOps','Azure Virtual Desktop (AVD)','Data Engineering','Data Science / ML','Generative AI','Cybersecurity','Power Platform','SRE / Platform','Full-stack Development','Test Automation','SAP','Salesforce'];
var DAYS=[30,60,90,120,180,365];
var ERR={consent:'Please tick the consent box.',adult:'This service is for people aged 18 or older.',email:'Please check your email address, or leave it empty.',resume_short:'Your resume text looks too short. Upload the file again or paste more detail.',target:'Pick or type the domain you want.',days:'Days must be between 7 and 730.',hours:'Study hours must be between 0.5 and 16.',too_many:'Too many tries from this device. Please wait an hour and try again.',ai_not_configured:'The advisor is being set up. Please try again in a little while.',ai_failed:'The AI could not finish this time. Please try again.',payment_required:'Payment is needed to unlock the report.',payment_invalid:'We could not verify the payment. If money was taken, WhatsApp us and we will fix it.',payment_setup:'Payment could not start. Please try again.',not_found:'This report link is not valid.',server:'Something went wrong on our side. Please try again.',network:'Network problem. Check your connection and try again.'};
var S={resume:'',file:'',target:'',days:90,hours:2,sess:null,qs:[],ans:[]};
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
/* Same rules as the server (tested in redtest.cjs). */
function redact(t) {
  var n = 0;
  var tag = function (label) { return function () { n++; return label; }; };
  var CITY = "(?:flat|house|h\\.?\\s?no|door|plot|road|rd|street|lane|nagar|layout|cross|main road|sector|colony|apartments?|apts?|floor|block|near|opp|post|dist|district|taluk|village|tehsil|bengaluru|bangalore|hyderabad|chennai|mumbai|pune|delhi|kolkata|noida|gurgaon|gurugram|ahmedabad|kochi|mysore|mysuru|coimbatore|karnataka|telangana|tamil nadu|maharashtra|kerala|andhra pradesh)";
  var cityRe = new RegExp("\\b" + CITY + "\\b", "i");
  var pinRe = /(?:^|[^\d.])[1-9]\d{2}\s?\d{3}(?![\d.])/;
  t = String(t)
    // e-mail, including "name [at] gmail [dot] com"
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, tag("[email]"))
    .replace(/[A-Za-z0-9._%+-]+\s*(?:\[at\]|\(at\)|\{at\})\s*[A-Za-z0-9-]+\s*(?:\[dot\]|\(dot\)|\{dot\}|\.)\s*[A-Za-z]{2,}/gi, tag("[email]"))
    // links and social profiles
    .replace(/\b(?:https?:\/\/|www\.)\S+/gi, tag("[link]"))
    .replace(/\b(?:[a-z]{2,3}\.)?(?:linkedin|github|gitlab|twitter|facebook|instagram)\.com\/\S*/gi, tag("[link]"))
    // personal-details lines: "Label: value" (needs the colon or dash, so "PAN India" or "Pandas" are safe)
    .replace(/\b(?:father'?s name|mother'?s name|spouse'?s? name|husband'?s name|wife'?s name|gender|sex|marital status|religion|caste|nationality|date of birth|d\.?\s?o\.?\s?b\.?|born(?: on)?|age|blood group|place of birth|passport(?: no\.?| number)?|pan(?: no\.?| number| card(?: no\.?)?)?|aadhaa?r(?: no\.?| number| card(?: no\.?)?)?|voter id|epic(?: no\.?)?|driving licen[cs]e(?: no\.?| number)?|(?:permanent|current|present|residential|correspondence|home|postal)?\s*address)\s*[:–][^\n|;]*/gi, tag("[personal detail]"))
    // date of birth written inline
    .replace(/\b(?:d\.?\s?o\.?\s?b\.?|date of birth|born(?: on)?)\b\s*[:\-–]?\s*(?:\d{1,4}[\/.\- ]\d{1,2}[\/.\- ]\d{1,4}|\d{1,2}(?:st|nd|rd|th)?[\s\-]+[A-Za-z]{3,9}[\s\-,]+\d{4}|[A-Za-z]{3,9}\s+\d{1,2},?\s+\d{4})/gi, tag("[dob]"))
    // ID numbers by their own shape
    .replace(/\b[A-Z]{5}\d{4}[A-Z]\b/g, tag("[id-number]"))                                  // PAN
    .replace(/(?<![\d.])[2-9]\d{3}\s\d{4}\s\d{4}(?![\d.])/g, tag("[id-number]"))               // Aadhaar 1234 5678 9012
    .replace(/\b(?:voter|epic)\b[^\n]{0,15}?\b[A-Z]{3}\d{7}\b/gi, tag("[id-number]"))
    .replace(/\b(?:passport)\b[^\n]{0,15}?\b[A-Z]\d{7}\b/gi, tag("[id-number]"))
    .replace(/\b[A-Z]{2}[- ]?\d{2}[- ]?(?:19|20)\d{2}\d{7}\b/g, tag("[id-number]"))            // driving licence
    // phone numbers: Indian mobile, landline, international. Never IPs, ports, years or versions.
    .replace(/(?<![\w.+])\+\d{1,3}[\s-]?\(?\d{1,4}\)?[\s-]?\d{3,5}[\s-]?\d{3,5}(?![\d.])/g, tag("[phone]"))
    .replace(/(?<![\w.])(?:91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}(?![\d.])/g, tag("[phone]"))
    .replace(/(?<![\w.])0\d{2,4}[\s-]\d{3,4}[\s-]?\d{4}(?![\d.])/g, tag("[phone]"))
    // PIN with a label
    .replace(/\b(?:pin|pincode|pin code|zip)\s*[:\-]?\s*[1-9]\d{2}\s?\d{3}\b/gi, tag("[pincode]"));
  // address lines: a line with a PIN code and an address word or city, or a line that starts like a house address
  var spanRe = new RegExp("(?:\\b(?:flat|house|h\\.?\\s?no|door\\s?no|plot\\s?no)\\b|#\\s?\\d)?[^\\n.;|]{0,90}?\\b" + CITY + "\\b[^\\n.;|]{0,60}?[1-9]\\d{2}\\s?\\d{3}(?![\\d.])", "gi");
  t = t.split("\n").map(function (line) {
    var houseStart = /^[ \t]*(?:flat|house|h\.?\s?no|door\s?no|plot\s?no|#\s?\d)\b/i.test(line);
    if (line.length <= 160 && ((pinRe.test(line) && cityRe.test(line)) || houseStart)) { n++; return "[address]"; }
    // long lines (e.g. a PDF without line breaks): remove only the address part
    return line.replace(spanRe, function () { n++; return "[address]"; });
  }).join("\n");
  return { text: t, count: n };
}
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
$('yr').textContent=new Date().getFullYear();

function show(v){['intro','resume','domain','time','load','quiz','report'].forEach(function(x){$('v-'+x).hidden=x!==v});window.scrollTo(0,0);}
[].forEach.call(document.querySelectorAll('[data-go]'),function(b){b.addEventListener('click',function(){show(b.getAttribute('data-go'))})});

function api(body){
  return fetch(API,{method:'POST',headers:{'content-type':'application/json',apikey:KEY},body:JSON.stringify(body)})
   .then(function(r){return r.json().catch(function(){return{error:'server'}}).then(function(j){if(!r.ok||j.error)throw new Error(j.error||'server');return j;})},
         function(e){if(e&&e.message&&ERR[e.message])throw e;throw new Error('network')});
}
var loadTimer;
function loading(msgs,sub){show('load');$('loadsub').textContent=sub;var i=0;$('loadmsg').textContent=msgs[0];clearInterval(loadTimer);loadTimer=setInterval(function(){i=Math.min(i+1,msgs.length-1);$('loadmsg').textContent=msgs[i]},7000);}
function stopLoading(){clearInterval(loadTimer)}

/* ---- step 1: resume ---- */
var drop=$('drop'),file=$('file');
drop.addEventListener('click',function(){file.click()});
drop.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();file.click()}});
['dragover','dragenter'].forEach(function(t){drop.addEventListener(t,function(e){e.preventDefault();drop.classList.add('over')})});
['dragleave','drop'].forEach(function(t){drop.addEventListener(t,function(e){e.preventDefault();drop.classList.remove('over')})});
drop.addEventListener('drop',function(e){if(e.dataTransfer.files[0])readFile(e.dataTransfer.files[0])});
file.addEventListener('change',function(){if(file.files[0])readFile(file.files[0])});
function readFile(f){
  $('e1').textContent='';$('fileok').hidden=true;
  if(f.size>8*1024*1024){$('e1').textContent='File is larger than 8 MB.';return;}
  var name=f.name.toLowerCase(),p;
  if(name.endsWith('.pdf')){
    p=import('./vendor/pdf.min.mjs').then(function(lib){lib.GlobalWorkerOptions.workerSrc=new URL('vendor/pdf.worker.min.mjs',location.href).href;
      return f.arrayBuffer().then(function(buf){return lib.getDocument({data:buf,isEvalSupported:false,enableXfa:false}).promise})}).then(function(pdf){
      var jobs=[];for(var i=1;i<=Math.min(pdf.numPages,8);i++)jobs.push(pdf.getPage(i).then(function(pg){return pg.getTextContent()}).then(function(t){return t.items.map(function(x){return x.str+(x.hasEOL?'\n':' ')}).join('')}));
      return Promise.all(jobs).then(function(a){return a.join('\n')});});
  }else if(name.endsWith('.docx')){
    if(!window.mammoth){$('e1').textContent='Word reader is still loading. Try again in a moment.';return;}
    p=f.arrayBuffer().then(function(buf){return mammoth.extractRawText({arrayBuffer:buf})}).then(function(r){return r.value});
  }else if(name.endsWith('.txt')){p=f.text();}
  else{$('e1').textContent='Please upload a PDF, DOCX or TXT file.';return;}
  p.then(function(t){
    t=(t||'').replace(/[ \t]+/g,' ').trim();
    if(t.replace(/\s/g,'').length<200){$('e1').textContent='We could not read enough text from this file (it may be a scanned image). Please paste your resume text instead.';return;}
    $('resume').value=t.slice(0,24000);S.file=f.name;$('fileok').textContent='✓ Read '+f.name+' ('+t.split(/\s+/).length+' words). You can check the text below.';$('fileok').hidden=false;
  }).catch(function(){$('e1').textContent='Could not read this file. Please paste your resume text instead.'});
}
$('resume').addEventListener('input',function(){$('reviewnote').hidden=true});
$('n1').addEventListener('click',function(){
  var t=$('resume').value.trim();
  if(t.replace(/\s/g,'').length<200){$('e1').textContent=ERR.resume_short;return;}
  var rd=redact(t);$('e1').textContent='';
  if(rd.count){S.resume=rd.text;$('resume').value=rd.text;$('reviewnote').innerHTML='<b>We removed '+rd.count+' personal detail'+(rd.count>1?'s':'')+'</b> (marked like [email], [phone], [address]). Automatic removal is not perfect: please read the text below, delete anything else private, then tap Next again.';$('reviewnote').hidden=false;$('reviewnote').scrollIntoView({behavior:'smooth',block:'center'});return;}
  S.resume=t;$('reviewnote').hidden=true;show('domain');
});

/* ---- step 2: domain ---- */
DOMAINS.forEach(function(d){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=d;b.setAttribute('aria-pressed','false');
  b.addEventListener('click',function(){[].forEach.call($('domains').children,function(c){c.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');$('target').value=d;});
  $('domains').appendChild(b);});
$('target').addEventListener('input',function(){[].forEach.call($('domains').children,function(c){c.setAttribute('aria-pressed',String(c.textContent===$('target').value))})});
$('n2').addEventListener('click',function(){var t=$('target').value.trim();if(t.length<2){$('e2').textContent=ERR.target;return;}S.target=t;$('e2').textContent='';show('time');});

/* ---- step 3: time ---- */
DAYS.forEach(function(d){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=d+' days';b.setAttribute('aria-pressed',String(d===90));
  b.addEventListener('click',function(){[].forEach.call($('dayschips').children,function(c){c.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');$('days').value=d;});
  $('dayschips').appendChild(b);});
$('days').addEventListener('input',function(){[].forEach.call($('dayschips').children,function(c){c.setAttribute('aria-pressed',String(parseInt(c.textContent)===+$('days').value))})});
$('hours').addEventListener('input',function(){$('hoursout').textContent=$('hours').value+' h'});
$('n3').addEventListener('click',function(){
  var d=parseInt($('days').value,10),h=parseFloat($('hours').value);
  if(!(d>=7&&d<=730)){$('e3').textContent=ERR.days;return;}
  if(!$('adult').checked){$('e3').textContent=ERR.adult;return;}
  var em=$('email').value.trim();if(em&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){$('e3').textContent=ERR.email;return;}
  if(!$('consent').checked){$('e3').textContent=ERR.consent;return;}
  S.days=d;S.hours=h;$('e3').textContent='';
  loading(['Reading your resume…','Understanding your experience…','Checking what '+S.target+' really means in jobs…','Writing your 12 questions…'],'This takes about 20–40 seconds.');
  api({action:'quiz',resume_text:S.resume,target:S.target,days:d,hours:h,name:$('name').value.trim(),email:$('email').value.trim(),adult:true,consent:true}).then(function(r){
    stopLoading();S.sess=r;S.qs=r.questions;S.ans=r.questions.map(function(){return null});store.set('vrisama_switch_last',r.id+'.'+r.token);history.replaceState(null,'','#r='+r.id+'.'+r.token);renderQuiz(r);
  }).catch(function(e){stopLoading();show('time');$('e3').textContent=ERR[e.message]||ERR.server;});
});

/* ---- step 4: quiz ---- */
function renderQuiz(r){
  $('qtarget').textContent=(r.profile&&r.profile.target&&r.profile.target.clean_name)||S.target;
  var t=(r.profile&&r.profile.target)||{};
  if(t.note){$('tnote').innerHTML='<b>First, an honest note:</b> '+esc(t.note)+(t.real_roles&&t.real_roles.length?'<br><b>Real job titles to aim for:</b> '+t.real_roles.map(esc).join(', '):'');$('tnote').hidden=false;}
  var box=$('questions');box.innerHTML='';
  r.questions.forEach(function(q,i){
    var d=document.createElement('fieldset');d.className='q';d.style.border='1px solid var(--line)';
    var h='<legend class="meta" style="padding:0 6px">Q'+(i+1)+' · '+esc(q.level)+' · '+esc(q.topic)+'</legend><p>'+esc(q.q)+'</p>';
    q.options.forEach(function(o,j){h+='<label><input type="radio" name="q'+i+'" value="'+j+'"><span>'+esc(o)+'</span></label>'});
    h+='<label class="idk"><input type="radio" name="q'+i+'" value="-1"><span>I don\'t know yet</span></label>';
    d.innerHTML=h;
    d.addEventListener('change',function(e){S.ans[i]=parseInt(e.target.value,10);prog();});
    box.appendChild(d);
  });
  var paid=r.paid_mode;$('n4').innerHTML=paid?'Get my report · ₹'+(r.price_paise/100)+' &rarr;':'Get my report (free during pilot) &rarr;';
  prog();show('quiz');
}
function prog(){var n=S.ans.filter(function(a){return a!==null}).length;$('qprog').textContent=n+' of '+S.qs.length+' answered';}
var qarmed=false;$('qdel').addEventListener('click',function(e){e.preventDefault();var a=this;
  if(!qarmed){qarmed=true;a.textContent='Tap again to delete this check permanently';setTimeout(function(){qarmed=false;a.textContent='Delete this check and my data'},6000);return;}
  api({action:'delete',id:S.sess.id,token:S.sess.token}).then(function(){try{localStorage.removeItem('vrisama_switch_last')}catch(x){}history.replaceState(null,'',location.pathname+location.search);location.reload();}).catch(function(x){$('e4').textContent=ERR[x.message]||ERR.server;});});
$('n4').addEventListener('click',function(){
  var miss=S.ans.indexOf(null);
  if(miss>=0){$('e4').textContent='Please answer question '+(miss+1)+' (or choose "I don\'t know yet").';var q=$('questions').children[miss];if(q)q.scrollIntoView({behavior:'smooth',block:'center'});return;}
  $('e4').textContent='';$('n4').disabled=true;
  api({action:'pay',id:S.sess.id,token:S.sess.token}).then(function(p){
    if(p.mode==='free')return analyze(null);
    return loadRzp().then(function(){
      var rz=new Razorpay({key:p.key_id,order_id:p.order_id,amount:p.amount,currency:'INR',name:'Vrisama',description:'Career Switch Report · '+S.target,theme:{color:'#0B3FC4'},
        handler:function(res){analyze({order_id:res.razorpay_order_id,payment_id:res.razorpay_payment_id,signature:res.razorpay_signature})},
        modal:{ondismiss:function(){$('n4').disabled=false;$('e4').textContent='Payment was cancelled. Tap the button to try again.'}}});
      rz.on('payment.failed',function(){$('e4').textContent='Payment failed. No money was taken, or it will be refunded automatically. Please try again.'});
      rz.open();
    });
  }).catch(function(e){$('n4').disabled=false;$('e4').textContent=ERR[e.message]||ERR.server;});
});
function loadRzp(){return window.Razorpay?Promise.resolve():new Promise(function(ok,no){var s=document.createElement('script');s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=ok;s.onerror=function(){no(new Error('payment_setup'))};document.head.appendChild(s);});}
function analyze(payment){
  loading(['Scoring your answers…','Pulling 25 live job posts in India…','Counting the skills employers ask for…','Comparing them with your resume…','Building your day-by-day plan…','Writing your honest verdict…'],'Deep analysis takes about 40–90 seconds. Please keep this page open.');
  return api({action:'analyze',id:S.sess.id,token:S.sess.token,answers:S.ans,payment:payment}).then(function(r){
    stopLoading();var link=S.sess.id+'.'+S.sess.token;store.set('vrisama_switch_last',link);history.replaceState(null,'','#r='+link);renderReport(r);
  }).catch(function(e){stopLoading();show('quiz');$('n4').disabled=false;$('e4').textContent=(ERR[e.message]||ERR.server)+(payment?' Your payment is saved; tap the button again to retry.':'');});
}

/* ---- report ---- */
var LV={realistic:'REALISTIC',stretch:'POSSIBLE WITH EFFORT',not_realistic:'NOT REALISTIC YET'};
function bars(arr,cls,max){return (arr||[]).map(function(x){var w=max?Math.max(4,Math.round(100*(x.jobs||0)/max)):0;return '<div class="bar"><span>'+esc(x.skill)+'</span><i class="'+cls+'" style="width:'+w+'%"></i><em>'+(x.jobs|0)+'</em></div>'}).join('');}
function renderReport(r){
  var R=r.report||{},v=R.verdict||{},sm=R.summary||{},m=R.market||{},jobs=r.jobs||[],nm=r.name?esc(r.name)+', ':'';
  var maxJ=jobs.length||Math.max.apply(null,[1].concat((m.must_have||[]).map(function(x){return x.jobs||0})));
  var h='';
  h+='<div class="verdict '+esc(v.level)+'"><span class="tag">'+(LV[v.level]||'VERDICT')+'</span>'+(r.name?'<p style="margin:0 0 6px;color:#B4C3F0;font-weight:700">'+esc(r.name)+"'s career switch report · "+esc(r.target)+'</p>':'')+'<h2>'+esc(v.headline)+'</h2><p>'+esc(v.honest_note)+'</p>'+
     '<div class="stats"><div><b>'+(R.readiness_pct|0)+'%</b><span>ready today</span></div><div><b>'+(r.score|0)+'/'+(r.total|0)+'</b><span>knowledge check</span></div><div><b>'+(v.realistic_days|0)+'</b><span>realistic days (you chose '+(r.days|0)+')</span></div><div><b>Day '+(R.apply_from_day|0)+'</b><span>start applying</span></div></div></div>';
  h+='<div class="summary"><span class="stepnum">Your summary</span><h3>Aim for: '+esc(R.recommended_role)+'</h3><p class="one">'+esc(sm.one_line)+'</p><div class="two"><div><b>What you already have</b><ul>'+(sm.have||[]).map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul></div><div><b>What you need to do in '+(sm.in_days|0)+' days</b><ul>'+(sm.todo||[]).map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul></div></div>'+
     '<div class="actions noprint"><a class="btn wa" id="share" target="_blank" rel="noopener">Send summary on WhatsApp</a><button class="btn ghost" type="button" id="pdf">Save as PDF</button><button class="btn ghost" type="button" id="copy">Copy report link</button></div><p class="noprint" style="font-size:.85rem;color:var(--dim);margin-top:12px">Anyone with your report link can open it. Share it only with people you trust. Reports are deleted automatically after 90 days.</p></div>';
  h+='<div class="two"><div class="card sec"><h3>Strengths you carry over</h3><ul class="list">'+(R.have||[]).map(function(x){return'<li><b>'+esc(x.skill)+'</b><small>'+esc(x.why_it_helps)+'</small></li>'}).join('')+'</ul></div>'+
     '<div class="card sec"><h3>Gaps to close</h3><ul class="list">'+(R.gaps||[]).map(function(x){return'<li><b>'+esc(x.skill)+'</b><span class="pri '+(x.priority==='must'?'must':'good')+'">'+(x.priority==='must'?'must have':'good to have')+'</span><small>You now: '+esc(x.now)+' · about '+(x.days|0)+' days</small></li>'}).join('')+'</ul></div></div>';
  h+='<div class="card sec"><h3>What the job market asks for</h3><p class="sub" style="color:var(--dim);margin-bottom:10px">'+esc(m.source_note)+(m.salary_note?' · '+esc(m.salary_note):'')+'</p><b>Must have</b>'+bars(m.must_have,'',maxJ)+'<b style="display:block;margin-top:14px">Better to have</b>'+bars(m.better_to_have,'b',maxJ)+'</div>';
  h+='<div class="card sec"><h3>Your day-by-day plan</h3><div class="plan">'+(R.plan||[]).map(function(p){return'<div class="phase"><span class="d">Days '+esc(p.days)+'</span><strong>'+esc(p.focus)+'</strong><ul>'+(p.tasks||[]).map(function(t){return'<li>'+esc(t)+'</li>'}).join('')+'</ul><span class="out">✓ '+esc(p.outcome)+'</span></div>'}).join('')+'</div>'+
     ((R.certifications||[]).length?'<h3 style="margin-top:8px">Certifications</h3><ul class="list">'+R.certifications.map(function(c){return'<li><b>'+esc(c.name)+'</b> · '+esc(c.when)+'<small>'+esc(c.why)+'</small></li>'}).join('')+'</ul>':'')+
     ((R.portfolio||[]).length?'<h3 style="margin-top:14px">Projects to show employers</h3><ul class="list">'+R.portfolio.map(function(c){return'<li>'+esc(c)+'</li>'}).join('')+'</ul>':'')+'</div>';
  if(jobs.length)h+='<div class="card sec"><h3>'+jobs.length+' live jobs in India for this path</h3><div class="jobs">'+jobs.map(function(j){var sal=j.salary_min?' · ₹'+(j.salary_min/100000).toFixed(1)+'–'+(j.salary_max/100000).toFixed(1)+' LPA':'';return(j.url?'<a class="job" href="'+esc(j.url)+'" target="_blank" rel="noopener nofollow">':'<div class="job">')+'<b>'+esc(j.title)+'</b><small>'+esc(j.company)+' · '+esc(j.location)+sal+(j.posted?' · posted '+esc(j.posted):'')+'</small>'+(j.url?'</a>':'</div>')}).join('')+'</div></div>';
  var tq=((r.profile&&r.profile.target&&r.profile.target.job_search_query)||(R.recommended_role||r.target||'')).replace(/\([^)]*\)/g,' ').replace(/[^A-Za-z0-9+#. ]+/g,' ').replace(/\s+/g,' ').trim();
  var qe=encodeURIComponent(tq),slug=tq.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  var SITES=[['Naukri','N','#2D6DF6','https://www.naukri.com/'+slug+'-jobs','India\'s largest job site'],['LinkedIn Jobs','in','#0A66C2','https://www.linkedin.com/jobs/search/?keywords='+qe+'&location=India','Recruiters + referrals'],['Indeed India','i','#2557A7','https://in.indeed.com/jobs?q='+qe+'&l=India','Big mix of company jobs'],['foundit','f','#6E3CD1','https://www.foundit.in/srp/results?query='+qe,'Formerly Monster India']];
  if(tq)h+='<div class="card sec"><h3>Look for jobs on the best job sites</h3><p style="color:var(--dim);margin-bottom:14px">Live searches for <b>'+esc(tq)+'</b> in India. Set a job alert on each so new posts come to you, and apply from <b>day '+(R.apply_from_day|0)+'</b> of your plan.</p><div class="sites">'+SITES.map(function(s){return'<a class="site" href="'+esc(s[3])+'" target="_blank" rel="noopener"><i style="background:'+s[2]+'">'+s[1]+'</i><span><b>'+s[0]+' &rarr;</b><small>'+s[4]+'</small></span></a>'}).join('')+'</div></div>';
  if((r.review||[]).length)h+='<details class="noprint" style="margin-bottom:22px"><summary>See your knowledge check answers</summary>'+r.review.map(function(q,i){var ok=q.chosen===q.answer;return'<div class="rv"><b>Q'+(i+1)+'.</b> '+esc(q.q)+'<br>'+(ok?'<span class="y">✓ Correct</span>':'<span class="n">'+(q.chosen<0?'Not known yet':'✗ You chose: '+esc(q.options[q.chosen]))+'</span>')+' · Answer: '+esc(q.options[q.answer])+'</div>'}).join('')+'</details>';
  h+='<div class="cta noprint"><h3>Want a trainer to walk this plan with you?</h3><p>Manju runs live Azure, cloud and AI training with hands-on labs. Bring this report and he will tell you honestly if the course fits.</p><div class="actions"><a class="btn gold" href="https://vrisama.in/training/">See training</a><a class="btn wa" id="talk" target="_blank" rel="noopener">WhatsApp Manju</a></div></div>';
  h+='<div class="noprint" style="text-align:center;margin-bottom:10px"><a href="./" id="again">Check another domain</a><br><button class="btn ghost" type="button" id="del" style="margin-top:14px;color:var(--red);border-color:#F2B8B5">Delete my report and data</button><p class="err" id="delmsg"></p></div>';
  $('v-report').innerHTML=h;show('report');
  var link='https://vrisama.in/switch/#r='+r.id+'.'+(S.sess?S.sess.token:(location.hash.split('.')[1]||''));
  var msg='My career switch plan from Vrisama\n\nTarget: '+(R.recommended_role||r.target)+'\nVerdict: '+(LV[v.level]||'')+' · ready '+(R.readiness_pct|0)+'% · '+(v.realistic_days|0)+' days\n\nI have:\n- '+(sm.have||[]).join('\n- ')+'\n\nTo do in '+(sm.in_days|0)+' days:\n- '+(sm.todo||[]).join('\n- ')+'\n\nFull report: '+link;
  $('share').href='https://wa.me/?text='+encodeURIComponent(msg);
  $('talk').href='https://wa.me/'+WA+'?text='+encodeURIComponent('Hi Manju, I did the Career Switch check for '+(R.recommended_role||r.target)+'. Can you guide me? '+link);
  $('pdf').addEventListener('click',function(){window.print()});
  $('copy').addEventListener('click',function(){var b=this;(navigator.clipboard?navigator.clipboard.writeText(link):Promise.reject()).then(function(){b.textContent='Copied ✓'},function(){prompt('Copy your report link:',link)})});
  var armed=false;$('del').addEventListener('click',function(){var b=this;
    if(!armed){armed=true;b.textContent='Tap again to delete permanently';setTimeout(function(){armed=false;b.textContent='Delete my report and data'},6000);return;}
    b.disabled=true;var tok=S.sess?S.sess.token:'';api({action:'delete',id:r.id,token:tok}).then(function(){
      try{if(store.get('vrisama_switch_last')===r.id+'.'+tok)localStorage.removeItem('vrisama_switch_last')}catch(e){}
      history.replaceState(null,'',location.pathname+location.search);
      $('v-report').innerHTML='<div class="card" style="text-align:center"><h2>Your report and data are deleted</h2><p class="sub" style="margin-top:10px">Everything we held for this check has been erased from our database. Our security log keeps only an anonymous record that a deletion happened. Razorpay keeps its own payment record, as the law requires.</p><a class="btn" href="./">Back to start</a></div>';window.scrollTo(0,0);
    }).catch(function(e){b.disabled=false;armed=false;b.textContent='Delete my report and data';$('delmsg').textContent=ERR[e.message]||ERR.server;});});
  $('again').addEventListener('click',function(e){e.preventDefault();history.replaceState(null,'',location.pathname+location.search);location.reload();});
}

/* ---- reopen a saved report ---- */
var m=/#r=([0-9a-f-]{36})\.([0-9a-f-]{36})/i.exec(location.hash);
if(m){loading(['Opening your check…'],'');api({action:'get',id:m[1],token:m[2]}).then(function(r){stopLoading();
  if(r.pending){S.sess={id:m[1],token:m[2],questions:r.questions,profile:r.profile,paid_mode:r.paid_mode&&!r.paid,price_paise:r.price_paise};S.target=r.target;S.qs=r.questions;S.ans=r.questions.map(function(){return null});renderQuiz(S.sess);$('resumenote').hidden=false;return;}
  S.sess={id:m[1],token:m[2]};renderReport(r)}).catch(function(){stopLoading();try{localStorage.removeItem('vrisama_switch_last')}catch(e){}history.replaceState(null,'',location.pathname+location.search);show('intro')});}
else{var last=store.get('vrisama_switch_last');if(last){var p=document.createElement('p');p.style.cssText='text-align:center;margin-top:14px';p.innerHTML='<a href="#r='+esc(last)+'">Open your last check or report &rarr;</a>';$('v-intro').appendChild(p);p.firstChild.addEventListener('click',function(){setTimeout(function(){location.reload()},10)});}}
})();
