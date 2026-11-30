import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  FileText,
  Copy,
  Check,
  X,
  Search,
  Sparkles,
  ShieldCheck,
  Download,
  DollarSign,
  Lock,
} from 'lucide-react';

interface HighTicketVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'ar';
}

interface VaultItem {
  id: string;
  categoryEn: string;
  categoryAr: string;
  titleEn: string;
  titleAr: string;
  valueTag: string;
  descriptionEn: string;
  descriptionAr: string;
  contentEn: string;
  contentAr: string;
}

const VAULT_ITEMS: VaultItem[] = [
  {
    id: 'contract-retainer',
    categoryEn: 'Agency Contracts',
    categoryAr: 'عقود الوكالات والاستشارات',
    titleEn: 'Sovereign B2B Consulting Retainer Agreement ($10,000/mo)',
    titleAr: 'عقد استشارات وتسويق B2B شهري سيادي (10,000 دولار / شهرياً)',
    valueTag: '$10k/mo Retainer',
    descriptionEn: 'Institutional-grade retainer contract with IP protection, scope lock, and 30-day mutual kill fee.',
    descriptionAr: 'عقد احترافي محكم لحماية حقوق الملكية الفكرية، وتثبيت نطاق العمل، وبند الشرط الجزائي لإنهاء التعاقد.',
    contentEn: `SOVEREIGN CONSULTING RETAINER AGREEMENT
PARTIES:
- Provider: [YOUR COMPANY / CLOSER NAME] ("Consultant")
- Client: [CLIENT COMPANY NAME] ("Client")
EFFECTIVE DATE: [DATE]

1. SCOPE OF SERVICES:
Consultant shall deliver executive sales architecture, acquisition funnel optimization, and team closing scripts as specified in Schedule A.

2. COMPENSATION & RETAINER:
Client agrees to pay Consultant an ongoing monthly retainer of $10,000 USD, payable on the 1st business day of each billing cycle prior to service commencement. Late payments (>5 days) incur a 5% monthly compounding surcharge.

3. INTELLECTUAL PROPERTY & FRAMEWORK LICENSING:
All custom sales frameworks, script architectures, and algorithmic funnels developed by Consultant remain the exclusive proprietary IP of Consultant until all invoices are paid in full. Client receives a non-transferable internal operating license.

4. TERM & CANCELLATION:
Initial commitment term is ninety (90) days. Thereafter, either party may terminate this agreement with thirty (30) days written notice. A 50% kill fee applies if Client cancels prior to the end of the initial 90-day term.

IN WITNESS WHEREOF, the parties execute this Agreement.`,
    contentAr: `عقد استشارات وتسويق استراتيجي شهري (اتفاقية سيادية)
الأطراف:
- الطرف الأول: [اسم شركتك أو المفاوض] ("المستشار")
- الطرف الثاني: [اسم شركة العميل] ("العميل")
تاريخ السريان: [التاريخ]

البند الأول: نطاق الخدمات
يقدم المستشار خدمات هندسة المبيعات الاستراتيجية، وإعادة هيكلة عروض الاستحواذ، وتدريب فريق الإغلاق وفق الملحق (أ).

البند الثاني: المقابل المالي والاستحقاق
يلتزم العميل بسداد مقابل شهري مقدماً قدره [10,000 دولار أمريكي أو ما يعادله] في أول يوم عمل من كل شهر ميلادي قبل بدء تقديم الخدمات. أي تأخير يتجاوز 5 أيام يترتب عليه غرامة تأخير 5% شهرياً مركبة.

البند الثالث: حماية الملكية الفكرية
تظل كافة المنهجيات والسيناريوهات والأنظمة المطورة ملكاً فكرياً حصرياً للطرف الأول حتى السداد الكامل لكافة المستحقات المالية، ويمنح العميل ترخيص استخدام داخلي غير قابل للتحويل.

البند الرابع: مدة العقد والإنهاء
المدة الإلزامية الأولى للعقد هي تسعون (90) يوماً، وتتجدد تلقائياً ما لم يخطر أحد الطرفين الآخر كتابة برغبته في الإنهاء قبل ثلاثين (30) يوماً. في حال الإلغاء المبكر من طرف العميل، يلتزم بسداد 50% من قيمة الأشهر المتبقية كتعويض حجز طاقة تشغيلية.

تم التوقيع والمصادقة بحسن نية.`
  },
  {
    id: 'contract-commission',
    categoryEn: 'Closing Deals',
    categoryAr: 'عقود الإغلاق والعمولات',
    titleEn: 'Performance Closer Commission & Revenue Split Agreement',
    titleAr: 'عقد عمولة المفاوض التنفيذي ونسبة الأرباح المحصلة',
    valueTag: '15% Collected Cash',
    descriptionEn: 'Protects the closer on collected cash, upfront deposit splits, and net clawback rules.',
    descriptionAr: 'يضمن حق المفاوض في عمولة نقدية فورية على الكاش المحصل مع تحديد شروط الاسترداد بدقة.',
    contentEn: `PERFORMANCE CLOSER COMMISSION AGREEMENT
1. COMMISSION SCHEDULE:
Closer shall receive fifteen percent (15.0%) of all Gross Collected Cash generated from outbound and inbound qualified leads closed by Closer.

2. PAYMENT TIMELINE:
Commissions shall be calculated weekly and disbursed within forty-eight (48) hours of funds clearing the Merchant Account.

3. REFUND & CLAWBACK POLICY:
If a client issues a formal refund within 14 days, the commission on that specific transaction shall be offset against future earnings. No clawbacks apply after 30 days of clear fulfillment.

4. INDEPENDENT CONTRACTOR STATUS:
Closer acts as an independent sovereign operator retaining full flexibility over schedule and closing methodologies.`,
    contentAr: `عقد عمولة مفاوض مبيعات مستقل (مبني على الأداء)
البند الأول: جدول نسب العمولات
يستحق المفاوض عمولة قدرها خمسة عشر بالمائة (15%) من إجمالي الكاش المحصل فعلياً (Collected Cash) من كافة الصفقات التي يبرمها.

البند الثاني: مواعيد التحويل والصرف
تُحتسب العمولات أسبوعياً، وتُحول إلى الحساب البنكي للمفاوض خلال 48 ساعة من تأكيد استلام الأموال في حساب الشركة.

البند الثالث: سياسة الاسترداد
في حال طلب العميل استرداد أمواله رسمياً خلال 14 يوماً الأولى، تُخصم عمولة تلك الصفقة من مستحقات قادمة. ولا يُسمح بأي خصم أو استرداد للعمولة بعد مرور 30 يوماً على بدء التنفيذ.

البند الرابع: الاستقلالية المهنية
يعمل المفاوض كمتعاقد مستقل يتمتع بكامل الصلاحية في إدارة أوقاته واستراتيجيات الإقناع المعتمدة.`
  },
  {
    id: 'hormozi-offer-stack',
    categoryEn: 'Hormozi Frameworks',
    categoryAr: 'نماذج هورموزي $100M',
    titleEn: 'Grand Slam $100M Offer Architecture Template',
    titleAr: 'هيكل عرض الـ 100 مليون دولار الحصري (Grand Slam Offer)',
    valueTag: '$100M Architecture',
    descriptionEn: 'Word-for-word template for bonuses stacking, dream outcome guarantees, and risk reversals.',
    descriptionAr: 'قالب صياغة العرض المتكامل: تكديس المكافآت، تعظيم النتيجة الخيالية، وتصفير المخاطرة على العميل.',
    contentEn: `THE $100M GRAND SLAM OFFER STACK
CORE OFFER:
- The Primary Transformation: [DREAM OUTCOME]
- Delivery Vehicle: [DONE-WITH-YOU / DONE-FOR-YOU]

THE 5 MULTIPLIER BONUSES:
1. Bonus 1 (Speed): 72-Hour Rapid Asset Deployment ($3,500 Value)
2. Bonus 2 (Effort): Plug-and-Play Script Vault & Templates ($2,000 Value)
3. Bonus 3 (Certainty): 1-on-1 Emergency Audit Access ($5,000 Value)
4. Bonus 4 (Mistake Shield): Compliance & Legal Checklist ($1,500 Value)
5. Bonus 5 (Scale): Private Titans Mastermind Community ($4,000 Value)

TOTAL VALUE: $16,000
REGULAR PRICE: $6,000
EXCLUSIVE ACTION INVESTMENT: $2,497

THE SOVEREIGN UNCONDITIONAL GUARANTEE:
"If you do not generate at least $10,000 in incremental cash within 60 days following our protocol, we refund 100% of your fee and pay you $500 for your wasted time."`,
    contentAr: `هيكل عرض الـ 100 مليون دولار المتكامل (GRAND SLAM OFFER)
العرض الأساسي:
- النتيجة الخيالية المستهدفة: [التحول الكامل في أرباح العميل خلال 60 يوماً]
- أسلوب التنفيذ: [تنفيذ كامل بالنيابة عن العميل Done-For-You]

المكافآت الإضافية الـ 5 (تكديس القيمة):
1. المكافأة الأولى (عامل السرعة): إطلاق الأصول وتشغيل النظام في 72 ساعة فقط (القيمة: 3,500$)
2. المكافأة الثانية (إلغاء الجهد): خزينة السكريبتات والنماذج الجاهزة للنسخ الفوري (القيمة: 2,000$)
3. المكافأة الثالثة (تعظيم اليقين): تدقيق مباشر للحالات الطارئة 1-on-1 مع الخبراء (القيمة: 5,000$)
4. المكافأة الرابعة (درع الأخطاء): قائمة الفحص القانوني والضريبي المانعة للغرامات (القيمة: 1,500$)
5. المكافأة الخامسة (عامل الاستدامة): عضوية مجتمع النخبة السري لكبار المفاوضين (القيمة: 4,000$)

إجمالي القيمة التقديرية الحقيقية: 16,000 دولار
السعر المعتاد المعلن: 6,000 دولار
استثمار الانضمام الفوري اليوم: 2,497 دولار فقط

الضمان السيادي الحاسم (تصفير المخاطرة):
"إذا لم تحقق ضعف استثمارك على الأقل خلال أول 60 يوماً من تطبيق خطواتنا، سنعيد لك أموالك كاملة وفوقها 500 دولار اعتذاراً عن إهدار وقتك."`
  }
];

export const HighTicketVaultModal: React.FC<HighTicketVaultModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const isAr = lang === 'ar';
  const [selectedId, setSelectedId] = useState<string>(VAULT_ITEMS[0].id);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const currentItem = VAULT_ITEMS.find((item) => item.id === selectedId) || VAULT_ITEMS[0];

  const filteredItems = VAULT_ITEMS.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.titleEn.toLowerCase().includes(q) ||
      item.titleAr.toLowerCase().includes(q) ||
      item.categoryEn.toLowerCase().includes(q) ||
      item.categoryAr.toLowerCase().includes(q)
    );
  });

  const handleCopyContent = () => {
    const textToCopy = isAr ? currentItem.contentAr : currentItem.contentEn;
    navigator.clipboard.writeText(textToCopy);
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto no-print bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="relative w-full max-w-5xl rounded-3xl border shadow-2xl p-6 sm:p-8 space-y-6 overflow-hidden flex flex-col max-h-[92vh]"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-accent)',
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: 'var(--sc-border)' }}>
            <div className="flex items-center gap-2.5">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-xs"
                style={{
                  backgroundColor: 'var(--sc-accent)',
                  color: '#FFFFFF',
                }}
              >
                <Briefcase className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <span className="text-xs font-black uppercase tracking-wider block" style={{ color: 'var(--sc-accent)' }}>
                  {isAr ? 'خزينة العقود والنماذج السيادية ($1,000 Assets)' : 'HIGH-TICKET ASSET & CONTRACT VAULT ($1,000)'}
                </span>
                <h3 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? 'عقود الاستشارات وعروض الـ 100M الجاهزة للنسخ' : 'Enterprise Contracts & Grand Slam Templates'}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl border text-slate-400 hover:text-slate-800 cursor-pointer"
              style={{ borderColor: 'var(--sc-border)' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search & Selector Row */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="absolute start-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAr ? 'ابحث في العقود والنماذج المتاحة...' : 'Search contract templates & assets...'}
                className="w-full ps-9 pe-3 py-2 text-xs font-bold rounded-xl border bg-white dark:bg-slate-900"
                style={{ borderColor: 'var(--sc-border)', color: 'var(--sc-ink)' }}
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {filteredItems.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className="px-3 py-2 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--sc-accent)' : 'var(--sc-surface-muted)',
                      borderColor: active ? 'var(--sc-accent)' : 'var(--sc-border)',
                      color: active ? '#FFFFFF' : 'var(--sc-ink)',
                    }}
                  >
                    <span>{isAr ? item.categoryAr : item.categoryEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Contract Editor / Viewer */}
          <div className="flex-1 overflow-y-auto space-y-4 rounded-2xl border p-5" style={{ backgroundColor: 'var(--sc-surface-muted)', borderColor: 'var(--sc-border)' }}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b" style={{ borderColor: 'var(--sc-border)' }}>
              <div>
                <span className="text-[11px] font-black uppercase text-amber-700 block">
                  {currentItem.valueTag}
                </span>
                <h4 className="text-sm sm:text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? currentItem.titleAr : currentItem.titleEn}
                </h4>
                <p className="text-xs mt-0.5 text-slate-500">
                  {isAr ? currentItem.descriptionAr : currentItem.descriptionEn}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyContent}
                className="px-4 py-2 rounded-xl text-xs font-black text-white flex items-center gap-1.5 shrink-0 cursor-pointer shadow-xs hover:opacity-95"
                style={{ backgroundColor: 'var(--sc-accent)' }}
              >
                {copiedNotice ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedNotice ? (isAr ? 'تم النسخ للحافظة!' : 'Copied!') : isAr ? 'نسخ العقد بالكامل' : 'Copy Full Template'}</span>
              </button>
            </div>

            {/* Code / Legal Text Area */}
            <pre
              className="p-4 rounded-xl border text-xs leading-relaxed whitespace-pre-wrap font-mono select-all overflow-x-auto"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
                color: 'var(--sc-ink)',
              }}
            >
              {isAr ? currentItem.contentAr : currentItem.contentEn}
            </pre>
          </div>

          {/* Bottom Footnote */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t" style={{ borderColor: 'var(--sc-border)' }}>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{isAr ? 'جاهز للاستخدام التجاري وإدراج بياناتك' : 'Ready for commercial execution and customization'}</span>
            </span>

            <span className="font-bold tabular-nums" style={{ color: 'var(--sc-accent)' }}>
              SOVEREIGN HIGH-TICKET ASSET
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
