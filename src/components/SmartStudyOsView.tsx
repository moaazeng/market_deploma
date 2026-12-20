import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  Brain,
  Check,
  CheckCircle2,
  Download,
  Flame,
  Layers,
  Mic,
  MicOff,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  Timer,
  Trash2,
  Trophy,
  Upload,
} from 'lucide-react';
import { Language } from '../types';
import {
  DAILY_ACTION_POOL,
  DIAGNOSTIC_QUESTIONS,
  FEYNMAN_CONCEPTS,
  INTERLEAVED_DRILLS,
  MICRO_INTENSITIES,
  PillarKey,
  SM2_FLASHCARDS,
  SMART_PILLARS,
  WEEKLY_CHALLENGES,
} from '../data/smartStudyOsData';
import {
  computeNextSm2,
  Sm2Quality,
  useSmartStudyOs,
} from '../hooks/useSmartStudyOs';

type OsSubTab = 'today' | 'sm2' | 'feynman' | 'drills' | 'radar';

interface SmartStudyOsViewProps {
  lang: Language;
  onNavigate: (moduleId: string) => void;
  onAwardPoints: (
    delta: number,
    actionKey: string,
    reasonEn: string,
    reasonAr: string,
    allowRepeat?: boolean
  ) => void;
  onOpenTimer: () => void;
  onAskAiCoachWithText: (contextText: string) => void;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

function formatIntervalLabel(days: number, isAr: boolean): string {
  if (days <= 1) return isAr ? 'غداً' : '1d';
  if (days < 7) return isAr ? `${days} أيام` : `${days}d`;
  if (days < 30) {
    const w = Math.round(days / 7);
    return isAr ? `${days} ي (${w} أسبوع)` : `${days}d`;
  }
  return isAr ? `${days} يوماً` : `${days}d`;
}

export const SmartStudyOsView: React.FC<SmartStudyOsViewProps> = ({
  lang,
  onNavigate,
  onAwardPoints,
  onOpenTimer,
  onAskAiCoachWithText,
}) => {
  const isAr = lang === 'ar';
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const os = useSmartStudyOs(onAwardPoints);

  const [subTab, setSubTab] = useState<OsSubTab>('today');

  // SM-2 state
  const [sm2Filter, setSm2Filter] = useState<'all' | PillarKey>('all');
  const [sm2Flipped, setSm2Flipped] = useState(false);
  const [sm2PracticeAhead, setSm2PracticeAhead] = useState(false);
  const [sm2Cursor, setSm2Cursor] = useState(0);

  // Feynman state
  const weakestMeta = useMemo(
    () => SMART_PILLARS.find((p) => p.id === os.weakestPillar) || SMART_PILLARS[0],
    [os.weakestPillar]
  );
  const [selectedConceptId, setSelectedConceptId] = useState<string>(() => {
    const match = FEYNMAN_CONCEPTS.find((c) => c.pillarId === os.weakestPillar);
    return match ? match.id : FEYNMAN_CONCEPTS[0].id;
  });
  const [feynmanText, setFeynmanText] = useState('');
  const [simpleCheck, setSimpleCheck] = useState(false);
  const [exampleCheck, setExampleCheck] = useState(false);
  const [actionCheck, setActionCheck] = useState(false);
  const [feynmanSavedBanner, setFeynmanSavedBanner] = useState(false);
  const [isDictating, setIsDictating] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  // Interleaved Drills state
  const [drillOrder, setDrillOrder] = useState<string[]>(() => {
    // Prioritize weakest pillar first while interleaving the rest
    const weak = INTERLEAVED_DRILLS.filter((d) => d.pillarId === os.weakestPillar);
    const others = INTERLEAVED_DRILLS.filter((d) => d.pillarId !== os.weakestPillar);
    return [...weak, ...others].map((d) => d.id);
  });
  const [drillIdx, setDrillIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  // Diagnostic & Backup state
  const [showDiagnostic, setShowDiagnostic] = useState(!os.state.diagnosticDone);
  const [diagAnswers, setDiagAnswers] = useState<Partial<Record<string, number>>>({});
  const [backupNotice, setBackupNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeIntensity = useMemo(
    () => MICRO_INTENSITIES.find((i) => i.minutes === os.state.intensity) || MICRO_INTENSITIES[1],
    [os.state.intensity]
  );

  // Pick deterministic daily action based on weakest pillar & day of year
  const dailyAction = useMemo(() => {
    const pool = DAILY_ACTION_POOL[os.weakestPillar];
    const dayNum = Number(os.todayKey.slice(-2)) || 1;
    return pool[dayNum % pool.length];
  }, [os.weakestPillar, os.todayKey]);

  const activeWeekChallenge = useMemo(
    () =>
      WEEKLY_CHALLENGES.find((w) => w.week === os.state.activeWeek) || WEEKLY_CHALLENGES[0],
    [os.state.activeWeek]
  );
  const activeWeekChecked = os.state.weeklyChecked[activeWeekChallenge.week] || [];
  const activeWeekDone = os.state.weeklyCompleted.includes(activeWeekChallenge.week);
  const activeWeekPct = Math.round(
    (activeWeekChecked.length / activeWeekChallenge.steps.length) * 100
  );

  // Micro-session completion math (3 atomic steps)
  const step1Done = os.state.todayReviews >= activeIntensity.reviewGoal;
  const step2Done = os.state.todayDrills >= activeIntensity.drillGoal || os.state.todayFeynman >= 1;
  const step3Done = os.state.todayActionDone;
  const dailyStepsDoneCount = (step1Done ? 1 : 0) + (step2Done ? 1 : 0) + (step3Done ? 1 : 0);
  const dailyCompletionPct = Math.round((dailyStepsDoneCount / 3) * 100);

  // SM-2 filtered active queue
  const sm2Queue = useMemo(() => {
    const base = sm2PracticeAhead ? SM2_FLASHCARDS : os.dueCards;
    if (sm2Filter === 'all') return base;
    return base.filter((c) => c.pillarId === sm2Filter);
  }, [sm2PracticeAhead, os.dueCards, sm2Filter]);

  const currentCard = sm2Queue.length > 0 ? sm2Queue[sm2Cursor % sm2Queue.length] : null;
  const currentCardPrevRecord = currentCard ? os.state.sm2[currentCard.id] : undefined;

  useEffect(() => {
    setSm2Flipped(false);
    setSm2Cursor(0);
  }, [sm2Filter, sm2PracticeAhead]);

  // Stop speech recognition cleanly on unmount
  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  const selectedConcept = useMemo(
    () => FEYNMAN_CONCEPTS.find((c) => c.id === selectedConceptId) || FEYNMAN_CONCEPTS[0],
    [selectedConceptId]
  );

  const speechSupported = useMemo(() => getSpeechCtor() !== null, []);

  const handleToggleDictation = () => {
    if (isDictating) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
      setIsDictating(false);
      return;
    }
    const Ctor = getSpeechCtor();
    if (!Ctor) return;
    try {
      const rec = new Ctor();
      rec.lang = isAr ? 'ar-EG' : 'en-US';
      rec.continuous = true;
      rec.interimResults = false;
      rec.onresult = (ev) => {
        const last = ev.results[ev.results.length - 1];
        const transcript = last?.[0]?.transcript?.trim();
        if (transcript) {
          setFeynmanText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      rec.onerror = () => setIsDictating(false);
      rec.onend = () => setIsDictating(false);
      recognitionRef.current = rec;
      setIsDictating(true);
      rec.start();
    } catch {
      setIsDictating(false);
    }
  };

  const handleSaveFeynman = () => {
    if (feynmanText.trim().length < 15) return;
    os.saveFeynmanEntry(
      {
        conceptId: selectedConcept.id,
        text: feynmanText.trim(),
        simpleCheck,
        exampleCheck,
        actionCheck,
      },
      selectedConcept.pillarId
    );
    setFeynmanSavedBanner(true);
    window.setTimeout(() => setFeynmanSavedBanner(false), 2600);
    setFeynmanText('');
    setSimpleCheck(false);
    setExampleCheck(false);
    setActionCheck(false);
  };

  const handleSendFeynmanToCoach = () => {
    const prompt = isAr
      ? `قيّم شرحي التالي لمفهوم "${selectedConcept.titleAr}" بأسلوب فاينمان، واذكر: (1) أين الفجوة أو التبسيط الناقص، (2) مثال عملي من سوق مصر والخليج يقويه:\n\n${feynmanText.trim() || selectedConcept.questionAr}`
      : `Critique my Feynman explanation of "${selectedConcept.titleEn}". Identify (1) blind spots or jargon, and (2) one sharp practical example:\n\n${feynmanText.trim() || selectedConcept.questionEn}`;
    onAskAiCoachWithText(prompt);
  };

  const handleRateSm2Card = (quality: Sm2Quality) => {
    if (!currentCard) return;
    os.reviewCard(currentCard.id, currentCard.pillarId, quality);
    setSm2Flipped(false);
    if (sm2PracticeAhead) {
      setSm2Cursor((c) => c + 1);
    }
  };

  const activeDrill = useMemo(() => {
    const id = drillOrder[drillIdx % drillOrder.length];
    return INTERLEAVED_DRILLS.find((d) => d.id === id) || INTERLEAVED_DRILLS[0];
  }, [drillOrder, drillIdx]);

  const handleShuffleDrills = () => {
    const ids = [...INTERLEAVED_DRILLS.map((d) => d.id)];
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setDrillOrder(ids);
    setDrillIdx(0);
    setPickedOption(null);
  };

  const handlePickDrillOption = (idx: number) => {
    if (pickedOption !== null) return;
    setPickedOption(idx);
    os.recordDrillResult(
      activeDrill.pillarId,
      activeDrill.linkedCardId,
      idx === activeDrill.correctIndex
    );
  };

  const handleExportJson = () => {
    const json = os.exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apexcloser-smart-study-${os.todayKey}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice({
      kind: 'ok',
      text: isAr ? 'تم تنزيل نسخة احتياطية من تقدمك بنجاح.' : 'Backup JSON downloaded successfully.',
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = os.importBackupJson(text);
      if (res.ok) {
        setBackupNotice({
          kind: 'ok',
          text: isAr ? 'تم استعادة سجل مذاكرتك بنجاح.' : 'Study history restored successfully.',
        });
      } else {
        setBackupNotice({
          kind: 'err',
          text: isAr ? 'ملف النسخة الاحتياطية غير صالح.' : 'Invalid backup JSON file.',
        });
      }
    } catch {
      setBackupNotice({
        kind: 'err',
        text: isAr ? 'تعذر قراءة الملف المحدد.' : 'Could not read selected file.',
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Radar SVG geometry (5 axes, centered at 160, 160)
  const radarGeometry = useMemo(() => {
    const cx = 160;
    const cy = 160;
    const maxR = 112;
    const count = SMART_PILLARS.length;
    const pt = (idx: number, ratio: number) => {
      const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
      return {
        x: cx + Math.cos(angle) * maxR * ratio,
        y: cy + Math.sin(angle) * maxR * ratio,
      };
    };
    const polyPoints = (ratio: number) =>
      SMART_PILLARS.map((_, i) => {
        const p = pt(i, ratio);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');
    const scorePoints = SMART_PILLARS.map((pillar, i) => {
      const p = pt(i, os.pillarScores[pillar.id] / 100);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');
    return { cx, cy, pt, polyPoints, scorePoints };
  }, [os.pillarScores]);

  const subTabs: { id: OsSubTab; labelAr: string; labelEn: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'today', labelAr: 'خطة اليوم', labelEn: 'Today', icon: Target },
    {
      id: 'sm2',
      labelAr: 'المراجعة الذكية',
      labelEn: 'SM-2 Queue',
      icon: Layers,
      badge: os.dueCards.length,
    },
    { id: 'feynman', labelAr: 'مختبر فاينمان', labelEn: 'Feynman Lab', icon: Brain },
    { id: 'drills', labelAr: 'تدريب متداخل', labelEn: 'Mixed Drills', icon: Shuffle },
    { id: 'radar', labelAr: 'رادار الإتقان', labelEn: 'Mastery Radar', icon: Activity },
  ];

  const diagAllAnswered = DIAGNOSTIC_QUESTIONS.every(
    (q) => typeof diagAnswers[q.id] === 'number'
  );

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Executive Command Header */}
      <section
        aria-label={isAr ? 'مركز المذاكرة والإنجاز الذكي' : 'Smart Study & Execution OS'}
        className="rounded-3xl border px-6 py-7 sm:px-8 sm:py-9 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0B1F33 0%, #0E2942 58%, #064E3B 100%)',
          borderColor: 'rgba(200, 155, 60, 0.4)',
          boxShadow: '0 22px 54px -26px rgba(11, 31, 51, 0.45)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, #C89B3C 22%, #F6D57A 50%, #C89B3C 78%, transparent 100%)',
          }}
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-extrabold text-[#F6D57A]">
              {isAr
                ? 'نظام التعلّم العلمي والإنجاز اليومي · حفظ محلي فوري'
                : 'Science-Backed Study & Execution OS · Instant Local Save'}
            </p>
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {isAr
                ? '10 دقائق يومية ذكية تتفوق على ساعات القراءة العشوائية.'
                : '10 Focused Minutes Beat Hours of Passive Reading.'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200/95 leading-relaxed">
              {isAr
                ? 'خطة يومية بأصغر مهمة عالية الأثر + تحدٍ ميداني أسبوعي + تكرار متباعد SM-2 + مختبر فاينمان + تدريب متداخل موجّه لأضعف نقطة لديك.'
                : 'Atomic daily micro-sessions, weekly field challenges, SM-2 spaced repetition, Feynman teach-back, and interleaved drills targeting your weakest pillar.'}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-[#F6D57A] tabular-nums pt-1">
              <span>{isAr ? `المستحق اليوم: ${os.dueCards.length} بطاقة` : `Due Today: ${os.dueCards.length}`}</span>
              <span aria-hidden="true" className="text-amber-200/45">·</span>
              <span>{isAr ? `المُتقَن: ${os.masteredCardsCount}/30` : `Mastered: ${os.masteredCardsCount}/30`}</span>
              <span aria-hidden="true" className="text-amber-200/45">·</span>
              <span>{isAr ? `التركيز المقترح: ${weakestMeta.labelAr}` : `Focus: ${weakestMeta.labelEn}`}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenTimer}
              className="px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #F6D57A 0%, #C89B3C 100%)',
                color: '#0B1F33',
              }}
            >
              <Timer className="w-4 h-4" />
              <span>{isAr ? 'شغّل مؤقت التركيز' : 'Start Focus Timer'}</span>
            </button>

            <button
              type="button"
              onClick={() => onAskAiCoachWithText(
                isAr
                  ? `أضعف ركيزة عندي حالياً هي "${weakestMeta.labelAr}" (${os.pillarScores[os.weakestPillar]}%). أعطني خطة تطبيق عملية مدتها 10 دقائق لرفعها اليوم.`
                  : `My weakest pillar right now is "${weakestMeta.labelEn}" (${os.pillarScores[os.weakestPillar]}%). Give me a crisp 10-minute practice plan for today.`
              )}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-white border flex items-center gap-1.5 cursor-pointer hover:bg-white/10"
              style={{ borderColor: 'rgba(246, 213, 122, 0.42)' }}
            >
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>{isAr ? 'خطة من الشارح الذكي' : 'AI Study Plan'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Clean Sub-Navigation Bar */}
      <div
        className="flex items-center gap-1.5 p-1.5 rounded-2xl border overflow-x-auto no-scrollbar"
        style={{
          backgroundColor: 'var(--sc-surface)',
          borderColor: 'var(--sc-border)',
        }}
        role="tablist"
        aria-label={isAr ? 'أقسام مركز المذاكرة الذكية' : 'Smart Study OS sections'}
      >
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(tab.id)}
              className="shrink-0 px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
              style={{
                backgroundColor: active ? 'var(--sc-accent)' : 'transparent',
                color: active ? '#FFFFFF' : 'var(--sc-ink)',
              }}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? tab.labelAr : tab.labelEn}</span>
              {typeof tab.badge === 'number' && tab.badge > 0 && (
                <span
                  className="px-1.5 py-0.5 rounded-full text-[10px] font-black tabular-nums"
                  style={{
                    backgroundColor: active ? 'rgba(255,255,255,0.25)' : 'var(--sc-accent-soft)',
                    color: active ? '#FFFFFF' : 'var(--sc-accent)',
                  }}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* =================================================================
          SUB-TAB 1: TODAY'S ATOMIC MISSION HUB & WEEKLY CHALLENGE
          ================================================================= */}
      {subTab === 'today' && (
        <div className="space-y-8">
          {/* Atomic Daily Micro-Session Card */}
          <section
            className="rounded-3xl border p-6 sm:p-8 space-y-6"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-border)',
              boxShadow: 'var(--sc-card-shadow)',
            }}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-extrabold" style={{ color: 'var(--sc-accent)' }}>
                  {isAr ? '01. أصغر مهمة يومية عالية الأثر' : '01. Today’s Atomic Micro-Session'}
                </p>
                <h2 className="text-xl sm:text-2xl font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr
                    ? `مهمتك اليوم (${dailyCompletionPct}% مكتمل)`
                    : `Today’s Mission (${dailyCompletionPct}% complete)`}
                </h2>
                <p className="text-xs sm:text-sm" style={{ color: 'var(--sc-ink-muted)' }}>
                  {isAr ? activeIntensity.taglineAr : activeIntensity.taglineEn}
                </p>
              </div>

              {/* 5 / 10 / 20 Min Energy Selector */}
              <div
                className="inline-flex items-center p-1 rounded-xl border self-start md:self-auto"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                }}
              >
                {MICRO_INTENSITIES.map((item) => {
                  const active = os.state.intensity === item.minutes;
                  return (
                    <button
                      key={item.minutes}
                      type="button"
                      onClick={() => os.setIntensity(item.minutes)}
                      className="px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors whitespace-nowrap"
                      style={{
                        backgroundColor: active ? 'var(--sc-accent)' : 'transparent',
                        color: active ? '#FFFFFF' : 'var(--sc-ink)',
                      }}
                    >
                      {isAr ? item.labelAr : item.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--sc-surface-muted)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${dailyCompletionPct}%`,
                  background: 'linear-gradient(90deg, #047857 0%, #C89B3C 100%)',
                }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Step 1: SM-2 */}
              <div
                className="rounded-2xl border p-5 flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: step1Done ? 'var(--sc-accent-soft)' : 'var(--sc-surface-muted)',
                  borderColor: step1Done ? 'var(--sc-accent)' : 'var(--sc-border)',
                }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-black tabular-nums">
                    <span style={{ color: 'var(--sc-accent)' }}>{isAr ? 'الخطوة 01' : 'Step 01'}</span>
                    <span style={{ color: 'var(--sc-ink-muted)' }}>
                      {Math.min(os.state.todayReviews, activeIntensity.reviewGoal)} / {activeIntensity.reviewGoal}
                    </span>
                  </div>
                  <h3 className="text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'تثبيت بالتكرار المتباعد' : 'Spaced Recall Sprint'}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                    {isAr
                      ? `راجع ${activeIntensity.reviewGoal} بطاقات ذكية قبل نسيانها لترسيخ القوانين في ذاكرتك.`
                      : `Review ${activeIntensity.reviewGoal} due cards to lock core laws into long-term recall.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubTab('sm2')}
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: step1Done ? '#047857' : 'var(--sc-cta-bg)',
                    color: step1Done ? '#FFFFFF' : 'var(--sc-cta-ink)',
                  }}
                >
                  {step1Done ? <Check className="w-3.5 h-3.5" /> : <Layers className="w-3.5 h-3.5" />}
                  <span>{step1Done ? (isAr ? 'مكتمل — راجع المزيد' : 'Done — Review More') : isAr ? 'ابدأ المراجعة' : 'Start Review'}</span>
                </button>
              </div>

              {/* Step 2: Drill or Feynman */}
              <div
                className="rounded-2xl border p-5 flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: step2Done ? 'var(--sc-accent-soft)' : 'var(--sc-surface-muted)',
                  borderColor: step2Done ? 'var(--sc-accent)' : 'var(--sc-border)',
                }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-black tabular-nums">
                    <span style={{ color: 'var(--sc-accent)' }}>{isAr ? 'الخطوة 02' : 'Step 02'}</span>
                    <span style={{ color: 'var(--sc-ink-muted)' }}>
                      {Math.min(os.state.todayDrills, activeIntensity.drillGoal)} / {activeIntensity.drillGoal}
                    </span>
                  </div>
                  <h3 className="text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'موقف عملي أو فاينمان' : 'Field Drill or Feynman'}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                    {isAr
                      ? `حل ${activeIntensity.drillGoal} مواقف متداخلة أو اشرح قانوناً واحداً بأسلوبك.`
                      : `Solve ${activeIntensity.drillGoal} mixed field scenarios or save 1 Feynman explanation.`}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSubTab('drills')}
                    className="flex-1 py-2.5 px-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1 cursor-pointer"
                    style={{
                      backgroundColor: step2Done ? '#047857' : 'var(--sc-cta-bg)',
                      color: step2Done ? '#FFFFFF' : 'var(--sc-cta-ink)',
                    }}
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>{isAr ? 'التدريب' : 'Drills'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubTab('feynman')}
                    className="flex-1 py-2.5 px-2.5 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--sc-surface)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    <Brain className="w-3.5 h-3.5" />
                    <span>{isAr ? 'فاينمان' : 'Feynman'}</span>
                  </button>
                </div>
              </div>

              {/* Step 3: Real-World Micro Action */}
              <div
                className="rounded-2xl border p-5 flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: step3Done ? 'var(--sc-accent-soft)' : 'var(--sc-surface-muted)',
                  borderColor: step3Done ? 'var(--sc-accent)' : 'var(--sc-border)',
                }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-black">
                    <span style={{ color: 'var(--sc-accent)' }}>{isAr ? 'الخطوة 03' : 'Step 03'}</span>
                    <span style={{ color: weakestMeta.accentHex }}>
                      {isAr ? weakestMeta.shortAr : weakestMeta.shortEn}
                    </span>
                  </div>
                  <h3 className="text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'تطبيق ميداني واحد اليوم' : '1 Real-World Micro Action'}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                    {isAr ? dailyAction.ar : dailyAction.en}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={os.toggleTodayAction}
                  className="w-full py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: step3Done ? '#047857' : 'var(--sc-cta-bg)',
                    color: step3Done ? '#FFFFFF' : 'var(--sc-cta-ink)',
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{step3Done ? (isAr ? 'تم التنفيذ اليوم (+25 XP)' : 'Completed (+25 XP)') : isAr ? 'نفّذتها فعلياً' : 'Mark Completed'}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Weekly Field Challenge */}
          <section
            className="rounded-3xl border p-6 sm:p-8 space-y-6"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-border)',
              boxShadow: 'var(--sc-card-shadow)',
            }}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-extrabold" style={{ color: 'var(--sc-accent-2)' }}>
                  {isAr ? '02. التحدي الأسبوعي الميداني' : '02. Weekly Field Challenge'}
                </p>
                <h2 className="text-xl sm:text-2xl font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? activeWeekChallenge.titleAr : activeWeekChallenge.titleEn}
                </h2>
                <p className="text-xs sm:text-sm" style={{ color: 'var(--sc-ink-muted)' }}>
                  {isAr ? activeWeekChallenge.goalAr : activeWeekChallenge.goalEn}
                </p>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {WEEKLY_CHALLENGES.map((w) => {
                  const active = os.state.activeWeek === w.week;
                  const done = os.state.weeklyCompleted.includes(w.week);
                  return (
                    <button
                      key={w.week}
                      type="button"
                      onClick={() => os.setActiveWeek(w.week)}
                      className="shrink-0 px-3 py-2 rounded-xl border text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--sc-cta-bg)' : 'var(--sc-surface-muted)',
                        borderColor: active ? 'var(--sc-cta-bg)' : 'var(--sc-border)',
                        color: active ? 'var(--sc-cta-ink)' : 'var(--sc-ink)',
                      }}
                    >
                      {done && <Trophy className="w-3 h-3 text-amber-400" />}
                      <span>{isAr ? `أسبوع ${w.week}` : `W${w.week}`}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
              <span>
                {activeWeekDone
                  ? isAr
                    ? `وسام مكتمل: ${activeWeekChallenge.badgeAr}`
                    : `Badge Earned: ${activeWeekChallenge.badgeEn}`
                  : isAr
                  ? `الوسام القادم: ${activeWeekChallenge.badgeAr} (+${activeWeekChallenge.xpReward} XP)`
                  : `Target Badge: ${activeWeekChallenge.badgeEn} (+${activeWeekChallenge.xpReward} XP)`}
              </span>
              <span style={{ color: 'var(--sc-accent)' }}>{activeWeekPct}%</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeWeekChallenge.steps.map((step) => {
                const checked = activeWeekChecked.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() =>
                      os.toggleWeeklyStep(
                        activeWeekChallenge.week,
                        step.id,
                        activeWeekChallenge.steps.length,
                        activeWeekChallenge.xpReward
                      )
                    }
                    className="rounded-2xl border p-4 text-start flex items-start gap-3 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: checked ? 'var(--sc-accent-soft)' : 'var(--sc-surface-muted)',
                      borderColor: checked ? 'var(--sc-accent)' : 'var(--sc-border)',
                    }}
                  >
                    <span
                      className="w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        backgroundColor: checked ? 'var(--sc-accent)' : 'var(--sc-surface)',
                        borderColor: checked ? 'var(--sc-accent)' : 'var(--sc-border)',
                        color: '#FFFFFF',
                      }}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span
                      className="text-xs sm:text-sm font-bold leading-relaxed"
                      style={{ color: 'var(--sc-ink)' }}
                    >
                      {isAr ? step.textAr : step.textEn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 pt-1">
              <label
                htmlFor={`weekly-proof-${activeWeekChallenge.week}`}
                className="block text-xs font-black"
                style={{ color: 'var(--sc-ink)' }}
              >
                {isAr ? activeWeekChallenge.proofPromptAr : activeWeekChallenge.proofPromptEn}
              </label>
              <textarea
                id={`weekly-proof-${activeWeekChallenge.week}`}
                rows={2}
                value={os.state.weeklyNotes[activeWeekChallenge.week] || ''}
                onChange={(e) => os.setWeeklyNote(activeWeekChallenge.week, e.target.value)}
                placeholder={isAr ? 'دوّن نتيجتك أو ملاحظتك الميدانية (تحفظ تلقائياً)...' : 'Log your real result or insight (auto-saved)...'}
                className="w-full rounded-xl border px-4 py-3 text-xs sm:text-sm outline-none resize-y"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => onNavigate(activeWeekChallenge.targetModuleId)}
                className="text-xs font-black flex items-center gap-1.5 cursor-pointer hover:underline"
                style={{ color: 'var(--sc-accent)' }}
              >
                <span>{isAr ? 'افتح القسم المرجعي لهذا التحدي' : 'Open reference module'}</span>
                <DirArrow className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================
          SUB-TAB 2: SM-2 SPACED REPETITION REVIEW QUEUE
          ================================================================= */}
      {subTab === 'sm2' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setSm2Filter('all')}
                className="shrink-0 px-3 py-1.5 rounded-lg border text-xs font-extrabold cursor-pointer"
                style={{
                  backgroundColor: sm2Filter === 'all' ? 'var(--sc-accent)' : 'var(--sc-surface)',
                  borderColor: sm2Filter === 'all' ? 'var(--sc-accent)' : 'var(--sc-border)',
                  color: sm2Filter === 'all' ? '#FFFFFF' : 'var(--sc-ink)',
                }}
              >
                {isAr ? 'الكل (30)' : 'All (30)'}
              </button>
              {SMART_PILLARS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSm2Filter(p.id)}
                  className="shrink-0 px-3 py-1.5 rounded-lg border text-xs font-extrabold cursor-pointer"
                  style={{
                    backgroundColor: sm2Filter === p.id ? p.accentHex : 'var(--sc-surface)',
                    borderColor: sm2Filter === p.id ? p.accentHex : 'var(--sc-border)',
                    color: sm2Filter === p.id ? '#FFFFFF' : 'var(--sc-ink)',
                  }}
                >
                  {isAr ? p.shortAr : p.shortEn}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs font-bold tabular-nums shrink-0" style={{ color: 'var(--sc-ink-muted)' }}>
              <span>{isAr ? `مستحق: ${os.dueCards.length}` : `Due: ${os.dueCards.length}`}</span>
              <span>·</span>
              <span>{isAr ? `نسبة الثبات: ${os.retentionPct}%` : `Retention: ${os.retentionPct}%`}</span>
            </div>
          </div>

          {!currentCard ? (
            <div
              className="rounded-3xl border p-8 sm:p-10 text-center space-y-4"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
                boxShadow: 'var(--sc-card-shadow)',
              }}
            >
              <Award className="w-10 h-10 mx-auto text-emerald-600" />
              <h3 className="text-xl font-black" style={{ color: 'var(--sc-ink)' }}>
                {isAr ? 'أنجزت جميع البطاقات المستحقة اليوم' : 'All Due Reviews Complete Today'}
              </h3>
              <p className="text-xs sm:text-sm max-w-md mx-auto" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr
                  ? 'خوارزمية SM-2 ستعيد لك البطاقات تلقائياً في اللحظة المثالية قبل النسيان.'
                  : 'SM-2 will surface each card automatically right before the forgetting curve dips.'}
              </p>
              <button
                type="button"
                onClick={() => setSm2PracticeAhead(true)}
                className="px-5 py-2.5 rounded-xl text-xs font-black cursor-pointer"
                style={{ backgroundColor: 'var(--sc-cta-bg)', color: 'var(--sc-cta-ink)' }}
              >
                {isAr ? 'مراجعة إضافية اختيارية' : 'Optional Practice Ahead'}
              </button>
            </div>
          ) : (
            <div
              className="rounded-3xl border p-6 sm:p-10 space-y-6 max-w-3xl mx-auto"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
                boxShadow: 'var(--sc-card-shadow)',
              }}
            >
              <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                <span style={{ color: 'var(--sc-accent)' }}>
                  {isAr ? currentCard.categoryAr : currentCard.categoryEn}
                </span>
                <span style={{ color: 'var(--sc-ink-muted)' }}>
                  {isAr ? `متبقي في القائمة: ${sm2Queue.length}` : `Queue remaining: ${sm2Queue.length}`}
                </span>
              </div>

              <div className="min-h-[160px] flex flex-col justify-center space-y-4">
                <h3 className="text-xl sm:text-2xl font-black leading-snug" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? currentCard.promptAr : currentCard.promptEn}
                </h3>

                {sm2Flipped ? (
                  <div
                    className="rounded-2xl border p-5 space-y-3"
                    style={{
                      backgroundColor: 'var(--sc-accent-soft)',
                      borderColor: 'var(--sc-accent)',
                    }}
                  >
                    <p className="text-sm sm:text-base font-bold leading-relaxed" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? currentCard.answerAr : currentCard.answerEn}
                    </p>
                    <p className="text-xs font-extrabold" style={{ color: 'var(--sc-accent-2)' }}>
                      {isAr ? `الزبدة: ${currentCard.takeawayAr}` : `Takeaway: ${currentCard.takeawayEn}`}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                    {isAr
                      ? 'حاول استدعاء الإجابة في ذهنك بصوت هادئ أولاً قبل إظهارها.'
                      : 'Recall the answer mentally before flipping to build stronger memory.'}
                  </p>
                )}
              </div>

              {!sm2Flipped ? (
                <button
                  type="button"
                  onClick={() => setSm2Flipped(true)}
                  className="w-full py-3.5 rounded-xl text-sm font-black cursor-pointer"
                  style={{ backgroundColor: 'var(--sc-cta-bg)', color: 'var(--sc-cta-ink)' }}
                >
                  {isAr ? 'أظهر الإجابة النموذجية' : 'Reveal Answer'}
                </button>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs font-bold text-center" style={{ color: 'var(--sc-ink-muted)' }}>
                    {isAr ? 'قيّم قوة تذكّرك ليحسب النظام موعد المراجعة القادمة:' : 'Rate your recall to schedule the next SM-2 review:'}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {(
                      [
                        { q: 0 as Sm2Quality, labelAr: 'أخطأت', labelEn: 'Again', bg: '#FEE2E2', fg: '#991B1B' },
                        { q: 1 as Sm2Quality, labelAr: 'صعب', labelEn: 'Hard', bg: '#FEF3C7', fg: '#92400E' },
                        { q: 2 as Sm2Quality, labelAr: 'جيد', labelEn: 'Good', bg: '#DCFCE7', fg: '#166534' },
                        { q: 3 as Sm2Quality, labelAr: 'سهل', labelEn: 'Easy', bg: '#E0F2FE', fg: '#075985' },
                      ] as const
                    ).map((opt) => {
                      const preview = computeNextSm2(currentCardPrevRecord, currentCard.id, opt.q, os.todayKey);
                      return (
                        <button
                          key={opt.q}
                          type="button"
                          onClick={() => handleRateSm2Card(opt.q)}
                          className="py-3 px-3 rounded-xl font-black text-xs flex flex-col items-center gap-1 cursor-pointer transition-transform hover:-translate-y-0.5"
                          style={{ backgroundColor: opt.bg, color: opt.fg }}
                        >
                          <span>{isAr ? opt.labelAr : opt.labelEn}</span>
                          <span className="text-[10px] font-bold opacity-80 tabular-nums">
                            {formatIntervalLabel(preview.intervalDays, isAr)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="pt-2 border-t flex items-center justify-between text-xs" style={{ borderColor: 'var(--sc-border)' }}>
                {sm2PracticeAhead ? (
                  <button
                    type="button"
                    onClick={() => setSm2PracticeAhead(false)}
                    className="font-bold cursor-pointer hover:underline"
                    style={{ color: 'var(--sc-ink-muted)' }}
                  >
                    {isAr ? 'العودة لبطاقات اليوم فقط' : 'Back to due queue'}
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => onNavigate(currentCard.moduleId)}
                  className="font-black flex items-center gap-1 cursor-pointer hover:underline"
                  style={{ color: 'var(--sc-accent)' }}
                >
                  <span>{isAr ? 'افتح شرح القسم كاملاً' : 'Open full module'}</span>
                  <DirArrow className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================
          SUB-TAB 3: FEYNMAN TEACH-BACK STUDIO
          ================================================================= */}
      {subTab === 'feynman' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div
            className="lg:col-span-3 rounded-3xl border p-6 sm:p-8 space-y-5"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-border)',
              boxShadow: 'var(--sc-card-shadow)',
            }}
          >
            <div className="space-y-1.5">
              <p className="text-xs font-extrabold" style={{ color: 'var(--sc-accent)' }}>
                {isAr ? 'تقنية فاينمان لاكتشاف ثغرات الفهم' : 'Feynman Teach-Back Studio'}
              </p>
              <h2 className="text-xl font-black" style={{ color: 'var(--sc-ink)' }}>
                {isAr ? 'اشرح الفكرة ببساطة كأنك تعلّم مبتدئاً' : 'Explain Simply as if Teaching a Beginner'}
              </h2>
            </div>

            <div className="space-y-2">
              <label htmlFor="feynman-concept-select" className="block text-xs font-bold" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr ? 'اختر مفهوماً (أو ابدأ بالمقترح من أضعف ركيزة):' : 'Choose a concept:'}
              </label>
              <select
                id="feynman-concept-select"
                value={selectedConceptId}
                onChange={(e) => setSelectedConceptId(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-bold outline-none"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
              >
                {FEYNMAN_CONCEPTS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {isAr ? c.titleAr : c.titleEn}
                  </option>
                ))}
              </select>
            </div>

            <div
              className="rounded-2xl p-4 space-y-1.5 border"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--sc-ink)' }}>
                {isAr ? selectedConcept.questionAr : selectedConcept.questionEn}
              </p>
              <p className="text-xs" style={{ color: 'var(--sc-accent-2)' }}>
                {isAr ? `تلميح: ${selectedConcept.hintAr}` : `Analogy hint: ${selectedConcept.hintEn}`}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold" style={{ color: 'var(--sc-ink-muted)' }}>
                  {isAr ? 'شرحك الخاص (بدون مصطلحات معقدة):' : 'Your plain-language explanation:'}
                </span>
                {speechSupported && (
                  <button
                    type="button"
                    onClick={handleToggleDictation}
                    className="px-3 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: isDictating ? '#FEE2E2' : 'var(--sc-surface-muted)',
                      borderColor: isDictating ? '#EF4444' : 'var(--sc-border)',
                      color: isDictating ? '#991B1B' : 'var(--sc-ink)',
                    }}
                  >
                    {isDictating ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    <span>{isDictating ? (isAr ? 'إيقاف الإملاء' : 'Stop voice') : isAr ? 'إملاء صوتي' : 'Voice input'}</span>
                  </button>
                )}
              </div>
              <textarea
                rows={4}
                value={feynmanText}
                onChange={(e) => setFeynmanText(e.target.value)}
                placeholder={
                  isAr
                    ? 'اكتب 3 جمل واضحة مع مثال عملي من السوق...'
                    : 'Write 3 crisp sentences with one real-world example...'
                }
                className="w-full rounded-xl border px-4 py-3 text-xs sm:text-sm outline-none resize-y"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
              />
            </div>

            {/* 3-Point Comprehension Rubric Self-Check */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { key: 'simple', val: simpleCheck, set: setSimpleCheck, labelAr: 'بلغة بسيطة ومباشرة', labelEn: 'Plain language' },
                { key: 'example', val: exampleCheck, set: setExampleCheck, labelAr: 'أضفت مثالاً واقعياً', labelEn: 'Includes real example' },
                { key: 'action', val: actionCheck, set: setActionCheck, labelAr: 'فيه خطوة تطبيق واضحة', labelEn: 'Clear action step' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => item.set(!item.val)}
                  className="px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer"
                  style={{
                    backgroundColor: item.val ? 'var(--sc-accent-soft)' : 'var(--sc-surface-muted)',
                    borderColor: item.val ? 'var(--sc-accent)' : 'var(--sc-border)',
                    color: 'var(--sc-ink)',
                  }}
                >
                  <Check className={`w-3.5 h-3.5 shrink-0 ${item.val ? 'text-emerald-600' : 'opacity-30'}`} />
                  <span className="truncate">{isAr ? item.labelAr : item.labelEn}</span>
                </button>
              ))}
            </div>

            {feynmanSavedBanner && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-bold text-emerald-800">
                {isAr ? 'تم حفظ شرحك وتحديث رادار إتقانك (+20 XP).' : 'Explanation saved & radar updated (+20 XP).'}
              </div>
            )}

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={feynmanText.trim().length < 15}
                onClick={handleSaveFeynman}
                className="flex-1 min-w-[160px] py-3 px-4 rounded-xl text-xs font-black cursor-pointer disabled:opacity-45"
                style={{ backgroundColor: 'var(--sc-accent)', color: '#FFFFFF' }}
              >
                {isAr ? 'حفظ الشرح وتحديث مستواي' : 'Save Explanation (+20 XP)'}
              </button>

              <button
                type="button"
                onClick={handleSendFeynmanToCoach}
                className="flex-1 min-w-[180px] py-3 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
                style={{ backgroundColor: 'var(--sc-cta-bg)', color: 'var(--sc-cta-ink)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isAr ? 'راجع شرحي بالشارح الذكي' : 'Critique with AI Coach'}</span>
              </button>
            </div>
          </div>

          {/* Saved Teach-Back Log */}
          <div
            className="lg:col-span-2 rounded-3xl border p-6 space-y-4 max-h-[560px] overflow-y-auto"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-border)',
              boxShadow: 'var(--sc-card-shadow)',
            }}
          >
            <h3 className="text-base font-black" style={{ color: 'var(--sc-ink)' }}>
              {isAr
                ? `سجل شروحاتك (${os.state.feynmanEntries.length})`
                : `Your Saved Notes (${os.state.feynmanEntries.length})`}
            </h3>

            {os.state.feynmanEntries.length === 0 ? (
              <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr
                  ? 'لم تحفظ أي شرح بعد. اكتب أول شرح بسيط لترى كيف يترسخ فهمك وتتحول الأفكار إلى لغة سهلة.'
                  : 'No saved notes yet. Write your first plain-language teach-back to expose blind spots fast.'}
              </p>
            ) : (
              <div className="space-y-3">
                {os.state.feynmanEntries.map((entry) => {
                  const meta = FEYNMAN_CONCEPTS.find((c) => c.id === entry.conceptId);
                  return (
                    <div
                      key={entry.id}
                      className="rounded-2xl border p-4 space-y-2"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-black" style={{ color: 'var(--sc-accent)' }}>
                          {meta ? (isAr ? meta.titleAr : meta.titleEn) : entry.conceptId}
                        </p>
                        <button
                          type="button"
                          onClick={() => os.deleteFeynmanEntry(entry.id)}
                          aria-label={isAr ? 'حذف الشرح' : 'Delete note'}
                          className="text-slate-400 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                        {entry.text}
                      </p>
                      <p className="text-[10px] font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                        {entry.createdAt}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================
          SUB-TAB 4: INTERLEAVED MIXED-TOPIC FIELD DRILLS
          ================================================================= */}
      {subTab === 'drills' && (
        <div
          className="rounded-3xl border p-6 sm:p-8 max-w-3xl mx-auto space-y-6"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-border)',
            boxShadow: 'var(--sc-card-shadow)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-extrabold" style={{ color: 'var(--sc-accent)' }}>
                {isAr ? activeDrill.contextAr : activeDrill.contextEn}
              </p>
              <p className="text-xs tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr
                  ? `الموقف ${(drillIdx % drillOrder.length) + 1} من ${drillOrder.length}`
                  : `Scenario ${(drillIdx % drillOrder.length) + 1} of ${drillOrder.length}`}
              </p>
            </div>

            <button
              type="button"
              onClick={handleShuffleDrills}
              className="px-3 py-2 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
                color: 'var(--sc-ink)',
              }}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{isAr ? 'خلط عشوائي' : 'Shuffle'}</span>
            </button>
          </div>

          <h3 className="text-lg sm:text-xl font-black leading-snug" style={{ color: 'var(--sc-ink)' }}>
            {isAr ? activeDrill.questionAr : activeDrill.questionEn}
          </h3>

          <div className="space-y-2.5">
            {(isAr ? activeDrill.optionsAr : activeDrill.optionsEn).map((optText, idx) => {
              const revealed = pickedOption !== null;
              const isCorrect = idx === activeDrill.correctIndex;
              const isChosen = idx === pickedOption;
              let bg = 'var(--sc-surface-muted)';
              let border = 'var(--sc-border)';
              let fg = 'var(--sc-ink)';
              if (revealed) {
                if (isCorrect) {
                  bg = '#DCFCE7';
                  border = '#16A34A';
                  fg = '#14532D';
                } else if (isChosen && !isCorrect) {
                  bg = '#FEE2E2';
                  border = '#DC2626';
                  fg = '#7F1D1D';
                }
              }

              return (
                <button
                  key={`${activeDrill.id}-opt-${idx}`}
                  type="button"
                  disabled={revealed}
                  onClick={() => handlePickDrillOption(idx)}
                  className="w-full rounded-2xl border p-4 text-start text-xs sm:text-sm font-bold leading-relaxed cursor-pointer transition-colors disabled:cursor-default"
                  style={{ backgroundColor: bg, borderColor: border, color: fg }}
                >
                  {optText}
                </button>
              );
            })}
          </div>

          {pickedOption !== null && (
            <div className="space-y-4">
              <div
                className="rounded-2xl border p-4 space-y-2 text-xs sm:text-sm leading-relaxed"
                style={{
                  backgroundColor: pickedOption === activeDrill.correctIndex ? '#ECFDF5' : '#FFF7ED',
                  borderColor: pickedOption === activeDrill.correctIndex ? '#10B981' : '#F59E0B',
                  color: '#0B1F33',
                }}
              >
                <p className="font-black">
                  {pickedOption === activeDrill.correctIndex
                    ? isAr
                      ? 'إجابة موفّقة (+15 XP)'
                      : 'Sharp Call (+15 XP)'
                    : isAr
                    ? 'فرصة تعلّم ذكية — تمت إضافة الفكرة تلقائياً لمراجعة اليوم (SM-2)'
                    : 'Smart Rep — concept auto-queued into today’s SM-2 review'}
                </p>
                <p>{isAr ? activeDrill.explanationAr : activeDrill.explanationEn}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate(activeDrill.moduleId)}
                  className="text-xs font-black flex items-center gap-1 cursor-pointer hover:underline"
                  style={{ color: 'var(--sc-accent)' }}
                >
                  <span>{isAr ? 'تعمّق في القسم المرجعي' : 'Open module'}</span>
                  <DirArrow className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrillIdx((i) => i + 1);
                    setPickedOption(null);
                  }}
                  className="px-5 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer"
                  style={{ backgroundColor: 'var(--sc-cta-bg)', color: 'var(--sc-cta-ink)' }}
                >
                  <span>{isAr ? 'الموقف التالي' : 'Next Scenario'}</span>
                  <DirArrow className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================
          SUB-TAB 5: 5-PILLAR MASTERY RADAR, HEATMAP & DIAGNOSTICS
          ================================================================= */}
      {subTab === 'radar' && (
        <div className="space-y-6">
          {/* Quick 60-Second Diagnostic */}
          {showDiagnostic && (
            <section
              className="rounded-3xl border p-6 sm:p-8 space-y-5"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-accent)',
                boxShadow: 'var(--sc-card-shadow)',
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-extrabold" style={{ color: 'var(--sc-accent)' }}>
                    {isAr ? 'تشخيص سريع في 60 ثانية' : '60-Second Baseline Diagnostic'}
                  </p>
                  <h3 className="text-lg sm:text-xl font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'حدد مستواك الحالي لرسم رادار الإتقان بدقة' : 'Calibrate Your 5-Pillar Mastery Radar'}
                  </h3>
                </div>
                {os.state.diagnosticDone && (
                  <button
                    type="button"
                    onClick={() => setShowDiagnostic(false)}
                    className="text-xs font-bold cursor-pointer hover:underline"
                    style={{ color: 'var(--sc-ink-muted)' }}
                  >
                    {isAr ? 'إغلاق' : 'Close'}
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {DIAGNOSTIC_QUESTIONS.map((q, qIdx) => (
                  <div key={q.id} className="space-y-2">
                    <p className="text-xs sm:text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                      {qIdx + 1}. {isAr ? q.questionAr : q.questionEn}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {(isAr ? q.optionsAr : q.optionsEn).map((opt, idx) => {
                        const selected = diagAnswers[q.id] === idx;
                        return (
                          <button
                            key={`${q.id}-${idx}`}
                            type="button"
                            onClick={() => setDiagAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                            className="p-3 rounded-xl border text-xs font-bold text-start cursor-pointer transition-colors"
                            style={{
                              backgroundColor: selected ? 'var(--sc-accent)' : 'var(--sc-surface-muted)',
                              borderColor: selected ? 'var(--sc-accent)' : 'var(--sc-border)',
                              color: selected ? '#FFFFFF' : 'var(--sc-ink)',
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                disabled={!diagAllAnswered}
                onClick={() => {
                  os.saveDiagnostic(diagAnswers);
                  setShowDiagnostic(false);
                }}
                className="px-6 py-3 rounded-xl text-xs font-black cursor-pointer disabled:opacity-40"
                style={{ backgroundColor: 'var(--sc-cta-bg)', color: 'var(--sc-cta-ink)' }}
              >
                {isAr ? 'احفظ التشخيص وارسم الرادار (+30 XP)' : 'Save Diagnostic & Plot Radar (+30 XP)'}
              </button>
            </section>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Interactive 5-Axis SVG Radar Chart */}
            <div
              className="rounded-3xl border p-6 sm:p-8 flex flex-col items-center gap-4"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
                boxShadow: 'var(--sc-card-shadow)',
              }}
            >
              <div className="w-full flex items-center justify-between">
                <h3 className="text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? 'رادار إتقان الركائز الخمس' : '5-Pillar Mastery Radar'}
                </h3>
                {!showDiagnostic && (
                  <button
                    type="button"
                    onClick={() => setShowDiagnostic(true)}
                    className="text-xs font-bold cursor-pointer hover:underline"
                    style={{ color: 'var(--sc-accent)' }}
                  >
                    {isAr ? 'إعادة التشخيص' : 'Re-run check'}
                  </button>
                )}
              </div>

              <svg viewBox="0 0 320 320" className="w-full max-w-[310px] h-auto" role="img" aria-label={isAr ? 'مخطط رادار يوضح إتقان الركائز الخمس' : 'Five-pillar mastery radar chart'}>
                {[0.25, 0.5, 0.75, 1].map((r) => (
                  <polygon
                    key={r}
                    points={radarGeometry.polyPoints(r)}
                    fill="none"
                    stroke="var(--sc-border)"
                    strokeWidth="1"
                  />
                ))}
                {SMART_PILLARS.map((_, i) => {
                  const end = radarGeometry.pt(i, 1);
                  return (
                    <line
                      key={`axis-${i}`}
                      x1={radarGeometry.cx}
                      y1={radarGeometry.cy}
                      x2={end.x}
                      y2={end.y}
                      stroke="var(--sc-border)"
                      strokeWidth="1"
                    />
                  );
                })}
                <polygon
                  points={radarGeometry.scorePoints}
                  fill="rgba(4, 120, 87, 0.24)"
                  stroke="#047857"
                  strokeWidth="2.5"
                />
                {SMART_PILLARS.map((pillar, i) => {
                  const p = radarGeometry.pt(i, os.pillarScores[pillar.id] / 100);
                  const lbl = radarGeometry.pt(i, 1.24);
                  return (
                    <g key={`dot-${pillar.id}`}>
                      <circle cx={p.x} cy={p.y} r="4.5" fill={pillar.accentHex} stroke="#FFFFFF" strokeWidth="1.5" />
                      <text
                        x={lbl.x}
                        y={lbl.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="var(--sc-ink)"
                        fontSize="11"
                        fontWeight="800"
                      >
                        {isAr ? pillar.shortAr : pillar.shortEn} {os.pillarScores[pillar.id]}%
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="w-full rounded-2xl p-4 text-xs leading-relaxed" style={{ backgroundColor: 'var(--sc-surface-muted)', color: 'var(--sc-ink)' }}>
                <span className="font-black" style={{ color: weakestMeta.accentHex }}>
                  {isAr ? 'أولوية التركيز الآن: ' : 'Top Focus Pillar: '}
                </span>
                <span>
                  {isAr
                    ? `${weakestMeta.labelAr} (${os.pillarScores[os.weakestPillar]}%) — خصّص لها جولات التدريب المتداخل هذا الأسبوع.`
                    : `${weakestMeta.labelEn} (${os.pillarScores[os.weakestPillar]}%) — prioritize mixed drills here this week.`}
                </span>
              </div>
            </div>

            {/* 8-Week Activity Heatmap + Backup */}
            <div
              className="rounded-3xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
                boxShadow: 'var(--sc-card-shadow)',
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'خريطة الالتزام (آخر 8 أسابيع)' : '8-Week Consistency Heatmap'}
                  </h3>
                  <span className="flex items-center gap-1 text-xs font-black text-amber-600 tabular-nums">
                    <Flame className="w-4 h-4 fill-amber-400" />
                    {os.state.totalReviewsAllTime + os.state.totalDrillsAllTime}
                  </span>
                </div>

                <div className="grid grid-cols-7 sm:grid-cols-14 gap-1.5" role="grid" aria-label={isAr ? 'خريطة النشاط اليومي' : 'Daily activity heatmap'}>
                  {os.heatmapDays.map((day) => {
                    const bg =
                      day.count === 0
                        ? 'var(--sc-surface-muted)'
                        : day.count <= 2
                        ? '#A7F3D0'
                        : day.count <= 5
                        ? '#10B981'
                        : '#047857';
                    return (
                      <div
                        key={day.key}
                        title={`${day.key}: ${day.count}`}
                        className="aspect-square rounded-md border"
                        style={{
                          backgroundColor: bg,
                          borderColor: 'rgba(11, 31, 51, 0.08)',
                        }}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center justify-between text-[11px] font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                  <span>{isAr ? `مراجعات SM-2 الكلية: ${os.state.totalReviewsAllTime}` : `Total SM-2: ${os.state.totalReviewsAllTime}`}</span>
                  <span>{isAr ? `تدريبات متداخلة: ${os.state.totalDrillsAllTime}` : `Total Drills: ${os.state.totalDrillsAllTime}`}</span>
                </div>
              </div>

              {/* Local Backup Export / Import / Safe Reset */}
              <div className="pt-4 border-t space-y-3" style={{ borderColor: 'var(--sc-border)' }}>
                <p className="text-xs font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? 'نسخة احتياطية من تقدمك المحلي' : 'Local Progress Backup'}
                </p>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="px-3.5 py-2 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تصدير JSON' : 'Export JSON'}</span>
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImportFile}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3.5 py-2 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isAr ? 'استيراد JSON' : 'Import JSON'}</span>
                  </button>

                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer text-rose-700"
                      style={{ borderColor: 'var(--sc-border)' }}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تصفير' : 'Reset'}</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          os.resetAllData();
                          setConfirmReset(false);
                          setShowDiagnostic(true);
                          setBackupNotice({
                            kind: 'ok',
                            text: isAr ? 'تم تصفير بيانات المركز بنجاح.' : 'Smart Study OS data reset.',
                          });
                        }}
                        className="px-3 py-2 rounded-xl text-xs font-black bg-rose-600 text-white cursor-pointer"
                      >
                        {isAr ? 'تأكيد التصفير' : 'Confirm'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="px-2.5 py-2 rounded-xl border text-xs font-bold cursor-pointer"
                        style={{ borderColor: 'var(--sc-border)', color: 'var(--sc-ink)' }}
                      >
                        {isAr ? 'إلغاء' : 'Cancel'}
                      </button>
                    </div>
                  )}
                </div>

                {backupNotice && (
                  <p
                    className={`text-xs font-bold ${
                      backupNotice.kind === 'ok' ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {backupNotice.text}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartStudyOsView;
