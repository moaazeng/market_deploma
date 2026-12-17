import { PipelineStage, AdQCGate } from './adsLegendaryTypes';

export const PIPELINE_12_STAGES: PipelineStage[] = [
  {
    stage: 0,
    nameEn: 'Brief & Reality Check',
    nameAr: 'الموجز وتحديد الحقيقة التجارية',
    primarySkills: ['marketing-plan', 'business-engine'],
    timeBox: '1–2 Hours',
    objectiveEn: 'Extract the single undeniable customer transformation, price point, unit economics, and target audience.',
    objectiveAr: 'استخراج التحول الفعلي غير القابل للإنكار للعميل، السعر الصافي، اقتصاديات الوحدة، والجمهور المستهدف دون ادعاءات خيالية.',
    keyArtifact: 'brief.md',
    exitGateCriteriaEn: [
      'Value equation inputs quantified: Dream Outcome, Perceived Likelihood, Time Delay, Effort/Sacrifice.',
      'Unit economics visible: Cost of Goods, target CPA, customer Lifetime Value (LTV).',
      'No invented numbers; every unverified metric explicitly marked as [ASSUMPTION].'
    ],
    exitGateCriteriaAr: [
      'تحديد عناصر معادلة القيمة الأربعة بالأرقام: النتيجة الخيالية، اليقين، زمن الانتظار، والمجهود المبذول.',
      'وضوح اقتصاديات الوحدة: تكلفة البضاعة، أقصى تكلفة استحواذ مسموحة (Target CPA)، وقيمة العميل الدائمة (LTV).',
      'منع اختراع أي رقم: كل رقم غير مثبت من شيت الحسابات يوضع عليه وسم [افتراض قيد القياس].'
    ],
    egyptianGulfRuleAr: 'في السوق المصري والخليجي: حدد فوراً هل السداد كاش عند الاستلام (COD) أم تحويل فوري (InstaPay/تابي/تمارا) لأن ذلك يغير مسار الحملة بالكامل.'
  },
  {
    stage: 1,
    nameEn: 'Research & Ground Intelligence',
    nameAr: 'البحث والاستخبارات الميدانية للمشترين',
    primarySkills: ['social-listening', 'lead-research', 'search-demand'],
    timeBox: '0.5–2 Days',
    objectiveEn: 'Mine actual verbatim customer complaints, forum rants, and unfiltered search intent.',
    objectiveAr: 'استخراج الكلمات والشكاوى الحرفية التي ينطق بها العميل في التعليقات وجروبات فيسبوك وتيك توك دون تنميق لغوي.',
    keyArtifact: 'customer-language-bank.json',
    exitGateCriteriaEn: [
      'At least 30 verbatim customer voice snippets documented.',
      'Top 3 recurring friction points and top 3 emotional triggers categorized.',
      'Search demand volume and trend direction verified via platform search data.'
    ],
    exitGateCriteriaAr: [
      'توثيق ما لا يقل عن 30 جملة وشكوى حرفية ينطق بها العملاء (Verbatim Voice).',
      'فرز أكبر 3 مخاوف متكررة (Friction) وأكبر 3 محفزات رغبة حقيقية.',
      'التأكد من حجم البحث الفعلي على جوجل وميتا وتيك توك عبر أرقام الطلب الموثقة.'
    ],
    egyptianGulfRuleAr: 'استمع لطريقة كلام الناس في الجروبات المصرية والخليجية: الفصال، الخوف من النصب، التردد في الشحن، ومقارنة السعر بالسلع الأساسية.'
  },
  {
    stage: 2,
    nameEn: 'Competitor Teardown',
    nameAr: 'تشريح وتحليل إعلانات المنافسين',
    primarySkills: ['competitor-ad-analysis', 'claude-ads'],
    timeBox: '0.5–1 Day',
    objectiveEn: 'Deconstruct the top 5 spending competitors via Meta Ad Library and TikTok Creative Center.',
    objectiveAr: 'تفكيك أفضل 5 منافسين مستمرين في الإنفاق الإعلاني لأكثر من 60 يوماً لمعرفة زوايا الجذب ونقاط الضعف.',
    keyArtifact: 'competitor-matrix.md',
    exitGateCriteriaEn: [
      'Identify long-running ads (≥60 days active) as proven economic winners.',
      'Map their hook angles, offer architecture, and user comments (identifying unsatisfied needs).',
      'Declare the contrarian angle: what the category neglects that our ad will own.'
    ],
    exitGateCriteriaAr: [
      'عزل الإعلانات التي تعمل لأكثر من 60 يوماً لأن استمرار الإنفاق عليها يثبت ربحيتها الاقتصادية.',
      'تفكيك خطافاتهم، هيكل عروضهم، وقراءة تعليقات الغضب والإحباط تحت إعلاناتهم لاستغلالها.',
      'تحديد الزاوية المعاكسة (Contrarian Angle): المساحة التي يتجاهلها المنافسون وسنحتلها وحدنا.'
    ],
    egyptianGulfRuleAr: 'المنافسون في مصر يركزون غالباً على السعر الرخيص؛ زاويتك الرابحة هي إثبات الجودة والأصل والضمان والاستبدال الفوري المجاني.'
  },
  {
    stage: 3,
    nameEn: 'Psychology & Offer Architecture',
    nameAr: 'سيكولوجيا الرغبة وهندسة العرض الخارق',
    primarySkills: ['customer-psychology-desire', 'offer-architecture', 'sales-closing-legends'],
    timeBox: '0.5–1 Day',
    objectiveEn: 'Stack value, reverse risk completely, and draft an offer so good prospects feel stupid saying no.',
    objectiveAr: 'هندسة عرض متكامل لا يمكن رفضه: تكديس المكافآت، تصفير المخاطرة على العميل، وربط القرار بمكسب فوري واضح.',
    keyArtifact: 'grand-slam-offer.md',
    exitGateCriteriaEn: [
      'Grand Slam Offer Stack written: Core vehicle + 5 multiplier bonuses solving sequential problems.',
      'Reversal of risk: Unconditional or conditioned bold guarantee clearly articulated.',
      'Clear pricing and transactional friction removed (e.g. Free COD delivery / 0% installment options).'
    ],
    exitGateCriteriaAr: [
      'كتابة هيكل العرض الخارق: المنتج الأساسي + 5 بونصات تعالج مشاكل الاستخدام وتلغي المجهود والوقت.',
      'تصفير المخاطرة بضمان حاسم (استرداد نقدي كامل أو معاينة مجانية قبل الاستلام والدفع).',
      'تحديد السعر بوضوح وتسهيل وسيلة الدفع (معاينة قبل الدفع كاش أو أقساط 0% فائدة).'
    ],
    egyptianGulfRuleAr: 'في مصر والخليج كلمة "الضمان" والـ "معاينة قبل الاستلام" ترفع معدل تأكيد الأوردرات بنسبة تتجاوز 40% فوراً.'
  },
  {
    stage: 4,
    nameEn: 'Angles & Hooks Engineering',
    nameAr: 'هندسة الزوايا وصناعة الخطافات القاتلة',
    primarySkills: ['hook-and-copywriting', 'signal-vs-noise-attention'],
    timeBox: '2–4 Hours',
    objectiveEn: 'Draft 10 distinct psychological hooks designed to stop thumb scrolling within the first 1.5 seconds.',
    objectiveAr: 'صياغة 10 خطافات بصرية ونصية مختلفة لإيقاف إبهام المستخدم في أول ثانية ونصف قبل أن يفرك الشاشة.',
    keyArtifact: 'hook-matrix-10.json',
    exitGateCriteriaEn: [
      '10 hooks mapped across 5 core emotional categories (Fear of loss, Contrarian truth, Relatable pain, Secret reveal, Social curiosity).',
      'Line 1 reads in under 1 second; ≤7 words total on screen.',
      'No generic corporate slogans or sleepy intros; pattern-interrupt present in frame 0.'
    ],
    exitGateCriteriaAr: [
      '10 خطافات مقسمة على 5 فئات نفسية (الخوف من الخسارة، الصدمة العكسية، الألم الملموس، كشف المستور، الفضول الاجتماعي).',
      'السطر الأول يُقرأ في أقل من ثانية واحدة، ولا يتجاوز 7 كلمات واضحة التباين.',
      'منع المقدمات البطيئة واللوجوهات المتحركة؛ لابد من كسر النمط (Pattern Interrupt) في الكادر رقم 0.'
    ],
    egyptianGulfRuleAr: 'الخطاف المصري الناجح يبدأ بجملة صادمة تلمس الجيب أو اليوميات: "لو لسه بتدفع كذا يبقى بتضيع فلوسك في الهوا"، "أكبر مقلب شربناه في مصر هو..."'
  },
  {
    stage: 5,
    nameEn: 'Prompt Engineering & Creative Briefing',
    nameAr: 'هندسة الأوامر والموجز الإبداعي للمصممين',
    primarySkills: ['ad-prompt-engineering', 'film-style-library-99'],
    timeBox: '1–3 Hours',
    objectiveEn: 'Translate angles and hooks into exact production prompts (Midjourney/Runway/ElevenLabs) or human crew shooting boards.',
    objectiveAr: 'تحويل الأفكار إلى سكريبتات تصوير دقيقة للممثلين أو برومبتات ذكاء اصطناعي دقيقة زوايا الكاميرا والإضاءة والإلقاء الصوتي.',
    keyArtifact: 'production-prompts-and-storyboards.json',
    exitGateCriteriaEn: [
      'Precise visual composition specified: Aspect ratio (9:16/4:5), camera motion, lighting palette.',
      'Exact voiceover timing and acoustic cadence timed to 15s, 30s, or 45s maximum.',
      'One designated film style locked from established frameworks (documentary, UGC, direct testimonial, cinema commercial).'
    ],
    exitGateCriteriaAr: [
      'تحديد أبعاد الكادر (9:16 للريلز، 4:5 للبوستات) وحركة الكاميرا وتوزيع الإضاءة.',
      'توقيت السكريبت الصوتي بالثانية بدقة (15 أو 30 أو 45 ثانية بحد أقصى) مع ضبط الوقفات التكتيكية.',
      'تثبيت نمط إخراجي واحد محدد (UGC مصور بالموبايل، إعلان وثائقي، استعراض حقيقي للمنتج).'
    ],
    egyptianGulfRuleAr: 'إعلانات الـ UGC المصورة بكاميرا موبايل عادية ولهجة طبيعية في الشارع أو المكتب تحقق في مصر مبيعات أعلى بكثير من الإعلانات التلفزيونية باهظة التكلفة.'
  },
  {
    stage: 6,
    nameEn: 'Brain-First Production & Dialect Tuning',
    nameAr: 'الإنتاج العصبي وضبط النطق واللهجة',
    primarySkills: ['ad-directing-production', 'visual-neuroscience-framing', 'arabic-ai-voice-pronunciation'],
    timeBox: '1–2 Days',
    objectiveEn: 'Produce the raw ad assets with centred framing, zero visual clutter, and natural human Arabic cadence.',
    objectiveAr: 'إنتاج الفيديو أو التصميم مع تمركز العنصر الأساسي في منتصف الكادر، وضبط سلامة النطق ومخارج الحروف المصرية/الخليجية.',
    keyArtifact: 'master-ad-cut.mp4',
    exitGateCriteriaEn: [
      'Focal subject locked in the optical center; eye-tracking moves ≤10% between cuts.',
      'Arabic voiceover passes Gate 50 announcer test: crisp colloquial flow without robotic pacing or mispronounced local terms.',
      'Captions burned in with correct contrast, placed safely above bottom UI rails.'
    ],
    exitGateCriteriaAr: [
      'العنصر البصري الرئيسي في منتصف الشاشة بالضبط (Centred Framing) لتقليل تشتت عيني المشاهد.',
      'الصوت يعبر اختبار بوابة 50: تدفق صوتي مصري أو خليجي أصيل خالٍ من الرتابة أو الأخطاء اللغوية القاتلة.',
      'الكتابة على الفيديو (Captions) متباينة وكبيرة وموجودة في المنطقة الآمنة فوق واجهة تيك توك وإنستغرام.'
    ],
    egyptianGulfRuleAr: 'في الإعلانات المصرية تجنب الفصحى المصطنعة واللكنات الهجينة؛ المشاهد يشتري فقط عندما يشعر أن المتحدث شخص من نفس الحي والطبقة الاجتماعية.'
  },
  {
    stage: 7,
    nameEn: 'The 8/8 Pre-Spend QC Gates',
    nameAr: 'بوابات الجودة الـ 8 الإلزامية قبل الصرف',
    primarySkills: ['ad-qc-gates'],
    timeBox: '1–2 Hours',
    objectiveEn: 'Conduct a ruthless peer audit on a physical phone with sound muted; 8/8 PASS is the only launch condition.',
    objectiveAr: 'فحص الإعلان على شاشة موبايل حقيقية بصوت مكتوم؛ الفشل في بوابة واحدة يعني منع صرف أي دولار حتى إصلاحها.',
    keyArtifact: 'qc-audit-verdict-8-of-8.md',
    exitGateCriteriaEn: [
      'All 8 QC gates verified and signed off: Scroll-stop, One idea, Proof honesty, Offer clarity, Visual integrity, Announcer/dialect voice, Pre-written thresholds, Safe zones.',
      'Zero fake numbers or invented claims.',
      'Unanimous PASS verdict recorded before launching the campaign.'
    ],
    exitGateCriteriaAr: [
      'اجتياز جميع البوابات الثمانية وتوقيعها: إيقاف السكرول، فكرة واحدة، صدق الإثبات، وضوح العرض، النزاهة البصرية، طبيعية اللهجة، حدود الإيقاف والتوسيع، والمناطق الآمنة.',
      'خلو الإعلان تماماً من الشهادات المفبركة أو الأرقام الوهمية.',
      'توثيق قرار الإطلاق الرسمي بنتيجة 8/8 دون أي استثناء.'
    ],
    egyptianGulfRuleAr: 'إذا لم يستطع شخص غريب فهم العرض في 5 ثوانٍ بصوت مكتوم أثناء ركوبه الميكروباص أو المترو، فالإعلان سيفشل في حصد مبيعات.'
  },
  {
    stage: 8,
    nameEn: 'Media Buying & Platform Flighting',
    nameAr: 'شراء المساحات وإطلاق الحملة على المنصات',
    primarySkills: ['paid-media-ops', 'claude-ads'],
    timeBox: '2–4 Hours',
    objectiveEn: 'Deploy campaigns with broad targeting, clean naming taxonomies, and proper CBO/ABO allocation on Meta, TikTok, and Google.',
    objectiveAr: 'إطلاق الإعلانات على المنصات المستهدفة بهيكلة حملات سليمة (Broad Targeting) وربط البكسل وأحداث التحويل الحقيقية (CAPI).',
    keyArtifact: 'media-plan-and-pixel-setup.json',
    exitGateCriteriaEn: [
      'Conversion API (CAPI) and offline purchase events firing with ≥8.5 event quality score.',
      'Budget split: 70% proven winning creative, 20% angle testing, 10% high-risk experimental.',
      'Campaign, ad set, and ad names follow strict standardized taxonomies.'
    ],
    exitGateCriteriaAr: [
      'الربط البرمجي الكامل للبكسل (Conversions API) مع جودة تطابق لا تقل عن 8.5/10 لتفادي عمى البيانات.',
      'توزيع الميزانية: 70% للإعلانات الرابحة، 20% لاختبار زوايا جديدة، 10% لتجارب إبداعية جريئة.',
      'تسمية الحملات بنظام كودي موحد يوضح التاريخ والزاوية والجمهور والهدف بدقة.'
    ],
    egyptianGulfRuleAr: 'في مصر لا تعقد الاستهداف وتخنق الخوارزمية؛ استخدم الاستهداف الواسع (Broad Targeting) ودع الإعلان نفسه وفلترة السعر يجلبان المشتري الجاد.'
  },
  {
    stage: 9,
    nameEn: 'Conversion Tracking & Cash Collection',
    nameAr: 'تتبع التحويلات وتحصيل الكاش الميداني',
    primarySkills: ['paid-media-ops', 'lead-research'],
    timeBox: 'Ongoing',
    objectiveEn: 'Track actual collected cash, return rates, COD confirmation percentages, and cost per acquired paid client.',
    objectiveAr: 'تتبع الكاش المحصل في الحساب البنكي وليس فقط أرقام لوحة إعلانات فيسبوك (تأكيد الأوردرات ونسبة التسليم ونسبة الارتجاع).',
    keyArtifact: 'daily-cash-and-delivery-sheet.csv',
    exitGateCriteriaEn: [
      'Cash collection rate tracked alongside ad spend (avoiding fake "high ROAS" vanity metrics).',
      'For COD markets: order confirmation rate ≥80%, final delivery rate ≥75%.',
      'Cost per Confirmed Order and Cost per Collected Dollar logged daily.'
    ],
    exitGateCriteriaAr: [
      'تتبع الكاش الفعلي المحصل في الخزينة بجانب الصرف الإعلاني لتجنب وهم أرقام الـ ROAS الكاذبة.',
      'في نظام الدفع عند الاستلام: نسبة تأكيد الأوردرات لا تقل عن 80% ونسبة التسليم الفعلي لا تقل عن 75%.',
      'تسجيل تكلفة الأوردر المؤكد وتكلفة الجنيه المحصل يومياً في شيت مالي موحد.'
    ],
    egyptianGulfRuleAr: 'الـ ROAS على لوحة فيسبوك في مصر خادع جداً؛ العبرة بالكاش الذي استلمه مندوب الشحن بعد خصم الشحن والارتجاعات وتأكيد الواتساب.'
  },
  {
    stage: 10,
    nameEn: 'Scale Winners & Kill Losers Discipline',
    nameAr: 'مضاعفة الإعلانات الرابحة وإعدام الخاسرة',
    primarySkills: ['paid-media-ops', 'business-engine'],
    timeBox: 'Daily / Weekly',
    objectiveEn: 'Execute predetermined kill and scale rules without emotional attachment.',
    objectiveAr: 'تطبيق قرارات إيقاف الإعلانات الفاشلة أو مضاعفة ميزانية الإعلانات الناجحة وفق قواعد رياضية صارمة دون عواطف.',
    keyArtifact: 'kill-and-scale-log.md',
    exitGateCriteriaEn: [
      'Kill threshold: Ad set shut down immediately if spend reaches 1.5× target CPA with zero sales.',
      'Scale rule: 20% budget increase every 48 hours only if MER (Marketing Efficiency Ratio) stays above target.',
      'Creative refresh triggered when frequency reaches >2.8 and CPA climbs by >25%.'
    ],
    exitGateCriteriaAr: [
      'قاعدة الإيقاف: إيقاف الإعلان فوراً إذا صرف 1.5 ضعف تكلفة الاستحواذ المستهدفة دون تحقيق مبيعات كاش.',
      'قاعدة التوسيع: زيادة الميزانية بنسبة 20% كل 48 ساعة فقط طالما أن نسبة كفاءة التسويق (MER) أعلى من الهدف.',
      'تجهيز إعلانات بديلة بمجرد وصول التردد (Frequency) لأكثر من 2.8 وارتفاع تكلفة الأوردر بنسبة 25%.'
    ],
    egyptianGulfRuleAr: 'لا تضخ ميزانيات ضخمة فجأة في مصر فتسبب اختناقاً في خدمة العملاء والشحن، فترتفع المرتجعات ويضيع المكسب. التوسع لابد أن يكون مدروساً مع طاقة التشغيل.'
  },
  {
    stage: 11,
    nameEn: 'Post-Campaign PDCA & Evergreen Vaulting',
    nameAr: 'المراجعة الاستراتيجية (PDCA) وتخزين الأصول',
    primarySkills: ['ad-qc-gates', 'marketing-plan'],
    timeBox: 'Monthly',
    objectiveEn: 'Audit what worked, dissect user comments, update the hook bank, and archive the campaign learnings for perpetual advantage.',
    objectiveAr: 'تدقيق نتائج الحملة دورياً، توثيق الدروس المستفادة، وتخزين الزوايا الرابحة في خزينة الشركة لتكرار النجاح.',
    keyArtifact: 'campaign-retrospective-and-swipe-vault.md',
    exitGateCriteriaEn: [
      'Full post-mortem report documented comparing targets vs. actual collected revenue.',
      'Winning hooks, scripts, and visual concepts saved to the internal swipe file.',
      'Next sprint iteration plan committed with specific hypotheses to test.'
    ],
    exitGateCriteriaAr: [
      'كتابة تقرير شامل يقارن الأهداف بالأرقام الحقيقية للكاش الصافي بعد خصم كل التكاليف.',
      'حفظ الخطافات والسكريبتات والتصميمات الفائزة في خزينة الشركة (Swipe File) لإعادة تدويرها مستقبلاً.',
      'تحديد قائمة الفرضيات الجديدة المطلوب اختبارها في الدورة الإعلانية القادمة وفق منهجية PDCA.'
    ],
    egyptianGulfRuleAr: 'الإعلان الرابح في مصر يمكن أن يعمل لسنة كاملة بتعديل الخطاف الأول فقط؛ حافظ على جسم الإعلان والعرض، وجدد أول 3 ثوانٍ فقط!'
  }
];

export const AD_QC_8_GATES: AdQCGate[] = [
  {
    gateNum: 1,
    nameEn: 'Scroll-Stop / 1.5s Thumb Freeze',
    nameAr: 'إيقاف السكرول وتجميد إبهام المشاهد في 1.5 ثانية',
    summaryEn: 'Frame 0 must deliver unmistakable tension, contrast, or emotional curiosity readable on a muted mobile screen.',
    summaryAr: 'الكادر الأول والسطر الأول يُفهمان في أقل من ثانية واحدة بصوت مكتوم وعلى شاشة مصغرة دون الحاجة لأي سياق.',
    passConditionEn: 'A stranger understands who the ad is for and experiences pattern-interrupt within 1.5 seconds muted.',
    passConditionAr: 'شخص غريب تماماً يمرر الشاشة يتوقف فوراً ويفهم لمن هذا الإعلان في 1.5 ثانية بصوت مكتوم.',
    failConditionEn: 'Requires audio, zoom, slow logo animations, or >3 seconds of explanation before anything interesting happens.',
    failConditionAr: 'الإعلان يحتاج صوت لسماعه، أو يبدأ بلوجو متحرك بطيء، أو يستغرق أكثر من 3 ثوانٍ قبل حدوث أي شيء مثير.',
    checklistItemsEn: [
      'Frame 0 / line 1 readable in <1s at 168px mobile thumbnail size.',
      'Hook text ≤7 words total with bold contrast against background.',
      'Face, tension, or high-contrast action present immediately in frame 0.',
      'Zero corporate logo intros or sleepy musical transitions.'
    ],
    checklistItemsAr: [
      'الكادر الأول والسطر الأول مقروءان في أقل من ثانية واحدة بحجم شاشة الموبايل الصغيرة.',
      'نص الخطاف لا يتجاوز 7 كلمات بتباين لوني قوي مع الخلفية.',
      'وجود وجه بشري أو توتر حقيقي أو حركة غير متوقعة في اللحظة الأولى.',
      'منع أي مقدمة شعارات أو موسيقى بطيئة تضيع الثواني الذهبية الأولى.'
    ],
    egyptGulfPitfallAr: 'الخطأ القاتل في مصر هو البدء بـ "أهلاً بيكم يا جماعة في شركة كذا"؛ المشاهد سيمرر الشاشة فوراً. ابدأ بالمشكلة أو المفاجأة مباشرة.'
  },
  {
    gateNum: 2,
    nameEn: 'One Single Uncompeting Idea',
    nameAr: 'فكرة واحدة مركزة لا تنافسها فكرة أخرى',
    summaryEn: 'One specific audience, one painful problem, one unique mechanism, and one clear outcome.',
    summaryAr: 'جمهور واحد محدد، مشكلة واحدة حقيقية، آلية حل واحدة، ووعد واحد فقط دون تشتيت المشاهد بعدة خدمات.',
    passConditionEn: 'A stranger can repeat the core promise in 5 words after watching the ad once.',
    passConditionAr: 'أي شخص يشاهد الإعلان مرة واحدة يستطيع تلخيص الوعد في 5 كلمات واضحة.',
    failConditionEn: 'The ad attempts to sell three different features, list multiple unrelated services, or mixes conflicting CTAs.',
    failConditionAr: 'الإعلان يحاول استعراض 4 منتجات مختلفة أو يقدم عروضاً متضاربة في فيديو واحد.',
    checklistItemsEn: [
      'A stranger can repeat the promise in 5 words after one viewing.',
      'One audience, one problem, one mechanism — no second idea competing.',
      'Headline, visual, voiceover, and CTA all point at the exact same outcome.',
      'No secondary "also we do this" clutter in the middle or end.'
    ],
    checklistItemsAr: [
      'إمكانية تكرار الوعد الأساسي في 5 كلمات من المشاهدة الأولى.',
      'جمهور واحد، مشكلة واحدة، آلية عمل واحدة — لا توجد أفكار فرعية تنافس الرسالة.',
      'العنوان والصورة والصوت والزر النهائي يخدمون نفس الهدف بالتحديد.',
      'منع إضافة "وكمان بنعمل كذا وكذا" لأنها تقتل التركيز وتضيع الصفقة.'
    ],
    egyptGulfPitfallAr: 'أكبر عيب في إعلانات الشركات العربية هو حشر كل خدمات الشركة في إعلان مدته 30 ثانية؛ ركّز على بطل واحد يفتح لك الباب مع العميل.'
  },
  {
    gateNum: 3,
    nameEn: 'Absolute Proof Honesty / Zero Fake Claims',
    nameAr: 'صدق الإثبات وخلو الإعلان من الأرقام المزيفة',
    summaryEn: 'Every claim, statistic, or before/after must be attributable and verifiable with zero fake reviews.',
    summaryAr: 'كل رقم أو إحصائية أو تجربة عميل لابد أن تكون حقيقية وموثقة ومثبتة دون أي فبركة أو مبالغة خادعة.',
    passConditionEn: 'Every claim is backed by on-file documentation; zero fabricated numbers, fake AI humans, or stock testimonials.',
    passConditionAr: 'كل ادعاء مدعوم بمصدر حقيقي مسجل في ملفات الشركة؛ لا توجد صور تجارب مفبركة أو آراء عملاء وهمية.',
    failConditionEn: 'Any invented statistics ("99% satisfied without data"), fake testimonials, or borrow-stolen case studies.',
    failConditionAr: 'وجود أي إحصائية غير مثبتة، أو استخدام حسابات وهمية للتعليق بالمدح، أو ادعاء نتائج مستحيلة.',
    checklistItemsEn: [
      'Every claim sourced, documented, or flagged as assumption — no exceptions.',
      'No fake testimonials, borrowed screenshots, or AI personas pretending to be customers.',
      'Before/after results reflect real typical outcomes with required compliance disclaimers.',
      'Price drops and discounts represent genuine previous sales figures.'
    ],
    checklistItemsAr: [
      'كل ادعاء موثق في أرشيف الشركة أو مصنف صراحة كافتراض يخضع للقياس.',
      'خلو الإعلان من صور عملاء مأخوذة من جوجل أو آراء فيسبوك مفبركة.',
      'نتائج المقارنة (قبل وبعد) تمثل حالات حقيقية مع ذكر شروط الاستخدام بواقعية.',
      'أي خصم معلن يكون مبنياً على سعر حقيقي تم البيع به بالفعل مسبقاً.'
    ],
    egyptGulfPitfallAr: 'المستهلك المصري والمستهلك الخليجي أصبح لديهم رادار فائق ضد النصابين والإعلانات المبالغة؛ الصدق الواقعي والاعتراف بحدود المنتج يبنيان ثقة فورية تبيع أضعاف الكذب.'
  },
  {
    gateNum: 4,
    nameEn: 'Offer Clarity & Immediate Next Step',
    nameAr: 'وضوح العرض ومعرفة الخطوة القادمة فوراً',
    summaryEn: 'The buyer must know the exact pricing terms, guarantee, and what happens the second they click.',
    summaryAr: 'يجب أن يعرف المشتري بالضبط: ما الذي سيحصل عليه، كم سيدفع، ما هو الضمان، وماذا سيحدث فور النقر على الزر.',
    passConditionEn: 'A viewer can clearly state the cost and immediate next step (WhatsApp, form, checkout, call).',
    passConditionAr: 'المشاهد يستطيع ذكر تكلفة العرض والخطوة التالية مباشرة دون أي غموض.',
    failConditionEn: '"DM for price" hiding a fixed cost, vague offers, hidden shipping fees revealed at checkout, or broken landing links.',
    failConditionAr: 'إخفاء السعر المتعمد وطلب "ابعتلنا خاص"، أو مصاريف شحن مفاجئة غير معلنة ترفع السعر عند الباب.',
    checklistItemsEn: [
      'Price or entry tier clearly declared or transparently one click away — no bait pricing.',
      'Guarantee and risk reversal stated plainly in everyday words.',
      'Buyer knows exactly what happens next: "Click to chat on WhatsApp and our doctor will confirm".',
      'Delivery cost and shipping time window explicitly communicated.'
    ],
    checklistItemsAr: [
      'السعر أو الفئة معلنة بشفافية تامة دون أي خداع.',
      'الضمان وشروط الإرجاع مكتوبة بلغة يومية واضحة.',
      'المشتري يعرف بدقة ما بعد النقر: "اضغط لتأكيد طلبك عبر واتساب في 30 ثانية مع مسؤول الحجز".',
      'تكلفة الشحن وموعد الوصول محددة بالأيام بوضوح.'
    ],
    egyptGulfPitfallAr: 'مقولة "السعر خاص" في مصر والخليج تدمر الثقة وتخسر 70% من المشترين الجادين. إعلان السعر بوضوح يفلتر الزبائن الجادين ويوفر وقت خدمة العملاء.'
  },
  {
    gateNum: 5,
    nameEn: 'Visual Neuroscience & UI Safe Zones',
    nameAr: 'الهندسة العصبية البصرية والمناطق الآمنة للتطبيقات',
    summaryEn: 'Ensure critical text and buttons avoid TikTok and Instagram UI buttons and stay legible across all devices.',
    summaryAr: 'ضمان أن النصوص والأزرار لا تغطيها أيقونات تيك توك وإنستغرام الجانبية أو السفلى، مع التزام التباين اللوني العالي.',
    passConditionEn: 'All captions, headlines, and key product shots sit comfortably inside the 9:16 safe zones with crisp contrast.',
    passConditionAr: 'كل النصوص والخطافات والعناصر الحيوية تقع داخل المنطقة الآمنة للشاشة دون أي قص أو تداخل مع أزرار المنصة.',
    failConditionEn: 'Captions covered by TikTok bottom caption text or right-rail like/comment buttons; spindly low-contrast type.',
    failConditionAr: 'النص يقع أسفل الشاشة فيغطيه وصف الفيديو وزر الصوت، أو على اليمين خلف زر اللايك والإكسبلور.',
    checklistItemsEn: [
      'Safe zones respected: 150px clear top, 240px clear bottom, 90px clear right rail on 9:16 vertical videos.',
      'Captions burned in with bold, high-contrast typography readable at 1.5x playback speed.',
      'Zero AI visual artifacts: No warped hands, uncanny valley faces, or unreadable synthetic brand labels.',
      'Brand logo subtle and stationary, not blocking primary visual action.'
    ],
    checklistItemsAr: [
      'احترام المناطق الآمنة: ترك 150 بكسل في الأعلى، و240 بكسل في الأسفل، و90 بكسل على الجانب الأيمن للفيديو الرأسي.',
      'الكتابة على الفيديو بخطوط عربية عريضة وواضحة التباين ومقروءة عند تسريع الفيديو.',
      'خلو الفيديو من تشوهات الذكاء الاصطناعي في الأصابع أو الوجوه أو النصوص الغريبة.',
      'شعار الشركة هادئ ولا يغطي وجه المتحدث أو المنتج الرئيسي.'
    ],
    egyptGulfPitfallAr: 'معظم الإعلانات العربية تضع السعر أو رقم الواتساب أسفل الفيديو فيختفي تماماً خلف واجهة إنستغرام وتيك توك؛ ضعه في منتصف الشاشة العلوي!'
  },
  {
    gateNum: 6,
    nameEn: 'Authentic Local Dialect & Voice Cadence (Gate 50)',
    nameAr: 'أصالة اللهجة والنبرة الصوتية المحلية (بوابة 50)',
    summaryEn: 'The audio delivery must sound like a real, credible peer from Cairo, Riyadh, or Dubai — never robotic or alien.',
    summaryAr: 'الإلقاء الصوتي لابد أن يبدو كشخص حقيقي موثوق من نفس الشارع أو التخصص، خالي من نبرة الروبوتات أو الفصحى المترجمة ركيكاً.',
    passConditionEn: 'Passes the Gate 50 Voice Test: Natural colloquial rhythm, correct local slang pronunciation, and zero voice AI glithes.',
    passConditionAr: 'اجتياز اختبار النبرة: إيقاع كلام طبيعي، مخارج حروف صحيحة للمصطلحات المحلية، وخلو تام من نبرة الذكاء الاصطناعي الآلية.',
    failConditionEn: 'Robotic TTS voice, robotic foreign cadence mispronouncing Arabic cities/terms, or formal stiff Arabic for a casual product.',
    failConditionAr: 'صوت روبوت غير بشري، أو نطق الحروف المصرية/الخليجية بشكل مشوه يثير سخرية الجمهور في التعليقات.',
    checklistItemsEn: [
      'Voice sounds like a living, breathing local peer or authority figure.',
      'Colloquial terminology pronounced accurately without formal MSA awkwardness.',
      'Pacing dynamic: Speeding up on friction, slowing down with deep emphasis on the offer and guarantee.',
      'Audio mix balanced: Voiceover at -3dB to -6dB, background music ducked to -18dB minimum.'
    ],
    checklistItemsAr: [
      'الصوت يبدو كشخص حقيقي مفعم بالطاقة ومألوف للمستمع.',
      'نطق المصطلحات الدارجة بدقة متناهية دون تصنع لغوي.',
      'ديناميكية الإلقاء: سرعة طبيعية في وصف المشكلة، وتهدئة النبرة وتفخيمها عند ذكر العرض والضمان.',
      'مكساج صوتي محترف: صوت المعلق بارز بوضوح وموسيقى الخلفية منخفضة بنسبة لا تشوش على الكلمات.'
    ],
    egyptGulfPitfallAr: 'المستهلك في مصر والخليج يسخر فوراً من أصوات الذكاء الاصطناعي التي تنطق "الجنيه" أو "الريال" أو أسماء المدن بنطق أجنبي؛ استخدم أصواتاً بشرية أصيلة أو برومبتات صوتية مدربة بدقة.'
  },
  {
    gateNum: 7,
    nameEn: 'Pre-Written Kill & Scale Thresholds',
    nameAr: 'تحديد حدود الإيقاف والتوسيع كتابةً قبل إطلاق الحملة',
    summaryEn: 'Pre-commit mathematically to the exact stop-loss and scaling rules before seeing the first impression.',
    summaryAr: 'كتابة وتثبيت أرقام الإيقاف والتوسيع كتابياً قبل بدء الحملة لمنع اتخاذ قرارات عاطفية أثناء حرق الميزانية.',
    passConditionEn: 'Clear numeric thresholds agreed in advance: Max CPA, minimum MER, and exact spend cut-off points recorded.',
    passConditionAr: 'وجود أرقام إيقاف معلنة بوضوح ومسجلة في خطة الحملة: أقصى تكلفة استحواذ، وأقصى صرف مسموح به للإعلان غير المنتج.',
    failConditionEn: '"Let us run it for a few days and see how we feel" without hard stop-loss and scale targets.',
    failConditionAr: 'إطلاق الإعلان بعقلية "سيبه شغال كام يوم ونشوف هيعمل إيه" دون حد إيقاف خسارة محدد بالدولار أو الجنيه.',
    checklistItemsEn: [
      'Hard Kill Threshold: Ad shut down if spend reaches 1.5× target CPA with zero purchases.',
      'Hard Scale Rule: Increase daily spend by 20% every 48 hours only if MER remains above target.',
      'Break-even metric calculated and communicated to the entire media buying team.',
      'Creative refresh backlog ready so scaling is not interrupted by ad fatigue.'
    ],
    checklistItemsAr: [
      'حد الإيقاف الحاسم: إيقاف الإعلان فور وصول الصرف إلى 1.5 ضعف تكلفة الأوردر المستهدفة دون مبيعات.',
      'حد التوسيع المنضبط: زيادة الميزانية بنسبة 20% كل 48 ساعة فقط طالما أن هامش الكفاءة التسويقية (MER) رابح.',
      'حساب نقطة التعادل (Break-even ROAS/CPA) بوضوح وإبلاغ الفريق بها.',
      'وجود إعلانات إضافية جاهزة للإطلاق فور ظهور علامات تشبع الإعلان الأول (Creative Fatigue).'
    ],
    egyptGulfPitfallAr: 'ترك إعلان فاشل ينفق أموالاً على أمل أن "الخوارزمية هتفهم بعدين" هو أسرع طريق لإفلاس الحملة؛ انضبط بحدود الإيقاف الصارمة.'
  },
  {
    gateNum: 8,
    nameEn: 'Burned Text Legibility & Contrast Test',
    nameAr: 'اختبار مقروئية النصوص المحروقة والتباين العالي',
    summaryEn: 'Validate that all on-screen typography is effortlessly legible under bright sunlight or dim night modes.',
    summaryAr: 'التأكد من أن جميع النصوص والعناوين المكتوبة على الشاشة يمكن قراءتها بوضوح تام حتى تحت أشعة الشمس أو في إضاءة خافتة.',
    passConditionEn: 'Text passes WCAG AA contrast against video frames; lines are short and readable in a single glance.',
    passConditionAr: 'النصوص واضحة التباين بنسبة لا تقل عن 4.5:1، والأسطر قصيرة وتُقرأ في لمحة عين واحدة.',
    failConditionEn: 'Tiny pale fonts, text moving too fast, transparent overlays without stroke/shadow, or illegible script fonts.',
    failConditionAr: 'خطوط رفيعة باهتة بدون ظل، نصوص سريعة جداً تختفي قبل إكمال قراءتها، أو خطوط عربية معقدة وغير مقروءة.',
    checklistItemsEn: [
      'Font size large enough to read easily without straining on a 5-inch mobile screen.',
      'High-contrast drop shadow or solid background plate behind key text.',
      'Text on screen stays long enough to be read aloud 1.5 times comfortably.',
      'Critical price tags and offers repeated visually and acoustically simultaneously.'
    ],
    checklistItemsAr: [
      'حجم الخط كافٍ ومريح للقراءة على أصغر شاشات الموبايل دون تقريب الجهاز.',
      'وجود ظل ناعم أو شريط داكن خلف الكلمات لضمان التباين فوق أي خلفية متغيرة في الفيديو.',
      'بقاء النص على الشاشة زمناً كافياً لقراءته بصوت مسموع مرة ونصف.',
      'تزامن ظهور السعر أو العرض بصرياً على الشاشة مع نطقه صوتياً في نفس الثانية.'
    ],
    egyptGulfPitfallAr: 'الكتابة بخطوط عربية زخرفية معقدة تفقد 50% من تأثيرها؛ استخدم خطوطاً عصرية واضحة مثل (IBM Plex Sans Arabic أو GeSS) بأوزان سميكة وقوية.'
  }
];
