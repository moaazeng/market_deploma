export * from './adsLegendaryTypes';
export { PIPELINE_12_STAGES, AD_QC_8_GATES } from './adsLegendaryPipelineData';
export { DISTILLED_40_BOOKS } from './adsLegendaryBooksData';
export {
  TOP_20_MASTERS,
  DISSECTED_10_LEGENDARY_ADS,
  LOCALIZED_6_FAST_CASH_BLUEPRINTS,
} from './adsLegendaryMastersAndAdsData';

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
    id: 'pipeline',
    orderNum: '01',
    tabLabelEn: '12-Stage Pipeline',
    tabLabelAr: 'مسار الـ 12 مرحلة لصناعة الإعلان',
    northStarEn: 'From initial brief, research, and psychology to production, gates, and scaling without skipping a stage.',
    northStarAr: 'من الموجز والبحث وسيكولوجيا المشتري إلى الإنتاج العصبي وبوابات الصرف والتوسيع الحسابي المنضبط.',
    itemCount: 12,
  },
  {
    id: 'qc-gates',
    orderNum: '02',
    tabLabelEn: '8/8 Pre-Spend QC Gates',
    tabLabelAr: 'بوابات الـ 8 QC الإلزامية قبل الصرف',
    northStarEn: 'Ruthless physical phone audit protocol; 8/8 PASS is the only launch condition before spending a single dollar.',
    northStarAr: 'بروتوكول فحص الموبايل الصارم؛ اجتياز الـ 8 بوابات بنسبة 100% هو شرط الإطلاق الوحيد قبل صرف أي مليم.',
    itemCount: 8,
  },
  {
    id: 'distilled-books',
    orderNum: '03',
    tabLabelEn: '40 Books Distilled (الزتونة)',
    tabLabelAr: 'الـ 40 كتاباً ملخصة للخلاصة (الزتونة)',
    northStarEn: '40 world-class advertising, marketing, sales, and visual engagement books condensed into practical formulas.',
    northStarAr: '40 كتاباً عالمياً في الإعلانات والتسويق والمبيعات والارتباط البصري ملخصة في معادلات وأمثلة تنفيذية.',
    itemCount: 40,
  },
  {
    id: 'masters',
    orderNum: '04',
    tabLabelEn: 'Top 20 Masters × Videos',
    tabLabelAr: 'أعظم 20 خبيراً عالمياً وفيديوهاتهم',
    northStarEn: 'The titans of direct response, brand building, behavioral economics, and viral attention with their video playbooks.',
    northStarAr: 'عمالقة الإعلانات المباشرة وبناء العلامات وعلم السلوك وانتباه السوشيال مع تفكيك أفضل محاضراتهم وفيديوهاتهم.',
    itemCount: 20,
  },
  {
    id: 'dissected-ads',
    orderNum: '05',
    tabLabelEn: '10 Legendary Ads Dissected',
    tabLabelAr: 'تشريح أعظم 10 إعلانات في التاريخ',
    northStarEn: 'Reusable psychological mechanisms, prompt skeletons, and reported vs proven data from history’s biggest winners.',
    northStarAr: 'الآليات النفسية القابلة لإعادة الاستخدام، قوالب البرومبت، وتحليل الأرقام المثبتة لأعظم حملات في التاريخ.',
    itemCount: 10,
  },
  {
    id: 'fast-cash',
    orderNum: '06',
    tabLabelEn: 'Egypt & Gulf Fast-Cash Vault',
    tabLabelAr: 'خزينة كاش مصر والخليج المباشرة',
    northStarEn: 'Authentic colloquial direct-response blueprints tailored for Egyptian and Gulf high-ticket and COD markets.',
    northStarAr: 'نماذج إعلانات حقيقية باللهجة الدارجة مخصصة لأسواق العقارات والـ COD والعيادات والخدمات عالية القيمة بمصر والخليج.',
    itemCount: 6,
  },
];
