import { CurriculumModule } from '../types';

export const curriculumModules: CurriculumModule[] = [
  {
    id: 'module-1',
    number: 1,
    title: 'The Straight Line Architecture & Inner Game of Certainty',
    titleAr: 'هندسة الخط المستقيم واللعبة الذهنية الداخلية لليقين المطلق',
    tagline: 'Mastering the line from Open to Close, the 4-Second Rule, and Transference of Emotion',
    taglineAr: 'إتقان مسار البيع من الافتتاح إلى الإغلاق، قاعدة الـ 4 ثوانٍ، ونقل طاقة اليقين',
    description: 'Deconstructing the foundational mental framework that separates reactive amateur sellers from sovereign closers who command the encounter proactively.',
    descriptionAr: 'تفكيك الإطار الذهني التأسيسي الذي يفصل بين البائع العشوائي الارتجالي وبين المفاوض السيادي الذي يقود اللقاء باقتدار واستباقية.',
    iconName: 'Compass',
    topics: [
      {
        id: 'inner-outer-game',
        title: 'The Inner Game vs. The Outer Game: The Psychology of State Management',
        titleAr: 'اللعبة الداخلية ضد اللعبة الخارجية: سيكولوجية إدارة الحالة الشعورية',
        videoTimestamp: '01:52 - 02:44 (London Keynote)',
        summary: 'Success in sales, pitching, and high-stakes interviews is 50% Inner Game (beliefs, emotional state management, clarity, standards) and 50% Outer Game (tactical syntax, precise words, tonality, pacing). Without an unshakeable inner state of certainty, outer tactics collapse.',
        summaryAr: 'النجاح في المبيعات والانترفيو والمفاوضات الكبرى ينقسم لـ 50% لعبة داخلية (إدارة الحالة الشعورية، المعتقدات، معايير الهوية) و50% لعبة خارجية (التكتيكات، نبرات الصوت، ترتيب الكلمات). بدون يقين داخلي راسخ، تنهار كل التكتيكات الخارجية.',
        deepExplanation: `Jordan Belfort establishes in the London keynote that most training focuses exclusively on either raw motivation ("you can do it!") without tactical tools, or tactical scripts without emotional foundation. 
True mastery requires entering any interaction in a state of absolute, white-hot certainty. You cannot fake certainty; humans possess hyper-sensitive subconscious intuition that detects fear, neediness, or doubt in milliseconds. 
When entering an interview or sales meeting, your emotional state dictates the resonance of your voice, your micro-expressions, and your postural presence. If your internal state is shaky, your words will sound hollow and rehearsed.`,
        deepExplanationAr: `يوضح جوردان بلفورت في مؤتمر لندن أن أغلب الدورات تركز إما على التحفيز السطحي الفارغ دون خطوات تنفيذية، أو على سكريبتات باردة تفتقر للروح.
الاحتراف الحقيقي يبدأ من دخول اللقاء في حالة "يقين أبيض متوهج" (White-Hot Certainty). لا يمكن تزييف اليقين؛ لأن عقل العميل يمتلك راداراً لا واعياً يرصد التردد والاحتياج في أجزاء من الثانية.
في أي انترفيو أو صفقة، حالتك النفسية هي التي تحدد تردد صوتك، لغة جسدك، وهيبتك في المكان. إذا كانت حالتك الداخلية مهزوزة، ستخرج كلماتك مصطنعة وضعيفة.`,
        keyInsights: [
          'Certainty is an emotional transmission, not merely an intellectual agreement.',
          'State Management must be activated deliberately before crossing the threshold of the meeting room or zoom call.',
          'Neediness repels; sovereign detachment rooted in abundance attracts deference and trust.'
        ],
        keyInsightsAr: [
          'اليقين هو انتقال طاقة شعورية وليس مجرد إقناع منطقي بالأرقام.',
          'إدارة الحالة النفسية (State Management) تُفعّل عمداً قبل لمس مقبض باب الاجتماع أو فتح الكاميرا.',
          'الاحتياج (Neediness) يطرد العميل؛ بينما الحضور السيادي المستند إلى الاستغناء يفرض الهيبة والاحترام.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Creator of the Straight Line System',
            roleAr: 'مؤسس نظام الخط المستقيم',
            sourceWork: 'Way of the Wolf & Straight Line Masterclass',
            sourceWorkAr: 'كتاب "طريق الذئب" وماستر كلاس الخط المستقيم',
            quote: 'Sales is the transference of emotion, and the primary emotion you are transferring is absolute certainty.',
            quoteAr: 'البيع في جوهره هو نقل للطاقة الشعورية، وأول وأعظم شعور تنقله هو اليقين المطلق.',
            synthesis: 'Belfort demonstrates that you cannot transfer an emotion you do not possess at a 10/10 level. You must calibrate your internal state so that your tone resonates with genuine conviction before speaking a single word.',
            synthesisAr: 'يؤكد بلفورت أنك عاجز عن نقل شعور لا تمتلكه أنت بنسبة 10 من 10 في عظامك. اضبط حالتك الداخلية أولاً حتى ترن نبرتك باليقين الحقيقي قبل نطق كلمة واحدة.',
            actionableDrill: 'Before your interview or call, do a 60-second physical state reset: Stand tall, take 3 deep diaphragmatic breaths, anchor your greatest past triumphs, and speak your opening phrase with grounded resonance.',
            actionableDrillAr: 'قبل الانترفيو بدقيقة، قف منتصباً، تنفس بعمق من الحجاب الحاجز، استحضر أعظم إنجاز حققته بفضل الله، وتدرب على جملتك الافتتاحية بنبرة هادئة ورنانة.'
          },
          {
            name: 'Oren Klaff',
            nameAr: 'أورين كلاف',
            role: 'Managing Director of Intersection Capital, Author of Pitch Anything',
            roleAr: 'خبير التمويل والصفقات الكبرى ومؤلف "Pitch Anything"',
            sourceWork: 'Pitch Anything & Flip the Script',
            sourceWorkAr: 'كتابا "Pitch Anything" و "Flip the Script"',
            quote: 'Prizing is the core of high-stakes pitching: You are the prize, not the client. When you step into the room, they must audition for your time.',
            quoteAr: 'مبدأ الجائزة (Prizing) هو قلب المفاوضات الكبرى: أنت الجائزة ولست الباحث عن الصدقة. عندما تدخل الغرفة، دعهم يشعرون أن وقتك وخبرتك ثمينان.',
            synthesis: 'Klaff analyzes the neurobiology of the "crocodile brain". When you act needy or desperate to please, the counterpart classifies you as low-status and tunes out. When you own the Prize Frame, they lean in to win your approval.',
            synthesisAr: 'يحلل كلاف بيولوجيا "عقل التمساح" البدائي. حين تظهر بمظهر المحتاج للموافقة، يصنفك العقل كطرف ضعيف ويتجاهلك. وحين تمتلك إطار الجائزة بثقة راقية، يسعى الطرف الآخر لكسبك.',
            actionableDrill: 'Internalize the frame: "I am evaluating whether this company/client is worthy of my extraordinary expertise, work ethic, and strategic value."',
            actionableDrillAr: 'رسخ في عقلك الباطن: "أنا هنا لأقيّم بذكاء هل هذه الشركة أو العميل يستحقون خبراتي الاستثنائية وجهدي المخلص أم لا".'
          },
          {
            name: 'Brian Tracy',
            nameAr: 'برايان تريسي',
            role: 'Global Authority on Sales Psychology & Peak Performance',
            roleAr: 'المرجع العالمي في سيكولوجية البيع والأداء الفائق',
            sourceWork: 'The Psychology of Selling',
            sourceWorkAr: 'كتاب "سيكولوجية البيع"',
            quote: 'Your self-concept is the operating system of your performance. You can never outperform your own self-image.',
            quoteAr: 'مفهومك عن ذاتك (Self-Concept) هو نظام التشغيل الحاكم لأدائك. لا يمكنك أبداً أن تتجاوز ما تراه في قرارة نفسك عن استحقاقك.',
            synthesis: 'Tracy proves that top producers view themselves as trusted peer consultants and industry doctors, never as subordinate solicitors. This self-image unconsciously informs every posture and answer.',
            synthesisAr: 'يثبت تريسي أن كبار رواد الأعمال والمفاوضين يرون أنفسهم كاستشاريين أنداد وأطباء متخصصين، وليسوا مجرد موظفين يطلبون فرصة. هذه الرؤية تنعكس فوراً على كل إجابة.',
            actionableDrill: 'Write down your Sovereign Identity Statement: "I am a world-class strategic problem solver entrusted with creating massive, verifiable value."',
            actionableDrillAr: 'اكتب بيان هويتك السيادية: "أنا صاحب عقلية استراتيجية عالمية أحل أصعب المعضلات وأخلق قيمة حقيقية استثنائية بفضل الله".'
          }
        ],
        interviewApplication: 'In an interview, never sound like you are begging for a job. Treat the interview as a collaborative diagnostic meeting between two elite entities exploring mutual synergy.',
        interviewApplicationAr: 'في الانترفيو، إياك أن تظهر بمظهر المتوسل للوظيفة. تعامل مع المقابلة كجلسة تشخيصية رفيعة المستوى بين شريكين يبحثان إمكانية التعاون المثمر.'
      },
      {
        id: 'every-sale-is-the-same',
        title: 'The Axiom: "Every Sale Is The Same" & The Straight Line Syntax',
        titleAr: 'قاعدة: "كل بيعة هي نفس البيعة" ومسار الخط المستقيم الدقيق',
        videoTimestamp: '16:03 - 19:24 & 25:41 (London Keynote)',
        summary: 'Despite diverse prospect backgrounds, budgets, and industries, the psychological mechanism required to say "YES" is mathematically identical in every human brain. The sale starts at Open and ends at Close within strict boundary lines.',
        summaryAr: 'رغم اختلاف خلفيات العملاء وميزانياتهم ومجالاتهم، فإن الآلية العصبية والنفسية لاتخاذ قرار "نعم" متطابقة رياضياً في كل دماغ بشري. تبدأ البيعة من نقطة البداية (Open) وتنتهي عند الإغلاق (Close) بين حدين صارمين.',
        deepExplanation: `In 1988, Belfort realized why his rookie brokers were failing while he was closing 50%+ of calls. The brokers complained about "thousands of unique objections" and being constantly cut off. Jordan never got cut off because he maintained proactive control from second one.
He drew a thin straight line with an "X" on the left (the Open) and an "X" on the right (the Close). Above and below the line are boundaries. 
If the prospect goes off-topic into rambling (the weather, personal gossip, speculative doubts), you gracefully steer them back to the line. 
A "laydown sale" is a rare transaction where someone enters at a 10/10 certainty and closes with zero friction. But 95% of wealth is created by systematically guiding uncertain prospects down the line.`,
        deepExplanationAr: `في عام 1988، اكتشف بلفورت سر فشل المتدربين بينما كان يغلق أكثر من نصف صفقاته. كان المتدربون يشكون من "آلاف الاعتراضات المعقدة" ومقاطعة العملاء لهم. بينما بلفورت لم يكن يقاطعه أحد؛ لأنه كان يمسك بزمام التحكم الاستباقي من اللحظة الأولى.
رسم خطاً مستقيماً مع علامة (X) في البداية وعلامة (X) عند الإغلاق، وحول الخط حدود عليا وسفلى. 
إذا خرج العميل عن المسار في تفاصيل لا تخدم الصفقة، تعيده بلباقة إلى الخط.
"البيعة الجاهزة" (Laydown Sale) نادرة وتحدث لمن يأتي مقتنعاً بنسبة 10/10. لكن 95% من الثروات والنجاحات تُصنع بالقدرة على قيادة المترددين على طول الخط المستقيم حتى الإغلاق.`,
        keyInsights: [
          'If you are not controlling the encounter proactively, the prospect controls it reactively, and every sale spirals into chaos.',
          'Objections before the close indicate a failure of authority in the opening 4 seconds.',
          'Every deviation outside the boundary lines wastes time and bleeds emotional momentum.'
        ],
        keyInsightsAr: [
          'إذا لم تكن أنت من يقود المحادثة باستباقية، سيقودها الطرف الآخر بارتجالية، وتتحول الجلسة إلى فوضى عارمة.',
          'ظهور الاعتراضات الشرسة قبل عرض الحل دليل قاطع على خلل في فرض الهيبة والخبرة في أول 4 ثوانٍ.',
          'أي خروج غير مبرر خارج حدود الخط المستقيم يستنزف طاقة الإقناع ويبدد الزخم.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Architect of Straight Line Persuasion',
            roleAr: 'مهندس نظام الخط المستقيم',
            sourceWork: 'London Masterclass Keynote',
            sourceWorkAr: 'محاضرة لندن الرئيسية',
            quote: 'Every sale is the same. It is a straight line from open to close. You must take control so you can be proactive, not reactive.',
            quoteAr: 'كل بيعة هي نفس البيعة؛ خط مستقيم من البداية للإغلاق. يجب أن تمسك بزمام الحوار لتكون مبادراً وموجهاً، لا مجرد رد فعل.',
            synthesis: 'The syntax (order) of steps cannot be violated. You cannot present before intelligence gathering; you cannot ask for the order before building certainty.',
            synthesisAr: 'ترتيب الخطوات (Syntax) حتمي ولا يقبل التجاوز؛ فلا يجوز تقديم الحل قبل تشخيص المشكلة، ولا طلب الإغلاق قبل بناء اليقين.',
            actionableDrill: 'Map every meeting: 1. Introduction (Establish 3 qualities), 2. Discovery (Intelligence Gathering), 3. Transition, 4. Framing Presentation, 5. Close, 6. Looping.',
            actionableDrillAr: 'خطط لمقابلتك دائماً: 1. الافتتاح وفرض الخبرة، 2. الاستكشاف وجمع المعلومات، 3. جملة الانتقال، 4. العرض المركز، 5. طلب الإغلاق، 6. التكرار التراكمي (Looping).'
          },
          {
            name: 'Neil Rackham',
            nameAr: 'نيل راكهام',
            role: 'Author of SPIN Selling & Pioneer of Empirical B2B Research',
            roleAr: 'مؤلف "SPIN Selling" ومؤسس الأبحاث التجريبية للمبيعات الكبرى',
            sourceWork: 'SPIN Selling (35,000 Sales Calls Analyzed)',
            sourceWorkAr: 'كتاب "SPIN Selling" (تحليل 35,000 مكالمة بيعية)',
            quote: 'Top performers do not follow random whims; they follow an orderly progression of questions that guide the buyer to diagnose their own need.',
            quoteAr: 'كبار المنجزين لا يرتجلون بعشوائية؛ بل يتبعون تسلسلاً محكماً من الأسئلة يقود العميل لتشخيص احتياجه بنفسه.',
            synthesis: 'Rackham scientifically verified that large, complex sales adhere to an invariant sequence: Preliminaries -> Investigating -> Demonstrating Capabilities -> Obtaining Commitment.',
            synthesisAr: 'أثبت راكهام علمياً عبر آلاف الصفقات أن البيع الاحترافي يسير وفق تسلسل علمي ثابت: التمهيد -> التحري -> إظهار القدرات -> تحصيل الالتزام.',
            actionableDrill: 'Never answer a pricing question before establishing problem implication: "I will give you the exact numbers in a moment, but first let me ensure this solves your core bottleneck."',
            actionableDrillAr: 'إياك أن تسرد السعر قبل ترسيخ أبعاد المشكلة: "سأوضح لحضرتك التكلفة بدقة، لكن دعني أولاً أتأكد من قدرتنا على استئصال المشكلة من جذورها".'
          },
          {
            name: 'Chris Voss',
            nameAr: 'كريس فوس',
            role: 'Former Lead International Kidnapping Negotiator for the FBI',
            roleAr: 'رئيس مفاوضي الرهائن الدوليين السابق بالـ FBI',
            sourceWork: 'Never Split the Difference',
            sourceWorkAr: 'كتاب "Never Split the Difference"',
            quote: 'Negotiation is not an act of battle; it is a process of discovery. The goal is to uncover what your counterpart actually needs.',
            quoteAr: 'التفاوض ليس معركة حربية؛ بل هو رحلة اكتشاف واستكشاف. والهدف هو معرفة ما يحتاجه الطرف الآخر حقاً في أعماقه.',
            synthesis: 'Voss shows that keeping the conversation on track does not mean dominating the microphone; it means using calibrated questions to guide the other party along your strategic trajectory.',
            synthesisAr: 'يوضح فوس أن الإمساك بزمام الحوار لا يعني احتكار الكلام، بل توجيه الطرف الآخر عبر "الأسئلة المعايرة" التي تجعله يتحرك في مسارك باختياره.',
            actionableDrill: 'Use calibrated steering: "How can we address your current timeline without overextending your operational bandwidth?"',
            actionableDrillAr: 'استخدم الأسئلة الموجهة: "كيف نستطيع تحقيق أهدافكم في هذا التوقيت الزمني الحرج دون إرهاق فريق العمل لديكم؟"'
          }
        ],
        interviewApplication: 'When the interviewer asks an open-ended question, answer concisely, link it to strategic business ROI, and immediately ask a relevant question back to regain proactive control of the dialogue.',
        interviewApplicationAr: 'حين يطرح المحاور سؤالاً عاماً، أجب بتركيز وإيجاز واربطه بالعائد المالي والتشغيلي، ثم أتبعه بسؤال ذكي يعيدك إلى مقعد القيادة في الحوار.'
      },
      {
        id: 'first-4-seconds-rule',
        title: 'The First 4 Seconds Rule & The "Doctor Frame"',
        titleAr: 'قاعدة الـ 4 ثوانٍ الأولى وإطار "الطبيب الموثوق"',
        videoTimestamp: '22:28 - 25:41 (London Keynote) & 08:47 (Secret Sales Method)',
        summary: 'Within 4 seconds of entering a room or picking up a phone, human beings subconsciously judge whether to defer to you or dismiss you. You must project three traits: 1. Sharp as a tack, 2. Enthusiastic as hell (bottled), 3. Expert in your field.',
        summaryAr: 'خلال أول 4 ثوانٍ فقط من دخول الغرفة أو بدء المكالمة، يحكم العقل اللاواعي للطرف الآخر هل ينصت لك بإجلال أم يتجاهلك. يجب أن تعكس 3 صفات حاسمة: 1. ذكي ولماح كالسيف، 2. شغوف متوقد (شغف مضغوط وهادئ)، 3. خبير موثوق في مجالك كطبيب جراح.',
        deepExplanation: `Humans are biologically hardwired for rapid survival judgments. We judge books by their covers instantly. 
The three mandatory elements:
1. Sharp as a Tack: Mental agility, fast comprehension, zero fluff. They realize you won't waste a single second of their precious day.
2. Enthusiastic as Hell (Bottled Enthusiasm): Not hyperactive cheerleading or shouting, which looks amateur and desperate. Bottled enthusiasm is a coiled power beneath your voice, an electric confidence that what you have is breathtakingly valuable.
3. Expert in Your Field: The most critical trait by a country mile. Since early childhood, human beings are conditioned to defer to authority figures—primarily Doctors. When you visit a doctor, you don't interrupt them, you don't haggle over their prescription, and you answer their intimate diagnostic questions truthfully because you believe they have the cure to your pain.`,
        deepExplanationAr: `العقل البشري مبرمج بيولوجياً على التقييم الخاطف في الثواني الأولى لحماية نفسه.
الصفات الثلاث التي يجب ترسيخها فوراً:
1. ذكي ولماح (Sharp as a tack): سرعة بديهة، فهم فوري، وتركيز خالٍ من الرغي. يشعر العميل فوراً أن وقتك ووقته من ذهب.
2. شغوف متوقد (Bottled Enthusiasm): ليس صراخاً أو حماساً مصطنعاً كبائعي الأسواق الشعبية، بل "شغف مضغوط" في نبرتك كطاقة هادئة تشع بأن ما تحمله يغير قواعد اللعبة.
3. خبير وموثوق في مجالك (Expert in your field): أهم صفة على الإطلاق. منذ طفولتنا ونحن مبرمجون على احترام سلطة "الطبيب". حين تذهب للطبيب، لا تقاطعه، ولا تجادله في تذكرته الطبية، وتجيبه عن أسئلته المحرجة بمنتهى الصدق لأنك تثق أنه يحمل شفاء ألمك.`,
        keyInsights: [
          'If you do not establish expertise in 4 seconds, the prospect will cut you off, interrupt, and challenge your right to ask questions.',
          'Bottled enthusiasm can be conveyed in a whisper; it is defined by intensity and certainty, not volume.',
          'The Doctor Frame grants you the moral and professional authority to ask diagnostic questions and prescribe high-value solutions.'
        ],
        keyInsightsAr: [
          'إذا لم تفرض هيبة الخبير في أول 4 ثوانٍ، سيقاطعك العميل، ويتجاهل كلامك، ويستكثر عليك توجيه أي سؤال.',
          'الشغف المضغوط قد ينتقل حتى في الهمس الهادئ؛ العبرة باليقين الكامن وليس بعلو الصوت.',
          '"إطار الطبيب" يمنحك السلطة الأخلاقية والمهنية لطرح أدق الأسئلة وتقديم الروشتة الحتمية دون تردد.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Sales Trainer & Author',
            roleAr: 'مدرب المبيعات العالمي ومؤلف "طريق الذئب"',
            sourceWork: 'The Wolf of Wall Street’s Secret Sales Method',
            sourceWorkAr: 'أسرار مبيعات ذئب وول ستريت',
            quote: 'In the first 4 seconds you must be perceived as sharp as a tack, enthusiastic as hell, and an expert in your field. Once established, they defer to you.',
            quoteAr: 'في أول 4 ثوانٍ، يجب أن يراك الطرف الآخر حاد الذكاء، مفعماً بالشغف المضغوط، وخبيراً استثنائياً. حينها فقط سيسلم لك مقود الحوار.',
            synthesis: 'Belfort explains that 4 seconds is too short for complex words; perception is transmitted almost entirely through vocal pacing, micro-cadence, and posture.',
            synthesisAr: 'يوضح بلفورت أن 4 ثوانٍ لا تتسع لكلمات منمقة طويلة؛ بل تنطبع صورتك الذهنية فوراً عبر نبرة صوتك، إيقاع كلامك، وثبات حضورك.',
            actionableDrill: 'Practice entering the room with measured stride, steady eye contact, a warm micro-smile, and greeting with upward-rising professional tonality.' ,
            actionableDrillAr: 'تدرب على الدخول بخطوات واثقة موزونة، نظرة عين ثابتة هادئة، ابتسامة خفيفة تدل على الرضا الداخلي، وبدء الحديث بنبرة مهنية رنانة.'
          },
          {
            name: 'Robert Cialdini',
            nameAr: 'روبرت سيالديني',
            role: 'Regents Professor Emeritus of Psychology and Marketing',
            roleAr: 'أستاذ علم النفس والتسويق ورائد علم التأثير العالمي',
            sourceWork: 'Influence: The Psychology of Persuasion & Pre-Suasion',
            sourceWorkAr: 'كتابا "التأثير" و "ما قبل الإقناع"',
            quote: 'The Principle of Authority: When people perceive an individual as having genuine expertise and credible credentials, they willingly defer their critical skepticism.',
            quoteAr: 'مبدأ السلطة والخبرة: عندما يدرك الناس أن أمامهم خبيراً حقيقياً يمتلك المعرفة العميقة، يعطلون تلقائياً مقاومتهم وشكوكهم.',
            synthesis: 'Cialdini proved through decades of social experiments that authority cues (dress, vocabulary precision, diagnostic demeanor) cause people to bypass analytical resistance.',
            synthesisAr: 'أثبتت أبحاث سيالديني التجريبية أن إشارات السلطة العلمية (دقة المصطلحات، المظهر الرصين، أسلوب التشخيص) تجعل العميل يثق مباشرة بالحل.',
            actionableDrill: 'Incorporate instant authority signifiers: Frame your insights around empirical metrics, industry benchmarks, and proprietary frameworks.',
            actionableDrillAr: 'استخدم إشارات الخبرة الفورية: اربط كلامك بمؤشرات قياس واضحة، وأرقام السوق، وأطر عمل استراتيجية مجربة.'
          },
          {
            name: 'Dale Carnegie',
            nameAr: 'ديل كارنيجي',
            role: 'Pioneer of Human Relations',
            roleAr: 'رائد العلاقات الإنسانية والتأثير الشخصي',
            sourceWork: 'How to Win Friends and Influence People',
            sourceWorkAr: 'كتاب "كيف تكسب الأصدقاء وتؤثر في الناس"',
            quote: 'You can make more friends in two months by becoming interested in other people than you can in two years by trying to get other people interested in you.',
            quoteAr: 'يمكنك أن تكسب أصدقاء وشركاء في شهرين باهتمامك الحقيقي بهم، أكثر مما تكسبه في سنتين بمحاولة لفت انتباههم لنفسك.',
            synthesis: 'Carnegie’s insight balances authority: The expert who shows sincere, focused interest in the client’s predicament becomes irresistible and builds unshakeable rapport.',
            synthesisAr: 'يوازن كارنيجي مبدأ السلطة: الخبير المتمكن الذي يُظهر اهتماماً إنسانياً صادقاً بمعاناة العميل يصبح شخصاً لا يُقاوم ويؤسس لثقة دائمة.',
            actionableDrill: 'Listen with your entire body: Nod deliberately, lean in slightly, and eliminate all nervous fidgeting or glancing at clocks.',
            actionableDrillAr: 'أنصت بكل جوارحك: أومئ برأسك بوعي، مل بجذعك قليلاً للأمام باهتمام، وتخلص تماماً من التململ أو النظر في الساعة.'
          }
        ],
        interviewApplication: 'Walk into the interview room with erect posture, greet the committee with relaxed warmth, and in your first sentence communicate that you are intensely prepared and respect their time above all else.',
        interviewApplicationAr: 'ادخل المقابلة بقامة مستقيمة وهدوء يفيض سكينة، حيي اللجنة بابتسامة متزنة، وأوضح في جملتك الأولى أنك حضرت بكامل طاقتك تقديراً لقيمة وقتهم.'
      }
    ]
  },
  {
    id: 'module-2',
    number: 2,
    title: 'Intelligence Gathering, Active Listening & The "Sell Me This Pen" Paradigm',
    titleAr: 'جمع المعلومات الاستخبارية، الإنصات الفعّال وشفرة "بع لي هذا القلم"',
    tagline: 'Diagnosing the root pain points, avoiding the Grand Inquisitor trap, and the Straight Line Transition',
    taglineAr: 'تشخيص نقاط الألم الحقيقية، تجنب فخ المحقق الفض، وجملة الانتقال الذهبية',
    description: 'Transforming sales calls from feature-dumping monologues into surgical diagnostic consultations where the prospect feels understood to their core.',
    descriptionAr: 'تحويل الحوار من سرد عقيم لمزايا المنتج إلى استشارة تشخيصية جراحية يشعر فيها العميل أنك تفهمه أكثر مما يفهم نفسه.',
    iconName: 'Ear',
    topics: [
      {
        id: 'sell-me-this-pen',
        title: 'The Truth About "Sell Me This Pen": Why 99% of Salespeople Fail the Test',
        titleAr: 'الحقيقة حول "بع لي هذا القلم": لماذا يفشل 99% من البائعين في هذا الاختبار؟',
        videoTimestamp: '28:02 - 28:38 (London Keynote) & 00:00 - 01:45 (Secret Sales Method)',
        summary: 'Amateurs fail "Sell me this pen" by rambling about features (ink quality, gold clip, smooth writing). The test actually measures whether you diagnose if the person even uses or needs a pen, what their habits are, and when they last bought one.',
        summaryAr: 'يفشل الهواة في اختبار "بع لي هذا القلم" بالحديث عن مواصفات القلم ومظهره وحبره. الهدف الحقيقي من الاختبار هو معرفة هل تبدأ بالسؤال لتشخيص احتياج العميل وهل يكتب بالقلم أصلاً ومتى كانت آخر مرة اشترى فيها.',
        deepExplanation: `In The Wolf of Wall Street, the iconic scene demonstrates that people do not buy features; they buy solutions to immediate needs and relief from pain.
When handed a pen in an interview or sales test:
If you immediately launch into a pitch: "This is a fantastic pen, it writes upside down, it has a sleek ergonomic design..." you have failed.
The true closer asks: "Before I talk about the pen, how long have you been in the market for a high-quality writing instrument? What type of pen do you normally use when signing contracts? What matters most to you: prestige, reliability, or comfort?"
By asking diagnostic questions first, you disqualify non-buyers and discover the exact emotional hot-buttons required to tailor your eventual close.`,
        deepExplanationAr: `في المشهد الشهير، يُثبت بلفورت أن البشر لا يشترون المواصفات المجردة، بل يشترون حلولاً لاحتياجات حقيقية واستئصالاً لآلامهم.
حين يُطلب منك في أي مقابلة: "بع لي هذا القلم":
إذا بدأت فوراً بوصف القلم: "هذا قلم رائع ويكتب بسلاسة ومصنوع من المعدن الفاخر..." فأنت راسب تماماً.
المفاوض العبقري يسأل أولاً: "قبل أن أحدثك عن هذا القلم، هل تستخدم الأقلام عادة في توقيع العقود الرسمية أم لتدوين الملاحظات اليومية؟ وما الذي يهمك أكثر: هيبة المظهر أمام الشركاء أم راحة اليد وسرعة الكتابة؟"
بالسؤال أولاً، تكشف الدوافع النفسية التي ستستخدمها لاحقاً لربط القلم بحاجته الحقيقية.`,
        keyInsights: [
          '"Sell me this pen" is a diagnostic litmus test to see if you pitch blindly or seek to understand the buyer first.',
          'Never prescribe medication without conducting an examination; never present a solution without uncovering the underlying need.',
          'Features tell, but benefits and pain elimination sell.'
        ],
        keyInsightsAr: [
          'اختبار "بع لي هذا القلم" ليس استعراضاً للبلاغة، بل اختبار لمعرفة هل تتسرع كبائع هاوٍ أم تشخص كخبير محترف.',
          'إياك أن تصرف دواءً قبل الكشف الدقيق؛ وإياك أن تطرح حلاً قبل معرفة الوجع الحقيقي.',
          'المواصفات تخاطب المنطق، لكن القيمة واستئصال الألم هما من يحركان العواطف والمحفظة.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Creator of the Straight Line System',
            roleAr: 'مؤسس نظام الخط المستقيم',
            sourceWork: 'The Wolf of Wall Street Masterclass',
            sourceWorkAr: 'ماستر كلاس ذئب وول ستريت',
            quote: 'Sell me this pen is a test to see if you will start rambling about features and benefits, instead of finding out if the prospect even wants or needs a pen.',
            quoteAr: 'اختبار "بع لي هذا القلم" هو فخ ليروا هل ستبدأ بالثرثرة وسرد المزايا، أم ستسأل لتعرف هل الطرف الآخر يحتاج قلماً أصلاً وما الذي يهمه فيه.',
            synthesis: 'Belfort emphasizes that pitching without intelligence gathering breaks rapport, brands you as a high-pressure pest, and renders closing virtually impossible.',
            synthesisAr: 'يؤكد بلفورت أن تقديم العرض قبل جمع المعلومات يكسر التوافق النفسي فوراً، ويجعلك تبدو كبائع لحوح مستفز.',
            actionableDrill: 'When asked to pitch anything on the spot, take a 2-second pause, look directly into the interviewer’s eyes, and say: "To give you an honest answer, may I ask you two quick diagnostic questions?"',
            actionableDrillAr: 'حين يُطلب منك بيع أي شيء فوراً، توقف لثانيتين بثقة وقل: "لكي أكون أميناً معك وأقدم لك القيمة الحقيقية، هل تسمح لي بسؤالين تشخيصيين سريعين؟"'
          },
          {
            name: 'Daniel Pink',
            nameAr: 'دانيال بينك',
            role: 'Bestselling Author on Behavioral Science',
            roleAr: 'المفكر العالمي ومؤلف كتب العلوم السلوكية',
            sourceWork: 'To Sell Is Human: The Surprising Truth About Moving Others',
            sourceWorkAr: 'كتاب "أن تبيع هو إنساني"',
            quote: 'The ability to move others now rests on problem finding, not problem solving. Anyone can search for answers; elite persuaders uncover the unasked questions.',
            quoteAr: 'القدرة على التأثير في الآخرين تعتمد اليوم على "اكتشاف المشكلات" لا مجرد حلها. أي شخص يستطيع إيجاد الحلول؛ لكن المبدعين هم من يكشفون الجذور الخفية.',
            synthesis: 'Pink proves that buyers already have access to product information. They defer to closers who possess "Attunement" and "Clarity"—the ability to illuminate blind spots.',
            synthesisAr: 'يوضح بينك أن العملاء محاطون بالمعلومات في كل مكان، ولن يدفعوا لك إلا إذا أظهرت لهم زوايا خفية ومخاطر لم يكونوا منتبهين لها.',
            actionableDrill: 'Frame discovery around perspective shifts: "Most executives we advise focus on upfront license costs, but uncover that 80% of budget bleed is actually happening in onboarding drag. Where are you feeling that today?"',
            actionableDrillAr: 'اصنع نقلة في الرؤية: "أغلب القيادات يركزون على السعر المبدئي، لكنهم يكتشفون لاحقاً أن 80% من الهدر المالي يحدث في بطء التطبيق.. أين ترون ذلك لديكم؟"'
          },
          {
            name: 'Neil Rackham',
            nameAr: 'نيل راكهام',
            role: 'Author of SPIN Selling',
            roleAr: 'مؤلف "SPIN Selling"',
            quote: 'In major sales, the questions you ask are the single most powerful tool you possess. Amateurs ask about facts; masters ask about consequences.',
            quoteAr: 'في الصفقات الكبرى، الأسئلة التي تطرحها هي أقوى سلاح تملكه. الهواة يسألون عن معلومات سطحية، بينما المحترفون يسألون عن تداعيات المشكلة وأثرها المالي.',
            synthesis: 'Rackham’s Implication questions transform a minor irritation into an urgent, burning imperative that demands immediate capital allocation.',
            synthesisAr: 'توضح أسئلة التداعيات (Implication Questions) للعميل كيف أن تأجيل حل المشكلة يكلفه يومياً أضعاف أضعاف قيمة الحل الذي تقدمه.',
            actionableDrill: 'Deploy the Implication sequence: "If this operational friction continues for another two quarters, what impact will that have on your executive KPIs and board reporting?"',
            actionableDrillAr: 'اطرح سؤال التداعيات: "لو استمر هذا التعطيل التشغيلي لمدة ربعين سنويين قادمين، كيف سينعكس ذلك على أرباحكم وثقة مجلس الإدارة في النمو؟"'
          }
        ],
        interviewApplication: 'In an interview, when they ask "Why should we hire you?", pivot gracefully: "I can share my proven accomplishments, but may I first clarify: what is the single biggest operational headache your department must eliminate in the next 90 days?"',
        interviewApplicationAr: 'حين يسألونك في الانترفيو: "لماذا نوظفك؟"، أجب بذكاء سيادي: "يسعدني استعراض سجل نجاحاتي، ولكن هل تسمحون لي بمعرفة: ما هو التحدي التشغيلي أو المالي الأكبر الذي ترغبون في القضاء عليه خلال أول 90 يوماً؟"'
      },
      {
        id: 'intelligence-gathering-active-listening',
        title: 'Intelligence Gathering vs. The Grand Inquisitor: Active Listening & Micro-Feedback',
        titleAr: 'جمع المعلومات الاستخبارية ضد فخ المحقق الفض: الإنصات الفعال والتغذية الراجعة',
        videoTimestamp: '27:04 - 31:40 (London Keynote) & 13:04 - 15:05 (Secret Sales Method)',
        summary: 'Asking questions the wrong way makes you sound like a bureaucratic interrogator ("The Grand Inquisitor"), instantly shattering rapport. You must combine strategic questioning with empathetic tonality and dynamic micro-feedback ("Got it", "Uh-huh", "I totally hear you", expanding their answers).',
        summaryAr: 'طرح الأسئلة بأسلوب جاف يحولك إلى محقق فض وكريه، فيكسر التوافق النفسي فوراً. الاحتراف هو دمج الأسئلة الذكية بنبرة الاهتمام الإنساني والتغذية الراجعة الحية ("تمام، فهمتك"، "معك حق"، "مقدر جداً هذا العبء") وتوضيح إجاباتهم وإبراز عمقها.',
        deepExplanation: `Belfort highlights the critical difference:
The Amateur/Grand Inquisitor asks: "Where do you live? How much money do you make? What is your credit rating?" The prospect feels violated, defensive, and ready to hang up.
The Master Closer asks with warmth, care, and curiosity: "So, John, what is currently your biggest operational bottleneck—what is truly keeping you up at night?"
As the client answers, you lean in and offer conscious and unconscious feedback: "Uh-huh... Got it... Wow, I completely understand why that would be frustrating... In fact, that happens frequently when scaling across multiple markets..."
By clarifying and adding expert insight to their answer, the prospect says to themselves: "Damn, this person truly gets me. They know my business better than I do."`,
        deepExplanationAr: `يميز بلفورت بين أسلوبين:
الهاوي يطلق الأسئلة كالرصاص: "أين تسكن؟ كم ميزانيتك؟ ما هي أرباحك؟" فيشعر الطرف الآخر بالاستجواب وينغلق نفسياً.
المفاوض السيادي يسأل بنبرة الاهتمام والشغف الصادق: "يا أستاذ أحمد، ما هو التحدي الأكبر الذي يؤرقك تشغيلياً هذه الأيام ويشكل عبئاً حقيقياً؟"
وبينما يتحدث العميل، تقدم له تغذية راجعة واعية وغير واعية: "تمام.. فهمتك.. هذا أمر مقلق بالفعل ويستنزف الجهد.. وفي الحقيقة هذا يتكرر كثيراً للشركات في مرحلة التوسع الدولي..".
حين توضح إجابته وتضيف إليها بُعداً مهنياً، يقول العميل في سره: "يا له من إنسان عبقري! إنه يفهمني ويفهم معاناتي في العمق".`,
        keyInsights: [
          'When out of rapport, you cannot influence or persuade; questioning without active listening destroys rapport.',
          'Micro-affirmations ("Got it", "Uh-huh", "I hear you") keep the counterpart’s subconscious mind engaged and validated.',
          'Show mastery by clarifying and elevating their answer: demonstrate that you understand their problem with higher clarity than they do.'
        ],
        keyInsightsAr: [
          'حين ينقطع التوافق والوئام النفسي (Out of Rapport)، يستحيل الإقناع؛ والاستجواب دون إنصات يقتل الوئام.',
          'الإيماءات الصوتية والجسدية الدقيقة تبقي عقل الطرف الآخر مطمئناً ومنفتحاً للحديث دون حذر.',
          'أظهر عبقريتك بإعادة صياغة مشكلته بأفق أوسع: اجعله يرى أنك استوعبت قضيته بدقة تفوق استيعابه هو لها.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Straight Line System Creator',
            roleAr: 'مؤسس نظام الخط المستقيم',
            sourceWork: 'London Live Seminar',
            sourceWorkAr: 'ندوة لندن الحية',
            quote: 'You ask questions and build rapport simultaneously. How? Through active listening. You give them back energy—those little ahas, got its, and clarifying their answers.',
            quoteAr: 'أنت تطرح الأسئلة وتبني التوافق النفسي في نفس اللحظة. كيف؟ عبر الإنصات الفعّال وإعادة الطاقة إليهم، وتأكيد الفهم وتعميق إجاباتهم.',
            synthesis: 'Belfort demonstrates that intelligence gathering has two purposes: 1. Disqualifying non-buyers so you don’t waste 30 minutes, 2. Gathering the specific emotional ammunition needed for the close.',
            synthesisAr: 'يوضح بلفورت أن جمع المعلومات له هدفان: 1. استبعاد من لا يناسبهم الحل فوراً لتوفير الوقت، 2. جمع "الذخيرة الشعورية" اللازمة للإغلاق لاحقاً.',
            actionableDrill: 'Record yourself asking 5 diagnostic questions. Ensure your voice drops at the end of statements to project calm authority, and rises during caring inquiries.' ,
            actionableDrillAr: 'سجل لنفسك وأنت تطرح 5 أسئلة استكشافية. تأكد أن نبرتك تهدأ في نهايات الجمل لتمنح شعوراً بالهيبة، وترتفع بدفء في أسئلة الاهتمام.'
          },
          {
            name: 'Chris Voss',
            nameAr: 'كريس فوس',
            role: 'Hostage Negotiator & Founder of The Black Swan Group',
            roleAr: 'مفاوض الرهائن ومؤسس مجموعة "البجعة السوداء"',
            sourceWork: 'Never Split the Difference',
            sourceWorkAr: 'كتاب "Never Split the Difference"',
            quote: 'Tactical Empathy and Mirroring: Repeat the last one to three words your counterpart said with an upward inflection. It forces them to elaborate without feeling interrogated.',
            quoteAr: 'التعاطف التكتيكي وتقنية المرآة (Mirroring): كرر آخر كلمتين أو ثلاث قالها الطرف الآخر بنبرة استفهامية؛ فتجعله يسترسل ويكشف أسراره دون أن يشعر بأي ضغط.',
            synthesis: 'Voss proves that mirroring and labeling ("It seems like market instability in Asia is creating hesitation around your expansion") disarms defensiveness and uncovers hidden truth.',
            synthesisAr: 'يثبت فوس أن وضع الملصقات الشعورية (Labeling) مثل: "يبدو أن تقلبات السوق تسبب لكم قلقاً بالغاً في خطة التوسع" يذيب الحواجز النفسية ويظهر الدوافع الدفينة.',
            actionableDrill: 'When the interviewer mentions a challenge, mirror the last words: "Operational friction?" and pause. Wait silently for them to fill the void.',
            actionableDrillAr: 'حين يذكر المحاور أو العميل عقبة معينة، كرر آخر كلمتين: "تعطيل تشغيلي؟" ثم اصمت تماماً ليدعوك إلى تفاصيل أعمق.'
          },
          {
            name: 'Jeb Blount',
            nameAr: 'جيب بلونت',
            role: 'CEO of Sales Gravy & Global Sales Thought Leader',
            roleAr: 'الرئيس التنفيذي لـ Sales Gravy وخبير المبيعات الدولي',
            sourceWork: 'Inked & Objections',
            sourceWorkAr: 'كتابا "Inked" و "Objections"',
            quote: 'Active listening requires emotional discipline. You must silence your own internal chatter and resist the urge to pitch before the complete picture is exposed.',
            quoteAr: 'الإنصات الفعّال يتطلب انضباطاً شعورياً فائقاً. يجب أن تسكت صوتك الداخلي وتقاوم شهوة التحدث وعرض الحلول قبل أن تكتمل الصورة التشخيصية أمامك.',
            synthesis: 'Blount emphasizes that people buy from those who listen deeply because deep listening confers psychological validation—a rare and deeply craved experience.',
            synthesisAr: 'يؤكد بلونت أن العملاء يوقعون العقود مع من ينصت إليهم بعمق؛ لأن الإنصات الصادق يمنح الإنسان قيمة واعترافاً نفسياً نادراً في عالم مليء بالضجيج.',
            actionableDrill: 'Implement the 3-Second Rule: After the prospect finishes speaking, count "one-one-thousand, two-one-thousand, three-one-thousand" in your mind before responding.',
            actionableDrillAr: 'طبق قاعدة الـ 3 ثوانٍ: بعد أن ينهي الطرف الآخر جملته، عد في سرك "واحد، اثنان، ثلاثة" بهدوء قبل أن تنطق لتوحي بالعمق والرزانة.'
          }
        ],
        interviewApplication: 'In an interview, take notes when the executives speak. Mirror their specific vocabulary and industry pain points in your answers to prove absolute alignment.',
        interviewApplicationAr: 'في المقابلة، دون ملاحظات سريعة أثناء حديث اللجنة، واستخدم نفس مصطلحاتهم وكلماتهم المفتاحية في إجابتك لتثبت التناغم الفكري الكامل.'
      },
      {
        id: 'straight-line-transition',
        title: 'The Golden Pivot: The Straight Line Transition',
        titleAr: 'جملة الانتقال الذهبية: التحول السلس من التشخيص إلى العرض',
        videoTimestamp: '46:42 - 47:39 (London Keynote) & 22:15 - 23:03 (Secret Sales Method)',
        summary: 'Once you possess complete diagnostic intelligence, you execute the Straight Line Transition: "Well, John, based on everything you just said to me, this program is a perfect fit for you. Let me tell you why..." This closes the discovery phase and opens the presentation.',
        summaryAr: 'بمجرد استيفاء معلومات التشخيص والتأكد من ملاءمة الحل، تطبق جملة الانتقال: "حسناً يا أستاذ أحمد، بناءً على كل ما شاركته معي للتو، فإن هذا الحل هو التطابق المثالي لاحتياجكم.. دعني أوضح لك السبب بالتحديد..". تغلق هذه الجملة باب الاستكشاف وتفتح باب العرض المقنع.',
        deepExplanation: `Most sales conversations wander aimlessly because salespeople don't know how to transition from informal questioning into their structured presentation without feeling awkward.
The Straight Line Transition achieves three psychological imperatives:
1. It validates the prospect: "Based on everything you just said to me" confirms that the recommendation is custom-engineered to their specific stated needs, not a generic brochure pitch.
2. It states definitive certainty: "is a perfect fit for you"—delivered with grounded certainty.
3. It triggers irresistible curiosity: "Let me tell you why..." followed by a slight lowering of the voice, signaling an exclusive, tailored revelation.
If the prospect is NOT qualified, you transition out: "Honestly, Jim, based on what you said, this is not the right fit for you today, and I won't waste your time. Let me direct you to where you can get immediate help." This reinforces supreme integrity.`,
        deepExplanationAr: `تضيع أغلب المقابلات لأن البائع لا يعرف كيف ينتقل بسلاسة من جمع المعلومات إلى عرض إمكانياته.
جملة الانتقال الذهبية تحقق ثلاثة أهداف نفسية كبرى:
1. تأكيد الإنصات: "بناءً على كل ما شاركته معي للتو" تثبت للعميل أنك لا تلقي خطبة عامة، بل تصمم حلاً مخصوصاً لما ذكره بلسانه.
2. ترسيخ اليقين: "هو التطابق المثالي والمباشر لما تبحثون عنه" بنبرة ثقة هادئة وحازمة.
3. إشعال الفضول: "ودعني أوضح لحضرتك السبب وراء ذلك بالتحديد.." مع خفض النبرة قليلاً للإيحاء بالحصرية والسر المهني.
أما إذا لم يكن العميل مناسباً، فإن الخبير ينسحب بأمانة: "بكل أمانة ومصداقية، الحل الحالي لا يطابق هدفكم تماماً، ولن أسمح لنفسي بإضاعة وقتكم، وسأرشدكم لمن يقدم هذا التخصص". هذا التصرف يرفع قيمتك إلى عنان السماء.`,
        keyInsights: [
          'The transition is the bridge that links buyer pain to your proprietary prescription.',
          'Always use the exact phrase: "Based on everything you just said to me..." to prove active listening.',
          'Willingness to disqualify builds more authority than desperate eagerness to close anyone.'
        ],
        keyInsightsAr: [
          'جملة الانتقال هي الجسر المحكم الذي يربط وجع العميل بالروشتة الحصرية التي تحملها.',
          'استخدم دائماً عبارة: "بناءً على ما أوضحته لي بدقة..." لتثبت احترامك لكل ما قاله.',
          'الاستعداد للاعتذار عن استكمال الصفقة لعدم الملاءمة يعزز هيبتك ومصداقيتك أضعاف محاولة إقناع أي شخص بأي ثمن.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Straight Line Persuasion Creator',
            roleAr: 'مؤسس نظام الخط المستقيم',
            sourceWork: 'London Seminar & Way of the Wolf',
            sourceWorkAr: 'ندوة لندن الحية وطريق الذئب',
            quote: 'Based on everything you said to me, this is a perfect fit for you. Let me tell you why. That let me tell you why ends your transition and begins your presentation.',
            quoteAr: 'بناءً على كل ما ذكرته لي، هذا البرنامج هو التطابق المثالي لكم. دعني أخبرك بالسبب. عبارة "دعني أخبرك بالسبب" تنهي الاستكشاف وتبدأ العرض بقوة.',
            synthesis: 'Belfort teaches that tonality on this phrase must be quiet, authoritative, and filled with mystery and intrigue, drawing the client in physically.',
            synthesisAr: 'يعلمنا بلفورت أن نبرة هذه الجملة يجب أن تكون خفيضة ومثيرة للاهتمام والتشويق، مما يجعل العميل يقترب بأذنيه متلهفاً لسماع الحل.',
            actionableDrill: 'Practice speaking the transition into a voice recorder until the rhythm is effortless and sounds like a doctor delivering a definitive diagnosis.',
            actionableDrillAr: 'سجل جملة الانتقال 10 مرات متتالية حتى تخرج بانسيابية كاملة كنبرة استشاري رفيع المستوى يقدم خلاصة خبرته.'
          },
          {
            name: 'Oren Klaff',
            nameAr: 'أورين كلاف',
            role: 'Author of Flip the Script',
            roleAr: 'مؤلف "Flip the Script"',
            quote: 'The Buyer’s Formula: People hate being pitched, but they love discovering that a solution is their own idea. Your transition must feel like the natural culmination of logic.',
            quoteAr: 'معادلة العميل: الناس يكرهون أن يُباع لهم شيء، لكنهم يعشقون الشعور بأن الحل هو فكرتهم واختيارهم. انتقالك يجب أن يبدو كخلاصة بديهية للمنطق السليم.',
            synthesis: 'Klaff emphasizes eliminating "pushing" energy. The transition must feel as though the client’s own stated reality pulled the solution into existence.',
            synthesisAr: 'يحذر كلاف من طاقة الضغط أو الإلحاح؛ يجب أن يبدو الانتقال وكأن اعترافات العميل السابقة هي التي فرضت الحل فرداً طبيعياً.',
            actionableDrill: 'Use the consultative bridge: "Looking at the numbers you just walked me through, there is really only one strategic trajectory that protects your margins. Let’s look at it."',
            actionableDrillAr: 'استخدم الجسر الاستشاري: "بمراجعة الأرقام التي استعرضناها معاً، لا يوجد سوى مسار استراتيجي واحد يضمن حماية هوامش أرباحكم.. دعنا نلقي نظرة عليه".'
          },
          {
            name: 'Brian Tracy',
            nameAr: 'برايان تريسي',
            role: 'Sales Performance Legend',
            roleAr: 'أسطورة التدريب والمبيعات الدولية',
            sourceWork: 'Advanced Selling Strategies',
            sourceWorkAr: 'كتاب "استراتيجيات البيع المتقدمة"',
            quote: 'The professional transition shifts the dynamic from interrogation to partnership. You are now stepping to the same side of the table to solve the problem together.',
            quoteAr: 'الانتقال المهني يحول العلاقة من استجواب إلى شراكة استراتيجية. أنت الآن تنتقل لتجلس في نفس الجانب من الطاولة لتواجها المشكلة معاً.',
            synthesis: 'Tracy points out that an abrupt pitch triggers defensiveness; a structured, polite transition maintains psychological safety and deepens the bond.',
            synthesisAr: 'يوضح تريسي أن الانتقال المفاجئ يثير حذر المشتري؛ بينما الانتقال الممنهج يحافظ على الأمان النفسي ويوثق الرابطة المهنية.',
            actionableDrill: 'Anchor with permission: "...with your permission, let’s explore how this directly addresses your two primary criteria."',
            actionableDrillAr: 'اطلب الإذن بأدب الكبار: "...إذا سمحت لي، دعنا نستعرض كيف يحل هذا النموذج بالتحديد النقطتين اللتين تشكلان أولويتكم القصوى".'
          }
        ],
        interviewApplication: 'In your interview, pivot smoothly: "Based on the growth targets and market expansion you just described, the strategic initiatives I led at my previous enterprise align directly with your objectives. Let me show you how we executed that..."',
        interviewApplicationAr: 'في المقابلة، انتقل باحترافية: "بناءً على أهداف التوسع التي شرحتموها للتو، فإن المبادرات التي قدتها سابقاً تنطبق بدقة على خطتكم القادمة.. دعوني أوضح لكم كيف نفذنا ذلك وحققنا نمواً استثنائياً..."'
      }
    ]
  },
  {
    id: 'module-3',
    number: 3,
    title: 'The Three 10s & Safe-Cracking Combination: Transference of Certainty',
    titleAr: 'عناصر الـ 10 الثلاثة وشفرة فتح الخزنة: نقل طاقة اليقين',
    videoTimestamp: '37:35 - 45:50 (London Keynote) & 23:35 - 28:28 (Secret Sales Method)',
    tagline: 'Logical vs. Emotional Certainty, The 3 Numbers in the Human Safe, and Objections as Smoke Screens',
    taglineAr: 'اليقين المنطقي مقابل اليقين الشعوري، الأرقام الثلاثة في خزنة العقل، والاعتراضات كستائر دخان',
    description: 'Understanding the mathematical certainty required for any human being to buy or hire, and why people hide behind objections rather than telling you the truth.',
    descriptionAr: 'فهم المنظومة الدقيقة التي تجعل العقل يتخذ قرار الشراء أو التوظيف، ولماذا يلجأ الناس للاعتراضات الواهية كستائر دخان بدلاً من مصارحتك بالشك الداخلي.',
    iconName: 'Lock',
    topics: [
      {
        id: 'transference-of-certainty',
        title: 'The Transference of Emotion: The 1-to-10 Certainty Scale (Logical vs. Emotional)',
        titleAr: 'نقل المشاعر: مقياس اليقين من 1 إلى 10 (اليقين المنطقي مقابل اليقين العاطفي)',
        videoTimestamp: '37:54 - 40:15 & 1:00:04 - 1:04:48 (London Keynote)',
        summary: 'At its highest level, persuasion is the transference of certainty on a scale from 1 (thinks it is garbage) to 10 (absolute conviction). Furthermore, certainty must be both Logical (empirical data, airtight ROI, cost-benefit) and Emotional (future-pacing, gut feeling, visual relief).',
        summaryAr: 'البيع والتأثير في قمتهما هما نقل لطاقة اليقين على مقياس من 1 (يرى العرض سيئاً وخطيراً) إلى 10 (يقين مطلق وراسخ). واليقين نوعان: منطقي (أرقام، براهين، دراسات جدوى محكمة) وعاطفي (تخيل المستقبل، راحة نفسية، أمان داخلي).',
        deepExplanation: `Prospects enter the interaction at various levels of certainty (usually between 3 and 6). Your job is to elevate them to a 10.
There are two distinct types of certainty:
1. Logical Certainty: Appeals to the intellectual, conscious brain. The numbers make sense, the cost-benefit ratio is heavily weighted in their favor, the case is airtight. Logical certainty quiets down the counterpart’s internal "BS detector". If you don't build logical certainty first, emotional attempts will trigger alarm bells.
2. Emotional Certainty: Appeals to the subconscious gut. You paint a vivid picture of how they will feel 6 months from now after their pain is permanently gone and they are celebrating success with their peers.
Logical certainty allows them to justify the decision to others (spouses, board members, accountants); emotional certainty is what actually compels them to sign and pull the trigger.`,
        deepExplanationAr: `يدخل العميل المقابلة عادة بدرجة يقين منخفضة (بين 3 و6). ومهمتك قيادته حتى يصل إلى درجة 10/10.
واليقين ينقسم لشقين حاسمين:
1. اليقين المنطقي (Logical Certainty): يخاطب العقل التحليلي الواعي. الأرقام متطابقة، دراسة الجدوى رابحة، والعرض متماسك خالٍ من الثغرات. اليقين المنطقي يُسكت "رادار كشف الزيف" لدى المشتري. فإذا حاولت إثارة عواطفه دون منطق متين، سيرفضك عقله فوراً.
2. اليقين العاطفي (Emotional Certainty): يخاطب الوجدان والحدس. ترسم له صورة بصرية حية لما سيكون عليه حاله ونجاحه بعد 6 أشهر حين يتخلص من الأزمة ويحتفل مع شركائه.
اليقين المنطقي يمنحه الحجة التي يبرر بها قراره أمام مجلس الإدارة أو المحاسب، بينما اليقين العاطفي هو المحرك السري الذي يجعله يمد يده ليوقع العقد دون تردد.`,
        keyInsights: [
          'Logical certainty must precede emotional certainty; logic silences skepticism, freeing the emotions to take action.',
          'A prospect at an 8 or 9 will still hit you with objections; only reaching close to a 10 unlocks the decision.',
          'Future pacing is the ultimate vehicle for emotional certainty: walk them mentally through the day of triumph.'
        ],
        keyInsightsAr: [
          'اليقين المنطقي يجب أن يسبق العاطفي دائماً؛ فالمنطق يحيد الشكوك ويفتح الباب للعاطفة لتتحرك بأمان.',
          'العميل عند درجة 7 أو 8 سيظل يقاوم ويتردد؛ الوصول لرقم 10 هو فقط ما يفتح الخزنة.',
          'الإسقاط المستقبلي (Future Pacing) هو أعظم أدوات اليقين العاطفي: اجعله يعيش شعور الانتصار قبل أن يدفع جنيهاً واحداً.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Straight Line Persuasion Creator',
            roleAr: 'مؤسس نظام الخط المستقيم',
            sourceWork: 'London Live Seminar',
            sourceWorkAr: 'ندوة لندن الحية',
            quote: 'An airtight logical case frees up the mind to be moved emotionally, and gives the buyer the comfort that they can justify their decision to others.',
            quoteAr: 'الحجة المنطقية المحكمة تحرر العقل من قيود الخوف ليتحرك عاطفياً، وتمنح المشتري الراحة التامة في تبرير قراره أمام العالم.',
            synthesis: 'Belfort demonstrates that front-loading logic without tonality makes you sound like a robot; combining logic with rising emotional tonality creates unstoppable persuasion.',
            synthesisAr: 'يوضح بلفورت أن المنطق البارد وحده يجعلك تبدو كآلة جافة؛ لكن دمج الأرقام الدقيقة بنبرة الثقة والحرارة يصنع سحراً لا يقاوم.',
            actionableDrill: 'Structure your pitch: First, present the 3 undeniable logical proof points. Second, future-pace the relief: "Imagine walking into the board meeting 90 days from now with this system running flawlessly..."',
            actionableDrillAr: 'رتب عرضك: أولاً، استعرض 3 براهين رقمية قاطعة. ثانياً، اصنع الإسقاط المستقبلي: "تخيل نفسك تدخل اجتماع مجلس الإدارة بعد 90 يوماً وتلك المنظومة تعمل بأعلى كفاءة..."'
          },
          {
            name: 'Robert Cialdini',
            nameAr: 'روبرت سيالديني',
            role: 'Author of Influence',
            roleAr: 'مؤلف "علم التأثير"',
            quote: 'The Principle of Consistency: People align with commitments they have previously voiced. When you gain logical micro-agreements, the emotional close is an act of identity consistency.',
            quoteAr: 'مبدأ الالتزام والاتساق: يحرص الناس على أن تكون أفعالهم متسقة مع ما وافقوا عليه سابقاً. حين تكسب موافقاتهم المنطقية المتتالية، يصبح التوقيع أمراً حتمياً لاحترام ذواتهم.',
            synthesis: 'Cialdini shows that getting the client to agree that the logic is airtight traps their self-image; rejecting the deal would make them feel irrational.',
            synthesisAr: 'يثبت سيالديني أن انتزاع موافقة العميل على منطقية كل نقطة خطوة بخطوة يجعله يشعر أن التراجع عن الشراء تصرف غير عقلاني يناقض وعيه.',
            actionableDrill: 'Use micro-commitment tie-downs: "Does this cost-saving architecture make clear financial sense so far?"',
            actionableDrillAr: 'استخدم أسئلة الربط المنطقية: "هل تتفق معي أن هذه الهيكلية توفر هدراً مالياً واضحاً حتى هذه النقطة؟"'
          },
          {
            name: 'Oren Klaff',
            nameAr: 'أورين كلاف',
            role: 'Venture Financier & Author',
            roleAr: 'خبير التمويل ومؤلف كتب الصفقات',
            sourceWork: 'Pitch Anything',
            sourceWorkAr: 'كتاب "Pitch Anything"',
            quote: 'The crocodile brain processes survival and emotion; the neocortex processes logic. You must feed the croc simple, safe contrast before the neocortex will compute.',
            quoteAr: 'العقل البدائي يعالج مشاعر الأمان والبقاء، بينما القشرة الدماغية تحلل المنطق. يجب أن تطمئن العقل البدائي أولاً قبل أن تتوقع منه قبول الحسابات المعقدة.',
            synthesis: 'Klaff proves that emotional comfort is the gatekeeper to logical contemplation. If they sense danger or manipulation, their brain shuts down.',
            synthesisAr: 'يبرهن كلاف على أن الأمان النفسي هو الحارس للعقل الواعي؛ فإذا شعر الطرف الآخر بأي تلاعب أو غموض، يغلق دماغه تماماً.',
            actionableDrill: 'Lead with visual simplicity: Show high contrast between their current costly pain and your streamlined solution before presenting spreadsheets.',
            actionableDrillAr: 'ابدأ بالوضوح البصري المباشر: أظهر التباين الحاد بين نزيف الخسائر الحالية وبين استقرار الحل الجديد قبل الغوص في الجداول.'
          }
        ],
        interviewApplication: 'Provide hard quantitative metrics for your past accomplishments (logical certainty: "increased revenue by 34%"), then describe your work ethic and dedication to the team’s peace of mind (emotional certainty).',
        interviewApplicationAr: 'قدم أرقاماً دقيقة وموثقة لإنجازاتك السابقة (يقين منطقي: "رفعت المبيعات بنسبة 34% وخفضت التكلفة 18%")، ثم صف روح المسؤولية وإخلاصك في العمل (يقين عاطفي).'
      },
      {
        id: 'the-three-tens-combination',
        title: 'The Italian Job & The Three 10s: Cracking the Human Buying Safe',
        titleAr: 'فيلم "المهمة الإيطالية" والأرقام الثلاثة: فك شفرة خزنة القرار البشري',
        videoTimestamp: '44:05 - 45:50 (London Keynote) & 27:42 - 28:28 (Secret Sales Method)',
        summary: 'Closing a deal or acing an interview is identical to a master safe-cracker opening a combination vault. The human mind requires three numbers to align at a 10/10 level: 1. They must LOVE the Product/Offer, 2. They must TRUST and connect with YOU, 3. They must TRUST the Company standing behind it.',
        summaryAr: 'إغلاق الصفقة أو اجتياز المقابلة يماثل تماماً خبير فتح الخزائن في فيلم The Italian Job. خزنة العقل تتطلب محاذاة ثلاثة أرقام عند درجة 10/10: 1. أن يعشق المنتج أو الحل، 2. أن يثق فيك شخصياً ويستريح لك، 3. أن يثق في الشركة أو المؤسسة التي تقف خلفك.',
        deepExplanation: `In The Italian Job, the safe-cracker spins the dial: Click (first number), Click (second number), Click (third number), then pulls down the handle. If all numbers match, the vault swings open effortlessly. If even one number is off, the safe remains locked.
When you ask for the order (pulling the handle):
1. The First 10 (The Product / The Idea): They must believe this is the single best solution available, worth far more than the price, and perfectly fitted to their need.
2. The Second 10 (You, the Person): Even if they love the product, if they suspect you are slippery, selfish, or insincere, they will NOT buy from you. They will find someone else they trust to buy the same product!
3. The Third 10 (The Company / Track Record): If they love you and the product, but believe the company has terrible customer service, is financially unstable, or dishonest, they will hold back.
If any of these three numbers is below a 7, the safe remains shut.`,
        deepExplanationAr: `في فيلم "المهمة الإيطالية"، يضع خبير الخزائن أذنه على القفل ويدير القرص: تكة (الرقم الأول)، تكة (الرقم الثاني)، تكة (الرقم الثالث)، ثم يسحب المقبض لتفتح الخزنة. لو كان هناك رقم واحد ناقصاً، تظل الخزنة مغلقة بإحكام.
حين تطلب توقيع العقد أو العرض (سحب المقبض):
1. الرقم الأول (المنتج / الحل): يجب أن يرى في قرارة نفسه أن هذا هو الحل الأمثل في السوق وقيمته تتجاوز سعره بمراحل.
2. الرقم الثاني (أنت شخصياً): حتى لو عشق المنتج، إذا شعر أنك مراوغ أو غير أمين، فلن يشتري منك أبداً! بل سيبحث عن بائع آخر يثق فيه ليشتري منه نفس المنتج!
3. الرقم الثالث (الشركة / المظلة المؤسسية): لو وثق فيك وفي المنتج، لكنه يخشى أن الشركة ضعيفة في خدمة ما بعد البيع أو قد تفلس، فسيمتنع عن التوقيع.
إذا هبط أي رقم من هذه الثلاثة عن مستوى اليقين المرتفع، تظل الخزنة مغلقة ولن تتم الصفقة.`,
        keyInsights: [
          'People do not buy from individuals they do not trust, unless they are in extreme, desperate survival pain.',
          'If a prospect loves your offer but disappears, you failed to solidify trust in yourself or your company’s reliability.',
          'In an interview: 1. Your skills match the job (Product), 2. They like and trust your character (You), 3. They believe you will elevate the company’s standing (Company).'
        ],
        keyInsightsAr: [
          'البشر لا يتعاملون مع من لا يثقون فيهم، إلا في حالات الألم الحاد والاضطرار الأعمى.',
          'إذا أثنى العميل على عرضك ثم اختفى، فالخلل يكمن في عدم اكتمال ثقته في شخصك أو في التزام شركتك.',
          'في الانترفيو: 1. مهاراتك تطابق المنصب (المنتج)، 2. يثقون في أمانتك وشخصيتك ونزاهتك (أنت)، 3. يؤمنون أنك ستكون إضافة نوعية لسمعة الشركة (الشركة).'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Author & Master Closer',
            roleAr: 'المحاضر العالمي وصاحب النظام',
            sourceWork: 'London Keynote & The Italian Job Metaphor',
            sourceWorkAr: 'محاضرة لندن ومجاز الخزنة الإيطالية',
            quote: 'In the case of the human mind, you got three numbers: They must love the product, they must trust and connect with you, and they must trust the company behind it. Pull down the lock, and the safe opens.',
            quoteAr: 'في خزنة العقل البشري، لديك 3 أرقام: أن يحبوا المنتج، ويثقوا فيك شخصياً، ويثقوا في الشركة الضامنة. حينها تسحب المقبض، فتفتح الخزنة تلقائياً.',
            synthesis: 'Belfort emphasizes that when hitting a roadblock, you never argue about the objection. You diagnose which of the Three 10s is weak, and loop back to raise that specific number.',
            synthesisAr: 'يوضح بلفورت أنك حين تواجه ممانعة، لا تجادل في العذر الظاهر، بل تشخص أي رقم من الثلاثة ما زال ضعيفاً، وتعود لترفع درجته باقتدار.',
            actionableDrill: 'Before every close, audit your Three 10s: Have I proven the product? Have I established my integrity? Have I validated the company’s reputation?' ,
            actionableDrillAr: 'قبل طلب الإغلاق، راجع في ذهنك: هل أثبتت قوة الحل؟ هل رسخت ثقتهم في نزاهتي؟ هل برهنت على قوة ومصداقية المؤسسة؟'
          },
          {
            name: 'Brian Tracy',
            nameAr: 'برايان تريسي',
            role: 'Master Sales Trainer',
            roleAr: 'مدرب المبيعات العالمي',
            sourceWork: 'The Psychology of Selling',
            sourceWorkAr: 'كتاب "سيكولوجية البيع"',
            quote: 'The Friendship Factor: A client will never buy from you until they are convinced that you are their friend and acting in their best long-term interest.',
            quoteAr: 'عامل الصداقة والولاء: لن يشتري منك أي عميل حتى يتأكد تماماً أنك حريص على مصلحته العليا كما يحرص الصديق المخلص.',
            synthesis: 'Tracy proves that the "Trust in You" 10 is the emotional catalyst. When personal trust is absolute, skepticism regarding product minor flaws dissolves.',
            synthesisAr: 'يثبت تريسي أن "الثقة في شخصك" هي الشرارة الكبرى؛ فحين تكون الثقة الشخصية تامة، يتجاوز العميل تلقائياً عن أي تفاصيل ثانوية.',
            actionableDrill: 'Express long-term relationship commitment: "I don’t get rich on a single deal; I only succeed if you are thriving 3 years from now and telling everyone in your network about us."',
            actionableDrillAr: 'أكد التزام الشراكة طويلة الأمد: "أنا لا أبحث عن صفقة عابرة؛ نجاحي الحقيقي لا يتحقق إلا إذا كنت حضرتك في قمة النجاح بعد 3 سنوات وترشحنا لشركائك بكل فخر".'
          },
          {
            name: 'Dale Carnegie',
            nameAr: 'ديل كارنيجي',
            role: 'Father of Modern Interpersonal Skills',
            roleAr: 'رائد مهارات التأثير والتواصل الإنساني',
            sourceWork: 'How to Win Friends and Influence People',
            sourceWorkAr: 'كتاب "كيف تؤثر في الناس وتكسب الأصدقاء"',
            quote: 'Trust is not built by impressing people with your cleverness, but by showing genuine, unwavering integrity and keeping every promise you make.',
            quoteAr: 'الثقة لا تُبنى باستعراض الدهاء والذكاء، بل بإظهار النزاهة الراسخة والوفاء التام بكل وعد تقطعه على نفسك مهما كان صغيراً.',
            synthesis: 'Carnegie teaches that humility combined with transparent honesty builds bulletproof trust that competitors cannot break with aggressive discounts.',
            synthesisAr: 'يعلمنا كارنيجي أن التواضع الممزوج بالشفافية والصدق يبني ثقة فولاذية تعجز أي خصومات للشركات المنافسة عن زعزعتها.',
            actionableDrill: 'Admit a minor drawback honestly: "Our onboarding requires 3 days of rigorous staff focus, but that discipline is precisely why our retention is 99.4%."',
            actionableDrillAr: 'اعترف بتحدٍ بسيط بأمانة: "تطبيق هذا النظام يتطلب 3 أيام من التركيز الشديد مع فريقك، وهذا الانضباط بالتحديد هو سبب استقرار الأرباح بنسبة 99.4%".'
          }
        ],
        interviewApplication: 'In the interview: Prove you love the mission (Product 10), demonstrate high character and reliability (You 10), and show how proud you would be to protect the firm’s prestige (Company 10).',
        interviewApplicationAr: 'في المقابلة: أظهر شغفك الحقيقي برؤية الشركة (المنتج)، وبرهن على أمانتك وانضباطك العالي (أنت)، وعبر عن فخرك بحماية سمعة الكيان وتطويره (الشركة).'
      },
      {
        id: 'objections-as-smoke-screens',
        title: 'Objections as Smoke Screens for Uncertainty & The Art of Deflection',
        titleAr: 'الاعتراضات كستائر دخان لعدم اليقين وفن الصد الذكي (Deflection)',
        videoTimestamp: '42:39 - 43:20 & 1:05:52 - 1:06:50 (London Keynote) & 30:11 - 32:00 (Secret Sales Method)',
        summary: 'Common objections ("Let me think about it", "Send me an email", "I need to speak to my accountant/partner") are almost NEVER the real issue. 95% of the time, they are polite smoke screens masking a lack of certainty in one of the Three 10s. Never argue with a smoke screen—deflect it gracefully.',
        summaryAr: 'الاعتراضات الشائعة ("سأفكر في الأمر"، "أرسل لي إيميل"، "محتاج أرجع للمحاسب أو الشريك") ليست هي السبب الحقيقي في 95% من الحالات؛ بل ستائر دخان مهذبة تخفي نقص اليقين في أحد عناصر الـ 10 الثلاثة. إياك ومجادلة الدخان—بل امتصه وصده بلباقة.',
        deepExplanation: `Human beings are polite and conflict-averse. A prospect will rarely look you in the eye and say: "I don't think you are honest", or "I suspect your product is over-hyped." Instead, they dissemble: "Sounds good, let me think about it."
If an untrained salesperson tries to rebut the smoke screen directly: "Why do you need to think about it? What is there to think about?" the prospect feels cornered and simply jumps to a NEW objection: "Well, I also have to check my cash flow."
In the Straight Line System, the FIRST time you get an objection, you do NOT rebut it. You DEFLECT it:
"I hear what you're saying, John, and I understand you want to think about it. But let me ask you this: does the idea make sense to you? Do you like the idea?"
This tests their true score on the First 10 (the product) while removing price pressure.`,
        deepExplanationAr: `طبيعة البشر تميل لتجنب المواجهة المحرجة. نادراً ما يقول لك العميل في وجهك: "أنا لا أثق في كلامك"، أو "أظن أن جودة منتجكم مبالغ فيها". بل يختبئ خلف عذر دبلوماسي: "العرض ممتاز، دعني أفكر وسأتصل بك".
إذا حاول البائع الساذج مجادلة هذا العذر: "ولماذا تفكر؟ كل شيء واضح أمامك!"، يشعر العميل بالهجوم ويقفز فوراً لعذر آخر: "الحقيقة السيولة لا تسمح الآن وسأستشير شريكي".
في نظام الخط المستقيم، أول اعتراض يواجهك لا تجادله إطلاقاً؛ بل تطبق تقنية "الصد الذكي" (Deflection):
"مقدر جداً رغبتك في التفكير ودراسة الأمر يا أستاذ محمد، ولكن دعني أسألك سؤالاً صريحاً: بمعزل عن المال حالياً، هل الفكرة كمنظومة منطقية وتناسب طبيعة عملك؟ هل أعجبك الحل ذاته؟"
بهذا السؤال تزيل ضغط المال وتكشف فوراً رقمه الحقيقي على مقياس المنتج.`,
        keyInsights: [
          'Directly answering a smoke screen objection gives it false validity and traps you in endless objection-hopping.',
          'Deflection is respectful acknowledgment followed by a pivot to uncover true certainty levels.',
          'Always use the "Money Aside" tonality during deflection to disarm fear of immediate pressure.'
        ],
        keyInsightsAr: [
          'الرد المباشر على الأعذار الدخانية يمنحها وزناً وهمياً ويحبسك في متاهة الانتقال من اعتراض لاعتراض بلا نهاية.',
          'الصد الذكي يبدأ بتقدير رغبة العميل ثم الدوران السلس لقياس درجة اليقين الحقيقية.',
          'استخدم دائماً نبرة "بمعزل عن المال حالياً" لتنزع فتيل الخوف والتوتر من المحادثة.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Author of Way of the Wolf',
            roleAr: 'مؤلف "طريق الذئب"',
            sourceWork: 'London Keynote & Secret Sales Method',
            sourceWorkAr: 'محاضرة لندن الحية وأسرار المبيعات',
            quote: 'Objections are smoke screens for uncertainty. 95% of the time, they are hiding a lack of certainty for one, two, or all three of the Three 10s. Never rebut the first objection; deflect it.',
            quoteAr: 'الاعتراضات مجرد ستائر دخان لغياب اليقين. في 95% من الحالات يخفون نقص اليقين في أحد عناصر الـ 10 الثلاثة. لا تجادل في أول اعتراض؛ بل قم بصده وتحييده.',
            synthesis: 'Belfort reveals that rebutting an objection only gives you the right to speak more, not to close. You must use the objection as a springboard into looping.',
            synthesisAr: 'يكشف بلفورت أن دحض الاعتراض لا يغلق الصفقة، بل يمنحك فقط حق الاستمرار في الحديث. يجب استخدام الاعتراض كمنصة انطلاق نحو إعادة الشرح التراكمي (Looping).',
            actionableDrill: 'Practice the Deflection Pivot script: "I understand. But let me ask you: all things being equal, does the concept make sense to you?"',
            actionableDrillAr: 'تدرب على جملة الصد التكتيكي: "مقدر جداً لرأيك وحرصك.. لكن دعني أسألك: بغض النظر عن الجانب المالي، هل الفكرة في حد ذاتها منطقية وتلبي طموحكم؟"'
          },
          {
            name: 'Chris Voss',
            nameAr: 'كريس فوس',
            role: 'Hostage Negotiator & Author',
            roleAr: 'مفاوض الرهائن الدولي',
            sourceWork: 'Never Split the Difference',
            sourceWorkAr: 'كتاب "Never Split the Difference"',
            quote: 'No is the start of the negotiation, not the end of it. People say No to preserve autonomy. When you embrace their hesitation, they drop their defenses.',
            quoteAr: 'كلمة "لا" أو التردد هي بداية التفاوض الحقيقي وليست نهايته. الناس يقولون لا لحماية استقلاليتهم؛ وحين تحتضن ترددهم وتتفهمه، يسقطون دفاعاتهم.',
            synthesis: 'Voss shows that pushing against hesitation creates psychological reactance. Validating their right to hesitate restores control and enables honest disclosure.',
            synthesisAr: 'يوضح فوس أن الضغط على المتردد يولد مقاومة نفسية عاتية؛ بينما الاعتراف بحقه في التفكير يمنحه الأمان النفسي ليكشف لك سبب تردده الفعلي.',
            actionableDrill: 'Use the calibrated diagnostic: "It sounds like you have a reservation about how this will be supported after deployment. Is that fair?"',
            actionableDrillAr: 'استخدم التشخيص المعاير: "يبدو أن لديكم تخوفاً مشروعاً بخصوص آليات الدعم الفني بعد مرحلة الإطلاق.. هل هذا صحيح؟"'
          },
          {
            name: 'Jeb Blount',
            nameAr: 'جيب بلونت',
            role: 'Sales Strategist & Bestselling Author',
            roleAr: 'خبير استراتيجيات المبيعات العالمية',
            sourceWork: 'Objections: The Art and Science of Getting Past No',
            sourceWorkAr: 'كتاب "الاعتراضات: فن وعلم تجاوز الرفض"',
            quote: 'The Ledge Technique: When hit with an objection, do not react defensively. Step onto the ledge—pause, breathe, anchor, and respond with relaxed poise.',
            quoteAr: 'تقنية الحافة (The Ledge): حين يصدمك العميل باعتراض مفاجئ، لا ترتبك ولا تدافع. قف على الحافة بهدوء—تنفس، وازن نبرتك، وأجب برزانة ورقي.',
            synthesis: 'Blount demonstrates that getting defensive signals fear. Remaining unruffled signals supreme confidence in your product and status.',
            synthesisAr: 'يثبت بلونت أن الانفعال أو الدفاع يشي بالضعف والشك الداخلي؛ بينما الهدوء المبتسم يعكس رسوخ الثقة في قيمة ما تقدمه.',
            actionableDrill: 'Whenever someone objects, mentally say "Thank God, now my real job begins" before opening your mouth.',
            actionableDrillAr: 'كلما واجهت اعتراضاً، قل في سرك بابتسامة: "الحمد لله، الآن يبدأ دوري الحقيقي كخبير ومفاوض استثنائي".'
          }
        ],
        interviewApplication: 'If an interviewer says: "You have impressive skills, but we need someone with more specific industry background", don’t argue. Deflect: "I completely respect that perspective. May I ask: what specific operational challenge do you worry an external cross-industry leader might struggle with?"',
        interviewApplicationAr: 'إذا قال لك المحاور: "خبرتك ممتازة لكننا نفضل شخصاً من نفس قطاعنا بالضبط"، لا تجادل، بل امتص الاعتراض بذكاء: "مقدر جداً هذا الحرص المشروع. هل تسمحون لي بمعرفة: ما هو التحدي التشغيلي المحدد الذي تخشون أن يواجهه قائد استراتيجي قادم من قطاع موازٍ؟"'
      }
    ]
  },
  {
    id: 'module-4',
    number: 4,
    title: 'Advanced Looping Technology & Threshold Manipulation',
    titleAr: 'تكنولوجيا التكرار التراكمي (Looping) وخفض حواجز التردد والألم',
    videoTimestamp: '1:09:58 - 1:35:29 (London Keynote) & 31:45 - 37:10 (Secret Sales Method)',
    tagline: 'Framing vs. Front-loading, Lowering the Action Threshold, and the Pain Threshold Trigger',
    taglineAr: 'التأطير التدريجي ضد الحشو المبكر، خفض حاجز الفعل، وإشعال دافع التخلص من الألم',
    description: 'The surgical mechanics of re-entering presentation mode without sounding repetitive, systematically eroding risk fear, and amplifying acute operational pain.',
    descriptionAr: 'الآليات الجراحية لإعادة تقديم العرض بصورة تراكمية مبهرة دون ملل، وتفكيك مخاوف المخاطرة، وتفعيل دافع الألم الحرج لاتخاذ القرار.',
    iconName: 'RotateCw',
    topics: [
      {
        id: 'straight-line-looping',
        title: 'Straight Line Looping: Framing vs. Front-Loading (The House Building Analogy)',
        titleAr: 'التكرار التراكمي في الخط المستقيم: التأطير ضد الحشو المبكر (مجاز بناء المنزل)',
        videoTimestamp: '1:09:58 - 1:20:30 (London Keynote) & 32:00 - 33:13 (Secret Sales Method)',
        summary: 'Amateurs "front-load" everything in their initial pitch, exhausting all arguments. When hit with an objection, they have nothing left to say. Masters build like a house: first the foundation/frame, then loop back to add drywall, roof, and luxury finishes on subsequent passes, elevating certainty higher every loop.',
        summaryAr: 'الهواة يفرغون كل ما في جعبتهم من مزايا وتفاصيل في أول عرض، فإذا اعترض العميل لم يجدوا ما يضيفونه. بينما المحترف يبني مثل بناء المنزل: يصب الأساس والهيكل أولاً، ثم يدور في حلقة تراكمية ليضيف الجدران والتشطيبات الفاخرة، فيرتفع يقين العميل مع كل لفة.',
        deepExplanation: `Belfort explains that your initial presentation must be tight, compelling, and focused primarily on the First 10 (the product)—lasting only a few focused minutes. This is your "Framing Presentation"—like pouring the concrete foundation and timber framing of a house.
When the client hits you with the inevitable objection ("Let me think about it"), you deflect: "Does the idea make sense to you?"
When they say: "Yeah, it sounds pretty good" (revealing they are at a 6.5 or 7 on the certainty scale), you do NOT ask for the order again. 
You execute a Loop: "Exactly. It really is an amazing property/solution. In fact, the true beauty of it is..."
Now you bring out fresh, high-impact benefits you strategically held back! 
Next, you pivot to the Second 10 (You): "If I had been your trusted advisor for 3 years, making you money consistently, you wouldn't be saying let me think about it, you'd say sign me up, right? So let me take 30 seconds to tell you who I am and what I stand for..."
Next, the Third 10 (Company): "And as far as our firm goes..."
Then close again with the Reasonable Man tone: "Sound fair enough?"`,
        deepExplanationAr: `يشرح بلفورت أن عرضك الأول يجب أن يكون مركزاً وخاطفاً وموجهاً للمنتج (الرقم الأول) في دقائق معدودة. هذا هو "عرض التأطير" تماماً كصب خرسانة المنزل وهيكله.
حين يظهر الاعتراض الطبيعي ("دعني أفكر")، تصده بالسؤال: "هل الفكرة منطقية وتناسبك؟"
فإذا قال: "نعم، تبدو جيدة" (وهذا يعني أنه عند درجة 6.5 أو 7 فقط)، إياك أن تطلب التوقيع فوراً!
بل تبدأ دورة التكرار التراكمي (Loop): "بالضبط يا فندم! والميزة الجوهرية والسر الحقيقي في هذا النظام هو..."
هنا تخرج بطاقات القوة الاستراتيجية التي ادخرتها عمداً!
ثم تنتقل لبناء الرقم الثاني (أنت): "لو أنني مستشارك المالي منذ 3 سنوات وحققت لك أرباحاً منتظمة، لما قلت لي دعني أفكر، بل لقلت لي ابدأ فوراً أليس كذلك؟ اسمح لي بدقيقة لأوضح لك من أنا وكيف أتعامل مع عملائي كشركاء حياة...".
ثم تدعم الرقم الثالث (الشركة ومصداقيتها).
ثم تعيد الإغلاق بنبرة الرجل العاقل: "أليس هذا منصفاً وعادلاً؟".`,
        keyInsights: [
          'Never shoot your entire load on the opening pitch; keep your most lethal ammunition for the loops.',
          'Each loop must address a different combination number: Product -> Trust in You -> Trust in Company.',
          'Looping is not repetition; it is compounding certainty by layering new value on an existing frame.'
        ],
        keyInsightsAr: [
          'إياك أن تفرغ كل ذخيرتك في العرض الأول؛ ادخر أقوى أسلحتك وبراهينك لدورات التكرار التراكمي.',
          'كل دورة (Loop) تعالج رقماً مختلفاً من أرقام الخزنة: الحل -> الثقة فيك شخصياً -> الثقة في الكيان.',
          'التكرار التراكمي ليس إعادة بليدة لنفس الكلمات، بل إضافة طبقات جديدة من القيمة واليقين فوق الأساس القائم.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Straight Line System Creator',
            roleAr: 'مؤسس نظام الخط المستقيم',
            sourceWork: 'London Masterclass & Way of the Wolf',
            sourceWorkAr: 'ماستر كلاس لندن وطريق الذئب',
            quote: 'A loop is taking an objection and using it as an opportunity to build more certainty for each of the Three 10s, and then smoothly transitioning into a close.',
            quoteAr: 'الدورة التراكمية (Loop) هي تحويل الاعتراض إلى فرصة ذهبية لبناء المزيد من اليقين في عناصر الـ 10 الثلاثة، ثم الانتقال بسلاسة تامة لطلب الإغلاق.',
            synthesis: 'Belfort demonstrates that with each loop, you can close up to 30% more prospects who were simply sitting on the fence due to unvoiced doubt.',
            synthesisAr: 'يثبت بلفورت أن كل دورة إضافية ترفع نسبة الإغلاق بنحو 30% من المترددين الذين كانوا بحاجة فقط لجرعة إضافية من الأمان والثقة.',
            actionableDrill: 'Script your Second-Pass Loop: Write out the exact 60-second speech you will use to sell YOURSELF (your diligence, your hand-holding philosophy, your referral-only mindset).' ,
            actionableDrillAr: 'اكتب سكريبت الدورة الثانية لبيع شخصك: سكريبت مركز في 60 ثانية يصف أمانتك، وسهرك على نجاح شريكك، وكيف تضع مصلحته فوق كل اعتبار.'
          },
          {
            name: 'Oren Klaff',
            nameAr: 'أورين كلاف',
            role: 'Author of Pitch Anything & Flip the Script',
            roleAr: 'مؤلف "Pitch Anything"',
            quote: 'Frame Stacking: You do not win with a single long monologue. You win by layering status frames, intrigue frames, and prize frames sequentially.',
            quoteAr: 'تراكم الأطر (Frame Stacking): أنت لا تنتصر في الصفقات بخطبة طويلة ومملة، بل بتركيب أطر الهيبة، والتشويق، واستحقاق الجائزة بالتتابع.',
            synthesis: 'Klaff shows that returning to the presentation must feel like granting the counterpart access to deeper, exclusive executive intelligence.',
            synthesisAr: 'يوضح كلاف أن العودة للشرح يجب أن تشعر العميل بأنه ينال معلومات حصرية واستراتيجية لا تُمنح لأي شخص عادي.',
            actionableDrill: 'When looping back, frame with exclusivity: "Most firms don’t share this level of architectural transparency, but given your scale, you need to see how our failover protocol works..."',
            actionableDrillAr: 'عند بدء الدورة، أضف طابع الحصرية: "عادة لا نشارك هذه التفاصيل الفنية الدقيقة إلا مع كبار الشركاء، ولكن نظراً لحجم أعمالكم، يجب أن تطلعوا على منظومة الحماية التلقائية..."'
          },
          {
            name: 'Neil Rackham',
            nameAr: 'نيل راكهام',
            role: 'Author of SPIN Selling',
            roleAr: 'مؤلف "SPIN Selling"',
            quote: 'Need-Payoff Iteration: When buyers express hesitation, successful closers do not debate; they get the buyer to explain the value of resolving the secondary consequences.',
            quoteAr: 'تكرار عائد الحل (Need-Payoff): حين يتردد المشتري، لا يدخل المحترف في جدال، بل يدعو المشتري لبيان الفائدة الجسيمة التي ستعود عليه عند حل المشكلة.',
            synthesis: 'Rackham’s data shows that closing rates multiply when the prospect actively articulates the compounding benefits during the second discussion cycle.',
            synthesisAr: 'تؤكد أبحاث راكهام أن نسب النجاح تتضاعف حين ينطق العميل بنفسه بمكاسب الحل أثناء جولة النقاش التراكمية الثانية.',
            actionableDrill: 'Ask during the loop: "If we eliminate that 4-day delivery lag as shown in this model, what does that do for your customer retention this quarter?"',
            actionableDrillAr: 'اسأل أثناء الدورة التراكمية: "لو استطعنا القضاء على تأخير التوريد تماماً كما هو موضح هنا، كيف سينعكس ذلك على ولاء عملائكم هذا الربع؟"'
          }
        ],
        interviewApplication: 'If the interview panel seems hesitant after your opening case, don’t repeat your resume. Loop back: "Let me add one crucial dimension we haven’t touched on yet—how I manage high-stakes crisis communications when unexpected cross-border supply disruptions occur..."',
        interviewApplicationAr: 'إذا لمست تردداً لدى لجنة المقابلة بعد إجابتك، لا تكرر سيرتك الذاتية. بل اصنع دورة تراكمية: "دعوني أضيف بعداً استراتيجياً جوهرياً لم نتطرق إليه بعد: وهو كيف أتعامل مع أزمات التوريد الطارئة وحماية هوامش الربح تحت أشد الضغوط..."'
      },
      {
        id: 'lowering-action-threshold',
        title: 'Lowering the Action Threshold: Hijacking Parallel Movies (The Max & Golf Club Case)',
        titleAr: 'خفض حاجز الفعل: تفكيك الأفلام الموازية في العقل (قصة ماكس ومضرب الجولف)',
        videoTimestamp: '1:27:59 - 1:32:00 (London Keynote) & 33:13 - 35:00 (Secret Sales Method)',
        summary: 'The Action Threshold is the invisible barrier of hesitation that prevents a prospect from acting. People run parallel mental movies: a positive movie (what they gain) and a terrifying negative movie (losing money, looking foolish, disastrous regret). You must lower their Action Threshold by "hijacking" their negative movie and proving the worst-case scenario is negligible.',
        summaryAr: 'حاجز الفعل (Action Threshold) هو الجدار النفسي غير المرئي من التردد الذي يمنع الإنسان من اتخاذ القرار. يدير كل إنسان في عقله فيلمين موازيين: فيلماً إيجابياً متفائلاً وفيلماً سلبياً مرعباً (خسارة المال، الشعور بالغباء، ندم الإخفاق). مهمتك هي "اختطاف" الفيلم السلبي وتصغيره ليصبح خطره لا يُذكر مقارنة بالمكاسب.',
        deepExplanation: `Jordan’s father, Max Belfort, had a notoriously high action threshold—skeptical of everything, convinced that salespeople were con-artists. When asked to buy, people like Max don't imagine success; they imagine ruin: losing their life savings and ending up bankrupt under a bridge!
If you leave them alone, their negative movie plays uninterrupted.
To lower the Action Threshold, you must verbally hijack their parallel movie:
"Max, let me ask you an honest question: what’s the worst that can possibly happen here? Let's say I'm wrong. Let's say you buy this program and it doesn't solve 100% of the problem. Is that honestly going to put you out of business? Will you be broke? No, of course not. 
Now, on the upside: imagine this is even half as good as I say it is. Your operational efficiency doubles, you regain 20 hours a week, and your margins expand by 15%. Isn't that worth taking a calculated step forward?"
By pairing this with risk-reversals (money-back guarantees, trial periods, personal accountability), the action threshold plummets.`,
        deepExplanationAr: `كان والد جوردان (ماكس) يمتلك أعلى حاجز تردد ممكن؛ رجل شديد الشك يرى أن أي قرار سريع هو كارثة. أشخاص مثل ماكس لا يرون الأرباح في مخيلتهم حين يُعرض عليهم أمر ما، بل يديرون فيلماً سينمائياً أسود: الإفلاس، والضياع، وفقدان كل شيء!
إذا تركت العميل وحده، سيتغذى الفيلم السلبي على وساوسه حتى يهرب من الصفقة.
لخفض حاجز الفعل، يجب أن تقتحم فيلمه السلبي وتفككه علناً بصوتك:
"يا أستاذ ماكس، دعني أسألك سؤالاً من القلب: ما هو أسوأ سيناريو يمكن أن يحدث على الإطلاق؟ دعنا نفترض أنني أخطأت تماماً، وأن هذا الحل لم ينجز سوى 50% فقط مما وعدتك به.. هل سيؤدي ذلك لإفلاس شركتكم لا قدر الله؟ هل سينتهي البيزنس؟ بالطبع لا!
ولكن على الجانب الآخر: تخيل لو أن هذا النظام نجح بنصف الكفاءة التي ذكرتها لك.. ستتضاعف طاقتكم التشغيلية، وتستردون 20 ساعة أسبوعياً من الهدر، وتزيد أرباحكم 15%.. ألا يستحق هذا العائد خطوة مدروسة للأمام؟"
وحين تدعم هذا بضمانات تقليل المخاطر وفترات التجربة، ينهار حاجز التردد ويقدم العميل على الفعل.`,
        keyInsights: [
          'The Action Threshold is a dynamic physiological state; it can be temporarily lowered through verbal contrast.',
          'Always address the downside first with calm transparency, then future-pace the massive upside.',
          'Guarantees, small initial batch trials, and personal commitment dissolve the subconscious fear of regret.'
        ],
        keyInsightsAr: [
          'حاجز الفعل ليس قدراً ثابتاً، بل حالة نفسية مؤقتة يمكن خفضها فوراً بالمقارنة المنطقية الرصينة.',
          'واجه أسوأ سيناريو بشجاعة أولاً لتنزع هيبته، ثم أطلق العنان لمشاهد المكاسب الهائلة.',
          'التجارب المصغرة، والضمانات، والتعهد الشخصي بالمسؤولية تقضي تماماً على شبح الخوف من الندم.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Author & Master Closer',
            roleAr: 'المحاضر الدولي وصاحب النظام',
            sourceWork: 'London Seminar & Secret Sales Method',
            sourceWorkAr: 'ندوة لندن وأسرار مبيعات ذئب وول ستريت',
            quote: 'You hijack their parallel movie. You ask them: What is the worst that can possibly happen? Let them realize the downside is tiny, and the upside is massive.',
            quoteAr: 'أنت تختطف فيلمهم الموازي وتسألهم بصدق: ما هو أسوأ شيء يمكن أن يحدث في أسوأ الظروف؟ ليدرك عقلهم أن الخسارة المحتملة تافهة، بينما المكسب عظيم.',
            synthesis: 'Belfort proves that buyers don’t fear spending money; they fear looking foolish. Proving that downside is capped eliminates the fear of looking foolish.',
            synthesisAr: 'يكشف بلفورت أن المشترين لا يخافون من دفع المال بقدر خوفهم من أن يظهروا بمظهر السذج المخدوعين. وحين تضع سقفاً آمناً للمخاطرة، تزول عقدة الخوف تماماً.',
            actionableDrill: 'Deliver the "What’s the worst that can happen" pattern with soft, intimate tonality. Never sound sarcastic; sound like an older brother offering wise perspective.',
            actionableDrillAr: 'ألقِ صيغة "ما هو أسوأ ما قد يحدث" بنبرة دافئة وناصحة كأخ أكبر حريص، وتجنب تماماً أي نبرة استخفاف أو استعلاء.'
          },
          {
            name: 'Chris Voss',
            nameAr: 'كريس فوس',
            role: 'FBI Hostage Negotiator',
            roleAr: 'مفاوض الرهائن ومؤلف علم التفاوض الحديث',
            sourceWork: 'Never Split the Difference',
            sourceWorkAr: 'كتاب "Never Split the Difference"',
            quote: 'The Accusation Audit: Defuse every negative emotion and fear before it surfaces. Voice their worst nightmare about you, and watch its power evaporate.',
            quoteAr: 'تدقيق الاتهامات الاستباقي (Accusation Audit): نزع فتيل كل المخاوف قبل أن تنطق بها شفاههم. انطق بأسوأ كابوس يخشونه، وسترى قوته تتبخر أمام عينيك.',
            synthesis: 'Voss shows that anticipating their unspoken fears ("You probably think I’m just trying to lock you into a rigid annual contract") disarms the amygdala completely.',
            synthesisAr: 'يوضح فوس أن المبادرة بالاعتراف بمخاوفهم الدفينة ("ربما تظنون أن هدفي فقط هو ربطكم بتعاقد سنوي ملزم") يُهدئ مراكز الخوف في الدماغ فوراً.',
            actionableDrill: 'Use an Accusation Audit before presenting: "You might feel that migrating systems right now is too disruptive for your team. Let’s address that head-on."',
            actionableDrillAr: 'استخدم التدقيق الاستباقي: "قد تشعرون في البداية أن تغيير المنظومة الآن قد يربك الموظفين.. دعونا نضع هذا التخوف على الطاولة ونرى كيف حيدناه تماماً".'
          },
          {
            name: 'Brian Tracy',
            nameAr: 'برايان تريسي',
            role: 'Global Authority on Sales Psychology',
            roleAr: 'المرجع العالمي في علم نفس المبيعات',
            sourceWork: 'The Psychology of Selling',
            sourceWorkAr: 'كتاب "سيكولوجية البيع"',
            quote: 'The Primary Obstacle to Buying is the Fear of Failure. The customer has been burned before. Your job is to eliminate all risk from their shoulders.',
            quoteAr: 'العقبة الكبرى أمام أي عملية شراء هي "الخوف من الفشل والندم". العميل لُدغ من تجارب سابقة فاشلة؛ ومهمتك هي رفع عبء المخاطرة عن كاهله بالكامل.',
            synthesis: 'Tracy proves that risk-reversal is the most powerful psychological lever in commerce. Whoever assumes the risk wins the contract.',
            synthesisAr: 'يثبت تريسي أن "تحمل المخاطرة" هو أعظم رافعة نفسية في التجارة؛ فالطرف الذي يبادر بتحمل عبء المخاطرة عن العميل هو من يفوز بالعقد بلا منازع.',
            actionableDrill: 'Propose a stepping-stone milestone: "Let’s start with a focused 30-day pilot on one division. Evaluate the empirical ROI, and only then do we scale."',
            actionableDrillAr: 'اقترح مرحلة اختبار آمنة: "دعنا نبدأ بمرحلة تجريبية لمدة 30 يوماً على قسم واحد فقط، ونقيس العائد الرقمي الفعلي، وبناءً عليه فقط نقرر التوسع".'
          }
        ],
        interviewApplication: 'In an interview: "I recognize that bringing in a senior leader is a pivotal decision with zero room for error. That is why I propose a 90-day benchmark roadmap with specific milestone deliverables, so you have complete visibility and zero downside risk."',
        interviewApplicationAr: 'في الانترفيو: "أدرك تماماً أن تعيين قائد استراتيجي لهذا المنصب قرار محوري لا يحتمل المجازفة، ولذلك أقترح خارطة طريق محددة لأول 90 يوماً بمؤشرات أداء قابلة للقياس، لتكون الرؤية أمامكم واضحة والمخاطرة معدومة".'
      },
      {
        id: 'the-pain-threshold-trigger',
        title: 'The Pain Threshold & Urgency Amplification: The Radiator Breakdown in Maryland',
        titleAr: 'حاجز الألم واستثارة دافع الطوارئ: قصة تعطل السيارة في ماريلاند',
        videoTimestamp: '1:32:06 - 1:35:29 (London Keynote) & 35:00 - 37:00 (Secret Sales Method)',
        summary: 'There is an exact INVERSE relationship between Pain and the Action Threshold. When people experience intense, acute pain, their hesitation vanishes instantly. Jordan’s father refused to let anyone touch his prized car except his trusted local mechanic—until the radiator blew up on a dark highway in Maryland with his family stranded. He walked into a stranger’s shop and said: "Fix my car, I don’t care what it costs!"',
        summaryAr: 'توجد علاقة عكسية رياضية بين الألم وحاجز الفعل: كلما اشتد الألم والوجع الحرج، انهار التردد فوراً واتخذ الإنسان القرار. والد جوردان كان يرفض أن يلمس سيارته أي ميكانيكي عدا صديقه جيمي—حتى انفجر مبرد السيارة ليلاً في طريق مقطوع ومعه عائلته، فمشى لأول محطة وقال: "أصلحوا السيارة فوراً ولا يهمني كم ستكلف!".',
        deepExplanation: `During intelligence gathering, you asked questions to identify their acute pain points—the problems that keep them awake at night. 
CRUCIAL RULE: You do NOT solve their pain when they first mention it! You acknowledge it, make a mental note, and hold it in reserve.
When you reach the final loop and the prospect is still procrastinating, you re-introduce and AMPLIFY the pain:
"John, what happens if you don't fix this leak in your supply chain over the next 6 months? How much more capital will you bleed? How much stress will that put on your executive team? Can your business afford another quarter of customer churn?"
When they admit the devastating cost of inaction, their pain threshold is breached. The pain of doing nothing becomes infinitely higher than the perceived cost of your solution.`,
        deepExplanationAr: `أثناء مرحلة جمع المعلومات في البداية، كشفت عن نقاط ألم العميل وما يؤرقه ليلاً.
القاعدة الذهبية: إياك أن تقدم الحل فور أن يشتكي العميل من ألمه في البداية! بل دونه في عقلك واحتفظ به كذخيرة حاسمة.
حين تصل لنهاية المفاوضات وتجد العميل يسوف ويماطل، تُعيد تذكيره بوجعه وتضخمه أمامه بصدق:
"يا أستاذ سامي، ماذا سيحدث لو تركت هذا النزيف في سلاسل الإمداد لمدة 6 أشهر قادمة؟ كم مليوناً إضافياً ستخسرون؟ وكم سيكلف ذلك أعصاب فريقك التنفيذي؟ هل يتحمل البيزنس ربعاً سنوياً آخر من هروب العملاء؟"
حين ينطق العميل بنفسه بحجم الكارثة الناتجة عن التكاسل، ينكسر حاجز الألم؛ ويصبح ألم البقاء في المشكلة أضعاف أضعاف تكلفة الاستثمار في حلك.`,
        keyInsights: [
          'Human beings will do far more to avoid acute pain than they will do to gain pleasure.',
          'Never resolve pain during early discovery; hold it until the final loop to shatter chronic procrastination.',
          'The cost of inaction must be demonstrated to dwarf the investment required for your solution.'
        ],
        keyInsightsAr: [
          'طبيعة النفس البشرية تدفعها لبذل الغالي والنفيس لتفادي الألم الحاد، بأضعاف ما تبذله لكسب متعة إضافية.',
          'لا تعالج الألم في بداية المكالمة، بل دعه ينضج لتستخدمه كصدمة إفاقة ضد التسويف القاتل.',
          'يجب أن تثبت للعميل بالأرقام أن "تكلفة عدم اتخاذ قرار" تفوق بمراحل قيمة الاستثمار في الحل المطروح.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Author & Master Closer',
            roleAr: 'المحاضر الدولي ومؤلف النظام',
            sourceWork: 'London Keynote & The Maryland Breakdown Case',
            sourceWorkAr: 'محاضرة لندن وقصة ماريلاند الشهيرة',
            quote: 'There is an inverse relationship between pain and action threshold. When someone is feeling extreme pain and worry, they take action. Make them admit how bad it gets if they do nothing.',
            quoteAr: 'هناك علاقة عكسية حتمية بين الألم وحاجز الفعل. حين يعيش الإنسان وجعاً حرجاً وقلقاً حقيقياً، يتحرك فوراً. اجعلهم يعترفون بمدى سوء العواقب لو لم يتحركوا.',
            synthesis: 'Belfort demonstrates that closing is not about pressuring people; it is about awakening them to the catastrophic danger of ongoing procrastination.',
            synthesisAr: 'يوضح بلفورت أن الإغلاق ليس ضغطاً غير أخلاقي، بل هو إيقاظ حاسم للطرف الآخر من غيبوبة التسويف التي تدمر مستقبله.',
            actionableDrill: 'Deliver the Cost of Inaction question: "If this continues for another 90 days, what is that going to cost you both financially and in terms of peace of mind?"',
            actionableDrillAr: 'اطرح سؤال تكلفة التقاعس: "لو استمر هذا الوضع كما هو لمدة 90 يوماً أخرى، كم سيكلفكم ذلك مالياً ونفسياً؟"'
          },
          {
            name: 'Neil Rackham',
            nameAr: 'نيل راكهام',
            role: 'Author of SPIN Selling',
            roleAr: 'مؤلف "SPIN Selling"',
            quote: 'Problem Implication is the heart of B2B persuasion. Small problems do not justify budget; expanding the implied consequences into catastrophic risks forces executive intervention.',
            quoteAr: 'استكشاف التداعيات الكارثية هو قلب إقناع الشركات الكبرى. المشاكل البسيطة لا يُرصد لها تمويل؛ لكن حين يرى الرئيس التنفيذي كيف تهدد المشكلة بقاء المؤسسة، يتدخل فوراً.',
            synthesis: 'Rackham’s extensive empirical data shows that closing rates rise dramatically when salespeople spend 4x more time exploring the implications of pain before presenting solutions.',
            synthesisAr: 'تثبت بيانات راكهام أن نسبة النجاح تتضاعف حين يقضي المفاوض 4 أضعاف الوقت في توضيح عواقب استمرار المشكلة قبل أن يتفوه بحرف عن مميزات حله.',
            actionableDrill: 'Calculate the Bleed Rate: "At your current volume, losing 2% efficiency equates to $18,000 leaking every month. That’s over $200,000 by year-end."',
            actionableDrillAr: 'احسب معدل النزيف المالي: "بمعدل إنتاجكم الحالي، إهدار 2% يعني تبخر 18 ألف دولار شهرياً، أي أكثر من 200 ألف دولار تضيع بنهاية العام بلا طائل".'
          },
          {
            name: 'Chris Voss',
            nameAr: 'كريس فوس',
            role: 'Hostage Negotiator',
            roleAr: 'مفاوض الرهائن الدولي',
            sourceWork: 'Never Split the Difference',
            sourceWorkAr: 'كتاب "Never Split the Difference"',
            quote: 'Loss Aversion: People are twice as motivated by the prospect of losing what they have than by the prospect of gaining something new. Anchor them to their loss.',
            quoteAr: 'النفور من الخسارة (Loss Aversion): دافع البشر لحماية ما يملكونه من الضياع يعادل ضعفي دافعهم لكسب شيء جديد. اربطهم بحجم ما يفقدونه كل يوم تأخير.',
            synthesis: 'Voss teaches negotiators to articulate the loss framework: "Every week you delay is another week of your competitors eating your margins."',
            synthesisAr: 'يعلمنا فوس أن نضع الأمر في إطار الخسارة: "كل أسبوع تأخير في حسم هذا القرار يعني أسبوعاً إضافياً يلتهم فيه المنافسون حصتكم السوقية".',
            actionableDrill: 'Use the loss framing question: "What is it costing you right now to not have this solved?"',
            actionableDrillAr: 'اطرح سؤال الخسارة المباشر: "كم يكلفكم حرفياً في هذه اللحظة بقاء هذه الأزمة دون حل جذري؟"'
          }
        ],
        interviewApplication: 'In your interview, uncover the company’s biggest headache and frame your hire as the instant antidote: "You mentioned your team lost two key client accounts due to delivery delays. My highest priority on Day 1 is implementing our battle-tested triage system to ensure not a single client relationship is ever jeopardized again."',
        interviewApplicationAr: 'في المقابلة، استكشف الصداع الأكبر في الإدارة وقدم توظيفك كطوق نجاة: "ذكرتم أنكم فقدتم عميلين هامين مؤخراً بسبب بطء التوريد.. أولويتي المطلقة منذ اليوم الأول هي تطبيق منظومة الرقابة الصارمة لنضمن عدم اهتزاز ثقة أي عميل بنا مجدداً بفضل الله".'
      }
    ]
  },
  {
    id: 'module-5',
    number: 5,
    title: 'Live Enterprise B2B Pitch Breakdown: The LMK Merchant Bank Case Study',
    titleAr: 'التشريح الجراحي لصفقة شركات كبرى حية: دراسة حالة بنك LMK التجاري',
    videoTimestamp: '00:00 - 22:27 (Live B2B Corporate Pitch in Vietnam/Australia)',
    tagline: 'Enterprise Discovery, Handling Organic Dairy Perishability, $27M Revenue Hedging, and the 30-Day Benchmark Trial',
    taglineAr: 'استكشاف صفقات الشركات، إدارة مخاطر تلف الألبان العضوية، تحوط إيرادات 27 مليون دولار، وصفقة الـ 30 يوماً الاستطلاعية',
    description: 'A masterclass analysis of a real-world, high-stakes consultation between Jordan Belfort (representing LMK Merchant Bank) and the Managing Director of a fast-growing Australian organic dairy enterprise.',
    descriptionAr: 'تحليل استثنائي لمفاوضات شركات كبرى حية بين جوردان بلفورت (ممثلاً لبنك استثماري عريق) والعضو المنتدب لشركة ألبان عضوية أسترالية تبلغ مبيعاتها 27 مليون دولار وتستهدف التوسع في الصين.',
    iconName: 'Building2',
    topics: [
      {
        id: 'enterprise-discovery-mapping',
        title: 'Enterprise Discovery & Stakeholder Mapping: Uncovering the Chinese Expansion Uncertainty',
        titleAr: 'الاستكشاف المؤسسي ورسم خريطة الشركاء: كشف غموض التوسع في السوق الصيني',
        videoTimestamp: '00:20 - 05:20 (Live Pitch)',
        summary: 'In the live corporate pitch, Jordan opens by setting a 20-minute collaborative agenda and immediately asks: "If you had to say one thing in your business giving you the most problem in terms of growth, what would it be?" This uncovers the client’s secret fear: uncertainty around Chinese market expansion and dairy perishability.',
        summaryAr: 'في اللقاء الحي مع مدير شركة الألبان، بدأ جوردان بضبط الوقت (20 دقيقة) وسأل فوراً: "لو طلبت منك تحديد شيء واحد يعوق نموكم بأقصى سرعة، فماذا سيكون؟". هذا السؤال فجر على الفور المخاوف الدفينة: غموض التوسع في الصين، ومخاطر تلف الألبان العضوية لعدم استخدام مواد حافظة.',
        deepExplanation: `Notice Jordan's textbook execution:
1. Clear Agenda & Time Boundary: "So real quick, we have about 20 minutes... I kind of want to know about you, your company, what challenges you are facing..." (High respect for time, zero small talk).
2. Diagnostic Open Question: Pinpointing the growth ceiling.
3. Deep Probing: The client reveals their dilemma: producing in Australia vs. building facilities in China. Perishable organic dairy cannot use preservatives, so transport time is critical.
4. Organizational Structure Mapping: Jordan asks: "Where do you fit in? Do you manage the whole company?" He discovers the client is an operational shareholder, his brother handles marketing, his father is an advisor, and they have a business manager/CFO. This maps the decision-making matrix!
Without asking these diagnostic questions, any banker would have pitched irrelevant generic services.`,
        deepExplanationAr: `تأمل التطبيق العملي الخالي من العيوب:
1. ضبط الوقت والمسار: "معنا نحو 20 دقيقة.. أريد التعرف على طبيعة عملكم، والتحديات التي تواجهكم وما يعمل بكفاءة وما يحتاج لتطوير.." (احترام متبادل للوقت وبدء مهني حاسم).
2. السؤال التشخيصي الاستراتيجي: معرفة سقف النمو.
3. الغوص في العمق الفني: كشف العميل عن معضلته: هل ينتجون في أستراليا أم يبنون مصانع في الصين؟ وطبيعة الألبان العضوية أنها سريعة التلف ولا تحتمل التأخير في الشحن.
4. رسم خريطة متخذي القرار (Stakeholder Mapping): يسأل جوردان: "ما هو دورك في الإدارة؟ وهل تدير بمفردك؟" فيكتشف أن العميل هو المدير التنفيذي وشريك رئيسي، وأخوه يدير التسويق، ووالده مستشار مؤسس، وهناك مدير مالي CFO.
بهذا التشخيص الدقيق، جمع جوردان كل الخيوط ولم يعد بإمكان العميل التهرب بحجج عائلية لاحقاً.`,
        keyInsights: [
          'Enterprise sales require discovering the corporate governance structure (who else has veto power: father, brother, CFO).',
          'Physical and operational constraints (like perishable shelf-life) dictate the financial hedging strategy.',
          'Always set a clear time frame upfront to project executive respect and eliminate fidgeting.'
        ],
        keyInsightsAr: [
          'صفقات المؤسسات الكبرى تتطلب فهماً عميقاً لشبكة اتخاذ القرار (من يملك حق الفيتو: الأب، الأخ، المدير المالي).',
          'القيود التشغيلية الواقعية (كصلاحية المنتجات القابلة للتلف) هي التي تحدد الاستراتيجية المالية المناسبة.',
          'حدد وقتاً واضحاً للاجتماع في أول دقيقة لتظهر هيبتك كخبير مطلوب وتنزع التململ من نفس العميل.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Enterprise Closer & Strategist',
            roleAr: 'المفاوض الاستراتيجي في صفقات الشركات',
            sourceWork: 'Live B2B Corporate Encounter',
            sourceWorkAr: 'المقابلة الحية لصفقات الشركات',
            quote: 'I like each client as a unique situation; we tailor-make our strategies to directly suit their needs. What is stopping you from growing as fast as you could?',
            quoteAr: 'أتعامل مع كل شريك كحالة فريدة قائمة بذاتها؛ نحن نفصل استراتيجياتنا لتناسب احتياجاتكم بدقة. ما الذي يمنعكم من النمو بأقصى سرعة ممكنة؟',
            synthesis: 'Belfort demonstrates that taking control does not mean talking non-stop; it means asking laser-focused diagnostic questions and letting the client speak 80% of the time.',
            synthesisAr: 'يثبت بلفورت أن قيادة الجلسة لا تعني الثرثرة، بل طرح أسئلة كالسهم المركز وجعل العميل يتحدث في صلب قضيته في 80% من الوقت.',
            actionableDrill: 'Map the enterprise hierarchy early: "Besides yourself, who else internally will be involved in evaluating the technical and financial milestones of this initiative?"',
            actionableDrillAr: 'استكشف شبكة القرار مبكراً: "إلى جانب حضرتك، من من القيادات سيشارك في مراجعة المؤشرات الفنية والمالية لهذا المشروع؟"'
          },
          {
            name: 'Neil Rackham',
            nameAr: 'نيل راكهام',
            role: 'Author of SPIN Selling',
            roleAr: 'مؤلف "SPIN Selling"',
            quote: 'In enterprise sales, you are never selling to an individual; you are selling to a committee with competing agendas. Uncovering the internal family and corporate dynamics is paramount.',
            quoteAr: 'في صفقات الشركات، أنت لا تبيع لشخص واحد، بل لمنظومة من الشركاء ذوي الأهداف المتنوعة. وكشف الديناميكية الداخلية بين العائلة والمديرين هو مفتاح النجاح.',
            synthesis: 'Rackham’s research confirms that top closers spend the majority of early discovery investigating how decisions are authorized internally.',
            synthesisAr: 'تؤكد أبحاث راكهام أن أنجح المفاوضين يستثمرون مطلع اللقاء في معرفة كيفية اعتماد القرارات وصرف الميزانيات داخل المؤسسة.',
            actionableDrill: 'Probe stakeholder alignment: "How does your brother on the marketing side view the risk of Chinese expansion compared to your operational focus?"',
            actionableDrillAr: 'استطلع التناغم بين الشركاء: "كيف يرى أخوك المسؤول عن التسويق مخاطر التوسع في الصين مقارنة بتركيزك التشغيلي؟"'
          },
          {
            name: 'Chris Voss',
            nameAr: 'كريس فوس',
            role: 'Hostage Negotiation Expert',
            roleAr: 'خبير التفاوض الدولي',
            sourceWork: 'Never Split the Difference',
            sourceWorkAr: 'كتاب "Never Split the Difference"',
            quote: 'Beware the decision-maker not in the room: If you do not uncover the hidden influencers behind the curtain, your deal will die in their internal committee.',
            quoteAr: 'احذر من صانع القرار الغائب عن الغرفة: إذا لم تكتشف من يؤثر في الخفاء على طاولة القرار، فستقتل صفقتك داخل لجانهم المغلقة وأنت لا تدري.',
            synthesis: 'Voss teaches salespeople to ask: "How does this affect the folks who aren’t in this room?" to draw out the father’s legacy influence or the CFO’s budget scrutiny.',
            synthesisAr: 'يوجهنا فوس لسؤال استراتيجي: "كيف سينعكس هذا التوجه على باقي الشركاء الغائبين عن جلستنا اليوم؟" لكشف دور الأب المؤسس وحذر المدير المالي.',
            actionableDrill: 'Use the Voss test: "What is your father’s primary concern about bringing an outside merchant bank into the family legacy?"',
            actionableDrillAr: 'طبق سؤال فوس: "ما هو التخوف الأكبر لدى والدك المستشار المؤسس من إدخال بنك استثماري شريك في هذا التوقيت؟"'
          }
        ],
        interviewApplication: 'In your interview, ask about the organizational ecosystem: "How does this department interface with product engineering and executive finance when approving cross-functional initiatives?"',
        interviewApplicationAr: 'في المقابلة، استكشف المنظومة المؤسسية: "كيف يتكامل هذا القطاع مع الإدارة المالية وفرق التطوير عند اعتماد المبادرات الاستراتيجية الكبرى؟"'
      },
      {
        id: 'value-anchoring-basis-points',
        title: 'Value Anchoring & Basis Points: Eliminating Foreign Currency Markups',
        titleAr: 'ترسيخ القيمة بالنقاط الأساسية (Basis Points): استئصال هوامش عمولات العملة',
        videoTimestamp: '14:20 - 16:34 (Live Pitch)',
        summary: 'Jordan digs into exact enterprise financials: Revenue of $27M, total debt of $150M with $22M hedged (leaving $128M unhedged debt). He identifies that their daily foreign currency conversions with China/Singapore are suffering from predatory broker markups, and anchors how direct exchange access saves hundreds of thousands in basis points.',
        summaryAr: 'غاص جوردان في الأرقام المالية الحقيقية: إيرادات الشركة 27 مليون دولار، وديونها 150 مليون دولار منها 22 مليوناً فقط مغطاة بالتحوط و128 مليوناً مكشوفة لتقلبات السوق! كشف جوردان أن تحويلات العملة اليومية بين أستراليا والصين وسنغافورة تلتهمها عمولات البنوك التقليدية المخفية، وبرهن كيف يوفر التحوط اللحظي المباشر مبالغ طائلة.',
        deepExplanation: `Notice how Jordan extracts the numbers without sounding invasive:
"How much are you currently hedging on a monthly basis? ... Revenue this year? ... $27 million."
Then he provides insider industry intelligence that reframes their perspective:
"The day-to-day foreign currency exchanges... is the biggest way for you to get clipped as a businessman. It’s the Wild West. What we do is deal with the cost of money—we don't mark up our trades; we buy and sell your money for you on the exchange in real-time. The amount of money that saves you percentage-wise is staggering."
He does not promise an unrealistic $10 million fantasy profit; he grounds the claim in pure operational reality:
"I’m not saying you’re going to make 10 million extra on your bottom line. But on a riskless basis, it shows you that I can save you 30% to 40% annually on currency friction, proving that I am a guy who knows what he’s doing."`,
        deepExplanationAr: `تأمل كيف استخرج جوردان الأرقام بمنتهى الرزانة:
"كم يبلغ حجم التحوط لديكم شهرياً؟.. وما هي إيرادات العام المنصرم؟.. 27 مليون دولار."
ثم قدم معلومة استخبارية من كواليس الصناعة أعادت تشكيل وعي العميل:
"تحويلات العملة الأجنبية اليومية في التصدير والاستيراد مع الصين هي أكبر ثغرة يتم فيها استنزاف أرباح رجل الأعمال.. إنها كالغرب المتوحش. ما نفعله نحن أننا لا نضع هوامش ربح خفية فوق سعر الصرف، بل نشتري ونبيع عملتك في البورصة اللحظية بسعر التكلفة المباشر.. والوفر المالي المحقق بنقاط الأساس مذهل".
ولم يطلق وعوداً خيالية زائفة، بل ربط كلامه بالواقع المحسوب:
"أنا لا أعدك بـ 10 ملايين إضافية في أرباحك، لكنني سأثبت لك عملياً وبلا أي مخاطرة توفير 30% إلى 40% من تكاليف تحويل العملة، لتتأكد بعينيك أنك أمام رجل يفهم عمله باحترافية مطلقة".`,
        keyInsights: [
          'Enterprise buyers respect realistic, conservative, percentage-based savings far more than hyped-up promises.',
          'Exposing hidden industry friction (like FX dealer spreads) positions you as their protective insider ally.',
          'Always tie abstract financial services to concrete bottom-line margin preservation.'
        ],
        keyInsightsAr: [
          'قيادات الشركات الكبرى تحترم الأرقام المتحفظة الموثوقة والنسب الدقيقة، وتنفر من الوعود الوردية الفضفاضة.',
          'كشف الهدر المالي الخفي في السوق (كهوامش الصرف المستترة) يجعلك في نظر العميل الحليف الأمين الذي يحمي أمواله.',
          'اربط دائماً استشاراتك الفنية بزيادة صافي الأرباح وحماية هوامش التشغيل.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Financial Sales Architect',
            roleAr: 'مهندس مبيعات الخدمات المالية',
            sourceWork: 'LMK Live Pitch',
            sourceWorkAr: 'مفاوضات بنك LMK الحية',
            quote: 'I take medium-sized companies and turn them into big companies. It’s not a question of money; it’s a question of percentage savings and benchmark performance.',
            quoteAr: 'أنا متخصص في أخذ الشركات المتوسطة وتحويلها لكيانات عملاقة. المسألة ليست كم تكسب غداً، بل نسبة الوفر المحققة وإثبات الجدارة بالأرقام.',
            synthesis: 'Belfort demonstrates that modest, verifiable percentage proofs build unassailable credibility for subsequent mega-transactions (bond offerings, going public).',
            synthesisAr: 'يوضح بلفورت أن إثبات الكفاءة في صفقة صغيرة موثقة يمهد الطريق لصفقات عملاقة قادمة كطرح السندات والاكتتاب العام.',
            actionableDrill: 'Translate technical savings into executive clarity: "Saving 15 basis points on your international treasury transactions adds $120,000 pure cash directly to your operational reserve."',
            actionableDrillAr: 'ترجم الوفر الفني إلى لغة مجلس الإدارة: "توفير 15 نقطة أساس في تحويلات الخزانة يضخ 120 ألف دولار كاش صافٍ في حساب احتياطياتكم التشغيلية".'
          },
          {
            name: 'Brian Tracy',
            nameAr: 'برايان تريسي',
            role: 'Author & Business Consultant',
            roleAr: 'خبير استشارات الأعمال والنمو',
            sourceWork: 'The Psychology of Selling',
            sourceWorkAr: 'كتاب "سيكولوجية البيع"',
            quote: 'Cost versus Value: Price is what you pay today; cost is what you incur over the lifetime of the asset. Frame your solution as the lowest net cost alternative.',
            quoteAr: 'السعر مقابل القيمة: السعر هو ما تدفعه اليوم، بينما التكلفة الحقيقية هي ما تتحمله طوال عمر المشروع. اجعل حلك هو الأقل تكلفة صافية على المدى الطويل.',
            synthesis: 'Tracy teaches sellers to expose the "Cost of Cheap Money": saving 2 basis points upfront with a predatory bank might cost you the flexibility to expand in Asia later.',
            synthesisAr: 'يعلمنا تريسي فضح "تكلفة التمويل الرخيص ظاهرياً": توفير دراهم معدودة مع بنك جامد قد يحرمك من المرونة المطلوبة لإنقاذ مصنعك في آسيا لاحقاً.',
            actionableDrill: 'Contrast upfront fees with total enterprise value: "You can save 2 basis points with a rigid lender, or partner with us to ensure flexible liquidity when you acquire your Asian processing facility."',
            actionableDrillAr: 'قارن بين التوفير الظاهري والقيمة الاستراتيجية: "يمكنك التوفير الظاهري مع بنك تقليدي، أو التحالف معنا لنضمن لك سيولة مرنة تمكنك من الاستحواذ على منشأتك الصينية وقتما تشاء".'
          },
          {
            name: 'Oren Klaff',
            nameAr: 'أورين كلاف',
            role: 'Managing Director of Intersection Capital',
            roleAr: 'خبير التمويل والاستثمار',
            sourceWork: 'Pitch Anything',
            sourceWorkAr: 'كتاب "Pitch Anything"',
            quote: 'The Economics Frame: You must command the numbers. When you analyze someone’s balance sheet faster and more accurately than they do, you immediately seize alpha status in the room.',
            quoteAr: 'إطار الاقتصاد والأرقام: يجب أن تكون سيد الأرقام في الغرفة. حين تحلل ميزانية العميل بدقة وسرعة تفوق تحليله هو لها، تفرض هيبتك السيادية فوراً.',
            synthesis: 'Klaff shows that mastering industry-specific financial metrics (basis points, debt service ratios, shelf-life spoilage rates) triggers instantaneous respect from CEOs.',
            synthesisAr: 'يؤكد كلاف أن إتقان المصطلحات المالية المتخصصة (نقاط الأساس، نسب تغطية الديون، معدلات إهلاك المخزون) يفرض احترام الرؤساء التنفيذيين في الحال.',
            actionableDrill: 'Conduct financial mental math drills so you can calculate percentages, basis points, and annualized savings instantly without breaking eye contact.',
            actionableDrillAr: 'تدرب على الحساب الذهني السريع لنسب الوفر ومعدلات النمو حتى تستحضر الأرقام بثقة تامة دون أن تفقد التواصل البصري مع العميل.'
          }
        ],
        interviewApplication: 'In your interview, don’t just say "I saved money." Say: "I audited our cross-border logistics contracts and eliminated a 7.2% hidden routing margin, returning $340,000 to EBITDA within our first 6 months."',
        interviewApplicationAr: 'في المقابلة، لا تقل مجرد "وفرت في التكاليف". بل قل بدقة: "قمت بمراجعة عقود سلاسل الإمداد الدولية واستأصلت هامشاً خفياً بنسبة 7.2%، مما أعاد 340 ألف دولار كاش لصافي الأرباح التشغيلية في أول 6 أشهر بفضل الله".'
      },
      {
        id: 'the-30-day-benchmark-trial',
        title: 'The 30-Day Benchmark Trial & The "Reasonable Man" Close',
        titleAr: 'اختبار الجدارة في 30 يوماً وإغلاق "الرجل العاقل المنصف"',
        videoTimestamp: '17:00 - 22:27 (Live Pitch)',
        summary: 'When the client balks at trust ("We don’t know anything about you, banking in agriculture is built on family legacy"), Jordan doesn’t panic. He re-frames trust: "If I’d been your broker for 3 years making you money, you’d say Jordan just take over, right? So let me re-introduce myself..." Then he closes with a micro-commitment 30-day trial and the classic phrase: "Does that sound fair enough?"',
        summaryAr: 'حين تردد العميل في منح الثقة ("نحن عائلة محافظة ولا نعرف تاريخ بنككم والزراعة تقوم على الولاء القديم")، لم يرتبك جوردان، بل أعاد تأطير الثقة ببراعة: "لو كنت وسيطكم منذ 3 سنوات وأربحكم بانتظام لقلت لي تولَّ الأمر فوراً أليس كذلك؟ اسمح لي أن أعرفك بنفسي وبما أؤمن به..". ثم حسم الصفقة بتجربة 30 يوماً مصغرة وبنبرة الرجل العاقل: "أليس هذا عين الإنصاف؟".',
        deepExplanation: `This is the pinnacle of high-stakes corporate objection handling:
1. Empathy & Hypothetical Agreement: Jordan asks: "If I had been your broker for the last 3 or 4 years making you money consistently... you wouldn’t be saying let me think about it, you’d say take over, am I right about that?" The client smiles and admits: "Yeah, of course."
2. The Re-Introduction of Integrity: "I get that you don’t know me. So let me tell you about myself: My name is Jordan Belfort... I put my client’s needs above everything else. I work around the clock. I don’t get rich on one transaction; my business is built only on referrals."
3. The Company 10: "LMK is in business since 1886. We didn’t get to where we are by burning clients or working on 30-day trials and disappearing."
4. The Downside vs. Upside: "What's the worst that can happen? Let's say you hedge a small amount through me and lose one basis point. Will that put you in the poor house? No. And on the upside, if I save you $27,000, you have a benchmark that I’m the real deal."
5. The Close: "I'm not asking to get married today; give me 30 days to prove myself. Sound fair enough?" The client concedes: "It sounds reasonable." Done!`,
        deepExplanationAr: `هذا هو الدرس الأسمى في التعامل مع اعتراضات الثقة لدى المؤسسات الكبرى:
1. التعاطف والافتراض الذكي: سأل جوردان: "لو كنت وسيطك المالي لثلاث سنوات سابقة وأربحك في كل صفقة، هل كنت ستتردد؟ أم ستقول لي تولَّ الحساب فوراً؟" فابتسم العميل وقال: "بالتأكيد كنت سأوافق فوراً".
2. إعادة التعريف بالهوية والأمانة: "أنا مقدر أنك لا تعرفني شخصياً بعد.. لذا دعني أعرفك بنفسي: اسمي جوردان بلفورت.. أضع مصلحة العميل فوق أي اعتبار، وأعمل بلا كلل لأكون استشارياً شخصياً معك خطوة بخطوة.. وأنا لا أثري من صفقة واحدة، بل أبني عملي بالكامل على السمعة وترشيحات الشركاء المخلصين".
3. ترسيخ ثقة المؤسسة (الشركة): "بنك LMK يعمل منذ عام 1886، ولم نصل لهذه المكانة بالعبث مع العملاء أو التراجع في الأزمات".
4. الموازنة العاقلة بين الأسوأ والأفضل: "ما هو أسوأ ما قد يحدث؟ لنجرب شريحة صغيرة جداً لمدة شهر، فلو خسرت نقطة أساس واحدة فهل ستفلس شركتكم؟ لا بالتأكيد. ولكن لو وفرت لك 27 ألف دولار، فقد كسبت شريكاً يحمي أموالك مدى الحياة".
5. الإغلاق بنبرة الإنصاف: "أنا لا أطلب الزواج اليوم؛ اطلب فرصة 30 يوماً فقط لأثبت جدارتي بالأرقام.. أليس هذا عين الإنصاف والعقل؟" فأجاب العميل: "يبدو هذا منصفاً وعقلانياً جداً". وتم فتح الحساب!`,
        keyInsights: [
          'Never ask a new corporate enterprise client for 100% of their business upfront; that triggers intense organizational resistance.',
          'The 30-day benchmark trial lowers their action threshold to near zero while giving you the platform to prove undeniable value.',
          '"Sound fair enough?" delivered with the Reasonable Man tonality is the most disarming closing question in sales history.'
        ],
        keyInsightsAr: [
          'إياك أن تطلب من مؤسسة كبرى نقل 100% من أعمالها إليك فجأة في أول جلسة؛ فهذا يفجر مقاومة عاتية.',
          'التجربة المصغرة (30-Day Benchmark Trial) تخفض حاجز التردد إلى الصفر، وتمنحك الفرصة لإثبات جدارتك بالأرقام الحية.',
          'عبارة: "أليس هذا منصفاً وعادلاً؟" بنبرة الرجل العاقل الرزين هي أقوى جملة إغلاق نفسية تذيب التردد في تاريخ التفاوض.'
        ],
        top3Masters: [
          {
            name: 'Jordan Belfort',
            nameAr: 'جوردان بلفورت',
            role: 'Straight Line Creator',
            roleAr: 'مؤسس نظام الخط المستقيم',
            sourceWork: 'LMK Live Pitch Demonstration',
            sourceWorkAr: 'المحاكاة الحية لبنك LMK',
            quote: 'I believe in starting small because I know I can prove myself to you. I’m not asking to get married today; give me 30 days. Believe me, you’ll be a client for life. Sound fair enough?',
            quoteAr: 'أنا أؤمن بالبدء بخطوة صغيرة لأنني واثق من إثبات جدارتي. لا أطلب الزواج اليوم؛ امنحني 30 يوماً فقط، وأعدك أنك ستكون شريكاً مدى الحياة. أليس هذا عين الإنصاف؟',
            synthesis: 'Belfort demonstrates that closing is not about winning an argument; it is about offering an irresistible, low-risk proposition that makes saying NO seem completely unreasonable.',
            synthesisAr: 'يوضح بلفورت أن الإغلاق ليس انتصاراً في سجال كلامي، بل تقديم عرض آمن ورصين بحيث يصبح رفضه تصرفاً منافياً للعقل والمنطق.',
            actionableDrill: 'Deliver the "Sound fair enough?" tonality: Keep your chin level, soften your volume, slightly raise the ending pitch, and remain totally silent until they speak.',
            actionableDrillAr: 'تدرب على نبرة "أليس هذا منصفاً؟": ابق رأسك ثابتاً، اخفض نبرتك قليلاً بدفء مع رفع خفيف في نهاية الجملة، ثم اصمت تماماً حتى ينطق العميل.'
          },
          {
            name: 'Chris Voss',
            nameAr: 'كريس فوس',
            role: 'Author of Never Split the Difference',
            roleAr: 'مؤلف "Never Split the Difference"',
            quote: 'The F-word in Negotiation is FAIR. When you invoke fair enough with sincerity and zero aggression, you appeal to the deepest human craving for justice and reason.',
            quoteAr: 'الكلمة السحرية في التفاوض هي "الإنصاف" (Fair). عندما تسأل بصدق: هل هذا منصف؟ فإنك تخاطب أعمق غريزة بشرية للعدل والإنصاف.',
            synthesis: 'Voss warns against using "fair" manipulatively, but acknowledges that offering a fair, verifiable test forces the counterpart to look into their own conscience.',
            synthesisAr: 'يحذر فوس من استخدام كلمة الإنصاف بخبث، لكنه يثبت أن طرح اختبار عادل يخاطب ضمير الطرف الآخر ويجعله يوافق باحترام.',
            actionableDrill: 'Combine with calibration: "We want to ensure you are 100% protected. If after 30 days you don’t see the benchmark gains, we part ways with no hard feelings. Does that sound fair?"',
            actionableDrillAr: 'ادمجها بالمعايرة: "كل ما يهمنا هو أن تكون محميّاً بالكامل. لو لم ترَ الوفر الرقمي الموعود خلال 30 يوماً، سننسحب بأخوة ودون أي التزام.. هل ترى هذا منصفاً؟"'
          },
          {
            name: 'Robert Cialdini',
            nameAr: 'روبرت سيالديني',
            role: 'Regents Professor of Psychology',
            roleAr: 'أستاذ علم النفس ومؤلف التأثير',
            sourceWork: 'Influence: Science and Practice',
            sourceWorkAr: 'كتاب "التأثير: العلم والتطبيق"',
            quote: 'The Foot-in-the-Door Technique: Gaining compliance on a small, low-risk request dramatically increases the likelihood of full compliance on major commitments later.',
            quoteAr: 'تقنية وضع القدم في الباب (Foot-in-the-Door): كسب موافقة العميل على خطوة تجريبية صغيرة آمنة يضاعف احتمالية توقيعه على الصفقات المليونية لاحقاً.',
            synthesis: 'Cialdini proved that once a customer signs the initial paperwork and becomes an active client (even for $1,000), their self-concept transforms into a "buyer" of your services.',
            synthesisAr: 'أثبت سيالديني تجريبياً أنه بمجرد أن يوقع العميل على فتح الحساب المبدئي ويصبح شريكاً نشطاً، تتغير هويته النفسية تجاهك ويصبح مستعداً للصفقات الكبرى.',
            actionableDrill: 'Always design a low-friction entry milestone: "Let’s not overhaul your entire tech stack today; let’s optimize your payment gateway first, prove the latency reduction, and expand from there."',
            actionableDrillAr: 'صمم دائماً خطوة دخول سهلة: "دعنا لا نغير المنظومة كاملة اليوم؛ دعنا نطور بوابة الدفع الإلكتروني أولاً، نثبت تسارع العمليات، ومن ثم نتوسع في باقي القطاعات بثقة".'
          }
        ],
        interviewApplication: 'In your interview: "I don’t expect you to take my word for it. I propose you assign me a real, existing business problem for my first 30 days as a strategic trial project. Judge me purely on the tangible output and team integration. Does that sound fair enough?"',
        interviewApplicationAr: 'في المقابلة: "لا أطلب من حضراتكم تصديق كلامي على علاته؛ بل أقترح أن تكلفوني بأصعب معضلة تشغيلية تواجهونها خلال أول 30 يوماً كمشروع اختبار عملي، واحكموا عليّ من خلال النتائج الملموسة على أرض الواقع.. أليس هذا عين الإنصاف؟"'
      }
    ]
  }
];
