import { HormoziBookSection } from './hormoziBooksTypes';

export const HORMOZI_BOOKS_PART_B: HormoziBookSection[] = [
  {
    id: 'lost-chapters',
    unitKey: 'hb-lost-chapters',
    orderNum: '04',
    yearLabel: '2025 · Vault Edition',
    tabLabelAr: '$100M Lost Chapters',
    tabLabelEn: '$100M Lost Chapters',
    titleAr: 'كتاب $100M Lost Chapters: الكنوز المتقدمة والـ 7 نماذج المحذوفة (2025)',
    titleEn: '$100M Lost Chapters: Secret Pricing Math, 7 Extra Money Models & Team Diamond',
    subtitleAr:
      'الفصول التي حذفها أليكس من ثلاثيته الأصلية لأن الناشرين اعتبروها «متقدمة ومليئة بالرياضيات»—فيها سر الخروج من أزمة السيولة وفن اختيار العميل الصحيح وإدارة الفريق.',
    subtitleEn:
      'The 161-page private vault cut from the original trilogy for being "too advanced and math-heavy"—containing CFA cashflow survival, 7 deleted Money Models, and the Performance Diamond.',
    northStarAr:
      'القاعدة الذهبية: الشركات لا تفلس لأنها غير مربحة على الورق، بل لأن تكلفة جلب العميل أكبر من كاش أول 30 يوماً (Cashflow Valley). وعندما ينهار أداء موظف: لا تقتل الرسول—افحص «ماسة الأداء» الأربعة، واحمِ ساعات «الصانع» (Maker Schedule) من تدمير الاجتماعات.',
    northStarEn:
      'North Star Law: Companies go bankrupt while "profitable on paper" due to payback lag. Fix Client-Financed Acquisition first, trim toxic low-LTV buyers immediately, diagnose team slips through the 4-point Performance Diamond, and guard Maker blocks from Manager fragmentation.',
    proofMetrics: [
      { value: '5×', labelAr: 'مضاعفة تقييم الشركات بطريقة صندوق Vista', labelEn: 'Vista Equity Valuation Lift' },
      { value: '3:1 → 5:1', labelAr: 'نسبة LTGP : CAC العالمية الصحية', labelEn: 'Healthy LTGP : CAC Ratio' },
      { value: '7 Models', labelAr: 'نماذج مال متقدمة أُزيلت من الكتاب الثالث', labelEn: 'Deleted Advanced Money Models' },
      { value: '4 Sides', labelAr: 'أضلاع ماسة الأداء لتشخيص الفريق', labelEn: 'Performance Diamond Levers' },
    ],
    pillars: [
      {
        id: 'lc-p1',
        numberLabel: '01',
        titleAr: 'فصل الافتتاح (Your First Avatar) واستراتيجية صندوق Vista ($50B+)',
        titleEn: 'Opening Chapter: Your First Avatar & The Vista Equity 5× Playbook',
        taglineAr: 'أغلق قنوات العملاء المزعجين واضرب الإنفاق في القناة التي تجلب أعلى LTV',
        taglineEn: 'Kill Low-LTV Channels Ruthlessly & Double Down Only on Top Decile Buyers',
        essenceAr:
          'في بدايتك دون سجل نجاح (Zero Credibility)، إياك أن تبيع بضمان استرداد مال على شيء لم تتقن تسليمه! اشتغل مجاناً أو بسعر رمزي لأول عملاء حتى تتقن التنفيذ وتجمع قصص نجاح، ثم اعمل استبيان العميل المثالي (Avatar Survey) وارفع الأسعار لتصفية غير الملتزمين.',
        essenceEn:
          'Never launch a flashy money-back guarantee before proving delivery skill. Work free or cheap for your first pilot buyers to master execution and collect proof, then run an Avatar Survey and raise fees to filter out low-commitment clients.',
        bulletsAr: [
          'استراتيجية صندوق Vista ($50B+): رتب العملاء حسب الربحية وطول البقاء، ثم اغلق قنوات الجلب الرخيصة وضاعف قنوات الأعلى إنفاقاً.',
          'فصل Help Maxing عن Profit Maxing: المساعدة المجانية للكل لها مكانها في المحتوى، أما البريميوم فللربح والتوسع.',
          'ارفض أو اطرد العميل غير الملتزم بالشروط لأنه يستنزف فريقك ويفسد نتائجك.',
        ],
        bulletsEn: [
          'Vista Equity Lever: Rank existing clients by revenue & tenure; sever channels feeding noisy churners and scale top-cohort channels.',
          'Decouple Help Maxing (free content at scale) from Profit Maxing (focused high-ticket execution).',
          'Fire or screen out non-compliant buyers early via higher upfront commitments.',
        ],
      },
      {
        id: 'lc-p2',
        numberLabel: '02',
        titleAr: 'القسم A: تكتيكات الجذب والتسعير النفسي و5 أنواع للاحتكاك (Attract & Friction)',
        titleEn: 'Section A: Discount Framing Matrix & The 5 Types of Qualification Friction',
        taglineAr: 'إذا غرق فريقك في عملاء بجودة ضعيفة: ارفع الاحتكاك فوراً',
        taglineEn: 'Same Discount Framed 4 Ways · Raise Friction Whenever Lead Quality Drops',
        essenceAr:
          'الخصم الواحد يتغير تحويله جذرياً باختلاف صياغته النفسية، والسر في معالجة انخفاض جودة العملاء هو زيادة «الاحتكاك المقصود» (Intentional Friction) في الإعلان والصفحة بدلاً من لوم فريق المبيعات.',
        essenceEn:
          'Identical price reductions perform wildly differently depending on psychological framing—and when low-intent leads flood your calendar, inject deliberate pre-call friction rather than blaming sales reps.',
        bulletsAr: [
          'الأطر الـ 4 لاختبار الخصم: (1) نسبة مئوية 87%، (2) مبلغ وفر ثابت $181، (3) مقارنة نسبية («أرخص من وجبة غداء»)، (4) السعر المخفض الصافي فقط.',
          'قاعدة البرجر بـ $50,000: السعر نسبي حسب دخل ووقت المشتري—لو خدمتُك توفر ساعتين لملياردير فهي رخيصة جداً له.',
          'الـ 5 أدوات لرفع الاحتكاك: ذكر شروط الأهلية في الإعلان + حقول دخل/هاتف أثقل + خطوات حجز إضافية + Forced Consumption (فيديو إلزامي قبل الحجز) + نص صفحة هبوط أطول.',
        ],
        bulletsEn: [
          '4 Discount Frames to A/B Test: Percentage off (87%), Absolute dollar saved ($181), Relative comparison (< daily lunch), Pure discounted price alone.',
          '$50,000 Burger Wealth Relativity: Price is never absolute—saving 2 hours for a busy executive justifies massive premiums.',
          '5 Friction Levers: Explicit ad disqualification + heavier form fields + multi-step booking + Forced Consumption pre-call video + longer landing copy.',
        ],
      },
      {
        id: 'lc-p3',
        numberLabel: '03',
        titleAr: 'القسم B: مشكلة العميل المكلف (CFA Math — لماذا تفلس الشركات وهي كسبانة؟)',
        titleEn: 'Section B: The Expensive Customer Problem (CAC, LTGP & PPD Payback Math)',
        taglineAr: 'أسرع فترة استرداد كاش (Payback Period) تحرر نموك من سجن رأس المال',
        taglineEn: 'Credit-Card CFA: Recover Cash Before Day 30 and Scale Without Capital Ceiling',
        essenceAr:
          'الفرق بين مشروع يموت عند $20K/شهر وآخر ينفجر بلا سقف يكمن في مثلث التمويل الذاتي (3 Levers of CFA): تكلفة الجلب (CAC)، صافي الربح مدى الحياة (LTGP)، والأهم: عدد أيام استرداد الكاش (PPD - Payback Period).',
        essenceEn:
          'Capital bottlenecks kill fast-growing companies whose accounting looks profitable. The antidote rests on the 3 CFA levers: CAC, Lifetime Gross Profit (LTGP 3:1 to 5:1+), and Payback Period in Days (PPD).',
        bulletsAr: [
          'وادي السيولة: لو صرفت $20 لجلب عميل يربّحك $8/شهر، أنت تخسر كاش أول شهرين ولا تربح إلا بالشهر الثالث—فتنكسر قبل التعافي.',
          'مستوى CFA الأعلى: اصرف $40 بكارت ائتمان يوم 1، واحصد $40+ صافي ربح من نفس العميل خلال 30 يوماً فتسدد الكارت وتكبر مجاناً.',
          'تفوق البيزنس على البورصة: الأسهم تعطي 10% سنوياً، بينما CFA مضبوط يرجّع 5x–20x في أسابيع قليلة.',
        ],
        bulletsEn: [
          'Cashflow Valley Trap: Paying $20 CAC for $8/mo net margin leaves you cash-negative for 60 days—scaling faster bankrupts you.',
          'Apex CFA Level: Charge $40 acquisition on a 30-day card and recover >= 2× (CAC + COGS) by Day 30 so growth self-funds indefinitely.',
          'Business returns 5×–20× inside weeks when payback beats credit cycle, shattering 10%/yr passive index yields.',
        ],
      },
      {
        id: 'lc-p4',
        numberLabel: '04',
        titleAr: 'القسم C: تكديس العروض والـ 7 نماذج مال المحذوفة (The 7 Removed Money Models)',
        titleEn: 'Section C: Ultimate Offer Stacking & The 7 Removed Money Models',
        taglineAr: 'الدخل = النية الطيبة × عدد العروض المتسلسلة (دون تعقيد تشغيلي)',
        taglineEn: 'Revenue = Goodwill × Number of Offers (Frank Kern) + The "When + What" Continuity Rule',
        essenceAr:
          'ضمّ هذا الفصل مخطط The Value Grid وتحويل المشتري المحبط إلى VIP Rollover عبر خصم كل ما دفعه كرصيد، إضافةً إلى 7 نماذج مالية متقدمة أُزيلت من الكتاب الثالث حتى لا ترهق المبتدئين.',
        essenceEn:
          'Inside the deleted Section C lies the full Value Grid, converting dissatisfied low-tier buyers via VIP Rollover credit, and 7 specialized Attraction, Upsell, and Continuity mechanisms trimmed from Book 3.',
        bulletsAr: [
          'نماذج الجذب الإضافية (3): (1) Free Presentations (ندوات تحل مشكلة وتبيع لنخبة الحضور)، (2) Freemium، (3) Free Pick Your Price (نطاق سعري محدد مثل $149–$299 يستغل الضغط الاجتماعي فيدفع الناس فوق الحد الأدنى).',
          'نموذج الترقية الإضافي (4): Free With Alternative Revenue Stream (بيع العرض الأساسي مجاناً بالـ Upsell والربح من عمولة التمويل أو الشركاء).',
          'نماذج الاستمرارية الإضافية (5-7): Lifetime Upgrades بمعادلة When + What (متى يفتح البونص وما هي الترقية لمنع الإلغاء)، Lifetime Discounts طالما الاشتراك متصل، و Discount Monthly + One-Time Setup Fee.',
        ],
        bulletsEn: [
          '3 Attraction Models: Free Presentations (group close), Freemium (gated upgrades), Free Pick Your Price (bounded range e.g. $149–$299 nudging buyers above minimum).',
          '1 Upsell Model: Free With Alternative Revenue Stream (give main deliverable free; monetize via financing/partner commissions).',
          '3 Continuity Models: Lifetime Upgrades using the "When + What" unlock calendar, Lifetime Discounts while active, and Low Monthly + One-Time Setup Fee.',
        ],
      },
      {
        id: 'lc-p5',
        numberLabel: '05',
        titleAr: 'القسم D: ماسة الأداء (Performance Diamond) وجدول الصانع ضد المدير (Maker vs Manager)',
        titleEn: 'Section D & Closing: Internal Core 4, Performance Diamond & Maker Schedule',
        taglineAr: 'اجتماع واحد مدته 30 دقيقة في منتصف الصباح يدمر يوم الصانع بالكامل',
        taglineEn: 'A Single 30-Minute Mid-Morning Meeting Shatters an Entire Maker Half-Day',
        essenceAr:
          'طبّق نفس قنوات Core Four في التوظيف (Internal Core Four)، ودرّب فريقك بنظام 3Ds (Document في Checklist ← Demonstrate ← Duplicate)، وعند أي تقصير استخدم «ماسة الأداء» بدل الصراخ، واحمِ وقت الصناع.',
        essenceEn:
          'Treat recruiting like customer acquisition via the Internal Core Four, onboard staff via the 3Ds (Document → Demonstrate → Duplicate), audit underperformers through the Performance Diamond before firing, and batch Manager meetings to shield Maker deep work.',
        bulletsAr: [
          'الأضلاع الـ 4 لماسة الأداء عند فشل موظف: (1) التواصل (هل فهم الأولويات وأعاد صياغتها؟)، (2) التدريب (هل ينفذها عملياً أمامك؟)، (3) التحفيز (هل الحافز عادل والبيئة سليمة؟)، (4) الظروف والأدوات (هل هاتف البياع مكسور أو ثلاجة الشيف فارغة؟).',
          'جدول المدير (Manager) = بلوكات 30 دقيقة واجتماعات؛ جدول الصانع (Maker: كاتب عروض/مبرمج/مؤسس) = بلوكات عميقة 4–8 ساعات بلا مقاطعة.',
          'اجمع كل اجتماعاتك في نافذة واحدة بنهاية اليوم لحماية صباح البناء والإبداع من تكلفة تبديل المهام (Switching Cost).',
        ],
        bulletsEn: [
          'The 4 Performance Diamond Diagnostics: Communication (have them repeat priorities), Training (watch live execution), Motivation (fair comp & morale), Circumstances (broken dialer / empty kitchen inventory).',
          'Manager Schedule runs on 30-min blocks; Maker Schedule (offer architects, engineers, creators) requires uninterrupted 4-hour deep blocks.',
          'Cluster meetings tightly at day-end to eliminate catastrophic task-switching overhead.',
        ],
      },
    ],
    stories: [
      {
        id: 'lc-s1',
        titleAr: 'عشاء شركات الـ $10M+ في 2019 وسر صندوق Vista ذو الـ $50 مليار',
        titleEn: 'The 2019 $10M+ SaaS Dinner & Vista Equity’s $50B 5× Playbook',
        metricAr: '$1.7M/شهر بـ 6 أشهر (ALAN) vs $50B+ صندوق استثمار',
        metricEn: '$1.7M/mo ALAN vs $50B+ Software PE Playbook',
        storyAr:
          'جلس أليكس فخوراً على طاولة مؤسسي البرمجيات فوق $10M بعد وصول شركته ALAN إلى $1.7M/شهر في 6 أشهر فقط؛ فصعد متحدث أدار مبيعات تفوق $50 مليار في صندوق Vista Equity وشعر أليكس أنه «سمكة صغيرة». كشف المتحدث الخطوة الأولى التي تضاعف قيمة كل شركة يستحوذون عليها 5 مرات: فرز العملاء حسب الدفع والبقاء، ثم إعدام قنوات التسويق التي تجلب العملاء الرخاص المزعجين ومضاعفة الصرف فقط على القنوات التي تغذي أفضل شريحة.',
        storyEn:
          'Sitting proudly at a $10M+ SaaS founders table after scaling ALAN to $1.7M/mo in 6 months, Hormozi listened to a Vista Equity executive ($50B+ sales track record) explain their #1 post-acquisition 5× move: sort cohorts by spend + tenure, kill marketing channels feeding noisy low-LTV clients, and double budget strictly on top-cohort channels.',
        takeawayAr: 'تنظيف قناة العملاء السيئين يرفع الربح والتقييم أسرع من إضافة قناة جديدة.',
        takeawayEn: 'Cutting channels that feed terrible customers multiplies profit and valuation faster than new ad angles.',
      },
      {
        id: 'lc-s2',
        titleAr: 'قصة «تينا» وتصحيح الأسعار ومثال «البرجر بـ 50,000 دولار»',
        titleEn: 'Tina’s Price Audit, Avatar Survey & The $50,000 Burger Wealth Relativity',
        metricAr: 'استثمار ساعتين لمشترٍ ثري = قيمة $50,000 عادلة نسبياً',
        metricEn: '2 Hours Saved for High-Net-Worth = $50K Feels Like Fast Food',
        storyAr:
          'عندما أراد أليكس تصحيح تسعير الخدمات المبتدئة دون حرق المصداقية (قصة تينا)، علّم المبتدئين ألا يطرحوا ضماناً مالياً جريئاً قبل إثبات النتائج مجاناً، ثم مسح بيانات أول عملاء لتحديد Avatar مثالي. وأثبت بـ «مثال البرجر بـ $50,000» أن السعر ليس رقماً مطلقاً بل نسبة لدخل المشتري وقيمة وقته: فخدمة توفر ساعتين لملياردير أرخص له نسبياً من وجبة برجر لموظف.',
        storyEn:
          'Through Tina’s pricing overhaul and Avatar Survey protocol, Hormozi proved novices must earn delivery confidence free/cheap before stacking bold guarantees—and via the $50,000 Burger analogy demonstrated that price is purely relative to buyer wealth and time value.',
        takeawayAr: 'لا تسعر أبداً بناءً على محفظتك الشخصية بل بناءً على اقتصاديات وقت ودخل الشريحة الغنية.',
        takeawayEn: 'Never price from your own wallet—price against your target avatar’s economic scale.',
      },
      {
        id: 'lc-s3',
        titleAr: 'رياضيات الكاش القاتلة: $20 تكلفة إعلان vs ربح $8/شهر مقابل كارت الائتمان',
        titleEn: 'The Deadly Cashflow Math ($20 CAC / $8 Mo Net) vs Credit Card Day-30 CFA',
        metricAr: '-$12 شهر أول ثم -$4 شهر ثاني vs $0 تمويل ذاتي يوم 30',
        metricEn: '-$12 Month 1 Lag vs Zero-Capital Day-30 Card Payback',
        storyAr:
          'أثبت أليكس بالمعادلة لماذا تنهار شركات تبدو رابحة: لو دفعت $20 إعلاناً لجلب عميل يدفع $10/شهر ويكلفك $2 تشغيل (+8$ ربح/شهر)، تخرج الشهر الأول خاسراً $12 كاش والشهر الثاني خاسراً $4 كاش! كلما أسرعت في الإعلانات، متّ أسرع! الحل أن يضبط نموذج المال تحصيل $40+ صافي في أول 30 يوماً قبل سداد فاتورة كارت الائتمان، فتسترد تكلفة الإعلان وتنمو للأبد بأموال السوق.',
        storyEn:
          'Hormozi showed why high-growth brands die broke: $20 CAC on $8/mo net margin burns -$12 cash Month 1 and -$4 Month 2—scaling faster accelerates bankruptcy. Engineering $40+ net cash within 30 days on a credit card cycle achieves infinite Client-Financed Acquisition.',
        takeawayAr: 'السرعة النقدية في أول 30 يوماً هي الأكسجين الوحيد قبل التفكير في الـ LTV السنوي.',
        takeawayEn: 'Day-30 cash recovery is oxygen; long-term LTV cannot rescue dead Month-1 cashflow.',
      },
    ],
    checklist: [
      { id: 'lc-c1', stepAr: 'تطبيق فلتر Vista على عملاء آخر 6 أشهر: تحديد أغلى 20% وأكثرهم التزاماً وإغلاق قنوات العملاء المزعجين.', stepEn: 'Run the Vista Audit on recent cohorts: isolate top 20% LTV/compliance and shut down noisy lead sources.' },
      { id: 'lc-c2', stepAr: 'اختبار نفس الخصم أو العرض بالأطر النفسية الـ 4 (%، قيمة نقدية، مقارنة نسبية، سعر صافي) على صفحات الهبوط.', stepEn: 'Split-test one promotion across all 4 psychological Discount Frames before changing the product.' },
      { id: 'lc-c3', stepAr: 'إضافة طبقتين من «الاحتكاك المقصود» (أهلية واضحة + فيديو إجباري أو حقول تأهيل) إذا تدهورت جودة الليدز.', stepEn: 'Inject 2 Qualification Friction levers (explicit criteria + pre-call Forced Consumption video) for low-intent leads.' },
      { id: 'lc-c4', stepAr: 'حساب CAC و LTGP (هدف >= 3:1) و Payback Period بالأيام لتجاوز وادي السيولة قبل زيادة ميزانية الإعلانات.', stepEn: 'Measure CAC, LTGP (>= 3:1), and Payback Period in Days (PPD) before scaling ad budgets.' },
      { id: 'lc-c5', stepAr: 'تجهيز سكربت Rollover VIP لإنقاذ العملاء غير الراضين وتطبيق معادلة When + What في بونص الاستمرارية.', stepEn: 'Install a VIP Rollover rescue path for unhappy low-tier buyers + a "When + What" Continuity Unlock map.' },
      { id: 'lc-c6', stepAr: 'مراجعة كل موظف مقصّر عبر أضلاع «ماسة الأداء» الـ 4 وعزل بلوك «صانع» 4 ساعات يومياً بلا اجتماعات.', stepEn: 'Audit staff dips via the 4 Performance Diamond lenses and wall off daily 4-hour uninterrupted Maker blocks.' },
    ],
    scripts: [
      {
        id: 'lc-sc1',
        contextAr: 'ترحيل عميل محبط أو متردد من باقة صغيرة إلى VIP بالرصيد المدفوع (VIP Rollover)',
        contextEn: 'Turning an Unhappy Low-Tier Buyer into a Committed VIP Client (VIP Rollover)',
        scriptAr:
          '«أستاذ طارق، بصراحة تامة أنت تستحق نتيجة وتجربة أعمق بكثير مما توفره الباقة الاقتصادية البسيطة. الحل عندنا إنك تبدأ في مسار التنفيذ المتكامل VIP فوراً النهاردة من غير ما تخسر جنيه واحد—لأني هعتبر 100% من المبلغ اللي دفعته الشهر اللي فات رصيد مخصوم بالكامل من باقة النخبة عشان نوصل للنتيجة بأسرع طريق. تحب نفعل حسابك في مسار الـ VIP دلوقتي؟»',
        scriptEn:
          '"Tarek, honestly you deserve a far stronger outcome than what the stripped starter tier could ever deliver. Instead of leaving you frustrated, you can step into our full VIP execution track today with zero lost investment—I will credit 100% of every dollar you already paid directly toward VIP so we hit your milestone smoothly. Want me to upgrade your onboarding track right now?"',
      },
      {
        id: 'lc-sc2',
        contextAr: 'فحص موظف متعثر باستخدام أضلاع ماسة الأداء الأربعة (Performance Diamond Audit)',
        contextEn: 'Performance Diamond 1-on-1 Coaching Script (Diagnosing Before Blaming)',
        scriptAr:
          '«قبل ما نحاسب على أرقام الأسبوع ده، عايز أراجع معاك 4 نقط بسرعة: أولاً (Communication): قولي إيه أهم هدف واحد مطلوب منك الشهر ده بكلامك إنت؟ ثانياً (Training): ورّيني دلوقتي خطوات تنفيذك للمكالمة الأولى عملي. ثالثاً (Circumstances): إيه الأداة أو المعلومة اللي ناقصاك ومعطلاك؟ وأخيراً (Motivation): هل فيه أي حاجة في نظام الحوافز أو ظروف الفريق مش واضحة ومحتاجة تعديل من جهتي؟»',
        scriptEn:
          '"Before judging this week’s numbers, let’s run a quick 4-point diagnostic together: (1) Communication—in your own words, what is your #1 priority target? (2) Training—walk me through executing step one live right now. (3) Circumstances—what broken tool, missing asset, or upstream bottleneck is blocking you? (4) Motivation—is anything unclear or off in your incentive path that I need to fix on my end?"',
      },
    ],
  },
  {
    id: 'gym-launch',
    unitKey: 'hb-gym-launch',
    orderNum: '05',
    yearLabel: '2020 · Retention Mastery',
    tabLabelAr: 'Gym Launch Secrets',
    tabLabelEn: 'Gym Launch Secrets',
    titleAr: 'كتاب Gym Launch Secrets: أسرار الاحتفاظ بالعملاء وكسر سقف النمو (2020)',
    titleEn: 'Gym Launch Secrets: The Pie Equation, 5 Horsemen & Churn-Killing Systems',
    subtitleAr:
      'أعمق كتب هورموزي في التشغيل والاحتفاظ بالعملاء (Retention)؛ لماذا تنزف أغلب الشركات عملاءها من الخلف بينما تحرق الميزانيات على الإعلانات من الأمام؟',
    subtitleEn:
      'Hormozi’s deepest operational manual on plug-the-bucket retention—proving why halving monthly churn doubles business ceiling for free without spending an extra ad dollar.',
    northStarAr:
      'القاعدة الذهبية: أنت لا تبيع منتجات أو معدات؛ أنت تبيع «المساءلة والانتماء والمجتمع» (Accountability & Belonging). تقليل نسبة المغادرة (Churn) من 10% إلى 3% يضاعف عمر العميل 3.3 أضعاف، وإنفاق $10 شهرياً على حفظ العميل يرجّع $3,841 إيراداً إضافياً (عائد 11 ضعفاً).',
    northStarEn:
      'North Star Law: Clients may leave a product, but they rarely abandon real accountability and genuine community. Dropping monthly churn from 10% to 3% triples LTV (10 → 33 months)—turning $10/month in retention care into $3,841 extra revenue (11× ROI).',
    proofMetrics: [
      { value: '300 Cap', labelAr: 'سقف عملاء لا يُكسر عند 30 جديد/شهر ÷ 10% churn', labelEn: 'Unbreakable Cap (30/mo ÷ 10%)' },
      { value: '3.3× LTV', labelAr: 'ارتفاع العمر من 10 إلى 33 شهراً بخفض Churn لـ 3%', labelEn: '10 → 33 Mo Stay at 3% Churn' },
      { value: '11× ROI', labelAr: '$330 إنفاق حفظ عميل تحصد $3,841 إيراداً إضافياً', labelEn: '$10/mo Care Nets +$3,841 Rev' },
      { value: '5 Horsemen', labelAr: 'الأنظمة الخمسة الآلية لمنع مغادرة العملاء', labelEn: 'Automated Retention Pillars' },
    ],
    pillars: [
      {
        id: 'gl-p1',
        numberLabel: '01',
        titleAr: 'معادلة الفطيرة الصامتة (The Pie Equation) وكسر سقف الـ 300 عميل',
        titleEn: 'The Pie Equation: Why Churn Imposes an Invisible Growth Ceiling',
        taglineAr: 'الحد الأقصى للعملاء = العملاء الجدد شهرياً ÷ معدل التوقف الشهري (Churn)',
        taglineEn: 'Max Client Ceiling = Monthly New Clients ÷ Monthly Churn Rate',
        essenceAr:
          'لو تجلب 30 عميلاً جديداً كل شهر لكن 10% من إجمالي عملائك يرحلون شهرياً، فستصل حتماً إلى جدار أسمنتي عند 300 عميل (لأن 10% من 300 = 30 يغادرون مقابل 30 يدخلون). تقليل الـ Churn للنصف يضاعف حجم شركتك فوراً دون دولار إعلاني واحد زيادة!',
        essenceEn:
          'If you acquire 30 new clients monthly while losing 10% each month, you hit a mathematical brick wall at 300 active clients forever (30 entering = 30 leaving). Halving churn doubles company size completely free.',
        bulletsAr: [
          'عند 10% churn: متوسط بقاء العميل = 10 أشهر فقط؛ وعند 3% churn: يقفز لـ 33 شهراً (تضاعف LTV بـ 3.3 مرات!).',
          'الرياضيات المثبتة: صرف $10/شهر على أنظمة الاحتفاظ ($330 طوال 33 شهراً) ينتج ~$3,841 إيراداً إضافياً (عائد 11×).',
          'كل عميل تحفظه لا يدفع لك اشتراكه فقط، بل يجلب ترشيحات عالية الثقة بتكلفة CAC = صفر.',
        ],
        bulletsEn: [
          'At 10% churn, avg tenure = 10 months; dropping to 3% extends tenure to 33 months (3.3× LTV expansion).',
          'Proven unit math: $10/mo invested in systematic care ($330 over 33 mos) returns ~$3,841 incremental revenue (11× ROI).',
          'Retained veterans generate zero-CAC referrals and dramatic lower support stress than perpetual cold novices.',
        ],
      },
      {
        id: 'gl-p2',
        numberLabel: '02',
        titleAr: 'الفرسان الخمسة للاحتفاظ بالعملاء (The Five Horsemen of Retention)',
        titleEn: 'The Five Horsemen of Retention (Zero-Mood Systematic Care)',
        taglineAr: 'حوّل الاهتمام الشخصي بالعميل إلى نظام آلي صارم لا يعتمد على المزاج',
        taglineEn: 'Systematize Human Connection So Clients Stay for Belonging & Accountability',
        essenceAr:
          'العميل يظل معك في بداية الشهر من أجل النتيجة، لكنه يظل معك لسنوات من أجل الانتماء والمساءلة والشعور أنه مرئي ومقدّر. بنى أليكس 5 أنظمة أسبوعية صارمة تطبق على كل عميل دون استثناء.',
        essenceEn:
          'Clients sign up for a tactic, yet stay for years due to accountability and human belonging. Hormozi engineered 5 rigid non-negotiable operational rituals that never depend on staff memory or mood.',
        bulletsAr: [
          '1. تواصل شخصي غير بيعي كل 14 يوماً (14-Day Reach-Outs): رسالة اطمئنان حقيقية وسؤال عن عائلة/تقدم العميل دون عرض بيع.',
          '2. تتبع الحضور والتفاعل أسبوعياً (Attendance / Usage Alerts): لو غاب العميل عن حضوره أو تسجيله المعتاد في منتصف الأسبوع، يتصل الكوتش فوراً قبل أن يبرد ويقرر الإلغاء.',
          '3. بطاقات مكتوبة بخط اليد (Handwritten Cards): عند الاشتراك وفي كل إنجاز شخصي—تحوّل العميل من «رقم فاتورة» لإنسان مكرّم.',
          '4. فعاليات مجتمعية دورية (Member Events): العميل قد يلغي اشتراكاً أو أداة، لكنه يستحيل أن يترك أصدقاءه والمجتمع الذي بناه داخلك.',
          '5. مقابلات المغادرة الإلزامية (Exit Interviews): مكالمة صادقة مع كل من يرحل لكشف الثغرات التشغيلية وتقليل تسرب من بعده.',
        ],
        bulletsEn: [
          '1. 14-Day Personal Reach-Outs: Genuine non-sales check-ins every two weeks.',
          '2. Weekly Engagement / Attendance Alerts: Automated mid-week red flags trigger proactive coach calls the moment usage dips.',
          '3. Handwritten Cards: On enrollment and personal milestones—breaking sterile transactional automation.',
          '4. Community Member Events: People cancel memberships easily, yet rarely abandon real friendships forged inside your walls.',
          '5. Mandatory Exit Interviews: Honest diagnostics on every departing client to plug systemic leaks for future cohorts.',
        ],
      },
      {
        id: 'gl-p3',
        numberLabel: '03',
        titleAr: 'نموذج «تورتة الفرح» (The Wedding Cake Model) لبناء طبقات الأرباح',
        titleEn: 'The Wedding Cake Revenue Model: Stacked Margin Architecture',
        taglineAr: 'لا تعتمد على طبقة سعر واحدة للجميع—رتّب 3 طبقات متكاملة فوق بعضها',
        taglineEn: 'Layer Wide Core Base + Premium Small-Group Coaching + High-Margin Add-Ons',
        essenceAr:
          'بدلاً من حصر كل العملاء في اشتراك واحد رخيص يستنزف المساحة أو الموظفين، يبني نموذج تورتة الفرح هيكلاً ثلاثي الطبقات يضاعف ربحية نفس العميل ونفس المقر.',
        essenceEn:
          'Rather than jamming every client into a single low-margin tier, the Wedding Cake Model stacks three synchronized layers inside the same fixed infrastructure.',
        bulletsAr: [
          'الطبقة السفلية (قاعدة عريضة): عضوية/برنامج جماعي منظم يغطي تكاليف المكان والرواتب ويحقق نتائج مضمونة.',
          'الطبقة الوسطى (هامش متوسط-عالٍ): مجموعات صغيرة مركزة أو متابعة قياسات وتغذية متقدمة لـ 20–30% من القاعدة.',
          'الطبقة العليا (أعلى هامش ربح): استشارات VIP فردية أو مكملات/أدوات مادية متكررة الشراء ترفع صافي الأرباح بشدة.',
        ],
        bulletsEn: [
          'Bottom Tier (Wide Base): Scalable structured core program absorbing fixed rent & payroll.',
          'Middle Tier (Focused Upgrade): Semi-private / elevated accountability cohorts chosen by the top 20–30%.',
          'Top Tier (Maximum Margin): Elite 1-on-1 concierge or recurring consumables maximizing pure net profit per square foot.',
        ],
      },
      {
        id: 'gl-p4',
        numberLabel: '04',
        titleAr: 'اقتُل الاشتراكات المفتوحة (Kill Unlimited) ورافعات الإنقاذ التشغيلية الـ 3',
        titleEn: 'Kill Unlimited Memberships & The 3 Operational Turnaround Levers',
        taglineAr: 'أسرع إنقاذ لأي شركة متعثرة: السعر + السعة التشغيلية + المصاريف الثابتة',
        taglineEn: 'Fix Loss-Making Operations Fast via Price + Capacity Control + Fixed Overhead',
        essenceAr:
          'الاشتراكات غير المحدودة تقتل جودة التجربة وتمنع الترقية! عندما يقترب عميل من حده الأسبوعي، يرى الحاجة للترقية بوضوح؛ وعندما تنزف شركة مالياً، راجع فوراً 3 أرقام تشغيلية قبل ضخ أي إعلانات.',
        essenceEn:
          'Unlimited access destroys perceived scarcity and eliminates upsell leverage. Tight capacity rules plus fixing Price, Session Density, and Fixed Overhead rescue bleeding businesses within 30 days.',
        bulletsAr: [
          'الـ 3 رافعات لإنقاذ أي مشروع: (1) تصحيح السعر للحد الأدنى المربح، (2) مضاعفة استغلال السعة في ساعات الذروة/الخمول، (3) بتر المصاريف الثابتة الميتة فوراً.',
          'تحديد حصص أسبوعية أو مستويات (2x vs 3x vs Unlimited VIP) يفتح باب ترقية طبيعياً ويبني انضباطاً لدى العميل.',
          'أنت في بيزنس «تحقيق النتيجة والانتماء» لا بيزنس تأجير مساحة أو أدوات.',
        ],
        bulletsEn: [
          '3 Immediate Rescue Levers: Reset minimum profitable pricing, optimize slot/table capacity density, and slash dead fixed overhead.',
          'Tiered weekly caps (2×/wk vs 3×/wk vs Unlimited VIP) create clear upgrade pathways and higher attendance urgency.',
          'Reframe the entire team identity from "equipment/seat provider" to "results & accountability partner."',
        ],
      },
    ],
    stories: [
      {
        id: 'gl-s1',
        titleAr: 'سقف الـ 300 عميل الصامت: لماذا توقف الجيم عن النمو رغم $20K إعلانات شهرياً؟',
        titleEn: 'The Invisible 300-Member Wall Despite Heavy Monthly Ad Spend',
        metricAr: '30 جديد ÷ 10% Churn = ثبات قاتل عند 300 عميل للأبد',
        metricEn: '30 Joins ÷ 10% Churn = Frozen Ceiling at 300 Clients',
        storyAr:
          'أثبت أليكس لأصحاب الجيمات الذين يشكون من «فشل التسويق» أن المشكلة لم تكن في الإعلانات قط: من يجلب 30 مشتركاً كل شهر ويفقد 10% شهرياً يظل عالقاً عند 300 عميل طوال عمره! عندما طبّق الفرسان الخمسة وخفض التوقف من 10% إلى 3%، تضاعف حجم البيزنس فوق 1,000 عميل بنفس ميزانية الإعلانات تماماً.',
        storyEn:
          'Hormozi showed struggling owners blaming Facebook ads that 30 joins/mo ÷ 10% churn mathematically freezes headcount at 300 forever. Installing the Five Horsemen dropped churn from 10% to 3%, scaling past 1,000 clients on zero extra ad spend.',
        takeawayAr: 'إصلاح ثقوب الدلو أولاً يضاعف مفعول كل دولار تسويقي تدفعه لاحقاً.',
        takeawayEn: 'Plugging bucket leaks first multiplies the power of every subsequent marketing dollar.',
      },
      {
        id: 'gl-s2',
        titleAr: 'معجزة الـ $10 شهرياً: $330 تكلفة اهتمام تدر $3,841 ربحاً (11× ROI)',
        titleEn: 'The $10/Month Retention Miracle Generating $3,841 Extra LTV (11× ROI)',
        metricAr: '10 شهور → 33 شهراً بقاء · عائد 11× على كل دولار احتفاظ',
        metricEn: '10 Mos → 33 Mos Tenure · 11× Return on Retention Care Spend',
        storyAr:
          'بدلاً من اعتبار البطاقات المكتوبة بخط اليد ورسائل الاطمئنان والفعاليات «رفاهية مكلفة»، حسبها أليكس بالمعادلة: تمديد عمر العميل من 10 إلى 33 شهراً بمصروف $10 فقط شهرياً ($330 إجمالي) يولّد $3,841 إيراداً صافياً إضافياً من العميل الواحد—أي أن رعاية العميل الحالي هي أعلى استثمار ربحاً في الشركة كلها.',
        storyEn:
          'Instead of dismissing handwritten cards and member events as "soft costs," Hormozi proved $10/mo spent extending average stay from 10 to 33 months ($330 cost) yields $3,841 incremental revenue per client—an unmatched 11× capital return.',
        takeawayAr: 'الاحتفاظ بالعميل ليس خدمة عملاء عاطفية—بل أربح قناة مالية في ميزانيتك.',
        takeawayEn: 'Retention isn’t fluffy customer service; it is the highest-ROI financial channel in your P&L.',
      },
      {
        id: 'gl-s3',
        titleAr: '«أنت لست في بيزنس اللياقة بل في بيزنس المساءلة والانتماء»',
        titleEn: 'Outfitting Accountability & Community: Why Friends Never Cancel Together',
        metricAr: 'التحول من تأجير أجهزة → بناء مجتمع يحفظ العملاء لسنوات',
        metricEn: 'Commodity Equipment → Community Belonging & Multi-Year Retention',
        storyAr:
          'لاحظ أليكس أن الجيمات الفاخرة المليئة بأحدث الأجهزة تخسر عملاءها كل شهر لصالح استوديو بسيط بلا أجهزة متطورة لكن مدربه يحفظ أسماء الأعضاء ويتواصل مع من يغيب 3 أيام وينظم لقاءً جماعياً كل شهر. فالناس تشترك بسبب الأجهزة والوعود، لكنها تبقى سنوات لأن غيابها يفتقده أصدقاؤها وكوتشها.',
        storyEn:
          'Hormozi saw gleaming luxury gyms lose clients monthly to humble warehouse studios whose coaches knew every name, texted anyone missing 3 days, and hosted monthly social cookouts. Equipment sells Day 1; human belonging keeps Year 3.',
        takeawayAr: 'اجعل عميلك معروفاً بالاسم ومتابَعاً عند أول تغيّب فيندر أن يتركك لمنافس أرخص.',
        takeawayEn: 'Make every buyer personally known and proactively noticed on early absence—cheap competitors cannot copy community.',
      },
    ],
    checklist: [
      { id: 'gl-c1', stepAr: 'حساب معدل المغادرة الشهري (Churn %) وسقف المعادلة (العملاء الجدد ÷ Churn) لاكتشاف الجدار القادم.', stepEn: 'Calculate true monthly Churn % and current Pie Equation client ceiling immediately.' },
      { id: 'gl-c2', stepAr: 'تفعيل لوحة إنذار أسبوعية ترصد أي عميل انخفض استخدامه أو حضوره دون 50% لاتصال الكوتش فوراً.', stepEn: 'Set a mid-week Attendance/Usage Early-Warning tracker triggering same-day outreach.' },
      { id: 'gl-c3', stepAr: 'برمجة رسالة شخصية غير بيعية كل 14 يوماً لكل عميل نشط عبر الواتساب أو الهاتف.', stepEn: 'Schedule non-sales 14-day personal check-ins for 100% of active clients.' },
      { id: 'gl-c4', stepAr: 'إلزام الفريق ببطاقة ترحيب ومباركة مكتوبة بخط اليد في الاشتراك وعند أول إنجاز موثق.', stepEn: 'Adopt handwritten welcome + first-milestone celebration cards across onboarding.' },
      { id: 'gl-c5', stepAr: 'تثبيت فعالية مجتمعية شهرية (لقاء عملاء/ورشة/غداء) وإلغاء الإلغاء الصامت عبر Exit Interview إلزامية.', stepEn: 'Host monthly community member events and require brief Exit Interviews before closing accounts.' },
      { id: 'gl-c6', stepAr: 'مراجعة هيكل الباقات لتطبيق طبقات Wedding Cake الثلاث وإلغاء الاشتراكات المفتوحة غير المربحة.', stepEn: 'Refactor packages into the 3-tier Wedding Cake structure and replace unlimited giveaways.' },
    ],
    scripts: [
      {
        id: 'gl-sc1',
        contextAr: 'رسالة الـ 14 يوماً غير البيعية والإنذار المبكر عند تراجع الحضور/الاستخدام',
        contextEn: '14-Day Non-Sales Reach-Out & Early Engagement Drop Rescue Script',
        scriptAr:
          '«أهلاً [الاسم]، مفيش أي حاجة بيعية النهاردة—بس لاحظت في تقرير الأسبوع إن استخدامك/حضورك نزل عن وتيرتك الممتازة آخر أسبوعين وافتقدنا وجودك في الجروب. طمنّي كل شيء تمام في الشغل والبيت؟ ولو فيه أي عقبة صغيرة معطلاك، ابعتلي دلوقتي نظبطلك خطة الـ 15 دقيقة ترجعك للوتيرة بسهولة.»',
        scriptEn:
          '"Hey [Name], zero pitch today—I noticed on our mid-week pulse that your check-ins dipped below your usual awesome pace over the last 10 days and missed seeing you active. Just checking in personally: everything smooth with work and family? Let me know if any small friction popped up so we adjust your 15-minute track right now."',
      },
      {
        id: 'gl-sc2',
        contextAr: 'مكالمة مقابلة المغادرة لإنقاذ العميل أو سد الثغرة (Exit Interview)',
        contextEn: 'Empathetic Exit Interview Script (Rescue or Learn)',
        scriptAr:
          '«أستاذ [الاسم]، طلب الإلغاء وصلني وتم تنفيذه فوراً بكل احترام من غير أي تعقيد. قبل ما نقفل الملف بس، باعتباري مسؤولاً عن الجودة يهمني أسمع منك بصراحة تامة لمدة دقيقتين: هل الإيقاف بسبب ظرف شخصي/مادي مؤقت ولا فيه حاجة في متابعتنا أو النتيجة كان المفروض نعملها بشكل أفضل ليك؟ (ولو السبب وقت/ضغط: تحب نجمد الرصيد أو ننزل لباقة المتابعة الخفيفة بدل ما تخسر تقدمك؟)»',
        scriptEn:
          '"[Name], I processed your cancellation request immediately with zero friction. Because I own quality here, may I ask one brutally honest 2-minute question before closing your file: was leaving driven by a temporary external season, or is there something our team should have delivered better? (If temporary bandwidth/cash: would pausing or stepping down to our maintenance tier keep your progress intact?)"',
      },
    ],
  },
  {
    id: 'playbooks-roadmap',
    unitKey: 'hb-playbooks-roadmap',
    orderNum: '06',
    yearLabel: '2025 · 12 Playbooks + Stages 0–9',
    tabLabelAr: '12 Playbooks & Roadmap',
    tabLabelEn: '12 Playbooks & Roadmap',
    titleAr: 'الـ 12 دليل تنفيذي ($100M Playbooks) وخارطة الطريق من 0 إلى 100 مليون (Stages 0–9)',
    titleEn: 'The 12 $100M Playbooks (Lead, Sales, Delivery, Profit) & Scaling Stages 0–9',
    subtitleAr:
      'الكتيبات التنفيذية الـ 12 التي أطلقها أليكس مع فريقه في أغسطس 2025 مقسّمة على 4 أنظمة شركة كاملة + المراحل الـ 10 لتفادي تطبيق تكتيكات المرحلة 7 وأنت في المرحلة 1.',
    subtitleEn:
      'All 12 operational $100M Playbooks organized cleanly across Lead, Sales, Delivery, and Profit Systems—plus the strict 10-Stage Scaling Roadmap so you match today’s tactic to today’s stage.',
    northStarAr:
      'القاعدة الذهبية: الـ 70% من نجاح الإعلان في أول 3 ثوانٍ (Hook)، تحديد الميعاد السريع هو الإغلاق الحقيقي (<72 ساعة × 15 محاولة)، كل شركة تنمو حين تكتشف «نقطة التفعيل» (Activation Point)، وترفع أسعارها سنوياً دون تعهد بتثبيتها للأبد (No Grandfathering).',
    northStarEn:
      'North Star Law: 70% of ad win lives in the Hook; The Set IS the Close (<72h booking + 15 touches + nights/weekends); Delivery retention explodes once you pinpoint Activation Point; Profit surges via quarterly Fast Cash + 9-Word Emails + Annual Price Raises (never grandfather pricing).',
    proofMetrics: [
      { value: '4 Systems', labelAr: 'القيادة · المبيعات · التسليم · الأرباح (12 دليلاً)', labelEn: 'Lead · Sales · Delivery · Profit' },
      { value: '70% Hook', labelAr: 'وزن الهوك من نجاح الإعلان وتجميع 20×3×3 بنصف ساعة', labelEn: 'Hook Weight & Modular Ad Assembly' },
      { value: '<72h + 15×', labelAr: 'سرعة الحجز والمحاولات وفتح المساء والويك إند', labelEn: 'Speed-to-Book + Night/Weekend Slots' },
      { value: 'Stage 0→9', labelAr: 'خارطة الـ 10 مراحل لعدم القفز قبل تثبيت المرحلة', labelEn: '10-Stage Sequential Growth Map' },
    ],
    pillars: [
      {
        id: 'pr-p1',
        numberLabel: '01',
        titleAr: 'نظام التسويق والانتباه (Lead System: GOATed Ads, Hooks, Branding, Marketing Machine)',
        titleEn: 'Lead System (Playbooks 1–4): Ad Assembly, Awareness Hooks, Branding & Machine',
        taglineAr: 'صوّر 20–30 Hook واربطها بـ 2–3 Body و CTA لتنتج عشرات الإعلانات في 30 دقيقة',
        taglineEn: 'Modular Ad Assembly + Match Hooks to 5 Awareness Levels + Intentional Branding',
        essenceAr:
          'لا تصوّر إعلاناً واحداً كاملاً كل مرة؛ ابنِ «مصنع تجميع إعلانات» (Ad Assembly)، وطابق الهوك مع درجة وعي الجمهور، وابنِ براند بالربط المتكرر (Association) مع تحويل كل مكالمة وتقييم إلى دليل نجاح أسبوعي.',
        essenceEn:
          'Stop filming isolated one-off ads. Shoot 20–30 Hooks against 2–3 Bodies and 2–3 CTAs in 30 minutes, calibrate hooks to audience awareness, engineer Brand via Reach × Influence × Direction, and turn daily operations into a weekly Marketing Machine.',
        bulletsAr: [
          'GOATed Ads & Hooks: 70% من النجاح في الـ Hook؛ الجمهور الدافئ يريد عرضاً/دليلاً (Offer/Proof)، والبارد يريد وعد ← ألم ← فضول (Promise → Pain → Curiosity).',
          'Branding Playbook: البراند = الربط المتكرر (Association) × الوصول (Reach) × التأثير (Influence) × الاتجاه (Direction). لو أخطأت لا تختفِ: أغرق السوق بارتباطات ومحتوى إيجابي جديد.',
          'Marketing Machine: اجعل كل نقطة احتكاك مع العميل تفرز قصص نجاح وأدلة أسبوعية تتحول لإعلانات أوتوماتيكياً.',
        ],
        bulletsEn: [
          'GOATed Ads & Hooks: 70% weight in first 3–5s Hook; match warm buyers with Offer/Proof hooks and cold traffic with Promise -> Pain -> Curiosity.',
          'Branding Formula: Association × Reach × Influence × Direction; drown reputational mistakes in overwhelming waves of positive new value.',
          'Marketing Machine: Harvest weekly client wins, chats, and reviews straight from delivery into ads.',
        ],
      },
      {
        id: 'pr-p2',
        numberLabel: '02',
        titleAr: 'نظام المبيعات والإغلاق (Sales System: Lead Nurture, Closing & Proof Checklist)',
        titleEn: 'Sales System (Playbooks 5–7): "The Set Is The Close", Speed & Mirror Proof',
        taglineAr: 'عميلك يعمل من 9 إلى 5 ليجمع مالك—افتح مواعيد مبيعاتك ليلاً وفي الويك إند!',
        taglineEn: 'Book Within 72 Hours · Attempt 15 Touches in 3 Days · Open Evenings & Weekends',
        essenceAr:
          'حماس العميل الذي ملأ النموذج يموت خلال دقائق! نجاح المبيعات يُحسم قبل المكالمة بقاعدة «تحديد الميعاد هو الإغلاق» (The Set is the Close)، وبإثبات يحمل صورة العميل نفسه في المرآة.',
        essenceEn:
          'Form-fill excitement evaporates within minutes. Win the close before the call starts via relentless multi-channel speed, consumer-friendly calendar hours, and hyper-matched Before/After social proof.',
        bulletsAr: [
          'قاعدة الـ 72 ساعة والـ 15 محاولة: احجز الميعاد في نفس اليوم أو خلال 72 ساعة كحد أقصى عبر 15 لمسة (اتصال + SMS/واتساب + إيميل + فيديو قصير باسمه صباح يوم المكالمة).',
          'افتح أمسياتك وعطلة نهاية الأسبوع (Nights & Weekends): أنت تدفع إيجار 7 أيام، بينما موظفوك نائمون وقت فراغ المشتري بعد 5 مساءً!',
          'Proof Checklist: أقوى دليل يجمع «قبل وبعد» + «تشابه تام في ظروف المشتري» ليقول فوراً: «هذا يشبهني، إذن سينجح معي».',
        ],
        bulletsEn: [
          '72-Hour Booking + 15-Touch Nurture: Strike immediately across calls, texts, emails, and a personalized morning-of selfie video.',
          'Nights & Weekends Calendar Rule: Stop selling strictly 9–5 when buyers are stuck at their own jobs earning money to pay you.',
          'Proof Checklist: Pair Before/After deltas with mirror demographic match so skepticism collapses instantly.',
        ],
      },
      {
        id: 'pr-p3',
        numberLabel: '03',
        titleAr: 'نظام التسليم والاحتفاظ (Delivery System: Activation Point, Retention & LTV)',
        titleEn: 'Delivery System (Playbooks 8–9): Pinpointing Activation Point & LTV Engines',
        taglineAr: 'قارن من بقوا سنوات بمن غادروا في أول شهرين لتكتشف نقطة التفعيل الذهبية',
        taglineEn: 'Audit Multi-Year Veterans vs 60-Day Churners to Engineer Mandatory Activation',
        essenceAr:
          'لكل بيزنس فعل محدد أو نصر مبكر إذا حققه العميل الجديد في أيامه الأولى يظل سنوات، وإذا لم يفعله ينسحب خلال 60 يوماً. وظيفة الاستقبال (Onboarding) ليست الترحيب—بل إجباره بودّ على عبور نقطة التفعيل فوراً.',
        essenceEn:
          'Every company hides an empirical Activation Point—one specific behavior or early micro-win distinguishing multi-year retainers from 60-day dropouts. Rebuild all onboarding solely to sprint buyers across that threshold.',
        bulletsAr: [
          'تحليل الفجوة: استخرج بيانات قدامى العملاء وقارن أول 7–14 يوماً لمن استمر سنتين مقابل من غادر في 60 يوماً.',
          'أمثلة Activation Point: حجز أول مكالمة في 72 ساعة، أو نشر أول إعلان، أو خسارة أول 2 كيلو في الأسبوع الأول.',
          'صمّم جدول الاستقبال وجوائزه ليكون هدفه الوحيد عبور تلك النقطة بأسرع ما يمكن.',
        ],
        bulletsEn: [
          'Cohort Audit: Compare Week 1–2 actions of 2-year veterans vs 60-day cancels to isolate the causal trigger.',
          'Concrete Activation triggers: completing first audit in 72h, shipping first campaign, or logging first visible micro-win.',
          'Gamify and concierge-assist onboarding exclusively around crossing Activation Point fast.',
        ],
      },
      {
        id: 'pr-p4',
        numberLabel: '04',
        titleAr: 'نظام الكاش والتسعير (Profit System: Fast Cash, Pricing, Price Raise & Warranty Upsell)',
        titleEn: 'Profit System (Playbooks 10–12): Fast Cash, 9-Word Email, Warranty Upsell & Price Raises',
        taglineAr: 'ارفع سعرك سنوياً بلا تثبيت أبدي (No Grandfathering)، واستخرج سيولة فصلية من الأدفأ',
        taglineEn: 'Quarterly Fast Cash · Post-Yes 5–30% Warranty Upsell · Annual Price Raise Math',
        essenceAr:
          'أسرع أرباح شركتك ليست من إعلانات جديدة بل من 3 حركات نقدية فوق قاعدتك الحالية: حملات كاش ربع سنوية، إضافة ضمان/تأمين مدفوع بعد كلمة «نعم»، ورفع السعر السنوي المنضبط.',
        essenceEn:
          'Fastest pure-profit boosts require zero new ad platforms: run quarterly VIP Fast Cash promos to warm lists, sell a post-yes extended guarantee for +5–30%, and execute disciplined annual price hikes.',
        bulletsAr: [
          'Fast Cash & 9-Word Email: مرة كل ربع سنة، قدّم عرضاً بريميوم محدود المقاعد للأدفأ؛ ولإيقاظ قائمة نائمة أرسل إيميل الـ 9 كلمات: «[الاسم]، هل ما زلت مهتماً بتحقيق [نتيجة بـ 4 كلمات]؟».',
          'Guarantee / Warranty Upsell: فور موافقة العميل وقبل إغلاق الشاشة اعرض تأميناً/ضماناً ممتداً يرفع الفاتورة 5%–30% صافي ربح.',
          'Price Raise Playbook: (1) ممنوع تثبيت السعر للأبد (No Grandfathering)، (2) اختبر الزيادة على الجداد أولاً، (3) طبقها سنوياً عبر Price Raise Letter (رفع 25% يتحمل حتى 20% خسارة عملاء مع كاش أكبر وجهد أقل!).',
        ],
        bulletsEn: [
          'Fast Cash & 9-Word Email: Quarterly scarce VIP offers to warm buyers + crisp check-in: "[Name], still looking to achieve [4-word result]?"',
          'Warranty / Guarantee Upsell: Immediately post-"Yes", offer extended protection/warranty adding 5–30% high-margin lift.',
          'Price Raise Laws: Never grandfather forever; prove new rate on new clients first; deploy annual Price Raise Letters (25% raise survives 20% churn with higher cash & lighter workload).',
        ],
      },
      {
        id: 'pr-p5',
        numberLabel: '05',
        titleAr: 'خارطة الـ $100M الكاملة من الصفر إلى 100 مليون (Stages 0–9) ومعيار ACA الدافئ',
        titleEn: 'The 10-Stage $100M Scaling Roadmap (Stages 0–9) + ACA Warm Benchmarks',
        taglineAr: 'لا تسرق تكتيكات المرحلة 7 وأنت لم تثبت المرحلة 1 بعد!',
        taglineEn: 'Match Every Move to Your Exact Stage · Never Deploy Stage-7 Plays at Stage 1',
        essenceAr:
          'أكثر أسباب احتراق الشركات أن صاحب المرحلة 1 يحاول بناء إدارات معقدة وتخصصات المرحلة 8 بدلاً من إتقان العرض والقناة الواحدة. اتبع السلم بالترتيب وطبّق معادلة ACA في تواصلك الدافئ.',
        essenceEn:
          'Founders crash when importing Stage-7 corporate org charts into a Stage-1 business still searching for product-offer fit. Climb Stages 0–9 strictly in order while tracking warm outreach ratios via ACA.',
        bulletsAr: [
          'المراحل 0–4: Stage 0 Improvise (ارتجل مجاناً لتتعلم التسليم) ← Stage 1 Monetize (أول عملاء بفلوس بشهادات النجاح) ← Stage 2 Advertise (شغّل قناة Core Four واحدة بانتظام) ← Stage 3 Stabilize (ثبّت التشغيل والـ Retention) ← Stage 4 Prioritize (حل عنق الزجاجة الوحيد).',
          'المراحل 5–9: Stage 5 Productize (كتابة SOPs ليعمل الفريق مثلك) ← Stage 6 Optimize (ضبط Money Models و LTV/CAC) ← Stage 7 Categorize (إدارات وقيادات) ← Stage 8 Specialize (فصل Setters/Closers/AM) ← Stage 9 Capitalize (خطوط جديدة واستحواذات).',
          'أرقام ACA للتواصل الدافئ: Acknowledge + Compliment + Ask؛ معيار أليكس: كل 100 رسالة دافئة ← 20 رداً ← 4 عروض مجانية ← 1 عميل مدفوع (500/أسبوع بعرض $400 = $104,000/سنة بلا إعلان).',
        ],
        bulletsEn: [
          'Stages 0–4: 0 Improvise (learn delivery free) -> 1 Monetize (first paid buyers) -> 2 Advertise (1 steady Core Four channel) -> 3 Stabilize (lock retention) -> 4 Prioritize (fix single #1 bottleneck).',
          'Stages 5–9: 5 Productize (SOPs) -> 6 Optimize (Money Models & LTV/CAC) -> 7 Categorize (departments) -> 8 Specialize (Setters/Closers/AMs) -> 9 Capitalize (multi-line & M&A).',
          'ACA Warm Ratios: Acknowledge + Compliment + Ask; benchmark per 100 warm reaches = 20 replies -> 4 free takes -> 1 buyer (500/wk @ $400 = $104k/yr w/ $0 ad spend).',
        ],
      },
    ],
    stories: [
      {
        id: 'pr-s1',
        titleAr: 'مصنع الإعلانات في أقل من 30 دقيقة (20–30 Hook × 2–3 Body × 2–3 CTA)',
        titleEn: 'Modular Ad Assembly: Generating Dozens of Tested Ads Under 30 Minutes',
        metricAr: '70% وزن الهوك · 20–30 هوك تُنتج 120+ نسخة إعلانية',
        metricEn: '70% Hook Weight · 20–30 Hooks Yield 120+ Variations',
        storyAr:
          'بدل إضاعة يوم كامل لتصوير فيديو إعلاني واحد ثم صدمة فشله، فصلت فرق أليكس في Acquisition.com كل إعلان إلى 3 قطع: صوّر 20 إلى 30 افتتاحية مختلفة (Hooks) في ربع ساعة واربطها بـ 2-3 نصوص أساسية و2-3 دعوات للتحرك، وابقِ الهوك دافئاً بالعرض لمتابعيك أو بالوعد والألم للجمهور البارد.',
        storyEn:
          'Instead of spending a whole day filming one monolithic ad, Acquisition.com’s Ad Assembly splits creatives into 20–30 rapid 5-second Hooks paired across 2–3 Bodies and CTAs in <30 minutes—calibrated strictly to audience awareness.',
        takeawayAr: 'إذا لم تتغير نتائج إعلاناتك، غيّر الـ Hook وحده قبل إعادة إنتاج الكورس أو صفحة الهبوط.',
        takeawayEn: 'When ad economics dip, iterate 20 fresh Hooks first before tearing down your body copy or VSL.',
      },
      {
        id: 'pr-s2',
        titleAr: 'قصة ساعات المبيعات بليل وفي الويك إند (أنت تدفع الإيجار 7 أيام!)',
        titleEn: 'The Night & Weekend Calendar Unlock ("Rent Is 7 Days, Clients Work 9–5")',
        metricAr: '72 ساعة إغلاق + 15 محاولة متابعة + مواعيد مسائية',
        metricEn: '72h Booking Ceiling · 15-Touch Sequence · Evening Slots',
        storyAr:
          'سخر أليكس من أصحاب الشركات الذين يفتحون مبيعاتهم من 9 إلى 5 خمسة أيام فقط: «أنت تدفع إيجاراً ورواتب 7 أيام في الأسبوع، بينما عملاؤك في مكاتبهم من 9 إلى 5 يكسبون المال ليدفعوه لك!» بمجرد فتح مواعيد ليلية وفي عطلة نهاية الأسبوع وإرسال 15 محاولة في أول 3 أيام مع فيديو قصير باسم العميل صباح يوم المكالمة، قفزت نسبة الحضور والإغلاق قفزة هائلة.',
        storyEn:
          'Hormozi exposed the absurdity of 9–5 B2C/SMB sales desks: paying 7-day rent while locking doors the exact hours buyers actually get off work to take calls. Opening nights/weekends plus 15 touches over 72h and a personal morning selfie video shattered no-show rates.',
        takeawayAr: 'اجعل مواعيد الحجز متاحة وقت فراغ المشتري لا وقت راحة موظفيك، وأرسل فيديو صباح المكالمة.',
        takeawayEn: 'Staff sales availability around buyer free time—not employee convenience—and send morning personalized videos.',
      },
      {
        id: 'pr-s3',
        titleAr: 'الرياضيات الصارمة لـ Price Raise: رفع 25% يربح حتى لو رحل 20%',
        titleEn: 'Annual Price Raise Math: Raising 25% Wins Even After 20% Attrition',
        metricAr: '+25% سعر مع -20% عملاء = نفس الإيراد بمجهود أقل 20% وصافي ربح أعلى!',
        metricEn: '+25% Price vs -20% Churn = Same/Higher Cash with 20% Less Fulfillment Load',
        storyAr:
          'أثبت أليكس في كتيب Price Raise بالورقة والقلم لماذا يخاف أصحاب الشركات من رفع السعر بلا سبب: عند هامش طبيعي، زيادة السعر 25% تتحمل مغادرة 20% من العملاء وتخرج رغم ذلك بكاش مساوٍ أو أكبر وصافي ربح أعلى لأن تكاليف تشغيل الـ 20% الراحلين اختفت، شرط ألا تَعِد القدامى بتثبيت السعر للأبد، وأن تختبر الزيادة على الجداد أولاً ثم تبلغ القدامى بـ Price Raise Letter راقٍ.',
        storyEn:
          'Through the Price Raise Playbook, Hormozi proved financially why owners panic unnecessarily over hikes: a 25% lift sustains 20% attrition (1.25 × 0.80 = 1.00 revenue) while dropping fulfillment costs by 20%—creating far higher net margin as long as you test on new buyers first and never promise lifetime grandfathering.',
        takeawayAr: 'التضخم يأكل هامشك كل سنة؛ ارفع سعرك سنوياً بخطاب راقٍ لاختبار القيمة الحقيقية.',
        takeawayEn: 'Inflation erodes static pricing yearly; run annual disciplined raises tested on new cohorts first.',
      },
    ],
    checklist: [
      { id: 'pr-c1', stepAr: 'تصوير دفعة 20 Hook مختلفاً هذا الأسبوع وربطها بـ 2 Body و 2 CTA لتشغيل مصنع الإعلانات بنصف ساعة.', stepEn: 'Batch-record 20 Hooks paired with 2 Bodies + 2 CTAs in one 30-minute Ad Assembly sprint.' },
      { id: 'pr-c2', stepAr: 'ضبط قواعد الـ Lead Nurture: حجز < 72 ساعة + 15 لمسة أول 3 أيام + فيديو شخصي صباح المكالمة + فتح ساعات مسائية/ويك إند.', stepEn: 'Enforce <72h booking, 15 touches in 72h, personalized morning-of video, and evening/weekend calendar coverage.' },
      { id: 'pr-c3', stepAr: 'تدقيق ملفات قدامى العملاء لتحديد «نقطة التفعيل» (Activation Point) وإعادة توجيه Onboarding نحوها.', stepEn: 'Audit multi-year vs 60-day churners to isolate your Activation Point and aim onboarding strictly at it.' },
      { id: 'pr-c4', stepAr: 'تجهيز حملة Fast Cash ربع سنوية + اختبار «إيميل الـ 9 كلمات» على 100 عميل محتمل متوقف.', stepEn: 'Draft one quarterly VIP Fast Cash play and send the 9-Word Revival Email to 100 stalled leads.' },
      { id: 'pr-c5', stepAr: 'تركيب إضافة Warranty/Guarantee Upsell (+5%–30%) بعد موافقة الشراء وتقييم زيادة السعر السنوية.', stepEn: 'Test a post-"Yes" 5–30% Warranty Upsell and schedule your annual Price Raise rollout (new buyers first).' },
      { id: 'pr-c6', stepAr: 'تحديد مرحلتك الدقيقة في Scaling Roadmap (0–9) ومنع فريقك من استيراد تعقيدات مراحل أعلى من مرحلتك.', stepEn: 'Pinpoint your exact Scaling Stage (0–9) and ban premature tactics from higher stages.' },
    ],
    scripts: [
      {
        id: 'pr-sc1',
        contextAr: 'إيميل/رسالة الـ 9 كلمات لإحياء القائمة النائمة + ترقية الضمان بعد كلمة «نعم»',
        contextEn: '9-Word Revival Message + Post-"Yes" Extended Warranty Upsell Script',
        scriptAr:
          '【إيميل الـ 9 كلمات】:\n«أحمد، هل ما زلت مهتماً بمضاعفة مبيعات العيادة في 60 يوماً؟»\n\n【ترقية الضمان بعد كلمة نعم (+15–25%)】:\n«ممتاز جداً ومبروك البداية يا أستاذ أحمد! قبل ما نقفل فاتورة التأسيس: فيه خيار اختياري بيختاره 40% من شركائنا وهو (تغطية الضمان الممتد واستبدال الأولوية 12 شهراً) بإضافة 18% فقط—لو احتجت أي إعادة ضبط أو دعم إضافي طوال السنة بتكون مغطى 100% بدون أي مصاريف مستقبلية. تحب نضيف حماية السنة الكاملة للطلب؟»',
        scriptEn:
          '[9-Word Revival]:\n"Ahmed, are you still looking to double clinic revenue in 60 days?"\n\n[Post-"Yes" Extended Warranty Upsell (+18%)]:\n"Awesome—welcome aboard! Before finalizing your invoice, 40% of partners opt to add our 12-Month Priority Replacement & Outcome Warranty for just +18%: if anything shifts in your team or market all year, every recalibration is 100% covered with zero extra fees. Want me to include full-year coverage on this order?"',
      },
      {
        id: 'pr-sc2',
        contextAr: 'خطاب رفع السعر السنوي باحترام وشفافية (Annual Price Raise Letter — No Grandfathering)',
        contextEn: 'Annual Price Raise Letter Script (Transparency + Value Cushion)',
        scriptAr:
          '«شركاءنا الكرام، هدفنا الأول هو أن تبقى جودة نتائجكم وسرعة استجابة فريقنا في أعلى مستوى دون أي تنازل. بناءً على الاستثمارات الجديدة في فريق التنفيذ والأدوات التي رفعَت متوسط نتائجكم خلال العام، سيصبح السعر الرسمي للعملاء الجدد [السعر الجديد] ابتداءً من الشهر القادم.\n\nولأنكم شركاء نجاحنا السابقين، سنُثبّت لكم السعر السابق لشهرين إضافيين تكريماً لثقتكم، على أن يبدأ التعديل التدريجي لحسابكم بقيمة [نصف الزيادة أو السعر المحدث] يوم [التاريخ] مع إضافة [ميزة أو تقرير شهري مجاني]. شكراً لثقتكم ومكملين معاً لأرقام أكبر.»',
        scriptEn:
          '"Valued partners—our #1 commitment is never letting inflation erode the speed or quality of your results. After expanding senior delivery capacity and upgrading tools this year, our standard rate for all new clients moves to [New Price] next month.\n\nBecause of your early partnership, we are honoring your legacy rate for 60 extra days before transitioning cleanly to [Updated Rate] on [Date]—alongside adding [high-value low-cost bonus]. Thank you for building alongside us."',
      },
    ],
  },
];
