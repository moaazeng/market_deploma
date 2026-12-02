import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import {
  eliteTrainingScience,
  competencyMatrix,
  roleplayArenaScenarios
} from '../data/salesMarketingTrainingData';
import { TiltGlassCard, WordReveal, AnimatedCounter, StaggerItem } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  Award,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Eye,
  EyeOff,
  Sliders,
  Timer,
  TrendingUp,
  Layers
} from 'lucide-react';

interface TrainingSkillsLabProps {
  lang: Language;
}

const STORAGE_KEY_SKILLS = 'sovereign_closer_competency_scores_v1';
const STORAGE_KEY_SPACED = 'sovereign_closer_spaced_days_v1';

export const TrainingSkillsLab: React.FC<TrainingSkillsLabProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  const [domainFilter, setDomainFilter] = useState<'all' | 'sales' | 'marketing' | 'training'>('all');
  const [skillScores, setSkillScores] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SKILLS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    const defaults: Record<string, number> = {};
    competencyMatrix.forEach((c) => {
      defaults[c.id] = 3;
    });
    return defaults;
  });

  const [completedDays, setCompletedDays] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SPACED);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [1];
  });

  // Deliberate Practice Roleplay Arena state
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0);
  const [timerSec, setTimerSec] = useState(roleplayArenaScenarios[0].timeLimitSec);
  const [timerRunning, setTimerRunning] = useState(false);
  const [showModelRebuttal, setShowModelRebuttal] = useState(false);
  const [checkedSignals, setCheckedSignals] = useState<number[]>([]);

  const activeScenario = roleplayArenaScenarios[selectedScenarioIdx];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SKILLS, JSON.stringify(skillScores));
    } catch {
      // ignore
    }
  }, [skillScores]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SPACED, JSON.stringify(completedDays));
    } catch {
      // ignore
    }
  }, [completedDays]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const handleSelectScenario = (idx: number) => {
    setSelectedScenarioIdx(idx);
    setTimerRunning(false);
    setTimerSec(roleplayArenaScenarios[idx].timeLimitSec);
    setShowModelRebuttal(false);
    setCheckedSignals([]);
  };

  const toggleSignalCheck = (sigIdx: number) => {
    setCheckedSignals((prev) =>
      prev.includes(sigIdx) ? prev.filter((x) => x !== sigIdx) : [...prev, sigIdx]
    );
  };

  const updateSkillScore = (id: string, rating: number) => {
    setSkillScores((prev) => ({ ...prev, [id]: rating }));
  };

  const toggleSpacedDay = (day: number) => {
    setCompletedDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
  };

  const computeDomainPct = (domain?: 'sales' | 'marketing' | 'training') => {
    const subset = domain ? competencyMatrix.filter((c) => c.domain === domain) : competencyMatrix;
    const maxPts = subset.length * 5;
    const currentPts = subset.reduce((sum, item) => sum + (skillScores[item.id] ?? 3), 0);
    return Math.round((currentPts / maxPts) * 100);
  };

  const filteredCompetencies =
    domainFilter === 'all' ? competencyMatrix : competencyMatrix.filter((c) => c.domain === domainFilter);

  const spacedIntervals = [
    { day: 1, title: 'Day 1 · Core Absorption', titleAr: 'اليوم 1 · الاستيعاب الأول', task: 'Master 5 Straight-Line modules & first 4s tonality.', taskAr: 'استيعاب وحدات الخط المستقيم ونبرة أول 4 ثوانٍ.' },
    { day: 3, title: 'Day 3 · Interrupt First Decay', titleAr: 'اليوم 3 · كسر النسيان الأول', task: 'Run 10 Flashcards + 4s Voss Silence drills.', taskAr: 'مراجعة 10 كروت + تمرين صمت كريس فوس 4 ثوانٍ.' },
    { day: 7, title: 'Day 7 · Behavioral Transfer', titleAr: 'اليوم 7 · التحول السلوكي', task: 'Execute Gong 43:57 & SPICED audit on 3 real calls.', taskAr: 'تطبيق نسبة 43:57 وSPICED وتدقيق 3 مكالمات حية.' },
    { day: 21, title: 'Day 21 · Stress-Proof Fluency', titleAr: 'اليوم 21 · الطلاقة تحت الضغط', task: 'Run Roleplay Arena under 45s stretch countdown.', taskAr: 'حل اعتراضات ساحة التدريب المقصود تحت عداد 45 ثانية.' },
    { day: 60, title: 'Day 60 · Sovereign Reflex', titleAr: 'اليوم 60 · هوية راسخة دائمة', task: 'Retake 20-Scenario Exam (>=90%) + Weekly PDCA.', taskAr: 'اجتياز الامتحان الشامل (+90%) ومراجعة PDCA.' }
  ];

  return (
    <div className="space-y-8">
      {/* Top Executive Hero Card */}
      <TiltGlassCard
        maxTilt={1.5}
        glowColor="rgba(37, 99, 235, 0.14)"
        className="bg-gradient-to-br from-white/95 via-sky-50/70 to-emerald-50/60 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-bold">
              <span>{isAr ? 'مختبر التدريب العلمي والتمكين' : 'DELIBERATE PRACTICE · 70-20-10 · KIRKPATRICK EVALUATION'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              <WordReveal
                text={
                  isAr
                    ? 'أكاديمية إتقان المهارات: تحويل المعرفة إلى رد فعل قيادي لا يُنسى'
                    : 'Sales & Marketing Skills Training Lab: Deliberate Practice Engine'
                }
              />
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {isAr
                ? 'أكثر من 80% من التدريب التقليدي يُنسى خلال 30 يوماً. هذا المختبر يدمج نموذج 70-20-10، وحلقة أندرس إريكسون للتدريب المقصود، ومقاومة منحنى النسيان، ومستويات كيركباتريك الأربعة لضمان انتقال المهارة مباشرة إلى مكالماتك وأرباحك.'
                : '80% of passive workshops evaporate within 30 days. This lab unifies the 70-20-10 model, Anders Ericsson Deliberate Practice, Ebbinghaus Spaced Repetition, and Kirkpatrick Level 3–4 execution audits.'}
            </p>
          </div>

          {/* Real Mastery KPI Summary */}
          <div className="grid grid-cols-3 gap-3 shrink-0 bg-white/95 border border-slate-200 rounded-xl p-4 text-center tabular-nums shadow-xs">
            <div>
              <span className="block text-lg font-black text-blue-700 font-mono">
                <AnimatedCounter value={computeDomainPct('sales')} suffix="%" />
              </span>
              <span className="text-[11px] text-slate-600 font-semibold">{isAr ? 'المبيعات' : 'Sales'}</span>
            </div>
            <div>
              <span className="block text-lg font-black text-emerald-700 font-mono">
                <AnimatedCounter value={computeDomainPct('marketing')} suffix="%" />
              </span>
              <span className="text-[11px] text-slate-600 font-semibold">{isAr ? 'التسويق' : 'Marketing'}</span>
            </div>
            <div>
              <span className="block text-lg font-black text-amber-700 font-mono">
                <AnimatedCounter value={computeDomainPct('training')} suffix="%" />
              </span>
              <span className="text-[11px] text-slate-600 font-semibold">{isAr ? 'التدريب' : 'Training'}</span>
            </div>
          </div>
        </div>
      </TiltGlassCard>

      {/* SECTION 1: Deliberate Practice Roleplay Arena & Gong Pacing Timer */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-mono text-amber-800 font-bold">
              {isAr ? 'التدريب المقصود (Ericsson) + قاعدة 43:57' : 'DELIBERATE PRACTICE ROLEPLAY ARENA · GONG SPEAKING TURNS'}
            </span>
            <h3 className="text-lg font-black text-slate-900 mt-0.5">
              {isAr ? 'ساحة محاكاة الاعتراضات الصعبة تحت ضغط الوقت' : 'High-Friction Objection Rebuttal Sprints'}
            </h3>
          </div>

          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl shrink-0">
            <Timer className="w-4 h-4 text-blue-600" />
            <span className={`font-mono text-base font-black tabular-nums ${timerSec <= 10 ? 'text-rose-700' : 'text-slate-900'}`}>
              0:{timerSec < 10 ? '0' : ''}{timerSec}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning(!timerRunning)}
              className="p-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              aria-label={timerRunning ? 'Pause drill timer' : 'Start drill timer'}
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setTimerSec(activeScenario.timeLimitSec);
              }}
              className="p-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Reset drill timer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scenario Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {roleplayArenaScenarios.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSelectScenario(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap shrink-0 ${
                selectedScenarioIdx === idx
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {idx + 1}. {isAr ? sc.titleAr : sc.title}
            </button>
          ))}
        </div>

        {/* Two-Zone Split Sandbox */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Prospect Challenge + Required Signals */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 font-medium">
                <span className="font-bold text-slate-900">{isAr ? activeScenario.buyerPersonaAr : activeScenario.buyerPersona}</span>
                <span aria-hidden="true">·</span>
                <span>{isAr ? activeScenario.categoryAr : activeScenario.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-blue-700">{activeScenario.timeLimitSec}s turn limit</span>
              </div>

              <div className="bg-white border border-rose-200 rounded-xl p-4">
                <span className="text-[11px] font-mono text-rose-700 font-bold block mb-1">
                  {isAr ? 'اعتراض العميل المباشر:' : 'PROSPECT OBJECTION PROMPT:'}
                </span>
                <p className="text-sm font-bold text-slate-900 leading-relaxed">
                  {isAr ? activeScenario.objectionLineAr : activeScenario.objectionLine}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-800 block">
                {isAr ? 'ضوابط التنفيذ الذهبية (تحقق من أدائك بعد التحدث بصوتك):' : 'Required Micro-Skills (Speak aloud first, then check off):'}
              </span>
              {(isAr ? activeScenario.requiredSignalsAr : activeScenario.requiredSignals).map((sig, sIdx) => {
                const isDone = checkedSignals.includes(sIdx);
                return (
                  <button
                    key={sIdx}
                    type="button"
                    onClick={() => toggleSignalCheck(sIdx)}
                    className={`w-full text-start p-2.5 rounded-lg border text-xs flex items-start gap-2 transition-colors ${
                      isDone
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isDone ? 'text-emerald-600' : 'text-slate-300'}`} />
                    <span>{sig}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sovereign Model Response Reveal */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-emerald-700">
                  {isAr ? 'الإجابة النموذجية المدمجة' : 'GOLD-STANDARD HYBRID MODEL RESPONSE'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowModelRebuttal(!showModelRebuttal)}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  {showModelRebuttal ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>
                    {showModelRebuttal
                      ? isAr ? 'إخفاء النموذج' : 'Hide Model'
                      : isAr ? 'كشف الرد النموذجي' : 'Reveal Model Response'}
                  </span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {showModelRebuttal ? (
                  <motion.div
                    key="revealed"
                    initial={{ opacity: 0, y: 8, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                    className="bg-emerald-50/85 border border-emerald-200 rounded-xl p-4 space-y-3"
                  >
                    <p className="text-xs sm:text-sm text-slate-900 font-medium leading-relaxed">
                      {isAr ? activeScenario.modelRebuttalAr : activeScenario.modelRebuttal}
                    </p>
                    <div className="pt-2 border-t border-emerald-200 text-xs text-emerald-900 font-semibold">
                      {isAr ? activeScenario.rubricNotesAr : activeScenario.rubricNotes}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-6 text-center space-y-2"
                  >
                    <p className="text-xs sm:text-sm font-semibold text-slate-700">
                      {isAr
                        ? 'اضغط زر التشغيل وابدأ بالرد بصوت عالٍ وبنبرة هادئة متزنة قبل كشف الإجابة النموذجية.'
                        : 'Hit Start Timer and speak your rebuttal out loud with downward vocal authority BEFORE revealing the model script.'}
                    </p>
                    <p className="text-xs text-slate-500">
                      {isAr
                        ? 'تذكر قاعدة إريكسون: المهارة تنمو عبر الاسترجاع النشط والنقد الذاتي الفوري.'
                        : 'Ericsson Rule: Mastery grows only when you stretch, attempt live recall, and compare immediately.'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 text-xs text-blue-950 flex items-center justify-between tabular-nums">
              <span className="font-bold">
                {isAr ? 'مؤشر إتقان هذه الجولة:' : 'Deliberate Practice Checkpoints:'}
              </span>
              <span className="font-mono font-black text-blue-700">
                {checkedSignals.length} / {activeScenario.requiredSignals.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Ebbinghaus Retention Curve Visualizer & Spaced Repetition Cadence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono text-emerald-700 font-bold">
                {isAr ? 'علم الذاكرة والتكرار المتباعد' : 'MEMORY SCIENCE · EBBINGHAUS VS. SPACED DRILLS'}
              </span>
              <h3 className="text-base sm:text-lg font-black text-slate-900">
                {isAr ? 'مقارنة الاحتفاظ: المحاضرة السلبية مقابل التدريب المتباعد' : 'Retention Curve: One-Off Workshop vs. Spaced Mastery'}
              </h3>
            </div>
            <TrendingUp className="w-5 h-5 text-emerald-600 shrink-0" />
          </div>

          {/* Crisp SVG Retention Curve Comparison */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <svg viewBox="0 0 460 190" className="w-full h-44" role="img" aria-label="Retention Curve Chart">
              {/* Axes */}
              <line x1="42" y1="15" x2="42" y2="155" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="42" y1="155" x2="440" y2="155" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="42" y1="45" x2="440" y2="45" stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1="42" y1="100" x2="440" y2="100" stroke="#e2e8f0" strokeDasharray="4 4" />

              {/* Y labels */}
              <text x="8" y="25" fontSize="10" fill="#475569" fontFamily="monospace">100%</text>
              <text x="14" y="103" fontSize="10" fill="#475569" fontFamily="monospace">50%</text>
              <text x="14" y="156" fontSize="10" fill="#475569" fontFamily="monospace">15%</text>

              {/* X labels */}
              <text x="44" y="172" fontSize="10" fill="#475569" fontFamily="monospace">Day 1</text>
              <text x="125" y="172" fontSize="10" fill="#475569" fontFamily="monospace">Day 3</text>
              <text x="210" y="172" fontSize="10" fill="#475569" fontFamily="monospace">Day 7</text>
              <text x="305" y="172" fontSize="10" fill="#475569" fontFamily="monospace">Day 30</text>
              <text x="395" y="172" fontSize="10" fill="#475569" fontFamily="monospace">Day 120</text>

              {/* Passive Learning Decay Curve (Animated Draw-On) */}
              <path
                d="M 45 22 Q 115 115, 220 135 T 435 148"
                fill="none"
                stroke="#e11d48"
                strokeWidth="2.5"
                strokeDasharray="5 4"
                className="opacity-80"
              />

              {/* Spaced Repetition Sawtooth-to-Mastery Curve (Animated SVG Path Draw-On) */}
              <path
                d="M 45 22 L 130 58 L 132 24 L 220 42 L 222 21 L 320 34 L 322 20 L 435 24"
                fill="none"
                stroke="#059669"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-stroke-draw"
              />

              {/* Spaced Nodes */}
              <circle cx="132" cy="24" r="4.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="222" cy="21" r="4.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="322" cy="20" r="4.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="435" cy="24" r="5" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium pt-2 border-t border-slate-200">
              <span className="text-emerald-800 font-bold">
                ● {isAr ? 'التكرار المتباعد + الممارسة المقصودة (+88% رسوخ بعد 120 يوماً)' : 'Spaced Micro-Drills + Deliberate Practice (88%+ Day 120)'}
              </span>
              <span className="text-rose-700 font-bold">
                -- {isAr ? 'محاضرة مرة واحدة (نسيان 80% خلال 30 يوماً)' : 'Passive Seminar (~80% lost by Day 30)'}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {isAr
              ? 'اضغط على كل محطة زمنية على اليسار لتثبيت روتين المراجعة المتباعدة على مدار 60 يوماً وتحويل المهارات إلى هوية تلقائية.'
              : 'Track your spaced reinforcement checkpoints on the right to push every framework past the 30-day decay trap into permanent muscle memory.'}
          </p>
        </div>

        {/* Spaced Repetition Checkpoints */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-900">
              {isAr ? 'جدول التكرار المتباعد المعتمد (Day 1 → Day 60)' : 'Spaced Reinforcement Cadence (Day 1 → Day 60)'}
            </h3>
            <span className="text-xs font-mono font-bold text-blue-700 tabular-nums">
              {completedDays.length} / {spacedIntervals.length} {isAr ? 'مكتمل' : 'Done'}
            </span>
          </div>

          <div className="space-y-2.5">
            {spacedIntervals.map((item) => {
              const done = completedDays.includes(item.day);
              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => toggleSpacedDay(item.day)}
                  className={`w-full text-start p-3 rounded-xl border transition-all flex items-start gap-3 ${
                    done
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${done ? 'text-emerald-600' : 'text-slate-400'}`} />
                  <div>
                    <span className="text-xs font-black block">{isAr ? item.titleAr : item.title}</span>
                    <span className="text-xs text-slate-600 block mt-0.5">{isAr ? item.taskAr : item.task}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SECTION 3: 4 Core Training Science Pillars (70-20-10, Ebbinghaus, Ericsson, Kirkpatrick) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {eliteTrainingScience.map((pillar, pIdx) => (
          <StaggerItem key={pillar.id} index={pIdx} className="h-full">
            <TiltGlassCard
              maxTilt={3.5}
              glowColor={pIdx % 2 === 0 ? 'rgba(37, 99, 235, 0.13)' : 'rgba(16, 185, 129, 0.13)'}
              className="h-full bg-white/95 border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-mono font-bold text-blue-700">{pillar.researcher}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-emerald-700">
                  {isAr ? pillar.evidenceStatAr : pillar.evidenceStat}
                </span>
              </div>

              <h3 className="text-base font-black text-slate-900">
                {isAr ? pillar.frameworkAr : pillar.framework}
              </h3>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {isAr ? pillar.summaryAr : pillar.summary}
              </p>

              <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                {(isAr ? pillar.applicationStepsAr : pillar.applicationSteps).map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono font-bold text-amber-700">•</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </TiltGlassCard>
          </StaggerItem>
        ))}
      </div>

      {/* SECTION 4: 12-Skill Global Sales, Marketing & Training Competency Self-Audit */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-blue-700 font-bold">
              <Sliders className="w-4 h-4" />
              <span>{isAr ? 'مصفوفة الكفاءات الـ 12 · تقييم ذاتي محفوظ' : '12-COMPETENCY MASTERY MATRIX · KIRKPATRICK LEVEL 2–3'}</span>
            </div>
            <h3 className="text-lg font-black text-slate-900">
              {isAr
                ? 'بطاقة تقييم جدارتك في المبيعات والتسويق والتدريب (مقياس 1 إلى 5)'
                : 'Rate & Track Your Execution Mastery Across All 12 Revenue Skills'}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl shrink-0">
            {[
              { id: 'all', labelEn: 'All (12)', labelAr: 'الكل (12)' },
              { id: 'sales', labelEn: 'Sales (6)', labelAr: 'المبيعات (6)' },
              { id: 'marketing', labelEn: 'Marketing (4)', labelAr: 'التسويق (4)' },
              { id: 'training', labelEn: 'Training (2)', labelAr: 'التدريب (2)' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDomainFilter(tab.id as 'all' | 'sales' | 'marketing' | 'training')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  domainFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isAr ? tab.labelAr : tab.labelEn}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCompetencies.map((comp) => {
            const score = skillScores[comp.id] ?? 3;
            return (
              <div key={comp.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-blue-700">
                    {isAr ? comp.domainLabelAr : comp.domainLabel} · {comp.standardSource}
                  </span>
                  <span className="font-mono font-black text-slate-900 tabular-nums">{score} / 5</span>
                </div>

                <h4 className="text-sm font-black text-slate-900">
                  {isAr ? comp.skillNameAr : comp.skillName}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {isAr ? comp.masteryIndicatorAr : comp.masteryIndicator}
                </p>

                <div className="flex items-center gap-1.5 pt-1">
                  {[1, 2, 3, 4, 5].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => updateSkillScore(comp.id, lvl)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors tabular-nums ${
                        score === lvl
                          ? 'bg-blue-600 text-white border-blue-600'
                          : lvl <= score
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Mastery Callout */}
        <div className="bg-gradient-to-r from-blue-50 via-emerald-50 to-amber-50 border border-blue-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-900">
            <Award className="w-5 h-5 text-amber-600 shrink-0" />
            <span>
              {isAr
                ? 'نسبة الجاهزية الكلية الموحدة للمبيعات والتسويق والتدريب:'
                : 'Overall Unified Sovereign Closer Readiness Score:'}
            </span>
          </div>
          <div className="flex items-center gap-3 tabular-nums">
            <Layers className="w-4 h-4 text-emerald-600" />
            <span className="text-xl font-black font-mono text-emerald-700">
              <AnimatedCounter value={computeDomainPct()} suffix="%" />
            </span>
          </div>
        </div>
      </div>

      <LessonMentalDrillStudio unitKey="view-training-lab" lang={lang} />
    </div>
  );
};
