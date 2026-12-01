import React from 'react';
import { Language } from '../types';
import { BookOpen, ShieldCheck, Sparkles } from 'lucide-react';
import { TiltGlassCard } from './MotionPrimitives';

interface QuranicRealityBoxProps {
  moduleId: string;
  lang: Language;
}

const REALITY_INSIGHTS: Record<
  string,
  {
    titleEn: string;
    titleAr: string;
    textEn: string;
    textAr: string;
    companionStyleEn: string;
    companionStyleAr: string;
  }
> = {
  curriculum: {
    titleEn: 'Reality & Straight Line Mastery: The Quranic Framework of Clarity and Purpose',
    titleAr: 'واقعيات الخط المستقيم والوضوح: القرآن كدستور للأهداف وقوانين الواقع الثابتة',
    textEn:
      'In a world of constant distractions and deceptive procurement tactics, the Quran establishes that reality operates on immutable divine laws. Just as the Straight Line methodology ("Sirat al-Mustaqim") demands absolute focus without deviation to upper distraction or lower false objections, the believer is commanded to pursue truth with unwavering resolve. When negotiating or building a business, your primary asset is clarity of purpose—knowing exactly where you stand, refusing to wander into emotional concessions, and anchoring your certainty in Allah rather than transitory market whims.',
    textAr:
      'في عالم مليء بالمشتتات وأساليب الخداع والمراوغة في المفاوضات، يقرر القرآن أن قوانين الواقع ثابتة لا تتبدل. تماماً كما يطلب منك منهج الخط المستقيم التركيز التام وعدم الانحراف إلى مهاترات الحد الأعلى أو شكوك الحد الأدنى، يأمرنا القرآن بالاستقامة ووضوح الهدف: {اهدنا الصراط المستقيم}. إن عقلية الصحابة -رضوان الله عليهم- في معاركهم وفتوحهم لم تكن ترتجل الفوضى، بل تجمع بين التوكل المطلق والأخذ بأدق أسباب التخطيط والاستراتيجية، عالمين أن النصر وتيسير الأرزاق بيد مالك القلوب والأسباب.',
    companionStyleEn:
      'If Khalid ibn al-Walid or Amr ibn al-Aas were negotiating today, they would never allow an opposing procurement team to dictate the emotional frame. They would study the terrain with razor-sharp situational intelligence, hold the line of absolute truth, and execute with disciplined, unshakeable certainty.',
    companionStyleAr:
      'لو كان خالد بن الوليد أو عمرو بن العاص رضي الله عنهما في هذا المجلس التفاوضي اليوم، لما سمحا لخصم أو مشترٍ مراوغ أن يهز هيبتهما أو يفرض شروطه النفسية. لقد امتلكا ذكاءً واقعياً وفراسةً إيمانية تدرك متى تتفاوض بصرامة ومتى تضرب بقوة، معتمدين على رب الأسباب وحده لا على أوهام السيطرة.',
  },
  'global-playbook': {
    titleEn: 'Global Sales & Strategy: The Merchant Mastery of Uthman & The Strategic Depth of Khalid',
    titleAr: 'المبيعات العالمية والاستراتيجية: عقلية عثمان التجارية وحكمة خالد العسكرية',
    textEn:
      'Global corporate deal-making requires matching commercial rigor with moral integrity. The Quran reminds us of the true source of provision and influence: "And whoever fears Allah, He will make for him a way out and provide for him from where he does not expect." Master negotiators like Uthman ibn Affan combined elite commercial acumen with radical generosity and fiduciary trust, never compromising ethical boundaries for short-term gain.',
    textAr:
      'عقد الصفقات الكبرى وإدارة المبيعات العابرة للحدود تتطلب مزيجاً نادراً من الفراسة التجارية والأمانة المطلقة. يعلمنا القرآن في سورة الطلاق: {ومن يتق الله يجعل له مخرجاً ويرزقه من حيث لا يحتسب}. إن عثمان بن عفان رضي الله عنه كان نموذج التاجر السيادي الذي يدير أمواله بحكمة استراتيجية وذكاء مالي فذ، وفي نفس الوقت ينفقها ابتغاء مرضاة الله بلا خوف من الفقر. لو كان عثمان بيننا اليوم، لدفع بقوة نحو بناء عقود راسخة تقوم على الثقة التامة وتبادل المنفعة الحقيقية.',
    companionStyleEn:
      'Uthman ibn Affan would master corporate balance sheets with pristine clarity, establishing absolute trust that makes enterprise buyers sign without hesitation, knowing his word is ironclad and backed by divine blessing.',
    companionStyleAr:
      'كان عثمان رضي الله عنه يقرأ الأسواق بعين الخبير الحاذق ويبرم الصفقات الضخمة بكفاءة منقطعة النظير، مدركاً أن الصدق والأمانة هما أعظم أصول رأس المال الثابت في تاريخ التجارة.',
  },
  'training-lab': {
    titleEn: 'Training & Roleplay Lab: Precision Preparation and Eliminating Illusion',
    titleAr: 'مختبر التدريب والمحاكاة: الاستعداد الدقيق وإسقاط أوهام السيطرة',
    textEn:
      'Training under simulated pressure exposes the fragility of unpracticed skills. The Quran teaches us: "And prepare against them whatever you are able of power." True preparedness means simulating the worst-case objections before entering the room, ensuring that when pressure mounts, you do not default to panic or defensive reactance.',
    textAr:
      'التدريب والمحاكاة المستمرة تكشف عورات الأداء قبل دخول المعركة الحقيقية. يوجهنا القرآن بقوله: {وأعدوا لهم ما استطعتم من قوة ومن رباط الخيل}. الاستعداد الاستراتيجي يعني أن تختبر ردود أفعالك تحت الضغط، وألا تفاجأ بغدر الخصم أو مماطلة المشتري، لأنك مرنت نفسك وعقلك على أ所有 السيناريوهات المحتملة.',
    companionStyleEn:
      'The Companions never entered an engagement without deep tactical readiness and mutual consultation (Shura), anticipating every counter-move while keeping their hearts anchored in divine reliance.',
    companionStyleAr:
      'لم يكن الصحابة يدخلون معركة أو وفداً إلا وهم على أعلى درجات الاستعداد البدني والذهني والشورى المتبادلة، مستحضرين أن الجهد البشري هو سبب، وأن التوفيق المطلق بيد الله وحده.',
  },
  transcript: {
    titleEn: 'London Keynote Mastery: Wisdom, Discernment, and Unshakable Conviction',
    titleAr: 'شرح محاضرة لندن الاستراتيجية: الحكمة، الفراسة، واليقين الراسخ',
    textEn:
      'Absorbing masterclass transcripts requires intellectual humility paired with aggressive application. The Quran praises those who listen to speech and follow the best of it: "Those who listen to the speech and follow the best of it. Those are the ones whom Allah has guided."',
    textAr:
      'استيعاب المحاضرات الكبرى وتفريغها الحرفي يحتاج إلى عقلية واعية تزن الكلمات بميزان الحكمة. يمدح الله تعالى أهل الاستماع الواعي بقوله: {الذين يستمعون القول فيتبعون أحسنه أولئك الذين هداهم الله وأولئك هم أولو الألباب}. في زمن تضج فيه الأسواق بالخطابات الب براقة، يتطلب الأمر فراسة مؤمن يميّز بين الجوهر الحقيقي والزيف التسويقي.',
    companionStyleEn:
      'Ali ibn Abi Talib advised: "Take wisdom wherever you find it, for wisdom is the lost property of the believer." He would dissect any modern pitch deck instantly, separating genuine value from superficial hype.',
    companionStyleAr:
      'قال علي بن أبي طالب رضي الله عنه: "الحكمة ضالة المؤمن، فخذ الحكمة ولو من أهل الكفر." ولو كان رضي الله عنه حاضراً لسماع محاضرات كبار صناع الصفقات، لاستخلص الدرر النافعة ورفض الحشو الفارغ.',
  },
  'live-pitch': {
    titleEn: 'Live Deal Breakdown: Decoding Corporate Resistance and Reading Between the Lines',
    titleAr: 'تحليل صفقة LMK الحية: فك شفرات المقاومة المؤسسية وقراءة ما بين السطور',
    textEn:
      'When analyzing a live, high-stakes pitch, one must look past surface objections to uncover the buyer’s underlying fears and economic anxieties. The Quran instructs us to look at reality with profound depth: "And do not mix the truth with falsehood or conceal the truth while you know [it]."',
    textAr:
      'عند تحليل الصفقات الكبرى الحية، يجب تجاوز القشور والاعتراضات الظاهرية للوصول إلى المخاوف الاقتصادية الحقيقية لمتخذ القرار. ينهانا القرآن عن خلط الحق بالباطل أو إخفاء الحقيقة: {ولا تلبسوا الحق بالباطل وتكتموا الحق وأنتم تعلمون}. الشفافية المطلقة الممزوجة بالحزم هي التي تقنع لجاناً مؤسسية معقدة.',
    companionStyleEn:
      'Amr ibn al-Aas was renowned for his supreme situational intelligence and reading of opposing psychological states. He would decode a hostile board of directors within minutes and reframe the terms to mutual advantage.',
    companionStyleAr:
      'اشتهر عمرو بن al-Aas بالذكاء السياسي والفراسة العالية في قراءة نفوس الخصوم وتقدير المواقف بدقة مذهلة. كان يعرف متى يصمت ومتى يتحدث بحجة قاطعة تفحم المعارضين.',
  },
  tonalities: {
    titleEn: 'The 10 Tonalities & 5 Tens: The Sovereign Power of Voice and Emotional Certainty',
    titleAr: 'النبرات الـ 10 والخزنة: قوة الصوت السيادية واليقين العاطفي المطلق',
    textEn:
      'The tone of voice carries more psychological weight than the words themselves. The Quran notes Luqman’s wise advice to his son: "And lower your voice; indeed, the most disagreeable of sounds is the voice of donkeys." Conviction is transmitted through calibrated tonality—calm authority, absolute sincerity, and reasoned belief.',
    textAr:
      'نبرة الصوت تعكس صدق اليقين وثقة المتكلم أكثر من الكلمات نفسها. يعلمنا لقمان الحادي عشر في وصيته لابنه: {واقصد في مشيك واغضض من صوتك إن أنكر الأصوات لصوت الحمير}. نبرة الواثق المطمئن تختلف جذرياً عن نبرة المرتجف الخائف. في عالم الصفقات، نبرة "العقل الباطن للثقة" تبني اليقين الفوري في قلب المشتري.',
    companionStyleEn:
      'The speech of Prophet Muhammad ﷺ was clear, measured, and hypnotic in its truth—every listener felt he was speaking directly to their soul, commanding immediate respect without shouting or coercion.',
    companionStyleAr:
      'كان كلام النبي صلى الله عليه وسلم فصلاً بيضاً مبيناً، يفهمه كل جالس ويستقر في قلبه اليقين. لم يكن يحتاج إلى الصراخ ليفرض رأيه، بل كان هيبة اليقين وصدق النبرة تسبقه.',
  },
  cultural: {
    titleEn: 'Global vs. Egyptian Negotiations: Navigating Cultural Nuances with Integrity',
    titleAr: 'التفاوض العالمي مقابل المصري: احترام الثقافات والتعامل مع الواقع بذكاء',
    textEn:
      'Every culture possesses unique behavioral codes and social contracts. The Quran highlights divine wisdom in cultural diversity: "And We made you peoples and tribes that you may know one another." Navigating between Western corporate frameworks and Egyptian/MENA relationship-driven markets requires profound respect for local honor and relational trust.',
    textAr:
      'لكل بيئة ثقافية قوانينها وأعرافها الخاصة في التجارة والتفاوض. يوضح القرآن حكمة التنوع البشري بقوله: {وجعلناكم شعوباً وقبائل لتعارفوا}. التعامل مع الأسواق المصرية والعربية يعتمد على الكرم، والشهامة، والثقة الشخصية المتبادلة، بينما تعتمد الأسواق الغربية على العقود الصارمة والمقاييس المؤسسية. المفاوض الذكي يجمع بين صلابة المؤسسات ودفء العلاقات.',
    companionStyleEn:
      'The Companions adapted gracefully to diverse cultures across Byzantine and Persian territories, respecting local covenants while maintaining unshakeable Islamic principles of justice and honor.',
    companionStyleAr:
      'تعامل الصحابة رضوان الله عليهم مع أهل الأمصار المختلفة بحكمة بالغة، محترمين عهودهم وعقودهم دون تنازل عن المبادئ والأخلاق الكلية.',
  },
  mindset: {
    titleEn: 'Mindset Sanctuary: The Psychology of Resilience and Freedom from Trauma',
    titleAr: 'محراب الهوية واليقين: سيكولوجية الصمود والتحرر من أسر الجراح والماضي',
    textEn:
      'The gravest threat of hardship is not that it causes temporary pain, but that it tempts you to become harsh, cynical, or unjust. The Quran establishes the ultimate psychological refuge: "Those who have believed and whose hearts find rest in the remembrance of Allah. Verily, in the remembrance of Allah do hearts find rest." True resilience is keeping your heart merciful and just, no matter how harsh the betrayal.',
    textAr:
      'أخطر ما في الصدمات والمصائب أنها قد تدفع الإنسان لتبني قسوة ظالمة أو شك دائم في الناس. يرسخ القرآن قاعدة اليقين الكبرى: {الذين آمَنُوا وتطْمَئِنُّ قُلوبُهُم بذِكْرِ الله ألا بذكر الله تطمئن القلوب}. النجاة الحقيقية ألا يسمح الإنسان لجرحه القديم أن يحوله إلى نسخة ظالمة ممن أذوه. عقلية الصحابة كانت تقابل الابتلاء بالصبر الجميل والتوكل الصادق.',
    companionStyleEn:
      'When Abu Bakr faced massive political and tribal apostasy after the Prophet’s passing, his heart remained entirely calm and certain in Allah’s promise, refusing panic and executing tactical precision with absolute grace.',
    companionStyleAr:
      'حين واجه أبو بكر الصديق رضي الله عنه ارتداد قبائل بأكملها بعد وفاة النبي صلى الله عليه وسلم، لم يرتجف قلبه بل قال كلمته الخالدة بيقين مطلق راسخ: "أينقص الدين أنا مجهود؟!" ثابت الجنان، متوكل على ربه.',
  },
  cards: {
    titleEn: 'Revision Cards: Rapid Retrieval and Sharpening Tactical Reflexes',
    titleAr: 'كروت المراجعة الاستراتيجية: سرعة الاستدعاء وشحذ البديهة التفاوضية',
    textEn:
      'Knowledge is only powerful when readily accessible in moments of pressure. The Quran frequently repeats essential truths to reinforce guidance: "And We have certainly made the Quran easy for remembrance, so is there any who will remember?" Flashcard repetition builds neural reflexes for instant deal mastery.',
    textAr:
      'المعلومة لا تكون نافعة إلا إذا استُدعيت فوراً ساعة الحاجة والضغط. يكرر القرآن آيات الحق والذكر لتثبيت القلوب: {ولقد يسرنا القرآن للذكر فهل من مدكر}. مراجعة القواعد بانتظام تصنع ردود أفعال عصبية تلقائية تجعلك تجيب على اعتراضات العميل في أجزاء من الثانية.',
    companionStyleEn:
      'The Companions memorized foundational wisdom and tactical principles until they were second nature, reacting instinctively with justice and courage when crises struck.',
    companionStyleAr:
      'كان الصحابة يحفظون أصول الحكمة والتوجيه النبوي حتى صارت سجية فيهم، يستدعونها بفطنة بالغة في أشد اللحظات حروباً وسلماً.',
  },
  exam: {
    titleEn: 'Mastery Exam: The Ultimate Test of Competence and Character',
    titleAr: 'الامتحان الشامل: الاختبار الأعظم للكفاءة الإقناعية والصلابة الأخلاقية',
    textEn:
      'True mastery is proven under strict evaluation. The Quran reminds us that tests are designed to refine, not destroy: "Do the people think that they will be left to say, "We believe" and they will not be tried?" Passing the exam signifies structural readiness to lead boardrooms and close million-dollar deals.',
    textAr:
      'الاختبارات الحقيقية هي التي تفرز المعدن الأصيل وتثبت الكفاءة. يذكرنا القرآن بسنة الابتلاء والاختبار: {أحسب الناس أن يتركوا أن يقولوا آمنا وهم لا يفتنون}. اجتياز الامتحان الشامل بدقة هو البرهان العملي على استيعاب قواعد التفاوض والجاهزية التامة للميدان.',
    companionStyleEn:
      'Umar ibn al-Khattab constantly audited his governors and commanders, testing their judgment and integrity under pressure before entrusting them with sovereign responsibilities.',
    companionStyleAr:
      'كان أمير المؤمنين عمر بن الخطاب رضي الله عنه يمتحن ولاته وقواده بأدق الاختبارات ليتأكد من أمانتهم وراجح عقولهم قبل أن يوليهم أمور المسلمين.',
  },
  simulator: {
    titleEn: 'Deal Forecast & Simulator: Projecting Outcomes and Relying on the Master Planner',
    titleAr: 'محاكي وقراءة الصفقات: استشراف الاحتمالات وتفويض التدبير لرب الأسباب',
    textEn:
      'Forecasting commercial pipelines requires financial modeling paired with humility before the unseen. The Quran instructs us: "And never say of anything, "Indeed, I will do that tomorrow," Except [when adding], "If Allah wills." Plan meticulously, forecast cash flows, and leave the ultimate outcome to the Almighty.',
    textAr:
      'التخطيط المالي واستشراف نتائج الصفقات يحتاج إلى دقة حسابية مع تسليم كامل لله. يأمرنا القرآن الكريم: {ولا تقولن لشيء إني فاعل ذلك غداً إلا أن يشاء الله}. خطط لصفقاتك، واحصي أرقامك بدقة، ثم فوض أمرك لله معتمداً على تدبيره.',
    companionStyleEn:
      'The master planner calculates logistics, provisions, and enemy movements down to the final mile, yet his heart whispers: "Sufficient for us is Allah, and [He is] the best disposer of affairs."',
    companionStyleAr:
      'المخطط السيادي يحسب كل خطوة لوجستية واقتصادية بدقة، لكن قلبه معلق بالله وحده، واثقاً أن الرزق والفتح بيد خالق الأسباب والمسببات.',
  },
  'hormozi-academy': {
    titleEn: 'Hormozi 12-Part Academy: Grand Slam Offers & Unmatched Value Creation',
    titleAr: 'موسوعة هورموزي (12 جزءاً): العروض الكبرى وخلق قيمة لا تُقاوم',
    textEn:
      'Creating an offer so good people feel stupid saying no is rooted in delivering overwhelming, undeniable value. The Quran illustrates this principle of profound generosity and excellence: "Is the reward for good [anything] but good?" When your product or service solves deep pain and removes all financial risk, transactions flow effortlessly.',
    textAr:
      'صناعة عرض لا يمكن رفضه تعتمد على تقديم قيمة ضخمة حقيقية تزيل كل مخاوف العميل. يرسخ القرآن مبدأ الإحسان والجزاء العادل: {هل جزاء الإحسان إلا الإحسان}. عندما تقدم للمشتري حلاً جذرياً لمشكلته وتتحمل عنه المخاطرة، يصبح توقيع العقد هو القرار المنطقي الوحيد.',
    companionStyleEn:
      'Abdur Rahman ibn Awf was a master trader who understood market liquidity, pricing psychology, and high-volume value exchange, building immense wealth while maintaining absolute integrity and generosity.',
    companionStyleAr:
      'كان عبدالرحمن بن عوف رضي الله عنه عبقري التجارة الذي يدرك كيف يدير السيولة ويخلق قيمة حقيقية للناس، حتى بارك الله في ماله وجعله نموذجاً للتاجر المعطاء الصادق.',
  },
  'hormozi-pro-tools': {
    titleEn: 'Hormozi 7 Pro Tools: Pricing Architecture, Value Equation, and Financial Leverage',
    titleAr: 'أدوات هورموزي الـ 7: هندسة التسعير، معادلة القيمة، والرافعة المالية',
    textEn:
      'Precision pricing requires mastering the value equation: Dream Outcome multiplied by Perceived Likelihood of Achievement, divided by Time Delay multiplied by Effort & Sacrifice. The Quran commands mathematical precision and fairness in all transactions: "And give full measure when you measure, and weigh with an even balance."',
    textAr:
      'التسعير الاحترافي يتطلب فهم معادلة القيمة بدقة: تعظيم النتيجة المرغوبة واحتمالية النجاح، وتقليل الوقت والجهد والتضحية. يأمرنا القرآن بالدقة والعدل في الموازين: {وأوفوا الكيل إذا كلتم وزنو بالقسطاس المستقيم}. الأرقام لا تظلم من يحترم قواعدها.',
    companionStyleEn:
      'The early Muslim markets operated under strict transparency and fair pricing, eliminating ambiguity so that buyers and sellers transacted with complete psychological ease and satisfaction.',
    companionStyleAr:
      'سوق المدينة المنورة بقيادة النبي صلى الله عليه وسلم أرسى قواعد التسعير العادل والشفافية التامة، بلا غش ولا تدليس، لترضى نفوس الطرفين تمام الرضا.',
  },
  'moaaz-ventures': {
    titleEn: 'Moaaz Ventures & MENA Scaling: Sovereign Vision and Regional Market Dominance',
    titleAr: 'سبورة معاذ والمشاريع الـ 4: الرؤية السيادية والتوسع في أسواق الشرق الأوسط',
    textEn:
      'Scaling ventures across MENA requires deep regional empathy, strategic agility, and unyielding execution. The Quran extols the virtues of purposeful travel and economic initiative: "It is He who made the earth tame for you - so walk among its slopes and eat of His provision." Build resilient enterprises that serve communities and scale with honor.',
    textAr:
      'التوسع الريادي وإدارة الاستثمارات في أسواق الشرق الأوسط وشمال إفريقيا تتطلب فهماً عميقاً لثقافة المنطقة وشجاعة في اقتناص الفرص. يوجهنا القرآن الكريم: {هو الذي جعل لكم الأرض ذلولاً فامشوا في مناكبها وكلوا من رزقه وإليه النشور}. بناء شركات قوية يخدم الأمة ويرفع راية الإتقان.',
    companionStyleEn:
      'Amr ibn al-Aas envisioned Egypt as a global economic and logistical powerhouse, turning trade routes into veins of prosperity through wise administration and absolute justice.',
    companionStyleAr:
      'رأى عمرو بن العاص رضي الله عنه في مصر عمقاً استراتيجياً واقتصادياً هائلاً، فأدارها بحكمة وعدل وعد بمرابح وخيرات عظيمة للأمة بأسرها.',
  },
  'live-voice-studio': {
    titleEn: 'Live Voice & Audio Lab: Calibrated Tonalities and Vocal Resonance',
    titleAr: 'مختبر التدريب الصوتي: معايرة النبرات والصدى الصوتي المؤثر',
    textEn:
      'The human voice is an instrument of persuasion. The Quran describes the terrifying impact of authoritative, resonant speech when delivered with truth: "If We had sent down this Quran upon a mountain, you would have seen it humbled and splitting apart from fear of Allah." Cultivate a voice of calm certainty.',
    textAr:
      'الصوت البشري أداة بالغة القوة في الإقناع وبث الطمأنينة. يصف القرآن عظمة تأثير الكلام الحق: {لو أنزلنا هذا القرآن على جبل لرأيته خاشعاً متصدعاً من خشية الله}. تدريب صوتك على الهدوء، والعمق، والثقة يمنحك هيبة فورية في أي اجتماع.',
    companionStyleEn:
      'The speech of noble leaders was never hurried or anxious; every syllable was weighted with deliberate confidence and sincere concern for the listener’s success.',
    companionStyleAr:
      'لم يكن كلام القادة العظام متسرعاً أو مشبوباً بالقلق؛ بل كان كل حرف موزوناً بثقة تامة وحرص صادق على مصلحة المخاطب.',
  },
  'closer-game': {
    titleEn: 'Closer Blitz Arena: High-Velocity Decision Making and Tactical Execution',
    titleAr: 'حلبة الإغلاق السريع: اتخاذ القرار فائق السرعة والتنفيذ التكتيكي الفوري',
    textEn:
      'In high-stakes deal battles, hesitation is fatal. The Quran commands swift, decisive action when duty calls: "Race toward forgiveness from your Lord and a Garden as wide as the heavens and earth." In negotiations, instantaneous adaptation and flawless execution win the crown.',
    textAr:
      'في معارك الصفقات الطاحنة، التردد قاتل. يأمرنا القرآن المسارعة والحزم: {سابقوا إلى مغفرة من ربكم وجنة عرضها السموات والأرض}. في المفاوضات الصعبة، الفطنة الفورية واتخاذ القرار الحاسم في جزء من الثانية يضمن لك الفوز بالصفقة.',
    companionStyleEn:
      'Khalid ibn al-Walid was known as the Sword of Allah because of his lightning-fast tactical adjustments on the battlefield, turning impending defeat into sweeping victory through bold, decisive maneuvers.',
    companionStyleAr:
      'سُمي خالد بن الوليد رضي الله عنه سيف الله المسلول لسرعة بديهته وحركته البرقية في ساحة المعركة، حيث يقلب طاولة التحديات لصالح النصر في أجزاء من الثانية.',
  },
};

export const QuranicRealityBox: React.FC<QuranicRealityBoxProps> = ({ moduleId, lang }) => {
  const isAr = lang === 'ar';
  const data =
    REALITY_INSIGHTS[moduleId] || REALITY_INSIGHTS['curriculum'];

  return (
    <TiltGlassCard
      maxTilt={2}
      glowColor="rgba(245, 158, 11, 0.15)"
      className="my-10 bg-gradient-to-br from-amber-50/90 via-white to-sky-50/70 border border-amber-200/90 rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center gap-3 mb-4 border-b border-amber-200/80 pb-3">
        <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-sm shrink-0">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
              {isAr ? 'واقعيات (قوانين الواقع والوحي)' : 'REALITY & QURANIC WISDOM'}
            </span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <h4 className="text-base sm:text-lg font-black text-slate-900 tracking-tight mt-1">
            {isAr ? data.titleAr : data.titleEn}
          </h4>
        </div>
      </div>

      <div className="space-y-4 text-xs sm:text-sm text-slate-800 leading-relaxed">
        <p className="font-medium bg-white/80 p-4 rounded-2xl border border-amber-200/60 shadow-xs leading-relaxed">
          {isAr ? data.textAr : data.textEn}
        </p>

        <div className="bg-gradient-to-r from-emerald-50/90 to-sky-50/70 border border-emerald-200/80 p-4 rounded-2xl flex items-start gap-3">
          <div className="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-black text-emerald-900 uppercase tracking-wide block">
              {isAr ? 'عقلية الصحابة والرواد في هذا الموقف:' : 'The Companion Mindset in This Situation:'}
            </span>
            <p className="text-xs sm:text-[13px] text-emerald-950 leading-relaxed font-medium">
              {isAr ? data.companionStyleAr : data.companionStyleEn}
            </p>
          </div>
        </div>
      </div>
    </TiltGlassCard>
  );
};
