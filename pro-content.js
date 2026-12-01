// كود نايل برو — تحديات المقابلات والحلول النموذجية (منفصلة عن CHALLENGES حتى لا تغيّر عدادات المحتوى المجاني)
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
  "sol": "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n}"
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
  "sol": "function longestUnique(s) {\n  const last = new Map();\n  let start = 0, best = 0;\n  for (let i = 0; i < s.length; i++) {\n    if (last.has(s[i]) && last.get(s[i]) >= start) start = last.get(s[i]) + 1;\n    last.set(s[i], i);\n    best = Math.max(best, i - start + 1);\n  }\n  return best;\n}"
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
  "sol": "function mergeIntervals(intervals) {\n  const out = [];\n  for (const [s, e] of [...intervals].sort((a, b) => a[0] - b[0])) {\n    const prev = out[out.length - 1];\n    if (prev && s <= prev[1]) prev[1] = Math.max(prev[1], e);\n    else out.push([s, e]);\n  }\n  return out;\n}"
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
  "sol": "function groupAnagrams(words) {\n  const map = new Map();\n  for (const w of words) {\n    const key = [...w].sort().join('');\n    if (!map.has(key)) map.set(key, []);\n    map.get(key).push(w);\n  }\n  return [...map.values()];\n}"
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
  "sol": "function productExceptSelf(nums) {\n  const out = [];\n  let left = 1, right = 1;\n  for (let i = 0; i < nums.length; i++) { out[i] = left; left *= nums[i]; }\n  for (let i = nums.length - 1; i >= 0; i--) { out[i] *= right; right *= nums[i]; }\n  return out;\n}"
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
  "sol": "function maxSubArray(nums) {\n  let cur = nums[0], best = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    cur = Math.max(nums[i], cur + nums[i]);\n    best = Math.max(best, cur);\n  }\n  return best;\n}"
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
  "sol": "function lruCache(capacity, ops) {\n  const m = new Map(), out = [];\n  for (const [type, k, v] of ops) {\n    if (type === 'get') {\n      if (!m.has(k)) { out.push(-1); continue; }\n      const val = m.get(k); m.delete(k); m.set(k, val); out.push(val);\n    } else {\n      m.delete(k); m.set(k, v);\n      if (m.size > capacity) m.delete(m.keys().next().value);\n    }\n  }\n  return out;\n}"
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
  "sol": "function deepEqual(a, b) {\n  if (a === b) return true;\n  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;\n  if (Array.isArray(a) !== Array.isArray(b)) return false;\n  const keys = Object.keys(a);\n  return keys.length === Object.keys(b).length &&\n    keys.every(k => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));\n}"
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
  "sol": "function flattenObject(obj) {\n  const out = {};\n  (function walk(o, path) {\n    for (const [k, v] of Object.entries(o)) {\n      const key = path ? path + '.' + k : k;\n      if (v && typeof v === 'object' && !Array.isArray(v)) walk(v, key);\n      else out[key] = v;\n    }\n  })(obj, '');\n  return out;\n}"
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
  "sol": "function evalRPN(tokens) {\n  const ops = { '+': (a, b) => a + b, '-': (a, b) => a - b,\n    '*': (a, b) => a * b, '/': (a, b) => Math.trunc(a / b) };\n  const st = [];\n  for (const t of tokens) {\n    if (ops[t]) { const b = st.pop(), a = st.pop(); st.push(ops[t](a, b)); }\n    else st.push(Number(t));\n  }\n  return st[0];\n}"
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
  "sol": "function minCoins(coins, amount) {\n  const best = [0];\n  for (let x = 1; x <= amount; x++) {\n    best[x] = Infinity;\n    for (const c of coins) if (c <= x) best[x] = Math.min(best[x], best[x - c] + 1);\n  }\n  return best[amount] === Infinity ? -1 : best[amount];\n}"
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
  "sol": "function spiralOrder(matrix) {\n  let m = matrix.map(r => [...r]);\n  const out = [];\n  while (m.length && m[0].length) {\n    out.push(...m.shift());\n    if (m.length && m[0].length)\n      m = m[0].map((_, i) => m.map(r => r[r.length - 1 - i]));\n  }\n  return out;\n}"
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
  "sol": "function searchRotated(nums, target) {\n  let lo = 0, hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (nums[mid] === target) return mid;\n    if (nums[lo] <= nums[mid]) {\n      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1; else lo = mid + 1;\n    } else {\n      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1; else hi = mid - 1;\n    }\n  }\n  return -1;\n}"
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
  "sol": "function numIslands(grid) {\n  const g = grid.map(r => [...r]);\n  let count = 0;\n  function sink(i, j) {\n    if (!g[i] || g[i][j] !== 1) return;\n    g[i][j] = 0;\n    sink(i + 1, j); sink(i - 1, j); sink(i, j + 1); sink(i, j - 1);\n  }\n  for (let i = 0; i < g.length; i++)\n    for (let j = 0; j < g[i].length; j++)\n      if (g[i][j] === 1) { count++; sink(i, j); }\n  return count;\n}"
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
  "sol": "function generateParens(n) {\n  const out = [];\n  (function build(s, open, close) {\n    if (s.length === 2 * n) return out.push(s);\n    if (open < n) build(s + '(', open + 1, close);\n    if (close < open) build(s + ')', open, close + 1);\n  })('', 0, 0);\n  return out;\n}"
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
  "sol": "function topKFrequent(nums, k) {\n  const m = new Map();\n  for (const n of nums) m.set(n, (m.get(n) || 0) + 1);\n  return [...m].sort((a, b) => b[1] - a[1]).slice(0, k).map(x => x[0]);\n}"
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
  "sol": "function decodeString(s) {\n  const st = [];\n  let cur = '', num = 0;\n  for (const ch of s) {\n    if (ch >= '0' && ch <= '9') num = num * 10 + Number(ch);\n    else if (ch === '[') { st.push([cur, num]); cur = ''; num = 0; }\n    else if (ch === ']') { const [prev, k] = st.pop(); cur = prev + cur.repeat(k); }\n    else cur += ch;\n  }\n  return cur;\n}"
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
  "sol": "function wordBreak(s, words) {\n  const ok = [true];\n  for (let i = 1; i <= s.length; i++)\n    ok[i] = words.some(w => w.length <= i && ok[i - w.length] && s.slice(i - w.length, i) === w);\n  return ok[s.length];\n}"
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
 "61": "function render(t,d){ return t.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g,(m,k)=>k in d?d[k]:m); }"
};
