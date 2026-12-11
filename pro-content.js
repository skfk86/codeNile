// كود نايل برو — تحديات المقابلات والحلول النموذجية (منفصلة عن CHALLENGES حتى لا تغيّر عدادات المحتوى المجاني)
const PRO_TOPICS = [
 {
  "k": "arrays",
  "name": "المصفوفات والتجزئة",
  "lesson": "أغلب أسئلة المقابلات تبدأ هنا. Set وMap تبحثان في زمن ثابت تقريباً، فتحول حلقتين متداخلتين إلى حلقة واحدة. اسأل نفسك: ما المعلومة التي لو حفظتها لما احتجت للبحث من جديد؟"
 },
 {
  "k": "window",
  "name": "المؤشران والنافذة المنزلقة",
  "lesson": "عندما يكون المطلوب جزءاً متصلاً أو زوجاً في بيانات مرتبة، استخدم مؤشرين يتحركان للأمام. كل عنصر يدخل النافذة ويخرج منها مرة واحدة على الأكثر."
 },
 {
  "k": "stack",
  "name": "المكدس",
  "lesson": "المكدس يعطيك آخر ما أضفت. يفيد في الأقواس والتعبيرات، وفي سؤال \"أول أكبر أو أصغر تالٍ\" عبر مكدس رتيب يحفظ ما ينتظر إجابة."
 },
 {
  "k": "search",
  "name": "البحث الثنائي",
  "lesson": "لا يقتصر على المصفوفات: إذا كان الشرط خاطئاً ثم يصبح صحيحاً دائماً، فابحث ثنائياً عن نقطة التحول، حتى لو كانت الإجابة رقماً تخمنه. انتبه لحدود lo وhi."
 },
 {
  "k": "recursion",
  "name": "الاستدعاء الذاتي والتراجع",
  "lesson": "حدد الحالة الأساسية أولاً، ثم افترض أن الدالة تحل المسألة الأصغر. في التراجع: اختر، استكشف، ثم تراجع عن الاختيار."
 },
 {
  "k": "dp",
  "name": "البرمجة الديناميكية",
  "lesson": "عندما تتكرر المسائل الفرعية احفظ نتائجها. عرّف بدقة ماذا تعني الخانة i، ثم اكتب علاقتها بما قبلها، ثم الحالة الأولى."
 },
 {
  "k": "grid",
  "name": "الشبكات والرسوم",
  "lesson": "المصفوفة رسم بياني جيرانه أربع خلايا. DFS لاستكشاف منطقة، وBFS لأقصر مسافة أو الانتشار على طبقات. لا تنس تعليم ما زرته."
 },
 {
  "k": "greedy",
  "name": "الجشع والفترات",
  "lesson": "الاختيار الأفضل محلياً يكفي أحياناً، لكن عليك أن تبرر لماذا. في الفترات يكون الترتيب حسب البداية أو النهاية هو المفتاح غالباً."
 },
 {
  "k": "design",
  "name": "تصميم هياكل البيانات",
  "lesson": "يقيس السؤال اختيارك للهيكل المناسب. اكتب العمليات المطلوبة وزمن كل واحدة، ثم ركّب Map أو مكدساً أو طابوراً لتحقيقها."
 }
];

const PRO_CHALLENGES = [
 {
  "id": 1001,
  "pro": true,
  "title": "مجموع عنصرين",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "twoSum",
  "desc": "أعد موضعي عنصرين مجموعهما <strong>target</strong> بترتيب تصاعدي. يوجد حل واحد فقط، ولا تستخدم العنصر نفسه مرتين.",
  "hint": "ما الرقم الذي تحتاجه ليكمل العنصر الحالي؟ وهل رأيته من قبل؟",
  "explain": [
   "الحل المباشر بحلقتين متداخلتين يأخذ O(n²).",
   "احفظ كل رقم مررت به مع موضعه في Map.",
   "عند كل عنصر ابحث عن target ناقص العنصر قبل أن تضيفه، فتحصل على O(n)."
  ],
  "exs": [
   {
    "i": "twoSum([2,7,11,15], 9)",
    "o": "[0,1]"
   }
  ],
  "code": "function twoSum(nums, target) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      2,
      7,
      11,
      15
     ],
     9
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "a": [
     [
      3,
      2,
      4
     ],
     6
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "a": [
     [
      3,
      3
     ],
     6
    ],
    "e": [
     0,
     1
    ]
   },
   {
    "a": [
     [
      -1,
      5,
      10,
      -4
     ],
     -5
    ],
    "e": [
     0,
     3
    ]
   }
  ],
  "sol": "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n}",
  "topic": "arrays"
 },
 {
  "id": 1002,
  "pro": true,
  "title": "أطول جزء بلا تكرار",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "longestUnique",
  "desc": "أعد <strong>طول</strong> أطول جزء متصل من النص لا يتكرر فيه أي حرف.",
  "hint": "فكّر في نافذة تتمدد من اليمين وتنكمش من اليسار.",
  "explain": [
   "نحتفظ بنافذة لا تكرار فيها.",
   "نحفظ آخر موضع ظهر فيه كل حرف.",
   "إذا تكرر حرف داخل النافذة ننقل بدايتها إلى ما بعد ظهوره السابق. التعقيد O(n)."
  ],
  "exs": [
   {
    "i": "longestUnique('abcabcbb')",
    "o": "3"
   }
  ],
  "code": "function longestUnique(s) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     "abcabcbb"
    ],
    "e": 3
   },
   {
    "a": [
     "bbbbb"
    ],
    "e": 1
   },
   {
    "a": [
     "pwwkew"
    ],
    "e": 3
   },
   {
    "a": [
     ""
    ],
    "e": 0
   },
   {
    "a": [
     "abba"
    ],
    "e": 2
   },
   {
    "a": [
     "dvdf"
    ],
    "e": 3
   }
  ],
  "sol": "function longestUnique(s) {\n  const last = new Map();\n  let start = 0, best = 0;\n  for (let i = 0; i < s.length; i++) {\n    if (last.has(s[i]) && last.get(s[i]) >= start) start = last.get(s[i]) + 1;\n    last.set(s[i], i);\n    best = Math.max(best, i - start + 1);\n  }\n  return best;\n}",
  "topic": "window"
 },
 {
  "id": 1003,
  "pro": true,
  "title": "دمج الفترات المتداخلة",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "mergeIntervals",
  "desc": "ادمج كل الفترات المتداخلة أو المتلامسة، وأعد الناتج مرتباً حسب البداية.",
  "hint": "ماذا يصبح سهلاً لو رتبت الفترات حسب بدايتها؟",
  "explain": [
   "نرتب حسب البداية.",
   "نقارن كل فترة بآخر فترة في الناتج.",
   "إذا بدأت قبل نهايتها نمد النهاية، وإلا نضيفها. التعقيد O(n log n)."
  ],
  "exs": [
   {
    "i": "mergeIntervals([[1,3],[2,6],[8,10]])",
    "o": "[[1,6],[8,10]]"
   }
  ],
  "code": "function mergeIntervals(intervals) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       1,
       3
      ],
      [
       2,
       6
      ],
      [
       8,
       10
      ],
      [
       15,
       18
      ]
     ]
    ],
    "e": [
     [
      1,
      6
     ],
     [
      8,
      10
     ],
     [
      15,
      18
     ]
    ]
   },
   {
    "a": [
     [
      [
       1,
       4
      ],
      [
       4,
       5
      ]
     ]
    ],
    "e": [
     [
      1,
      5
     ]
    ]
   },
   {
    "a": [
     [
      [
       5,
       6
      ],
      [
       1,
       10
      ]
     ]
    ],
    "e": [
     [
      1,
      10
     ]
    ]
   },
   {
    "a": [
     []
    ],
    "e": []
   }
  ],
  "sol": "function mergeIntervals(intervals) {\n  const out = [];\n  for (const [s, e] of [...intervals].sort((a, b) => a[0] - b[0])) {\n    const prev = out[out.length - 1];\n    if (prev && s <= prev[1]) prev[1] = Math.max(prev[1], e);\n    else out.push([s, e]);\n  }\n  return out;\n}",
  "topic": "greedy"
 },
 {
  "id": 1004,
  "pro": true,
  "title": "تجميع الكلمات المتشابهة الحروف",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "groupAnagrams",
  "desc": "اجمع الكلمات المكونة من الحروف نفسها. رتّب المجموعات حسب أول ظهور، واحفظ ترتيب الكلمات داخلها.",
  "hint": "ما المفتاح المشترك بين eat و tea و ate؟",
  "explain": [
   "ترتيب حروف الكلمة يعطي مفتاحاً موحداً.",
   "نستخدم Map من المفتاح إلى المجموعة.",
   "Map تحافظ على ترتيب الإضافة."
  ],
  "exs": [
   {
    "i": "groupAnagrams(['eat','tea','tan','nat','bat'])",
    "o": "[['eat','tea'],['tan','nat'],['bat']]"
   }
  ],
  "code": "function groupAnagrams(words) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      "eat",
      "tea",
      "tan",
      "ate",
      "nat",
      "bat"
     ]
    ],
    "e": [
     [
      "eat",
      "tea",
      "ate"
     ],
     [
      "tan",
      "nat"
     ],
     [
      "bat"
     ]
    ]
   },
   {
    "a": [
     [
      ""
     ]
    ],
    "e": [
     [
      ""
     ]
    ]
   },
   {
    "a": [
     [
      "ab",
      "abb",
      "ba"
     ]
    ],
    "e": [
     [
      "ab",
      "ba"
     ],
     [
      "abb"
     ]
    ]
   },
   {
    "a": [
     []
    ],
    "e": []
   }
  ],
  "sol": "function groupAnagrams(words) {\n  const map = new Map();\n  for (const w of words) {\n    const key = [...w].sort().join('');\n    if (!map.has(key)) map.set(key, []);\n    map.get(key).push(w);\n  }\n  return [...map.values()];\n}",
  "topic": "arrays"
 },
 {
  "id": 1005,
  "pro": true,
  "title": "حاصل الضرب باستثناء العنصر",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "productExceptSelf",
  "desc": "أعد مصفوفة يكون كل عنصر فيها حاصل ضرب كل العناصر الأخرى. <strong>التحدي:</strong> بدون قسمة وفي O(n).",
  "hint": "حاصل ضرب ما على اليسار في حاصل ضرب ما على اليمين.",
  "explain": [
   "نمر من اليسار ونكتب حاصل ضرب كل ما قبل العنصر.",
   "نمر من اليمين ونضرب في حاصل ضرب كل ما بعده.",
   "القسمة تفشل مع الأصفار، وهذه الطريقة لا تتأثر بها."
  ],
  "exs": [
   {
    "i": "productExceptSelf([1,2,3,4])",
    "o": "[24,12,8,6]"
   }
  ],
  "code": "function productExceptSelf(nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      1,
      2,
      3,
      4
     ]
    ],
    "e": [
     24,
     12,
     8,
     6
    ]
   },
   {
    "a": [
     [
      2,
      0,
      4
     ]
    ],
    "e": [
     0,
     8,
     0
    ]
   },
   {
    "a": [
     [
      0,
      0,
      5
     ]
    ],
    "e": [
     0,
     0,
     0
    ]
   },
   {
    "a": [
     [
      5,
      7
     ]
    ],
    "e": [
     7,
     5
    ]
   }
  ],
  "sol": "function productExceptSelf(nums) {\n  const out = [];\n  let left = 1, right = 1;\n  for (let i = 0; i < nums.length; i++) { out[i] = left; left *= nums[i]; }\n  for (let i = nums.length - 1; i >= 0; i--) { out[i] *= right; right *= nums[i]; }\n  return out;\n}",
  "topic": "arrays"
 },
 {
  "id": 1006,
  "pro": true,
  "title": "أكبر مجموع متصل",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "maxSubArray",
  "desc": "أعد أكبر مجموع لجزء متصل (عنصر واحد على الأقل) من المصفوفة.",
  "hint": "متى يكون التخلي عن المجموع السابق أفضل من حمله؟",
  "explain": [
   "هذه خوارزمية Kadane.",
   "عند كل عنصر: إما نكمل السابق أو نبدأ من جديد.",
   "نحفظ أفضل مجموع رأيناه. التعقيد O(n)."
  ],
  "exs": [
   {
    "i": "maxSubArray([-2,1,-3,4,-1,2,1,-5,4])",
    "o": "6"
   }
  ],
  "code": "function maxSubArray(nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      -2,
      1,
      -3,
      4,
      -1,
      2,
      1,
      -5,
      4
     ]
    ],
    "e": 6
   },
   {
    "a": [
     [
      1
     ]
    ],
    "e": 1
   },
   {
    "a": [
     [
      -8,
      -3,
      -6
     ]
    ],
    "e": -3
   },
   {
    "a": [
     [
      5,
      4,
      -1,
      7,
      8
     ]
    ],
    "e": 23
   }
  ],
  "sol": "function maxSubArray(nums) {\n  let cur = nums[0], best = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    cur = Math.max(nums[i], cur + nums[i]);\n    best = Math.max(best, cur);\n  }\n  return best;\n}",
  "topic": "dp"
 },
 {
  "id": 1007,
  "pro": true,
  "title": "ذاكرة LRU",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "lruCache",
  "desc": "نفّذ ذاكرة سعتها <strong>capacity</strong> تحذف الأقدم استخداماً. العمليات: <code>[\"put\",k,v]</code> و <code>[\"get\",k]</code>. أعد نتائج get بالترتيب (‎-1 إذا لم يوجد المفتاح).",
  "hint": "Map في JavaScript تتذكر ترتيب الإضافة.",
  "explain": [
   "أول مفتاح في Map هو الأقدم استخداماً.",
   "عند get أو put نحذف المفتاح ونضيفه من جديد ليصبح الأحدث.",
   "عند تجاوز السعة نحذف أول مفتاح."
  ],
  "exs": [
   {
    "i": "lruCache(1, [['put',1,1],['put',2,2],['get',1]])",
    "o": "[-1]"
   }
  ],
  "code": "function lruCache(capacity, ops) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     2,
     [
      [
       "put",
       1,
       1
      ],
      [
       "put",
       2,
       2
      ],
      [
       "get",
       1
      ],
      [
       "put",
       3,
       3
      ],
      [
       "get",
       2
      ],
      [
       "get",
       3
      ]
     ]
    ],
    "e": [
     1,
     -1,
     3
    ]
   },
   {
    "a": [
     1,
     [
      [
       "put",
       1,
       1
      ],
      [
       "put",
       2,
       2
      ],
      [
       "get",
       1
      ],
      [
       "get",
       2
      ]
     ]
    ],
    "e": [
     -1,
     2
    ]
   },
   {
    "a": [
     2,
     [
      [
       "put",
       1,
       1
      ],
      [
       "put",
       2,
       2
      ],
      [
       "put",
       1,
       10
      ],
      [
       "put",
       3,
       3
      ],
      [
       "get",
       1
      ],
      [
       "get",
       2
      ]
     ]
    ],
    "e": [
     10,
     -1
    ]
   }
  ],
  "sol": "function lruCache(capacity, ops) {\n  const m = new Map(), out = [];\n  for (const [type, k, v] of ops) {\n    if (type === 'get') {\n      if (!m.has(k)) { out.push(-1); continue; }\n      const val = m.get(k); m.delete(k); m.set(k, val); out.push(val);\n    } else {\n      m.delete(k); m.set(k, v);\n      if (m.size > capacity) m.delete(m.keys().next().value);\n    }\n  }\n  return out;\n}",
  "topic": "design"
 },
 {
  "id": 1008,
  "pro": true,
  "title": "المساواة العميقة",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "deepEqual",
  "desc": "أعد true إذا تساوت القيمتان بعمق (أرقام ونصوص ومصفوفات وكائنات وnull). ترتيب المفاتيح لا يهم.",
  "hint": "ابدأ بالحالة السهلة a === b ثم استخدم الاستدعاء الذاتي.",
  "explain": [
   "القيم المتطابقة تماماً متساوية.",
   "انتبه: typeof null تساوي object.",
   "المصفوفة لا تساوي كائناً.",
   "نقارن عدد المفاتيح ثم كل مفتاح بالاستدعاء الذاتي."
  ],
  "exs": [
   {
    "i": "deepEqual({x:1,y:[2]}, {y:[2],x:1})",
    "o": "true"
   }
  ],
  "code": "function deepEqual(a, b) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     {
      "x": 1,
      "y": [
       2
      ]
     },
     {
      "y": [
       2
      ],
      "x": 1
     }
    ],
    "e": true
   },
   {
    "a": [
     [
      1,
      [
       2,
       3
      ]
     ],
     [
      1,
      [
       2,
       4
      ]
     ]
    ],
    "e": false
   },
   {
    "a": [
     null,
     {}
    ],
    "e": false
   },
   {
    "a": [
     [],
     {}
    ],
    "e": false
   },
   {
    "a": [
     {
      "a": 1
     },
     {
      "a": 1,
      "b": 2
     }
    ],
    "e": false
   },
   {
    "a": [
     {
      "a": null
     },
     {
      "b": null
     }
    ],
    "e": false
   },
   {
    "a": [
     5,
     "5"
    ],
    "e": false
   }
  ],
  "sol": "function deepEqual(a, b) {\n  if (a === b) return true;\n  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;\n  if (Array.isArray(a) !== Array.isArray(b)) return false;\n  const keys = Object.keys(a);\n  return keys.length === Object.keys(b).length &&\n    keys.every(k => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));\n}",
  "topic": "recursion"
 },
 {
  "id": 1009,
  "pro": true,
  "title": "تسطيح كائن متداخل",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "flattenObject",
  "desc": "حوّل الكائن المتداخل إلى مستوى واحد بمفاتيح مفصولة بنقطة. المصفوفات وnull تُعامل كقيم.",
  "hint": "دالة داخلية تحمل المسار الحالي.",
  "explain": [
   "نمر على Object.entries.",
   "إذا كانت القيمة كائناً عادياً ندخل فيها ونطيل المسار.",
   "وإلا نكتبها في الناتج."
  ],
  "exs": [
   {
    "i": "flattenObject({a:{b:1}, c:2})",
    "o": "{'a.b':1, c:2}"
   }
  ],
  "code": "function flattenObject(obj) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     {
      "a": {
       "b": 1,
       "c": {
        "d": 2
       }
      },
      "e": 3
     }
    ],
    "e": {
     "a.b": 1,
     "a.c.d": 2,
     "e": 3
    }
   },
   {
    "a": [
     {
      "a": [
       1,
       2
      ],
      "b": null
     }
    ],
    "e": {
     "a": [
      1,
      2
     ],
     "b": null
    }
   },
   {
    "a": [
     {}
    ],
    "e": {}
   }
  ],
  "sol": "function flattenObject(obj) {\n  const out = {};\n  (function walk(o, path) {\n    for (const [k, v] of Object.entries(o)) {\n      const key = path ? path + '.' + k : k;\n      if (v && typeof v === 'object' && !Array.isArray(v)) walk(v, key);\n      else out[key] = v;\n    }\n  })(obj, '');\n  return out;\n}",
  "topic": "recursion"
 },
 {
  "id": 1010,
  "pro": true,
  "title": "حاسبة التدوين العكسي",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "evalRPN",
  "desc": "احسب تعبيراً بالتدوين البولندي العكسي. العمليات + - * / والقسمة تحذف الكسر باتجاه الصفر.",
  "hint": "أي هيكل بيانات يعطيك آخر رقمين أولاً؟",
  "explain": [
   "نستخدم Stack.",
   "الرقم يُدفع إليه.",
   "عند العملية نسحب b ثم a، فالترتيب مهم في الطرح والقسمة."
  ],
  "exs": [
   {
    "i": "evalRPN(['2','1','+','3','*'])",
    "o": "9"
   }
  ],
  "code": "function evalRPN(tokens) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      "2",
      "1",
      "+",
      "3",
      "*"
     ]
    ],
    "e": 9
   },
   {
    "a": [
     [
      "4",
      "13",
      "5",
      "/",
      "+"
     ]
    ],
    "e": 6
   },
   {
    "a": [
     [
      "10",
      "3",
      "-"
     ]
    ],
    "e": 7
   },
   {
    "a": [
     [
      "-7",
      "2",
      "/"
     ]
    ],
    "e": -3
   }
  ],
  "sol": "function evalRPN(tokens) {\n  const ops = { '+': (a, b) => a + b, '-': (a, b) => a - b,\n    '*': (a, b) => a * b, '/': (a, b) => Math.trunc(a / b) };\n  const st = [];\n  for (const t of tokens) {\n    if (ops[t]) { const b = st.pop(), a = st.pop(); st.push(ops[t](a, b)); }\n    else st.push(Number(t));\n  }\n  return st[0];\n}",
  "topic": "stack"
 },
 {
  "id": 1011,
  "pro": true,
  "title": "أقل عدد من العملات",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "minCoins",
  "desc": "أعد أقل عدد من العملات يكوّن المبلغ (كل عملة متاحة بلا حد)، أو ‎-1 إذا استحال.",
  "hint": "اختيار أكبر عملة دائماً لا يكفي. جرّب [1,3,4] للمبلغ 6.",
  "explain": [
   "الطريقة الجشعة تعطي نتائج خاطئة.",
   "نبني أفضل حل لكل مبلغ من 1 إلى amount.",
   "best[x] = أصغر best[x - coin] زائد 1. هذه البرمجة الديناميكية."
  ],
  "exs": [
   {
    "i": "minCoins([1,3,4], 6)",
    "o": "2"
   }
  ],
  "code": "function minCoins(coins, amount) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      1,
      3,
      4
     ],
     6
    ],
    "e": 2
   },
   {
    "a": [
     [
      1,
      2,
      5
     ],
     11
    ],
    "e": 3
   },
   {
    "a": [
     [
      2
     ],
     3
    ],
    "e": -1
   },
   {
    "a": [
     [
      1
     ],
     0
    ],
    "e": 0
   },
   {
    "a": [
     [
      186,
      419,
      83,
      408
     ],
     6249
    ],
    "e": 20
   }
  ],
  "sol": "function minCoins(coins, amount) {\n  const best = [0];\n  for (let x = 1; x <= amount; x++) {\n    best[x] = Infinity;\n    for (const c of coins) if (c <= x) best[x] = Math.min(best[x], best[x - c] + 1);\n  }\n  return best[amount] === Infinity ? -1 : best[amount];\n}",
  "topic": "dp"
 },
 {
  "id": 1012,
  "pro": true,
  "title": "المصفوفة الحلزونية",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "spiralOrder",
  "desc": "أعد عناصر المصفوفة بترتيب حلزوني مع عقارب الساعة.",
  "hint": "أربعة حدود: أعلى وأسفل ويسار ويمين.",
  "explain": [
   "نقرأ الصف العلوي ثم العمود الأيمن.",
   "ثم الصف السفلي والعمود الأيسر.",
   "طريقة مختصرة: خذ الصف الأول ثم دوّر الباقي عكس عقارب الساعة."
  ],
  "exs": [
   {
    "i": "spiralOrder([[1,2],[3,4]])",
    "o": "[1,2,4,3]"
   }
  ],
  "code": "function spiralOrder(matrix) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       1,
       2,
       3
      ],
      [
       4,
       5,
       6
      ],
      [
       7,
       8,
       9
      ]
     ]
    ],
    "e": [
     1,
     2,
     3,
     6,
     9,
     8,
     7,
     4,
     5
    ]
   },
   {
    "a": [
     [
      [
       1,
       2,
       3,
       4
      ],
      [
       5,
       6,
       7,
       8
      ],
      [
       9,
       10,
       11,
       12
      ]
     ]
    ],
    "e": [
     1,
     2,
     3,
     4,
     8,
     12,
     11,
     10,
     9,
     5,
     6,
     7
    ]
   },
   {
    "a": [
     [
      [
       1
      ],
      [
       2
      ],
      [
       3
      ]
     ]
    ],
    "e": [
     1,
     2,
     3
    ]
   },
   {
    "a": [
     []
    ],
    "e": []
   }
  ],
  "sol": "function spiralOrder(matrix) {\n  let m = matrix.map(r => [...r]);\n  const out = [];\n  while (m.length && m[0].length) {\n    out.push(...m.shift());\n    if (m.length && m[0].length)\n      m = m[0].map((_, i) => m.map(r => r[r.length - 1 - i]));\n  }\n  return out;\n}",
  "topic": "grid"
 },
 {
  "id": 1013,
  "pro": true,
  "title": "البحث في مصفوفة مُدارة",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "searchRotated",
  "desc": "مصفوفة مرتبة بلا تكرار ثم أُديرت. أعد موضع target أو ‎-1. حاول أن تحلها في O(log n).",
  "hint": "في كل خطوة بحث ثنائي يكون أحد النصفين مرتباً.",
  "explain": [
   "نحدد النصف المرتب بمقارنة طرفيه.",
   "إذا كان الهدف ضمن مداه نبحث فيه.",
   "وإلا نبحث في النصف الآخر."
  ],
  "exs": [
   {
    "i": "searchRotated([4,5,6,7,0,1,2], 0)",
    "o": "4"
   }
  ],
  "code": "function searchRotated(nums, target) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      4,
      5,
      6,
      7,
      0,
      1,
      2
     ],
     0
    ],
    "e": 4
   },
   {
    "a": [
     [
      4,
      5,
      6,
      7,
      0,
      1,
      2
     ],
     3
    ],
    "e": -1
   },
   {
    "a": [
     [
      1
     ],
     1
    ],
    "e": 0
   },
   {
    "a": [
     [
      3,
      1
     ],
     1
    ],
    "e": 1
   },
   {
    "a": [
     [
      5,
      1,
      3
     ],
     5
    ],
    "e": 0
   },
   {
    "a": [
     [],
     5
    ],
    "e": -1
   }
  ],
  "sol": "function searchRotated(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (nums[mid] === target) return mid;\n    if (nums[lo] <= nums[mid]) {\n      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;\n    } else {\n      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;\n    }\n  }\n  return -1;\n}",
  "topic": "search"
 },
 {
  "id": 1014,
  "pro": true,
  "title": "عدد الجزر",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "numIslands",
  "desc": "1 أرض و0 ماء. أعد عدد الجزر (الاتصال أفقي أو رأسي فقط).",
  "hint": "عند إيجاد أرض: عدّها ثم أغرق كل ما يتصل بها.",
  "explain": [
   "نمر على كل خلية.",
   "عند وجود 1 نزيد العداد.",
   "نستخدم DFS لتحويل الجزيرة كلها إلى 0 حتى لا تُعد مرتين."
  ],
  "exs": [
   {
    "i": "numIslands([[1,1,0],[0,0,0],[0,0,1]])",
    "o": "2"
   }
  ],
  "code": "function numIslands(grid) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       1,
       1,
       0
      ],
      [
       0,
       0,
       0
      ],
      [
       0,
       0,
       1
      ]
     ]
    ],
    "e": 2
   },
   {
    "a": [
     [
      [
       1,
       0,
       1
      ],
      [
       0,
       1,
       0
      ],
      [
       1,
       0,
       1
      ]
     ]
    ],
    "e": 5
   },
   {
    "a": [
     [
      [
       1,
       1
      ],
      [
       1,
       1
      ]
     ]
    ],
    "e": 1
   },
   {
    "a": [
     [
      [
       0
      ]
     ]
    ],
    "e": 0
   }
  ],
  "sol": "function numIslands(grid) {\n  const g = grid.map(r => [...r]);\n  let count = 0;\n  function sink(i, j) {\n    if (!g[i] || g[i][j] !== 1) return;\n    g[i][j] = 0;\n    sink(i + 1, j); sink(i - 1, j); sink(i, j + 1); sink(i, j - 1);\n  }\n  for (let i = 0; i < g.length; i++)\n    for (let j = 0; j < g[i].length; j++)\n      if (g[i][j] === 1) { count++; sink(i, j); }\n  return count;\n}",
  "topic": "grid"
 },
 {
  "id": 1015,
  "pro": true,
  "title": "توليد الأقواس الصحيحة",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "generateParens",
  "desc": "أعد كل تركيبات n من أزواج الأقواس الصحيحة، مرتبة بحيث يأتي <code>(</code> قبل <code>)</code>.",
  "hint": "متى يُسمح بفتح قوس؟ ومتى يُسمح بإغلاقه؟",
  "explain": [
   "هذا Backtracking.",
   "نفتح قوساً ما دام عدد المفتوحة أقل من n.",
   "نغلق ما دام المغلقة أقل من المفتوحة."
  ],
  "exs": [
   {
    "i": "generateParens(2)",
    "o": "['(())','()()']"
   }
  ],
  "code": "function generateParens(n) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     1
    ],
    "e": [
     "()"
    ]
   },
   {
    "a": [
     2
    ],
    "e": [
     "(())",
     "()()"
    ]
   },
   {
    "a": [
     3
    ],
    "e": [
     "((()))",
     "(()())",
     "(())()",
     "()(())",
     "()()()"
    ]
   }
  ],
  "sol": "function generateParens(n) {\n  const out = [];\n  (function build(s, open, close) {\n    if (s.length === 2 * n) return out.push(s);\n    if (open < n) build(s + '(', open + 1, close);\n    if (close < open) build(s + ')', open, close + 1);\n  })('', 0, 0);\n  return out;\n}",
  "topic": "recursion"
 },
 {
  "id": 1016,
  "pro": true,
  "title": "العناصر الأكثر تكراراً",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "topKFrequent",
  "desc": "أعد أكثر k عناصر تكراراً، من الأكثر إلى الأقل. عند التساوي يأتي الأسبق ظهوراً.",
  "hint": "عُدّ أولاً ثم رتّب.",
  "explain": [
   "نعد التكرارات في Map.",
   "نرتب حسب العدد تنازلياً، وترتيب JavaScript مستقر فيحفظ أسبقية الظهور.",
   "نأخذ أول k."
  ],
  "exs": [
   {
    "i": "topKFrequent([1,1,1,2,2,3], 2)",
    "o": "[1,2]"
   }
  ],
  "code": "function topKFrequent(nums, k) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      1,
      1,
      1,
      2,
      2,
      3
     ],
     2
    ],
    "e": [
     1,
     2
    ]
   },
   {
    "a": [
     [
      4,
      5,
      5,
      4,
      6
     ],
     2
    ],
    "e": [
     4,
     5
    ]
   },
   {
    "a": [
     [
      9
     ],
     1
    ],
    "e": [
     9
    ]
   },
   {
    "a": [
     [
      3,
      2,
      2,
      1,
      1,
      1
     ],
     3
    ],
    "e": [
     1,
     2,
     3
    ]
   }
  ],
  "sol": "function topKFrequent(nums, k) {\n  const m = new Map();\n  for (const n of nums) m.set(n, (m.get(n) || 0) + 1);\n  return [...m].sort((a, b) => b[1] - a[1]).slice(0, k).map(x => x[0]);\n}",
  "topic": "arrays"
 },
 {
  "id": 1017,
  "pro": true,
  "title": "فك النص المضغوط",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "decodeString",
  "desc": "فك الترميز <code>k[نص]</code> أي كرر النص k مرة. الأقواس قد تتداخل.",
  "hint": "عند [ احفظ ما بنيته وعدد التكرار، وعند ] استرجعهما.",
  "explain": [
   "نجمع أرقام العدد فقد يكون أكثر من خانة.",
   "عند [ ندفع النص الحالي والعدد في Stack.",
   "عند ] نسحبهما ونكرر الجزء الداخلي."
  ],
  "exs": [
   {
    "i": "decodeString('3[a2[c]]')",
    "o": "'accaccacc'"
   }
  ],
  "code": "function decodeString(s) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     "3[a]2[bc]"
    ],
    "e": "aaabcbc"
   },
   {
    "a": [
     "3[a2[c]]"
    ],
    "e": "accaccacc"
   },
   {
    "a": [
     "10[x]"
    ],
    "e": "xxxxxxxxxx"
   },
   {
    "a": [
     "ab2[cd]ef"
    ],
    "e": "abcdcdef"
   }
  ],
  "sol": "function decodeString(s) {\n  const st = [];\n  let cur = '', num = 0;\n  for (const ch of s) {\n    if (ch >= '0' && ch <= '9') num = num * 10 + Number(ch);\n    else if (ch === '[') { st.push([cur, num]); cur = ''; num = 0; }\n    else if (ch === ']') { const [prev, k] = st.pop(); cur = prev + cur.repeat(k); }\n    else cur += ch;\n  }\n  return cur;\n}",
  "topic": "stack"
 },
 {
  "id": 1018,
  "pro": true,
  "title": "تقطيع النص إلى كلمات",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "wordBreak",
  "desc": "أعد true إذا أمكن تقطيع النص كاملاً إلى كلمات من القائمة (يمكن تكرار الكلمة).",
  "hint": "هل يمكن تقطيع أول i حرف؟ ابنِ الإجابة من الأقصر للأطول.",
  "explain": [
   "ok[0] = true للنص الفارغ.",
   "ok[i] صحيحة إذا وُجدت كلمة ينتهي بها الجزء وكان ما قبلها قابلاً للتقطيع.",
   "الإجابة ok عند طول النص."
  ],
  "exs": [
   {
    "i": "wordBreak('applepie', ['apple','pie'])",
    "o": "true"
   }
  ],
  "code": "function wordBreak(s, words) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     "applepie",
     [
      "apple",
      "pie"
     ]
    ],
    "e": true
   },
   {
    "a": [
     "catsandog",
     [
      "cats",
      "dog",
      "sand",
      "and",
      "cat"
     ]
    ],
    "e": false
   },
   {
    "a": [
     "aaaaaaa",
     [
      "aaaa",
      "aaa"
     ]
    ],
    "e": true
   },
   {
    "a": [
     "cars",
     [
      "car",
      "ca",
      "rs"
     ]
    ],
    "e": true
   },
   {
    "a": [
     "ab",
     [
      "a"
     ]
    ],
    "e": false
   }
  ],
  "sol": "function wordBreak(s, words) {\n  const ok = [true];\n  for (let i = 1; i <= s.length; i++)\n    ok[i] = words.some(w => w.length <= i && ok[i - w.length] && s.slice(i - w.length, i) === w);\n  return ok[s.length];\n}",
  "topic": "dp"
 },
 {
  "id": 1019,
  "pro": true,
  "topic": "arrays",
  "title": "أطول سلسلة متتالية",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "longestConsecutive",
  "desc": "أعد طول أطول سلسلة أعداد متتالية القيمة (لا يشترط تجاورها). حاول أن تحلها في O(n).",
  "hint": "متى يكون العدد بداية سلسلة؟",
  "explain": [
   "نضع الأعداد في Set.",
   "العدد بداية سلسلة إذا لم يوجد ما قبله.",
   "من كل بداية فقط نعد للأمام، فيُزار كل عدد مرة واحدة تقريباً."
  ],
  "exs": [
   {
    "i": "longestConsecutive([100,4,200,1,3,2])",
    "o": "4"
   }
  ],
  "code": "function longestConsecutive(nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      100,
      4,
      200,
      1,
      3,
      2
     ]
    ],
    "e": 4
   },
   {
    "a": [
     [
      0,
      3,
      7,
      2,
      5,
      8,
      4,
      6,
      0,
      1
     ]
    ],
    "e": 9
   },
   {
    "a": [
     []
    ],
    "e": 0
   },
   {
    "a": [
     [
      5,
      5,
      5
     ]
    ],
    "e": 1
   },
   {
    "a": [
     [
      -1,
      0,
      1,
      9
     ]
    ],
    "e": 3
   }
  ],
  "sol": "function longestConsecutive(nums) {\n  const set = new Set(nums);\n  let best = 0;\n  for (const n of set) {\n    if (set.has(n - 1)) continue;\n    let len = 1;\n    while (set.has(n + len)) len++;\n    best = Math.max(best, len);\n  }\n  return best;\n}"
 },
 {
  "id": 1020,
  "pro": true,
  "topic": "arrays",
  "title": "عدد الأجزاء بمجموع k",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "subarraySum",
  "desc": "أعد عدد الأجزاء المتصلة التي مجموعها يساوي k. المصفوفة قد تحتوي أعداداً سالبة.",
  "hint": "مجموع الجزء = فرق مجموعين تراكميين.",
  "explain": [
   "نحسب المجموع التراكمي.",
   "نحتاج عدد المرات التي ظهر فيها (المجموع الحالي ناقص k).",
   "نبدأ بـ Map فيها الصفر مرة واحدة."
  ],
  "exs": [
   {
    "i": "subarraySum([1,1,1], 2)",
    "o": "2"
   }
  ],
  "code": "function subarraySum(nums, k) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      1,
      1,
      1
     ],
     2
    ],
    "e": 2
   },
   {
    "a": [
     [
      1,
      2,
      3
     ],
     3
    ],
    "e": 2
   },
   {
    "a": [
     [
      1,
      -1,
      0
     ],
     0
    ],
    "e": 3
   },
   {
    "a": [
     [
      3,
      4,
      7,
      2,
      -3,
      1,
      4,
      2
     ],
     7
    ],
    "e": 4
   },
   {
    "a": [
     [],
     0
    ],
    "e": 0
   }
  ],
  "sol": "function subarraySum(nums, k) {\n  const seen = new Map([[0, 1]]);\n  let sum = 0, count = 0;\n  for (const n of nums) {\n    sum += n;\n    count += seen.get(sum - k) || 0;\n    seen.set(sum, (seen.get(sum) || 0) + 1);\n  }\n  return count;\n}"
 },
 {
  "id": 1021,
  "pro": true,
  "topic": "window",
  "title": "أكبر وعاء ماء",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "maxArea",
  "desc": "كل رقم ارتفاع خط. اختر خطين يحصران أكبر مساحة ماء (العرض × الارتفاع الأقصر).",
  "hint": "ابدأ بأوسع وعاء. أي طرف يستحق التحريك؟",
  "explain": [
   "مؤشران من الطرفين.",
   "نحرك الأقصر لأن تحريك الأطول لا يمكن أن يزيد المساحة.",
   "التعقيد O(n)."
  ],
  "exs": [
   {
    "i": "maxArea([1,8,6,2,5,4,8,3,7])",
    "o": "49"
   }
  ],
  "code": "function maxArea(heights) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      1,
      8,
      6,
      2,
      5,
      4,
      8,
      3,
      7
     ]
    ],
    "e": 49
   },
   {
    "a": [
     [
      1,
      1
     ]
    ],
    "e": 1
   },
   {
    "a": [
     [
      4,
      3,
      2,
      1,
      4
     ]
    ],
    "e": 16
   },
   {
    "a": [
     [
      1,
      2,
      1
     ]
    ],
    "e": 2
   }
  ],
  "sol": "function maxArea(heights) {\n  let i = 0, j = heights.length - 1, best = 0;\n  while (i < j) {\n    best = Math.max(best, (j - i) * Math.min(heights[i], heights[j]));\n    if (heights[i] < heights[j]) i++; else j--;\n  }\n  return best;\n}"
 },
 {
  "id": 1022,
  "pro": true,
  "topic": "window",
  "title": "ثلاثة مجموعها صفر",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "threeSum",
  "desc": "أعد كل الثلاثيات الفريدة التي مجموعها صفر. كل ثلاثية مرتبة تصاعدياً، والناتج مرتب حسب العنصر الأول ثم الثاني.",
  "hint": "رتّب، ثم ثبّت عنصراً واستخدم مؤشرين.",
  "explain": [
   "الترتيب يسهل تخطي المكرر.",
   "لكل عنصر أول نبحث عن اثنين بمؤشرين.",
   "بعد إيجاد ثلاثية نتخطى القيم المكررة."
  ],
  "exs": [
   {
    "i": "threeSum([-1,0,1,2,-1,-4])",
    "o": "[[-1,-1,2],[-1,0,1]]"
   }
  ],
  "code": "function threeSum(nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      -1,
      0,
      1,
      2,
      -1,
      -4
     ]
    ],
    "e": [
     [
      -1,
      -1,
      2
     ],
     [
      -1,
      0,
      1
     ]
    ]
   },
   {
    "a": [
     [
      0,
      1,
      1
     ]
    ],
    "e": []
   },
   {
    "a": [
     [
      0,
      0,
      0,
      0
     ]
    ],
    "e": [
     [
      0,
      0,
      0
     ]
    ]
   },
   {
    "a": [
     [
      -2,
      0,
      0,
      2,
      2
     ]
    ],
    "e": [
     [
      -2,
      0,
      2
     ]
    ]
   }
  ],
  "sol": "function threeSum(nums) {\n  const a = [...nums].sort((x, y) => x - y), out = [];\n  for (let i = 0; i < a.length - 2; i++) {\n    if (i && a[i] === a[i - 1]) continue;\n    let l = i + 1, r = a.length - 1;\n    while (l < r) {\n      const s = a[i] + a[l] + a[r];\n      if (s < 0) l++;\n      else if (s > 0) r--;\n      else {\n        out.push([a[i], a[l], a[r]]);\n        while (a[l] === a[l + 1]) l++;\n        l++; r--;\n      }\n    }\n  }\n  return out;\n}"
 },
 {
  "id": 1023,
  "pro": true,
  "topic": "window",
  "title": "أقصر جزء يبلغ الهدف",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "minSubArrayLen",
  "desc": "الأعداد موجبة. أعد طول أقصر جزء متصل مجموعه ≥ target، أو 0 إن لم يوجد.",
  "hint": "وسّع حتى تبلغ الهدف ثم قلّص.",
  "explain": [
   "نضيف من اليمين.",
   "ما دام المجموع كافياً نسجل الطول ونحذف من اليسار.",
   "تنجح لأن الأعداد موجبة."
  ],
  "exs": [
   {
    "i": "minSubArrayLen(7, [2,3,1,2,4,3])",
    "o": "2"
   }
  ],
  "code": "function minSubArrayLen(target, nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     7,
     [
      2,
      3,
      1,
      2,
      4,
      3
     ]
    ],
    "e": 2
   },
   {
    "a": [
     4,
     [
      1,
      4,
      4
     ]
    ],
    "e": 1
   },
   {
    "a": [
     11,
     [
      1,
      1,
      1,
      1
     ]
    ],
    "e": 0
   },
   {
    "a": [
     15,
     [
      1,
      2,
      3,
      4,
      5
     ]
    ],
    "e": 5
   }
  ],
  "sol": "function minSubArrayLen(target, nums) {\n  let l = 0, sum = 0, best = Infinity;\n  for (let r = 0; r < nums.length; r++) {\n    sum += nums[r];\n    while (sum >= target) {\n      best = Math.min(best, r - l + 1);\n      sum -= nums[l++];\n    }\n  }\n  return best === Infinity ? 0 : best;\n}"
 },
 {
  "id": 1024,
  "pro": true,
  "topic": "window",
  "title": "أصغر نافذة تحوي الحروف",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "minWindow",
  "desc": "أعد أقصر جزء من s يحوي كل حروف t (مع مراعاة التكرار)، أو نصاً فارغاً. عند التساوي أعد الأسبق.",
  "hint": "عدّاد للحروف الناقصة.",
  "explain": [
   "نحفظ المطلوب من كل حرف.",
   "نوسع النافذة حتى لا ينقص شيء.",
   "ثم نقلصها من اليسار ونسجل الأقصر."
  ],
  "exs": [
   {
    "i": "minWindow(\"ADOBECODEBANC\", \"ABC\")",
    "o": "\"BANC\""
   }
  ],
  "code": "function minWindow(s, t) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     "ADOBECODEBANC",
     "ABC"
    ],
    "e": "BANC"
   },
   {
    "a": [
     "a",
     "a"
    ],
    "e": "a"
   },
   {
    "a": [
     "a",
     "aa"
    ],
    "e": ""
   },
   {
    "a": [
     "aaflslflsldkalskaaa",
     "aaa"
    ],
    "e": "aaa"
   },
   {
    "a": [
     "ab",
     "b"
    ],
    "e": "b"
   }
  ],
  "sol": "function minWindow(s, t) {\n  const need = new Map();\n  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);\n  let missing = t.length, l = 0, best = '';\n  for (let r = 0; r < s.length; r++) {\n    if (need.get(s[r]) > 0) missing--;\n    need.set(s[r], (need.get(s[r]) || 0) - 1);\n    while (missing === 0) {\n      if (!best || r - l + 1 < best.length) best = s.slice(l, r + 1);\n      need.set(s[l], need.get(s[l]) + 1);\n      if (need.get(s[l]) > 0) missing++;\n      l++;\n    }\n  }\n  return best;\n}"
 },
 {
  "id": 1025,
  "pro": true,
  "topic": "window",
  "title": "هل يحوي تبديلاً؟",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "hasPermutation",
  "desc": "أعد true إذا احتوى text على جزء متصل هو إعادة ترتيب لحروف pattern.",
  "hint": "النافذة بطول pattern ثابت.",
  "explain": [
   "نقارن تكرار الحروف.",
   "ننزلق بنافذة طولها ثابت.",
   "نضيف حرفاً ونحذف حرفاً في كل خطوة."
  ],
  "exs": [
   {
    "i": "hasPermutation(\"ab\", \"eidbaooo\")",
    "o": "true"
   }
  ],
  "code": "function hasPermutation(pattern, text) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     "ab",
     "eidbaooo"
    ],
    "e": true
   },
   {
    "a": [
     "ab",
     "eidboaoo"
    ],
    "e": false
   },
   {
    "a": [
     "abc",
     "ccccbbbbaaaa"
    ],
    "e": false
   },
   {
    "a": [
     "adc",
     "dcda"
    ],
    "e": true
   },
   {
    "a": [
     "abc",
     "ab"
    ],
    "e": false
   }
  ],
  "sol": "function hasPermutation(pattern, text) {\n  const key = s => [...s].sort().join('');\n  const target = key(pattern), n = pattern.length;\n  for (let i = 0; i + n <= text.length; i++)\n    if (key(text.slice(i, i + n)) === target) return true;\n  return false;\n}"
 },
 {
  "id": 1026,
  "pro": true,
  "topic": "stack",
  "title": "أيام حتى يوم أدفأ",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "dailyTemperatures",
  "desc": "لكل يوم أعد عدد الأيام حتى تأتي درجة أعلى، أو 0.",
  "hint": "احتفظ بالأيام التي ما زالت تنتظر.",
  "explain": [
   "مكدس يحمل مواضع بلا إجابة.",
   "درجة اليوم تحل كل من هو أبرد منها في قمة المكدس.",
   "كل موضع يدخل ويخرج مرة: O(n)."
  ],
  "exs": [
   {
    "i": "dailyTemperatures([73,74,75,71,69,72,76,73])",
    "o": "[1,1,4,2,1,1,0,0]"
   }
  ],
  "code": "function dailyTemperatures(temps) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      73,
      74,
      75,
      71,
      69,
      72,
      76,
      73
     ]
    ],
    "e": [
     1,
     1,
     4,
     2,
     1,
     1,
     0,
     0
    ]
   },
   {
    "a": [
     [
      30,
      40,
      50
     ]
    ],
    "e": [
     1,
     1,
     0
    ]
   },
   {
    "a": [
     [
      50,
      50,
      50
     ]
    ],
    "e": [
     0,
     0,
     0
    ]
   },
   {
    "a": [
     [
      90,
      80,
      95
     ]
    ],
    "e": [
     2,
     1,
     0
    ]
   }
  ],
  "sol": "function dailyTemperatures(temps) {\n  const out = temps.map(() => 0), st = [];\n  temps.forEach((t, i) => {\n    while (st.length && temps[st[st.length - 1]] < t) {\n      const j = st.pop();\n      out[j] = i - j;\n    }\n    st.push(i);\n  });\n  return out;\n}"
 },
 {
  "id": 1027,
  "pro": true,
  "topic": "stack",
  "title": "العنصر الأكبر التالي دائرياً",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "nextGreaterCircular",
  "desc": "المصفوفة دائرية. لكل عنصر أعد أول عنصر أكبر منه بعده، أو ‎-1.",
  "hint": "مرّ على المصفوفة مرتين.",
  "explain": [
   "نفس فكرة المكدس.",
   "نمر 2n مرة ونستخدم الباقي.",
   "نضيف المواضع في الدورة الأولى فقط."
  ],
  "exs": [
   {
    "i": "nextGreaterCircular([1,2,1])",
    "o": "[2,-1,2]"
   }
  ],
  "code": "function nextGreaterCircular(nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      1,
      2,
      1
     ]
    ],
    "e": [
     2,
     -1,
     2
    ]
   },
   {
    "a": [
     [
      1,
      2,
      3,
      4,
      3
     ]
    ],
    "e": [
     2,
     3,
     4,
     -1,
     4
    ]
   },
   {
    "a": [
     [
      5
     ]
    ],
    "e": [
     -1
    ]
   },
   {
    "a": [
     [
      3,
      1,
      2
     ]
    ],
    "e": [
     -1,
     2,
     3
    ]
   }
  ],
  "sol": "function nextGreaterCircular(nums) {\n  const n = nums.length, out = Array(n).fill(-1), st = [];\n  for (let i = 0; i < 2 * n; i++) {\n    while (st.length && nums[st[st.length - 1]] < nums[i % n])\n      out[st.pop()] = nums[i % n];\n    if (i < n) st.push(i);\n  }\n  return out;\n}"
 },
 {
  "id": 1028,
  "pro": true,
  "topic": "stack",
  "title": "تبسيط المسار",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "simplifyPath",
  "desc": "بسّط مساراً بأسلوب Unix: <code>.</code> الحالي و<code>..</code> الأب، وتُدمج الشرطات المتكررة.",
  "hint": "قسّم على /.",
  "explain": [
   "كل جزء إما اسم أو . أو .. أو فارغ.",
   ".. تحذف من قمة المكدس.",
   "نجمع الباقي بشرطة."
  ],
  "exs": [
   {
    "i": "simplifyPath(\"/home//foo/\")",
    "o": "\"/home/foo\""
   }
  ],
  "code": "function simplifyPath(path) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     "/home//foo/"
    ],
    "e": "/home/foo"
   },
   {
    "a": [
     "/../"
    ],
    "e": "/"
   },
   {
    "a": [
     "/a/./b/../../c/"
    ],
    "e": "/c"
   },
   {
    "a": [
     "/.../a"
    ],
    "e": "/.../a"
   }
  ],
  "sol": "function simplifyPath(path) {\n  const st = [];\n  for (const part of path.split('/')) {\n    if (part === '..') st.pop();\n    else if (part && part !== '.') st.push(part);\n  }\n  return '/' + st.join('/');\n}"
 },
 {
  "id": 1029,
  "pro": true,
  "topic": "stack",
  "title": "أكبر مستطيل في المدرج",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "largestRectangle",
  "desc": "أعمدة عرض كل منها 1. أعد مساحة أكبر مستطيل داخلها.",
  "hint": "متى يتوقف عمود عن التمدد يميناً؟",
  "explain": [
   "مكدس بارتفاعات متزايدة.",
   "عند عمود أقصر نغلق الأعلى منه ونحسب مساحته.",
   "نضيف صفراً في النهاية لإغلاق الباقي."
  ],
  "exs": [
   {
    "i": "largestRectangle([2,1,5,6,2,3])",
    "o": "10"
   }
  ],
  "code": "function largestRectangle(heights) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      2,
      1,
      5,
      6,
      2,
      3
     ]
    ],
    "e": 10
   },
   {
    "a": [
     [
      2,
      4
     ]
    ],
    "e": 4
   },
   {
    "a": [
     []
    ],
    "e": 0
   },
   {
    "a": [
     [
      3,
      3,
      3
     ]
    ],
    "e": 9
   },
   {
    "a": [
     [
      6,
      2,
      5,
      4,
      5,
      1,
      6
     ]
    ],
    "e": 12
   }
  ],
  "sol": "function largestRectangle(heights) {\n  const h = [...heights, 0], st = [];\n  let best = 0;\n  for (let i = 0; i < h.length; i++) {\n    while (st.length && h[st[st.length - 1]] >= h[i]) {\n      const top = st.pop();\n      const width = st.length ? i - st[st.length - 1] - 1 : i;\n      best = Math.max(best, h[top] * width);\n    }\n    st.push(i);\n  }\n  return best;\n}"
 },
 {
  "id": 1030,
  "pro": true,
  "topic": "search",
  "title": "أول وآخر موضع",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "searchRange",
  "desc": "في مصفوفة مرتبة أعد <code>[أول موضع، آخر موضع]</code> للهدف، أو <code>[-1,-1]</code>. استهدف O(log n).",
  "hint": "ابحث عن أول عنصر ≥ الهدف.",
  "explain": [
   "دالة تعيد أول موضع قيمته ≥ x.",
   "البداية هي نتيجتها للهدف.",
   "النهاية هي نتيجتها لـ target+1 ناقص 1 (للأعداد الصحيحة)."
  ],
  "exs": [
   {
    "i": "searchRange([5,7,7,8,8,10], 8)",
    "o": "[3,4]"
   }
  ],
  "code": "function searchRange(nums, target) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      5,
      7,
      7,
      8,
      8,
      10
     ],
     8
    ],
    "e": [
     3,
     4
    ]
   },
   {
    "a": [
     [
      5,
      7,
      7,
      8,
      8,
      10
     ],
     6
    ],
    "e": [
     -1,
     -1
    ]
   },
   {
    "a": [
     [],
     0
    ],
    "e": [
     -1,
     -1
    ]
   },
   {
    "a": [
     [
      2,
      2,
      2
     ],
     2
    ],
    "e": [
     0,
     2
    ]
   }
  ],
  "sol": "function searchRange(nums, target) {\n  const lower = x => {\n    let lo = 0, hi = nums.length;\n    while (lo < hi) {\n      const m = (lo + hi) >> 1;\n      if (nums[m] < x) lo = m + 1; else hi = m;\n    }\n    return lo;\n  };\n  const start = lower(target);\n  return nums[start] === target ? [start, lower(target + 1) - 1] : [-1, -1];\n}"
 },
 {
  "id": 1031,
  "pro": true,
  "topic": "search",
  "title": "أصغر عنصر بعد التدوير",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "findMin",
  "desc": "مصفوفة مرتبة بلا تكرار ثم أديرت. أعد أصغر عنصر.",
  "hint": "قارن الأوسط بالأخير.",
  "explain": [
   "إذا كان الأوسط أكبر من الأخير فالأصغر على اليمين.",
   "وإلا فهو على اليسار أو الأوسط نفسه."
  ],
  "exs": [
   {
    "i": "findMin([3,4,5,1,2])",
    "o": "1"
   }
  ],
  "code": "function findMin(nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      3,
      4,
      5,
      1,
      2
     ]
    ],
    "e": 1
   },
   {
    "a": [
     [
      4,
      5,
      6,
      7,
      0,
      1,
      2
     ]
    ],
    "e": 0
   },
   {
    "a": [
     [
      11,
      13,
      15,
      17
     ]
    ],
    "e": 11
   },
   {
    "a": [
     [
      2,
      1
     ]
    ],
    "e": 1
   }
  ],
  "sol": "function findMin(nums) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo < hi) {\n    const m = (lo + hi) >> 1;\n    if (nums[m] > nums[hi]) lo = m + 1; else hi = m;\n  }\n  return nums[lo];\n}"
 },
 {
  "id": 1032,
  "pro": true,
  "topic": "search",
  "title": "الجذر التربيعي الصحيح",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "intSqrt",
  "desc": "أعد الجزء الصحيح من الجذر التربيعي بدون Math.sqrt أو **0.5.",
  "hint": "ابحث ثنائياً عن أكبر r مربعه لا يتجاوز x.",
  "explain": [
   "المجال من 0 إلى x.",
   "الشرط r*r ≤ x يتغير مرة واحدة.",
   "نأخذ آخر قيمة صحيحة."
  ],
  "exs": [
   {
    "i": "intSqrt(8)",
    "o": "2"
   }
  ],
  "code": "function intSqrt(x) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     8
    ],
    "e": 2
   },
   {
    "a": [
     4
    ],
    "e": 2
   },
   {
    "a": [
     0
    ],
    "e": 0
   },
   {
    "a": [
     1
    ],
    "e": 1
   },
   {
    "a": [
     2147395600
    ],
    "e": 46340
   }
  ],
  "sol": "function intSqrt(x) {\n  let lo = 0, hi = x;\n  while (lo < hi) {\n    const m = Math.ceil((lo + hi) / 2);\n    if (m * m <= x) lo = m; else hi = m - 1;\n  }\n  return lo;\n}"
 },
 {
  "id": 1033,
  "pro": true,
  "topic": "search",
  "title": "أبطأ سرعة كافية",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "minEatingSpeed",
  "desc": "تأكل بسرعة k حبة في الساعة، ومن كومة واحدة في كل ساعة. أعد أصغر k تنهي كل الأكوام خلال hours.",
  "hint": "الإجابة نفسها قابلة للبحث الثنائي.",
  "explain": [
   "كلما زادت السرعة قل الوقت.",
   "نبحث بين 1 وأكبر كومة.",
   "الساعات = مجموع تقريب (الكومة ÷ k) للأعلى."
  ],
  "exs": [
   {
    "i": "minEatingSpeed([3,6,7,11], 8)",
    "o": "4"
   }
  ],
  "code": "function minEatingSpeed(piles, hours) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      3,
      6,
      7,
      11
     ],
     8
    ],
    "e": 4
   },
   {
    "a": [
     [
      30,
      11,
      23,
      4,
      20
     ],
     5
    ],
    "e": 30
   },
   {
    "a": [
     [
      30,
      11,
      23,
      4,
      20
     ],
     6
    ],
    "e": 23
   },
   {
    "a": [
     [
      1000000000
     ],
     2
    ],
    "e": 500000000
   }
  ],
  "sol": "function minEatingSpeed(piles, hours) {\n  let lo = 1, hi = Math.max(...piles);\n  while (lo < hi) {\n    const k = Math.floor((lo + hi) / 2);\n    const need = piles.reduce((s, p) => s + Math.ceil(p / k), 0);\n    if (need <= hours) hi = k; else lo = k + 1;\n  }\n  return lo;\n}"
 },
 {
  "id": 1034,
  "pro": true,
  "topic": "search",
  "title": "البحث في مصفوفة مرتبة ثنائية",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "searchMatrix",
  "desc": "كل صف مرتب، وأول كل صف أكبر من آخر الصف السابق. هل الهدف موجود؟",
  "hint": "تعامل معها كمصفوفة واحدة.",
  "explain": [
   "الموضع i يقابل الصف i÷cols والعمود i%cols.",
   "ثم بحث ثنائي عادي."
  ],
  "exs": [
   {
    "i": "searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3)",
    "o": "true"
   }
  ],
  "code": "function searchMatrix(matrix, target) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       1,
       3,
       5,
       7
      ],
      [
       10,
       11,
       16,
       20
      ],
      [
       23,
       30,
       34,
       60
      ]
     ],
     3
    ],
    "e": true
   },
   {
    "a": [
     [
      [
       1,
       3,
       5,
       7
      ],
      [
       10,
       11,
       16,
       20
      ]
     ],
     13
    ],
    "e": false
   },
   {
    "a": [
     [
      [
       1
      ]
     ],
     1
    ],
    "e": true
   },
   {
    "a": [
     [],
     5
    ],
    "e": false
   }
  ],
  "sol": "function searchMatrix(matrix, target) {\n  const cols = matrix[0] ? matrix[0].length : 0;\n  let lo = 0, hi = matrix.length * cols - 1;\n  while (lo <= hi) {\n    const m = (lo + hi) >> 1, v = matrix[Math.floor(m / cols)][m % cols];\n    if (v === target) return true;\n    if (v < target) lo = m + 1; else hi = m - 1;\n  }\n  return false;\n}"
 },
 {
  "id": 1035,
  "pro": true,
  "topic": "recursion",
  "title": "كل التبديلات",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "permute",
  "desc": "أعد كل ترتيبات العناصر (الأعداد فريدة)، بترتيب اختيار العناصر من اليسار.",
  "hint": "اختر عنصراً ثم رتّب الباقي.",
  "explain": [
   "لكل عنصر نجعله الأول.",
   "نستدعي الدالة على الباقي.",
   "الحالة الأساسية: مصفوفة فارغة لها ترتيب واحد."
  ],
  "exs": [
   {
    "i": "permute([1,2,3])",
    "o": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
   }
  ],
  "code": "function permute(nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      1,
      2,
      3
     ]
    ],
    "e": [
     [
      1,
      2,
      3
     ],
     [
      1,
      3,
      2
     ],
     [
      2,
      1,
      3
     ],
     [
      2,
      3,
      1
     ],
     [
      3,
      1,
      2
     ],
     [
      3,
      2,
      1
     ]
    ]
   },
   {
    "a": [
     [
      0,
      1
     ]
    ],
    "e": [
     [
      0,
      1
     ],
     [
      1,
      0
     ]
    ]
   },
   {
    "a": [
     [
      7
     ]
    ],
    "e": [
     [
      7
     ]
    ]
   }
  ],
  "sol": "function permute(nums) {\n  if (!nums.length) return [[]];\n  return nums.flatMap((n, i) =>\n    permute([...nums.slice(0, i), ...nums.slice(i + 1)]).map(rest => [n, ...rest]));\n}"
 },
 {
  "id": 1036,
  "pro": true,
  "topic": "recursion",
  "title": "كل المجموعات الجزئية",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "subsets",
  "desc": "أعد كل المجموعات الجزئية. ابدأ بالفارغة، ثم كلما أضفت عنصراً جديداً أضفه إلى نسخ من كل المجموعات السابقة بترتيبها.",
  "hint": "كل عنصر يضاعف عدد المجموعات.",
  "explain": [
   "نبدأ بمجموعة فارغة.",
   "لكل عنصر ننسخ كل الموجود ونضيف العنصر.",
   "العدد النهائي 2 أس n."
  ],
  "exs": [
   {
    "i": "subsets([1,2,3])",
    "o": "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]"
   }
  ],
  "code": "function subsets(nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      1,
      2,
      3
     ]
    ],
    "e": [
     [],
     [
      1
     ],
     [
      2
     ],
     [
      1,
      2
     ],
     [
      3
     ],
     [
      1,
      3
     ],
     [
      2,
      3
     ],
     [
      1,
      2,
      3
     ]
    ]
   },
   {
    "a": [
     [
      0
     ]
    ],
    "e": [
     [],
     [
      0
     ]
    ]
   },
   {
    "a": [
     []
    ],
    "e": [
     []
    ]
   }
  ],
  "sol": "function subsets(nums) {\n  return nums.reduce((all, n) => all.concat(all.map(s => [...s, n])), [[]]);\n}"
 },
 {
  "id": 1037,
  "pro": true,
  "topic": "recursion",
  "title": "مجموعات تبلغ الهدف",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "combinationSum",
  "desc": "أعداد موجبة فريدة ومرتبة تصاعدياً، ويمكن تكرار استخدامها. أعد كل المجموعات التي مجموعها target، كل منها تصاعدية وبترتيب الاكتشاف.",
  "hint": "لا تعد إلى عنصر سابق.",
  "explain": [
   "Backtracking مع موضع بداية.",
   "نسمح بإعادة العنصر الحالي.",
   "نتوقف عندما يتجاوز العنصر المتبقي."
  ],
  "exs": [
   {
    "i": "combinationSum([2,3,6,7], 7)",
    "o": "[[2,2,3],[7]]"
   }
  ],
  "code": "function combinationSum(candidates, target) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      2,
      3,
      6,
      7
     ],
     7
    ],
    "e": [
     [
      2,
      2,
      3
     ],
     [
      7
     ]
    ]
   },
   {
    "a": [
     [
      2,
      3,
      5
     ],
     8
    ],
    "e": [
     [
      2,
      2,
      2,
      2
     ],
     [
      2,
      3,
      3
     ],
     [
      3,
      5
     ]
    ]
   },
   {
    "a": [
     [
      2
     ],
     1
    ],
    "e": []
   }
  ],
  "sol": "function combinationSum(candidates, target) {\n  const out = [];\n  (function go(start, left, path) {\n    if (left === 0) return out.push(path);\n    for (let i = start; i < candidates.length && candidates[i] <= left; i++)\n      go(i, left - candidates[i], [...path, candidates[i]]);\n  })(0, target, []);\n  return out;\n}"
 },
 {
  "id": 1038,
  "pro": true,
  "topic": "dp",
  "title": "سارق البيوت",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "rob",
  "desc": "لا يمكن أخذ بيتين متجاورين. أعد أكبر مجموع.",
  "hint": "عند كل بيت: تأخذه أو تتركه.",
  "explain": [
   "أفضل حل هنا = الأكبر بين تركه، أو أخذه مع أفضل ما قبل السابق.",
   "نحتاج متغيرين فقط."
  ],
  "exs": [
   {
    "i": "rob([1,2,3,1])",
    "o": "4"
   }
  ],
  "code": "function rob(houses) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      1,
      2,
      3,
      1
     ]
    ],
    "e": 4
   },
   {
    "a": [
     [
      2,
      7,
      9,
      3,
      1
     ]
    ],
    "e": 12
   },
   {
    "a": [
     []
    ],
    "e": 0
   },
   {
    "a": [
     [
      2,
      1,
      1,
      2
     ]
    ],
    "e": 4
   }
  ],
  "sol": "function rob(houses) {\n  let prev = 0, best = 0;\n  for (const h of houses) [prev, best] = [best, Math.max(best, prev + h)];\n  return best;\n}"
 },
 {
  "id": 1039,
  "pro": true,
  "topic": "dp",
  "title": "أطول تسلسل متزايد",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "lengthOfLIS",
  "desc": "أعد طول أطول تسلسل متزايد تماماً (لا يشترط الاتصال).",
  "hint": "ما أطول تسلسل ينتهي عند كل عنصر؟",
  "explain": [
   "len[i] تبدأ بـ 1.",
   "ننظر لكل عنصر سابق أصغر منه.",
   "الإجابة أكبر قيمة. التعقيد O(n²)."
  ],
  "exs": [
   {
    "i": "lengthOfLIS([10,9,2,5,3,7,101,18])",
    "o": "4"
   }
  ],
  "code": "function lengthOfLIS(nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      10,
      9,
      2,
      5,
      3,
      7,
      101,
      18
     ]
    ],
    "e": 4
   },
   {
    "a": [
     [
      0,
      1,
      0,
      3,
      2,
      3
     ]
    ],
    "e": 4
   },
   {
    "a": [
     [
      7,
      7,
      7
     ]
    ],
    "e": 1
   },
   {
    "a": [
     []
    ],
    "e": 0
   }
  ],
  "sol": "function lengthOfLIS(nums) {\n  const len = nums.map(() => 1);\n  for (let i = 1; i < nums.length; i++)\n    for (let j = 0; j < i; j++)\n      if (nums[j] < nums[i]) len[i] = Math.max(len[i], len[j] + 1);\n  return Math.max(0, ...len);\n}"
 },
 {
  "id": 1040,
  "pro": true,
  "topic": "dp",
  "title": "مسافة التحرير",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "editDistance",
  "desc": "أعد أقل عدد من عمليات الإضافة أو الحذف أو الاستبدال لتحويل a إلى b.",
  "hint": "جدول لبادئات النصين.",
  "explain": [
   "الصف الأول والعمود الأول هما طول البادئة.",
   "إذا تساوى الحرفان ننقل القطر.",
   "وإلا 1 + أصغر الجيران الثلاثة."
  ],
  "exs": [
   {
    "i": "editDistance(\"horse\", \"ros\")",
    "o": "3"
   }
  ],
  "code": "function editDistance(a, b) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     "horse",
     "ros"
    ],
    "e": 3
   },
   {
    "a": [
     "intention",
     "execution"
    ],
    "e": 5
   },
   {
    "a": [
     "",
     "abc"
    ],
    "e": 3
   },
   {
    "a": [
     "same",
     "same"
    ],
    "e": 0
   }
  ],
  "sol": "function editDistance(a, b) {\n  let row = Array.from({ length: b.length + 1 }, (_, j) => j);\n  for (let i = 1; i <= a.length; i++) {\n    const next = [i];\n    for (let j = 1; j <= b.length; j++)\n      next[j] = a[i - 1] === b[j - 1] ? row[j - 1]\n        : 1 + Math.min(row[j - 1], row[j], next[j - 1]);\n    row = next;\n  }\n  return row[b.length];\n}"
 },
 {
  "id": 1041,
  "pro": true,
  "topic": "grid",
  "title": "تدوير الصورة",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "rotateMatrix",
  "desc": "أعد المصفوفة المربعة مدارة 90 درجة مع عقارب الساعة.",
  "hint": "العمود يصبح صفاً.",
  "explain": [
   "الصف i الجديد هو العمود i القديم.",
   "نقرأه من الأسفل للأعلى."
  ],
  "exs": [
   {
    "i": "rotateMatrix([[1,2],[3,4]])",
    "o": "[[3,1],[4,2]]"
   }
  ],
  "code": "function rotateMatrix(m) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       1,
       2
      ],
      [
       3,
       4
      ]
     ]
    ],
    "e": [
     [
      3,
      1
     ],
     [
      4,
      2
     ]
    ]
   },
   {
    "a": [
     [
      [
       1,
       2,
       3
      ],
      [
       4,
       5,
       6
      ],
      [
       7,
       8,
       9
      ]
     ]
    ],
    "e": [
     [
      7,
      4,
      1
     ],
     [
      8,
      5,
      2
     ],
     [
      9,
      6,
      3
     ]
    ]
   },
   {
    "a": [
     [
      [
       5
      ]
     ]
    ],
    "e": [
     [
      5
     ]
    ]
   }
  ],
  "sol": "function rotateMatrix(m) {\n  return m.map((_, i) => m.map(row => row[i]).reverse());\n}"
 },
 {
  "id": 1042,
  "pro": true,
  "topic": "grid",
  "title": "البرتقال المتعفن",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "orangesRotting",
  "desc": "0 فارغ، 1 سليم، 2 متعفن. كل دقيقة ينتقل العفن للجيران الأربعة. أعد الدقائق حتى لا يبقى سليم، أو ‎-1.",
  "hint": "ابدأ من كل المتعفن معاً.",
  "explain": [
   "BFS متعدد المصادر.",
   "كل طبقة تمثل دقيقة.",
   "إن بقي سليم في النهاية نعيد -1."
  ],
  "exs": [
   {
    "i": "orangesRotting([[2,1,1],[1,1,0],[0,1,1]])",
    "o": "4"
   }
  ],
  "code": "function orangesRotting(grid) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       2,
       1,
       1
      ],
      [
       1,
       1,
       0
      ],
      [
       0,
       1,
       1
      ]
     ]
    ],
    "e": 4
   },
   {
    "a": [
     [
      [
       2,
       1,
       1
      ],
      [
       0,
       1,
       1
      ],
      [
       1,
       0,
       1
      ]
     ]
    ],
    "e": -1
   },
   {
    "a": [
     [
      [
       0,
       2
      ]
     ]
    ],
    "e": 0
   },
   {
    "a": [
     [
      [
       2,
       1,
       2
      ]
     ]
    ],
    "e": 1
   }
  ],
  "sol": "function orangesRotting(grid) {\n  const g = grid.map(r => [...r]);\n  let queue = [], fresh = 0, minutes = 0;\n  g.forEach((r, i) => r.forEach((v, j) => { if (v === 2) queue.push([i, j]); if (v === 1) fresh++; }));\n  while (queue.length && fresh) {\n    const next = [];\n    for (const [i, j] of queue)\n      for (const [x, y] of [[i+1, j], [i-1, j], [i, j+1], [i, j-1]])\n        if (g[x] && g[x][y] === 1) { g[x][y] = 2; fresh--; next.push([x, y]); }\n    queue = next;\n    minutes++;\n  }\n  return fresh ? -1 : minutes;\n}"
 },
 {
  "id": 1043,
  "pro": true,
  "topic": "grid",
  "title": "هل يمكن إنهاء المقررات؟",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "canFinish",
  "desc": "المقررات من 0 إلى n-1. الزوج <code>[a,b]</code> يعني أن a يتطلب b. هل يمكن إنهاؤها كلها؟",
  "hint": "المشكلة هي وجود دائرة.",
  "explain": [
   "نحسب عدد المتطلبات لكل مقرر.",
   "نبدأ بما لا متطلب له وننقص من يعتمد عليه.",
   "إذا أنهينا n فلا توجد دائرة."
  ],
  "exs": [
   {
    "i": "canFinish(2, [[1,0]])",
    "o": "true"
   }
  ],
  "code": "function canFinish(n, prerequisites) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     2,
     [
      [
       1,
       0
      ]
     ]
    ],
    "e": true
   },
   {
    "a": [
     2,
     [
      [
       1,
       0
      ],
      [
       0,
       1
      ]
     ]
    ],
    "e": false
   },
   {
    "a": [
     5,
     [
      [
       1,
       0
      ],
      [
       2,
       1
      ],
      [
       3,
       2
      ],
      [
       4,
       3
      ]
     ]
    ],
    "e": true
   },
   {
    "a": [
     3,
     [
      [
       0,
       1
      ],
      [
       1,
       2
      ],
      [
       2,
       0
      ]
     ]
    ],
    "e": false
   },
   {
    "a": [
     3,
     []
    ],
    "e": true
   }
  ],
  "sol": "function canFinish(n, prerequisites) {\n  const need = Array(n).fill(0), next = Array.from({ length: n }, () => []);\n  for (const [a, b] of prerequisites) { need[a]++; next[b].push(a); }\n  const ready = need.map((v, i) => v ? -1 : i).filter(i => i >= 0);\n  for (let i = 0; i < ready.length; i++)\n    for (const c of next[ready[i]])\n      if (--need[c] === 0) ready.push(c);\n  return ready.length === n;\n}"
 },
 {
  "id": 1044,
  "pro": true,
  "topic": "greedy",
  "title": "هل تصل للنهاية؟",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "canJump",
  "desc": "كل رقم أقصى قفزة من موضعه. هل تصل إلى آخر موضع بدءاً من الأول؟",
  "hint": "تتبع أبعد موضع يمكن بلوغه.",
  "explain": [
   "نمر من اليسار.",
   "إذا تجاوز الموضع أبعد ما يمكن بلوغه نفشل.",
   "وإلا نحدث الأبعد."
  ],
  "exs": [
   {
    "i": "canJump([2,3,1,1,4])",
    "o": "true"
   }
  ],
  "code": "function canJump(nums) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      2,
      3,
      1,
      1,
      4
     ]
    ],
    "e": true
   },
   {
    "a": [
     [
      3,
      2,
      1,
      0,
      4
     ]
    ],
    "e": false
   },
   {
    "a": [
     [
      0
     ]
    ],
    "e": true
   },
   {
    "a": [
     [
      2,
      0,
      0
     ]
    ],
    "e": true
   },
   {
    "a": [
     [
      1,
      0,
      1
     ]
    ],
    "e": false
   }
  ],
  "sol": "function canJump(nums) {\n  let reach = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (i > reach) return false;\n    reach = Math.max(reach, i + nums[i]);\n  }\n  return true;\n}"
 },
 {
  "id": 1045,
  "pro": true,
  "topic": "greedy",
  "title": "أفضل وقت للبيع والشراء",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "maxProfit",
  "desc": "شراء مرة واحدة ثم بيع مرة واحدة لاحقاً. أعد أكبر ربح أو 0.",
  "hint": "احتفظ بأرخص سعر مر عليك.",
  "explain": [
   "أرخص سعر حتى الآن.",
   "الربح لو بعنا اليوم.",
   "نحفظ الأكبر."
  ],
  "exs": [
   {
    "i": "maxProfit([7,1,5,3,6,4])",
    "o": "5"
   }
  ],
  "code": "function maxProfit(prices) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      7,
      1,
      5,
      3,
      6,
      4
     ]
    ],
    "e": 5
   },
   {
    "a": [
     [
      7,
      6,
      4,
      3,
      1
     ]
    ],
    "e": 0
   },
   {
    "a": [
     []
    ],
    "e": 0
   },
   {
    "a": [
     [
      2,
      4,
      1
     ]
    ],
    "e": 2
   }
  ],
  "sol": "function maxProfit(prices) {\n  let low = Infinity, best = 0;\n  for (const p of prices) {\n    low = Math.min(low, p);\n    best = Math.max(best, p - low);\n  }\n  return best;\n}"
 },
 {
  "id": 1046,
  "pro": true,
  "topic": "greedy",
  "title": "أقل عدد من القاعات",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "minMeetingRooms",
  "desc": "كل اجتماع <code>[بداية، نهاية]</code>. القاعة تتاح عند لحظة النهاية. أعد أقل عدد قاعات.",
  "hint": "افصل البدايات عن النهايات ورتبها.",
  "explain": [
   "نرتب البدايات والنهايات كلاً على حدة.",
   "إذا بدأ اجتماع قبل أقرب نهاية نحتاج قاعة.",
   "وإلا نعيد استخدام قاعة."
  ],
  "exs": [
   {
    "i": "minMeetingRooms([[0,30],[5,10],[15,20]])",
    "o": "2"
   }
  ],
  "code": "function minMeetingRooms(meetings) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       0,
       30
      ],
      [
       5,
       10
      ],
      [
       15,
       20
      ]
     ]
    ],
    "e": 2
   },
   {
    "a": [
     [
      [
       7,
       10
      ],
      [
       2,
       4
      ]
     ]
    ],
    "e": 1
   },
   {
    "a": [
     [
      [
       1,
       5
      ],
      [
       5,
       9
      ]
     ]
    ],
    "e": 1
   },
   {
    "a": [
     []
    ],
    "e": 0
   },
   {
    "a": [
     [
      [
       1,
       10
      ],
      [
       2,
       9
      ],
      [
       3,
       8
      ]
     ]
    ],
    "e": 3
   }
  ],
  "sol": "function minMeetingRooms(meetings) {\n  const starts = meetings.map(m => m[0]).sort((a, b) => a - b);\n  const ends = meetings.map(m => m[1]).sort((a, b) => a - b);\n  let rooms = 0, free = 0;\n  for (const s of starts) {\n    if (s < ends[free]) rooms++; else free++;\n  }\n  return rooms;\n}"
 },
 {
  "id": 1047,
  "pro": true,
  "topic": "greedy",
  "title": "أقل حذف لمنع التداخل",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "eraseOverlap",
  "desc": "أعد أقل عدد فترات تحذفها حتى لا تتداخل البقية (التلامس مسموح).",
  "hint": "أي فترة تترك أكبر مساحة لما بعدها؟",
  "explain": [
   "نرتب حسب النهاية.",
   "نبقي الفترة إذا بدأت بعد نهاية آخر مُبقاة.",
   "وإلا نعدها محذوفة."
  ],
  "exs": [
   {
    "i": "eraseOverlap([[1,2],[2,3],[3,4],[1,3]])",
    "o": "1"
   }
  ],
  "code": "function eraseOverlap(intervals) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       1,
       2
      ],
      [
       2,
       3
      ],
      [
       3,
       4
      ],
      [
       1,
       3
      ]
     ]
    ],
    "e": 1
   },
   {
    "a": [
     [
      [
       1,
       2
      ],
      [
       1,
       2
      ],
      [
       1,
       2
      ]
     ]
    ],
    "e": 2
   },
   {
    "a": [
     [
      [
       1,
       2
      ],
      [
       2,
       3
      ]
     ]
    ],
    "e": 0
   },
   {
    "a": [
     [
      [
       1,
       100
      ],
      [
       11,
       22
      ],
      [
       1,
       11
      ],
      [
       2,
       12
      ]
     ]
    ],
    "e": 2
   }
  ],
  "sol": "function eraseOverlap(intervals) {\n  let end = -Infinity, removed = 0;\n  for (const [s, e] of [...intervals].sort((a, b) => a[1] - b[1])) {\n    if (s >= end) end = e; else removed++;\n  }\n  return removed;\n}"
 },
 {
  "id": 1048,
  "pro": true,
  "topic": "design",
  "title": "مكدس بأصغر قيمة",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "minStack",
  "desc": "العمليات: <code>[\"push\",x]</code> و<code>[\"pop\"]</code> و<code>[\"min\"]</code>. أعد نتائج min بالترتيب، واجعل كل عملية O(1).",
  "hint": "احفظ مع كل عنصر أصغر ما تحته.",
  "explain": [
   "كل خانة تحمل القيمة وأصغر قيمة حتى مستواها.",
   "pop يزيل الاثنين معاً.",
   "min تقرأ القمة."
  ],
  "exs": [
   {
    "i": "minStack([[\"push\",-2],[\"push\",0],[\"push\",-3],[\"min\"],[\"pop\"],[\"min\"]])",
    "o": "[-3,-2]"
   }
  ],
  "code": "function minStack(ops) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       "push",
       -2
      ],
      [
       "push",
       0
      ],
      [
       "push",
       -3
      ],
      [
       "min"
      ],
      [
       "pop"
      ],
      [
       "min"
      ]
     ]
    ],
    "e": [
     -3,
     -2
    ]
   },
   {
    "a": [
     [
      [
       "push",
       5
      ],
      [
       "min"
      ],
      [
       "push",
       5
      ],
      [
       "pop"
      ],
      [
       "min"
      ]
     ]
    ],
    "e": [
     5,
     5
    ]
   },
   {
    "a": [
     []
    ],
    "e": []
   }
  ],
  "sol": "function minStack(ops) {\n  const st = [], out = [];\n  for (const [type, x] of ops) {\n    if (type === 'push') st.push([x, st.length ? Math.min(x, st[st.length - 1][1]) : x]);\n    else if (type === 'pop') st.pop();\n    else out.push(st[st.length - 1][1]);\n  }\n  return out;\n}"
 },
 {
  "id": 1049,
  "pro": true,
  "topic": "design",
  "title": "شجرة البادئات",
  "diff": "صعب",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "trie",
  "desc": "العمليات: <code>[\"insert\",w]</code> و<code>[\"search\",w]</code> (كلمة كاملة) و<code>[\"startsWith\",p]</code>. أعد نتائج البحث بالترتيب.",
  "hint": "كل عقدة خريطة من الحرف إلى عقدة.",
  "explain": [
   "نسير حرفاً حرفاً ونبني العقد.",
   "نضع علامة عند نهاية الكلمة.",
   "startsWith يكفيها وجود المسار."
  ],
  "exs": [
   {
    "i": "trie([[\"insert\",\"apple\"],[\"search\",\"apple\"],[\"search\",\"app\"],[\"startsWith\",\"app\"],[\"insert\",\"app\"],[\"search\",\"app\"]])",
    "o": "[true,false,true,true]"
   }
  ],
  "code": "function trie(ops) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       "insert",
       "apple"
      ],
      [
       "search",
       "apple"
      ],
      [
       "search",
       "app"
      ],
      [
       "startsWith",
       "app"
      ],
      [
       "insert",
       "app"
      ],
      [
       "search",
       "app"
      ]
     ]
    ],
    "e": [
     true,
     false,
     true,
     true
    ]
   },
   {
    "a": [
     [
      [
       "search",
       "a"
      ],
      [
       "startsWith",
       "a"
      ]
     ]
    ],
    "e": [
     false,
     false
    ]
   }
  ],
  "sol": "function trie(ops) {\n  const root = new Map(), END = Symbol(), out = [];\n  for (const [type, word] of ops) {\n    let node = root;\n    for (const ch of word) {\n      if (!node.has(ch)) {\n        if (type !== 'insert') { node = null; break; }\n        node.set(ch, new Map());\n      }\n      node = node.get(ch);\n    }\n    if (type === 'insert') node.set(END, true);\n    else out.push(!!node && (type === 'startsWith' || node.has(END)));\n  }\n  return out;\n}"
 },
 {
  "id": 1050,
  "pro": true,
  "topic": "design",
  "title": "عداد الطلبات",
  "diff": "متوسط",
  "xp": 0,
  "cat": "مقابلات",
  "icon": "fa-briefcase",
  "fn": "hitCounter",
  "desc": "العمليات: <code>[\"hit\",t]</code> و<code>[\"count\",t]</code> بأزمنة غير متناقصة. أعد عدد الطلبات خلال آخر windowSec ثانية (أي الأزمنة الأكبر من t - windowSec).",
  "hint": "احذف ما خرج من النافذة.",
  "explain": [
   "طابور بالأزمنة.",
   "عند count نتخطى القديم من الأمام.",
   "طول الباقي هو الجواب."
  ],
  "exs": [
   {
    "i": "hitCounter([[\"hit\",1],[\"hit\",2],[\"hit\",3],[\"count\",4],[\"hit\",300],[\"count\",300],[\"count\",301]], 300)",
    "o": "[3,4,3]"
   }
  ],
  "code": "function hitCounter(ops, windowSec) {\n  // اكتب هنا\n  \n}",
  "tests": [
   {
    "a": [
     [
      [
       "hit",
       1
      ],
      [
       "hit",
       2
      ],
      [
       "hit",
       3
      ],
      [
       "count",
       4
      ],
      [
       "hit",
       300
      ],
      [
       "count",
       300
      ],
      [
       "count",
       301
      ]
     ],
     300
    ],
    "e": [
     3,
     4,
     3
    ]
   },
   {
    "a": [
     [
      [
       "count",
       1
      ]
     ],
     10
    ],
    "e": [
     0
    ]
   },
   {
    "a": [
     [
      [
       "hit",
       1
      ],
      [
       "hit",
       1
      ],
      [
       "count",
       11
      ]
     ],
     10
    ],
    "e": [
     0
    ]
   }
  ],
  "sol": "function hitCounter(ops, windowSec) {\n  const times = [], out = [];\n  let head = 0;\n  for (const [type, t] of ops) {\n    if (type === 'hit') { times.push(t); continue; }\n    while (head < times.length && times[head] <= t - windowSec) head++;\n    out.push(times.length - head);\n  }\n  return out;\n}"
 }
];

// الحلول النموذجية للتحديات الأساسية (ميزة برو)
const BASE_SOLUTIONS = {
 "1": "function getType(v){ return typeof v; }",
 "2": "function classify(n){ return n>0?'موجب':n<0?'سالب':'صفر'; }",
 "3": "function countUp(n){ const r=[]; for(let i=1;i<=n;i++) r.push(i); return r; }",
 "4": "function greet(name){ return 'مرحباً '+name+'!'; }",
 "5": "function sum(a,b){ return a+b; }",
 "6": "function reverseStr(s){ return s.split('').reverse().join(''); }",
 "7": "function isEven(n){ return n%2===0; }",
 "8": "function sumArray(a){ return a.reduce((x,y)=>x+y,0); }",
 "9": "function maxNum(a){ return Math.max(...a); }",
 "10": "function isPalindrome(s){ return s===s.split('').reverse().join(''); }",
 "11": "function chunk(a,n){ const r=[]; for(let i=0;i<a.length;i+=n) r.push(a.slice(i,i+n)); return r; }",
 "12": "function removeFalsy(a){ return a.filter(Boolean); }",
 "13": "function findMissing(a){ const n=a.length+1; return n*(n+1)/2-a.reduce((x,y)=>x+y,0); }",
 "14": "function sortArr(a){ return [...a].sort((x,y)=>x-y); }",
 "15": "function intersect(a,b){ return a.filter(x=>b.includes(x)); }",
 "16": "function mergeArrays(a,b){ return [...new Set([...a,...b])]; }",
 "17": "function flattenArr(a){ return a.flat(Infinity); }",
 "18": "function isValidBrackets(s){ const m={')':'(',']':'[','}':'{'},st=[]; for(const c of s){ if('([{'.includes(c)) st.push(c); else if(m[c]){ if(st.pop()!==m[c]) return false; } } return st.length===0; }",
 "19": "function fibonacci(n){ let a=0,b=1; for(let i=0;i<n;i++) [a,b]=[b,a+b]; return a; }",
 "20": "function titleCase(s){ return s.split(' ').map(w=>w[0].toUpperCase()+w.slice(1)).join(' '); }",
 "21": "function wordCount(s){ return s.trim()?s.trim().split(/\\s+/).length:0; }",
 "22": "function isPrime(n){ if(n<2) return false; for(let i=2;i*i<=n;i++) if(n%i===0) return false; return true; }",
 "23": "function groupBy(a,fn){ const r={}; for(const x of a){ const k=fn(x); (r[k]=r[k]||[]).push(x); } return r; }",
 "24": "function rleEncode(s){ return (s.match(/(.)\\1*/g)||[]).map(g=>g[0]+g.length).join(''); }",
 "25": "function rotateArray(a,k){ k%=a.length; return k?[...a.slice(-k),...a.slice(0,-k)]:[...a]; }",
 "26": "function maxDepth(a){ return Array.isArray(a)?1+Math.max(0,...a.filter(Array.isArray).map(maxDepth)):0; }",
 "27": "function debounce(fn,delay){ let t; return function(...args){ clearTimeout(t); t=setTimeout(()=>fn(...args),delay); }; }",
 "28": "function deepClone(o){ if(o===null||typeof o!=='object') return o; const r=Array.isArray(o)?[]:{}; for(const k in o) r[k]=deepClone(o[k]); return r; }",
 "29": "function memoize(fn){ const c=new Map(); return function(...a){ const k=JSON.stringify(a); if(!c.has(k)) c.set(k,fn(...a)); return c.get(k); }; }",
 "30": "function bubbleSort(a){ a=[...a]; for(let i=0;i<a.length;i++) for(let j=0;j<a.length-1-i;j++) if(a[j]>a[j+1]) [a[j],a[j+1]]=[a[j+1],a[j]]; return a; }",
 "31": "function twoSum(a,t){ const m={}; for(let i=0;i<a.length;i++){ if(m[t-a[i]]!==undefined) return [m[t-a[i]],i]; m[a[i]]=i; } return []; }",
 "32": "function isAnagram(a,b){ return a.split('').sort().join('')===b.split('').sort().join(''); }",
 "33": "function longestCommonPrefix(w){ let p=w[0]||''; for(const x of w) while(!x.startsWith(p)) p=p.slice(0,-1); return p; }",
 "34": "function romanToInt(s){ const v={I:1,V:5,X:10,L:50,C:100,D:500,M:1000}; let t=0; for(let i=0;i<s.length;i++){ const c=v[s[i]],n=v[s[i+1]]||0; t+=c<n?-c:c; } return t; }",
 "35": "function quickSort(a){ if(a.length<2) return a; const [p,...r]=a; return [...quickSort(r.filter(x=>x<p)),p,...quickSort(r.filter(x=>x>=p))]; }",
 "36": "function maxSumSubarray(a,k){ let s=0; for(let i=0;i<k;i++) s+=a[i]; let m=s; for(let i=k;i<a.length;i++){ s+=a[i]-a[i-k]; m=Math.max(m,s); } return m; }",
 "37": "function maxSubarraySum(a){ let cur=a[0],best=a[0]; for(let i=1;i<a.length;i++){ cur=Math.max(a[i],cur+a[i]); best=Math.max(best,cur); } return best; }",
 "38": "function coinChange(c,amt){ const dp=Array(amt+1).fill(Infinity); dp[0]=0; for(let i=1;i<=amt;i++) for(const x of c) if(x<=i) dp[i]=Math.min(dp[i],dp[i-x]+1); return dp[amt]===Infinity?-1:dp[amt]; }",
 "39": "function pascalTriangle(n){ const r=[]; for(let i=0;i<n;i++){ const row=[1]; for(let j=1;j<i;j++) row.push(r[i-1][j-1]+r[i-1][j]); if(i>0) row.push(1); r.push(row); } return r; }",
 "40": "function delay(ms){ return new Promise(r=>setTimeout(r,ms)); }",
 "41": "const wait=ms=>new Promise(r=>setTimeout(r,ms)); async function fetchUser(id){ await wait(100); return {id,name:'User '+id}; }",
 "42": "function processData(n){ return Promise.resolve(n).then(v=>v*2).then(v=>v+10).then(v=>String(v)); }",
 "43": "async function safeFetch(fn){ try{ return {data:await fn(),error:null}; }catch(e){ return {data:null,error:e.message||e}; } }",
 "44": "async function retry(fn,n){ try{ return await fn(); }catch(e){ if(n<=1) throw e; return retry(fn,n-1); } }",
 "45": "async function runSequential(fns){ const r=[]; for(const f of fns) r.push(await f()); return r; }",
 "46": "function createObservable(){ const subs=[]; return { subscribe(o){ subs.push(o); return {unsubscribe(){ subs.splice(subs.indexOf(o),1); }}; }, emit(v){ subs.forEach(s=>s.next&&s.next(v)); } }; }",
 "47": "class Animal{ constructor(name,sound){ this.name=name; this.sound=sound; } speak(){ return 'الـ '+this.name+' يقول '+this.sound+'!'; } }",
 "48": "class Rectangle{ constructor(w,h){ this.w=w; this.h=h; } area(){ return this.w*this.h; } perimeter(){ return 2*(this.w+this.h); } isSquare(){ return this.w===this.h; } }",
 "49": "class Stack{ constructor(){ this.items=[]; } push(x){ this.items.push(x); } pop(){ return this.items.pop(); } peek(){ return this.items[this.items.length-1]; } isEmpty(){ return this.items.length===0; } size(){ return this.items.length; } }",
 "50": "class Queue{ constructor(){ this.items=[]; } enqueue(x){ this.items.push(x); } dequeue(){ return this.items.shift(); } front(){ return this.items[0]; } isEmpty(){ return this.items.length===0; } size(){ return this.items.length; } }",
 "51": "class Vehicle{ constructor(make,speed){ this.make=make; this.speed=speed; } describe(){ return this.make+' - '+this.speed+' كمس'; } }\nclass Car extends Vehicle{ constructor(make,speed,doors){ super(make,speed); this.doors=doors; } fullInfo(){ return this.describe()+' - '+this.doors+' أبواب'; } }",
 "52": "class BankAccount{ #balance=0; deposit(a){ this.#balance+=a; } withdraw(a){ if(a<=this.#balance) this.#balance-=a; } getBalance(){ return this.#balance; } }",
 "53": "function* range(s,e,st=1){ for(let i=s;i<=e;i+=st) yield i; }",
 "54": "class Calculator{ constructor(v=0){ this.v=v; } add(x){ this.v+=x; return this; } subtract(x){ this.v-=x; return this; } multiply(x){ this.v*=x; return this; } divide(x){ this.v/=x; return this; } getResult(){ return this.v; } }",
 "56": "function reverseWords(s){ return s.split(' ').reverse().join(' '); }",
 "57": "function truncate(s,n){ return s.length<=n?s:s.slice(0,n)+'...'; }",
 "58": "function countVowels(s){ return (s.match(/[aeiou]/gi)||[]).length; }",
 "59": "function isEmail(s){ return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(s); }",
 "60": "function toCamelCase(s){ return s.toLowerCase().replace(/[-_\\s]+(.)?/g,(m,c)=>c?c.toUpperCase():''); }",
 "61": "function render(t,d){ return t.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g,(m,k)=>k in d?d[k]:m); }",
 "62": "function formatSDG(amount) {\n  // \\B: موضع داخل الرقم، (?=(\\d{3})+(?!\\d)): بعده مضاعفات 3 أرقام حتى النهاية\n  const withCommas = String(amount).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',');\n  return withCommas + ' ج.س';\n}",
 "63": "function cartTotal(items, coupon) {\n  let total = items.reduce((sum, item) => sum + item.price * item.qty, 0);\n\n  if (coupon?.type === 'percent') total *= 1 - coupon.value / 100;\n  if (coupon?.type === 'fixed')   total -= coupon.value;\n\n  return Math.round(Math.max(0, total)); // لا إجمالي سالب\n}",
 "64": "function formatDuration(seconds) {\n  const h = Math.floor(seconds / 3600);\n  const m = Math.floor((seconds % 3600) / 60);\n  const s = seconds % 60;\n  const pad = x => String(x).padStart(2, '0');\n  return `${pad(h)}:${pad(m)}:${pad(s)}`;\n}",
 "65": "function normalizePhone(str) {\n  const clean = str.replace(/[\\s-]/g, '');            // احذف المسافات والشرطات\n  const m = clean.match(/^(?:\\+249|00249|249|0)([19]\\d{8})$/);\n  return m ? '+249' + m[1] : null;                    // صيغة دولية موحّدة\n}",
 "66": "function paginate(items, page, size) {\n  const totalPages = Math.max(1, Math.ceil(items.length / size));\n  const start = (page - 1) * size;\n  return {\n    data: items.slice(start, start + size),\n    page,\n    totalPages,\n    hasNext: page < totalPages,\n    hasPrev: page > 1\n  };\n}",
 "67": "function rankPlayers(players) {\n  const sorted = [...players].sort(\n    (a, b) => b.xp - a.xp || a.name.localeCompare(b.name) // نقاط ثم اسم\n  );\n  const result = [];\n  sorted.forEach((p, i) => {\n    const prev = result[i - 1];\n    const rank = prev && prev.xp === p.xp ? prev.rank : i + 1; // التعادل يرث المركز\n    result.push({ ...p, rank });\n  });\n  return result;\n}",
 "68": "function diffObjects(before, after) {\n  const keysA = Object.keys(before);\n  const keysB = Object.keys(after);\n  return {\n    added:   keysB.filter(k => !(k in before)).sort(),\n    removed: keysA.filter(k => !(k in after)).sort(),\n    changed: keysB.filter(k => k in before && before[k] !== after[k]).sort()\n  };\n}",
 "69": "function matchRoute(pattern, path) {\n  const parts = pattern.split('/');\n  const segs  = path.split('/');\n  if (parts.length !== segs.length) return null;\n\n  const params = {};\n  for (let i = 0; i < parts.length; i++) {\n    if (parts[i].startsWith(':')) {\n      params[parts[i].slice(1)] = segs[i];  // متغير: احفظ القيمة\n    } else if (parts[i] !== segs[i]) {\n      return null;                          // جزء ثابت لا يطابق\n    }\n  }\n  return params;\n}",
 "70": "function createStore(reducer, initialState) {\n  let state = initialState;   // خاصة داخل الـ closure\n  let listeners = [];\n\n  return {\n    getState: () => state,\n    dispatch(action) {\n      state = reducer(state, action);     // الحالة الجديدة من الـ reducer\n      listeners.forEach(fn => fn());      // أبلغ الجميع\n    },\n    subscribe(fn) {\n      listeners.push(fn);\n      return () => {                      // دالة إلغاء الاشتراك\n        listeners = listeners.filter(l => l !== fn);\n      };\n    }\n  };\n}",
 "71": "function busiestHour(times) {\n  const count = {};\n  for (const t of times) {\n    const hour = t.slice(0, 2);\n    count[hour] = (count[hour] || 0) + 1;\n  }\n  let best = null;\n  // نمر على الساعات تصاعدياً، و> (لا >=) تُبقي الأبكر عند التعادل\n  for (const hour of Object.keys(count).sort()) {\n    if (best === null || count[hour] > count[best]) best = hour;\n  }\n  return best;\n}",
 "72": "function parseCSV(text) {\n  const rows = [[]];\n  let field = '';\n  let inQuotes = false;\n\n  for (let i = 0; i < text.length; i++) {\n    const ch = text[i];\n    if (inQuotes) {\n      if (ch === '\"' && text[i + 1] === '\"') { field += '\"'; i++; } // \"\" → \"\n      else if (ch === '\"') inQuotes = false;                         // نهاية التنصيص\n      else field += ch;\n    } else if (ch === '\"') {\n      inQuotes = true;\n    } else if (ch === ',') {\n      rows.at(-1).push(field); field = '';                           // نهاية حقل\n    } else if (ch === '\\n') {\n      rows.at(-1).push(field); field = ''; rows.push([]);            // نهاية صف\n    } else {\n      field += ch;\n    }\n  }\n  rows.at(-1).push(field);\n\n  const [headers, ...body] = rows.filter(r => r.join('') !== ''); // تجاهل الأسطر الفارغة\n  if (!headers) return [];\n  return body.map(r => Object.fromEntries(headers.map((h, i) => [h, r[i]])));\n}"
};
