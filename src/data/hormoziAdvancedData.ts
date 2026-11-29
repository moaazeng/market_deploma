import {
  VslTemplate,
  DmScenarioTemplate,
  MicroPricingPlay,
  Part10TurnaroundCase,
  Part11CaseStudy,
  Part11InversionCard,
  Part12CrisisItem,
  Part12Commandment,
} from '../types/hormozi';

/* ================= PART 7 DATA ================= */
export const part7VslTemplates: VslTemplate[] = [
  {
    key: 'b2b',
    labelEn: 'B2B Agency / Service / Freelancer',
    labelAr: 'خدمات شركات / وكالة / فريلانسر',
    en:
      '1. [Pain Hook]: "If you own a clinic or service company and are sick of paying for ads that only bring price-shoppers who ghost, watch the next 4 minutes."\n' +
      '2. [Degrade Alternatives]: "You probably tried posting agencies selling likes or hired unscripted reps — the flaw wasn\'t you, it was missing a buyer-qualification filter."\n' +
      '3. [New Mechanism]: "We install a 3-step engine (Smart Gift + VSL Pre-Sell + 60-Sec Speed-to-Lead) so buyers arrive educated and ready."\n' +
      '4. [Crush No Time]: "Built done-for-you in 14 days taking under 20 minutes/week from your team."\n' +
      '5. [Proof + Guarantee]: "Dr. Kareem & 40+ clinics scaled 3x — backed by a zero-risk performance shield."\n' +
      '6. [Confident CTA]: "Click below, fill the 60-second intake, and lock your launch call now."',
    ar:
      '1. [الخطّاف والألم]: "لو إنت صاحب شركة خدمات أو عيادة، وزهقت من دفع فلوس لإعلانات تجيبلك ناس تسأل (بكام؟) وتختفي.. اسمع الـ 4 دقايق دول."\n' +
      '2. [تدمير البدائل]: "أكيد جربت شركات سوشيال ميديا بتبيعلك بوستات ولايكات، أو عيّنت موظفين ومجابتش نتايج.. المشكلة إنك مكنتش بتستخدم نظام فلترة."\n' +
      '3. [الآلية الجديدة]: "إحنا بنستخدم نظام الـ 3 خطوات (الهدية الذكية + الـ VSL + الرد في 60 ثانية) اللي بيخلي العميل يجيلك وهو فاهم السعر ومستعد يدفع."\n' +
      '4. [ربط الألم وكسر الاعتراض]: "عشان عارف إنك مشغول، إحنا بنبنيلك النظام كامل جاهز في 14 يوم من غير ما تضيع ساعة من وقتك."\n' +
      '5. [الإثبات + الضمان]: "دكتور فلان وشركة كذا زادوا 3x بنفس النظام، وبنضمنلك [X] نتيجة وإلا هنكمل شغل معاك مجاناً."\n' +
      '6. [أمر واضح]: "اضغط الزرار تحت، املى الاستمارة في 60 ثانية، وخلينا نبدأ حالاً."',
  },
  {
    key: 'course',
    labelEn: 'Course / Coaching / Consulting',
    labelAr: 'كورس / كوتشينج / استشارات',
    en:
      '1. [Bleeding-Neck Pain]: "Why do 85% of online course buyers never finish video #3 or make a single pound? Because info alone never creates execution."\n' +
      '2. [True Root]: "You didn\'t need more theory videos — you needed weekly accountability, plug-and-play templates, and 20-min action sprints."\n' +
      '3. [Implementation Protocol]: "Our 6-week cohort gives daily micro-tasks, 1-on-1 feedback, and live deal teardowns."\n' +
      '4. [Crush Tried Before]: "Even if you burned money before, our Commitment Guarantee keeps you protected."\n' +
      '5. [Proof + CTA]: "Inspect the 40+ student results below and lock your seat before this cohort closes."',
    ar:
      '1. [الخطّاف]: "ليه 85% من اللي بيشتروا كورسات أونلاين مبيطبقوش حاجة ومبيكسبوش جنيه واحد؟ عشان المعلومات لوحدها مش كفاية."\n' +
      '2. [السبب الحقيقي]: "اللي كان ناقصك مش فيديوهات زيادة، اللي ناقصك متابعة أسبوعية + قوالب جاهزة تطبقها في 20 دقيقة."\n' +
      '3. [الحل]: "عملنا معسكر الـ 6 أسابيع: بتاخد خطة يومية، مراجعة فردية لشغلك، ومجتمع يشجعك لحد ما توصل لأول نتيجة."\n' +
      '4. [كسر الاعتراض]: "ولو بتقول جربت قبل كده ومنفعش، إحنا حطينالك ضمان الالتزام: لو طبقت وموصلتش، بتاخد فلوسك تاني."\n' +
      '5. [الإثبات والختام]: "شوف نتائج الـ 40 متدرب اللي قبلك تحت، ودوس اشترك في الدفعة الجديدة قبل ما الأماكن تقفل."',
  },
  {
    key: 'local',
    labelEn: 'Clinic / Gym / Local Business',
    labelAr: 'عيادة / جيم / بيزنس محلي',
    en:
      '1. [Local Callout]: "If you live in [City] and want [Transformation] without crash diets or fake discounts, listen closely."\n' +
      '2. [Anti-Discount]: "Cheap gyms give you a 50% coupon then abandon you on Day 2 — that is why motivation dies."\n' +
      '3. [Win Your Money Back]: "Join our 42-Day Guided Challenge with custom meal plans and daily WhatsApp coaching — hit your goal and convert 100% into annual credit."\n' +
      '4. [Scarcity CTA]: "We cap intake at 15 new members weekly so coaching stays elite — claim your spot now."',
    ar:
      '1. [نداء محلي]: "لو عايش في [المدينة] ونفسك [تخس 8 كيلو / تصلح سنانك] من غير تعقيد ولا وعود كدابة، ركز معايا."\n' +
      '2. [كسر البدائل]: "الجيمات والعيادات العادية بيدوك خصم رخيص ويسيبوك لوحدك تاني يوم.. عشان كده بطلت."\n' +
      '3. [العرض المغناطيسي]: "إحنا عملنا تحدي الـ 42 يوم بالضمان الكامل: خطة أكل وتمارين على مقاسك + متابعة يومية بالواتساب، ولو التزمت بتكسب اشتراكك رصيد ليك."\n' +
      '4. [دعوة محدودة]: "بنستقبل 15 حالة جديدة بس كل أسبوع عشان المتابعة تفضل ممتازة.. اضغط احجز مكانك دلوقتي."',
  },
];

export const part7DmScenarios: DmScenarioTemplate[] = [
  {
    key: 'howmuch',
    labelEn: '"How much does it cost?"',
    labelAr: '"بكام السعر لو سمحت؟"',
    en: '"Happy to share exact pricing! Since packages vary based on what you actually need so you never overpay, quick 10-sec question: what is the #1 outcome you want to hit in the next 60 days?"',
    ar: 'أهلاً يا [الاسم] منورنا! الباقات عندنا بتتحدد على حسب وضعك الحالي عشان متدفعش في حاجة مش محتاجها.\nسؤال سريع في 10 ثواني: إيه أكتر هدف أو نتيجة نفسك توصلها خلال الشهرين الجايين؟',
  },
  {
    key: 'nocall',
    labelEn: '"Send details here, no time for calls"',
    labelAr: '"ابعتلي التفاصيل هنا مش فاضي لمكالمات"',
    en: '"Totally respect your calendar — I hate pointless calls too! Let us keep it right here in text. Just so I send the right tier and not generic fluff, what have you already tried so far?"',
    ar: 'مقدر وقتك جداً وأنا كمان مبحبش المكالمات الطويلة اللي من غير فايدة! خلينا هنا في الشات عادي جداً.\nبس عشان مبعتلكش كلام عام، قولي في كلمتين: إيه اللي معطلك حالياً في [الموضوع] وإيه اللي جربته قبل كده؟',
  },
  {
    key: 'ghost',
    labelEn: 'Sent price/question & got ghosted (Seen)',
    labelAr: 'بعتله السعر أو السؤال واختفى (Seen!)',
    en: '"Hey [Name], did you get eaten by a shark or just buried in meetings? 😄 Totally fine either way — still aiming to fix [Pain] this month?"',
    ar: 'أهلاً يا [الاسم]، طمني عليك أكلتك زحمة الشغل ولا لسه موجود؟ 😄\nلو لسه مهتم نحل [المشكلة] الشهر ده قولي أبعتلك الخلاصة، ولو أجلت الموضوع طمني بس عشان مزعجكش!',
  },
  {
    key: 'justlook',
    labelEn: '"Just browsing / asking for later"',
    labelAr: '"أنا بس بستفسر / بتفرج"',
    en: '"Appreciate the honesty! Most of our best clients started out browsing. Out of curiosity, what specific line in our post caught your attention today?"',
    ar: 'على راسي يا فندم، مبسوط بصراحتك! أغلب عملائنا بدأوا باستفسار سريع زيك كده.\nبس من باب الفضول، إيه أكتر حاجة شدت انتباهك في البوست أو الفيديو وخلتك تبعت؟',
  },
];

export const part7MicroPricingPlays: MicroPricingPlay[] = [
  {
    id: 'mp1',
    pct: 8.3,
    defaultChecked: true,
    titleEn: 'Play #1: 28-Day Billing Cycle (+8.3%)',
    titleAr: 'Play #1: دورة الفوترة كل 28 يوم (+8.3%)',
    descEn: 'Bill every 4 weeks instead of calendar monthly — collects 13 cycles/year cleanly instead of 12.',
    descAr: 'بدل كل شهر، خلي الاشتراك كل 4 أسابيع (28 يوم) ← بتحصل 13 دفعة في السنة بدل 12 من غير ما العميل يزعل!',
  },
  {
    id: 'mp2',
    pct: 12,
    titleEn: 'Play #2: Backup Payment Method Incentive (+12% LTV Protection)',
    titleAr: 'Play #2: وسيلة دفع احتياطية (+12% حماية LTV)',
    descEn: 'Waive 3% processing fee only when clients add a backup card/wallet — eliminates involuntary card-expiry churn.',
    descAr: 'اعفي العميل من رسوم 3% لو أضاف وسيلة دفع احتياطية! ده بيوقف التسرّب غير المقصود عند انتهاء الكارت.',
  },
  {
    id: 'mp3',
    pct: 14,
    titleEn: 'Play #3: Never Absorb Taxes & Shipping (+14%)',
    titleAr: 'Play #3: عدم امتصاص الضرائب والرسوم (+14%)',
    descEn: 'Itemize VAT, bank fees, and courier costs separately instead of swallowing them silently out of margin.',
    descAr: 'أوعى تشيل ضريبة القيمة المضافة أو مصاريف الشحن والبنك من جيبك! افصلها في الفاتورة بوضوح ("+ الضريبة").',
  },
  {
    id: 'mp4',
    pct: 10,
    titleEn: 'Play #4: Annual Inflation Clause + Annual Prepay (+10%)',
    titleAr: 'Play #4: بند الزيادة السنوية + الدفع المقدم (+10%)',
    descEn: 'Include 5–15% annual contract adjustment + "Pay 10 Months, Get 2 Free" upfront annual cash injection.',
    descAr: 'بند زيادة 5–15% سنوياً لمواكبة التضخم + عرض "ادفع 10 شهور وخد شهرين مجاناً" عشان تاخد كاش السنة النهاردة!',
  },
];

/* ================= PART 8 HEADLINES & DEAL CHECKS ================= */
export const part8Headlines: Record<'agency' | 'fitness' | 'saas', { labelEn: string; labelAr: string; badEn: string; badAr: string; goodEn: string; goodAr: string }> = {
  agency: {
    labelEn: 'Marketing Agency Headline',
    labelAr: 'عنوان شركة تسويق',
    badEn: 'Weak (What YOU Do): "Full-service creative digital agency offering social media management and ads."',
    badAr: 'عنوان ضعيف (بيوصف شغلك إنت): "وكالة متخصصة في إدارة حسابات السوشيال ميديا وتصميم الإعلانات باحترافية."',
    goodEn: 'Hormozi (What THEY Get): "Clinic Owners: Get 20 Pre-Qualified Patients in 30 Days Without Recording Videos or Paying Retainer If We Miss."',
    goodAr: 'عنوان هورموزي (بيوصف مكسب العميل): "لأصحاب العيادات: نجيبلك 20 مريض جاهز للحجز في 30 يوم من غير ما تفتح كاميرا أو تدفع إدارة لو موصلناش!"',
  },
  fitness: {
    labelEn: 'Coach / Gym Headline',
    labelAr: 'عنوان مدرب / جيم',
    badEn: 'Weak (What YOU Do): "Offering personalized workout coaching and nutrition plans for all levels."',
    badAr: 'عنوان ضعيف (بيوصف شغلك إنت): "نقدم برامج تدريبية وخطط تغذية شاملة للمبتدئين والمحترفين."',
    goodEn: 'Hormozi (What THEY Get): "Drop 8 kg of Fat in 42 Days Eating Family Home Meals — Or Get 100% Back."',
    goodAr: 'عنوان هورموزي (بيوصف مكسب العميل): "انزل 8 كيلو دهون في 42 يوم وإنت بتاكل أكل البيت.. ولو التزمت ومحصلتش على النتيجة خد فلوسك كاملة!"',
  },
  saas: {
    labelEn: 'SaaS / Software Headline',
    labelAr: 'عنوان برنامج / تطبيق',
    badEn: 'Weak (What YOU Do): "Cloud-based CRM and AI messaging automation suite for businesses."',
    badAr: 'عنوان ضعيف (بيوصف شغلك إنت): "منصة سحابية لإدارة المبيعات وأتمتة رسائل العملاء بالذكاء الاصطناعي."',
    goodEn: 'Hormozi (What THEY Get): "Reply to Every WhatsApp Lead in 15 Seconds While You Sleep & Triple Booked Appointments."',
    goodAr: 'عنوان هورموزي (بيوصف مكسب العميل): "رد على كل عميل واتساب في 15 ثانية (حتى وإنت نايم) وحول الاستفسارات لمواعيد مؤكدة بمضاعفة 3x!"',
  },
};

export const part8DealChecklist = [
  { id: 'dc1', pts: 20, textEn: 'Proven unit economics (LTV at least 3x CAC)', textAr: 'اقتصاديات وحدة رابحة (LTV أكبر بـ 3 مرات من CAC)' },
  { id: 'dc2', pts: 20, textEn: 'Clean P&L & cash books separated from personal spending', textAr: 'حسابات مالية واضحة ونضيفة (فصل مصاريفك الشخصية عن الشركة)' },
  { id: 'dc3', pts: 20, textEn: 'Delivery team runs on documented SOPs (not founder-dependent)', textAr: 'فريق تنفيذ شغال بـ SOPs والشركة مبتقفش على وجودك 100%' },
  { id: 'dc4', pts: 20, textEn: 'Written partnership & equity vesting agreement', textAr: 'عقد شراكة مكتوب وواضح (من يملك ماذا ولو حد مشي إيه يحصل)' },
  { id: 'dc5', pts: 20, textEn: 'Repeatable acquisition channel returning >=3x ad spend', textAr: 'قناة عملاء متوقعة (تحط جنيه إعلانات يرجع 3 جنيه)' },
];

/* ================= PART 9 DATA ================= */
export const part9SpclPillars = [
  { code: 'S', titleEn: 'Status', titleAr: 'المكانة', descEn: 'Demonstrably hold outcomes/access others desire so buyers look up with respect.', descAr: 'إنك تدير بيزنس شغال فعلاً أو معاك نتائج يبحث عنها الآخرون.' },
  { code: 'P', titleEn: 'Power (Most Critical!)', titleAr: 'القوة (الأهم!)', descEn: 'Say-Do Correspondence: give free actionable steps → audience executes & profits → instant trust.', descAr: 'نصيحتك المجانية تتنفذ وتجيب فلوس فعلاً ← لما تقول "اشتري"، يثقوا 100%.' },
  { code: 'C', titleEn: 'Credibility', titleAr: 'المصداقية', descEn: 'Third-party validation: press, verified numbers, Google reviews, live client screenshots.', descAr: 'إثبات خارجي: صحافة، أرقام موثقة، تقييمات وعملاء حقيقيين يشهدوا.' },
  { code: 'L', titleEn: 'Likeness', titleAr: 'التشابه', descEn: 'Show past struggles, failures, and origin scars so buyers think "they are just like me".', descAr: 'احكي بداياتك الصعبة وغلطاتك عشان العميل يحس إنك شبهه ومعدي بنفس ظروفه.' },
];

export const part9Landmines = [
  { id: 0, labelEn: '1. Stuck in "learning mode" for months without pitching', labelAr: '1. لسه في "وضع التعلم" بقالي شهور ومبدأتش أبيع', antidoteEn: 'Set a hard 7-day launch deadline. If you have zero clients by Day 7, fix your outreach — not another course.', antidoteAr: 'الترياق = حدد تاريخ إطلاق حاسم خلال 7 أيام! لو مجبتش عميل، غير طريقة تواصلك مش الكورسات.' },
  { id: 1, labelEn: '2. Obsessing over website, logo & Instagram before client #1', labelAr: '2. مشغول في عمل موقع ولوجو قبل أول عميل', antidoteEn: 'A website before client #1 is procrastination wearing a suit. Close via WhatsApp/Zoom first; build the site from client #3.', antidoteAr: 'الترياق = الموقع قبل أول عميل هو مماطلة لابسة لوجو! بيع بالواتساب الأول وابني الموقع من فلوس العميل التالت.' },
  { id: 2, labelEn: '3. Trying to sell to everybody instead of one niche', labelAr: '3. بحاول أبيع للجميع ومش راضي أحدد تخصص واحد', antidoteEn: 'Riches are in the niches. Pick ONE painful, cash-rich avatar today and dominate them first.', antidoteAr: 'الترياق = الثروة في التخصص! اختار فئة واحدة عندها وجع واضح وفلوس النهاردة وكلمهم هم بس.' },
  { id: 3, labelEn: '4. Waiting for 100% perfection before shipping', labelAr: '4. مستني العرض أو الفيديو يبقى مثالي 100%', antidoteEn: 'The market fixes Draft #1 in a week faster than your brain will in a year. Ship messy today.', antidoteAr: 'الترياق = السوق هيصلحلك عرضك في أسبوع أسرع من دماغك في سنة! انشر المسودة النهاردة.' },
  { id: 4, labelEn: '5. Busy all day yet zero revenue movement', labelAr: '5. يومي زحمة ومضغوط بس مبيعاتي مبتزيدش', antidoteEn: 'Ask every evening: did today move a paying client closer? Cut non-revenue busywork immediately.', antidoteAr: 'الترياق = اسأل نفسك كل يوم: هل قربت النهاردة من عميل يدفع فلوس؟ أي حاجة غير كده مش أولوية.' },
  { id: 5, labelEn: '6. Handshake verbal deals or partnerships without written contracts', labelAr: '6. مضيت اتفاق أو شراكة شفهية من غير عقود مكتوبة', antidoteEn: 'Write clear equity, KPI, and exit rules on paper before splitting a single pound — no matter how close the friend.', antidoteAr: 'الترياق = اكتب اتفاق واضح بالمسؤوليات والنسب قبل ما تدخل شريك، مهما كان صاحبك!' },
];

/* ================= PART 10 TURNAROUNDS ================= */
export const part10Turnarounds: Part10TurnaroundCase[] = [
  {
    key: 'cash',
    labelEn: '1. Lying P&L (8 Mo → 11 Wks Cash)',
    labelAr: '1. شركة الـ P&L الكداب (8 شهور ← 11 أسبوع)',
    titleEn: 'The Lying P&L Trap: Thought They Had 8 Months Runway — Actually 11 Weeks From Zero',
    titleAr: 'فخ قائمة الأرباح الكاذبة: ظنوا أن معهم 8 أشهر — والحقيقة 11 أسبوعاً للإفلاس',
    stuckEn: 'Founder saw profitable paper P&L showing 8 months runway and kept spending carelessly without watching cash collection timing.',
    stuckAr: 'صاحب الشركة كان مطمن عشان قائمة P&L الورقية بتقول إنه كسبان وعنده تغطية 8 شهور، فكان بيصرف عادي ومش مركز في التحصيل.',
    fixEn: 'Acquisition.com mapped real bank cash-in vs payroll/vendor cash-out: discovered 11 weeks until bankruptcy and flipped collections to prepay upfront.',
    fixAr: 'فريق Acquisition.com عمل خريطة التدفق النقدي الفعلي (اللي دخل البنك ضد اللي طالع) فاكتشف إن فاضل 11 أسبوع والكاش يخلص!',
    resEn: 'Result: Saved the company in days by switching to upfront cash collection and deferring non-urgent capex via Bear/Base/Bull.',
    resAr: 'النتيجة: أنقذوا الشركة فوراً بتحويل التحصيل لكاش مقدم وتأجيل المصاريف غير العاجلة باستخدام Bear/Base/Bull!',
  },
  {
    key: 'emails',
    labelEn: '2. 20 Perfect → 2,000 Emails/Day',
    labelAr: '2. شركة الـ 2,000 إيميل يومياً',
    titleEn: 'B2B Outbound Pivot: From 20 "Handcrafted" Emails to 2,000 Automated Sends Daily',
    titleAr: 'تحوّل الـ B2B: من 20 إيميل "مفصلين يدوياً" إلى 2,000 إيميل يومياً بالأتمتة',
    stuckEn: 'Sales reps wasted hours hyper-personalizing tiny batches of cold emails and blamed "a dead market" when bookings stalled.',
    stuckAr: 'فريق المبيعات كان بيضيع ساعات في تخصيص 20 إيميل بس ومع قلة الردود افتكروا إن السوق واقف.',
    fixEn: 'Hormozi enforced $100M Leads Volume Strategy: automated sending 2,000 clean value-first emails/day.',
    fixAr: 'هورموزي طبق قاعدة الحجم (Volume Strategy): أتمتة الإرسال لـ 2,000 إيميل يومياً بعرض واضح وبسيط.',
    resEn: 'Result: Even with lighter personalization per email, pure volume unlocked predictable daily booked sales calls.',
    resAr: 'النتيجة: الحجم الضخم ولّد تفاعل مستمر ومكالمات بيع ثابتة يومياً من غير أعذار!',
  },
  {
    key: 'ibc',
    labelEn: '3. IBC Global & Agency Alignment',
    labelAr: '3. شركة IBC Global وربط الوكالة',
    titleEn: 'IBC Global (2025): Wiring External Ad Agency Directly Into Money Model Unit Economics',
    titleAr: 'IBC Global (2025): ربط وكالة الإعلانات مباشرة باقتصاديات نماذج المال',
    stuckEn: 'Financial advisory firm ran ads via an outside agency completely disconnected from backend monetization KPIs.',
    stuckAr: 'شركة استشارات مالية شغالة مع وكالة خارجية لوحدها، من غير ربط بين الإعلانات وعائد العميل والـ Money Models.',
    fixEn: 'Acquisition.com portfolio director joined weekly agency sprints aligning ads strictly to backend Upsell & Continuity cash.',
    fixAr: 'مدير محفظة من Acquisition.com دخل في التقارير الأسبوعية لربط الإعلانات بعائد العميل وأنظمة العروض التكميلية.',
    resEn: 'Result: Scaled so dramatically that Hormozi featured IBC Global live on stage during the $100M Money Models launch!',
    resAr: 'النتيجة: تضاعفت النتائج لدرجة إن هورموزي عرض IBC Global كدراسة حالة حية على المسرح في إطلاق $100M Money Models!',
  },
  {
    key: 'skool',
    labelEn: '4. Skool 2–3x Engagement Engine',
    labelAr: '4. منصة Skool vs التعليم التقليدي',
    titleEn: 'Skool Gamification Flip: Beating Course Completion Fatigue by 2–3x',
    titleAr: 'قلب معادلة الكورسات في Skool: مضاعفة التفاعل والإكمال 2–3 أضعاف',
    stuckEn: 'Over 80% of online course buyers quit by Lesson #3 because isolated video portals feel lonely and boring.',
    stuckAr: 'أكتر من 80% من طلاب الكورسات الأونلاين مبيفتحوش الدرس التالت عشان حاسين بالوحدة والملل.',
    fixEn: 'Hormozi made his largest investment in Skool: flipped courses inside a gamified community (Points, Levels, Leaderboards & Skool Games).',
    fixAr: 'هورموزي استثمر في Skool وعكس النموذج: المجتمع والتنافس بالـ Gamification بقوا الأساس والكورس جواهم.',
    resEn: 'Result: 2–3x higher engagement & completion, surging renewals, and user-driven viral growth to 15M+ users.',
    resAr: 'النتيجة: تفاعل الأعضاء أعلى بـ 2 إلى 3 أضعاف والطلاب بيكملوا الكورسات ويجددوا اشتراكاتهم!',
  },
  {
    key: 'mail',
    labelEn: '5. 1,100 Ad Variants + Direct Mail',
    labelAr: '5. حملة 1,100 إعلان + البريد الورقي',
    titleEn: 'August 2025 Guinness Launch: 1,100+ Creative Variants & Physical Direct Mail',
    titleAr: 'إطلاق أغسطس 2025 الأسطوري: 1,100+ تنويعة إعلان والبريد الورقي الملموس',
    stuckEn: 'Most brands run 3 tired digital ads and send crowded emails ignored by VIP executives.',
    stuckAr: 'الكل بيعتمد على 3 إعلانات ديجيتال بس وإيميل ممل، فالإعلانات بتتحرق بسرعة.',
    fixEn: 'Launched 1,100+ ad variations + shipped physical printed invitations & hardcovers directly to high-net-worth desks.',
    fixAr: 'أطلق الفريق أكتر من 1,100 تنويعة إعلان + دعوات مطبوعة وكتب ورقية وصلت بالبريد الفيزيائي لمكاتب العملاء الكبار.',
    resEn: 'Result: Guinness World Record 2.9M copies in 24h and $106M weekend launch.',
    resAr: 'النتيجة: رقم جينيس بـ 2.9 مليون نسخة في 24 ساعة و106 مليون دولار مبيعات في ويك إند!',
  },
];

/* ================= PART 11 DATA (ALL 12 CASE STUDIES + 8 INVERSION CARDS) ================= */
export const part11CaseStudies: Part11CaseStudy[] = [
  {
    num: 'Case #1',
    cat: 'local',
    catNameEn: 'Fitness & Licensing (Gym Launch)',
    catNameAr: 'اللياقة والترخيص (Gym Launch)',
    titleEn: '$380,000 → $1.76M/mo in 6 Months (4,500+ Gyms)',
    titleAr: 'من 380,000$ إلى 1.76 مليون$/شهر في 6 شهور (و 4,500+ جيم!)',
    beforeEn: 'Gyms made quick cash on 6-week challenges then lost members; Gym Launch lacked recurring lock-in.',
    beforeAr: 'الجيمات كانت بتكسب من تحدي الـ 6 أسابيع بس العملاء يمشوا بعدها؛ ومبيعات Gym Launch كانت 380K$/شهر بدون استمرارية عالية.',
    pivotEn: 'Added Bonus Continuity: giant front-end bonus unlocked only when converting challenge to recurring membership + rollover credit.',
    pivotAr: 'تطبيق Bonus Continuity: الجيم يدي مكافأة قيمتها أعلى من أول اشتراك بشرط التحويل لاشتراك شهري دائم + ترحيل رصيد التحدي.',
    afterEn: 'Exploded from $380K/mo to $1.76M/mo in 6 months then $4.4M/mo; +$240K/yr avg gain across 4,500+ gyms.',
    afterAr: 'قفزت الشركة من 380K$ لـ 1.76M$/شهر في 6 شهور ثم 4.4M$/شهر! وساعدت 4,500+ جيم بمتوسط زيادة +240,000$/سنة و 3.1x ربح!',
    whyEn: 'One-off sales reset to zero every month; tying bonuses to continuity builds compounding monthly baseline.',
    whyAr: 'السبب: بيع العميل مرة واحدة بيخليك تبدأ من الصفر كل شهر؛ ربط الهدية بالاستمرارية بنى دخل تراكمي فوري.',
  },
  {
    num: 'Case #2',
    cat: 'b2b',
    catNameEn: 'PR Agency',
    catNameAr: 'وكالات العلاقات العامة (PR Agency)',
    titleEn: 'Same Team, Same Skill, Same Hours → 10x Price!',
    titleAr: 'نفس الفريق، نفس المهارة، نفس الساعات ⬅️ السعر اتضرب في 10x!',
    beforeEn: '85% small clients churned in 3–4 months while top 15% paid premium fees and stayed for years.',
    beforeAr: '85% من العملاء الصغيرين بيلغوا بعد 3–4 شهور، بينما 15% بس بياخدوا أغلى باقة ويكملوا سنين.',
    pivotEn: 'Refused the bottom 85% completely and repositioned exclusively for the wealthy 15% niche (Hyper-Niche Specificity).',
    pivotAr: 'رفضوا تماماً خدمة الـ 85% الصغيرين وركزوا عرضهم بالكامل على الـ 15% الكبار (Hyper-Niche Specificity).',
    afterEn: 'Charged 10x higher fees with multi-year retention and zero extra team burnout.',
    afterAr: 'السعر ارتفع 10 أضعاف، والعملاء بقوا يجددوا بالسنين من غير تعب إضافي للفريق.',
    whyEn: 'Specificity to rich avatars inflates perceived Value and certainty automatically.',
    whyAr: 'السبب: التخصيص لفئة واحدة غنية بيكبّر كل عناصر معادلة القيمة مع نفس المجهود.',
  },
  {
    num: 'Case #3',
    cat: 'local',
    catNameEn: 'Dance Studio',
    catNameAr: 'استوديوهات التدريب (Dance Studio)',
    titleEn: '$650K/yr Studio @ 50% Margin: Fixing the 6-Mo Leaky Bucket',
    titleAr: 'استوديو بـ 650,000$/سنة وهامش 50%: إيقاف نزيف الـ 6 شهور',
    beforeEn: 'Owner obsessed over ad close rate while 50% of students quit every 6 months.',
    beforeAr: 'صاحب الاستوديو مهووس بنسبة تقفيل المبيعات بينما 50% من المتدربين بيمشوا كل 6 شهور.',
    pivotEn: 'Hormozi intervened: "Stop chasing new closes — fix the leaky bucket!" Built auto level-up rollover dropping churn to 3%/mo.',
    pivotAr: 'هورموزي قالهم: "صلحوا الجردل المخروم!" عملوا نظام ترقية تلقائي من مبتدئ لمتوسط لخفض التسرّب لـ 3% شهرياً.',
    afterEn: 'Average lifespan jumped 6 months → 38 months (>6x LTV on same ad budget).',
    afterAr: 'متوسط بقاء العميل قفز من 6 شهور إلى 38 شهر = مضاعفة قيمة العميل بأكتر من 6 أضعاف بنفس الإعلانات!',
    whyEn: 'Keeping buyers 6x longer lets you outspend every competitor 6:1 on acquisition.',
    whyAr: 'السبب: لما العميل يفضل معاك 3 سنين بدل 6 شهور تقدر تصرف 6 أضعاف على جلب عملاء جداد وتكسب السوق.',
  },
  {
    num: 'Case #4',
    cat: 'ecom',
    catNameEn: 'E-Com Furniture (Murphy Beds)',
    catNameAr: 'التجارة الإلكترونية والأثاث (Murphy Beds)',
    titleEn: '$48M/yr Brand (+60% Growth): Raising AOV by +$600',
    titleAr: 'براند أثاث بـ 48 مليون$/سنة ونمو 60%: رفع الأوردر بـ 600$!',
    beforeEn: 'Debating opening 5 new ad platforms & SKUs to grow beyond $48M/yr.',
    beforeAr: 'متحيرة تفتح قنوات إعلانات جديدة ومنتجات جديدة عشان تكبر أكتر ولا تركز في الموجود.',
    pivotEn: 'Enforced "More Before New" + added live phone consultative specialists guiding big-ticket buyers.',
    pivotAr: 'طبقوا قاعدة "More Before New" (كبر القناة الكسبانة) + أضافوا فريق مبيعات تليفوني لمساعدة مشتري الأثاث الغالي.',
    afterEn: 'AOV rose from $2,200 → $2,800 (+$600/order), multiplying profit across existing traffic.',
    afterAr: 'ارتفع متوسط الطلب (AOV) من 2,200$ إلى 2,800$ (+600$ لكل عميل) وضاعف ربحية الإعلانات.',
    whyEn: 'Human consultation + checkout upsells beat platform-chasing on high-ticket items.',
    whyAr: 'السبب: في المنتجات الغالية، اللمسة البشرية والـ Upsell بترفع الأوردر أكتر بكتير من فتح منصات جديدة.',
  },
  {
    num: 'Case #5',
    cat: 'local',
    catNameEn: 'Restaurants (Pizza)',
    catNameAr: 'المطاعم والأغذية (Pizza Restaurant)',
    titleEn: 'Expanding Pizza Locations at Near-Zero Buildout Capex',
    titleAr: 'التوسع بفروع مطاعم بيتزا بتكلفة تأسيس شبه معدومة!',
    beforeEn: 'Profitable pizzeria owner wanted to quit for an "online business" because store buildouts cost too much.',
    beforeAr: 'صاحب مطعم ناجح عايز يسيبه ويعمل بيزنس أونلاين عشان تكلفة فتح فرع جديد عالية.',
    pivotEn: 'Kept the cash cow and acquired distressed closing ice-cream/food shops already wired with permits, HVAC & counters.',
    pivotAr: 'استمر في النموذج الكسبان واستحوذ على محلات بتقفل (جاهزة بالتراخيص والتكييف والتجهيزات) لتقليل رأس المال!',
    afterEn: 'Opened profitable new branches for pennies on the dollar in cash capex.',
    afterAr: 'فتح فروع إضافية برأس مال منخفض جداً وحوّل كل فرع لماكينة كاش مستقرة.',
    whyEn: 'Local scaling isn\'t inventing a trend — it is compressing expansion Capex on a proven model.',
    whyAr: 'السبب: النجاح في البيزنس المحلي في تقليل تكلفة التوسع (Capex) لنموذج شغال بالفعل.',
  },
  {
    num: 'Case #6',
    cat: 'ecom',
    catNameEn: 'Direct Response ($47 → $97)',
    catNameAr: 'البيع المباشر (Portfolio Split Test)',
    titleEn: 'Changing One Number ($47 → $97) Added +$891/Buyer!',
    titleAr: 'تغيير رقم واحد (47$ ⬅️ 97$) = +891$ زيادة في ربح كل عميل!',
    beforeEn: 'Portfolio company feared raising its $47 front-end offer would kill conversion volume.',
    beforeAr: 'شركة في محفظة Acquisition.com خايفة ترفع عرض البداية من 47$ لحسن المبيعات تقل.',
    pivotEn: 'Ran strict A/B split test ($47 vs $97) measuring Day-180 cumulative profit.',
    pivotAr: 'اختبار Split Test علمي بين 47$ و 97$ على نفس الإعلان مع قياس أرباح العميل لحد يوم 180.',
    afterEn: '$97 buyers proved far wealthier & committed — spending +$891 MORE on backend upsells!',
    afterAr: 'اللي دفعوا 97$ طلعوا أغنى وأجدّ، فصرفوا في الـ Upsells +891$ زيادة لكل عميل!',
    whyEn: 'Higher front-end pricing acts as an automatic credit & seriousness filter.',
    whyAr: 'السبب: السعر الأعلى بيعمل فلترة تلقائية للعميل الجاد القادر مالياً على شراء باقي عروضك.',
  },
  {
    num: 'Case #7',
    cat: 'b2b',
    catNameEn: 'Marketing Agency ($10M+)',
    catNameAr: 'وكالات التسويق (Scaling Past $3M)',
    titleEn: 'Shattering the 60-Client Churn Ceiling to $10M+/yr',
    titleAr: 'وكالة تجاوزت فخ الـ 60 عميل وقفزت لـ 8 أرقام (10M$+)',
    beforeEn: 'Stuck at $1–3M distracted by side SaaS/accounting startups; churn spiked 8% → 16% past 60 clients.',
    beforeAr: 'اتزنقت في سقف 1–3M$ بسبب تشتت في تأسيس SaaS وشركة محاسبة جانبية؛ والتسرّب نط من 8% إلى 16%!',
    pivotEn: 'Shut both side startups, scripted sales handoff, and paid $10K quarterly account-manager bonuses strictly tied to <6% churn.',
    pivotAr: 'قفلوا الشركتين الجانبيتين، سلموا المبيعات بسكريبت، وحطوا بونص 10,000$ ربع سنوي بشرط بقاء التسرّب تحت 6%!',
    afterEn: 'Cleared 60 clients smoothly into an 8-figure ($10M+) high-margin agency.',
    afterAr: 'تخطوا سقف الـ 60 عميل بأمان ووصلوا لـ 8 أرقام سنوياً بهامش ربح قوي.',
    whyEn: 'Tie staff incentives to Client Retention (<6% churn), not blind front-end closes.',
    whyAr: 'السبب: ربط حوافز الموظفين برقم الاحتفاظ بالعميل (<6% churn) مش تقفيل عملاء وخلاص.',
  },
  {
    num: 'Case #8',
    cat: 'ecom',
    catNameEn: 'Supplements (Prestige Labs)',
    catNameAr: 'المكملات والتجزئة (Prestige Labs)',
    titleEn: 'Turning Sales-Shy Gym Trainers Into Supplement Machines',
    titleAr: 'تحويل مدربين الجيم الرافضين للبيع لأقوى بائعي مكملات',
    beforeEn: 'Trainers felt awkward pitching supplements — bottles collected dust.',
    beforeAr: 'أصحاب الجيمات والمدربين مكسوفين يبيعوا المكملات فالبضاعة مركونة.',
    pivotEn: 'Menu Unselling: coach prospects OFF 4 unneeded products first to spike honesty, then prescribe the 2 essentials.',
    pivotAr: 'علمهم طريقة Menu Upsell: امنع العميل يشتري الحاجات اللي مش محتاجها الأول لبناء الثقة، وبعدين اكتبله روشتة بالحاجتين اللي محتاجهم!',
    afterEn: 'Drove massive recurring volume contributing directly to the $46.2M exit.',
    afterAr: 'تحولت المبيعات الميتة لتدفق ضخم وكان جزءاً أساسياً من تخارج 46.2 مليون دولار!',
    whyEn: 'Telling a buyer what NOT to buy earns 100% obedience when recommending what they DO need.',
    whyAr: 'السبب: لما تقول للعميل "متشتريش ده"، بيصدقك 100% لما تقوله "خد ده عشان نتيجتك".',
  },
  {
    num: 'Case #9',
    cat: 'b2b',
    catNameEn: 'SaaS Software (ALAN)',
    catNameAr: 'البرمجيات والسوفتوير (ALAN SaaS)',
    titleEn: 'Automating the 60-Second Speed-to-Lead Rule',
    titleAr: 'أتمتة قاعدة "الـ 60 ثانية" لشركات الخدمات والبيع الاستراتيجي',
    beforeEn: 'Thousands of paid ad leads cooled off waiting 4–24 hours for slow front-desk replies.',
    beforeAr: 'آلاف العملاء من الإعلانات بيبردوا ويضيعوا عشان الموظفين بيردوا بعد 4 ساعات أو تاني يوم.',
    pivotEn: 'Built ALAN SaaS to auto-text leads within seconds & book calendars before competitors woke up.',
    pivotAr: 'بنى سوفتوير ALAN للرد التلقائي بالرسائل خلال ثوانٍ وحجز المواعيد قبل ما العميل يمسك تليفون غيره.',
    afterEn: 'Adopted by thousands of businesses and exited in 2021 in an All-Stock Strategic Acquisition.',
    afterAr: 'انتشر بين آلاف العملاء واتباع في 2021 في صفقة استحواذ استراتيجية كاملة (All-Stock Deal).',
    whyEn: 'Solving a universal ROI leak on Day 1 builds fast SaaS distribution & exit value.',
    whyAr: 'السبب: حل مشكلة موحدة بأتمتة ترفع عائد إعلانات العميل من اليوم الأول.',
  },
  {
    num: 'Case #10',
    cat: 'local',
    catNameEn: 'Dental & Medical Clinics',
    catNameAr: 'عيادات الأسنان والتجميل (Cash-Per-Show)',
    titleEn: 'Doubling Cash-Per-Visit via Point-of-Care Bolt-Ons',
    titleAr: 'مضاعفة عائد الزيارة الواحدة بنظام الـ 4 أرباع (Bolt-On Model)',
    beforeEn: 'Clinics netted barely the $50–$100 consult fee, unable to fund serious ad acquisition.',
    beforeAr: 'عيادات الأسنان والتجميل بتكسب يدوب تمن الكشف فمش قادرة تصرف على الإعلانات.',
    pivotEn: 'Installed physical/treatment Bolt-Ons right at check-in/checkout: orthopedic pillows, clinical serums, prepaid aligners & session packs.',
    pivotAr: 'إضافة نظام Bolt-On عند نقطة الخدمة: مخدات طبية، سيروم طبي، وتقويم شفاف مدفوع مقدم وحزم جلسات مسبقة الدفع.',
    afterEn: 'Doubled net cash collected per patient walking through the door — making ads self-liquidating.',
    afterAr: 'تضاعف صافي الكاش اللي بيدخل من كل مريض يفتح باب العيادة وبقت الإعلانات تمول نفسها فوراً.',
    whyEn: 'Trust peaks inside the clinic room; offering immediate bolt-ons doubles revenue at $0 extra CPA.',
    whyAr: 'السبب: المريض وهو في العيادة ثقته في قمتها؛ عرض الحل التكميلي لحظتها بيضاعف الفاتورة بدون إعلان جديد.',
  },
  {
    num: 'Case #11',
    cat: 'b2b',
    catNameEn: 'Contractor Niche Agencies',
    catNameAr: 'وكالات المقاولات (Fence & Deck / Land Clearing)',
    titleEn: '$10K → $160K/mo & $350K/mo Through Micro-Vertical Proof',
    titleAr: 'وكالة متخصصة قفزت من 10,000$ إلى 160,000$/شهر (و 350K$/شهر!)',
    beforeEn: 'General marketing agencies stalled at $10K/mo fighting 1,000 lookalikes.',
    beforeAr: 'وكالات التسويق العامة بتعاني عند 10K$/شهر بسبب المنافسة.',
    pivotEn: 'Specificity + Identical Proof: locked onto ONE micro-trade (Fence & Deck / Land Clearing) and cloned case #1 nationwide.',
    pivotAr: 'اختيار مهنة واحدة محددة جداً وإثبات النتيجة لحالة واحدة وتكرارها!',
    afterEn: 'Fence & Deck agency scaled $10K → $160K/mo; Land Clearing hit $350K/mo (160 clients)!',
    afterAr: 'قفزت Fence & Deck لـ 160K$/شهر، ووكالة Land Clearing وصلت لـ 350K$/شهر (160 عميل)!',
    whyEn: 'Contractors buy instantly when you speak their exact trade jargon and show a twin peer.',
    whyAr: 'السبب: العميل بيثق في اللي بيتكلم لغته وبيوريله شهادة مقاول شبهه بالظبط.',
  },
  {
    num: 'Case #12',
    cat: 'ecom',
    catNameEn: 'Luxury Scarcity & Events',
    catNameAr: 'الفعاليات والندرة الفاخرة (Charity Event & Chanel)',
    titleEn: 'Artificial Scarcity + High Ticket ($1M Raised at Schwarzenegger\'s Home)',
    titleAr: 'تأثير الندرة المصنوعة ورفع السعر في إيفنت شوارزنيجر (1M$ في ليلة!)',
    beforeEn: 'Organizers fear limiting inventory or raising ticket price will shrink attendance.',
    beforeAr: 'أغلب المنظمين بيخافوا يقللوا الكمية أو يرفعوا سعر التذكرة لحسن الناس متجيش.',
    pivotEn: 'Just like Chanel shipping 1–2 surprise bags per boutique, enforced ultra-high ticket + strict exclusivity.',
    pivotAr: 'كما تفعل شانيل بإرسال شنطة أو اتنين للمحل، تم تطبيق سعر دخول أعلى وحصرية صارمة.',
    afterEn: 'Identical dinner & venue raised $1,000,000 in a single evening because exclusivity pulled whales.',
    afterAr: 'نفس الأكل والمكان.. لكن السعر الأعلى والحصرية جمعوا مليون دولار تبرعات في سهرة واحدة!',
    whyEn: 'Scarcity & premium pricing create psychological Status that attracts serious capital.',
    whyAr: 'السبب: الندرة والسعر العالي بيصنعوا المكانة (Status) ويجذبوا أصحاب الكاش.',
  },
];

export const part11Inversions: Part11InversionCard[] = [
  { id: 1, poorEn: 'Delay launching until "I feel ready"', poorAr: 'أجّل التنفيذ لبكرة ("لما أبقى جاهز")', richEn: 'Readiness is a decision, not a mood — ship Draft #1 today.', richAr: 'الجاهزية قرار مش شعور. ابدأ بنسخة ناقصة النهاردة.' },
  { id: 2, poorEn: 'Consume 50 books & courses with zero action', poorAr: 'اقرأ 50 كتاب واتفرج على كورسات من غير تطبيق', richEn: 'Execute 1 play from each chapter before opening the next.', richAr: 'طبق فكرة واحدة بس من كل فصل قبل ما تفتح اللي بعده.' },
  { id: 3, poorEn: 'Take business advice from broke critics', poorAr: 'خد نصيحة في البيزنس من ناس مفلسة أو موظفين خايفين', richEn: 'Listen exclusively to operators who built the exact outcome.', richAr: 'اسمع فقط من شخص حقق النتيجة اللي عايز توصلها فعلاً.' },
  { id: 4, poorEn: 'Keep friends who mock your work ethic', poorAr: 'ارتبط بشريك أو أصحاب يحسسوك بالذنب لما تشتغل بجد', richEn: 'Surround yourself with ambitious builders pushing you up.', richAr: 'احط نفسك بناس طموحة بتشجع نجاحك ومابتشدكش لتحت.' },
  { id: 5, poorEn: 'Quit after rejection #1 ("This niche doesn\'t work")', poorAr: 'استسلم بعد أول فشل وقول "المجال ده مش ليا"', richEn: 'Early failure is tuition calibrating your aim.', richAr: 'الفشل الأول هو تذكرة الدخول والدرس اللي بيظبط البوصلة.' },
  { id: 6, poorEn: 'Wait passively expecting the world to be fair', poorAr: 'صدّق إن العالم عادل وإن حقك هيجيلك وإنت ساكت', richEn: 'Own 100% of outcomes — value delivered seizes fair reward.', richAr: 'تحمل مسؤولية 100%؛ القيمة اللي بتقدمها هي اللي بتنتزع حقك.' },
  { id: 7, poorEn: 'Blame the economy, exchange rate & algorithm', poorAr: 'اللوم الدائم للظروف والاقتصاد والسوق', richEn: 'Isolate variables inside your daily control and execute.', richAr: 'اعزل بس الحاجات اللي في إيدك تغيرها النهاردة واشتغل عليها.' },
  { id: 8, poorEn: 'Pick high-complexity, 5%-margin commodities', poorAr: 'اختيار مجال صعب ومليان تعقيد وهامش ربحه 5%', richEn: 'Engineer high-margin, repeatable, scalable models.', richAr: 'اختار نموذج بيزنس رفيع المستوى، قابل للتكرار بهامش عالي.' },
];

/* ================= PART 12 DATA (16-EMERGENCY SOLVER + 10 COMMANDMENTS) ================= */
export const part12Crises: Part12CrisisItem[] = [
  { id: 0, titleEn: 'Zero clients & zero startup cash', titleAr: 'معنديش ولا عميل ولا فلوس أبدأ', tags: 'بداية صفر فلوس عملاء zero cash clients', partEn: 'Part 5 (Stage 0)', partAr: 'الجزء 5 (Stage 0)', fixEn: 'Run 10x10: give 10 free hours to 10 warm contacts for video proof + referrals; client #11 pays cash.', fixAr: 'نفّذ تكتيك 10×10: اعرض 10 ساعات مجاناً على 10 معارف مقابل شهادة بالموبايل وترشيح، والعميل 11 بيدفع كاش!' },
  { id: 1, titleEn: 'Prospects say "Price is too high"', titleAr: 'الناس بتقولي السعر غالي عليا', tags: 'غالي سعر ميزانية فلوس expensive price', partEn: 'Parts 1 & 12', partAr: 'الجزء 1 و 12', fixEn: 'Value is not 10x price yet! Stack zero-cost bonuses, quantify Cost of Inaction, and run Triple A + split pay.', fixAr: 'العميل مش شايف القيمة 10 أضعاف! زوّد بونصات لا تكلفك، اشرح ثمن التأخير، واستخدم Triple A + دفعتين.' },
  { id: 2, titleEn: 'Prospects say "Let me think about it"', titleAr: 'العميل بيقولي "هفكر" ويمشي', tags: 'هفكر هرد عليك تأجيل think smokescreen', partEn: 'Parts 1 & 4', partAr: 'الجزء 1 و 4', fixEn: 'Polite smokescreen. Isolate gently: "Just so you don\'t wrestle alone, is the concern fit, timing, or budget?"', fixAr: 'كدبة مهذبة (Smokescreen). اسأله بهدوء: "هل القلق في الفكرة ولا التوقيت ولا الفلوس؟" واعزله فوراً.' },
  { id: 3, titleEn: 'WhatsApp/DM leads ask price & vanish', titleAr: 'عملاء الواتساب بيسألوا بكام ويختفوا', tags: 'واتساب شات dm بكام ردود whatsapp', partEn: 'Parts 7 & 1', partAr: 'الجزء 7 و 1', fixEn: 'Respond in <60 seconds! Never drop price cold — run Rapport → Qualify → Pain → Book.', fixAr: 'رد في أقل من 60 ثانية! وماترميش السعر في الفراغ — اسأل سؤال تأهيل وألم الأول.' },
  { id: 4, titleEn: 'Flat sales — nobody is reaching out', titleAr: 'مبيعاتي واقفة ومفيش ناس بتكلمني', tags: 'قلة عملاء تسويق مفيش ليدز leads sales', partEn: 'Parts 1 & 3', partAr: 'الجزء 1 و 3', fixEn: 'Enforce Rule of 100 daily for 100 days: 100 Warm/Cold outreaches + problem-solving Lead Magnet.', fixAr: 'طبق قاعدة الـ Rule of 100 كل يوم لمدة 100 يوم: 100 رسالة + Lead Magnet يحل مشكلة مجانية.' },
  { id: 5, titleEn: 'Ads cost more than profit returned', titleAr: 'الإعلانات غالية ومبتغطيش تكلفتها', tags: 'اعلانات غالية خسارة تسويق ads roas', partEn: 'Parts 2, 3 & 9', partAr: 'الجزء 2 و 3 و 9', fixEn: 'Broken Money Model, not bad ads! Add instant post-purchase Upsell ($127 lesson) or Paid Workshop.', fixAr: 'الغلط في الـ Money Model مش الإعلان! ضيف Upsell فوري بعد الشراء أو ورشة مدفوعة تدرب البيكسل.' },
  { id: 6, titleEn: 'Clients buy then cancel after 60 days', titleAr: 'مبيعاتي حلوة بس العميل بيمشي بعد شهرين', tags: 'تسرّب الغاء churn عملاء بيمشوا retention', partEn: 'Parts 3 & 11', partAr: 'الجزء 3 و 11', fixEn: 'Fix first 48h Fast-Start Win, run Start/Stop/Continue Day 7 check-in, and tie bonuses to continuity.', fixAr: 'صلّح أول 48 ساعة بالـ Fast-Start Quick Win، ابعت سؤال Start/Stop/Continue بعد أسبوع، واربط المكافآت بالبقاء.' },
  { id: 7, titleEn: 'Overwhelmed doing everything solo', titleAr: 'مضغوط وشايل الشغل كله لوحدي', tags: 'وقت ضغط شغل توسيع delegation time', partEn: 'Parts 6 & 3', partAr: 'الجزء 6 و 3', fixEn: 'Lock 4/4/4 Maker Mornings, document SOPs, and hire first SDR/assistant tied to clear KPIs.', fixAr: 'طبق تقسيم 4/4/4 (Maker Morning)، اكتب SOPs، ووظف أول SDR/مساعد براتب وحافز على النتائج.' },
  { id: 8, titleEn: 'Urgent cash crisis in the next 48 hours', titleAr: 'محتاج كاش سريع في خلال 48 ساعة', tags: 'كاش سيولة ازمة فلوس سريعة fast cash', partEn: 'Part 4', partAr: 'الجزء 4', fixEn: 'Blast 9-Word Text to last 6 months of leads + run Old-Price Lock-In before Thursday + VIP prepay.', fixAr: 'ابعت رسالة الـ 9 كلمات لكل عملاء آخر 6 شهور، واعمل حملة تثبيت السعر القديم قبل يوم الخميس + عرض VIP!' },
  { id: 9, titleEn: 'Booked calls no-showing', titleAr: 'العملاء بيحجزوا مواعيد ومبيحضروش (No-Show)', tags: 'غياب موعد حجز كول مكالمة no show', partEn: 'Parts 4 & 7', partAr: 'الجزء 4 و 7', fixEn: 'Book <48h out only, send personal name voice-note, and require a 3-min VSSL + 2 proof screenshots prior.', fixAr: 'خلي الحجز اليوم أو بكره بالكتير، ابعت فويس نوت باسمه، وفيديو VSSL 3 دقايق + 2 سكرين شوت قبل المكالمة!' },
  { id: 10, titleEn: 'Sales reps failing to close deals', titleAr: 'موظفين المبيعات مبيقفّلوش صفقات', tags: 'موظف فريق بياعين عمولة reps team', partEn: 'Parts 3 & 6', partAr: 'الجزء 3 و 6', fixEn: 'Prove script personally first, run 14-day bootcamp + 60m daily Roleplay, 15m huddle, pay on Cash Collected.', fixAr: 'أثبت السكريبت بنفسك الأول، اعمل معسكر 14 يوم + 60 دقيقة Roleplay يومياً، واجتماع صباحي 15 دقيقة.' },
  { id: 11, titleEn: 'Unsure when or how much to raise price', titleAr: 'مش عارف أرفع سعري إمتى وبكام', tags: 'تسعير رفع السعر كام pricing', partEn: 'Parts 9, 10 & 11', partAr: 'الجزء 9 و 10 و 11', fixEn: 'Watch Close Rate Thermostat (>60% = raise 2-3x), survey 20 buyers via Van Westendorp, and Anchor Above Target.', fixAr: 'بص لترموستات التقفيل (فوق 60% ارفع 2-3x!)، واستخدم استبيان Van Westendorp + تكنيك Anchor Above Target.' },
  { id: 12, titleEn: 'Content gets low views & zero sales', titleAr: 'محتوايا مبيجبش مشاهدات أو مبيعات', tags: 'محتوى فيديوهات سوشيال تيك توك content', partEn: 'Parts 8 & 9', partAr: 'الجزء 8 و 9', fixEn: 'Cut slow bio intros in first 10s, lead with Pain Hook + Proof, slice 1 video into 15 pieces, build SPCL.', fixAr: 'احذف المقدمة التعريفية وابدأ بـ Hook قاتل + إثبات. حول الفيديو الواحد لـ 15 قطعة وطبّق SPCL.' },
  { id: 13, titleEn: 'Chasing shiny objects & losing capital', titleAr: 'بصرف على أفكار جديدة وبتخسرني', tags: 'افكار تشتت تغيير خسارة shiny objects', partEn: 'Parts 5 & 11', partAr: 'الجزء 5 و 11', fixEn: 'Filter every change through ICE (prevent needless 20% drops) and Bear/Base/Bull cash stress-testing.', fixAr: 'استخدم تقييم ICE قبل أي تعديل عشان متخسرش الـ 20% مؤقتاً، واختبر الصرف بـ Bear/Base/Bull.' },
  { id: 14, titleEn: 'High-maintenance buyers & constant refunds', titleAr: 'عندي عملاء مزعجين وشكاوى كتير', tags: 'شكاوى عميل مزعج استرجاع refunds', partEn: 'Parts 7 & 12', partAr: 'الجزء 7 و 12', fixEn: 'Define Anti-Avatar traits and disqualify bad fits early. When upset, listen → apologize → resell the fast fix.', fixAr: 'اكتب مواصفات أسوأ 5 عملاء وارفضهم من البداية! ولو عميل زعل، اسمعه واعتذر وأعد بيعه بالحل الفوري.' },
  { id: 15, titleEn: 'Preparing company for multimillion exit', titleAr: 'عايز شركتي تساوي ملايين وأبيعها مستقبلاً', tags: 'بيع الشركة تقييم مستثمر شراكة exit ebitda', partEn: 'Parts 6, 8 & 10', partAr: 'الجزء 6 و 8 و 10', fixEn: 'Optimize EBITDA margin, replace founder dependency with SOPs, boost recurring continuity, keep 10-file Data Room.', fixAr: 'ركز على صافي الربح EBITDA، شيل اعتماد الشركة عليك، زوّد الاشتراكات، وجهز فولدر الـ 10 ملفات!' },
];

export const part12Commandments: Part12Commandment[] = [
  { lawNum: 'LAW 01', titleEn: 'Starving Crowd First', titleAr: 'السوق أولاً (Starving Crowd)', bodyEn: 'A starving crowd with an average offer beats the best offer on earth pitched to a full crowd.', bodyAr: 'جمهور جعان بعرض متوسط يكسب جمهور شبعان بأعظم عرض في الكون.' },
  { lawNum: 'LAW 02', titleEn: 'Make Saying No Feel Stupid', titleAr: 'اجعل الرفض غباءً (Grand Slam)', bodyEn: 'Maximize Outcome & Certainty, compress Delay & Effort to zero, add Risk Reversal.', bodyAr: 'اكبر بالنتيجة والثقة، وصغّر الوقت والمجهود، وحط ضمان يقتل الخوف.' },
  { lawNum: 'LAW 03', titleEn: 'Volume Negates Luck', titleAr: 'الحجم يغلب الحظ (Volume)', bodyEn: 'When you do 100 reps daily for 100 days, luck turns into deterministic math.', bodyAr: 'لما تعمل 100 محاولة في اليوم، الحظ بيتحول لرياضيات مضمونة.' },
  { lawNum: 'LAW 04', titleEn: 'Price Is a Feature, Not a Bug', titleAr: 'السعر ميزة وليس عائقاً', bodyEn: 'Higher-paying buyers show up committed, execute harder, get better results, and thank you.', bodyAr: 'العميل اللي بيدفع أكتر بيلتزم أكتر ويطلع نتايج أحسن ويشكرك!' },
  { lawNum: 'LAW 05', titleEn: 'Know Your Real Numbers', titleAr: 'اعرف أرقامك الحقيقية', bodyEn: 'Bank cash beats paper P&L; demand LTV:CAC >= 3:1 and Day-30 payback.', bodyAr: 'الكاش في البنك أهم من الأرباح الورقية، والـ LTV:CAC لازم يعدي 3:1.' },
  { lawNum: 'LAW 06', titleEn: 'Selling Is Questioning (80/20)', titleAr: 'البيع سؤال لا استعراض', bodyEn: 'Diagnose 80% with deep empathy, prescribe the destination in 20%.', bodyAr: 'اسأل 80%، اسمع وجع العميل، وبعدين بيع الرحلة في 20% بس.' },
  { lawNum: 'LAW 07', titleEn: 'Raw Proof Kills Skepticism', titleAr: 'الإثبات الخام يقتل الشك', bodyEn: 'One messy phone screenshot from a peer client crushes 1,000 polished promises.', bodyAr: 'سكرين شوت بالموبايل من عميل شبه المشتري أقوى من 1000 وعد.' },
  { lawNum: 'LAW 08', titleEn: 'Win the First 48 Hours', titleAr: 'سعّد العميل في أول 48 ساعة', bodyEn: 'An instant quick win after payment halts churn and unlocks multi-year LTV.', bodyAr: 'النجاح السريع في البداية بيوقف التسرّب ويخلي العميل يقعد سنين.' },
  { lawNum: 'LAW 09', titleEn: 'Outwork Your Self-Doubt', titleAr: 'اهزم الشك بالفعل الضخم', bodyEn: 'Do so much deliberate volume that failing becomes mathematically impossible.', bodyAr: 'اشتغل لدرجة إن فشلك يبقى مستحيل بالرياضيات.' },
  { lawNum: 'LAW 10', titleEn: 'Do the Boring Basics 1,000x', titleAr: 'نفّذ الممل الواضح 1000 مرة', bodyEn: 'Success rarely hides in a secret hack; it lives inside relentless fundamentals.', bodyAr: 'السر مش في معلومة جديدة.. السر في عمل الأساسيات المملة بلا توقف.' },
];
