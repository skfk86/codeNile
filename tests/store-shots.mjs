// لقطات متجر Google Play (1080×1920) من التطبيق الحقيقي بخطوطه وأيقوناته المضمّنة
// تشغيل: node tests/store-shots.mjs www   → المخرجات في store-screens/
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const DIR = path.resolve(process.argv[2] || process.env.WWW || 'www');
const OUT = path.resolve(process.env.OUT || 'store-screens');
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  const f = path.join(DIR, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const base = `http://localhost:${srv.address().port}`;

const SCENES = [
  { id: '01-home', title: 'تعلّم JavaScript بالعربي', sub: 'من أول سطر حتى مستوى المقابلات', go: "go('home')" },
  { id: '02-challenge', title: '+70 تحدياً حقيقياً', sub: 'اكتب الكود وشغّله واختبره فوراً', go: "openChallenge(65)" },
  { id: '03-hints', title: 'تلميحات تقودك للحل', sub: 'الفكرة ثم الأداة ثم الهيكل، دون كشف الإجابة', go: "openChallenge(18);switchTabById('hint');CNHints.more();CNHints.more()" },
  { id: '04-code', title: 'محرر كود احترافي', sub: 'تلوين، أقواس تلقائية، ونتائج الاختبارات', go: "openChallenge(31);switchTabById('code');setTimeout(()=>{try{cmEditor.setValue(HINTS[31].sol)}catch(e){document.getElementById('code-ed').value=HINTS[31].sol};runCode()},300)" , wait: 2200 },
  { id: '05-paths', title: 'مسارات منظّمة ودروس', sub: 'من الأساسيات إلى Async و OOP ومشاريع الواقع', go: "go('paths')" },
  { id: '06-daily', title: 'تحدٍّ جديد كل يوم', sub: 'حافظ على سلسلتك وابنِ عادة البرمجة', go: "go('daily')" },
  { id: '07-league', title: 'نافس في الدوري الأسبوعي', sub: 'من البرونزي حتى الأسطوري', go: "go('leaderboard')", wait: 1800 },
  { id: '08-pro', title: 'كود نايل برو', sub: 'تحضير للمقابلات البرمجية ومساعد ذكي', go: "go('pro')", wait: 1400 },
  { id: '09-playground', title: 'ملعب حر لتجاربك', sub: 'جرّب أي كود JavaScript بلا إنترنت', go: "go('playground');setTimeout(()=>pgRun(),400)", wait: 2400 },
];

const browser = await chromium.launch();
const app = await browser.newPage({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2.4 });
app.on('pageerror', e => console.log('PAGEERR', e.message)); app.on('console', m => { if (m.type()==='error') console.log('CONSOLE', m.text()); });
await app.route('**/*', r => r.request().url().startsWith(base) ? r.continue() : r.abort());
await app.goto(base + '/index.html');
await app.waitForTimeout(7500);
await app.evaluate(() => {
  document.querySelectorAll('.scr').forEach(s => s.classList.remove('on'));
  Object.assign(S, { firstVisit: false, username: 'سارة', xp: 1240, streak: 6, bestStreak: 11, perfect: 9,
    solved: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 19, 20, 21, 22, 40, 41, 47, 48, 56, 58],
    league: 2, week: { key: cnWeekKey(), xp: 115 }, month: { key: cnMonthKey(), xp: 610 } });
  const d = new Date(); S.dailyDone = [];
  for (let i = 1; i <= 5; i++) { const x = new Date(d - i * 864e5); S.dailyDone.push(x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate()); }
  try { saveState(); } catch (e) {}
  if (window._setBannerSpace) _setBannerSpace(0);
});

const frame = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
for (const sc of SCENES) {
  await app.evaluate(c => { document.getElementById('_cert')?.remove(); (0, eval)(c); }, sc.go);
  await app.waitForTimeout(sc.wait || 900);
  const shot = (await app.screenshot()).toString('base64');
  await frame.setContent(`<!doctype html><html dir="rtl"><head><meta charset="utf-8">
<link rel="stylesheet" href="${base}/vendor/fonts/fonts.css">
<style>
  html,body{margin:0;width:1080px;height:1920px;overflow:hidden}
  body{background:radial-gradient(130% 80% at 85% 0%,#1C5C63 0%,#0F3A40 38%,#0D1820 75%);font-family:'Noto Kufi Arabic',sans-serif;color:#EEF4F7;position:relative}
  .band{position:absolute;top:0;left:0;right:0;height:22px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='22' viewBox='0 0 36 11'%3E%3Cpath d='M0 11 6 0 12 11Z' fill='%23E8B64A'/%3E%3Cpath d='M12 11 18 0 24 11Z' fill='%233DBEAA'/%3E%3Cpath d='M24 11 30 0 36 11Z' fill='%23E35D7E'/%3E%3C/svg%3E") repeat-x;background-size:72px 22px}
  h1{margin:0;position:absolute;top:118px;left:80px;right:80px;text-align:center;font-weight:900;font-size:78px;line-height:1.3}
  p{margin:0;position:absolute;top:240px;left:90px;right:90px;text-align:center;font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:500;font-size:38px;color:#B9CCD8;line-height:1.5}
  .phone{position:absolute;left:50%;top:400px;transform:translateX(-50%);width:760px;height:1520px;border-radius:84px;background:#05090C;
    padding:22px;box-sizing:border-box;box-shadow:0 40px 120px -20px rgba(0,0,0,.75),0 0 0 3px rgba(160,200,220,.18)}
  .phone img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:64px;display:block}
  .notch{position:absolute;top:44px;left:50%;transform:translateX(-50%);width:26px;height:26px;border-radius:50%;background:#05090C;z-index:2}
</style></head><body><div class="band"></div><h1>${sc.title}</h1><p>${sc.sub}</p>
<div class="phone"><div class="notch"></div><img src="data:image/png;base64,${shot}"></div></body></html>`);
  await frame.evaluate(async () => { await document.fonts.ready; await new Promise(r => setTimeout(r, 300)); });
  await frame.screenshot({ path: path.join(OUT, sc.id + '.png') });
  console.log('✓', sc.id);
}
await browser.close(); srv.close();
