// بيانات تحليلية مبنية على المعلومات المرفقة من المستخدم
export const keywordData = [
  {
    keyword: "مروحة سقف",
    position: 10,
    traffic: 135,
    trafficPercent: 19.14,
    volume: 5400,
    difficulty: 7,
    url: "htm.sa/KRYnQln",
    updated: "Sep 08"
  },
  {
    keyword: "مروحة جدارية",
    position: 8,
    traffic: 72,
    trafficPercent: 10.21,
    volume: 2400,
    difficulty: 12,
    url: "htm.sa/qGgKllx",
    updated: "Sep 12"
  },
  {
    keyword: "مروحة شفط مطبخ",
    position: 7,
    traffic: 43,
    trafficPercent: 6.09,
    volume: 2900,
    difficulty: 13,
    url: "htm.sa/PDqznje",
    updated: "Sep 10"
  },
  {
    keyword: "رذاذ الماء",
    position: 8,
    traffic: 39,
    trafficPercent: 5.53,
    volume: 1300,
    difficulty: 5,
    url: "htm.sa/xvWQwlC",
    updated: "Sep 10"
  },
  {
    keyword: "مراوح جدارية",
    position: 4,
    traffic: 37,
    trafficPercent: 5.24,
    volume: 480,
    difficulty: 10,
    url: "htm.sa/qGgKllx",
    updated: "Aug 23"
  },
  {
    keyword: "مروحة أرضية",
    position: 4,
    traffic: 37,
    trafficPercent: 5.24,
    volume: 480,
    difficulty: 8,
    url: "htm.sa/ngQyvWD",
    updated: "Aug 21"
  },
  {
    keyword: "مروحة أرضية",
    position: 5,
    traffic: 24,
    trafficPercent: 3.40,
    volume: 480,
    difficulty: 8,
    url: "htm.sa/category/nPevOm",
    updated: "Aug 21"
  },
  {
    keyword: "مروحة",
    position: 5,
    traffic: 24,
    trafficPercent: 3.40,
    volume: 480,
    difficulty: 11,
    url: "htm.sa/category/nPevOm",
    updated: "Aug 23"
  },
  {
    keyword: "مروحة شفط",
    position: 5,
    traffic: 24,
    trafficPercent: 3.40,
    volume: 480,
    difficulty: 14,
    url: "htm.sa/mZbwmnb",
    updated: "Aug 28"
  },
  {
    keyword: "stand fan",
    position: 4,
    traffic: 21,
    trafficPercent: 2.97,
    volume: 720,
    difficulty: 16,
    url: "htm.sa/oZQdoDj",
    updated: "Aug 19"
  }
];

export const competitorData = [
  {
    name: "dawather.sa",
    description: "مؤسسة دواثر للتجارة - متخصص في مراوح الشفط",
    strengths: ["تصنيفات واضحة للمنتجات", "عروض جذابة", "تنوع في المنتجات"],
    weaknesses: ["تصميم أقل حداثة", "محتوى محدود"],
    marketShare: 25
  },
  {
    name: "hex.sa",
    description: "علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات",
    strengths: ["حاسبة CFM", "ضمان 5 سنوات", "خبرة 50 عام", "تصميم احترافي"],
    weaknesses: ["أسعار أعلى", "تركيز أكبر على B2B"],
    marketShare: 35
  },
  {
    name: "venice-sa.com",
    description: "متجر متخصص في منتجات التهوية والتكييف",
    strengths: ["تنوع المنتجات", "خدمة عملاء جيدة"],
    weaknesses: ["وجود محدود على الإنترنت"],
    marketShare: 20
  },
  {
    name: "zodstore.sa",
    description: "متجر إلكتروني متنوع يشمل منتجات التهوية",
    strengths: ["تنوع كبير في المنتجات", "أسعار تنافسية"],
    weaknesses: ["عدم التخصص في التهوية فقط"],
    marketShare: 20
  }
];

export const performanceMetrics = [
  {
    metric: "إجمالي الكلمات المفتاحية",
    value: 456,
    change: "+12%",
    trend: "up"
  },
  {
    metric: "متوسط الموضع",
    value: 6.2,
    change: "-0.8",
    trend: "up"
  },
  {
    metric: "إجمالي حركة المرور",
    value: 705,
    change: "+18%",
    trend: "up"
  },
  {
    metric: "معدل التحويل",
    value: "2.3%",
    change: "+0.5%",
    trend: "up"
  }
];

export const trafficTrend = [
  { month: "يناير", traffic: 420, conversions: 12 },
  { month: "فبراير", traffic: 380, conversions: 8 },
  { month: "مارس", traffic: 520, conversions: 15 },
  { month: "أبريل", traffic: 610, conversions: 18 },
  { month: "مايو", traffic: 580, conversions: 16 },
  { month: "يونيو", traffic: 650, conversions: 22 },
  { month: "يوليو", traffic: 705, conversions: 25 },
  { month: "أغسطس", traffic: 720, conversions: 28 },
  { month: "سبتمبر", traffic: 705, conversions: 24 }
];

export const categoryPerformance = [
  { category: "مراوح السقف", traffic: 245, revenue: 12500 },
  { category: "مراوح الشفط", traffic: 180, revenue: 8900 },
  { category: "مراوح الجدار", traffic: 120, revenue: 6200 },
  { category: "مراوح صناعية", traffic: 95, revenue: 15800 },
  { category: "اكسسوارات", traffic: 65, revenue: 2100 }
];

export const technicalIssues = [
  {
    issue: "مشاكل JavaScript",
    severity: "عالية",
    impact: "بطء تحميل الصفحات",
    status: "يحتاج إصلاح"
  },
  {
    issue: "مشاكل CSS",
    severity: "متوسطة",
    impact: "مشاكل في العرض",
    status: "يحتاج إصلاح"
  },
  {
    issue: "عدم ربط Google Analytics",
    severity: "عالية",
    impact: "فقدان بيانات التحليل",
    status: "يحتاج إصلاح"
  },
  {
    issue: "عدم ربط Search Console",
    severity: "عالية",
    impact: "فقدان بيانات SEO",
    status: "يحتاج إصلاح"
  },
  {
    issue: "سرعة الموقع",
    severity: "متوسطة",
    impact: "تجربة مستخدم ضعيفة",
    status: "يحتاج تحسين"
  }
];

export const actionPlan = [
  {
    phase: "الأولى: التحليل والإعداد",
    duration: "الأسبوع 1-2",
    tasks: [
      "ربط Google Search Console و Google Analytics",
      "تدقيق تقني للمدونة",
      "تحليل شامل للكلمات المفتاحية",
      "تحليل المنافسين بشكل أعمق"
    ],
    priority: "عالية"
  },
  {
    phase: "الثانية: التحسينات التقنية والمحتوى",
    duration: "الأسبوع 3-6",
    tasks: [
      "إصلاح مشاكل JavaScript و CSS",
      "تحسين سرعة الموقع",
      "تحديث وتحسين المقالات الحالية",
      "بدء إنشاء محتوى جديد"
    ],
    priority: "عالية"
  },
  {
    phase: "الثالثة: التسويق الرقمي والتوسع",
    duration: "الأسبوع 7 فصاعداً",
    tasks: [
      "تطوير استراتيجية محتوى لوسائل التواصل الاجتماعي",
      "إنتاج محتوى مرئي عالي الجودة",
      "إطلاق حملات إعلانية مدفوعة",
      "بناء الروابط الداخلية والخارجية"
    ],
    priority: "متوسطة"
  }
];
