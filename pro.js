/* كود نايل برو — الاشتراك عبر Google Play Billing (cordova-plugin-purchase v13)
   المنتج (أنشئه في Play Console بهذا المعرّف حرفياً): codenile_pro
   فيه خطتان أساسيتان شهرية وسنوية، ويمكن إضافة عرض تجربة مجانية. */
(function(){
var SUB='codenile_pro', PKG='com.codenile.app', KEY='codenile_pro';
var GRACE=7*864e5, DAY=864e5;
var FREE_SAMPLE=1001;          // تحدي مقابلات مجاني للتجربة قبل الدفع
var UNLOCK_AFTER=3;            // الحل النموذجي: بعد الحل أو بعد 3 محاولات فاشلة
var INTERVIEW_MS=30*60*1000;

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
function session(){var s=prog().session;return s&&active()?s:null}
function onFail(id){var p=prog();p.fails[id]=(p.fails[id]||0)+1;setProg(p)}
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
  var steps=c.explain?'<ol class="pro-steps">'+c.explain.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol>':'';
  el('sol-body').innerHTML=code?steps+'<pre class="pro-code" dir="ltr">'+esc(code)+'</pre>':'<div class="pro-note">لا يتوفر حل نموذجي لهذا التحدي بعد.</div>';
  var b=el('sol-btn');if(b)b.style.display='none';
}
function onOpen(c){
  var bm=el('bm-btn');if(bm)bm.style.visibility=c.pro?'hidden':'';
  paintSolution(c);paintTimer();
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
  render();paintTimer();toast('🎤 بدأت المقابلة. بالتوفيق!');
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

/* ---------- شاشة برو ---------- */
function item(c,locked){
  var ok=prog().solved.indexOf(c.id)>=0;
  return '<button class="pro-item" onclick="openChallenge('+c.id+')"><i class="fa-solid '+(ok?'fa-circle-check':locked?'fa-lock':'fa-briefcase')+'" style="color:'+(ok?'var(--green)':'var(--gold)')+'"></i><span><b>'+esc(c.title)+'</b><small>'+esc(c.diff)+(c.id===FREE_SAMPLE&&!active()?' · جرّبه مجاناً':'')+'</small></span><i class="fa-solid fa-chevron-left"></i></button>';
}
function render(){
  var box=el('pro-body');if(!box)return;
  var on=active(),p=prog(),s=session();
  if(s&&Date.now()>=s.end)return finishInterview(true);
  if(s&&!tick)tick=setInterval(paintTimer,1000);
  var h=on?'<div class="pro-card on"><b><i class="fa-solid fa-crown"></i> أنت مشترك في كود نايل برو</b><small>حللت '+p.solved.length+' من '+PRO_CHALLENGES.length+' تحدي مقابلات</small><button class="btn-ol" onclick="CNPro.manage()">إدارة الاشتراك</button></div>'
    :'<div class="pro-card"><b><i class="fa-solid fa-crown"></i> كود نايل برو</b><small>تدرّب على أسئلة المقابلات البرمجية، واختبر نفسك تحت ضغط الوقت.</small><button class="gbtn" onclick="CNPro.paywall(\'pro\')">اعرف المزايا والأسعار</button></div>';
  h+='<div class="pro-h"><i class="fa-solid fa-stopwatch"></i> وضع المقابلة</div>';
  if(s){
    h+='<div class="pro-card on"><b dir="ltr" id="iv-left">'+clock(s.end-Date.now())+'</b><small>الوقت المتبقي</small></div>'+s.ids.map(function(id,i){var c=lookup(id),ok=s.done.indexOf(id)>=0;
      return '<button class="pro-item" onclick="openChallenge('+id+')"><i class="fa-solid '+(ok?'fa-circle-check':'fa-circle-question')+'" style="color:'+(ok?'var(--green)':'var(--gold)')+'"></i><span><b>السؤال '+(i+1)+': '+esc(c.title)+'</b><small>'+esc(c.diff)+'</small></span><i class="fa-solid fa-chevron-left"></i></button>'}).join('')+'<button class="btn-ol pro-wide" onclick="CNPro.confirmFinish()">إنهاء المقابلة</button>';
  }else{
    h+='<div class="pro-note">3 أسئلة (متوسط وصعبان) في 30 دقيقة، بلا تلميحات ولا حلول.</div><button class="gbtn pro-wide" onclick="CNPro.startInterview()">ابدأ مقابلة تجريبية'+(on?'':' <i class="fa-solid fa-lock"></i>')+'</button>';
    if(p.history.length)h+=p.history.map(function(r){return '<div class="pro-row"><span>'+new Date(r.at).toLocaleDateString('ar-EG')+'</span><span>'+r.mins+' دقيقة</span><b>'+r.score+' / '+r.total+'</b></div>'}).join('');
  }
  // أثناء المقابلة نخفي القائمة
  if(!s)h+='<div class="pro-h"><i class="fa-solid fa-briefcase"></i> تحديات المقابلات ('+PRO_CHALLENGES.length+')</div>'+PRO_CHALLENGES.map(function(c){return item(c,!canOpen(c))}).join('');
  box.innerHTML=h;
}
function homeCard(){
  var c=el('h-pro');if(!c)return;
  c.innerHTML='<i class="fa-solid fa-crown"></i><span><b>'+(active()?'كود نايل برو':'جهّز نفسك للمقابلة البرمجية')+'</b><small>'+(active()?'تحديات المقابلات ووضع المقابلة':'جرّب أول تحدي مقابلات مجاناً')+'</small></span><i class="fa-solid fa-chevron-left"></i>';
}

/* ---------- Google Play Billing ---------- */
var store=null,ready=false,busy=false,syncFailed=false;
function C(){return window.CdvPurchase}
function sync(){
  if(!store||!ready)return;
  var o=!!store.owned(SUB);
  // «لا يملك» لا تُصدَّق إلا من اتصال سليم؛ وإلا يبقى المشترك على مهلة الأيام السبعة
  if(!o&&(syncFailed||navigator.onLine===false)){if(st.on&&!inGrace(Date.now()))refreshUI();return}
  setOwned(o);
}
function initStore(){
  var P=C();if(!P||!P.store||store)return;
  store=P.store;var GP=P.Platform.GOOGLE_PLAY;
  store.register([{id:SUB,type:P.ProductType.PAID_SUBSCRIPTION,platform:GP}]);
  store.when()
    .approved(function(t){return t.verify()})
    .verified(function(r){return r.finish()})   // finish() = acknowledge، وإلا تسترد Google المبلغ بعد 3 أيام
    .finished(sync).receiptUpdated(sync)
    .productUpdated(function(){PW.paint()});
  store.initialize([GP]).then(function(errs){ready=true;syncFailed=!!(errs&&errs.length);sync();PW.paint()});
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
var REASON={pro:'ارفع مستواك لمستوى المقابلات',challenge:'هذا التحدي ضمن كود نايل برو',interview:'وضع المقابلة ضمن كود نايل برو',solution:'قارن حلك بالحل النموذجي مع برو'};
function perks(){return [
  ['fa-briefcase',PRO_CHALLENGES.length+' تحدي بأسلوب المقابلات','مع شرح خطوات التفكير وحل نموذجي لكل تحدٍّ.'],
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
    :'<div class="pro-note">'+(!C()?'الاشتراك متاح عند تثبيت التطبيق من Google Play.':!ready?'جارٍ تحميل الأسعار من Google Play…':'الأسعار غير متاحة الآن. تحقق من اتصالك وحاول لاحقاً.')+'</div>';
  var cta=on?'أنت مشترك بالفعل':busy?'جارٍ التنفيذ…':!p?'غير متاح الآن':p.trial?'ابدأ '+period(p.trial)+' مجاناً':'اشترك الآن';
  PW.node.innerHTML='<div class="pw-box"><button class="pw-x" data-pw="close" aria-label="إغلاق"><i class="fa-solid fa-xmark"></i></button>'+
    '<div class="pw-head"><i class="fa-solid fa-crown"></i><h2>كود نايل برو</h2><p>'+esc(REASON[PW.why]||REASON.pro)+'</p></div>'+
    perks().map(function(k){return '<div class="pw-perk"><i class="fa-solid '+k[0]+'"></i><span><b>'+k[1]+'</b><small>'+k[2]+'</small></span></div>'}).join('')+
    '<div class="pro-note">يبقى مجاناً للجميع: كل التحديات الأساسية، والدروس، والتلميحات، والملعب الحر، والدوري، وإتمام المسار.</div>'+
    list+'<button class="gbtn pro-wide" data-pw="buy"'+(on||busy||!p?' disabled':'')+'>'+cta+'</button>'+
    '<div class="pw-links"><button data-pw="restore">استعادة المشتريات</button>'+(on?'<button data-pw="manage">إدارة الاشتراك</button>':'')+'</div>'+
    '<p class="pw-legal">'+(p?'يتجدد الاشتراك تلقائياً بنفس السعر حتى تلغيه من Google Play ← الاشتراكات. ألغِ قبل موعد التجديد بـ24 ساعة على الأقل. '+(p.trial?'لن تُحاسَب إن ألغيت قبل نهاية الفترة المجانية. ':''):'')+'تحديات برو لا تمنح XP حتى يبقى الدوري عادلاً.</p></div>';
};
function paywall(why){
  if(!PW.node){
    PW.node=document.createElement('div');PW.node.id='paywall';document.body.appendChild(PW.node);
    PW.node.addEventListener('click',function(e){
      var pl=e.target.closest('[data-pi]');if(pl){PW.sel=+pl.dataset.pi;return PW.paint()}
      var a=e.target.closest('[data-pw]');if(!a)return;
      ({close:PW.close,buy:function(){buy(plans()[PW.sel])},restore:restore,manage:manage})[a.dataset.pw]();
    });
  }
  PW.why=why;PW.open=true;PW.node.style.display='flex';PW.paint();
  if(store&&ready)try{store.update()}catch(e){}
}

window.CNPro={active:active,paywall:paywall,manage:manage,lookup:lookup,canOpen:canOpen,onOpen:onOpen,onFail:onFail,onSolve:onSolve,
  showSolution:showSolution,paintSolution:paintSolution,hintBlocked:hintBlocked,session:session,startInterview:startInterview,
  confirmFinish:confirmFinish,finishInterview:finishInterview,next:next,render:render,homeCard:homeCard,paintTimer:paintTimer,
  resetProgress:resetProgress,_plans:plans,_close:PW.close};
})();
