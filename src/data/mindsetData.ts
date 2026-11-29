export interface MindsetRitual {
  id: string;
  stepNumber: number;
  title: string;
  titleAr: string;
  duration: string;
  objective: string;
  objectiveAr: string;
  somaticExercise: string;
  somaticExerciseAr: string;
  internalAffirmation: string;
  internalAffirmationAr: string;
}

export const sovereignIdentityTenets = {
  royalCoreEn: `You enter this room not as a supplicant seeking a favor, but as an anointed, sovereign problem-solver entrusted by God with immense intellectual, tactical, and ethical power. You are the custodian of solutions that prevent catastrophic loss and create millions in real, honest value. When you speak, you speak with the tranquility of someone whose provision (rizq) is already written by the Almighty, liberating you from all fear, desperation, or neediness.`,
  royalCoreAr: `أنت تدخل هذه القاعة أو هذا اللقاء لست متسولاً لفرصة ولا باحثاً عن رضى عابر، بل تدخله كقائد سيادي وخبير استثنائي حباك الله بفضل منه بعقلية استراتيجية ونزاهة وقدرة نادرة على تفكيك أعقد الأزمات وصناعة القيمة الحقيقية. أنت لست في حاجة لطلب الإذن؛ بل أنت مستشار أمين يحمل دواءً ينقذ المؤسسة من نزيف مالي وتشغيلي محقق. وتتحدث بسكينة من يعلم علم اليقين أن رزقه مقسوم ومكتوب عند رب العرش العظيم، فتحررت نفسك من أي خوف أو وجل أو رياء.`,
  doctorMindsetEn: `The Doctor Frame: A world-renowned cardiothoracic surgeon never walks into the operating theater begging the patient to choose surgery. The surgeon examines, interprets the angiogram with calm precision, states the prognosis with dignified certainty, and writes the prescription. If the patient refuses, the surgeon remains composed—the loss is entirely the patient’s. In every sales meeting and interview, you are the Surgeon.`,
  doctorMindsetAr: `إطار الطبيب الجراح: استشاري جراحة القلب العالمي لا يدخل غرفة العمليات ليتوسل للمريض أن يجري العملية! بل يفحص الأشعة برزانة وعمق، ويشخص الانسداد بدقة جراحية، ويصف الروشتة الحتمية بيقين هادئ. فإن تردد المريض، يظل الطبيب ثابتاً في مكانه؛ لأن الخسارة الكبرى تقع على عاتق من أهمل علاجه. في كل مقابلة وصفقة، أنت هذا الطبيب الجراح.`
};

export const preMeetingRituals: MindsetRitual[] = [
  {
    id: 'step-1-spiritual',
    stepNumber: 1,
    title: 'Spiritual Grounding & Detachment from Outcomes',
    titleAr: 'التوكل التام والتحرر من أسر النتيجة (اليقين والسكينة)',
    duration: 'Minute 1',
    objective: 'Eradicate all anxiety of rejection by recognizing that your worth and sustenance are guaranteed by God.',
    objectiveAr: 'إبادة أي قلق من الرفض؛ باستحضار أن رزقك وقيمتك محفوظان بفضل الله ولا يملك بشر منعهما.',
    somaticExercise: 'Close your eyes. Place one hand over your chest. Breathe slowly through the nose. Whisper: "يا فتاح يا عليم، توكلت على الله ولا حول ولا قوة إلا بالله."',
    somaticExerciseAr: 'أغمض عينيك، ضع يدك على صدرك، تنفس ببطء وعمق من الأنف، وقل في سرك بسكينة: "يا فتاح يا عليم، توكلت على الله، اللهم لا سهل إلا ما جعلته سهلاً، ولا حول ولا قوة إلا بالله".',
    internalAffirmation: 'My sustenance is divinely decreed. I am here solely to serve, speak the truth, and deliver extraordinary value.',
    internalAffirmationAr: 'رزقي مقسوم ومكتوب، وأنا هنا لأكون سبباً للخير، وأنطق بالحق، وأنقل طاقة النور والنجاح بفضل الله.'
  },
  {
    id: 'step-2-somatic',
    stepNumber: 2,
    title: 'Somatic Posture & Nervous System Regulation',
    titleAr: 'ضبط الجهاز العصبي واستقامة الهيبة الجسدية',
    duration: 'Minute 2',
    objective: 'Shift the vagus nerve into calm alpha-wave coherence, dropping cortisol and stabilizing composure.',
    objectiveAr: 'تهدئة العصب الحائر وتنشيط موجات ألفا في الدماغ لخفض هرمون التوتر ورفع الثقة والتركيز.',
    somaticExercise: 'Stand tall with feet shoulder-width apart. Roll your shoulders back and down. Relax your jaw, tongue, and eyelids.',
    somaticExerciseAr: 'قف بقامة مستقيمة مفرودة الكتفين، أرجع كتفيك للخلف وللأسفل، أرخِ عضلات الفك واللسان والجبين، واشعر بثبات قدميك على الأرض كجذور الشجر الراسخ.',
    internalAffirmation: 'My body is anchored, relaxed, and fully present. I command this space effortlessly.',
    internalAffirmationAr: 'جسدي مستقر، هادئ، وحاضر بكل قوة ووقار في هذا المكان.'
  },
  {
    id: 'step-3-anchoring',
    stepNumber: 3,
    title: 'Anchoring Past Mastery & Bottled Energy',
    titleAr: 'استدعاء أعظم انتصاراتك وشحن الطاقة المضغوطة',
    duration: 'Minute 3',
    objective: 'Ignite white-hot internal certainty by triggering an emotional memory of your absolute peak achievement.',
    objectiveAr: 'إشعال اليقين الداخلي عبر استحضار اللحظات الفارقة التي حققت فيها نصراً مبهراً وتجاوزت الصعاب.',
    somaticExercise: 'Clench your right fist lightly on the exhale while reliving the exact feeling of an undisputed triumph.',
    somaticExerciseAr: 'اقبض يدك اليمنى برفق مع الزفير، واستشعر في عروقك حرارة ذلك اليوم الذي انتصرت فيه وأنجزت المستحيل بعون الله.',
    internalAffirmation: 'I have overcome immense trials before. The intelligence and resilience that guided me then live within me now.',
    internalAffirmationAr: 'لقد اجتزت محطات أصعب بكثير، وذلك الذكاء والجلد الذي أكرمني الله به سابقاً حاضر معي في هذه اللحظة.'
  },
  {
    id: 'step-4-doctor-frame',
    stepNumber: 4,
    title: 'The Specialist Diagnostic Frame (Prizing)',
    titleAr: 'تفعيل إطار الخبير الجراح (أنا الجائزة ولست الباحث عن الصدقة)',
    duration: 'Minute 4',
    objective: 'Reframe the dynamic from "hoping they like me" to "diagnosing if they are worthy of my expertise."',
    objectiveAr: 'قلب المعادلة من "أتمنى أن يعجبوا بي" إلى "أنا هنا لأفحص هل يستحقون خبراتي الاستثنائية".',
    somaticExercise: 'Mentally put on the white coat of the Master Specialist. Look in the mirror with tranquil, evaluating eyes.',
    somaticExerciseAr: 'تخيل نفسك ترتدي رداء الطبيب الجراح الرزين؛ وانظر في المرآة بعين فاحصة ومبتسمة تفيض نضجاً وهيبة.',
    internalAffirmation: 'I do not chase; I evaluate. If they cannot recognize genuine caliber, they are simply not qualified for my leadership.',
    internalAffirmationAr: 'أنا لا أتسول القبول، بل أقيّم باحترافية؛ فإن لم يقدروا قيمة علمي وجهدي، فهم الخاسرون.'
  },
  {
    id: 'step-5-voice-priming',
    stepNumber: 5,
    title: 'Vocal Resonance & First 4 Seconds Ignition',
    titleAr: 'دوزنة الرنين الصوتي وتجهيز انطلاقة الـ 4 ثوانٍ الأولى',
    duration: 'Minute 5',
    objective: 'Calibrate your diaphragm and vocal cords to emit deep downward-inflected certainty on syllable one.',
    objectiveAr: 'تسخين الأحبال الصوتية ليخرج صوتك من الحجاب الحاجز عميقاً، رناناً، ومستقراً من أول حرف.',
    somaticExercise: 'Hum on an open "Mmmmm" into your chest. Say your opening greeting aloud twice with warm, downward inflection.',
    somaticExerciseAr: 'قم بالدندنة الخافتة "همممم" حتى تشعر باهتزاز القفص الصدري، ثم انطق جملتك الافتتاحية مرتين بنبرة واثقة هادئة.',
    internalAffirmation: 'Sharp as a tack. Enthusiastic as hell. An expert in my field. Bismillah, let us begin.',
    internalAffirmationAr: 'ذكي كالسيف، شغوف بطاقة مضغوطة، خبير أستاذ في مجالي.. وبسم الله نبدأ.'
  }
];

export const cognitiveColorScience = {
  themeName: 'Bright Luminous Cognitive Focus Palette',
  themeNameAr: 'لوحة الألوان المشرقة المثبتة علمياً لتنشيط التركيز وترسيخ الذاكرة',
  colors: [
    {
      hex: '#F4F7FB',
      name: 'Daylight Sky Canvas (Alert Clarity)',
      nameAr: 'بياض السماء المضيء (صفاء اليقظة الذهنية)',
      science: 'Research in cognitive ergonomics shows soft cool-tinted bright surfaces (#F4F7FB / #FFFFFF) maximize positive affect, prevent drowsy fatigue, and deliver effortless long-session reading comprehension without glare.'
    },
    {
      hex: '#2563EB',
      name: 'Electric Cobalt (Strategic Attention)',
      nameAr: 'الأزرق الكوبالت المشرق (الانتباه الاستراتيجي)',
      science: 'Blue-spectrum wavelengths sharpen prefrontal cortex executive function, boost sustained analytical recall by up to 24%, and structure complex multi-step frameworks cleanly.'
    },
    {
      hex: '#059669',
      name: 'Radiant Emerald (Memory Consolidation)',
      nameAr: 'الزمردي المشرق (التثبيت والنمو المعرفي)',
      science: 'Green wavelengths (510–550 nm) stimulate dopaminergic clarity and psychological safety, accelerating pattern retention so negotiation habits become automatic identity.'
    },
    {
      hex: '#F59E0B',
      name: 'Sunburst Amber (Energetic Drive)',
      nameAr: 'العنبر الشمسي المشرق (الحماس والانطلاق)',
      science: 'Warm golden-amber highlights activate optimism and selective visual attention without triggering cortisol alarm—anchoring high-leverage tonalities and closing cues.'
    }
  ]
};
