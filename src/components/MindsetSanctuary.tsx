import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import {
  sovereignIdentityTenets,
  preMeetingRituals,
  cognitiveColorScience
} from '../data/mindsetData';
import { TiltGlassCard, WordReveal, StaggerItem } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  BrainCircuit,
  ShieldCheck,
  Sparkles,
  Heart,
  Clock,
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Flame,
  Award,
  Crown
} from 'lucide-react';

interface MindsetSanctuaryProps {
  lang: Language;
}

export const MindsetSanctuary: React.FC<MindsetSanctuaryProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [breathTick, setBreathTick] = useState(0);

  const currentStep = preMeetingRituals[activeStepIndex];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timerSeconds]);

  useEffect(() => {
    const breathInterval = setInterval(() => {
      setBreathTick((prev) => (prev + 1) % 14);
    }, 1000);
    return () => clearInterval(breathInterval);
  }, []);

  const breathPhase: 'inhale' | 'hold' | 'exhale' =
    breathTick < 4 ? 'inhale' : breathTick < 8 ? 'hold' : 'exhale';

  const phaseProgress =
    breathPhase === 'inhale'
      ? (breathTick + 1) / 4
      : breathPhase === 'hold'
      ? (breathTick - 4 + 1) / 4
      : (breathTick - 8 + 1) / 6;

  const ringRadius = 64;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - phaseProgress);

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(60);
  };

  return (
    <div className="space-y-8">
      {/* Sovereign Crown Banner */}
      <TiltGlassCard
        maxTilt={2}
        glowColor="rgba(245, 158, 11, 0.16)"
        className="bg-gradient-to-br from-amber-50/90 via-white/95 to-emerald-50/85 border border-amber-200 rounded-2xl p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-800">
              <Crown className="w-4 h-4 text-amber-600" />
              <span>{isAr ? 'مرسوم الهوية السيادية · بفضل الله وتوفيقه' : 'THE SOVEREIGN IDENTITY COVENANT · BY GOD’S GRACE'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              <WordReveal
                text={
                  isAr
                    ? 'أنت تدخل كقائد سيادي وطبيب استشاري، لا كباحث عن صدقة'
                    : 'You Enter as a Sovereign Specialist, Not a Supplicant'
                }
              />
            </h2>
            <div className="text-xs sm:text-sm text-slate-800 leading-relaxed max-w-3xl bg-white/95 p-4 rounded-xl border border-amber-200 font-medium shadow-xs">
              {isAr ? sovereignIdentityTenets.royalCoreAr : sovereignIdentityTenets.royalCoreEn}
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 via-emerald-500 to-amber-500 p-0.5 shadow-sm shrink-0 hidden md:flex items-center justify-center"
          >
            <div className="w-full h-full bg-white rounded-[14px] flex flex-col items-center justify-center text-center p-2">
              <ShieldCheck className="w-7 h-7 text-emerald-600 mb-1" />
              <span className="text-[10px] font-mono font-black text-slate-800 uppercase">
                {isAr ? 'عزة ويقين' : 'Certainty'}
              </span>
            </div>
          </motion.div>
        </div>
      </TiltGlassCard>

      {/* The Doctor Frame Callout */}
      <TiltGlassCard
        maxTilt={1.5}
        glowColor="rgba(16, 185, 129, 0.14)"
        className="bg-white/95 border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3"
      >
        <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
          <Award className="w-4 h-4 text-emerald-600" />
          <span>{isAr ? 'عقيدة الطبيب الجراح في كل انترفيو ومفاوضة (The Doctor Frame):' : 'The Specialist Surgeon Axiom:'}</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed italic bg-emerald-50/75 p-4 rounded-xl border border-emerald-200">
          "{isAr ? sovereignIdentityTenets.doctorMindsetAr : sovereignIdentityTenets.doctorMindsetEn}"
        </p>
      </TiltGlassCard>

      {/* 5-Minute Pre-Flight Conditioning Chamber */}
      <div className="bg-white/95 backdrop-blur-md border border-blue-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-700 mb-1">
              <BrainCircuit className="w-4 h-4 text-blue-600" />
              <span>{isAr ? 'غرفة الشحن الذهني للـ 5 دقائق قبل الانترفيو' : '5-MINUTE PRE-FLIGHT MENTAL CONDITIONING CHAMBER'}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900">
              {isAr ? 'بروتوكول تهيئة الأعصاب ونقل طاقة اليقين المطلق' : 'Nervous System Calibration & State Management Protocol'}
            </h3>
          </div>

          <div className="flex items-center gap-3 bg-sky-50 border border-sky-200 px-4 py-2 rounded-xl">
            <Clock className="w-4 h-4 text-blue-600" />
            <span className="font-mono text-base font-black text-slate-900 tabular-nums">
              {Math.floor(timerSeconds / 60)}:{timerSeconds % 60 < 10 ? '0' : ''}
              {timerSeconds % 60}
            </span>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="p-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 transition-all cursor-pointer"
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={resetTimer}
              className="p-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>

        {/* 5-Step Tabs */}
        <div className="grid grid-cols-5 gap-2 mb-6">
          {preMeetingRituals.map((ritual, idx) => {
            const isActive = idx === activeStepIndex;
            const isCompleted = idx < activeStepIndex;
            return (
              <motion.button
                key={ritual.id}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setActiveStepIndex(idx);
                  resetTimer();
                }}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-br from-blue-600 to-sky-600 border-blue-600 text-white shadow-sm'
                    : isCompleted
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span className="text-[10px] font-mono block font-bold">{ritual.duration}</span>
                <span className="text-[11px] font-bold line-clamp-1 mt-0.5">
                  {isAr ? ritual.titleAr : ritual.title}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <span className="text-xs font-mono text-emerald-700 font-bold uppercase">
                    {currentStep.duration} · {isAr ? currentStep.titleAr : currentStep.title}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700">
                    {isAr ? currentStep.objectiveAr : currentStep.objective}
                  </p>
                </div>

                <div className="bg-amber-50/75 p-4 rounded-xl border border-amber-200 space-y-1.5">
                  <span className="text-[10px] font-mono text-amber-800 uppercase font-bold flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-600" />
                    {isAr ? 'التمرين الجسدي والتنفسي المطلوب الآن:' : 'Somatic & Nervous System Drill:'}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {isAr ? currentStep.somaticExerciseAr : currentStep.somaticExercise}
                  </p>
                </div>

                <div className="bg-emerald-50/90 p-4 rounded-xl border border-emerald-200 space-y-1.5">
                  <span className="text-[10px] font-mono text-emerald-800 uppercase font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    {isAr ? 'الترسيخ الباطني (كرره في سرك بيقين):' : 'Subconscious Identity Affirmation:'}
                  </span>
                  <p className="text-xs sm:text-sm text-emerald-950 font-semibold italic leading-relaxed">
                    "{isAr ? currentStep.internalAffirmationAr : currentStep.internalAffirmation}"
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-5">
              <button
                disabled={activeStepIndex === 0}
                onClick={() => {
                  setActiveStepIndex((prev) => Math.max(0, prev - 1));
                  resetTimer();
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                <span>{isAr ? 'الدقيقة السابقة' : 'Previous Minute'}</span>
              </button>

              <motion.button
                whileTap={{ scale: 0.96 }}
                disabled={activeStepIndex === preMeetingRituals.length - 1}
                onClick={() => {
                  setActiveStepIndex((prev) => Math.min(preMeetingRituals.length - 1, prev + 1));
                  resetTimer();
                }}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <span>{isAr ? 'الدقيقة التالية' : 'Next Minute'}</span>
                <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </motion.button>
            </div>
          </div>

          {/* Upgraded Vagus Nerve Breath Pacer with SVG Progress Ring */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-sky-50/90 to-emerald-50/50 rounded-2xl border border-sky-200 text-center">
            <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-widest mb-4">
              {isAr ? 'عداد التنفس البطني المنظم' : 'VAGUS NERVE BREATH PACER'}
            </span>

            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 144 144">
                <circle
                  cx="72"
                  cy="72"
                  r={ringRadius}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="6"
                />
                <circle
                  cx="72"
                  cy="72"
                  r={ringRadius}
                  fill="none"
                  stroke={
                    breathPhase === 'inhale'
                      ? '#10b981'
                      : breathPhase === 'hold'
                      ? '#f59e0b'
                      : '#2563eb'
                  }
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-700 ease-out"
                />
              </svg>

              <motion.div
                animate={{
                  scale: breathPhase === 'inhale' ? 1.08 : breathPhase === 'hold' ? 1.02 : 0.84
                }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className={`w-28 h-28 rounded-full flex flex-col items-center justify-center border shadow-xs ${
                  breathPhase === 'inhale'
                    ? 'bg-emerald-100/80 border-emerald-400'
                    : breathPhase === 'hold'
                    ? 'bg-amber-100/80 border-amber-400'
                    : 'bg-sky-100/80 border-blue-400'
                }`}
              >
                <Heart
                  className={`w-5 h-5 mb-1 transition-colors ${
                    breathPhase === 'inhale'
                      ? 'text-emerald-600'
                      : breathPhase === 'hold'
                      ? 'text-amber-600'
                      : 'text-blue-600'
                  }`}
                />
                <span className="text-xs font-mono font-black uppercase tracking-wider text-slate-900">
                  {breathPhase === 'inhale'
                    ? isAr
                      ? 'شهيق عميق'
                      : 'Inhale'
                    : breathPhase === 'hold'
                    ? isAr
                      ? 'احبس النفس'
                      : 'Hold'
                    : isAr
                    ? 'زفير بطيء'
                    : 'Exhale'}
                </span>
                <span className="text-[10px] text-slate-600 font-mono mt-0.5 tabular-nums">
                  {breathPhase === 'inhale' ? '4 sec' : breathPhase === 'hold' ? '4 sec' : '6 sec'}
                </span>
              </motion.div>
            </div>

            <p className="text-[11px] text-slate-600 mt-4 leading-tight">
              {isAr
                ? 'تنفس من الحجاب الحاجز يفرغ التوتر العصبي ويمنحك صوتاً رناناً وهادئاً'
                : 'Diaphragmatic pacing lowers resting heart rate and grounds vocal pitch.'}
            </p>
          </div>
        </div>
      </div>

      {/* Bright Cognitive Color Science Section with Tactile 3D Tilt Cards */}
      <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-600" />
          <h3 className="text-base font-black text-slate-900">
            {isAr ? cognitiveColorScience.themeNameAr : cognitiveColorScience.themeName}
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-600">
          {isAr
            ? 'تم تصميم كل لون مشرق وتباين في هذا التطبيق بناءً على أبحاث علم الأعصاب البصري لتحفيز اليقظة الذهنية وتثبيت المعلومة في الذاكرة طويلة المدى للتحول إلى جزء أصيل من هويتك.'
            : 'Every bright color frequency in this platform was engineered to sustain alert focus, elevate mood, and lock high-stakes knowledge into long-term identity.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {cognitiveColorScience.colors.map((c, i) => (
            <StaggerItem key={i} index={i} className="h-full">
              <TiltGlassCard
                maxTilt={5}
                glowColor={`${c.hex}26`}
                className="h-full bg-slate-50/90 p-4 rounded-xl border border-slate-200 space-y-2 shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-4 h-4 rounded-full border border-slate-300 shrink-0 shadow-xs"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className="text-xs font-bold text-slate-900 font-mono">{isAr ? c.nameAr : c.name}</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">{c.science}</p>
              </TiltGlassCard>
            </StaggerItem>
          ))}
        </div>
      </div>

      <LessonMentalDrillStudio unitKey="view-mindset" lang={lang} />
    </div>
  );
};
