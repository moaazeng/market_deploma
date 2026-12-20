export * from './adsLegendaryTypes';
export { PIPELINE_12_STAGES, AD_QC_8_GATES } from './adsLegendaryPipelineData';
export { DISTILLED_40_BOOKS } from './adsLegendaryBooksData';
export {
  TOP_20_MASTERS,
  DISSECTED_10_LEGENDARY_ADS,
  LOCALIZED_6_FAST_CASH_BLUEPRINTS,
} from './adsLegendaryMastersAndAdsData';
export {
  SCHWARTZ_AWARENESS_OPTIONS,
  VIRAL_FLYWHEEL_LAWS,
  VIRAL_HOOK_ARCHETYPES,
  AD_FACTORY_PRESETS,
} from './adsLegendaryViralData';

export interface AdsLegendaryPillarMeta {
  id: string;
  orderNum: string;
  tabLabelEn: string;
  tabLabelAr: string;
  northStarEn: string;
  northStarAr: string;
  itemCount: number;
}

export const ADS_LEGENDARY_PILLARS: AdsLegendaryPillarMeta[] = [
  {
    id: 'ad-factory',
    orderNum: '00',
    tabLabelEn: 'Ad & Hook Factory',
    tabLabelAr: 'مصنع الإعلانات والخطافات',
    northStarEn: 'Build Egyptian & Gulf rapid-cash video scripts, 1.5s scroll-stopping hooks, and direct-response ad copy in seconds, then push directly to QC & AI Coach.',
    northStarAr: 'صمّم سكريبت إعلانك و3 خطافات توقف التمرير بالسوق المصري والخليجي خلال ثوانٍ، ومرره فوراً لبوابات الفحص والشارح الذكي.',
    itemCount: 7,
  },
  {
    id: 'pipeline',
    orderNum: '01',
    tabLabelEn: '12-Stage Pipeline',
    tabLabelAr: 'خطة الـ 12 مرحلة (تفاعلي)',
    northStarEn: 'From initial brief, research, and psychology to production, gates, and scaling without skipping a stage — check off every Exit Gate live.',
    northStarAr: 'من الموجز والبحث وسيكولوجيا المشتري إلى الإنتاج العصبي وبوابات الصرف والتوسيع — علّم على كل شرط خروج وتابع جاهزية حملتك.',
    itemCount: 12,
  },
  {
    id: 'qc-gates',
    orderNum: '02',
    tabLabelEn: '8/8 QC Inspector',
    tabLabelAr: 'فاحص الـ 8 بوابات QC',
    northStarEn: 'Interactive physical phone audit protocol; 8/8 PASS is the only launch condition before spending a single dollar.',
    northStarAr: 'فاحص الجودة التفاعلي الصارم قبل الصرف؛ اجتياز الـ 8 بوابات بنسبة 100% هو شرط الإطلاق الوحيد قبل إنفاق مليم.',
    itemCount: 8,
  },
  {
    id: 'viral-engine',
    orderNum: '03',
    tabLabelEn: 'Viral & Hook Lab',
    tabLabelAr: 'محرك الفيروسية والمحتوى',
    northStarEn: 'Merge organic viral contagion (STEPPS, retention loops, comment-to-WhatsApp funnels) with 12 battle-tested Egyptian & Gulf hook archetypes.',
    northStarAr: 'دمج علم الفيروسية والمحتوى العضوي مع أقماع التعليقات للواتساب و12 قالباً لخطافات مصر والخليج القابلة للنسخ الفوري.',
    itemCount: 18,
  },
  {
    id: 'fast-cash',
    orderNum: '04',
    tabLabelEn: 'Egypt & Gulf Fast-Cash Vault',
    tabLabelAr: 'خزينة كاش مصر والخليج',
    northStarEn: 'Authentic colloquial direct-response blueprints tailored for Egyptian and Gulf high-ticket and COD markets.',
    northStarAr: 'نماذج إعلانات حقيقية باللهجة الدارجة مخصصة لأسواق العقارات والـ COD والعيادات والخدمات عالية القيمة بمصر والخليج.',
    itemCount: 6,
  },
  {
    id: 'dissected-ads',
    orderNum: '05',
    tabLabelEn: '10 Legendary Ads Dissected',
    tabLabelAr: 'تشريح أعظم 10 إعلانات',
    northStarEn: 'Reusable psychological mechanisms, prompt skeletons, and reported vs proven data from history’s biggest winners.',
    northStarAr: 'الآليات النفسية القابلة لإعادة الاستخدام، قوالب البرومبت، وتحليل الأرقام المثبتة لأعظم حملات في التاريخ.',
    itemCount: 10,
  },
  {
    id: 'distilled-books',
    orderNum: '06',
    tabLabelEn: '40 Books Distilled (الزتونة)',
    tabLabelAr: 'الـ 40 كتاباً (الزتونة)',
    northStarEn: '40 world-class advertising, marketing, sales, and visual engagement books condensed into practical formulas.',
    northStarAr: '40 كتاباً عالمياً في الإعلانات والتسويق والمبيعات والارتباط البصري ملخصة في معادلات وأمثلة تنفيذية.',
    itemCount: 40,
  },
  {
    id: 'masters',
    orderNum: '07',
    tabLabelEn: 'Top 20 Masters × Videos',
    tabLabelAr: 'أعظم 20 خبيراً وفيديوهاتهم',
    northStarEn: 'The titans of direct response, brand building, behavioral economics, and viral attention with their video playbooks.',
    northStarAr: 'عمالقة الإعلانات المباشرة وبناء العلامات وعلم السلوك وانتباه السوشيال مع تفكيك أفضل محاضراتهم وفيديوهاتهم.',
    itemCount: 20,
  },
];

