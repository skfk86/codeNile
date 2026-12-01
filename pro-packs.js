/* كود نايل برو — دفعات تحديات متجددة من ملف pro-packs/packs.json في المستودع (بلا تحديث للتطبيق).
   المحتوى البعيد غير موثوق: نقبل بيانات JSON فقط، ونبني كل تحدٍّ من حقول مسموحة بعد تنقيتها. */
(function(root){
var URL_='https://raw.githubusercontent.com/skfk86/codeNile/master/pro-packs/packs.json';
var KEY='codenile_pro_packs', EVERY=6*36e5, MAX_BYTES=512*1024, MIN_ID=2000;
var IDENT=/^[A-Za-z_$][A-Za-z0-9_$]{0,40}$/;
var RESERVED=/^(arguments|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|eval|export|extends|false|finally|for|function|if|import|in|instanceof|let|new|null|return|static|super|switch|this|throw|true|try|typeof|var|void|while|with|yield)$/;

function escHTML(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
// <code> وحده مسموح داخل الوصف
function rich(s){return escHTML(s).replace(/&lt;(\/?)code&gt;/g,'<$1code>')}
function text(v,max){return typeof v==='string'&&v.trim()&&v.length<=max}
function name_(v){return typeof v==='string'&&IDENT.test(v)&&!RESERVED.test(v)}
// دوال مُمرَّرة كنص ممنوعة في أي عمق
function plainData(v){
  if(typeof v==='string')return v.indexOf('__FN__:')!==0;
  if(Array.isArray(v))return v.every(plainData);
  if(v&&typeof v==='object')return Object.keys(v).every(function(k){return plainData(v[k])});
  return v===null||typeof v==='boolean'||typeof v==='number';
}
function check(c,topics){
  if(!c||typeof c!=='object')return 'ليس كائناً';
  if(!Number.isInteger(c.id)||c.id<MIN_ID)return 'id يجب أن يكون عدداً صحيحاً من '+MIN_ID+' فأعلى';
  if(topics.indexOf(c.topic)<0)return 'topic غير معروف';
  if(!text(c.title,80)||/[<>&"'`]/.test(c.title))return 'title مفقود أو فيه رموز غير مسموحة';
  if(c.diff!=='متوسط'&&c.diff!=='صعب')return 'diff يجب أن يكون متوسط أو صعب';
  if(!name_(c.fn))return 'fn ليس اسم دالة صالحاً';
  if(!Array.isArray(c.params)||c.params.length>6||!c.params.every(name_))return 'params غير صالحة';
  if(!text(c.desc,2000)||!text(c.hint,600)||!text(c.sol,6000))return 'desc أو hint أو sol مفقود أو طويل';
  if(!Array.isArray(c.explain)||c.explain.length<2||c.explain.length>8||!c.explain.every(function(x){return text(x,400)}))return 'explain يحتاج من 2 إلى 8 خطوات';
  if(!Array.isArray(c.tests)||c.tests.length<2||c.tests.length>20)return 'tests يحتاج من 2 إلى 20 اختباراً';
  if(!c.tests.every(function(t){return t&&Array.isArray(t.a)&&t.e!==undefined&&plainData(t.a)&&plainData(t.e)}))return 'tests فيها قيم غير مسموحة';
  return null;
}
function build(c,pack){
  var tests=JSON.parse(JSON.stringify(c.tests.map(function(t){return {a:t.a,e:t.e}})));
  return {id:c.id,pro:true,_pack:pack,topic:c.topic,title:c.title,diff:c.diff,xp:0,cat:'مقابلات',icon:'fa-briefcase',fn:c.fn,
    desc:rich(c.desc),hint:rich(c.hint),explain:c.explain.slice(),
    exs:[{i:escHTML(c.fn+'('+tests[0].a.map(function(x){return JSON.stringify(x)}).join(', ')+')'),o:escHTML(JSON.stringify(tests[0].e))}],
    code:'function '+c.fn+'('+c.params.join(', ')+') {\n  // اكتب هنا\n  \n}',tests:tests,sol:c.sol};
}
// base: التحديات المدمجة، لمنع تكرار المعرّفات وأسماء الدوال
function validate(data,topics,base){
  var out=[],errors=[],ids={},fns={};
  (base||[]).forEach(function(c){ids[c.id]=1;if(c.pro)fns['$'+c.fn]=1});
  if(!data||data.version!==1||!Array.isArray(data.packs))return {ok:false,list:out,errors:['الملف يجب أن يكون {"version":1,"packs":[...]}']};
  data.packs.forEach(function(p){
    if(!p||!text(p.name,60)||!Array.isArray(p.challenges)){errors.push('دفعة بلا name أو challenges');return}
    p.challenges.forEach(function(c){
      var why=check(c,topics)||(ids[c.id]?'id مكرر':null)||(fns['$'+c.fn]?'fn مكرر':null);
      if(why){errors.push((c&&c.id)+': '+why);return}
      ids[c.id]=1;fns['$'+c.fn]=1;out.push(build(c,p.name));
    });
  });
  return {ok:true,list:out,errors:errors};
}

var api={validate:validate,URL:URL_};
if(typeof module!=='undefined'&&module.exports){module.exports=api;return}

function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function apply(data){
  var topics=PRO_TOPICS.map(function(t){return t.k});
  var base=CHALLENGES.concat(PRO_CHALLENGES.filter(function(c){return !c._pack}));
  var r=validate(data,topics,base);if(!r.ok)return null;
  var before={};
  for(var i=PRO_CHALLENGES.length-1;i>=0;i--)if(PRO_CHALLENGES[i]._pack){before[PRO_CHALLENGES[i].id]=1;PRO_CHALLENGES.splice(i,1)}
  Array.prototype.push.apply(PRO_CHALLENGES,r.list);
  return r.list.filter(function(c){return !before[c.id]}).length;
}
var busy=false;
function refresh(force){
  var c=load()||{};
  if(busy||(!force&&Date.now()-(c.at||0)<EVERY))return Promise.resolve(0);
  busy=true;
  var ctl=typeof AbortController!=='undefined'?new AbortController():null,t=setTimeout(function(){if(ctl)ctl.abort()},12000);
  return fetch(URL_,{cache:'no-store',signal:ctl?ctl.signal:undefined})
    .then(function(r){if(!r.ok)throw new Error(r.status);return r.text()})
    .then(function(body){
      if(body.length>MAX_BYTES)return 0;
      var data=JSON.parse(body),added=apply(data);
      if(added===null)return 0;
      try{localStorage.setItem(KEY,JSON.stringify({at:Date.now(),data:data}))}catch(e){}
      return added;
    })
    .catch(function(){return 0})          // دون اتصال: نبقى على آخر نسخة محفوظة
    .then(function(n){clearTimeout(t);busy=false;return n});
}
var cached=load();if(cached&&cached.data)apply(cached.data);
api.refresh=refresh;api.apply=apply;
root.CNPacks=api;
})(typeof window!=='undefined'?window:this);
