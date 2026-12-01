// اختبار شامل في متصفح حقيقي (Chromium) — يشغّل التطبيق بدون إنترنت تماماً
// تشغيل:  node tests/e2e.mjs <مجلد الويب>   (مثلاً www بعد vendorize)
// VENDORED=1 → يتأكد أن CodeMirror والأيقونات والخط تعمل بدون إنترنت
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const SOL = require('./solutions.js');

const DIR = path.resolve(process.argv[2] || '.');
const SHOTS = path.resolve(process.env.SHOTS || 'e2e-screens');
fs.mkdirSync(SHOTS, { recursive: true });
const VENDORED = process.env.VENDORED === '1';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  const f = path.join(DIR, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const base = `http://localhost:${srv.address().port}`;

let fails = 0, passes = 0;
const ok = (c, m) => { if (c) { passes++; console.log('  ✓ ' + m); } else { fails++; console.log('  ❌ ' + m); if (process.env.GITHUB_ACTIONS) console.log('::error::E2E: ' + m); } };

const exe = process.env.CHROME_PATH || undefined;
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const page = await browser.newPage({ viewport: { width: 390, height: 820 } });
const errors = [], external = [];
page.on('pageerror', e => errors.push(e.message));
await page.route('**/*', r => { const u = r.request().url(); if (u.startsWith(base)) return r.continue(); external.push(u); return r.abort(); });
const shot = n => page.screenshot({ path: path.join(SHOTS, n + '.png') });

try {
  await page.goto(base + '/index.html');
  await page.waitForTimeout(7500); // Firebase offline → offline mode
  // cmEditor is a top-level `let` (not on window) — set code through the real editor when CodeMirror loaded
  await page.evaluate(() => { window.setCode = c => { if (typeof cmEditor !== 'undefined' && cmEditor) cmEditor.setValue(c); else document.getElementById('code-ed').value = c; }; });
  await page.evaluate(() => { document.querySelectorAll('.scr').forEach(s => s.classList.remove('on')); S.firstVisit = false; S.username = 'علوش'; go('home'); });
  await page.waitForTimeout(400); await shot('01-home');
  ok(await page.isVisible('#s-home.on'), 'الشاشة الرئيسية تظهر بدون إنترنت');

  if (VENDORED) {
    ok(await page.evaluate(() => typeof CodeMirror === 'function'), 'CodeMirror يعمل بدون إنترنت');
    ok(await page.evaluate(() => !document.body.classList.contains('no-fa')), 'أيقونات Font Awesome تعمل بدون إنترنت');
    ok(await page.evaluate(async () => { await document.fonts.ready; const L=[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family); return L.some(f=>/Plex Sans Arabic/.test(f)) && L.some(f=>/Noto Kufi Arabic/.test(f)); }), 'الخطوط العربية (Plex + Kufi) تعمل بدون إنترنت');
    ok(await page.evaluate(() => !!window._fbOnAuth), 'مكتبة Firebase محمّلة محلياً');
    ok(!external.some(u => /cdnjs\.cloudflare|www\.gstatic|fonts\.(googleapis|gstatic)/.test(u)), 'لا طلبات لـ CDN: ' + external.filter(u => /cdnjs\.cloudflare|www\.gstatic|fonts\.(googleapis|gstatic)/.test(u)).slice(0, 3).join(' '));
  }

  // ── حل تحدي عبر الواجهة ──
  const xp0 = await page.evaluate(() => S.xp);
  await page.evaluate(() => openChallenge(5));
  await page.waitForTimeout(400);
  await page.evaluate(code => { setCode(code); }, SOL[5]);
  await page.evaluate(() => submitCode()); await page.waitForTimeout(1500); await shot('02-result');
  ok(await page.isVisible('#s-result.on'), 'تسليم حل صحيح يفتح شاشة النجاح');
  ok(await page.evaluate(x => S.xp > x && S.solved.includes(5), xp0), 'XP زاد والتحدي سُجّل محلولاً');
  ok(await page.evaluate(() => S.week && S.week.xp > 0), 'XP الأسبوعي للدوري يُحسب');

  // ── حل خاطئ ──
  await page.evaluate(() => openChallenge(7)); await page.waitForTimeout(300);
  await page.evaluate(() => { const c = 'function isEven(n){ return true; }'; setCode(c); });
  await page.evaluate(() => submitCode()); await page.waitForTimeout(1200); await shot('03-fail');
  ok(await page.isVisible('#s-fail.on'), 'حل خاطئ يفتح شاشة الفشل');
  ok(await page.evaluate(() => (S.failedIds || []).includes(7)), 'المحاولة الفاشلة تُسجّل (لشارة "دقيق")');

  // ── حلقة لا نهائية لا تجمّد التطبيق ──
  await page.evaluate(() => openChallenge(7)); await page.waitForTimeout(300);
  await page.evaluate(() => { const c = 'function isEven(n){ while(true){} }'; setCode(c); runCode(); });
  await page.waitForTimeout(600);
  ok(await page.evaluate(() => 1 + 1) === 2, 'الواجهة تستجيب أثناء تشغيل حلقة لا نهائية');
  await page.waitForTimeout(4500);
  ok(/وقتاً طويلاً/.test(await page.innerText('#out-box')), 'رسالة الحلقة اللانهائية تظهر');

  // ── Async challenge ──
  await page.evaluate(() => openChallenge(45)); await page.waitForTimeout(300);
  await page.evaluate(code => { setCode(code); }, SOL[45]);
  await page.evaluate(() => submitCode()); await page.waitForTimeout(2000);
  ok(await page.isVisible('#s-result.on'), 'تحدي Async يُحل في المتصفح');

  // ── الملعب ──
  await page.evaluate(() => go('playground')); await page.waitForTimeout(400);
  await page.evaluate(() => { pgSet('console.log("مرحبا", [1,2].map(x=>x*2)); setTimeout(()=>console.log("بعد"),100)'); pgRun(); });
  await page.waitForTimeout(2000); await shot('04-playground');
  const pgOut = await page.innerText('#pg-out');
  ok(/مرحبا/.test(pgOut) && /\[2,4\]/.test(pgOut) && /بعد/.test(pgOut), 'الملعب يشغّل الكود ويعرض المخرجات');

  // ── الدروس ──
  await page.evaluate(() => go('paths')); await page.waitForTimeout(300); await shot('05-paths');
  const nPaths = await page.$$eval('.path-card', e => e.length);
  ok(nPaths === (await page.evaluate(() => PATHS.length)), 'كل المسارات تظهر (' + nPaths + ')');
  await page.click('.path-card'); await page.waitForTimeout(300);
  ok(await page.isVisible('#s-lessons.on'), 'الضغط على مسار يفتح دروسه');
  await page.click('.ls-head'); await page.waitForTimeout(200); await shot('06-lessons');
  ok(await page.isVisible('.ls-card.open .ls-body'), 'الدرس يتفتح');
  await page.click('.ls-card.open .btn-ol'); await page.waitForTimeout(600);
  ok(await page.isVisible('#s-playground.on') && /let|const/.test(await page.evaluate(() => pgGet())), 'زر "جرّبه في الملعب" ينقل المثال');

  // ── الشهادة ──
  await page.evaluate(() => { realChallenges().filter(c => c.cat === 'نصوص').forEach(c => { if (!S.solved.includes(c.id)) S.solved.push(c.id); }); saveState(); go('paths'); });
  await page.waitForTimeout(300);
  ok(await page.evaluate(() => /الشهادة/.test(document.getElementById('paths-list').innerText)), 'زر الشهادة يظهر عند إكمال المسار');
  await page.evaluate(() => openCertificate('نصوص')); await page.waitForTimeout(1200); await shot('07-certificate');
  ok(await page.isVisible('#_cert img'), 'صورة الشهادة تُرسم');
  ok(await page.evaluate(() => calcBadges().includes(14)), 'شارة "خريج مسار" تُمنح');
  await page.evaluate(() => document.getElementById('_cert').remove());

  // ── الدوري والمتصدرين ──
  await page.evaluate(() => go('leaderboard')); await page.waitForTimeout(1500); await shot('08-leaderboard');
  ok(/الدوري/.test(await page.innerText('#lb-league')), 'بطاقة الدوري تظهر');
  await page.evaluate(() => { S.week = { key: '2000-W01', xp: 999 }; S.league = 0; cnRollPeriods(); });
  ok(await page.evaluate(() => S.league === 1 && S.week.xp === 0), 'الصعود للدوري التالي عند بداية أسبوع جديد');
  await page.evaluate(() => { S.week = { key: '2000-W01', xp: 0 }; cnRollPeriods(); });
  ok(await page.evaluate(() => S.league === 0), 'الهبوط عند XP أسبوعي ضعيف');

  // ── كل الشاشات تفتح بدون أخطاء ──
  for (const s of ['home', 'challenges', 'daily', 'paths', 'badges', 'leaderboard', 'profile', 'about', 'playground']) {
    await page.evaluate(x => go(x), s); await page.waitForTimeout(150);
    ok(await page.isVisible(`#s-${s}.on`), `الشاشة ${s} تفتح`);
  }
  await page.evaluate(() => { const d = getDailyChallenge(getTodayKey()); window.__d = d; });
  ok(await page.evaluate(() => window.__d && window.__d.type !== 'final'), 'تحدي اليوم ليس الشاشة الختامية');

  // ── لا إيموجي في الواجهة (كلها أيقونات حقيقية) ──
  if (VENDORED) {
    const left = [];
    for (const sc of ['home', 'challenges', 'daily', 'paths', 'badges', 'leaderboard', 'profile', 'playground']) {
      await page.evaluate(x => go(x), sc); await page.waitForTimeout(250);
      left.push(...await page.evaluate(() => {
        const re = /[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B50\u2B06\u2B07]/u, out = [];
        const w = document.createTreeWalker(document.querySelector('.scr.on'), NodeFilter.SHOW_TEXT);
        while (w.nextNode()) { const n = w.currentNode; if (re.test(n.nodeValue) && !n.parentElement.closest('.CodeMirror,pre,code,textarea,#pg-out,.ls-code')) out.push(n.nodeValue.trim().slice(0, 20)); }
        return out;
      }));
      await shot('icons-' + sc);
    }
    ok(left.length === 0, 'كل الإيموجي تحولت لأيقونات حقيقية ' + [...new Set(left)].slice(0, 8).join(' | '));
    ok(await page.evaluate(() => document.querySelectorAll('.cn-ic').length > 5), 'الأيقونات ظاهرة في الواجهة');
  }

  // ── التلميح متاح مباشرة بدون إعلانات ──
  await page.evaluate(() => { openChallenge(5); switchTab('hint', document.querySelectorAll('.tabi')[1]); });
  await page.waitForTimeout(300); await shot('09-hint');
  ok(await page.isVisible('#tab-hint .hint-box') && (await page.innerText('#det-hint')).trim().length > 0, 'التلميح يظهر مباشرة');

  // ── مكافأة تحدي اليوم لا تُمنح لتحدٍّ آخر ──
  const other = await page.evaluate(() => {
    const key = getTodayKey(), daily = getDailyChallenge(key);
    S.dailyDone = []; const id = [5, 45].find(i => i !== daily.id);
    S.solved = S.solved.filter(i => i !== id); startDailyChallenge(daily.id, key, 20); openChallenge(id); return id;
  });
  await page.waitForTimeout(400);
  const before = await page.evaluate(() => S.xp);
  await page.evaluate(code => setCode(code), SOL[other]);
  await page.evaluate(() => submitCode()); await page.waitForTimeout(2000);
  ok(await page.evaluate(([b, id]) => !isDailyDone(getTodayKey()) && S.xp - b === CHALLENGES.find(c => c.id === id).xp, [before, other]), 'لا مكافأة يومية لتحدٍّ غير تحدي اليوم');
  const dailyId = await page.evaluate(() => { const k = getTodayKey(), d = getDailyChallenge(k); startDailyChallenge(d.id, k, 20); return d.id; });
  await page.waitForTimeout(400);
  await page.evaluate(code => setCode(code), SOL[dailyId]);
  await page.evaluate(() => submitCode()); await page.waitForTimeout(2000);
  ok(await page.evaluate(() => isDailyDone(getTodayKey())), 'تحدي اليوم يُحتسب عند حله');

  // ── البحث لا يتأثر بحالة الأحرف ──
  const found = await page.evaluate(() => { go('challenges'); const i = document.getElementById('srch-inp');
    const c = CHALLENGES.find(c => /[A-Z]{2}/.test(c.title)); i.value = c.title; filterChallenges();
    const hit = document.getElementById('ch-list').innerText.includes(c.title); i.value = ''; filterChallenges(); return hit; });
  ok(found, 'البحث يجد العناوين ذات الأحرف الإنجليزية الكبيرة');

  // ── مخرجات الاختبارات تعرض وسوم HTML كنص ──
  await page.evaluate(() => openChallenge(5)); await page.waitForTimeout(300);
  await page.evaluate(() => { const fn = curChallenge.fn; setCode(`function ${fn}(){ return "<b id=xss>x</b>"; }`); submitCode(); });
  await page.waitForTimeout(1500);
  ok(await page.evaluate(() => !document.getElementById('xss') && document.getElementById('fail-tests-box').innerText.includes('<b id=xss>')), 'ناتج المستخدم يظهر كنص');
  await page.evaluate(() => go('home'));

  // ── إعادة ضبط التقدم لا يرجع بعدها التقدم القديم ──
  const rs = await page.evaluate(async () => {
    const keep = { load: window._fbLoadUser, save: window._fbSaveProgress, state: JSON.stringify(S) };
    const sent = []; window._fbSaveProgress = async (u, d) => sent.push(d);
    const user = { uid: 'u1', email: 'a@b.com', displayName: 'علوش' };
    const old = { xp: 900, solvedIds: [5, 7], weekKey: S.week.key, weekXp: 100, league: 2 };
    S.uid = 'u1'; S.xp = 900; S.solved = [5, 7];
    resetProgress(); document.getElementById('_cmc').click();
    const out = { sent: sent.at(-1).xp === 0 && sent.at(-1).resetAt > 0 };
    // السحابة ما زالت قديمة (أُعيد الضبط بدون إنترنت)
    window._fbLoadUser = async () => old; await onAuthSuccess(user);
    out.stale = S.xp === 0 && S.solved.length === 0 && S.league === 0;
    // جهاز آخر قديم يسجل الدخول بعد إعادة الضبط
    const at = S.resetAt; S = cnFreshState({ xp: 900, solved: [5, 7], username: 'علوش' }); cnRollPeriods();
    window._fbLoadUser = async () => ({ xp: 0, solvedIds: [], resetAt: at }); await onAuthSuccess(user);
    out.other = S.xp === 0 && S.solved.length === 0 && S.resetAt === at;
    // المزامنة العادية بعد إعادة الضبط تعمل
    window._fbLoadUser = async () => ({ xp: 50, solvedIds: [9], resetAt: at }); await onAuthSuccess(user);
    out.sync = S.xp === 50 && S.solved.includes(9);
    window._fbLoadUser = keep.load; window._fbSaveProgress = keep.save; S = JSON.parse(keep.state); go('home');
    return out;
  });
  ok(rs.sent, 'إعادة الضبط ترسل صفراً مع وقت الضبط');
  ok(rs.stale, 'التقدم القديم في السحابة لا يعود');
  ok(rs.other, 'الجهاز الآخر يمسح تقدمه القديم');
  ok(rs.sync, 'المزامنة العادية بعد الضبط تعمل');

  // ══ كود نايل برو ══
  const PRO = new Function(fs.readFileSync(path.join(DIR, 'pro-content.js'), 'utf8') + ';return PRO_CHALLENGES')();
  await page.evaluate(() => { go('home'); }); await page.waitForTimeout(300); await shot('20-home-pro');
  await page.evaluate(() => go('pro')); await page.waitForTimeout(300); await shot('21-pro-free');
  ok(await page.isVisible('#s-pro.on') && await page.locator('#pro-body .pro-item').count() === PRO.length, 'شاشة برو تعرض كل التحديات');
  await page.evaluate(() => openChallenge(1002)); await page.waitForTimeout(300); await shot('22-paywall');
  ok(await page.isVisible('#paywall') && await page.isVisible('#s-pro.on'), 'تحدي برو مقفل لغير المشترك');
  ok((await page.innerText('#paywall')).includes('Google Play'), 'شاشة الاشتراك توضح غياب المتجر في المتصفح');
  await page.evaluate(() => { CNPro._close(); CNPro.startInterview(); });
  ok(await page.isVisible('#paywall') && await page.evaluate(() => !CNPro.session()), 'وضع المقابلة مقفل لغير المشترك');
  await page.evaluate(() => { CNPro._close(); openChallenge(8); switchTab('hint', document.querySelectorAll('.tabi')[1]); });
  ok(await page.isVisible('#det-hint') && await page.isVisible('#det-pro .pro-lock') && await page.locator('#sol-btn').count() === 0, 'التلميح مجاني والحل النموذجي مقفل');

  // العينة المجانية: تُحل، بلا XP، ويُفتح حلها بعد الحل
  await page.evaluate(() => openChallenge(1001)); await page.waitForTimeout(300);
  const xpP = await page.evaluate(() => [S.xp, S.solved.length]);
  await page.evaluate(code => { setCode(code); submitCode(); }, PRO[0].sol); await page.waitForTimeout(1500);
  ok(await page.isVisible('#s-result.on') && await page.evaluate(([x, n]) => S.xp === x && S.solved.length === n, xpP), 'التحدي المجاني يُحل ولا يغيّر XP أو العدادات');
  await page.evaluate(() => { openChallenge(1001); switchTab('hint', document.querySelectorAll('.tabi')[1]); });
  await page.waitForTimeout(300); await page.click('#sol-btn'); await shot('23-solution');
  ok((await page.innerText('#sol-body')).includes('function twoSum'), 'الحل النموذجي يظهر بعد الحل');

  // مشترك (مفتاح التطوير يعمل على localhost فقط)
  await page.evaluate(() => { localStorage.setItem('codenile_pro_dev', '1'); openChallenge(1003); });
  await page.waitForTimeout(300);
  ok(await page.evaluate(() => curChallenge.id === 1003), 'المشترك يفتح تحديات برو');
  const earn = await page.evaluate(() => { switchTab('hint', document.querySelectorAll('.tabi')[1]); const a = document.getElementById('det-pro').innerText;
    CNPro.onFail(1003); CNPro.onFail(1003); CNPro.paintSolution(curChallenge); const two = !document.getElementById('sol-btn');
    CNPro.onFail(1003); CNPro.paintSolution(curChallenge); return [a.includes('يُفتح بعد'), two, !!document.getElementById('sol-btn')]; });
  ok(earn.every(Boolean), 'حتى المشترك: الحل يُفتح بعد 3 محاولات فقط');

  // وضع المقابلة
  await page.evaluate(() => { go('pro'); CNPro.startInterview(); }); await page.waitForTimeout(300); await shot('24-interview');
  const ids = await page.evaluate(() => CNPro.session().ids);
  ok(ids.length === 3 && new Set(ids).size === 3, 'المقابلة 3 أسئلة مختلفة');
  await page.evaluate(id => openChallenge(id), ids[0]); await page.waitForTimeout(300);
  ok(await page.isVisible('#iv-bar'), 'شريط الوقت يظهر داخل السؤال');
  await page.evaluate(() => switchTab('hint', document.querySelectorAll('.tabi')[1]));
  ok(!(await page.isVisible('#det-hint')), 'لا تلميحات أثناء المقابلة');
  const sol = SOL[ids[0]] || PRO.find(c => c.id === ids[0]).sol;
  await page.evaluate(code => { setCode(code); submitCode(); }, sol); await page.waitForTimeout(1500);
  ok(await page.evaluate(() => CNPro.session().done.length === 1), 'الحل يُحتسب في المقابلة');
  await page.evaluate(() => nextChallenge()); await page.waitForTimeout(300);
  ok(await page.evaluate(id => curChallenge.id === id, ids[1]), 'التالي ينتقل لسؤال المقابلة التالي');
  await page.evaluate(() => { const k = 'codenile_pro_progress_' + (S.uid || 'local'), p = JSON.parse(localStorage.getItem(k)); p.session.end = Date.now() - 1; localStorage.setItem(k, JSON.stringify(p)); });
  await page.waitForTimeout(1500); await shot('25-score');
  ok(await page.isVisible('#s-pro.on') && await page.evaluate(() => !CNPro.session()) && (await page.innerText('#pro-body')).includes('1 / 3'), 'انتهاء الوقت يحفظ النتيجة');
  await page.evaluate(() => localStorage.removeItem('codenile_pro_dev'));

  // الشراء بمتجر وهمي يحاكي Google Play
  const shop = await browser.newPage({ viewport: { width: 390, height: 820 } });
  shop.on('pageerror', e => errors.push(e.message));
  await shop.route('**/*', r => r.request().url().startsWith(base) ? r.continue() : r.abort());
  await shop.addInitScript(() => {
    localStorage.removeItem('codenile_pro'); localStorage.removeItem('codenile_pro_dev');
    const cbs = {}; let owned = false; const when = {};
    ['approved', 'verified', 'finished', 'receiptUpdated', 'productUpdated'].forEach(k => when[k] = f => { cbs[k] = f; return when; });
    const offer = (p, price, micros, trial) => ({ pricingPhases: [...(trial ? [{ priceMicros: 0, billingPeriod: 'P1W' }] : []), { price, priceMicros: micros, billingPeriod: p }],
      order: async () => { owned = true; cbs.receiptUpdated(); } });
    window.CdvPurchase = { ProductType: { PAID_SUBSCRIPTION: 's' }, Platform: { GOOGLE_PLAY: 'g' }, ErrorCode: { PAYMENT_CANCELLED: 1 },
      store: { register() {}, when: () => when, initialize: async () => [], update() {}, owned: () => owned, restorePurchases: async () => {},
        get: () => ({ offers: [offer('P1M', '$2.00', 2000000), offer('P1Y', '$12.00', 12000000, true)] }) } };
  });
  await shop.goto(base + '/index.html'); await shop.waitForTimeout(1500);
  await shop.evaluate(() => CNPro.paywall('pro')); await shop.waitForTimeout(300);
  await shop.screenshot({ path: path.join(SHOTS, '26-plans.png') });
  const txt = await shop.innerText('#paywall');
  ok(txt.includes('$12.00') && txt.includes('$2.00') && txt.includes('50%') && txt.includes('ابدأ أسبوع مجاناً'), 'الخطط والتوفير والتجربة المجانية من المتجر');
  await shop.click('#paywall [data-pw="buy"]'); await shop.waitForTimeout(800);
  ok(await shop.evaluate(() => CNPro.active() && CNPro.canOpen(CNPro.lookup(1005))), 'الشراء يفتح مزايا برو');
  await shop.close();
  await page.evaluate(() => go('home'));

  // ── عرض بدون تمرير أفقي ──
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'لا يوجد تمرير أفقي على شاشة الهاتف');
} catch (e) {
  ok(false, 'استثناء أثناء الاختبار: ' + e.message);
}
ok(errors.length === 0, 'لا أخطاء JavaScript في الصفحة ' + errors.slice(0, 3).join(' | '));
await browser.close(); srv.close();
console.log(`\n${fails ? '❌' : '✅'} E2E: ${passes} نجح، ${fails} فشل — الصور في ${SHOTS}`);
process.exit(fails ? 1 : 0);
