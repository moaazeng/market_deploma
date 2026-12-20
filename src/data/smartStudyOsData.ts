/**
 * Standalone cognitive learning dataset for ApexCloser™ Smart Study & Execution OS.
 *
 * Intentionally avoids importing heavy curriculum, scenario, or drill files so the
 * tab loads swiftly on demand and stays lean on mobile networks.
 */

export type PillarKey = 'foundations' | 'offers' | 'demand' | 'closing' | 'mastery';

export interface SmartPillarMeta {
  id: PillarKey;
  number: string;
  labelAr: string;
  labelEn: string;
  shortAr: string;
  shortEn: string;
  accentHex: string;
  targetModuleId: string;
}

export interface MicroIntensitySpec {
  minutes: 5 | 10 | 20;
  labelAr: string;
  labelEn: string;
  taglineAr: string;
  taglineEn: string;
  reviewGoal: number;
  drillGoal: number;
}

export interface WeeklyChallengeStep {
  id: string;
  textAr: string;
  textEn: string;
}

export interface WeeklyChallengeItem {
  week: number;
  badgeAr: string;
  badgeEn: string;
  titleAr: string;
  titleEn: string;
  pillarId: PillarKey;
  xpReward: number;
  goalAr: string;
  goalEn: string;
  steps: WeeklyChallengeStep[];
  proofPromptAr: string;
  proofPromptEn: string;
  targetModuleId: string;
}

export interface Sm2CardSeed {
  id: string;
  pillarId: PillarKey;
  categoryAr: string;
  categoryEn: string;
  promptAr: string;
  promptEn: string;
  answerAr: string;
  answerEn: string;
  takeawayAr: string;
  takeawayEn: string;
  moduleId: string;
}

export interface FeynmanConcept {
  id: string;
  pillarId: PillarKey;
  titleAr: string;
  titleEn: string;
  questionAr: string;
  questionEn: string;
  hintAr: string;
  hintEn: string;
  moduleId: string;
}

export interface InterleavedDrillItem {
  id: string;
  pillarId: PillarKey;
  linkedCardId: string;
  contextAr: string;
  contextEn: string;
  questionAr: string;
  questionEn: string;
  optionsAr: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationAr: string;
  explanationEn: string;
  moduleId: string;
}

export interface DiagnosticQuestionItem {
  id: string;
  pillarId: PillarKey;
  questionAr: string;
  questionEn: string;
  optionsAr: [string, string, string];
  optionsEn: [string, string, string];
  /** Confidence score weights mapped directly to initial pillar baseline (0-100) */
  scores: [number, number, number];
}

export const SMART_PILLARS: SmartPillarMeta[] = [
  {
    id: 'foundations',
    number: '01',
    labelAr: 'الجذور والهوية',
    labelEn: 'Identity & Roots',
    shortAr: 'الهوية',
    shortEn: 'Identity',
    accentHex: '#0284C7',
    targetModuleId: 'mindset',
  },
  {
    id: 'offers',
    number: '02',
    labelAr: 'هندسة العروض',
    labelEn: 'Offer Stack',
    shortAr: 'العروض',
    shortEn: 'Offers',
    accentHex: '#B45309',
    targetModuleId: 'hormozi-academy',
  },
  {
    id: 'demand',
    number: '03',
    labelAr: 'الإعلانات والجذب',
    labelEn: 'Ads & Demand',
    shortAr: 'الإعلانات',
    shortEn: 'Ads',
    accentHex: '#047857',
    targetModuleId: 'ads-legendary',
  },
  {
    id: 'closing',
    number: '04',
    labelAr: 'الإغلاق والنبرات',
    labelEn: 'Closing & Voice',
    shortAr: 'الإغلاق',
    shortEn: 'Closing',
    accentHex: '#0F766E',
    targetModuleId: 'curriculum',
  },
  {
    id: 'mastery',
    number: '05',
    labelAr: 'الحلبة والأرقام',
    labelEn: 'Arena & Metrics',
    shortAr: 'الأرقام',
    shortEn: 'Metrics',
    accentHex: '#9A3412',
    targetModuleId: 'simulator',
  },
];

export const MICRO_INTENSITIES: MicroIntensitySpec[] = [
  {
    minutes: 5,
    labelAr: 'مضغوط (5 د)',
    labelEn: 'Light (5m)',
    taglineAr: 'لحماية سلسلة الإنجاز في أيام الضغط الشديد',
    taglineEn: 'Protects your streak on your busiest days',
    reviewGoal: 3,
    drillGoal: 1,
  },
  {
    minutes: 10,
    labelAr: 'متوازن (10 د)',
    labelEn: 'Balanced (10m)',
    taglineAr: 'أفضل توازن يومي بين الحفظ والتطبيق الميداني',
    taglineEn: 'Optimal daily balance of recall and practice',
    reviewGoal: 5,
    drillGoal: 2,
  },
  {
    minutes: 20,
    labelAr: 'عميق (20 د)',
    labelEn: 'Deep (20m)',
    taglineAr: 'لتسريع الإتقان قبل إطلاق حملة أو أسبوع صفقات',
    taglineEn: 'Accelerate mastery before a launch or sales push',
    reviewGoal: 8,
    drillGoal: 4,
  },
];

export const DAILY_ACTION_POOL: Record<PillarKey, { ar: string; en: string }[]> = {
  foundations: [
    {
      ar: 'قبل أول مكالمة اليوم، تنفّس ببطء 60 ثانية واكتب جملة واحدة تذكّرك بأنك ناصح خبير لا محتاج للبيع.',
      en: 'Before your first call today, breathe slowly for 60s and note one line anchoring calm advisor authority.',
    },
    {
      ar: 'أعد صياغة رسالة تأكيد طلب أو متابعة في عملك لتُرسل خلال 4 دقائق مع عبارة ضمان واضحة.',
      en: 'Tighten one order-confirmation or follow-up message to fire inside 4 minutes with clear reassurance.',
    },
  ],
  offers: [
    {
      ar: 'اكتب عرضك الرئيسي في سطر واحد: (النتيجة المحددة + المدة + أكبر عناء ستزيله + الضمان).',
      en: 'Write your core offer in one line: (Outcome + Timeframe + Removed Pain + Guarantee).',
    },
    {
      ar: 'أضف مكافأة رقمية واحدة (قالب أو قائمة فحص) تحل مشكلة العميل التالية بدون رفع تكلفتك.',
      en: 'Add one zero-cost digital bonus (template or checklist) that solves the buyer’s next obstacle.',
    },
  ],
  demand: [
    {
      ar: 'اكتب 3 خطافات جديدة لأول 1.5 ثانية في إعلانك القادم بالاعتماد على رقم حقيقي أو برهان بصري.',
      en: 'Draft 3 fresh 1.5-second hooks for your next ad anchored on real proof or a sharp number.',
    },
    {
      ar: 'افحص إعلاناً واحداً شغّالاً لديك حالياً: هل يُفهم عرض القيمة منه خلال 3 ثوانٍ بدون صوت؟',
      en: 'Audit one live ad muted: is the core buyer benefit crystal clear inside 3 seconds?',
    },
  ],
  closing: [
    {
      ar: 'سجّل افتتاحية عرضك في 30 ثانية بهاتفك وتأكد من خفض نبرة صوتك في آخر جملة.',
      en: 'Record a 30s pitch opener on your phone and land the final sentence with a calm downward tone.',
    },
    {
      ar: 'اكتب رداً واحداً هادئاً على اعتراض "السعر غالي" يعيد التركيز على تكلفة البقاء في المشكلة.',
      en: 'Draft one calm response to "it’s expensive" redirecting focus to the cost of staying stuck.',
    },
  ],
  mastery: [
    {
      ar: 'راجع 3 أرقام حقيقية من عملك اليوم: عدد العملاء المحتملين، نسبة الإغلاق، ومتوسط قيمة الفاتورة.',
      en: 'Audit 3 real numbers today: qualified leads, close rate, and average order value.',
    },
    {
      ar: 'استخرج أهم غلطة تفاوضية حصلت هذا الأسبوع واكتب الرد البديل الأقوى لها.',
      en: 'Log one real negotiation slip from this week and write the stronger alternative line.',
    },
  ],
};

export const WEEKLY_CHALLENGES: WeeklyChallengeItem[] = [
  {
    week: 1,
    badgeAr: 'صانع العروض الحاسمة',
    badgeEn: 'Offer Architect',
    titleAr: 'هندسة عرض لا يُرفض بدون كسر السعر',
    titleEn: 'Build an Undeniable Offer Without Discounting',
    pillarId: 'offers',
    xpReward: 120,
    goalAr: 'تحويل منتجك أو خدمتك الرئيسية إلى باقة قيمة عالية بضمان واضح وإضافات ذكية.',
    goalEn: 'Repackage your core product into a high-value stack with clear risk reversal.',
    steps: [
      { id: 'w1-s1', textAr: 'شخّص أكبر 3 مخاوف تمنع العميل من الشراء اليوم.', textEn: 'List the top 3 fears stopping buyers right now.' },
      { id: 'w1-s2', textAr: 'أضف إضافتين عمليتين (قالب/متابعة) تعالجان هذه المخاوف.', textEn: 'Add 2 practical bonuses directly neutralizing those fears.' },
      { id: 'w1-s3', textAr: 'صغ ضماناً عادلاً ومشروطاً ينقل جزءاً من المخاطرة من العميل إليك.', textEn: 'Write a fair conditional guarantee removing buyer hesitation.' },
      { id: 'w1-s4', textAr: 'اعرض الباقة الجديدة على 3 عملاء فعليين وسجّل رد فعلهم.', textEn: 'Pitch the upgraded offer to 3 real prospects and note reactions.' },
    ],
    proofPromptAr: 'اكتب ملخص عرضك الجديد أو أبرز رد فعل حصلت عليه من أول 3 عملاء:',
    proofPromptEn: 'Summarize your upgraded offer or the sharpest reaction from 3 buyers:',
    targetModuleId: 'hormozi-academy',
  },
  {
    week: 2,
    badgeAr: 'قنّاص الانتباه والإعلان',
    badgeEn: 'Attention Sniper',
    titleAr: 'إطلاق 3 خطافات كاش سريع لسوق مصر والخليج',
    titleEn: 'Deploy 3 Fast-Cash Hooks for Egypt & Gulf',
    pillarId: 'demand',
    xpReward: 120,
    goalAr: 'تصميم واختبار زوايا إعلانية تتخطى بوابات الجودة الـ 8 قبل صرف ميزانية كبيرة.',
    goalEn: 'Test proof-led ad hooks passing all 8 QC gates before scaling spend.',
    steps: [
      { id: 'w2-s1', textAr: 'صوّر أو صمّم لقطة برهان حقيقية تظهر النتيجة بوضوح.', textEn: 'Capture one tangible proof visual demonstrating the outcome.' },
      { id: 'w2-s2', textAr: 'اكتب 3 بدايات مختلفة لأول 1.5 ثانية (سؤال / رقم / مقارنة).', textEn: 'Write 3 distinct 1.5s hooks (question / number / contrast).' },
      { id: 'w2-s3', textAr: 'اختبر الإعلان بدون صوت للتأكد من وضوح الرسالة المكتوبة.', textEn: 'Test muted playback to verify captions tell the full story.' },
      { id: 'w2-s4', textAr: 'راقب تكلفة الرسالة وجودة العملاء في أول 48 ساعة.', textEn: 'Track cost per qualified message over the first 48 hours.' },
    ],
    proofPromptAr: 'أي خطاف حقق أعلى تفاعل أو أقل تكلفة رسالة؟',
    proofPromptEn: 'Which hook won the best engagement or lowest lead cost?',
    targetModuleId: 'ads-legendary',
  },
  {
    week: 3,
    badgeAr: 'سيد المكالمة والنبرات',
    badgeEn: 'Tonal Closer',
    titleAr: 'تطبيق الـ 3 عشرات ونبرة الهدوء في 5 محادثات',
    titleEn: 'Apply the Three Tens Across 5 Live Calls',
    pillarId: 'closing',
    xpReward: 140,
    goalAr: 'تحويل اعتراض "سأفكر في الأمر" إلى تشخيص واضح وخطوة قرار حاسمة.',
    goalEn: 'Turn "I will think about it" into calm diagnosis and decisive next steps.',
    steps: [
      { id: 'w3-s1', textAr: 'تدرّب صوتياً 5 دقائق على نبرة الرجل المعقول والهدوء.', textEn: 'Drill calm downward inflection for 5 minutes aloud.' },
      { id: 'w3-s2', textAr: 'في كل محادثة، اسأل سؤالين تشخيصيين قبل عرض السعر.', textEn: 'Ask 2 sharp diagnostic questions before revealing price.' },
      { id: 'w3-s3', textAr: 'عند سماع "غالي" أو "هفكر"، حدد أي عشرة ناقصة (المنتج/أنت/الشركة).', textEn: 'Isolate which Ten dipped below 10 whenever buyers stall.' },
      { id: 'w3-s4', textAr: 'التزم الصمت 3 ثوانٍ بعد طرح سؤال الإغلاق.', textEn: 'Hold 3 calm seconds of silence right after asking to close.' },
    ],
    proofPromptAr: 'دوّن موقفاً واحداً تغيّر فيه قرار العميل بسبب هدوئك أو سؤالك:',
    proofPromptEn: 'Record one real moment where calm questioning shifted a buyer decision:',
    targetModuleId: 'tonalities',
  },
  {
    week: 4,
    badgeAr: 'مهندس النمو والكاش',
    badgeEn: 'Cashflow Engineer',
    titleAr: 'ضبط المتابعة وتقليص المرتجعات ورفع التحويل',
    titleEn: 'Tighten Follow-Up, Cut Returns & Lift Margin',
    pillarId: 'mastery',
    xpReward: 150,
    goalAr: 'استعادة العملاء المترددين ورفع صافي الربح عبر بيانات حقيقية لا تخمين.',
    goalEn: 'Recover warm stalled leads and lift net profit via unit math.',
    steps: [
      { id: 'w4-s1', textAr: 'تواصل مع آخر 10 عملاء سألوا عن السعر ولم يغلقوا برسالة قيمة قصيرة.', textEn: 'Re-engage 10 warm stalled leads with one brief value-first check-in.' },
      { id: 'w4-s2', textAr: 'قلّص زمن تأكيد الطلبات الجديدة إلى أقل من 4 دقائق.', textEn: 'Compress new order confirmation time under 4 minutes.' },
      { id: 'w4-s3', textAr: 'احسب أثر رفع التحويل +5% داخل محاكي الصفقات.', textEn: 'Model a +5% close-rate lift inside the Deal Forecast Simulator.' },
      { id: 'w4-s4', textAr: 'أكمل جولة كاملة في الامتحان الشامل أو حلبة الإغلاق.', textEn: 'Finish one full run of the Mastery Exam or Closer Blitz.' },
    ],
    proofPromptAr: 'كم عميلاً عاد للحديث أو تم إنقاذه من الإلغاء هذا الأسبوع؟',
    proofPromptEn: 'How many stalled leads re-engaged or orders were saved this week?',
    targetModuleId: 'simulator',
  },
];

export const SM2_FLASHCARDS: Sm2CardSeed[] = [
  // --- FOUNDATIONS (6) ---
  {
    id: 'card-f1',
    pillarId: 'foundations',
    categoryAr: 'الهوية والعقلية',
    categoryEn: 'Identity',
    promptAr: 'لماذا يخسر البائع المتوتر الصفقة في أول 10 ثوانٍ؟',
    promptEn: 'Why do anxious reps lose deals in the first 10 seconds?',
    answerAr: 'لأن نبرة الاحتياج تُشعر العميل بأن الهدف أخذ ماله لا حل مشكلته، فتنغلق ثقته فوراً.',
    answerEn: 'Desperation signals self-interest over service, shutting down trust immediately.',
    takeawayAr: 'تصرّف بهدوء الطبيب المشخّص لا المندوب الملحّ.',
    takeawayEn: 'Lead like a calm diagnostician, never a needy vendor.',
    moduleId: 'mindset',
  },
  {
    id: 'card-f2',
    pillarId: 'foundations',
    categoryAr: 'السوق العربي',
    categoryEn: 'MENA Trust',
    promptAr: 'ما أسرع إجراء لخفض مرتجعات الدفع عند الاستلام (COD) في مصر والخليج؟',
    promptEn: 'What single step cuts COD returns fastest in Egypt & Gulf?',
    answerAr: 'الاتصال لتأكيد الطلب خلال 4 دقائق مع منح حق المعاينة الشفافة قبل الدفع.',
    answerEn: 'Confirming within 4 minutes plus transparent inspect-before-pay reassurance.',
    takeawayAr: 'السرعة + إزالة الخوف = ضعف نسبة الاستلام.',
    takeawayEn: 'Speed plus risk removal dramatically lifts delivery rates.',
    moduleId: 'cultural',
  },
  {
    id: 'card-f3',
    pillarId: 'foundations',
    categoryAr: 'مناعة الرفض',
    categoryEn: 'Resilience',
    promptAr: 'كيف يعيد المحترف تعريف كلمة "لا"؟',
    promptEn: 'How do sovereign closers reframe every "no"?',
    answerAr: 'كبيانات مجانية تكشف أين ضعف العرض أو اليقين، وليست تقييماً لقيمته الشخصية.',
    answerEn: 'As free diagnostic data on the offer or certainty—never a personal verdict.',
    takeawayAr: 'انفصل عن النتيجة وركّز على جودة السؤال القادم.',
    takeawayEn: 'Detach ego; optimize the next question.',
    moduleId: 'mindset',
  },
  {
    id: 'card-f4',
    pillarId: 'foundations',
    categoryAr: 'الفارق الثقافي',
    categoryEn: 'Cultural Fit',
    promptAr: 'متى يفشل أسلوب الضغط الأمريكي المباشر مع المشتري الخليجي أو المصري؟',
    promptEn: 'When does blunt Western urgency backfire in MENA?',
    answerAr: 'عندما يسبق بناء الودّ والثقة الحقيقية وإثبات الضمان والمصداقية المحلية.',
    answerEn: 'Whenever urgency precedes genuine rapport, local proof, and warranty trust.',
    takeawayAr: 'ابدأ بالوقار والاحترام ثم وجّه للقرار بثبات.',
    takeawayEn: 'Earn warm respect first, then guide cleanly to decision.',
    moduleId: 'cultural',
  },
  {
    id: 'card-f5',
    pillarId: 'foundations',
    categoryAr: 'تأطير القيمة',
    categoryEn: 'Framing',
    promptAr: 'ماذا تفعل بدلاً من الدفاع عن سعرك عند مقارنتك بمنافس أرخص؟',
    promptEn: 'What replaces defending price against cheaper rivals?',
    answerAr: 'توضيح تكلفة الفشل والمخاطرة المخفية عند شراء الحل الرخيص.',
    answerEn: 'Illuminating the hidden cost and failure risk of cheap alternatives.',
    takeawayAr: 'المقارنة العادلة دائماً على النتيجة الصافية لا رقم الفاتورة.',
    takeawayEn: 'Anchor comparisons on net outcome, never invoice number.',
    moduleId: 'mindset',
  },
  {
    id: 'card-f6',
    pillarId: 'foundations',
    categoryAr: 'التحكم الذهني',
    categoryEn: 'Composure',
    promptAr: 'ما أثر البطء المقصود في الحديث أثناء التفاوض الحساس؟',
    promptEn: 'What does deliberate slower pacing signal in negotiation?',
    answerAr: 'يبعث إشارة غير واعية بالثقة والقوة والمكانة القيادية المرتفعة.',
    answerEn: 'Projects subconscious confidence, control, and high authority.',
    takeawayAr: 'المتسرع يبدو خائفاً؛ الهادئ يبدو متحكماً.',
    takeawayEn: 'Hurrying reads insecure; calm pacing commands respect.',
    moduleId: 'mindset',
  },

  // --- OFFERS (6) ---
  {
    id: 'card-o1',
    pillarId: 'offers',
    categoryAr: 'معادلة القيمة',
    categoryEn: 'Value Equation',
    promptAr: 'اذكر العوامل الأربعة في معادلة القيمة لهورموزي ($100M).',
    promptEn: 'Name all 4 variables of Hormozi’s $100M Value Equation.',
    answerAr: '(النتيجة الحلم × يقين التحقيق) ÷ (زمن الانتظار × الجهد والتضحية).',
    answerEn: '(Dream Outcome × Perceived Likelihood) ÷ (Time Delay × Effort & Sacrifice).',
    takeawayAr: 'تقليص المقام للصفر يضاعف القيمة أسرع من إضافة وعود أكبر.',
    takeawayEn: 'Shrinking delay and effort often beats inflating promises.',
    moduleId: 'hormozi-academy',
  },
  {
    id: 'card-o2',
    pillarId: 'offers',
    categoryAr: 'إزالة المخاطرة',
    categoryEn: 'Risk Reversal',
    promptAr: 'ما الفرق بين الضمان العشوائي والضمان الذكي المشروط؟',
    promptEn: 'What separates a smart conditional guarantee from a reckless one?',
    answerAr: 'الضمان المشروط يشترط التزام العميل بخطوات النجاح، فيحميك من غير الجادين ويرفع نتائج الكل.',
    answerEn: 'Conditional guarantees require client action, protecting you while lifting results.',
    takeawayAr: 'احمِ هامشك بشروط منطقية بدلاً من حذف الضمان.',
    takeawayEn: 'Protect margins with clear milestones rather than zero guarantee.',
    moduleId: 'hormozi-academy',
  },
  {
    id: 'card-o3',
    pillarId: 'offers',
    categoryAr: 'تكديس القيمة',
    categoryEn: 'Bonus Stack',
    promptAr: 'ما القاعدة الذهبية لاختيار المكافآت (Bonuses) داخل العرض؟',
    promptEn: 'What rule makes a bonus stack actually multiply conversions?',
    answerAr: 'كل مكافأة يجب أن تحل بالضبط المشكلة التالية التي تمنع العميل من الاستفادة من المنتج.',
    answerEn: 'Every bonus must solve the exact next obstacle blocking buyer success.',
    takeawayAr: 'مكافأة مركّزة واحدة أفضل من 10 ملفات عشوائية.',
    takeawayEn: 'One surgical bonus beats ten filler PDFs.',
    moduleId: 'hormozi-books',
  },
  {
    id: 'card-o4',
    pillarId: 'offers',
    categoryAr: 'التسعير الذكي',
    categoryEn: 'Pricing Power',
    promptAr: 'لماذا يؤدي رفع السعر (مع قيمة أعلى) أحياناً لنتائج عملاء أفضل؟',
    promptEn: 'Why can higher prices actually produce better client outcomes?',
    answerAr: 'العميل الجاد يلتزم أكثر، ويموّل الهامش المرتفع خدمة أسرع وضماناً أقوى.',
    answerEn: 'Committed buyers implement harder while margin funds premium support.',
    takeawayAr: 'الخصم الدائم يدمّر الجودة ويستنزف فريقك.',
    takeawayEn: 'Chronic discounting starves delivery quality.',
    moduleId: 'hormozi-academy',
  },
  {
    id: 'card-o5',
    pillarId: 'offers',
    categoryAr: 'جذب العملاء',
    categoryEn: 'Core Four',
    promptAr: 'ما القنوات الأربع الأساسية (Core Four) لجلب العملاء في نظام هورموزي؟',
    promptEn: 'What are the Core Four lead generation channels?',
    answerAr: 'التواصل الدافئ، المحتوى المجاني، التواصل البارد، والإعلانات الممولة.',
    answerEn: 'Warm outreach, free content, cold outreach, and paid ads.',
    takeawayAr: 'أتقن قناة واحدة حتى الاستقرار قبل التفرع.',
    takeawayEn: 'Dominate one channel before splitting focus.',
    moduleId: 'hormozi-books',
  },
  {
    id: 'card-o6',
    pillarId: 'offers',
    categoryAr: 'التوسع المنضبط',
    categoryEn: 'Scaling',
    promptAr: 'ما الخطأ القاتل عند محاولة توسيع مشروع ناشئ بسرعة؟',
    promptEn: 'What is the fatal error when scaling an early venture?',
    answerAr: 'إطلاق عدة عروض وقنوات معاً قبل إثبات عرض واحد مربح وقابل للتكرار.',
    answerEn: 'Multiplying offers and channels before proving one repeatable winner.',
    takeawayAr: 'ثبّت أولاً، بسّط ثانياً، ثم ضاعف ثالثاً.',
    takeawayEn: 'Prove first, simplify second, multiply third.',
    moduleId: 'hormozi-videos-playbooks',
  },

  // --- DEMAND & ADS (6) ---
  {
    id: 'card-d1',
    pillarId: 'demand',
    categoryAr: 'الإعلان الأسطوري',
    categoryEn: 'Ad Hook',
    promptAr: 'ما الوظيفة الوحيدة لأول 1.5 ثانية في أي فيديو إعلاني؟',
    promptEn: 'What is the ONLY job of the first 1.5 seconds of an ad?',
    answerAr: 'إيقاف تمرير العميل المستهدف تماماً ودفعه لمشاهدة الثواني الثلاث التالية.',
    answerEn: 'Stop the right buyer from scrolling and earn the next 3 seconds.',
    takeawayAr: 'لا تبدأ أبداً بلوجو يدور أو عبارة ترحيب عامة.',
    takeawayEn: 'Never waste opening frames on spinning logos.',
    moduleId: 'ads-legendary',
  },
  {
    id: 'card-d2',
    pillarId: 'demand',
    categoryAr: 'بوابات الجودة',
    categoryEn: 'QC Gates',
    promptAr: 'كيف تختبر وضوح إعلانك قبل أن تدفع عليه ميزانية؟',
    promptEn: 'How do you sanity-check an ad before spending real budget?',
    answerAr: 'شاهده بلا صوت تماماً واسأل: هل يُفهم الألم والوعد والبرهان خلال 3 ثوانٍ؟',
    answerEn: 'Watch completely muted: are pain, promise, and proof clear in 3 seconds?',
    takeawayAr: 'اختبار الكتم ينقذ ثلث ميزانيتك الضائعة.',
    takeawayEn: 'The mute test saves massive wasted impressions.',
    moduleId: 'ads-legendary',
  },
  {
    id: 'card-d3',
    pillarId: 'demand',
    categoryAr: 'البرهان الفيزيائي',
    categoryEn: 'Proof',
    promptAr: 'ما الفرق بين ادعاء "أفضل جودة" وبين البرهان الفيزيائي الصادق؟',
    promptEn: 'What beats saying "best quality" in direct-response ads?',
    answerAr: 'عرض التجربة أو الرقم أو المقارنة الحقيقية أمام عين المشاهد دون مبالغة.',
    answerEn: 'Showing the physical demo, real metric, or live comparison on screen.',
    takeawayAr: 'أرِ العميل النتيجة ولا تكتفِ بوصفها.',
    takeawayEn: 'Show evidence instead of shouting adjectives.',
    moduleId: 'ads-legendary',
  },
  {
    id: 'card-d4',
    pillarId: 'demand',
    categoryAr: 'القمع البيعي',
    categoryEn: 'Funnel Math',
    promptAr: 'أين يُصنع صافي الربح الأكبر في معظم المشاريع الناجحة؟',
    promptEn: 'Where is the majority of net profit generated long-term?',
    answerAr: 'في البيع الثاني والثالث وتكرار شراء العميل نفسه ومتابعة غير المغلقين.',
    answerEn: 'In repeat purchases, backend offers, and structured warm follow-up.',
    takeawayAr: 'الإعلان الأول يبني قاعدة العملاء؛ الاحتفاظ يبني الثروة.',
    takeawayEn: 'First sales buy customers; retention prints wealth.',
    moduleId: 'global-playbook',
  },
  {
    id: 'card-d5',
    pillarId: 'demand',
    categoryAr: 'نسبة الكفاءة',
    categoryEn: 'Unit Ratio',
    promptAr: 'ما النسبة الصحية بين قيمة العميل وتكلفة جذبه (LTV : CAC)؟',
    promptEn: 'What is a healthy LTV-to-CAC benchmark for safe scaling?',
    answerAr: '3 إلى 1 على الأقل (كل 1 جنيه يُصرف في الجذب يعود بـ 3 جنيهات ربحاً عبر عمر العميل).',
    answerEn: 'At least 3:1—each acquisition dollar generates 3x lifetime gross value.',
    takeawayAr: 'ارفع LTV بالبيع الإضافي لتتفوق على منافسيك في الإعلان.',
    takeawayEn: 'Raising LTV lets you outspend rivals profitably.',
    moduleId: 'global-playbook',
  },
  {
    id: 'card-d6',
    pillarId: 'demand',
    categoryAr: 'متابعة الساخنين',
    categoryEn: 'Follow-Up',
    promptAr: 'كم تقريباً من المبيعات الضائعة تستطيع المتابعة الذكية استعادتها؟',
    promptEn: 'What share of stalled inquiries can calm follow-up recover?',
    answerAr: 'ما بين 20% و35% من العملاء المهتمين الذين انشغلوا وتوقفوا عن الرد.',
    answerEn: 'Roughly 20%–35% of warm buyers who simply got distracted.',
    takeawayAr: 'متابعة واحدة بقيمة مفيدة تتفوق على عشر رسائل "هل قررت؟".',
    takeawayEn: 'Send value-first check-ins, never "just checking in".',
    moduleId: 'global-playbook',
  },

  // --- CLOSING (6) ---
  {
    id: 'card-c1',
    pillarId: 'closing',
    categoryAr: 'الخط المستقيم',
    categoryEn: 'Three Tens',
    promptAr: 'ماذا يعني اعتراض "سأفكر في الأمر" وفق قانون الـ 3 عشرات؟',
    promptEn: 'What does "I’ll think about it" mean under the Three Tens?',
    answerAr: 'يعني أن يقين العميل بالمنتج أو بك أنت أو بالشركة لا يزال أقل من 10/10.',
    answerEn: 'Product, trust in you, or company certainty still sits below 10/10.',
    takeawayAr: 'لا تضغط للإغلاق — اعزل العشرة الناقصة وارفعها.',
    takeawayEn: 'Do not push harder—isolate and raise the weak Ten.',
    moduleId: 'curriculum',
  },
  {
    id: 'card-c2',
    pillarId: 'closing',
    categoryAr: 'أول 4 ثوانٍ',
    categoryEn: 'First 4s',
    promptAr: 'ما الانطباعات الثلاثة التي يجب أن تصل للعميل خلال أول 4 ثوانٍ من المكالمة؟',
    promptEn: 'Which 3 traits must register in the first 4 seconds?',
    answerAr: 'حاد الذهن (Sharp)، متفاعل بحماس هادئ، وخبير قادر على قيادة الحل.',
    answerEn: 'Sharp as a tack, enthusiastically engaged, and an authoritative expert.',
    takeawayAr: 'إذا خسرت الثواني الأربع الأولى ستقضي المكالمة كلها في الدفاع.',
    takeawayEn: 'Lose the first 4 seconds and the call turns defensive.',
    moduleId: 'curriculum',
  },
  {
    id: 'card-c3',
    pillarId: 'closing',
    categoryAr: 'الحلقات المنطقية',
    categoryEn: 'Looping',
    promptAr: 'كيف تستخدم سؤال العزل قبل إعادة الشرح (Looping)؟',
    promptEn: 'What question isolates the real objection before looping?',
    answerAr: '"بصرف النظر عن السعر لحظة واحدة، هل الفكرة نفسها هي الحل المناسب لمشكلتك؟"',
    answerEn: '"Setting budget aside for a second, does the concept itself solve your problem?"',
    takeawayAr: 'عزل الاعتراض الحقيقي يمنعك من معالجة عذر وهمي.',
    takeawayEn: 'Isolate first so you solve the true blocker, not a smokescreen.',
    moduleId: 'transcript',
  },
  {
    id: 'card-c4',
    pillarId: 'closing',
    categoryAr: 'النبرات الصوتية',
    categoryEn: 'Tonality',
    promptAr: 'كيف تجعل الجملة الحاسمة تبدو أكثر ثقة ومصداقية صوتياً؟',
    promptEn: 'How do you vocally project conviction on a closing statement?',
    answerAr: 'بخفض طبقة الصوت للأسفل في آخر الجملة بدلاً من رفعها كأنك تسأل سؤالاً.',
    answerEn: 'Drop vocal pitch slightly downward on the final word instead of rising.',
    takeawayAr: 'النغمة الهابطة توحي بالحسم؛ الصاعدة توحي بالتردد.',
    takeawayEn: 'Downward inflection signals certainty; upward signals doubt.',
    moduleId: 'tonalities',
  },
  {
    id: 'card-c5',
    pillarId: 'closing',
    categoryAr: 'قوة الصمت',
    categoryEn: 'Silence Rule',
    promptAr: 'ماذا تفعل فور طرحك لسؤال الإغلاق أو إعلان السعر النهائي؟',
    promptEn: 'What should you do right after stating the price or asking to close?',
    answerAr: 'التزم الصمت الكامل بهدوء وامنح العميل مساحة ليحسم قراره ويجيب أولاً.',
    answerEn: 'Hold calm silence and let the buyer process and speak first.',
    takeawayAr: 'من يقطع الصمت أولاً بدافع التوتر يتنازل غالباً عن موقفه.',
    takeawayEn: 'Breaking silence out of nerves leaks leverage immediately.',
    moduleId: 'live-pitch',
  },
  {
    id: 'card-c6',
    pillarId: 'closing',
    categoryAr: 'توازن الحديث',
    categoryEn: 'Talk Ratio',
    promptAr: 'ما النسبة المثالية بين حديث العميل وحديثك في مكالمة تشخيص ناجحة؟',
    promptEn: 'What is the ideal talk-to-listen ratio on a discovery call?',
    answerAr: 'العميل يتحدث نحو 60% وأنت توجه الحوار بأسئلة قصيرة ومركزة بنسبة 40%.',
    answerEn: 'Prospect speaks roughly 60%; you guide calmly at 40%.',
    takeawayAr: 'الأسئلة الذكية تجعل العميل يبيع الفكرة لنفسه.',
    takeawayEn: 'Diagnostic questions let buyers sell themselves.',
    moduleId: 'live-voice-studio',
  },

  // --- MASTERY & METRICS (6) ---
  {
    id: 'card-m1',
    pillarId: 'mastery',
    categoryAr: 'قوة الأرقام',
    categoryEn: 'Compounding',
    promptAr: 'كم يزيد الدخل عند رفع العملاء والإغلاق والسعر بنسبة 10% لكل منهم معاً؟',
    promptEn: 'What happens when leads, close rate, and ticket each rise 10%?',
    answerAr: 'يزيد الدخل بنحو 33% (1.1 × 1.1 × 1.1 = 1.331) وليس 30% فقط بسبب التأثير التراكمي.',
    answerEn: 'Revenue jumps +33.1% via compounding (1.1 × 1.1 × 1.1), not merely 30%.',
    takeawayAr: 'التحسينات الصغيرة المتزامنة تصنع قفزات ضخمة.',
    takeawayEn: 'Small aligned lifts outperform heroic single bets.',
    moduleId: 'simulator',
  },
  {
    id: 'card-m2',
    pillarId: 'mastery',
    categoryAr: 'علم الذاكرة',
    categoryEn: 'Retention',
    promptAr: 'لماذا يتفوق التكرار المتباعد والاستدعاء النشط على إعادة القراءة؟',
    promptEn: 'Why does spaced active recall crush passive rereading?',
    answerAr: 'لأن استخراج المعلومة من الذاكرة قبل نسيانها يقوّي الروابط العصبية 3 مرات أكثر.',
    answerEn: 'Retrieving memories right before forgetting reinforces neural pathways 3x stronger.',
    takeawayAr: 'دقيقة اختبار ذاتي تساوي 10 دقائق تصفح سلبي.',
    takeawayEn: 'One minute of recall beats ten minutes of skimming.',
    moduleId: 'cards',
  },
  {
    id: 'card-m3',
    pillarId: 'mastery',
    categoryAr: 'التدريب المتداخل',
    categoryEn: 'Interleaving',
    promptAr: 'ما ميزة خلط أنواع الاعتراضات أثناء التمرين بدلاً من تكرار نوع واحد؟',
    promptEn: 'Why mix objection types instead of drilling just one repeatedly?',
    answerAr: 'يُجبر الدماغ على تشخيص الموقف أولاً ثم اختيار الأداة المناسبة تماماً كما في الواقع.',
    answerEn: 'Forces rapid diagnosis before selecting a tool—mirroring live calls.',
    takeawayAr: 'المكالمة الحقيقية لا تخبرك مسبقاً ما هو السؤال القادم.',
    takeawayEn: 'Real buyers never label the objection ahead of time.',
    moduleId: 'training-lab',
  },
  {
    id: 'card-m4',
    pillarId: 'mastery',
    categoryAr: 'قاعدة فاينمان',
    categoryEn: 'Feynman Rule',
    promptAr: 'كيف تعرف أنك فهمت قانوناً تسويقياً أو بيعياً بعمق حقيقي؟',
    promptEn: 'How do you prove you truly grasp a business framework?',
    answerAr: 'عندما تستطيع شرحه لمبتدئ في 3 جمل بسيطة مع مثال واحد من الواقع دون مصطلحات معقدة.',
    answerEn: 'When you can explain it simply in 3 plain sentences with one real example.',
    takeawayAr: 'إن لم تستطع تبسيطه فهناك ثغرة تحتاج مراجعة.',
    takeawayEn: 'Complexity hides blind spots; simplicity proves command.',
    moduleId: 'exam',
  },
  {
    id: 'card-m5',
    pillarId: 'mastery',
    categoryAr: 'القيد الواحد',
    categoryEn: 'Bottleneck',
    promptAr: 'كيف تختار أولوية التطوير الصحيحة في مشروعك كل شهر؟',
    promptEn: 'How do you pick the single highest-ROI monthly priority?',
    answerAr: 'حدد أضيق حلقة حالية (جذب، تحويل، تسليم، أو احتفاظ) ووجّه 80% من جهدك لفكها.',
    answerEn: 'Locate the tightest link (leads, close, delivery, retention) and focus 80% there.',
    takeawayAr: 'تحسين حلقة قوية بالفعل لا يضيف نمواً كبيراً.',
    takeawayEn: 'Polishing non-bottlenecks wastes executive energy.',
    moduleId: 'hormozi-pro-tools',
  },
  {
    id: 'card-m6',
    pillarId: 'mastery',
    categoryAr: 'مراجعة الأداء',
    categoryEn: 'Feedback Loop',
    promptAr: 'ما أسرع طريقة لتطوير مستواك البيعي خلال 30 يوماً؟',
    promptEn: 'What is the fastest way to upgrade sales skill in 30 days?',
    answerAr: 'تسجيل مكالمة أو عرض واحد أسبوعياً، ومراجعة 3 نقاط تحسين فقط قبل المكالمة التالية.',
    answerEn: 'Audit one real recording weekly and adjust just 3 crisp moments.',
    takeawayAr: 'التحسين المحدّد يتفوق دائماً على النقد العام.',
    takeawayEn: 'Targeted reps beat vague motivation every time.',
    moduleId: 'closer-game',
  },
];

export const FEYNMAN_CONCEPTS: FeynmanConcept[] = [
  {
    id: 'feyn-3tens',
    pillarId: 'closing',
    titleAr: 'قانون الـ 3 عشرات (الخط المستقيم)',
    titleEn: 'The Three Tens (Straight Line)',
    questionAr: 'اشرح لصاحب متجر مبتدئ لماذا يقول العميل "هفكر" وكيف يعرف المندوب المشكلة في 10 ثوانٍ.',
    questionEn: 'Explain to a beginner why buyers say "I’ll think about it" and how to spot the gap.',
    hintAr: 'استخدم مثال 3 أرجل للكرسي: المنتج، وأنت، والشركة.',
    hintEn: 'Use a 3-legged stool analogy: product, you, and company.',
    moduleId: 'curriculum',
  },
  {
    id: 'feyn-value',
    pillarId: 'offers',
    titleAr: 'معادلة القيمة الخارقة ($100M)',
    titleEn: '$100M Value Equation',
    questionAr: 'كيف تشرح لصديقك لماذا يشتري الناس عرضاً أغلى مرتين ويفرحون به أكثر من العرض الرخيص؟',
    questionEn: 'Explain why buyers gladly pay 2x more for one offer over a cheaper rival.',
    hintAr: 'فكّر في السرعة وتوفير الجهد وضمان النتيجة.',
    hintEn: 'Anchor on speed, zero hassle, and high certainty.',
    moduleId: 'hormozi-academy',
  },
  {
    id: 'feyn-hook',
    pillarId: 'demand',
    titleAr: 'خطاف الـ 1.5 ثانية واختبار الكتم',
    titleEn: 'The 1.5s Hook & Mute Test',
    questionAr: 'اشرح لمصور إعلانات مبتدئ لماذا يضيع نصف ميزانية الفيديو قبل الثانية الثالثة.',
    questionEn: 'Explain why half an ad budget evaporates before second 3.',
    hintAr: 'شبه أول ثانية بعنوان جريدة أو لافتة طريق سريعة.',
    hintEn: 'Compare second 1 to a highway billboard moving at 120 km/h.',
    moduleId: 'ads-legendary',
  },
  {
    id: 'feyn-cod',
    pillarId: 'foundations',
    titleAr: 'معادلة تقليل مرتجعات الـ COD',
    titleEn: 'Cutting COD Returns in MENA',
    questionAr: 'اشرح ببساطة لماذا يتراجع العميل عن استلام طلب كان متحمساً له أمس.',
    questionEn: 'Explain simply why excited COD buyers cancel the next day.',
    hintAr: 'تذكر برود الحماس والشك في جودة المنتج قبل رؤيته.',
    hintEn: 'Tie it to fading excitement and fear of blind payment.',
    moduleId: 'cultural',
  },
  {
    id: 'feyn-silence',
    pillarId: 'closing',
    titleAr: 'قوة الصمت بعد السعر',
    titleEn: 'The Power of Post-Price Silence',
    questionAr: 'اشرح لماذا يفسد البائع عرضه بنفسه حين يستمر في الكلام بعد ذكر السعر.',
    questionEn: 'Explain why continuing to talk after giving price kills momentum.',
    hintAr: 'قارنه بإلقاء الكرة في ملعب اللاعب الآخر وانتظار التمريرة.',
    hintEn: 'Compare it to passing the ball and giving them room to catch it.',
    moduleId: 'live-pitch',
  },
  {
    id: 'feyn-guarantee',
    pillarId: 'offers',
    titleAr: 'الضمان المشروط الذكي',
    titleEn: 'Conditional Risk Reversal',
    questionAr: 'كيف توضّح لمدير خائف من الخسارة أن الضمان الذكي يزيد أرباحه لا مرتجعاته؟',
    questionEn: 'Explain to a cautious founder why smart guarantees raise profit, not refunds.',
    hintAr: 'ميّز بين "رجّع الفلوس بلا سبب" وبين "التزم بالخطوات ونضمن النتيجة".',
    hintEn: 'Contrast no-questions refunds with milestone-based accountability.',
    moduleId: 'hormozi-books',
  },
  {
    id: 'feyn-ltvcac',
    pillarId: 'demand',
    titleAr: 'نسبة LTV / CAC البسيطة',
    titleEn: 'Simple LTV to CAC Math',
    questionAr: 'اشرح لصاحب مشروع صغير معنى هذه النسبة بمثال كافيه أو مطعم عادي.',
    questionEn: 'Explain LTV:CAC using a neighborhood coffee shop example.',
    hintAr: 'تكلفة كوبون أول زيارة مقابل ما يدفعه الزبون الدائم خلال سنة.',
    hintEn: 'First-visit coupon cost versus a loyal customer’s annual spend.',
    moduleId: 'global-playbook',
  },
  {
    id: 'feyn-ego',
    pillarId: 'foundations',
    titleAr: 'فصل الذات عن رفض العميل',
    titleEn: 'Detaching Ego from Rejection',
    questionAr: 'ماذا تقول لموظف مبيعات جديد انحبط بعد 3 مكالمات مرفوضة متتالية؟',
    questionEn: 'What would you tell a new rep discouraged after 3 straight "no" calls?',
    hintAr: 'تذكر نادل القهوة الذي يسأل "هل تريد قهوة؟" دون أن يحزن لو قيل له لا.',
    hintEn: 'Think of a barista offering coffee calmly with zero ego bruise.',
    moduleId: 'mindset',
  },
  {
    id: 'feyn-compound',
    pillarId: 'mastery',
    titleAr: 'أثر التحسين التراكمي 10% × 3',
    titleEn: 'Compounding 10% Revenue Levers',
    questionAr: 'اشرح لماذا تحسين 3 تفاصيل بسيطة أفضل من البحث عن معجزة واحدة تضاعف الإعلان.',
    questionEn: 'Explain why 3 small 10% lifts beat chasing one miracle hack.',
    hintAr: 'استخدم الحساب البسيط: 1.1 × 1.1 × 1.1 = 1.33.',
    hintEn: 'Walk through the plain math: 1.1 × 1.1 × 1.1 = 1.33.',
    moduleId: 'simulator',
  },
  {
    id: 'feyn-sm2',
    pillarId: 'mastery',
    titleAr: 'لماذا ينفع التكرار المتباعد؟',
    titleEn: 'Why Spaced Recall Works',
    questionAr: 'اشرح في جملتين لماذا تذاكر 10 دقائق يومياً وتتفوق على من يحشو رأسه 4 ساعات ليلة الامتحان.',
    questionEn: 'Explain in 2 lines why 10 min daily beats a 4-hour cram.',
    hintAr: 'فكّر في تمرين العضلة بانتظام مقابل حمل وزن مستحيل مرة واحدة.',
    hintEn: 'Compare consistent gym reps to lifting way too much once.',
    moduleId: 'cards',
  },
];

export const INTERLEAVED_DRILLS: InterleavedDrillItem[] = [
  {
    id: 'drill-1',
    pillarId: 'closing',
    linkedCardId: 'card-c1',
    contextAr: 'مكالمة B2B عالية القيمة — بعد شرح السعر',
    contextEn: 'High-ticket B2B call — right after quoting price',
    questionAr: 'قال العميل: "الفكرة ممتازة بس محتاج أفكر وأكلمك الأسبوع الجاي". ما الرد الأقوى؟',
    questionEn: 'Buyer says: "Great idea, I’ll think about it and call next week." Best move?',
    optionsAr: [
      'تمام، هبعتلك السعر بخصم 10% لو قررت النهارده.',
      'ولا يهمك، بعيداً عن التوقيت لحظة، هل شايف إن الحل نفسه مناسب لمشكلتك فعلاً؟',
      'لو ما بدأتش النهارده هتخسر العرض للأبد.',
      'حاضر تحت أمرك، هستنى مكالمتك الأسبوع الجاي.',
    ],
    optionsEn: [
      'Sure, I can give 10% off if you confirm today.',
      'Totally fair—setting timing aside for a moment, do you feel the solution itself fits your goal?',
      'If you wait until next week the offer disappears forever.',
      'No problem, I’ll wait for your call next week.',
    ],
    correctIndex: 1,
    explanationAr: 'الرد الصحيح يعزل الاعتراض الحقيقي بهدوء ليعرف أي ركن من الـ 3 عشرات منخفض، دون ضغط مصطنع أو خصم عشوائي.',
    explanationEn: 'This calmly isolates the true blocker across the Three Tens without needy pressure or discounting.',
    moduleId: 'curriculum',
  },
  {
    id: 'drill-2',
    pillarId: 'offers',
    linkedCardId: 'card-o1',
    contextAr: 'تطوير عرض خدمة استشارات أو تدريب',
    contextEn: 'Upgrading a consulting or coaching offer',
    questionAr: 'منافسك يبيع نفس الخدمة بنصف السعر. كيف تجعل عرضك أنت الاختيار الأفضل فوراً؟',
    questionEn: 'A rival sells the same service at half price. How do you win without discounting?',
    optionsAr: [
      'تخفض سعرك لتكون أرخص منه بـ 5% فقط.',
      'تضيف شروحات فيديو أطول بـ 10 ساعات.',
      'تختصر زمن وصول النتيجة وتنفذ عنه الجزء الأصعب مع ضمان واضح.',
      'تهاجم المنافس في إعلاناتك الممولة.',
    ],
    optionsEn: [
      'Undercut the rival by 5% immediately.',
      'Add 10 more hours of extra video lectures.',
      'Collapse time delay, remove buyer effort with templates/execution, and add a clear guarantee.',
      'Attack the competitor openly in paid ads.',
    ],
    correctIndex: 2,
    explanationAr: 'رفع البسط (اليقين) وتصفير المقام (الزمن والجهد) في معادلة القيمة يرفع قيمة عرضك أضعافاً دون لمس السعر.',
    explanationEn: 'Crushing delay and effort in the Value Equation multiplies appeal far better than cutting price.',
    moduleId: 'hormozi-academy',
  },
  {
    id: 'drill-3',
    pillarId: 'demand',
    linkedCardId: 'card-d1',
    contextAr: 'حملة ريلز ممولة للسوق المصري',
    contextEn: 'Paid Reels campaign in Egypt',
    questionAr: 'سجلت فيديو إعلانياً لكن 70% من الناس تغلقه قبل الثانية الثانية. ما أول تعديل؟',
    questionEn: '70% of viewers swipe past your video ad before second 2. What do you fix first?',
    optionsAr: [
      'رفع ميزانية الإعلان اليومية للضعف.',
      'تغيير بداية أول 1.5 ثانية لتبدأ بمشكلة محددة وبرهان بصري صادم بلا صوت.',
      'تغيير لون اللوجو في نهاية الفيديو.',
      'إطالة الفيديو دقيقة إضافية لشرح تفاصيل الشركة.',
    ],
    optionsEn: [
      'Double the daily ad budget immediately.',
      'Rewrite the first 1.5s with a sharp buyer problem and muted visual proof.',
      'Change the logo animation at the end.',
      'Extend the video by one minute to explain company history.',
    ],
    correctIndex: 1,
    explanationAr: 'ضعف الاحتفاظ في أول ثانيتين مشكلة خطاف 100%؛ زيادة الميزانية حينها تحرق المال بسرعة أكبر.',
    explanationEn: 'Early drop-off is strictly a hook problem; scaling spend just burns cash faster.',
    moduleId: 'ads-legendary',
  },
  {
    id: 'drill-4',
    pillarId: 'foundations',
    linkedCardId: 'card-f2',
    contextAr: 'متجر إلكتروني — دفع عند الاستلام (COD)',
    contextEn: 'E-commerce store — Cash on Delivery (COD)',
    questionAr: 'نسبة رفض الاستلام وصلت 40%. ما أقوى خطوتين معاً لعلاج النزيف فوراً؟',
    questionEn: 'COD return rate hit 40%. Which combo fixes the leak fastest?',
    optionsAr: [
      'إلغاء خدمة الدفع عند الاستلام نهائياً رغم خوف العملاء.',
      'التأكيد خلال 4 دقائق + رسالة ضمان وحق المعاينة قبل الدفع.',
      'الاتصال بعد الشحن بـ 3 أيام لتذكير العميل.',
      'مضاعفة رسوم الشحن لمعاقبة العميل.',
    ],
    optionsEn: [
      'Ban COD overnight despite buyer hesitation.',
      'Confirm inside 4 minutes plus clear inspect-before-pay reassurance.',
      'Call 3 days after dispatch to remind buyers.',
      'Double shipping fees to discourage cancellations.',
    ],
    correctIndex: 1,
    explanationAr: 'تأكيد سريع قبل فتور الحماس + إزالة خوف الدفع الأعمى بحق المعاينة هو أساس الكاش السريع في منطقتنا.',
    explanationEn: 'Instant confirmation plus visible risk removal neutralizes both regret and distrust.',
    moduleId: 'cultural',
  },
  {
    id: 'drill-5',
    pillarId: 'closing',
    linkedCardId: 'card-c5',
    contextAr: 'لحظة حسم السعر في اجتماع مع عميل خليجي',
    contextEn: 'Quoting final price in a Gulf executive meeting',
    questionAr: 'نطقت الرقم النهائي وسكت العميل 4 ثوانٍ يفكر. ماذا تفعل؟',
    questionEn: 'You state the final investment and the buyer stays silent for 4 seconds. Your move?',
    optionsAr: [
      'تسارع وتقول "ولو حابب ممكن نقسمها أو نعمل خصم بسيط".',
      'تشرح نفس المزايا من البداية مرة أخرى لتملأ الصمت.',
      'تلتزم الصمت الهادئ مع ابتسامة واثقة حتى يتحدث العميل أولاً.',
      'تسأل بسرعة: "الرقم غالي شوية صح؟".',
    ],
    optionsEn: [
      'Jump in offering installments or a quick discount.',
      'Re-pitch every feature to fill the awkward pause.',
      'Hold calm silence with relaxed presence and let the buyer speak first.',
      'Ask nervously: "Is that a bit too high?"',
    ],
    correctIndex: 2,
    explanationAr: 'الصمت بعد السعر يمنح العميل احتراماً لمعالجة القرار؛ كسر الصمت بتوتر يدمّر هيبتك وهامش ربحك.',
    explanationEn: 'Calm silence honors decision space; anxious talking instantly concedes leverage.',
    moduleId: 'live-pitch',
  },
  {
    id: 'drill-6',
    pillarId: 'mastery',
    linkedCardId: 'card-m1',
    contextAr: 'قرار إداري لمضاعفة أرباح الربع القادم',
    contextEn: 'Quarterly leadership growth decision',
    questionAr: 'أي خطة تعطي صافي ربح أعلى عادةً بدون مضاعفة ميزانية الإعلانات؟',
    questionEn: 'Which plan typically yields higher net profit without doubling ad spend?',
    optionsAr: [
      'تحسين معدل الإغلاق 10% + رفع متوسط السلة 10% + متابعة المترددين.',
      'مضاعفة عدد البوستات العشوائية بدون تتبع مبيعات.',
      'تقديم خصم 20% طوال الشهر لجذب أي عميل.',
      'فتح 3 خطوط منتجات جديدة غير مجربة مرة واحدة.',
    ],
    optionsEn: [
      'Lift close rate 10% + raise AOV 10% + structured follow-up on warm leads.',
      'Double random social posts with no sales tracking.',
      'Run a flat 20% discount all month.',
      'Launch 3 untested product lines simultaneously.',
    ],
    correctIndex: 0,
    explanationAr: 'التحسينات الصغيرة المتزامنة على أذرع التحويل تضاعف الكاش الصافي بأمان وتقلل تكلفة الاستحواذ.',
    explanationEn: 'Stacked small improvements compound net margin safely while lowering effective CAC.',
    moduleId: 'simulator',
  },
  {
    id: 'drill-7',
    pillarId: 'offers',
    linkedCardId: 'card-o2',
    contextAr: 'صياغة ضمان لعرض عالي القيمة',
    contextEn: 'Designing a guarantee for a premium service',
    questionAr: 'صاحب الشركة يخشى من استغلال ضمان "استرجاع كامل بلا شروط". ما البديل الأذكى؟',
    questionEn: 'A founder fears abusing an unconditional refund. What is the smarter design?',
    optionsAr: [
      'حذف الضمان تماماً وكتابة "لا يوجد استرجاع".',
      'ضمان مشروط بالالتزام: نفّذ الخطوات الـ 3 الأساسية وإذا لم تتحقق النتيجة نعمل معك مجاناً حتى تتحقق.',
      'كتابة ضمان غامض بحروف صغيرة لا يقرأها العميل.',
      'رفع السعر 50% فقط لتغطية الغضب المتوقع.',
    ],
    optionsEn: [
      'Remove all guarantees and state "all sales final".',
      'Conditional guarantee: complete the 3 key milestones and we keep working free until achieved.',
      'Hide confusing fine print so nobody claims it.',
      'Raise price 50% simply to brace for angry buyers.',
    ],
    correctIndex: 1,
    explanationAr: 'الضمان المشروط ينقل الثقة للعميل الجاد ويحفّزه على التطبيق، وفي الوقت نفسه يفرز غير الجادين.',
    explanationEn: 'Action-based guarantees inspire serious buyers while shielding margin from non-implementers.',
    moduleId: 'hormozi-academy',
  },
  {
    id: 'drill-8',
    pillarId: 'demand',
    linkedCardId: 'card-d6',
    contextAr: 'إدارة رسائل الواتساب المتراكمة',
    contextEn: 'Managing stalled WhatsApp inquiries',
    questionAr: '50 عميلاً سألوا عن السعر الأسبوع الماضي ولم يردوا. ما أفضل رسالة متابعة؟',
    questionEn: '50 leads asked price last week and vanished. Best follow-up message?',
    optionsAr: [
      'لو سمحت ليه ما رديتش؟',
      'خصم إضافي أخير اليوم فقط لو حولت الآن!!',
      'مرحباً [الاسم]، هل ما زالت [المشكلة] أولوية عندك هذا الشهر أم أجّلت الخطة؟ (مع نصيحة سريعة مفيدة).',
      'إرسال 5 صور للمنتج بدون أي كلام.',
    ],
    optionsEn: [
      'Why didn’t you reply back?',
      'FINAL LAST-CHANCE DISCOUNT if you pay right now!!',
      'Hi [Name], is solving [goal] still a priority this month, or on pause? (plus 1 quick helpful insight).',
      'Blasting 5 product photos with zero text.',
    ],
    correctIndex: 2,
    explanationAr: 'سؤال هادئ يعطي حرية قول "لا" أو "نعم" مع قيمة مفيدة يعيد فتح 20% إلى 35% من المحادثات النائمة.',
    explanationEn: 'A respectful low-pressure question paired with value re-opens warm paused threads naturally.',
    moduleId: 'global-playbook',
  },
  {
    id: 'drill-9',
    pillarId: 'closing',
    linkedCardId: 'card-c4',
    contextAr: 'التدريب الصوتي على جملة الضمان',
    contextEn: 'Vocal rehearsal of your guarantee statement',
    questionAr: 'أي أداء صوتي يجعل جملة "ستشعر بفرق واضح خلال أسبوع" أكثر إقناعاً؟',
    questionEn: 'Which delivery makes "you’ll see clear results in a week" most believable?',
    optionsAr: [
      'نطقها بسرعة عالية وبصوت مرتفع جداً.',
      'رفع نغمة الصوت في كلمة "أسبوع" وكأنك تنتظر موافقته.',
      'نطقها بهدوء وثبات مع خفض طبقة الصوت في آخر كلمة.',
      'الضحك الخفيف لتخفيف التوتر.',
    ],
    optionsEn: [
      'Rapid, loud, overly hyped energy.',
      'Rising upward pitch on "week" as if seeking approval.',
      'Calm steady pace with grounded downward pitch on the final word.',
      'Nervous chuckling to lighten tension.',
    ],
    correctIndex: 2,
    explanationAr: 'النبرة الهابطة والهادئة ترسل يقيناً حقيقياً لعقل العميل الباطن وتضاعف تصديق الوعد.',
    explanationEn: 'Grounded downward inflection signals conviction rather than seeking permission.',
    moduleId: 'tonalities',
  },
  {
    id: 'drill-10',
    pillarId: 'foundations',
    linkedCardId: 'card-f1',
    contextAr: 'تحضير ذهني قبل أهم مكالمة في الشهر',
    contextEn: 'Mental reset before your biggest call this month',
    questionAr: 'تعرّضت لرفض محبط من عميلين صباحاً. ماذا تفعل قبل دخول المكالمة الثالثة المهمة؟',
    questionEn: 'Two tough rejections hit this morning before a huge call. Best reset?',
    optionsAr: [
      'تدخل مباشرة بنفس الضيق حتى لا تضيع الوقت.',
      'تأخذ 2 دقيقة فصل ذهني، تدوّن ملاحظة واحدة من المكالمة السابقة، وتدخل كأنك طبيب خبير.',
      'تؤجل جميع مكالمات الأسبوع خوفاً من تكرار الرفض.',
      'تبدأ المكالمة الثالثة بتقديم خصم وقائي من أول دقيقة.',
    ],
    optionsEn: [
      'Jump straight in carrying the same frustration.',
      'Take 2 minutes to reset, extract 1 lesson, and enter as a calm fresh advisor.',
      'Cancel the rest of the week’s calls.',
      'Lead with a defensive discount in minute one.',
    ],
    correctIndex: 1,
    explanationAr: 'العميل الجديد لا ذنب له في المكالمات السابقة؛ فصل الحالة الذهنية في دقيقتين يحمي أرباح يومك.',
    explanationEn: 'A 2-minute state reset protects your biggest opportunity from past call residue.',
    moduleId: 'mindset',
  },
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestionItem[] = [
  {
    id: 'diag-foundations',
    pillarId: 'foundations',
    questionAr: 'عندما تسمع رفضاً قاسياً أو مقارنة بمنافس أرخص، كيف تكون حالتك الذهنية عادةً؟',
    questionEn: 'When hearing harsh rejection or cheap rival comparisons, how steady are you?',
    optionsAr: [
      'أتأثر وأرتبك أو أميل لإعطاء خصم بسرعة.',
      'أحاول الرد بهدوء لكن أحياناً أضغط بالكلام.',
      'أفصل ذاتي تماماً وأقود الحوار بأسئلة هادئة.',
    ],
    optionsEn: [
      'Rattled or tempted to discount right away.',
      'Mostly calm, occasionally over-explaining.',
      'Fully detached, calmly guiding with questions.',
    ],
    scores: [32, 62, 88],
  },
  {
    id: 'diag-offers',
    pillarId: 'offers',
    questionAr: 'هل يمتلك عرضك الحالي قيمة مضافة وضماناً واضحاً يجعل مقارنته بالسعر فقط صعبة؟',
    questionEn: 'Does your offer stack bonuses and risk reversal beyond raw price?',
    optionsAr: [
      'لا، أبيع نفس المنتج أو الخدمة كما يبيعها السوق.',
      'عندي ميزة جيدة لكن بدون ضمان أو تكديس واضح.',
      'نعم، عرض متكامل بضمان وتقليص واضح للجهد والزمن.',
    ],
    optionsEn: [
      'No, it looks mostly like every competitor.',
      'Some strengths, weak guarantee or bonus stack.',
      'Yes, crisp value stack with clear risk reversal.',
    ],
    scores: [30, 58, 86],
  },
  {
    id: 'diag-demand',
    pillarId: 'demand',
    questionAr: 'ما مدى قوة خطافاتك الإعلانية (أول 1.5 ثانية) ومراقبة جودة الإعلان قبل التمويل؟',
    questionEn: 'How strong are your 1.5s ad hooks and pre-spend quality checks?',
    optionsAr: [
      'أطلق إعلانات عامة دون اختبار خطاف أو كتم صوت.',
      'أكتب خطافاً جيداً أحياناً دون نظام فحص ثابت.',
      'أختبر عدة خطافات بالبرهان البصري وأراجع بوابات الجودة.',
    ],
    optionsEn: [
      'Generic ads with no hook or mute testing.',
      'Decent hooks sometimes, no repeatable checklist.',
      'Systematic multi-hook proof testing with QC checks.',
    ],
    scores: [28, 56, 85],
  },
  {
    id: 'diag-closing',
    pillarId: 'closing',
    questionAr: 'هل تتقن تشخيص العشرة الناقصة واستخدام الصمت والنبرة الهابطة عند إعلان السعر؟',
    questionEn: 'How consistently do you isolate the weak Ten and hold post-price silence?',
    optionsAr: [
      'أكتفي بشرح المواصفات وانتظار قرار العميل.',
      'أتعامل مع بعض الاعتراضات لكن أكسر الصمت أحياناً.',
      'أعزل الاعتراض الحقيقي، أتحكم بنبرتي، وألتزم الصمت بثقة.',
    ],
    optionsEn: [
      'Mostly pitching features and hoping for a yes.',
      'Handle some objections but break silence often.',
      'Isolate cleanly, control tone, and own silence.',
    ],
    scores: [32, 60, 88],
  },
  {
    id: 'diag-mastery',
    pillarId: 'mastery',
    questionAr: 'هل تراجع أرقام التحويل (العملاء / الإغلاق / متوسط السلة) وتتدرب أسبوعياً؟',
    questionEn: 'Do you track leads/close/AOV and run deliberate weekly drills?',
    optionsAr: [
      'لا يوجد تتبع أو تدريب منتظم حالياً.',
      'أتابع المبيعات الإجمالية فقط دون تحليل أسبوعي.',
      'أراقب الأرقام الثلاثة وأتدرب بانتظام على نقاط ضعفي.',
    ],
    optionsEn: [
      'No regular metrics tracking or practice yet.',
      'Track total sales only without weekly review.',
      'Track all 3 levers and drill weak spots weekly.',
    ],
    scores: [26, 58, 86],
  },
];
