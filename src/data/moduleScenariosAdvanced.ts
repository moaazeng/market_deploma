import type { ModuleScenarioQuestion } from './moduleScenariosData';

export const ADVANCED_MODULE_SCENARIOS: Record<string, ModuleScenarioQuestion[]> = {
  cards: [
    {
      id: 'sc-cards-1',
      moduleId: 'cards',
      titleEn: 'Flashcard Synthesis — Logic vs. Emotion Gap Diagnosis',
      titleAr: 'تطبيق البطاقات — تشخيص فجوة المنطق مقابل العاطفة عند الجمود',
      dealContextEn: 'Medical Equipment Deal · $110,000 Lease · Clinic Chain Owner',
      dealContextAr: 'صفقة أجهزة طبية · 110,000 دولار · مالك سلسلة عيادات',
      scenarioEn:
        'You proved mathematically that the new diagnostic machine pays for itself in 4.5 months and generates $22,000/month profit thereafter. The owner nods: "The spreadsheet is undeniable," yet still refuses to sign.',
      scenarioAr:
        'أثبتَّ بالرياضيات أن الجهاز الطبي الجديد يغطي تكلفته في 4.5 أشهر ويحقق 22,000 دولار صافي ربح شهرياً بعدها. أومأ المالك: "الجدول المالي لا يقبل الشك،" ومع ذلك يرفض التوقيع الآن.',
      questionEn: 'Applying core Straight Line cards, what invisible psychological threshold is blocking his signature?',
      questionAr: 'وفقاً لبطاقات الخط المستقيم الأساسية، ما العتبة النفسية الخفية التي تمنعه من التوقيع رغم اقتناعه الحسابي؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'He does not understand the math; repeat the 4.5-month payback calculation again with bigger charts.',
          textAr: 'هو لم يستوعب الحسابات جيداً؛ أعد شرح معادلة الـ 4.5 أشهر برسومات أكبر.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'He literally stated "the spreadsheet is undeniable." Throwing more logic at an emotional Action Threshold problem bores and annoys him.',
          amateurFlawAr: 'هو اعترف أن الحسابات لا تقبل الشك! زيادة المنطق أمام مشكلة عتبة المخاطرة العاطفية يسبب الملل والنفور.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'His Action Threshold & Pain Threshold are mismatched: paint the Emotional Future-Pacing contrast—both the pride of becoming the leading diagnostic clinic in the city AND the hidden cost of losing patients every week to rival clinics—while lowering perceived downside via an installation trial guarantee.',
          textAr: 'هناك خلل في "عتبة الفعل" و"عتبة الألم": ارسم له التباين العاطفي للمستقبل (Future Pacing)—فخر أن تصبح عيادته المرجع الطبي الأول في المدينة مقابل ألم تسرب المرضى أسبوعياً للمنافسين—مع خفض المخاطرة بضمان التشغيل التجريبي الآمن.',
          isCorrect: true,
          winnerRationaleEn: 'Recognizes that humans buy emotionally and justify logically. Once logical certainty hits 10/10, only future-paced emotion + risk-reversal crosses the Action Threshold.',
          winnerRationaleAr: 'يدرك أن البشر يشترون بالعاطفة ويبررون بالمنطق. بعد اكتمال القناعة الحسابية، لا يعبر "عتبة الفعل" إلا تحريك العاطفة المستقبلية وتقليص المخاطرة.',
          amateurFlawEn: 'Works because logic builds understanding, while emotion + safety trigger action.',
          amateurFlawAr: 'ينجح لأن المنطق يصنع الفهم، أما العاطفة والأمان هما وقود اتخاذ القرار.',
          principleEn: 'Logic makes people think; emotion + low Action Threshold make people buy.',
          principleAr: 'المنطق يدفع العميل للتفكير، لكن العاطفة وخفض عتبة المخاطرة هما ما يدفعه للشراء.'
        },
        {
          id: 'opt-3',
          textEn: 'Cut the lease price by 25% immediately to make the ROI 3 months instead of 4.5.',
          textAr: 'اخفض سعر العقد 25% فوراً ليصبح استرداد رأس المال في 3 أشهر بدلاً من 4.5.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Price wasn\'t the issue—fear of change/hassle was. Discounting burns pure margin for nothing.',
          amateurFlawAr: 'السعر لم يكن العائق أصلاً بل رهبة التغيير؛ الخصم هنا إهدار مجاني للربح.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Tell him he is making an irrational business mistake by delaying.',
          textAr: 'أخبره صراحة أنه يرتكب خطأً تجارياً غير منطقي بتردده.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Calling a buyer irrational wounds their pride and freezes the deal permanently.',
          amateurFlawAr: 'اتهام المشتري بعدم العقلانية يجرح كبرياءه ويجمد الصفقة نهائياً.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-cards-2',
      moduleId: 'cards',
      titleEn: 'Flashcard Rapid Recall — Qualifying Out Time-Wasters Early',
      titleAr: 'تطبيق البطاقات — تصفية غير المؤهلين قبل استنزاف وقتك',
      dealContextEn: 'Boutique Consulting Discovery · $30,000 Retainer · Curious Startup Founder',
      dealContextAr: 'مكالمة استكشاف استشارية · 30,000 دولار · مؤسس شركة ناشئة في مرحلة الفكرة فقط',
      scenarioEn:
        'Ten minutes into a scheduled 45-minute call, you realize the founder has zero revenue, zero funding, no credit capacity, and mainly wants free strategic brainstorming for an idea he might launch next year.',
      scenarioAr:
        'بعد 10 دقائق من مكالمة مجدولة لمدة 45 دقيقة، اكتشفت أن المؤسس بلا إيرادات، بلا تمويل، بلا قدرة على السداد، ويريد فقط استشارة مجانية لفكرة قد يطلقها العام القادم.',
      questionEn: 'What does Straight Line qualification discipline dictate?',
      questionAr: 'ماذا تفرض عليك قواعد التأهيل في الخط المستقيم في هذه الحالة؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Try hard to close him for the remaining 35 minutes anyway because "everybody is a potential buyer."',
          textAr: 'حاول إغلاقه بكل قوتك خلال الـ 35 دقيقة المتبقية لأن "كل إنسان عميل محتمل".',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: '"Always Be Closing" on unqualified prospects is amateur myth #1—you cannot close someone who cannot buy and does not need it now.',
          amateurFlawAr: 'محاولة إغلاق شخص غير مؤهل مالياً خرافة مبتدئين تستهلك طاقتك الذهنية دون عائد.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Exit Gracefully & Preserve Goodwill: Give him 2 clear actionable starter steps for his launch stage, point him to a free starter resource, and warmly end the call in minute 12 to reallocate 33 minutes to qualified buyers.',
          textAr: 'اخرج بأناقة واحفظ الود: امنحه خطوتين عمليتين واضحتين لمرحلته التأسيسية، ووجّهه لمورد مجاني مناسب، وأنهِ المكالمة بلباقة في الدقيقة 12 لتستثمر 33 دقيقة في عميل مؤهل جاهز للشراء.',
          isCorrect: true,
          winnerRationaleEn: 'Protects your peak emotional energy and calendar capacity—the closer\'s scarcest asset—while turning an unqualified contact into a future referral fan.',
          winnerRationaleAr: 'يحمي طاقتك الذهنية وساعات جدولك—وهما أثمن أصول المفاوض—ويحول غير المؤهل اليوم إلى سفير يرشح لك عملاء مؤهلين غداً.',
          amateurFlawEn: 'Works because top producers qualify OUT fast so they only spend closing fire on buyers.',
          amateurFlawAr: 'ينجح لأن المحترفين يصفون غير الجاهزين سريعاً ليركزوا مدفعيتهم على الصفقات الحقيقية.',
          principleEn: 'You cannot turn a non-buyer into a buyer—you only qualify buyers and guide them to Yes.',
          principleAr: 'مهمتك ليست إقناع العاجز عن الشراء، بل فرز المؤهلين وقيادتهم إلى اليقين.'
        },
        {
          id: 'opt-3',
          textEn: 'Cut him off abruptly: "You cannot afford us, so I am ending this Zoom right now."',
          textAr: 'قاطعه بجفاء: "أنت لا تملك تكلفة خدماتنا، لذلك سأنهي المكالمة الآن."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Cruelty burns market reputation; today\'s broke founder could raise $2M next year or know five wealthy CEOs.',
          amateurFlawAr: 'الفظاظة تحرق سمعتك؛ هذا الشاب قد يحصل على تمويل غداً أو يكون قريباً لخمسة من كبار العملاء.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Create a special $100 micro-package on the spot just so you don\'t leave empty-handed.',
          textAr: 'اخترع باقة مصغرة بـ 100 دولار فوراً فقط حتى لا تخرج خالي الوفاض.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Fracturing your premium $30k fulfillment system for a $100 sympathy sale destroys focus and team bandwidth.',
          amateurFlawAr: 'تشتيت نظام تنفيذ صفقات الـ 30 ألف دولار من أجل بيعة مجاملة بـ 100 دولار يدمر تركيز الشركة.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  exam: [
    {
      id: 'sc-exam-1',
      moduleId: 'exam',
      titleEn: 'Boardroom Exam — Handling Triple Stacked Objections Under Fire',
      titleAr: 'امتحان مجلس الإدارة — تفكيك ثلاث اعتراضات متراكمة تحت الضغط',
      dealContextEn: 'Enterprise AI Automation · $180,000 Annual · CEO + CFO + Legal Counsel',
      dealContextAr: 'أتمتة ذكاء اصطناعي للمؤسسات · 180,000 دولار · الرئيس التنفيذي + المالي + القانوني',
      scenarioEn:
        'At the end of your executive pitch, three objections hit back-to-back: Legal says "Security compliance takes months," CFO says "CapEx is tight this quarter," and CEO says "My managers resist new tools."',
      scenarioAr:
        'في ختام عرضك التنفيذي، انهالت عليك 3 اعتراضات دفعة واحدة: القانوني يقول "الموافقات الأمنية تأخذ أشهراً"، المالي يقول "السيولة مضغوطة هذا الربع"، والرئيس التنفيذي يقول "مديرو الإدارات يرفضون الأنظمة الجديدة."',
      questionEn: 'What distinguishes a Grandmaster closer from an overwhelmed rep when facing stacked multi-person objections?',
      questionAr: 'ما الذي يميز المفاوض الخبير عن البائع المرتبك عند مواجهة اعتراضات متعددة من عدة أشخاص معاً؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Try to answer all 3 objections rapidly in one breathless 6-minute monologue.',
          textAr: 'حاول الرد على الاعتراضات الثلاثة دفعة واحدة في خطاب متواصل لمدة 6 دقائق.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Scattershot defense validates none of them deeply, sounds frantic, and leaves each executive remembering their objection wasn\'t resolved.',
          amateurFlawAr: 'الدفاع المتشتت لا يقنع أحداً ويظهرك مرتبكاً، ويجعل كل مدير متمسكاً باعتراضه دون حل حقيقي.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Isolate & Stack-Order by Power: Acknowledge all three on a notepad, look at the CEO (top authority) first: "All three points are crucial. If we guarantee zero staff disruption via our white-glove onboarding, and satisfy Legal\'s ISO packet this week, and structure quarterly billing to fit the CFO\'s Q2 cash line—is there any remaining reason not to launch?" Then resolve one by one.',
          textAr: 'العزل والترتيب حسب السلطة: دوّن النقاط الثلاث باحترام، ثم خاطب الرئيس التنفيذي أولاً: "النقاط الثلاث جوهرية. إذا ضمنا عدم تعطيل المديرين بتدريبنا الميداني، وسلمنا ملف الأمان للقانوني هذا الأسبوع، وجدولنا الدفع ربع سنوي ليناسب المدير المالي—فهل سيبقى أي عائق يمنع الانطلاق؟" ثم عالجها واحدة تلو الأخرى.',
          isCorrect: true,
          winnerRationaleEn: 'Prevents "whack-a-mole" endless debating by getting the CEO\'s conditional commit FIRST ("if we solve these 3, are we moving forward?"), then knocks down each pin cleanly.',
          winnerRationaleAr: 'يمنع مطاردة الاعتراضات اللانهائية عبر انتزاع التزام مشروط من الرأس الأعلى أولاً، ثم إسقاط كل عقبة بالترتيب والمنطق.',
          amateurFlawEn: 'Works because isolating the full objection list exposes hidden stalls before you invest energy answering.',
          amateurFlawAr: 'ينجح لأن حصر كامل الاعتراضات وأخذ الالتزام المشروط يغلق الباب أمام الأعذار المتجددة.',
          principleEn: 'Summarize, Isolate Conditional Commitment, then Solve Sequentially.',
          principleAr: 'لخّص الاعتراضات، انتزع الالتزام المشروط بحلها، ثم فكّكها واحدة بواحدة.'
        },
        {
          id: 'opt-3',
          textEn: 'Debate Legal first for 25 minutes on encryption standards while the CEO loses interest.',
          textAr: 'ناقش المستشار القانوني أولاً 25 دقيقة في تفاصيل التشفير حتى يمل الرئيس التنفيذي.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Getting trapped in technical legal weeds early puts the CEO to sleep and kills deal urgency.',
          amateurFlawAr: 'الغرق في تفاصيل العقود قبل تأمين إرادة الرئيس التنفيذي يقتل حماس القرار الأعلى.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Suggest pausing the entire project for 6 months until everyone aligns internally.',
          textAr: 'اقترح تعليق المشروع 6 أشهر حتى تتفق الإدارات داخلياً.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Never outsource internal consensus to a distracted client committee.',
          amateurFlawAr: 'لا تترك مهمة إقناع اللجنة الداخلية للعميل بمفرده أبداً.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-exam-2',
      moduleId: 'exam',
      titleEn: 'Ethics & Sovereignty — The Manipulation Boundary Test',
      titleAr: 'الأخلاقيات والسيادة — الحد الفاصل بين الإقناع والاحتيال',
      dealContextEn: 'B2B Financial Advisory · $150,000 Deal · Mismatched Risk Profile Client',
      dealContextAr: 'استشارات مالية · صفقة 150,000 دولار · عميل لا يناسب المنتج مستوى مخاطرته',
      scenarioEn:
        'You are 1 step from closing a massive commission ($22,500 personal payout), and the prospect trusts you implicitly. Suddenly, he reveals this capital is his elderly parents\' emergency medical reserve—which violates your product\'s safety profile.',
      scenarioAr:
        'أنت على بعد خطوة واحدة من عمولة ضخمة (22,500 دولار لرصيدك الشخصي)، والعميل يثق بك ثقة عمياء. وفجأة كشف أن هذا المال هو احتياطي الطوارئ الطبية لوالديه المسنين—وهو ما يعرّضه لخطر يتعارض مع معايير الأمان.',
      questionEn: 'According to Sovereign Closer Ethics, what is the only decision that builds lasting empire wealth?',
      questionAr: 'وفقاً لدستور المفاوض السيادي، ما القرار الوحيد الذي يبني إمبراطورية ثروة طويلة الأمد؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Close the deal anyway because you need the commission and legally he signed the disclaimer.',
          textAr: 'أغلق الصفقة على أي حال لأنك تحتاج العمولة وهو من سيوقع إخلاء المسؤولية قانونياً.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Using persuasion weaponry on someone who will be harmed by buying destroys your conscience, spawns bitter chargebacks/lawsuits, and destroys referral equity.',
          amateurFlawAr: 'استخدام مهارات الإقناع لتوريط عميل لا يناسبه المنتج يدمر ذمتك، ويجلب الدعاوى القضائية، ويحرق سمعتك للأبد.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Halt the close with total integrity: "I appreciate your trust, and frankly I could close this right now—but I refuse to put your parents\' medical safety net into an illiquid asset. Keep that safe in liquid reserve, and let us connect only when you have true surplus capital."',
          textAr: 'أوقف الإغلاق بنزاهة مطلقة: "أقدّر ثقتك جداً، وبصراحة أستطيع إغلاق العقد الآن، لكني أرفض تماماً وضع أمان والديك الصحي في أصل غير سائل. أبقِ هذا المال في ملاذ آمن وسنتعاون فقط حين يكون لديك فائض حقيقي لا يمس أمان أسرتك."',
          isCorrect: true,
          winnerRationaleEn: 'Walking away from a toxic commission cements legendary trust. Ironically, clients whom you protect like this become lifelong champions who refer ten legitimate whales to you.',
          winnerRationaleAr: 'الترفع عن عمولة تضر العميل يصنع ثقة أسطورية نادرة. هذا العميل نفسه يصبح سفيرك الأبدي الذي يرشح لك عشرة من كبار المستثمرين الحقيقيين.',
          amateurFlawEn: 'Works because true Sovereign persuasion ONLY sells solutions that genuinely make the buyer better off.',
          amateurFlawAr: 'ينجح لأن الإقناع السيادي الشريف لا يبيع أبداً إلا ما يرتقي بحياة العميل وأمانه فعلاً.',
          principleEn: 'Only persuade people into decisions that truly serve them; integrity compounds faster than commissions.',
          principleAr: 'لا تقنع أحداً إلا بما ينفعه بحق؛ النزاهة تتراكم أرباحها أسرع بمراحل من العمولات المؤقتة.'
        },
        {
          id: 'opt-3',
          textEn: 'Tell him to borrow money from a bank so his parents\' cash isn\'t touched.',
          textAr: 'انصحه بالاقتراض من البنك بفائدة حتى لا يلمس مال والديه ثم أغلق الصفقة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Pushing high-interest debt onto an unsuited buyer magnifies systemic risk.',
          amateurFlawAr: 'دفع عميل غير مناسب للاستدانة الربوية يضاعف المخاطر والأضرار.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Split his parents\' medical reserve in half and close a $75,000 deal instead.',
          textAr: 'اقسم احتياطي والديه للنصف وأغلق صفقة بـ 75 ألف دولار كحل وسط.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Partial harm is still unethical manipulation.',
          amateurFlawAr: 'إلحاق نصف الضرر يظل استغلالاً مرفوضاً أخلاقياً ومهنياً.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  'hormozi-academy': [
    {
      id: 'sc-horm-1',
      moduleId: 'hormozi-academy',
      titleEn: 'Hormozi Value Equation — Crushing Cheaper Competitors',
      titleAr: 'معادلة هورموزي للقيمة — سحق المنافسين الأرخص سعراً في المناقصات',
      dealContextEn: 'Enterprise Growth Consulting · $60,000 Package vs. Two $25,000 Rivals',
      dealContextAr: 'استشارات نمو وتوسع · باقة 60,000 دولار مقابل عرضين من منافسين بـ 25,000 دولار',
      scenarioEn:
        'The client challenges: "Two reputable consulting firms offered to execute this exact roadmap for $25,000. Your proposal is $60,000. Why should we pay more than double?"',
      scenarioAr:
        'واجهك رئيس الشركة قائلاً: "شركتان محترمتان عرضتا تنفيذ نفس الخطة بـ 25 ألف دولار. سعركم 60 ألفاً! لماذا ندفع لكم أكثر من الضعف؟"',
      questionEn: 'How do you apply the 4 levers of Hormozi\'s Value Equation to win at full $60,000 price?',
      questionAr: 'كيف توظف المتغيرات الأربعة لمعادلة القيمة لهورموزي لحسم الصفقة بالسعر الكامل 60 ألف دولار؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Drop your price to $24,500 immediately to undercut the rivals and secure the logo.',
          textAr: 'خفض سعرك إلى 24,500 دولار فوراً لتكسر المنافسين وتضمن كسب الاسم التجاري.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Cutting price admits your product is identical to theirs, destroys your margin, and kills your ability to over-deliver.',
          amateurFlawAr: 'خفض السعر يعترف أنك لا تختلف عنهم بشيء، ويدمر هامش ربحك وقدرتك على تقديم خدمة خارقة.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Contrast the Denominator & Guarantee: "Those firms sell you 6 months of advisory PDFs and billable meetings where YOUR team does the work. We cut Time Delay from 6 months to 21 days, reduce YOUR team\'s Effort to zero by building it Done-For-You, and tie our final fee to verified pipeline metrics. Cheap advice costs $25k; guaranteed speed and zero operational drag costs $60k."',
          textAr: 'قارن المقام وضمان النتيجة: "تلك الشركات تبيعك 6 أشهر من الاجتماعات والتقارير حيث يقوم فريقك أنت بالعمل الشاق. نحن نقلص التأخير الزمني من 6 أشهر إلى 21 يوماً، ونصفّر جهد فريقك بتنفيذ كل شيء بالنيابة عنكم (Done-For-You)، ونربط أتعابنا النهائية بتحقق النتائج. النصائح الرخيصة بـ 25 ألفاً، أما السرعة المضمونة بلا عناء فبـ 60 ألفاً."',
          isCorrect: true,
          winnerRationaleEn: 'Refuses price-matching and systematically maximizes Dream Outcome + Likelihood while crushing Time Delay + Effort toward zero—turning a $60k price into a mathematical bargain.',
          winnerRationaleAr: 'يرفض مقارنة السعر بالسعر ويعظم اليقين والنتيجة مقابل سحق عامل الوقت والجهد للصفر—مما يجعل الـ 60 ألفاً أرخص اقتصادياً على الشركة.',
          amateurFlawEn: 'Works because enterprise buyers hate internal team friction and slow timelines far more than higher fees.',
          amateurFlawAr: 'ينجح لأن مديري الشركات يكرهون بطء التنفيذ وإرهاق فرقهم أكثر بكثير من فارق السعر.',
          principleEn: 'Value = (Dream Outcome × Perceived Likelihood) ÷ (Time Delay × Effort & Sacrifice).',
          principleAr: 'القيمة = (النتيجة الخيالية × اليقين بالتحقق) ÷ (التأخير الزمني × الجهد والتضحية).'
        },
        {
          id: 'opt-3',
          textEn: 'Brag about your staff\'s Ivy League MBAs and expensive downtown office space.',
          textAr: 'تفاخر بشهادات الماجستير العالمية لفريقك وفخامة مقر شركتك في وسط المدينة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Buyers pay for their own business transformation, not your degrees or real estate rent.',
          amateurFlawAr: 'العميل يدفع مقابل مضاعفة أرباحه لا لدفع إيجار مكتبك الفاخر.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Insist: "You get what you pay for, cheap agencies always do sloppy work."',
          textAr: 'قل بعناد: "الغالي ثمنه فيه، والشركات الرخيصة عملها دائماً رديء."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Vague cliches prove zero measurable differentiation to an analytical buyer.',
          amateurFlawAr: 'الشعارات الإنشائية الفارغة لا تقنع أي مشترٍ يقرأ الأرقام.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-horm-2',
      moduleId: 'hormozi-academy',
      titleEn: 'Hormozi Rule of 100 — Escaping the Invisible Cold Market',
      titleAr: 'قاعدة الـ 100 لهورموزي — الخروج من أزمة الجفاف البيعي وقلة العملاء',
      dealContextEn: 'B2B Agency Growth · Stuck at $12k/month · Seeking Fast Path to $100k/month',
      dealContextAr: 'نمو وكالة تسويق · توقف الدخل عند 12 ألف دولار شهرياً · السعي نحو 100 ألف دولار شهرياً',
      scenarioEn:
        'An agency owner complains to you: "We have the best service in the market, we send 10 DMs a day and post twice a week, yet we are stuck at $12k/month. Maybe we need a better logo or a complex CRM funnel?"',
      scenarioAr:
        'يشتكي لك صاحب وكالة قائلاً: "خدمتنا هي الأفضل في السوق، نرسل 10 رسائل يومياً وننشر منشورين أسبوعياً، ومع ذلك توقفنا عند 12 ألف دولار شهرياً. هل نحتاج شعاراً جديداً أو نظام CRM معقداً؟"',
      questionEn: 'Applying Hormozi\'s $100M Leads core law, what is the blunt diagnostic truth and immediate fix?',
      questionAr: 'بتطبيق قانون هورموزي لـ $100M Leads، ما هو التشخيص الصريح والحل الفوري الكاسح؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Spend 6 weeks redesigning the website, building brand colors, and tweaking CRM automations.',
          textAr: 'اقضِ 6 أسابيع في إعادة تصميم الموقع وألوان الهوية وتظبيط أتمتة الـ CRM.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Productive procrastination. No logo fixes a starvation-level outreach volume of 10 DMs a day.',
          amateurFlawAr: 'تسويف مقنع! لا يوجد شعار أو موقع يعالج شحّاً مخزياً في التواصل لا يتجاوز 10 رسائل يومياً.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Enforce the Rule of 100 Daily: Zero tech tweaks until executing 100 primary outreach actions EVERY single day (100 cold calls/DMs/emails or 100 minutes of content or $100/day ad spend) with a Value-First Free Lead Magnet for 100 consecutive days.',
          textAr: 'افرض قاعدة الـ 100 اليومية: أوقف كل التعديلات التقنية حتى تنفذ 100 تواصل استباقي يومياً (100 مكالمة/رسالة أو 100 دقيقة محتوى أو 100 دولار إعلانات يومياً) مصحوبة بهدية قيمة مجانية حقيقية لمدة 100 يوم متواصلة.',
          isCorrect: true,
          winnerRationaleEn: 'Volume cures almost every early-stage revenue bottleneck. Sending 10x more value-led outreaches turns statistical luck into predictable daily deal flow.',
          winnerRationaleAr: 'الكمّ المكثف الممنهج يعالج 95% من أزمات المبيعات؛ الانتقال من 10 إلى 100 تواصل يومي يحول الصدفة إلى تدفق صفقات مضمون حسابياً.',
          amateurFlawEn: 'Works because nobody stays broke executing 100 high-value outreaches every single day.',
          amateurFlawAr: 'ينجح لأنه يستحيل أن يفلس من يطرق أبواب 100 عميل يومياً بقيمة حقيقية.',
          principleEn: 'Most revenue problems are volume problems disguised as strategy problems; execute the Rule of 100.',
          principleAr: 'أغلب مشاكل الدخل هي نقص في حجم التنفيذ متخفٍّ في صورة تعقيد استراتيجي؛ نفّذ قاعدة الـ 100.'
        },
        {
          id: 'opt-3',
          textEn: 'Lower agency pricing to $300/month so those 10 daily DMs convert more easily.',
          textAr: 'اخفض سعر الباقة إلى 300 دولار شهرياً حتى يتحول أصحاب الـ 10 رسائل بسهولة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Slashing price traps the founder with low-quality clients without solving lead scarcity.',
          amateurFlawAr: 'حرق السعر يجلب عملاء متعبين ولا يحل أزمة قلة الانتشار والتدفق.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Wait passively for word-of-mouth referrals while perfecting internal SOP documents.',
          textAr: 'انتظر التوصيات الشفهية بهدوء أثناء تنسيق ملفات الإجراءات الداخلية.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Passive waiting yields unpredictable feasts and famines.',
          amateurFlawAr: 'الانتظار السلبي للتوصيات يعرّض الشركة لدورات جفاف قاتلة.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  'hormozi-pro-tools': [
    {
      id: 'sc-htools-1',
      moduleId: 'hormozi-pro-tools',
      titleEn: 'Hormozi Pro Tools — Designing an Ironclad Guarantee Without Attracting Refund Abusers',
      titleAr: 'أدوات هورموزي الـ 7 — تصميم ضمان ساحق دون استقطاب مستغلي الاسترداد',
      dealContextEn: 'B2B Accelerator Offer · $8,500 Ticket · High-Trust Risk Reversal',
      dealContextAr: 'برنامج مسرّعة أعمال · 8,500 دولار · تصميم ضمان إغلاق قوي وآمن',
      scenarioEn:
        'You want to crush buyer fear with a bold guarantee, but your partner warns: "If we offer an unconditional 90-day money-back guarantee, lazy clients will do zero work, get zero results, and demand all $8,500 back!"',
      scenarioAr:
        'تريد سحق خوف العميل بضمان قوي، لكن شريكك حذّرك: "إذا وضعنا ضمان استرداد غير مشروط لـ 90 يوماً، فسيأتي الكسالى ولا يطبقون شيئاً ثم يطلبون استرداد الـ 8,500 دولار كاملة!"',
      questionEn: 'Which Hormozi Guarantee Architecture closes buyers aggressively while filtering out lazy refund-hunters?',
      questionAr: 'ما هو هيكل الضمان في أدوات هورموزي الذي يقنع الجادين فوراً ويطرد المتكاسلين الباحثين عن الاسترداد المجاني؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Remove all guarantees completely and write "All Sales Final — Zero Refunds" in bold red text.',
          textAr: 'احذف كل الضمانات تماماً واكتب بالخط الأحمر: "المبيعات نهائية ولا يوجد أي استرداد."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Forcing 100% of the risk onto the buyer drives away high-integrity executives and slashes conversion by 40%+.',
          amateurFlawAr: 'تحميل العميل 100% من المخاطرة يبعد العملاء الجادين ويخفض مبيعاتك بأكثر من 40%.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Structure a Conditional Action-Based Guarantee: "Complete the 3 weekly implementation checklists, launch the 2 core campaigns with our feedback, and attend your 4 bi-weekly reviews. If you do those steps and have not doubled your $8,500 fee within 90 days, we work with you 1-on-1 free AND refund every dollar until you do."',
          textAr: 'صمم "ضمان الأداء المشروط بالتطبيق": "نفّذ قوائم المهام الثلاث الأسبوعية، وأطلق الحملتين الأساسيتين بمراجعتنا، واحضر جلسات المتابعة الأربع. إذا التزمت بتلك الخطوات ولم تضاعف مبلغ الـ 8,500 دولار خلال 90 يوماً، نعمل معك مجاناً 1-on-1 ونرد لك كامل المبلغ حتى تحقق النتيجة."',
          isCorrect: true,
          winnerRationaleEn: 'Shifts 100% of execution risk onto YOUR framework while making the refund contingent on verifiable client effort—guaranteeing both high conversions AND near-zero refund abuse because people who do the work almost always win.',
          winnerRationaleAr: 'يزيل خوف العميل الجاد تماماً لأن الكرة في ملعب تطبيق الخطوات، ويحمي شركتك لأن من ينفذ الخطوات بصدق ينجح فعلياً ولا يطلب استرداداً.',
          amateurFlawEn: 'Works by turning the guarantee into an accountability engine that forces client success.',
          amateurFlawAr: 'ينجح لأنه يحوّل الضمان إلى أداة انضباط تضمن نجاح العميل ذاته.',
          principleEn: 'Conditional Service/Action Guarantees multiply conversion while protecting cash retention.',
          principleAr: 'الضمانات المشروطة بالتطبيق الفعلي تضاعف المبيعات وتحمي السيولة من المستغلين.'
        },
        {
          id: 'opt-3',
          textEn: 'Offer an Unconditional "No Questions Asked" 1-year refund to sound extremely confident.',
          textAr: 'اعرض ضماناً غير مشروط لمدة سنة كاملة "دون أي أسئلة" لتبدو واثقاً للغاية.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Unconditional long guarantees attract low-commitment "window shoppers" who treat your program as a free rental.',
          amateurFlawAr: 'الضمان الطويل غير المشروط يجذب المترددين الذين يعاملون خدمتك كتجربة مجانية مستردة.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Hide a complex 12-page legal exclusion clause in tiny font to reject every refund request.',
          textAr: 'أخفِ شروط استبعاد معقدة من 12 صفحة بخط صغير لرفض أي طلب استرداد لاحقاً.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Fine-print traps spark furious public chargebacks and destroy long-term brand trust.',
          amateurFlawAr: 'أفخاخ الخط الصغير تولد نزاعات بنكية وفضائح علنية تحرق علامتك التجارية.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-htools-2',
      moduleId: 'hormozi-pro-tools',
      titleEn: 'Hormozi Pro Tools — Ethical Operational Scarcity vs. Fake Timers',
      titleAr: 'أدوات هورموزي الـ 7 — الندرة الحقيقية الموثوقة مقابل المؤقتات الوهمية',
      dealContextEn: 'Done-For-You Software Rollout · $18,000 Setup · Capped Engineering Bandwidth',
      dealContextAr: 'نشر برمجيات مخصصة · 18,000 دولار · سعة تشغيلية محدودة لفريق المهندسين',
      scenarioEn:
        'Prospects keep delaying decisions because there is no urgent reason to start this month. Your marketing assistant suggests adding a fake "99% OFF EXPIRES IN 04:59 MINUTES" countdown timer that resets on page refresh.',
      scenarioAr:
        'العملاء يؤجلون القرارات لعدم وجود دافع للاستعجال هذا الشهر. اقترح مساعدك وضع عداد تنازلي وهمي "ينتهي الخصم خلال 4:59 دقائق" يُعاد ضبطه مع كل تحديث للصفحة.',
      questionEn: 'Why do seasoned executives laugh at fake timers, and how do you engineer genuine high-ticket urgency?',
      questionAr: 'لماذا يسخر كبار العملاء من العدادات الوهمية، وكيف تصنع ندرة وإلحاحاً حقيقياً مقنعاً؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Use the fake resetting 5-minute countdown timer anyway—most people won\'t notice.',
          textAr: 'استخدم العداد التنازلي الوهمي على أي حال—فأغلب الناس لن ينتبهوا للتكرار.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'High-ticket buyers instantly test timers; catching a lie destroys Ten #2 (Trust in You) permanently.',
          amateurFlawAr: 'كبار المشتريين يكتشفون الخدعة في ثوانٍ؛ وإدراك الكذب يهدم الثقة فيك نهائياً.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Tie Urgency to Real Operational Capacity & Cohort Anchors: "Our senior implementation engineers personally onboard max 5 new enterprise clients per month to protect 99.9% uptime. We have 2 engineering slots left for November; once filled, the next onboarding queue opens January 8th."',
          textAr: 'اربط الإلحاح بالسعة التشغيلية الحقيقية ومواعيد الدفعات: "مهندسونا الكبار يدشنون بحد أقصى 5 شركات شهرياً فقط للحفاظ على جودة التشغيل 99.9%. بقي مقعدان هندسيان لشهر نوفمبر؛ وبمجرد امتلائهما، ينفتح طابور التدشين التالي في 8 يناير."',
          isCorrect: true,
          winnerRationaleEn: 'Real capacity scarcity is 100% logical, protects quality (making buyers respect your standards), and creates authentic deadline urgency without cheap carnival tricks.',
          winnerRationaleAr: 'الندرة التشغيلية منطقية 100% وتحمي جودة التنفيذ (مما يرفع احترام العميل لانضباطك)، وتخلق استعجالاً حقيقياً دون حيل سوقية رخيصة.',
          amateurFlawEn: 'Works because scarcity backed by genuine fulfillment limits increases desire AND authority.',
          amateurFlawAr: 'ينجح لأن الندرة المبنية على طاقة التنفيذ الحقيقية ترفع الرغبة والهيبة معاً.',
          principleEn: 'Real scarcity flows from protecting fulfillment excellence, never fabricated countdowns.',
          principleAr: 'الندرة الحقيقية تنبع من صيانة جودة التنفيذ، لا من العدادات الكاذبة.'
        },
        {
          id: 'opt-3',
          textEn: 'Remove all deadlines and capacity framing so the buyer feels "zero pressure" forever.',
          textAr: 'ألغِ أي مواعيد أو حدود مقاعد تماماً ليشعر العميل بـ "صفر ضغط" للأبد.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Without an honest time anchor, human procrastination delays even beneficial purchases indefinitely.',
          amateurFlawAr: 'بلا مرساة زمنية صادقة، يدفع التسويف البشري العميل لتأجيل حتى القرارات الرابحة لأجل غير مسمى.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Invent a fake story that "an anonymous competitor from Dubai is trying to buy your exact slot right now."',
          textAr: 'اخترع قصة وهمية أن "منافسك من دبي يتصل الآن لحجز نفس المقعد في هذه اللحظة."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Fabricated rivalry bluffing exposes dishonesty quickly in tight B2B industries.',
          amateurFlawAr: 'اختلاق منافس وهمي ينكشف سريعاً في القطاعات المترابطة ويفقدك سمعتك.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  'moaaz-ventures': [
    {
      id: 'sc-moaaz-1',
      moduleId: 'moaaz-ventures',
      titleEn: 'Moaaz 403M Blueprint — Selling Enterprise ERP / AI Transformation vs. Features',
      titleAr: 'سبورة معاذ 403M — بيع التحول الرقمي والـ ERP/AI كربحية صافية لا كشاشات برمجية',
      dealContextEn: 'ERPNext + AI Automation Architecture · $120,000 Enterprise Rollout · Holding Group CEO',
      dealContextAr: 'منظومة ERPNext والذكاء الاصطناعي · 120,000 دولار · رئيس مجموعة شركات قابضة',
      scenarioEn:
        'You are pitching a full ERPNext + AI system to a multi-branch holding company CEO. Mid-meeting he yawns: "Every software vendor shows me dashboards, inventory tables, and HR buttons. They all look the same to me."',
      scenarioAr:
        'تعرض منظومة ERPNext مع الذكاء الاصطناعي على رئيس مجموعة شركات متعددة الفروع. فتثاءب قائلاً: "كل شركات البرمجة تعرض عليّ نفس الشاشات والجداول ولوحات المخازن والموظفين. كلها متشابهة في نظري!"',
      questionEn: 'Using the Moaaz 403M Whiteboard strategy, how do you immediately elevate out of "software vendor" into "Profit Architect"?',
      questionAr: 'باستخدام استراتيجية سبورة معاذ 403M، كيف تخرج فوراً من قفص "بائع السوفت وير" إلى مقام "مهندس الأرباح"؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Open 12 more ERP screens to show how sleek your UI animations and color themes are.',
          textAr: 'افتح 12 شاشة برمجية إضافية لتريه مدى جمال الواجهة وتدرجات الألوان.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Showing more UI buttons deepens his fatigue—CEOs do not buy buttons, they buy bottom-line control.',
          amateurFlawAr: 'إظهار المزيد من الأزرار والشاشات يضاعف ملله؛ الرؤساء التنفيذيون لا يشترون أزراراً، بل يشترون إحكام السيطرة والأرباح.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Close the laptop and draw the 3-Leak Profit Whiteboard: "Forget screens. A company your size loses 8–12% of net profit invisibly across three blind spots: dead inventory cash trap, manual reconciliation fraud/errors, and unmonitored sales slippage. Our AI architecture plugs those leaks automatically—recovering $350,000/year in cash you already earned. Do you want software buttons, or do you want that $350k back in your pocket?"',
          textAr: 'أغلق شاشة اللابتوب وارسم على السبورة نقاط التسرب الثلاث: "انسَ الشاشات. شركة بحجمكم تنزف 8–12% من صافي أرباحها خفيةً في 3 ثقوب: كاش مجمد في مخزون راكد، أخطاء وتلاعب في التسويات اليدوية، وصفقات مبيعات منسية. منظومتنا الذكية تغلق هذه الثقوب آلياً وتسترد لك 350 ألف دولار سنوياً من أموالك الضائعة بالفعل. هل تريد شاشات برمجية، أم تريد استرداد الـ 350 ألف دولار إلى خزينتك؟"',
          isCorrect: true,
          winnerRationaleEn: 'Shutting the screen breaks the "demo hypnosis," switches to boardroom whiteboard authority, and prices a $120k ERP contract directly against recovering $350k in existing leaked profit.',
          winnerRationaleAr: 'إغلاق شاشة العرض يكسر ملل البرمجيات، وينقلك لقيادة السبورة الاستراتيجية، ويربط عقد الـ 120 ألفاً باسترداد 350 ألفاً من أرباح الشركة المهدورة أصلاً.',
          amateurFlawEn: 'Works because nobody pays $120k for a database, but every CEO happily pays $120k to unlock $350k in trapped cash.',
          amateurFlawAr: 'ينجح لأن لا أحد يدفع 120 ألفاً في قاعدة بيانات، لكن كل مدير سعيد بدفع 120 ألفاً لاسترداد 350 ألفاً مهدرة.',
          principleEn: 'Sell recovered profit and executive visibility on a whiteboard—never software screens.',
          principleAr: 'بع استرداد الأرباح والرؤية التنفيذية على السبورة—لا تبع شاشات وأزرار برامج.'
        },
        {
          id: 'opt-3',
          textEn: 'Tell him your open-source code stack is cleaner and uses newer Python frameworks than rivals.',
          textAr: 'اشرح له أن الكود البرمجي لديكم أحدث وأنظف تقنياً من المنافسين.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'CEOs could not care less about Python libraries; technical specs belong with IT after commercial buy-in.',
          amateurFlawAr: 'الرئيس التنفيذي لا يكترث بلغات البرمجة؛ التفاصيل التقنية تناقش بعد إقناعه بالعائد.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Drop the implementation fee to match cheap $5,000 off-the-shelf SaaS subscriptions.',
          textAr: 'اخفض تكلفة التأسيس لتنافس الاشتراكات الجاهزة الرخيصة بـ 5,000 دولار.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Competing with generic plug-and-play apps invalidates custom enterprise architecture.',
          amateurFlawAr: 'منافسة التطبيقات الجاهزة الرخيصة تهين قيمة الحلول المؤسسية المخصصة.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-moaaz-2',
      moduleId: 'moaaz-ventures',
      titleEn: 'Moaaz 4 Ventures — Structuring Equity & Multi-Venture Partnerships Safely',
      titleAr: 'مشاريع معاذ الـ 4 — هيكلة الشراكات وحفظ الحصص دون تشتيت طاقة المؤسس',
      dealContextEn: '4-Venture Expansion Model · Joint Venture Equity Deal · Growth Partner Pitch',
      dealContextAr: 'نموذج التوسع في 4 مشاريع · اتفاقية شراكة ونسبة من الأرباح · عرض تحالف استراتيجي',
      scenarioEn:
        'A promising healthcare brand (Basaer / Tawfiq archetype) asks you to step in as their Growth & AI Architect in exchange for pure 10% future equity with zero monthly cash retainer and vague milestone terms.',
      scenarioAr:
        'شركة واعدة في قطاع حيوي تطلب منك الدخول كمهندس نمو وذكاء اصطناعي مقابل 10% حصة مستقبلية فقط من الأرباح دون أي أتعاب شهرية وبشروط غامضة وغير محددة المدة.',
      questionEn: 'Following Moaaz\'s 4-Venture architecture discipline, how do you protect your time and secure sovereign upside?',
      questionAr: 'وفقاً لانضباط منظومة معاذ في إدارة المشاريع، كيف تحمي وقتك وتضمن حقوقك السيادية في الشراكة؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Accept pure 10% verbal promise immediately because "it could be worth millions one day."',
          textAr: 'اقبل الوعد الشفهي بنسبة 10% فوراً لأنها "قد تساوي الملايين يوماً ما".',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: '10% of zero with no baseline retainer and vague vesting traps your prime hours in endless unpaid labor if the founder stalls.',
          amateurFlawAr: 'نسبة 10% من المجهول دون ضمان نقدي وبشروط غامضة تحول وقتك إلى عمل مجاني مرهق إذا تباطأ الشريك.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Structure a Hybrid Base + Performance Equity Covenant: charge a baseline operational retainer covering your core engineering bandwidth + clear KPI-vested equity/rev-share triggers (15–25% of net incremental growth) backed by legal audit transparency.',
          textAr: 'صمّم هيكل "التكلفة الأساسية + حصة الأداء الموثقة": حدد أتعاباً شهرية أساسية تغطي وقتك الهندسي وتثبّت جدية الشريك + نسبة واضحة من صافي النمو المحقق أو الحصة (15–25%) مرتبطة بمؤشرات أداء وموثقة قانونياً بشفافية حسابية كاملة.',
          isCorrect: true,
          winnerRationaleEn: 'Ensures you never subsidize another founder\'s indecisiveness out of pocket while locking asymmetric multi-venture upside when your systems scale their revenue.',
          winnerRationaleAr: 'يضمن عدم تمويل مشروع غيرك من وقتك مجاناً، ويمنحك عوائد أسطورية متصاعدة فور نجاح منظومتك في مضاعفة إيراداتهم.',
          amateurFlawEn: 'Works because skin-in-the-game cash commitment guarantees the partner actually executes your playbook.',
          amateurFlawAr: 'ينجح لأن التزام الشريك المالي الأساسي يضمن أنه سينفذ خطتك بجدية ولن يضيّع وقتك.',
          principleEn: 'Never trade prime operational bandwidth for vague future promises; combine cash floor with verified upside.',
          principleAr: 'لا تستبدل وقتك التنفيذي بوعود ضبابية؛ اجمع دائماً بين غطاء نقدي ثابت ونسبة نمو موثقة.'
        },
        {
          id: 'opt-3',
          textEn: 'Demand 75% controlling equity while contributing zero cash and refusing operational metrics.',
          textAr: 'اطلب 75% من أسهم الشركة دون ضخ أي سيولة ورافضاً تحديد أهداف قياس.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Predatory equity splits kill founder motivation—if the creator feels robbed, they stop working and your 75% becomes worthless.',
          amateurFlawAr: 'الاستحواذ الجشع يقتل دافع المؤسس الأصلي؛ وحين يتوقف عن العمل تصبح حصتك صفراً.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Try to run all 4 ventures manually yourself without building reusable AI/SOP frameworks.',
          textAr: 'حاول إدارة المشاريع الأربعة يدوياً بنفسك دون بناء أتمتة أو قوالب قابلة للتكرار.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Manual solo execution caps out at 1.5 projects; scaling 4 ventures demands leverageable systems.',
          amateurFlawAr: 'التنفيذ اليدوي الفردي ينهار عند المشروع الثاني؛ التوسع يتطلب أنظمة وأتمتة متكررة.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  simulator: [
    {
      id: 'sc-sim-1',
      moduleId: 'simulator',
      titleEn: 'Deal Forecast Simulator — Fixing a Deal Stuck at High Product (9/10) & Low Trust (5/10)',
      titleAr: 'محاكي الصفقات — إنقاذ صفقة عالقة عند منتج (9/10) لكن الثقة بالبائع (5/10)',
      dealContextEn: 'Pipeline Forecast Diagnostic · $150,000 Deal · Product 9/10, Trust in You 5/10',
      dealContextAr: 'تشخيص توقع الإغلاق · صفقة 150,000 دولار · المنتج 9/10 والثقة بك 5/10',
      scenarioEn:
        'In the Deal Forecast Simulator, your prospect scored 9/10 on loving the product solution and 8/10 on pain urgency, yet Trust in You / Company sits at 5/10—yielding a sub-25% forecasted close probability.',
      scenarioAr:
        'في محاكي توقع الصفقات، سجل عميلك 9/10 في إعجابه بالمنتج و8/10 في شدة الألم، لكن الثقة فيك وفي الشركة متوقفة عند 5/10—مما هبط باحتمالية إغلاق الصفقة لأقل من 25%.',
      questionEn: 'Where should your next 10 minutes of tactical focus go to push close probability past 85%?',
      questionAr: 'أين يجب أن تركز الدقائق العشر القادمة لرفع احتمالية الإغلاق إلى فوق 85%؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Send 5 more technical specification PDFs praising the product features.',
          textAr: 'أرسل 5 ملفات مواصفات فنية إضافية تشرح عظمة مميزات المنتج.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Product conviction is already 9/10! Sending more product brochures does not solve a Trust/Risk deficit and risks pushing him toward buying a similar product from an older competitor.',
          amateurFlawAr: 'قناعته بالمنتج 9/10 بالفعل! زيادة شرح المنتج لا تعالج نقص الثقة وقد تدفعه لشراء نفس الفكرة من منافس أقدم وأشهر.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Execute the Trust & Proof Surge: stop talking features completely, deploy Utter Sincerity tonality, connect him with a live reference peer in his exact industry, and attach milestone-escrow protection so he sees zero execution gamble.',
          textAr: 'نفّذ هجوم تعزيز الثقة والأمان: توقف فوراً عن شرح المزايا، انتقل لنبرة الصدق المطلق، اربطه بمكالمة مرجعية مع عميل حالي في نفس قطاعه، واضف ضمان الدفع المرحلي حسب الإنجاز لتصفير مخاطرة التنفيذ.',
          isCorrect: true,
          winnerRationaleEn: 'Diagnoses the true bottleneck (5/10 Trust) accurately. Closing systems behave multiplicatively—one weak Ten drags the whole product down. Lifting Trust from 5 to 9 unlocks the entire deal immediately.',
          winnerRationaleAr: 'يعالج العقدة الحقيقية بدقة (نقص الثقة 5/10). معادلة الإغلاق ضربٌ لا جمع؛ فضعف عنصر واحد يضرب الناتج كله. رفع الثقة من 5 إلى 9 يحرر الصفقة فوراً.',
          amateurFlawEn: 'Works because fixing the lowest bottleneck score produces the biggest leap in close probability.',
          amateurFlawAr: 'ينجح لأن معالجة أضعف متغير في المعادلة يعطي أكبر قفزة فورية في فرص الإغلاق.',
          principleEn: 'Closing probability is multiplicative: diagnose and lift the lowest Ten first.',
          principleAr: 'احتمالية الإغلاق معادلة ضرب مترابطة: شخّص وارفع أضعف العشرات أولاً.'
        },
        {
          id: 'opt-3',
          textEn: 'Push harder for the signature using aggressive end-of-month scarcity.',
          textAr: 'اضغط بقوة أكبر لأخذ التوقيع مستخدماً ندرة نهاية الشهر الحادة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Applying heavy closing pressure when Trust is only 5/10 breaks the prospect\'s comfort completely and triggers flight.',
          amateurFlawAr: 'ممارسة ضغط إغلاق عنيف بينما الثقة 5/10 فقط يدمر الأمان النفسي ويدفع العميل للهرب.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Ask him why his company hasn\'t fixed this pain sooner.',
          textAr: 'اسأله بحدة لماذا لم تعالج شركته هذا الألم مبكراً.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Shaming past inaction makes him defensive without building credibility.',
          amateurFlawAr: 'تأنيب العميل على تأخره السابق يخلق نفوراً ولا يبني مصداقيتك.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-sim-2',
      moduleId: 'simulator',
      titleEn: 'Deal Forecast — False Green Forecast Trap (Missing Decision Authority)',
      titleAr: 'محاكي الصفقات — فخ "الصفقة المضمونة" مع شخص لا يملك سلطة التوقيع',
      dealContextEn: 'Pipeline Accuracy · $90,000 Deal Forecasted at "90% Close" · Junior Manager Champion',
      dealContextAr: 'دقة التوقعات · صفقة 90,000 دولار مسجلة بنسبة "90% مضمونة" · التواصل مع مدير متوسط فقط',
      scenarioEn:
        'A rep logs a $90,000 deal at "90% Commit" for Friday because the Marketing Manager loves the product (10/10) and promised "I will take it to the Owner tomorrow and get it signed."',
      scenarioAr:
        'سجل مندوب صفقة بـ 90 ألف دولار كـ "شبه مغلقة 90%" ليوم الجمعة لأن مدير التسويق عاشق للمنتج (10/10) ووعده: "سآخذه للمالك غداً وأحضر لك التوقيع."',
      questionEn: 'Why is the real probability closer to 15% than 90%, and what must happen before Friday?',
      questionAr: 'لماذا تقترب الاحتمالية الحقيقية من 15% لا 90%، وما الخطوة الإلزامية قبل يوم الجمعة؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Trust the Marketing Manager completely and spend your expected commission already.',
          textAr: 'ثق في مدير التسويق كلياً واعتمد العمولة في حساباتك المالية لهذا الأسبوع.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'When a champion pitches the owner on your behalf, they transfer only 20% of your conviction and zero objection-handling skill—the owner kills it in 60 seconds.',
          amateurFlawAr: 'حين يشرح الحليف عرضك للمالك بالنيابة عنك، لا ينقل سوى 20% من اليقين وبصفر قدرة على الرد على الاعتراضات—فيرفض المالك في 60 ثانية.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Co-Build the Owner Brief & Joint Call: Refuse to delegate the pitch blind. Coach the manager: "Owners ask sharp financial questions in the first 2 minutes that aren\'t in slides. Let us jump on a 10-minute joint executive briefing with him together tomorrow so you look like a hero and he gets direct answers."',
          textAr: 'شارك في بناء العرض واجتماع المالك المشترك: لا تفوّض عرضك أعمى. وجّه المدير بذكاء: "الملاك يطرحون أسئلة مالية دقيقة في أول دقيقتين غير موجودة في الملف. دعني أنضم معك 10 دقائق فقط في مكالمة مختصرة معه غداً لأدعمك أمامه وتظهر كبطل جلب حلاً مضموناً، وأجيب مباشرة عن استفساراته."',
          isCorrect: true,
          winnerRationaleEn: 'Protects the champion\'s ego ("so you look like a hero") while guaranteeing your live voice and Straight Line looping are in the room with the true Economic Buyer.',
          winnerRationaleAr: 'يحفظ هيبة الحليف الداخلي ("لتظهر كبطل أمامه") ويضمن حضور صوتك وأسلوبك الإقناعي مباشرة في الغرفة أمام صاحب التوقيع الفعلي.',
          amateurFlawEn: 'Works because nobody closes your deal as effectively as you—never outsource the final pitch.',
          amateurFlawAr: 'ينجح لأن لا أحد يستطيع إغلاق صفقتك بكفاءتك؛ لا تترك العرض الحاسم أبداً لوسيط غير متدرب.',
          principleEn: 'Never let an untrained champion deliver your pitch alone to the Economic Buyer.',
          principleAr: 'لا تسمح أبداً لوسيط غير محترف أن يشرح صفقتك بمفرده لصاحب القرار المالي.'
        },
        {
          id: 'opt-3',
          textEn: 'Email the Owner directly without telling the Marketing Manager.',
          textAr: 'راسل المالك مباشرة من وراء ظهر مدير التسويق لتتخطاه.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Backstabbing your internal advocate causes him to sabotage you immediately.',
          amateurFlawAr: 'الالتفاف حول حليفك يحرجه ويدفعه لتخريب الصفقة انتقاماً لكرامته.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Send a 40-page technical manual for the Marketing Manager to read aloud to the Owner.',
          textAr: 'أرسل دليلاً فنياً من 40 صفحة ليقرأه مدير التسويق بصوت عالٍ على المالك.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'No owner reads a 40-page manual from a cold vendor.',
          amateurFlawAr: 'لا يوجد مالك شركة يقرأ 40 صفحة لمورد لم يقابله شخصياً.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  'live-voice-studio': [
    {
      id: 'sc-voice-1',
      moduleId: 'live-voice-studio',
      titleEn: 'Voice Studio Diagnosis — Eliminating Subconscious "Uptalk" on Price',
      titleAr: 'استوديو الصوت — اكتشاف وعلاج "النبرة الصاعدة المترددة" عند نطق السعر',
      dealContextEn: 'Live Call Playback Analysis · $35,000 Retainer · Ending Statements Sounding Like Questions',
      dealContextAr: 'تحليل تسجيل مكالمة · 35,000 دولار · نبرة النهاية الصاعدة التي تحوّل الحقائق إلى أسئلة خائفة',
      scenarioEn:
        'During Voice Studio transcription and playback, you hear yourself say: "And the annual investment is thirty-five thousand dollars?"—your pitch rises upward at the end like an uncertain question.',
      scenarioAr:
        'أثناء مراجعة تسجيلك في استوديو الصوت، سمعت نفسك تقول: "والاستثمار السنوي هو خمسة وثلاثون ألف دولار؟"—حيث ارتفعت طبقة صوتك للأعلى في آخر الجملة وكأنك تسأل سؤالاً خائفاً.',
      questionEn: 'What psychological damage does Uptalk inflict on a high-ticket deal, and how do you fix it?',
      questionAr: 'ما الأثر النفسي المدمر الذي تتركه "النبرة الصاعدة" في الصفقة الكبرى، وكيف تصلحها فوراً؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Speak louder and faster so the rising pitch sounds energetic and cheerful.',
          textAr: 'تحدث بصوت أعلى وأسرع لتبدو النبرة الصاعدة مليئة بالحيوية والبهجة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Loud, fast uptalk amplifies insecurity and sounds like you are begging for approval.',
          amateurFlawAr: 'السرعة والصوت العالي مع النبرة الصاعدة يضاعفان الإحساس بالتوتر واستجداء الموافقة.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Switch to Declarative Downward Inflection + Strategic Silence: drop vocal pitch firmly on "dollars." as a period, close your mouth, and hold calm silence for 3 full seconds while letting the prospect process.',
          textAr: 'تحوّل إلى "النبرة التقريرية الهابطة + الصمت الاستراتيجي": أنزل طبقة صوتك بثبات عند كلمة "دولار." كأنها نقطة حاسمة في نهاية السطر، ثم أغلق فمك والتزم الصمت الهادئ لـ 3 ثوانٍ كاملة ليحسم العميل تفكيره.',
          isCorrect: true,
          winnerRationaleEn: 'Downward pitch cadence signals unshakeable institutional truth; holding silence proves you do not feel guilty about your price, shifting decision pressure onto the buyer.',
          winnerRationaleAr: 'هبوط النبرة في النهاية يرسل رسالة لاواعية بأن هذا الرقم حقيقة ثابتة غير قابلة للمساومة، والصمت بعده يثبت أنك غير متوتر وينقل عبء الرد للعميل.',
          amateurFlawEn: 'Works because silence after a downward-inflected price radiates absolute sovereign certainty.',
          amateurFlawAr: 'ينجح لأن الصمت الواثق بعد نطق السعر بنبرة هابطة يشع يقيناً سيادياً لا يُقاوم.',
          principleEn: 'Statements end downward (Authority); only genuine questions end upward; whoever speaks first after price loses leverage.',
          principleAr: 'الجمل التقريرية تهبط نهايتها (سلطة)؛ والأسئلة فقط تصعد؛ وأول من يكسر الصمت بعد السعر يخسر القيادة.'
        },
        {
          id: 'opt-3',
          textEn: 'Fill the pause after quoting price with nervous justifications: "...which includes lots of bonuses and payment plans!"',
          textAr: 'املأ الصمت بعد ذكر السعر بتبريرات سريعة: "...وهذا يشمل مكافآت كثيرة وخطط تقسيط إذا أردت!"',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Babbling immediately after price screams discomfort and invites the buyer to demand a discount.',
          amateurFlawAr: 'الثرثرة والتبرير فور نطق السعر يفضح خوفك ويدعو العميل مباشرة لطلب خصم.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Add "Does that work for you?" in a shy voice immediately after the number.',
          textAr: 'أضف عبارة "هل يناسبك هذا؟" بصوت خافت فور ذكر الرقم مباشرة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Asking timidly for permission right after price collapses your frame.',
          amateurFlawAr: 'طلب الموافقة بخجل فور السعر يكسر هيبتك تماماً.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-voice-2',
      moduleId: 'live-voice-studio',
      titleEn: 'Voice Studio — Taming Machine-Gun Cadence in High-Tension Moments',
      titleAr: 'استوديو الصوت — ضبط الإيقاع السريع المتوتر وإضافة الوقفات الدرامية',
      dealContextEn: 'Live Audio Coaching · Corporate Workshop Pitch · 210 Words/Minute Nervous Speed',
      dealContextAr: 'تدريب الأداء الصوتي · عرض تدريب شركات · سرعة كلام متوترة 210 كلمة/دقيقة',
      scenarioEn:
        'Transcribing your opening pitch shows you spoke at 210 words per minute with zero pauses—running over key ROI proof points before the buyer\'s brain could absorb them.',
      scenarioAr:
        'أظهر تفريغ النص الصوتي في الاستوديو أنك تحدثت بسرعة 210 كلمات في الدقيقة بلا أي وقفة—فمررت على أهم أرقام العائد المالي بسرعة لم يلحق دماغ العميل باستيعابها.',
      questionEn: 'What deliberate cadence calibration transforms rapid clutter into hypnotic authority?',
      questionAr: 'ما هو الضبط الإيقاعي الذي يحوّل الكلام السريع المشتت إلى حضور مهيب مؤثر؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Keep the 210 wpm speed so you fit more features into a short meeting.',
          textAr: 'حافظ على سرعة 210 كلمة/دقيقة لتتمكن من حشر أكبر عدد من المميزات في المكالمة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Cramming features fast causes cognitive overload; what isn\'t absorbed cannot persuade.',
          amateurFlawAr: 'حشر المعلومات بسرعة يسبب إرهاقاً ذهنياً للعميل؛ والمعلومة التي لا تُهضم لا تُقنع.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Master Pacing & The 1.5-Second Impact Pause: slow baseline cadence to ~140 wpm, place a crisp 1.5-second pause right BEFORE and right AFTER your single strongest ROI number, and speak key commitments slightly slower and lower.',
          textAr: 'أَتقن الإيقاع ووقفة التأثير (1.5 ثانية): خفف سرعتك الأساسية إلى نحو 140 كلمة/دقيقة، وضع وقفة صامتة حادة 1.5 ثانية قبل وبعد أهم رقم للعائد المالي، وأنطق الالتزامات الجوهرية ببطء وعمق أهدأ.',
          isCorrect: true,
          winnerRationaleEn: 'Pre-number pauses signal "pay attention, truth coming"; post-number pauses allow neurological imprinting—the hallmark rhythm of elite keynote speakers and surgeons.',
          winnerRationaleAr: 'الوقفة قبل الرقم تنبّه الدماغ لخبر جوهري، والوقفة بعده تسمح بترسيخه عصبياً—وهو الإيقاع الفاخر لقادة الأعمال والجراحين.',
          amateurFlawEn: 'Works because contrast in speed creates emphasis far better than constant velocity.',
          amateurFlawAr: 'ينجح لأن التباين في السرعة والوقفات يصنع الهيبة والتركيز.',
          principleEn: 'Speed shows enthusiasm when opening; measured pauses command authority when proving ROI.',
          principleAr: 'الحيوية تنقل الشغف في البداية، والوقفات المحسوبة تصنع الهيبة عند إثبات العائد.'
        },
        {
          id: 'opt-3',
          textEn: 'Speak artificially slow like a robot on every single word of the entire 30-minute call.',
          textAr: 'تحدث ببطء مصطنع متساوٍ كالآلة في كل كلمة طوال المكالمة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Monotone slowness lulls buyers to sleep and destroys sharpness.',
          amateurFlawAr: 'البطء الرتيب بلا تلوين نغمي يصيب المستمع بالنعاس ويفقدك اللماحية.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Use filler sounds ("um", "ah", "like") while catching your breath between points.',
          textAr: 'استخدم حروف التردد ("آآه"، "يعني") لملء الفراغ أثناء التقاط أنفاسك.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Vocal fillers erode perceived intelligence and competence.',
          amateurFlawAr: 'كلمات الحشو والتردد تهز صورة الذكاء والكفاءة.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  'closer-game': [
    {
      id: 'sc-game-1',
      moduleId: 'closer-game',
      titleEn: 'Closer Blitz — 10-Second Counter to "Just Send Me an Email"',
      titleAr: 'حلبة الإغلاق — الرد السريع في 10 ثوانٍ على "ابعتلي إيميل بس"',
      dealContextEn: 'High-Speed Cold Dial · 10-Second Reflex Test · Gatekept Founder',
      dealContextAr: 'مكالمة سريعة مباشرة · اختبار سرعة البديهة في 10 ثوانٍ · مؤسس شركة مشغول',
      scenarioEn:
        'You hit a founder on the phone. Before you even finish sentence two, he throws the ultimate reflex brush-off: "Listen, I am running into a meeting—just shoot me an email!"',
      scenarioAr:
        'وصلت إلى مؤسس شركة على الهاتف، وقبل أن تكمل جملتك الثانية ألقى الاعتراض الانعكاسي الشهير: "اسمع، أنا داخل اجتماع الآن—ابعتلي إيميل بس!"',
      questionEn: 'Which 10-second Closer Blitz counter keeps the door open without being pushy?',
      questionAr: 'ما هو الرد السريع في 10 ثوانٍ الذي يبقي الباب مفتوحاً بذكاء دون إلحاح مزعج؟',
      options: [
        {
          id: 'opt-1',
          textEn: '"Sure! What is your best email address? I will send our brochure right now!"',
          textAr: '"بالتأكيد! ما هو بريدك الإلكتروني؟ سأرسل لك الكتيب التعريفي حالاً!"',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Your email lands in trash unread along with 40 other generic sales brochures.',
          amateurFlawAr: 'إيميلك سيذهب لسلة المهملات دون قراءة مع 40 كتيباً بيعياً آخر.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: '"I\'d be glad to—honestly I know you get 100 emails a day and mine will get buried unless it\'s tailored to you. Takes 12 seconds: are you currently focused more on cutting fulfillment costs or scaling outbound revenue this quarter? That way I only send what matters."',
          textAr: '"بكل سرور—وبصراحة أعلم أنك تتلقى 100 إيميل يومياً وسيدفن إيميلي وسطها ما لم يكن مفصلاً لاحتياجك. سؤال في 12 ثانية فقط: هل تركيزكم هذا الربع على تقليص تكلفة التشغيل أم على مضاعفة المبيعات؟ حتى أرسل لك المهم فقط."',
          isCorrect: true,
          winnerRationaleEn: 'Pattern-interrupts his reflex with disarming honesty ("mine will get buried"), buys 12 seconds via binary choice, and shifts him from brushing you off into answering a diagnostic question.',
          winnerRationaleAr: 'يكسر رده التلقائي بصراحة جذابة ("سيدفن وسط الزحام")، وينتزع 12 ثانية عبر سؤال خيارين محدد، فيتحول من التهرب إلى الإجابة والمشاركة.',
          amateurFlawEn: 'Works because binary rapid questions engage the analytical brain instantly.',
          amateurFlawAr: 'ينجح لأن سؤال الخيارين السريع يجبر العقل التحليلي على التفاعل الفوري.',
          principleEn: 'Interrupt the reflex brush-off with honesty + a 10-second binary qualifier.',
          principleAr: 'اكسر التهرب التلقائي بالصراحة الذكية + سؤال تأهيلي من خيارين في 10 ثوانٍ.'
        },
        {
          id: 'opt-3',
          textEn: '"Why are you asking for an email? Nobody actually reads emails anymore!"',
          textAr: '"لماذا تطلب إيميلاً؟ لا أحد يقرأ الإيميلات هذه الأيام أصلاً!"',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Sarcasm insults his excuse and gets an instant hang-up.',
          amateurFlawAr: 'السخرية تهين ذكاءه وتؤدي لإغلاق الخط في وجهك فوراً.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Keep shouting your pitch faster while he walks away from the phone.',
          textAr: 'استمر في الصراخ بعرضك بسرعة مضاعفة بينما هو يغلق الهاتف.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Talking over a busy prospect signals zero emotional intelligence.',
          amateurFlawAr: 'مواصلة الكلام فوق رغبة العميل تعدم الذكاء الاجتماعي.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-game-2',
      moduleId: 'closer-game',
      titleEn: 'Closer Blitz — The Budget Freeze Reflex Pivot',
      titleAr: 'حلبة الإغلاق — المناورة الخاطفة عند "لا توجد ميزانية حتى الربع القادم"',
      dealContextEn: 'Rapid Objection Arena · $45,000 Annual SaaS · VP Operations',
      dealContextAr: 'حلبة الاعتراضات السريعة · 45,000 دولار سنوياً · نائب رئيس العمليات',
      scenarioEn:
        'Mid-call the prospect drops: "Everything looks sharp, honestly, but finance froze all non-essential budgets until Q3."',
      scenarioAr:
        'في منتصف المكالمة فاجأك العميل: "بصراحة كل شيء ممتاز، لكن المالية جمدت كل الميزانيات غير الأساسية حتى الربع الثالث."',
      questionEn: 'What blitz reframe separates "non-essential expense" from your ROI engine?',
      questionAr: 'ما هي المناورة السريعة التي تفصل مشروعك عن كونه "مصروفاً غير أساسي" إلى "ماكينة أرباح ممولة ذاتياً"؟',
      options: [
        {
          id: 'opt-1',
          textEn: '"Got it, I will put a calendar reminder to call you in Q3!"',
          textAr: '"فهمت، سأضع تذكيراً لأتصل بك في الربع الثالث!"',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Accepting the "non-essential" label puts you in the graveyard until competitors steal the Q3 budget.',
          amateurFlawAr: 'قبول تصنيف "غير أساسي" يركنك على الرف حتى يقتنص المنافسون ميزانية الربع الثالث.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: '"Totally fair—CFOs SHOULD freeze expenses. Quick question: if this adds $18k/month in net cost savings starting Month 1 against a $3.7k monthly fee, is this an expense on his P&L—or a cash-positive self-funding asset that makes his Q2 budget look better?"',
          textAr: '"عادل تماماً—والمدير المالي محق في تجميد المصروفات. سؤال سريع: إذا كان هذا النظام يوفر 18 ألف دولار شهرياً من الشهر الأول مقابل قسط 3.7 ألف، فهل يُعد هذا مصروفاً في ميزانيته—أم أصلاً يموّل نفسه ويزيد السيولة في الربع الثاني نفسه؟"',
          isCorrect: true,
          winnerRationaleEn: 'Agrees with the CFO\'s freeze on expenses, then mathematically reclassifies your solution into the "Profit Recovery / Self-Funding" bucket that CFOs actually approve during freezes.',
          winnerRationaleAr: 'يؤيد قرار تجميد المصروفات أولاً، ثم يعيد تصنيف حلك رياضياً كـ "أصل مولد للسيولة يموّل نفسه"، وهو النوع الوحيد الذي يمر في أوقات التقشف.',
          amateurFlawEn: 'Works because CFOs never freeze cash-generating machines; they only freeze cost centers.',
          amateurFlawAr: 'ينجح لأن المديرين الماليين لا يجمدون ماكينات الكاش أبداً، بل يجمدون البنود الاستهلاكية فقط.',
          principleEn: 'Never stay in the "Expense" bucket during a freeze; reclassify into "Self-Funding Cash Recovery."',
          principleAr: 'لا تبقَ في خانة "المصروفات" وقت التقشف؛ انقل عرضك فوراً لخانة "استرداد السيولة الممول ذاتياً".'
        },
        {
          id: 'opt-3',
          textEn: 'Tell him he should break finance rules and hide the purchase under a different expense code.',
          textAr: 'اقترح عليه التحايل على الإدارة المالية وإخفاء الفاتورة تحت بند مصروفات آخر.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Suggesting corporate expense fraud ruins compliance and gets both of you fired.',
          amateurFlawAr: 'اقتراح التلاعب على الرقابة المالية يدمر الأخلاقيات ويعرضه للمساءلة.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Offer 3 free months with zero commitment just to "stay inside the account."',
          textAr: 'اعرض 3 أشهر مجانية بالكامل دون أي التزام فقط "لتدخل الشركة".',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Free work attracts zero internal urgency and devalues your engineering.',
          amateurFlawAr: 'العمل المجاني التام يُفقد العميل الجدية ويحط من قيمة خدماتك.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ]
};
