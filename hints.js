// ══════════════════════════════════════════════════════════════
// CodeNile — التلميحات المتدرجة والحلول النموذجية للتحديات الأساسية
// لكل تحدي:
//   h: ثلاث تلميحات متدرجة [الفكرة، الأداة، الهيكل]
//      - `...` داخل النص يظهر ككود
//      - التلميح الثالث كود فيه فراغات ___ يكملها المتعلم
//   sol: الحل النموذجي (منسّق ومعلّق)
//   ex:  شرح الحل خطوة بخطوة
//   o:   الكفاءة (اختياري)
// ══════════════════════════════════════════════════════════════
const HINTS = {
1:{h:["كل قيمة في JavaScript لها نوع، واللغة تعطيك هذا النوع كنص جاهز.",
 "المعامل `typeof` يعيد نصاً مثل `'number'` أو `'string'` أو `'boolean'`.",
 "function getType(value) {\n  return ___ value;\n}"],
 sol:"function getType(value) {\n  // typeof يعيد اسم النوع كنص\n  return typeof value;\n}",
 ex:["`typeof` معامل وليس دالة، لذلك لا نحتاج أقواساً.","يعيد دائماً نصاً، فلا حاجة لأي تحويل."]},

2:{h:["عندك ثلاث حالات فقط: أكبر من صفر، أصغر من صفر، أو يساويه.",
 "استخدم `if` ثم `else if` ثم `else`، وأعد النص المناسب بـ `return` في كل فرع.",
 "function classify(n) {\n  if (n ___ 0) return 'موجب';\n  if (n ___ 0) return 'سالب';\n  return ___;\n}"],
 sol:"function classify(n) {\n  if (n > 0) return 'موجب';\n  if (n < 0) return 'سالب';\n  return 'صفر'; // الحالة الوحيدة المتبقية\n}",
 ex:["نفحص الموجب أولاً ثم السالب.","إذا لم يتحقق أي شرط فالرقم صفر حتماً، فلا نحتاج شرطاً ثالثاً.","`return` تنهي الدالة فوراً، لذلك لا نحتاج `else`."]},

3:{h:["تحتاج مكاناً تجمع فيه الأرقام، ثم تمر من 1 حتى n.",
 "ابدأ بمصفوفة فارغة `[]`، واستخدم حلقة `for`، وأضف كل رقم بـ `push`.",
 "function countUp(n) {\n  const result = [];\n  for (let i = ___; i <= ___; i++) {\n    result.___(i);\n  }\n  return result;\n}"],
 sol:"function countUp(n) {\n  const result = [];\n  for (let i = 1; i <= n; i++) {\n    result.push(i);\n  }\n  return result;\n}",
 ex:["نبدأ العداد من 1 لا من 0.","الشرط `i <= n` يضمن دخول n نفسه.","إذا كان n يساوي 0 لا تدخل الحلقة وتعود مصفوفة فارغة."],o:"O(n)"},

4:{h:["الرسالة نص ثابت يُضاف إليه الاسم.",
 "اجمع النصوص بـ `+`، أو استخدم قالب النص بعلامة الـ backtick.",
 "function greet(name) {\n  return 'مرحباً ' + ___ + '!';\n}"],
 sol:"function greet(name) {\n  return 'مرحباً ' + name + '!';\n}",
 ex:["علامة `+` بين نصين تدمجهما.","المهم أن تحتوي الرسالة على الاسم المُرسل للدالة."]},

5:{h:["الدالة تستقبل رقمين وتعيد ناتج جمعهما مباشرة.",
 "كل ما تحتاجه `return` ومعامل الجمع `+`.",
 "function sum(a, b) {\n  return ___;\n}"],
 sol:"function sum(a, b) {\n  return a + b;\n}",
 ex:["`return` ترجع الناتج لمن استدعى الدالة.","بدون `return` تعيد الدالة `undefined`."]},

6:{h:["لا توجد دالة عكس للنصوص، لكن توجد للمصفوفات. حوّل النص لمصفوفة أولاً.",
 "ثلاث خطوات: `split('')` ثم `reverse()` ثم `join('')`.",
 "function reverseStr(str) {\n  return str.___('').___().___('');\n}"],
 sol:"function reverseStr(str) {\n  return str\n    .split('')   // 'abc' → ['a','b','c']\n    .reverse()   // → ['c','b','a']\n    .join('');   // → 'cba'\n}",
 ex:["`split('')` يفصل النص حرفاً حرفاً.","`reverse()` يعكس ترتيب المصفوفة.","`join('')` يجمع الحروف بدون فاصل."],o:"O(n)"},

7:{h:["الرقم الزوجي يقبل القسمة على 2 بدون باقٍ.",
 "معامل الباقي `%` يعطيك باقي القسمة، وقارنه بـ `===`.",
 "function isEven(n) {\n  return n ___ 2 === ___;\n}"],
 sol:"function isEven(n) {\n  return n % 2 === 0;\n}",
 ex:["`n % 2` يساوي 0 للزوجي و1 للفردي.","المقارنة نفسها تعطي `true` أو `false`، فلا نحتاج `if`."]},

8:{h:["ابدأ بمجموع يساوي صفراً، وأضف إليه كل عنصر.",
 "يمكنك استخدام حلقة `for...of`، أو الدالة `reduce`.",
 "function sumArray(arr) {\n  let total = ___;\n  for (const n of arr) total ___ n;\n  return total;\n}"],
 sol:"function sumArray(arr) {\n  return arr.reduce((total, n) => total + n, 0);\n}",
 ex:["`reduce` تمر على العناصر وتحمل قيمة متراكمة.","القيمة الابتدائية 0 تجعل المصفوفة الفارغة تعيد 0."],o:"O(n)"},

9:{h:["احتفظ بأكبر قيمة رأيتها حتى الآن، وقارن بها كل عنصر.",
 "الأسهل: `Math.max` مع معامل النشر `...` لتمرير عناصر المصفوفة.",
 "function maxNum(arr) {\n  return Math.max(___arr);\n}"],
 sol:"function maxNum(arr) {\n  return Math.max(...arr);\n}",
 ex:["`Math.max` تستقبل أرقاماً منفصلة لا مصفوفة.","`...arr` تفك المصفوفة إلى أرقام منفصلة."],o:"O(n)"},

10:{h:["النص الباليندروم يساوي معكوسه.",
 "اعكس النص (كما في تحدي عكس النص) وقارنه بالأصل بـ `===`.",
 "function isPalindrome(str) {\n  const reversed = str.split('').___().join('');\n  return str ___ reversed;\n}"],
 sol:"function isPalindrome(str) {\n  const reversed = str.split('').reverse().join('');\n  return str === reversed;\n}",
 ex:["نعكس النص ثم نقارنه بالأصل.","المقارنة تعيد `true` أو `false` مباشرة."],o:"O(n)"},

11:{h:["امشِ على المصفوفة بقفزات حجمها size، وخذ قطعة في كل قفزة.",
 "زد العداد بـ `i += size`، و`slice(i, i + size)` يعطيك القطعة.",
 "function chunk(arr, size) {\n  const result = [];\n  for (let i = 0; i < arr.length; i ___ size) {\n    result.push(arr.slice(i, ___));\n  }\n  return result;\n}"],
 sol:"function chunk(arr, size) {\n  const result = [];\n  for (let i = 0; i < arr.length; i += size) {\n    result.push(arr.slice(i, i + size));\n  }\n  return result;\n}",
 ex:["العداد يقفز size خطوة كل مرة.","`slice` لا يتجاوز نهاية المصفوفة، فالقطعة الأخيرة تكون أقصر تلقائياً."],o:"O(n)"},

12:{h:["تريد الاحتفاظ بالعناصر \"الصادقة\" فقط وحذف الباقي.",
 "`filter` تحتفظ بكل عنصر تعيد له الدالة قيمة صادقة، والدالة `Boolean` تفعل ذلك تماماً.",
 "function removeFalsy(arr) {\n  return arr.filter(___);\n}"],
 sol:"function removeFalsy(arr) {\n  return arr.filter(Boolean);\n}",
 ex:["`Boolean(0)` و`Boolean('')` و`Boolean(null)` كلها `false`.","تمرير `Boolean` مباشرة يساوي `x => Boolean(x)`."],o:"O(n)"},

13:{h:["لو عرفت مجموع الأرقام من 1 إلى n كاملة، فالفرق بينه وبين مجموع المصفوفة هو المفقود.",
 "n هنا = طول المصفوفة + 1، والمجموع الكامل = `n * (n + 1) / 2`.",
 "function findMissing(arr) {\n  const n = arr.length + ___;\n  const expected = n * (n + 1) / 2;\n  const actual = arr.reduce((a, b) => a + b, 0);\n  return ___ - ___;\n}"],
 sol:"function findMissing(arr) {\n  const n = arr.length + 1;              // رقم واحد مفقود\n  const expected = n * (n + 1) / 2;       // مجموع 1..n\n  const actual = arr.reduce((a, b) => a + b, 0);\n  return expected - actual;\n}",
 ex:["معادلة غاوس تعطي مجموع 1..n بدون حلقة.","الفرق بين المجموع المتوقع والفعلي هو الرقم الناقص."],o:"O(n)"},

14:{h:["`sort` تعدّل المصفوفة الأصلية، فاعمل نسخة أولاً.",
 "`sort` بدون دالة مقارنة ترتب كنصوص (10 قبل 9)! مرّر `(a, b) => a - b`.",
 "function sortArr(arr) {\n  return [...___].sort((a, b) => ___);\n}"],
 sol:"function sortArr(arr) {\n  return [...arr].sort((a, b) => a - b);\n}",
 ex:["`[...arr]` نسخة جديدة فلا تتغير الأصلية.","`a - b` سالبة تعني أن a قبل b، فيصبح الترتيب تصاعدياً."],o:"O(n log n)"},

15:{h:["احتفظ بعناصر المصفوفة الأولى الموجودة أيضاً في الثانية.",
 "`filter` على الأولى، و`includes` للتحقق من وجود العنصر في الثانية.",
 "function intersect(arr1, arr2) {\n  return arr1.filter(x => arr2.___(x));\n}"],
 sol:"function intersect(arr1, arr2) {\n  const set2 = new Set(arr2);           // بحث سريع O(1)\n  return arr1.filter(x => set2.has(x));\n}",
 ex:["نحوّل الثانية إلى `Set` لأن `has` أسرع من `includes`.","نحتفظ بعناصر الأولى بترتيبها."],o:"O(n + m)"},

16:{h:["ادمج المصفوفتين، ثم احذف التكرار.",
 "`Set` لا يقبل التكرار. ادمج بـ `...` ثم حوّل الناتج إلى `Set` وأرجعه مصفوفة.",
 "function mergeArrays(arr1, arr2) {\n  return [...new ___([...arr1, ...arr2])];\n}"],
 sol:"function mergeArrays(arr1, arr2) {\n  return [...new Set([...arr1, ...arr2])];\n}",
 ex:["`[...arr1, ...arr2]` يدمج المصفوفتين.","`new Set` يحذف المكرر ويحافظ على ترتيب أول ظهور.","`[...set]` يعيده مصفوفة."],o:"O(n + m)"},

17:{h:["المصفوفات داخل بعضها بعمق غير معروف. هناك دالة جاهزة تسطّح لأي عمق.",
 "`flat(depth)` تسطّح بعمق محدد، و`Infinity` تعني كل المستويات.",
 "function flattenArr(arr) {\n  return arr.flat(___);\n}"],
 sol:"function flattenArr(arr) {\n  return arr.flat(Infinity);\n}",
 ex:["`flat()` بدون رقم تسطّح مستوى واحداً فقط.","`Infinity` تكمل حتى لا يبقى أي تداخل."],o:"O(n)"},

18:{h:["آخر قوس فُتح يجب أن يكون أول قوس يُغلق. هذا مبدأ الـ Stack.",
 "عند القوس الفاتح `push`، وعند المغلق `pop` وتأكد أنه يطابقه. في النهاية يجب أن يكون الـ Stack فارغاً.",
 "function isValidBrackets(str) {\n  const pairs = { ')': '(', ']': '[', '}': '{' };\n  const stack = [];\n  for (const ch of str) {\n    if ('([{'.includes(ch)) stack.___(ch);\n    else if (pairs[ch] && stack.___() !== pairs[ch]) return false;\n  }\n  return stack.length === ___;\n}"],
 sol:"function isValidBrackets(str) {\n  const pairs = { ')': '(', ']': '[', '}': '{' };\n  const stack = [];\n  for (const ch of str) {\n    if ('([{'.includes(ch)) {\n      stack.push(ch);                       // قوس فاتح\n    } else if (pairs[ch]) {\n      if (stack.pop() !== pairs[ch]) return false; // لا يطابق\n    }\n  }\n  return stack.length === 0;                // لا أقواس مفتوحة متبقية\n}",
 ex:["نحفظ الأقواس الفاتحة في Stack.","كل قوس مغلق يجب أن يطابق آخر قوس فاتح.","إذا بقي شيء في الـ Stack فهناك قوس لم يُغلق."],o:"O(n)"},

19:{h:["كل رقم = مجموع الرقمين قبله، والبداية 0 و1.",
 "احتفظ بآخر رقمين فقط في متغيرين، وحدّثهما n مرة.",
 "function fibonacci(n) {\n  let a = 0, b = 1;\n  for (let i = 0; i < n; i++) {\n    [a, b] = [b, ___];\n  }\n  return ___;\n}"],
 sol:"function fibonacci(n) {\n  let a = 0, b = 1;\n  for (let i = 0; i < n; i++) {\n    [a, b] = [b, a + b]; // تقدّم خطوة\n  }\n  return a;\n}",
 ex:["`a` هو الرقم الحالي و`b` الذي يليه.","التبديل المتزامن `[a, b] = [b, a + b]` يتقدم خطوة.","هذا أسرع بكثير من الحل التعاودي المباشر."],o:"O(n)"},

20:{h:["قسّم النص إلى كلمات، وكبّر أول حرف من كل كلمة، ثم اجمعها.",
 "`split(' ')` ثم `map` على الكلمات: `w[0].toUpperCase() + w.slice(1)`، ثم `join(' ')`.",
 "function titleCase(str) {\n  return str\n    .split(' ')\n    .map(w => w[0].___() + w.slice(___))\n    .join(' ');\n}"],
 sol:"function titleCase(str) {\n  return str\n    .split(' ')\n    .map(w => w[0].toUpperCase() + w.slice(1))\n    .join(' ');\n}",
 ex:["`w[0]` أول حرف و`w.slice(1)` الباقي.","`map` تعيد مصفوفة جديدة بالكلمات المعدلة."],o:"O(n)"},

21:{h:["المسافات الزائدة في البداية والنهاية وبين الكلمات تفسد العد البسيط.",
 "`trim()` يزيل الأطراف، و`split(/\\s+/)` يقسم على مسافة أو أكثر. انتبه للنص الفارغ.",
 "function wordCount(str) {\n  const clean = str.___();\n  if (clean === '') return ___;\n  return clean.split(/\\s+/).length;\n}"],
 sol:"function wordCount(str) {\n  const clean = str.trim();\n  if (clean === '') return 0;           // نص فارغ أو مسافات فقط\n  return clean.split(/\\s+/).length;     // فاصل = مسافة أو أكثر\n}",
 ex:["`trim` يحذف المسافات من الطرفين.","`/\\s+/` يعامل المسافات المتتالية كفاصل واحد.","النص الفارغ حالة خاصة تعيد 0."],o:"O(n)"},

22:{h:["العدد الأولي لا يقبل القسمة إلا على 1 ونفسه، و1 ليس أولياً.",
 "يكفي أن تجرب القواسم حتى الجذر التربيعي: الشرط `i * i <= n`.",
 "function isPrime(n) {\n  if (n < ___) return false;\n  for (let i = 2; i * i <= n; i++) {\n    if (n % i === 0) return ___;\n  }\n  return true;\n}"],
 sol:"function isPrime(n) {\n  if (n < 2) return false;\n  for (let i = 2; i * i <= n; i++) {\n    if (n % i === 0) return false; // وجدنا قاسماً\n  }\n  return true;\n}",
 ex:["الأرقام الأصغر من 2 ليست أولية.","لو كان لـ n قاسم أكبر من جذره فله قاسم مقابل أصغر منه، فنتوقف عند الجذر."],o:"O(√n)"},

23:{h:["لكل عنصر احسب مفتاحه بالدالة fn، وضعه في القائمة الخاصة بذلك المفتاح.",
 "استخدم كائناً فارغاً `{}`، وأنشئ المصفوفة عند أول ظهور للمفتاح.",
 "function groupBy(arr, fn) {\n  const groups = {};\n  for (const item of arr) {\n    const key = ___(item);\n    if (!groups[key]) groups[key] = ___;\n    groups[key].push(item);\n  }\n  return groups;\n}"],
 sol:"function groupBy(arr, fn) {\n  const groups = {};\n  for (const item of arr) {\n    const key = fn(item);\n    (groups[key] ??= []).push(item); // أنشئ القائمة إن لم توجد\n  }\n  return groups;\n}",
 ex:["المفتاح يأتي من نتيجة `fn`.","`??=` تنشئ المصفوفة فقط إن كانت غير موجودة."],o:"O(n)"},

24:{h:["امشِ على النص وعدّ كم مرة تكرر الحرف نفسه متتالياً.",
 "عندما يتغير الحرف، اكتب الحرف السابق وعدده ثم ابدأ عداً جديداً.",
 "function rleEncode(str) {\n  let out = '';\n  let count = 1;\n  for (let i = 0; i < str.length; i++) {\n    if (str[i] === str[i + 1]) count++;\n    else {\n      out += str[i] + ___;\n      count = ___;\n    }\n  }\n  return out;\n}"],
 sol:"function rleEncode(str) {\n  let out = '';\n  let count = 1;\n  for (let i = 0; i < str.length; i++) {\n    if (str[i] === str[i + 1]) {\n      count++;                 // نفس الحرف مستمر\n    } else {\n      out += str[i] + count;   // انتهت المجموعة\n      count = 1;\n    }\n  }\n  return out;\n}",
 ex:["نقارن كل حرف بالذي يليه.","عند الاختلاف نكتب الحرف وعدده ونعيد العداد إلى 1.","في آخر حرف يكون `str[i + 1]` غير موجود فتُكتب المجموعة الأخيرة تلقائياً."],o:"O(n)"},

25:{h:["الدوران لليمين بمقدار k يعني أن آخر k عناصر تنتقل إلى البداية.",
 "`slice(-k)` يعطيك آخر k عناصر، و`slice(0, -k)` الباقي. وk قد تكون أكبر من الطول، فاستخدم `%`.",
 "function rotateArray(arr, k) {\n  k = k % arr.length;\n  if (k === 0) return [...arr];\n  return [...arr.slice(___), ...arr.slice(0, ___)];\n}"],
 sol:"function rotateArray(arr, k) {\n  k = k % arr.length;              // دوران بطول المصفوفة لا يغيّر شيئاً\n  if (k === 0) return [...arr];\n  return [...arr.slice(-k), ...arr.slice(0, -k)];\n}",
 ex:["`k % length` يتعامل مع k الكبيرة.","آخر k عناصر أولاً، ثم البقية.","حالة k = 0 منفصلة لأن `slice(-0)` يعيد المصفوفة كاملة."],o:"O(n)"},

26:{h:["عمق المصفوفة = 1 + أعمق مصفوفة بداخلها.",
 "استخدم التعاود (Recursion): احسب عمق كل عنصر هو مصفوفة، وخذ الأكبر.",
 "function maxDepth(arr) {\n  let deepest = 0;\n  for (const item of arr) {\n    if (Array.isArray(item)) deepest = Math.max(deepest, ___(item));\n  }\n  return 1 + ___;\n}"],
 sol:"function maxDepth(arr) {\n  let deepest = 0;\n  for (const item of arr) {\n    if (Array.isArray(item)) {\n      deepest = Math.max(deepest, maxDepth(item)); // عمق الفرع\n    }\n  }\n  return 1 + deepest; // هذا المستوى + أعمق فرع\n}",
 ex:["المصفوفة بدون مصفوفات داخلية عمقها 1.","كل مستوى يضيف 1 لأعمق فرع تحته."],o:"O(n)"},

27:{h:["كل استدعاء جديد يلغي المؤقت السابق ويبدأ مؤقتاً جديداً.",
 "احفظ المؤقت في متغير خارج الدالة المُعادة (Closure)، واستخدم `clearTimeout` ثم `setTimeout`.",
 "function debounce(fn, delay) {\n  let timer;\n  return function (...args) {\n    ___(timer);\n    timer = setTimeout(() => fn(...args), ___);\n  };\n}"],
 sol:"function debounce(fn, delay) {\n  let timer; // يبقى محفوظاً بين الاستدعاءات (closure)\n  return function (...args) {\n    clearTimeout(timer);                       // ألغِ الانتظار السابق\n    timer = setTimeout(() => fn.apply(this, args), delay);\n  };\n}",
 ex:["`timer` يعيش داخل الـ closure فيتذكره كل استدعاء.","كل استدعاء يلغي السابق، فلا تُنفَّذ `fn` إلا بعد توقف الاستدعاءات مدة delay.","`apply(this, args)` يمرر السياق والمعاملات كما هي."]},

28:{h:["القيم البسيطة تُنسخ كما هي، أما الكائنات والمصفوفات فتحتاج نسخ كل ما بداخلها.",
 "دالة تعاودية: إن كانت القيمة كائناً أو مصفوفة أنشئ وعاءً جديداً وانسخ كل مفتاح بنفس الدالة.",
 "function deepClone(value) {\n  if (value === null || typeof value !== 'object') return ___;\n  const copy = Array.isArray(value) ? [] : {};\n  for (const key in value) copy[key] = ___(value[key]);\n  return copy;\n}"],
 sol:"function deepClone(value) {\n  // القيم البسيطة لا تحتاج نسخاً\n  if (value === null || typeof value !== 'object') return value;\n  const copy = Array.isArray(value) ? [] : {};\n  for (const key in value) {\n    copy[key] = deepClone(value[key]); // انسخ الداخل أيضاً\n  }\n  return copy;\n}",
 ex:["`typeof null` يساوي `'object'`، لذلك نستثنيه صراحة.","نحافظ على النوع: مصفوفة تُنسخ إلى مصفوفة.","التعاود ينسخ كل المستويات."],o:"O(n)"},

29:{h:["خزّن نتيجة كل مجموعة معاملات، وإن تكررت أعد النتيجة المخزنة.",
 "استخدم `Map` داخل closure، والمفتاح `JSON.stringify(args)`.",
 "function memoize(fn) {\n  const cache = new Map();\n  return function (...args) {\n    const key = JSON.stringify(args);\n    if (!cache.___(key)) cache.set(key, fn(...args));\n    return cache.___(key);\n  };\n}"],
 sol:"function memoize(fn) {\n  const cache = new Map();\n  return function (...args) {\n    const key = JSON.stringify(args);  // نفس المعاملات = نفس المفتاح\n    if (!cache.has(key)) {\n      cache.set(key, fn(...args));       // احسب مرة واحدة فقط\n    }\n    return cache.get(key);\n  };\n}",
 ex:["الـ cache يبقى حياً داخل الـ closure.","نحسب فقط عند أول ظهور للمفتاح."]},

30:{h:["في كل دورة، يطفو أكبر عنصر متبقٍّ إلى آخر المصفوفة مثل الفقاعة.",
 "حلقتان: الخارجية تكرر الدورات، والداخلية تقارن كل عنصرين متجاورين وتبدلهما إن كان الأول أكبر.",
 "function bubbleSort(arr) {\n  const a = [...arr];\n  for (let i = 0; i < a.length; i++) {\n    for (let j = 0; j < a.length - 1 - i; j++) {\n      if (a[j] ___ a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], ___];\n    }\n  }\n  return a;\n}"],
 sol:"function bubbleSort(arr) {\n  const a = [...arr];\n  for (let i = 0; i < a.length; i++) {\n    // آخر i عناصر مرتبة بالفعل\n    for (let j = 0; j < a.length - 1 - i; j++) {\n      if (a[j] > a[j + 1]) {\n        [a[j], a[j + 1]] = [a[j + 1], a[j]]; // تبديل\n      }\n    }\n  }\n  return a;\n}",
 ex:["بعد الدورة رقم i يكون آخر i عناصر في مكانها.","التبديل بالتفكيك `[x, y] = [y, x]` لا يحتاج متغيراً مؤقتاً."],o:"O(n²)"},

31:{h:["لكل رقم، الرقم الذي يكمله إلى الهدف هو `target - num`. هل رأيته من قبل؟",
 "احفظ كل رقم وموضعه في `Map`، وابحث عن المكمّل قبل أن تحفظ الرقم الحالي.",
 "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(___)) return [seen.get(need), i];\n    seen.set(nums[i], ___);\n  }\n  return [];\n}"],
 sol:"function twoSum(nums, target) {\n  const seen = new Map(); // الرقم → موضعه\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}",
 ex:["الحل بحلقتين يأخذ O(n²).","الـ Map يجعل البحث عن المكمّل فورياً.","نبحث قبل الإضافة حتى لا نستخدم العنصر نفسه مرتين."],o:"O(n)"},

32:{h:["كلمتان anagram إذا كان لهما الحروف نفسها بالعدد نفسه.",
 "رتّب حروف كل كلمة وقارن الناتجين.",
 "function isAnagram(a, b) {\n  const sortWord = w => w.split('').___().join('');\n  return sortWord(a) ___ sortWord(b);\n}"],
 sol:"function isAnagram(a, b) {\n  if (a.length !== b.length) return false; // فحص سريع\n  const sortWord = w => w.split('').sort().join('');\n  return sortWord(a) === sortWord(b);\n}",
 ex:["اختلاف الطول يعني الإجابة لا فوراً.","بعد ترتيب الحروف، الكلمات المتجانسة تصبح متطابقة."],o:"O(n log n)"},

33:{h:["ابدأ بالكلمة الأولى كبادئة مقترحة، ثم قصّرها حتى تناسب كل الكلمات.",
 "`startsWith` تتحقق من البادئة، و`slice(0, -1)` تحذف آخر حرف.",
 "function longestCommonPrefix(words) {\n  let prefix = words[0] || '';\n  for (const w of words) {\n    while (!w.___(prefix)) prefix = prefix.slice(0, ___);\n  }\n  return prefix;\n}"],
 sol:"function longestCommonPrefix(words) {\n  let prefix = words[0] || '';\n  for (const w of words) {\n    while (!w.startsWith(prefix)) {\n      prefix = prefix.slice(0, -1); // قصّر حرفاً\n    }\n  }\n  return prefix;\n}",
 ex:["البادئة لا يمكن أن تكون أطول من الكلمة الأولى.","نقصّرها مع كل كلمة لا تبدأ بها.","البادئة الفارغة تناسب أي كلمة، فالحلقة تتوقف دائماً."]},

34:{h:["عادةً نجمع قيم الحروف، لكن إذا جاء حرف أصغر قبل حرف أكبر (مثل IV) فإنه يُطرح.",
 "خزّن القيم في كائن، وقارن كل حرف بالذي يليه.",
 "function romanToInt(s) {\n  const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };\n  let total = 0;\n  for (let i = 0; i < s.length; i++) {\n    const cur = val[s[i]], next = val[s[i + 1]] || 0;\n    total += cur < next ? ___ : ___;\n  }\n  return total;\n}"],
 sol:"function romanToInt(s) {\n  const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };\n  let total = 0;\n  for (let i = 0; i < s.length; i++) {\n    const cur = val[s[i]];\n    const next = val[s[i + 1]] || 0;\n    total += cur < next ? -cur : cur; // IV: I تُطرح\n  }\n  return total;\n}",
 ex:["الحرف الأصغر قبل الأكبر يُطرح.","آخر حرف يُجمع دائماً لأن `next` = 0."],o:"O(n)"},

35:{h:["اختر عنصراً محورياً (pivot)، ضع الأصغر منه يساراً والأكبر يميناً، ثم كرر على كل جانب.",
 "المصفوفة التي فيها عنصر واحد أو أقل مرتبة بالفعل، وهذا شرط التوقف.",
 "function quickSort(arr) {\n  if (arr.length < 2) return ___;\n  const [pivot, ...rest] = arr;\n  const left = rest.filter(x => x < pivot);\n  const right = rest.filter(x => x >= pivot);\n  return [...quickSort(left), ___, ...quickSort(right)];\n}"],
 sol:"function quickSort(arr) {\n  if (arr.length < 2) return arr;          // شرط التوقف\n  const [pivot, ...rest] = arr;\n  const left  = rest.filter(x => x < pivot);\n  const right = rest.filter(x => x >= pivot);\n  return [...quickSort(left), pivot, ...quickSort(right)];\n}",
 ex:["نختار أول عنصر كمحور.","`>=` في اليمين تحافظ على العناصر المكررة.","الدمج: يسار مرتب + المحور + يمين مرتب."],o:"O(n log n) في المتوسط"},

36:{h:["لا تعِد جمع k عناصر من الصفر كل مرة. حرّك نافذة.",
 "احسب مجموع أول k عناصر، ثم في كل خطوة أضف العنصر الداخل واطرح الخارج.",
 "function maxSumSubarray(arr, k) {\n  let sum = 0;\n  for (let i = 0; i < k; i++) sum += arr[i];\n  let best = sum;\n  for (let i = k; i < arr.length; i++) {\n    sum += arr[i] - arr[___];\n    best = Math.max(best, ___);\n  }\n  return best;\n}"],
 sol:"function maxSumSubarray(arr, k) {\n  let sum = 0;\n  for (let i = 0; i < k; i++) sum += arr[i]; // أول نافذة\n  let best = sum;\n  for (let i = k; i < arr.length; i++) {\n    sum += arr[i] - arr[i - k];              // ادخل واحداً وأخرج واحداً\n    best = Math.max(best, sum);\n  }\n  return best;\n}",
 ex:["أول نافذة تُحسب مرة واحدة.","كل تحريك يكلف عمليتين فقط بدل k.","نتتبع أفضل مجموع رأيناه."],o:"O(n)"},

37:{h:["عند كل عنصر: هل أكمل المصفوفة الفرعية الحالية، أم أبدأ من جديد من هذا العنصر؟",
 "`current = Math.max(n, current + n)`، واحتفظ بأفضل قيمة في `best`.",
 "function maxSubarraySum(arr) {\n  let current = arr[0], best = arr[0];\n  for (let i = 1; i < arr.length; i++) {\n    current = Math.max(arr[i], current + ___);\n    best = Math.max(best, ___);\n  }\n  return best;\n}"],
 sol:"function maxSubarraySum(arr) {\n  let current = arr[0]; // أفضل مجموع ينتهي هنا\n  let best = arr[0];    // أفضل مجموع رأيناه\n  for (let i = 1; i < arr.length; i++) {\n    current = Math.max(arr[i], current + arr[i]);\n    best = Math.max(best, current);\n  }\n  return best;\n}",
 ex:["إذا صار المجموع السابق سالباً فالأفضل البدء من جديد.","نبدأ بأول عنصر لا بالصفر، حتى تعمل المصفوفات السالبة كلها."],o:"O(n)"},

38:{h:["أقل عدد قطع لمبلغ ما = 1 + أقل عدد قطع لـ (المبلغ − قيمة إحدى القطع).",
 "ابنِ مصفوفة `dp` من 0 إلى المبلغ، حيث `dp[0] = 0` والباقي `Infinity`.",
 "function coinChange(coins, amount) {\n  const dp = Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let i = 1; i <= amount; i++) {\n    for (const c of coins) {\n      if (c <= i) dp[i] = Math.min(dp[i], dp[i - c] + ___);\n    }\n  }\n  return dp[amount] === Infinity ? ___ : dp[amount];\n}"],
 sol:"function coinChange(coins, amount) {\n  // dp[i] = أقل عدد قطع لتكوين المبلغ i\n  const dp = Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let i = 1; i <= amount; i++) {\n    for (const c of coins) {\n      if (c <= i) dp[i] = Math.min(dp[i], dp[i - c] + 1);\n    }\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}",
 ex:["نحل المبالغ الصغيرة أولاً ونبني عليها.","`Infinity` تعني أن المبلغ مستحيل حتى الآن.","الطريقة الطماعة (أكبر قطعة أولاً) تفشل مع بعض العملات."],o:"O(amount × coins)"},

39:{h:["كل صف يبدأ وينتهي بـ 1، وكل رقم داخله = مجموع الرقمين فوقه.",
 "ابنِ الصفوف واحداً واحداً، واستخدم الصف السابق `prev` لحساب الحالي.",
 "function pascalTriangle(n) {\n  const rows = [];\n  for (let i = 0; i < n; i++) {\n    const row = [1];\n    const prev = rows[i - 1];\n    for (let j = 1; j < i; j++) row.push(prev[j - 1] + prev[___]);\n    if (i > 0) row.push(___);\n    rows.push(row);\n  }\n  return rows;\n}"],
 sol:"function pascalTriangle(n) {\n  const rows = [];\n  for (let i = 0; i < n; i++) {\n    const row = [1];\n    const prev = rows[i - 1];\n    for (let j = 1; j < i; j++) {\n      row.push(prev[j - 1] + prev[j]); // مجموع الرقمين فوقه\n    }\n    if (i > 0) row.push(1);\n    rows.push(row);\n  }\n  return rows;\n}",
 ex:["الصف الأول `[1]` فقط.","الأرقام الداخلية من الصف السابق.","نضيف 1 في النهاية لكل صف بعد الأول."],o:"O(n²)"},

40:{h:["تحتاج Promise لا يُحل إلا بعد مرور الوقت.",
 "داخل `new Promise(resolve => ...)` استدعِ `setTimeout` ومرّر له `resolve`.",
 "function delay(ms) {\n  return new Promise(resolve => setTimeout(___, ___));\n}"],
 sol:"function delay(ms) {\n  return new Promise(resolve => setTimeout(resolve, ms));\n}",
 ex:["`resolve` دالة تنهي الـ Promise بنجاح.","`setTimeout` يستدعيها بعد ms مللي ثانية."]},

41:{h:["الدالة async تنتظر التأخير، ثم تعيد كائن المستخدم.",
 "اكتب `async function`، وانتظر بـ `await` على Promise التأخير، ثم `return` الكائن.",
 "const wait = ms => new Promise(r => setTimeout(r, ms));\n\nasync function fetchUser(id) {\n  ___ wait(100);\n  return { id, name: 'User ' + ___ };\n}"],
 sol:"const wait = ms => new Promise(r => setTimeout(r, ms));\n\nasync function fetchUser(id) {\n  await wait(100);                    // محاكاة طلب شبكة\n  return { id, name: 'User ' + id };\n}",
 ex:["`await` توقف الدالة حتى ينتهي الانتظار، دون تجميد التطبيق.","ما تعيده الدالة async يُغلَّف تلقائياً في Promise."]},

42:{h:["سلسلة من ثلاث خطوات، كل خطوة تأخذ ناتج التي قبلها.",
 "ابدأ بـ `Promise.resolve(n)` ثم ثلاث `.then` متتالية.",
 "function processData(n) {\n  return Promise.resolve(n)\n    .then(v => v * ___)\n    .then(v => v + ___)\n    .then(v => String(v));\n}"],
 sol:"function processData(n) {\n  return Promise.resolve(n)\n    .then(v => v * 2)      // double\n    .then(v => v + 10)     // addTen\n    .then(v => String(v)); // toString\n}",
 ex:["`Promise.resolve` يبدأ السلسلة بقيمة جاهزة.","كل `then` تعيد Promise جديداً بالقيمة الجديدة."]},

43:{h:["الدالة يجب ألا ترمي خطأً أبداً، بل تعيده داخل كائن.",
 "استخدم `try/catch` مع `await`، وأعد `{data, error}` في الحالتين.",
 "async function safeFetch(fn) {\n  try {\n    const data = ___ fn();\n    return { data, error: null };\n  } ___ (e) {\n    return { data: null, error: e.message };\n  }\n}"],
 sol:"async function safeFetch(fn) {\n  try {\n    const data = await fn();\n    return { data, error: null };\n  } catch (e) {\n    return { data: null, error: e.message }; // لا نرمي الخطأ\n  }\n}",
 ex:["`await` داخل `try` يحول رفض الـ Promise إلى خطأ يلتقطه `catch`.","المستدعي يفحص `error` بدل استخدام try/catch."]},

44:{h:["جرّب الدالة. إن فشلت وبقيت محاولات، جرّب مرة أخرى.",
 "استدعِ `retry` نفسها بعدد محاولات أقل بواحد، وعند آخر محاولة ارمِ الخطأ.",
 "async function retry(fn, attempts) {\n  try {\n    return await fn();\n  } catch (e) {\n    if (attempts <= 1) ___ e;\n    return retry(fn, attempts ___ 1);\n  }\n}"],
 sol:"async function retry(fn, attempts) {\n  try {\n    return await fn();\n  } catch (e) {\n    if (attempts <= 1) throw e;        // نفدت المحاولات\n    return retry(fn, attempts - 1);    // حاول مجدداً\n  }\n}",
 ex:["`return await` ضرورية حتى يلتقط `catch` الفشل.","عند آخر محاولة نرمي الخطأ الأصلي للمستدعي."]},

45:{h:["المطلوب تنفيذ الدوال واحدة بعد الأخرى، لا معاً.",
 "استخدم `for...of` مع `await` داخل الحلقة. لا تستخدم `Promise.all` لأنها تشغلها معاً.",
 "async function runSequential(fns) {\n  const results = [];\n  for (const fn of fns) {\n    results.push(___ fn());\n  }\n  return results;\n}"],
 sol:"async function runSequential(fns) {\n  const results = [];\n  for (const fn of fns) {\n    results.push(await fn()); // انتظر قبل التالية\n  }\n  return results;\n}",
 ex:["`await` داخل `for...of` تجعل كل دالة تنتظر سابقتها.","`forEach` لا تنتظر الـ async، لذلك نستخدم `for...of`."]},

46:{h:["احتفظ بقائمة المشتركين، وعند وصول قيمة أرسلها لكل واحد منهم.",
 "الكائن فيه `subscribe` تضيف المراقب للقائمة، و`emit` تستدعي `next` لكل مراقب.",
 "function createObservable() {\n  const observers = [];\n  return {\n    subscribe(obs) { observers.___(obs); },\n    emit(value) { observers.forEach(o => o.___(value)); }\n  };\n}"],
 sol:"function createObservable() {\n  const observers = [];\n  return {\n    subscribe(observer) {\n      observers.push(observer);\n      return { unsubscribe: () => observers.splice(observers.indexOf(observer), 1) };\n    },\n    emit(value) {\n      observers.forEach(o => o.next && o.next(value));\n    }\n  };\n}",
 ex:["القائمة محفوظة في closure فلا يصل إليها أحد من الخارج.","`emit` توزع القيمة على كل المشتركين.","`unsubscribe` إضافة مفيدة لإلغاء الاشتراك."]},

47:{h:["الكلاس يحفظ الاسم والصوت عند الإنشاء، ثم يستخدمهما في الدالة.",
 "احفظ القيم في `this` داخل `constructor`، وأعد النص من `speak`.",
 "class Animal {\n  constructor(name, sound) {\n    this.name = ___;\n    this.sound = ___;\n  }\n  speak() {\n    return 'الـ ' + this.name + ' يقول ' + this.___ + '!';\n  }\n}"],
 sol:"class Animal {\n  constructor(name, sound) {\n    this.name = name;\n    this.sound = sound;\n  }\n  speak() {\n    return 'الـ ' + this.name + ' يقول ' + this.sound + '!';\n  }\n}",
 ex:["`constructor` يُنفَّذ مع `new`.","`this` يشير إلى الكائن الحالي."]},

48:{h:["احفظ العرض والارتفاع، وكل دالة تحسب شيئاً منهما.",
 "المساحة = العرض × الارتفاع، والمحيط = 2 × (العرض + الارتفاع)، والمربع عرضه = ارتفاعه.",
 "class Rectangle {\n  constructor(w, h) { this.w = w; this.h = h; }\n  area() { return this.w ___ this.h; }\n  perimeter() { return 2 * (___); }\n  isSquare() { return this.w ___ this.h; }\n}"],
 sol:"class Rectangle {\n  constructor(width, height) {\n    this.width = width;\n    this.height = height;\n  }\n  area()      { return this.width * this.height; }\n  perimeter() { return 2 * (this.width + this.height); }\n  isSquare()  { return this.width === this.height; }\n}",
 ex:["كل دالة تعتمد على الحقول المحفوظة في `this`."]},

49:{h:["الـ Stack مثل كومة صحون: تضيف وتأخذ من الأعلى فقط.",
 "مصفوفة داخلية مع `push` و`pop`، والأعلى هو آخر عنصر.",
 "class Stack {\n  constructor() { this.items = []; }\n  push(x) { this.items.push(x); }\n  pop() { return this.items.___(); }\n  peek() { return this.items[this.items.length - ___]; }\n  isEmpty() { return this.items.length === 0; }\n  size() { return this.items.___; }\n}"],
 sol:"class Stack {\n  #items = [];\n  push(item) { this.#items.push(item); }\n  pop()      { return this.#items.pop(); }\n  peek()     { return this.#items.at(-1); }   // الأعلى بدون حذف\n  isEmpty()  { return this.#items.length === 0; }\n  size()     { return this.#items.length; }\n}",
 ex:["المصفوفة الداخلية خاصة `#` فلا يعبث بها أحد.","`at(-1)` يعطي آخر عنصر.","كل العمليات O(1)."]},

50:{h:["الـ Queue مثل طابور: من يدخل أولاً يخرج أولاً.",
 "أضف إلى النهاية بـ `push`، وأخرج من البداية بـ `shift`.",
 "class Queue {\n  constructor() { this.items = []; }\n  enqueue(x) { this.items.___(x); }\n  dequeue() { return this.items.___(); }\n  front() { return this.items[___]; }\n  isEmpty() { return this.items.length === 0; }\n  size() { return this.items.length; }\n}"],
 sol:"class Queue {\n  #items = [];\n  enqueue(item) { this.#items.push(item); }\n  dequeue()     { return this.#items.shift(); } // من البداية\n  front()       { return this.#items[0]; }\n  isEmpty()     { return this.#items.length === 0; }\n  size()        { return this.#items.length; }\n}",
 ex:["الإضافة في النهاية والإخراج من البداية.","`shift` يكلف O(n)؛ في الطوابير الضخمة يُستخدم مؤشر بداية بدلاً منه."]},

51:{h:["Car هو Vehicle مع حقل إضافي، فلا تكرر ما في الأب.",
 "`class Car extends Vehicle`، واستدعِ `super(make, speed)` أولاً في الـ constructor، وأعد استخدام `describe()`.",
 "class Vehicle {\n  constructor(make, speed) { this.make = make; this.speed = speed; }\n  describe() { return this.make + ' - ' + this.speed + ' كمس'; }\n}\n\nclass Car ___ Vehicle {\n  constructor(make, speed, doors) {\n    ___(make, speed);\n    this.doors = doors;\n  }\n  fullInfo() { return this.___() + ' - ' + this.doors + ' أبواب'; }\n}"],
 sol:"class Vehicle {\n  constructor(make, speed) {\n    this.make = make;\n    this.speed = speed;\n  }\n  describe() {\n    return this.make + ' - ' + this.speed + ' كمس';\n  }\n}\n\nclass Car extends Vehicle {\n  constructor(make, speed, doors) {\n    super(make, speed);     // دع الأب يجهز حقوله\n    this.doors = doors;\n  }\n  fullInfo() {\n    return this.describe() + ' - ' + this.doors + ' أبواب';\n  }\n}",
 ex:["`extends` تجعل Car يرث كل دوال Vehicle.","`super()` يجب أن يأتي قبل استخدام `this`.","`fullInfo` تبني على `describe` بدل تكرارها."]},

52:{h:["الرصيد يجب ألا يُعدّل إلا عبر الدوال.",
 "عرّف الحقل الخاص `#balance = 0` داخل الكلاس، واستخدمه فقط من داخل الدوال.",
 "class BankAccount {\n  ___balance = 0;\n  deposit(amount) { this.#balance ___ amount; }\n  withdraw(amount) { if (amount <= this.#balance) this.#balance -= amount; }\n  getBalance() { return this.___; }\n}"],
 sol:"class BankAccount {\n  #balance = 0; // لا يمكن الوصول له من خارج الكلاس\n\n  deposit(amount) {\n    this.#balance += amount;\n  }\n  withdraw(amount) {\n    if (amount <= this.#balance) this.#balance -= amount; // لا سحب بدون رصيد\n  }\n  getBalance() {\n    return this.#balance;\n  }\n}",
 ex:["علامة `#` تجعل الحقل خاصاً فعلاً.","`acc.#balance` من الخارج خطأ نحوي.","السحب يرفض المبالغ الأكبر من الرصيد."]},

53:{h:["الـ Generator ينتج القيم واحدة تلو الأخرى عند الطلب.",
 "اكتب `function*`، وداخل حلقة `for` استخدم `yield` لكل رقم.",
 "function* range(start, end, step = 1) {\n  for (let i = start; i <= end; i += ___) {\n    ___ i;\n  }\n}"],
 sol:"function* range(start, end, step = 1) {\n  for (let i = start; i <= end; i += step) {\n    yield i; // أعطِ قيمة وتوقف حتى الطلب التالي\n  }\n}",
 ex:["النجمة `*` تجعلها Generator.","`yield` تعيد قيمة وتحفظ مكان التوقف.","`[...range(1, 5)]` يجمع كل القيم في مصفوفة."]},

54:{h:["لكي تكتب `.add(5).multiply(2)` يجب أن تعيد كل دالة الكائن نفسه.",
 "كل عملية تعدّل النتيجة ثم `return this`.",
 "class Calculator {\n  constructor(value = 0) { this.value = value; }\n  add(n) { this.value += n; return ___; }\n  subtract(n) { this.value -= n; return this; }\n  multiply(n) { this.value *= n; return this; }\n  divide(n) { this.value /= n; return this; }\n  getResult() { return this.___; }\n}"],
 sol:"class Calculator {\n  constructor(value = 0) {\n    this.value = value;\n  }\n  add(n)      { this.value += n; return this; }\n  subtract(n) { this.value -= n; return this; }\n  multiply(n) { this.value *= n; return this; }\n  divide(n)   { this.value /= n; return this; }\n  getResult() { return this.value; }\n}",
 ex:["`return this` هو سر السلسلة.","`getResult` وحدها تعيد رقماً وتنهي السلسلة."]},

56:{h:["قسّم الجملة إلى كلمات، اعكس ترتيبها، ثم اجمعها.",
 "مثل عكس النص، لكن الفاصل هنا مسافة `' '` لا نص فارغ.",
 "function reverseWords(str) {\n  return str.split(___).reverse().join(___);\n}"],
 sol:"function reverseWords(str) {\n  return str.split(' ').reverse().join(' ');\n}",
 ex:["`split(' ')` يعطي مصفوفة كلمات.","نعكس المصفوفة ونجمعها بمسافة."],o:"O(n)"},

57:{h:["إذا كان النص قصيراً بما يكفي أعده كما هو، وإلا اقطعه.",
 "`str.length` للطول، و`slice(0, n)` لأول n حرف، ثم أضف `'...'`.",
 "function truncate(str, n) {\n  if (str.length <= ___) return str;\n  return str.slice(0, n) + ___;\n}"],
 sol:"function truncate(str, n) {\n  if (str.length <= n) return str;\n  return str.slice(0, n) + '...';\n}",
 ex:["الشرط `<=` يترك النص الذي طوله n تماماً كما هو."]},

58:{h:["ابحث عن كل حرف متحرك في النص وعدّها.",
 "Regex `/[aeiou]/gi` يطابق كل الحروف المتحركة، و`match` يعيد `null` إن لم يجد شيئاً.",
 "function countVowels(str) {\n  const found = str.match(/[aeiou]/___);\n  return found ? found.length : ___;\n}"],
 sol:"function countVowels(str) {\n  const found = str.match(/[aeiou]/gi); // g: الكل، i: كبير وصغير\n  return found ? found.length : 0;\n}",
 ex:["بدون `g` يعيد `match` أول تطابق فقط.","`match` يعيد `null` عند عدم التطابق، فنحميه."],o:"O(n)"},

59:{h:["البريد: نص بلا مسافات، ثم @، ثم نطاق، ثم نقطة، ثم امتداد.",
 "`^` و`$` للبداية والنهاية، و`[^\\s@]+` حرف أو أكثر ليس مسافة ولا @، و`\\.` نقطة حرفية.",
 "function isEmail(str) {\n  return /^[^\\s@]+@[^\\s@]+___[^\\s@]+$/.test(str);\n}"],
 sol:"function isEmail(str) {\n  // اسم @ نطاق . امتداد — بدون مسافات\n  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(str);\n}",
 ex:["`test` يعيد `true` أو `false`.","`^...$` تجبر النص كاملاً على المطابقة.","`\\.` لأن النقطة وحدها تعني أي حرف."]},

60:{h:["كل فاصل (- أو _ أو مسافة) يُحذف، والحرف الذي بعده يصبح كبيراً.",
 "ابدأ بـ `toLowerCase()`، ثم `replace` بـ Regex يلتقط الحرف بعد الفاصل.",
 "function toCamelCase(str) {\n  return str\n    .toLowerCase()\n    .replace(/[-_\\s]+(.)?/g, (m, c) => c ? c.___() : '');\n}"],
 sol:"function toCamelCase(str) {\n  return str\n    .toLowerCase()\n    .replace(/[-_\\s]+(.)?/g, (match, ch) => ch ? ch.toUpperCase() : '');\n}",
 ex:["`(.)` يلتقط الحرف الذي بعد الفاصل.","دالة الاستبدال تحوّله لحرف كبير وتحذف الفاصل.","تحويل الكل لحروف صغيرة أولاً يضمن بداية صغيرة."]},

61:{h:["ابحث عن كل `{{key}}` واستبدله بقيمته من الكائن.",
 "`replace` مع Regex عام و دالة: المجموعة `(\\w+)` تعطيك اسم المفتاح.",
 "function render(tpl, data) {\n  return tpl.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (match, key) =>\n    key in data ? data[___] : ___\n  );\n}"],
 sol:"function render(tpl, data) {\n  return tpl.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (match, key) =>\n    key in data ? data[key] : match // المفتاح المفقود يبقى كما هو\n  );\n}",
 ex:["`\\{\\{` لأن الأقواس المعقوفة لها معنى في Regex.","`\\s*` تسمح بمسافات داخل الأقواس.","`key in data` يفرق بين المفتاح المفقود والقيمة الفارغة."]},

62:{h:["المطلوب فاصلة قبل كل مجموعة من 3 أرقام، بالعدّ من اليمين.",
 "حوّل الرقم لنص، ثم `replace` بـ Regex يطابق المواضع بين الأرقام: `/\\B(?=(\\d{3})+(?!\\d))/g`.",
 "function formatSDG(amount) {\n  const withCommas = String(amount).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ___);\n  return withCommas + ___;\n}"],
 sol:"function formatSDG(amount) {\n  // \\B: موضع داخل الرقم، (?=(\\d{3})+(?!\\d)): بعده مضاعفات 3 أرقام حتى النهاية\n  const withCommas = String(amount).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',');\n  return withCommas + ' ج.س';\n}",
 ex:["`\\B` يمنع وضع فاصلة في بداية الرقم.","`(?=...)` نظرة للأمام: تطابق الموضع دون أن تستهلك أرقاماً.","`(?!\\d)` تضمن أن العدّ ينتهي عند آخر الرقم."],o:"O(n)"},

63:{h:["احسب المجموع أولاً، ثم طبّق الخصم حسب نوعه، ثم احمِ النتيجة من السالب.",
 "`reduce` للمجموع، و`if` على `coupon.type`، و`Math.max(0, ...)` و`Math.round` في النهاية.",
 "function cartTotal(items, coupon) {\n  let total = items.reduce((sum, it) => sum + it.price * ___, 0);\n  if (coupon && coupon.type === 'percent') total = total * (1 - coupon.value / ___);\n  if (coupon && coupon.type === 'fixed') total = total - coupon.value;\n  return Math.round(Math.max(___, total));\n}"],
 sol:"function cartTotal(items, coupon) {\n  let total = items.reduce((sum, item) => sum + item.price * item.qty, 0);\n\n  if (coupon?.type === 'percent') total *= 1 - coupon.value / 100;\n  if (coupon?.type === 'fixed')   total -= coupon.value;\n\n  return Math.round(Math.max(0, total)); // لا إجمالي سالب\n}",
 ex:["`?.` تحمي من `coupon` الذي قيمته `null`.","الخصم الثابت قد يتجاوز الإجمالي، فنحصره عند 0.","نقرّب في النهاية فقط حتى لا تتراكم الكسور."],o:"O(n)"},

64:{h:["قسّم الثواني إلى ساعات ودقائق وثوانٍ، ثم أضف صفراً لكل رقم من خانة واحدة.",
 "`Math.floor(s / 3600)` للساعات، `Math.floor(s % 3600 / 60)` للدقائق، `s % 60` للثواني، و`padStart(2, '0')`.",
 "function formatDuration(seconds) {\n  const h = Math.floor(seconds / ___);\n  const m = Math.floor(seconds % 3600 / ___);\n  const s = seconds % 60;\n  return [h, m, s].map(x => String(x).padStart(___, '0')).join(':');\n}"],
 sol:"function formatDuration(seconds) {\n  const h = Math.floor(seconds / 3600);\n  const m = Math.floor((seconds % 3600) / 60);\n  const s = seconds % 60;\n  const pad = x => String(x).padStart(2, '0');\n  return `${pad(h)}:${pad(m)}:${pad(s)}`;\n}",
 ex:["`%` يعطي ما تبقى بعد الساعات الكاملة.","`padStart(2, '0')` يحوّل 5 إلى 05.","الساعات لا تُحصر عند 24، فـ 90000 ثانية = 25 ساعة."]},

65:{h:["نظّف الرقم من المسافات والشرطات أولاً، ثم تحقق من شكله مرة واحدة.",
 "`replace(/[\\s-]/g, '')` للتنظيف، ثم Regex فيه بدائل البادئة `(?:\\+249|00249|249|0)` ومجموعة تلتقط الـ 9 أرقام.",
 "function normalizePhone(str) {\n  const clean = str.replace(/[\\s-]/g, ___);\n  const m = clean.match(/^(?:\\+249|00249|249|0)([19]\\d{___})$/);\n  return m ? '+249' + m[1] : ___;\n}"],
 sol:"function normalizePhone(str) {\n  const clean = str.replace(/[\\s-]/g, '');            // احذف المسافات والشرطات\n  const m = clean.match(/^(?:\\+249|00249|249|0)([19]\\d{8})$/);\n  return m ? '+249' + m[1] : null;                    // صيغة دولية موحّدة\n}",
 ex:["`(?:...)` مجموعة للاختيار بين البادئات دون التقاطها.","`([19]\\d{8})` تلتقط 9 أرقام تبدأ بـ 9 أو 1.","`^` و`$` يرفضان أي رقم أطول أو أقصر."]},

66:{h:["احسب عدد الصفحات، ثم موضع بداية الصفحة المطلوبة، ثم قصّ البيانات.",
 "`Math.ceil(length / size)` لعدد الصفحات (ولا يقل عن 1)، و`slice((page - 1) * size, page * size)`.",
 "function paginate(items, page, size) {\n  const totalPages = Math.max(1, Math.ceil(items.length / ___));\n  const start = (page - ___) * size;\n  return {\n    data: items.slice(start, start + size),\n    page,\n    totalPages,\n    hasNext: page < ___,\n    hasPrev: page > 1\n  };\n}"],
 sol:"function paginate(items, page, size) {\n  const totalPages = Math.max(1, Math.ceil(items.length / size));\n  const start = (page - 1) * size;\n  return {\n    data: items.slice(start, start + size),\n    page,\n    totalPages,\n    hasNext: page < totalPages,\n    hasPrev: page > 1\n  };\n}",
 ex:["`Math.ceil` يجعل 7 عناصر بحجم 3 = 3 صفحات.","`Math.max(1, ...)` يعطي القائمة الفارغة صفحة واحدة.","`slice` لا يتجاوز النهاية، فالصفحة الأخيرة قد تكون أقصر."]},

67:{h:["رتّب أولاً، ثم امشِ على القائمة: إذا تساوت النقاط مع السابق خذ مركزه، وإلا فمركزك = موضعك + 1.",
 "انسخ بـ `[...players]`، ورتّب بـ `b.xp - a.xp || a.name.localeCompare(b.name)`، ثم `map` مع الوصول للعنصر السابق.",
 "function rankPlayers(players) {\n  const sorted = [...players].sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name));\n  const result = [];\n  sorted.forEach((p, i) => {\n    const prev = result[i - 1];\n    const rank = prev && prev.xp === p.xp ? prev.___ : i + ___;\n    result.push({ ...p, rank });\n  });\n  return ___;\n}"],
 sol:"function rankPlayers(players) {\n  const sorted = [...players].sort(\n    (a, b) => b.xp - a.xp || a.name.localeCompare(b.name) // نقاط ثم اسم\n  );\n  const result = [];\n  sorted.forEach((p, i) => {\n    const prev = result[i - 1];\n    const rank = prev && prev.xp === p.xp ? prev.rank : i + 1; // التعادل يرث المركز\n    result.push({ ...p, rank });\n  });\n  return result;\n}",
 ex:["`||` في دالة الترتيب: إذا تساوت النقاط (فرق 0) نقارن الأسماء.","المتعادل يأخذ مركز من قبله، والتالي يأخذ موضعه الحقيقي فيقفز المركز.","`[...players]` يحمي المصفوفة الأصلية من `sort`."],o:"O(n log n)"},

68:{h:["المفاتيح الجديدة في الثاني فقط، والمحذوفة في الأول فقط، والمتغيّرة في الاثنين بقيمة مختلفة.",
 "`Object.keys(b).filter(k => !(k in a))` للجديدة، وبالمثل للمحذوفة، ثم `sort()` لكل قائمة.",
 "function diffObjects(before, after) {\n  const added = Object.keys(after).filter(k => !(k in ___));\n  const removed = Object.keys(before).filter(k => !(k in ___));\n  const changed = Object.keys(after).filter(k => k in before && before[k] ___ after[k]);\n  return { added: added.sort(), removed: removed.sort(), changed: changed.sort() };\n}"],
 sol:"function diffObjects(before, after) {\n  const keysA = Object.keys(before);\n  const keysB = Object.keys(after);\n  return {\n    added:   keysB.filter(k => !(k in before)).sort(),\n    removed: keysA.filter(k => !(k in after)).sort(),\n    changed: keysB.filter(k => k in before && before[k] !== after[k]).sort()\n  };\n}",
 ex:["`in` تفحص وجود المفتاح حتى لو كانت قيمته `0` أو فارغة.","المتغيّر يجب أن يكون موجوداً في الاثنين أولاً.","الترتيب يجعل الناتج ثابتاً مهما كان ترتيب المفاتيح."]},

69:{h:["قسّم النمط والرابط على `/`. إذا اختلف عدد الأجزاء فلا تطابق.",
 "قارن جزءاً بجزء: الجزء الذي يبدأ بـ `:` يحفظ قيمة الرابط باسمه، وغيره يجب أن يساويه حرفياً.",
 "function matchRoute(pattern, path) {\n  const p = pattern.split('/'), u = path.split('/');\n  if (p.length !== u.___) return null;\n  const params = {};\n  for (let i = 0; i < p.length; i++) {\n    if (p[i].startsWith(___)) params[p[i].slice(1)] = u[i];\n    else if (p[i] !== u[i]) return ___;\n  }\n  return params;\n}"],
 sol:"function matchRoute(pattern, path) {\n  const parts = pattern.split('/');\n  const segs  = path.split('/');\n  if (parts.length !== segs.length) return null;\n\n  const params = {};\n  for (let i = 0; i < parts.length; i++) {\n    if (parts[i].startsWith(':')) {\n      params[parts[i].slice(1)] = segs[i];  // متغير: احفظ القيمة\n    } else if (parts[i] !== segs[i]) {\n      return null;                          // جزء ثابت لا يطابق\n    }\n  }\n  return params;\n}",
 ex:["اختلاف عدد الأجزاء يعني رابطاً أطول أو أقصر.","`slice(1)` تحذف `:` لنحصل على اسم المتغير.","النمط بلا متغيرات يعيد `{}` فارغاً عند التطابق."],o:"O(n)"},

70:{h:["احفظ الحالة وقائمة المشتركين داخل الدالة (closure)، وأعد كائناً يتحكم بهما.",
 "`dispatch` = `state = reducer(state, action)` ثم نادِ كل مشترك. `subscribe` تضيف الدالة وتعيد دالة تحذفها بـ `filter`.",
 "function createStore(reducer, initialState) {\n  let state = initialState;\n  let listeners = [];\n  return {\n    getState: () => ___,\n    dispatch(action) {\n      state = reducer(state, ___);\n      listeners.forEach(fn => fn());\n    },\n    subscribe(fn) {\n      listeners.push(fn);\n      return () => { listeners = listeners.filter(l => l !== ___); };\n    }\n  };\n}"],
 sol:"function createStore(reducer, initialState) {\n  let state = initialState;   // خاصة داخل الـ closure\n  let listeners = [];\n\n  return {\n    getState: () => state,\n    dispatch(action) {\n      state = reducer(state, action);     // الحالة الجديدة من الـ reducer\n      listeners.forEach(fn => fn());      // أبلغ الجميع\n    },\n    subscribe(fn) {\n      listeners.push(fn);\n      return () => {                      // دالة إلغاء الاشتراك\n        listeners = listeners.filter(l => l !== fn);\n      };\n    }\n  };\n}",
 ex:["لا أحد يعدّل `state` من الخارج إلا عبر `dispatch`.","`reducer` دالة نقية: تأخذ الحالة والـ action وتعيد حالة جديدة.","`subscribe` تعيد دالة؛ نمط شائع في React وRedux."]},

71:{h:["خذ الساعة من كل وقت (أول رقمين)، وعدّ كم مرة ظهرت كل ساعة.",
 "`t.slice(0, 2)` للساعة، وكائن للعدّ، ثم اختر الأكبر. للتعادل، رتّب الساعات تصاعدياً قبل المقارنة.",
 "function busiestHour(times) {\n  const count = {};\n  for (const t of times) {\n    const h = t.slice(0, ___);\n    count[h] = (count[h] || 0) + 1;\n  }\n  let best = null;\n  for (const h of Object.keys(count).sort()) {\n    if (best === null || count[h] ___ count[best]) best = h;\n  }\n  return best;\n}"],
 sol:"function busiestHour(times) {\n  const count = {};\n  for (const t of times) {\n    const hour = t.slice(0, 2);\n    count[hour] = (count[hour] || 0) + 1;\n  }\n  let best = null;\n  // نمر على الساعات تصاعدياً، و> (لا >=) تُبقي الأبكر عند التعادل\n  for (const hour of Object.keys(count).sort()) {\n    if (best === null || count[hour] > count[best]) best = hour;\n  }\n  return best;\n}",
 ex:["`'08:15'.slice(0, 2)` يعطي `'08'`.","الساعات بصيغة رقمين تُرتّب نصياً بشكل صحيح.","المقارنة `>` الصارمة تحتفظ بالساعة الأبكر عند التساوي."],o:"O(n)"},

72:{h:["امشِ على النص حرفاً حرفاً، وتذكّر هل أنت داخل علامتي تنصيص أم لا.",
 "داخل التنصيص: الفاصلة جزء من الحقل، و`\"\"` تعني `\"` واحدة. خارجه: الفاصلة تنهي الحقل، والسطر الجديد ينهي الصف.",
 "function parseCSV(text) {\n  const rows = [[]];\n  let field = '', inQuotes = false;\n  for (let i = 0; i < text.length; i++) {\n    const ch = text[i];\n    if (inQuotes) {\n      if (ch === '\"' && text[i + 1] === '\"') { field += '\"'; i++; }\n      else if (ch === '\"') inQuotes = ___;\n      else field += ch;\n    } else if (ch === '\"') inQuotes = true;\n    else if (ch === ',') { rows.at(-1).push(field); field = ''; }\n    else if (ch === '\\n') { rows.at(-1).push(field); field = ''; rows.push(___); }\n    else field += ch;\n  }\n  rows.at(-1).push(field);\n  const [head, ...body] = rows.filter(r => r.join('') !== '');\n  return body.map(r => Object.fromEntries(head.map((h, i) => [h, r[___]])));\n}"],
 sol:"function parseCSV(text) {\n  const rows = [[]];\n  let field = '';\n  let inQuotes = false;\n\n  for (let i = 0; i < text.length; i++) {\n    const ch = text[i];\n    if (inQuotes) {\n      if (ch === '\"' && text[i + 1] === '\"') { field += '\"'; i++; } // \"\" → \"\n      else if (ch === '\"') inQuotes = false;                         // نهاية التنصيص\n      else field += ch;\n    } else if (ch === '\"') {\n      inQuotes = true;\n    } else if (ch === ',') {\n      rows.at(-1).push(field); field = '';                           // نهاية حقل\n    } else if (ch === '\\n') {\n      rows.at(-1).push(field); field = ''; rows.push([]);            // نهاية صف\n    } else {\n      field += ch;\n    }\n  }\n  rows.at(-1).push(field);\n\n  const [headers, ...body] = rows.filter(r => r.join('') !== ''); // تجاهل الأسطر الفارغة\n  if (!headers) return [];\n  return body.map(r => Object.fromEntries(headers.map((h, i) => [h, r[i]])));\n}",
 ex:["المتغير `inQuotes` هو حالة القارئ: يغيّر معنى الفاصلة والسطر الجديد.","`\"\"` داخل التنصيص تُقرأ كعلامة واحدة، ونقفز حرفاً بـ `i++`.","`Object.fromEntries` تبني الكائن من أزواج [عنوان، قيمة]."],o:"O(n)"}
};

// ══════════════════════════════════════════════════════════════
// عرض التلميحات المتدرجة والحل النموذجي
// ══════════════════════════════════════════════════════════════
const CNHints = (function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KW = /^(?:const|let|var|function|return|if|else|for|of|in|while|new|class|extends|super|this|async|await|try|catch|throw|yield|typeof|true|false|null|undefined|Infinity)$/;

  // تلوين بسيط لـ JavaScript (بدون مكتبات)
  function highlight(code) {
    const re = /(\/\/[^\n]*)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|(\/(?![*/])(?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\\n])+\/[gimsuy]*)|(\b\d+(?:\.\d+)?\b)|(___)|([A-Za-z_$#][\w$]*)(?=\s*\()|([A-Za-z_$#][\w$]*)/g;
    let out = '', last = 0, m, prev = '';
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      const [t, com, str, rx, num, blank, call, word] = m;
      if (com) out += '<span class="hl-c">' + esc(t) + '</span>';
      else if (str) out += '<span class="hl-s">' + esc(t) + '</span>';
      else if (rx && /[=(,:?!&|]\s*$|^\s*$|return\s*$/.test(code.slice(0, m.index))) out += '<span class="hl-r">' + esc(t) + '</span>';
      else if (rx) { out += esc(t[0]); re.lastIndex = m.index + 1; }
      else if (num) out += '<span class="hl-n">' + t + '</span>';
      else if (blank) out += '<span class="hl-blank">___</span>';
      else if (call) out += KW.test(t) ? '<span class="hl-k">' + t + '</span>' : '<span class="hl-f">' + esc(t) + '</span>';
      else out += KW.test(word) ? '<span class="hl-k">' + word + '</span>' : esc(word);
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  // نص التلميح: `كود` يظهر ككود مضمّن
  const inline = t => esc(t).replace(/`([^`]+)`/g, (m, c) => '<code class="hl-in" dir="ltr">' + c + '</code>');
  const codeBlock = (code, copy) =>
    '<div class="hl-wrap"><pre class="hl-pre" dir="ltr">' + highlight(code) + '</pre>' +
    (copy ? '<button class="hl-copy" onclick="CNHints.copy(this)" aria-label="نسخ الكود"><i class="fa-regular fa-copy"></i></button>' : '') + '</div>';

  const LEVELS = [
    { name: 'الفكرة', ic: 'fa-lightbulb' },
    { name: 'الأداة', ic: 'fa-screwdriver-wrench' },
    { name: 'الهيكل', ic: 'fa-puzzle-piece' }
  ];
  const opened = {};
  function level(id) {
    if (opened[id] == null) { try { opened[id] = (window.S && S.hintLvl && S.hintLvl[id]) || 1; } catch (e) { opened[id] = 1; } }
    return opened[id];
  }

  function render(c) {
    const box = document.getElementById('det-hint'); if (!box || !c) return;
    const d = HINTS[c.id];
    if (!d) { // تحديات برو: تلميح واحد
      box.innerHTML = '<div class="hn-step on"><div class="hn-head"><span class="hn-dot"><i class="fa-solid fa-lightbulb"></i></span>' +
        '<span class="hn-name">تلميح</span></div><div class="hn-body"><p class="hn-txt">' + inline(c.hint || '') + '</p></div></div>';
      return;
    }
    const n = level(c.id);
    let h = '<div class="hn-ladder">';
    d.h.forEach((txt, i) => {
      const on = i < n, L = LEVELS[i];
      h += '<div class="hn-step' + (on ? ' on' : '') + '">' +
        '<div class="hn-head"><span class="hn-dot"><i class="fa-solid ' + (on ? L.ic : 'fa-lock') + '"></i></span>' +
        '<span class="hn-name">' + L.name + '</span><span class="hn-num">' + (i + 1) + '/3</span></div>';
      if (on) h += '<div class="hn-body">' + (i === 2
        ? '<p class="hn-txt">أكمل الفراغات <span class="hl-blank">___</span> في هذا الهيكل:</p>' + codeBlock(txt, true)
        : '<p class="hn-txt">' + inline(txt) + '</p>') + '</div>';
      h += '</div>';
    });
    h += '</div>';
    if (n < 3) h += '<button class="hn-more" onclick="CNHints.more()"><i class="fa-solid fa-eye"></i> اكشف تلميح ' + LEVELS[n].name + '</button>';
    else h += '<div class="hn-done"><i class="fa-solid fa-circle-check"></i> هذه كل التلميحات. حاول الآن قبل فتح الحل النموذجي.</div>';
    box.innerHTML = h;
  }
  function more() {
    const c = typeof curChallenge !== 'undefined' ? curChallenge : null; if (!c || !HINTS[c.id]) return;
    opened[c.id] = Math.min(3, level(c.id) + 1);
    try { if (window.S) { S.hintLvl = S.hintLvl || {}; S.hintLvl[c.id] = opened[c.id]; if (typeof saveState === 'function') saveState(); } } catch (e) {}
    render(c);
    const steps = document.querySelectorAll('#det-hint .hn-step.on');
    const last = steps[steps.length - 1]; if (last) { last.classList.add('hn-new'); last.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  }

  // الحل النموذجي: شرح + كود ملوّن + نسخ + الكفاءة
  function solutionHTML(c, code, steps) {
    const d = HINTS[c.id] || {};
    code = d.sol || code; steps = d.ex || steps || [];
    if (!code) return '<div class="pro-note">لا يتوفر حل نموذجي لهذا التحدي بعد.</div>';
    return '<div class="sol-card"><div class="sol-head"><i class="fa-solid fa-key"></i> الحل النموذجي' +
      (d.o ? '<span class="sol-o" dir="ltr">' + esc(d.o) + '</span>' : '') + '</div>' +
      codeBlock(code, true) +
      (steps.length ? '<div class="sol-sub">كيف يعمل</div><ol class="sol-steps">' + steps.map(s => '<li>' + inline(s) + '</li>').join('') + '</ol>' : '') +
      '<div class="sol-tip"><i class="fa-solid fa-scale-balanced"></i> قارن حلك بهذا الحل. لا يوجد حل واحد صحيح، والمهم أن تفهم لماذا يعمل.</div></div>';
  }
  function copy(btn) {
    const pre = btn.parentNode.querySelector('pre'); if (!pre) return;
    const txt = pre.textContent;
    const ok = () => { btn.innerHTML = '<i class="fa-solid fa-check"></i>'; setTimeout(() => { btn.innerHTML = '<i class="fa-regular fa-copy"></i>'; }, 1400); };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, ok); else ok();
  }
  return { render, more, copy, highlight, solutionHTML };
})();
