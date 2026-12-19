/**
 * Standalone, zero-dependency executive summary dataset for the default
 * ApexCloser™ Master Overview landing page.
 *
 * Intentionally avoids importing any heavy curriculum/scenario/drill packs
 * so the initial landing bundle stays lean and renders instantaneously on mobile.
 */

export interface MasterEquation {
  id: string;
  index: string;
  titleAr: string;
  titleEn: string;
  sourceAr: string;
  sourceEn: string;
  formulaAr: string;
  formulaEn: string;
  essenceAr: string;
  essenceEn: string;
  targetModuleId: string;
  accentTone: 'emerald' | 'gold' | 'navy' | 'amber';
}

export interface PillarModuleLink {
  id: string;
  titleAr: string;
  titleEn: string;
  gistAr: string;
  gistEn: string;
  readMinutes: number;
}

export interface DiplomaPillar {
  id: string;
  number: string;
  titleAr: string;
  titleEn: string;
  shortTitleAr: string;
  shortTitleEn: string;
  taglineAr: string;
  taglineEn: string;
  accentHex: string;
  softBgHex: string;
  iconKey: 'compass' | 'crown' | 'megaphone' | 'mic' | 'trophy';
  /** Desktop SVG hub-and-spoke position inside a 960x480 viewBox (RTL-safe symmetric layout) */
  nodeX: number;
  nodeY: number;
  modules: PillarModuleLink[];
}

export interface StudyDayItem {
  day: number;
  titleAr: string;
  titleEn: string;
  minutes: number;
  goalAr: string;
  goalEn: string;
  essenceAr: string;
  essenceEn: string;
  actionAr: string;
  actionEn: string;
  moduleId: string;
  moduleLabelAr: string;
  moduleLabelEn: string;
}

export interface ContrastMatrixRow {
  id: string;
  topicAr: string;
  topicEn: string;
  amateurAr: string;
  amateurEn: string;
  sovereignAr: string;
  sovereignEn: string;
  targetModuleId: string;
}

export const MASTER_EQUATIONS: MasterEquation[] = [
  {
    id: 'straight-line',
    index: '01',
    titleAr: 'معادلة الخط المستقيم (3 عشرات)',
    titleEn: 'Straight Line (The Three Tens)',
    sourceAr: 'جوردان بلفورت · اليقين المطلق',
    sourceEn: 'Jordan Belfort · Absolute Certainty',
    formulaAr: 'المنتج (10/10) × الثقة فيك (10/10) × الثقة بالشركة (10/10)',
    formulaEn: 'Product (10/10) × Trust in You (10/10) × Company Trust (10/10)',
    essenceAr: 'أي تردد أو "سأفكر" يعني أن أحد الأرقام الثلاثة أقل من 10. لا ترفع الضغط، بل ارفع اليقين.',
    essenceEn: 'Any stall like "let me think" means one score is below 10. Raise certainty—never pressure.',
    targetModuleId: 'curriculum',
    accentTone: 'emerald',
  },
  {
    id: 'hormozi-value',
    index: '02',
    titleAr: 'معادلة القيمة الخارقة ($100M)',
    titleEn: '$100M Value Equation',
    sourceAr: 'أليكس هورموزي · Grand Slam Offers',
    sourceEn: 'Alex Hormozi · Grand Slam Offers',
    formulaAr: '(النتيجة الحلم × يقين التحقيق) ÷ (الزمن × الجهد والتضحية)',
    formulaEn: '(Dream Outcome × Likelihood) ÷ (Time Delay × Effort & Sacrifice)',
    essenceAr: 'لا تكسر سعرك أبداً. ضاعف البسط بالضمان والأدلة، وصفّر المقام بالسرعة والتنفيذ عن العميل.',
    essenceEn: 'Never discount price. Multiply the numerator with proof; crush wait time and effort to zero.',
    targetModuleId: 'hormozi-academy',
    accentTone: 'gold',
  },
  {
    id: 'ads-legendary',
    index: '03',
    titleAr: 'معادلة الإعلانات الأسطورية',
    titleEn: 'Ads Legendary Formula',
    sourceAr: 'Moaaz OS · 12 مرحلة و8 بوابات جودة',
    sourceEn: 'Moaaz OS · 12 Stages & 8 QC Gates',
    formulaAr: 'خطاف 1.5 ث × برهان فيزيائي × بوابات الجودة (8/8)',
    formulaEn: '1.5s Hook × Physical Proof × QC Gates (8/8)',
    essenceAr: 'الإعلان الناجح يُوقف التمرير بصدمة بصرية أو رقمية صادقة، ثم يثبت النتيجة قبل أن يطلب أي إجراء.',
    essenceEn: 'Stop the scroll in 1.5s with undeniable proof, then earn the click with a frictionless CTA.',
    targetModuleId: 'ads-legendary',
    accentTone: 'navy',
  },
  {
    id: 'mena-fast-cash',
    index: '04',
    titleAr: 'معادلة الكاش السريع (مصر والخليج)',
    titleEn: 'MENA Fast-Cash COD Equation',
    sourceAr: 'تكييف ثقافي للسوق المصري والخليجي',
    sourceEn: 'Egypt & Gulf Conversion Playbook',
    formulaAr: 'تأكيد 4 دقائق + حق المعاينة قبل الدفع + عرض مقدم شفاف',
    formulaEn: '4-Min Confirm + Inspect Before Pay + Clear Prepaid Bonus',
    essenceAr: 'تقليص المرتجعات في مصر والخليج يبدأ بسرعة الاتصال بعد الطلب وحماية العميل من أي مخاطرة.',
    essenceEn: 'Cutting COD returns starts with calling inside 4 minutes and removing perceived buyer risk.',
    targetModuleId: 'cultural',
    accentTone: 'amber',
  },
];

export const DIPLOMA_PILLARS: DiplomaPillar[] = [
  {
    id: 'foundations',
    number: '01',
    titleAr: 'الجذور والهوية السيادية',
    titleEn: 'Identity & Foundations',
    shortTitleAr: 'الجذور والهوية',
    shortTitleEn: 'Identity & Roots',
    taglineAr: 'تثبيت عقلية المفاوض الهادئ وفهم نفسية المشتري العربي والعالمي قبل نطق كلمة واحدة.',
    taglineEn: 'Build calm executive conviction and master cross-cultural buyer psychology first.',
    accentHex: '#0B1F33',
    softBgHex: '#EDF2F7',
    iconKey: 'compass',
    nodeX: 790,
    nodeY: 120,
    modules: [
      {
        id: 'mindset',
        titleAr: 'محراب الهوية والعقلية',
        titleEn: 'Mindset Sanctuary',
        gistAr: 'طرد رهبة الرفض وتثبيت الثقة الداخلية في 5 دقائق يومياً.',
        gistEn: 'Rewire rejection resistance and lock in calm inner conviction.',
        readMinutes: 8,
      },
      {
        id: 'cultural',
        titleAr: 'العالمي ضد المصري والخليجي',
        titleEn: 'Global vs. Egyptian & Gulf',
        gistAr: 'متى تنفع المباشرة الأمريكية ومتى تكسب بالوقار والمحبة العربية.',
        gistEn: 'When direct Western frames win vs. high-trust MENA rapport.',
        readMinutes: 10,
      },
    ],
  },
  {
    id: 'offers',
    number: '02',
    titleAr: 'هندسة العرض الخارق ($100M)',
    titleEn: '$100M Offer Architecture',
    shortTitleAr: 'هندسة العروض',
    shortTitleEn: 'Offer Stack',
    taglineAr: 'صناعة عرض متكافئ القيمة يجعل العميل يشعر أن الرفض خسارة مالية واضحة.',
    taglineEn: 'Design asymmetric value stacks that make saying no feel financially reckless.',
    accentHex: '#B45309',
    softBgHex: '#FEF3C7',
    iconKey: 'crown',
    nodeX: 170,
    nodeY: 120,
    modules: [
      {
        id: 'hormozi-academy',
        titleAr: 'موسوعة هورموزي (12 جزءاً)',
        titleEn: 'Hormozi 12-Part Academy',
        gistAr: 'نظام الـ 100 مليون دولار كاملاً من التسعير إلى الضمان والندرة.',
        gistEn: 'The full $100M operating system from pricing to risk reversal.',
        readMinutes: 25,
      },
      {
        id: 'hormozi-books',
        titleAr: 'مكتبة كتب هورموزي (6 كتب)',
        titleEn: 'Hormozi Complete Books (6)',
        gistAr: 'الخلاصة العملية للكتب الستة مع تطبيقات فورية لعملك.',
        gistEn: 'Distilled blueprints from all 6 books ready for immediate execution.',
        readMinutes: 20,
      },
      {
        id: 'hormozi-videos-playbooks',
        titleAr: 'فيديوهات هورموزي وخطط التوسع (4)',
        titleEn: 'Video Vault & Playbooks (4)',
        gistAr: 'خطط الانتقال من البداية الأولى إلى التوسع والربحية المستدامة.',
        gistEn: 'Actionable start-to-scale playbooks distilled from core briefings.',
        readMinutes: 15,
      },
    ],
  },
  {
    id: 'demand',
    number: '03',
    titleAr: 'جذب العملاء والإعلانات الأسطورية',
    titleEn: 'Demand & Ads Legendary',
    shortTitleAr: 'الإعلانات وجذب العملاء',
    shortTitleEn: 'Ads & Demand',
    taglineAr: 'تحويل المحتوى والإعلان الممول إلى ماكينة يومية تجلب عملاء جاهزين للشراء.',
    taglineEn: 'Turn paid media and content into a repeatable cash-generating demand engine.',
    accentHex: '#047857',
    softBgHex: '#ECFDF5',
    iconKey: 'megaphone',
    nodeX: 790,
    nodeY: 360,
    modules: [
      {
        id: 'ads-legendary',
        titleAr: 'إعلانات أسطورية (Ads Legendary)',
        titleEn: 'Ads Legendary (Moaaz OS)',
        gistAr: '12 مرحلة + 8 بوابات جودة + 40 كتاباً + 20 خبيراً + قوالب مصر والخليج.',
        gistEn: '12 stages, 8 QC gates, 40 books, 20 masters & MENA ad blueprints.',
        readMinutes: 30,
      },
      {
        id: 'global-playbook',
        titleAr: 'المبيعات والتسويق العالمية',
        titleEn: 'Global Sales & Marketing',
        gistAr: 'أنظمة توليد العملاء، التسويق المباشر، وتحليل القمع البيعي.',
        gistEn: 'Global acquisition frameworks, funnels, and conversion architecture.',
        readMinutes: 18,
      },
    ],
  },
  {
    id: 'closing',
    number: '04',
    titleAr: 'الإغلاق والسيطرة الميدانية',
    titleEn: 'Closing & Tonality Mastery',
    shortTitleAr: 'الإغلاق والنبرات',
    shortTitleEn: 'Closing & Voice',
    taglineAr: 'امتلاك أول 4 ثوانٍ، نبرة الصوت القيادية، وإدارة المكالمات حتى استلام الكاش.',
    taglineEn: 'Command the first 4 seconds, master tonal shifts, and close with authority.',
    accentHex: '#0F766E',
    softBgHex: '#E6FFFA',
    iconKey: 'mic',
    nodeX: 170,
    nodeY: 360,
    modules: [
      {
        id: 'curriculum',
        titleAr: 'الخط المستقيم والعمالقة',
        titleEn: 'Straight Line & 3 Masters',
        gistAr: 'جوهر النظام: بلفورت، هورموزي، وكريس فوس في مسار واحد واضح.',
        gistEn: 'Core synthesis uniting Belfort, Hormozi, and Chris Voss.',
        readMinutes: 18,
      },
      {
        id: 'transcript',
        titleAr: 'شرح محاضرة لندن (100%)',
        titleEn: 'London Keynote Explained',
        gistAr: 'تفكيك كل فكرة في محاضرة الخط المستقيم مع خلاصة عربية عملية.',
        gistEn: 'Line-by-line strategic breakdown of the London keynote.',
        readMinutes: 25,
      },
      {
        id: 'live-pitch',
        titleAr: 'تحليل صفقة LMK الحية',
        titleEn: 'LMK Live Pitch Breakdown',
        gistAr: 'تشريح حقيقي لكل سؤال واعتراض وتحول نبرة داخل مكالمة حية.',
        gistEn: 'Real call dissection mapping every question, loop, and close.',
        readMinutes: 14,
      },
      {
        id: 'tonalities',
        titleAr: 'النبرات الـ 10 والخزنة',
        titleEn: '10 Tonalities & 5 Tens',
        gistAr: 'كيف تقول الجملة الواحدة بـ 10 نبرات تحول المقاومة إلى قبول.',
        gistEn: 'Vocal calibration patterns that melt defensiveness instantly.',
        readMinutes: 12,
      },
      {
        id: 'live-voice-studio',
        titleAr: 'التدريب الصوتي والتفريغ',
        titleEn: 'Live Voice & Transcribe',
        gistAr: 'سجّل عرضك بصوتك وقس ثقتك ووضوح رسالتك عملياً.',
        gistEn: 'Record, transcribe, and tighten your live pitch cadence.',
        readMinutes: 10,
      },
      {
        id: 'moaaz-ventures',
        titleAr: 'سبورة معاذ والمشاريع الـ 4 (403M)',
        titleEn: 'Moaaz 403M & 4 Ventures',
        gistAr: 'تطبيقات واقعية لبناء الأصول التجارية وتوسيع الإيرادات.',
        gistEn: 'Real-world revenue architecture across 4 applied ventures.',
        readMinutes: 16,
      },
    ],
  },
  {
    id: 'mastery',
    number: '05',
    titleAr: 'التثبيت والحلبة والاعتماد',
    titleEn: 'Arena, Tools & Certification',
    shortTitleAr: 'الحلبة والاعتماد',
    shortTitleEn: 'Arena & Exam',
    taglineAr: 'تحويل المعرفة من الذاكرة قصيرة المدى إلى رد فعل تلقائي وقت التفاوض الحقيقي.',
    taglineEn: 'Convert theory into automatic muscle memory under real pressure.',
    accentHex: '#9A3412',
    softBgHex: '#FFEDD5',
    iconKey: 'trophy',
    nodeX: 480,
    nodeY: 422,
    modules: [
      {
        id: 'training-lab',
        titleAr: 'مختبر التدريب والمحاكاة',
        titleEn: 'Training & Roleplay Lab',
        gistAr: 'تمارين تفاعلية للرد على أصعب اعتراضات العملاء ببرود أعصاب.',
        gistEn: 'Guided objection-handling reps for real buyer conversations.',
        readMinutes: 15,
      },
      {
        id: 'cards',
        titleAr: 'كروت المراجعة السريعة (20)',
        titleEn: 'Revision Cards (20)',
        gistAr: 'استدعاء نشط سريع لأهم 20 قانوناً قبل أي مكالمة أو اجتماع.',
        gistEn: 'Active-recall flashcards for pre-call review in 3 minutes.',
        readMinutes: 6,
      },
      {
        id: 'exam',
        titleAr: 'الامتحان الشامل (20 سؤالاً)',
        titleEn: 'Mastery Exam (20)',
        gistAr: 'اختبر استيعابك النهائي واحصل على تقييمك وتجهيزك للشهادة.',
        gistEn: 'Benchmark your command across all 20 executive exam questions.',
        readMinutes: 12,
      },
      {
        id: 'closer-game',
        titleAr: 'لعبة حلبة الإغلاق',
        titleEn: 'Closer Blitz Arena',
        gistAr: 'تحدٍ سريع بالوقت يدرّب عقلك على اختيار الرد الأذكى تحت الضغط.',
        gistEn: 'Timed decision arena sharpening split-second closing instincts.',
        readMinutes: 8,
      },
      {
        id: 'simulator',
        titleAr: 'محاكي توقع الصفقات',
        titleEn: 'Deal Forecast Simulator',
        gistAr: 'حساب دقيق لتأثير رفع معدل الإغلاق أو متوسط السلة على دخلك.',
        gistEn: 'Model how small lift in close rate or AOV multiplies cashflow.',
        readMinutes: 8,
      },
      {
        id: 'hormozi-pro-tools',
        titleAr: 'أدوات هورموزي الـ 7',
        titleEn: 'Hormozi 7 Pro Tools',
        gistAr: 'حاسبات وقوالب جاهزة لبناء العرض، العائد، وخطة الإطلاق.',
        gistEn: '7 ready-to-use calculators and offer architecture tools.',
        readMinutes: 12,
      },
    ],
  },
];

export const STUDY_PLAN_7_DAYS: StudyDayItem[] = [
  {
    day: 1,
    titleAr: 'ضبط البوصلة والعقلية السيادية',
    titleEn: 'Lock In Identity & Cultural Frame',
    minutes: 15,
    goalAr: 'افصل قيمتك الشخصية عن رفض العميل وافهم مفتاح السوق المصري والخليجي.',
    goalEn: 'Separate self-worth from rejection and align with Egypt & Gulf buyer trust.',
    essenceAr: 'المفاوض القوي لا يترجى العميل ولا يخاف الصمت. يقرأ ثقافة المشتري أولاً ثم يقود الحوار بهدوء.',
    essenceEn: 'Authority comes from calm detachment and cultural fluency before presenting a single feature.',
    actionAr: 'اكتب 3 عبارات ترد بها بهدوء عند سماع جملة "السعر غالي شوية".',
    actionEn: 'Write 3 calm responses to "your price is a bit high" using zero defensiveness.',
    moduleId: 'mindset',
    moduleLabelAr: 'محراب الهوية',
    moduleLabelEn: 'Mindset Sanctuary',
  },
  {
    day: 2,
    titleAr: 'قانون الـ 3 عشرات للخط المستقيم',
    titleEn: 'Master the Three Tens',
    minutes: 20,
    goalAr: 'استوعب المسار المستقيم من الافتتاح حتى الإغلاق دون تشتت.',
    goalEn: 'Map every conversation from opening to close along one straight line.',
    essenceAr: 'كل مكالمة تُقاس بثلاثة محاور: ثقة في المنتج، ثقة فيك أنت، وثقة في الشركة والضمان.',
    essenceEn: 'Every close boils down to certainty in the product, in you, and in your company.',
    actionAr: 'شخّص آخر صفقة خسرتها: أي رقم من الثلاثة كان أقل من 10؟',
    actionEn: 'Diagnose your last lost deal: which of the 3 tens fell short?',
    moduleId: 'curriculum',
    moduleLabelAr: 'الخط المستقيم والعمالقة',
    moduleLabelEn: 'Straight Line & 3 Masters',
  },
  {
    day: 3,
    titleAr: 'بناء عرض لا يُرفض ($100M Offer)',
    titleEn: 'Build an Undeniable Offer',
    minutes: 25,
    goalAr: 'طبّق معادلة القيمة لرفع السعر مع جعل القيمة أكبر بـ 10 مرات.',
    goalEn: 'Apply the Value Equation to charge more while making the offer feel obvious.',
    essenceAr: 'أزل كل عنصر يضيع وقت العميل أو يرهقه، وأضف ضماناً ذكياً ينقل المخاطرة من كتفه إليك.',
    essenceEn: 'Strip out friction and time delay, then reverse risk with a believable guarantee.',
    actionAr: 'اكتب عرضك في سطر واحد: (النتيجة + المدة + الضمان).',
    actionEn: 'Draft your one-line Grand Slam offer: (Outcome + Timeframe + Guarantee).',
    moduleId: 'hormozi-academy',
    moduleLabelAr: 'موسوعة هورموزي (12)',
    moduleLabelEn: 'Hormozi 12-Part Academy',
  },
  {
    day: 4,
    titleAr: 'صناعة إعلانات الكاش السريع',
    titleEn: 'Launch Fast-Cash Ad Angles',
    minutes: 25,
    goalAr: 'اكتشف خطاف الـ 1.5 ثانية وبوابات الجودة الـ 8 قبل صرف جنيه واحد.',
    goalEn: 'Deploy 1.5-second hooks and all 8 QC gates before spending ad budget.',
    essenceAr: 'الإعلان الجيد يبدأ بالمشكلة الفيزيائية الحقيقية للعميل ويقدم البرهان بالصورة أو الرقم لا بالشعارات.',
    essenceEn: 'Great ads lead with tangible pain and visual proof instead of empty slogans.',
    actionAr: 'اختر قالباً واحداً من قوالب مصر/الخليج واكتب له 3 خطافات مختلفة.',
    actionEn: 'Pick one Egypt/Gulf blueprint and draft 3 distinct opening hooks.',
    moduleId: 'ads-legendary',
    moduleLabelAr: 'إعلانات أسطورية',
    moduleLabelEn: 'Ads Legendary',
  },
  {
    day: 5,
    titleAr: 'إتقان نبرة الصوت والاعتراضات',
    titleEn: 'Calibrate Voice & Tonal Shifts',
    minutes: 20,
    goalAr: 'تدرّب عملياً على النبرات القيادية وكيفية تذويب اعتراض "سأفكر".',
    goalEn: 'Drill key tonalities to dissolve hesitation without sounding pushy.',
    essenceAr: 'أكثر من 70% من إحساس العميل بالثقة يأتي من هدوء نبرتك وتوقيت صمتك لا من كثرة الكلام.',
    essenceEn: 'Your vocal cadence and comfort with silence carry more certainty than your script.',
    actionAr: 'سجّل افتتاحية عرضك في 30 ثانية داخل الاستوديو الصوتي واستمع لنبرتك.',
    actionEn: 'Record a 30-second opener in the Voice Studio and audit your pace.',
    moduleId: 'tonalities',
    moduleLabelAr: 'النبرات الـ 10 والخزنة',
    moduleLabelEn: '10 Tonalities & 5 Tens',
  },
  {
    day: 6,
    titleAr: 'تحليل الصفقات الحقيقية والأرقام',
    titleEn: 'Simulate Numbers & Real Cases',
    minutes: 20,
    goalAr: 'احسب أثر رفع التحويل 10% داخل المحاكي وراجع سبورة المشاريع.',
    goalEn: 'Model a 10% close-rate lift and inspect real venture economics.',
    essenceAr: 'نمو الأرباح يعتمد على 3 أذرع رقمية: عدد العملاء × متوسط الفاتورة × تكرار الشراء.',
    essenceEn: 'Revenue explodes via 3 levers: qualified leads × average ticket × repeat value.',
    actionAr: 'شغّل محاكي الصفقات وأدخل أرقامك الحالية لمعرفة أعلى رافعة ربح.',
    actionEn: 'Run the Deal Forecast Simulator with your numbers to find the #1 lever.',
    moduleId: 'simulator',
    moduleLabelAr: 'محاكي الصفقات',
    moduleLabelEn: 'Deal Forecast Simulator',
  },
  {
    day: 7,
    titleAr: 'الاختبار النهائي وحلبة التثبيت',
    titleEn: 'Prove Mastery & Earn Certificate',
    minutes: 20,
    goalAr: 'راجع الكروت الـ 20 ثم خض الامتحان الشامل وحلبة الإغلاق.',
    goalEn: 'Review 20 flashcards, complete the exam, and run Closer Blitz.',
    essenceAr: 'الفهم النظري يختفي بعد 48 ساعة؛ الاستدعاء النشط والاختبار هما ما يثبتان المهارة للأبد.',
    essenceEn: 'Passive reading fades in 48 hours; active recall locks the skill into reflex.',
    actionAr: 'أنهِ الامتحان الشامل ثم افتح الشهادة المعتمدة لتحميل نسخة الإنجاز.',
    actionEn: 'Finish the Mastery Exam and unlock your verifiable Diploma modal.',
    moduleId: 'exam',
    moduleLabelAr: 'الامتحان الشامل (20)',
    moduleLabelEn: 'Mastery Exam (20)',
  },
];

export const STUDY_PLAN_14_DAYS: StudyDayItem[] = [
  {
    day: 1,
    titleAr: 'الهوية العصبية للمغلق المحترف',
    titleEn: 'Neural Identity of a Closer',
    minutes: 12,
    goalAr: 'تنظيف العقل من الخوف من الرفض وبناء ثبات انفعالي عالٍ.',
    goalEn: 'Eliminate rejection fear and build calm emotional steadiness.',
    essenceAr: 'العميل يشتري طمأنينتك قبل أن يشتري خدمتك أو منتجك.',
    essenceEn: 'Buyers borrow your certainty before they buy your product.',
    actionAr: 'اقرأ قواعد محراب الهوية وحدد عائقك النفسي الأول.',
    actionEn: 'Read Mindset Sanctuary and pinpoint your #1 mental friction.',
    moduleId: 'mindset',
    moduleLabelAr: 'محراب الهوية',
    moduleLabelEn: 'Mindset Sanctuary',
  },
  {
    day: 2,
    titleAr: 'فك شفرة المشتري المصري والخليجي',
    titleEn: 'Egypt & Gulf Cultural Fluency',
    minutes: 12,
    goalAr: 'فهم الفارق الدقيق بين أسلوب البيع الغربي وسوقنا المحلي.',
    goalEn: 'Bridge Western directness with authentic MENA trust norms.',
    essenceAr: 'في السوق العربي، الكلمة والضمان الحقيقي وسرعة الرد تساوي ضعف الخصومات الوهمية.',
    essenceEn: 'In MENA markets, clear warranties and fast follow-up beat fake discounts.',
    actionAr: 'قارن 3 مواقف من جدول العالمي ضد المصري.',
    actionEn: 'Compare 3 real scenarios in the Global vs. Egyptian matrix.',
    moduleId: 'cultural',
    moduleLabelAr: 'العالمي ضد المصري',
    moduleLabelEn: 'Global vs. Egyptian',
  },
  {
    day: 3,
    titleAr: 'أساسيات الخط المستقيم والعمالقة',
    titleEn: 'Straight Line & 3 Masters Core',
    minutes: 15,
    goalAr: 'فهم نقاط التحكم الـ 3 والربط بين بلفورت وهورموزي وفوس.',
    goalEn: 'Internalize the 3 anchors uniting Belfort, Hormozi, and Voss.',
    essenceAr: 'ابقَ على الخط المستقيم: لا تسمح لاعتراض جانبي بأن يسرق منك قيادة المكالمة.',
    essenceEn: 'Stay on the line: never let tangents hijack deal momentum.',
    actionAr: 'لخص معنى الـ 3 عشرات بأسلوبك في ورقة واحدة.',
    actionEn: 'Summarize the Three Tens in your own words.',
    moduleId: 'curriculum',
    moduleLabelAr: 'الخط المستقيم والعمالقة',
    moduleLabelEn: 'Straight Line & 3 Masters',
  },
  {
    day: 4,
    titleAr: 'الزبدة من محاضرة لندن',
    titleEn: 'London Keynote Distillation',
    minutes: 18,
    goalAr: 'التعمق في كيفية تحويل الاحتمال إلى يقين عبر الحلقات المنطقية.',
    goalEn: 'Study looping mechanics that convert hesitation into certainty.',
    essenceAr: 'أول "لا" هي بداية المحادثة الحقيقية لا نهايتها.',
    essenceEn: 'The first "no" marks the start of the real negotiation.',
    actionAr: 'اختر فقرة واحدة من المحاضرة وطبقها على منتجك.',
    actionEn: 'Pick one keynote loop and rewrite it for your own offer.',
    moduleId: 'transcript',
    moduleLabelAr: 'محاضرة لندن (100%)',
    moduleLabelEn: 'London Keynote (100%)',
  },
  {
    day: 5,
    titleAr: 'تشريح صفقة LMK الحية',
    titleEn: 'Dissect the LMK Live Pitch',
    minutes: 15,
    goalAr: 'شاهد كيف ينتقل المحترف من كشف الألم إلى طلب التوقيع بسلاسة.',
    goalEn: 'Trace smooth transitions from pain discovery to closing ask.',
    essenceAr: 'الأسئلة الذكية تُغنيك عن الإلحاح لأنها تجعل العميل يقنع نفسه بنفسه.',
    essenceEn: 'Sharp diagnostic questions make buyers sell themselves.',
    actionAr: 'استخرج 3 أسئلة كشف ألم من الصفقة واكتب نظيرها لمجالك.',
    actionEn: 'Extract 3 discovery questions and adapt them to your niche.',
    moduleId: 'live-pitch',
    moduleLabelAr: 'تحليل صفقة LMK',
    moduleLabelEn: 'LMK Live Pitch',
  },
  {
    day: 6,
    titleAr: 'لغة الجسد الصوتية والنبرات الـ 10',
    titleEn: 'Master the 10 Tonalities',
    minutes: 14,
    goalAr: 'ميّز بين نبرة الندرة، نبرة الرجل المعقول، ونبرة الصدق المطلق.',
    goalEn: 'Control scarcity, reasonable-man, and absolute-certainty tones.',
    essenceAr: 'نبرتك تفتح باب الثقة قبل أن يفهم العقل منطق الكلمات.',
    essenceEn: 'Tonality wins subconscious trust before logic even arrives.',
    actionAr: 'تدرّب بصوت مسموع على 3 نبرات مع إغلاق العينين.',
    actionEn: 'Practice 3 vocal shifts out loud for 5 minutes.',
    moduleId: 'tonalities',
    moduleLabelAr: 'النبرات الـ 10 والخزنة',
    moduleLabelEn: '10 Tonalities & 5 Tens',
  },
  {
    day: 7,
    titleAr: 'استراحة التثبيت: الاستوديو الصوتي',
    titleEn: 'Checkpoint: Voice Studio Drill',
    minutes: 12,
    goalAr: 'اختبر وضوح صوتك وسرعتك وإزالة الكلمات المشتتة.',
    goalEn: 'Audit vocal clarity, speed, and filler words.',
    essenceAr: 'الاستماع لصوتك الحقيقي يختصر عليك شهوراً من المحاولة العشوائية.',
    essenceEn: 'Hearing your own pitch saves months of blind trial and error.',
    actionAr: 'سجّل عرضك في الاستوديو وأعد تسجيله نسخة أهدأ وأقصر.',
    actionEn: 'Record twice: make version two calmer and 20% shorter.',
    moduleId: 'live-voice-studio',
    moduleLabelAr: 'التدريب الصوتي',
    moduleLabelEn: 'Live Voice Studio',
  },
  {
    day: 8,
    titleAr: 'هندسة عرض الـ 100 مليون دولار',
    titleEn: '$100M Grand Slam Architecture',
    minutes: 18,
    goalAr: 'صياغة الوعد + تكديس القيمة + إزالة المخاطرة بالكامل.',
    goalEn: 'Craft promise, value stack, and full risk reversal.',
    essenceAr: 'عندما يشتري العميل العرض لا السعر، تختفي منافسة السوق الرخيصة فوراً.',
    essenceEn: 'Unique value stacks make direct price comparisons irrelevant.',
    actionAr: 'استخدم أداة واحدة من قسم موسوعة هورموزي لتقوية عرضك.',
    actionEn: 'Strengthen your current offer using the Value Equation matrix.',
    moduleId: 'hormozi-academy',
    moduleLabelAr: 'موسوعة هورموزي (12)',
    moduleLabelEn: 'Hormozi 12-Part Academy',
  },
  {
    day: 9,
    titleAr: 'الزتونة من كتب هورموزي الـ 6',
    titleEn: 'Core Takeaways: 6 Hormozi Books',
    minutes: 16,
    goalAr: 'ربط العروض (Offers) بجذب العملاء (Leads) ثم نماذج النقدية.',
    goalEn: 'Connect Offers, Leads, and Cashflow into one loop.',
    essenceAr: 'أفضل عرض في العالم يموت دون تدفق مستمر من العملاء المحتملين.',
    essenceEn: 'Even a killer offer starves without predictable lead flow.',
    actionAr: 'اختر قناة جذب واحدة وركز عليها الـ 30 يوماً القادمة.',
    actionEn: 'Commit to one core lead channel for the next 30 days.',
    moduleId: 'hormozi-books',
    moduleLabelAr: 'مكتبة الكتب (6)',
    moduleLabelEn: 'Hormozi Books (6)',
  },
  {
    day: 10,
    titleAr: 'خطط التوسع والأدوات التنفيذية',
    titleEn: 'Scaling Playbooks & 7 Pro Tools',
    minutes: 15,
    goalAr: 'ترجمة الاستراتيجية إلى أرقام حقيقية وقوالب جاهزة.',
    goalEn: 'Translate strategy into concrete unit economics and templates.',
    essenceAr: 'القرارات المبنية على الأرقام تمنع حرق الميزانية في القنوات الخاسرة.',
    essenceEn: 'Simple unit-economics math prevents burning budget blindly.',
    actionAr: 'افتح أداة حساب العائد والتكلفة (LTV/CAC) واملأ بياناتك.',
    actionEn: 'Run the LTV/CAC tool inside Hormozi 7 Pro Tools.',
    moduleId: 'hormozi-pro-tools',
    moduleLabelAr: 'أدوات هورموزي الـ 7',
    moduleLabelEn: 'Hormozi 7 Pro Tools',
  },
  {
    day: 11,
    titleAr: 'ماكينة الإعلانات الأسطورية',
    titleEn: 'Ads Legendary Operating System',
    minutes: 20,
    goalAr: 'فهم المراحل الـ 12 وبوابات الجودة الـ 8 لصناعة إعلان رابح.',
    goalEn: 'Apply the 12-stage pipeline and 8 mandatory QC gates.',
    essenceAr: 'الإعلان الناجح هندسة نفسية وبصرية قابلة للتكرار لا ضربة حظ.',
    essenceEn: 'Winning ads are repeatable creative engineering, never luck.',
    actionAr: 'اختبر إعلانك الحالي أو القادم على بوابات الجودة الثمانية.',
    actionEn: 'Audit one live or draft ad against all 8 QC gates.',
    moduleId: 'ads-legendary',
    moduleLabelAr: 'إعلانات أسطورية',
    moduleLabelEn: 'Ads Legendary',
  },
  {
    day: 12,
    titleAr: 'التسويق العالمي وتوسيع القمع',
    titleEn: 'Global Funnel & Retention',
    minutes: 15,
    goalAr: 'ضبط مسار التحويل من أول مشاهدة حتى شراء العميل مرة ثانية.',
    goalEn: 'Optimize conversion from first click through repeat purchase.',
    essenceAr: 'الربح الصافي الحقيقي يأتي في البيع الثاني والثالث وتقليل تكلفة الاستحواذ.',
    essenceEn: 'Net margin compounds on repeat buyers and lower CAC.',
    actionAr: 'ارسم 3 خطوات متابعة بعد أول شراء لزيادة ولاء العميل.',
    actionEn: 'Outline 3 post-purchase touchpoints to lift repeat sales.',
    moduleId: 'global-playbook',
    moduleLabelAr: 'المبيعات والتسويق العالمية',
    moduleLabelEn: 'Global Playbook',
  },
  {
    day: 13,
    titleAr: 'سبورة معاذ والتطبيق الميداني',
    titleEn: 'Real Ventures & Blitz Practice',
    minutes: 15,
    goalAr: 'شاهد تطبيق المفاهيم في 4 مشاريع حقيقية ثم العب حلبة الإغلاق.',
    goalEn: 'Study 4 live venture breakdowns, then drill Closer Blitz.',
    essenceAr: 'السرعة في اتخاذ القرار الصحيح تحت الضغط تصنع الفارق بين الهاوي والخبير.',
    essenceEn: 'Fast, accurate decisions under pressure separate pros from amateurs.',
    actionAr: 'أكمل جولة واحدة كاملة في لعبة حلبة الإغلاق.',
    actionEn: 'Complete one full speed round in Closer Blitz Arena.',
    moduleId: 'closer-game',
    moduleLabelAr: 'حلبة الإغلاق',
    moduleLabelEn: 'Closer Blitz Arena',
  },
  {
    day: 14,
    titleAr: 'يوم التخرج: الكروت والامتحان والشهادة',
    titleEn: 'Graduation: Exam & Diploma',
    minutes: 18,
    goalAr: 'راجع الكروت الـ 20 واجتز الامتحان الشامل للحصول على اعتمادك.',
    goalEn: 'Lock in recall via flashcards and pass the final exam.',
    essenceAr: 'اليوم تنتقل من "طالب مبيعات" إلى مهندس عروض ومغلق صفقات محترف.',
    essenceEn: 'Today you step into repeatable offer and closing mastery.',
    actionAr: 'خض الامتحان الشامل (20 سؤالاً) واحفظ نسختك من الشهادة.',
    actionEn: 'Complete the 20-question exam and open your Diploma.',
    moduleId: 'exam',
    moduleLabelAr: 'الامتحان الشامل (20)',
    moduleLabelEn: 'Mastery Exam (20)',
  },
];

export const AMATEUR_VS_SOVEREIGN_MATRIX: ContrastMatrixRow[] = [
  {
    id: 'pricing',
    topicAr: 'عند طلب خصم',
    topicEn: 'Price Objection',
    amateurAr: 'ينكسر فوراً ويعطي خصم 15% من هامش ربحه.',
    amateurEn: 'Immediately slashes 15% off margin out of fear.',
    sovereignAr: 'يثبّت السعر ويضيف قيمة مجانية أو يزيل مخاطرة بالضمان.',
    sovereignEn: 'Holds price firm and elevates value or adds a guarantee.',
    targetModuleId: 'hormozi-academy',
  },
  {
    id: 'ads',
    topicAr: 'أول ثانيتين في الإعلان',
    topicEn: 'First 1.5s of an Ad',
    amateurAr: 'يبدأ باللوجو وكلمة "أفضل جودة وأقل سعر في مصر".',
    amateurEn: 'Opens with logo spin and generic "best quality & price".',
    sovereignAr: 'خطاف بصري/رقمي حاد يمس ألماً حقيقياً مع برهان فوري.',
    sovereignEn: 'Sharp problem hook backed by instant visual proof.',
    targetModuleId: 'ads-legendary',
  },
  {
    id: 'cod',
    topicAr: 'طلبات الدفع عند الاستلام (COD)',
    topicEn: 'COD Order Follow-Up',
    amateurAr: 'يتأخر 24 ساعة في التأكيد فيلغي نصف العملاء الطلب.',
    amateurEn: 'Calls next day; half of buyers forget or cancel.',
    sovereignAr: 'تأكيد خلال 4 دقائق + حق معاينة شفاف + ميزة للمدفوع مقدماً.',
    sovereignEn: 'Confirms within 4 min + clear inspection + prepaid perk.',
    targetModuleId: 'cultural',
  },
  {
    id: 'stall',
    topicAr: 'رد "هبعتلك وأرد عليك"',
    topicEn: '"I’ll Think About It"',
    amateurAr: 'يقول "تمام تحت أمرك" وينتظر إلى الأبد.',
    amateurEn: 'Says "sure, let me know" and chases ghosts for weeks.',
    sovereignAr: 'يسأل بهدوء: هل الاعتراض في النتيجة، التوقيت، أم السعر؟',
    sovereignEn: 'Isolates calmly: is the gap outcome, timing, or budget?',
    targetModuleId: 'curriculum',
  },
  {
    id: 'voice',
    topicAr: 'إدارة نبرة المكالمة',
    topicEn: 'Call Vocal Control',
    amateurAr: 'يتحدث بسرعة وبحماس متوتر يكشف حاجته الماسة للبيع.',
    amateurEn: 'Rushes excitedly, signaling desperation to close.',
    sovereignAr: 'يتكلم ببطء مدروس، يسأل أكثر مما يشرح، ويحترم الصمت.',
    sovereignEn: 'Speaks with steady cadence, diagnoses deeply, owns silence.',
    targetModuleId: 'tonalities',
  },
  {
    id: 'growth',
    topicAr: 'قياس الأداء والتطوير',
    topicEn: 'Tracking Growth',
    amateurAr: 'يعمل بالعشوائية ويقيس نجاحه بعدد الإعجابات فقط.',
    amateurEn: 'Guesses blindly and chases vanity likes over cash.',
    sovereignAr: 'يراقب 3 أرقام فقط: تكلفة العميل، معدل الإغلاق، وصافي الربح.',
    sovereignEn: 'Tracks 3 metrics: CAC, close rate, and net cash margin.',
    targetModuleId: 'simulator',
  },
];
