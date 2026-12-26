/* كود نايل برو — الاشتراك عبر Google Play Billing (cordova-plugin-purchase v13)
   المنتج (أنشئه في Play Console بهذا المعرّف حرفياً): codenile_pro
   فيه خطتان أساسيتان شهرية وسنوية، ويمكن إضافة عرض تجربة مجانية. */
(function(){
var SUB='codenile_pro', PKG='com.codenile.app', KEY='codenile_pro';
var GRACE=7*864e5, DAY=864e5;
var FREE_SAMPLE=1001;          // تحدي مقابلات مجاني للتجربة قبل الدفع
var UNLOCK_AFTER=3;            // الحل النموذجي: بعد الحل أو بعد 3 محاولات فاشلة
var INTERVIEW_MS=30*60*1000;
/* سجل تشخيص الدفع: آخر رسائل مكتبة الشراء، يظهر في شاشة الاشتراك تحت «تفاصيل للدعم» عند تعذّر التحميل */
var DIAG=[],T0=Date.now(),diagOpen=false;
function dlog(s){DIAG.push(((Date.now()-T0)/1000).toFixed(1)+'s '+String(s).slice(0,240));if(DIAG.length>80)DIAG.shift()}
['log','info','warn','error','debug'].forEach(function(k){var o=console[k];if(!o)return;console[k]=function(){
  try{var m=Array.prototype.map.call(arguments,function(a){if(typeof a==='string')return a;try{return JSON.stringify(a)}catch(e){return String(a)}}).join(' ');
    if(/CdvPurchase|GooglePlay|Adapters|Bridge|billing|purchase/i.test(m))dlog(k.charAt(0)+' '+m)}catch(e){}
  return o.apply(console,arguments)}});
window.addEventListener('error',function(e){dlog('ERR '+(e&&e.message))});
dlog('pro.js loaded; cordova='+!!window.cordova+' CdvPurchase='+!!window.CdvPurchase);
document.addEventListener('deviceready',function(){dlog('deviceready; CdvPurchase='+!!window.CdvPurchase)},false);

function load(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function el(id){return document.getElementById(id)}
function esc(s){return _escHTML(s)}

/* ---------- حالة الاشتراك ---------- */
var st=load(KEY)||{};
function native(){try{return !!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())}catch(e){return false}}
// مفتاح التجربة للمتصفح المحلي أثناء التطوير فقط، ولا يعمل داخل التطبيق المثبّت
function dev(){if(native()||!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))return false;
  try{return localStorage.getItem('codenile_pro_dev')==='1'}catch(e){return false}}
// مهلة 7 أيام دون اتصال، ولا يمدّها إرجاع ساعة الهاتف
function inGrace(now){
  var at=st.at||0,seen=Math.max(st.seen||0,at);
  if(now<seen-DAY)return false;
  if(now>seen+36e5){st.seen=now;seen=now;save(KEY,st)}
  return seen-at<GRACE&&now-at<GRACE;
}
function active(){return dev()||(!!st.on&&inGrace(Date.now()))}
function setOwned(on){
  var was=active();
  st.on=!!on;if(on)st.at=st.seen=Date.now();
  save(KEY,st);
  if(was!==active())refreshUI();
}
function refreshUI(){
  if(typeof currentScreen==='undefined')return;
  if(currentScreen==='pro')render();
  if(currentScreen==='home')homeCard();
  if(currentScreen==='detail'&&curChallenge)onOpen(curChallenge);
}

/* ---------- تقدم برو (محلي لكل حساب) ---------- */
function pkey(){return 'codenile_pro_progress_'+((typeof S!=='undefined'&&S.uid)||'local')}
function prog(){return Object.assign({solved:[],fails:{},history:[],session:null},load(pkey()))}
function setProg(p){save(pkey(),p)}
function resetProgress(){setProg({});stopTick()}

/* ---------- البحث والصلاحيات ---------- */
function find(id){return PRO_CHALLENGES.find(function(c){return c.id===id})}
function lookup(id){return CHALLENGES.find(function(c){return c.id===id})||find(id)}
function canOpen(c){return !c.pro||c.id===FREE_SAMPLE||active()}
function isSolved(c){return c.pro?prog().solved.indexOf(c.id)>=0:S.solved.indexOf(c.id)>=0}
function session(){var s=prog().session;if(!s||!active())return null;s.ids=s.ids.filter(lookup);return s.ids.length?s:null}
function onFail(id){var p=prog(),c=lookup(id);if(c&&isSolved(c))return;p.fails[id]=(p.fails[id]||0)+1;setProg(p)}
function onSolve(c){
  var p=prog(),s=p.session,changed=false;
  if(c.pro&&p.solved.indexOf(c.id)<0){p.solved.push(c.id);changed=true}
  if(s&&s.ids.indexOf(c.id)>=0&&s.done.indexOf(c.id)<0&&Date.now()<=s.end){s.done.push(c.id);changed=true}
  if(changed)setProg(p);
}

/* ---------- الحل النموذجي ---------- */
function solutionState(c){
  if(c.type==='final')return 'none';
  if(session())return 'interview';
  if(!canOpen(c)||(!active()&&c.id!==FREE_SAMPLE))return 'paywall';
  var fails=prog().fails[c.id]||0;
  return isSolved(c)||fails>=UNLOCK_AFTER?'open':'earn';
}
function paintSolution(c){
  var box=el('det-pro');if(!box)return;
  var s=solutionState(c),h='';
  if(s==='paywall')h='<button class="pro-lock" onclick="CNPro.paywall(\'solution\')"><i class="fa-solid fa-lock"></i> الحل النموذجي للمقارنة <span class="pro-pill">برو</span></button>';
  else if(s==='earn'){var left=Math.max(1,UNLOCK_AFTER-(prog().fails[c.id]||0));
    h='<div class="pro-note"><i class="fa-solid fa-lock"></i> الحل النموذجي يُفتح بعد أن تحل التحدي، أو بعد '+(left===1?'محاولة فاشلة واحدة':left===2?'محاولتين فاشلتين':left+' محاولات فاشلة')+'. حاول أولاً 💪</div>';}
  else if(s==='open')h='<button class="pro-lock" id="sol-btn" onclick="CNPro.showSolution()"><i class="fa-solid fa-eye"></i> اعرض الحل النموذجي</button><div id="sol-body"></div>';
  box.innerHTML=h;
}
function showSolution(){
  var c=curChallenge;if(!c||solutionState(c)!=='open')return;
  var code=c.pro?c.sol:BASE_SOLUTIONS[c.id];
  el('sol-body').innerHTML=CNHints.solutionHTML(c,code,c.explain);
  var b=el('sol-btn');if(b)b.style.display='none';
}
function onOpen(c){
  var bm=el('bm-btn');if(bm)bm.style.visibility=c.pro?'hidden':'';
  paintSolution(c);paintTimer();CNAI.paintButton(c);
}
function hintBlocked(){
  var s=session();if(!s||!curChallenge||s.ids.indexOf(curChallenge.id)<0)return false;
  toast('🎤 لا تلميحات أثناء المقابلة');return true;
}

/* ---------- وضع المقابلة ---------- */
var tick=null;
function stopTick(){if(tick){clearInterval(tick);tick=null}var b=el('iv-bar');if(b)b.style.display='none'}
function clock(ms){var s=Math.max(0,Math.ceil(ms/1000));return ('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2)}
function paintTimer(){
  var s=session(),bar=el('iv-bar');
  if(!s)return stopTick();
  if(Date.now()>=s.end)return finishInterview(true);
  if(bar){bar.style.display='flex';
    bar.innerHTML='<span><i class="fa-solid fa-stopwatch"></i> <b dir="ltr">'+clock(s.end-Date.now())+'</b></span><span>حللت '+s.done.length+' من '+s.ids.length+'</span><button onclick="go(\'pro\')">الأسئلة</button>';}
  var t=el('iv-left');if(t)t.textContent=clock(s.end-Date.now());
  if(!tick)tick=setInterval(paintTimer,1000);
}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(){
  var done=prog().solved;
  var pool=PRO_CHALLENGES.concat(CHALLENGES.filter(function(c){return c.diff==='صعب'&&c.type!=='final'&&!c._remote}));
  // الأولوية لما لم يُحل: سؤال متوسط ثم سؤالان صعبان
  function best(diff,n){var l=shuffle(pool.filter(function(c){return c.diff===diff}));
    l.sort(function(a,b){return (done.indexOf(a.id)>=0||S.solved.indexOf(a.id)>=0)-(done.indexOf(b.id)>=0||S.solved.indexOf(b.id)>=0)});return l.slice(0,n)}
  return best('متوسط',1).concat(best('صعب',2)).map(function(c){return c.id});
}
function startInterview(){
  if(!active())return paywall('interview');
  var p=prog();if(p.session)return;
  p.session={ids:pick(),done:[],start:Date.now(),end:Date.now()+INTERVIEW_MS};setProg(p);
  CNAI.close();render();paintTimer();toast('🎤 بدأت المقابلة. بالتوفيق!');
}
function finishInterview(timeUp){
  var p=prog(),s=p.session;stopTick();if(!s)return;
  p.history.unshift({at:s.start,score:s.done.length,total:s.ids.length,mins:Math.max(1,Math.round((Math.min(Date.now(),s.end)-s.start)/60000))});
  p.history=p.history.slice(0,10);p.session=null;setProg(p);
  go('pro');
  toast((timeUp?'⏰ انتهى الوقت. ':'🏁 انتهت المقابلة. ')+'نتيجتك '+s.done.length+' من '+s.ids.length);
}
function confirmFinish(){showModal({title:'إنهاء المقابلة؟',body:'ستُحسب نتيجتك على ما حللته حتى الآن.',confirmTxt:'إنهاء',onConfirm:function(){finishInterview(false)}})}
function next(){
  var s=session();
  if(s){var n=s.ids.find(function(i){return s.done.indexOf(i)<0});if(n)return openChallenge(n);return finishInterview(false)}
  var i=PRO_CHALLENGES.findIndex(function(c){return curChallenge&&c.id===curChallenge.id}),nx=PRO_CHALLENGES[i+1];
  if(nx)openChallenge(nx.id);else go('pro');
}

/* ---------- تقرير نقاط الضعف ---------- */
// لكل تحدٍّ جرّبته: من أول مرة = 1، وكل محاولة فاشلة تنقص 0.2 (بحد أدنى 0.4)، وغير المحلول = 0
function analyze(){
  var p=prog();
  return PRO_TOPICS.map(function(t){
    var list=PRO_CHALLENGES.filter(function(c){return c.topic===t.k}),tried=0,solved=0,sum=0;
    list.forEach(function(c){
      var ok=p.solved.indexOf(c.id)>=0,f=p.fails[c.id]||0;
      if(ok){tried++;solved++;sum+=Math.max(0.4,1-f*0.2)}else if(f)tried++;
    });
    var score=tried?sum/tried:null;
    return {k:t.k,name:t.name,total:list.length,solved:solved,tried:tried,score:score,
      level:score===null?'none':score<0.4?'weak':score<0.7?'mid':'strong'};
  });
}
// التالي: أضعف موضوع (دون القوي) فيه تحديات باقية، وإلا أول موضوع لم تبدأه، وإلا أي تحدٍّ باقٍ
function recommend(rows){
  rows=rows||analyze();
  var p=prog(),open=rows.filter(function(r){return r.solved<r.total});
  var r=open.filter(function(r){return r.level==='weak'||r.level==='mid'}).sort(function(a,b){return a.score-b.score})[0],why='weak';
  if(!r){r=open.find(function(r){return r.level==='none'});why='new'}
  if(!r){r=open[0];why='more'}
  if(!r)return null;
  var left=PRO_CHALLENGES.filter(function(c){return c.topic===r.k&&p.solved.indexOf(c.id)<0});
  var c=left.find(function(c){return p.fails[c.id]})||left[0];
  return {challenge:c,topic:r,why:why};
}
// تحديات أساسية تعثرت فيها ولم تحلها بعد
function stuckBase(){
  return (S.failedIds||[]).filter(function(i){return S.solved.indexOf(i)<0}).map(function(i){return CHALLENGES.find(function(c){return c.id===i})}).filter(Boolean).slice(-5).reverse();
}
var TAG={weak:'يحتاج تدريباً',mid:'متوسط',strong:'جيد',none:'لم تبدأ'};
function reportHTML(rows,rec){
  var tried=rows.filter(function(r){return r.tried}),h='<div class="pro-h"><i class="fa-solid fa-chart-simple"></i> تقرير نقاط الضعف</div>';
  if(!active())return h+'<button class="pro-lock" onclick="CNPro.paywall(\'report\')"><i class="fa-solid fa-lock"></i> اعرف أين تتعثر وماذا تحل بعدها <span class="pro-pill">برو</span></button>';
  if(!tried.length)h+='<div class="pro-note">حل أو جرّب بعض تحديات المقابلات، وسيظهر هنا مستواك في كل موضوع.</div>';
  else h+=tried.slice().sort(function(a,b){return a.score-b.score}).map(function(r){
    return '<div class="rp-row rp-'+r.level+'"><span>'+esc(r.name)+' <small>· حللت '+r.solved+' من '+r.tried+' جرّبتها'+(r.tried<2?' (حكم مبدئي)':'')+'</small></span><span class="rp-tag">'+TAG[r.level]+'</span><div class="rp-bar"><i style="width:'+Math.max(4,Math.round(r.score*100))+'%"></i></div></div>'}).join('');
  if(rec)h+='<button class="rp-next" onclick="openChallenge('+rec.challenge.id+')"><b>التالي لك: '+esc(rec.challenge.title)+'</b><br><small>'+
    (rec.why==='weak'?'لتقوية: ':rec.why==='new'?'موضوع لم تبدأه: ':'أكمل: ')+esc(rec.topic.name)+'</small></button>';
  var base=stuckBase();
  if(base.length)h+='<div class="pro-note">تحديات أساسية تعثرت فيها ولم تحلها بعد:</div>'+base.map(function(c){
    return '<div class="pro-row"><span>'+esc(c.title)+'</span><button class="pro-pill" style="border:0;cursor:pointer" onclick="openChallenge('+c.id+')">حاول مجدداً</button></div>'}).join('');
  return h;
}

/* ---------- مسار جاهز المقابلة ---------- */
var opened={};   // نحفظ ما فتحه المستخدم بنفسه فقط (حدث toggle ينطلق أيضاً للفتح التلقائي)
function toggled(k,v){opened[k]=v}
function trackHTML(rows,rec){
  var p=prog(),on=active(),done=rows.reduce(function(n,r){return n+r.solved},0);
  var h='<div class="pro-h"><i class="fa-solid fa-route"></i> مسار جاهز المقابلة ('+done+' من '+PRO_CHALLENGES.length+')</div>'+
    '<div class="pro-note">'+PRO_TOPICS.length+' مواضيع بالترتيب، وقبل كل مجموعة درس قصير.</div>';
  var focus=on&&rec?rec.topic.k:PRO_TOPICS[0].k;
  return h+PRO_TOPICS.map(function(t,i){
    var r=rows[i],list=PRO_CHALLENGES.filter(function(c){return c.topic===t.k});
    if(!list.length)return '';
    var isOpen=opened[t.k]!==undefined?opened[t.k]:t.k===focus;
    // درس الموضوع الأول مع العينة المجانية
    var lesson=on||i===0?'<div class="pro-note"><i class="fa-solid fa-book-open"></i> '+esc(t.lesson)+'</div>'
      :'<button class="pro-lock" onclick="CNPro.paywall(\'track\')"><i class="fa-solid fa-lock"></i> درس الموضوع <span class="pro-pill">برو</span></button><div style="height:8px"></div>';
    return '<details class="pro-topic"'+(isOpen?' open':'')+'><summary onclick="CNPro._toggled(\''+t.k+'\',!this.parentNode.open)"><i class="fa-solid fa-chevron-left"></i><span>'+(i+1)+'. '+esc(t.name)+'</span><small>'+r.solved+' من '+r.total+'</small></summary><div class="pro-topic-body">'+
      lesson+list.map(function(c){return item(c,!canOpen(c))}).join('')+'</div></details>';
  }).join('');
}

/* ---------- شاشة برو ---------- */
function item(c,locked){
  var ok=prog().solved.indexOf(c.id)>=0;
  return '<button class="pro-item" onclick="openChallenge('+c.id+')"><i class="fa-solid '+(ok?'fa-circle-check':locked?'fa-lock':'fa-briefcase')+'" style="color:'+(ok?'var(--green)':'var(--gold)')+'"></i><span><b>'+esc(c.title)+'</b><small>'+esc(c.diff)+(c.id===FREE_SAMPLE&&!active()?' · جرّبه مجاناً':'')+(c._pack?' · '+esc(c._pack):'')+'</small></span><i class="fa-solid fa-chevron-left"></i></button>';
}
function render(){
  var box=el('pro-body');if(!box)return;
  var on=active(),p=prog(),s=session();
  if(s&&Date.now()>=s.end)return finishInterview(true);
  if(s&&!tick)tick=setInterval(paintTimer,1000);
  var rows=analyze(),rec=recommend(rows);
  var solvedCount=PRO_CHALLENGES.filter(function(c){return p.solved.indexOf(c.id)>=0}).length;
  var h=on?'<div class="pro-card on"><b><i class="fa-solid fa-crown"></i> أنت مشترك في كود نايل برو</b><small>حللت '+solvedCount+' من '+PRO_CHALLENGES.length+' تحدي مقابلات</small><button class="btn-ol" onclick="CNPro.manage()">إدارة الاشتراك</button></div>'
    :'<div class="pro-card"><b><i class="fa-solid fa-crown"></i> كود نايل برو</b><small>تدرّب على أسئلة المقابلات البرمجية، واختبر نفسك تحت ضغط الوقت.</small><button class="gbtn" onclick="CNPro.paywall(\'pro\')">اعرف المزايا والأسعار</button></div>';
  h+='<div class="pro-h"><i class="fa-solid fa-stopwatch"></i> وضع المقابلة</div>';
  if(s){
    h+='<div class="pro-card on"><b dir="ltr" id="iv-left">'+clock(s.end-Date.now())+'</b><small>الوقت المتبقي</small></div>'+s.ids.map(function(id,i){var c=lookup(id),ok=s.done.indexOf(id)>=0;
      return '<button class="pro-item" onclick="openChallenge('+id+')"><i class="fa-solid '+(ok?'fa-circle-check':'fa-circle-question')+'" style="color:'+(ok?'var(--green)':'var(--gold)')+'"></i><span><b>السؤال '+(i+1)+': '+esc(c.title)+'</b><small>'+esc(c.diff)+'</small></span><i class="fa-solid fa-chevron-left"></i></button>'}).join('')+'<button class="btn-ol pro-wide" onclick="CNPro.confirmFinish()">إنهاء المقابلة</button>';
  }else{
    h+='<div class="pro-note">3 أسئلة (متوسط وصعبان) في 30 دقيقة، بلا تلميحات ولا حلول.</div><button class="gbtn pro-wide" onclick="CNPro.startInterview()">ابدأ مقابلة تجريبية'+(on?'':' <i class="fa-solid fa-lock"></i>')+'</button>';
    if(p.history.length)h+=p.history.map(function(r){return '<div class="pro-row"><span>'+new Date(r.at).toLocaleDateString('ar-EG')+'</span><span>'+r.mins+' دقيقة</span><b>'+r.score+' / '+r.total+'</b></div>'}).join('');
  }
  // أثناء المقابلة نخفي التقرير والمسار
  if(!s)h+=reportHTML(rows,rec)+trackHTML(rows,rec);
  box.innerHTML=h;
  // دفعات جديدة (مرة كل 6 ساعات على الأكثر)
  if(window.CNPacks)CNPacks.refresh().then(function(n){
    if(n>0){toast('🆕 وصلت تحديات مقابلات جديدة: '+n);if(currentScreen==='pro')render()}
  });
}
function homeCard(){
  var c=el('h-pro');if(!c)return;
  c.innerHTML='<i class="fa-solid fa-crown"></i><span><b>'+(active()?'كود نايل برو':'جهّز نفسك للمقابلة البرمجية')+'</b><small>'+(active()?'مسار المقابلة والمساعد الذكي':'جرّب أول تحدي مقابلات مجاناً')+'</small></span><i class="fa-solid fa-chevron-left"></i>';
}

/* ---------- Google Play Billing ---------- */
var store=null,ready=false,busy=false,syncFailed=false,setupErr=null,slow=false;
function C(){return window.CdvPurchase}
function sync(){
  if(!store||!ready)return;
  var o=!!store.owned(SUB);
  // «لا يملك» لا تُصدَّق إلا من اتصال سليم؛ وإلا يبقى المشترك على مهلة الأيام السبعة
  if(!o&&(syncFailed||navigator.onLine===false)){if(st.on&&!inGrace(Date.now()))refreshUI();return}
  setOwned(o);
}
function initStore(){
  var P=C();dlog('initStore: P='+!!P+' store='+!!(P&&P.store)+' already='+!!store);if(!P||!P.store||store)return;
  try{P.store.verbosity=P.LogLevel.DEBUG}catch(e){}
  store=P.store;var GP=P.Platform.GOOGLE_PLAY;
  store.register([{id:SUB,type:P.ProductType.PAID_SUBSCRIPTION,platform:GP}]);
  store.when()
    .approved(function(t){return t.verify()})
    .verified(function(r){return r.finish()})   // finish() = acknowledge، وإلا تسترد Google المبلغ بعد 3 أيام
    .finished(sync).receiptUpdated(sync)
    .productUpdated(function(){PW.paint()});
  // إذا فشل تجهيز الدفع (مثلاً بلد الحساب لا يدعم الشراء من Google Play) تبقى المكتبة تعيد المحاولة
  // ولا تنتهي initialize، فنعرض السبب بدل «جارٍ التحميل» للأبد
  if(store.error)store.error(function(e){
    dlog('store.error '+(e&&e.code)+' '+(e&&e.message));
    if(!ready&&e&&(e.code===P.ErrorCode.SETUP||e.code===P.ErrorCode.STORE_BLOCKED)){setupErr=String(e.message||'').replace(/^Init failed - /,'').slice(0,80)||'SETUP';PW.paint()}
  });
  setTimeout(function(){if(!ready){slow=true;PW.paint()}},12000);
  store.initialize([GP]).then(function(errs){dlog('initialize resolved '+JSON.stringify(errs||[]).slice(0,200));ready=true;setupErr=null;syncFailed=!!(errs&&errs.length);sync();PW.paint()});
}
document.addEventListener('deviceready',initStore,false);
if(C())setTimeout(initStore,0);
window.addEventListener('online',function(){
  if(!store||!ready||!syncFailed)return;
  Promise.resolve(store.restorePurchases()).then(function(err){if(!err){syncFailed=false;sync();PW.paint()}}).catch(function(){});
});
// الأسعار والتجربة المجانية تُقرأ من Google Play بعملة المستخدم
function plans(){
  var by={},sub=store&&store.get(SUB);
  ((sub&&sub.offers)||[]).forEach(function(o){
    var ph=o.pricingPhases||[];if(!ph.length)return;
    var base=ph[ph.length-1],per=/Y/.test(base.billingPeriod||'')?'y':/M/.test(base.billingPeriod||'')?'m':null;if(!per)return;
    var trial=ph.find(function(x){return x.priceMicros===0});
    if(!by[per]||(trial&&!by[per].trial))by[per]={per:per,offer:o,price:base.price,micros:base.priceMicros,trial:trial?trial.billingPeriod:null};
  });
  if(by.y&&by.m&&by.m.micros>0)by.y.save=Math.round((1-by.y.micros/(by.m.micros*12))*100);
  return [by.y,by.m].filter(Boolean);
}
function period(p){var m=/P(\d+)([DWMY])/.exec(p||'');if(!m)return '';var n=+m[1],u=m[2];
  if(u==='W'){u='D';n*=7}
  if(u==='D')return n===7?'أسبوع':n+(n<=10?' أيام':' يوماً');if(u==='M')return n===1?'شهر':n+' أشهر';return 'سنة'}
function buy(plan){
  if(!plan||busy)return;busy=true;PW.paint();
  plan.offer.order().then(function(err){
    busy=false;
    if(err&&!(C().ErrorCode&&err.code===C().ErrorCode.PAYMENT_CANCELLED))toast('لم تكتمل العملية، حاول مرة أخرى');
    PW.paint();
    setTimeout(function(){sync();if(active()&&PW.open){PW.close();toast('👑 أهلاً بك في كود نايل برو')}},300);
  }).catch(function(){busy=false;PW.paint();toast('لم تكتمل العملية، حاول مرة أخرى')});
}
function restore(){
  if(!store){toast('الاستعادة متاحة في نسخة Google Play');return}
  busy=true;PW.paint();
  function fail(){busy=false;PW.paint();toast('تعذّرت الاستعادة، تحقق من الاتصال')}
  Promise.resolve(store.restorePurchases()).then(function(err){
    if(err||navigator.onLine===false)return fail();
    syncFailed=false;busy=false;sync();PW.paint();
    if(active()){PW.close();toast('✅ تمت استعادة اشتراكك')}else toast('لا يوجد اشتراك على حساب Google هذا');
  }).catch(fail);
}
function manage(){
  try{if(store&&store.manageSubscriptions)return store.manageSubscriptions()}catch(e){}
  window.open('https://play.google.com/store/account/subscriptions?sku='+SUB+'&package='+PKG,'_system');
}

/* ---------- شاشة الاشتراك ---------- */
var REASON={ai:'المساعد الذكي ضمن كود نايل برو',report:'تقرير نقاط الضعف ضمن كود نايل برو',track:'دروس المسار ضمن كود نايل برو',pro:'ارفع مستواك لمستوى المقابلات',challenge:'هذا التحدي ضمن كود نايل برو',interview:'وضع المقابلة ضمن كود نايل برو',solution:'قارن حلك بالحل النموذجي مع برو'};
function perks(){return [
  ['fa-route','مسار جاهز المقابلة',PRO_CHALLENGES.length+' تحدياً في '+PRO_TOPICS.length+' مواضيع، مع درس قصير لكل موضوع وشرح وحل لكل تحدٍّ.'],
  ['fa-chart-simple','تقرير نقاط الضعف','يبيّن المواضيع التي تتعثر فيها ويقترح ما تحله بعدها.'],
  ['fa-robot','مساعد ذكي بمفتاحك','يشرح خطأك ويراجع كودك دون أن يكتب الحل. يتطلب مفتاح API خاصاً بك من Groq، وعمر 18 سنة فأكثر.'],
  ['fa-stopwatch','وضع المقابلة','3 أسئلة في 30 دقيقة بلا مساعدة، مع سجل لآخر 10 نتائج.'],
  ['fa-code-compare','حلول نموذجية للتحديات الأساسية','تُفتح بعد حلك للتحدي أو بعد 3 محاولات، لتتعلم لا لتنسخ.']];}
var PW={open:false,sel:0,why:'pro',node:null};
PW.close=function(){PW.open=false;if(PW.node)PW.node.style.display='none'};
PW.paint=function(){
  if(!PW.open)return;
  var ps=plans(),on=active();if(PW.sel>=ps.length)PW.sel=0;var p=ps[PW.sel];
  var list=ps.length?ps.map(function(x,i){
    var price='<bdi>'+esc(x.price)+'</bdi> / '+(x.per==='y'?'سنة':'شهر');
    return '<button class="pw-plan'+(i===PW.sel?' on':'')+'" data-pi="'+i+'"><span><b>'+(x.per==='y'?'سنوي':'شهري')+'</b><small>'+(x.trial?period(x.trial)+' مجاناً ثم ':'')+price+'</small></span>'+(x.save>0?'<em>وفّر <bdi>'+x.save+'%</bdi></em>':'')+'</button>'}).join('')
    :'<div class="pro-note">'+(!C()?'الاشتراك متاح عند تثبيت التطبيق من Google Play.':
      !ready&&(setupErr||slow)?'الشراء من Google Play غير متاح على هذا الجهاز الآن. غالباً بلد حسابك في Google Play لا يدعم الشراء داخل التطبيقات (مثل السودان)، أو أن متجر Play يحتاج تحديثاً. كل المحتوى المجاني متاح لك كما هو.'+(setupErr?'<small dir="ltr" style="display:block;opacity:.6;margin-top:6px">'+esc(setupErr)+'</small>':''):
      !ready?'جارٍ تحميل الأسعار من Google Play…':'الاشتراك غير متاح لحساب Google Play هذا أو في بلدك الآن. تحقق من اتصالك وحاول لاحقاً.')+'</div>';
  var cta=on?'أنت مشترك بالفعل':busy?'جارٍ التنفيذ…':!p?((!ready&&(setupErr||slow))?'غير متاح في بلد حسابك':'غير متاح الآن'):p.trial?'ابدأ '+period(p.trial)+' مجاناً':'اشترك الآن';
  PW.node.innerHTML='<div class="pw-box"><button class="pw-x" data-pw="close" aria-label="إغلاق"><i class="fa-solid fa-xmark"></i></button>'+
    '<div class="pw-head"><i class="fa-solid fa-crown"></i><h2>كود نايل برو</h2><p>'+esc(REASON[PW.why]||REASON.pro)+'</p></div>'+
    perks().map(function(k){return '<div class="pw-perk"><i class="fa-solid '+k[0]+'"></i><span><b>'+k[1]+'</b><small>'+k[2]+'</small></span></div>'}).join('')+
    '<div class="pro-note">يبقى مجاناً للجميع: كل التحديات الأساسية، والدروس، والتلميحات، والملعب الحر، والدوري، وإتمام المسار.</div>'+
    list+'<button class="gbtn pro-wide" data-pw="buy"'+(on||busy||!p?' disabled':'')+'>'+cta+'</button>'+
    '<div class="pw-links"><button data-pw="restore">استعادة المشتريات</button>'+(on?'<button data-pw="manage">إدارة الاشتراك</button>':'')+'</div>'+
    ((!ready&&(setupErr||slow))?'<div class="pw-links"><button data-pw="diag">'+(diagOpen?'إخفاء التفاصيل':'تفاصيل للدعم')+'</button></div>'+(diagOpen?'<pre dir="ltr" style="text-align:left;white-space:pre-wrap;word-break:break-all;font-size:10px;line-height:1.35;max-height:320px;overflow:auto;background:rgba(0,0,0,.35);padding:8px;border-radius:8px">'+esc(DIAG.join('\n'))+'</pre>':''):'')+'<p class="pw-legal">'+(p?'يتجدد الاشتراك تلقائياً بنفس السعر حتى تلغيه من Google Play ← الاشتراكات. ألغِ قبل موعد التجديد بـ24 ساعة على الأقل. '+(p.trial?'لن تُحاسَب إن ألغيت قبل نهاية الفترة المجانية. ':''):'')+'تحديات برو لا تمنح XP حتى يبقى الدوري عادلاً.</p></div>';
};
function paywall(why){
  if(!PW.node){
    PW.node=document.createElement('div');PW.node.id='paywall';document.body.appendChild(PW.node);
    PW.node.addEventListener('click',function(e){
      var pl=e.target.closest('[data-pi]');if(pl){PW.sel=+pl.dataset.pi;return PW.paint()}
      var a=e.target.closest('[data-pw]');if(!a)return;
      ({close:PW.close,buy:function(){buy(plans()[PW.sel])},restore:restore,manage:manage,diag:function(){diagOpen=!diagOpen;PW.paint()}})[a.dataset.pw]();
    });
  }
  PW.why=why;PW.open=true;PW.node.style.display='flex';PW.paint();
  if(store&&ready)try{store.update()}catch(e){}
}

window.CNPro={_toggled:toggled,analyze:analyze,recommend:recommend,active:active,paywall:paywall,manage:manage,lookup:lookup,canOpen:canOpen,onOpen:onOpen,onFail:onFail,onSolve:onSolve,
  showSolution:showSolution,paintSolution:paintSolution,hintBlocked:hintBlocked,session:session,startInterview:startInterview,
  confirmFinish:confirmFinish,finishInterview:finishInterview,next:next,render:render,homeCard:homeCard,paintTimer:paintTimer,
  resetProgress:resetProgress,_plans:plans,_close:PW.close};
})();
