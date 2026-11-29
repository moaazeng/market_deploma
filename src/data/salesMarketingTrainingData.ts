export interface BowtieStage {
  id: string;
  side: 'pre-sale' | 'commit' | 'post-sale';
  step: string;
  name: string;
  nameAr: string;
  metric: string;
  metricAr: string;
  playbook: string;
  playbookAr: string;
}

export interface SpicedElement {
  letter: string;
  name: string;
  nameAr: string;
  focus: string;
  focusAr: string;
  diagnosticQuestions: string[];
  diagnosticQuestionsAr: string[];
}

export interface GongBenchmarkItem {
  id: string;
  metric: string;
  optimalValue: string;
  optimalValueAr: string;
  dangerZone: string;
  dangerZoneAr: string;
  sampleSize: string;
  actionableRule: string;
  actionableRuleAr: string;
}

export interface BuyingInfluenceRole {
  role: string;
  roleAr: string;
  keyQuestion: string;
  keyQuestionAr: string;
  vetoPower: string;
  vetoPowerAr: string;
  marketingFuel: string;
  marketingFuelAr: string;
}

export interface GrowthLoopSystem {
  id: string;
  name: string;
  nameAr: string;
  engineType: string;
  engineTypeAr: string;
  cycleSteps: string[];
  cycleStepsAr: string[];
  retentionLever: string;
  retentionLeverAr: string;
}

export interface DemandCompareItem {
  dimension: string;
  dimensionAr: string;
  demandCreation: string;
  demandCreationAr: string;
  demandCapture: string;
  demandCaptureAr: string;
}

export interface TrainingPillarItem {
  id: string;
  framework: string;
  frameworkAr: string;
  researcher: string;
  evidenceStat: string;
  evidenceStatAr: string;
  summary: string;
  summaryAr: string;
  applicationSteps: string[];
  applicationStepsAr: string[];
}

export interface CompetencySkill {
  id: string;
  domain: 'sales' | 'marketing' | 'training';
  domainLabel: string;
  domainLabelAr: string;
  skillName: string;
  skillNameAr: string;
  standardSource: string;
  masteryIndicator: string;
  masteryIndicatorAr: string;
}

export interface RoleplayArenaScenario {
  id: string;
  title: string;
  titleAr: string;
  category: string;
  categoryAr: string;
  buyerPersona: string;
  buyerPersonaAr: string;
  objectionLine: string;
  objectionLineAr: string;
  timeLimitSec: number;
  requiredSignals: string[];
  requiredSignalsAr: string[];
  modelRebuttal: string;
  modelRebuttalAr: string;
  rubricNotes: string;
  rubricNotesAr: string;
}

export const bowtieStages: BowtieStage[] = [
  {
    id: 'bt-1',
    side: 'pre-sale',
    step: '01 · Awareness',
    name: 'Demand Creation (95% Dark Funnel)',
    nameAr: '01 · خلق الطلب (95% خارج الفانل)',
    metric: 'Unprompted Brand Recall & Share of Search',
    metricAr: 'التذكر التلقائي للبراند وحصة البحث',
    playbook: 'Educate future buyers via dark-social content, podcasts, and Byron Sharp Category Entry Points before they start shopping.',
    playbookAr: 'ثقّف المشترين قبل دخولهم السوق عبر المحتوى القيّم ونقاط دخول الفئة (CEPs) لبناء توافر ذهني عميق.'
  },
  {
    id: 'bt-2',
    side: 'pre-sale',
    step: '02 · Education',
    name: 'Demand Capture & Prospecting',
    nameAr: '02 · اقتناص الطلب والتنقيب',
    metric: 'SQL Conversion & Outbound Reply Rate',
    metricAr: 'معدل تحويل العملاء المؤهلين والاستجابة',
    playbook: 'Harvest active 5% intent via targeted outreach (Core Four + Blount 30-Day Rule) without choking pipeline on empty MQLs.',
    playbookAr: 'اقتنص الـ 5% الجاهزين للشراء عبر التواصل الذكي وتصفية الجدية دون إغراق الفريق بعملاء MQLs وهميين.'
  },
  {
    id: 'bt-3',
    side: 'pre-sale',
    step: '03 · Selection',
    name: 'SPICED + MEDDPICC Qualification',
    nameAr: '03 · التشخيص المعمق والاعتماد',
    metric: '43:57 Talk Ratio · 11–14 Qs · Pricing Call 1',
    metricAr: 'نسبة 43:57 · 11-14 سؤالاً · تسعير بأول مكالمة',
    playbook: 'Diagnose Impact & Critical Event, satisfy the 4 Buying Influences, and eliminate FOMU using JOLT de-risking.',
    playbookAr: 'شخّص الأثر المالي والحدث الحرج، غطِّ المؤثرين الأربعة في القرار، وأزل خوف الخطأ (FOMU) عبر ضمانات JOLT.'
  },
  {
    id: 'bt-4',
    side: 'commit',
    step: '04 · Commit Knot',
    name: 'Decision & Clean Handoff',
    nameAr: '04 · عقد الالتزام والتسليم المنضبط',
    metric: 'Win Rate & Contract Velocity',
    metricAr: 'معدل الإغلاق وسرعة توقيع العقود',
    playbook: 'Seal with Belfort Reasonable Man & 3 Tens certainty, then transfer the exact SPICED Impact promise directly to Customer Success.',
    playbookAr: 'أغلق بيقين الـ 10 الثلاثة ونبرة الرجل العاقل، وسلّم وعد "الأثر المالي" حرفياً لفريق نجاح العملاء.'
  },
  {
    id: 'bt-5',
    side: 'post-sale',
    step: '05 · Onboarding',
    name: 'First Impact Delivery (Time-to-Value)',
    nameAr: '05 · تحقيق أول أثر سريع (TTV)',
    metric: 'Day-14 Activation & Onboarding CSAT',
    metricAr: 'نسبة التفعيل خلال 14 يوماً ورضا البداية',
    playbook: 'Crush Hormozi Time Delay: deliver tangible ROI milestone fast so the champion becomes a vocal internal advocate.',
    playbookAr: 'اسحق عامل التأخير الزمني (هورموزي): حقق فوزاً سريعاً ملموساً ليصبح البطل الداخلي مروجاً متحمساً لك.'
  },
  {
    id: 'bt-6',
    side: 'post-sale',
    step: '06 · Adoption & Impact',
    name: 'Renewal & Net Revenue Expansion (NRR)',
    nameAr: '06 · التجديد والتوسع والترشيح (NRR)',
    metric: 'NRR > 120% · Referral Loop Velocity',
    metricAr: 'صافي احتفاظ بالعوائد > 120% وحلقة ترشيحات',
    playbook: 'Compound recurring revenue through multi-department expansion, pricing value-metrics, and referral loops.',
    playbookAr: 'ضاعف العائد المتكرر بالتوسع عبر أقسام الشركة، ربط التسعير بالقيمة، وتغذية حلقة الإحالات والنمو.'
  }
];

export const spicedFramework: SpicedElement[] = [
  {
    letter: 'S',
    name: 'Situation',
    nameAr: 'الوضع الراهن (Situation)',
    focus: 'Verify pre-researched facts and map context without grilling the executive.',
    focusAr: 'تحقق من الحقائق المدروسة مسبقاً وافهم السياق دون أسئلة مملة.',
    diagnosticQuestions: [
      'Before our call I noted your expansion into 3 new regions—how is the revenue team structured across them?',
      'Which systems currently govern your daily pipeline handoff?'
    ],
    diagnosticQuestionsAr: [
      'قبل مكالمتنا لاحظت توسعكم في 3 مناطق جديدة—كيف يتوزع هيكل المبيعات بينها حالياً؟',
      'ما المنظومة التي تدير تدفق الفرص والتنفيذ اليومي لديكم الآن؟'
    ]
  },
  {
    letter: 'P',
    name: 'Pain',
    nameAr: 'الألم الصريح (Pain)',
    focus: 'Isolate rational and emotional bottlenecks blocking priority initiatives.',
    focusAr: 'اعزل الاختناقات التشغيلية والعاطفية التي تعطل أولويات العميل.',
    diagnosticQuestions: [
      'Where do deals slow down most unpredictably once a proposal is delivered?',
      'What operational friction is creating the most fatigue for your leadership team?'
    ],
    diagnosticQuestionsAr: [
      'أين تتباطأ الصفقات بشكل مفاجئ بعد تسليم العرض المالي؟',
      'ما الاحتكاك اليومي الذي يسبب أكبر إرهاق للإدارة العليا وفريق التنفيذ؟'
    ]
  },
  {
    letter: 'I',
    name: 'Impact',
    nameAr: 'الأثر المالي (Impact)',
    focus: 'Translate pain into quantified revenue, cost, or risk-mitigation numbers.',
    focusAr: 'حوّل الألم إلى أرقام مالية واضحة في الإيرادات أو التكلفة أو تقليل المخاطر.',
    diagnosticQuestions: [
      'If we solve that 18% late-stage leakage over the next two quarters, what does that unlock in EBITDA?',
      'How many executive hours or opportunity dollars are lost monthly while this stays unsolved?'
    ],
    diagnosticQuestionsAr: [
      'إذا عالجنا تسريب الـ 18% هذا خلال ربعين، كم سيضيف ذلك لصافي أرباحكم (EBITDA)؟',
      'كم ساعة قيادية وكم من العوائد المهدرة تخسرون شهرياً بسبب بقاء هذه الثغرة؟'
    ]
  },
  {
    letter: 'C',
    name: 'Critical Event',
    nameAr: 'الحدث الحرج والموعد (Critical Event)',
    focus: 'Anchor "Why now?" in a real external deadline—never a seller-invented discount.',
    focusAr: 'اربط الاستعجال بموعد حرج حقيقي لدى العميل لا بخصم مصطنع من البائع.',
    diagnosticQuestions: [
      'What happens on your board review or launch date if a new system isn’t live by Day 1 of Q3?',
      'Working backward from your regulatory/budget deadline, when must onboarding start?'
    ],
    diagnosticQuestionsAr: [
      'ماذا سيحدث في مراجعة مجلس الإدارة أو موعد الإطلاق إذا لم يعمل النظام قبل بداية الربع الثالث؟',
      'وبالعد العكسي من موعدكم النهائي، متى يجب أن نبدأ التشغيل الفعلي؟'
    ]
  },
  {
    letter: 'D',
    name: 'Decision',
    nameAr: 'آلية القرار واللجنة (Decision)',
    focus: 'Map buying influences, security/legal steps, and exact evaluation criteria.',
    focusAr: 'ارسم خريطة المؤثرين الأربعة ومعايير الاختيار وخطوات الموافقة القانونية.',
    diagnosticQuestions: [
      'Beyond ROI metrics, what security or legal criteria does Finance/Procurement need verified?',
      'Who else is part of the final decision committee, and how have you approved similar investments?'
    ],
    diagnosticQuestionsAr: [
      'بجانب العائد المالي، ما المعايير الأمنية والقانونية التي تشترطها الإدارة المالية والمشتريات؟',
      'من أيضاً ضمن لجنة القرار النهائي، وكيف أقررتم استثمارات مشابهة سابقاً؟'
    ]
  }
];

export const gongLabsBenchmarks: GongBenchmarkItem[] = [
  {
    id: 'gong-talk',
    metric: 'Golden Talk-to-Listen Ratio',
    optimalValue: '43% Rep : 57% Buyer',
    optimalValueAr: '43% المتحدث : 57% المشتري',
    dangerZone: '65–72% Rep Talking (Monologue Trap)',
    dangerZoneAr: '65–72% كلام من البائع (فخ المحاضرة)',
    sampleSize: 'Millions of AI-analyzed B2B discovery calls',
    actionableRule: 'Keep turns crisp (< 45 seconds) and drive high speaker-switch cadence—discovery should feel like a focused tennis rally, never a lecture.',
    actionableRuleAr: 'اجعل مداخلاتك مركزة (< 45 ثانية) وحافظ على تبادل مستمر للأدوار؛ المكالمة الجيدة تشبه مباراة تنس لا خطبة طويلة.'
  },
  {
    id: 'gong-questions',
    metric: 'Optimal Targeted Question Count',
    optimalValue: '11 to 14 Questions Spread Naturally',
    optimalValueAr: '11 إلى 14 سؤالاً موزعة بذكاء',
    dangerZone: '< 11 (Shallow) or > 14 (Interrogation)',
    dangerZoneAr: '< 11 (سطحي) أو > 14 (تحقيق بوليسي)',
    sampleSize: '519,000+ B2B discovery calls',
    actionableRule: 'Distribute 11–14 open-ended questions smoothly across 3–4 core business problems rather than front-loading a robotic checklist.',
    actionableRuleAr: 'وزّع الأسئلة الـ 11–14 بشكل طبيعي حول 3 إلى 4 مشاكل جوهرية بدلاً من قراءة استمارة متتابعة في الدقائق الأولى.'
  },
  {
    id: 'gong-pricing',
    metric: 'First Pricing Discussion Timing',
    optimalValue: 'Call #1 Discovery (~42% Win Rate)',
    optimalValueAr: 'في مكالمة الاكتشاف الأولى (~42% نجاح)',
    dangerZone: 'Hidden Until Late Stage (~5% Win Rate)',
    dangerZoneAr: 'إخفاء السعر للنهاية (~5% نجاح)',
    sampleSize: 'Gong Deal Intelligence Pricing Benchmark',
    actionableRule: 'Anchor value first, then share transparent pricing bands on Call #1 to align budget expectations early and avoid dead-end proposals.',
    actionableRuleAr: 'أثبت القيمة أولاً ثم ناقش نطاق التسعير بشفافية في أول مكالمة لتفادي إهدار أسابيع على صفقات غير مؤهلة ميزانياً.'
  },
  {
    id: 'gong-research',
    metric: 'Pre-Call Intelligence & Urgency Signals',
    optimalValue: '15–20 min Enterprise Prep · Spot "Probably" vs. "Figure out"',
    optimalValueAr: '15–20 دقيقة بحث مسبق · رصد مؤشرات اللغة',
    dangerZone: '"Tell me what your company does"',
    dangerZoneAr: '"أخبرني ماذا تفعل شركتكم؟"',
    sampleSize: 'Gong Enterprise Linguistic Analysis',
    actionableRule: 'Never waste minutes 1–2 on Google-able facts. Track linguistic cues: "We’ll probably launch..." signals real traction; "We need to figure out..." flags stalled alignment.',
    actionableRuleAr: 'لا تضيع الدقيقتين الأوليين في أسئلة متاحة على الإنترنت. راقب الإشارات اللغوية: كلمة "غالباً سنبدأ" تعني جاهزية، بينما "ما زلنا نحاول معرفة..." تنذر بتعطيل.'
  }
];

export const millerHeimanInfluences: BuyingInfluenceRole[] = [
  {
    role: '1. Economic Buying Influence',
    roleAr: '1. المشتري الاقتصادي (صاحب القرار)',
    keyQuestion: '"What is the P&L ROI, capital efficiency, and strategic business fit?"',
    keyQuestionAr: '"ما العائد على الأرباح (EBITDA) وتوافق الصفقة مع رؤية الشركة؟"',
    vetoPower: 'Holds final budget approval & discretionary funding veto (CEO / CFO).',
    vetoPowerAr: 'يملك مفتاح الميزانية والفيتو المالي النهائي (المدير التنفيذي / المالي).',
    marketingFuel: 'Executive briefs, third-party ROI models, Profit Ability case proof.',
    marketingFuelAr: 'ملخصات تنفيذية مركزة ونماذج عائد استثمار موثقة.'
  },
  {
    role: '2. User Buying Influence',
    roleAr: '2. المشتري المستخدم (فريق التشغيل)',
    keyQuestion: '"Will this genuinely simplify my team’s daily workflow or add friction?"',
    keyQuestionAr: '"هل سيسهل هذا النظام عملي اليومي أم سيضيف أعباء جديدة؟"',
    vetoPower: 'Subtle sabotage or non-adoption if UX and onboarding seem painful.',
    vetoPowerAr: 'يعطل التبني عملياً إذا شعر بتعقيد النظام على يوميات فريقه.',
    marketingFuel: 'Day-1 quick-win walkthroughs, Done-For-You onboarding guarantees.',
    marketingFuelAr: 'عروض توضيحية عملية لسهولة الاستخدام وضمان التنفيذ الجاهز.'
  },
  {
    role: '3. Technical Buying Influence',
    roleAr: '3. المشتري التقني / الحارس (IT & Legal)',
    keyQuestion: '"Does this pass security, compliance, API, and procurement redlines?"',
    keyQuestionAr: '"هل يستوفي شروط الأمان، التكامل التقني، والعقود القانونية؟"',
    vetoPower: 'Cannot approve alone, but can block or kill any deal unilaterally.',
    vetoPowerAr: 'لا يملك قرار الشراء بمفرده لكنه يملك إسقاط الصفقة فوراً.',
    marketingFuel: 'Pre-built InfoSec, SLA, and paper-process documentation packets.',
    marketingFuelAr: 'ملفات جاهزة للأمان السيبراني والتكامل التقني والصيغ التعاقدية.'
  },
  {
    role: '4. The Coach / Champion',
    roleAr: '4. البطل الداخلي والمرشد (Coach)',
    keyQuestion: '"How do I win internally and get promoted/credited by bringing this solution?"',
    keyQuestionAr: '"كيف أنجح داخلياً وأحصد تقدير الإدارة عند تبني هذا الحل؟"',
    vetoPower: 'Shares internal committee politics and argues for you when you are not in the room.',
    vetoPowerAr: 'يكشف لك ديناميكية اللجنة الداخلية ويدافع عنك في الاجتماعات المغلقة.',
    marketingFuel: 'Shareable dark-funnel insight decks & 1-page internal business cases.',
    marketingFuelAr: 'عروض مصغرة جاهزة ليقدمها البطل داخلياً أمام مجلس الإدارة.'
  }
];

export const growthLoopSystems: GrowthLoopSystem[] = [
  {
    id: 'loop-content',
    name: 'UGC & Thought-Leadership Content Loop',
    nameAr: 'حلقة المحتوى المعرفي والانتشار العضوي',
    engineType: 'Compounding Organic Loop (Brian Balfour / Reforge)',
    engineTypeAr: 'حلقة نمو مركبة غير خطية (Reforge)',
    cycleSteps: [
      'Publish contrarian Dark-Funnel research & diagnostic frameworks',
      'New category buyers share & tag peers in industry communities',
      'Company captures insights & buyer objections from comments',
      'Insights fuel sharper next-wave content → lower CAC each quarter'
    ],
    cycleStepsAr: [
      'نشر أبحاث وتشخيصات عميقة تكسر المألوف في السوق',
      'العملاء يشاركون المحتوى مع نظرائهم في دوائر الأعمال (Dark Funnel)',
      'الفريق يحلل الأسئلة والاعتراضات الحقيقية من التفاعل',
      'تُنتج موجة محتوى أذكى تُخفض تكلفة الاستحواذ ربعاً بعد ربع'
    ],
    retentionLever: 'Higher cohort retention ensures buyers stay long enough to champion your benchmarks publicly.',
    retentionLeverAr: 'قوة الاحتفاظ بالعملاء تبقيهم شهود عيان ينشرون نتائجك باستمرار.'
  },
  {
    id: 'loop-viral',
    name: 'Causal Product & Referral Value Loop',
    nameAr: 'حلقة القيمة الفيروسية والإحالات الطبيعية',
    engineType: 'Product-Led & Account Expansion Loop',
    engineTypeAr: 'حلقة التوسع داخل الشركات والإحالات',
    cycleSteps: [
      'New buyer experiences Day-1 quick win via Done-For-You activation',
      'Workflow requires inviting CFO, Legal, or Cross-Border partners',
      'External stakeholders see seamless performance in real workflow',
      'Adjacent teams/companies convert into fresh paying seats or trials'
    ],
    cycleStepsAr: [
      'يلمس العميل نتيجة سريعة من اليوم الأول بفضل الإعداد المجهز بالكامل',
      'سير العمل يشرك المدير المالي أو الموردين أو الفروع الأخرى تلقائياً',
      'يشاهد الشركاء الخارجيون كفاءة المنظومة أثناء العمل الفعلي',
      'تتحول الأقسام أو الشركات المجاورة إلى عملاء جدد بمعدل استحواذ صفري'
    ],
    retentionLever: 'Reforge Rule: Retention is the core engine—if users churn before Day 30, every growth loop collapses to zero.',
    retentionLeverAr: 'قاعدة ريفورج: الاحتفاظ هو وقود الحلقة—إذا غادر العميل قبل 30 يوماً تنهار كل حلقات النمو.'
  }
];

export const demandGenComparison: DemandCompareItem[] = [
  {
    dimension: 'Market Addressable Share',
    dimensionAr: 'نسبة السوق المستهدفة',
    demandCreation: '~95% of your Total Addressable Market (not buying today, forming future preference).',
    demandCreationAr: '~95% من السوق (لا يشترون اليوم، لكنهم يبنون قناعتهم للمستقبل).',
    demandCapture: '~5% of your TAM actively searching Google, G2, or RFP channels right now.',
    demandCaptureAr: '~5% فقط ممن يبحثون الآن بنية شراء فورية عبر محركات البحث والمراجعات.'
  },
  {
    dimension: 'Primary Channels & Proof',
    dimensionAr: 'القنوات الرئيسية وطبيعة الأثر',
    demandCreation: 'Dark Funnel: LinkedIn thought leadership, executive podcasts, Byron Sharp CEP memory building.',
    demandCreationAr: 'القناة المظلمة (Dark Funnel): قيادة فكرية على لينكدإن، بودكاست، وبناء توافر ذهني (CEPs).',
    demandCapture: 'High-intent search, comparison pages, direct Core Four outreach, fast speed-to-lead.',
    demandCaptureAr: 'البحث ذو النية الشرائية العالية، صفحات المقارنة، والتواصل المباشر السريع.'
  },
  {
    dimension: 'Fatal Strategic Mistake',
    dimensionAr: 'الخطأ الاستراتيجي القاتل',
    demandCreation: 'Treating views or gated ebook downloads as "MQLs" and annoying readers with immediate cold sales calls.',
    demandCreationAr: 'اعتبار مجرد تحميل ملف "عميلاً مؤهلاً MQL" وإزعاجه باتصالات بيعية مقتحمة فورية.',
    demandCapture: 'Spending 100% of budget on Capture alone—creating brutal bidding wars and spiraling CAC.',
    demandCaptureAr: 'حرق 100% من الميزانية على الاقتناص فقط—مما يشعل حرب أسعار ويرفع تكلفة العميل CAC للضعف.'
  }
];

export const eliteTrainingScience: TrainingPillarItem[] = [
  {
    id: 'train-702010',
    framework: 'The 70-20-10 Sales & Marketing Mastery Ratio',
    frameworkAr: 'نموذج 70-20-10 لبناء المهارات التنفيذية المستدامة',
    researcher: 'Center for Creative Leadership · Modern GTM Enablement',
    evidenceStat: '70% Live Execution · 20% Peer Coaching · 10% Formal Study',
    evidenceStatAr: '70% تطبيق ميداني · 20% توجيه وأقران · 10% دراسة نظرية',
    summary: 'Passive lectures alone change zero real-world income. Elite performers anchor 10% core frameworks into 20% call-clip coaching and 70% deliberate field execution.',
    summaryAr: 'المحاضرات وحدها لا تغير نتائجك. النخبة يثبتون الـ 10% النظري عبر 20% نقد ومراجعة مكالمات، و70% تطبيق مباشر في صفقات حقيقية.',
    applicationSteps: [
      '10% Curriculum: Master Straight Line, SPICED, Sharp, Hormozi, and Voss concepts cleanly.',
      '20% Social Coaching: Record weekly roleplays & audit 3 winning/losing call clips ("Call Clip Library").',
      '70% Experiential Reps: Deploy one micro-skill inside live buyer calls and customer campaigns every single day.'
    ],
    applicationStepsAr: [
      '10% المنهج: إتقان أطر الخط المستقيم وSPICED وشارب وهورموزي وفوس بوضوح تام.',
      '20% التوجيه التفاعلي: تسجيل محاكاة أسبوعية وبناء مكتبة مقاطع مكالمات لتحليل الأداء.',
      '70% التنفيذ الميداني: تطبيق مهارة محددة يومياً في مكالمات العملاء الحية وحملات النمو.'
    ]
  },
  {
    id: 'train-ebbinghaus',
    framework: 'Beating Ebbinghaus’s Forgetting Curve (Spaced Microlearning)',
    frameworkAr: 'هزيمة منحنى النسيان (التكرار المتباعد والتعلم المصغر)',
    researcher: 'Hermann Ebbinghaus · Cognitive Retention Research',
    evidenceStat: '70–87% Forgotten in 30 Days → 120+ Day Mastery via Spaced Drills',
    evidenceStatAr: 'نسيان 70–87% خلال 30 يوماً ← إلى رسوخ +120 يوماً بالتكرار المتباعد',
    summary: 'Without active recall, 80% of a weekend workshop evaporates within a month. Spaced 3–5 minute microlearning bursts and flashcard challenges permanently rewire your sales reflexes.',
    summaryAr: 'بدون استرجاع نشط يتبخر 80% من أي دورة خلال شهر. دفعات التعلم المصغرة (3–5 دقائق) والمراجعة المتباعدة تحول المعرفة إلى رد فعل لاإرادي.',
    applicationSteps: [
      'Day 1 → Day 3 → Day 7 → Day 21 → Day 60 active recall check-ins on flashcards & tonal cues.',
      'Practice single 3-minute objection sprints right before high-stakes executive meetings or interviews.'
    ],
    applicationStepsAr: [
      'مراجعة نشطة مجدولة: اليوم 1 ← اليوم 3 ← اليوم 7 ← اليوم 21 ← اليوم 60 على الكروت والنبرات.',
      'تمرين سريع لمدة 3 دقائق على أصعب اعتراض قبل أي مقابلة قيادية أو صفقة كبرى مباشرة.'
    ]
  },
  {
    id: 'train-ericsson',
    framework: 'Anders Ericsson’s Deliberate Practice Loop',
    frameworkAr: 'حلقة التدريب المقصود (أندرس إريكسون)',
    researcher: 'K. Anders Ericsson (Expert Performance Science)',
    evidenceStat: 'Mindless Repetition = Zero Growth · Targeted Stretch = Mastery',
    evidenceStatAr: 'التكرار العشوائي يثبّت الأخطاء · الممارسة المقصودة تصنع العباقرة',
    summary: 'Making 100 bad cold calls daily only engraves bad habits. Deliberate practice isolates ONE micro-skill at the edge of your comfort zone, measures output immediately, and refines the next rep.',
    summaryAr: 'إجراء 100 مكالمة عشوائية يومياً يرسخ العادات السيئة. التدريب المقصود يعزل مهارة دقيقة واحدة، يقيسها فوراً، ويصححها في المحاولة التالية مباشرة.',
    applicationSteps: [
      '1. Isolate ONE micro-skill (e.g., downward inflection in the first 4s, or 4s Voss silence after mirroring).',
      '2. Perform inside a timed high-friction drill at stretch difficulty.',
      '3. Critique objectively against Gong 43:57 & vocal benchmarks, then re-run immediately.'
    ],
    applicationStepsAr: [
      '1. اعزل مهارة دقيقة واحدة (مثل خفض النبرة في أول 4 ثوانٍ، أو صمت الـ 4 ثوانٍ بعد المرآة).',
      '2. نفذها داخل محاكاة مضغوطة بالوقت تتحدى منطقة راحتك.',
      '3. قيّم الأداء بموضوعية وفق معايير Gong 43:57 والنبرات، ثم أعد المحاولة فوراً.'
    ]
  },
  {
    id: 'train-kirkpatrick',
    framework: 'Kirkpatrick’s 4 Levels of Training Evaluation',
    frameworkAr: 'مستويات كيركباتريك الأربعة لقياس أثر التدريب',
    researcher: 'Donald Kirkpatrick (Global Training Standard)',
    evidenceStat: 'L1 Reaction → L2 Learning → L3 Field Behavior → L4 Revenue ROI',
    evidenceStatAr: '1. الانطباع ← 2. الفهم ← 3. السلوك الميداني (الفجوة) ← 4. النتائج المالية',
    summary: 'Most programs stop at Level 1 & 2 ("I liked the workshop & passed the quiz"). Real sovereign mastery proves Level 3 (live call execution) and Level 4 (higher Win Rate, ACV & NRR).',
    summaryAr: 'أغلب البرامج تتوقف عند الإعجاب والاختبار النظري؛ الإتقان الحقيقي يُقاس بالسلوك الفعلي في المكالمات (المستوى 3) وقفزة الأرباح ومعدلات الإغلاق (المستوى 4).',
    applicationSteps: [
      'Level 1 (Reaction): High energy & relevance to current market deals.',
      'Level 2 (Learning): >= 80% score on Mastery Exam & Diagnostic Roleplays.',
      'Level 3 (Behavior — Critical Gap): Audited weekly across 3 real calls/emails (43:57 ratio, SPICED, JOLT).',
      'Level 4 (Results): Track Win Rate lift, shorter cycle length, higher EBITDA margin, and NRR.'
    ],
    applicationStepsAr: [
      'المستوى 1 (الرضا): وضوح وملاءمة المهارة لتحديات سوقك الحالي.',
      'المستوى 2 (التعلم): اجتياز الاختبار الشامل والمحاكاة بنسبة 80% فأعلى.',
      'المستوى 3 (السلوك — الجسر الحاسم): تدقيق 3 مكالمات حقيقية أسبوعياً (نسبة 43:57، قمع الألم، JOLT).',
      'المستوى 4 (النتائج): زيادة نسبة الإغلاق، تسريع الدورة البيعية، ورفع صافي الاحتفاظ بالعوائد.'
    ]
  }
];

export const competencyMatrix: CompetencySkill[] = [
  {
    id: 'comp-1',
    domain: 'sales',
    domainLabel: 'Sales Execution',
    domainLabelAr: 'مهارة بيعية',
    skillName: 'First 4 Seconds Acoustic Authority (Belfort)',
    skillNameAr: 'هيبة أول 4 ثوانٍ والنبرات الـ 10 (بلفورت)',
    standardSource: 'Straight Line + Vocal Resonance',
    masteryIndicator: 'Sounds sharp, warm-enthusiastic & peer-consultative within 4 seconds without screaming.',
    masteryIndicatorAr: 'صوت لماح وشغوف بطاقة متزنة ومكافئة للمديرين التنفيذيين خلال 4 ثوانٍ.'
  },
  {
    id: 'comp-2',
    domain: 'sales',
    domainLabel: 'Sales Execution',
    domainLabelAr: 'مهارة بيعية',
    skillName: 'Gong 43:57 Ratio & 11–14 Discovery Questions',
    skillNameAr: 'نسبة 43:57 و 11–14 سؤالاً تشخيصياً (Gong Labs)',
    standardSource: 'Gong Labs (519K+ Calls)',
    masteryIndicator: 'Buyer speaks ~57% across brisk conversational turns; pricing band aligned cleanly in Call #1.',
    masteryIndicatorAr: 'المشتري يتحدث 57% من الوقت، مع مناقشة نطاق الميزانية بثقة في المكالمة الأولى.'
  },
  {
    id: 'comp-3',
    domain: 'sales',
    domainLabel: 'Sales Execution',
    domainLabelAr: 'مهارة بيعية',
    skillName: 'SPICED + Sandler 8-Question Pain Funnel',
    skillNameAr: 'قمع ألم ساندلر + إطار SPICED المؤسسي',
    standardSource: 'Winning by Design + David Sandler',
    masteryIndicator: 'Quantifies financial Impact, ties urgency to real Critical Event, never demos before Pain is surfaced.',
    masteryIndicatorAr: 'تحويل الألم إلى رقم مالي وموعد حرج حقيقي دون استعجال عرض المنتج.'
  },
  {
    id: 'comp-4',
    domain: 'sales',
    domainLabel: 'Sales Execution',
    domainLabelAr: 'مهارة بيعية',
    skillName: 'Voss 4s Silence, Mirroring & JOLT FOMU Removal',
    skillNameAr: 'مرآة فوس وصمت 4 ثوانٍ + كسر الخوف بـ JOLT',
    standardSource: 'Chris Voss + Dixon JOLT Effect',
    masteryIndicator: 'Holds 4s silence cleanly, earns "That’s right", recommends 1 path & de-risks pilot.',
    masteryIndicatorAr: 'إجادة صمت 4 ثوانٍ للوصول لعبارة "هذا صحيح تماماً" وإزالة خوف القرار بتجربة آمنة.'
  },
  {
    id: 'comp-5',
    domain: 'sales',
    domainLabel: 'Sales Execution',
    domainLabelAr: 'مهارة بيعية',
    skillName: 'MEDDPICC + Miller Heiman 4 Buying Influences',
    skillNameAr: 'حوكمة MEDDPICC والمؤثرين الأربعة (Miller Heiman)',
    standardSource: 'MEDDPICC + Strategic Selling',
    masteryIndicator: 'Maps Economic, User, Technical/Legal & Coach stakeholders plus Paper Process before forecasting.',
    masteryIndicatorAr: 'التحقق من كل أعضاء لجنة القرار وإجراءات العقود قبل اعتماد توقع الإغلاق.'
  },
  {
    id: 'comp-6',
    domain: 'sales',
    domainLabel: 'Sales Execution',
    domainLabelAr: 'مهارة بيعية',
    skillName: 'Dual Cultural Calibration (Global ROI vs. Egyptian Osoul)',
    skillNameAr: 'المرونة الثقافية (المعيار الدولي مقابل الأصول المصرية)',
    standardSource: 'Cross-Cultural Sovereign Framework',
    masteryIndicator: 'Switches seamlessly between tight P&L brevity abroad and dignified "شراء الخاطر" hospitality in Egypt/MENA.',
    masteryIndicatorAr: 'تبديل فوري متقن بين اختصار الأرقام عالمياً وفن الكرم وشراء الخاطر في السوق المصري.'
  },
  {
    id: 'comp-7',
    domain: 'marketing',
    domainLabel: 'Marketing Mastery',
    domainLabelAr: 'مهارة تسويقية',
    skillName: 'Byron Sharp CEP & Binet-Field Profit Horizon',
    skillNameAr: 'نقاط دخول الفئة (شارب) وأفق الربحية (بينيه وفيلد)',
    standardSource: 'Ehrenberg-Bass + Profit Ability 2',
    masteryIndicator: 'Balances brand memory (58% long-term profit after Wk 14) with activation without starving penetration.',
    masteryIndicatorAr: 'توازن ذكي بين بناء ذاكرة البراند وتفعيل الطلب بما يضاعف صافي العائد طويل الأجل.'
  },
  {
    id: 'comp-8',
    domain: 'marketing',
    domainLabel: 'Marketing Mastery',
    domainLabelAr: 'مهارة تسويقية',
    skillName: 'April Dunford 5-Step Positioning & Chris Walker Demand Gen',
    skillNameAr: 'التموضع الخماسي (دانفورد) + خلق الطلب (95% Dark Funnel)',
    standardSource: 'Obviously Awesome + Refine Labs',
    masteryIndicator: 'Owns crisp category differentiation and educates 95% future committee buyers before RFP starts.',
    masteryIndicatorAr: 'ترسيخ تفوق واضح أمام البدائل وتثقيف الـ 95% غير المستعدين للشراء الآن قبل بدء المناقصة.'
  },
  {
    id: 'comp-9',
    domain: 'marketing',
    domainLabel: 'Marketing Mastery',
    domainLabelAr: 'مهارة تسويقية',
    skillName: 'Hormozi Value Equation & Van Westendorp Pricing Power',
    skillNameAr: 'معادلة قيمة هورموزي + حساسية السعر (Van Westendorp)',
    standardSource: '$100M Offers + Reforge Monetization',
    masteryIndicator: 'Eliminates Time Delay & Effort and calibrates pricing cleanly between PMC and PME boundaries.',
    masteryIndicatorAr: 'سحق الانتظار والجهد وضبط التسعير بدقة ضمن النطاق السعري المربح للمنتج.'
  },
  {
    id: 'comp-10',
    domain: 'marketing',
    domainLabel: 'Marketing Mastery',
    domainLabelAr: 'مهارة تسويقية',
    skillName: 'Reforge Growth Loops + Schwartz 5x5 + Cialdini Pre-Suasion',
    skillNameAr: 'حلقات النمو (Reforge) + شوارتز + الإقناع المسبق',
    standardSource: 'Brian Balfour + Breakthrough Advertising + Influence',
    masteryIndicator: 'Builds compounding NRR/referral loops and matches headlines to exact Awareness & Sophistication stages.',
    masteryIndicatorAr: 'تصميم حلقات نمو متراكمة وضبط العناوين بدقة على درجة وعي السوق ونضجه.'
  },
  {
    id: 'comp-11',
    domain: 'training',
    domainLabel: 'Training & Coaching',
    domainLabelAr: 'تدريب وتطوير',
    skillName: 'Ericsson Deliberate Practice & 60-Min Daily Drills',
    skillNameAr: 'التدريب المقصود اليومي وعزل المهارات الدقيقة',
    standardSource: 'Anders Ericsson + Straight Line Regimen',
    masteryIndicator: 'Executes daily 15-min shadow-boxing, 4s silence drills & call clip critiques rather than passive reading.',
    masteryIndicatorAr: 'التزام يومي بتمارين النبرات والصمت ونقد التسجيلات بدلاً من القراءة السلبية فقط.'
  },
  {
    id: 'comp-12',
    domain: 'training',
    domainLabel: 'Training & Coaching',
    domainLabelAr: 'تدريب وتطوير',
    skillName: 'Kirkpatrick L3 Behavioral Audits & Spaced Repetition',
    skillNameAr: 'تدقيق السلوك الميداني (Kirkpatrick L3) والتكرار المتباعد',
    standardSource: 'Kirkpatrick Model + Ebbinghaus Curve',
    masteryIndicator: 'Audits 3 live calls weekly via PDCA & hits >=80% spaced active recall past Day 60.',
    masteryIndicatorAr: 'مراجعة أسبوعية لـ 3 مكالمات حقيقية عبر PDCA والحفاظ على استذكار +80% بعد 60 يوماً.'
  }
];

export const roleplayArenaScenarios: RoleplayArenaScenario[] = [
  {
    id: 'rp-1',
    title: 'The "We Love It, Let’s Revisit Q3" FOMU Freeze',
    titleAr: 'فخ "أعجبنا الحل، لنؤجله للربع القادم" (FOMU)',
    category: 'JOLT + Straight Line Loop',
    categoryAr: 'تأثير JOLT + تكرار الخط المستقيم',
    buyerPersona: 'VP of Revenue, $45M SaaS Firm',
    buyerPersonaAr: 'نائب رئيس المبيعات في شركة SaaS كبرى',
    objectionLine: '"Your platform looks awesome, truly. Let’s pause until next quarter so my team can evaluate two more alternatives."',
    objectionLineAr: '"منصتكم رائعة بصراحة، لكن دعنا نؤجل للربع القادم حتى يقارن فريقي بديلين آخرين ونتأكد تماماً."',
    timeLimitSec: 45,
    requiredSignals: [
      'Avoid FOMO countdown discounts (<6% win rate trap)',
      'Use Chris Voss Mirror or Label first + 4s pause',
      'Prescribe ONE focused pilot & de-risk via JOLT ("T")',
      'End with Belfort "Reasonable Man" close'
    ],
    requiredSignalsAr: [
      'تجنب الاستعجال بخصم مصطنع (يُسقط النجاح تحت 6%)',
      'استخدم مرآة أو تسمية كريس فوس + صمت 4 ثوانٍ',
      'قدم توصية حاسمة واحدة بتجربة مصغرة خالية من المخاطر (JOLT)',
      'اختم بنبرة الرجل العاقل: "أليس هذا منصفاً؟"'
    ],
    modelRebuttal: '[Voice: Calm FM DJ, pause 4s] "Evaluate two more alternatives?... It sounds like you want total certainty you aren’t betting your Q3 forecast on the wrong horse. Tell you what: don’t buy the full rollout today. Let’s isolate ONE underperforming segment on a 30-day benchmark test—if stage-2 conversion doesn’t lift 15%, cancel at zero fee. Fair enough?"',
    modelRebuttalAr: '[نبرة هادئة + صمت 4 ثوانٍ] "مقارنة بديلين آخرين؟.. يبدو أنك حريص على ألا تضع توقعات الربع القادم في مخاطرة غير محسوبة. إليك الأنسب: لا تشتروا الباقة الكاملة اليوم. دعنا نختبر شريحة واحدة لمدة 30 يوماً فقط—وإن لم يرتفع التحويل 15% فألغوا دون أي التزام. أليس هذا عين الإنصاف؟"',
    rubricNotes: 'Ericsson Check: Did you validate calm empathy BEFORE prescribing the 30-day risk-free pilot?',
    rubricNotesAr: 'معيار إريكسون: هل طمأنت خوف المشتري بالتعاطف التكتيكي قبل اقتراح التجربة المحدودة المضمونة؟'
  },
  {
    id: 'rp-2',
    title: 'Egyptian Family Enterprise: "نزلنا 20% عشان إحنا حبايب"',
    titleAr: 'تفاوض السعر والمكانة في السوق المصري',
    category: 'Dual Culture + Hormozi Value Equation',
    categoryAr: 'أصول السوق المصري + معادلة القيمة',
    buyerPersona: 'Chairman of an Industrial Family Group in Cairo',
    buyerPersonaAr: 'رئيس مجلس إدارة مجموعة صناعية عائلية في القاهرة',
    objectionLine: '"يا باشا إحنا تشرفنا بيك، بس السعر عالي شوية.. اكسر لنا 20% عشان نفتح باب شغل كبير سوا."',
    objectionLineAr: '"يا باشا إحنا تشرفنا بيك، بس السعر عالي شوية.. اكسر لنا 20% عشان نفتح باب شغل كبير سوا."',
    timeLimitSec: 45,
    requiredSignals: [
      'Never respond with cold corporate rigidity ("Policy forbids")',
      'Honor stature first ("شراء الخاطر" & warmth)',
      'Reframe around Cost of Leakage / Value Denominator (Done-For-You)',
      'Offer symbolic courtesy concession tied to commitment—NOT 20% gutting'
    ],
    requiredSignalsAr: [
      'لا ترد بجفاء إداري جاف يكسر الود والأصول',
      'ابدأ بتكريم مقام العميل والترحيب الصادق بشراكته',
      'أعِد ربط القيمة بالوفر الضخم وسرعة التنفيذ المجهز بالكامل',
      'امنح لفتة تقدير رمزية محترمة مقابل التزام التوقيع دون هدم هامش الربح'
    ],
    modelRebuttal: '[Utter Sincerity Tone] "والله يا فندم معرفتكم وحدها مكسب كبير وفوق راسنا، ومقامكم غالٍ جداً عندي. الفارق عندنا إننا بندخل ننفذ معاكم خطوة بخطوة ونوفر على الخزانة ملايين سنوياً من أول شهر. وعشان خاطر تشريفكم وفتح باب عِشرة طويل، أنا هتحمل شخصياً تكلفة الإعداد بالكامل (بقيمة X) كهدية ترحيب، ونبدأ التجربة على شريحة 5% الشهر ده.. إيه رأيك يا باشا، يمشي الحال كده؟"',
    modelRebuttalAr: '[نبرة إخلاص واحترام عميق] "والله يا فندم معرفتكم وحدها مكسب كبير وفوق راسنا، ومقامكم غالٍ جداً عندي. الفارق عندنا إننا بندخل ننفذ معاكم خطوة بخطوة ونوفر على الخزانة ملايين سنوياً من أول شهر. وعشان خاطر تشريفكم وفتح باب عِشرة طويل، أنا هتحمل شخصياً تكلفة الإعداد بالكامل كهدية ترحيب، ونبدأ التجربة على شريحة 5% الشهر ده.. إيه رأيك يا باشا، يمشي الحال كده؟"',
    rubricNotes: 'Preserves 100% of product prestige while giving the Chairman an honorable relationship victory.',
    rubricNotesAr: 'يحفظ هيبة وقيمة الحل بالكامل مع منح العميل انتصاراً معنوياً يليق بمقامه.'
  },
  {
    id: 'rp-3',
    title: 'CMO Marketing Audit: "Cut Brand Ads, Only Run Performance Retargeting"',
    titleAr: 'مناظرة تسويق: "أوقفوا البراند وركّزوا 100% على إعلانات التحويل"',
    category: 'Byron Sharp + Profit Ability 2 + Demand Gen',
    categoryAr: 'علم البراند + Profit Ability 2 + خلق الطلب',
    buyerPersona: 'Growth CFO & Performance Lead demanding immediate ROAS',
    buyerPersonaAr: 'المدير المالي وقائد إعلانات الأداء يطالبان بعائد فوري فقط',
    objectionLine: '"Brand campaigns don’t show instant clicks in Week 1. Let’s kill awareness spend and dump 100% into Google search & retargeting."',
    objectionLineAr: '"حملات البراند لا تعطي نقرات فورية في الأسبوع الأول؛ سنوقف الوعي بالكامل ونحول 100% لإعلانات البحث وإعادة الاستهداف."',
    timeLimitSec: 60,
    requiredSignals: [
      'Cite Profit Ability 2 (£1.87 short-term vs. £4.11 total profit ROI; 58% arrives Wk 14–Yr 2)',
      'Invoke Byron Sharp Penetration & 95% Future Buyers (Chris Walker Dark Funnel)',
      'Propose balanced allocation (~60/40 B2C or ~46/54 B2B) protecting future CAC'
    ],
    requiredSignalsAr: [
      'استشهد ببيانات Profit Ability 2 (£1.87 فوري مقابل £4.11 مستدام و58% من الربح بعد الأسبوع 14)',
      'اشرح قانون الانتشار لبايرون شارب والـ 95% خارج سوق الشراء اليوم (Dark Funnel)',
      'اقترح توازناً يحمي تكلفة الاستحواذ (CAC) من الارتفاع الجنوني مستقبلاً'
    ],
    modelRebuttal: '[Absolute Certainty + Consultative Tone] "Looking only at Week-1 clicks makes sense—until you see the Profit Ability 2 dataset across £1.8B of spend: 58% of advertising profit compounds AFTER Week 14, lifting total ROI from £1.87 to £4.11. Right now only 5% of our market is in-market on Google. If we starve the other 95% of Category Entry Point memory, retargeting CPCs explode next quarter. Let’s protect a 50–60% Mental Availability engine alongside Search so our blended CAC keeps dropping."',
    modelRebuttalAr: '[نبرة يقين استشارية] "التركيز على نقرات الأسبوع الأول يبدو منطقياً، لكن دراسة Profit Ability 2 على 1.8 مليار إسترليني أثبتت أن 58% من أرباح الإعلان تتحقق بعد الأسبوع 14، مما يقفز بالعائد من £1.87 إلى £4.11. حالياً 5% فقط من السوق يبحث في جوجل؛ ولو جوعنا ذاكرة الـ 95% الباقين، ستتضاعف تكلفة النقرة عليك خلال ربعين. لنحافظ على محرك التوافر الذهني بجانب البحث لحماية تكلفة الاستحواذ."',
    rubricNotes: 'Turns an emotional finance objection into a calm, empirical Board-level defense.',
    rubricNotesAr: 'يحوّل الاعتراض المالي القصير المدى إلى مرافعة قيادية مدعومة بالأرقام والأدلة.'
  },
  {
    id: 'rp-4',
    title: 'Premature Technical Stall: "Just Send Me Your Pricing PDF"',
    titleAr: 'طلب عرض السعر المقتضب قبل التشخيص',
    category: 'Gong Labs + Sandler Up-Front Contract + SPIN',
    categoryAr: 'معايير Gong + الاتفاق المسبق لساندلر + SPIN',
    buyerPersona: 'Busy Operations Director Trying to Brush Off the Call',
    buyerPersonaAr: 'مدير عمليات مشغول يحاول إنهاء المكالمة سريعاً',
    objectionLine: '"I’ve got two minutes before my next meeting—just email me your brochure and pricing sheet and I’ll look it over."',
    objectionLineAr: '"لدي دقيقتان فقط قبل اجتماعي القادم—أرسل لي ملف الأسعار وسأراجعه لاحقاً."',
    timeLimitSec: 45,
    requiredSignals: [
      'Use Sandler Negative Reverse / Voss calm deflection (never beg for a meeting)',
      'Give a transparent ballpark pricing band (Gong Call #1 benchmark)',
      'Isolate ONE diagnostic question tied to Pain before agreeing to send anything'
    ],
    requiredSignalsAr: [
      'استخدم البيع العكسي الهادئ لساندلر (بدون توسل للوقت)',
      'قدّم نطاقاً سعرياً شفافاً سريعاً (معيار Gong للمكالمة الأولى)',
      'اسأل سؤالاً تشخيصياً ذكياً واحداً عن الألم قبل إرسال أي ملفات'
    ],
    modelRebuttal: '[Reasonable Man + Mystery Tone] "Happy to send that over right after we hang up—so I don’t clutter your inbox with irrelevant tiers, our sprints typically run between $X and $Y depending on volume. Quick question though: most Ops Directors ask for specs when post-demo deals are either stalling or onboarding takes too long—which of those two is eating your bandwidth right now, or are things actually running pretty smoothly?"',
    modelRebuttalAr: '[نبرة الرجل العاقل المتزنة] "بكل سرور أرسل لك الملخص فور إغلاق الهاتف—وحتى لا أرسل لك باقات غير مناسبة، استثمارنا عادة يتراوح بين X وY حسب الحجم. سؤال سريع فقط في 10 ثوانٍ: أغلب مديري العمليات يطلبون التفاصيل إما بسبب بطء التفعيل أو تعثر الصفقات بعد الديمو—أيهما يضغط على فريقك الآن أم أن الأمور تسير بسلاسة تامة؟"',
    rubricNotes: 'Refuses to become a "brochure courier" while respecting time and answering price openly.',
    rubricNotesAr: 'يرفض دور "ساعي البريد" ويحافظ على مكانته كمستشار مع إبداء شفافية سعرية ذكية.'
  }
];
