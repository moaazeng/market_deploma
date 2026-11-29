import { ExamQuestion } from '../types';

export const comprehensiveExamQuestions: ExamQuestion[] = [
  {
    id: 'q-1',
    category: 'The First 4 Seconds',
    categoryAr: 'الـ 4 ثوانٍ الأولى',
    scenario: 'You dial a corporate CEO or walk into a high-stakes board interview. Within the first 4 seconds, what subconscious judgment does their brain make?',
    scenarioAr: 'اتصلت برئيس تنفيذي لشركة كبرى أو دخلت قاعة مقابلة مجلس الإدارة. خلال أول 4 ثوانٍ، ما هو التقييم اللاواعي الفوري الذي يصدره دماغه تجاهك؟',
    question: 'Which triad of traits must you project simultaneously to earn the immediate right to lead the conversation?',
    questionAr: 'ما هي الثلاثية الإلزامية التي يجب أن تنطبع في وجدانه فوراً لتنال حق قيادة الحوار باحترام؟',
    options: [
      {
        text: 'Polite, soft-spoken, and deferential to whatever the client wants to talk about.',
        textAr: 'أن تبدو مهذباً خفيض الصوت ومطيعاً ومستعداً للحديث في أي موضوع يختاره العميل.',
        isCorrect: false,
        explanation: 'Being overly submissive triggers the "subordinate frame", causing them to dismiss your authority.',
        explanationAr: 'المبالغة في الخضوع تجعلك تبدو كتابع ضعيف فيتجاهل عقله سلطتك المهنية.'
      },
      {
        text: 'Sharp as a tack, Enthusiastic as hell (bottled power), and an Expert in your field.',
        textAr: 'ذكي ولماح كالسيف، شغوف متوقد (طاقة مضغوطة هادئة)، وخبير معتمد في مجالك كطبيب جراح.',
        isCorrect: true,
        explanation: 'Correct! Humans defer to experts who are intellectually agile and carry quiet, magnetic conviction.',
        explanationAr: 'إجابة صحيحة تماماً! البشر مبرمجون بيولوجياً على الإنصات للخبراء الأذكياء أصحاب الطاقة الواثقة الرزينة.'
      },
      {
        text: 'Aggressive, loud, fast-talking, and reciting all your company credentials.',
        textAr: 'هجومي، عالي الصوت، سريع الحديث، وتسرد قائمة شهاداتك وإنجازات شركتك فوراً.',
        isCorrect: false,
        explanation: 'Aggression and loud volume are hallmarks of amateur, high-pressure pushers that repel high-value clients.',
        explanationAr: 'الصوت العالي والاندفاع سمات الباعة الهواة المزعجين الذين ينفر منهم أصحاب الصفقات الكبرى.'
      },
      {
        text: 'Witty, entertaining, asking casual personal questions about their weekend sports.',
        textAr: 'مرح وفكاهي وتسأل عن أحوال الطقس ومباريات نهاية الأسبوع لكسر الجليد.',
        isCorrect: false,
        explanation: 'Excessive irrelevant banter breaches boundary lines and signals you do not value their executive time.',
        explanationAr: 'الدردشة التافهة في بداية الاجتماع تكسر حدود الخط المستقيم وتوحي بأنك لا تقدر قيمة الوقت الثمين.'
      }
    ]
  },
  {
    id: 'q-2',
    category: 'Straight Line Architecture',
    categoryAr: 'هندسة الخط المستقيم',
    scenario: 'A prospect in an enterprise meeting keeps wandering off-topic, complaining about inflation and their neighbor’s dog.',
    scenarioAr: 'أثناء اجتماع عمل، استطرد العميل في الحديث خارج الموضوع وبدأ يشتكي من التضخم ومن كلب جاره المزعج.',
    question: 'According to Straight Line rules, what is your immediate tactical responsibility?',
    questionAr: 'وفقاً لقواعد نظام الخط المستقيم الصارمة، ما هو واجبك التكتيكي الفوري؟',
    options: [
      {
        text: 'Let them speak for 45 minutes because building rapport means listening to anything they say.',
        textAr: 'تتركه يسترسل لمدة 45 دقيقة لأن بناء الود يتطلب الاستماع لأي شيء يقوله العميل دون مقاطعة.',
        isCorrect: false,
        explanation: 'Allowing unbounded spiraling bleeds emotional momentum and surrenders proactive control.',
        explanationAr: 'ترك الحوار يخرج عن المسار يستنزف الوقت ويبدد طاقة اليقين ويسلبك زمام القيادة.'
      },
      {
        text: 'Interrupt aggressively and state that their personal life is totally irrelevant to this sale.',
        textAr: 'تقاطعه بحدة وتخبره أن حياته الشخصية لا تهمك وأنك هنا للحديث في البيزنس فقط.',
        isCorrect: false,
        explanation: 'Hostile interruption completely destroys rapport.',
        explanationAr: 'المقاطعة الفجة تكسر التوافق النفسي وتحول اللقاء إلى صدام.'
      },
      {
        text: 'Gracefully acknowledge with warmth, then pivot back inside the straight line boundary with a diagnostic question.',
        textAr: 'تتفاعل معه بلباقة وبسمة دافئة، ثم تعيده برفق داخل حدود الخط المستقيم بسؤال تشخيصي ذكي.',
        isCorrect: true,
        explanation: 'Correct! You hold boundaries above and below the line, always steering the conversation proactively toward the close.',
        explanationAr: 'صحيح تماماً! تحافظ على الحدود العليا والسفلى للخط المستقيم، وتعيده بلباقة للمسار المؤدي للهدف.'
      },
      {
        text: 'Immediately drop your price to regain their wandering attention.',
        textAr: 'تعرض عليه خصماً فورياً على السعر لتجذب انتباهه الشارد مجدداً.',
        isCorrect: false,
        explanation: 'Dropping price unprompted signals desperation and zero confidence.',
        explanationAr: 'خفض السعر دون مبرر علامة ضعف فاضحة وانهيار تام للثقة.'
      }
    ]
  },
  {
    id: 'q-3',
    category: 'The "Sell Me This Pen" Paradigm',
    categoryAr: 'شفرة "بع لي هذا القلم"',
    scenario: 'The interview panel suddenly pushes a Montblanc ballpoint pen across the polished conference table and says: "Sell me this pen."',
    scenarioAr: 'فجأة دفعت لجنة المقابلة قلماً فاخراً على طاولة الاجتماعات وقالت لك بحزم: "بع لي هذا القلم الآن".',
    question: 'What is the master closer’s immediate response?',
    questionAr: 'ما هو الرد النموذجي الفوري للمفاوض السيادي العبقري؟',
    options: [
      {
        text: 'Start highlighting the German engineering, the gold nib, and the refillable waterproof ink.',
        textAr: 'تبدأ فوراً بوصف الصناعة الألمانية للقلم، ومشبكه الذهبي، وحبره المقاوم للماء الذي لا يجف.',
        isCorrect: false,
        explanation: 'Pitching features before intelligence gathering is the textbook failure of rookie salespeople.',
        explanationAr: 'سرد المزايا والمواصفات قبل تشخيص الاحتياج هو الخطأ الكلاسيكي لـ 99% من الهواة.'
      },
      {
        text: 'Steal the pen and say: "If you want it back, you have to buy it from me!"',
        textAr: 'تخفي القلم في جيبك وتقول بضحك: "لو أردت استعادته فعليك بشرائه مني الآن!".',
        isCorrect: false,
        explanation: 'Gimmicks and party tricks prove zero professional consulting capability.',
        explanationAr: 'الحيل الاستعراضية الرخيصة تسقط هيبتك وتثبت افتقارك للعمق الاستشاري الرصين.'
      },
      {
        text: 'Pause, establish calm eye contact, and ask diagnostic questions about their writing needs, contract habits, and values.',
        textAr: 'تتوقف لثانيتين برزانة، تتواصل بصرياً بهدوء، وتطرح أسئلة تشخيصية عن عاداتهم في توقيع العقود وما يقدرونه في القلم.',
        isCorrect: true,
        explanation: 'Correct! You diagnose first. If they don’t need or value a pen, you cannot sell it ethically or effectively.',
        explanationAr: 'صحيح 100%! التشخيص أولاً كطبيب؛ لتعرف هل يستخدم القلم في عقود كبرى، وما هي معاييره قبل طرح أي حل.'
      },
      {
        text: 'Refuse the test because pens are obsolete in the modern digital age.',
        textAr: 'ترفض الاختبار بحجة أن الأقلام أصبحت من الماضي في العصر الرقمي الحديث.',
        isCorrect: false,
        explanation: 'Defensiveness and avoiding situational challenges disqualifies you on the spot.',
        explanationAr: 'التهرب والاعتراض السلبي على الاختبار يخرجك من المقابلة فوراً.'
      }
    ]
  },
  {
    id: 'q-4',
    category: 'The Three 10s',
    categoryAr: 'عناصر الـ 10 الثلاثة',
    scenario: 'Your prospect loves your software solution (gives it a 10/10) and has full budget, yet after you present pricing, they say: "Let me think about it."',
    scenarioAr: 'عميلك معجب جداً بنظامك البرمجي (يقيمه بـ 10/10) ويمتلك الميزانية، لكن عند طلب التوقيع قال: "دعني أفكر في الأمر".',
    question: 'According to the Three 10s Safe-Cracking combination, what is the most likely hidden reason?',
    questionAr: 'وفقاً لشفرة فتح الخزنة بالـ 10 الثلاثة، ما هو السبب الخفي الحقيقي وراء تردده؟',
    options: [
      {
        text: 'They genuinely have to think about it and you should wait 3 weeks to follow up.',
        textAr: 'هو صادق تماماً ويحتاج للتفكير بعمق وعليك الانتظار 3 أسابيع قبل الاتصال به.',
        isCorrect: false,
        explanation: 'Procrastination is almost always a smoke screen for unresolved uncertainty.',
        explanationAr: 'التسويف في 95% من الحالات مجرد قناع يخفي شكوكاً داخلية غير مصرح بها.'
      },
      {
        text: 'They lack sufficient certainty in either YOU (trust/integrity) or the COMPANY (stability/customer service).',
        textAr: 'درجة يقينه فيك شخصياً (النزاهة/الثقة) أو في شركتك (الاستقرار/خدمة ما بعد البيع) ما زالت منخفضة دون الـ 10.',
        isCorrect: true,
        explanation: 'Correct! If they love the product but stall, numbers 2 (You) or 3 (Company) are deficient.',
        explanationAr: 'إجابة صحيحة! إذا عشق المنتج وماطل في التوقيع، فالخلل يكمن في عدم اكتمال ثقته في شخصك أو في كيانك الضامن.'
      },
      {
        text: 'The color of your presentation slides was displeasing to their eye.',
        textAr: 'ألوان شرائح العرض التقديمي لم تعجب ذوقه الشخصي.',
        isCorrect: false,
        explanation: 'Superficial aesthetics are never the core barrier when product value is acknowledged.',
        explanationAr: 'التفاصيل الهامشية لا تعطل الصفقات حين تكون القيمة الجوهرية واضحة.'
      },
      {
        text: 'They are playing a game to force you to work over the weekend.',
        textAr: 'يتعمد التلاعب بك ليجبرك على العمل والضغط في عطلة نهاية الأسبوع.',
        isCorrect: false,
        explanation: 'Assuming malice blinds you to the psychological combination lock.',
        explanationAr: 'افتراض سوء النية يعميك عن فك شفرة الخزنة النفسية بدقة.'
      }
    ]
  },
  {
    id: 'q-5',
    category: 'Straight Line Looping',
    categoryAr: 'التكرار التراكمي في الخط المستقيم',
    scenario: 'You ask for the order for the first time. The client responds: "It looks interesting, but let me check with my accountant first."',
    scenarioAr: 'طلبت توقيع العقد لأول مرة، فرد العميل: "العرض يبدو جيداً، لكن دعني أراجع محاسبي أولاً".',
    question: 'What is the correct protocol for Loop #1?',
    questionAr: 'ما هو البروتوكول التكتيكي الصحيح للدورة التراكمية الأولى (Loop 1)؟',
    options: [
      {
        text: 'Argue that their accountant doesn’t understand marketing and they should make their own decisions.',
        textAr: 'تجادل العميل وتقول له إن المحاسب لا يفهم في التسويق وعليه أن يأخذ قراره بنفسه كرجل أعمال.',
        isCorrect: false,
        explanation: 'Attacking their trusted advisors alienates the prospect permanently.',
        explanationAr: 'مهاجمة مستشاري العميل يجعله ينفر منك ويراك خصماً غير ناضج.'
      },
      {
        text: 'Deflect with the "Money Aside" tone to test product certainty, then loop back to build on the product and transition to selling yourself.',
        textAr: 'تصده بنبرة "بمعزل عن المال حالياً" لقياس قناعته بالمنتج، ثم تدور لتعزز قوة الحل وتنتقل لبيع شخصك وأمانتك.',
        isCorrect: true,
        explanation: 'Correct! Deflect the smoke screen, confirm their score on the product, and introduce the second layer of certainty.',
        explanationAr: 'صحيح 100%! تحيد العذر الدخاني، وتتأكد من قناعته بالحل، ثم تضيف طبقة اليقين الثانية بشخصك وأمانتك.'
      },
      {
        text: 'Pack your briefcase, hand them a brochure, and say you will call next month.',
        textAr: 'تجمع أوراقك في حقيبتك وتعطيه بروشور مطبوعاً وتقول له سأتصل بك الشهر القادم.',
        isCorrect: false,
        explanation: 'Surrendering at the first objection forfeits 80% of closable deals.',
        explanationAr: 'الاستسلام عند أول اعتراض يعني فقدان 80% من الصفقات القابلة للإغلاق.'
      },
      {
        text: 'Demand to know the accountant’s home phone number immediately.',
        textAr: 'تطلب منه رقم هاتف المحاسب الشخصي لتتصل به الآن وتضغط عليه.',
        isCorrect: false,
        explanation: 'Aggressive boundary violation destroys executive rapport.',
        explanationAr: 'تجاوز حدود اللباقة المهنية يدمر التوافق ويغلق الباب في وجهك.'
      }
    ]
  },
  {
    id: 'q-6',
    category: 'The Action Threshold',
    categoryAr: 'حاجز التردد والفعل',
    scenario: 'Jordan’s father, Max, was notoriously difficult to close because he ran terrifying negative movies in his head.',
    scenarioAr: 'كان ماكس (والد جوردان بلفورت) من أصعب الشخصيات في الإقناع؛ لأنه كان يدير في رأسه أفلاماً سلبية مرعبة عن الندم والإفلاس.',
    question: 'How do you successfully "hijack" a prospect’s negative movie to lower their Action Threshold?',
    questionAr: 'كيف تنجح في "اختطاف" الفيلم السلبي في عقل العميل لخفض حاجز التردد لديه؟',
    options: [
      {
        text: 'Tell them that only cowards worry about the downside.',
        textAr: 'تقول له بتهور إن الجبناء فقط هم من يخشون الخسارة.',
        isCorrect: false,
        explanation: 'Insulting a client’s prudence triggers instant rejection.',
        explanationAr: 'إهانة حذر العميل تنهي المفاوضات فوراً.'
      },
      {
        text: 'Ask: "What’s the worst that can possibly happen?", verbally cap the downside as minor and survivable, then future-pace the massive upside.',
        textAr: 'تسأله بصدق: "ما هو أسوأ سيناريو يمكن أن يحدث؟"، وتثبت أن الخسارة مقيدة وضئيلة، ثم تنقله ليعيش روعة المكاسب المستقبلية.',
        isCorrect: true,
        explanation: 'Correct! By confronting the worst-case scenario honestly, their fear of ruin dissolves and the upside takes emotional hold.',
        explanationAr: 'إجابة عبقرية! بمواجهة أسوأ الاحتمالات بشجاعة وهدوء، يتلاشى شبح الخوف من الندم ويستقر اليقين في عقله.'
      },
      {
        text: 'Promise that your product has never had a single flaw in human history.',
        textAr: 'تقسم له بأغلظ الأيمان أن منتجك لم يشهد عيباً واحداً في تاريخ البشرية.',
        isCorrect: false,
        explanation: 'Absurd perfection claims trigger the internal BS detector instantly.',
        explanationAr: 'الادعاءات الخيالية المبتذلة تفجر رادار كشف الزيف لدى أي مشتري ذكي.'
      },
      {
        text: 'Threaten that prices will increase by 500% tomorrow morning.',
        textAr: 'تهدده بأن السعر سيتضاعف 5 مرات صباح الغد لو لم يوقع الآن.',
        isCorrect: false,
        explanation: 'Fake urgency is a repulsive dark pattern that destroys trust.',
        explanationAr: 'الاستعجال المصطنع والتهديد الزائف حيلة رخيصة تسقط هيبتك.'
      }
    ]
  },
  {
    id: 'q-7',
    category: 'The Pain Threshold',
    categoryAr: 'حاجز الألم الحرج',
    scenario: 'In the Maryland radiator story, why did Jordan’s father—who never let anyone touch his car—beg a random rural mechanic to fix it?',
    scenarioAr: 'في قصة مبرد السيارة في ماريلاند، لماذا توسل والد جوردان—الذي كان يقدس سيارته—لميكانيكي ريفي مجهول ليصلحها بأي ثمن؟',
    question: 'What psychological axiom about pain does this empirical story demonstrate?',
    questionAr: 'ما هي القاعدة النفسية الجوهرية بخصوص الألم التي تثبتها هذه القصة الواقعية؟',
    options: [
      {
        text: 'He was hypnotized by the mechanic’s uniform.',
        textAr: 'كان منوماً مغناطيسياً بسبب زي الميكانيكي.',
        isCorrect: false,
        explanation: 'Uniforms convey authority, but did not cause the sudden collapse in threshold.',
        explanationAr: 'المظهر مهم لكنه ليس السبب الجذري لانهيار حاجز التردد.'
      },
      {
        text: 'There is an inverse relationship between pain and action threshold: acute pain eliminates hesitation and compels immediate action.',
        textAr: 'هناك علاقة عكسية رياضية بين الألم وحاجز الفعل: الألم الحاد الضاغط يسحق التردد ويجبر العقل على اتخاذ القرار الفوري.',
        isCorrect: true,
        explanation: 'Correct! When stranded in the dark with his family in danger, his action threshold collapsed to zero.',
        explanationAr: 'صحيح 100%! حين تعطلت سيارته في الظلام وأسرته في خطر، انهار حاجز التردد إلى الصفر ودفع دون مفاصلة.'
      },
      {
        text: 'People always make logical decisions regardless of circumstances.',
        textAr: 'الناس يتخذون دائماً قرارات منطقية باردة بغض النظر عن وطأة الظروف المحيطة.',
        isCorrect: false,
        explanation: 'Decisions under acute crisis are emotionally driven by pain relief.',
        explanationAr: 'القرارات في لحظات الأزمات الحادة تحركها غريزة الخلاص من الألم أولاً.'
      },
      {
        text: 'Car mechanics are inherently better negotiators than investment bankers.',
        textAr: 'ميكانيكيو السيارات مفاوضون أكفأ من خبراء بنوك الاستثمار.',
        isCorrect: false,
        explanation: 'The power resided entirely in the buyer’s acute situational pain, not the mechanic’s pitch.',
        explanationAr: 'القوة كانت نابعة بالكامل من وجع العميل الضاغط وليس من براعة الميكانيكي.'
      }
    ]
  },
  {
    id: 'q-8',
    category: 'The 10 Tonalities',
    categoryAr: 'نبرات الصوت العشر',
    scenario: 'You are closing an enterprise pilot and say: "Give me 30 days. If I fail, fire me. Does that sound fair enough?"',
    scenarioAr: 'أنت في ختام جلسة مفاوضات مع شركة كبرى وتقول: "امنحني 30 يوماً فقط.. فإن أخفقت ألغِ التعامل فوراً.. أليس هذا عين الإنصاف والعقل؟".',
    question: 'Which tonality are you deploying, and what acoustic dynamic must accompany it?',
    questionAr: 'ما هي النبرة المستخدمة هنا، وما هي الآلية الصوتية الحتمية المصاحبة لها؟',
    options: [
      {
        text: 'The Reasonable Man Tone—conversational mid-level volume, level chin, slight rising tail, followed by absolute silence.',
        textAr: 'نبرة الرجل العاقل المنصف—طبقة صوت متوسطة ودية، ذقن مستوٍ، ارتفاع طفيف في نهاية الكلمة، يتبعه صمت مطبق تام.',
        isCorrect: true,
        explanation: 'Correct! "Sound fair enough?" delivered with reasonableness and silence puts the burden of fairness onto the buyer.',
        explanationAr: 'إجابة استثنائية! نبرة الرجل العاقل مع الصمت المطبق تضع عبء الإنصاف على ضمير المشتري.'
      },
      {
        text: 'The Scarcity Whisper—screaming loudly into the phone receiver to show aggressive dominance.',
        textAr: 'همس الندرة—بالصراخ بصوت عالٍ في الهاتف لفرض السيطرة بقوة.',
        isCorrect: false,
        explanation: 'Scarcity is whispered with bottled energy, not shouted.',
        explanationAr: 'الندرة تُقال بهمس ذي طاقة مضغوطة ولا تُصرخ أبداً.'
      },
      {
        text: 'The Grand Inquisitor Tone—pointing an accusing finger and demanding an immediate yes.',
        textAr: 'نبرة المحقق الفض—بالإشارة بإصبع الاتهام وإلزام العميل بقول نعم حالاً.',
        isCorrect: false,
        explanation: 'Interrogator tones shatter rapport and trigger defensive hostility.',
        explanationAr: 'نبرة الاستجواب تدمر التوافق النفسي وتفجر المقاومة العدائية.'
      },
      {
        text: 'The Sarcastic Shrug—laughing mockingly at their hesitation.',
        textAr: 'نبرة السخرية والاستهزاء بتردد العميل وخوفه.',
        isCorrect: false,
        explanation: 'Sarcasm is fatal to trust and executive standing.',
        explanationAr: 'التهكم والاستهزاء يقضي على أي احترام أو فرصة للشراكة.'
      }
    ]
  },
  {
    id: 'q-9',
    category: 'LMK Live Pitch Analysis',
    categoryAr: 'تحليل صفقة بنك LMK الحية',
    scenario: 'In the live Australian pitch, the organic dairy CEO worried about entering China and asked whether they should partner or buy land.',
    scenarioAr: 'في اللقاء الحي بأستراليا، كان المدير التنفيذي لشركة الألبان متخوفاً من دخول السوق الصيني ومتردداً بين الشراكة أو شراء مزارع هناك.',
    question: 'How did Jordan identify the financial leverage point without offering a premature pitch?',
    questionAr: 'كيف استخرج جوردان نقطة الارتكاز المالي الكبرى دون أن يتسرع بعرض حلول قبل الأوان؟',
    options: [
      {
        text: 'He pitched a $50 million loan immediately before understanding their revenue.',
        textAr: 'عرض عليهم قرضاً بـ 50 مليون دولار فوراً قبل أن يعرف حجم إيراداتهم.',
        isCorrect: false,
        explanation: 'Premature selling before discovery breaches the Straight Line Syntax.',
        explanationAr: 'عرض القروض قبل التشخيص انتهاك صارخ لتسلسل الخط المستقيم.'
      },
      {
        text: 'He probed their organizational structure (brother in marketing, father advisory, CFO) and uncovered that $128M of their debt was unhedged against currency fluctuations.',
        textAr: 'استكشف هيكل إدارة العائلة (الأخ للتسويق، الأب مستشار، المدير المالي) وكشف أن 128 مليون دولار من ديونهم مكشوفة بلا تحوط ضد تقلبات العملة.',
        isCorrect: true,
        explanation: 'Correct! By mapping stakeholders and financial reality ($27M revenue, unhedged foreign currency), he located the exact basis point value lever.',
        explanationAr: 'صحيح بدقة! كشف خريطة الشركاء والواقع المالي، وحدد ثغرة فروق العملة كنقطة تفوق استراتيجية.'
      },
      {
        text: 'He told them organic milk is a dying industry and they should pivot to crypto.',
        textAr: 'أخبرهم أن الألبان العضوية صناعة ميتة وعليهم التحول للاستثمار في العملات الرقمية.',
        isCorrect: false,
        explanation: 'Insulting a prospect’s core livelihood is an unforgivable rookie blunder.',
        explanationAr: 'إهانة مجال عمل العميل وتاريخه خطأ ساذج لا يقع فيه محترف.'
      },
      {
        text: 'He asked them to fire their current primary bank on the spot.',
        textAr: 'طلب منهم طرد بنكهم التاريخي القديم فوراً ونقل كافة الحسابات له.',
        isCorrect: false,
        explanation: 'Jordan explicitly stated: "I don’t want to interfere with your existing banking relationships; give me a small 30-day trial."',
        explanationAr: 'أكد جوردان بذكاء: "لا أطلب استبدال بنككم القديم؛ بل امنحني شريحة صغيرة للتجربة وإثبات الجدارة".'
      }
    ]
  },
  {
    id: 'q-10',
    category: 'Cultural Sales: Egyptian Market',
    categoryAr: 'المبيعات الثقافية: السوق المصري',
    scenario: 'You are negotiating an enterprise contract with a prominent Egyptian family enterprise in Cairo. The CEO invites you for mint tea, praises your pedigree, but says: "يا باشا إحنا حبايب، نزلنا 20% عشان نفتح باب شغل كبير".',
    scenarioAr: 'تفاوض على صفقة كبرى مع شركة عائلية مرموقة في القاهرة. استضافك رئيس مجلس الإدارة بكرم وشاي بالنعناع، وقال بابتسامة: "يا باشا إحنا حبايب ومعرفتك مكسب، نزلنا 20% عشان نفتح باب شغل كبير سوا".',
    question: 'How does an elite sovereign closer handle this delicate cultural moment without destroying profit margins?',
    questionAr: 'كيف يتعامل المفاوض السيادي مع هذه اللحظة الثقافية الحساسة دون أن يفرط في أرباحه أو يكسر أصول الود؟',
    options: [
      {
        text: 'Say coldly: "Our corporate policy strictly forbids discounts. Take it or leave it."',
        textAr: 'تقول بجفاء وبرود: "سياسة شركتنا تمنع الخصومات قطعياً.. هذا هو السعر واقبله أو ارفضه".',
        isCorrect: false,
        explanation: 'This cold rejection violates "الأصول والواجب" and will kill the relationship instantly.',
        explanationAr: 'هذا الرد الجاف يكسر الأصول والواجب وينهي الصفقة ويخسرك العميل للأبد.'
      },
      {
        text: 'Immediately agree to 20% and apologize for charging that much in the first place.',
        textAr: 'توافق فوراً على خصم الـ 20% وتعتذر له عن السعر المرتفع في البداية.',
        isCorrect: false,
        explanation: 'Surrendering immediately proves your initial price was inflated and destroys your perceived caliber.',
        explanationAr: 'الاستسلام الفوري يثبت أن السعر كان مبالغاً فيه ويسقط هيبتك كخبير مطلوب.'
      },
      {
        text: 'Honor his stature with the "Gift of Respect" (إكرام الخاطر): validate the friendship, offer a small symbolic honorarium adjustment, and protect scope with a long-term commitment.',
        textAr: 'تكرم مقامه باستراتيجية "شراء الخاطر": تؤكد اعتزازك بأخوته، وتقدم لفتة تقدير رمزية محبة واحتراماً، مع حماية نطاق العمل وتأكيد الشراكة الطويلة.',
        isCorrect: true,
        explanation: 'Correct! You give him the emotional victory of respect ("عشان خاطر معرفة الرجال") while safeguarding margins and brand prestige.',
        explanationAr: 'إجابة عبقرية! تمنحه الانتصار المعنوي والتقدير الذي يشرفه، مع حماية أرباحك ووقار مؤسستك.'
      },
      {
        text: 'Leave the room pretending to be deeply offended.',
        textAr: 'تغادر القاعة متظاهراً بالغضب والإهانة.',
        isCorrect: false,
        explanation: 'Emotional drama in professional business reflects immature instability.',
        explanationAr: 'افتعال الدراما والزعل في بيئة الأعمال يعكس عدم نضج مهني.'
      }
    ]
  },
  {
    id: 'q-11',
    category: 'The Doctor Frame',
    categoryAr: 'إطار الطبيب الجراح',
    scenario: 'You walk into the final executive round of an interview for a Senior Director of Growth position.',
    scenarioAr: 'دخلت الجولة النهائية لمقابلة وظيفة رئيس قطاع النمو والمبيعات الاستراتيجي.',
    question: 'How does the "Doctor Frame" dictate your internal identity and posture?',
    questionAr: 'كيف يحدد "إطار الطبيب الجراح" هويتك النفسية ووضعيتك داخل الغرفة؟',
    options: [
      {
        text: 'You hope they like you, laugh at all their jokes, and promise to work 90 hours a week for whatever salary they offer.',
        textAr: 'تتمنى أن تنال إعجابهم، وتبتسم لكل كلمة، وتعد بالعمل 90 ساعة أسبوعياً بأي راتب يحددونه.',
        isCorrect: false,
        explanation: 'This is the "Beggar Frame" which destroys executive respect.',
        explanationAr: 'هذا هو "إطار المتسول" الذي يقضي على أي احترام لمكانتك القيادية.'
      },
      {
        text: 'You act arrogant and refuse to answer their questions until they show you their balance sheet.',
        textAr: 'تتصرف بغرور وتعالٍ وترفض الإجابة عن أسئلتهم حتى يظهروا لك ميزانيتهم المالية.',
        isCorrect: false,
        explanation: 'Arrogance is a mask for weakness; true authority is calm, polite, and diagnostic.',
        explanationAr: 'التعالي قناع يخفي الضعف؛ بينما السلطة الحقيقية تفيض أدباً ورزانة وتشخيصاً عميقاً.'
      },
      {
        text: 'You view yourself as a top specialist surgeon diagnosing whether this enterprise qualifies for your strategic cure; calm, observant, and detached from needy outcomes.',
        textAr: 'ترى نفسك كاستشاري جراحة عالمي يفحص بهدوء هل هذه المؤسسة مؤهلة لنيل خبراتك وعلاجك؛ رصين، لماح، ومتحرر من أي احتياج ذليل.',
        isCorrect: true,
        explanation: 'Correct! Prizing and the Doctor Frame command peer-level deference from boardrooms.',
        explanationAr: 'صحيح 100%! إطار الطبيب الجراح يفرض احترامك كند استراتيجي وليس كطالب وظيفة.'
      },
      {
        text: 'You memorize 50 buzzwords and try to fit them all into your first response.',
        textAr: 'تحفظ 50 مصطلحاً إنجليزياً معقداً وتحاول حشرها جميعاً في أول إجابة لتبهرهم.',
        isCorrect: false,
        explanation: 'Buzzword dumping triggers skepticism and marks you as an insecure novice.',
        explanationAr: 'حشو المصطلحات الرنانة يثير السخرية ويكشف عن شخصية مهزوزة.'
      }
    ]
  },
  {
    id: 'q-12',
    category: 'Vocal Science & Acoustics',
    categoryAr: 'العلوم الصوتية ورنين الحبال الصوتية',
    scenario: 'Why does Jordan Belfort warn against "cheerleader screaming enthusiasm" and demand "bottled enthusiasm"?',
    scenarioAr: 'لماذا يحذر جوردان بلفورت من "الحماس المبتذل والصراخ المصطنع" ويطالب بـ "الشغف المضغوط" (Bottled Enthusiasm)؟',
    question: 'What psychological effect does high-volume screaming produce in an executive buyer?',
    questionAr: 'ما هو الأثر النفسي السلبي الذي يحدثه الصوت العالي المتكلف في عقل المشتري التنفيذي؟',
    options: [
      {
        text: 'It proves you drank enough espresso before the call.',
        textAr: 'يثبت أنك شربت قدراً كافياً من القهوة قبل المكالمة.',
        isCorrect: false,
        explanation: 'Caffeine has nothing to do with strategic acoustic control.',
        explanationAr: 'الأمر يتعلق بالضبط الصوتي الاستراتيجي وليس بالمنبهات.'
      },
      {
        text: 'It signals desperation, overcompensation, and triggers the buyer’s internal BS detector and defensive flight response.',
        textAr: 'يوحي بالاحتياج الملهوف والمبالغة الزائفة، مما يفجر رادار كشف الزيف ويدفع العميل للهروب والحذر.',
        isCorrect: true,
        explanation: 'Correct! Bottled enthusiasm sits beneath the surface like coiled steel, conveying immense power without screaming.',
        explanationAr: 'إجابة نموذجية! الشغف المضغوط طاقة كامنة كالفولاذ المشدود، تنقل هيبة اليقين دون حاجة للصراخ.'
      },
      {
        text: 'It makes the client think you are an opera singer.',
        textAr: 'يجعل العميل يظن أنك مطرب أوبرا محترف.',
        isCorrect: false,
        explanation: 'Irrelevant distraction.',
        explanationAr: 'تشتيت خارج السياق.'
      },
      {
        text: 'It makes the client sign the contract faster to stop the noise.',
        textAr: 'يجعل العميل يوقع العقد سريعاً ليتخلص من الضجيج العالي.',
        isCorrect: false,
        explanation: 'Clients hang up or show you the door; they never sign out of acoustic torture.',
        explanationAr: 'العميل ينهي الاجتماع فوراً ولا يوقع أبداً بدافع الإزعاج الصوتي.'
      }
    ]
  },
  {
    id: 'q-13',
    category: 'Global Marketing Science',
    categoryAr: 'علم التسويق العالمي',
    scenario: 'A CMO insists on pausing all broad Category Entry Point brand campaigns and spending 100% of budget on bottom-of-funnel retargeting and loyalty discounts.',
    scenarioAr: 'أصرّ مدير تسويق على إيقاف كل حملات بناء البراند والوعي العام، وتوجيه 100% من الميزانية لإعادة الاستهداف وبرامج ولاء العملاء الحاليين فقط.',
    question: 'Based on Byron Sharp’s Ehrenberg-Bass Laws and Binet & Field’s Profit Ability 2 data, why is this strategy dangerously flawed?',
    questionAr: 'استناداً إلى قوانين بايرون شارب وأبحاث بينيه وفيلد (Profit Ability 2)، لماذا يُعد هذا القرار خطأً استراتيجياً فادحاً؟',
    options: [
      {
        text: 'Brands grow primarily by increasing Penetration among new/light buyers via Mental Availability; cutting brand building starves future memory and forfeits the 58% of profit arriving after Week 14.',
        textAr: 'البراند ينمو أساساً بزيادة الانتشار بين المشترين الجدد والخفاف عبر التوافر الذهني؛ وإيقاف بناء البراند يجفف الذاكرة المستقبلية ويفقدك 58% من الأرباح التي تتحقق بعد الأسبوع 14.',
        isCorrect: true,
        explanation: 'Correct! Profit Ability 2 proves sustained ROI (£4.11) more than doubles short-term ROI (£1.87), and Double Jeopardy confirms penetration drives growth.',
        explanationAr: 'إجابة دقيقة! دراسة Profit Ability 2 أثبتت أن العائد المستدام (£4.11) يتجاوز ضعف الفوري (£1.87)، وقانون الخطر المزدوج يثبت أن الانتشار هو محرك النمو.'
      },
      {
        text: 'Because retargeting ads are illegal in European B2B markets.',
        textAr: 'لأن إعلانات إعادة الاستهداف ممنوعة تماماً في أسواق الشركات الأوروبية.',
        isCorrect: false,
        explanation: 'Retargeting is legal when compliant, but harvesting without planting new demand spikes acquisition cost.',
        explanationAr: 'الخطأ اقتصادياً في تجفيف الطلب الجديد وليس قانونياً.'
      },
      {
        text: 'Because heavy buyers alone generate 95% of all category expansion.',
        textAr: 'لأن المشترين الدائمين وحدهم يولدون 95% من كل توسع في السوق.',
        isCorrect: false,
        explanation: 'Sharp proved the opposite: light and infrequent buyers drive sustainable growth.',
        explanationAr: 'بايرون شارب أثبت العكس تماماً؛ المشترون الخفاف والجدد هم سر التوسع.'
      },
      {
        text: 'Because loyalty discounts eliminate the need for Distinctive Brand Assets.',
        textAr: 'لأن خصومات الولاء تغني الشركة تماماً عن الأصول المميزة للعلامة التجارية.',
        isCorrect: false,
        explanation: 'Distinctive Brand Assets are essential so buyers recognize and retrieve the brand effortlessly.',
        explanationAr: 'الأصول المميزة ضرورية ليتذكر المشتري علامتك وقت الشراء.'
      }
    ]
  },
  {
    id: 'q-14',
    category: 'Hormozi Value Equation',
    categoryAr: 'معادلة القيمة لهورموزي',
    scenario: 'Prospects consistently say your $4,000 advisory program is "too expensive" because implementation takes 6 months and requires their staff to write 40 manual SOPs.',
    scenarioAr: 'يتكرر اعتراض العملاء بأن برنامجك البالغ 4,000 دولار "مكلف جداً" لأن التنفيذ يستغرق 6 أشهر ويتطلب من فريقهم كتابة 40 دليل تشغيل يدوياً.',
    question: 'Applying Alex Hormozi’s Value Equation, what is the highest-leverage fix before touching the price?',
    questionAr: 'بتطبيق معادلة القيمة لأليكس هورموزي، ما هو أقوى تعديل استراتيجي قبل المساس بالسعر؟',
    options: [
      {
        text: 'Slash the price by 50% and promise it will work in 12 months instead.',
        textAr: 'تخفيض السعر 50% والوعد بتحقيق النتائج خلال 12 شهراً.',
        isCorrect: false,
        explanation: 'Increasing Time Delay slashes perceived value even further and ruins margins.',
        explanationAr: 'إطالة التأخير الزمني تدمّر القيمة المدركة وتضرب هامش ربحك.'
      },
      {
        text: 'Crush the denominator: replace manual SOP writing with Done-For-You templates, deliver a 48-hour Quick Win, and back it with a clear risk-reversal guarantee.',
        textAr: 'اسحق المقام: استبدل الجهد اليدوي بقوالب جاهزة ومنفذة بالكامل (Done-For-You)، وقدّم مكسباً سريعاً خلال 48 ساعة مع ضمان واضح.',
        isCorrect: true,
        explanation: 'Correct! Collapsing Time Delay and Effort & Sacrifice multiplies Value exponentially without discounting.',
        explanationAr: 'صحيح 100%! تقليص التأخير الزمني والجهد يضاعف القيمة في ذهن المشتري دون أن تخفض قرشاً من سعرك.'
      },
      {
        text: 'Add 200 hours of extra raw video lectures to justify the cost.',
        textAr: 'إضافة 200 ساعة إضافية من المحاضرات المسجلة لتبرير السعر المرتفع.',
        isCorrect: false,
        explanation: 'More homework increases Effort & Sacrifice, reducing perceived value.',
        explanationAr: 'تكديس الواجبات يزيد الجهد المطلوب ويقلل جاذبية العرض.'
      },
      {
        text: 'Only market to Unaware prospects using price-first banner ads.',
        textAr: 'استهداف العملاء غير المدركين بإعلانات تعرض السعر أولاً.',
        isCorrect: false,
        explanation: 'Eugene Schwartz warns never to lead with price to Unaware audiences.',
        explanationAr: 'شوارتز يحذر من عرض السعر أولاً لجمهور غير مدرك للمشكلة.'
      }
    ]
  },
  {
    id: 'q-15',
    category: 'JOLT Effect vs. FOMU',
    categoryAr: 'تأثير JOLT ضد خوف الخطأ',
    scenario: 'After an enthusiastic demo, a B2B VP loves your tool but freezes before signing: "Let’s revisit next quarter—we just want to review two more vendors and be 100% sure."',
    scenarioAr: 'بعد عرض مبهر، أعجب نائب رئيس الشركة بأداتك لكنه تجمد قبل التوقيع قائلاً: "دعنا نؤجل للربع القادم لنقارن موردَين آخرين ونتأكد بنسبة 100%".',
    question: 'According to Matthew Dixon’s JOLT Effect research (2.5M calls), what is happening psychologically and how must you respond?',
    questionAr: 'وفقاً لأبحاث ماثيو ديكسون في كتاب The JOLT Effect (2.5 مليون مكالمة)، ما الذي يحدث نفسياً وكيف تتصرف؟',
    options: [
      {
        text: 'He is paralyzed by FOMU (Fear of Messing Up). Limit exploration, recommend ONE streamlined pilot package explicitly, and Take risk off the table with an opt-out or phased guarantee.',
        textAr: 'العميل مشلول بسبب خوف ارتكاب الخطأ (FOMU). قلّص الخيارات، قدّم توصية حاسمة بمسار واحد مصغر، وأزِل المخاطرة بمرحلة تجريبية محمية.',
        isCorrect: true,
        explanation: 'Correct! Pushing FOMO urgency drops win rates below 6%; de-risking FOMU via J.O.L.T. unlocks stalled deals.',
        explanationAr: 'إجابة استثنائية! الضغط بالخوف من فوات الفرصة يهبط بالنجاح تحت 6%؛ بينما إزالة المخاطر وفق JOLT تفك جمود الصفقة.'
      },
      {
        text: 'Bombard him with 40 extra ROI spreadsheets and warn him his competitors will crush him by Monday.',
        textAr: 'إمطارُه بـ 40 ملف عائد استثمار إضافياً وتخويفه من أن المنافسين سيسحقونه يوم الإثنين.',
        isCorrect: false,
        explanation: 'Amplifying FUD and data overload deepens analysis paralysis.',
        explanationAr: 'إغراق المشتري بالبيانات والتهديد يضاعف شلل التحليل لديه.'
      },
      {
        text: 'Send him 12 different custom pricing tiers so he has maximum flexibility.',
        textAr: 'إرسال 12 باقة تسعير مختلفة ليختار من بينها بحرية كاملة.',
        isCorrect: false,
        explanation: 'Choice overload magnifies FOMU; JOLT mandates limiting exploration and giving one recommendation.',
        explanationAr: 'كثرة الخيارات تزيد خوف الاختيار الخاطئ وتدمر القرار.'
      },
      {
        text: 'Offer an exploding 2-hour 40% flash discount.',
        textAr: 'تقديم خصم طارئ بنسبة 40% ينتهي خلال ساعتين فقط.',
        isCorrect: false,
        explanation: 'Artificial FOMO pressure triggers distrust in enterprise buyers.',
        explanationAr: 'الاستعجال المصطنع يثير الريبة لدى المشتري المؤسسي.'
      }
    ]
  },
  {
    id: 'q-16',
    category: 'Sandler, Voss & MEDDPICC',
    categoryAr: 'ساندلر وفوس وMEDDPICC',
    scenario: 'A prospect responds to your discovery question with: "We love the platform—our pipeline just keeps leaking right after proposals go out."',
    scenarioAr: 'رد العميل المحتمل أثناء التشخيص: "نحن معجبون بالمنصة، لكن الصفقات تتسرب وتختفي دائماً بعد إرسال عرض السعر".',
    question: 'Which combined maneuver of Chris Voss + David Sandler extracts the deepest truth before you ever pitch?',
    questionAr: 'ما هو المزيج التكتيكي الأذكى من كريس فوس وديفيد ساندلر لاستخراج الحقيقة الكاملة قبل أن تعرض منتجك؟',
    options: [
      {
        text: 'Immediately jump into your 25-slide product demo to show off your reporting dashboard.',
        textAr: 'القفز فوراً إلى عرض الشرائح الـ 25 لاستعراض لوحة التقارير.',
        isCorrect: false,
        explanation: 'Sandler’s Submarine forbids pitching before Pain, Budget, and Decision are locked.',
        explanationAr: 'منهجية ساندلر تمنع العرض قبل إغلاق غرف الألم والميزانية وآلية القرار.'
      },
      {
        text: 'Mirror "Leaking right after proposals?", hold 4 full seconds of silence, Label their frustration, and walk down Sandler’s Pain Funnel to quantify ARR cost and personal impact.',
        textAr: 'استخدم المرآة ("تتسرب بعد العروض؟") مع صمت 4 ثوانٍ كاملة، ثم سمِّ الشعور، وتدرج في قمع ألم ساندلر لحساب التكلفة المالية والأثر الشخصي.',
        isCorrect: true,
        explanation: 'Correct! Voss’s Mirror + 4s silence unlocks hidden context effortlessly, and Sandler’s Pain Funnel converts symptoms into quantified urgency.',
        explanationAr: 'صحيح تماماً! المرآة والصمت الـ 4 ثوانٍ تفتح قلب العميل، وقمع ساندلر يحول المشكلة إلى تكلفة رقمية عاجلة.'
      },
      {
        text: 'Interrupt and say "I hear exactly how you feel, let me give you a 15% discount."',
        textAr: 'مقاطعته بقول "أنا أسمع ما تشعر به، دعني أمنحك خصماً 15%".',
        isCorrect: false,
        explanation: 'Voss warns against "I hear" and premature discounting destroys authority.',
        explanationAr: 'كريس فوس يحذر من مقاطعة العميل أو التنازل المبكر عن السعر.'
      },
      {
        text: 'Skip verifying the Economic Buyer and forecast the deal at 90% probability.',
        textAr: 'تجاوز التحقق من المشتري الاقتصادي وتوقع إغلاق الصفقة بنسبة 90%.',
        isCorrect: false,
        explanation: 'Violates MEDDPICC—hope forecasting leads to end-of-quarter surprises.',
        explanationAr: 'ينتهك MEDDPICC ويقود لمفاجآت فشل في نهاية الربع.'
      }
    ]
  },
  {
    id: 'q-17',
    category: 'Revenue Architecture & SPICED',
    categoryAr: 'هندسة العوائد وSPICED',
    scenario: 'A B2B SaaS VP asks why Sales, Marketing, and Customer Success fight over deal handoffs while net retention stagnates below 90%.',
    scenarioAr: 'يسألك نائب رئيس شركة برمجيات B2B عن سبب صراع التسويق والمبيعات ونجاح العملاء وتوقف صافي الاحتفاظ بالعوائد (NRR) تحت 90%.',
    question: 'Applying Winning by Design’s Bowtie Architecture & SPICED framework, what is the root structural fix?',
    questionAr: 'بتطبيق نموذج Bowtie وإطار SPICED من مدرسة Winning by Design، ما هو الحل الهيكلي الجذري؟',
    options: [
      {
        text: 'Stop all Customer Success onboarding and spend 100% on cold calling new logos only.',
        textAr: 'إلغاء قسم نجاح العملاء وتوجيه 100% للمكالمات الباردة فقط.',
        isCorrect: false,
        explanation: 'Ignoring the right side of the Bowtie (Onboarding, Impact, Expansion) leaks recurring profit catastrophically.',
        explanationAr: 'إهمال الجانب الأيمن من نموذج ربطة العنق يدمر الأرباح المتكررة بالكامل.'
      },
      {
        text: 'Unify Marketing, Sales & CS under the Bowtie Data Model and a shared SPICED Impact promise—passing verified Impact & Critical Events seamlessly into Day-14 onboarding.',
        textAr: 'توحيد الأقسام الثلاثة تحت نموذج Bowtie ومشاركة وعد "الأثر المالي والحدث الحرج" عبر SPICED بسلاسة من الاكتشاف إلى التفعيل والتوسع.',
        isCorrect: true,
        explanation: 'Correct! Signing is the center knot of the Bowtie, not the finish line; delivering recurring Impact drives >120% NRR.',
        explanationAr: 'صحيح 100%! التوقيع هو عقدة المنتصف وليس النهاية، وتحقيق الأثر المتكرر يرفع NRR فوق 120%.'
      },
      {
        text: 'Replace SPICED with BANT so reps ask only "Do you have budget?" in the first 30 seconds.',
        textAr: 'استبدال SPICED بسؤال العميل عن الميزانية في أول 30 ثانية فقط.',
        isCorrect: false,
        explanation: 'Transactional BANT ignores business Impact and Critical Events.',
        explanationAr: 'الاستعجال بسؤال الميزانية السطحي يتجاهل الأثر المالي والحدث الحرج.'
      },
      {
        text: 'Delete all CRM notes after signature so Customer Success starts from scratch.',
        textAr: 'حذف كافة ملاحظات المبيعات بعد التوقيع ليبدأ فريق التنفيذ من الصفر.',
        isCorrect: false,
        explanation: 'Forcing buyers to repeat their pain shatters trust on Day 1.',
        explanationAr: 'إجبار العميل على إعادة شرح آلامه يدمر الثقة من اليوم الأول.'
      }
    ]
  },
  {
    id: 'q-18',
    category: 'Gong Labs Call Intelligence',
    categoryAr: 'تحليلات مكالمات Gong Labs',
    scenario: 'A senior rep averages a 68% talk ratio, asks only 5 discovery questions before launching a 40-minute slide deck, and hides pricing until call #4.',
    scenarioAr: 'ممثل مبيعات يتحدث بنسبة 68% من المكالمة، ويسأل 5 أسئلة فقط قبل عرض 40 شريحة، ويخفي السعر حتى المكالمة الرابعة.',
    question: 'Comparing this rep against Gong Labs’ dataset (519,000+ calls), which three empirical adjustments maximize win rate?',
    questionAr: 'بمقارنة أدائه مع بيانات مختبرات Gong (519 ألف مكالمة)، ما هي التعديلات الثلاثة التي ترفع نسبة الإغلاق لأقصاها؟',
    options: [
      {
        text: 'Increase rep talk time to 85% and ask 30 checklist questions in rapid succession.',
        textAr: 'زيادة كلام المندوب إلى 85% وطرح 30 سؤالاً متلاحقاً كاستمارة تحقيق.',
        isCorrect: false,
        explanation: 'More than 14 rapid-fire questions feels like an interrogation, and 85% monologue ruins discovery.',
        explanationAr: 'تجاوز 14 سؤالاً يشعر المشتري بالتحقيق، واحتكار الحديث يقتل الاكتشاف.'
      },
      {
        text: 'Shift to a 43:57 Talk-to-Listen ratio with brisk speaker switches, weave 11–14 targeted questions naturally across 3–4 pains, and share transparent pricing bands in Call #1.',
        textAr: 'ضبط نسبة التحدث إلى 43:57 مع تبادل حيوي للأدوار، وتوزيع 11–14 سؤالاً ذكياً حول 3–4 مشاكل، ومناقشة نطاق السعر بشفافية في المكالمة الأولى.',
        isCorrect: true,
        explanation: 'Correct! Gong Labs proves 43:57 + 11–14 questions + Call-1 pricing alignment (~42% win rate vs ~5% late) are decisive differentiators.',
        explanationAr: 'إجابة دقيقة! بيانات Gong تثبت تفوق نسبة 43:57 و11–14 سؤالاً والتسعير بالمكالمة الأولى (42% نجاح مقابل 5% متأخراً).'
      },
      {
        text: 'Never mention pricing until Procurement sends a signed NDA three months later.',
        textAr: 'عدم ذكر السعر مطلقاً حتى إرسال المشتريات عقداً موقعاً بعد 3 أشهر.',
        isCorrect: false,
        explanation: 'Hiding pricing correlates with ~5% win rates and endless ghosting.',
        explanationAr: 'إخفاء السعر يهبط بالنجاح لقرابة 5% ويضيع شهوراً بلا جدوى.'
      },
      {
        text: 'Spend zero minutes researching the account so you appear spontaneous.',
        textAr: 'عدم البحث مسبقاً عن الشركة لتبدو الأسئلة عفوية.',
        isCorrect: false,
        explanation: 'Top enterprise reps invest 15–20 minutes in pre-call intelligence.',
        explanationAr: 'النخبة يستثمرون 15–20 دقيقة بحثاً مسبقاً لحفظ هيبتهم في أول دقيقتين.'
      }
    ]
  },
  {
    id: 'q-19',
    category: 'Growth Loops & Demand Gen',
    categoryAr: 'حلقات النمو وخلق الطلب',
    scenario: 'A B2B tech company faces rising Google Ads CPCs because it treats every whitepaper download as an MQL for cold SDRs and guesses tier pricing blindly.',
    scenarioAr: 'شركة تقنية تواجه ارتفاعاً جنونياً في تكلفة الإعلانات لأنها تطارد كل من يحمّل ملفاً مجانياً باتصال بيعي وتحدد أسعار الباقات بالتخمين.',
    question: 'Combining Chris Walker, Reforge Growth Loops, and Van Westendorp PSM, what upgrades the growth engine?',
    questionAr: 'بدمج مدارس كريس ووكر وReforge ونموذج Van Westendorp، ما الذي يصلح محرك النمو والتسعير؟',
    options: [
      {
        text: 'Invest in un-gated Demand Creation for the 95% Dark Funnel buying committee, engineer retention-powered Growth Loops, and run the 4-question Van Westendorp PSM per segment.',
        textAr: 'الاستثمار في خلق الطلب المفتوح لـ 95% من السوق في القناة المظلمة، وبناء حلقات نمو مدفوعة بالاحتفاظ، وتطبيق أسئلة Van Westendorp الأربعة لتحديد نطاق التسعير العلمي.',
        isCorrect: true,
        explanation: 'Correct! Un-gated insights pre-sell buying committees, loops compound lower CAC, and Van Westendorp reveals safe Marginal Cheapness-to-Expansiveness pricing bands.',
        explanationAr: 'صحيح 100%! تثقيف الـ 95% يهيئ لجنة الشراء قبل الاتصال، والحلقات تخفض CAC، وVan Westendorp يحدد النطاق السعري العلمي.'
      },
      {
        text: 'Put 3 more lead-capture popups in front of every blog post and cut subscription prices by 60%.',
        textAr: 'وضع 3 نوافذ إجبارية قبل كل مقال وخفض الأسعار 60% عشوائياً.',
        isCorrect: false,
        explanation: 'Hard-gating repels Dark Funnel buyers and blind discounting signals cheap quality.',
        explanationAr: 'بوابات الحجب تطرد المشترين، والخفض العشوائي يضر بثقة الجودة.'
      },
      {
        text: 'Ignore customer retention because acquisition alone solves churn.',
        textAr: 'إهمال الاحتفاظ بالعملاء لأن الاستحواذ الجديد وحده يحل مشكلة التسرب.',
        isCorrect: false,
        explanation: 'Reforge proves poor retention collapses every growth loop.',
        explanationAr: 'ريفورج أثبتت أن ضعف الاحتفاظ ينهار معه كل جهد نمو.'
      },
      {
        text: 'Sell only to the Technical Buyer and ignore the Economic Buyer and Coach.',
        textAr: 'التركيز فقط على المشتري التقني وتجاهل المشتري الاقتصادي والبطل.',
        isCorrect: false,
        explanation: 'Miller Heiman mandates satisfying all 4 Buying Influences.',
        explanationAr: 'منهجية ميلر هايمان تشترط إقناع المؤثرين الأربعة معاً.'
      }
    ]
  },
  {
    id: 'q-20',
    category: 'Training Science & Enablement',
    categoryAr: 'علم التدريب والتمكين',
    scenario: 'A company spends $80,000 on an annual 3-day sales keynote. Reps rate it 4.9/5 (fun), yet 45 days later call behaviors and quota attainment are unchanged.',
    scenarioAr: 'أنفقت شركة 80,000 دولار على مؤتمر تدريبي سنوي لـ 3 أيام. أعطاه المندوبون تقييم 4.9/5، لكن بعد 45 يوماً لم يتغير أداؤهم ولا مبيعاتهم.',
    question: 'Using Ebbinghaus, Anders Ericsson, 70-20-10, and Kirkpatrick’s 4 Levels, why did it fail and how do you fix it?',
    questionAr: 'بناءً على منحنى إيبينغهاوس، وإريكسون، ونموذج 70-20-10، وكيركباتريك، لماذا فشل التدريب وكيف يُصلح؟',
    options: [
      {
        text: 'The venue food wasn’t expensive enough—double Kirkpatrick Level 1 entertainment.',
        textAr: 'الخلل في مستوى الضيافة؛ يجب زيادة الترفيه في المستوى الأول لكيركباتريك.',
        isCorrect: false,
        explanation: 'Level 1 satisfaction never guarantees Level 3 behavior change or Level 4 revenue results.',
        explanationAr: 'الانطباع الترفيهي (المستوى 1) لا يصنع سلوكاً بيعياً ولا أرباحاً.'
      },
      {
        text: '80% faded on Ebbinghaus’s Forgetting Curve with zero Deliberate Practice or Level 3 behavioral coaching. Install 70-20-10 weekly call audits, spaced micro-drills, and isolated objection sprints.',
        textAr: 'تلاشت 80% من المعلومة عبر منحنى النسيان دون تدريب مقصود أو متابعة للمستوى 3. العلاج: تطبيق 70-20-10 مع تدقيق مكالمات أسبوعي، وتكرار متباعد، وتمرين مكثف لمهارة واحدة كل مرة.',
        isCorrect: true,
        explanation: 'Correct! Moving from Level 1 Reaction to Level 3 Field Behavior & Level 4 Revenue requires spaced microlearning and deliberate practice.',
        explanationAr: 'إجابة عبقرية! الانتقال من الحماس المؤقت إلى السلوك والنتائج يتطلب التكرار المتباعد والممارسة المقصودة وتدقيق المكالمات.'
      },
      {
        text: 'Make reps memorize a 400-page static PDF once a year.',
        textAr: 'إلزام المندوبين بحفظ ملف PDF صامت من 400 صفحة مرة واحدة سنوياً.',
        isCorrect: false,
        explanation: 'Passive annual cramming collapses on the Forgetting Curve within 30 days.',
        explanationAr: 'الحفظ السلبي مرة سنوياً ينهار تحت منحنى النسيان خلال 30 يوماً.'
      },
      {
        text: 'Tell reps to double cold calls using the exact same broken habits.',
        textAr: 'مطالبة الفريق بمضاعفة المكالمات بنفس الأخطاء السابقة دون تصحيح.',
        isCorrect: false,
        explanation: 'Ericsson proved repetition without feedback only cements bad performance.',
        explanationAr: 'إريكسون أثبت أن التكرار بلا تغذية راجعة يرسخ الأخطاء.'
      }
    ]
  }
];
