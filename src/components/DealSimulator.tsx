import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Language } from '../types';
import { GoogleGenAI } from '@google/genai';
import { TiltGlassCard, WordReveal, AnimatedCounter } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  Sparkles,
  TrendingUp,
  Globe2,
  DollarSign,
  Activity,
  BrainCircuit,
  MessageSquare,
  BarChart3
} from 'lucide-react';

interface DealSimulatorProps {
  lang: Language;
}

interface SimulationResult {
  annualBasisPointsSavings: number;
  ebitdaImpact: number;
  closingProbabilityStraightLine: number;
  closingProbabilityAmateur: number;
  tailoredScriptEn: string;
  tailoredScriptAr: string;
  region: 'mena' | 'us_eu' | 'apac';
  revenueScale: number;
  aiInsights?: {
    strategicInsight?: string;
    objectionForecast?: string;
    recommendedTrial?: string;
  } | null;
}

export const DealSimulator: React.FC<DealSimulatorProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  const [region, setRegion] = useState<'mena' | 'us_eu' | 'apac'>('mena');
  const [revenueScale, setRevenueScale] = useState<number>(27);
  const [industry, setIndustry] = useState<string>('agritech_perishable');
  const [coreChallenge, setCoreChallenge] = useState<string>('fx_risk');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);

  const handleRunSimulation = async () => {
    setIsSimulating(true);

    const annualBasisPointsSavings = Math.round(revenueScale * 1450);
    const ebitdaImpact = Math.round(revenueScale * 0.048 * 1000) / 1000;
    const closingProbabilityStraightLine = region === 'mena' ? 88 : 84;
    const closingProbabilityAmateur = 18;

    let tailoredScriptEn = '';
    let tailoredScriptAr = '';

    if (region === 'mena') {
      tailoredScriptEn = `Opening (First 4s): "Good morning, Engineer Ahmed. Honored by your gracious hospitality. We designed this treasury model to protect your family legacy without adding operational drag. Aside from cost for a second, does eliminating FX friction make sense to you?"`;
      tailoredScriptAr = `الافتتاحية (أول 4 ثوانٍ): "يا باشا منورنا وألف شكر على كرم الضيافة وحسن الاستقبال.. صممنا هذه المنظومة الاستراتيجية لحماية أرباح صرحكم العائلي واستئصال نزيف فروق العملة.. بمعزل عن التكلفة حالياً، هل الفكرة كحل تناسب طموحكم؟"`;
    } else if (region === 'us_eu') {
      tailoredScriptEn = `Opening (First 4s): "Thank you for the 20 minutes, Sarah. Based on your $${revenueScale}M volume, you are bleeding approximately 38 basis points on daily conversions. Our model executes directly on the exchange at cost. Let me show you why."`;
      tailoredScriptAr = `الافتتاحية (أول 4 ثوانٍ): "شكراً لوقتكم المحدد بـ 20 دقيقة. بناءً على حجم تعاملاتكم البالغ ${revenueScale} مليون دولار، فإنكم تخسرون نحو 38 نقطة أساس في التحويلات اليومية. نموذجنا ينفذ في البورصة اللحظية بسعر التكلفة.. دعني أوضح لك السبب بالتحديد."`;
    } else {
      tailoredScriptEn = `Opening (First 4s): "Respecting your schedule, John. We mapped the perishability risk in your APAC expansion. We propose a focused 30-day benchmark pilot on 5% of volume. If we fail, fire us. Sound fair enough?"`;
      tailoredScriptAr = `الافتتاحية (أول 4 ثوانٍ): "تقديراً لوقتكم الثمين، قمنا بدراسة مخاطر تلف الشحن في توسعكم الآسيوي. نقترح فترة اختبار مصغرة 30 يوماً على 5% فقط من تعاملاتكم.. فإن أخفقنا فاطردنا فوراً.. أليس هذا عين الإنصاف؟"`;
    }

    let aiInsights: SimulationResult['aiInsights'] = null;

    try {
      const apiKey =
        (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) ||
        (import.meta.env?.VITE_GEMINI_API_KEY as string | undefined) ||
        '';
      if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are a world-class B2B sales strategist and economist.
Provide a concise 3-field JSON executive forecast for an enterprise negotiation:
- Region: ${region}
- Revenue Scale: $${revenueScale} Million
- Industry: ${industry}
- Key Challenge: ${coreChallenge}
Return strictly raw JSON matching: { "strategicInsight": "...", "objectionForecast": "...", "recommendedTrial": "..." }`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt
        });

        if (response.text) {
          const cleaned = response.text.replace(/```json|```/g, '').trim();
          const parsed = JSON.parse(cleaned);
          if (parsed && typeof parsed === 'object') {
            aiInsights = {
              strategicInsight: parsed.strategicInsight,
              objectionForecast: parsed.objectionForecast,
              recommendedTrial: parsed.recommendedTrial
            };
          }
        }
      }
    } catch {
      aiInsights = null;
    }

    setTimeout(() => {
      setSimulationResult({
        annualBasisPointsSavings,
        ebitdaImpact,
        closingProbabilityStraightLine,
        closingProbabilityAmateur,
        tailoredScriptEn,
        tailoredScriptAr,
        region,
        revenueScale,
        aiInsights
      });
      setIsSimulating(false);
    }, 450);
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <TiltGlassCard
        maxTilt={2}
        glowColor="rgba(16, 185, 129, 0.14)"
        className="bg-gradient-to-br from-emerald-50/90 via-white/95 to-blue-50/90 border border-emerald-200 rounded-2xl p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 mb-1.5">
              <Sparkles className="w-4 h-4" />
              <span>{isAr ? 'محاكي النمو الاستراتيجي وتحليلات الأسواق العالمية' : 'GLOBAL MARKET ANALYTICS & GROWTH FORECASTER'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              <WordReveal
                text={
                  isAr
                    ? 'محاكي إغلاق الصفقات والتنبؤ بالعوائد المالية'
                    : 'Executive Deal Architect & Cross-Border Forecast'
                }
              />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-2xl leading-relaxed">
              {isAr
                ? 'حدد طبيعة شركتك أو عميلك المستهدف، وسيقوم المحاكي باحتساب نسب الوفر بالنقاط الأساسية، وتوقعات نمو الأرباح، وصياغة السكريبت التكتيكي الملائم لثقافة السوق.'
                : 'Configure your enterprise target parameters to forecast basis points savings, EBITDA expansion, and generate custom tactical scripts calibrated to cultural nuances.'}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono bg-white px-3.5 py-2 rounded-xl border border-emerald-200 text-emerald-800 font-bold shadow-xs">
            <Activity className="w-4 h-4 text-emerald-600" />
            <span>{isAr ? 'محرك التنبؤ جاهز' : 'Forecaster: Ready'}</span>
          </div>
        </div>
      </TiltGlassCard>

      {/* Simulator Parameters Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Deal Configuration */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <h3 className="text-xs font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200 pb-2.5">
            {isAr ? 'إعدادات الصفقة المستهدفة:' : 'Target Enterprise Parameters:'}
          </h3>

          {/* Region Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 text-blue-600" />
              <span>{isAr ? 'الإقليم والسياق الثقافي:' : 'Target Cultural Ecosystem:'}</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'mena', label: isAr ? 'مصر والخليج' : 'MENA / Egypt' },
                { id: 'us_eu', label: isAr ? 'أمريكا وأوروبا' : 'US / Europe' },
                { id: 'apac', label: isAr ? 'آسيا وأستراليا' : 'APAC / Aus' }
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRegion(r.id as 'mena' | 'us_eu' | 'apac')}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border text-center transition-all ${
                    region === r.id
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Revenue Scale Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-800 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isAr ? 'حجم إيرادات الشركة السنوية:' : 'Annual Enterprise Revenue:'}</span>
              </span>
              <span className="text-blue-700 font-mono font-black text-sm tabular-nums">
                ${revenueScale} Million USD
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="250"
              step="5"
              value={revenueScale}
              onChange={(e) => setRevenueScale(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
              <span>$5M (Emerging)</span>
              <span>$50M (Mid-Cap)</span>
              <span>$250M+ (Enterprise)</span>
            </div>
          </div>

          {/* Industry Dilemma */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 block">
              {isAr ? 'قطاع الأعمال والتحدي الجوهري:' : 'Industry & Strategic Friction:'}
            </label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:border-blue-600"
            >
              <option value="agritech_perishable">
                {isAr ? 'ألبان عضوية وأغذية طازجة (Perishable Supply Chain)' : 'Organic Dairy / Perishable Supply Chain'}
              </option>
              <option value="enterprise_saas">
                {isAr ? 'برمجيات مؤسسية وسحابية (Enterprise B2B SaaS)' : 'Enterprise B2B Cloud / SaaS'}
              </option>
              <option value="financial_hedging">
                {isAr ? 'خدمات استثمارية وتحوط خزانة (Merchant Banking & FX)' : 'Merchant Banking & Treasury FX Hedging'}
              </option>
              <option value="manufacturing_logistics">
                {isAr ? 'تصنيع وسلاسل توريد دولية (Cross-Border Logistics)' : 'Cross-Border Heavy Manufacturing'}
              </option>
            </select>
          </div>

          {/* Core Objection */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 block">
              {isAr ? 'طبيعة الاعتراض المرجح:' : 'Anticipated Counterpart Hesitation:'}
            </label>
            <select
              value={coreChallenge}
              onChange={(e) => setCoreChallenge(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:border-blue-600"
            >
              <option value="fx_risk">
                {isAr ? 'الخوف من تقلبات العملة وعمولات الصرف الخفية' : 'Fear of currency shocks & hidden FX spreads'}
              </option>
              <option value="legacy_loyalty">
                {isAr ? 'الولاء لبنك أو مورد تاريخي قديم للعائلة' : 'Legacy family loyalty to incumbent bank/vendor'}
              </option>
              <option value="action_threshold">
                {isAr ? 'حاجز تردد عالي وتسويف ("دعنا نراجع الأمر بعد العيد")' : 'High action threshold & chronic procrastination'}
              </option>
              <option value="scale_complexity">
                {isAr ? 'الخوف من تعقيد المنظومة وإرباك الموظفين' : 'Fear that enterprise solution is too complex'}
              </option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
          >
            {isSimulating ? (
              <span className="flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 animate-spin" />
                {isAr ? 'جارِ التحليل الاستراتيجي والتنبؤ بالعوائد...' : 'Synthesizing Strategic Forecast...'}
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                {isAr ? 'توليد التحليل والتنبؤ بعوائد الصفقة' : 'Generate Strategic Growth Forecast'}
              </span>
            )}
          </button>
        </div>

        {/* Right Column: Analytics & Generated Forecast */}
        <div className="lg:col-span-7">
          {simulationResult ? (
            <motion.div
              key={`${simulationResult.region}-${simulationResult.revenueScale}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-emerald-600" />
                  <h4 className="text-base font-black text-slate-900">
                    {isAr ? 'نتائج التنبؤ الاستراتيجي للصفقة' : 'Strategic Deal Analytics & Growth Projections'}
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-emerald-700 font-bold">
                  {simulationResult.aiInsights ? 'AI + EMPIRICAL MODEL' : 'EMPIRICAL MODEL'}
                </span>
              </div>

              {/* High-Impact Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center tabular-nums">
                <TiltGlassCard maxTilt={5} glowColor="rgba(16, 185, 129, 0.16)" className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200">
                  <span className="text-[11px] text-emerald-800 block font-mono font-semibold">
                    {isAr ? 'الوفر السنوي بالنقاط:' : 'Annual FX Savings:'}
                  </span>
                  <span className="text-base sm:text-lg font-black text-emerald-700 font-mono mt-1 block">
                    <AnimatedCounter value={simulationResult.annualBasisPointsSavings} prefix="$" localeFormat />
                  </span>
                </TiltGlassCard>

                <TiltGlassCard maxTilt={5} glowColor="rgba(245, 158, 11, 0.16)" className="bg-amber-50 p-3.5 rounded-xl border border-amber-200">
                  <span className="text-[11px] text-amber-800 block font-mono font-semibold">
                    {isAr ? 'إضافة صافية لـ EBITDA:' : 'EBITDA Expansion:'}
                  </span>
                  <span className="text-base sm:text-lg font-black text-amber-800 font-mono mt-1 block">
                    <AnimatedCounter value={simulationResult.ebitdaImpact} decimals={2} prefix="+$" suffix="M" />
                  </span>
                </TiltGlassCard>

                <TiltGlassCard maxTilt={5} glowColor="rgba(37, 99, 235, 0.16)" className="bg-blue-50 p-3.5 rounded-xl border border-blue-200">
                  <span className="text-[11px] text-blue-800 block font-mono font-semibold">
                    {isAr ? 'نسبة إغلاق الخط المستقيم:' : 'Closing Prob (Sovereign):'}
                  </span>
                  <span className="text-base sm:text-lg font-black text-blue-700 font-mono mt-1 block">
                    <AnimatedCounter value={simulationResult.closingProbabilityStraightLine} suffix="%" />
                  </span>
                </TiltGlassCard>

                <TiltGlassCard maxTilt={5} glowColor="rgba(244, 63, 94, 0.16)" className="bg-rose-50 p-3.5 rounded-xl border border-rose-200">
                  <span className="text-[11px] text-rose-800 block font-mono font-semibold">
                    {isAr ? 'معدل البائع العشوائي:' : 'Amateur Pitch Rate:'}
                  </span>
                  <span className="text-base sm:text-lg font-black text-rose-700 font-mono mt-1 block">
                    <AnimatedCounter value={simulationResult.closingProbabilityAmateur} suffix="%" />
                  </span>
                </TiltGlassCard>
              </div>

              {/* Tailored Cultural Pitch Script */}
              <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-800 uppercase tracking-wide">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{isAr ? 'السكريبت التكتيكي المصمم لهذه البيئة بالتحديد:' : 'Custom Tailored Tactical Pitch:'}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-900 font-mono italic leading-relaxed bg-white p-3.5 rounded-lg border border-blue-200">
                  {isAr ? simulationResult.tailoredScriptAr : simulationResult.tailoredScriptEn}
                </p>
              </div>

              {/* Optional AI Strategic Forecast Details */}
              {simulationResult.aiInsights && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs text-slate-700">
                  <span className="font-bold text-slate-900 block">
                    {isAr ? 'التوصيات التنفيذية المخصصة للصفقة:' : 'Executive Strategic Synthesis:'}
                  </span>
                  {simulationResult.aiInsights.strategicInsight && (
                    <p>
                      <strong className="text-blue-700">{isAr ? 'الرؤية: ' : 'Insight: '}</strong>
                      {simulationResult.aiInsights.strategicInsight}
                    </p>
                  )}
                  {simulationResult.aiInsights.objectionForecast && (
                    <p>
                      <strong className="text-amber-700">{isAr ? 'توقع الاعتراض: ' : 'Objection: '}</strong>
                      {simulationResult.aiInsights.objectionForecast}
                    </p>
                  )}
                  {simulationResult.aiInsights.recommendedTrial && (
                    <p>
                      <strong className="text-emerald-700">{isAr ? 'خطوة التجربة الآمنة (JOLT): ' : 'Recommended Trial: '}</strong>
                      {simulationResult.aiInsights.recommendedTrial}
                    </p>
                  )}
                </div>
              )}

              {/* Strategic Next Step Protocol */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-1.5 text-xs text-emerald-950">
                <span className="font-bold text-emerald-800 block">
                  {isAr ? 'خطة العمل التنفيذية (Execution Protocol):' : 'Recommended Execution Protocol:'}
                </span>
                <p className="text-xs leading-relaxed">
                  {isAr
                    ? '1. افتتح بنبرة هادئة ومريحة دون تسرع • 2. اطلب فرصة تجربة 30 يوماً على شريحة مصغرة لإثبات الوفر الرقمي وكسر خوف الخطأ (FOMU) • 3. اختم بنبرة الرجل العاقل: "أليس هذا عين الإنصاف؟".'
                    : '1. Enter with relaxed downward inflection • 2. Propose a benchmark 30-day proof-of-concept on 5% of treasury flow (JOLT de-risking) • 3. Seal with the Reasonable Man close: "Does that sound fair enough?".'}
                </p>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[400px] bg-white border border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center p-8 text-center text-slate-500 space-y-3">
              <TrendingUp className="w-12 h-12 text-blue-500/70" />
              <p className="text-xs sm:text-sm max-w-sm leading-relaxed">
                {isAr
                  ? 'اضغط على زر "توليد التحليل" لعرض توقعات نسب الوفر بالنقاط الأساسية ونمو الأرباح وتوليد السكريبت المخصص.'
                  : 'Configure your target deal parameters on the left and click Generate to run the predictive analytics engine.'}
              </p>
            </div>
          )}
        </div>
      </div>

      <LessonMentalDrillStudio unitKey="view-simulator" lang={lang} />
    </div>
  );
};
