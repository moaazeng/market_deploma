export interface PipelineStage {
  stage: number;
  title: string;
  titleAr: string;
  experts: string;
  expertsAr: string;
  mechanism: string;
  mechanismAr: string;
  accent: 'cobalt' | 'emerald' | 'amber' | 'violet' | 'rose';
}

export interface ExpertPlaybookItem {
  id: string;
  domain: 'brand-science' | 'positioning' | 'offers-copy' | 'enterprise-sales' | 'closer-discipline';
  expert: string;
  expertAr: string;
  work: string;
  workAr: string;
  evidenceMetric: string;
  evidenceMetricAr: string;
  coreDoctrine: string;
  coreDoctrineAr: string;
  tacticalRules: string[];
  tacticalRulesAr: string[];
}

export interface SchwartzAwarenessLevel {
  level: number;
  name: string;
  nameAr: string;
  marketShare: string;
  headlineRule: string;
  headlineRuleAr: string;
  exampleHook: string;
  exampleHookAr: string;
}

export interface SchwartzSophisticationStage {
  stage: number;
  name: string;
  nameAr: string;
  copyMandate: string;
  copyMandateAr: string;
  tacticalAction: string;
  tacticalActionAr: string;
}

export interface HybridScriptPhase {
  id: string;
  phaseNumber: number;
  title: string;
  titleAr: string;
  frameworks: string;
  lines: {
    speaker: 'Rep' | 'Prospect';
    toneTag?: string;
    toneTagAr?: string;
    pauseCue?: string;
    pauseCueAr?: string;
    text: string;
    textAr: string;
  }[];
}

export interface PracticeBlock {
  id: string;
  timeRange: string;
  minutes: number;
  drillName: string;
  drillNameAr: string;
  masters: string;
  executionRule: string;
  executionRuleAr: string;
}

export interface SelectionMatrixRow {
  scenario: string;
  scenarioAr: string;
  primaryStack: string;
  primaryStackAr: string;
  whatNotToDo: string;
  whatNotToDoAr: string;
}

export interface PdcaStep {
  phase: 'Plan' | 'Do' | 'Check' | 'Act';
  phaseAr: string;
  focus: string;
  focusAr: string;
  auditQuestions: string[];
  auditQuestionsAr: string[];
}

export const unifiedRevenuePipeline: PipelineStage[] = [
  {
    stage: 1,
    title: 'Strategy & Positioning',
    titleAr: '1. الاستراتيجية والتموضع الذهني',
    experts: 'Kotler STP · April Dunford · Ries & Trout · Seth Godin',
    expertsAr: 'كوتلر STP · أبريل دانفورد · ريس وتراوت · سيث غودين',
    mechanism: 'Defines who you serve, competitive alternatives, value themes, and the single word you own in the buyer’s mind.',
    mechanismAr: 'يحدد من تخدم، البدائل التنافسية، محاور القيمة، والكلمة الواحدة التي تمتلكها حصرياً في ذهن المشتري.',
    accent: 'cobalt'
  },
  {
    stage: 2,
    title: 'Brand & Demand Engine',
    titleAr: '2. محرك البراند وتوليد الطلب',
    experts: 'Byron Sharp CEP/Assets · Binet & Field · Hormozi Core Four',
    expertsAr: 'بايرون شارب CEP · بينيه وفيلد · هورموزي (الطرق الأربع)',
    mechanism: 'Builds long-term mental & physical availability while capturing active buyers through Warm/Cold Outreach, Content & Ads.',
    mechanismAr: 'يبني التوافر الذهني والمادي طويل الأمد مع اقتناص المشترين النشطين عبر التواصل الدافئ والبارد والمحتوى والإعلانات.',
    accent: 'emerald'
  },
  {
    stage: 3,
    title: 'Offer & Copy Conversion',
    titleAr: '3. هندسة العرض والتحويل بالكتابة',
    experts: 'Hormozi Value Equation · Eugene Schwartz · Brunson · StoryBrand · Cialdini',
    expertsAr: 'معادلة هورموزي · يوجين شوارتز · برونسون · ستوري براند · سيالديني',
    mechanism: 'Channels existing market desire via Pre-Suasion and crushes Time Delay + Effort so prospects feel foolish saying no.',
    mechanismAr: 'يوجه الرغبة الكامنة بالإقناع المسبق، ويسحق عامل التأخير والجهد حتى يشعر العميل أن الرفض خسارة واضحة.',
    accent: 'amber'
  },
  {
    stage: 4,
    title: 'Discovery & Diagnostics',
    titleAr: '4. الاكتشاف والتشخيص المؤسسي',
    experts: 'Jeb Blount · Sandler Pain Funnel · SPIN · MEDDPICC · Challenger',
    expertsAr: 'جيب بلانت · قمع ألم ساندلر · SPIN · MEDDPICC · تشالنجر',
    mechanism: 'Uncovers quantified financial pain, teaches a disruptive commercial insight, and verifies the Economic Buyer & Champion.',
    mechanismAr: 'يكشف التكلفة المالية للألم، يعلم العميل رؤية تجارية صادمة، ويتحقق من صاحب الميزانية والبطل الداخلي.',
    accent: 'violet'
  },
  {
    stage: 5,
    title: 'Certainty, Empathy & Close',
    titleAr: '5. اليقين والتعاطف التكتيكي والإغلاق',
    experts: 'Jordan Belfort Straight Line · Chris Voss · Dixon JOLT Effect',
    expertsAr: 'جوردان بلفورت الخط المستقيم · كريس فوس · تأثير JOLT ضد الخوف',
    mechanism: 'Transfers 10/10 certainty across Product/You/Company using vocal tonality while eliminating FOMU (Fear of Messing Up).',
    mechanismAr: 'ينقل يقين 10/10 عبر المنتج والشخص والشركة باستخدام النبرات الصوتية مع تصفير الخوف من الخطأ (FOMU).',
    accent: 'rose'
  }
];

export const globalMarketingMasters: ExpertPlaybookItem[] = [
  {
    id: 'sharp',
    domain: 'brand-science',
    expert: 'Byron Sharp & Jenni Romaniuk',
    expertAr: 'بايرون شارب وجيني رومانيوك',
    work: 'Ehrenberg-Bass Institute — How Brands Grow (Parts 1 & 2)',
    workAr: 'معهد إهرنبرغ-باس — كيف تنمو العلامات التجارية',
    evidenceMetric: 'Double Jeopardy Law & Category Entry Points (CEPs)',
    evidenceMetricAr: 'قانون الخطر المزدوج ونقاط دخول الفئة (CEPs)',
    coreDoctrine: 'Brands grow primarily by increasing market penetration among light and non-buyers—not by squeezing hyper-loyalty out of heavy users.',
    coreDoctrineAr: 'العلامات التجارية تنمو بزيادة الانتشار بين المشترين الخفاف والجدد، وليس فقط بعصر ولاء العملاء الحاليين.',
    tacticalRules: [
      'Double Jeopardy Law: Smaller brands have fewer buyers AND those buyers buy slightly less often; loyalty follows market share.',
      'Mental Availability & CEPs: Link your brand to as many concrete buying triggers (when/where/why buyers enter the category) as possible.',
      'Distinctive Brand Assets: Build famous, unique colors, sonic cues, shapes, and taglines rather than abstract "brand personality onions".',
      'Physical Availability: Make buying effortless across search rankings, retail/digital shelves, and fast checkouts.'
    ],
    tacticalRulesAr: [
      'قانون الخطر المزدوج: الشركات الأصغر تملك مشترين أقل وتكرار شراء أقل؛ الولاء نتيجة للحصة السوقية وليس سبباً لها.',
      'التوافر الذهني ونقاط دخول الفئة (CEPs): اربط علامتك بأكبر عدد من المواقف والمحفزات التي يبدأ عندها العميل رحلة الشراء.',
      'الأصول المميزة (DBAs): ابنِ ألواناً وأصواتاً وشعارات مشهورة وفريدة متسقة بدلاً من الفلسفة النظرية.',
      'التوافر المادي: اجعل العثور على منتجك وشراءه خالياً من أي احتكاك في كل قناة بحث أو بيع.'
    ]
  },
  {
    id: 'binet-field',
    domain: 'brand-science',
    expert: 'Les Binet & Peter Field (+ Thinkbox Profit Ability 2)',
    expertAr: 'ليس بينيه وبيتر فيلد (+ دراسة Profit Ability 2)',
    work: 'The Long and the Short of It (IPA Databank) & Profit Ability 2 (2024)',
    workAr: 'الطويل والقصير + دراسة الربحية الكبرى 2024 (141 علامة تجارية)',
    evidenceMetric: '£1.87 Short-Term vs. £4.11 Sustained ROI per £1 · 58% Profit After Week 14',
    evidenceMetricAr: 'عائد فوري £1.87 مقابل عائد مستدام £4.11 لكل جنيه · 58% من الربح بعد الأسبوع 14',
    coreDoctrine: 'Performance activation harvests existing demand quickly, while emotional brand building builds memory structures that slash price sensitivity and more than double total profit ROI.',
    coreDoctrineAr: 'إعلانات الأداء تحصد الطلب الحالي سريعاً، بينما بناء البراند العاطفي يصنع ذاكرة تقلل حساسية السعر وتضاعف صافي العائد لأكثر من الضعف.',
    tacticalRules: [
      'Consumer benchmark ~60% Brand / 40% Activation; B2B benchmark ~46% Brand / 54% Activation.',
      'Profit Ability 2 (£1.8B media spend across 141 brands): 24% of ad profit arrives in Week 1, 18% in Weeks 2–13, and 58% long-term (Week 14 to 2 years).',
      'Critical Nuance (Byron Sharp debate): 60:40 is not a rigid law for startups, yet broad brand memory stops CAC from spiraling as you scale.'
    ],
    tacticalRulesAr: [
      'المعيار المرجعي للمستهلك ~60% براند / 40% تفعيل مبيعات، ولشركات B2B ~46% براند / 54% تفعيل.',
      'دراسة Profit Ability 2 (تحليل 1.8 مليار إسترليني): 24% من الربح في الأسبوع 1، و18% بالأسابيع 2–13، و58% على المدى الطويل.',
      'توازن نقدي دقيق: النسبة ليست قانوناً جامداً للشركات الناشئة، لكن تجاهل بناء الذاكرة يرفع تكلفة الاستحواذ CAC بشكل مدمر.'
    ]
  },
  {
    id: 'kotler-ries-dunford-godin',
    domain: 'positioning',
    expert: 'Kotler, Ries & Trout, April Dunford & Seth Godin',
    expertAr: 'فيليب كوتلر، ريس وتراوت، أبريل دانفورد، وسيث غودين',
    work: 'STP / Positioning / Obviously Awesome / Purple Cow',
    workAr: 'تقسيم السوق STP / التموضع / روعة واضحة / البقرة الأرجوانية',
    evidenceMetric: '5-Step B2B Positioning Sequence & Law of Focus',
    evidenceMetricAr: 'تسلسل التموضع الخماسي وقانون التركيز على كلمة واحدة',
    coreDoctrine: 'Marketing is a battle of perceptions, not products. Never use generic templates; lock in your competitive alternative, unique capabilities, measurable value themes, and best-fit market category.',
    coreDoctrineAr: 'التسويق معركة تصورات في الأذهان وليس مجرد مواصفات. حدد البديل المنافس، قدراتك الفريدة، القيمة القابلة للقياس، والفئة السوقية الأنسب.',
    tacticalRules: [
      'Kotler STP + 4Ps (upgraded to Marketing 5.0/6.0 AI-human omnichannel): Segment → Target → Position with clarity.',
      'Ries & Trout: Own ONE crisp word in the prospect’s mind (Volvo = Safety). If you cannot be #1, invent a new category where you are first.',
      'April Dunford 5-Step Sequence: (1) Competitive Alternatives → (2) Unique Attributes → (3) Value Themes ("So what?") → (4) Target Characteristics → (5) Market Category.',
      'Seth Godin: Engineer remarkability (Purple Cow) into the core product and obsessively delight a Minimum Viable Audience (MVA) first.'
    ],
    tacticalRulesAr: [
      'كوتلر STP ومزيج 4Ps (والتسويق 6.0): قسّم السوق → استهدف الشريحة الأربح → اصنع تموضعك بذكاء متعدد القنوات.',
      'ريس وتراوت: امتلك كلمة واحدة واضحة في ذهن السوق (فولفو = الأمان)، أو أنشئ فئة جديدة تكون أنت الأول فيها.',
      'منهجية أبريل دانفورد الخماسية: البدائل التنافسية ← المزايا الفريدة ← نتائج القيمة ← خصائص العميل المثالي ← الفئة السوقية.',
      'سيث غودين: صمم تميزاً يستحق الحديث داخل المنتج نفسه (البقرة الأرجوانية) وأبهر أصغر جمهور قابل للاستدامة (MVA) أولاً.'
    ]
  },
  {
    id: 'hormozi-brunson-miller',
    domain: 'offers-copy',
    expert: 'Alex Hormozi, Russell Brunson & Donald Miller',
    expertAr: 'أليكس هورموزي، راسل برونسون، ودونالد ميلر',
    work: '$100M Offers & Leads / DotCom Secrets / StoryBrand SB7',
    workAr: 'عروض المئة مليون وعملاؤها / أسرار دوت كوم / StoryBrand SB7',
    evidenceMetric: 'Value = (Dream × Likelihood) ÷ (Time Delay × Effort)',
    evidenceMetricAr: 'القيمة = (الحلم × احتمالية التحقق) ÷ (التأخير الزمني × الجهد والتضحية)',
    coreDoctrine: 'Price resistance is a value problem. Crush the denominator (Time Delay & Effort), guide the Hero customer via SB7, and ascend buyers through a Value Ladder using Hook–Story–Offer.',
    coreDoctrineAr: 'الاعتراض على السعر سببه ضعف القيمة لا ارتفاع الرقم. اسحق المقام (الوقت والجهد)، اجعل العميل هو البطل (SB7)، وارقَ به في سُلّم القيمة.',
    tacticalRules: [
      'Hormozi Value Equation: Deliver Day-1 quick wins and Done-For-You onboarding so perceived risk & effort approach zero.',
      'Core Four Lead Gen: (1) Warm Outreach, (2) Cold Outreach, (3) Free Content, (4) Paid Ads + four leverage multipliers (Referrals, Affiliates, Staff, Agencies).',
      'Brunson Hook–Story–Offer: Every underperforming funnel breaks at the Hook (attention), Story (belief shift), or Offer (irresistible step).',
      'Donald Miller SB7: Customer = Hero with External/Internal/Philosophical problem; Brand = Empathetic Authority Guide offering a 3-step plan.'
    ],
    tacticalRulesAr: [
      'معادلة القيمة لهورموزي: قدّم مكسباً سريعاً في اليوم الأول وتنفيذاً جاهزاً (Done-For-You) ليقترب الجهد والانتظار من الصفر.',
      'الطرق الأربع لجلب العملاء: تواصل دافئ، تواصل بارد، محتوى مجاني، إعلانات مدفوعة + أربعة مضاعِفات (إحالات، مسوقون، فريق، وكالات).',
      'برونسون (خطاف - قصة - عرض): أي حملة فاشلة ينكسر أداؤها إما في جذب الانتباه أو القصة المحفزة أو ضعف العرض.',
      'نموذج SB7: العميل هو البطل صاحب الأزمة، وعلامتك هي المرشد الحكيم الذي يجمع التعاطف والسلطة بخطة واضحة من 3 خطوات.'
    ]
  },
  {
    id: 'ogilvy-halbert-cialdini',
    domain: 'offers-copy',
    expert: 'David Ogilvy, Gary Halbert & Dr. Robert Cialdini',
    expertAr: 'ديفيد أوجيلفي، غاري هالبرت، ود. روبرت سيالديني',
    work: 'Ogilvy on Advertising / Boron Letters / Influence & Pre-Suasion',
    workAr: 'أوجيلفي في الإعلان / رسائل بورون / التأثير والإقناع المسبق',
    evidenceMetric: 'Pre-Suasion Field Study: 29% → 77.3% Compliance Jump',
    evidenceMetricAr: 'تجربة الإقناع المسبق: قفزة الاستجابة من 29% إلى 77.3%',
    coreDoctrine: 'Find a Starving Crowd first, anchor copy in researched facts rather than empty adjectives, and channel attention right before your ask ("privileged moments") using all 7 Principles of Influence.',
    coreDoctrineAr: 'اعثر على جمهور جائع أولاً، استند إلى حقائق بحثية ملموسة لا صفات جوفاء، ووجّه الانتباه قبل الطلب مباشرة باستخدام مبادئ التأثير السبعة.',
    tacticalRules: [
      'Ogilvy: Creativity is worthless unless it sells—anchor headlines in specific factual proof (Rolls-Royce electric clock headline).',
      'Halbert: Spend 80% of your effort on market research & the headline; hand-copy proven winning letters to absorb persuasion rhythm.',
      'Cialdini Pre-Suasion: Asking "Do you consider yourself a helpful person?" lifted survey compliance from 29% to 77.3%.',
      'Cialdini 7 Principles: Reciprocity, Commitment/Consistency, Social Proof, Authority, Liking, Scarcity, and #7 Unity ("we" shared identity).'
    ],
    tacticalRulesAr: [
      'أوجيلفي: الإبداع بلا مبيعات لا قيمة له—ابْنِ عناوينك على حقائق ملموسة ومحددة بدلاً من المبالغات الإنشائية.',
      'هالبرت: خصص 80% من وقتك لفهم الجمهور الجائع وصياغة العنوان؛ وانسخ الرسائل الرابحة بخط يدك لإتقان الإيقاع الإقناعي.',
      'سيالديني (الإقناع المسبق): سؤال تهيئة ذكي مثل "هل تعتبر نفسك شخصاً متعاوناً؟" رفع القبول من 29% إلى 77.3%.',
      'مبادئ التأثير السبعة: المعاملة بالمثل، الالتزام والاتساق، الدليل الاجتماعي، السلطة، الإعجاب، الندرة، والمبدأ السابع: الوحدة والانتماء المشترك.'
    ]
  }
];

export const enterpriseSalesMasters: ExpertPlaybookItem[] = [
  {
    id: 'rackham-spin',
    domain: 'enterprise-sales',
    expert: 'Neil Rackham (Huthwaite Research)',
    expertAr: 'نيل راكهام (مؤسسة هوثويت البحثية)',
    work: 'SPIN Selling',
    workAr: 'البيع المنهجي بطريقة SPIN',
    evidenceMetric: '35,000+ Sales Calls · 23 Countries · 12 Years',
    evidenceMetricAr: '+35,000 مكالمة بيعية · 23 دولة · 12 عاماً من البحث',
    coreDoctrine: 'Hard-charging closing tricks reduce win rates in large deals. Top performers turn small Implied Needs into urgent Explicit Needs by asking Implication and Need-Payoff questions.',
    coreDoctrineAr: 'حيل الإغلاق الضاغطة تفشل في الصفقات الكبرى. المحترفون يحولون الاحتياج الضمني إلى احتياج صريح عاجل عبر أسئلة التداعيات والعائد.',
    tacticalRules: [
      'S — Situation: Research publicly available facts beforehand; ask minimal baseline questions so executives aren’t bored.',
      'P — Problem: Surface concrete operational dissatisfactions and bottlenecks.',
      'I — Implication (Secret Weapon): Quantify ripple effects across teams, deadlines, and P&L—turning a $5k annoyance into a $500k crisis.',
      'N — Need-Payoff: Let the BUYER articulate the ROI and strategic upside of fixing it.'
    ],
    tacticalRulesAr: [
      'S — الوضع الحالي: ابحث مسبقاً ولا تستهلك وقت المدير التنفيذي بأسئلة عامة مملة.',
      'P — المشكلة: استكشف مواطن التعطل وعدم الرضا التشغيلية بدقة.',
      'I — التداعيات (السلاح السري): اضرب تأثير المشكلة في تكلفة التأخير وخسائر الأقسام الأخرى لتتحول من إزعاج بسيط إلى أزمة أولوية قصوى.',
      'N — عائد الحل: اجعل المشتري نفسه ينطق بقيمة المكاسب المتحققة عند حل المشكلة.'
    ]
  },
  {
    id: 'sandler',
    domain: 'enterprise-sales',
    expert: 'David Sandler',
    expertAr: 'ديفيد ساندلر',
    work: 'Sandler Selling System & The 8-Question Pain Funnel',
    workAr: 'نظام ساندلر وقمع الألم ذو الأسئلة الثمانية',
    evidenceMetric: 'Watertight Submarine + Exact 8-Question Funnel',
    evidenceMetricAr: 'منهجية الغواصة ذات الغرف المعزولة + قمع الألم الثماني',
    coreDoctrine: 'Never pitch or demo until Bonding, Up-Front Contract, Pain, Budget, and Decision are locked in watertight compartments. Pull away calmly when prospects stall.',
    coreDoctrineAr: 'لا تقدم عرضاً أو ديمو أبداً قبل إغلاق غرف الألفة، الاتفاق المسبق، الألم، الميزانية، وآلية القرار. واسحب العرض برقي عند المماطلة.',
    tacticalRules: [
      'Up-Front Contract (Kills Ghosting): Lock Time, Agenda, and binary Outcomes ("either a clear no—which is totally fine—or exact next step") at minute one.',
      'Negative Reverse Selling: Gently pull back instead of chasing ("Sounds like fixing this isn’t a Q2 priority—should we table it?").',
      '8-Question Pain Funnel: (1) Tell me more → (2) Give a specific example → (3) How long has this been a problem? → (4) What have you tried? → (5) Did that work? → (6) What has that cost you? → (7) How do you feel about that? → (8) Have you given up trying to fix it?'
    ],
    tacticalRulesAr: [
      'الاتفاق المسبق (يقضي على الاختفاء): حدد الوقت وجدول الأعمال والنتيجة الحاسمة منذ الدقيقة الأولى ("إما لا واضحة وهو مقبول تماماً، أو خطوة تالية محددة").',
      'البيع العكسي السلبي: اسحب خطوة للخلف بهدوء بدلاً من المطاردة ("يبدو أن حل هذا التحدي ليس أولوية حالياً—هل نؤجله؟").',
      'قمع الألم الـ 8: (1) احكِ لي أكثر ← (2) أعطني مثالاً محدداً ← (3) منذ متى؟ ← (4) ماذا جربتم؟ ← (5) هل نجح؟ ← (6) كم كلفكم ذلك مادياً؟ ← (7) ما شعورك تجاه هذا؟ ← (8) هل استسلمتم في محاولة حله؟'
    ]
  },
  {
    id: 'voss',
    domain: 'enterprise-sales',
    expert: 'Chris Voss (Former FBI Lead Hostage Negotiator)',
    expertAr: 'كريس فوس (كبير مفاوضي الرهائن بالـ FBI سابقاً)',
    work: 'Never Split the Difference — Tactical Empathy',
    workAr: 'لا تقبل أبداً بنصف الحل — التعاطف التكتيكي',
    evidenceMetric: '4+ Second Silence Rule & "That’s Right" Breakthrough',
    evidenceMetricAr: 'قاعدة صمت الـ 4 ثوانٍ ومفتاح "هذا صحيح تماماً"',
    coreDoctrine: 'Forget fake win-win compromises. Trigger neurological safety with vocal cadence and neutral curiosity so the counterpart reveals hidden constraints voluntarily.',
    coreDoctrineAr: 'انسَ الحلول الوسط المصطنعة؛ اصنع أماناً عصبياً عبر نبرة الصوت والفضول المحايد ليبوح الطرف الآخر بدوافعه وقيوده الحقيقية.',
    tacticalRules: [
      'Late-Night FM DJ Voice: Slow, calm, downward-inflected tone that lowers defensive cortisol.',
      'Mirroring + 4s Silence: Repeat the last 1–3 critical words with gentle upward curiosity, then hold 4 full seconds of silence.',
      'Labeling: Name unspoken fears using "It seems like...", "It sounds like...", "It looks like..." (never "I hear").',
      'Accusation Audit & Bait the "No": Voice every negative thought they hold about you first, and ask No-oriented questions ("Have you given up on...") + Calibrated How/What questions.'
    ],
    tacticalRulesAr: [
      'صوت مذيع الراديو الليلي: نبرة هادئة عميقة تنزل للأسفل فتخفض توتر الجهاز العصبي للمشتري.',
      'المرآة + صمت 4 ثوانٍ: كرر آخر 1–3 كلمات مهمة بنبرة تساؤل هادئة ثم اصمت 4 ثوانٍ كاملة ليفيض بالمعلومات.',
      'تسمية المشاعر (Labeling): "يبدو أن..." / "يشير الموقف إلى..." لتفريغ الشحنة الدفاعية.',
      'جرد الاتهامات + اصطياد "لا": اطرح مخاوفهم السلبية عنك بنفسك قبل أن يقولوها، واستخدم أسئلة "هل تخليتم عن..." وأسئلة "كيف/ماذا".'
    ]
  },
  {
    id: 'dixon-challenger-jolt',
    domain: 'enterprise-sales',
    expert: 'Matthew Dixon & Ted McKenna',
    expertAr: 'ماثيو ديكسون وتيد ماكينا',
    work: 'The Challenger Sale (6,000+ Reps) & The JOLT Effect (2.5M Calls)',
    workAr: 'مبيعات المتحدي (6,000 بائع) وتأثير JOLT (تحليل 2.5 مليون مكالمة)',
    evidenceMetric: '40–60% Deals Lost to No Decision · FOMU Cuts Win Rate < 6%',
    evidenceMetricAr: '40–60% من الصفقات تموت بلا قرار · الخوف FOMU يهوي بالنجاح تحت 6%',
    coreDoctrine: 'Challengers Teach, Tailor, and Take Control. Once a buyer stalls at the finish line, stop pushing FOMO—the real enemy is FOMU (Fear of Messing Up). Execute J.O.L.T.',
    coreDoctrineAr: 'البائع المتحدي يعلّم ويفصّل ويقود. وعند التوقف قبل التوقيع، لا تزد الضغط بالخوف من فوات الفرصة FOMO لأن العدو الحقيقي هو الخوف من الخطأ FOMU. طبّق J.O.L.T.',
    tacticalRules: [
      'Challenger 6-Step Teaching Choreography: Warmer → Reframe → Rational Drowning → Emotional Impact → A New Way → Your Solution.',
      'J — Judge the Indecision: Distinguish polite stalling from genuine valuation fear, choice overload, or career anxiety.',
      'O — Offer Your Recommendation: Prescribe ONE clear path and explicitly tell them what NOT to buy.',
      'L — Limit the Exploration: Stop flooding them with endless options/decks; confirm they have enough data to choose safely.',
      'T — Take Risk Off the Table: Offer phased pilots, benchmarks, opt-outs, and realistic outcome guardrails.'
    ],
    tacticalRulesAr: [
      'منهجية المتحدي في 6 خطوات: تمهيد ← إعادة تأطير صادمة ← إغراق منطقي بالأرقام ← أثر عاطفي ← المسار الجديد ← حلك.',
      'J — قيّم سبب التردد: فرّق بين المماطلة المهذبة وخوف العميل من الخطأ الوظيفي أو تعدد الخيارات.',
      'O — قدّم توصية حاسمة: حدد له المسار الأنسب بوضوح وأخبره بما لا يجب أن يشتريه الآن.',
      'L — قيّد الاستكشاف الزائد: أوقف إغراقه بالعروض والملفات الإضافية وأكد كفاية المعلومات.',
      'T — أزل المخاطرة عن الطاولة: وفّر مرحلة تجريبية مضمونة، بنود انسحاب، وحماية واضحة للنتائج.'
    ]
  },
  {
    id: 'meddpicc-blount-closer',
    domain: 'closer-discipline',
    expert: 'MEDDPICC (PTC), Hormozi CLOSER & Jeb Blount',
    expertAr: 'منهجية MEDDPICC، نظام CLOSER لهورموزي، وجيب بلانت',
    work: 'Enterprise Forecast Armor / High-Ticket One-Call Close / Fanatical Prospecting',
    workAr: 'درع توقعات الشركات الكبرى / إغلاق المكالمة الواحدة / التنقيب المستمر',
    evidenceMetric: 'PTC $300M → $1B · Hormozi 4,000+ Calls · Blount 30-Day Rule',
    evidenceMetricAr: 'نمو PTC من $300M إلى $1B · +4,000 مكالمة · قاعدة الـ 30 يوماً (أثرها بعد 90 يوماً)',
    coreDoctrine: 'Replace hope-forecasting with verified buyer proof across all 8 MEDDPICC gates, maintain pipeline abundance via Jeb Blount’s 30-Day Rule, and close one-call B2C cleanly with CLOSER.',
    coreDoctrineAr: 'استبدل التمني في التوقعات بأدلة موثقة عبر بوابات MEDDPICC الثماني، واحمِ نفسك من الاحتياج بقاعدة الـ 30 يوماً لبلانت، وأغلق صفقات B2C بوضوح عبر CLOSER.',
    tacticalRules: [
      'MEDDPICC: Metrics · Economic Buyer (holds budget veto) · Decision Criteria · Decision Process · Paper Process (legal/InfoSec) · Identify Pain · Champion (power + personal win) · Competition.',
      'Jeb Blount Laws: Law of Need (desperation repels), 30-Day Rule (prospecting done or skipped today shows up in your income 90 days later), Law of Replacement.',
      'Hormozi CLOSER: Clarify why they booked → Label problem → Overview past pain → Sell the vacation (outcome) → Explain away concerns → Reinforce decision.'
    ],
    tacticalRulesAr: [
      'MEDDPICC: المقاييس المالية · المشتري الاقتصادي · معايير القرار · خطوات القرار · الإجراءات الورقية والقانونية · الألم · البطل الداخلي · المنافسة.',
      'قوانين جيب بلانت: قانون الاحتياج (اللهفة تطرد المشتري)، قاعدة الـ 30 يوماً (ما تزرعه من تواصل هذا الشهر يظهر في دخلك بعد 90 يوماً)، قانون الاستبدال.',
      'نظام CLOSER: وضّح سبب الحجز ← سمِّ المشكلة ← استعرض الفشل السابق ← بِع النتيجة (الوجهة لا تفاصيل الرحلة) ← فكك المخاوف ← عزز القرار فور الشراء.'
    ]
  }
];

export const schwartzAwarenessLevels: SchwartzAwarenessLevel[] = [
  {
    level: 1,
    name: 'Unaware (~60% of Market)',
    nameAr: '1. غير مدرك تماماً (~60% من السوق)',
    marketShare: '60%',
    headlineRule: 'Never pitch product or price. Lead with curiosity, emotion, identity, or a disruptive pattern-interrupt story.',
    headlineRuleAr: 'لا تذكر المنتج أو السعر إطلاقاً. ابدأ بالفضول أو القصة أو الهوية أو حقيقة صادمة توقظ الانتباه.',
    exampleHook: '"The hidden 18% pipeline leak quietly costing SaaS founders six figures before Q3..."',
    exampleHookAr: '"الثغرة الصامتة التي تستنزف 18% من صفقات الشركات قبل نهاية الربع دون أن ينتبه المدير المالي..."'
  },
  {
    level: 2,
    name: 'Problem Aware (~20%)',
    nameAr: '2. مدرك للمشكلة (~20%)',
    marketShare: '20%',
    headlineRule: 'Name and agitate the exact symptom vividly so the prospect feels deeply understood before revealing a category.',
    headlineRuleAr: 'سمِّ العرض والألم بدقة مذهلة ليشعر العميل أنك تقرأ أفكاره قبل أن تطرح فئة الحل.',
    exampleHook: '"Tired of watching demos get rave reviews—only for buyers to ghost your proposal for weeks?"',
    exampleHookAr: '"هل سئمت من انبهار العملاء في العرض التقديمي ثم اختفائهم التام فور استلام عرض السعر؟"'
  },
  {
    level: 3,
    name: 'Solution Aware (~10%)',
    nameAr: '3. مدرك لوجود حلول (~10%)',
    marketShare: '10%',
    headlineRule: 'Prove why your mechanism/category achieves the desired outcome faster and safer than traditional methods.',
    headlineRuleAr: 'أثبت لماذا تحقق آلية ومنهجية حلك النتيجة المطلوبة بسرعة وأمان يفوقان الطرق التقليدية.',
    exampleHook: '"Why traditional FOMO closing tricks drop win rates to 6%—and how Decision De-Risking doubles closes."',
    exampleHookAr: '"لماذا تفشل حيل الضغط التقليدية في 94% من الصفقات المترددة، وكيف يضاعف نظام إزالة المخاطر معدل الإغلاق؟"'
  },
  {
    level: 4,
    name: 'Product Aware',
    nameAr: '4. مدرك لمنتجك تحديداً',
    marketShare: '7%',
    headlineRule: 'Differentiate your specific vehicle via quantified case studies, unique guarantees, and superiority proof.',
    headlineRuleAr: 'أبرز تفوق منتجك تحديداً عبر دراسات الحالة الرقمية، الضمانات الفريدة، وسرعة التنفيذ.',
    exampleHook: '"How 141 MENA & European teams boosted stage-2 conversions 22% with the 60-Day Pipeline Sprint."',
    exampleHookAr: '"كيف رفعت الشركات المتوسطة معدل تحول المرحلة الثانية بنسبة 22% خلال سبرنت الـ 60 يوماً المضمون."'
  },
  {
    level: 5,
    name: 'Most Aware',
    nameAr: '5. جاهز للشراء (أعلى وعي)',
    marketShare: '3%',
    headlineRule: 'Cut straight to the deal terms, bonus stack, scarcity deadline, and frictionless checkout CTA.',
    headlineRuleAr: 'ادخل مباشرة في العرض الخاص، حزمة المزايا الإضافية، الندرة الزمنية، وخطوة البدء الفوري.',
    exampleHook: '"4 Onboarding Slots Left This Month: Lock in the 60-Day Sprint with Zero Long-Term Lock-In."',
    exampleHookAr: '"متاح 4 مقاعد انضمام فقط هذا الشهر: احجز سبرنت الـ 60 يوماً دون أي التزام طويل الأمد."'
  }
];

export const schwartzSophisticationStages: SchwartzSophisticationStage[] = [
  {
    stage: 1,
    name: 'Stage 1: Virgin Market',
    nameAr: 'المرحلة 1: سوق بكر جديد',
    copyMandate: 'State the direct core claim simply and clearly—you are the first voice in the room.',
    copyMandateAr: 'صغ الوعد الأساسي مباشرة وببساطة؛ لأنك أول من يطرح هذا الحل في السوق.',
    tacticalAction: '"Lose 10 lbs in 30 days."',
    tacticalActionAr: '"اضبط جودة التدفق النقدي في 30 يوماً."'
  },
  {
    stage: 2,
    name: 'Stage 2: Claim Escalation',
    nameAr: 'المرحلة 2: تصعيد الوعد التنافسي',
    copyMandate: 'Competitors copied you. Enlarge the claim (bigger, faster, higher ROI, quantified proof).',
    copyMandateAr: 'قلّدك المنافسون؛ لذا ضخّم الوعد بالأرقام والسرعة والأدلة القابلة للتحقق.',
    tacticalAction: '"Cut unhedged FX spread costs by 38 basis points in 14 days."',
    tacticalActionAr: '"وفّر 38 نقطة أساس من نزيف تحويلات العملة خلال 14 يوماً فقط."'
  },
  {
    stage: 3,
    name: 'Stage 3: Unique Mechanism',
    nameAr: 'المرحلة 3: الآلية الفريدة (Unique Mechanism)',
    copyMandate: 'Prospects are numb to big claims. Introduce a NEW mechanism—explain HOW and WHY it works differently.',
    copyMandateAr: 'تشبع السوق من الوعود الضخمة؛ ابتكر "آلية فريدة" تشرح كيف ولماذا يعمل حلك بشكل مختلف.',
    tacticalAction: '"Introducing Real-Time Interbank At-Cost Execution + 30-Day Benchmark Trial."',
    tacticalActionAr: '"منظومة التنفيذ الفوري بسعر التكلفة البنكي المباشر مع اختبار قياس لمدة 30 يوماً."'
  },
  {
    stage: 4,
    name: 'Stage 4: Mechanism Elaboration',
    nameAr: 'المرحلة 4: تطوير وتبسيط الآلية',
    copyMandate: 'Rivals copied your mechanism. Make yours faster, easier, Done-For-You, and safer.',
    copyMandateAr: 'نسخ المنافسون آليتك؛ حسّن الآلية لتصبح أسرع وأسهل ومضمونة التنفيذ بالكامل.',
    tacticalAction: '"Zero IT integration required: Automated API sync goes live in 48 hours with downside guarantee."',
    tacticalActionAr: '"دون تدخل تقني معقد: ربط آلي كامل خلال 48 ساعة مع ضمان استرداد كامل."'
  },
  {
    stage: 5,
    name: 'Stage 5: Identity & Tribe',
    nameAr: 'المرحلة 5: الهوية والانتماء (تشبع تام)',
    copyMandate: 'Total skepticism toward claims and mechanisms. Sell belonging, shared values, taste, and transformation.',
    copyMandateAr: 'شك مطلق تجاه كل الوعود والآليات؛ لذا بِع الهوية والمكانة والانتماء لنخبة القادة.',
    tacticalAction: '"Built exclusively for disciplined founders protecting generational family legacies."',
    tacticalActionAr: '"مصمم حصرياً لرواد الأعمال الذين يصونون إرث شركاتهم العائلية عبر الأجيال."'
  }
];

export const hybridExecutionScript: HybridScriptPhase[] = [
  {
    id: 'phase-1',
    phaseNumber: 1,
    title: 'Phase 1: First 4 Seconds & Up-Front Contract',
    titleAr: 'المرحلة الأولى: أول 4 ثوانٍ والاتفاق المسبق',
    frameworks: 'Belfort Straight Line Tonality + Sandler Up-Front Contract',
    lines: [
      {
        speaker: 'Rep',
        toneTag: 'TONE: "I Care" + Upward Declarative Question',
        toneTagAr: 'النبرة: "أنا مهتم حقاً" + صياغة تقريرية بنبرة سؤال',
        pauseCue: 'PAUSE 0.5s · Smile physically to alter resonance',
        pauseCueAr: 'توقف 0.5 ثانية · ابتسم جسدياً لضبط الرنين الصوتي',
        text: '"Hi Sarah? This is Karim? Calling from Apex Revenue Systems in Cairo? How’s your week treating you so far?"',
        textAr: '"أهلاً أستاذة سارة؟ معك كريم من Apex Revenue Systems في القاهرة؟ كيف تسير أعمالكم هذا الأسبوع؟"'
      },
      {
        speaker: 'Rep',
        toneTag: 'TONE: "Mystery / Intrigue" (-20% volume, stretch "reason") → "Reasonable Man"',
        toneTagAr: 'النبرة: "همس التشويق والفضول" (خفض الصوت 20%) ← ثم "الرجل العاقل"',
        text: '"Great—look, the rrrreason for the call today is we just finished auditing three SaaS teams in your space, and we spotted a quiet leak costing teams around 18% of qualified pipeline... Got 60 seconds so I can tell you why I called, and you can tell me if it’s even relevant? Fair enough?"',
        textAr: '"ممتاز.. سسسبب اتصالي اليوم أننا انتهينا للتو من تدقيق 3 شركات برمجيات في نفس قطاعكم، واكتشفنا تسريباً صامتاً يلتهم 18% من الصفقات المؤهلة.. هل معك 60 ثانية أشرح فيها السبب وتحددين بنفسك إن كان يهمكم أم لا؟ أليس هذا منصفاً؟"'
      }
    ]
  },
  {
    id: 'phase-2',
    phaseNumber: 2,
    title: 'Phase 2: Discovery — Sandler Pain Funnel + Voss Mirror & Label',
    titleAr: 'المرحلة الثانية: التشخيص — قمع ألم ساندلر + مرآة فوس والتسمية',
    frameworks: 'Chris Voss Mirroring (4s Silence) + Labeling + Sandler Pain Funnel (#2, #6, #7)',
    lines: [
      {
        speaker: 'Prospect',
        text: '"Honestly, our inbound leads look okay, they just keep stalling after the demo."',
        textAr: '"بصراحة، العملاء الجدد جيدون، لكن الصفقات تتجمد فجأة بعد الديمو."'
      },
      {
        speaker: 'Rep',
        toneTag: 'TONE: Late-Night FM DJ — slow, curious upward inflection',
        toneTagAr: 'النبرة: مذيع الراديو الليلي الهادئ — فضول لطيف',
        pauseCue: 'SILENCE: Hold 4 FULL SECONDS',
        pauseCueAr: 'صمت كامل: 4 ثوانٍ تامة بلا مقاطعة',
        text: '"Stalling after the demo?"',
        textAr: '"تتجمد بعد الديمو؟"'
      },
      {
        speaker: 'Prospect',
        text: '"Yeah, they love the platform, say \'send the proposal,\' then go dark for weeks."',
        textAr: '"نعم، يعجبون بالمنصة ويطلبون عرض السعر، ثم يختفون لأسابيع!"'
      },
      {
        speaker: 'Rep',
        toneTag: 'VOSS LABEL',
        toneTagAr: 'تسمية المشاعر (Voss Label)',
        text: '"It sounds like your team is doing all the heavy lifting upfront, only to get stuck babysitting deals that never cross the finish line."',
        textAr: '"يبدو أن فريقكم يبذل كل الجهد الشاق في البداية، ثم يعلق في مطاردة صفقات لا تعبر خط النهاية."'
      },
      {
        speaker: 'Prospect',
        text: '"Exactly. It’s exhausting."',
        textAr: '"بالضبط، هذا مرهق جداً."'
      },
      {
        speaker: 'Rep',
        toneTag: 'SANDLER PAIN FUNNEL #2 → #6 → #7',
        toneTagAr: 'قمع ألم ساندلر (مثال ← تكلفة ← شعور)',
        text: '"Walk me through a concrete example from last month... How long has that pattern been going on?... Roughly what is that stall rate costing you in missed ARR this quarter?... And honestly, how does it feel having your board ask about forecasts you can’t control?"',
        textAr: '"احكِ لي مثالاً محدداً من الشهر الماضي... منذ متى يستمر هذا النمط؟... وكم يكلفكم هذا التجمد تقريباً في العوائد الضائعة هذا الربع؟... وبصراحة، ما شعورك حين يسألك مجلس الإدارة عن توقعات لا تملك السيطرة عليها؟"'
      }
    ]
  },
  {
    id: 'phase-3',
    phaseNumber: 3,
    title: 'Phase 3: Curated Offer, JOLT De-Risk & Straight-Line Looping',
    titleAr: 'المرحلة الثالثة: العرض المحدد + إزالة المخاطرة JOLT + التكرار التراكمي',
    frameworks: 'Dixon JOLT Recommendation + Belfort Money-Aside & 3 Tens Looping',
    lines: [
      {
        speaker: 'Rep',
        toneTag: 'TONE: "Absolute Certainty" → "Reasonable Man"',
        toneTagAr: 'النبرة: "يقين مطلق" ← ثم "الرجل العاقل"',
        text: '"Based on your team size, don’t buy our Enterprise suite—you don’t need it. Start with our 60-day Pipeline Sprint on just your two core segments. We set up the scoring, coach the first 10 calls with your reps, and if stage-2 conversion doesn’t jump 15% by Day 60, we extend free until it does. Sound fair enough?"',
        textAr: '"بناءً على حجم فريقكم، لا تشتروا باقة المؤسسات الكبرى—لستم بحاجة إليها الآن. ابدؤوا بسبرنت الـ 60 يوماً على شريحتين فقط؛ نحن نجهز النظام وندرب أول 10 مكالمات مع فريقكم، وإن لم يرتفع التحويل 15% نمدد مجاناً حتى يتحقق. أليس هذا منصفاً؟"'
      },
      {
        speaker: 'Prospect',
        text: '"It makes sense, just let me think about it over the weekend."',
        textAr: '"كلام منطقي، دعني أفكر في الأمر خلال عطلة نهاية الأسبوع."'
      },
      {
        speaker: 'Rep',
        toneTag: 'DEFLECT — TONE: "Utter Sincerity" + "Money-Aside"',
        toneTagAr: 'صد تكتيكي — النبرة: "إخلاص تام" + "بمعزل عن التوقيت والمال"',
        text: '"Of course—big decisions shouldn’t be rushed. Just so I’m not guessing, putting timing aside for one second... does the Sprint mechanics itself make 100% sense for fixing that post-demo ghosting?"',
        textAr: '"بالطبع القرارات الكبيرة لا تستعجل. وحتى لا أخمن، وبمعزل عن التوقيت لثانية واحدة... هل آلية السبرنت نفسها منطقية ومقنعة 100% لعلاج مشكلة الاختفاء بعد الديمو؟"'
      },
      {
        speaker: 'Prospect',
        text: '"Yeah, the mechanics are solid."',
        textAr: '"نعم، الآلية ممتازة ومتماسكة."'
      },
      {
        speaker: 'Rep',
        toneTag: 'LOOP #1 — RESELL YOU + COMPANY + PAIN ANCHOR + JOLT DE-RISK',
        toneTagAr: 'الدورة 1 — إعادة بيع شخصك والشركة + مرساة الألم + إزالة المخاطر',
        text: '"Here’s the thing, Sarah: most vendors hand you a login and disappear—that’s why tools fail. My team sits on your call recordings every Tuesday until your reps hit target. Remember you told me you’re tired of watching $40K deals evaporate every month? That’s why the 60-day Sprint exists—zero long-term lock-in, and we cap onboarding at 4 teams a month so I’m personally on your Slack. What’s stopping us from locking Tuesday’s kickoff slot right now?"',
        textAr: '"السر هنا يا سارة: معظم الموردين يسلمونك لوحة تحكم ويختفون—ولهذا تفشل الأدوات. فريقي يحلل تسجيلات مكالماتكم كل ثلاثاء حتى يحقق فريقك الهدف. تذكرين حين أخبرتني بتعبك من تبخر صفقات بـ 40 ألف دولار شهرياً؟ لهذا صُمم السبرنت بلا أي قيد طويل الأمد، ونقبل 4 فرق فقط شهرياً لأشرف بنفسي. ما الذي يمنعنا من حجز موعد الانطلاق يوم الثلاثاء الآن؟"'
      }
    ]
  }
];

export const dailyPracticeRegimen: PracticeBlock[] = [
  {
    id: 'block-1',
    timeRange: '00–15 min',
    minutes: 15,
    drillName: 'Tonality & Script Shadow-Boxing',
    drillNameAr: 'تمرين ظل النبرات والسكريبت التراكمي',
    masters: 'Jordan Belfort',
    executionRule: 'Print your First 4 Seconds, transition, and 3 loops. Annotate every line with one of the 10 tonalities. Record 10 takes back-to-back and critique: robotic or warm-authoritative?',
    executionRuleAr: 'اطبع جملة أول 4 ثوانٍ والانتقال و3 دورات تكرار. ضع علامة النبرة على كل سطر، وسجل صوتك 10 مرات متتالية وقارن: هل تبدو آلياً أم ذا هيبة دافئة؟'
  },
  {
    id: 'block-2',
    timeRange: '15–30 min',
    minutes: 15,
    drillName: 'The 4-Second Silence & Mirror Drill',
    drillNameAr: 'تدريب المرآة وصمت الـ 4 ثوانٍ',
    masters: 'Chris Voss',
    executionRule: 'Roleplay rapid objections. Respond ONLY with a 1–3 word Mirror or "It seems/sounds/looks like..." Label, then silently count 4 full seconds. Cure nervous rambling forever.',
    executionRuleAr: 'تبادل اعتراضات سريعة مع شريك أو بالمحاكي، والتزم بالرد فقط بمرآة (1–3 كلمات) أو تسمية مشاعر ثم عد 4 ثوانٍ في سرك لعلاج الثرثرة التوترية.'
  },
  {
    id: 'block-3',
    timeRange: '30–45 min',
    minutes: 15,
    drillName: 'Sandler Pain Funnel + Loop Gauntlet',
    drillNameAr: 'تحدي قمع الألم + صمود 3 دورات تكرار',
    masters: 'David Sandler & Jordan Belfort',
    executionRule: 'Start from a surface symptom ("Leads are slow"), reach quantified business cost + personal emotion in < 5 minutes via the 8 questions, pitch in 90s, and survive 3 "let me think" loops without discounting.',
    executionRuleAr: 'ابدأ بعرض سطحي ("المبيعات بطيئة")، واصل للتكلفة المالية والشعور الشخصي في أقل من 5 دقائق عبر الأسئلة الـ 8، واعرض في 90 ثانية، واصمد أمام 3 اعتراضات متتالية دون خفض السعر.'
  },
  {
    id: 'block-4',
    timeRange: '45–60 min',
    minutes: 15,
    drillName: 'Copy & Offer Lab',
    drillNameAr: 'مختبر كتابة الإعلانات وتقوية العرض',
    masters: 'Gary Halbert · Hormozi · Schwartz',
    executionRule: 'Hand-copy 1 page of a proven sales letter (Ogilvy/Halbert) to absorb rhythm. Rewrite 3 headlines across Schwartz’s 5 Awareness levels and remove 1 friction point from your Value Equation denominator.',
    executionRuleAr: 'انسخ صفحة كاملة بخط يدك من رسالة بيعية رابحة لاكتساب الإيقاع، واكتب 3 عناوين لمستويات وعي شوارتز، وأزِل نقطة جهد أو تأخير من مقام معادلة القيمة.'
  }
];

export const strategicSelectionMatrix: SelectionMatrixRow[] = [
  {
    scenario: 'High-Ticket One-Call B2C / Coaching / SMB',
    scenarioAr: 'صفقات سريعة مكالمة واحدة (B2C / شركات صغيرة)',
    primaryStack: 'Hormozi Offer + CLOSER + Belfort Tonality & 3 Loops + Cialdini Scarcity',
    primaryStackAr: 'عرض هورموزي + CLOSER + نبرات بلفورت و3 دورات + ندرة سيالديني',
    whatNotToDo: 'Never drag a 6-month enterprise MEDDPICC audit onto a $3,000 personal-pain decision.',
    whatNotToDoAr: 'لا تستخدم تعقيدات MEDDPICC المؤسسية الطويلة على قرار شخصي سريع بقيمة 3,000 دولار.'
  },
  {
    scenario: 'Complex Enterprise B2B ($50K–$1M+)',
    scenarioAr: 'صفقات الشركات الكبرى المعقدة ($50K – $1M+)',
    primaryStack: 'April Dunford Positioning + Challenger Teach/Tailor + SPIN / Sandler + MEDDPICC + JOLT',
    primaryStackAr: 'تموضع دانفورد + تشالنجر + SPIN وساندلر + MEDDPICC + JOLT',
    whatNotToDo: 'Never deploy aggressive high-pressure push closes—executive committees will lock you out.',
    whatNotToDoAr: 'إياك والضغط المباشر المبالغ فيه؛ فلجان الشراء التنفيذية ستغلق الباب في وجهك فوراً.'
  },
  {
    scenario: 'Stalled "We Love It, Just Thinking" Deal',
    scenarioAr: 'صفقة مجمدة ("أعجبنا الحل، سنفكر فقط")',
    primaryStack: 'Dixon JOLT Effect (Limit options, recommend one path, de-risk pilot) + Voss Accusation Audit',
    primaryStackAr: 'تأثير JOLT (توصية حاسمة، تقليل الخيارات، تجربة آمنة) + جرد اتهامات فوس',
    whatNotToDo: 'Never blast another ROI sheet or FOMO countdown discount—it spikes FOMU and freezes the buyer.',
    whatNotToDoAr: 'لا ترسل ملف عوائد إضافياً أو خصم استعجال FOMO—فذلك يضاعف خوف الخطأ FOMU ويشل القرار.'
  },
  {
    scenario: 'Mass Consumer / Ecommerce Brand Growth',
    scenarioAr: 'نمو علامات التجارة الإلكترونية والجماهير',
    primaryStack: 'Byron Sharp (Distinctive Assets, CEPs, Penetration) + Binet & Field (~60/40) + Schwartz Copy',
    primaryStackAr: 'بايرون شارب (الأصول المميزة والانتشار) + بينيه وفيلد (~60/40) + نصوص شوارتز',
    whatNotToDo: 'Never starve top-of-funnel mental availability by spending 100% on bottom-funnel retargeting.',
    whatNotToDoAr: 'لا تنفق 100% على إعادة الاستهداف الضيق بينما تجوع التوافر الذهني لدى المشترين الجدد.'
  },
  {
    scenario: 'Zero Budget / Starting From Scratch',
    scenarioAr: 'بداية من الصفر بدون ميزانية إعلانية',
    primaryStack: 'Hormozi Core Four (100 Warm/Cold Outreaches/day + Daily Content) + Blount 30-Day Rule + Godin MVA',
    primaryStackAr: 'طرق هورموزي الأربع (100 تواصل يومي + محتوى) + قاعدة بلانت 30 يوماً + جمهور غودين MVA',
    whatNotToDo: 'Never waste 3 months perfecting logos before speaking to 100 real prospects daily.',
    whatNotToDoAr: 'لا تضيع 3 أشهر في تحسين الشعار والألوان قبل التحدث إلى 100 عميل محتمل يومياً.'
  }
];

export const weeklyPdcaChecklist: PdcaStep[] = [
  {
    phase: 'Plan',
    phaseAr: 'التخطيط (Plan — العرض والتموضع)',
    focus: '5-Second Clarity & Offer Denominator Audit',
    focusAr: 'وضوح الـ 5 ثوانٍ ومراجعة مقام معادلة القيمة',
    auditQuestions: [
      'Can a stranger state what we do, who it is for, and why it beats alternatives in 5 seconds (Dunford / StoryBrand)?',
      'Have we ruthlessly minimized Time Delay and Effort & Sacrifice in the offer (Hormozi)?'
    ],
    auditQuestionsAr: [
      'هل يفهم الغريب خلال 5 ثوانٍ ما نقدم، لمن، ولماذا نتفوق على البدائل (دانفورد / ستوري براند)؟',
      'هل قلصنا مدة الانتظار والجهد المطلوب من العميل إلى الحد الأدنى في العرض (هورموزي)؟'
    ]
  },
  {
    phase: 'Do',
    phaseAr: 'التنفيذ (Do — حجم العمل والوعي)',
    focus: 'Non-Negotiable Output & Copy Calibration',
    focusAr: 'التزام المخرجات اليومية ومعايرة الإعلانات',
    auditQuestions: [
      'Are we hitting daily Core Four outreach & content volume consistently (Blount 30-Day Rule)?',
      'Are every ad and cold script calibrated accurately to Awareness Level and Market Sophistication Stage (Schwartz)?'
    ],
    auditQuestionsAr: [
      'هل نلتزم بحجم التواصل والمحتوى اليومي بلا انقطاع حمايةً لدخلنا بعد 90 يوماً (قاعدة بلانت)؟',
      'هل تم ضبط كل إعلان ورسالة بدقة على مستوى وعي العميل ومرحلة نضج السوق (شوارتز)؟'
    ]
  },
  {
    phase: 'Check',
    phaseAr: 'المراجعة (Check — تدقيق التسجيلات)',
    focus: 'Weekly 3-Call Forensics Audit',
    focusAr: 'تشريح 3 مكالمات مسجلة أسبوعياً',
    auditQuestions: [
      'First 4 Seconds: Did we sound sharp as a tack, bottled-enthusiastic, and authoritative (Belfort)?',
      'Talk Ratio & Pain: Did we uncover quantified financial cost and personal impact BEFORE pitching (Sandler / SPIN)?',
      'Indecision Handling: Did we de-risk via JOLT and loop the Three 10s, or meekly agree to "follow up next week"?'
    ],
    auditQuestionsAr: [
      'أول 4 ثوانٍ: هل بدا الصوت لماحاً، شغوفاً بطاقة متزنة، وذا هيبة استشارية (بلفورت)؟',
      'التشخيص قبل العرض: هل وصلنا للتكلفة الرقمية والأثر الشخصي قبل الشرح (ساندلر / SPIN)؟',
      'معالجة التردد: هل أزلنا المخاطرة بـ JOLT ودُرنا حول الـ 10 الثلاثة أم استسلمنا لـ "سأتصل الأسبوع القادم"؟'
    ]
  },
  {
    phase: 'Act',
    phaseAr: 'التصحيح (Act — عزل عنق الزجاجة)',
    focus: '7-Day Single-Constraint Sprints',
    focusAr: 'علاج قيد واحد فقط كل 7 أيام',
    auditQuestions: [
      'Low clicks → Rewrite the Hook. High calls / weak urgency → Drill Sandler Pain Funnel & SPIN Implications.',
      'Qualified calls ghosting → Strengthen JOLT risk-reversal. Soft "let me think" stalls → Drill Belfort tonalities & 3 loops for 7 straight days.'
    ],
    auditQuestionsAr: [
      'نقرات ضعيفة ← أعد كتابة الخطاف. مكالمات بلا استعجال ← تدرب على قمع الألم وتداعيات SPIN.',
      'اختفاء بعد العرض ← فعّل ضمانات JOLT. اعتراض "أفكر" ← تمرن على النبرات و3 دورات تكرار لمدة 7 أيام متواصلة.'
    ]
  }
];
