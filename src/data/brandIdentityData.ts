export interface BrandColorToken {
  id: string;
  nameEn: string;
  nameAr: string;
  roleEn: string;
  roleAr: string;
  hex: string;
  cssVar: string;
  usageEn: string;
  usageAr: string;
  onTextHex: string;
}

export interface BrandCopyHook {
  id: string;
  categoryEn: string;
  categoryAr: string;
  labelEn: string;
  labelAr: string;
  textEn: string;
  textAr: string;
}

export interface BrandLogoSpec {
  surface: 'royal' | 'gold-foil' | 'mono-dark' | 'mono-light';
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  plateBg: string;
  plateText: string;
  plateBorder: string;
}

export const BRAND_CORE = {
  brandEn: 'ApexCloser™',
  brandAr: 'أبكس كلوزر',
  fullTitleEn: 'ApexCloser™ — Sovereign Sales, Offers & Growth Mastery',
  fullTitleAr: 'أبكس كلوزر — ذروة الإغلاق وبناء العروض الخارقة',
  instituteEn: 'APEXCLOSER™ GLOBAL INSTITUTE',
  instituteAr: 'معهد أبكس كلوزر الدولي للإتقان التنفيذي',
  taglineEn: 'Build Undeniable Offers. Close With Sovereign Authority.',
  taglineAr: 'اصنع عروضاً لا تُرفض. وأغلق الصفقات بوقار القمة.',
  shortTagEn: 'Sovereign Closing & Offer Architecture',
  shortTagAr: 'هندسة العروض والإغلاق السيادي',
  serialPrefix: 'APX-2026',
  domainHandle: 'apexcloser.global',
};

export const BRAND_COLOR_TOKENS: BrandColorToken[] = [
  {
    id: 'sovereign-navy',
    nameEn: 'Sovereign Navy',
    nameAr: 'كحلي السيادة العميق',
    roleEn: 'Authority Anchor & Primary Ink',
    roleAr: 'لون الوقار والنصوص الرئيسية',
    hex: '#0B1F33',
    cssVar: '--sc-ink',
    usageEn: 'Headers, executive typography, PDF banners, primary shield body.',
    usageAr: 'العناوين الرئيسية، جسم الدرع، التوقيع الرسمي، وأزرار القيادة.',
    onTextHex: '#FFFFFF',
  },
  {
    id: 'deep-emerald',
    nameEn: 'Sovereign Emerald',
    nameAr: 'زمرد القمة',
    roleEn: 'Conversion & Growth Accent',
    roleAr: 'لون التحويل والنمو الحقيقي',
    hex: '#047857',
    cssVar: '--sc-accent',
    usageEn: 'Active navigation states, high-contrast CTAs, verified milestones.',
    usageAr: 'الأزرار الأساسية، علامات التميز، والتأكيدات الرقمية.',
    onTextHex: '#FFFFFF',
  },
  {
    id: 'royal-gold',
    nameEn: 'Royal Crown Gold',
    nameAr: 'الذهب الملكي المصقول',
    roleEn: 'Prestige Foil & Crown Vector',
    roleAr: 'لون التاج الملكي والختم',
    hex: '#C89B3C',
    cssVar: '--sc-accent-2',
    usageEn: 'Falcon crest, royal crown, Diploma foil seal, hairline trim.',
    usageAr: 'أجنحة الصقر، التاج الملكي، ختم الدبلومة، والحدود الفاخرة.',
    onTextHex: '#0B1F33',
  },
  {
    id: 'ivory-alabaster',
    nameEn: 'Warm Ivory Alabaster',
    nameAr: 'العاجي الدافئ الصافي',
    roleEn: '60% Dominant Daylight Canvas',
    roleAr: 'الخلفية النهارية المريحة للعين',
    hex: '#FAF8F3',
    cssVar: '--sc-canvas',
    usageEn: 'Primary workspace canvas engineered for zero glare during deep study.',
    usageAr: 'خلفية القراءة الرئيسية المصممة لراحة العين لساعات طويلة.',
    onTextHex: '#0B1F33',
  },
  {
    id: 'burnished-bronze',
    nameEn: 'Burnished Amber Ink',
    nameAr: 'البرونز الذهبي المقروء',
    roleEn: 'Accessible Metallic Accent Text',
    roleAr: 'درجة الذهب عالية التباين للنصوص',
    hex: '#B45309',
    cssVar: '--sc-accent-2',
    usageEn: 'Secondary highlights, metallic text badges on light ivory cards.',
    usageAr: 'الروابط والتنبيهات الملكية فوق البطاقات البيضاء بتباين عالٍ.',
    onTextHex: '#FFFFFF',
  },
  {
    id: 'champagne-border',
    nameEn: 'Champagne Hairline',
    nameAr: 'إطار الشامبانيا الدقيق',
    roleEn: 'Structural Card Dividers',
    roleAr: 'خطوط الفصل المعمارية الهادئة',
    hex: '#DFD5BE',
    cssVar: '--sc-border',
    usageEn: 'Crisp 1px borders separating cards without heavy shadow noise.',
    usageAr: 'حدود البطاقات الدقيقة لفصل العناصر بهدوء وأناقة.',
    onTextHex: '#0B1F33',
  },
];

export const BRAND_LOGO_SPECS: BrandLogoSpec[] = [
  {
    surface: 'royal',
    titleEn: 'Primary Sovereign Crest',
    titleAr: 'الشعار السيادي الرئيسي',
    subtitleEn: 'Navy Shield · Emerald Core · 24K Gold Falcon & Crown',
    subtitleAr: 'درع كحلي · قلب زمردي · صقر وتاج من الذهب الملكي',
    plateBg: '#FAF8F3',
    plateText: '#0B1F33',
    plateBorder: '#DFD5BE',
  },
  {
    surface: 'gold-foil',
    titleEn: 'Imperial Gold Seal',
    titleAr: 'ختم الذهب الإمبراطوري',
    subtitleEn: 'Crafted for Diplomas, Certificates & Dark Navy Headers',
    subtitleAr: 'مخصص للشهادات المعتمدة والخلفيات الداكنة الفاخرة',
    plateBg: '#0B1F33',
    plateText: '#FAF8F3',
    plateBorder: '#1E3A5F',
  },
  {
    surface: 'mono-light',
    titleEn: 'Alabaster Negative Mark',
    titleAr: 'النسخة البيضاء (المقلوبة)',
    subtitleEn: 'Clean Vector Knockout on Emerald, Video Overlays & Apparel',
    subtitleAr: 'مثالية فوق خلفيات الزمرد والفيديوهات والهدايا التنفيذية',
    plateBg: '#047857',
    plateText: '#FFFFFF',
    plateBorder: '#065F46',
  },
  {
    surface: 'mono-dark',
    titleEn: 'Obsidian Print & Stamp',
    titleAr: 'نسخة الطباعة والأختام الرسمية',
    subtitleEn: 'Pure High-Contrast Ink Mark for Legal Contracts & Invoices',
    subtitleAr: 'للعقود القانونية، الأختام، والورق الرسمي الأبيض',
    plateBg: '#FFFFFF',
    plateText: '#0B1F33',
    plateBorder: '#CBD5E1',
  },
];

export const BRAND_TYPOGRAPHY_SPECIMENS = [
  {
    roleEn: 'Display & Brand Wordmark',
    roleAr: 'خط العناوين والشعار',
    family: 'DM Sans / IBM Plex Sans Arabic',
    weight: '700–800 (Bold / ExtraBold)',
    sampleEn: 'Build Undeniable Offers. Close With Sovereign Authority.',
    sampleAr: 'أبكس كلوزر — اصنع عروضاً لا تُرفض وأغلق الصفقات بوقار القمة.',
  },
  {
    roleEn: 'Editorial Curriculum Prose',
    roleAr: 'خط المحتوى والشرح المنهجي',
    family: 'IBM Plex Sans Arabic / DM Sans',
    weight: '400–500 (Regular / Medium)',
    sampleEn: 'Value comes from increasing the dream outcome while collapsing time delay and effort.',
    sampleAr: 'القيمة الحقيقية تولد من تعظيم النتيجة الخيالية وتقليص زمن الانتظار ومجهود العميل إلى الصفر.',
  },
  {
    roleEn: 'Serials, Deal Math & Metrics',
    roleAr: 'خط الأرقام والمعادلات والأكواد',
    family: 'JetBrains Mono (tabular-nums)',
    weight: '600 (SemiBold)',
    sampleEn: 'APX-2026-94F2 · LTV/CAC 6.4x · +140% Close Rate',
    sampleAr: 'APX-2026-94F2 · نسبة التحويل 42% · العائد 6.4x',
  },
];

export const BRAND_COMMERCIAL_HOOKS: BrandCopyHook[] = [
  {
    id: 'elevator-pitch',
    categoryEn: 'Executive Positioning',
    categoryAr: 'التعريف الرسمي للبراند',
    labelEn: '30-Second Commercial Pitch',
    labelAr: 'الخطاب التعريفي في 30 ثانية',
    textEn:
      'ApexCloser™ is the sovereign executive system uniting Jordan Belfort Straight Line persuasion, Alex Hormozi $100M offer engineering, and cross-cultural B2B closing discipline into one verifiable mastery command center.',
    textAr:
      'أبكس كلوزر (ApexCloser™) هو النظام التنفيذي المتكامل الذي يدمج إقناع الخط المستقيم، وهندسة عروض الـ 100 مليون دولار، وأصول التفاوض العالمي والمصري في منصة واحدة قابلة للقياس والتطبيق الفوري.',
  },
  {
    id: 'linkedin-headline',
    categoryEn: 'LinkedIn & Bio',
    categoryAr: 'عنوان ملف لينكدإن والبايو',
    labelEn: 'High-Authority Profile Headline',
    labelAr: 'سطر تعريفي احترافي للحسابات',
    textEn:
      'ApexCloser™ Certified Strategist | $100M Grand Slam Offer Architect & High-Ticket B2B Closer | Turning Complex Pipelines Into Predictable Cash.',
    textAr:
      'استشاري معتمد من ApexCloser™ | مهندس عروض القيمة الكبرى (Grand Slam Offers) ومغلق صفقات B2B عالية القيمة | تحويل المكالمات المعقدة إلى إيرادات متوقعة.',
  },
  {
    id: 'proposal-opener',
    categoryEn: 'Client Proposal',
    categoryAr: 'مقدمة عروض الأسعار للعملاء',
    labelEn: 'Sovereign Offer Opening Line',
    labelAr: 'جملة افتتاحية لا تُرفض للعميل',
    textEn:
      'Prepared under the ApexCloser™ Revenue Standard: Engineered to compress your sales cycle, eliminate buyer hesitation, and back every milestone with measurable ROI accountability.',
    textAr:
      'مُعدّ وفق معيار ApexCloser™ لهندسة العوائد: مصمم لتقليص دورة الإغلاق، وإزالة تردد العميل، وربط كل مرحلة بمؤشرات عائد قابلة للقياس.',
  },
  {
    id: 'viral-short-hook',
    categoryEn: 'Viral Social Hook',
    categoryAr: 'خطاف فيروسي للسوشيال ميديا',
    labelEn: 'Scroll-Stopping Authority Hook',
    labelAr: 'بداية فيديو أو بوست خاطفة للانتباه',
    textEn:
      'Amateurs beg for a discount. ApexClosers engineer an offer so mathematically lopsided that saying "no" feels financially reckless.',
    textAr:
      'الهواة يتوسلون بخصم 10%. أما محترفو ApexCloser™ فيهندسون عرضاً متكافئ القيمة لدرجة تجعل كلمة "سأفكر" خسارة مالية واضحة للعميل.',
  },
];
