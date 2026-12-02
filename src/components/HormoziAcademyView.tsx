import React, { useEffect, useMemo, useState } from 'react';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  Award,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Compass,
  Crown,
  Download,
  Filter,
  Flame,
  Layers,
  Play,
  Pause,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Star,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  hubFlashcardsData,
  hubPartsCatalog,
  hubTasksCatalog,
  part1CloserSteps,
  part1CoreFour,
  part1MoneyModels,
  part1ObjectionsData,
  part1QuizQuestions,
  part1VideoTerms,
  part2IndustryTransforms,
  part3BottleneckDiagnostics,
  part3HooksByNiche,
  part4FastCashScripts,
  part5LostChapters,
  part5TenStages,
} from '../data/hormoziAcademyData';
import {
  part10Turnarounds,
  part11CaseStudies,
  part11Inversions,
  part12Commandments,
  part12Crises,
  part7DmScenarios,
  part7MicroPricingPlays,
  part7VslTemplates,
  part8DealChecklist,
  part8Headlines,
  part9Landmines,
  part9SpclPillars,
} from '../data/hormoziAdvancedData';

interface Props {
  lang: 'en' | 'ar';
}

const LS_TASKS = 'hormozi_academy_tasks_v2';
const LS_STARS = 'hormozi_academy_stars_v2';
const LS_NOTES = 'hormozi_academy_notes_v2';
const LS_RULE100 = 'hormozi_academy_rule100_v2';

export const HormoziAcademyView: React.FC<Props> = ({ lang }) => {
  const isAr = lang === 'ar';

  /* ---------------- GLOBAL HUB & PERSISTENT STATE ---------------- */
  const [activePart, setActivePart] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Persistent tasks, ratings, notes, 100-day grid
  const [doneTasks, setDoneTasks] = useState<string[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(LS_TASKS) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [partStars, setPartStars] = useState<Record<number, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_STARS) || '{}') || {};
    } catch {
      return {};
    }
  });
  const [partNotes, setPartNotes] = useState<Record<number, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_NOTES) || '{}') || {};
    } catch {
      return {};
    }
  });
  const [rule100Done, setRule100Done] = useState<number[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(LS_RULE100) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Pomodoro Timer
  const [pomoSec, setPomoSec] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);

  useEffect(() => {
    if (!pomoRunning) return;
    const id = window.setInterval(() => {
      setPomoSec((prev) => {
        if (prev <= 1) {
          setPomoRunning(false);
          notify(isAr ? 'انتهت جلسة التركيز (25 دقيقة)!' : '25-minute Focus Sprint Complete!');
          return 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [pomoRunning, isAr]);

  const notify = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2400);
  };

  const copyText = async (txt: string) => {
    try {
      await navigator.clipboard.writeText(txt);
      notify(isAr ? 'تم النسخ للحافظة بنجاح' : 'Copied to clipboard');
    } catch {
      notify(isAr ? 'تعذر النسخ التلقائي — حدد النص يدوياً' : 'Copy manually if clipboard is blocked');
    }
  };

  const toggleTask = (id: string) => {
    const next = doneTasks.includes(id) ? doneTasks.filter((x) => x !== id) : [...doneTasks, id];
    setDoneTasks(next);
    try {
      localStorage.setItem(LS_TASKS, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const setStar = (partId: number, stars: number) => {
    const next = { ...partStars, [partId]: stars };
    setPartStars(next);
    try {
      localStorage.setItem(LS_STARS, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const updateNote = (partId: number, val: string) => {
    const next = { ...partNotes, [partId]: val };
    setPartNotes(next);
    try {
      localStorage.setItem(LS_NOTES, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const toggleRule100Day = (day: number) => {
    const next = rule100Done.includes(day) ? rule100Done.filter((d) => d !== day) : [...rule100Done, day];
    setRule100Done(next);
    try {
      localStorage.setItem(LS_RULE100, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const exportMarkdownSummary = () => {
    const lines = [
      '# $100M Hormozi Mastery OS Progress Backup',
      `Completed Tasks: ${doneTasks.length} / ${hubTasksCatalog.length}`,
      `Rule of 100 Days: ${rule100Done.length} / 100`,
      '',
      '## Notes by Part',
      ...hubPartsCatalog.map((p) => {
        const note = partNotes[p.id] || '';
        const star = partStars[p.id] || 0;
        return `### Part ${p.id}: ${isAr ? p.titleAr : p.titleEn} (Confidence: ${star}/5)\n${note || '-'}`;
      }),
    ].join('\n');
    const blob = new Blob(['\uFEFF' + lines], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'hormozi-academy-progress.md';
    a.click();
    URL.revokeObjectURL(a.href);
    notify(isAr ? 'تم تصدير ملخص مذاكرتك' : 'Exported Mastery Markdown Backup');
  };

  const filteredParts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return hubPartsCatalog;
    return hubPartsCatalog.filter(
      (p) =>
        p.titleEn.toLowerCase().includes(q) ||
        p.titleAr.toLowerCase().includes(q) ||
        p.descEn.toLowerCase().includes(q) ||
        p.descAr.toLowerCase().includes(q) ||
        p.keywords.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const masteryPct = Math.round((doneTasks.length / Math.max(1, hubTasksCatalog.length)) * 100);

  /* ---------------- INTERACTIVE PART STATE ---------------- */
  // Part 1
  const [valOutcome, setValOutcome] = useState(9);
  const [valCertainty, setValCertainty] = useState(8);
  const [valDelay, setValDelay] = useState(2);
  const [valEffort, setValEffort] = useState(2);
  const [closerIdx, setCloserIdx] = useState(0);
  const [objKey, setObjKey] = useState<'price' | 'think' | 'partner' | 'time' | 'burned'>('price');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  // Part 2
  const [p2Key, setP2Key] = useState<'freelancer' | 'clinic' | 'ecom' | 'coach'>('freelancer');

  // Part 3
  const [p3Niche, setP3Niche] = useState<'clinic' | 'ecom' | 'service' | 'coach'>('clinic');
  const [churnMonthlyPct, setChurnMonthlyPct] = useState(10);
  const [churnTicket, setChurnTicket] = useState(3000);
  const [diagKey, setDiagKey] = useState<'leads' | 'sales' | 'ltv' | 'scale'>('leads');

  // Part 4
  const [fcKey, setFcKey] = useState<'nine' | 'pricebump' | 'vip' | 'noshow'>('nine');

  // Part 6
  const [repBase, setRepBase] = useState(5000);
  const [repShowPay, setRepShowPay] = useState(100);
  const [repShows, setRepShows] = useState(40);
  const [repCashPct, setRepCashPct] = useState(10);
  const [repCashClosed, setRepCashClosed] = useState(180000);
  const [exitEbitda, setExitEbitda] = useState(2500000);
  const [exitMult, setExitMult] = useState(5);

  // Part 7
  const [vslKey, setVslKey] = useState<'b2b' | 'course' | 'local'>('b2b');
  const [dmKey, setDmKey] = useState<'howmuch' | 'nocall' | 'ghost' | 'justlook'>('howmuch');
  const [microChecks, setMicroChecks] = useState<string[]>(
    part7MicroPricingPlays.filter((p) => p.defaultChecked).map((p) => p.id)
  );
  const [keepSkill, setKeepSkill] = useState(8);
  const [keepCulture, setKeepCulture] = useState(4);

  // Part 8
  const [hlKey, setHlKey] = useState<'agency' | 'fitness' | 'saas'>('agency');
  const [dealChecks, setDealChecks] = useState<string[]>(['dc1', 'dc2']);

  // Part 9
  const [closeRateInput, setCloseRateInput] = useState(65);
  const [curPriceInput, setCurPriceInput] = useState(10000);
  const [revealedLandmines, setRevealedLandmines] = useState<number[]>([0]);

  // Part 10
  const [p10Key, setP10Key] = useState<'cash' | 'emails' | 'ibc' | 'skool' | 'mail'>('cash');
  const [bearGain, setBearGain] = useState(-10000);
  const [baseGain, setBaseGain] = useState(25000);
  const [bullGain, setBullGain] = useState(90000);

  // Part 11
  const [csFilter, setCsFilter] = useState<'all' | 'local' | 'b2b' | 'ecom'>('all');
  const [iceI, setIceI] = useState(8);
  const [iceC, setIceC] = useState(7);
  const [iceE, setIceE] = useState(8);
  const [anchorTarget, setAnchorTarget] = useState(15000);
  const [flippedInversions, setFlippedInversions] = useState<number[]>([1]);

  // Part 12
  const [coiMonthlyBleed, setCoiMonthlyBleed] = useState(40000);
  const [coiOfferPrice, setCoiOfferPrice] = useState(15000);
  const [magicAvatar, setMagicAvatar] = useState(isAr ? 'عيادات الأسنان' : 'Dental Clinics');
  const [magicGoal, setMagicGoal] = useState(isAr ? '20 حالة زراعة' : '20 Implant Bookings');
  const [magicDays, setMagicDays] = useState(30);
  const [crisisSearch, setCrisisSearch] = useState('');

  const pomoMin = String(Math.floor(pomoSec / 60)).padStart(2, '0');
  const pomoRem = String(pomoSec % 60).padStart(2, '0');

  /* ---------------- RENDER ---------------- */
  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900 shadow-lg">
          {toastMsg}
        </div>
      )}

      {/* Command Center Top Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Crown className="h-4 w-4 text-amber-600" />
              <span>{isAr ? 'أكاديمية الـ 100 مليون · 12 جزء متكامل' : '$100M HORMOZI ACADEMY · COMPLETE 12-PART SYSTEM'}</span>
              <span>·</span>
              <span className="tabular-nums text-emerald-700 font-semibold">
                {masteryPct}% {isAr ? 'إنجاز' : 'Mastered'}
              </span>
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              {isAr ? 'موسوعة أليكس وليلى هورموزي الكاملة — بوابة الدراسة والتطبيق' : 'Alex & Leila Hormozi $100M Mastery Encyclopedia'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Pomodoro Timer */}
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
              <span className="text-xs font-semibold text-slate-600">{isAr ? 'مؤقت تركيز' : 'Focus'}</span>
              <span className="font-mono text-sm font-bold tabular-nums text-slate-900">
                {pomoMin}:{pomoRem}
              </span>
              <button
                type="button"
                onClick={() => setPomoRunning((p) => !p)}
                className="rounded-lg bg-amber-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-amber-700"
              >
                {pomoRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPomoRunning(false);
                  setPomoSec(25 * 60);
                }}
                className="rounded-lg border border-slate-200 bg-white p-1 text-slate-600 hover:bg-slate-100"
                title={isAr ? 'إعادة ضبط' : 'Reset'}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowFlashcards((s) => !s)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Sparkles className="h-4 w-4 text-amber-600" />
              {isAr ? 'بطاقات استرجاع (12)' : 'Flashcards (12)'}
            </button>

            <button
              type="button"
              onClick={exportMarkdownSummary}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Download className="h-4 w-4 text-emerald-600" />
              {isAr ? 'تصدير التقدم' : 'Export Progress'}
            </button>
          </div>
        </div>

        {/* Mastery Progress Bar */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-emerald-600 transition-all duration-300" style={{ width: `${masteryPct}%` }} />
        </div>

        {/* 13-Tab Clean Strip (Hub + Parts 1-12) */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActivePart(0)}
            className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              activePart === 0
                ? 'bg-amber-600 text-white shadow-xs'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {isAr ? 'البوابة الرئيسية (Hub)' : 'Academy Hub'}
          </button>
          {hubPartsCatalog.map((part) => (
            <button
              key={part.id}
              type="button"
              onClick={() => setActivePart(part.id)}
              className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold tabular-nums transition ${
                activePart === part.id
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isAr ? `جزء ${part.id}` : `Part ${part.id}`}
            </button>
          ))}
        </div>
      </section>

      {/* Active-Recall Flashcard Deck Modal Panel */}
      {showFlashcards && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-800">
              {isAr
                ? `بطاقة الاسترجاع النشط ${cardIdx + 1} من ${hubFlashcardsData.length}`
                : `Active Recall Card ${cardIdx + 1} of ${hubFlashcardsData.length}`}
            </span>
            <button
              type="button"
              onClick={() => setShowFlashcards(false)}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              {isAr ? 'إغلاق' : 'Close'}
            </button>
          </div>
          <div
            onClick={() => setCardFlipped((f) => !f)}
            className="mt-3 cursor-pointer rounded-xl border border-amber-200 bg-white p-6 text-center shadow-xs transition hover:border-amber-400"
          >
            <div className="text-xs font-medium text-slate-500">
              {cardFlipped
                ? isAr
                  ? 'الإجابة العلمية (اضغط للوجه)'
                  : 'Answer (Click to flip back)'
                : isAr
                  ? 'السؤال — فكر قبل ما تقلب'
                  : 'Question — Recall before flipping'}
            </div>
            <p className="mt-2 text-lg font-bold text-slate-900">
              {cardFlipped
                ? isAr
                  ? hubFlashcardsData[cardIdx].backAr
                  : hubFlashcardsData[cardIdx].backEn
                : isAr
                  ? hubFlashcardsData[cardIdx].frontAr
                  : hubFlashcardsData[cardIdx].frontEn}
            </p>
          </div>
          <div className="mt-3 flex justify-between">
            <button
              type="button"
              onClick={() => {
                setCardFlipped(false);
                setCardIdx((i) => (i - 1 + hubFlashcardsData.length) % hubFlashcardsData.length);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              {isAr ? 'السابق' : 'Previous'}
            </button>
            <button
              type="button"
              onClick={() => {
                setCardFlipped(false);
                setCardIdx((i) => (i + 1) % hubFlashcardsData.length);
              }}
              className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white"
            >
              {isAr ? 'التالي' : 'Next Card'}
            </button>
          </div>
        </section>
      )}

      {/* ==================== VIEW 0: HUB ==================== */}
      {activePart === 0 && (
        <div className="space-y-6">
          {/* Search + Cards Grid */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="relative">
              <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAr ? 'ابحث في الأجزاء الـ 12 (مثلاً: VSL, Churn, 10x10, SPCL, تسعير...)' : 'Search all 12 parts (e.g. CLOSER, Churn, SPCL, Pricing, VSL)...'}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredParts.map((part) => {
                const stars = partStars[part.id] || 0;
                return (
                  <div
                    key={part.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-amber-300"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                        <span className="font-semibold text-amber-700 tabular-nums">
                          {isAr ? `الجزء ${part.id}` : `Part ${part.id}`} · {isAr ? part.tagAr : part.tagEn}
                        </span>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setStar(part.id, s)}
                              className="p-0.5"
                              title={isAr ? 'تقييم الإتقان' : 'Confidence rating'}
                            >
                              <Star
                                className={`h-3.5 w-3.5 ${
                                  s <= stars ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      <h3 className="mt-2 text-base font-bold text-slate-900">
                        {isAr ? part.titleAr : part.titleEn}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {isAr ? part.descAr : part.descEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePart(part.id)}
                      className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs font-semibold text-slate-800 hover:bg-amber-50 hover:text-amber-900"
                    >
                      {isAr ? `افتح الجزء ${part.id} التفاعلي` : `Open Interactive Part ${part.id}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Persistent 36 Action Tasks */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {isAr ? 'قائمة التنفيذ الصارمة (36 مهمة عملية للأجزاء 1–12)' : '36 Action Checkpoints Across All 12 Parts'}
              </h3>
              <span className="text-xs font-semibold tabular-nums text-emerald-700">
                {doneTasks.length} / {hubTasksCatalog.length}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {hubTasksCatalog.map((task) => {
                const checked = doneTasks.includes(task.id);
                return (
                  <label
                    key={task.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-xs font-medium transition ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                        : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleTask(task.id)}
                      className="mt-0.5 h-4 w-4 accent-emerald-600"
                    />
                    <span>
                      <strong className="text-amber-700 tabular-nums">
                        [{isAr ? `ج${task.partNum}` : `P${task.partNum}`}]
                      </strong>{' '}
                      {isAr ? task.textAr : task.textEn}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== PART 1: CORE SYSTEM ==================== */}
      {activePart === 1 && (
        <div className="space-y-6">
          {/* Interactive Value Equation Calculator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">
              {isAr ? 'حاسبة معادلة القيمة ($100M Value Equation)' : 'Interactive $100M Value Equation Simulator'}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                <div className="flex justify-between text-xs font-semibold text-emerald-900">
                  <span>{isAr ? 'قوة الحلم (Dream Outcome)' : 'Dream Outcome'}</span>
                  <span className="tabular-nums">{valOutcome}/10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={valOutcome}
                  onChange={(e) => setValOutcome(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600"
                />
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                <div className="flex justify-between text-xs font-semibold text-emerald-900">
                  <span>{isAr ? 'نسبة الثقة (Certainty)' : 'Perceived Likelihood'}</span>
                  <span className="tabular-nums">{valCertainty}/10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={valCertainty}
                  onChange={(e) => setValCertainty(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600"
                />
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3">
                <div className="flex justify-between text-xs font-semibold text-rose-900">
                  <span>{isAr ? 'فترة الانتظار (Time Delay)' : 'Time Delay (Lower = Better)'}</span>
                  <span className="tabular-nums">{valDelay}/10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={valDelay}
                  onChange={(e) => setValDelay(Number(e.target.value))}
                  className="mt-2 w-full accent-rose-600"
                />
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3">
                <div className="flex justify-between text-xs font-semibold text-rose-900">
                  <span>{isAr ? 'التعب والتضحية (Effort)' : 'Effort & Sacrifice'}</span>
                  <span className="tabular-nums">{valEffort}/10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={valEffort}
                  onChange={(e) => setValEffort(Number(e.target.value))}
                  className="mt-2 w-full accent-rose-600"
                />
              </div>
            </div>
            <div className="mt-4 flex flex-col items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:flex-row">
              <div className="text-sm font-semibold text-slate-800">
                {isAr
                  ? 'درجة جاذبية العرض الحالية = (الحلم × الثقة) ÷ (الانتظار × التعب)'
                  : 'Offer Score = (Dream Outcome × Likelihood) ÷ (Time Delay × Effort)'}
              </div>
              <div className="text-2xl font-bold tabular-nums text-amber-800">
                {((valOutcome * valCertainty) / Math.max(1, valDelay * valEffort)).toFixed(2)} pts
              </div>
            </div>
          </div>

          {/* C.L.O.S.E.R. Framework + Triple A */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">
                {isAr ? 'بروتوكول C.L.O.S.E.R. خطوة بخطوة' : 'C.L.O.S.E.R. Sales Script Framework'}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {part1CloserSteps.map((s, idx) => (
                  <button
                    key={s.letter}
                    type="button"
                    onClick={() => setCloserIdx(idx)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                      closerIdx === idx ? 'bg-amber-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {s.letter} · {isAr ? s.nameAr : s.nameEn}
                  </button>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-amber-700">
                  {isAr ? part1CloserSteps[closerIdx].phaseAr : part1CloserSteps[closerIdx].phaseEn}
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {isAr ? part1CloserSteps[closerIdx].goalAr : part1CloserSteps[closerIdx].goalEn}
                </p>
                <p className="mt-2 rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800">
                  {isAr ? part1CloserSteps[closerIdx].scriptAr : part1CloserSteps[closerIdx].scriptEn}
                </p>
                <button
                  type="button"
                  onClick={() => copyText(isAr ? part1CloserSteps[closerIdx].scriptAr : part1CloserSteps[closerIdx].scriptEn)}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:underline"
                >
                  <ClipboardCopy className="h-3.5 w-3.5" />
                  {isAr ? 'نسخ السكريبت' : 'Copy Script'}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">
                {isAr ? 'تفكيك الاعتراضات (Triple A Matrix)' : 'Triple A Objection Crushers'}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {part1ObjectionsData.map((o) => (
                  <button
                    key={o.key}
                    type="button"
                    onClick={() => setObjKey(o.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      objKey === o.key ? 'bg-rose-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {isAr ? o.labelAr : o.labelEn}
                  </button>
                ))}
              </div>
              {(() => {
                const cur = part1ObjectionsData.find((o) => o.key === objKey) || part1ObjectionsData[0];
                const fullTxt = `${isAr ? cur.ackAr : cur.ackEn}\n${isAr ? cur.assocAr : cur.assocEn}\n${isAr ? cur.askAr : cur.askEn}`;
                return (
                  <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                    <div className="font-bold text-rose-700">{isAr ? cur.titleAr : cur.titleEn}</div>
                    <div className="text-slate-600">{isAr ? cur.rootAr : cur.rootEn}</div>
                    <p className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-800">
                      <strong>Acknowledge:</strong> {isAr ? cur.ackAr : cur.ackEn}
                    </p>
                    <p className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-800">
                      <strong>Associate/Isolate:</strong> {isAr ? cur.assocAr : cur.assocEn}
                    </p>
                    <p className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-800">
                      <strong>Ask:</strong> {isAr ? cur.askAr : cur.askEn}
                    </p>
                    <button
                      type="button"
                      onClick={() => copyText(fullTxt)}
                      className="inline-flex items-center gap-1.5 font-semibold text-amber-700 hover:underline"
                    >
                      <ClipboardCopy className="h-3.5 w-3.5" />
                      {isAr ? 'نسخ الرد الكامل' : 'Copy Full Rebuttal'}
                    </button>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Core Four & Money Models */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'قنوات جلب العملاء الأربعة (Core Four)' : 'The Core Four Lead Channels'}</h3>
              <div className="mt-3 space-y-2.5">
                {part1CoreFour.map((c) => (
                  <div key={c.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-xs font-semibold text-sky-700">{isAr ? c.badgeAr : c.badgeEn}</div>
                    <div className="text-sm font-bold text-slate-900">{isAr ? c.titleAr : c.titleEn}</div>
                    <p className="mt-1 text-xs text-slate-600">{isAr ? c.descAr : c.descEn}</p>
                    <p className="mt-1 text-xs font-semibold text-emerald-800">
                      {isAr ? c.ruleTitleAr : c.ruleTitleEn}: {isAr ? c.ruleBodyAr : c.ruleBodyEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'نماذج استرداد الكاش (Money Models)' : '$100M Money Model Sequence'}</h3>
              <div className="mt-3 space-y-2.5">
                {part1MoneyModels.map((m) => (
                  <div key={m.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div className="text-xs font-semibold text-amber-700">{isAr ? m.badgeAr : m.badgeEn}</div>
                    <div className="text-sm font-bold text-slate-900">{isAr ? m.titleAr : m.titleEn}</div>
                    <p className="mt-1 text-xs text-slate-600">{isAr ? m.descAr : m.descEn}</p>
                    <p className="mt-1 text-xs font-semibold text-slate-800">
                      {isAr ? m.exampleTitleAr : m.exampleTitleEn}: {isAr ? m.exampleBodyAr : m.exampleBodyEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Glossary + Quiz */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'مصطلحات المحاضرة العملية' : 'Core Terminology Decoder'}</h3>
              <div className="mt-3 space-y-2">
                {part1VideoTerms.map((t) => (
                  <div key={t.term} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                    <div className="font-bold text-slate-900">{t.term}</div>
                    <div className="mt-0.5 text-slate-600">{isAr ? t.meaningAr : t.meaningEn}</div>
                    <div className="mt-1 font-semibold text-emerald-800">{isAr ? t.actionAr : t.actionEn}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'اختبار استيعاب الجزء الأول' : 'Part 1 Mastery Quiz'}</h3>
              <div className="mt-3 space-y-4">
                {part1QuizQuestions.map((q) => {
                  const chosen = quizAnswers[q.id];
                  const opts = isAr ? q.optionsAr : q.optionsEn;
                  return (
                    <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                      <div className="font-bold text-slate-900">{isAr ? q.questionAr : q.questionEn}</div>
                      <div className="mt-2 space-y-1.5">
                        {opts.map((opt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setQuizAnswers((p) => ({ ...p, [q.id]: idx }))}
                            className={`block w-full rounded-lg border p-2 text-start font-medium ${
                              chosen === idx
                                ? idx === q.correctIdx
                                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                                  : 'border-rose-300 bg-rose-50 text-rose-900'
                                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {chosen !== undefined && (
                        <p className="mt-2 font-semibold text-amber-800">
                          {isAr ? q.explanationAr : q.explanationEn}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== PART 2: 4 INDUSTRY TRANSFORMATIONS ==================== */}
      {activePart === 2 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h3 className="text-lg font-bold text-slate-900">
            {isAr ? 'تطبيق المعادلة على 4 قطاعات حقيقية (قبل ← بعد هورموزي)' : '4 Industry Transformations (Commodity vs Grand Slam)'}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {part2IndustryTransforms.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setP2Key(item.key)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold ${
                  p2Key === item.key ? 'bg-amber-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                {isAr ? item.labelAr : item.labelEn}
              </button>
            ))}
          </div>
          {(() => {
            const cur = part2IndustryTransforms.find((i) => i.key === p2Key) || part2IndustryTransforms[0];
            return (
              <div className="mt-5 space-y-4">
                <h4 className="text-base font-bold text-slate-900">{isAr ? cur.titleAr : cur.titleEn}</h4>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4">
                    <div className="text-xs font-bold text-rose-800">{isAr ? 'قبل (حرب الأسعار)' : 'Old Commodity Approach'}</div>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-800">
                      {(isAr ? cur.oldListAr : cur.oldListEn).map((x, i) => (
                        <li key={i}>• {x}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                    <div className="text-xs font-bold text-emerald-800">{isAr ? 'بعد (نظام هورموزي)' : 'Hormozi Grand Slam Pivot'}</div>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-800">
                      {(isAr ? cur.newListAr : cur.newListEn).map((x, i) => (
                        <li key={i}>• {x}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm font-bold text-amber-900">
                  {isAr ? cur.resultAr : cur.resultEn}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ==================== PART 3: MASTERY (HOOKS, CHURN, DIAGNOSTICS) ==================== */}
      {activePart === 3 && (
        <div className="space-y-6">
          {/* 4-Niche Hooks */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">
              {isAr ? 'مختبر الخطّافات القاتلة (80/20 Killer Hooks)' : '4-Niche Killer Hooks Bank'}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {(['clinic', 'ecom', 'service', 'coach'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setP3Niche(k)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
                    p3Niche === k ? 'bg-amber-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {k === 'clinic' && (isAr ? 'عيادات' : 'Clinics')}
                  {k === 'ecom' && (isAr ? 'متاجر إلكترونية' : 'E-Commerce')}
                  {k === 'service' && (isAr ? 'وكالات وخدمات B2B' : 'Agencies / B2B')}
                  {k === 'coach' && (isAr ? 'مدربين وكورسات' : 'Coaches & Courses')}
                </button>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {part3HooksByNiche[p3Niche].map((h, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-amber-700">{isAr ? h.typeAr : h.typeEn}</span>
                    <button
                      type="button"
                      onClick={() => copyText(isAr ? h.ar : h.en)}
                      className="text-xs font-semibold text-slate-600 hover:text-slate-900"
                    >
                      {isAr ? 'نسخ' : 'Copy'}
                    </button>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-slate-900">{isAr ? h.ar : h.en}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Churn LTV Multiplier + Bottleneck Diagnostics */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">
                {isAr ? 'حاسبة مضاعف التسرّب (Churn → LTV)' : 'Churn-to-LTV Multiplier'}
              </h3>
              <div className="mt-4 space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>{isAr ? 'التسرّب الشهري %' : 'Monthly Churn %'}</span>
                    <span className="tabular-nums">{churnMonthlyPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    value={churnMonthlyPct}
                    onChange={(e) => setChurnMonthlyPct(Number(e.target.value))}
                    className="mt-1 w-full accent-rose-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>{isAr ? 'الاشتراك الشهري' : 'Monthly Subscription'}</span>
                    <span className="tabular-nums">{churnTicket.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={15000}
                    step={250}
                    value={churnTicket}
                    onChange={(e) => setChurnTicket(Number(e.target.value))}
                    className="mt-1 w-full accent-amber-600"
                  />
                </div>
              </div>
              {(() => {
                const avgMonths = 1 / Math.max(0.01, churnMonthlyPct / 100);
                const ltv = Math.round(avgMonths * churnTicket);
                const halfMonths = 1 / Math.max(0.01, (churnMonthlyPct / 2) / 100);
                const halfLtv = Math.round(halfMonths * churnTicket);
                return (
                  <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                    <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3">
                      <div className="text-xs text-rose-800">{isAr ? 'LTV بالوضع الحالي' : 'Current LTV'}</div>
                      <div className="mt-1 text-lg font-bold tabular-nums text-rose-900">{ltv.toLocaleString()}</div>
                      <div className="text-xs tabular-nums text-slate-600">{avgMonths.toFixed(1)} mo</div>
                    </div>
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                      <div className="text-xs text-emerald-800">{isAr ? 'لو خفضت التسرّب للنص' : 'If Churn Halved'}</div>
                      <div className="mt-1 text-lg font-bold tabular-nums text-emerald-900">{halfLtv.toLocaleString()}</div>
                      <div className="text-xs tabular-nums text-emerald-700">{halfMonths.toFixed(1)} mo (2x!)</div>
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">
                {isAr ? 'مُشخّص العُقدة الحالية' : 'Bottleneck Diagnostic Matrix'}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {part3BottleneckDiagnostics.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => setDiagKey(d.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      diagKey === d.key ? 'bg-amber-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {isAr ? d.buttonAr : d.buttonEn}
                  </button>
                ))}
              </div>
              {(() => {
                const d = part3BottleneckDiagnostics.find((x) => x.key === diagKey) || part3BottleneckDiagnostics[0];
                return (
                  <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                    <div className="font-bold text-amber-800">{isAr ? d.stageAr : d.stageEn}</div>
                    <p className="text-slate-800">{isAr ? d.fixAr : d.fixEn}</p>
                    <p className="font-semibold text-emerald-800">{isAr ? d.focusAr : d.focusEn}</p>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* ==================== PART 4: PLAYBOOKS & FAST-CASH ==================== */}
      {activePart === 4 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h3 className="text-lg font-bold text-slate-900">
            {isAr ? 'حملات استخراج الكاش السريع (Fast-Cash Scripts)' : 'Fast-Cash WhatsApp & Re-Activation Scripts'}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {part4FastCashScripts.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setFcKey(s.key)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                  fcKey === s.key ? 'bg-amber-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                {isAr ? s.labelAr : s.labelEn}
              </button>
            ))}
          </div>
          {(() => {
            const cur = part4FastCashScripts.find((s) => s.key === fcKey) || part4FastCashScripts[0];
            const txt = isAr ? cur.ar : cur.en;
            return (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900">{isAr ? cur.titleAr : cur.titleEn}</h4>
                  <button
                    type="button"
                    onClick={() => copyText(txt)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <ClipboardCopy className="h-3.5 w-3.5" />
                    {isAr ? 'نسخ الرسالة' : 'Copy Message'}
                  </button>
                </div>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800">{txt}</pre>
              </div>
            );
          })()}
        </div>
      )}

      {/* ==================== PART 5: 10 STAGES & LOST CHAPTERS ==================== */}
      {activePart === 5 && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">
              {isAr ? 'خريطة المراحل العشر ($0 إلى $100M+)' : 'The 10-Stage Wealth Roadmap ($0 → $100M+)'}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {part5TenStages.map((st) => (
                <div key={st.stage} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-800 tabular-nums">
                      {isAr ? `مرحلة ${st.stage}` : `Stage ${st.stage}`} · {isAr ? st.nameAr : st.nameEn}
                    </span>
                    <span className="font-semibold tabular-nums text-emerald-700">{st.revenue}</span>
                  </div>
                  <p className="mt-1.5 font-medium text-slate-900">{isAr ? st.focusAr : st.focusEn}</p>
                  <p className="mt-1 text-rose-700">
                    {isAr ? 'الفخ:' : 'Trap:'} {isAr ? st.trapAr : st.trapEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">{isAr ? 'الفصول المفقودة (4 قوانين)' : '4 Lost Chapters Playbook'}</h3>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {part5LostChapters.map((lc) => (
                <div key={lc.num} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                  <div className="font-bold text-slate-900">
                    {lc.num}. {isAr ? lc.titleAr : lc.titleEn}
                  </div>
                  <p className="mt-1 text-slate-700">{isAr ? lc.summaryAr : lc.summaryEn}</p>
                  <p className="mt-1.5 font-semibold text-emerald-800">{isAr ? lc.actionAr : lc.actionEn}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== PART 6: CEO OPS, PAY PLAN & EXIT ==================== */}
      {activePart === 6 && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">
              {isAr ? 'حاسبة مرتب وعمولة المندوب الآمنة' : 'Safe Rep Comp Calculator (Per-Show + Cash)'}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">{isAr ? 'المرتب الثابت' : 'Base Salary'}</span>
                <input type="number" value={repBase} onChange={(e) => setRepBase(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">{isAr ? 'حافز لكل حضور' : 'Per-Show Bonus'}</span>
                <input type="number" value={repShowPay} onChange={(e) => setRepShowPay(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">{isAr ? 'مكالمات حضرت' : 'Shows Count'}</span>
                <input type="number" value={repShows} onChange={(e) => setRepShows(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700">{isAr ? 'نسبة من الكاش %' : 'Cash % Comm'}</span>
                <input type="number" value={repCashPct} onChange={(e) => setRepCashPct(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
              </label>
              <label className="col-span-2 space-y-1">
                <span className="font-semibold text-slate-700">{isAr ? 'إجمالي الكاش المحصل' : 'Cash Collected'}</span>
                <input type="number" value={repCashClosed} onChange={(e) => setRepCashClosed(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
              </label>
            </div>
            {(() => {
              const repPay = repBase + repShowPay * repShows + Math.round((repCashClosed * repCashPct) / 100);
              const costPct = repCashClosed > 0 ? ((repPay / repCashClosed) * 100).toFixed(1) : '0';
              return (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs">
                  <div className="font-bold text-emerald-950 tabular-nums">
                    {isAr ? 'إجمالي دخل المندوب:' : 'Total Rep Pay:'} {repPay.toLocaleString()} ({costPct}% of Cash)
                  </div>
                  <div className="mt-1 text-slate-700">
                    {Number(costPct) <= 20
                      ? isAr
                        ? 'آمن تماماً — تكلفة الاستحواذ تحمي هامش الـ EBITDA!'
                        : 'Margin-safe — Acquisition pay preserves healthy EBITDA!'
                      : isAr
                        ? 'تحذير: النسبة أعلى من 20% من الكاش — راجع الكاش المحصل أو الثابت.'
                        : 'Warning: Payout exceeds 20% of cash collected — tighten show/close floor.'}
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">
              {isAr ? 'حاسبة تقييم التخارج (EBITDA × Multiple)' : 'EBITDA Exit Valuation Calculator'}
            </h3>
            <div className="mt-4 space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold text-slate-700">{isAr ? 'صافي الربح السنوي EBITDA' : 'Annual Net Profit (EBITDA)'}</span>
                <input type="number" value={exitEbitda} onChange={(e) => setExitEbitda(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
              </label>
              <div>
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>{isAr ? 'معامل البيع (بناءً على SOPs والاستقلالية)' : 'Valuation Multiple'}</span>
                  <span className="tabular-nums">{exitMult}x</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={10}
                  step={0.5}
                  value={exitMult}
                  onChange={(e) => setExitMult(Number(e.target.value))}
                  className="mt-1 w-full accent-amber-600"
                />
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-center">
                <div className="text-slate-600">{isAr ? 'قيمة شركتك عند البيع' : 'Estimated Exit Valuation'}</div>
                <div className="mt-1 text-2xl font-bold tabular-nums text-amber-800">
                  {Math.round(exitEbitda * exitMult).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== PART 7: PRECISION OPS (VSL, DM, PRICING, KEEP/FIRE) ==================== */}
      {activePart === 7 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* VSL 7-Step */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'قوالب الـ VSL السباعية' : '7-Step High-Density VSL Templates'}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {part7VslTemplates.map((v) => (
                  <button
                    key={v.key}
                    type="button"
                    onClick={() => setVslKey(v.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      vslKey === v.key ? 'bg-amber-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {isAr ? v.labelAr : v.labelEn}
                  </button>
                ))}
              </div>
              {(() => {
                const v = part7VslTemplates.find((x) => x.key === vslKey) || part7VslTemplates[0];
                const txt = isAr ? v.ar : v.en;
                return (
                  <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                    <pre className="whitespace-pre-wrap font-sans leading-relaxed text-slate-800">{txt}</pre>
                    <button type="button" onClick={() => copyText(txt)} className="mt-2 font-semibold text-amber-700 hover:underline">
                      {isAr ? 'نسخ السكريبت' : 'Copy VSL'}
                    </button>
                  </div>
                );
              })()}
            </div>

            {/* DM Setting */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'ردود الواتساب والشات (DM Setting)' : 'DM Setting Playbooks'}</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {part7DmScenarios.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => setDmKey(d.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      dmKey === d.key ? 'bg-sky-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {isAr ? d.labelAr : d.labelEn}
                  </button>
                ))}
              </div>
              {(() => {
                const d = part7DmScenarios.find((x) => x.key === dmKey) || part7DmScenarios[0];
                const txt = isAr ? d.ar : d.en;
                return (
                  <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                    <pre className="whitespace-pre-wrap font-sans leading-relaxed text-slate-800">{txt}</pre>
                    <button type="button" onClick={() => copyText(txt)} className="mt-2 font-semibold text-sky-700 hover:underline">
                      {isAr ? 'نسخ الرد' : 'Copy Reply'}
                    </button>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Micro-Pricing Simulator + Leila Keep/Fire */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">
                {isAr ? 'حيل التسعير المجهرية (زيادة الربح بدون ليدز جدد)' : 'Micro-Pricing Revenue Multiplier'}
              </h3>
              <div className="mt-3 space-y-2">
                {part7MicroPricingPlays.map((p) => {
                  const active = microChecks.includes(p.id);
                  return (
                    <label key={p.id} className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() =>
                          setMicroChecks((prev) => (prev.includes(p.id) ? prev.filter((x) => x !== p.id) : [...prev, p.id]))
                        }
                        className="mt-0.5 h-4 w-4 accent-emerald-600"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between font-bold text-slate-900">
                          <span>{isAr ? p.titleAr : p.titleEn}</span>
                          <span className="tabular-nums text-emerald-700">+{p.pct}%</span>
                        </div>
                        <p className="mt-0.5 text-slate-600">{isAr ? p.descAr : p.descEn}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
              <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-center text-sm font-bold tabular-nums text-emerald-900">
                {isAr ? 'إجمالي الزيادة المركبة في الدخل:' : 'Combined Net Cash Lift:'} +
                {part7MicroPricingPlays
                  .filter((p) => microChecks.includes(p.id))
                  .reduce((a, b) => a + b.pct, 0)
                  .toFixed(1)}
                %
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'مصفوفة ليلى هورموزي: إبقاء أم فصل؟' : 'Leila Hormozi Keep / Fire Matrix'}</h3>
              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-semibold">
                    <span>{isAr ? 'المهارة والنتائج (Skill / Quota)' : 'Skill / Output'}</span>
                    <span className="tabular-nums">{keepSkill}/10</span>
                  </div>
                  <input type="range" min={1} max={10} value={keepSkill} onChange={(e) => setKeepSkill(Number(e.target.value))} className="w-full accent-sky-600" />
                </div>
                <div>
                  <div className="flex justify-between font-semibold">
                    <span>{isAr ? 'القيم والثقافة والأخلاق (Character / Culture)' : 'Culture & Values'}</span>
                    <span className="tabular-nums">{keepCulture}/10</span>
                  </div>
                  <input type="range" min={1} max={10} value={keepCulture} onChange={(e) => setKeepCulture(Number(e.target.value))} className="w-full accent-emerald-600" />
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm font-bold text-slate-900">
                  {keepCulture < 6
                    ? isAr
                      ? 'القرار: فصل فوري! كسر القيم يُسمم الفريق حتى لو أرقامه عالية.'
                      : 'VERDICT: FIRE IMMEDIATELY. Character flaws poison the whole team regardless of numbers.'
                    : keepSkill >= 7
                      ? isAr
                        ? 'القرار: ترقية وحفاظ كامل (A-Player — ارفع عمولته وسقفه).'
                        : 'VERDICT: KEEP & PROMOTE (A-Player — Protect and give upside).'
                      : isAr
                        ? 'القرار: تدريب مكثف 14 يوم — قيمه عالية والمهارة تتعلم!'
                        : 'VERDICT: COACH 14 DAYS — High culture fit; skills are trainable!'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== PART 8: WATERFALL, HEADLINES, DEAL AUDIT ==================== */}
      {activePart === 8 && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">
              {isAr ? 'اختبار العناوين المغناطيسية (GETS > DOES)' : 'GETS > DOES Headline Comparator'}
            </h3>
            <div className="mt-3 flex gap-2">
              {(['agency', 'fitness', 'saas'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setHlKey(k)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    hlKey === k ? 'bg-amber-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {isAr ? part8Headlines[k].labelAr : part8Headlines[k].labelEn}
                </button>
              ))}
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3">
                <strong className="text-rose-800">{isAr ? 'ضعيف (يصف ما تفعله):' : 'Weak (DOES):'}</strong>
                <p className="mt-1 text-slate-800">{isAr ? part8Headlines[hlKey].badAr : part8Headlines[hlKey].badEn}</p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                <strong className="text-emerald-800">{isAr ? 'قاتل (يصف ما يحصل عليه العميل):' : 'Killer (GETS):'}</strong>
                <p className="mt-1 font-semibold text-slate-900">{isAr ? part8Headlines[hlKey].goodAr : part8Headlines[hlKey].goodEn}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">
              {isAr ? 'فحص جاهزية الشراكة والاستحواذ (100 نقطة)' : 'Deal Readiness 100-Point Audit'}
            </h3>
            <div className="mt-3 space-y-2">
              {part8DealChecklist.map((c) => (
                <label key={c.id} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                  <input
                    type="checkbox"
                    checked={dealChecks.includes(c.id)}
                    onChange={() =>
                      setDealChecks((p) => (p.includes(c.id) ? p.filter((x) => x !== c.id) : [...p, c.id]))
                    }
                    className="h-4 w-4 accent-emerald-600"
                  />
                  <span className="flex-1 text-slate-800">{isAr ? c.textAr : c.textEn}</span>
                  <span className="font-bold tabular-nums text-amber-700">{c.pts} pts</span>
                </label>
              ))}
            </div>
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center text-sm font-bold tabular-nums text-slate-900">
              {isAr ? 'الدرجة الحالية:' : 'Audit Score:'}{' '}
              {part8DealChecklist.filter((c) => dealChecks.includes(c.id)).reduce((a, b) => a + b.pts, 0)} / 100
            </div>
          </div>
        </div>
      )}

      {/* ==================== PART 9: SPCL, THERMOSTAT, LANDMINES ==================== */}
      {activePart === 9 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'مصفوفة النفوذ (SPCL Influence)' : 'The SPCL Influence Matrix'}</h3>
              <div className="mt-3 space-y-2.5">
                {part9SpclPillars.map((s) => (
                  <div key={s.code} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                    <div className="font-bold text-amber-800">
                      {s.code} — {isAr ? s.titleAr : s.titleEn}
                    </div>
                    <p className="mt-1 text-slate-700">{isAr ? s.descAr : s.descEn}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'ترموستات التقفيل والتسعير' : 'Close-Rate Pricing Thermostat'}</h3>
              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-semibold">
                    <span>{isAr ? 'نسبة تقفيل المكالمات %' : 'Current Close Rate %'}</span>
                    <span className="tabular-nums">{closeRateInput}%</span>
                  </div>
                  <input type="range" min={5} max={95} value={closeRateInput} onChange={(e) => setCloseRateInput(Number(e.target.value))} className="w-full accent-amber-600" />
                </div>
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-700">{isAr ? 'سعرك الحالي' : 'Current Ticket'}</span>
                  <input type="number" value={curPriceInput} onChange={(e) => setCurPriceInput(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
                </label>
                {(() => {
                  const mult = closeRateInput >= 80 ? 3.5 : closeRateInput >= 60 ? 2.5 : closeRateInput >= 40 ? 1.5 : 1;
                  return (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm font-bold text-amber-950">
                      <div className="tabular-nums">
                        {isAr ? `المضاعف الموصى به: ${mult}x → السعر الجديد:` : `Recommended Multiple: ${mult}x → Target:`}{' '}
                        {Math.round(curPriceInput * mult).toLocaleString()}
                      </div>
                      <p className="mt-1 text-xs font-medium text-slate-700">
                        {closeRateInput >= 60
                          ? isAr
                            ? 'تبيع بسهولة زائدة — أنت تترك أرباحاً ضخمة على الطاولة!'
                            : 'Closing too easily — you are visibly underpriced!'
                          : closeRateInput >= 40
                            ? isAr
                              ? 'منطقة مثالية — جرّب رفع 50% مع إضافة بونص واحد.'
                              : 'Healthy sweet spot — test +50% with an added bonus.'
                            : isAr
                              ? 'ركّز على C.L.O.S.E.R. وإثبات القيمة قبل رفع السعر.'
                              : 'Sharpen C.L.O.S.E.R. and proof stack before raising price.'}
                      </p>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">{isAr ? '6 ألغام تقتل المبتدئ وترياقها (اضغط للكشف)' : '6 Mindset Landmines & Antidotes'}</h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {part9Landmines.map((l) => {
                const open = revealedLandmines.includes(l.id);
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() =>
                      setRevealedLandmines((p) => (p.includes(l.id) ? p.filter((x) => x !== l.id) : [...p, l.id]))
                    }
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-start transition hover:border-amber-300"
                  >
                    <div className="text-xs font-bold text-rose-800">{isAr ? l.labelAr : l.labelEn}</div>
                    {open ? (
                      <p className="mt-2 rounded-lg border border-emerald-200 bg-emerald-50/70 p-2 text-xs font-semibold text-emerald-900">
                        {isAr ? l.antidoteAr : l.antidoteEn}
                      </p>
                    ) : (
                      <span className="mt-1 inline-block text-xs text-slate-500">
                        {isAr ? 'اضغط لكشف الترياق...' : 'Click to reveal antidote...'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== PART 10: TURNAROUNDS & BEAR/BASE/BULL ==================== */}
      {activePart === 10 && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">{isAr ? '5 إنقاذات حقيقية من محفظة هورموزي' : '5 Live Portfolio Turnarounds'}</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {part10Turnarounds.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setP10Key(t.key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    p10Key === t.key ? 'bg-amber-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {isAr ? t.labelAr : t.labelEn}
                </button>
              ))}
            </div>
            {(() => {
              const t = part10Turnarounds.find((x) => x.key === p10Key) || part10Turnarounds[0];
              return (
                <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                  <div className="font-bold text-slate-900">{isAr ? t.titleAr : t.titleEn}</div>
                  <p className="text-rose-800">{isAr ? t.stuckAr : t.stuckEn}</p>
                  <p className="text-slate-800">{isAr ? t.fixAr : t.fixEn}</p>
                  <p className="font-bold text-emerald-800">{isAr ? t.resAr : t.resEn}</p>
                </div>
              );
            })()}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">{isAr ? 'اختبار قرار الاستثمار (Bear / Base / Bull)' : 'Bear / Base / Bull Financial Filter'}</h3>
            <div className="mt-4 space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold text-rose-700">{isAr ? 'أسوأ سيناريو (Bear Net)' : 'Bear Scenario Net'}</span>
                <input type="number" value={bearGain} onChange={(e) => setBearGain(Number(e.target.value))} className="w-full rounded-lg border border-rose-200 bg-rose-50/40 p-2 tabular-nums" />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-amber-700">{isAr ? 'السيناريو الطبيعي (Base Net)' : 'Base Scenario Net'}</span>
                <input type="number" value={baseGain} onChange={(e) => setBaseGain(Number(e.target.value))} className="w-full rounded-lg border border-amber-200 bg-amber-50/40 p-2 tabular-nums" />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-emerald-700">{isAr ? 'أفضل سيناريو (Bull Net)' : 'Bull Scenario Net'}</span>
                <input type="number" value={bullGain} onChange={(e) => setBullGain(Number(e.target.value))} className="w-full rounded-lg border border-emerald-200 bg-emerald-50/40 p-2 tabular-nums" />
              </label>
              {(() => {
                const ev = Math.round(bearGain * 0.25 + baseGain * 0.5 + bullGain * 0.25);
                return (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center font-bold tabular-nums text-slate-900">
                    {isAr ? 'العائد المتوقع الموزون:' : 'Probability-Weighted EV:'} {ev.toLocaleString()} —{' '}
                    {bearGain >= -15000 && baseGain > 0
                      ? isAr
                        ? 'موافقة! المخاطرة محمية في Bear وBase.'
                        : 'GREEN LIGHT — Protected downside with healthy Base EV.'
                      : isAr
                        ? 'ارفض المصروف! العائد الأساسي أو أسوأ سيناريو خطر جداً.'
                        : 'REJECT — Downside risk or Base return fails threshold.'}
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* ==================== PART 11: 12 CASE STUDIES, ICE, ANCHOR, INVERSIONS ==================== */}
      {activePart === 11 && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-slate-900">
                {isAr ? '12 دراسة حالة حقيقية متعددة الصناعات' : '12 Multi-Industry Turnaround Case Studies'}
              </h3>
              <div className="flex gap-1.5">
                {(['all', 'local', 'b2b', 'ecom'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setCsFilter(f)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      csFilter === f ? 'bg-amber-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {f === 'all' && (isAr ? 'الكل (12)' : 'All (12)')}
                    {f === 'local' && (isAr ? 'محلي وعيادات' : 'Local / Clinics')}
                    {f === 'b2b' && (isAr ? 'خدمات B2B' : 'B2B / Agencies')}
                    {f === 'ecom' && (isAr ? 'تجارة وتقنية' : 'E-Com / Tech')}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {part11CaseStudies
                .filter((c) => csFilter === 'all' || c.cat === csFilter)
                .map((cs) => (
                  <div key={cs.num} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                    <div className="font-semibold text-amber-700">
                      #{cs.num} · {isAr ? cs.catNameAr : cs.catNameEn}
                    </div>
                    <h4 className="mt-1 text-sm font-bold text-slate-900">{isAr ? cs.titleAr : cs.titleEn}</h4>
                    <p className="mt-1.5 text-rose-800">{isAr ? cs.beforeAr : cs.beforeEn}</p>
                    <p className="mt-1 text-slate-800">{isAr ? cs.pivotAr : cs.pivotEn}</p>
                    <p className="mt-1 font-bold text-emerald-800">{isAr ? cs.afterAr : cs.afterEn}</p>
                  </div>
                ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* ICE Evaluator + Anchor Above Target */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">
                {isAr ? 'تقييم فكرة جديدة بمعيار ICE + نظام Anchor Above Target' : 'ICE Idea Evaluator + Anchor Above Target'}
              </h3>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <label className="space-y-1">
                  <span className="font-semibold">Impact</span>
                  <input type="number" min={1} max={10} value={iceI} onChange={(e) => setIceI(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Confidence</span>
                  <input type="number" min={1} max={10} value={iceC} onChange={(e) => setIceC(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Ease</span>
                  <input type="number" min={1} max={10} value={iceE} onChange={(e) => setIceE(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
                </label>
              </div>
              <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-xs font-semibold text-amber-900 tabular-nums">
                ICE = {((iceI + iceC + iceE) / 3).toFixed(1)} / 10 ·{' '}
                {isAr ? 'توقع هبوط -20% مؤقت أول 3 أسابيع بعد التغيير!' : 'Budget a temporary -20% execution dip for 3 weeks after rollout!'}
              </div>
              <div className="mt-4 border-t border-slate-200 pt-3 text-xs">
                <label className="block space-y-1">
                  <span className="font-semibold">{isAr ? 'سعرك المستهدف (Target Price)' : 'Your Target Cash Price'}</span>
                  <input type="number" value={anchorTarget} onChange={(e) => setAnchorTarget(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
                </label>
                <div className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 font-medium text-emerald-950 tabular-nums">
                  {isAr
                    ? `قول للعميل: "الباقة بالتقسيط بـ ${Math.round(anchorTarget * 1.45).toLocaleString()} (دفعتين × ${Math.round((anchorTarget * 1.45) / 2).toLocaleString()}).. ولو حابب تخلص كاش النهاردة بتاخدها بـ ${anchorTarget.toLocaleString()} بس!"`
                    : `Say: "Standard 2-pay plan is ${Math.round(anchorTarget * 1.45).toLocaleString()} (${Math.round((anchorTarget * 1.45) / 2).toLocaleString()} × 2)—or settle in full today for ${anchorTarget.toLocaleString()}!"`}
                </div>
              </div>
            </div>

            {/* 8 Inversion Flip Cards */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? '8 بطاقات قلب العقلية (الهاوي vs المؤسسي)' : '8 Poor vs Institutional Mindset Flips'}</h3>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {part11Inversions.map((inv) => {
                  const flipped = flippedInversions.includes(inv.id);
                  return (
                    <button
                      key={inv.id}
                      type="button"
                      onClick={() =>
                        setFlippedInversions((p) => (p.includes(inv.id) ? p.filter((x) => x !== inv.id) : [...p, inv.id]))
                      }
                      className={`rounded-xl border p-3 text-start text-xs transition ${
                        flipped
                          ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                          : 'border-rose-200 bg-rose-50/60 text-rose-950'
                      }`}
                    >
                      <div className="font-bold">
                        #{inv.id} {flipped ? (isAr ? 'المؤسسي ($100M)' : 'Institutional') : isAr ? 'الهاوي' : 'Amateur'}
                      </div>
                      <p className="mt-1">{flipped ? (isAr ? inv.richAr : inv.richEn) : isAr ? inv.poorAr : inv.poorEn}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== PART 12: GRAND FINALE ==================== */}
      {activePart === 12 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* COI Calculator */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'حاسبة ثمن عدم التحرك (Cost of Inaction)' : 'Cost of Inaction Calculator'}</h3>
              <div className="mt-3 space-y-3 text-xs">
                <label className="block space-y-1">
                  <span className="font-semibold">{isAr ? 'خسارة العميل الشهرية لو محلكش مشكلته' : 'Client Monthly Bleed Without Solution'}</span>
                  <input type="number" value={coiMonthlyBleed} onChange={(e) => setCoiMonthlyBleed(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold">{isAr ? 'سعر عرضك' : 'Your Offer Price'}</span>
                  <input type="number" value={coiOfferPrice} onChange={(e) => setCoiOfferPrice(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
                </label>
                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 font-bold tabular-nums text-rose-950">
                  {isAr
                    ? `العميل بيخسر ${(coiMonthlyBleed * 12).toLocaleString()} في السنة لو استنى! سعرك (${coiOfferPrice.toLocaleString()}) مجرد ${(coiOfferPrice / Math.max(1, coiMonthlyBleed)).toFixed(1)} شهر من نزيفه الحالي.`
                    : `Waiting bleeds ${(coiMonthlyBleed * 12).toLocaleString()}/year! Your ${coiOfferPrice.toLocaleString()} fee equals just ${(coiOfferPrice / Math.max(1, coiMonthlyBleed)).toFixed(1)} months of their current leak.`}
                </div>
              </div>
            </div>

            {/* M.A.G.I.C. Offer Architect */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'مُصمّم الاسم المغناطيسي (M.A.G.I.C.)' : 'M.A.G.I.C. Offer Naming Architect'}</h3>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <input value={magicAvatar} onChange={(e) => setMagicAvatar(e.target.value)} placeholder="Avatar" className="rounded-lg border border-slate-200 bg-slate-50 p-2" />
                <input value={magicGoal} onChange={(e) => setMagicGoal(e.target.value)} placeholder="Goal" className="rounded-lg border border-slate-200 bg-slate-50 p-2" />
                <input type="number" value={magicDays} onChange={(e) => setMagicDays(Number(e.target.value))} placeholder="Days" className="rounded-lg border border-slate-200 bg-slate-50 p-2 tabular-nums" />
              </div>
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm font-bold text-amber-950">
                {isAr
                  ? `بروتوكول ${magicAvatar} للوصول إلى ${magicGoal} خلال ${magicDays} يوماً فقط (أو نستمر معك مجاناً 100%)`
                  : `The ${magicDays}-Day ${magicAvatar} Growth Protocol: ${magicGoal} Guaranteed`}
              </div>
            </div>
          </div>

          {/* Searchable 16-Crisis Solver */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-bold text-slate-900">{isAr ? 'كاشف أزمات الأعمال الفوري (16 أزمة وحلها)' : 'Instant 16-Crisis Business Solver'}</h3>
              <input
                value={crisisSearch}
                onChange={(e) => setCrisisSearch(e.target.value)}
                placeholder={isAr ? 'ابحث (بكام، تسرّب، موظفين، شريك...)' : 'Filter crises (churn, price, ads, partner...)'}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
              />
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {part12Crises
                .filter((c) => {
                  const q = crisisSearch.trim().toLowerCase();
                  if (!q) return true;
                  return (
                    c.titleAr.toLowerCase().includes(q) ||
                    c.titleEn.toLowerCase().includes(q) ||
                    c.tags.toLowerCase().includes(q) ||
                    c.fixAr.toLowerCase().includes(q)
                  );
                })
                .map((c) => (
                  <div key={c.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>{isAr ? c.titleAr : c.titleEn}</span>
                      <span className="text-amber-700">{isAr ? c.partAr : c.partEn}</span>
                    </div>
                    <p className="mt-1.5 text-slate-700">{isAr ? c.fixAr : c.fixEn}</p>
                  </div>
                ))}
            </div>
          </div>

          {/* 10 Immutable Commandments */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900">{isAr ? 'الوصايا العشر الخالدة' : 'The 10 Immutable Hormozi Laws'}</h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {part12Commandments.map((cmd) => (
                <div key={cmd.lawNum} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                  <div className="font-bold text-amber-800">
                    {cmd.lawNum} · {isAr ? cmd.titleAr : cmd.titleEn}
                  </div>
                  <p className="mt-1 text-slate-700">{isAr ? cmd.bodyAr : cmd.bodyEn}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Persistent 100-Day Rule of 100 Tracker Grid */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {isAr ? 'شبكة الـ 100 يوم (Rule of 100 Execution Grid)' : '100-Day Rule-of-100 Consistency Grid'}
              </h3>
              <span className="text-sm font-bold tabular-nums text-emerald-700">
                {rule100Done.length} / 100 {isAr ? 'يوم' : 'Days'}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-10 gap-1.5">
              {Array.from({ length: 100 }, (_, i) => i + 1).map((day) => {
                const done = rule100Done.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleRule100Day(day)}
                    className={`rounded-lg border py-2 text-xs font-bold tabular-nums transition ${
                      done
                        ? 'border-emerald-300 bg-emerald-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-amber-50'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Session Personal Notes per Active Part */}
      {activePart > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <label className="block text-sm font-bold text-slate-900">
            {isAr ? `ملاحظاتك وتطبيقك الشخصي للجزء ${activePart} (تُحفظ تلقائياً)` : `Personal Action Notes for Part ${activePart} (Auto-saved)`}
          </label>
          <textarea
            rows={3}
            value={partNotes[activePart] || ''}
            onChange={(e) => updateNote(activePart, e.target.value)}
            placeholder={isAr ? 'اكتب أهم قرار أو تعديل هتطبقه في مشروعك النهاردة...' : 'Write one concrete move you will execute today...'}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
          />
        </section>
      )}

      <LessonMentalDrillStudio
        unitKey={activePart === 0 ? 'hormozi-hub' : `hormozi-part-${activePart}`}
        lang={lang}
      />
    </div>
  );
};
