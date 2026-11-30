import type { ModuleScenarioQuestion } from './moduleScenariosData';

export const CORE_MODULE_SCENARIOS: Record<string, ModuleScenarioQuestion[]> = {
  curriculum: [
    {
      id: 'sc-curr-1',
      moduleId: 'curriculum',
      titleEn: 'Enterprise Tech Pitch — Minute 3 Price Trap',
      titleAr: 'صفقة برمجيات كبرى — فخ السعر في الدقيقة الثالثة',
      dealContextEn: 'B2B SaaS Enterprise Contract · $140,000 Annual Retainer · Chief Technology Officer',
      dealContextAr: 'عقد برمجيات للشركات · 140,000 دولار سنوياً · المدير التقني التنفيذي',
      scenarioEn:
        'Just 3 minutes into your discovery call, before uncovering their operational bottlenecks, the CTO interrupts: "Look, we do not have all day. Cut to the chase: how much does this cost per seat?"',
      scenarioAr:
        'بعد 3 دقائق فقط من بدء المكالمة وقبل أن تكشف عن الاختناقات التشغيلية لديهم، قاطعك المدير التقني فجأة: "اسمع، ليس لدينا وقت للمقدمات. ادخل في الموضوع مباشرة: كم سيكلفنا هذا النظام لكل مستخدم؟"',
      questionEn: 'How do you enforce Straight Line control without appearing evasive or subordinate?',
      questionAr: 'كيف تفرض سيطرة الخط المستقيم دون أن تبدو متهرباً أو ضعيفاً كتابع؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Quote the base price immediately ($140k) to demonstrate full transparency.',
          textAr: 'اذكر السعر الأساسي فوراً (140 ألف دولار) لإظهار الشفافية التامة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Quoting price before certainty hits 10/10 anchors the $140k figure as an isolated expense against zero perceived ROI, pushing the CTO straight into price comparison.',
          amateurFlawAr: 'ذكر السعر قبل وصول اليقين إلى 10/10 يجعل الرقم يبدو كتكلفة باهظة بلا عائد واضح، ويدفع المدير لمقارنتك فوراً بالبدائل الأرخص.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Say calmly: "I appreciate your directness. Exact pricing depends on whether you need phased rollout or full API sync. Let me ask 2 quick diagnostic questions so I give you an accurate number, fair enough?"',
          textAr: 'قل بهدوء وثقة: "أقدّر صراحتك جداً. التسعير الدقيق يعتمد على ما إذا كنتم تحتاجون تطبيقاً مرحلياً أم ربطاً كاملاً بالأنظمة. اسمح لي بسؤالين سريعين للتشخيص حتى أعطيك رقماً دقيقاً يناسب حجمكم، أليس هذا عدلاً؟"',
          isCorrect: true,
          winnerRationaleEn: 'Acknowledges urgency with executive poise, ties price legitimately to technical scope (zero evasiveness), and uses "fair enough?" to regain control of the Straight Line.',
          winnerRationaleAr: 'يعترف برغبة العميل باحترام ونبرة تنفيذية متزنة، ويربط السعر منطقياً بنطاق العمل الفعلي (فلا تبدو متهرباً)، ويعيد زمام القيادة بسؤال "أليس هذا عدلاً؟".',
          amateurFlawEn: 'Works because it refuses premature pricing while proving clinical diagnostic competence.',
          amateurFlawAr: 'ينجح لأنه يرفض حرق السعر مبكراً ويثبت في الوقت ذاته أنك خبير يشخص الحالة بدقة كالطبيب.',
          principleEn: 'Never quote price until emotional and logical certainty reach 10/10.',
          principleAr: 'لا تذكر السعر أبداً قبل أن يصل يقين العميل العاطفي والمنطقي إلى 10 من 10.'
        },
        {
          id: 'opt-3',
          textEn: 'Refuse firmly: "Company policy forbids sharing numbers before completing our full slide deck."',
          textAr: 'ارفض بصرامة: "سياسة شركتنا تمنع مشاركة أي أرقام قبل إنهاء عرض الشرائح كاملاً."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Hiding behind rigid policy triggers executive ego friction and proves you are a low-level script-reader rather than a peer decision-maker.',
          amateurFlawAr: 'الاحتماء باللوائح الروتينية يستفز كبرياء المدير التنفيذي ويثبت أنك مجرد موظف بلا صلاحية يقرأ نصاً محفوظاً.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Apologize and immediately skip 15 slides ahead to show the pricing table.',
          textAr: 'اعتذر وتجاوز 15 شريحة للأمام فوراً لعرض جدول الأسعار إرضاءً له.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Submissive compliance surrenders the steering wheel of the call; once the buyer dictates the sequence, close probability collapses under 10%.',
          amateurFlawAr: 'الانصياع الفوري يسلبك قيادة المكالمة كلياً؛ وعندما يقود المشتري خطوات البيع تنهار فرصة الإغلاق لأقل من 10%.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-curr-2',
      moduleId: 'curriculum',
      titleEn: 'The Three Tens Diagnostic — "Send Me a Proposal to Review"',
      titleAr: 'تشخيص العشرات الثلاث — فخ "ابعتلي العرض أدرسه"',
      dealContextEn: 'B2B Logistics Automation · $95,000 Implementation · Operations VP',
      dealContextAr: 'أتمتة سلاسل الإمداد · 95,000 دولار · نائب رئيس العمليات',
      scenarioEn:
        'After a 30-minute demo, the Operations VP nods politely: "Looks very promising. Send over the full proposal and we will review it internally next week." You know 90% of emailed proposals die unread.',
      scenarioAr:
        'بعد عرض استمر 30 دقيقة، هز نائب رئيس العمليات رأسه بأدب وقال: "يبدو واعداً جداً. أرسل لي العرض الكامل وسندرسه داخلياً الأسبوع القادم." وأنت تعلم أن 90% من العروض المرسلة بالإيميل تموت بلا رد.',
      questionEn: 'Which Straight Line move diagnoses which of the Three Tens (Product, You, Company) is actually below 10?',
      questionAr: 'ما هي المناورة التي تكشف فوراً أيّاً من العشرات الثلاث (المنتج، أنت، الشركة) لم يصل إلى 10؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Say "Great, I will email it in 10 minutes!" and follow up three times next week.',
          textAr: 'قل "عظيم، سأرسله خلال 10 دقائق!" ثم تابعه ثلاث مرات الأسبوع القادم.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Accepting a polite brush-off turns you into an unpaid proposal writer and puts you in the "chase and beg" loop next week.',
          amateurFlawAr: 'قبول المجاملة المهذبة يحولك إلى كاتب عروض مجاني ويدخلك في دوامة المطاردة والتوسل الأسبوع القادم.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Drop your tone to calm curiosity: "I am glad to send it. Before I hit send, usually when an executive wants to review privately, either the solution itself did not click 100%, or you have a question about my team\'s track record. Honestly, which one is holding you back slightly?"',
          textAr: 'اخفض نبرتك بنبرة فضول هادئ: "يسعدني إرساله بالتأكيد. ولكن قبل الإرسال، من واقع الخبرة حين يطلب مدير بحجمك المراجعة لاحقاً، فإما أن الحل التقني لم يقنعك 100% بعد، أو أن لديك تحفظاً بسيطاً حول سجل شركتنا في التنفيذ. بصراحة تامة، أيّهما يجعلك تتروى؟"',
          isCorrect: true,
          winnerRationaleEn: 'Forces the hidden objection into daylight right while you still have live vocal influence, isolating whether the deficit is Ten #1 (Product) or Ten #2/#3 (Trust in You/Company).',
          winnerRationaleAr: 'يجبر الاعتراض الحقيقي المستتر على الظهور أمامك وأنت ما زلت تملك تأثيرك الحي في الجلسة، ويعزل بدقة هل الفجوة في قناعة المنتج أم في الثقة بك وبالشركة.',
          amateurFlawEn: 'Works because you cannot close an invisible objection over email.',
          amateurFlawAr: 'ينجح لأنه يستحيل إغلاق اعتراض خفي عبر البريد الإلكتروني بعد انتهاء المكالمة.',
          principleEn: 'Always isolate the missing Ten while live; never accept polite smoke screens.',
          principleAr: 'اعزل العشرة المفقودة دائماً في الجلسة الحية ولا تقبل أبداً بالمجاملات الضبابية.'
        },
        {
          id: 'opt-3',
          textEn: 'Push hard: "Why wait until next week? Give me a yes or no right now on this call."',
          textAr: 'اضغط بقوة: "لماذا ننتظر الأسبوع القادم؟ أعطني نعم أو لا الآن في هذه المكالمة."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Forcing a binary yes/no without resolving the underlying uncertainty creates defensive pushback and guarantees an immediate "No."',
          amateurFlawAr: 'إجبار العميل على "نعم أو لا" قبل معالجة السبب الخفي للتردد يثير عناده ويضمن حصولك على "لا" فورية.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Offer an extra 15% discount if he lets you send the contract instead of a proposal.',
          textAr: 'اعرض خصماً إضافياً 15% فوراً إذا وافق أن ترسل له العقد بدلاً من العرض.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Bribing a skeptical buyer with unsolicited discounts signals desperation and destroys trust even further.',
          amateurFlawAr: 'تقديم خصم غير مطلوب لعميل متردد يفضح توترك ويضعف ثقته في قيمة منتجك.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  transcript: [
    {
      id: 'sc-trans-1',
      moduleId: 'transcript',
      titleEn: 'London Keynote — First 4 Seconds Sovereign Opener',
      titleAr: 'محاضرة لندن — الـ 4 ثوانٍ الأولى في المكالمة الباردة',
      dealContextEn: 'Outbound Capital Call · Institutional Real Estate Investor · $500,000 Placement',
      dealContextAr: 'تواصل خارجي مباشر · مستثمر عقاري مؤسسي · استثمار 500,000 دولار',
      scenarioEn:
        'You reach a busy multi-millionaire investor who snaps: "Who is this, and why are you calling my private line?" You have 4 seconds before the click.',
      scenarioAr:
        'وصلت لمستثمر كبير فردّ بحدة: "من معي؟ ولماذا تتصل برقمي الخاص؟" أمامك 4 ثوانٍ فقط قبل أن يغلق الهاتف.',
      questionEn: 'Which opener delivers Sharp as a Tack + Enthusiastic + Expert instantly?',
      questionAr: 'أي افتتاحية تجسد ثلاثية: ذكي ولماح + شغوف بحكمة + خبير معتمد في أول 4 ثوانٍ؟',
      options: [
        {
          id: 'opt-1',
          textEn: '"I am really sorry to bother you, sir! Could I please borrow just two minutes of your precious time?"',
          textAr: '"أنا آسف جداً لإزعاجك يا فندم! هل تسمح لي بدقيقتين فقط من وقتك الثمين؟"',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Apologizing for calling signals inferior status; busy executives immediately terminate calls from people who sound guilty for existing.',
          amateurFlawAr: 'الاعتذار المبالغ فيه يوحي بدنوّ المكانتك المهنية؛ كبار المستثمرين يغلقون الخط فوراً في وجه من يتصرف وكأنه متطفل.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: '"Tariq with Apex Capital. Reason for the call: we just unlocked an off-market commercial portfolio yielding 18.4% net. Give me 90 seconds to see if it fits your thesis; if not, you will never hear from me again."',
          textAr: '"معك طارق من أبيكس كابيتال. سبب اتصالي: أغلقنا للتو محفظة عقارية خاصة بعائد صافٍ 18.4%. امنحني 90 ثانية لنرى إن كانت تناسب محفظتك؛ وإن لم تناسبك، فلن تسمع مني مجدداً."',
          isCorrect: true,
          winnerRationaleEn: 'Projects calm authority, states exact financial value immediately (18.4% net), respects executive time (90 seconds), and uses the takeaway close to remove pressure.',
          winnerRationaleAr: 'يبرز هيبة الخبير فوراً، ويطرح قيمة مالية محددة من الثانية الأولى، ويحترم وقت المدير (90 ثانية)، ويستخدم الحرمان الراقي لإزالة التوتر.',
          amateurFlawEn: 'Works by flipping the frame from begging for attention to offering qualified opportunity.',
          amateurFlawAr: 'ينجح لأنه يقلب الإطار من استجداء الانتباه إلى عرض فرصة حصرية لمن يستحقها.',
          principleEn: 'First 4 Seconds: Be Sharp as a Tack, Enthusiastic as Hell, and an Expert.',
          principleAr: 'الـ 4 ثوانٍ الأولى: كن ذكياً لماحاً، شغوفاً بحكمة، وخبيراً يقدّر وقت النخبة.'
        },
        {
          id: 'opt-3',
          textEn: '"Hey! How are you doing today? How is the weather over in London? I love your business!"',
          textAr: '"أهلاً بك! كيف حالك اليوم؟ كيف حال الطقس في لندن؟ أنا معجب جداً بشركتك!"',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Fake chumminess triggers instant "telemarketer radar" and exposes that you have zero valuable substance.',
          amateurFlawAr: 'المجاملات الزائفة تفضحك فوراً كبائع اتصالات عشوائي وتثير نفور رجل الأعمال العملي.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: '"Read a 45-second corporate biography about your firm\'s 15 awards and 20 years of history."',
          textAr: 'اقرأ مقدمة من 45 ثانية تسرد جوائز شركتك الـ 15 وتاريخها الممتد 20 عاماً.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Nobody cares about your company history during a cold interrupt; they only care "What is in it for me right now?"',
          amateurFlawAr: 'لا أحد يهتم بتاريخ شركتك في أول مكالمة باردة؛ عقل العميل يسأل فقط: ما المكسب المباشر لي الآن؟',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-trans-2',
      moduleId: 'transcript',
      titleEn: 'London Keynote — Intelligence Gathering Without Interrogation',
      titleAr: 'محاضرة لندن — جمع المعلومات بذكاء دون أسلوب التحقيق البوليسي',
      dealContextEn: 'B2B Healthcare Software · $120,000 Clinic Network Deal · Medical Director',
      dealContextAr: 'نظام إدارة شبكات طبية · 120,000 دولار · المدير الطبي للمجموعة',
      scenarioEn:
        'During intelligence gathering, you ask rapid-fire checklist questions ("What is your budget? How many staff? When do you decide?"). The Medical Director gets irritated: "Why are you interrogating me? Just tell me what your software does."',
      scenarioAr:
        'أثناء مرحلة التشخيص، سألت أسئلة متلاحقة كقائمة فحص ("ما ميزانيتك؟ كم موظفاً لديك؟ متى تقرر؟"). فانزعج المدير الطبي: "لماذا تحقق معي كضابط شرطة؟ أخبرني فقط ماذا يفعل برنامجك."',
      questionEn: 'What fundamental London Keynote rule did you violate, and how do you fix it mid-call?',
      questionAr: 'ما القاعدة الجوهرية من محاضرة لندن التي خالفتها، وكيف تصلح المسار فوراً؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Stop asking questions altogether and immediately deliver a 20-minute generic product tour.',
          textAr: 'توقف عن الأسئلة تماماً وابدأ فوراً عرضاً شاملاً للمنتج لمدة 20 دقيقة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Pitching blindly without knowing their pain points forces you to guess what features matter, killing conversion.',
          amateurFlawAr: 'العرض العشوائي دون معرفة ألم العميل يجعلك تخمّن المزايا المهمة وتفقد التركيز الإقناعي.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Shift to Doctor-Frame permission with soft tonal pacing: "Doctor, fair point—I never prescribe before diagnosing. Tell me in your own words: what is the #1 daily bottleneck costing your clinics the most frustration right now?"',
          textAr: 'تحول لإطار الطبيب المعالج بنبرة هادئة: "معك حق تماماً يا دكتور—لا أصف دواءً قبل الفحص الدقيق. أخبرني بكلماتك أنت: ما هو أكبر اختناق يومي يسبب لك وللعيادات أكبر قدر من التوتر حالياً؟"',
          isCorrect: true,
          winnerRationaleEn: 'Validates their annoyance immediately, anchors the "Doctor Diagnosing" authority frame, and switches from closed checklist interrogation to a single pain-unlocking open question.',
          winnerRationaleAr: 'يمتص غضبه فوراً، ويرسخ إطار الطبيب الحكيم لا المحقق، وينتقل من الأسئلة الجافة المتلاحقة إلى سؤال مفتوح يفتح باب الألم الحقيقي.',
          amateurFlawEn: 'Works because intelligence gathering must feel like expert diagnosis, never a scripted census.',
          amateurFlawAr: 'ينجح لأن جمع المعلومات يجب أن يبدو كتشخيص طبي متخصص لا كاستبيان حكومي ممل.',
          principleEn: 'Start broad and conversational, earn the right to narrow down, and anchor every question in helping them.',
          principleAr: 'ابدأ بسؤال واسع ودي، واكسب حق التعمق، واجعل هدف كل سؤال مصلحة العميل المباشرة.'
        },
        {
          id: 'opt-3',
          textEn: 'Argue back: "I cannot quote you a price unless you answer every single onboarding question."',
          textAr: 'جادله: "لا أستطيع إعطائك أي معلومة أو سعر ما لم تجب على كل أسئلتي أولاً."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Turning discovery into a hostage negotiation creates permanent hostility.',
          amateurFlawAr: 'تحويل التشخيص إلى مساومة عدائية يدمر الود وينهى الاجتماع فوراً.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Skip straight to asking for their credit card or deposit to test seriousness.',
          textAr: 'اقفز مباشرة لطلب العربون أو بطاقة الدفع لاختبار مدى جديته.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Trying to close at 2/10 certainty after irritating the buyer guarantees instant rejection.',
          amateurFlawAr: 'محاولة الإغلاق والعميل منزعج ويقينه 2 من 10 تضمن الطرد الفوري.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  'live-pitch': [
    {
      id: 'sc-pitch-1',
      moduleId: 'live-pitch',
      titleEn: 'LMK Live Pitch — "We Already Have a Vendor"',
      titleAr: 'صفقة LMK الحية — اعتراض "لدينا مورد منذ 5 سنوات ومرتاحون معه"',
      dealContextEn: 'Enterprise Growth Agency · $85,000 Annual Contract · Managing Director',
      dealContextAr: 'وكالة نمو وتسويق كبرى · عقد 85,000 دولار سنوياً · العضو المنتدب',
      scenarioEn:
        'Mid-pitch, the Managing Director smiles: "Your numbers look sharp, but we have used our current agency for 5 years and we are fiercely loyal to them."',
      scenarioAr:
        'في منتصف العرض ابتسم العضو المنتدب: "أرقامكم مبهرة، لكننا نتعامل مع وكالتنا الحالية منذ 5 سنوات ونحن مخلصون لهم جداً."',
      questionEn: 'How did the LMK Live Pitch bypass vendor loyalty without attacking the existing partner?',
      questionAr: 'كيف كسر بلفورت في صفقة LMK ولاء المورد القديم دون مهاجمة الشريك الحالي؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Show screenshots of every mistake and poor ad result from their current agency.',
          textAr: 'اعرض لقطات شاشة لكل الأخطاء والحملات الضعيفة لوكالتهم الحالية لإحراجهم.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Attacking the agency attacks the executive\'s judgment for keeping them 5 years, triggering fierce ego defense.',
          amateurFlawAr: 'مهاجمة وكالتهم تهاجم ذكاء المدير نفسه لاختياره لهم 5 سنوات، فيستميت في الدفاع عنهم.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Deploy the Bifurcated Loyalty Wedge: "I respect that loyalty deeply—an agency that earns 5 years did something right. We are not asking you to fire them. Keep them on your core campaigns, and put us head-to-head on ONE underserved high-ROI channel for 60 days so your team has an objective benchmark. Fair enough?"',
          textAr: 'نفذ مناورة الولاء المزدوج: "أحترم هذا الوفاء بشدة؛ وكالة استمرت معكم 5 سنوات بالتأكيد قدمت خيراً. نحن لا نطلب أبداً الاستغناء عنهم. أبقهم على حملاتك الأساسية، واختبرنا في مسار نوعي واحد غير مستغل لمدة 60 يوماً ليكون لديك معيار قياس موضوعي. أليس هذا عدلاً؟"',
          isCorrect: true,
          winnerRationaleEn: 'Honors their pride in being loyal, removes the fear of a messy breakup, and creates a low-friction "wedge pilot" where superior performance speaks for itself.',
          winnerRationaleAr: 'يكرم صفة الوفاء لدى العميل، ويزيل رهبة فسخ العقد القديم، ويفتح مساراً تجريبياً منخفض الاحتكاك يثبت فيه تفوقك بالأرقام.',
          amateurFlawEn: 'Works because nobody fires a 5-year vendor on a first call, but smart executives always test a challenger.',
          amateurFlawAr: 'ينجح لأن أحداً لا يطرد شريك 5 سنوات من مكالمة واحدة، لكن القادة الأذكياء يرحبون بمنافس يقيس الأداء.',
          principleEn: 'Use a non-threatening Wedge Pilot to earn entry, then expand via undeniable metrics.',
          principleAr: 'ادخل دائماً عبر مشروع تجريبي غير مهدد (Wedge)، ثم توسع بقوة النتائج والأرقام.'
        },
        {
          id: 'opt-3',
          textEn: 'Undercut their existing agency fee by 40% to steal the account.',
          textAr: 'اكسر سعر الوكالة الحالية بنسبة 40% لتخطف الحساب بأرخص سعر.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Discounting brands you as inferior quality and traps you in unprofitable fulfillment.',
          amateurFlawAr: 'حرق السعر يصنفك كبديل متواضع الجودة ويسحبك لدوامة عقود خاسرة.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Thank them and say "Keep my card in case they ever drop the ball."',
          textAr: 'اشكرهم وقل: "احتفظ ببطاقتي إذا حدث منهم أي تقصير مستقبلاً."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Immediate surrender confirms you never truly believed your solution could beat the status quo.',
          amateurFlawAr: 'الانسحاب السريع يؤكد أنك لم تكن مقتنعاً بقدرتك على تقديم فارق حقيقي.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-pitch-2',
      moduleId: 'live-pitch',
      titleEn: 'LMK Live Pitch — Smooth Transition from Diagnosis to Pitch',
      titleAr: 'صفقة LMK الحية — الانتقال الاحترافي من جمع المعلومات إلى العرض',
      dealContextEn: 'B2B Commercial Solar · $210,000 Installation · Factory CFO',
      dealContextAr: 'محطات طاقة شمسية للمصانع · 210,000 دولار · المدير المالي للمصنع',
      scenarioEn:
        'You finished asking smart diagnostic questions and the CFO revealed they waste $14,000/month on peak electricity tariffs. If you awkwardly jump into "Okay, let me now read you my pitch," it feels abrupt and salesy.',
      scenarioAr:
        'أنهيت أسئلة التشخيص وكشف المدير المالي أنهم يهدرون 14,000 دولار شهرياً في فواتير ذروة الكهرباء. إذا قفزت فجأة لقول "حسناً سأبدأ الآن عرض المبيعات"، سيبدو الانتقال مبتذلاً وبيعياً.',
      questionEn: 'What exact Transition Bridge from the LMK framework locks their attention before presenting?',
      questionAr: 'ما هو جسر الانتقال الدقيق من منهج LMK الذي يثبت انتباههم قبل بدء العرض؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Say: "Great, now sit back and watch my 35-slide corporate presentation on our company."',
          textAr: 'قل: "عظيم، الآن استرخ وشاهد عرضي التقديمي المكون من 35 شريحة عن شركتنا."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Announcing a marathon slide deck exhausts the listener before you state your first benefit.',
          amateurFlawAr: 'الإعلان عن عرض طويل مكون من عشرات الشرائح يصيب العميل بالملل قبل أن يسمع أول فائدة.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Use the Exact Mirroring Bridge: "Based on everything you just shared—specifically that $14k monthly peak drain—here is why this matches what we built. If I can show you how to eliminate at least 70% of that drain with zero CapEx downtime, would it make sense to explore next steps today?"',
          textAr: 'استخدم جسر الانعكاس الدقيق: "بناءً على كل ما شاركتني إياه الآن—وتحديداً نزيف الـ 14 ألف دولار شهرياً—إليك السبب الذي يجعل ما بنيناه مناسباً لك تماماً. إذا استطعت أن أثبت لك كيفية توفير 70% من هذا الهدر دون أي توقف في خط الإنتاج، فهل سيكون منطقياً أن نبحث خطوة التنفيذ اليوم؟"',
          isCorrect: true,
          winnerRationaleEn: 'Feeds their exact own pain metric back to them, earns micro-commitment ("would it make sense?"), and ensures they listen to the pitch through the lens of saving $14k/month.',
          winnerRationaleAr: 'يعكس رقم الألم الحقيقي الذي نطق به العميل نفسه، ويحصل على التزام مبدئي ("هل سيكون منطقياً؟")، ويجعله ينصت للعرض بعقلية إنقاذ الـ 14 ألف دولار.',
          amateurFlawEn: 'Works because buyers reject pitches about your product, but welcome prescriptions for their exact dollar pain.',
          amateurFlawAr: 'ينجح لأن العميل يرفض الدعاية لمنتجك، لكنه يرحب بالوصفة العلاجية لألمه المالي المباشر.',
          principleEn: 'Bridge every presentation directly to the buyer\'s stated quantified pain.',
          principleAr: 'اربط بداية كل عرض مباشرةً برقم الألم الذي صرّح به العميل بلسانه.'
        },
        {
          id: 'opt-3',
          textEn: 'Send them a video link in chat and wait quietly for 5 minutes while they watch.',
          textAr: 'أرسل لهم رابط فيديو في المحادثة وانتظر بصمت 5 دقائق حتى يشاهدوه.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Surrenders vocal engagement and invites the prospect to check emails while the video plays.',
          amateurFlawAr: 'يقتلع حضورك وتأثيرك الصوتي ويفتح الباب للعميل لتصفح هاتفه أثناء الفيديو.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Jump directly to listing all 12 technical warranties and panel serial specs.',
          textAr: 'اقفز مباشرة لسرد 12 بنداً من الضمانات الفنية والمواصفات الهندسية الدقيقة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Dumping technical specs onto a CFO without financial framing puts them straight to sleep.',
          amateurFlawAr: 'إغراق المدير المالي بالتفاصيل الهندسية الجافة قبل ربطها بالعائد المالي يفقده الاهتمام فوراً.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  tonalities: [
    {
      id: 'sc-ton-1',
      moduleId: 'tonalities',
      titleEn: '10 Tonalities — The Whisper & "Reasonable Man" Inflection',
      titleAr: 'النبرات الـ 10 — همسة اليقين ونبرة الرجل العقلاني المنصف',
      dealContextEn: 'Private Wealth Advisory · $250,000 Portfolio · Hesitant Family Office Head',
      dealContextAr: 'إدارة ثروات خاصة · 250,000 دولار · مدير مكتب عائلي متردد عند التوقيع',
      scenarioEn:
        'The prospect loves the return profile but stalls at the finish line: "I think it is very strong, honestly, but I always take 2 to 3 weeks to sleep on major capital commitments."',
      scenarioAr:
        'العميل مقتنع بجدوى العائد ولكنه تجمّد عند خط النهاية: "بصراحة الفكرة قوية جداً، ولكن عادتي دائماً أن أنام على قرارات رؤوس الأموال الكبرى أسبوعين إلى ثلاثة."',
      questionEn: 'Which tonal shift breaks the inertia without triggering sales pressure alarms?',
      questionAr: 'أي تحول في النبرة الصوتية يفكك هذا الجمود دون تشغيل إنذار الضغط البيعي في دماغه؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Shift into the "Whisper of Certainty" + "Reasonable Man": drop volume 20%, slow cadence, lean in: "Tariq... let me ask you a sincere question. Forget the paperwork for a second. Does the core idea make sense to you? Do you genuinely like the idea?"',
          textAr: 'انتقل فوراً لنبرة "همسة اليقين" + "الرجل العقلاني": اخفض الصوت 20% وأبطئ الإيقاع: "طارق... اسمح لي بسؤال صادق بعيداً عن الأوراق. هل الفكرة في جوهرها منطقية لك؟ هل أعجبتك الفكرة فعلاً؟"',
          isCorrect: true,
          winnerRationaleEn: 'Dropping volume forces attentive listening and conveys deep sincerity. Isolating "Does the idea make sense?" bypasses the paperwork anxiety and extracts an honest "Yes" on product certainty.',
          winnerRationaleAr: 'خفض الصوت يجبر الدماغ على التركيز ويبعث صدقاً نادراً. وعزل السؤال عن "منطقية الفكرة" يبعد رهبة الأوراق والتوقيع ويستخرج اعترافاً صريحاً باليقين.',
          amateurFlawEn: 'Works because when stakes rise, quieter sincerity beats loud persuasion.',
          amateurFlawAr: 'ينجح لأن الصدق الهادئ الرزين عند ذروة التفاوض أقوى بمراحل من الحماس الصاخب.',
          principleEn: 'When resistance peaks, lower your volume and slow down—use the Reasonable Man inflection.',
          principleAr: 'حين تشتد المقاومة، اخفض صوتك وأبطئ وتيرتك مستخدماً نبرة الرجل العقلاني.'
        },
        {
          id: 'opt-2',
          textEn: 'Raise volume excitedly: "If you wait 3 weeks, inflation will eat your capital and the window closes forever!"',
          textAr: 'ارفع صوتك بحماس شديد: "إذا انتظرت 3 أسابيع سيبتلع التضخم أموالك وستغلق الفرصة للأبد!"',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Loud scarcity yelling screams amateur telemarketing and pushes serious wealth managers straight into skepticism.',
          amateurFlawAr: 'الصراخ بنبرة التهويل يشبه مكالمات التسويق الرخيصة ويدفع كبار المستثمرين للشك والانسحاب.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-3',
          textEn: 'Say cheerfully: "Totally understand! Take 3 weeks and ping me whenever you feel ready."',
          textAr: 'قل ببساطة: "أتفهمك تماماً! خذ الأسابيع الثلاثة وتواصل معي متى شعرت بالجاهزية."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Emotional certainty decays by 80% in 48 hours; letting them walk unchallenged guarantees a ghosted follow-up.',
          amateurFlawAr: 'اليقين العاطفي يبرد بنسبة 80% خلال 48 ساعة؛ تركه يرحل دون تفكيك التردد يعني موت الصفقة.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Deliver an ultimatum: "Either sign today or I allocate your spot to another client right now."',
          textAr: 'وجه إنذاراً قاسياً: "إما أن توقع اليوم أو سأعطي مقعدك لعميل آخر في هذه اللحظة."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Ultimatums turn a financial conversation into an ego battle where pride forces the buyer to say no.',
          amateurFlawAr: 'الإنذارات الفظة تحول النقاش لمعركة كبرياء، فيختار العميل كرامته ويرفض الصفقة.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-ton-2',
      moduleId: 'tonalities',
      titleEn: '10 Tonalities — The "I Care / Utter Sincerity" Trust Loop',
      titleAr: 'النبرات الـ 10 — نبرة الصدق المطلق والرعاية الحقيقية عند الشك فيك',
      dealContextEn: 'Corporate Restructuring · $160,000 Retainer · Skeptical Board Member',
      dealContextAr: 'إعادة هيكلة شركة · 160,000 دولار · عضو مجلس إدارة متشكك',
      scenarioEn:
        'A veteran board member interrupts with narrow eyes: "Consultants come in here every year promising transformation and vanish after cashing the check. Why should we believe you will actually stand in the trenches with us?"',
      scenarioAr:
        'قاطعك عضو مجلس إدارة مخضرم بعيون متشككة: "المستشارون يدخلون هنا كل عام يعدوننا بالمعجزات ثم يختفون بعد صرف الشيك. لماذا نصدق أنك ستقف معنا فعلاً في الميدان؟"',
      questionEn: 'Which tonality pair resolves Ten #2 (Trust in You) when logic alone sounds defensive?',
      questionAr: 'ما هو المزيج النبري الذي يعالج العشرة الثانية (الثقة في شخصك) حين يبدو الدفاع المنطقي ضعيفاً؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Use "Utter Sincerity" + "I Feel Your Pain" (warm, unhurried downward inflection): "You have every right to be skeptical—honestly, most consultants do vanish. Look me in the eye: my entire reputation in this market rests on whether your P&L moves in Q1. If we do not perform, I lose far more than you do. Fair?"',
          textAr: 'استخدم نبرة "الصدق المطلق" + "أشعر بألمك" (نبرة دافئة متأنية هابطة النهاية): "معك كل الحق في هذا الشك—بصراحة أغلب المستشارين يختفون فعلاً. انظر لي مباشرة: سمعتي كاملة في هذا السوق مرهونة بتحرك أرباحكم في الربع الأول. إذا لم ننجح، خسارتي أكبر من خسارتكم بكثير. هل هذا منطقي؟"',
          isCorrect: true,
          winnerRationaleEn: 'Disarms cynicism by agreeing with their observation about bad consultants, then anchors personal skin-in-the-game with an unshakeable downward-inflecting statement.',
          winnerRationaleAr: 'يجرّد الشك من سلاحه بتأييد ملاحظته حول المستشارين السيئين، ثم يثبت التزاماً شخصياً بسمعتك بنبرة هابطة واثقة لا تطلب تصديقاً زائفاً.',
          amateurFlawEn: 'Works because agreeing first creates instant emotional safety before asserting personal accountability.',
          amateurFlawAr: 'ينجح لأن الموافقة الصادقة أولاً تخلق أماناً نفسياً قبل إثبات التزامك الأخلاقي.',
          principleEn: 'Downward inflection conveys absolute truth; upward inflection sounds like begging for belief.',
          principleAr: 'النبرة هابطة النهاية تنقل حقيقة مطلقة، بينما النبرة الصاعدة تبدو وكأنها تستجدي التصديق.'
        },
        {
          id: 'opt-2',
          textEn: 'Speak rapidly and enthusiastically: "Oh no, we are totally different! We are the #1 rated agency and everyone loves working with us!"',
          textAr: 'تحدث بسرعة وحماس شديد: "لا أبداً، نحن مختلفون كلياً! نحن الوكالة رقم 1 والجميع يعشق العمل معنا!"',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'High-speed hype against deep executive cynicism sounds dishonest and amplifies the "used-car salesman" stereotype.',
          amateurFlawAr: 'الحماس السريع أمام شك عميق يبدو ككذب مكشوف ويؤكد للعميل مخاوفه من الباعة المتملقين.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-3',
          textEn: 'Get offended: "I find that comparison insulting to my 12 years of credentials."',
          textAr: 'أظهر غضبك وكرامتك: "أجد هذه المقارنة مهينة لـ 12 عاماً من خبرتي وشهاداتي."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Taking a buyer\'s legitimate past trauma personally destroys rapport immediately.',
          amateurFlawAr: 'أخذ تجارب العميل المؤلمة السابقة كإهانة شخصية يغلق باب الثقة نهائياً.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Read out 10 names of past clients without connecting them to personal accountability.',
          textAr: 'اسرد 10 أسماء لعملاء سابقين بسرعة دون ربطها بالتزامك الشخصي.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Name-dropping fails to answer the emotional trust question: "Will YOU personally show up when things get hard?"',
          amateurFlawAr: 'سرد الأسماء لا يجيب على السؤال العاطفي الحقيقي: هل ستقف معي شخصياً وقت الأزمة؟',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  mindset: [
    {
      id: 'sc-mind-1',
      moduleId: 'mindset',
      titleEn: 'Mindset Sanctuary — Recovering After 7 Consecutive Rejections',
      titleAr: 'محراب الهوية — استعادة الحالة السيادية بعد 7 رفضات متتالية',
      dealContextEn: 'Pre-Call State Management · Whale Prospect Meeting ($300,000 Deal) in 5 Minutes',
      dealContextAr: 'إدارة الحالة الذهنية · اجتماع مع عميل حوت (صفقة 300,000 دولار) بعد 5 دقائق',
      scenarioEn:
        'You just had 7 brutal cold rejections and one angry client hang-up. Your chest is tight and your inner voice whispers: "Maybe today is cursed, maybe my offer is too expensive." In 5 minutes, your biggest prospect of the quarter enters the Zoom room.',
      scenarioAr:
        'تلقيت للتو 7 رفضات قاسية وإغلاق هاتف غاضب. تشعر بضيق في صدرك وصوت داخلي يهمس: "اليوم منحوس، ربما سعري مبالغ فيه." وبعد 5 دقائق فقط يدخل أكبر عميل في هذا الربع السنوي.',
      questionEn: 'What mindset sanctuary protocol restores 10/10 State before entering the meeting?',
      questionAr: 'ما هو بروتوكول استعادة الهوية والحالة النفسية الذي يعيدك لـ 10/10 خلال 5 دقائق؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Stay slumped at your desk re-reading the rejected call transcripts to analyze what you did wrong.',
          textAr: 'ابقَ منحنياً أمام مكتبك تعيد قراءة المكالمات المرفوضة لتحلل أخطاءك قبل الاجتماع.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Marinating in negative post-mortem analysis right before a pitch floods cortisol and infects your first 4 seconds with hesitation.',
          amateurFlawAr: 'الغرق في تحليل الفشل قبل الاجتماع بـ 5 دقائق يرفع هرمون التوتر وينقل طاقة التردد إلى أول 4 ثوانٍ مع العميل.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Execute an immediate State Anchor Reset: stand upright, regulate breathing (4-sec inhale / 6-sec exhale), anchor a past peak closing victory physically, and reframe rejection mathematically ("Every No removes a mismatch and pulls the Yes closer").',
          textAr: 'نفذ إعادة ضبط الحالة فوراً: قف منتصب القامة، نظّم تنفسك (شهيق 4 ثوانٍ / زفير 6 ثوانٍ)، استدعِ ذكرى أعظم صفقة أغلقتها بالربط الحركي، وأعد تأطير الرفض رياضياً: "كل لا تزيل غير المؤهلين وتقربني من النعم الحتمية".',
          isCorrect: true,
          winnerRationaleEn: 'Changes physiology first (posture & vagal breath), triggers anchored neural confidence, and detaches self-worth from short-term rejection variance.',
          winnerRationaleAr: 'يغير الفسيولوجيا أولاً (الوقفة والتنفس العصبي)، ويستدعي الثقة المحفوظة عصبياً، ويفصل قيمتك الذاتية عن تقلبات الرفض المؤقتة.',
          amateurFlawEn: 'Works because prospects buy your certainty state before they ever analyze your spreadsheet.',
          amateurFlawAr: 'ينجح لأن العميل يشتري حالة اليقين المشعة منك قبل أن يقرأ أي رقم في جدولك.',
          principleEn: 'State dictates tone; tone dictates trust; trust dictates the close.',
          principleAr: 'حالتك النفسية تصنع نبرتك، ونبرتك تصنع الثقة، والثقة تصنع الإغلاق.'
        },
        {
          id: 'opt-3',
          textEn: 'Pre-emptively plan to offer a 25% discount on this call so you do not get rejected an 8th time.',
          textAr: 'قرر مسبقاً منح خصم 25% في هذه المكالمة حتى لا تتلقى رفضاً ثامناً.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Trauma-driven discounting destroys high-ticket authority before the client even speaks.',
          amateurFlawAr: 'الخصم المسبق خوفاً من الرفض يحطم قيمتك الاحترافية قبل أن يفتح العميل فمه.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Reschedule the $300k meeting to next week because you do not "feel motivated" right now.',
          textAr: 'أجّل الاجتماع المهم للأسبوع القادم لأنك "لا تشعر بالحماس الكافي" الآن.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Waiting for mood-based motivation ruins momentum; top closers generate state on command.',
          amateurFlawAr: 'انتظار المزاج الجيد عادة الهواة؛ المحترفون يخلقون الحالة السيادية عند الطلب.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-mind-2',
      moduleId: 'mindset',
      titleEn: 'Mindset Sanctuary — Shattering Limiting Beliefs About High Ticket Prices',
      titleAr: 'محراب الهوية — تحطيم القناعة المحدودة تجاه الأسعار العالية',
      dealContextEn: 'Agency Pricing Upgrade · Raising Offer from $2,000 to $25,000 · Internal Voice',
      dealContextAr: 'ترقية سعر الباقة · رفع العرض من 2,000 إلى 25,000 دولار · معركة الصوت الداخلي',
      scenarioEn:
        'You raised your retainer to $25,000 based on the value you deliver, yet every time you say "$25,000" out loud on a call, your voice shakes slightly because in your own personal budget, $25,000 feels huge.',
      scenarioAr:
        'رفعت قيمة باقتك إلى 25,000 دولار بناءً على القيمة الحقيقية، لكن في كل مرة تنطق فيها برقم "25 ألف دولار" يهتز صوتك قليلاً لأن هذا الرقم يبدو ضخماً في ميزانيتك الشخصية.',
      questionEn: 'How do you permanently eliminate "Wallet-Projection" bias so you quote $25k-$100k effortlessly?',
      questionAr: 'كيف تقضي نهائياً على خطأ "القياس بمحفظتك الشخصية" لتنطق الأرقام الكبرى بثبات جراح؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Lower the price back to $3,500 so you feel emotionally comfortable saying it.',
          textAr: 'أعد السعر إلى 3,500 دولار حتى تشعر بالراحة النفسية وأنت تنطقه.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Shrinking your price to match your personal comfort zone condemns both you and your client to low-commitment mediocrity.',
          amateurFlawAr: 'تقليص السعر ليناسب منطقة راحتك يحرمك من التوسع ويحرم العميل من الالتزام الجاد.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Re-anchor financially: separate YOUR personal wallet from the client\'s corporate P&L, calculate the $150k+ cost of their unsolved problem, and drill saying "$25,000" aloud 50 times until it sounds as casual as "$25".',
          textAr: 'أعد الإرساء المالي: افصل محفظتك الشخصية تماماً عن ميزانية الشركة العميلة، واحسب تكلفة استمرار مشكلتهم (150 ألف دولار+)، وتدرب على نطق "25,000 دولار" بصوت عالٍ 50 مرة حتى تخرج بنبرة هادئة كأنها 25 دولاراً.',
          isCorrect: true,
          winnerRationaleEn: 'Eliminates personal wallet projection by anchoring against corporate ROI ($150k problem vs $25k investment) and desensitizes vocal cords through repetition.',
          winnerRationaleAr: 'يفصل حساباتك الشخصية عن العائد المؤسسي للشركة (حل مشكلة بـ 150 ألفاً مقابل 25 ألفاً) ويدرب حبالك الصوتية حتى يتلاشى أي توتر نغمي.',
          amateurFlawEn: 'Works because buyers sense micro-hesitation on price and interpret it as "even the seller thinks it is overpriced."',
          amateurFlawAr: 'ينجح لأن العميل يلتقط أي ارتعاش صوتي عند السعر ويفسره فوراً بأن "البائع نفسه يراه غالياً".',
          principleEn: 'Never sell out of your own wallet; price against the client\'s commercial upside.',
          principleAr: 'لا تسعّر أبداً من محفظتك الشخصية؛ سعّر دائماً أمام العائد التجاري الضخم للعميل.'
        },
        {
          id: 'opt-3',
          textEn: 'Avoid saying the number verbally and quickly paste it into the Zoom chat box.',
          textAr: 'تجنب نطق الرقم بصوتك واكتبه سريعاً في صندوق المحادثة النصي.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Hiding the price in text signals shame and weakens authority.',
          amateurFlawAr: 'إخفاء السعر في رسالة نصية يفضح خوفك ويدمر سلطتك كمفاوض.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Immediately apologize after quoting: "I know $25k sounds crazy expensive, right?"',
          textAr: 'اعتذر فور نطق الرقم: "أعلم أن 25 ألفاً يبدو مبلغاً مجنوناً وغاليًا جداً، أليس كذلك؟"',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Planting "crazy expensive" inside the prospect\'s mind destroys your own close.',
          amateurFlawAr: 'زرع كلمة "غالي جداً" في عقل العميل هو انتحار بيعي مكتمل الأركان.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  'global-playbook': [
    {
      id: 'sc-glob-1',
      moduleId: 'global-playbook',
      titleEn: 'Global B2B Playbook — The CFO Procurement Ambush',
      titleAr: 'دليل المبيعات العالمي — كمين المدير المالي ولجنة المشتريات',
      dealContextEn: 'Cross-Border SaaS Deal · $220,000 Multi-Year · Champion Loves You, CFO Blocks',
      dealContextAr: 'صفقة تقنية دولية · 220,000 دولار · مدير المشروع متحمس، والمدير المالي يوقف التوقيع',
      scenarioEn:
        'The VP of Sales wants to buy immediately, but emails you: "Procurement and our CFO just stepped in and froze the deal unless you agree to a 30% haircut and 120-day Net payment terms."',
      scenarioAr:
        'نائب رئيس المبيعات متحمس للشراء فوراً، لكنه راسلك: "تدخلت إدارة المشتريات والمدير المالي وجمدوا الصفقة ما لم توافق على خصم 30% وشروط دفع آجل بعد 120 يوماً."',
      questionEn: 'How do global enterprise closers neutralize procurement squeeze without losing the champion or margin?',
      questionAr: 'كيف يتعامل المفاوضون العالميون مع ضغط المشتريات دون خسارة هامش الربح أو حليفهم الداخلي؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Accept the 30% discount and 120-day delay so you can book the deal before quarter-end.',
          textAr: 'وافق على خصم 30% والدفع بعد 120 يوماً لتسجل الصفقة قبل نهاية الربع السنوي.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Caving blindly to procurement trains the buyer\'s team to squeeze you on every renewal and destroys unit economics.',
          amateurFlawAr: 'الاستسلام لإدارة المشتريات يدمّر ربحيتك ويعوّد الشركة على ابتزازك في كل تجديد قادم.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Deploy a Give-Get Value Trade & CFO ROI Brief: refuse uncompensated price cuts, request a 15-minute joint call with the CFO, arm your champion with a 1-page Cost-of-Inaction sheet ($45k lost monthly), and trade minor payment flexibility ONLY for multi-year upfront commitment.',
          textAr: 'طبّق قاعدة "المقايضة المتوازنة" ومذكرة عائد المدير المالي: ارفض الخصم المجاني، واطلب اجتماعاً مشتركاً مدته 15 دقيقة مع المدير المالي، وزوّد حليفك بملخص "تكلفة التأخير" (خسارة 45 ألفاً شهرياً)، ولا تقايض بمرونة السداد إلا مقابل التزام سنوي مدفوع مقدماً.',
          isCorrect: true,
          winnerRationaleEn: 'Procurement optimizes cost, but CFOs optimize risk-adjusted ROI and cash timing. Reframing delay as a $45k/mo leak while using conditional Give-Get preserves full valuation.',
          winnerRationaleAr: 'المشتريات تبحث عن أقل سعر، أما المدير المالي فيبحث عن العائد وتقليل الخطر. إبراز نزيف 45 ألفاً شهرياً مع تطبيق المقايضة المشروطة يحفظ كامل قيمة العقد.',
          amateurFlawEn: 'Works because you negotiate directly with the economic buyer\'s metrics rather than procurement\'s checklist.',
          amateurFlawAr: 'ينجح لأنك تخاطب لغة صاحب القرار المالي (العائد) لا لغة موظف المشتريات (تخفيض الفاتورة).',
          principleEn: 'Never grant a concession without extracting an equal or greater commitment (Give-Get Law).',
          principleAr: 'لا تمنح أي تنازل تفاوضي دون أخذ التزام مقابل مساوٍ أو أكبر منه (قانون الأخذ والعطاء).'
        },
        {
          id: 'opt-3',
          textEn: 'Go behind your champion\'s back and cold-call the CEO directly to complain about the CFO.',
          textAr: 'تجاوز حليفك الداخلي واتصل بالرئيس التنفيذي مباشرة لتشتكي من تعنت المدير المالي.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Betraying your internal champion turns your biggest advocate into a bitter enemy overnight.',
          amateurFlawAr: 'تجاوز حليفك من وراء ظهره يحوّل أكبر داعم لك داخل الشركة إلى عدو لدود.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Strip out half the software features without telling them so the price fits the 30% discount.',
          textAr: 'احذف نصف مميزات النظام دون إخبارهم ليناسب السعر الخصم المطلوب.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Deceptive scope cutting creates immediate delivery failure, legal liability, and zero referrals.',
          amateurFlawAr: 'تخفيض الجودة خلسة يؤدي لفشل التنفيذ لاحقاً ومساءلة قانونية ودمار السمعة.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-glob-2',
      moduleId: 'global-playbook',
      titleEn: 'Global Marketing & Demand — High Lead Volume, Zero Qualified Closes',
      titleAr: 'التسويق العالمي — تدفق مئات العملاء المحتملين مع صفر إغلاق حقيقي',
      dealContextEn: 'Demand Generation Diagnosis · $15k/mo Ad Spend · Low Close Rate (3%)',
      dealContextAr: 'تشخيص حملات الاستحواذ · إنفاق إعلاني 15 ألف دولار شهرياً · نسبة إغلاق 3% فقط',
      scenarioEn:
        'A client\'s marketing team celebrates generating 400 leads per month at $37/lead, yet the sales team closes almost none because 85% say "I just wanted the free guide; I have no budget."',
      scenarioAr:
        'فريق التسويق يحتفل بجلب 400 عميل محتمل شهرياً بتكلفة 37 دولاراً للعميل، لكن المبيعات لا تغلق شيئاً لأن 85% منهم يقولون: "أردت الدليل المجاني فقط، ولا أملك ميزانية."',
      questionEn: 'What Global Sales-Marketing alignment fix eliminates junk leads while skyrocketing revenue?',
      questionAr: 'ما هو التعديل الاستراتيجي الذي يوقف نزيف العملاء غير المؤهلين ويرفع المبيعات الحقيقية؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Double the ad budget to get 800 leads/month so by volume alone some might buy.',
          textAr: 'ضاعف ميزانية الإعلانات لجلب 800 عميل شهرياً لعل بعضهم يشتري بالكثرة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Scaling broken targeting burns more cash and overwhelms your closers into burnout.',
          amateurFlawAr: 'ضخ أموال أكبر في استهداف فاشل يحرق الميزانية ويرهق فريق المبيعات بمكالمات عقيمة.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Replace vanity Cost-Per-Lead KPIs with Revenue-Per-Qualified-Call: tighten ad copy to call out exact ideal buyer metrics, add 3 qualifying friction questions (revenue tier + urgency) before calendar booking, and align marketing bonuses to Closed Cash.',
          textAr: 'استبدل مؤشر "تكلفة العميل" الخادع بمؤشر "العائد لكل مكالمة مؤهلة": وجّه نص الإعلان صراحة للفئة ذات الملاءة المالية، أضف 3 أسئلة تصفية (حجم الدخل + الاستعجال) قبل حجز الموعد، واربط حوافز التسويق بالكاش المحصل فعلياً.',
          isCorrect: true,
          winnerRationaleEn: 'Adding intentional qualification friction raises Cost-Per-Lead slightly while slashing wasted closer hours and multiplying qualified close rates from 3% to 25%+.',
          winnerRationaleAr: 'إضافة أسئلة التصفية الذكية ترفع تكلفة الحجز قليلاً لكنها تنقي جدول المفاوضين من الفضوليين وترفع نسبة الإغلاق من 3% لأكثر من 25%.',
          amateurFlawEn: 'Works because cheap unqualified leads are the most expensive hidden tax in sales.',
          amateurFlawAr: 'ينجح لأن العملاء الرخيصين غير المؤهلين هم أغلى ضريبة صامتة تدمر فرق المبيعات.',
          principleEn: 'Optimize funnels for Qualified Cash Velocity, never vanity lead volume.',
          principleAr: 'اضبط مسار التسويق على سرعة الكاش من المؤهلين، لا على كثرة الأسماء الرخيصة.'
        },
        {
          id: 'opt-3',
          textEn: 'Fire the entire sales closing team for failing to convert the 400 freebie-seekers.',
          textAr: 'اطرد فريق المبيعات بالكامل لفشله في إقناع الـ 400 الباحثين عن المجانيات.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Even the world\'s greatest closer cannot extract $20k from someone with $200 in their bank account.',
          amateurFlawAr: 'أعظم مفاوض في العالم لا يستطيع انتزاع صفقة بـ 20 ألف دولار من شخص لا يملك 200 دولار.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Remove the phone call entirely and drop everyone into a generic automated email sequence.',
          textAr: 'ألغِ المكالمات نهائياً وأرسل للجميع سلسلة رسائل إلكترونية آلية عامة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Removing human persuasion from high-ticket offers drops conversion rates to near zero.',
          amateurFlawAr: 'نزع العنصر البشري والمحاورة من الصفقات عالية القيمة يخفض المبيعات لقرب الصفر.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  cultural: [
    {
      id: 'sc-cult-1',
      moduleId: 'cultural',
      titleEn: 'Egyptian vs. Global — Breaking the "Sharab Shay & Neshouf" Loop',
      titleAr: 'المصري ضد العالمي — كسر حلقة "اشرب شاي وربنا يسهل ونشوف"',
      dealContextEn: 'Industrial ERP & Factory Supply · 1,800,000 EGP · Traditional Egyptian Patriarch',
      dealContextAr: 'نظام مصانع ومعدات · 1.8 مليون جنيه · رجل أعمال مصري صاحب مصانع',
      scenarioEn:
        'After two hours of warm tea and hospitality in 10th of Ramadan City, the factory owner pats your shoulder affectionately: "Inta zay ibny (You are like my son). Leave the papers, join us for lunch, and we will see next month, Inshallah."',
      scenarioAr:
        'بعد ساعتين من كرم الضيافة والشاي بالنعناع في العاشر من رمضان، ربت صاحب المصنع على كتفك بمحبة: "أنت زي ابني والله.. سيب الورق ونتغدى سوا وربنا يسهل ونشوف الشهر الجاي إن شاء الله."',
      questionEn: 'How do you honor authentic Egyptian warmth ("Wad") while executing a decisive Straight Line close?',
      questionAr: 'كيف تحترم الود المصري الأصيل مع تنفيذ إغلاق الخط المستقيم قبل ضياع الصفقة في التسويف؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Respond coldly: "Business is business, Haj. Sign right now or I take my files and leave."',
          textAr: 'رد بجفاء غربي: "الشغل شغل يا حاج، وقّع الآن وإلا سآخذ ملفاتي وأغادر فوراً."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Confronting hospitality bluntly violates Arab norms ("Ayb") and permanently alienates traditional decision-makers.',
          amateurFlawAr: 'المواجهة الجافة وكسر الضيافة يعتبر "عيباً" في الثقافة المصرية ويدمر الجلسة والاحترام للأبد.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Channel Warmth into Financial Protection: "May God honor your home, Haj. Breaking bread with you is an honor. Precisely because you treat me like your son, my duty is to protect your factory from Tuesday\'s raw material price hike. Let us put our hands together on the reservation memo right now so my team locks your current rate before we sit for lunch. Agreed, Father?"',
          textAr: 'حوّل الود إلى حماية اقتصادية: "ربنا يبارك في عمرك ويكرم بيتك يا حاج، أكل عيشك شرف على راسي. وعشان حضرتك حاسبني زي ابنك، أمانتي تفرض عليّ أحمي مصنعك من زيادة أسعار الخامات يوم الثلاثاء. خلينا نختم مذكرة تثبيت السعر دلوقتي عشان فريقي يحجز لك السعر القديم قبل ما نقوم نتغدى سوا. أليس هذا الصح يا والدي؟"',
          isCorrect: true,
          winnerRationaleEn: 'Embraces the patriarchal "son" dynamic instead of fighting it, reframes signing the reservation memo as loyal duty to protect his wealth, and anchors urgent timing to real market inflation before lunch.',
          winnerRationaleAr: 'يحتضن إطار الأبوة والمحبة بدلاً من الاصطدام به، ويعيد صياغة التوقيع كبرّ وأمانة لحماية ماله، ويربط الحسم بموعد ارتفاع الأسعار الفعلي قبل الغداء.',
          amateurFlawEn: 'Works by fusing Egyptian emotional respect with Straight-Line deal velocity.',
          amateurFlawAr: 'ينجح لأنه يمزج الأدب والود المصري الأصيل بصرامة الإغلاق الاحترافي دون تنازل.',
          principleEn: 'Egyptian Warmth Outside, Straight-Line Steel Inside.',
          principleAr: 'ود واحترام مصري خالص في الظاهر، وحسم الخط المستقيم الفولاذي في الجوهر.'
        },
        {
          id: 'opt-3',
          textEn: 'Leave the papers, enjoy lunch, and patiently wait for him to call you next month.',
          textAr: 'اترك الورق واستمتع بالغداء وانتظر باحترام أن يتصل بك الشهر القادم.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Leaving unclosed papers behind enters the graveyard of polite postponement where urgency evaporates.',
          amateurFlawAr: 'ترك الأوراق والمغادرة يدخل الصفقة ثلاجة التسويف حيث يتبخر الحماس وتُنسى الأرقام.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Call your manager on speakerphone to beg for an immediate "special family discount."',
          textAr: 'اتصل بمديرك على مكبر الصوت لتطلب "خصماً استثنائياً" لإغرائه.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Reveals you lack decision authority and weakens your stature in front of a patriarchal business leader.',
          amateurFlawAr: 'يثبت أنك لا تملك قراراً ويهز صورتك أمام تاجر مخضرم لا يتفاوض إلا مع الكبار.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-cult-2',
      moduleId: 'cultural',
      titleEn: 'Egyptian vs. Global — Handling "El-Mawdoo Ghaly Shwaya" (Price Haggling Culture)',
      titleAr: 'المصري ضد العالمي — كسر ثقافة الفصال التلقائي "الموضوع غالي شوية يا هندسة"',
      dealContextEn: 'Cairo Real Estate Commercial Unit · 8,500,000 EGP · Experienced Local Investor',
      dealContextAr: 'مقر تجاري بالقاهرة الجديدة · 8.5 مليون جنيه · مستثمر محلي متمرس في الفصال',
      scenarioEn:
        'The investor actually loves the prime corner unit and can easily afford it, but out of local habit he leans back and sighs: "The price is a bit steep, ya handasa. Give me a nice 20% discount as an opening blessing."',
      scenarioAr:
        'المستثمر معجب جداً بالوحدة التجارية المتميزة وقادر مالياً بسهولة، لكن بحكم العادة المحلية يتنهد قائلاً: "السعر شادد حبتين يا هندسة.. ظبطلنا خصم 20% كدا عشان نبارك لبعض ونخلص."',
      questionEn: 'Why do amateurs fail here, and how does the Dual-Engine closer separate reflexive haggling from genuine affordability?',
      questionAr: 'لماذا يخسر الهواة في هذا الموقف، وكيف يميز المفاوض المحترف بين الفصال التلقائي وبين العجز المالي الحقيقي؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Immediately grant 10% off just to "meet halfway" and show goodwill.',
          textAr: 'امنحه خصماً 10% فوراً للالتقاء في منتصف الطريق وإظهار حسن النية.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Giving away 10% unchallenged rewards the reflex and immediately invites him to ask for another 10% tomorrow.',
          amateurFlawAr: 'التنازل الفوري عن 10% يكافئ عادة الفصال ويشجعه فوراً على طلب 10% إضافية غداً.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Use Playful Respect + Value Anchor + Conditional Trade: Smile warmly: "If you did not negotiate, I would doubt your sharp business instinct! Honestly, 8.5M is locked on the board because this corner yields 18% more footfall. What I CAN structure is stretching the Q2 installment milestone by 60 days if we sign the reservation today—does that solve the cash flow timing?"',
          textAr: 'استخدم المزاح المحترم + مرساة القيمة + المقايضة المشروطة: ابتسم بود: "لو مفاصلتش يا فندم كنت هشك في خبرتك في السوق! لكن بأمانة، الـ 8.5 مليون مثبّتة لأن الواجهة دي بتجيب زيارات أعلى 18%. اللي أقدر أساعدك فيه كاستثناء لو وقعنا الحجز اليوم هو ترحيل قسط الربع الثاني 60 يوماً لراحة السيولة—هل ده يريحك في الدفع؟"',
          isCorrect: true,
          winnerRationaleEn: 'Validates his haggling skill as intelligence (ego win), protects the 8.5M headline valuation with concrete ROI math, and redirects negotiation to payment timing contingent on immediate signature.',
          winnerRationaleAr: 'يمدح ذكاءه التجاري في الفصال (مكسب نفسي)، ويحمي السعر الأساسي بواقع العائد، ويحول التنازل إلى مرونة زمنية مشروطة بالتوقيع اليوم.',
          amateurFlawEn: 'Works because in high-haggle markets, buyers do not want a discount—they want to feel they won a concession.',
          amateurFlawAr: 'ينجح لأن العميل في ثقافة الفصال لا يريد رخص السعر فقط، بل يريد أن يشعر أنه انتزع ميزة تفاوضية.',
          principleEn: 'Never cut headline price for a reflexive haggle; trade structured terms for immediate signature.',
          principleAr: 'لا تكسر السعر الأساسي استجابة لفصال تلقائي؛ قايض بمرونة التمويل مقابل التوقيع الفوري.'
        },
        {
          id: 'opt-3',
          textEn: 'Lecture him strictly: "Our prices are non-negotiable, take it or leave it."',
          textAr: 'لقّنه درساً جافاً: "أسعارنا غير قابلة للنقاش، هذا هو الموجود."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Rigid stiffness bruises the local investor\'s pride and feels hostile.',
          amateurFlawAr: 'الجمود الحاد يجرح كبرياء المستثمر المحلي ويشعره بالتعالي.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Show him a much cheaper back-alley unit that has zero commercial footfall.',
          textAr: 'اعرض عليه وحدة خلفية رخيصة جداً لكنها بلا أي حركة تجارية.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Down-selling a capable investor kills your commission and puts him in a low-performing asset.',
          amateurFlawAr: 'الهبوط بمستوى مستثمر قادر لخيار ضعيف يحرق عمولتك ويحرمه من أفضل أصل استثماري.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ],

  'training-lab': [
    {
      id: 'sc-train-1',
      moduleId: 'training-lab',
      titleEn: 'Training Lab — Executing the 3-Loop Objection Sequence',
      titleAr: 'مختبر التدريب — تنفيذ سلسلة الحلقات الثلاث للاعتراض الواحد',
      dealContextEn: 'High-Ticket Coaching Program · $12,000 Annual · Solo Agency Founder',
      dealContextAr: 'برنامج إرشاد تنفيذي · 12,000 دولار سنوياً · مؤسس وكالة تسويق',
      scenarioEn:
        'You deflected the first "It is too expensive" objection and rebuilt product value (Loop 1). The founder now says: "Okay, the program makes total sense, I just do not know if your team actually delivers results for niches like mine."',
      scenarioAr:
        'تجاوزت اعتراض "السعر غالٍ" في المرة الأولى وأعدت بناء قيمة المنتج (الحلقة 1). فقال المؤسس الآن: "البرنامج منطقي جداً، لكني لست واثقاً تماماً هل فريقكم حقق نتائج فعلية في مجال مثل مجالي أم لا."',
      questionEn: 'What does Loop 2 of the Training Lab require right now?',
      questionAr: 'ما الذي تتطلبه الحلقة الثانية في مختبر التدريب في هذه اللحظة تحديداً؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Repeat the exact same product features pitch from Loop 1 at a slightly louder volume.',
          textAr: 'أعد سرد نفس مميزات البرنامج من الحلقة الأولى بصوت أعلى قليلاً.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'He already agreed the product makes sense! Repeating product features ignores his new objection—Company & Proof certainty (Ten #3).',
          amateurFlawAr: 'هو أقرّ بالفعل أن البرنامج منطقي! تكرار مميزات المنتج يتجاهل اعتراضه الحقيقي الآن وهو الثقة في سجل شركتك (العشرة الثالثة).',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Pivot squarely to Company & Proof Certainty (Ten #3): Share two exact client case studies in an identical niche with verified before/after metrics, explain your risk-reversal milestone, and ask: "Seeing how they went from $18k to $64k/mo in 90 days, does that answer how our framework handles your exact market?"',
          textAr: 'انتقل فوراً لتعزيز اليقين بالشركة والنتائج (العشرة الثالثة): اعرض قصتي نجاح حقيقيتين في مجال مطابق بأرقام قبل وبعد، واذكر ضمان تقليل المخاطر، ثم اسأل: "بعد رؤية انتقالهم من 18 ألفاً إلى 64 ألف دولار شهرياً في 90 يوماً، هل يطمئنك هذا لقدرة نظامنا على العمل في سوقك؟"',
          isCorrect: true,
          winnerRationaleEn: 'Each loop targets a different Ten: Loop 1 raises Product Certainty (Ten #1); Loop 2 raises Trust in You & Company Proof (Tens #2 & #3); Loop 3 lowers the Action Threshold.',
          winnerRationaleAr: 'كل حلقة تعالج عشرة مختلفة: الحلقة الأولى ترفع يقين المنتج، والحلقة الثانية تبني الثقة فيك وفي سجل الشركة، والحلقة الثالثة تخفض عتبة المخاطرة لاتخاذ القرار.',
          amateurFlawEn: 'Works because matching the right proof to the active missing Ten eliminates repetitive friction.',
          amateurFlawAr: 'ينجح لأن توجيه الدليل الدقيق نحو العشرة المفقودة يقضي على التكرار الممل.',
          principleEn: 'Loop 1 = Product Logic; Loop 2 = Trust & Proof; Loop 3 = Pain/Risk Reversal.',
          principleAr: 'الحلقة 1 = منطق المنتج؛ الحلقة 2 = الثقة والدليل؛ الحلقة 3 = تقليل عتبة المخاطرة.'
        },
        {
          id: 'opt-3',
          textEn: 'Ask him to take a leap of faith because every great entrepreneur takes blind risks.',
          textAr: 'اطلب منه أن يتوكل ويقفز قفزة ثقة عمياء لأن كل رواد الأعمال يغامرون.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Smart founders take asymmetric calculated bets backed by proof, never blind gambles.',
          amateurFlawAr: 'المؤسسون الأذكياء يدخلون استثمارات محسوبة ومثبتة بالأدلة، لا مقامرات عمياء.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Send him your public Instagram profile to browse after the call.',
          textAr: 'أرسل له رابط حسابك على إنستغرام ليتصفحه لاحقاً بعد المكالمة.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Deferring proof until after the call breaks live closing momentum.',
          amateurFlawAr: 'تأجيل إثبات النتائج لما بعد المكالمة يكسر زخم الإغلاق الحي.',
          principleEn: '',
          principleAr: ''
        }
      ]
    },
    {
      id: 'sc-train-2',
      moduleId: 'training-lab',
      titleEn: 'Training Lab — Chris Voss Tactical Mirroring & Labeling',
      titleAr: 'مختبر التدريب — تقنية المرآة وتسمية المشاعر (Tactical Empathy)',
      dealContextEn: 'Contract Renewal Dispute · $70,000 Annual SaaS · Angry Operations Director',
      dealContextAr: 'أزمة تجديد عقد · 70,000 دولار سنوياً · مدير عمليات غاضب من تأخير تقني سابق',
      scenarioEn:
        'An existing client calls furious about a support delay last month: "Your onboarding team dropped the ball twice, and honestly I am leaning toward pulling our entire renewal next week!"',
      scenarioAr:
        'اتصل عميل حالي غاضباً من تأخير الدعم الشهر الماضي: "فريق التفعيل لديكم قصر مرتين، وبصراحة أنا أميل لإلغاء التجديد السنوي بالكامل الأسبوع القادم!"',
      questionEn: 'Which Tactical Empathy sequence instantly drops his amygdala anger so you can save the $70k renewal?',
      questionAr: 'ما هو تسلسل التعاطف التكتيكي الذي يهدئ غضبه الفوري لإنقاذ تجديد عقد الـ 70 ألف دولار؟',
      options: [
        {
          id: 'opt-1',
          textEn: 'Defend your team immediately: "Actually, our ticket logs show your staff replied 4 days late."',
          textAr: 'دافع عن فريقك فوراً: "في الحقيقة، سجلات التذاكر تثبت أن موظفيك هم من تأخروا 4 أيام في الرد."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Winning a factual argument against an angry client guarantees you lose the $70k contract.',
          amateurFlawAr: 'الانتصار في جدال إثبات الخطأ على عميل غاضب يضمن خسارة العقد فوراً.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-2',
          textEn: 'Deploy a Mirror + Emotion Label: Pause 2 seconds, then calmly say: "...dropped the ball twice? It sounds like you felt abandoned right when your internal team needed stability most, and that made you question if we actually prioritize your account." Then pause silently.',
          textAr: 'استخدم المرآة + التسمية الشعورية: اصمت ثانيتين ثم قل بهدوء: "...قصروا مرتين؟ يبدو أنك شعرت أننا خذلناك في أكثر وقت احتاج فيه فريقك للاستقرار، وهذا جعلك تتساءل بمرارة إن كنا نضع مصلحتك في الأولوية أصلاً." ثم اصمت تماماً.',
          isCorrect: true,
          winnerRationaleEn: 'Mirroring the last 3 words + Labeling the core hurt ("felt abandoned... made you question priority") triggers the "That\'s right!" neurological relief response, turning an enemy into a collaborative partner.',
          winnerRationaleAr: 'عكس الكلمات الأخيرة مع تسمية الجرح العاطفي بدقة يطلق استجابة "هذا صحيح تماماً!" في الدماغ، مما يطفئ الغضب ويحول الخصم إلى شريك مستعد للحل.',
          amateurFlawEn: 'Works because humans cannot hear solutions while their anger remains unacknowledged.',
          amateurFlawAr: 'ينجح لأن الإنسان يستحيل أن ينصت للحلول قبل أن يشعر أن ألمه قد فُهم بعمق.',
          principleEn: 'Label the negative emotion first; silence after a label forces the buyer to reveal the real fix.',
          principleAr: 'سمِّ الشعور السلبي أولاً ثم اصمت؛ الصمت يدفع العميل لإعلان الحل الذي يرضيه.'
        },
        {
          id: 'opt-3',
          textEn: 'Offer 3 free months immediately before letting him finish venting.',
          textAr: 'اعرض 3 أشهر مجانية فوراً قبل أن ينهي شكواه.',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Throwing free concessions without uncovering the root friction looks like guilt and often leaves the real operational issue unsolved.',
          amateurFlawAr: 'رمي التعويضات قبل فهم أصل المشكلة يظهرك مذنباً ويترك الخلل الحقيقي مستمراً.',
          principleEn: '',
          principleAr: ''
        },
        {
          id: 'opt-4',
          textEn: 'Say: "Please calm down, sir, let us not get emotional over a small technical glitch."',
          textAr: 'قل: "من فضلك اهدأ يا فندم، لا داعي للانفعال بسبب خطأ تقني بسيط."',
          isCorrect: false,
          winnerRationaleEn: '',
          winnerRationaleAr: '',
          amateurFlawEn: 'Telling an angry executive to "calm down" is like pouring gasoline onto fire.',
          amateurFlawAr: 'طلب الهدوء من عميل غاضب وتصغير مشكلته يصب الزيت على النار.',
          principleEn: '',
          principleAr: ''
        }
      ]
    }
  ]
};
