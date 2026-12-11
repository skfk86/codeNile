#!/usr/bin/env node
// اختبارات CodeNile الشاملة (بدون متصفح): بنية البيانات، كل تحدي قابل للحل،
// الكود المبدئي لا ينجح، صحة الـ JavaScript في index.html، والدوال المربوطة بالأزرار.
// تشغيل: node tests/run-tests.js
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const dataSrc = fs.readFileSync(path.join(ROOT, 'challenges.js'), 'utf8');
const SOL = require('./solutions.js');

let fails = 0, passes = 0;
const ok = (cond, msg) => { if (cond) passes++; else { fails++; console.log('  ❌ ' + msg); if (process.env.GITHUB_ACTIONS) console.log('::error::' + msg); } };
const section = t => console.log('\n▶ ' + t);

// ── load data ──
const D = new Function(dataSrc + ';return {CHALLENGES,PATHS,BADGES,LESSONS,realChallenges};')();
const { CHALLENGES, PATHS, BADGES, LESSONS } = D;

// ── extract sandbox worker from index.html ──
const wa = html.indexOf('function _sbWorkerSrc'), wb = html.indexOf('function sbRun(code');
ok(wa > 0 && wb > wa, 'worker source found in index.html');
const helpers = new Function(html.slice(wa, wb) + ';return {_sbWorkerSrc,_sbSerializeTests};')();
const WSRC = helpers._sbWorkerSrc();
function runInWorker(code, ch, extra = {}) {
  return new Promise(resolve => {
    const timer = setTimeout(() => resolve({ timeout: true }), 5000);
    const self = { postMessage: m => { clearTimeout(timer); resolve(m); } };
    new Function('self', WSRC)(self);
    self.onmessage({ data: Object.assign({ code, fnName: ch.fn, tests: helpers._sbSerializeTests(ch.tests),
      ccSrc: ch.customCheck ? String(ch.customCheck) : null }, extra) });
  });
}

(async () => {
  section('بنية البيانات');
  const real = CHALLENGES.filter(c => c.type !== 'final');
  const ids = CHALLENGES.map(c => c.id);
  ok(new Set(ids).size === ids.length, 'IDs التحديات غير مكررة');
  ok(CHALLENGES[CHALLENGES.length - 1].type === 'final', 'الشاشة الختامية آخر عنصر');
  const cats = new Set(PATHS.map(p => p.cat));
  const fns = {};
  for (const c of real) {
    for (const f of ['title', 'diff', 'xp', 'cat', 'desc', 'hint', 'code', 'fn', 'tests'])
      ok(c[f] !== undefined && c[f] !== '', `#${c.id} فيه الحقل ${f}`);
    ok(cats.has(c.cat), `#${c.id} المسار "${c.cat}" موجود في PATHS`);
    ok(['سهل', 'متوسط', 'صعب'].includes(c.diff), `#${c.id} صعوبة صحيحة`);
    ok(Array.isArray(c.tests) && c.tests.length > 0, `#${c.id} فيه اختبارات`);
    ok(!fns[c.fn], `#${c.id} اسم الدالة ${c.fn} غير مكرر (مكرر مع #${fns[c.fn]})`); fns[c.fn] = c.id;
    ok(new RegExp('\\b' + c.fn + '\\b').test(c.code), `#${c.id} الكود المبدئي يحتوي ${c.fn}`);
  }
  for (const p of PATHS.filter(p => !p.locked)) {
    ok(real.some(c => c.cat === p.cat), `المسار ${p.title} فيه تحديات`);
    ok(Array.isArray(LESSONS[p.cat]) && LESSONS[p.cat].length >= 2, `المسار ${p.title} فيه دروس`);
    for (const l of LESSONS[p.cat] || []) {
      ok(l.title && l.body, `درس "${l.title}" مكتمل`);
      if (l.example) try { new Function(l.example); passes++; } catch (e) { ok(false, `مثال درس "${l.title}" فيه خطأ نحوي: ${e.message}`); }
    }
  }
  ok(new Set(BADGES.map(b => b.id)).size === BADGES.length, 'IDs الشارات غير مكررة');
  const cond = b => JSON.stringify(Object.keys(b).filter(k => !['id', 'emoji', 'name', 'req'].includes(k)).map(k => [k, b[k]]));
  ok(new Set(BADGES.map(cond)).size === BADGES.length, 'لا توجد شارتان بنفس الشرط');

  section('كل تحدي قابل للحل والكود المبدئي لا ينجح');
  for (const c of real) {
    const sol = SOL[c.id];
    ok(!!sol, `#${c.id} له حل مرجعي في tests/solutions.js`);
    if (!sol) continue;
    const r = await runInWorker(sol, c);
    const good = r.results && r.results.every(x => x.passed);
    ok(good, `#${c.id} (${c.fn}) الحل المرجعي ينجح ${good ? '' : JSON.stringify(r).slice(0, 200)}`);
    const st = await runInWorker(c.code, c);
    ok(!(st.results && st.results.every(x => x.passed)), `#${c.id} الكود المبدئي لا ينجح لوحده`);
  }

  section('تحديات برو');
  const P = new Function(fs.readFileSync(path.join(ROOT, 'pro-content.js'), 'utf8') + ';return {PRO_TOPICS,PRO_CHALLENGES,BASE_SOLUTIONS};')();
  ok(new Set([...ids, ...P.PRO_CHALLENGES.map(c => c.id)]).size === ids.length + P.PRO_CHALLENGES.length, 'IDs برو لا تتعارض');
  const baseFns = new Set(real.map(c => c.fn));
  ok(new Set(P.PRO_CHALLENGES.map(c => c.fn)).size === P.PRO_CHALLENGES.length, 'أسماء دوال برو غير مكررة');
  for (const c of P.PRO_CHALLENGES) {
    ok(c.pro === true && c.xp === 0 && c.hint && c.explain.length >= 2 && c.exs.length, `برو #${c.id} مكتمل وبدون XP`);
    const r = await runInWorker(c.sol, c);
    ok(r.results && r.results.every(x => x.passed), `برو #${c.id} (${c.fn}) الحل ينجح ${JSON.stringify((r.results || []).filter(x => !x.passed)).slice(0, 200) || JSON.stringify(r).slice(0, 200)}`);
    const st = await runInWorker(c.code, c);
    ok(!(st.results && st.results.every(x => x.passed)), `برو #${c.id} الكود المبدئي لا ينجح`);
  }
  for (const c of real) ok(P.BASE_SOLUTIONS[c.id] === SOL[c.id], `#${c.id} حله النموذجي مطابق للمختبَر`);

  section('مسار المقابلة ودفعات المحتوى');
  const topicKeys = P.PRO_TOPICS.map(t => t.k);
  ok(P.PRO_CHALLENGES.length >= 50, 'خمسون تحدياً على الأقل');
  ok(new Set(topicKeys).size === topicKeys.length && P.PRO_TOPICS.every(t => t.name && t.lesson.length > 60), 'لكل موضوع اسم ودرس');
  ok(P.PRO_CHALLENGES.every(c => topicKeys.includes(c.topic)) && topicKeys.every(k => P.PRO_CHALLENGES.filter(c => c.topic === k).length >= 3), 'كل تحدٍّ في موضوع، ولكل موضوع 3 تحديات على الأقل');
  const Packs = require(path.join(ROOT, 'pro-packs.js'));
  const proBase = [...real, ...P.PRO_CHALLENGES];
  const good = { id: 2001, topic: 'arrays', title: 'مجموع مضاعف', diff: 'متوسط', fn: 'doubleSum', params: ['nums'], desc: 'أعد <code>ضعف</code> المجموع',
    hint: 'اجمع', explain: ['اجمع', 'اضرب'], tests: [{ a: [[1, 2]], e: 6 }, { a: [[]], e: 0 }], sol: 'function doubleSum(nums) { return 2 * nums.reduce((s, n) => s + n, 0); }' };
  const val = (...cs) => Packs.validate({ version: 1, packs: [{ name: 'تجربة', challenges: cs }] }, topicKeys, proBase);
  const g = val(good).list[0];
  ok(g && g.pro && g.xp === 0 && g.desc.includes('<code>ضعف</code>') && g.code.includes('function doubleSum(nums)') && g.exs.length === 1, 'دفعة سليمة تُقبل');
  const gr = await runInWorker(good.sol, g);
  ok(gr.results && gr.results.every(x => x.passed), 'تحدي الدفعة يعمل في الـ sandbox');
  const evil = val(Object.assign({}, good, { desc: '<img src=x onerror=alert(1)>', hint: '<code onclick="x()">a</code>', tests: [{ a: ['<script>'], e: 1 }, { a: [1], e: 1 }], customCheck: 'x', code: 'evil()' })).list[0];
  ok(evil && !/<img|<code onclick|<script/.test(evil.desc + evil.hint + evil.exs[0].i) && !evil.customCheck && !evil.code.includes('evil'), 'الوسوم الخطرة تُهرَّب والحقول الزائدة تُحذف');
  const bad = [{ fn: 'a(){};alert(1);function b' }, { fn: 'return' }, { params: ['a){}'] }, { title: '<b>x</b>' }, { diff: 'x' }, { topic: 'nope' }, { id: 1001 }, { id: 5 }, { fn: 'twoSum' },
    { tests: [{ a: ['__FN__:alert(1)'], e: 1 }, { a: [1], e: 1 }] }, { tests: [{ a: [[{ f: '__FN__:x' }]], e: 1 }, { a: [1], e: 1 }] }, { explain: 'x' }];
  bad.forEach((b, i) => ok(val(Object.assign({}, good, b)).list.length === 0, 'تحدٍّ مخالف يُرفض #' + i + ' ' + JSON.stringify(b).slice(0, 60)));
  ok(val(good, good).list.length === 1, 'المعرّف المكرر لا يُقبل مرتين');
  ok(!Packs.validate({ packs: 1 }, topicKeys, proBase).ok, 'ملف تالف يُرفض');
  // الملف المنشور فعلاً يجب أن يمر كاملاً، وحلوله تنجح (يحمي المشتركين من دفعة معطوبة)
  const live = Packs.validate(JSON.parse(fs.readFileSync(path.join(ROOT, 'pro-packs/packs.json'), 'utf8')), topicKeys, proBase);
  ok(live.ok && live.errors.length === 0, 'pro-packs/packs.json صالح ' + live.errors.join(' | '));
  for (const c of live.list) {
    const r = await runInWorker(c.sol, c);
    ok(r.results && r.results.every(x => x.passed), `دفعة #${c.id} الحل ينجح`);
  }

  section('التلميحات المتدرجة والحلول النموذجية (hints.js)');
  const HINTS = new Function(fs.readFileSync(path.join(ROOT, 'hints.js'), 'utf8') + ';return HINTS;')();
  for (const c of real) {
    const d = HINTS[c.id];
    ok(!!d, `#${c.id} له تلميحات في hints.js`);
    if (!d) continue;
    ok(Array.isArray(d.h) && d.h.length === 3, `#${c.id} له 3 تلميحات متدرجة`);
    ok(d.h[2] && d.h[2].includes('___'), `#${c.id} التلميح الثالث هيكل فيه فراغات`);
    ok(Array.isArray(d.ex) && d.ex.length > 0, `#${c.id} الحل النموذجي له شرح`);
    const r = await runInWorker(d.sol, c);
    ok(r.results && r.results.every(x => x.passed), `#${c.id} الحل النموذجي في hints.js ينجح`);
    const sk = await runInWorker(d.h[2].replace(/___/g, 'undefined'), c);
    ok(!(sk.results && sk.results.every(x => x.passed)), `#${c.id} هيكل التلميح لا ينجح وحده (لا يكشف الحل)`);
  }
  ok(/<script src="hints\.js"><\/script>/.test(html), 'index.html يحمّل hints.js');

  section('الـ Sandbox');
  const c1 = real[0];
  let r = await runInWorker('function getType( {', c1);
  ok(r.compileError && r.compileError.isSyntax, 'الخطأ النحوي يُلتقط');
  r = await runInWorker('const x = 1;', c1);
  ok(r.notFound, 'الدالة غير الموجودة تُكتشف');
  r = await runInWorker('function getType(v){ console.log("<b>", v); return typeof v; }', c1);
  ok(r.results && r.results[0].logs[0].startsWith('<b>'), 'console.log يُلتقط');
  r = await runInWorker('console.log(1+1); setTimeout(()=>console.log("later"),50)', { fn: '__pg__', tests: [] }, { playground: true, waitMs: 200 });
  ok(r.logs && r.logs.join(',') === '2,later', 'الملعب يطبع المخرجات المتأخرة');
  r = await runInWorker('throw new Error("boom")', { fn: '__pg__', tests: [] }, { playground: true, waitMs: 0 });
  ok(r.logs && /boom/.test(r.logs[0]), 'خطأ وقت التشغيل في الملعب يظهر');
  ok(/SB_TIMEOUT_MS=\d+/.test(html) && /w\.terminate\(\)/.test(html), 'مهلة الحلقات اللانهائية موجودة');

  section('حفظ التقدم وإعادة الضبط');
  const sa = html.indexOf('window._fbSaveProgress=async'), sb = html.indexOf('// ── Firestore: load single');
  const save = async (remote, data) => {
    let written = null; const win = {};
    new Function('window', 'doc', 'db', 'getDoc', 'setDoc', 'serverTimestamp', html.slice(sa, sb))(
      win, () => ({}), {}, async () => ({ exists: () => !!remote, data: () => remote }), async (r, d) => { written = d; }, () => 0);
    await win._fbSaveProgress('u', data); return written;
  };
  ok(!(await save({ xp: 900 }, { xp: 10 })), 'لا يُخفض XP في الحفظ العادي');
  ok((await save({ xp: 900 }, { xp: 0, resetAt: 5 }))?.xp === 0, 'إعادة الضبط تُكتب في السحابة');
  ok(!(await save({ xp: 0, resetAt: 5 }, { xp: 900, resetAt: 0 })), 'جهاز قديم لا يلغي إعادة الضبط');
  ok((await save({ xp: 0, resetAt: 5 }, { xp: 20, resetAt: 5 }))?.xp === 20, 'التقدم بعد الضبط يُحفظ');
  const plain = await save(null, { xp: 1, resetAt: 0 });
  ok(plain && !('resetAt' in plain), 'لا يُضاف حقل resetAt لمن لم يعد الضبط');

  section('index.html');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  scripts.forEach((s, i) => { try { new Function(s); passes++; } catch (e) { ok(false, `script #${i} خطأ نحوي: ${e.message}`); } });
  const mod = html.match(/<script type="module">([\s\S]*?)<\/script>/);
  if (mod) {
    const f = path.join(os.tmpdir(), 'cn-module-check.mjs'); fs.writeFileSync(f, mod[1]);
    try { cp.execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); passes++; }
    catch (e) { ok(false, 'Firebase module script: ' + e.stderr); }
  }
  const wf = fs.readFileSync(path.join(ROOT, '.github/workflows/build.yml'), 'utf8').replace(/^.*(no ads|gms\\\.ads|ads entries).*$/gm, '');
  const pkg = fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8');
  ok(!/admob|ca-app-pub|watchAdForHint/i.test(html + wf + pkg), 'لا أثر لنظام الإعلانات');
  ok(/<script src="challenges\.js"><\/script>/.test(html), 'index.html يحمّل challenges.js');
  const badCalc = (html.match(/calc\([^;"]*\)/g) || []).filter(x => /[\w)][+][\w(-]/.test(x));
  ok(badCalc.length === 0, 'كل calc() صالحة ' + badCalc.join(' '));
  const all = scripts.join('\n') + dataSrc;
  const called = new Set([...html.matchAll(/on(?:click|input|change|keydown)="([A-Za-z_$][\w$]*)\(/g)].map(m => m[1]));
  const builtins = new Set(['event', 'document', 'toast', 'history', 'window']);
  for (const f of called) if (!builtins.has(f))
    ok(new RegExp('function\\s+' + f + '\\s*\\(|(?:window\\.|\\b)' + f + '\\s*=').test(all), `الدالة ${f} (مستخدمة في الأزرار) معرّفة`);
  const screensUsed = new Set([...html.matchAll(/go\('([\w-]+)'\)/g)].map(m => m[1]));
  for (const s of screensUsed) ok(html.includes(`id="s-${s}"`), `الشاشة s-${s} موجودة`);

  console.log(`\n${fails ? '❌' : '✅'} ${passes} نجح، ${fails} فشل`);
  process.exit(fails ? 1 : 0);
})();
