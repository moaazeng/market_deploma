import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Crown,
  Megaphone,
  Mic,
  Printer,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { Language } from '../types';
import { MasteryProgressState } from '../hooks/useMasteryProgress';
import { BRAND_CORE } from '../data/brandIdentityData';
import { BrandCrestLogo } from './BrandCrestLogo';
import {
  AMATEUR_VS_SOVEREIGN_MATRIX,
  DIPLOMA_PILLARS,
  DiplomaPillar,
  MASTER_EQUATIONS,
  STUDY_PLAN_14_DAYS,
  STUDY_PLAN_7_DAYS,
} from '../data/masterOverviewData';

const STUDY_PLAN_STORAGE_KEY = 'sc_master_study_plan_v1';

interface SavedStudyPlanState {
  mode: 7 | 14;
  completed7: number[];
  completed14: number[];
}

interface MasterOverviewViewProps {
  lang: Language;
  onNavigate: (tabId: string) => void;
  onAwardPoints: (
    delta: number,
    actionKey: string,
    reasonEn: string,
    reasonAr: string,
    silent?: boolean
  ) => void;
  onOpenAiCoach: () => void;
  onOpenDiploma: () => void;
  onOpenVault: () => void;
  onPrint: () => void;
  progress: MasteryProgressState;
}

const DEFAULT_SAVED_STATE: SavedStudyPlanState = {
  mode: 7,
  completed7: [],
  completed14: [],
};

function loadSavedStudyPlan(): SavedStudyPlanState {
  try {
    const raw = window.localStorage.getItem(STUDY_PLAN_STORAGE_KEY);
    if (!raw) return DEFAULT_SAVED_STATE;
    const parsed = JSON.parse(raw) as Partial<SavedStudyPlanState>;
    return {
      mode: parsed.mode === 14 ? 14 : 7,
      completed7: Array.isArray(parsed.completed7)
        ? parsed.completed7.filter((n): n is number => typeof n === 'number')
        : [],
      completed14: Array.isArray(parsed.completed14)
        ? parsed.completed14.filter((n): n is number => typeof n === 'number')
        : [],
    };
  } catch {
    return DEFAULT_SAVED_STATE;
  }
}

const PILLAR_ICONS: Record<DiplomaPillar['iconKey'], React.ComponentType<{ className?: string }>> = {
  compass: Compass,
  crown: Crown,
  megaphone: Megaphone,
  mic: Mic,
  trophy: Trophy,
};

export const MasterOverviewView: React.FC<MasterOverviewViewProps> = ({
  lang,
  onNavigate,
  onAwardPoints,
  onOpenAiCoach,
  onOpenDiploma,
  onOpenVault,
  onPrint,
  progress,
}) => {
  const isAr = lang === 'ar';
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const [selectedPillarId, setSelectedPillarId] = useState<string>(DIPLOMA_PILLARS[0].id);
  const [studyState, setStudyState] = useState<SavedStudyPlanState>(loadSavedStudyPlan);

  useEffect(() => {
    try {
      window.localStorage.setItem(STUDY_PLAN_STORAGE_KEY, JSON.stringify(studyState));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [studyState]);

  const activePillar = useMemo(
    () => DIPLOMA_PILLARS.find((p) => p.id === selectedPillarId) || DIPLOMA_PILLARS[0],
    [selectedPillarId]
  );

  const activePlan = studyState.mode === 7 ? STUDY_PLAN_7_DAYS : STUDY_PLAN_14_DAYS;
  const completedDays = studyState.mode === 7 ? studyState.completed7 : studyState.completed14;
  const completedSet = useMemo(() => new Set(completedDays), [completedDays]);
  const completionPct = Math.round((completedDays.length / activePlan.length) * 100);

  const totalModulesCount = useMemo(
    () => DIPLOMA_PILLARS.reduce((sum, p) => sum + p.modules.length, 0),
    []
  );

  const toggleDayComplete = (dayNum: number) => {
    const key = studyState.mode === 7 ? 'completed7' : 'completed14';
    const exists = studyState[key].includes(dayNum);
    const updated = exists
      ? studyState[key].filter((d) => d !== dayNum)
      : [...studyState[key], dayNum].sort((a, b) => a - b);

    setStudyState((prev) => ({ ...prev, [key]: updated }));

    if (!exists) {
      onAwardPoints(
        20,
        `master-plan-${studyState.mode}d-day-${dayNum}`,
        `Completed Day ${dayNum} (${studyState.mode}-Day Plan)`,
        `إنجاز اليوم ${dayNum} (خطة ${studyState.mode} أيام)`
      );
    }
  };

  const resetActivePlan = () => {
    const key = studyState.mode === 7 ? 'completed7' : 'completed14';
    setStudyState((prev) => ({ ...prev, [key]: [] }));
  };

  const scrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const ActivePillarIcon = PILLAR_ICONS[activePillar.iconKey];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* =================================================================
          01. ROYAL COMMAND HERO BANNER (Executive High-Contrast Anchor)
          ================================================================= */}
      <section
        aria-label={isAr ? 'الواجهة التنفيذية للدبلومة' : 'Executive Diploma Overview Hero'}
        className="relative overflow-hidden rounded-3xl border px-6 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14"
        style={{
          background:
            'linear-gradient(135deg, #0B1F33 0%, #0E2942 56%, #064E3B 100%)',
          borderColor: 'rgba(200, 155, 60, 0.42)',
          boxShadow: '0 24px 60px -24px rgba(11, 31, 51, 0.48)',
        }}
      >
        {/* Subtle Gold Architectural Hairline Grid Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, #C89B3C 22%, #F6D57A 50%, #C89B3C 78%, transparent 100%)',
          }}
        />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-5 max-w-2xl">
            <div className="flex items-center gap-3.5">
              <BrandCrestLogo variant="emblem" surface="gold-foil" size={50} lang={lang} />
              <div className="text-xs font-bold tracking-wide text-[#F6D57A]">
                <span>{isAr ? BRAND_CORE.instituteAr : BRAND_CORE.instituteEn}</span>
              </div>
            </div>

            <h1
              className="text-2xl sm:text-4xl lg:text-[2.65rem] font-black leading-[1.2] tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              {isAr
                ? 'الدبلومة الكاملة في خارطة بصرية واحدة: من أول إعلان حتى إغلاق الصفقة.'
                : 'The Entire Diploma in One Visual Blueprint: From First Ad to Final Close.'}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-slate-200/95 max-w-xl">
              {isAr
                ? 'بدلاً من التشتت داخل التفاصيل الضخمة، ابدأ من هنا بالزبدة التنفيذية: 4 معادلات حاكمة، خريطة ذهنية تفاعلية، وخطة مذاكرة لـ 7 أو 14 يوماً. متى أردت التعمق، افتح أي قسم بنقرة واحدة.'
                : 'Skip the overwhelm and master the core playbook in minutes: 4 governing equations, an interactive visual mind map, and a guided 7- or 14-day plan—with one-tap deep dives into every module.'}
            </p>

            {/* Unboxed Metadata Metrics Line (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-bold text-[#F6D57A] tabular-nums">
              <span>{isAr ? '5 ركائز كبرى' : '5 Core Pillars'}</span>
              <span aria-hidden="true" className="text-amber-300/45">·</span>
              <span>{isAr ? `${totalModulesCount} قسماً تخصصياً` : `${totalModulesCount} Deep Modules`}</span>
              <span aria-hidden="true" className="text-amber-300/45">·</span>
              <span>{isAr ? '40 كتاباً إعلانياً' : '40 Ad Books'}</span>
              <span aria-hidden="true" className="text-amber-300/45">·</span>
              <span>{isAr ? 'خطة 7 أو 14 يوماً' : '7 or 14-Day Track'}</span>
            </div>

            {/* Clear Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('master-study-plan')}
                className="px-6 py-3 rounded-xl font-black text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #F6D57A 0%, #C89B3C 100%)',
                  color: '#0B1F33',
                }}
              >
                <span>{isAr ? 'ابدأ خطة المذاكرة الآن' : 'Start Guided Study Plan'}</span>
                <DirArrow className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('master-mind-map')}
                className="px-5 py-3 rounded-xl font-bold text-sm text-white border transition-colors hover:bg-white/10 cursor-pointer flex items-center gap-2"
                style={{ borderColor: 'rgba(246, 213, 122, 0.45)' }}
              >
                <Compass className="w-4 h-4 text-[#F6D57A]" />
                <span>{isAr ? 'استكشف الخريطة الذهنية' : 'Explore Mind Map'}</span>
              </button>
            </div>
          </div>

          {/* Right/End Compact Personal Dashboard Snapshot */}
          <div
            className="w-full lg:w-72 shrink-0 rounded-2xl border p-5 sm:p-6 space-y-5"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              borderColor: 'rgba(246, 213, 122, 0.28)',
            }}
          >
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#F6D57A]">
                {isAr ? 'تقدمك الشخصي اليوم' : 'Your Progress Snapshot'}
              </p>
              <p className="text-3xl font-black text-white tabular-nums">
                {completionPct}%
              </p>
              <p className="text-xs text-slate-300 tabular-nums">
                {isAr
                  ? `${completedDays.length} من ${activePlan.length} أيام مكتملة (مسار ${studyState.mode} أيام)`
                  : `${completedDays.length} of ${activePlan.length} days complete (${studyState.mode}-day track)`}
              </p>
            </div>

            <div className="h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${completionPct}%`,
                  background: 'linear-gradient(90deg, #10B981 0%, #F6D57A 100%)',
                }}
              />
            </div>

            <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs font-bold text-slate-200 tabular-nums">
              <span>{isAr ? 'رصيد الخبرة' : 'Mastery XP'}</span>
              <span className="text-[#F6D57A]">{progress.points} XP</span>
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-200 tabular-nums">
              <span>{isAr ? 'سلسلة الالتزام' : 'Study Streak'}</span>
              <span className="text-emerald-300">
                {progress.streak} {isAr ? 'يوم' : 'days'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          02. THE 4 MASTER EQUATIONS INFOGRAPHIC
          ================================================================= */}
      <section aria-label={isAr ? 'المعادلات الذهبية الأربع' : 'The Four Master Equations'} className="space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-extrabold tracking-wide" style={{ color: 'var(--sc-accent)' }}>
            {isAr ? '01. القوانين الحاكمة للدبلومة' : '01. The Governing Laws'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: 'var(--sc-ink)' }}>
            {isAr ? 'المعادلات الأربع التي تختصر 80% من النتائج' : 'Four Equations That Drive 80% of Results'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MASTER_EQUATIONS.map((eq) => {
            const accentColor =
              eq.accentTone === 'gold'
                ? '#B45309'
                : eq.accentTone === 'navy'
                ? '#0B1F33'
                : eq.accentTone === 'amber'
                ? '#9A3412'
                : '#047857';
            const formulaBg =
              eq.accentTone === 'gold'
                ? '#FEF9E7'
                : eq.accentTone === 'navy'
                ? '#EEF2F6'
                : eq.accentTone === 'amber'
                ? '#FFF7ED'
                : '#ECFDF5';

            return (
              <article
                key={eq.id}
                className="rounded-2xl border p-6 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--sc-surface)',
                  borderColor: 'var(--sc-border)',
                  boxShadow: 'var(--sc-card-shadow)',
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs font-bold tabular-nums">
                    <span style={{ color: accentColor }}>{eq.index}</span>
                    <span style={{ color: 'var(--sc-ink-muted)' }}>
                      {isAr ? eq.sourceAr : eq.sourceEn}
                    </span>
                  </div>

                  <h3 className="text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? eq.titleAr : eq.titleEn}
                  </h3>

                  <div
                    className="rounded-xl px-4 py-3.5 text-sm sm:text-[15px] font-extrabold leading-relaxed text-center"
                    style={{
                      backgroundColor: formulaBg,
                      color: '#0B1F33',
                    }}
                  >
                    {isAr ? eq.formulaAr : eq.formulaEn}
                  </div>

                  <p className="text-sm leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                    {isAr ? eq.essenceAr : eq.essenceEn}
                  </p>
                </div>

                <div className="pt-2 border-t flex justify-end" style={{ borderColor: 'var(--sc-border)' }}>
                  <button
                    type="button"
                    onClick={() => onNavigate(eq.targetModuleId)}
                    className="text-xs font-black flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-80"
                    style={{ color: accentColor }}
                  >
                    <span>{isAr ? 'تعمّق في المعادلة' : 'Deep-dive into this law'}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          03. INTERACTIVE VISUAL MIND MAP (Desktop SVG Hub + Mobile Flow)
          ================================================================= */}
      <section
        id="master-mind-map"
        aria-label={isAr ? 'الخريطة الذهنية التفاعلية للدبلومة' : 'Interactive Diploma Mind Map'}
        className="scroll-mt-24 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-xs font-extrabold tracking-wide" style={{ color: 'var(--sc-accent)' }}>
              {isAr ? '02. الخريطة الذهنية التفاعلية' : '02. Interactive Visual Mind Map'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: 'var(--sc-ink)' }}>
              {isAr ? 'محرك النجاح الشامل: 5 ركائز مترابطة' : 'The Complete Engine: 5 Connected Pillars'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--sc-ink-muted)' }}>
            {isAr
              ? 'اضغط على أي ركيزة لعرض خلاصة أقسامها والانتقال الفوري.'
              : 'Select any pillar to inspect its modules and jump right in.'}
          </p>
        </div>

        {/* Desktop SVG Hub-and-Spoke Visual Mind Map */}
        <div
          className="hidden lg:block rounded-3xl border p-6"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-border)',
            boxShadow: 'var(--sc-card-shadow)',
          }}
        >
          <svg
            viewBox="0 0 960 490"
            className="w-full h-auto select-none"
            role="img"
            aria-label={isAr ? 'خريطة ذهنية تربط ركائز الدبلومة الخمس' : 'Mind map connecting the five diploma pillars'}
          >
            {/* Subtle Royal Orbit Guide Rings */}
            <circle cx="480" cy="235" r="145" fill="none" stroke="#DFD5BE" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="480" cy="235" r="215" fill="none" stroke="#DFD5BE" strokeWidth="1" opacity="0.55" />

            {/* Curved Connecting Spokes */}
            {DIPLOMA_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activePillar.id;
              const midX = (480 + pillar.nodeX) / 2;
              const midY = (235 + pillar.nodeY) / 2 - (pillar.nodeY < 235 ? 18 : -12);
              const d =
                pillar.id === 'mastery'
                  ? `M 480 235 L ${pillar.nodeX} ${pillar.nodeY}`
                  : `M 480 235 Q ${midX} ${midY} ${pillar.nodeX} ${pillar.nodeY}`;
              return (
                <path
                  key={`spoke-${pillar.id}`}
                  d={d}
                  fill="none"
                  stroke={isSelected ? pillar.accentHex : '#CBD5E1'}
                  strokeWidth={isSelected ? 3.5 : 2}
                  strokeLinecap="round"
                  className="transition-all duration-200"
                />
              );
            })}

            {/* Center Sovereign Hub */}
            <g>
              <circle cx="480" cy="235" r="76" fill="#0B1F33" stroke="#C89B3C" strokeWidth="3.5" />
              <circle cx="480" cy="235" r="65" fill="none" stroke="#F6D57A" strokeWidth="1" opacity="0.45" />
              <text
                x="480"
                y="224"
                textAnchor="middle"
                fill="#F6D57A"
                fontSize="16"
                fontWeight="800"
              >
                {isAr ? BRAND_CORE.brandAr : 'ApexCloser™'}
              </text>
              <text
                x="480"
                y="248"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="12"
                fontWeight="600"
              >
                {isAr ? 'النظام الكامل (19 قسماً)' : 'Full OS (19 Modules)'}
              </text>
              <text
                x="480"
                y="268"
                textAnchor="middle"
                fill="#A7F3D0"
                fontSize="11"
                fontWeight="700"
              >
                {isAr ? 'عرض ← إعلان ← إغلاق' : 'Offer → Ad → Close'}
              </text>
            </g>

            {/* Clickable Pillar Nodes */}
            {DIPLOMA_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activePillar.id;
              return (
                <g
                  key={`node-${pillar.id}`}
                  transform={`translate(${pillar.nodeX}, ${pillar.nodeY})`}
                  onClick={() => setSelectedPillarId(pillar.id)}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedPillarId(pillar.id);
                    }
                  }}
                >
                  <rect
                    x="-118"
                    y="-40"
                    width="236"
                    height="80"
                    rx="18"
                    fill={isSelected ? pillar.accentHex : '#FFFFFF'}
                    stroke={isSelected ? '#C89B3C' : pillar.accentHex}
                    strokeWidth={isSelected ? 3 : 1.75}
                  />
                  <text
                    x="0"
                    y="-12"
                    textAnchor="middle"
                    fill={isSelected ? '#F6D57A' : pillar.accentHex}
                    fontSize="12"
                    fontWeight="800"
                  >
                    {isAr
                      ? `${pillar.number} · ${pillar.modules.length} أقسام`
                      : `${pillar.number} · ${pillar.modules.length} Modules`}
                  </text>
                  <text
                    x="0"
                    y="15"
                    textAnchor="middle"
                    fill={isSelected ? '#FFFFFF' : '#0B1F33'}
                    fontSize="16"
                    fontWeight="800"
                  >
                    {isAr ? pillar.shortTitleAr : pillar.shortTitleEn}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile & Tablet Clean Pillar Switcher Row */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {DIPLOMA_PILLARS.map((pillar) => {
            const selected = pillar.id === activePillar.id;
            const Icon = PILLAR_ICONS[pillar.iconKey];
            return (
              <button
                key={`mob-node-${pillar.id}`}
                type="button"
                onClick={() => setSelectedPillarId(pillar.id)}
                className="shrink-0 px-4 py-2.5 rounded-xl border text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors"
                style={{
                  backgroundColor: selected ? pillar.accentHex : 'var(--sc-surface)',
                  borderColor: selected ? '#C89B3C' : 'var(--sc-border)',
                  color: selected ? '#FFFFFF' : 'var(--sc-ink)',
                }}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {pillar.number}. {isAr ? pillar.shortTitleAr : pillar.shortTitleEn}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Pillar Deep-Dive Panel */}
        <div
          className="rounded-3xl border p-6 sm:p-8 space-y-6"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-border)',
            boxShadow: 'var(--sc-card-shadow)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b" style={{ borderColor: 'var(--sc-border)' }}>
            <div className="flex items-start gap-3.5">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-white"
                style={{ backgroundColor: activePillar.accentHex }}
              >
                <ActivePillarIcon className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold tabular-nums" style={{ color: activePillar.accentHex }}>
                  {isAr
                    ? `الركيزة ${activePillar.number} · ${activePillar.modules.length} أقسام متخصصة`
                    : `Pillar ${activePillar.number} · ${activePillar.modules.length} Specialist Modules`}
                </p>
                <h3 className="text-xl font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? activePillar.titleAr : activePillar.titleEn}
                </h3>
                <p className="text-sm" style={{ color: 'var(--sc-ink-muted)' }}>
                  {isAr ? activePillar.taglineAr : activePillar.taglineEn}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activePillar.modules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group text-start rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {isAr ? `${mod.readMinutes} د` : `${mod.readMinutes} min`}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-[15px] font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? mod.titleAr : mod.titleEn}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                    {isAr ? mod.gistAr : mod.gistEn}
                  </p>
                </div>

                <span
                  className="text-xs font-black flex items-center gap-1.5"
                  style={{ color: activePillar.accentHex }}
                >
                  <span>{isAr ? 'افتح القسم' : 'Open module'}</span>
                  <DirArrow className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          04. GUIDED STUDY PLAN (7-DAY SPRINT / 14-DAY DEEP MASTERY)
          ================================================================= */}
      <section
        id="master-study-plan"
        aria-label={isAr ? 'خطة المذاكرة الموجهة' : 'Guided Study Plan'}
        className="scroll-mt-24 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-extrabold tracking-wide" style={{ color: 'var(--sc-accent)' }}>
              {isAr ? '03. خطة المذاكرة الموجهة' : '03. Guided Study Roadmap'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: 'var(--sc-ink)' }}>
              {isAr ? 'اختم الدبلومة بدون تشتت في 7 أو 14 يوماً' : 'Master the Diploma in 7 or 14 Focused Days'}
            </h2>
          </div>

          {/* Interactive Track Switcher (7 Days vs 14 Days) */}
          <div
            className="inline-flex items-center p-1 rounded-xl border self-start md:self-auto"
            style={{
              backgroundColor: 'var(--sc-surface-muted)',
              borderColor: 'var(--sc-border)',
            }}
          >
            {([7, 14] as const).map((days) => {
              const active = studyState.mode === days;
              return (
                <button
                  key={days}
                  type="button"
                  onClick={() => setStudyState((prev) => ({ ...prev, mode: days }))}
                  className="px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer transition-colors whitespace-nowrap"
                  style={{
                    backgroundColor: active ? 'var(--sc-accent)' : 'transparent',
                    color: active ? '#FFFFFF' : 'var(--sc-ink)',
                  }}
                >
                  {isAr
                    ? days === 7
                      ? 'مسار 7 أيام (مكثف)'
                      : 'مسار 14 يوماً (عميق)'
                    : days === 7
                    ? '7-Day Sprint'
                    : '14-Day Deep Track'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Progress Strip */}
        <div
          className="rounded-2xl border p-5 sm:p-6 space-y-3"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-border)',
            boxShadow: 'var(--sc-card-shadow)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm font-black tabular-nums" style={{ color: 'var(--sc-ink)' }}>
              <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--sc-accent)' }} />
              <span>
                {isAr
                  ? `إنجاز مسار ${studyState.mode} أيام: ${completedDays.length} / ${activePlan.length} (${completionPct}%)`
                  : `${studyState.mode}-Day Track Progress: ${completedDays.length} / ${activePlan.length} (${completionPct}%)`}
              </span>
            </div>
            {completedDays.length > 0 && (
              <button
                type="button"
                onClick={resetActivePlan}
                className="text-xs font-bold flex items-center gap-1 cursor-pointer hover:underline"
                style={{ color: 'var(--sc-ink-muted)' }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'إعادة ضبط المسار' : 'Reset track'}</span>
              </button>
            )}
          </div>

          <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--sc-surface-muted)' }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${completionPct}%`,
                background: 'linear-gradient(90deg, #047857 0%, #C89B3C 100%)',
              }}
            />
          </div>
        </div>

        {/* Day Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activePlan.map((item) => {
            const done = completedSet.has(item.day);
            return (
              <article
                key={`${studyState.mode}-${item.day}`}
                className="rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
                style={{
                  backgroundColor: done ? 'var(--sc-accent-soft)' : 'var(--sc-surface)',
                  borderColor: done ? 'var(--sc-accent)' : 'var(--sc-border)',
                  boxShadow: done ? 'none' : 'var(--sc-card-shadow)',
                }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="text-xs font-black tabular-nums"
                      style={{ color: 'var(--sc-accent)' }}
                    >
                      {isAr
                        ? `اليوم ${item.day} · ${item.minutes} دقيقة`
                        : `Day ${item.day} · ${item.minutes} min`}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleDayComplete(item.day)}
                      className="px-3 py-1.5 rounded-lg border text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: done ? 'var(--sc-accent)' : 'var(--sc-surface-muted)',
                        borderColor: done ? 'var(--sc-accent)' : 'var(--sc-border)',
                        color: done ? '#FFFFFF' : 'var(--sc-ink)',
                      }}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{done ? (isAr ? 'مكتمل' : 'Done') : isAr ? 'علّم كمكتمل' : 'Mark done'}</span>
                    </button>
                  </div>

                  <h3 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>

                  <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--sc-ink-body)' }}>
                    {isAr ? item.goalAr : item.goalEn}
                  </p>

                  <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-muted)' }}>
                    {isAr ? item.essenceAr : item.essenceEn}
                  </p>

                  <div
                    className="rounded-xl px-3.5 py-2.5 text-xs leading-relaxed"
                    style={{
                      backgroundColor: done ? '#FFFFFF' : 'var(--sc-surface-muted)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    <span className="font-black" style={{ color: 'var(--sc-accent-2)' }}>
                      {isAr ? 'تطبيق اليوم: ' : 'Today’s Action: '}
                    </span>
                    <span>{isAr ? item.actionAr : item.actionEn}</span>
                  </div>
                </div>

                <div className="pt-2 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--sc-border)' }}>
                  <span className="text-xs font-bold truncate" style={{ color: 'var(--sc-ink-muted)' }}>
                    {isAr ? item.moduleLabelAr : item.moduleLabelEn}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.moduleId)}
                    className="px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer shrink-0 hover:opacity-95"
                    style={{ backgroundColor: 'var(--sc-cta-bg)', color: 'var(--sc-cta-ink)' }}
                  >
                    <span>{isAr ? 'افتح قسم اليوم' : 'Open today’s module'}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          05. AMATEUR VS. SOVEREIGN CHEAT-SHEET MATRIX
          ================================================================= */}
      <section aria-label={isAr ? 'مصفوفة الهواة مقابل المحترفين' : 'Amateur vs. Sovereign Matrix'} className="space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-extrabold tracking-wide" style={{ color: 'var(--sc-accent)' }}>
            {isAr ? '04. ورقة الغش السريعة' : '04. Executive Cheat-Sheet'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: 'var(--sc-ink)' }}>
            {isAr ? 'من الفوضى إلى الإتقان: 6 قرارات فاصلة' : 'Amateur vs. Sovereign: 6 Defining Shifts'}
          </h2>
        </div>

        <div
          className="rounded-3xl border overflow-hidden"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-border)',
            boxShadow: 'var(--sc-card-shadow)',
          }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse min-w-[640px]">
              <thead>
                <tr
                  className="text-xs font-black"
                  style={{
                    backgroundColor: '#0B1F33',
                    color: '#FFFFFF',
                  }}
                >
                  <th className="py-3.5 px-5 text-start w-1/5">
                    {isAr ? 'الموقف الميداني' : 'Situation'}
                  </th>
                  <th className="py-3.5 px-5 text-start w-[32%] text-rose-200">
                    {isAr ? 'خطأ الهاوي' : 'Amateur Move'}
                  </th>
                  <th className="py-3.5 px-5 text-start w-[34%] text-[#F6D57A]">
                    {isAr ? 'حركة المحترف السيادي' : 'Sovereign Move'}
                  </th>
                  <th className="py-3.5 px-5 text-end w-[14%]">
                    {isAr ? 'المرجع' : 'Deep Dive'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {AMATEUR_VS_SOVEREIGN_MATRIX.map((row, idx) => (
                  <tr
                    key={row.id}
                    className="border-t text-xs sm:text-sm align-top"
                    style={{
                      borderColor: 'var(--sc-border)',
                      backgroundColor: idx % 2 === 1 ? 'var(--sc-surface-muted)' : 'transparent',
                    }}
                  >
                    <td className="py-4 px-5 font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? row.topicAr : row.topicEn}
                    </td>
                    <td className="py-4 px-5 leading-relaxed" style={{ color: 'var(--sc-ink-muted)' }}>
                      {isAr ? row.amateurAr : row.amateurEn}
                    </td>
                    <td className="py-4 px-5 font-bold leading-relaxed" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? row.sovereignAr : row.sovereignEn}
                    </td>
                    <td className="py-4 px-5 text-end">
                      <button
                        type="button"
                        onClick={() => onNavigate(row.targetModuleId)}
                        className="text-xs font-black inline-flex items-center gap-1 cursor-pointer hover:underline whitespace-nowrap"
                        style={{ color: 'var(--sc-accent)' }}
                      >
                        <span>{isAr ? 'تعمّق' : 'Open'}</span>
                        <DirArrow className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =================================================================
          06. COMPLETE 5-PILLAR / 19-MODULE QUICK-JUMP DIRECTORY
          ================================================================= */}
      <section aria-label={isAr ? 'الفهرس السريع لجميع الأقسام الـ 19' : 'Complete 19-Module Directory'} className="space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-extrabold tracking-wide" style={{ color: 'var(--sc-accent)' }}>
            {isAr ? '05. خريطة التعمق الكاملة' : '05. Full Curriculum Index'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: 'var(--sc-ink)' }}>
            {isAr
              ? `كل أقسام الدبلومة الـ ${totalModulesCount} في نظرة واحدة`
              : `All ${totalModulesCount} Diploma Modules at a Glance`}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {DIPLOMA_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconKey];
            return (
              <div
                key={`dir-${pillar.id}`}
                className="rounded-2xl border p-5 sm:p-6 flex flex-col gap-4"
                style={{
                  backgroundColor: 'var(--sc-surface)',
                  borderColor: 'var(--sc-border)',
                  boxShadow: 'var(--sc-card-shadow)',
                }}
              >
                <div className="flex items-center gap-3 pb-3 border-b" style={{ borderColor: 'var(--sc-border)' }}>
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: pillar.accentHex }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tabular-nums" style={{ color: pillar.accentHex }}>
                      {pillar.number} · {isAr ? `${pillar.modules.length} أقسام` : `${pillar.modules.length} modules`}
                    </p>
                    <h3 className="text-sm font-black truncate" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? pillar.shortTitleAr : pillar.shortTitleEn}
                    </h3>
                  </div>
                </div>

                <div className="divide-y divide-[var(--sc-border)]">
                  {pillar.modules.map((mod) => (
                    <button
                      key={`dir-item-${mod.id}`}
                      type="button"
                      onClick={() => onNavigate(mod.id)}
                      className="w-full py-2.5 flex items-center justify-between gap-2 text-start group cursor-pointer"
                      style={{ borderColor: 'var(--sc-border)' }}
                    >
                      <div className="min-w-0">
                        <p
                          className="text-xs sm:text-[13px] font-extrabold truncate group-hover:underline"
                          style={{ color: 'var(--sc-ink)' }}
                        >
                          {isAr ? mod.titleAr : mod.titleEn}
                        </p>
                        <p className="text-[11px] truncate" style={{ color: 'var(--sc-ink-muted)' }}>
                          {isAr ? mod.gistAr : mod.gistEn}
                        </p>
                      </div>
                      <DirArrow
                        className="w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity"
                        style={{ color: pillar.accentHex }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          07. EXECUTIVE ACTION FOOTER
          ================================================================= */}
      <section
        aria-label={isAr ? 'أدوات الإنجاز والاعتماد' : 'Executive Certification & Tools'}
        className="rounded-3xl border p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        style={{
          background: 'linear-gradient(135deg, #0B1F33 0%, #0E2A44 100%)',
          borderColor: 'rgba(200, 155, 60, 0.35)',
        }}
      >
        <div className="space-y-1.5 max-w-xl">
          <p className="text-xs font-extrabold text-[#F6D57A]">
            {isAr ? 'الخطوة التالية بعد الفهم السريع' : 'Ready for Execution?'}
          </p>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            {isAr
              ? 'استلم شهادتك أو اطبع الدستور كاملاً أو اسأل الشارح الذكي'
              : 'Claim Your Diploma, Print the Full Manual, or Ask AI Coach'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenDiploma}
            className="px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #F6D57A 0%, #C89B3C 100%)',
              color: '#0B1F33',
            }}
          >
            <Award className="w-4 h-4" />
            <span>{isAr ? 'الشهادة المعتمدة' : 'Diploma'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenVault}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-white border flex items-center gap-1.5 cursor-pointer hover:bg-white/10"
            style={{ borderColor: 'rgba(255,255,255,0.28)' }}
          >
            <Briefcase className="w-4 h-4 text-[#F6D57A]" />
            <span>{isAr ? 'خزينة العقود' : 'Contract Vault'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenAiCoach}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-white border flex items-center gap-1.5 cursor-pointer hover:bg-white/10"
            style={{ borderColor: 'rgba(255,255,255,0.28)' }}
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>{isAr ? 'الشارح الذكي' : 'AI Coach'}</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-white border flex items-center gap-1.5 cursor-pointer hover:bg-white/10"
            style={{ borderColor: 'rgba(255,255,255,0.28)' }}
          >
            <Printer className="w-4 h-4 text-amber-200" />
            <span>{isAr ? 'طباعة PDF' : 'Print PDF'}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
