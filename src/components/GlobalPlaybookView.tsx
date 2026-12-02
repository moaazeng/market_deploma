import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { TiltGlassCard, WordReveal, AnimatedCounter } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  unifiedRevenuePipeline,
  globalMarketingMasters,
  enterpriseSalesMasters,
  schwartzAwarenessLevels,
  schwartzSophisticationStages,
  hybridExecutionScript,
  dailyPracticeRegimen,
  strategicSelectionMatrix,
  weeklyPdcaChecklist
} from '../data/marketingMasteryData';
import {
  bowtieStages,
  spicedFramework,
  gongLabsBenchmarks,
  millerHeimanInfluences,
  growthLoopSystems,
  demandGenComparison
} from '../data/salesMarketingTrainingData';
import {
  Globe2,
  BarChart3,
  Calculator,
  Target,
  Briefcase,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Clock,
  Sparkles,
  Volume2,
  AlertTriangle,
  ClipboardCheck,
  Infinity as InfinityIcon,
  Users
} from 'lucide-react';

interface GlobalPlaybookViewProps {
  lang: Language;
}

export const GlobalPlaybookView: React.FC<GlobalPlaybookViewProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [subTab, setSubTab] = useState<'brand-pipeline' | 'offer-copy' | 'enterprise-sales' | 'drills-pdca' | 'bowtie-gong-loops'>('brand-pipeline');

  // Interactive Bowtie + SPICED + Van Westendorp Lab state
  const [activeBowtieIdx, setActiveBowtieIdx] = useState(2);
  const [vwTooCheap, setVwTooCheap] = useState(150);
  const [vwBargain, setVwBargain] = useState(350);
  const [vwExpensive, setVwExpensive] = useState(750);
  const [vwTooExpensive, setVwTooExpensive] = useState(1200);

  // Interactive Hormozi Value Equation Lab
  const [dreamOutcome, setDreamOutcome] = useState(9);
  const [likelihood, setLikelihood] = useState(8);
  const [timeDelay, setTimeDelay] = useState(2);
  const [effortSacrifice, setEffortSacrifice] = useState(2);

  // Interactive Schwartz Explorer
  const [selectedAwareness, setSelectedAwareness] = useState(0);
  const [selectedSophistication, setSelectedSophistication] = useState(2);

  // Interactive Sandler 8-Question Pain Funnel
  const [activePainStep, setActivePainStep] = useState(0);

  // 4-Second Voss Silence Stopwatch
  const [vossSeconds, setVossSeconds] = useState(0);
  const [vossRunning, setVossRunning] = useState(false);

  // Daily 15-min Drill Timer
  const [activeDrillIdx, setActiveDrillIdx] = useState(0);
  const [drillSeconds, setDrillSeconds] = useState(900);
  const [drillRunning, setDrillRunning] = useState(false);

  // Interactive PDCA Checkboxes
  const [pdcaChecked, setPdcaChecked] = useState<string[]>([]);

  useEffect(() => {
    if (!vossRunning) return;
    const timer = setInterval(() => {
      setVossSeconds((prev) => {
        if (prev >= 6) {
          setVossRunning(false);
          return 6;
        }
        return Number((prev + 0.1).toFixed(1));
      });
    }, 100);
    return () => clearInterval(timer);
  }, [vossRunning]);

  useEffect(() => {
    if (!drillRunning) return;
    const timer = setInterval(() => {
      setDrillSeconds((prev) => {
        if (prev <= 1) {
          setDrillRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [drillRunning]);

  const valueScore = ((dreamOutcome * likelihood) / Math.max(1, timeDelay * effortSacrifice)).toFixed(2);

  const sandlerQuestions = [
    { q: 'Tell me more about that...', qAr: 'احكِ لي أكثر عن هذا التحدي...' },
    { q: 'Can you be more specific? Give me an example.', qAr: 'هل يمكنك التحديد أكثر؟ أعطني مثالاً عملياً.' },
    { q: 'How long has that been a problem?', qAr: 'منذ متى وهذه المشكلة قائمة لديكم؟' },
    { q: 'What have you tried to do about that?', qAr: 'ما الذي جربتموه سابقاً لعلاج هذا الأمر؟' },
    { q: 'Did that work? (And how did that work out?)', qAr: 'وهل نجح ذلك فعلاً؟ وما كانت النتيجة؟' },
    { q: 'What has that cost you in time, money, or talent?', qAr: 'كم كلفكم استمرار هذا الوضع من أموال ووقت وفرص؟' },
    { q: 'How do you feel about that personally?', qAr: 'وبصراحة، ما شعورك أنت شخصياً تجاه هذا الوضع؟' },
    { q: 'Have you given up trying to deal with it?', qAr: 'هل استسلمتم تماماً أم ما زلتم تبحثون عن حل جذري؟' }
  ];

  const meddpiccLetters = [
    { letter: 'M', name: 'Metrics', nameAr: 'المقاييس المالية (ROI)', desc: 'Quantified cost of inaction & expected financial upside.', descAr: 'العائد الرقمي القابل للقياس وتكلفة التأخير.' },
    { letter: 'E', name: 'Economic Buyer', nameAr: 'المشتري الاقتصادي', desc: 'The executive with budget ownership and final P&L veto.', descAr: 'صاحب سلطة الميزانية والفيتو النهائي.' },
    { letter: 'D', name: 'Decision Criteria', nameAr: 'معايير القرار', desc: 'Technical, commercial & ROI rubric used to score vendors.', descAr: 'المعايير الفنية والمالية التي يقارنون بها الموردين.' },
    { letter: 'D', name: 'Decision Process', nameAr: 'مسار اتخاذ القرار', desc: 'Exact sequence of meetings, demos & board approvals.', descAr: 'الخطوات الزمنية والموافقات حتى التوقيع.' },
    { letter: 'P', name: 'Paper Process', nameAr: 'الإجراءات الورقية والقانونية', desc: 'Legal redlines, InfoSec audit & procurement gauntlet.', descAr: 'مراجعة الشؤون القانونية، أمن المعلومات، والمشتريات.' },
    { letter: 'I', name: 'Identify Pain', nameAr: 'تحديد وتضخيم الألم', desc: 'Business & personal pain confirmed aloud by buyer.', descAr: 'الألم المؤسسي والشخصي المؤكد على لسان العميل.' },
    { letter: 'C', name: 'Champion', nameAr: 'البطل الداخلي', desc: 'Influential insider with power who sells for you inside.', descAr: 'حليف داخلي ذو نفوذ ومصلحة يدافع عنك في غيابك.' },
    { letter: 'C', name: 'Competition', nameAr: 'المنافسة (شاملاً البقاء بلا قرار)', desc: 'Direct rivals, internal builds, and "doing nothing".', descAr: 'المنافسون المباشرون، الحلول الداخلية، أو عدم التحرك.' }
  ];

  const togglePdca = (id: string) => {
    setPdcaChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      {/* Bright Executive Header */}
      <TiltGlassCard
        maxTilt={1.5}
        glowColor="rgba(16, 185, 129, 0.14)"
        className="bg-gradient-to-br from-white/95 via-emerald-50/75 to-sky-50/90 border border-emerald-200/80 rounded-2xl p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider">
              <Globe2 className="w-4 h-4 text-emerald-600" />
              <span>
                {isAr
                  ? 'موسوعة التسويق والمبيعات العالمية الموحدة · مناهج النخبة'
                  : 'GLOBAL SALES & MARKETING MASTERY PLAYBOOK · EMPIRICAL RESEARCH'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              <WordReveal
                text={
                  isAr
                    ? 'منظومة العوائد الشاملة: من علم بناء البراند إلى إغلاق صفقات الشركات الكبرى'
                    : 'The Unified Revenue Architecture: Brand Science to Enterprise Closing'
                }
              />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
              {isAr
                ? 'توليفة محكمة تجمع أحدث أبحاث العالم في التسويق (شارب، بينيه وفيلد، كوتلر، دانفورد، هورموزي، شوارتز، سيالديني) مع أعظم مدارس المبيعات العالمية (بلفورت، راكهام SPIN، ساندلر، فوس، تشالنجر، JOLT، MEDDPICC، جيب بلانت).'
                : 'Synthesizing empirical brand science (Byron Sharp, Binet & Field Profit Ability 2, Kotler, Dunford, Hormozi, Schwartz, Cialdini) with world-elite sales execution (Belfort, Rackham SPIN, Sandler, Chris Voss, Challenger, JOLT Effect, MEDDPICC, Jeb Blount).'}
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white/95 border border-slate-200 rounded-xl px-4 py-3 shrink-0 shadow-xs">
            <div className="text-center">
              <span className="block text-sm font-black text-blue-700 font-mono tabular-nums">
                <AnimatedCounter value={4.11} decimals={2} prefix="£" />
              </span>
              <span className="text-[10px] text-slate-500 font-medium">{isAr ? 'عائد مستدام / £1' : 'Sustained ROI / £1'}</span>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="text-center">
              <span className="block text-sm font-black text-emerald-700 font-mono tabular-nums">
                <AnimatedCounter value={2.5} decimals={1} suffix="M+" />
              </span>
              <span className="text-[10px] text-slate-500 font-medium">{isAr ? 'مكالمة محَلَّلة (JOLT)' : 'Calls Studied (JOLT)'}</span>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="text-center">
              <span className="block text-sm font-black text-amber-700 font-mono tabular-nums">
                <AnimatedCounter value={60} suffix="m" />
              </span>
              <span className="text-[10px] text-slate-500 font-medium">{isAr ? 'تدريب يومي' : 'Daily Drill'}</span>
            </div>
          </div>
        </div>

        {/* Sub-Navigation */}
        <div className="mt-6 pt-4 border-t border-emerald-200/70 flex flex-wrap items-center gap-2">
          {[
            { id: 'brand-pipeline', labelEn: '1. Pipeline & Brand Science', labelAr: '1. المسار الموحد وعلم البراند', icon: BarChart3 },
            { id: 'offer-copy', labelEn: '2. Offers & Schwartz Copy Lab', labelAr: '2. معادلة العرض وكتابة شوارتز', icon: Calculator },
            { id: 'enterprise-sales', labelEn: '3. SPIN, Sandler, Voss, JOLT & MEDDPICC', labelAr: '3. مدارس الإغلاق المؤسسي الكبرى', icon: Briefcase },
            { id: 'drills-pdca', labelEn: '4. Hybrid Script, 60m Drills & PDCA', labelAr: '4. السكريبت الهجين والتدريب وPDCA', icon: ClipboardCheck },
            { id: 'bowtie-gong-loops', labelEn: '5. Bowtie, SPICED, Gong & Loops', labelAr: '5. Bowtie وGong وحلقات النمو', icon: InfinityIcon }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSubTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 whitespace-nowrap ${
                  active
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{isAr ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </TiltGlassCard>

      <AnimatePresence mode="wait">
        <motion.div
          key={subTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* TAB 1: UNIFIED PIPELINE & BRAND SCIENCE */}
          {subTab === 'brand-pipeline' && (
        <div className="space-y-6">
          {/* 5-Stage Revenue Pipeline */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-black text-slate-900">
              {isAr ? 'خط الأنابيب الموحد للإيرادات (5 مراحل متصلة بلا ثغرات)' : 'The 5-Stage Unified Revenue Pipeline'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {unifiedRevenuePipeline.map((stage) => {
                const styles = {
                  cobalt: 'bg-blue-50 border-blue-200 text-blue-900',
                  emerald: 'bg-emerald-50 border-emerald-200 text-emerald-900',
                  amber: 'bg-amber-50 border-amber-200 text-amber-900',
                  violet: 'bg-indigo-50 border-indigo-200 text-indigo-900',
                  rose: 'bg-rose-50 border-rose-200 text-rose-900'
                }[stage.accent];
                return (
                  <div key={stage.stage} className={`rounded-xl border p-4 space-y-2 ${styles}`}>
                    <span className="text-[11px] font-mono font-bold uppercase block opacity-80">
                      {isAr ? `المرحلة ${stage.stage}` : `STAGE ${stage.stage}`}
                    </span>
                    <h4 className="text-sm font-black leading-snug">{isAr ? stage.titleAr : stage.title}</h4>
                    <p className="text-[11px] font-semibold opacity-90">{isAr ? stage.expertsAr : stage.experts}</p>
                    <p className="text-xs leading-relaxed opacity-85">{isAr ? stage.mechanismAr : stage.mechanism}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Profit Ability 2 Verified Research Highlight */}
          <div className="bg-gradient-to-r from-blue-50 via-white to-emerald-50 border border-blue-200 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4 mb-4">
              <div>
                <span className="text-xs font-mono font-bold text-blue-700 uppercase">
                  {isAr ? 'دراسة قياس الاقتصاد القياسي · 141 علامة تجارية (£1.8B إنفاق)' : 'THINKBOX PROFIT ABILITY 2 META-ANALYSIS · 141 BRANDS (£1.8B SPEND)'}
                </span>
                <h4 className="text-lg font-black text-slate-900 mt-1">
                  {isAr ? 'أين يأتي الربح الحقيقي للإعلانات عبر الزمن؟' : 'When Advertising Profit Actually Arrives Over Time'}
                </h4>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-800">
                {isAr ? 'الفوري £1.87 ← المستدام £4.11' : 'Immediate £1.87 → Sustained £4.11 ROI'}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <TiltGlassCard maxTilt={4} glowColor="rgba(37, 99, 235, 0.14)" className="bg-white border border-slate-200 rounded-xl p-4">
                <span className="text-2xl font-black text-blue-700 font-mono tabular-nums">
                  <AnimatedCounter value={24} suffix="%" />
                </span>
                <p className="text-xs font-bold text-slate-900 mt-1">{isAr ? 'الأسبوع الأول (Week 1)' : 'Week 1 Immediate'}</p>
                <p className="text-xs text-slate-600 mt-0.5">{isAr ? 'عائد فوري من المشترين الجاهزين حالاً' : 'Harvested from active in-market buyers'}</p>
              </TiltGlassCard>
              <TiltGlassCard maxTilt={4} glowColor="rgba(245, 158, 11, 0.14)" className="bg-white border border-slate-200 rounded-xl p-4">
                <span className="text-2xl font-black text-amber-600 font-mono tabular-nums">
                  <AnimatedCounter value={18} suffix="%" />
                </span>
                <p className="text-xs font-bold text-slate-900 mt-1">{isAr ? 'الأسابيع 2 إلى 13' : 'Weeks 2 – 13 Short Term'}</p>
                <p className="text-xs text-slate-600 mt-0.5">{isAr ? 'دورة التقييم والتأثير قصير الأجل' : 'Near-term evaluation & follow-through'}</p>
              </TiltGlassCard>
              <TiltGlassCard maxTilt={4} glowColor="rgba(16, 185, 129, 0.18)" className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <span className="text-2xl font-black text-emerald-700 font-mono tabular-nums">
                  <AnimatedCounter value={58} suffix="%" />
                </span>
                <p className="text-xs font-bold text-emerald-950 mt-1">{isAr ? 'الأسبوع 14 حتى سنتين!' : 'Week 14 to Year 2 (Sustained)'}</p>
                <p className="text-xs text-emerald-800 mt-0.5">{isAr ? 'ثمرة التوافر الذهني والذاكرة العاطفية' : 'Compounding Mental Availability payoff'}</p>
              </TiltGlassCard>
            </div>
          </div>

          {/* Brand Science & Positioning Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {globalMarketingMasters
              .filter((m) => m.domain === 'brand-science' || m.domain === 'positioning')
              .map((master) => (
                <div key={master.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="text-[11px] font-mono font-bold text-blue-700">
                      {isAr ? master.evidenceMetricAr : master.evidenceMetric}
                    </div>
                    <h4 className="text-base font-black text-slate-900">{isAr ? master.expertAr : master.expert}</h4>
                    <p className="text-xs text-slate-500 italic">{isAr ? master.workAr : master.work}</p>
                    <p className="text-xs text-slate-800 bg-sky-50/80 border border-sky-200 rounded-xl p-3 leading-relaxed font-medium">
                      {isAr ? master.coreDoctrineAr : master.coreDoctrine}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {(isAr ? master.tacticalRulesAr : master.tacticalRules).map((rule, rIdx) => (
                        <li key={rIdx} className="text-xs text-slate-700 leading-relaxed flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* TAB 2: OFFERS & SCHWARTZ COPY LAB */}
      {subTab === 'offer-copy' && (
        <div className="space-y-6">
          {/* Interactive Hormozi Value Equation Lab */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-amber-700 uppercase">
                  {isAr ? 'مختبر معادلة القيمة ($100M Offers)' : 'ALEX HORMOZI VALUE EQUATION INTERACTIVE LAB'}
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-0.5">
                  {isAr ? 'احسب جاذبية عرضك بمضاعفة البسط وسحق المقام' : 'Engineer an Offer So Good Prospects Feel Foolish Saying No'}
                </h3>
              </div>
              <div className="bg-amber-50 border border-amber-300 rounded-xl px-4 py-2 text-center shrink-0">
                <span className="block text-[10px] font-mono text-amber-800 uppercase font-bold">
                  {isAr ? 'مؤشر القيمة المدركة' : 'Perceived Value Score'}
                </span>
                <span className="text-2xl font-black text-amber-700 font-mono tabular-nums">{valueScore}x</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-xs font-bold text-emerald-950">
                  <span>{isAr ? '1. النتيجة الحلم' : '1. Dream Outcome'}</span>
                  <span className="font-mono tabular-nums">{dreamOutcome}/10</span>
                </div>
                <input type="range" min="1" max="10" value={dreamOutcome} onChange={(e) => setDreamOutcome(Number(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
                <p className="text-[11px] text-emerald-800">{isAr ? 'البسط: مدى جاذبية التحول النهائي' : 'Numerator: Magnitude of transformation'}</p>
              </div>

              <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-xs font-bold text-blue-950">
                  <span>{isAr ? '2. احتمالية التحقق' : '2. Perceived Likelihood'}</span>
                  <span className="font-mono tabular-nums">{likelihood}/10</span>
                </div>
                <input type="range" min="1" max="10" value={likelihood} onChange={(e) => setLikelihood(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                <p className="text-[11px] text-blue-800">{isAr ? 'البسط: الضمانات ودليل النتائج' : 'Numerator: Proof, track record & guarantees'}</p>
              </div>

              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-xs font-bold text-amber-950">
                  <span>{isAr ? '3. التأخير الزمني ÷' : '3. Time Delay ÷'}</span>
                  <span className="font-mono tabular-nums">{timeDelay}/10</span>
                </div>
                <input type="range" min="1" max="10" value={timeDelay} onChange={(e) => setTimeDelay(Number(e.target.value))} className="w-full accent-amber-600 cursor-pointer" />
                <p className="text-[11px] text-amber-800">{isAr ? 'المقام: اخفضه بمكسب اليوم الأول!' : 'Denominator: Crush with Day-1 quick wins'}</p>
              </div>

              <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-xs font-bold text-rose-950">
                  <span>{isAr ? '4. الجهد والتضحية ÷' : '4. Effort & Sacrifice ÷'}</span>
                  <span className="font-mono tabular-nums">{effortSacrifice}/10</span>
                </div>
                <input type="range" min="1" max="10" value={effortSacrifice} onChange={(e) => setEffortSacrifice(Number(e.target.value))} className="w-full accent-rose-600 cursor-pointer" />
                <p className="text-[11px] text-rose-800">{isAr ? 'المقام: اخفضه بالتنفيذ الجاهز DFY!' : 'Denominator: Remove work via Done-For-You'}</p>
              </div>
            </div>
          </div>

          {/* Eugene Schwartz 5 Awareness & 5 Sophistication Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="text-base font-black text-slate-900">
                {isAr ? 'مستويات وعي المشتري الخمسة (يوجين شوارتز)' : 'Eugene Schwartz: 5 Buyer Awareness Dials'}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {schwartzAwarenessLevels.map((lvl, idx) => (
                  <button
                    key={lvl.level}
                    onClick={() => setSelectedAwareness(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                      selectedAwareness === idx
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    L{lvl.level} · {lvl.marketShare}
                  </button>
                ))}
              </div>
              {(() => {
                const active = schwartzAwarenessLevels[selectedAwareness];
                return (
                  <div className="bg-sky-50/80 border border-sky-200 rounded-xl p-4 space-y-2">
                    <h4 className="text-sm font-black text-slate-900">{isAr ? active.nameAr : active.name}</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">{isAr ? active.headlineRuleAr : active.headlineRule}</p>
                    <p className="text-xs font-mono text-blue-900 bg-white border border-sky-200 rounded-lg p-3 italic">
                      {isAr ? active.exampleHookAr : active.exampleHook}
                    </p>
                  </div>
                );
              })()}
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="text-base font-black text-slate-900">
                {isAr ? 'مراحل نضج السوق الخمس (Market Sophistication)' : '5 Market Sophistication Stages'}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {schwartzSophisticationStages.map((stg, idx) => (
                  <button
                    key={stg.stage}
                    onClick={() => setSelectedSophistication(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                      selectedSophistication === idx
                        ? 'bg-amber-500 text-slate-950 border-amber-500'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Stage {stg.stage}
                  </button>
                ))}
              </div>
              {(() => {
                const active = schwartzSophisticationStages[selectedSophistication];
                return (
                  <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 space-y-2">
                    <h4 className="text-sm font-black text-slate-900">{isAr ? active.nameAr : active.name}</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">{isAr ? active.copyMandateAr : active.copyMandate}</p>
                    <p className="text-xs font-mono text-amber-950 bg-white border border-amber-200 rounded-lg p-3 italic">
                      {isAr ? active.tacticalActionAr : active.tacticalAction}
                    </p>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Hormozi/Brunson/Miller & Ogilvy/Halbert/Cialdini Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {globalMarketingMasters
              .filter((m) => m.domain === 'offers-copy')
              .map((master) => (
                <div key={master.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
                  <span className="text-[11px] font-mono font-bold text-emerald-700 block">
                    {isAr ? master.evidenceMetricAr : master.evidenceMetric}
                  </span>
                  <h4 className="text-base font-black text-slate-900">{isAr ? master.expertAr : master.expert}</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{isAr ? master.coreDoctrineAr : master.coreDoctrine}</p>
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                    {(isAr ? master.tacticalRulesAr : master.tacticalRules).map((rule, idx) => (
                      <li key={idx} className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* TAB 3: ENTERPRISE & CONSULTATIVE SALES MASTERS */}
      {subTab === 'enterprise-sales' && (
        <div className="space-y-6">
          {/* Interactive Tools Row: Sandler 8-Question Pain Funnel + Voss 4-Second Silence Timer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[11px] font-mono font-bold text-blue-700 uppercase">
                    {isAr ? 'منهجية ساندلر التفاعلية (3–5 دقائق)' : 'DAVID SANDLER 8-QUESTION PAIN FUNNEL'}
                  </span>
                  <h3 className="text-base font-black text-slate-900">
                    {isAr ? 'التدرج من العرض السطحي إلى التكلفة المالية والألم الشخصي' : 'Surface Symptom → Quantified Cost → Emotional Stake'}
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {activePainStep + 1} / 8
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                {sandlerQuestions.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePainStep(idx)}
                    className={`py-2 rounded-lg text-xs font-mono font-bold border transition-all ${
                      activePainStep === idx
                        ? 'bg-blue-600 text-white border-blue-600'
                        : idx < activePainStep
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    Q{idx + 1}
                  </button>
                ))}
              </div>

              <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-center justify-between gap-4">
                <p className="text-sm font-bold text-slate-900">
                  "{isAr ? sandlerQuestions[activePainStep].qAr : sandlerQuestions[activePainStep].q}"
                </p>
                <button
                  onClick={() => setActivePainStep((prev) => (prev + 1) % sandlerQuestions.length)}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shrink-0"
                >
                  {isAr ? 'التالي' : 'Next Q'}
                </button>
              </div>
            </div>

            {/* Chris Voss 4-Second Silence Stopwatch */}
            <div className="lg:col-span-4 bg-gradient-to-br from-amber-50 to-white border border-amber-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-amber-800 uppercase">
                  {isAr ? 'مؤقت صمت كريس فوس' : 'CHRIS VOSS 4-SECOND SILENCE DRILL'}
                </span>
                <h4 className="text-base font-black text-slate-900 mt-1">
                  {isAr ? 'المرآة + 4 ثوانٍ صمت' : 'Mirror 1–3 Words, Then Hold 4s'}
                </h4>
              </div>
              <div className="text-center py-2">
                <span className={`text-3xl font-black font-mono tabular-nums ${vossSeconds >= 4 ? 'text-emerald-600' : 'text-amber-700'}`}>
                  {vossSeconds.toFixed(1)}s
                </span>
                <p className="text-[11px] text-slate-600 mt-1">
                  {vossSeconds >= 4
                    ? isAr
                      ? 'نجحت! الصمت أرغم المشتري على البوح بالسر.'
                      : 'Target hit! Counterpart voluntarily expands.'
                    : isAr
                    ? 'اكبح رغبتك التوترية في الشرح حتى يصل المؤقت لـ 4.0 ثوانٍ.'
                    : 'Hold absolute silence until 4.0s.'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (vossSeconds >= 6) setVossSeconds(0);
                    setVossRunning(!vossRunning);
                  }}
                  className="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  {vossRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{vossRunning ? (isAr ? 'إيقاف' : 'Pause') : isAr ? 'ابدأ الصمت' : 'Start 4s Hold'}</span>
                </button>
                <button
                  onClick={() => {
                    setVossRunning(false);
                    setVossSeconds(0);
                  }}
                  className="p-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* All Enterprise & Consultative Sales Frameworks */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {enterpriseSalesMasters.map((master) => (
              <div key={master.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
                <span className="text-[11px] font-mono font-bold text-indigo-700 block">
                  {isAr ? master.evidenceMetricAr : master.evidenceMetric}
                </span>
                <h4 className="text-base font-black text-slate-900">{isAr ? master.expertAr : master.expert}</h4>
                <p className="text-xs text-slate-500 italic">{isAr ? master.workAr : master.work}</p>
                <p className="text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3 leading-relaxed">
                  {isAr ? master.coreDoctrineAr : master.coreDoctrine}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {(isAr ? master.tacticalRulesAr : master.tacticalRules).map((r, rIdx) => (
                    <li key={rIdx} className="text-xs text-slate-700 flex items-start gap-2 leading-relaxed">
                      <Target className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* MEDDPICC 8-Gate Grid */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-black text-slate-900">
              {isAr ? 'مصفوفة MEDDPICC الثمانية لتأمين توقعات الشركات الكبرى' : 'MEDDPICC 8-Gate Enterprise Forecast Armor'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {meddpiccLetters.map((item, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-blue-600 text-white font-mono font-black text-xs flex items-center justify-center">
                      {item.letter}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{isAr ? item.nameAr : item.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{isAr ? item.descAr : item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: HYBRID SCRIPT, 60-MIN DRILLS, MATRIX & PDCA */}
      {subTab === 'drills-pdca' && (
        <div className="space-y-6">
          {/* Hybrid Execution Script */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div>
              <span className="text-xs font-mono font-bold text-blue-700 uppercase">
                {isAr ? 'السكريبت التطبيقي المدمج' : 'HYBRID EXECUTION SCRIPT (STRAIGHT LINE + VOSS + SANDLER + JOLT)'}
              </span>
              <h3 className="text-lg font-black text-slate-900 mt-0.5">
                {isAr ? 'حوار كامل بعلامات النبرة الصوتية ووقفات الصمت' : 'Annotated Dialogue with Vocal Tonalities & Silence Pauses'}
              </h3>
            </div>

            <div className="space-y-5">
              {hybridExecutionScript.map((phase) => (
                <div key={phase.id} className="border border-slate-200 rounded-xl overflow-hidden">
                  <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-black text-slate-900">{isAr ? phase.titleAr : phase.title}</h4>
                    <span className="text-[11px] font-mono text-blue-700">{phase.frameworks}</span>
                  </div>
                  <div className="divide-y divide-slate-100 p-4 space-y-3">
                    {phase.lines.map((line, idx) => (
                      <div key={idx} className={idx > 0 ? 'pt-3' : ''}>
                        <div className="flex flex-wrap items-center gap-2 mb-1 text-[11px] font-mono">
                          <span className={`font-black ${line.speaker === 'Rep' ? 'text-blue-700' : 'text-emerald-700'}`}>
                            {line.speaker === 'Rep' ? (isAr ? 'المفاوض:' : 'REP:') : isAr ? 'العميل:' : 'PROSPECT:'}
                          </span>
                          {line.toneTag && (
                            <span className="text-amber-800 font-bold flex items-center gap-1">
                              <Volume2 className="w-3 h-3" />
                              {isAr ? line.toneTagAr : line.toneTag}
                            </span>
                          )}
                          {line.pauseCue && (
                            <span className="text-rose-700 font-bold">
                              · {isAr ? line.pauseCueAr : line.pauseCue}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          {isAr ? line.textAr : line.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 60-Minute Daily Regimen + Interactive 15-Minute Countdown */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-700 uppercase">
                  {isAr ? 'الروتين اليومي (60 دقيقة للتحول إلى محترف لا يُهزم)' : 'THE DAILY 60-MINUTE PRACTICE REGIMEN'}
                </span>
                <h3 className="text-lg font-black text-slate-900">
                  {isAr ? '4 كتل تدريبية عملية × 15 دقيقة يومياً' : '4 Focused 15-Minute Drills Every Single Day'}
                </h3>
              </div>

              <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl">
                <Clock className="w-4 h-4 text-emerald-700" />
                <span className="font-mono text-base font-black text-emerald-950 tabular-nums">
                  {Math.floor(drillSeconds / 60)}:{drillSeconds % 60 < 10 ? '0' : ''}
                  {drillSeconds % 60}
                </span>
                <button
                  onClick={() => setDrillRunning(!drillRunning)}
                  className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  {drillRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                </button>
                <button
                  onClick={() => {
                    setDrillRunning(false);
                    setDrillSeconds(900);
                  }}
                  className="p-1.5 rounded-lg bg-white border border-slate-300 text-slate-700"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dailyPracticeRegimen.map((block, bIdx) => {
                const isSelected = activeDrillIdx === bIdx;
                return (
                  <div
                    key={block.id}
                    onClick={() => {
                      setActiveDrillIdx(bIdx);
                      setDrillRunning(false);
                      setDrillSeconds(900);
                    }}
                    className={`p-4 rounded-xl border cursor-pointer transition-all space-y-2 ${
                      isSelected ? 'bg-amber-50 border-amber-300' : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100/70'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="font-bold text-amber-800">{block.timeRange}</span>
                      <span className="text-slate-500">{block.masters}</span>
                    </div>
                    <h4 className="text-sm font-black text-slate-900">{isAr ? block.drillNameAr : block.drillName}</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {isAr ? block.executionRuleAr : block.executionRule}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strategic Selection Matrix */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4 overflow-x-auto">
            <h3 className="text-base font-black text-slate-900">
              {isAr ? 'مصفوفة الاختيار الاستراتيجي (لا تستخدم المطرقة مع البرغي)' : 'Strategic Selection Matrix (Match Stack to Deal Type)'}
            </h3>
            <table className="w-full text-left rtl:text-right border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-mono text-slate-500 uppercase">
                  <th className="py-2.5 pr-4 rtl:pl-4">{isAr ? 'السيناريو / السوق' : 'Scenario'}</th>
                  <th className="py-2.5 pr-4 rtl:pl-4">{isAr ? 'المزيج التكتيكي المعتمد' : 'Primary Framework Stack'}</th>
                  <th className="py-2.5">{isAr ? 'تحذير قاتل (لا تفعله)' : 'What NOT To Do'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {strategicSelectionMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-sky-50/40">
                    <td className="py-3 pr-4 rtl:pl-4 font-bold text-slate-900">{isAr ? row.scenarioAr : row.scenario}</td>
                    <td className="py-3 pr-4 rtl:pl-4 text-emerald-800 font-medium">{isAr ? row.primaryStackAr : row.primaryStack}</td>
                    <td className="py-3 text-rose-700 flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{isAr ? row.whatNotToDoAr : row.whatNotToDo}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Weekly PDCA Quality Control Checklist */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>{isAr ? 'قائمة تدقيق الجودة الأسبوعية (PDCA Self-Audit)' : 'Weekly PDCA Self-Audit Checklist'}</span>
              </h3>
              <span className="text-xs font-mono text-emerald-700 font-bold tabular-nums">
                {pdcaChecked.length} / 9 {isAr ? 'مكتمل' : 'Checked'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {weeklyPdcaChecklist.map((step) => (
                <div key={step.phase} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-blue-800">{isAr ? step.phaseAr : step.phase}</span>
                    <span className="text-[11px] font-mono text-slate-500">{isAr ? step.focusAr : step.focus}</span>
                  </div>
                  <div className="space-y-2">
                    {(isAr ? step.auditQuestionsAr : step.auditQuestions).map((q, qIdx) => {
                      const checkId = `${step.phase}-${qIdx}`;
                      const checked = pdcaChecked.includes(checkId);
                      return (
                        <label
                          key={checkId}
                          onClick={() => togglePdca(checkId)}
                          className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer text-xs transition-all ${
                            checked
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/60'
                          }`}
                        >
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${checked ? 'text-emerald-600' : 'text-slate-300'}`} />
                          <span>{q}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: BOWTIE ARCHITECTURE, SPICED, GONG LABS, MILLER HEIMAN, GROWTH LOOPS & VAN WESTENDORP */}
      {subTab === 'bowtie-gong-loops' && (
        <div className="space-y-6">
          {/* Bowtie Revenue Architecture Visualizer */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-blue-700">
                  {isAr ? 'هندسة العوائد المتكررة · WINNING BY DESIGN' : 'WINNING BY DESIGN · BOWTIE REVENUE ARCHITECTURE'}
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-0.5">
                  {isAr
                    ? 'نموذج ربطة العنق (Bowtie): التوقيع مجرد منتصف الرحلة، والأرباح الكبرى في التوسع (NRR)'
                    : 'The Bowtie Data Model: Signature Is Only the Knot—NRR Drives Enterprise Value'}
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-700">
                {isAr ? 'اضغط أي مرحلة للتفاصيل' : 'Click any node to inspect'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {bowtieStages.map((node, idx) => {
                const isSelected = activeBowtieIdx === idx;
                const sideStyle =
                  node.side === 'pre-sale'
                    ? 'bg-blue-50 border-blue-200 text-blue-900'
                    : node.side === 'commit'
                    ? 'bg-amber-50 border-amber-300 text-amber-950'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-950';
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveBowtieIdx(idx)}
                    className={`p-3.5 rounded-xl border text-start transition-all ${
                      isSelected ? 'ring-2 ring-blue-600 shadow-sm ' + sideStyle : sideStyle + ' opacity-85 hover:opacity-100'
                    }`}
                  >
                    <span className="text-[11px] font-mono font-bold block">{node.step}</span>
                    <span className="text-xs font-black block mt-1 leading-snug">
                      {isAr ? node.nameAr : node.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {bowtieStages[activeBowtieIdx] && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-blue-700">
                    {bowtieStages[activeBowtieIdx].step} · {isAr ? bowtieStages[activeBowtieIdx].metricAr : bowtieStages[activeBowtieIdx].metric}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                    {isAr ? bowtieStages[activeBowtieIdx].playbookAr : bowtieStages[activeBowtieIdx].playbook}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* SPICED Framework Grid */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div>
              <span className="text-xs font-mono font-bold text-emerald-700">
                {isAr ? 'بديل BANT الحديث للشركات الاستشارية' : 'SPICED CONSULTATIVE QUALIFICATION'}
              </span>
              <h3 className="text-lg font-black text-slate-900 mt-0.5">
                {isAr ? 'إطار SPICED: توحيد التسويق والمبيعات ونجاح العملاء' : 'SPICED Framework Across Your Revenue Teams'}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {spicedFramework.map((item) => (
                <div key={item.letter} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-blue-600 text-white font-mono font-black text-sm flex items-center justify-center shrink-0">
                      {item.letter}
                    </span>
                    <h4 className="text-xs font-black text-slate-900">{isAr ? item.nameAr : item.name}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{isAr ? item.focusAr : item.focus}</p>
                  <div className="pt-2 border-t border-slate-200 text-[11px] text-blue-900 italic">
                    {(isAr ? item.diagnosticQuestionsAr : item.diagnosticQuestions)[0]}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gong Labs 519K Calls + Miller Heiman 4 Buying Influences */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <span className="text-xs font-mono font-bold text-amber-800">GONG LABS · 519,000+ DISCOVERY CALLS</span>
                <h3 className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                  {isAr ? 'أرقام Gong التجريبية لمكالمات الاكتشاف الفائزة' : 'Empirical Discovery Call Benchmarks'}
                </h3>
              </div>

                {/* Talk-to-Listen Bar */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                  <span className="text-blue-700">{isAr ? 'المفاوض: 43%' : 'Rep Talk: 43%'}</span>
                  <span className="text-emerald-700">{isAr ? 'المشتري: 57%' : 'Buyer Talk: 57%'}</span>
                </div>
                <div className="h-3.5 rounded-full overflow-hidden flex bg-slate-200">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '43%' }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-gradient-to-r from-blue-600 to-sky-500 h-full"
                  />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '57%' }}
                    transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full"
                  />
                </div>
                <p className="text-[11px] text-slate-600">
                  {isAr ? 'مقارنة بالممثلين المتوسطين (65–72% كلام بلا استماع).' : 'Compare vs. average reps monologuing 65–72% of the call.'}
                </p>
              </div>

              <div className="space-y-3">
                {gongLabsBenchmarks.map((g) => (
                  <div key={g.id} className="border border-slate-200 rounded-xl p-3.5 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-black text-slate-900">{g.metric}</span>
                      <span className="text-xs font-mono font-bold text-emerald-700">{isAr ? g.optimalValueAr : g.optimalValue}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{isAr ? g.actionableRuleAr : g.actionableRule}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Miller Heiman 4 Buying Influences */}
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono font-bold text-blue-700">MILLER HEIMAN STRATEGIC SELLING</span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                    {isAr ? 'المؤثرون الأربعة في لجان شراء الشركات الكبرى' : 'Navigating All 4 Buying Influences in Enterprise Committees'}
                  </h3>
                </div>
                <Users className="w-5 h-5 text-blue-600 shrink-0" />
              </div>

              <div className="space-y-3">
                {millerHeimanInfluences.map((inf, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1.5">
                    <h4 className="text-xs sm:text-sm font-black text-slate-900">{isAr ? inf.roleAr : inf.role}</h4>
                    <p className="text-xs text-blue-800 italic font-medium">{isAr ? inf.keyQuestionAr : inf.keyQuestion}</p>
                    <p className="text-xs text-slate-600">
                      <strong className="text-slate-800">{isAr ? 'القوة:' : 'Leverage:'}</strong> {isAr ? inf.vetoPowerAr : inf.vetoPower}
                    </p>
                    <p className="text-xs text-emerald-800">
                      <strong>{isAr ? 'المحتوى المناسب:' : 'Marketing Fuel:'}</strong> {isAr ? inf.marketingFuelAr : inf.marketingFuel}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chris Walker 95/5 Demand Creation vs Capture + Reforge Growth Loops + Van Westendorp Price Band Calculator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-700">
                  CHRIS WALKER (95/5) & BRIAN BALFOUR REFORGE GROWTH LOOPS
                </span>
                <h3 className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                  {isAr ? 'خلق الطلب (95%) مقابل اقتناص الطلب (5%) + حلقات النمو المركبة' : 'Demand Creation vs. Capture & Self-Reinforcing Growth Loops'}
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left rtl:text-right border-collapse min-w-[520px] text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-mono">
                      <th className="py-2 pr-3 rtl:pl-3">{isAr ? 'البُعد' : 'Dimension'}</th>
                      <th className="py-2 pr-3 rtl:pl-3 text-blue-700">{isAr ? 'خلق الطلب (95%)' : 'Demand Creation (95%)'}</th>
                      <th className="py-2 text-emerald-700">{isAr ? 'اقتناص الطلب (5%)' : 'Demand Capture (5%)'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {demandGenComparison.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 pr-3 rtl:pl-3 font-bold text-slate-900">{isAr ? row.dimensionAr : row.dimension}</td>
                        <td className="py-2.5 pr-3 rtl:pl-3 text-slate-700">{isAr ? row.demandCreationAr : row.demandCreation}</td>
                        <td className="py-2.5 text-slate-700">{isAr ? row.demandCaptureAr : row.demandCapture}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {growthLoopSystems.map((loop) => (
                  <div key={loop.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                    <span className="text-[11px] font-mono font-bold text-blue-700 block">
                      {isAr ? loop.engineTypeAr : loop.engineType}
                    </span>
                    <h4 className="text-xs sm:text-sm font-black text-slate-900">{isAr ? loop.nameAr : loop.name}</h4>
                    <ol className="space-y-1 text-xs text-slate-700 list-decimal ps-4">
                      {(isAr ? loop.cycleStepsAr : loop.cycleSteps).map((st, si) => (
                        <li key={si}>{st}</li>
                      ))}
                    </ol>
                    <p className="text-[11px] text-emerald-800 font-semibold pt-1 border-t border-slate-200">
                      {isAr ? loop.retentionLeverAr : loop.retentionLever}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Van Westendorp Price Sensitivity Meter Calculator */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-mono font-bold text-amber-800">
                    {isAr ? 'مختبر قوة التسعير · VAN WESTENDORP PSM' : 'PRICING POWER LAB · VAN WESTENDORP PSM'}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                    {isAr ? 'حاسبة النطاق السعري العلمي وقوة التسعير' : 'Interactive Van Westendorp Price Band Simulator'}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {isAr
                      ? 'أدخل استجابات شريحتك للأسئلة الأربعة لحساب نطاق القبول السعري الآمن بين رخص الجودة المريب وغلاء الرفض.'
                      : 'Calibrate buyer survey thresholds across the 4 PSM questions to compute your safe Acceptable Price Band (PMC to PME).'}
                  </p>
                </div>

                <div className="space-y-3 text-xs font-semibold tabular-nums">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-rose-700">{isAr ? '1. رخيص لدرجة الشك في الجودة (Too Cheap):' : '1. Too Cheap (Quality Doubt):'}</span>
                      <span className="font-mono font-black">${vwTooCheap}</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="500"
                      step="25"
                      value={vwTooCheap}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setVwTooCheap(v);
                        if (v >= vwBargain) setVwBargain(v + 50);
                      }}
                      className="w-full accent-rose-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-emerald-700">{isAr ? '2. صفقة ممتازة ومغرية (Bargain):' : '2. Bargain / Great Value:'}</span>
                      <span className="font-mono font-black">${vwBargain}</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="1000"
                      step="25"
                      value={vwBargain}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setVwBargain(Math.max(v, vwTooCheap + 25));
                        if (v >= vwExpensive) setVwExpensive(v + 100);
                      }}
                      className="w-full accent-emerald-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-amber-800">{isAr ? '3. يبدأ يصبح مكلفاً ويستحق التفكير (Expensive):' : '3. Getting Expensive:'}</span>
                      <span className="font-mono font-black">${vwExpensive}</span>
                    </div>
                    <input
                      type="range"
                      min="200"
                      max="2000"
                      step="25"
                      value={vwExpensive}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setVwExpensive(Math.max(v, vwBargain + 50));
                        if (v >= vwTooExpensive) setVwTooExpensive(v + 150);
                      }}
                      className="w-full accent-amber-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-800">{isAr ? '4. غالٍ جداً ولن أشتريه مطلقاً (Too Expensive):' : '4. Too Expensive (Walk Away):'}</span>
                      <span className="font-mono font-black">${vwTooExpensive}</span>
                    </div>
                    <input
                      type="range"
                      min="400"
                      max="3000"
                      step="50"
                      value={vwTooExpensive}
                      onChange={(e) => setVwTooExpensive(Math.max(Number(e.target.value), vwExpensive + 100))}
                      className="w-full accent-blue-600"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-2 tabular-nums">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">{isAr ? 'نطاق التسعير الآمن (PMC → PME):' : 'Acceptable Price Range (PMC → PME):'}</span>
                  <span className="font-mono font-black text-blue-700">${vwBargain} – ${vwExpensive}/mo</span>
                </div>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-blue-200">
                  <span className="font-black text-slate-900">{isAr ? 'سعر القوة الأمثل (Optimal Anchor):' : 'Optimal Pricing Power Anchor:'}</span>
                  <span className="font-mono font-black text-emerald-700 text-lg">
                    ${Math.round((vwBargain + vwExpensive) / 2)}/mo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

          <LessonMentalDrillStudio unitKey={`playbook-${subTab}`} lang={lang} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
