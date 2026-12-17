export interface RealityHook {
  id: string;
  headlineAr: string;
  headlineEn: string;
  actionAr: string;
  actionEn: string;
}

export interface ModuleRealityInsight {
  moduleId: string;
  kickerAr: string;
  kickerEn: string;
  titleAr: string;
  titleEn: string;
  quranVerseAr: string;
  quranVerseEn: string;
  quranRefAr: string;
  quranRefEn: string;
  realityParagraphAr: string;
  realityParagraphEn: string;
  companionNameAr: string;
  companionNameEn: string;
  companion2026Ar: string;
  companion2026En: string;
  hooks: RealityHook[];
}

export const QURANIC_REALITY_BY_MODULE: Record<string, ModuleRealityInsight> = {
  curriculum: {
    moduleId: 'curriculum',
    kickerAr: 'واقعيات · سورة الفاتحة ومنهج الخط المستقيم',
    kickerEn: 'Reality Laws · Al-Fatiha & The Straight Line Frame',
    titleAr: 'قانون الصراط المستقيم: كيف تحكم المسار دون أن تعبد النتيجة؟',
    titleEn: 'The Straight Line Law: Commanding the Path Without Worshiping the Outcome',
    quranVerseAr: '﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ﴾',
    quranVerseEn: '"It is You we worship and You we ask for help. Guide us to the straight path."',
    quranRefAr: 'سورة الفاتحة: 5-6',
    quranRefEn: 'Surah Al-Fatiha: 5-6',
    realityParagraphAr:
      'القرآن هو أعظم كتاب يصف قوانين الواقع النفسية والاجتماعية التي لا تتبدل؛ وفي مقدمة هذه القوانين أن الإنسان في هذه الدنيا يقف في ظلمة الاحتمالات أمام طرق متشعبة: طريق "المهتدي" الذي يحمل خريطة واضحة لا ينحرف عنها ولا يطويها لهواه، وطريق "الضال" الذي يتحرك بحماس أعمى بلا بصيرة وتشخيص، وطريق من علم الحق ثم باعه لإرضاء ضغط اللحظة. في هذا الفصل تتعلم "الخط المستقيم" في الإقناع، وما يريده الله منك هنا هو أن تفرق بين السعي المنضبط بالحق وبين وهم السيطرة؛ فأنت مأمور بالتحضير الدقيق والتشخيص الأمين وإغلاق كل ثغرة تشتت بين الحد الأعلى والأدنى، لكن قلبك يعلم أنك عبد لست ربًا، وأن قلوب المشترين وأرزاق الصفقات بيد الله وحده، فلا تتنازل عن قيمة عملك خوفًا من الفقد ولا تضغط بالباطل لتسرق موافقة.',
    realityParagraphEn:
      'The Quran reveals the immutable architecture of human reality: people wander either as those holding a true map without bending it to desire, or as enthusiastic wanderers mistaking speed for direction. In this module on Straight Line mastery, Allah asks you to pair clinical structural discipline—staying strictly inside boundaries without rambling or chasing false objections—with complete inner liberation from outcome idolatry. Plan every diagnostic step meticulously, refuse manipulative exaggeration, and entrust conversion to the Owner of hearts.',
    companionNameAr: 'عقلية خالد بن الوليد والفاتحة في 2026',
    companionNameEn: 'Khalid ibn al-Walid Mindset in 2026',
    companion2026Ar:
      'عاش خالد بن الوليد بعقلية الفاتحة الميدانية: قلب لا يعبد السبب، وعقل لا يهمل السبب. لو دخل خالد اجتماع مبيعات B2B في 2026، لما دخل مرتجلاً ولا مهزوزًا أمام مدير تنفيذي متعجرف؛ لدخل بخطة تشخيص حاسمة تعرف مركز الثقل في الصفقة قبل نطق الكلمة الأولى. وإذا قاطعه العميل بسؤال السعر في الدقيقة الثالثة ليكسر المسار، لما استسلم ولا غضب؛ بل أبقاه على الخط المستقيم بهدوء القائد الذي يعرف أن تغيير التشكيل في الحوار لا يعني أبدًا تغيير القبلة والمبدأ.',
    companion2026En:
      'Khalid ibn al-Walid embodied disciplined preparation paired with fearless detachment from ego. Entering a 2026 enterprise boardroom, he would map every stakeholder incentive beforehand, refuse to abandon diagnostic structure when rushed in minute 3, and pivot gracefully without sacrificing moral gravity or pricing authority.',
    hooks: [
      {
        id: 'curr-h1',
        headlineAr: 'هوك اليقين: أنت عبد تسعى لست ربًا تضمن',
        headlineEn: 'Certainty Hook: Master Effort, Release Outcome Idolatry',
        actionAr:
          'قبل مكالمتك القادمة بـ 60 ثانية قل: "سأغلق كل ثغرة أستطيعها بالتشخيص الصادق، ثم أفوض النتيجة لمالك القلوب." التحرر من رعب الرفض هو أعلى قوة إقناعية في الغرفة.',
        actionEn:
          '60 seconds before your next call, decide: "I will execute flawless diagnosis and surrender the signature to Allah." Zero neediness creates instant authority.',
      },
      {
        id: 'curr-h2',
        headlineAr: 'هوك الخريطة: لا تشرح الحل قبل تشخيص الجرح',
        headlineEn: 'Map Hook: Zero Pitching Before Clinical Diagnosis',
        actionAr:
          'اسأل نفسك عند كل مقاطعة: هل يريدني العميل أن أقفز فوق التشخيص؟ أمسك بالخط المستقيم: "أقدّر وقتك، وسأعطيك الرقم الدقيق فور سماع إجابتين تحميان ميزانيتك."',
        actionEn:
          'When pushed for an early quote, hold the Straight Line: "I respect your time—answer two quick scope checks first so I protect your ROI."',
      },
      {
        id: 'curr-h3',
        headlineAr: 'هوك المبدأ: التشكيل يتغير والقبلة لا تتبدل',
        headlineEn: 'Compass Hook: Flexible Tactics, Unbreakable Ethics',
        actionAr:
          'عدّل أسلوب عرضك ولغتك لتناسب عقل العميل، لكن إياك أن تبيع كذبة أو تعد بميزة وهمية لتكسب صفقة اليوم وتخسر البركة غدًا.',
        actionEn:
          'Adapt your framing dynamically to each buyer, but never bend truth or invent fake capabilities to force an artificial close.',
      },
    ],
  },
  transcript: {
    moduleId: 'transcript',
    kickerAr: 'واقعيات · عقلية ابن عباس وفقه التنزيل',
    kickerEn: 'Reality Laws · Ibn Abbas & Applied Comprehension',
    titleAr: 'من مجرد الحفظ إلى البصيرة الحية: كيف تحول العلم إلى أثر واقعي؟',
    titleEn: 'From Passive Memorization to Living Insight: Translating Theory Into Market Force',
    quranVerseAr: '﴿الَّذِينَ يَسْتَمِعُونَ الْقَوْلَ فَيَتَّبِعُونَ أَحْسَنَهُ أُولَٰئِكَ الَّذِينَ هَدَاهُمُ اللَّهُ وَأُولَٰئِكَ هُمْ أُولُو الْأَلْبَابِ﴾',
    quranVerseEn: '"Those who listen to speech and follow the best of it. Those are the ones Allah has guided, and those are people of understanding."',
    quranRefAr: 'سورة الزمر: 18',
    quranRefEn: 'Surah Az-Zumar: 18',
    realityParagraphAr:
      'يكشف القرآن أن الخطر الحقيقي في المعرفة ليس نقص المعلومات، بل الفجوة القاتلة بين ما تقرأه وتسمعه وبين ما يتحول إلى عين تبصر وقرار يتغير في الواقع. يصف الله أهل العقول الواعية بأنهم يستمعون القول ويميزون أحسنه ليعملوا به؛ فلا يأخذون من الخطب البراقة التلاعب أو التفاخر، بل يستخلصون الحكمة النافعة ويصونونها بميزان الوحي. في هذه الشاشة الخاصة بتفريغ محاضرة لندن، ما يريده الله منك هو "فقه التصفية والتنزيل": خذ أدوات الإقناع الهندسية والذكاء التواصلي بقوة، ونقِّها من أي غرور أو تضليل، واجعل فهمك لأسرار النفس البشرية أداةً لنفع الناس وتقديم قيمة صادقة لا أداةً للاستغلال.',
    realityParagraphEn:
      'The Quran warns against collecting knowledge that never transforms perception or conduct. True people of understanding filter every concept through wisdom—extracting what builds genuine value while discarding ego and manipulation. Studying this complete London Keynote transcript, Allah expects discerning synthesis: master the mechanics of persuasion cleanly while anchoring every word in ethical truth.',
    companionNameAr: 'عقلية عبد الله بن عباس في 2026',
    companionNameEn: 'Abdullah ibn Abbas Mindset in 2026',
    companion2026Ar:
      'لم يكن عبد الله بن عباس مجرد حافظ نصوص، بل كان عالم التحقيق والمقارنة والتنزيل على الوقائع الجديدة؛ يسأل بعمق، ويجمع القرائن، ولا يستكبر عن استخلاص الحكمة وتنقيتها. لو جلس ابن عباس في 2026 أمام تفريغ محاضرة عالمية من ساعتين، لما اكتفى بقراءة العناوين العريضة؛ لقارن كل مبدأ بيعي بنظيره النفسي، وفكك لماذا ينجح في سياق ويفشل في آخر، ثم حوله إلى صياغة عملية يفهمها الموظف التنفيذي في القاهرة ولندن في دقيقتين.',
    companion2026En:
      'Abdullah ibn Abbas mastered deep contextual interrogation—cross-referencing insights, separating core truth from surface noise, and translating complex doctrine into clear field clarity. Reviewing this 2026 masterclass transcript, he would distill each psychological lever down to its exact trigger conditions and ethical limits.',
    hooks: [
      {
        id: 'trans-h1',
        headlineAr: 'هوك الفقه: المعلومة بلا تطبيق عبء على صاحبها',
        headlineEn: 'Comprehension Hook: Unapplied Knowledge Decays',
        actionAr:
          'لا تغادر هذه الشاشة قبل استخراج مبدأ واحد فقط من التفريغ وتكتبه في ملاحظاتك لتجربه في أول محادثة مهنية اليوم.',
        actionEn:
          'Do not leave this transcript until you pick one exact phrase or transition and schedule it for your very next live conversation.',
      },
      {
        id: 'trans-h2',
        headlineAr: 'هوك المصفاة: خذ الآلية واترك الجشع',
        headlineEn: 'Filter Hook: Take the Mechanics, Leave the Ego',
        actionAr:
          'افصل بين "عبقرية التركيبة الإقناعية" وبين "نيّة من استخدمها قديمًا". الآلية الهندسية في الحوار حلالٌ مبارك حين تخدم حقًا حقيقيًا.',
        actionEn:
          'Separate the structural beauty of a persuasion framework from worldly vanity; clean persuasion serving real value is ethical excellence.',
      },
      {
        id: 'trans-h3',
        headlineAr: 'هوك السياق: اسأل "متى تفشل هذه الجملة؟"',
        headlineEn: 'Context Hook: Ask When Any Script Fails',
        actionAr:
          'كما كان ابن عباس يسأل عن أسباب النزول، اسأل عند كل قاعدة هنا: متى تصلح هذه النبرة؟ ومتى تصبح مستفزة لو استُعملت مع عميل مثقف؟',
        actionEn:
          'Like Ibn Abbas probing context, ask of every script: which buyer persona responds to this, and when does it backfire?',
      },
    ],
  },
  'live-pitch': {
    moduleId: 'live-pitch',
    kickerAr: 'واقعيات · عقلية عمرو بن العاص وكشف المستور',
    kickerEn: 'Reality Laws · Amr ibn al-Aas & Reading Behind Words',
    titleAr: 'فراسة المجالس: كيف تسمع ما لم يقله المشتري دون أن تتهمه؟',
    titleEn: 'Boardroom Acumen: Hearing What the Buyer Left Unsaid Without Cynicism',
    quranVerseAr: '﴿وَلَا تَلْبِسُوا الْحَقَّ بِالْبَاطِلِ وَتَكْتُمُوا الْحَقَّ وَأَنتُمْ تَعْلَمُونَ﴾',
    quranVerseEn: '"And do not mix the truth with falsehood or conceal the truth while you know it."',
    quranRefAr: 'سورة البقرة: 42',
    quranRefEn: 'Surah Al-Baqara: 42',
    realityParagraphAr:
      'يعلّمنا القرآن أن الواقع التفاوضي مليء بأقنعة الخوف والمصالح؛ فالمشتري نادرًا ما يقول لك: "أنا خائف من أن يلومني مجلس الإدارة لو فشل المشروع"، بل يختبئ خلف عبارة "السعر مرتفع" أو "سأفكر في الأمر". القانون القرآني هنا يجمع بين البصيرة والعدل: ألا تنخدع بالظاهر الساذج وألا تتحول إلى شكاك يتهم سرائر الناس. ما يريده الله منك عند تحليل الصفقة الحية (LMK) هو كشف الضباب بالصدق والهدوء: ساعد العميل على قول الحقيقة التي يخافها، ولا تخلط أرقامك بالوعود الباطلة، واجعل أمانتك المهنية جسرًا يطمئن له قلبه المتردد.',
    realityParagraphEn:
      'Human counterparts rarely confess their true career fears directly; instead they hide behind polite price or timing objections. Quranic wisdom balances razor-sharp awareness against cynical suspicion: uncover underlying stakes honestly without claiming knowledge of hidden hearts, and never cloak weak ROI inside deceptive hype.',
    companionNameAr: 'عقلية عمرو بن العاص في 2026',
    companionNameEn: 'Amr ibn al-Aas Mindset in 2026',
    companion2026Ar:
      'اشتهر عمرو بن العاص بأن عقله يسمع ما وراء الأصوات ويرى اتجاه الخطوات قبل اكتمالها؛ فحين ترتفع حرارة المجلس، يبرد قراره. لو أدار عمرو مكالمة LMK في 2026، لما صدّق سطح الاعتراض أبدًا؛ لسأل نفسه في اللحظة نفسها: من صاحب المصلحة الحقيقي هنا؟ من الخائف من خسارة منصبه؟ وما الذي يريده الخصم أن أنفعل به الآن؟ ثم يطرح سؤالًا هادئًا يفكك الخوف الحقيقي دون أن يجرح كبرياء المتحدث.',
    companion2026En:
      'Amr ibn al-Aas stayed ice-cold whenever rooms grew heated, decoding timing, hidden incentives, and unspoken anxieties. Running a live LMK deal in 2026, he would never react to surface excuses—he would map who holds real veto power and ask one calm question exposing the silent blocker.',
    hooks: [
      {
        id: 'lp-h1',
        headlineAr: 'هوك السماع: الاعتراض الأول نادرًا ما يكون الحقيقي',
        headlineEn: 'Subtext Hook: The First Objection Is Almost Always Smoke',
        actionAr:
          'حين يقول العميل "غالي" أو "مش فاضي"، لا تدافع؛ اسأل بهدوء عمرو: "لو حُلّ عامل السعر الآن، هل ما زال هناك شيء يمنع الفريق من البدء هذا الشهر؟"',
        actionEn:
          'When told "too expensive," isolate gently: "Putting budget aside for a second, is there anything else stopping the team from launching?"',
      },
      {
        id: 'lp-h2',
        headlineAr: 'هوك البرود الذكي: كلما سخن المجلس، برد قرارك',
        headlineEn: 'Composure Hook: Heat Rises, Your Tempo Drops',
        actionAr:
          'إذا حاول العميل استفزازك في المكالمة، لا تمنحه رد الفعل السريع الذي ينتظره. اصمت ثانيتين ثم سمِّ قلقه باحترام.',
        actionEn:
          'Never give an aggressive buyer the rushed defensive reaction they expect; pause two full seconds and calmly label their operational fear.',
      },
      {
        id: 'lp-h3',
        headlineAr: 'هوك الشفافية: الوضوح يغلق ما تخربه المبالغة',
        headlineEn: 'Clarity Hook: Honest Limits Create Instant Trust',
        actionAr:
          'اذكر نقطة ضعف واحدة غير جوهرية في عرضك بنفسك قبل أن يكتشفها العميل؛ الصدق المسبق يسقط دفاعات أعتى المشترين.',
        actionEn:
          'Proactively state who your offer is NOT built for; voluntary transparency collapses executive skepticism faster than 10 boasts.',
      },
    ],
  },
  tonalities: {
    moduleId: 'tonalities',
    kickerAr: 'واقعيات · هيبة الصوت وحكم لقمان',
    kickerEn: 'Reality Laws · Vocal Gravity & Luqman’s Counsel',
    titleAr: 'هندسة النبرة: لماذا تفتح السكينة ما تغلقه الصراخ والمبالغة؟',
    titleEn: 'Architecture of Tonality: Why Calm Conviction Opens What Volume Closes',
    quranVerseAr: '﴿وَاقْصِدْ فِي مَشْيِكَ وَاغْضُضْ مِن صَوْتِكَ ۚ إِنَّ أَنكَرَ الْأَصْوَاتِ لَصَوْتُ الْحَمِيرِ﴾',
    quranVerseEn: '"And be moderate in your pace and lower your voice; indeed, the most disagreeable of sounds is the voice of donkeys."',
    quranRefAr: 'سورة لقمان: 19',
    quranRefEn: 'Surah Luqman: 19',
    realityParagraphAr:
      'وضع القرآن قانونًا صوتيًا ونفسيًا دقيقًا في وصية لقمان: الصوت العالي المتشنج لا يفرض هيبة، بل يكشف اضطرابًا داخليًا ونفورًا فطريًا لدى السامع؛ أما الصوت الموزون الصادق فيبني "الثلاث عشرات" في قلب المستمع لأن الأذن تلتقط صدق اليقين قبل تحليل الحروف. ما يريده الله منك في هذا الباب هو تطهير نبرتك من التصنع والخوف والتوسل؛ فلا ترفع صوتك لتغطي ضعف حجتك، ولا تهمس بانكسار عبد يطلب رضا الخلق، بل تكلّم بنبرة "الإنسان المستغني بالله، الواثق في قيمة ما يقدم، المحب للخير لمخاطبه".',
    realityParagraphEn:
      'Luqman’s Quranic counsel reveals an auditory law of human psychology: frantic shouting signals insecurity and repels listeners, whereas measured vocal composure commands natural trust. Allah wants your voice stripped of artificial hype and desperate pleading—resonant with genuine conviction and serene concern for the buyer’s good.',
    companionNameAr: 'أسلوب النبي ﷺ وأبي بكر في 2026',
    companionNameEn: 'Prophetic & Abu Bakr Composure in 2026',
    companion2026Ar:
      'كان كلام النبي ﷺ فصلاً بيّنًا يرسخ في القلوب بلا تصنع، وكان أبو بكر الصديق ثابت النبرة ساعة الانهيار الجماعي يقول بحسم هادئ: "أينقص الدين وأنا حي؟". لو كانا يدرّبان فريق مبيعات في 2026 على النبرات العشر، لرفضا النبرة المسرحية المصطنعة؛ ولعلّما الفريق أن "نبرة الرجل العاقل المنصف" و"نبرة الندرة الصادقة" لا تنجحان بالتمثيل، بل بأن تمتلئ قناعتك أولًا بأنك تقدم للعميل إنصافًا وعدلًا.',
    companion2026En:
      'The Prophet ﷺ spoke with unhurried precision that reached hearts directly, and Abu Bakr stood calmest in crisis without raising panic. In a 2026 voice studio, they would reject theatrical fakery—teaching that "reasonable man" tonality works only when fueled by authentic conviction and fairness.',
    hooks: [
      {
        id: 'ton-h1',
        headlineAr: 'هوك الصدر لا الحنجرة: اليقين يسكن في الطبقة المنخفضة',
        headlineEn: 'Resonance Hook: Speak From Calm Certainty, Not Anxiety',
        actionAr:
          'في اللحظة التي تذكر فيها السعر، خفّض سرعة كلامك 30% واجعل نبرة الجملة نازلة للأسفل لا مرتفعة كسؤال يستأذن القبول.',
        actionEn:
          'The moment you state price, slow your cadence 30% and land with downward inflection—never upward-inflect like asking permission.',
      },
      {
        id: 'ton-h2',
        headlineAr: 'هوك الندرة: الغني بالله لا يتسول الاهتمام',
        headlineEn: 'Dignity Hook: Self-Worth Comes From Allah, Not the Buyer',
        actionAr:
          'طبّق نبرة "أهتم بك لكني غير مضطر إليك"؛ لأن رزقك مكتوب عند الله لا في جيب هذا المشتري وحده.',
        actionEn:
          'Speak with caring detachment—your provision comes from Allah, never from one prospect’s signature.',
      },
      {
        id: 'ton-h3',
        headlineAr: 'هوك الوقفة: السكوت الذكي يزن عشر جمل',
        headlineEn: 'Pause Hook: Three Silent Seconds Beat Ten Nervous Words',
        actionAr:
          'بعد طرح سؤال الإغلاق أو كشف الفجوة، اصمت تمامًا واترك العميل يواجه ضميره وعقله دون أن تشوّش عليه بتبرير إضافي.',
        actionEn:
          'After your closing question, go dead silent for 3 full seconds—never step on the prospect’s internal decision process.',
      },
    ],
  },
  mindset: {
    moduleId: 'mindset',
    kickerAr: 'واقعيات · المصيبة والصدمة والتحرر من الاعتمادية',
    kickerEn: 'Reality Laws · Freedom From Trauma & Creation Dependence',
    titleAr: 'نجاة القلب بعد الرفض والصدمات: لا تصبح نسخةً ممن آذاك',
    titleEn: 'Surviving Rejection Without Hardening: Never Mirror Those Who Hurt You',
    quranVerseAr: '﴿مَا أَصَابَ مِن مُّصِيبَةٍ إِلَّا بِإِذْنِ اللَّهِ ۗ وَمَن يُؤْمِن بِاللَّهِ يَهْدِ قَلْبَهُ﴾',
    quranVerseEn: '"No disaster strikes except by permission of Allah. And whoever believes in Allah—He will guide his heart."',
    quranRefAr: 'سورة التغابن: 11',
    quranRefEn: 'Surah At-Taghabun: 11',
    realityParagraphAr:
      'هنا قلب الوثيقة التي بين أيدينا: أخطر ما في الصدمات وخسارة الصفقات وخذلان الناس ليس أنها أوجعتك، بل أن تقنعك بأن الرحمة ضعف، والثقة غباء، والنجاة في القسوة أو التلاعب بالناس. القرآن لا يعدك بألا تصاب أو تُرفض، بل يعدك بالأعمق: ﴿وَمَن يُؤْمِن بِاللَّهِ يَهْدِ قَلْبَهُ﴾ — أن يهدي قلبك داخل الألم فلا ينقلب من مظلوم إلى ظالم، ولا يختبئ خلف سور بارد من الجفاء والاعتمادية أو وهم السيطرة. ما يريده الله منك في محراب الهوية أن تعود من الخلق إلى رب الخلق؛ فلا تقيس قيمتك بقبول عميل أو رفضه، ولا تدخل بيتك محملاً بغضب السوق لتسكبه على أهلك، بل تخرج من كل تجربة قلبًا يداوي لأنه ذاق الألم لا يدًا تجرح.',
    realityParagraphEn:
      'The gravest danger of betrayal or deal trauma is not pain itself—it is letting pain persuade you that mercy is weakness and manipulation is survival. Allah promises heart-guidance inside hardship: stay anchored so wound never breeds tyranny, replace anxious control illusions with divine reliance, and stop outsourcing your self-worth to buyers.',
    companionNameAr: 'عقلية يوسف الصديق وأبي بكر الصديق في 2026',
    companionNameEn: 'Prophet Yusuf & Abu Bakr Resilience in 2026',
    companion2026Ar:
      'تأمل نبي الله يوسف: أُلقي في الجب وسُجن ظلمًا، لكنه لم يسمّ نفسه أبدًا "المظلوم المكسور" ولم يجعل جرحه مبررًا للانتقام؛ بل خرج من كل محنة بوظيفة جديدة حتى مكنه الله فعفا وأصلح. لو واجه يوسف أو الصديق خسارة عملاء كبار أو غدر شركاء في 2026، لما بنيا جدار قسوة يمنع الصادقين، ولا غرقا في تعاطي السيطرة العصبية؛ لوضعا حدودًا قانونية عادلة تحمي الأمانة دون انتقام، وبقيا على نقاء القلب وحسن الظن بالله.',
    companion2026En:
      'Prophet Yusuf refused to let betrayal define his identity—moving from pit to palace without turning cruel, then forgiving from strength. In 2026 market crises, he would establish ironclad contractual boundaries against bad actors while preserving an open, merciful heart toward honest allies.',
    hooks: [
      {
        id: 'mind-h1',
        headlineAr: 'هوك إيقاف سلسلة الأذى: لا تنقل جرح السوق لبيتك',
        headlineEn: 'Boundary Hook: Stop the Chain of Pain With You',
        actionAr:
          'إذا خسرت صفقة أو أهانك عميل فظ، قل قبل دخول بيتك: "اللهم اجعلني آخر حلقة في سلسلة الأذى، ولا تجعل أهلي يدفعون ثمن معركة لم يكونوا طرفًا فيها."',
        actionEn:
          'After a brutal rejection, pause before stepping home: protect your family from absorbing stress meant for market battles.',
      },
      {
        id: 'mind-h2',
        headlineAr: 'هوك التحرر من الاعتمادية: قيمتك لا تُشترى ولا تُباع',
        headlineEn: 'Sovereignty Hook: Never Outsource Dignity to Acceptance',
        actionAr:
          'العميل يرفض عرضًا في لحظة، لا يرفض إنسانيتك. فك ارتباط احترامك لذاتك بنتائج المبيعات فورًا لتفاوض بوقار السيادة لا بذل الحاجة.',
        actionEn:
          'Buyers reject proposals, not your human worth. Detach ego from closing rate to negotiate with clean sovereign poise.',
      },
      {
        id: 'mind-h3',
        headlineAr: 'هوك الجدار والباب: حدود عادلة تحرسها البصيرة',
        headlineEn: 'Gate Hook: Guard Your Heart With a Door, Not a Concrete Wall',
        actionAr:
          'تعلم من الخداع المهني وضع عقودًا واضحة، لكن لا تعاقب عميلًا شريفًا جديدًا بذنب شريك خائن قديم.',
        actionEn:
          'Upgrade your contract protection after losses, without punishing future trustworthy partners for someone else’s past dishonesty.',
      },
    ],
  },
  'global-playbook': {
    moduleId: 'global-playbook',
    kickerAr: 'واقعيات · عقلية عثمان التاجر الكسيب والتقوى',
    kickerEn: 'Reality Laws · Uthman the Sovereign Merchant & Taqwa',
    titleAr: 'ثروة في اليد وحرية في القلب: فقه الكسب العالمي بلا طغيان',
    titleEn: 'Wealth in Hand, Freedom in Heart: Global Commerce Governed by Integrity',
    quranVerseAr: '﴿فَإِذَا قُضِيَتِ الصَّلَاةُ فَانتَشِرُوا فِي الْأَرْضِ وَابْتَغُوا مِن فَضْلِ اللَّهِ وَاذْكُرُوا اللَّهَ كَثِيرًا لَّعَلَّكُمْ تُفْلِحُونَ﴾',
    quranVerseEn: '"And when the prayer has been concluded, disperse within the land and seek from the bounty of Allah, and remember Allah often that you may succeed."',
    quranRefAr: 'سورة الجمعة: 10',
    quranRefEn: 'Surah Al-Jumu’ah: 10',
    realityParagraphAr:
      'يحسم القرآن العلاقة بين السعي التجاري العالمي وبين الإيمان في قاعدة واحدة: العمل والكسب في الأسواق ليس نقيضًا للتقوى، بل هو ميدانها الأصيل إذا اقترن بذكر الله والأمانة! والخطأ القاتل الذي يقع فيه كثيرون إما كسل يتقنع بالزهد، أو طغيان يعبد الأرقام. ما يريده الله منك في دليل المبيعات والتسويق العالمي أن تبني "تقوى الوقاية": أن تجتهد عقليًا بأقصى طاقة لفهم أسواق العالم وهندسة القيمة والالتزام بالمواعيد والمقاييس المؤسسية، وأن يبقى قلبك فقيرًا إلى الله مستغنيًا عن سجود الدرهم والدينار، موقنًا أن البركة والاستمرارية مع الصدق والوفاء بالعقود.',
    realityParagraphEn:
      'The Quran commands active enterprise—"disperse through the earth and seek Allah’s bounty"—explicitly pairing commercial mastery with constant mindfulness of Allah. True piety never excuses laziness, nor does ambition justify idolatry of revenue. Operate globally with world-class precision while holding profits lightly in your hand, never inside your heart.',
    companionNameAr: 'عقلية عثمان بن عفان وعبد الرحمن بن عوف في 2026',
    companionNameEn: 'Uthman ibn Affan & Abdur Rahman ibn Awf in 2026',
    companion2026Ar:
      'جمع عثمان بن عفان بين صفتين يندر اجتماعهما: شدة القدرة على الكسب وشدة الحرية مما كسب؛ يجهز القوافل بحساب مخاطر دقيق، ثم ينفقها في لحظة أزمة دون أن تهتز ثقته. لو أدار عثمان وعبد الرحمن بن عوف توسعًا تجاريًا في 2026، لدرسا أسواق رأس المال واللوجستيات بذهن ثاقب، ولصنعا سمعةً في العقود تجعل أكبر الشركات العالمية توقع معهما لثقتها أن كلمتهما ومواصفات تسليمهما لا يتطرق إليهما غش.',
    companion2026En:
      'Uthman combined elite capital stewardship and supply-chain foresight with total spiritual detachment from wealth. In 2026 global B2B markets, Uthman and Abdur Rahman ibn Awf would master unit economics, protect liquidity, and earn ironclad market trust where their signature is pure gold.',
    hooks: [
      {
        id: 'gp-h1',
        headlineAr: 'هوك التجارة: السوق يحترم العين المدربة واليد النظيفة',
        headlineEn: 'Merchant Hook: Prepared Eyes Catch Divine Provision',
        actionAr:
          'إمداد الله يأتي غالبًا في صورة فرصة تحتاج إلى عين تفهم الأرقام وسيولة احتفظت بها بحكمة؛ جهّز ملفاتك وعروضك قبل أن تطلب الفرص.',
        actionEn:
          'Provision often arrives disguised as a complex market window—keep your metrics sharp and delivery spotless to catch it.',
      },
      {
        id: 'gp-h2',
        headlineAr: 'هوك السمعة: الأمانة أصل رأسمالي يتضاعف مركبًا',
        headlineEn: 'Reputation Hook: Ironclad Integrity Compounds Fastest',
        actionAr:
          'لو اكتشفت ثغرة في صالح العميل لم ينتبه لها في العقد، نبّهه إليها بنفسك؛ هذه اللقطة تشتري لك ولاءً لا تشتريه ملايين الإعلانات.',
        actionEn:
          'Flag contract nuances that protect the client’s downside before they spot them—that single act creates lifetime referrals.',
      },
      {
        id: 'gp-h3',
        headlineAr: 'هوك البركة: القيمة الفائقة هي أساس الثراء المستدام',
        headlineEn: 'Bounty Hook: Real Value Outlasts Clever Tricks',
        actionAr:
          'راجع منتجك اليوم: هل تدفع أنت شخصيًا ثمنه عن طيب نفس لو كنت مكان العميل؟ إن لم يكن كذلك، طوّره حتى يستحق كل دولار.',
        actionEn:
          'Ask brutally: would you gladly buy your own offer at full price? Upgrade delivery until the answer is an undeniable yes.',
      },
    ],
  },
  cultural: {
    moduleId: 'cultural',
    kickerAr: 'واقعيات · قانون التعارف والحكمة السياقية',
    kickerEn: 'Reality Laws · Cultural Intelligence & Fairness',
    titleAr: 'فهم طبائع الأسواق: التوازن بين كرم العلاقة وصرامة العقد',
    titleEn: 'Navigating Cultural Realities: Balancing Relational Warmth With Contractual Rigor',
    quranVerseAr: '﴿يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾',
    quranVerseEn: '"O mankind, We created you from male and female and made you peoples and tribes that you may know one another."',
    quranRefAr: 'سورة الحجرات: 13',
    quranRefEn: 'Surah Al-Hujurat: 13',
    realityParagraphAr:
      'قرّر القرآن أن التنوع الثقافي واختلاف طبائع الشعوب قانون كوني مقصود للتعارف وتبادل المنافع لا للتعالي أو الصدام. فالسوق المصري والعربي تحكمه قيم الكرامة، والشهامة، وبناء الثقة الشخصية قبل الورق، بينما السوق الغربي تحكمه الأنظمة الصارمة، ومؤشرات الأداء (KPIs)، واحترام الوقت الحرفي. ما يريده الله منك في هذا المحور المزدوج هو "الإنصاف والكياسة دون ذوبان": احترم ثقافة كل عميل وتحدث بلغته النفسية والمهنية من غير نفاق أو احتقار لثقافتك، واجمع بين دفء المروءة العربية وبين التزام العقود وتوثيق الحقوق.',
    realityParagraphEn:
      'Cultural diversity is a deliberate Quranic law meant for mutual understanding rather than friction. Egyptian and MENA boardrooms honor relational warmth, personal trust, and face-saving dignity, whereas Western enterprises prize granular metrics and contractual cadence. Allah asks you to adapt respectfully without hypocrisy—combining noble relational warmth with airtight documented terms.',
    companionNameAr: 'عقلية عمرو بن العاص والصحابة في الأمصار 2026',
    companionNameEn: 'Amr ibn al-Aas Cross-Border Governance in 2026',
    companion2026Ar:
      'حين دخل عمرو بن العاص والصحابة مصر والشام وفارس، لم يحكموا الناس بعصا غليظة جاهلة بأعرافهم؛ بل درسوا طبائع أهل كل بلد وحفظوا عهودهم وتحدثوا إليهم بما يفهمونه مع الحفاظ التام على عدالة الميزان. لو قاد عمرو التفاوض بين شركة مصرية في القاهرة وصندوق غربي في لندن عام 2026، لعرَف متى يستخدم دفء القهوة والتقدير العائلي لبناء الألفة في القاهرة، ومتى ينقل نفس المشروع في جدول ROI موثق بدقة للجنة لندن.',
    companion2026En:
      'Amr ibn al-Aas governed cross-cultural provinces by respecting local customs while maintaining transparent law and fairness. Bridging Cairo and London deals in 2026, he would warm relationships naturally in Cairo while simultaneously presenting institutional risk matrices and milestone SLAs to global boards.',
    hooks: [
      {
        id: 'cul-h1',
        headlineAr: 'هوك المروءة: في مصر لا تبع قبل أن تطمئن القلوب',
        headlineEn: 'MENA Hook: Establish Personal Respect Before Clauses',
        actionAr:
          'في صفقات القاهرة والخليج، خذ 4 دقائق صادقة للترحيب وتقدير مكانة صاحب القرار وحفظ كرامته أمام فريقه قبل فتح أي جدول أسعار.',
        actionEn:
          'In Cairo and GCC rooms, invest 4 sincere minutes honoring leadership dignity and relationship warmth before opening pricing tables.',
      },
      {
        id: 'cul-h2',
        headlineAr: 'هوك التوثيق: الثقة بالقلب والعقد بالكتابة',
        headlineEn: 'Documentation Hook: Trust With the Heart, Sign With Clarity',
        actionAr:
          'امتثالًا لأمر القرآن في آية الدَّين ﴿فَاكْتُبُوهُ﴾، لا تترك شروط التسليم والمدفوعات لكلمة "عيب إحنا إخوات" في الصفقات الكبرى؛ الكتابة تحمي الأخوّة لا تخوّنها.',
        actionEn:
          'Following the Quranic mandate to record obligations in writing, clear SLAs protect brotherhood rather than questioning trust.',
      },
      {
        id: 'cul-h3',
        headlineAr: 'هوك الندية: لا عقدة خواجة ولا غرور محلي',
        headlineEn: 'Sovereignty Hook: Zero Inferiority, Zero Arrogance',
        actionAr:
          'فاوض الغربي بثقة نِدّ يعرف قيمة كفاءته، وفاوض المحلي بتواضع خبير يقدّر ظروف السوق الواقعية.',
        actionEn:
          'Negotiate with global enterprises as an equal partner in capability, and with local founders with grounded market realism.',
      },
    ],
  },
  'training-lab': {
    moduleId: 'training-lab',
    kickerAr: 'واقعيات · سنة الإعداد والتحصين المسبق',
    kickerEn: 'Reality Laws · Advance Readiness & Disciplined Rehearsal',
    titleAr: 'سنة الأخذ بالأسباب: لماذا يكشف التدريبُ ما تخفيه أوهامُ الحماس؟',
    titleEn: 'The Law of Preparation: Why Rehearsal Exposes What Hype Conceals',
    quranVerseAr: '﴿وَأَعِدُّوا لَهُم مَّا اسْتَطَعْتُم مِّن قُوَّةٍ﴾',
    quranVerseEn: '"And prepare against them whatever you are able of power."',
    quranRefAr: 'سورة الأنفال: 60',
    quranRefEn: 'Surah Al-Anfal: 60',
    realityParagraphAr:
      'الإيمان في التصور القرآني لا يعرف الارتجال الكسول الذي ينتظر النجاح بالتمني؛ فقد قرن الله الأمر بالتوكل دائمًا بأقصى استطاعة ممكنة من الإعداد والتمحيص. والضغط الشديد في غرف المفاوضات الحقيقية لا يرفع مستوى الإنسان، بل يخفضه إلى مستوى تدريبه وتجهيزه المسبق! ما يريده الله منك في مختبر التدريب والمحاكاة هو "إتقان الصنعة" انطلاقًا من حديث «إن الله يحب إذا عمل أحدكم عملاً أن يتقنه»؛ فدرّب لسانك وعقلك على أسوأ الاعتراضات الآن في الغرفة الآمنة حتى لا ترتجف أو تتنازل عن الحق أو تغضب وتظلم وقت الضغط الميداني.',
    realityParagraphEn:
      'Quranic faith never substitutes wishful thinking for rigorous readiness—Allah explicitly links victory with preparing every ounce of legitimate strength. Under real boardroom pressure, you do not rise to expectations; you fall to your level of rehearsal. Train tirelessly here in low-stakes drills so truth and composure hold firm under fire.',
    companionNameAr: 'عقلية سعد بن أبي وقاص وخالد في الاستعداد 2026',
    companionNameEn: 'Sa’d ibn Abi Waqqas & Khalid Combat Prep in 2026',
    companion2026Ar:
      'كان سعد بن أبي وقاص يشد قوسه ألف مرة في التدريب قبل أن يطلقه في الميدان، لكنه لم يكن يسدد سهمه قط دون سؤال القلب: هل الهدف حق؟ وهل النية صافية؟ لو تدرب سعد وخالد في مختبر 2026، لما استثقلا إعادة السيناريو 20 مرة متتالية لتنقية الرد من الارتباك واللجلجة، ولكنهما سيجعلان أول اختبار في التدريب هو طهارة المقصد: ألا أدرب نفسي على حيلة تؤذي بريئًا.',
    companion2026En:
      'Sa’d ibn Abi Waqqas honed archery through relentless repetition while checking his heart before every shot: is the target worthy and lawful? In a 2026 simulation lab, he and Khalid would drill tough objections 20 times until calm clarity was automatic, never wasting precision on deceitful ends.',
    hooks: [
      {
        id: 'lab-h1',
        headlineAr: 'هوك الممارسة: العرق في التدريب يمنع النزيف في الصفقة',
        headlineEn: 'Drill Hook: Sweat in Rehearsal Prevents Bleeding in Live Calls',
        actionAr:
          'لا تجرب جملة إغلاق أو رد اعتراض لأول مرة في مكالمة بمئة ألف دولار؛ قلها بصوت عالٍ 10 مرات هنا حتى تخرج بلسان ثابت طبيعي.',
        actionEn:
          'Never debut an objection rebuttal on a $100k prospect—rehearse it aloud 10 times here until cadence sounds effortless.',
      },
      {
        id: 'lab-h2',
        headlineAr: 'هوك السهم النظيف: اختبر الهدف قبل تطوير المهارة',
        headlineEn: 'Sa’d Hook: Audit the Target Before Drawing the Bow',
        actionAr:
          'قبل أن تتقن الرد على العميل، اسأل: هل هذا الحل فعلاً سيصلح حياته أو شركته؟ إذا نعم، أطلق سهم الإقناع بكل قوتك وإخلاصك.',
        actionEn:
          'Verify first that your solution truly serves the buyer’s mission; once verified, deploy every ounce of persuasive mastery.',
      },
      {
        id: 'lab-h3',
        headlineAr: 'هوك المراجعة: لا تعاقب حامل الحقيقة بل صحح الأداء',
        headlineEn: 'Audit Hook: Critique the Script, Never Shame the Ego',
        actionAr:
          'سجل محاكاة دقيقة واحدة لنفسك اليوم واستمع لها بنقد موضوعي هادئ كقائد يبحث عن الثغرات ليغلقها.',
        actionEn:
          'Record a 60-second mock rebuttal today and review it clinically to patch hesitations and filler words.',
      },
    ],
  },
  cards: {
    moduleId: 'cards',
    kickerAr: 'واقعيات · سنة التذكر وتثبيت الأصول',
    kickerEn: 'Reality Laws · Anchoring Core Principles Through Recall',
    titleAr: 'قوة الاستدعاء السريع: تثبيت المبادئ كي لا تسرقك لحظة الغفلة',
    titleEn: 'Rapid Principle Recall: Fixing Truths Before High Pressure Triggers Drift',
    quranVerseAr: '﴿وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ﴾',
    quranVerseEn: '"And We have certainly made the Quran easy for remembrance, so is there any who will remember?"',
    quranRefAr: 'سورة القمر: 17',
    quranRefEn: 'Surah Al-Qamar: 17',
    realityParagraphAr:
      'من قوانين النفس البشرية في القرآن أن الغفلة والنسيان يعترضان الإنسان بالضرورة، ولذلك كرر الله القصص والأصول في كتابه الحكيم لتثبيت القلب عند الصدمة الأولى لا بعد فوات الأوان! كروت المراجعة ليست مجرد بطاقات مذاكرة، بل هي وسيلة لغرس القواعد في الذاكرة السريعة حتى تستدعي الحكمة في الثانية الحاسمة. ما يريده الله منك هنا هو مداومة التذكير والمراجعة الصادقة للنفس: تذكر حقوق العميل، تذكر عيوب الكبرياء التفاوضي، وتذكر أن الثبات عند الفتنة والضغط ثمرة تكرار الوعي قبل المعركة.',
    realityParagraphEn:
      'Human cognition naturally drifts into forgetfulness under stress, which is why the Quran reinforces foundational laws repeatedly so remembrance guides the exact moment of decision. These 20 revision cards forge fast mental reflexes; Allah calls you to consistent self-reminder so integrity and calm clarity govern your tongue in split-second pivots.',
    companionNameAr: 'عقلية الحفاظ والعلماء من الصحابة في 2026',
    companionNameEn: 'Scholar-Companions Rapid Recall in 2026',
    companion2026Ar:
      'كان الصحابة يتدارسون الآيات والوصايا النبوية ويراجعونها في مجالسهم حتى تصير حاضرة في أذهانهم كالنفس؛ فإذا فاجأهم موقف أو شبهة أو حرب، انطلقت الحكمة جاهزة بلا تلعثم. لو استخدم الصحابة بطاقات مراجعة في 2026، لما حفظوها للتسميع الشكلي؛ بل لمراجعتها يوميًا في دقيقتين قبل دخول السوق لتذكير النفس بأحكام البيع والشراء وقواعد الإقناع النزيه.',
    companion2026En:
      'The Companions continually rehearsed prophetic wisdom in circles until principles surfaced instinctively under pressure. Using 2026 flashcards, they would spend 3 minutes before market hours calibrating mental reflexes around fairness, composure, and precision.',
    hooks: [
      {
        id: 'crd-h1',
        headlineAr: 'هوك الـ 3 دقائق: ثبّت المبدأ قبل أن يختبرك السوق',
        headlineEn: '3-Minute Hook: Prime Your Reflexes Before Calls Begin',
        actionAr:
          'اقرأ 5 كروت عشوائية صباح كل يوم عمل قبل فتح إيميلك؛ هذه الـ 180 ثانية تغير بوصلة قراراتك طوال اليوم.',
        actionEn:
          'Flip 5 random cards every morning before opening email—those 180 seconds lock strategic posture all day.',
      },
      {
        id: 'crd-h2',
        headlineAr: 'هوك الصدمة الأولى: الوعي وقت السكون ينقذك وقت الغضب',
        headlineEn: 'Anchor Hook: Decisions Made in Peace Hold in Storms',
        actionAr:
          'احفظ الكرت الذي يمثل أكبر نقطة ضعف لديك الآن (مثل خصم السعر المبكر) واجعله قاعدة مكتوبة أمام عينيك على المكتب.',
        actionEn:
          'Pin the card covering your weakest leak (e.g., premature discounting) visibly beside your monitor today.',
      },
      {
        id: 'crd-h3',
        headlineAr: 'هوك الإجمال: خير الكلام ما قلّ ودلّ وأثمر عملاً',
        headlineEn: 'Clarity Hook: Mastery Means Condensing Wisdom Into Action',
        actionAr:
          'لخص الكرت بلسانك في جملة واحدة عامية/بسيطة لزميلك؛ ما لا تستطيع تبسيطه لم تفهمه بعد بالكامل.',
        actionEn:
          'Explain one card in plain words to a colleague today—what you cannot simplify, you have not yet mastered.',
      },
    ],
  },
  exam: {
    moduleId: 'exam',
    kickerAr: 'واقعيات · قانون الابتلاء وتمحيص الكفاءة',
    kickerEn: 'Reality Laws · Evaluation & Separating Substance From Claim',
    titleAr: 'امتحان الميدان: الدليل العملي يفرز الصادق من المدعي',
    titleEn: 'The Proving Ground: Why Evaluation Separates Mastery From Illusion',
    quranVerseAr: '﴿أَحَسِبَ النَّاسُ أَن يُتْرَكُوا أَن يَقُولُوا آمَنَّا وَهُمْ لَا يُفْتَنُونَ﴾',
    quranVerseEn: '"Do the people think that they will be left to say, \'We believe\' and they will not be tried?"',
    quranRefAr: 'سورة العنكبوت: 2',
    quranRefEn: 'Surah Al-Ankabut: 2',
    realityParagraphAr:
      'يؤسس القرآن لقانون كوني صارم: الادعاء سهل على كل لسان، لكن المحك الحقيقي الذي يظهر معدن الإنسان هو "الاختبار". فالامتحان ليس عقوبة، بل هو كاشف رحيم يريك مواضع الوهم في فهمك قبل أن يدفع عميلك أو مستقبلك ثمن جهلك! ما يريده الله منك في هذا الامتحان الشامل هو الصدق مع النفس والأمانة العلمية: لا تبحث عن مجرد علامة نجاح شكلية لتخدع بها غرورك، بل افرح بكل سؤال تكشف فيه ثغرة في منطقك فتصلحها وتزداد كفاءةً ونفعًا.',
    realityParagraphEn:
      'Claims cost nothing; reality audits everything through testing. Quranic law frames evaluation not as punishment, but as merciful diagnosis revealing hidden blind spots before real clients pay the price. Approach this comprehensive exam with intellectual honesty—celebrate every mistake you uncover here so your field integrity stands unblemished.',
    companionNameAr: 'عقلية عمر بن الخطاب في محاسبة القادة 2026',
    companionNameEn: 'Umar ibn al-Khattab Rigorous Vetting in 2026',
    companion2026Ar:
      'كان عمر بن الخطاب رضي الله عنه يضع الولاة والقادة تحت اختبارات دقيقة قبل تكليفهم بأمانات الناس، ثم يراجع حساباتهم بدقة بالغة قائلًا: "حاسبوا أنفسكم قبل أن تُحاسبوا". لو أشرف عمر على شهادة دبلومة مبيعات في 2026، لما منحها لمن يجتاز الأسئلة بالتخمين أو الحفظ السطحي، بل لمن يثبت في كل موقف صعب أن أمانته تفوق طمعه وأن عقله يزن العواقب.',
    companion2026En:
      'Umar ibn al-Khattab audited every governor before granting authority: "Hold yourselves to account before you are held to account." Reviewing a 2026 executive diploma, he would never approve surface memorization—only proven ethical judgment and battle-tested competence.',
    hooks: [
      {
        id: 'exm-h1',
        headlineAr: 'هوك المحاسبة: الخطأ هنا مجاني، وفي الصفقة بملايين',
        headlineEn: 'Audit Hook: Mistakes Here Are Free; In Boardrooms They Cost Millions',
        actionAr:
          'لا تتضايق لو أخطأت في سؤال صعب؛ توقف واقرأ لماذا فشل اختيارك بفضول العالم الذي اكتشف منجم إصلاح.',
        actionEn:
          'Treat every missed exam question like a discovered security patch—read the tactical breakdown immediately.',
      },
      {
        id: 'exm-h2',
        headlineAr: 'هوك الأهلية: الشهادة ثمرة جدارة لا ورقة تزيين',
        headlineEn: 'Merit Hook: Credentials Mean Nothing Without Competence',
        actionAr:
          'اجعل هدفك إتقان 100% من المنطق خلف الإجابات الصحيحة، لا مجرد جمع درجة مرور سريع.',
        actionEn:
          'Aim for 100% understanding of why winners work rather than settling for a bare passing score.',
      },
      {
        id: 'exm-h3',
        headlineAr: 'هوك النزاهة: لا تغش نفسك فالسوق لا يعرف المجاملة',
        headlineEn: 'Integrity Hook: You Cannot Fake Competence to a Smart CFO',
        actionAr:
          'اعتمد على استيعابك الخالص في كل سؤال؛ ففي غرفة المفاوضات الحقيقية لن يكون معك زر مراجعة سرية.',
        actionEn:
          'Answer strictly from internal judgment—live boardrooms leave zero room for borrowed confidence.',
      },
    ],
  },
  'hormozi-academy': {
    moduleId: 'hormozi-academy',
    kickerAr: 'واقعيات · الإحسان الفائق وخلق القيمة الكبرى',
    kickerEn: 'Reality Laws · Overwhelming Value & Grand Slam Excellence',
    titleAr: 'قانون الإحسان في العروض: أعطِ أضعاف ما يتوقع المشتري فيُحرج الرفض',
    titleEn: 'The Quranic Law of Ihsan: Deliver Value So Overwhelming Denial Dissolves',
    quranVerseAr: '﴿هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ﴾',
    quranVerseEn: '"Is the reward for good anything but good?"',
    quranRefAr: 'سورة الرحمن: 60',
    quranRefEn: 'Surah Ar-Rahman: 60',
    realityParagraphAr:
      'يربط القرآن بين "الإحسان" — وهو أن تعطي أكثر مما تأخذ وتتقن فوق الواجب — وبين استجابة الفطرة الإنسانية والبركة الإلهية. وسر عروض الـ 100 مليون دولار عند هورموزي يلتقي تمامًا مع هذا القانون الواقعي: البائع الجشع يسأل "كيف آخذ أكبر مال بأقل جهد؟"، فيقاومه الناس بالشك؛ أما المحسن العاقل فيسأل "كيف أنزع كل مخاطر العميل وأصنع له نتيجةً تفوق ثمنها بعشرة أضعاف؟". ما يريده الله منك في هذه الموسوعة هو استبدال عقلية "القنص السريع" بعقلية "العطاء المضمون": لا تخدع بضمانات وهمية مخادعة، بل تحمل جزءًا حقيقيًا من مخاطرة العميل وخدمته بإتقان يشعر معه أنه رابح يقينًا.',
    realityParagraphEn:
      'Ihsan—giving visibly more excellence than strictly owed—is a Quranic principle that unlocks natural human reciprocity and divine blessing. Hormozi’s Grand Slam framework aligns with this reality law: greedy sellers try extracting maximum money for minimum effort, triggering buyer suspicion; ethical masters multiply real outcomes and shoulder fair risk. Replace quick-cash chasing with undeniably generous transformation.',
    companionNameAr: 'عقلية عبد الرحمن بن عوف وعثمان في البذل التجاري 2026',
    companionNameEn: 'Abdur Rahman ibn Awf Value Creation in 2026',
    companion2026Ar:
      'دخل عبد الرحمن بن عوف سوق المدينة بلا رأس مال قائلاً: "دلوني على السوق"، فبدأ بخلق قيمة وحسن معاملة وبركة في الهامش البسيط حتى صار من أغنى رجال الأمة وأكثرهم بركة. لو بنى عبد الرحمن عرض B2B في 2026، لما قدّم باقة فقيرة هزيلة ثم تسوّل شيكًا ضخمًا؛ لبنى عرضًا متكاملًا يحل كل عقبة تقف أمام نجاح المشتري، بضمانٍ واضحِ الشروط لا ظلم فيه لأحد، فتتسابق إليه الشركات ثقةً بأمانته وكفاءته.',
    companion2026En:
      'Abdur Rahman ibn Awf arrived penniless, asked only "Show me the market," and built immense, blessed wealth through fairness, smart inventory, and reliable fulfillment. Designing a 2026 Grand Slam offer, he would bundle exact solutions for every bottleneck, offer transparent risk-reversal, and refuse deceptive scarcity.',
    hooks: [
      {
        id: 'ha-h1',
        headlineAr: 'هوك الإحسان: اضرب قيمة النتيجة في 10 قبل طلب السعر',
        headlineEn: 'Value Hook: 10x Outcome Value Before Quoting Price',
        actionAr:
          'أضف إلى عرضك اليوم عنصر تسريع واحدًا مجاني التكلفة عليك لكنه يوفر على العميل شهورًا من التعب؛ هنا تتحول المقارنة السعرية لمستحيلة.',
        actionEn:
          'Add one high-impact implementation accelerator that removes 90% of buyer friction—making price comparisons irrelevant.',
      },
      {
        id: 'ha-h2',
        headlineAr: 'هوك الأمانة: الضمان الصادق يوجب الالتزام لا التحايل',
        headlineEn: 'Guarantee Hook: Never Write Fine Print to Trap Buyers',
        actionAr:
          'اجعل شروط ضمان استرداد المال أو الأداء واضحة ومكتوبة في صدر الصفحة؛ فالضمان الملتف بالخداع يمحق البركة والسمعة.',
        actionEn:
          'Make guarantee milestones crystal clear and fair—tricky fine print destroys trust and forfeits divine blessing.',
      },
      {
        id: 'ha-h3',
        headlineAr: 'هوك الحل الكامل: أزل كل عذر يمنع العميل من النجاح',
        headlineEn: 'Friction Hook: Solve the Next Problem Too',
        actionAr:
          'سجل أكبر 3 عقبات يواجهها عميلك بعد شراء خدمتك مباشرة، وضع لها قوالب جاهزة داخل العرض لتكسر خوفه من الفشل.',
        actionEn:
          'List the top 3 obstacles buyers face immediately after signing and bundle done-for-you templates that eliminate them.',
      },
    ],
  },
  'hormozi-pro-tools': {
    moduleId: 'hormozi-pro-tools',
    kickerAr: 'واقعيات · الميزان والقسطاس المستقيم في التسعير',
    kickerEn: 'Reality Laws · Exact Measure & Unbiased Pricing Balance',
    titleAr: 'قسطاس الأرقام العادل: لماذا يكافئ الواقعُ من يزن القيمة بدقة؟',
    titleEn: 'The Even Balance: Why Markets Reward Founders Who Respect Unit Economics',
    quranVerseAr: '﴿وَأَوْفُوا الْكَيْلَ إِذَا كِلْتُمْ وَزِنُوا بِالْقِسْطَاسِ الْمُسْتَقِيمِ ۚ ذَٰلِكَ خَيْرٌ وَأَحْسَنُ تَأْوِيلًا﴾',
    quranVerseEn: '"And give full measure when you measure, and weigh with an even balance. That is the best way and best in result."',
    quranRefAr: 'سورة الإسراء: 35',
    quranRefEn: 'Surah Al-Isra: 35',
    realityParagraphAr:
      'يقرر القرآن حقيقة اقتصادية ثابتة لا تتبدل: التوازن الدقيق والعدل في الموازين هو أساس بقاء الأسواق ونمائها ("وأحسن تأويلاً" أي أزكى عاقبةً واستقرارًا). فالعواطف والمجاملات في التسعير أو الجهل بنسبة تكلفة الاستحواذ (CAC) إلى القيمة الدائمة للعميل (LTV) ليست كرمًا، بل ظلم يدمر الشركة ويضيع حقوق الموظفين والعملاء معًا! ما يريده الله منك في أدوات هورموزي الـ 7 هو الانضباط الحسابي العادل: قِس أرقامك بصدق بلا تجميل كاذب، وسعّر بما يكفل لك قوةً تستمر بها في خدمة عملائك بإحسان ويمنح العميل عائداً عادلاً مباركًا.',
    realityParagraphEn:
      'Giving full, exact measure is an explicit Quranic mandate whose fruit is superior long-term sustainability. Blind underpricing or ignoring CAC-to-LTV ratios is not generosity—it is financial negligence that harms employees, clients, and solvency alike. Allah commands exact fairness in accounts: audit unit economics honestly and price so both sides thrive.',
    companionNameAr: 'عقلية إدارة أسواق المدينة والعدل المحاسبي 2026',
    companionNameEn: 'Prophetic Market Standards & Honest Math in 2026',
    companion2026Ar:
      'أرسى النبي ﷺ والصحابة في سوق المدينة نظام شفافية تامة في المكاييل والأسعار ومنع الغرر والجهالة، وكان عمر بن الخطاب يطوف الأسواق يراقب الميزان ويحذّر التجار من التلاعب. لو جلس الصحابة على لوحة أدوات التسعير واقتصاديات الوحدة في 2026، لراجعوا هوامش الربح وتكلفة التسليم بدقة صارمة، رافضين حرق الأسعار الانتحاري أو المبالغة الظالمة، قائلين: الميزان المستقيم يحمي البائع والمشتري معًا.',
    companion2026En:
      'Early Muslim markets enforced strict measurement accuracy and zero hidden ambiguity so commerce moved cleanly. Inspecting a 2026 unit-economics dashboard, they would disallow destructive race-to-the-bottom pricing or opaque billing—insisting on transparent, profitable balance.',
    hooks: [
      {
        id: 'hp-h1',
        headlineAr: 'هوك الميزان: لا تبع بخسارة لتشتري تصفيقًا مؤقتًا',
        headlineEn: 'Balance Hook: Underpricing Destroys Your Ability to Serve',
        actionAr:
          'احسب اليوم نسبة LTV إلى CAC لمنتجك؛ إذا كانت أقل من 3:1 فأنت تسرق من مستقبل شركتك وجودة دعم عملائك.',
        actionEn:
          'Verify your LTV:CAC ratio today—below 3:1 starves fulfillment quality and betrays existing clients.',
      },
      {
        id: 'hp-h2',
        headlineAr: 'هوك الوضوح: أزل الغرر والغموض من كل شريحة سعرية',
        headlineEn: 'Transparency Hook: Zero Hidden Fees, Zero Surprise Clauses',
        actionAr:
          'صمم 3 باقات واضحة الفروق بسطر واحد لكل ميزة؛ الغموض في الفواتير يولد الشك، والوضوح يعجّل بالتوقيع.',
        actionEn:
          'Present crisp 3-tier pricing tables with zero hidden add-ons—clarity closes CFOs faster than complexity.',
      },
      {
        id: 'hp-h3',
        headlineAr: 'هوك الاستبقاء: ربحك الحقيقي يبدأ بعد الرضا لا عند التحصيل فقط',
        headlineEn: 'Retention Hook: True Profit Lies in Client Success',
        actionAr:
          'راجع لماذا يغادر العملاء بعد الشهر الثالث وعالج السبب في المنتج نفسه قبل ضخ جنيه إضافي في الإعلانات.',
        actionEn:
          'Patch the root cause of 90-day churn before increasing ad spend—stop pouring water into a cracked bucket.',
      },
    ],
  },
  'moaaz-ventures': {
    moduleId: 'moaaz-ventures',
    kickerAr: 'واقعيات · الانتشار في الأرض والريادة السيادية',
    kickerEn: 'Reality Laws · Sovereign Entrepreneurship & Regional Expansion',
    titleAr: 'عمارة الأرض والتوسع الإقليمي: الريادة بالبناء لا بالاستعراض',
    titleEn: 'Building Enduring Enterprises: Sovereign Scale Without Hype',
    quranVerseAr: '﴿هُوَ الَّذِي جَعَلَ لَكُمُ الْأَرْضَ ذَلُولًا فَامْشُوا فِي مَنَاكِبِهَا وَكُلُوا مِن رِّزْقِهِ ۖ وَإِلَيْهِ النُّشُورُ﴾',
    quranVerseEn: '"It is He who made the earth tame for you—so walk among its slopes and eat of His provision—and to Him is the resurrection."',
    quranRefAr: 'سورة الملك: 15',
    quranRefEn: 'Surah Al-Mulk: 15',
    realityParagraphAr:
      'يفتح القرآن أفق المؤمن على السعي في الأرض وبناء مشاريع قوية تخدم البلاد والعباد، مذكّرًا في نهاية الآية بالمرجع الأعظم ﴿وَإِلَيْهِ النُّشُورُ﴾ كي لا يتحول النجاح التجاري وتقييمات الملايين إلى غرور ينسي العبد أصله! إن عقلية بناء الشركات الكبرى والربط بين كفاءات مصر وأسواق الخليج والمنطقة تقتضي عزمًا حديديًا وأمانةً في الشراكات والمستثمرين. ما يريده الله منك على سبورة المشاريع الـ 4 هو القيادة المسؤولة: استثمر عقول شباب بلدك بأجور كريمة، وتوسع على أساس تدفق نقدي حقيقي لا فقاعات إعلامية، واحمل في نجاحك همّ النفع العام والاستعفاف عن المال الحرام.',
    realityParagraphEn:
      'The Quran commands bold movement across markets—"walk among its slopes and eat of His provision"—immediately anchored by "and to Him is the resurrection" so scaling enterprises never breeds arrogance. Building ventures from Cairo to Riyadh and beyond demands iron integrity toward investors and employees alike, prioritizing real cash-flow utility over empty vanity valuations.',
    companionNameAr: 'عقلية عمرو بن العاص وعثمان في التمكين الاقتصادي 2026',
    companionNameEn: 'Amr ibn al-Aas & Uthman Economic Architecture in 2026',
    companion2026Ar:
      'حين أدار عمرو بن العاص مصر لم يرَ فيها مجرد بقعة جغرافية، بل قلب اقتصاد عالمي يربط الموانئ والأمصار بالتجارة العادلة والزراعة والبناء مع حفظ كرامة العمال وأهل البلاد. لو كان عمرو وعثمان يديران صندوق مشاريع في القاهرة ودبي 2026، لربطا عبقرية المهندسين المصريين بعواصم التمويل الخليجية في شراكات راسخة، ورفضا تمامًا "حرق أموال المستثمرين" في مظاهر فارغة أو أرقام تقييم وهمية.',
    companion2026En:
      'Amr ibn al-Aas turned Egypt into an economic corridor connecting continents through disciplined administration and fair commerce. Leading a 2026 Cairo-GCC venture studio, he and Uthman would unite Egyptian technical excellence with Gulf capital while rejecting reckless burn and inflated vanity metrics.',
    hooks: [
      {
        id: 'mv-h1',
        headlineAr: 'هوك الممر الإقليمي: ابنِ في مصر، وبِعْ حيث تتمركز السيولة',
        headlineEn: 'Corridor Hook: Build Engineering Mastery Locally, Close Regionally',
        actionAr:
          'لا تحرق سيولتك في مكاتب فاخرة بالخارج قبل أن تبيع؛ أبقِ نواة التطوير الكفؤة في بلدك وخصص ميزانيتك لحضور شخصي مع صناع القرار بالخليج.',
        actionEn:
          'Keep lean engineering talent at home and deploy travel capital directly toward in-person decision-makers in Riyadh and Dubai.',
      },
      {
        id: 'mv-h2',
        headlineAr: 'هوك النصر النظيف: الكاش الحقيقي أصدق من الضجيج الإعلامي',
        headlineEn: 'Substance Hook: Real Margins Beat Vanity Press Releases',
        actionAr:
          'قبل التوسع في مشروع جديد، تأكد أن المشروع الأول يقف على أرباح صافية وتدفق نقدي موجب وليس على الوعود والديون.',
        actionEn:
          'Prove profitable unit economics in Venture #1 before splitting focus or capital across multiple bets.',
      },
      {
        id: 'mv-h3',
        headlineAr: 'هوك الأمانة: الفريق شركاء في البناء لا أدوات لمجدك',
        headlineEn: 'Leadership Hook: Teams Are Trusts, Not Ego Props',
        actionAr:
          'كما علّمنا خالد: ابنِ في فريقك فهمًا واستقلاليةً تجعل العمل يتقدم بعدالة وإتقان حتى في غيابك.',
        actionEn:
          'Cultivate autonomous ownership inside your team so excellence thrives even when you leave the room.',
      },
    ],
  },
  simulator: {
    moduleId: 'simulator',
    kickerAr: 'واقعيات · الأخذ بالأسباب وتفويض الغيب',
    kickerEn: 'Reality Laws · Scenario Modeling & Trusting the Unseen',
    titleAr: 'استشراف الاحتمالات دون تأليه الحسابات: خطط كأنك تملك الأسباب وتوكل كأنك لا تملكها',
    titleEn: 'Forecasting Without Illusion: Calculate Every Variable, Entrust Tomorrow to Allah',
    quranVerseAr: '﴿وَلَا تَقُولَنَّ لِشَيْءٍ إِنِّي فَاعِلٌ ذَٰلِكَ غَدًا ۝ إِلَّا أَن يَشَاءَ اللَّهُ﴾',
    quranVerseEn: '"And never say of anything, \'Indeed, I will do that tomorrow,\' Except [when adding], \'If Allah wills.\'"',
    quranRefAr: 'سورة الكهف: 23-24',
    quranRefEn: 'Surah Al-Kahf: 23-24',
    realityParagraphAr:
      'يرسم القرآن التوازن النفسي الأدق لصاحب القرار أمام المستقبل: احسب أرقامك واحتمالاتك وخطط لمفاجآت التضخم والعملة بأقصى ذكاء هندسي، لكن إياك أن تتوهم أن جدول الإكسل يضمن لك الغد أو يقيك قدر الله! فقد تصاب برعب السيطرة العصبي كلما تأخرت صفقة في المحاكي، وقد تصاب بالغرور كلما تضاعفت التوقعات. ما يريده الله منك في محاكي الصفقات أن تجعل التخطيط عبادةَ تَبصُّر وتواضع: استعد للسيناريو الأسوأ (Stress Test) لئلا تضطر للانهيار أو الخداع وقت الأزمة، وقل بقلب حي صادق: خططنا واجتهدنا، والمشيئة كلها بيد الله.',
    realityParagraphEn:
      'The Quran warns against claiming certainty over tomorrow while still encouraging prudent foresight. Stress-test currency shocks, churn scenarios, and pipeline probabilities meticulously, yet refuse the illusion that spreadsheets rule destiny. Prepare thoroughly for downside storms so panic never forces unethical shortcuts.',
    companionNameAr: 'عقلية النبي يوسف في أزمة السنوات السبع 2026',
    companionNameEn: 'Prophet Yusuf 7-Year Forecasting in 2026',
    companion2026Ar:
      'أدار نبي الله يوسف أعظم محاكاة اقتصادية استباقية في التاريخ؛ فاستعد ببيانات الرؤيا لسبع سنوات رخاء تحمي سبع سنوات شداد، فوزن الإنتاج والاستهلاك والتخزين دون أن ينسب الملك لنفسه. لو استخدم يوسف محاكي الصفقات في 2026 أمام تقلبات الصرف وأزمات السيولة، لوضع احتياطي تحوط يحفظ الشركة والموظفين من الانهيار في شهور الركود، معتمدًا في الوقت نفسه على الله وحده لا على توقعات النمو المتفائلة.',
    companion2026En:
      'Prophet Yusuf orchestrated the supreme multi-year macro forecast—storing surplus cleanly during expansion years to survive seven years of drought without panic. On a 2026 SaaS simulator, he would enforce conservative FX buffers and burn limits while resting completely in Allah’s sovereignty.',
    hooks: [
      {
        id: 'sim-h1',
        headlineAr: 'هوك التحوط: خطط لسنوات الشدة داخل أيام الرخاء',
        headlineEn: 'Reserve Hook: Build Cash Buffers While Sales Are Strong',
        actionAr:
          'اضغط زر محاكاة الصدمة (الأسوأ) اليوم واحسب كم شهرًا تصمد شركتك لو انخفض الإغلاق 40%؛ الأمان المالي يحررك من قرارات اليأس.',
        actionEn:
          'Stress-test a 40% pipeline drop today—knowing your runway frees you from desperate, low-margin concessions.',
      },
      {
        id: 'sim-h2',
        headlineAr: 'هوك الصدق مع الذات: النقد المحصَّل هو المعيار لا التوقعات',
        headlineEn: 'Reality Hook: Collected Cash Rules Over Pipeline Wishes',
        actionAr:
          'لا تحسب صفقة شفهية "مضمونة" في توقعاتك؛ اسحب النسبة الواقعية للتحصيل النقدي الفعلي لئلا تخدع نفسك بأرقام سراب.',
        actionEn:
          'Discount verbal commitments ruthlessly in your forecast—plan payroll and expansion only on collected cash.',
      },
      {
        id: 'sim-h3',
        headlineAr: 'هوك المشيئة: الأرقام أداة تدبير لا إله أمان',
        headlineEn: 'Tawakkul Hook: Models Are Tools, Never Saviors',
        actionAr:
          'اجتهد في المعايرة الرقمية ثم ردد "حسبي الله ونعم الوكيل"؛ فالأزمة التي قد تقلقك في الجدول قد يفتح الله فيها بابًا لم تحسب له حسابًا.',
        actionEn:
          'Calibrate every slider with rigor, then surrender anxiety—divine opening often enters through doors outside any model.',
      },
    ],
  },
  'live-voice-studio': {
    moduleId: 'live-voice-studio',
    kickerAr: 'واقعيات · تأثير الكلمة الطيبة والسكينة الصوتية',
    kickerEn: 'Reality Laws · Calibrated Speech & Impact of Truthful Voice',
    titleAr: 'أمانة اللسان وميزان الصوت: الكلمة الواعية تُحيي قلوبًا أو تهدم الثقة',
    titleEn: 'Stewardship of Voice: Measured Words Heal Resistance While Haste Breaks Trust',
    quranVerseAr: '﴿أَلَمْ تَرَ كَيْفَ ضَرَبَ اللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ﴾',
    quranVerseEn: '"Have you not considered how Allah presents an example, [making] a good word like a good tree, whose root is firmly fixed and its branches [high] in the sky?"',
    quranRefAr: 'سورة إبراهيم: 24',
    quranRefEn: 'Surah Ibrahim: 24',
    realityParagraphAr:
      'يرسم القرآن مثالًا حسيًا مذهلًا لفيزياء الكلمة والصوت: الكلمة الطيبة الصادقة المغروسة في نية طيبة لها جذور ثابتة وعطاء مستمر لا ينقطع أثره في النفوس، بينما الكلمة المتهورة المتكلفة مجتثة لا قرار لها! وفي عالم التسجيلات الصوتية وتحليل النبرات المباشر، ما يريده الله منك هو تطهير لسانك وتنقية إيقاعك من العجلة والعصبية والاستعلاء؛ تكلم مع العميل بنفس الأدب والرحمة والوضوح الذي تحب أن يخاطبك به الناس، واستخدم التفريغ والتحليل الصوتي لترى عيوب سرعتك ومقاطعتك للغير فتصلحها تواضعًا وتألقًا.',
    realityParagraphEn:
      'The Quran compares a truthful, well-placed word to a deep-rooted tree yielding lasting fruit across time. In this Live Voice & Transcribe studio, Allah calls you to cure haste, interruption, and nervous tension in your speech—using acoustic analytics humbly to listen more closely, slow down respectfully, and speak words rooted in service.',
    companionNameAr: 'عقلية البلاغة النبوية والإنصات الحكيم في 2026',
    companionNameEn: 'Prophetic Clarity & Deep Listening in 2026',
    companion2026Ar:
      'كان النبي ﷺ يُقبل بوجهه وسمعه كاملًا على المتحدث مهما كان، ولا يقطع عليه حديثه حتى يفرغ، ثم يجيب بكلمات معدودة تجمع المعنى كله. لو جلس الصحابة أمام أداة التفريغ الصوتي بالذكاء الاصطناعي في 2026 ووجدوا نسبة كلام البائع 75% مقابل 25% للعميل، لعدوا ذلك ضعفًا في المروءة والذكاء؛ ولعدلوا الميزان فورًا ليسمعوا ألم المتحدث أولًا قبل إلقاء الحل.',
    companion2026En:
      'The Prophet ﷺ gave every speaker undivided presence without interrupting, then replied in crisp, luminous sentences. Seeing an AI analytics chart in 2026 showing a closer talking 75% of the call, the Companions would immediately invert the ratio—listening deeply before speaking calmly.',
    hooks: [
      {
        id: 'vo-h1',
        headlineAr: 'هوك الإنصات: نسبة كلامك تحت 40% ترفع ثقة العميل 3 أضعاف',
        headlineEn: 'Listening Hook: Keep Your Talk Ratio Below 40%',
        actionAr:
          'راقب عداد الكلام في تمرين اليوم؛ درّب نفسك على طرح سؤال مفتوح ثم عد 3 ثوانٍ في سرك بعد انتهاء العميل من الكلام قبل أن ترد.',
        actionEn:
          'Watch your live talk-time split today—ask open questions and wait 3 silent beats after the buyer stops before replying.',
      },
      {
        id: 'vo-h2',
        headlineAr: 'هوك التردد الصوتي: لا تتجاهل التنهدة والوقفة الخفيفة',
        headlineEn: 'Pulse Hook: Gently Name Vocal Hesitation Immediately',
        actionAr:
          'إذا شعرت في نبرة العميل بتوقف طفيف عند ذكر السعر أو الموعد، واجهه بلطف: "سمعت ترددًا بسيطًا عند هذه النقطة.. ما القلق الذي في بالك؟"',
        actionEn:
          'Whenever voice tempo catches on budget or timeline, label gently: "I sensed a brief pause there—what concern popped up?"',
      },
      {
        id: 'vo-h3',
        headlineAr: 'هوك التناغم: طابق سرعة المخاطَب إكرامًا لفهمه',
        headlineEn: 'Mirroring Hook: Match Tempo Out of Respect',
        actionAr:
          'مع المدير الهادئ المتمهل أبطئ إيقاعك، ومع المبادر السريع كن مباشرًا محددًا؛ فمراعاة حال المخاطب من تمام الحكمة النبوية.',
        actionEn:
          'Slow down with deliberate executives and accelerate cleanly with direct founders—matching pace honors how people think.',
      },
    ],
  },
  'closer-game': {
    moduleId: 'closer-game',
    kickerAr: 'واقعيات · المسارعة واليقظة بلا تهور',
    kickerEn: 'Reality Laws · Decisive Swiftness Governed by Composure',
    titleAr: 'سرعة الحسم تحت الضغط: الجرأة العاقلة تسبق الارتباك والندم',
    titleEn: 'High-Velocity Mastery: Decisive Calm Outpaces Panic and Hesitation',
    quranVerseAr: '﴿فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ﴾',
    quranVerseEn: '"And when you have decided, then rely upon Allah. Indeed, Allah loves those who rely [upon Him]."',
    quranRefAr: 'سورة آل عمران: 159',
    quranRefEn: 'Surah Al-Imran: 159',
    realityParagraphAr:
      'يأمر القرآن نبيّه بالمشاورة وتقليب الرأي ثم الحسم الفوري وقت القرار: ﴿فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ﴾؛ لأن التردد المزمن بعد وضوح الرؤية هو بوابة ضياع الفرص واستبداد الخوف بالقلب. في حلبة الإغلاق السريع (Closer Blitz)، حين ينهال عليك ضغط الوقت واعتراضات الثانية الأخيرة، يختبر الواقع معدن قرارك: هل تنكسر وتلقي بالخصومات أم تتحول لعدواني يهاجم العميل أم تصمد بحسم هادئ يحترم المصلحتين؟ ما يريده الله منك هنا هو "الحسم على الحق": أن تنفذ بسرعة البرق متى تيقنت من صحة الخطوة، ويبقى لسانك نظيفًا عادلاً مهما اشتدت المنافسة.',
    realityParagraphEn:
      'Quranic leadership pairs counsel with crisp decisiveness: "Once you have decided, trust in Allah." Chronic hesitation after clarity invites fear and steals opportunity. In the Closer Blitz Arena under countdown pressure, Allah expects swift, balanced courage—moving fast to serve real buyer needs without descending into panic discounts or reckless aggression.',
    companionNameAr: 'عقلية خالد بن الوليد في التحول البرقي 2026',
    companionNameEn: 'Khalid ibn al-Walid Rapid Tactical Agility in 2026',
    companion2026Ar:
      'في حلبات المعارك الخاطفة كاليرموك ومؤتة، كان خالد بن الوليد يقلب الكفة في ثوانٍ عبر قرارات غير متوقعة تحفظ الأرواح وتكسر جمود الخصم، لكنه لم يكن أبدًا قائدًا متهورًا يستنزف رجاله من أجل الاستعراض. لو دخل خالد حلبة الإغلاق السريع في 2026، لالتقط الفرصة في أول 15 ثانية قبل أن يغلق العميل الخط بكسر نمط صادق، ولرد هجوم المنافس الأرخص بحساب الخسائر الخفية ببرودة دم، محافظًا على مبدئه وأخلاقه حتى آخر ثانية.',
    companion2026En:
      'In lightning engagements like Yarmouk, Khalid executed instantaneous tactical pivots that rescued victory from chaos—always driven by clarity rather than reckless bravado. In a 2026 blitz round, he would disarm cold-call brush-offs in 15 seconds with honest curiosity and flip price attacks into calm ROI math without dropping integrity.',
    hooks: [
      {
        id: 'cg-h1',
        headlineAr: 'هوك الـ 15 ثانية: كسر النمط الصادق يفتح أغلق الأبواب',
        headlineEn: '15-Second Hook: Radical Honesty Disarms Cold Deflections',
        actionAr:
          'إذا قال لك مشغول في البداية، ابتسم وقل بصدق: "أعرف أن الإيميلات تذهب للمهملات في الزحمة؛ سؤال سريع واحد في 10 ثوانٍ يحدد هل يهمك أصلًا ما أقدمه أم لا؟"',
        actionEn:
          'When brushed off with "send an email," smile and say honestly: "Most emails vanish in noise—one 10-second question ensures I don’t spam you."',
      },
      {
        id: 'cg-h2',
        headlineAr: 'هوك العزيمة: قرر بالبيّنة ثم أغلق باب التردد',
        headlineEn: 'Decisiveness Hook: Decide Once Clarity Lands, Never Hesitate',
        actionAr:
          'عندما تتأكد من مصلحة العميل ويقينه، اطلب التوقيع بوضوح ولطف ("أليس هذا عين الإنصاف لنبدأ؟")؛ الخجل من طلب القرار ظلم للعميل وتضييع للجهد.',
        actionEn:
          'Once logical and emotional certainty reach 10, ask for the signature calmly—timidity robs both sides of transformation.',
      },
      {
        id: 'cg-h3',
        headlineAr: 'هوك السباق النقي: لا تلوّث سرعتك بالطعن في المنافسين',
        headlineEn: 'Honor Hook: Out-Execute Competitors Without Slandering Them',
        actionAr:
          'في أشد اللحظات تنافسية، ركز 100% على سرعة تنفيذك وأولوية عميلك لديك مقارنة ببطء العمالقة؛ التفوق الأخلاقي يربح القلوب والعقول.',
        actionEn:
          'Under fierce competitive heat, win by showcasing dedicated speed and client priority—never descend into mudslinging.',
      },
    ],
  },
  'hormozi-books': {
    moduleId: 'hormozi-books',
    kickerAr: 'واقعيات · سنّة الإحسان والأخذ بالأسباب والوفاء في العهد التجاري',
    kickerEn: 'Reality Laws · Stewardship, Excellence & Covenant Honesty Across 6 Volumes',
    titleAr: 'كتب هورموزي بميزان الوحي: الإتقان في العرض، البذل قبل الطلب، وصيانة الأمانة بعد البيع',
    titleEn: 'Hormozi’s 6-Book Canon Through Prophetic Reality: Ihsan, Service & Cash Integrity',
    quranVerseAr: '﴿وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ وَرَسُولُهُ وَالْمُؤْمِنُونَ﴾ · ﴿إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ﴾',
    quranVerseEn: '"Work diligently—for Allah, His Messenger, and the believers will witness your craft... Indeed, Allah commands justice and excellence."',
    quranRefAr: 'سورة التوبة: 105 · سورة النحل: 90',
    quranRefEn: 'Surah At-Tawbah 9:105 · Surah An-Nahl 16:90',
    realityParagraphAr:
      'من يتأمل منظومة أليكس هورموزي كلها—من صناعة العرض الخارق إلى جلب العملاء إلى نماذج المال والاحتفاظ والـ 12 دليلاً—يجدها تلمس أربع سنن ربانية ثابتة في الاقتصاد والواقع: (1) رفض الغش والرخص الخادع وتعظيم الإتقان بحيث يأخذ المشتري أضعاف ما دفع، (2) تقديم النفع المجاني الصادق للناس قبل طلب الثمن (Give-Ask)، (3) التدبير المالي الحكيم الذي يحفظ سيولة الشركة ورواتب موظفيها من الانهيار، و(4) الوفاء بعميلك بعد العقد وتفقّده بالاهتمام والمجتمع. ما يريده الله منك في هذه المكتبة أن تأخذ أدق أدوات الحساب والإتقان، وتطهّرها من الجشع والخداع، فتكون تاجراً أميناً يُصلح واقع عملائه ويبني بيت مالٍ يغنيك ويغني من تعول.',
    realityParagraphEn:
      'Reading all six Hormozi volumes through Quranic reality reveals four immutable laws of trade: (1) rejecting shoddy commodity shortcuts in favor of true Ihsan that multiplies buyer value, (2) serving sincerely with free goodwill before asking return (Give-Ask), (3) disciplined cash stewardship protecting families and payroll (CFA & 4-week math), and (4) post-sale covenant loyalty through community accountability. Allah calls you to wield these surgical systems cleanly—free of manipulation—so wealth becomes service and trust.',
    companionNameAr: 'عقلية عبد الرحمن بن عوف وعمر بن الخطاب رضي الله عنهما في بناء منظومة السوق 2026',
    companionNameEn: 'Abd al-Rahman ibn Awf & Umar (RA) Engineering Ethical Market Leverage in 2026',
    companion2026Ar:
      'عبد الرحمن بن عوف فهم قواعد السوق والجودة وسرعة التدوير دون تسوّل؛ وسيدنا عمر تفقد أحوال الرعية وظروف أدواتهم قبل محاسبتهم (عين ماسة الأداء) وتفقد الغائب من الصحابة لئلا يشعر أحد بالوحدة (جوهر الفرسان الخمسة). لو أدارا شركة نمو في 2026، لجمعا بين جرأة الـ Grand Slam Offer بضمان صادق، والانضباط اليومي في قاعدة الـ 100 دون تذلل، وتخفيض تسرب العملاء برعاية أخوية تجعل الناس يتنافسون على البقاء معك.',
    companion2026En:
      'Abd al-Rahman mastered market demand, packaging, and rapid capital turnover without price-war desperation; Umar audited tools and circumstances before blame (Performance Diamond) and checked swiftly on absent companions (Five Horsemen). In 2026, they would unite bold Value Equation guarantees, daily Rule-of-100 grit, and genuine brotherhood retention.',
    hooks: [
      {
        id: 'hb-h1',
        headlineAr: 'هوك الإتقان: أصلح مقام معادلة القيمة قبل أن تقترب من خصم جنيه واحد',
        headlineEn: 'Ihsan Hook: Crush Buyer Effort & Time Delay Before Touching Price',
        actionAr:
          'راجع عرضك اليوم: أضف خطوة تمنح العميل أول نتيجة خلال 48 ساعة وتحذف عنه أصعب عمل يدوي؛ فذلك أرضى لله وللمشتري من حرق الأسعار.',
        actionEn:
          'Audit your main offer today: insert one fast 48-hour quick win and strip the hardest manual step—honoring excellence over discounts.',
      },
      {
        id: 'hb-h2',
        headlineAr: 'هوك الأمانة والمثابرة: أودِع منفعة صادقة وأنجز قاعدة الـ 100 بوقار',
        headlineEn: 'Goodwill & Grit Hook: Lead With Genuine Help & Finish Your 100 Daily Touches',
        actionAr:
          'لا تنتظر الفرص في غرفتك؛ قدّم أداة فحص مجانية تحل وجعاً حقيقياً للناس، والتزم بـ 100 تواصل أو دقيقة إبداع يومياً بقلب متوكل.',
        actionEn:
          'Give away a genuinely useful diagnostic asset today and execute 100 clean daily outreach or content minutes relying on Allah.',
      },
      {
        id: 'hb-h3',
        headlineAr: 'هوك الوفاء بعد البيع: سد ثقوب الدلو وتفقد عملاءك قبل ملاحقة الجدد',
        headlineEn: 'Covenant Hook: Audit Churn & Check Silently on Quiet Clients This Week',
        actionAr:
          'افحص عملاء آخر 60 يوماً، راسل 5 ممن خفت حضورهم رسالة اطمئنان بلا أي بيع، واكتشف نقطة التفعيل التي تحمي نتائجهم.',
        actionEn:
          'Inspect recent client engagement, send 5 zero-pitch check-ins to quiet accounts, and align onboarding around your Activation Point.',
      },
    ],
  },
  'hormozi-videos-playbooks': {
    moduleId: 'hormozi-videos-playbooks',
    kickerAr: 'واقعيات · سنن التمكين الميداني، اختيار الأرض الخصبة، وسد الثغور بالعزم',
    kickerEn: 'Reality Laws · Strategic Vehicle Choice, Speed of Mercy & Orderly Scale',
    titleAr: 'فيديوهات وخطط هورموزي بميزان القرآن: كيف تختار القارب وتبني من الصفر وتفك الاختناق بأمانة؟',
    titleEn: 'Video Frameworks & Scaling Plans Through Prophetic Reality: Boat, Grit & Integrity',
    quranVerseAr: '﴿وَلَا تَبْخَسُوا النَّاسَ أَشْيَاءَهُمْ وَلَا تَعْثَوْا فِي الْأَرْضِ مُفْسِدِينَ﴾ · ﴿وَمَن جَاهَدَ فَإِنَّمَا يُجَاهِدُ لِنَفْسِهِ﴾',
    quranVerseEn: '"Do not defraud people of their due value, nor spread corruption on earth... Whoever strives diligently does so for their own growth."',
    quranRefAr: 'سورة هود: 85 · سورة العنكبوت: 6',
    quranRefEn: 'Surah Hud 11:85 · Surah Al-Ankabut 29:6',
    realityParagraphAr:
      'خلاصة فيديوهات هورموزي وخططه من الصفر حتى الـ $10M+ تشرح أربعة قوانين ثابتة في الواقع وضعها الخالق في سنن السعي: (1) البصيرة في اختيار المركبة والأرض الخصبة قبل إهلاك الجهد (Idiot Index وقارب بافيت)، (2) النزول للواقع بلا كِبر—سواءً بعمل مجاني متقن 10×10 لشراء الإثبات أو بالجلوس في استقبال المحل كالـ Rainmaker لإصلاح النزيف بيدك، (3) مواجهة عنق الزجاجة الأضعف وحده بالحذف والتقنين والرد خلال 60 ثانية دون هروب لمشروعات جانبية مشتتة (Barbell)، و(4) حفظ الحقوق والعهد في كل نموذج مالي أو دورة فوترة حتى يعود الرزق بركةً وأماناً لكل بيت يأكل من هذا المشروع.',
    realityParagraphEn:
      'Hormozi’s video frameworks and scaling roadmaps map onto four unbreakable real-world laws: (1) discernment in picking fertile ground before exhausting lifespan (Idiot Index), (2) humble field contact—whether earning early 10×10 proof or sitting at a partner’s front desk like a Rainmaker, (3) confronting Constraint #1 decisively with 60-second responsiveness while guarding Barbell focus, and (4) clean covenant ethics across pricing, 28-day billing, and partnerships so revenue blesses every household it feeds.',
    companionNameAr: 'عقلية عبد الرحمن بن عوف وسلمان الفارسي رضي الله عنهما في النزول للسوق وسد الاختناق 2026',
    companionNameEn: 'Abd al-Rahman ibn Awf & Salman al-Farsi (RA) — Market Entry & Constraint Engineering 2026',
    companion2026Ar:
      'عبد الرحمن لم ينتظر رأس مال ضخماً ولا قصراً تجارياً ليبدأ؛ نزل بمهارته الخدمية والتجارية من اليوم الأول وركز في مركبة سريعة الدوران. وسلمان رضي الله عنه علمنا فن «Inversion وفك الاختناق الوحيد» في الخندق بدل التجميل الخارجي. لو أدارا شركة نمو في 2026، لجمعا بين جرأة الرد خلال 60 ثانية، وبساطة الـ 3 أدوات، والتدريب اليومي بروح الأخوّة، ورفض الغش والتسعير الظالم أو المشتت.',
    companion2026En:
      'Abd al-Rahman refused to wait on capital—entering high-turnover market service Day 1—while Salman engineered the Trench by securing the exact single fatal bottleneck via Inversion. Operating in 2026, they would unite sub-60s service speed, ultra-lean 3-tool execution, daily supportive team coaching, and transparent ethical contracts.',
    hooks: [
      {
        id: 'hv-h1',
        headlineAr: 'هوك المركبة والتواضع: تحرّر من كسل المظاهر وانزل بأول عرض 10×10 أو Rainmaker',
        headlineEn: 'Humility & Boat Hook: Audit Your Vehicle & Execute 10 Warm Proof Reaches',
        actionAr:
          'لا تنتظر موقعاً مثالياً ولا قرضاً: قس مركبتك على سلم Idiot Index، وارسل اليوم 10 رسائل صادقة لمعارفك أو لمحلات High-Ticket تخدمها بنظام الـ 3 أدوات.',
        actionEn:
          'Freeze website excuses: verify your vehicle tier on the Idiot Index and send 10 clean 10×10 or front-desk proof invitations today.',
      },
      {
        id: 'hv-h2',
        headlineAr: 'هوك عنق الزجاجة: أغلق أخطر تسرب بالعكس (Inversion) خلال 60 ثانية',
        headlineEn: 'Constraint Hook: Fix #1 Funnel Leak & Enforce 60-Second Response Today',
        actionAr:
          'توقف عن فتح مشاريع جانبية تسرق تركيز Barbell: احسم مساراً واحداً، واضبط تنبيه الـ 60 ثانية للرد على العملاء، وافحص إغلاق >80% لترفع السعر بعدل.',
        actionEn:
          'Lock Barbell focus strictly onto your core winner, activate 60-second lead alerts, and audit close rates above 80% for honest margin expansion.',
      },
      {
        id: 'hv-h3',
        headlineAr: 'هوك التحصيل والأمانة: هندس السيولة بشفافية وارفع كفاءة وقتك بتدقيق الـ 15 دقيقة',
        headlineEn: 'Stewardship Hook: Audit 15-Minute Time Waste & Structure Clean Prepayments',
        actionAr:
          'دوّن يومك بمربعات 15 دقيقة وفوّض ما يسعفه مساعد، وصمّم خيار دفع مقدم (Fast Cash) شفاف يعفيك من الديون ويمنح العميل أولوية فورية.',
        actionEn:
          'Track one full week in 15-minute blocks to delegate low-leverage noise, and offer transparent Fast-Cash prepayment upgrades funding rapid delivery.',
      },
    ],
  },
  'ads-legendary': {
    moduleId: 'ads-legendary',
    kickerAr: 'واقعيات · سورة المطففين والإسراء وأخلاقيات الإعلانات الأسطورية',
    kickerEn: 'Reality Laws · Al-Mutaffifin, Al-Isra & Institutional Ad Ethics',
    titleAr: 'قانون المكيال المستقيم: لماذا ينتصر الصدق الملموس في مزاد الانتباه؟',
    titleEn: 'The Exact Balance Law: Why Verifiable Truth Dominates the Attention Auction',
    quranVerseAr: '﴿وَيْلٌ لِّلْمُطَفِّفِينَ ۝ الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ ۝ وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ﴾',
    quranVerseEn: '"Woe to those who give less than due—who, when they take a measure from people, take in full; but if they give by measure or by weight to them, they cause loss."',
    quranRefAr: 'سورة المطففين: 1-3',
    quranRefEn: 'Surah Al-Mutaffifin 83:1-3',
    realityParagraphAr:
      'الإعلانات الممولة ومزادات خوارزميات ميتا وتيك توك وجوجل ليست فضاءً للمخادعة أو التلاعب العاطفي الأجوف، بل هي ميزان حساس يعاقب الكذب بسرعة البرق. التطفيف الإعلاني المعاصر يتمثل في العناوين المضللة (Clickbait)، والادعاءات العائمة بلا براهين فيزيائية، والوعود الوردية التي تعجز العمليات عن الوفاء بها. الإعلان الأسطوري الحقيقي مستلهم من وصايا كلود هوبكنز وديفيد أوجلفي ويوجين شوارتز ومعاذ رشدي: استخلاص الحقيقة الملموسة من فم العميل الحقيقي، ووزن العرض بالقسطاس المستقيم، وتقديم برهان قاطع يرفع الحرج ويحل أزمة حقيقية للمشتري دون غش أو تدليس.',
    realityParagraphEn:
      'Modern digital ad auctions are uncompromising truth engines. Algorithmic feedback loops penalize deceptive clickbait, hyperbolic fluff, and hollow promises through sky-high CPAs and account bans. The timeless doctrine of legendary advertising—from Claude Hopkins and David Ogilvy to Eugene Schwartz and Moaaz Roushdy—is founded on radical empirical truth: extracting voice-of-customer reality, weighing claims with clinical precision, and delivering verifiable proof that eliminates buyer doubt without deception.',
    companionNameAr: 'عقلية عبد الرحمن بن عوف وحكيم بن حزام رضي الله عنهما في بيان عيوب السلعة والمباركة في البيع',
    companionNameEn: 'Abdurrahman ibn Awf & Hakim ibn Hizam (RA) — Absolute Disclosure and Commercial Blessing',
    companion2026Ar:
      'كان عبد الرحمن بن عوف وحكيم بن حزام يبيعان بالصدق التام، ويبينان للمشتري كل تفصيلة في الصفقة بلا مبالغة ولا حلف كاذب. في 2026، الخبير الإعلاني يرفض إطلاق أي فيديو يحتوي على ادعاءات عائمة، ويطبق بوابات الجودة الثمانية بصرامة، ويضمن حق المعاينة والأمان التام للمستهلك، فيبارك الله في الأرباح وتتراكم القيمة عبر السنين.',
    companion2026En: 'Abdurrahman and Hakim conducted trade with absolute disclosure, zero oaths, and honest margins. In 2026, an institutional ad director enforces the 8 Pre-Spend QC gates, audits claims for empirical evidence, and provides total customer peace of mind.',
    hooks: [
      {
        id: 'al-h1',
        headlineAr: 'هوك المكيال: استبدل كل صفة مدح إنشائية برقم ملموس وبرهان فيزيائي مصور',
        headlineEn: 'Proof Balance Hook: Replace Subjective Adjectives with Verifiable Physics',
        actionAr:
          'افحص السطر الأول والثاني في إعلانك: إذا وجدت كلمات مثل (الأفضل، الأقوى، الأرخص) فاحذفها فوراً وضع مكانها تجربة فيديو حقيقية أو رقماً تدقيقياً مسجلاً.',
        actionEn:
          'Audit lines 1-2: delete generic words like "best" or "revolutionary" and replace them with kinetic video demonstrations and precise verifiable metrics.',
      },
      {
        id: 'al-h2',
        headlineAr: 'هوك خط الإنتاج: لا تنفق دولاراً واحداً بلا شرط إيقاف كمي مكتوب',
        headlineEn: 'Capital Preservation Hook: Lock Pre-Spend Quantitative Kill Thresholds',
        actionAr:
          'حدد سقف التكلفة المسموحة (CPA) ومعدل الحرق قبل ضغط زر النشر، وأوقف أي زاوية تفشل في 48 ساعة دون تردد عاطفي.',
        actionEn:
          'Define hard-cap allowable CPA and 48-hour burn limits before publishing; terminate underperforming angles without emotional hesitation.',
      },
      {
        id: 'al-h3',
        headlineAr: 'هوك الأمانة المحلية: فكك رعب الدفع عند الاستلام بحق المعاينة قبل الدفع',
        headlineEn: 'Local Trust Hook: Eliminate COD Return Friction with Upfront Unboxing Rights',
        actionAr:
          'في مصر والدول المعتمدة على الـ COD: أرسل فيديو لتجهيز طرد العميل باسمه واضمن له حق فتح الشحنة والتأكد من جودتها قبل الدفع للمندوب.',
        actionEn:
          'In COD regions: send a personalized package dispatch video via WhatsApp and guarantee the customer’s right to inspect goods before handing over cash.',
      },
    ],
  },
};
