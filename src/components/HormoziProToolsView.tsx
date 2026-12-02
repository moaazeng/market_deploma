import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  Award,
  BarChart3,
  Bot,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileSpreadsheet,
  Flame,
  Monitor,
  Radar,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Swords,
  Trash2,
} from 'lucide-react';
import { Language } from '../types';
import type { FunnelLogEntry } from '../types/hormozi';
import {
  aiMethodsVaultData,
  animeCore8020Rules,
  animeFourSystems,
  animeHeroMilestones,
  animePlaybookCards,
  animeTenCommandments,
  animeTenLadder,
  competitorRadarAxes,
  pitchDeckPresets,
  roleplayArenaScenarios,
  tycoon12MonthEvents,
} from '../data/hormoziToolsAndVenturesData';

interface Props {
  lang: Language;
}

type ToolTabId =
  | 'infographic'
  | 'prompt-vault'
  | 'roleplay'
  | 'pitch-deck'
  | 'war-room'
  | 'tycoon'
  | 'radar';

interface SavedVaultEntry {
  id: string;
  title: string;
  methodId: string;
  notes: string;
  compiledPrompt: string;
  createdAt: string;
}

const STORAGE_CONTEXT_KEY = 'sc_hormozi_biz_ctx_v1';
const STORAGE_METHOD_NOTES_KEY = 'sc_hormozi_method_notes_v1';
const STORAGE_SAVED_VAULT_KEY = 'sc_hormozi_prompt_vault_v1';
const STORAGE_RP_WINS_KEY = 'sc_hormozi_rp_wins_v1';
const STORAGE_WARROOM_LOGS_KEY = 'sc_hormozi_warroom_logs_v1';

export const HormoziProToolsView: React.FC<Props> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [activeTool, setActiveTool] = useState<ToolTabId>('infographic');
  const [toastMsg, setToastMsg] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 2400);
  };

  const copyText = async (text: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || (isAr ? 'تم النسخ بنجاح' : 'Copied cleanly to clipboard'));
    } catch {
      showToast(isAr ? 'تعذر النسخ التلقائي' : 'Copy unavailable in browser context');
    }
  };

  /* ============================================================================
     TOOL 1: ANIME INFOGRAPHIC SVG REF + DOWNLOAD HANDLER
     ============================================================================ */
  const animeSvgRef = useRef<SVGSVGElement | null>(null);
  const handleDownloadSvg = () => {
    if (!animeSvgRef.current) return;
    const serializer = new XMLSerializer();
    const raw = serializer.serializeToString(animeSvgRef.current);
    const blob = new Blob([raw], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hormozi-sovereign-portrait.svg';
    a.click();
    URL.revokeObjectURL(url);
    showToast(isAr ? 'تم تحميل بورتريه الفيكتور SVG' : 'Downloaded clean vector SVG');
  };

  /* ============================================================================
     TOOL 2: AI PROMPT ARCHITECT & 18-METHOD VAULT (ZERO API KEYS)
     ============================================================================ */
  const [bizCtx, setBizCtx] = useState<{
    niche: string;
    avatar: string;
    offer: string;
    pain: string;
  }>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CONTEXT_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return {
      niche: 'Dental clinic implant packages / B2B advisory',
      avatar: 'Clinic owners / SME CEOs doing 100K–500K EGP/mo',
      offer: 'Done-For-You 30-Day Acquisition & Booking OS (15,000 EGP)',
      pain: 'Paying ads that bring cold price-shoppers who disappear on WhatsApp',
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONTEXT_KEY, JSON.stringify(bizCtx));
    } catch {
      // ignore
    }
  }, [bizCtx]);

  const [methodSearch, setMethodSearch] = useState<string>('');
  const [selectedMethodId, setSelectedMethodId] = useState<string>(aiMethodsVaultData[0].id);

  const [customMethodPrompts, setCustomMethodPrompts] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_METHOD_NOTES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_METHOD_NOTES_KEY, JSON.stringify(customMethodPrompts));
    } catch {
      // ignore
    }
  }, [customMethodPrompts]);

  const [savedVault, setSavedVault] = useState<SavedVaultEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SAVED_VAULT_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_VAULT_KEY, JSON.stringify(savedVault));
    } catch {
      // ignore
    }
  }, [savedVault]);

  const [strategyDraftTitle, setStrategyDraftTitle] = useState<string>('');
  const [strategyDraftBody, setStrategyDraftBody] = useState<string>('');

  const filteredMethods = useMemo(() => {
    const q = methodSearch.trim().toLowerCase();
    if (!q) return aiMethodsVaultData;
    return aiMethodsVaultData.filter((m) =>
      `${m.titleEn} ${m.titleAr} ${m.descEn} ${m.descAr} ${m.partEn}`.toLowerCase().includes(q)
    );
  }, [methodSearch]);

  const activeMethod = useMemo(
    () => aiMethodsVaultData.find((m) => m.id === selectedMethodId) || aiMethodsVaultData[0],
    [selectedMethodId]
  );

  const activeMethodTask =
    customMethodPrompts[activeMethod.id] ?? activeMethod.defaultInput;

  const compiledMetaPrompt = useMemo(() => {
    const role = isAr ? activeMethod.descAr : activeMethod.descEn;
    const instruction = isAr ? activeMethod.instructionAr : activeMethod.instructionEn;
    return isAr
      ? `### الدور المطلوب (Persona & Rules)\n${role}\n\n### سياق مشروعي (101 + 201 Context)\n- المجال: ${bizCtx.niche}\n- العميل المثالي (Avatar): ${bizCtx.avatar}\n- العرض والسعر الحالي: ${bizCtx.offer}\n- أكبر وجع / عقبة: ${bizCtx.pain}\n\n### المدخل المخصص للأداة:\n${activeMethodTask}\n\n### المطلوب تنفيذه الآن بدقة:\n${instruction}`
      : `### System Role & Operating Principles\n${role}\n\n### Business Context (101 + 201)\n- Niche / Industry: ${bizCtx.niche}\n- Dream Avatar: ${bizCtx.avatar}\n- Current Core Offer & Price: ${bizCtx.offer}\n- Primary Pain / Bottleneck: ${bizCtx.pain}\n\n### Specific Scenario Input:\n${activeMethodTask}\n\n### Deliverable Execution Prompt:\n${instruction}`;
  }, [activeMethod, activeMethodTask, bizCtx, isAr]);

  const handleSaveToVault = () => {
    if (!strategyDraftBody.trim()) {
      showToast(isAr ? 'اكتب مسودة استراتيجيتك أولاً للحفظ' : 'Write strategy draft notes before saving');
      return;
    }
    const entry: SavedVaultEntry = {
      id: `${Date.now()}`,
      title:
        strategyDraftTitle.trim() ||
        (isAr ? activeMethod.titleAr : activeMethod.titleEn),
      methodId: activeMethod.id,
      notes: strategyDraftBody.trim(),
      compiledPrompt: compiledMetaPrompt,
      createdAt: new Date().toLocaleString(),
    };
    setSavedVault((prev) => [entry, ...prev]);
    setStrategyDraftTitle('');
    setStrategyDraftBody('');
    showToast(isAr ? 'تم الحفظ في خزنة الاستراتيجيات' : 'Saved to Strategy Vault');
  };

  /* ============================================================================
     TOOL 3: LIVE ROLEPLAY ARENA (4 BRANCHING SCENARIOS)
     ============================================================================ */
  const [rpScenarioKey, setRpScenarioKey] = useState<'clinic' | 'whatsapp' | 'ecom' | 'refund'>('clinic');
  const currentRpScenario = useMemo(
    () => roleplayArenaScenarios.find((s) => s.key === rpScenarioKey) || roleplayArenaScenarios[0],
    [rpScenarioKey]
  );

  const [rpStepKey, setRpStepKey] = useState<string>('s0');
  const [rpTrust, setRpTrust] = useState<number>(currentRpScenario.initTrust);
  const [rpPain, setRpPain] = useState<number>(currentRpScenario.initPain);
  const [rpHistory, setRpHistory] = useState<
    { speaker: 'client' | 'rep' | 'coach'; textEn: string; textAr: string; deltaText?: string }[]
  >([
    {
      speaker: 'client',
      textEn: currentRpScenario.steps.s0.clientEn,
      textAr: currentRpScenario.steps.s0.clientAr,
    },
  ]);
  const [rpFinished, setRpFinished] = useState<boolean>(false);
  const [rpWins, setRpWins] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(STORAGE_RP_WINS_KEY) || '0');
    } catch {
      return 0;
    }
  });

  const resetRoleplay = (newKey?: 'clinic' | 'whatsapp' | 'ecom' | 'refund') => {
    const targetKey = newKey || rpScenarioKey;
    const sc = roleplayArenaScenarios.find((s) => s.key === targetKey) || roleplayArenaScenarios[0];
    setRpScenarioKey(targetKey);
    setRpStepKey('s0');
    setRpTrust(sc.initTrust);
    setRpPain(sc.initPain);
    setRpFinished(false);
    setRpHistory([
      {
        speaker: 'client',
        textEn: sc.steps.s0.clientEn,
        textAr: sc.steps.s0.clientAr,
      },
    ]);
  };

  const handleRpChoice = (optIdx: number) => {
    const step = currentRpScenario.steps[rpStepKey];
    if (!step) return;
    const opt = step.opts[optIdx];
    if (!opt) return;

    const nextTrust = Math.max(0, Math.min(100, rpTrust + opt.tDelta));
    const nextPain = Math.max(0, Math.min(100, rpPain + opt.pDelta));
    setRpTrust(nextTrust);
    setRpPain(nextPain);

    const newEntries: typeof rpHistory = [
      ...rpHistory,
      { speaker: 'rep', textEn: opt.labelEn, textAr: opt.labelAr },
      {
        speaker: 'coach',
        textEn: opt.coachEn,
        textAr: opt.coachAr,
        deltaText: `Trust ${opt.tDelta >= 0 ? `+${opt.tDelta}` : opt.tDelta}% · Pain ${
          opt.pDelta >= 0 ? `+${opt.pDelta}` : opt.pDelta
        }%`,
      },
    ];

    if (opt.next === 'END' || !currentRpScenario.steps[opt.next]) {
      setRpHistory(newEntries);
      setRpFinished(true);
      if (nextTrust >= 75) {
        const updatedWins = rpWins + 1;
        setRpWins(updatedWins);
        try {
          localStorage.setItem(STORAGE_RP_WINS_KEY, String(updatedWins));
        } catch {
          // ignore
        }
      }
    } else {
      const nextStep = currentRpScenario.steps[opt.next];
      newEntries.push({
        speaker: 'client',
        textEn: nextStep.clientEn,
        textAr: nextStep.clientAr,
      });
      setRpHistory(newEntries);
      setRpStepKey(opt.next);
    }
  };

  const rpGrade = useMemo(() => {
    if (rpTrust >= 85) return { grade: 'S+', color: 'text-emerald-700', labelEn: 'Elite Hormozi Closer', labelAr: 'قنّاص صفقات أسطوري' };
    if (rpTrust >= 70) return { grade: 'A', color: 'text-blue-700', labelEn: 'Deal Closed Cleanly', labelAr: 'تم إغلاق الصفقة بنجاح' };
    if (rpTrust >= 50) return { grade: 'B', color: 'text-amber-700', labelEn: 'Follow-Up Required', labelAr: 'متابعة مطلوبة — لا زال متردداً' };
    return { grade: 'F', color: 'text-rose-700', labelEn: 'Deal Lost / Ghosted', labelAr: 'ضاعت الصفقة — أعد التدريب' };
  }, [rpTrust]);

  /* ============================================================================
     TOOL 4: LIVE PITCH DECK (PREP FORM + 5-SLIDE THEATER PRESENTATION MODE)
     ============================================================================ */
  const [deckMode, setDeckMode] = useState<'prep' | 'present'>('prep');
  const [deckSlide, setDeckSlide] = useState<number>(1);
  const [revealedStack, setRevealedStack] = useState<Record<number, boolean>>({ 0: true });

  const initialPreset = pitchDeckPresets[0];
  const [deckData, setDeckData] = useState({
    clientName: isAr ? initialPreset.clientNameAr : initialPreset.clientNameEn,
    dream: isAr ? initialPreset.dreamAr : initialPreset.dreamEn,
    pain: isAr ? initialPreset.painAr : initialPreset.painEn,
    mechanism: isAr ? initialPreset.mechanismAr : initialPreset.mechanismEn,
    price: initialPreset.price,
    totalValue: initialPreset.totalValue,
    monthlyBleed: initialPreset.monthlyBleed,
    guarantee: isAr ? initialPreset.guaranteeAr : initialPreset.guaranteeEn,
    stackItems: isAr ? [...initialPreset.stackItemsAr] : [...initialPreset.stackItemsEn],
  });

  const applyDeckPreset = (presetKey: 'clinic' | 'ecom') => {
    const found = pitchDeckPresets.find((p) => p.key === presetKey);
    if (!found) return;
    setDeckData({
      clientName: isAr ? found.clientNameAr : found.clientNameEn,
      dream: isAr ? found.dreamAr : found.dreamEn,
      pain: isAr ? found.painAr : found.painEn,
      mechanism: isAr ? found.mechanismAr : found.mechanismEn,
      price: found.price,
      totalValue: found.totalValue,
      monthlyBleed: found.monthlyBleed,
      guarantee: isAr ? found.guaranteeAr : found.guaranteeEn,
      stackItems: isAr ? [...found.stackItemsAr] : [...found.stackItemsEn],
    });
    setRevealedStack({ 0: true });
    showToast(isAr ? 'تم تحميل النموذج الجاهز' : 'Loaded pitch preset cleanly');
  };

  useEffect(() => {
    if (activeTool !== 'pitch-deck' || deckMode !== 'present') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setDeckSlide((s) => Math.min(5, s + 1));
      } else if (e.key === 'ArrowLeft') {
        setDeckSlide((s) => Math.max(1, s - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTool, deckMode]);

  const deckAnchorRatio = (
    deckData.totalValue / Math.max(1, deckData.price)
  ).toFixed(1);

  /* ============================================================================
     TOOL 5: FUNNEL WAR ROOM (KPI DIAGNOSTIC + PERSISTENT CSV LOG)
     ============================================================================ */
  const [warInputs, setWarInputs] = useState({
    date: new Date().toISOString().slice(0, 10),
    spend: 20000,
    leads: 100,
    booked: 28,
    shows: 18,
    closed: 5,
    cash: 75000,
  });

  const [warLogs, setWarLogs] = useState<FunnelLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WARROOM_LOGS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [
      {
        id: 'seed-1',
        date: '2026-10-01',
        spend: 18000,
        leads: 95,
        booked: 24,
        shows: 16,
        closed: 5,
        cash: 75000,
        roas: '4.17x',
        bottleneck: 'Show Rate (66.7%)',
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WARROOM_LOGS_KEY, JSON.stringify(warLogs));
    } catch {
      // ignore
    }
  }, [warLogs]);

  const warMetrics = useMemo(() => {
    const safeSpend = Math.max(1, warInputs.spend);
    const safeLeads = Math.max(1, warInputs.leads);
    const safeBooked = Math.max(1, warInputs.booked);
    const safeShows = Math.max(1, warInputs.shows);
    const safeClosed = Math.max(1, warInputs.closed);

    const roas = warInputs.cash / safeSpend;
    const cpl = warInputs.spend / safeLeads;
    const cac = warInputs.spend / safeClosed;
    const aov = warInputs.cash / safeClosed;

    const bookRate = (warInputs.booked / safeLeads) * 100;
    const showRate = (warInputs.shows / safeBooked) * 100;
    const closeRate = (warInputs.closed / safeShows) * 100;

    // Identify weakest bottleneck relative to Hormozi benchmarks (25% book, 65% show, 25% close)
    const gaps = [
      {
        id: 'book',
        labelEn: 'Lead-to-Book Rate (DM Setting < 25%)',
        labelAr: 'معدل تحويل الشات إلى حجز (DM Setting < 25%)',
        deficit: 25 - bookRate,
        potentialLostCash:
          bookRate < 25
            ? Math.round(((warInputs.leads * 0.25 - warInputs.booked) * (showRate / 100) * (closeRate / 100)) * aov)
            : 0,
        fixEn: 'Reply under 60 sec and stop dumping prices in DM; use Rapport → Qualify → Pain → Book.',
        fixAr: 'رد تحت 60 ثانية وتوقف عن رمي السعر في الشات؛ طبّق تسلسل DM Setting لحجز المكالمة.',
      },
      {
        id: 'show',
        labelEn: 'Appointment Show Rate (< 65%)',
        labelAr: 'معدل حضور المواعيد المحجوزة (Show Rate < 65%)',
        deficit: 65 - showRate,
        potentialLostCash:
          showRate < 65
            ? Math.round((warInputs.booked * 0.65 - warInputs.shows) * (closeRate / 100) * aov)
            : 0,
        fixEn: 'Send the 90-second pre-call VSSL Video Sandwich + automated WhatsApp voice reminder 2h prior.',
        fixAr: 'أرسل فيديو VSSL التمهيدي قبل الموعد بـ 24 ساعة + تذكير واتساب بصوت بشري قبلها بساعتين.',
      },
      {
        id: 'close',
        labelEn: 'Show-to-Close Rate (< 25%)',
        labelAr: 'معدل الإغلاق في المكالمات (Close Rate < 25%)',
        deficit: 25 - closeRate,
        potentialLostCash:
          closeRate < 25
            ? Math.round((warInputs.shows * 0.25 - warInputs.closed) * aov)
            : 0,
        fixEn: 'Maintain 80% diagnostic discovery, present Live Value Stack, and apply Triple A + Cost of Inaction.',
        fixAr: 'اجعل 80% من المكالمة تشخيص، اعرض الـ Value Stack بصرياً، واستخدم Triple A وحسبة الخسارة.',
      },
    ];

    const primaryBottleneck = [...gaps].sort((a, b) => b.deficit - a.deficit)[0];
    return {
      roas,
      cpl,
      cac,
      aov,
      bookRate,
      showRate,
      closeRate,
      primaryBottleneck,
    };
  }, [warInputs]);

  const handleLogWarRoom = () => {
    const entry: FunnelLogEntry = {
      id: `${Date.now()}`,
      date: warInputs.date,
      spend: warInputs.spend,
      leads: warInputs.leads,
      booked: warInputs.booked,
      shows: warInputs.shows,
      closed: warInputs.closed,
      cash: warInputs.cash,
      roas: `${warMetrics.roas.toFixed(2)}x`,
      bottleneck: isAr
        ? warMetrics.primaryBottleneck.labelAr
        : warMetrics.primaryBottleneck.labelEn,
    };
    setWarLogs((prev) => [entry, ...prev]);
    showToast(isAr ? 'تم تسجيل الفترة في سجل غرفة الأرقام' : 'Logged period into Funnel War Room');
  };

  const handleExportWarCsv = () => {
    const header = ['Date', 'Spend', 'Leads', 'Booked', 'Shows', 'Closed', 'Cash', 'ROAS', 'Bottleneck'];
    const rows = warLogs.map((r) => [
      r.date,
      r.spend,
      r.leads,
      r.booked,
      r.shows,
      r.closed,
      r.cash,
      r.roas,
      `"${r.bottleneck.replace(/"/g, '""')}"`,
    ]);
    const csvContent = '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hormozi-funnel-warroom-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(isAr ? 'تم تصدير ملف CSV بالترميز العربي السليم' : 'Exported UTF-8 CSV cleanly');
  };

  /* ============================================================================
     TOOL 6: 100M CEO TYCOON 12-MONTH SIMULATION
     ============================================================================ */
  const [tycoonState, setTycoonState] = useState({
    month: 1,
    cash: 50000,
    mrr: 0,
    clients: 0,
    churn: 8,
    lastFeedbackEn: 'Start Month 1 cleanly: build cash velocity and proof before vanity expenses.',
    lastFeedbackAr: 'ابدأ الشهر 1 بذكاء: ابنِ الكاش والإثبات قبل أي مصاريف مظهرية.',
    history: [] as { month: number; choice: string; feedback: string }[],
  });

  const isTycoonGameOver = tycoonState.cash < 0;
  const isTycoonComplete = tycoonState.month > 12;
  const currentTycoonEvent =
    tycoon12MonthEvents[Math.min(tycoonState.month - 1, tycoon12MonthEvents.length - 1)];

  const tycoonExitSummary = useMemo(() => {
    const annualProfit = Math.max(0, tycoonState.mrr * 12 * 0.45);
    const multiple = tycoonState.churn <= 6 ? 5.5 : tycoonState.churn <= 10 ? 3.2 : 1.5;
    const valuation = Math.round(annualProfit * multiple + Math.max(0, tycoonState.cash));
    return { annualProfit, multiple, valuation };
  }, [tycoonState]);

  const handleTycoonChoice = (idx: 0 | 1 | 2) => {
    if (isTycoonGameOver || isTycoonComplete) return;
    const choice = currentTycoonEvent.choices[idx];
    const nextCash = tycoonState.cash + choice.cashDelta + Math.round(tycoonState.mrr * 0.45);
    const nextMrr = Math.max(0, tycoonState.mrr + choice.mrrDelta);
    const nextClients = Math.max(0, tycoonState.clients + choice.clientsDelta);
    const nextChurn = Math.max(1.5, Math.min(35, tycoonState.churn + choice.churnDelta));

    setTycoonState((prev) => ({
      month: prev.month + 1,
      cash: nextCash,
      mrr: nextMrr,
      clients: nextClients,
      churn: nextChurn,
      lastFeedbackEn: choice.feedbackEn,
      lastFeedbackAr: choice.feedbackAr,
      history: [
        ...prev.history,
        {
          month: prev.month,
          choice: isAr ? choice.labelAr : choice.labelEn,
          feedback: isAr ? choice.feedbackAr : choice.feedbackEn,
        },
      ],
    }));
  };

  const resetTycoon = () => {
    setTycoonState({
      month: 1,
      cash: 50000,
      mrr: 0,
      clients: 0,
      churn: 8,
      lastFeedbackEn: 'Start Month 1 cleanly: build cash velocity and proof before vanity expenses.',
      lastFeedbackAr: 'ابدأ الشهر 1 بذكاء: ابنِ الكاش والإثبات قبل أي مصاريف مظهرية.',
      history: [],
    });
  };

  /* ============================================================================
     TOOL 7: COMPETITOR TEARDOWN 6-DIMENSION RADAR
     ============================================================================ */
  const [radarNames, setRadarNames] = useState({
    you: isAr ? 'عرضنا المطور' : 'Our Offer',
    comp1: isAr ? 'منافس #1 (الأشهر)' : 'Competitor A',
    comp2: isAr ? 'منافس #2 (الأرخص)' : 'Competitor B',
  });

  const [radarScores, setRadarScores] = useState<
    Record<string, { you: number; comp1: number; comp2: number }>
  >(() => {
    const init: Record<string, { you: number; comp1: number; comp2: number }> = {};
    for (const ax of competitorRadarAxes) {
      init[ax.key] = {
        you: ax.youDefault,
        comp1: ax.comp1Default,
        comp2: ax.comp2Default,
      };
    }
    return init;
  });

  const widestRadarGap = useMemo(() => {
    let bestAxis = competitorRadarAxes[0];
    let bestGap = -999;
    for (const ax of competitorRadarAxes) {
      const s = radarScores[ax.key];
      const gap = s.you - Math.max(s.comp1, s.comp2);
      if (gap > bestGap) {
        bestGap = gap;
        bestAxis = ax;
      }
    }
    return { axis: bestAxis, gap: bestGap };
  }, [radarScores]);

  const radarTotals = useMemo(() => {
    return competitorRadarAxes.reduce(
      (acc, ax) => {
        const s = radarScores[ax.key];
        acc.you += s.you;
        acc.comp1 += s.comp1;
        acc.comp2 += s.comp2;
        return acc;
      },
      { you: 0, comp1: 0, comp2: 0 }
    );
  }, [radarScores]);

  const radarWhatsAppPitch = useMemo(() => {
    const gapLabel = isAr ? widestRadarGap.axis.labelAr : widestRadarGap.axis.labelEn;
    const gapScore = radarScores[widestRadarGap.axis.key];
    return isAr
      ? `"حضرتك أكيد قارنت بينا وبين ${radarNames.comp1} — أغلب المنافسين مركزين في الوعود العامة، بس أكبر فرق عملي لصالحك معانا هو (${gapLabel}: ${gapScore.you}/10 مقابل ${gapScore.comp1}/10). ده معناه نتيجة أسرع بمخاطرة صفرية مكتوبة في العقد!"`
      : `"When comparing ${radarNames.you} against ${radarNames.comp1}, the single biggest difference in your favor is ${gapLabel} (${gapScore.you}/10 vs ${gapScore.comp1}/10)—delivering measurable certainty with zero hidden buyer risk."`;
  }, [isAr, radarNames, radarScores, widestRadarGap]);

  const getPolygonPoints = (key: 'you' | 'comp1' | 'comp2') => {
    const cx = 150;
    const cy = 150;
    const maxR = 112;
    return competitorRadarAxes
      .map((ax, idx) => {
        const angle = (Math.PI * 2 * idx) / competitorRadarAxes.length - Math.PI / 2;
        const val = radarScores[ax.key][key] / 10;
        const x = cx + Math.cos(angle) * maxR * val;
        const y = cy + Math.sin(angle) * maxR * val;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  const toolTabs: { id: ToolTabId; labelEn: string; labelAr: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'infographic', labelEn: 'Anime Infographic', labelAr: 'الإنفوجرافيك الماسي', icon: Sparkles },
    { id: 'prompt-vault', labelEn: '18-Method Prompt Vault', labelAr: 'خزنة الـ 18 إطار والبرومبت', icon: Bot },
    { id: 'roleplay', labelEn: 'Live Roleplay Arena', labelAr: 'حلبة محاكاة الصفقات', icon: Swords },
    { id: 'pitch-deck', labelEn: 'Live Pitch Deck', labelAr: 'أداة عرض البيع المباشر', icon: Monitor },
    { id: 'war-room', labelEn: 'Funnel War Room', labelAr: 'غرفة الأرقام والتسريب', icon: BarChart3 },
    { id: 'tycoon', labelEn: 'CEO Tycoon (12 Mo)', labelAr: 'محاكي الـ CEO 12 شهر', icon: Briefcase },
    { id: 'radar', labelEn: 'Competitor Radar', labelAr: 'رادار المنافسين (6D)', icon: Radar },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-700">
            <span>{isAr ? 'مختبر الأدوات التفاعلية الـ 7' : '7 Live Execution Tools'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'بدون مفاتيح API — جاهز للتشغيل الفوري' : 'Zero API Key Friction · Instant Local Persistence'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight text-balance">
            {isAr
              ? 'مختبر أدوات هورموزي الاحترافية (Pro Suite)'
              : 'Hormozi Pro Execution & Simulation Suite'}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            {isAr
              ? 'سبع أدوات تطبيقية حية: البورتريه الماسي، مصنع البرومبتات الـ 18، حلبة الـ Roleplay، سلايدات البيع المباشر، غرفة الأرقام، لعبة الـ CEO 12 شهراً، ورادار تفكيك المنافسين.'
              : 'Seven native interactive calculators and simulators: Master Infographic, 18-Method Prompt Vault, Branching Roleplay Arena, 5-Slide Live Pitch Deck, Funnel War Room, 12-Month CEO Tycoon, and 6D Competitor Radar.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 bg-amber-50/70 border border-amber-200 rounded-xl px-4 py-3">
          <Award className="w-5 h-5 text-amber-600 shrink-0" />
          <div className="text-xs">
            <div className="font-bold text-slate-900 tabular-nums">
              {rpWins} {isAr ? 'صفقة مُغلقة' : 'Closed Deals'} · {warLogs.length}{' '}
              {isAr ? 'سجل أرقام' : 'Funnel Logs'}
            </div>
            <div className="text-slate-600">
              {savedVault.length} {isAr ? 'استراتيجية محفوظة' : 'Saved Vault Plans'}
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-6 end-6 z-50 bg-white border border-emerald-300 shadow-lg rounded-xl px-4 py-2.5 flex items-center gap-2 text-xs font-bold text-emerald-800"
        >
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 7-Tool Segmented Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-2 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 min-w-max">
          {toolTabs.map((t) => {
            const Icon = t.icon;
            const active = activeTool === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTool(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-slate-500'}`} />
                <span>{isAr ? t.labelAr : t.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          VIEW 1: ANIME HORMOZI MASTER INFOGRAPHIC
          ===================================================================== */}
      {activeTool === 'infographic' && (
        <div className="space-y-6">
          {/* Hero Portrait + 4 Milestones */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 flex flex-col items-center justify-center bg-gradient-to-br from-amber-50/70 via-white to-sky-50/70 border border-slate-200 rounded-2xl p-6">
              <svg
                ref={animeSvgRef}
                viewBox="0 0 260 280"
                className="w-60 h-64"
                role="img"
                aria-label={isAr ? 'بورتريه أليكس هورموزي الإبداعي' : 'Alex Hormozi Clean Vector Portrait'}
              >
                <defs>
                  <radialGradient id="bgAuraPro" cx="50%" cy="46%" r="52%">
                    <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
                    <stop offset="65%" stopColor="#fef3c7" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="skinTonePro" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f3cbb0" />
                    <stop offset="100%" stopColor="#dca382" />
                  </linearGradient>
                  <linearGradient id="capGradPro" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="beardGradPro" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#090d16" />
                  </linearGradient>
                  <linearGradient id="teeGradPro" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="goldRimPro" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#b45309" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#b45309" />
                  </linearGradient>
                </defs>
                <circle cx="130" cy="134" r="118" fill="url(#bgAuraPro)" />
                <circle cx="130" cy="134" r="112" fill="none" stroke="url(#goldRimPro)" strokeWidth="2.5" strokeDasharray="8 5" />
                <path d="M 38 256 C 48 214, 78 196, 130 196 C 182 196, 212 214, 222 256 Z" fill="url(#teeGradPro)" stroke="#0f172a" strokeWidth="3" />
                <path d="M 103 196 Q 130 228 157 196" fill="#dca382" stroke="#0f172a" strokeWidth="2.5" />
                <rect x="108" y="168" width="44" height="36" rx="12" fill="url(#skinTonePro)" />
                <path d="M 80 112 C 77 152, 87 186, 130 192 C 173 186, 183 152, 180 112 C 178 76, 158 58, 130 58 C 102 58, 82 76, 80 112 Z" fill="url(#skinTonePro)" stroke="#0f172a" strokeWidth="3" />
                <ellipse cx="77" cy="126" rx="7" ry="13" fill="#dca382" stroke="#0f172a" strokeWidth="2.5" />
                <ellipse cx="183" cy="126" rx="7" ry="13" fill="#dca382" stroke="#0f172a" strokeWidth="2.5" />
                <path d="M 90 100 L 116 97" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M 144 97 L 170 100" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M 94 114 Q 106 108 118 114" fill="none" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="106" cy="115" r="4.5" fill="#0f172a" />
                <circle cx="107.5" cy="113.5" r="1.5" fill="#ffffff" />
                <path d="M 142 114 Q 154 108 166 114" fill="none" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="154" cy="115" r="4.5" fill="#0f172a" />
                <circle cx="155.5" cy="113.5" r="1.5" fill="#ffffff" />
                <path d="M 129 114 L 126 135 Q 130 138 134 135" fill="none" stroke="#9a5c3c" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M 80 124 C 80 165, 92 198, 130 202 C 168 198, 180 165, 180 124 C 174 142, 160 150, 146 146 C 138 144, 134 142, 130 142 C 126 142, 122 144, 114 146 C 100 150, 86 142, 80 124 Z" fill="url(#beardGradPro)" stroke="#0f172a" strokeWidth="2.5" />
                <path d="M 115 154 Q 130 161 145 154" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M 73 84 C 76 42, 106 28, 130 28 C 154 28, 184 42, 187 84 Z" fill="url(#capGradPro)" stroke="#0f172a" strokeWidth="3" />
                <path d="M 62 84 Q 130 70 198 84 Q 190 96 130 90 Q 70 96 62 84 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2.8" />
                <rect x="115" y="50" width="30" height="17" rx="3.5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.8" />
                <text x="130" y="62.5" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="900" fontFamily="monospace">$100M</text>
              </svg>
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="mt-3 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-amber-50 text-xs font-bold text-slate-800 flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-amber-600" />
                <span>{isAr ? 'تحميل البورتريه SVG' : 'Download Portrait SVG'}</span>
              </button>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-semibold text-amber-700">
                {isAr ? 'ملخص الإمبراطورية بالأرقام · 2017–2026' : 'Acquisition.com Blueprint · 80/20 Visual Synthesis'}
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                {isAr
                  ? 'خريطة $100M الكاملة من النوم على أرضية الجيم إلى محفظة 250M+ دولار سنوياً'
                  : 'Complete $100M Roadmap: Gym Floor to $250M+/yr Portfolio'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {animeHeroMilestones.map((m, i) => (
                  <div key={i} className="bg-slate-50/80 border border-slate-200 rounded-xl p-4">
                    <div className="text-lg font-black text-amber-700 font-mono tabular-nums">{m.value}</div>
                    <div className="text-xs text-slate-700 mt-1">{isAr ? m.labelAr : m.labelEn}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 6 Core 80/20 Rules */}
          <div className="space-y-3">
            <h3 className="text-lg font-black text-slate-900">
              {isAr ? 'القواعد الذهبية الـ 6 لـ 80/20' : 'The 6 Core 80/20 Rules'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {animeCore8020Rules.map((rule) => (
                <div key={rule.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
                  <div className="text-xs font-semibold text-amber-700">
                    {isAr ? rule.tagAr : rule.tagEn}
                  </div>
                  <h4 className="text-base font-black text-slate-900">
                    {isAr ? rule.titleAr : rule.titleEn}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {isAr ? rule.bodyAr : rule.bodyEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Systems Engine */}
          <div className="space-y-3">
            <h3 className="text-lg font-black text-slate-900">
              {isAr ? 'المحركات الـ 4 لبناء الإمبراطورية' : 'The 4 Engine Systems ($100M Suite)'}
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {animeFourSystems.map((sys) => (
                <div key={sys.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                  <div className="text-xs font-semibold text-blue-700">{sys.tag}</div>
                  <h4 className="text-base font-black text-slate-900">
                    {isAr ? sys.titleAr : sys.titleEn}
                  </h4>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1 text-xs font-mono">
                    <div className="text-emerald-800 font-bold">
                      {isAr ? sys.formulaTopAr : sys.formulaTopEn}
                    </div>
                    <div className="border-t border-slate-200 pt-1 text-slate-700">
                      {isAr ? sys.formulaBotAr : sys.formulaBotEn}
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {(isAr ? sys.bulletsAr : sys.bulletsEn).map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-amber-600 font-bold shrink-0">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Advanced Execution Playbook Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {animePlaybookCards.map((card, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <div className="text-xs font-semibold text-emerald-700">
                  {isAr ? card.tagAr : card.tagEn}
                </div>
                <h4 className="text-base font-black text-slate-900">
                  {isAr ? card.titleAr : card.titleEn}
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  {(isAr ? card.itemsAr : card.itemsEn).map((item, j) => (
                    <li key={j} className="border-t border-slate-100 pt-2 first:border-t-0 first:pt-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 10-Stage Scale Ladder */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-black text-slate-900">
              {isAr ? 'سلّم الـ 10 مراحل للتوسع والتخارج (Stages 0–9)' : 'The 10-Stage Scale & Exit Ladder (Stages 0–9)'}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {animeTenLadder.map((st) => (
                <div key={st.num} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                  <div className="text-xs font-mono font-black text-blue-700 tabular-nums">
                    Stage {st.num}
                  </div>
                  <div className="text-xs font-bold text-slate-900 mt-1">
                    {isAr ? st.ar : st.en}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 10 Eternal Commandments */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-black text-slate-900">
              {isAr ? 'الوصايا العشر الأبدية للإغلاق وبناء الثروة' : 'The 10 Eternal Operating Laws'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {animeTenCommandments.map((cmd) => (
                <div key={cmd.num} className="bg-amber-50/50 border border-amber-200/80 rounded-xl p-3 text-xs font-semibold text-slate-800">
                  {isAr ? cmd.ar : cmd.en}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          VIEW 2: AI PROMPT ARCHITECT & 18-METHOD VAULT (ZERO API KEY UI)
          ===================================================================== */}
      {activeTool === 'prompt-vault' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Business Context + Searchable 18 Methods */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-black text-slate-900">
                {isAr ? '1. سياق مشروعك الدائم (Context 101+201)' : '1. Business Context Memory (101+201)'}
              </h3>
              <div className="space-y-2.5 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {isAr ? 'المجال / التخصص' : 'Niche / Industry'}
                  </label>
                  <input
                    type="text"
                    value={bizCtx.niche}
                    onChange={(e) => setBizCtx({ ...bizCtx, niche: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {isAr ? 'العميل المستهدف (Avatar)' : 'Dream Avatar'}
                  </label>
                  <input
                    type="text"
                    value={bizCtx.avatar}
                    onChange={(e) => setBizCtx({ ...bizCtx, avatar: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {isAr ? 'العرض والسعر الحالي' : 'Offer & Ticket Price'}
                  </label>
                  <input
                    type="text"
                    value={bizCtx.offer}
                    onChange={(e) => setBizCtx({ ...bizCtx, offer: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {isAr ? 'أكبر عقبة / وجع' : 'Core Bottleneck / Pain'}
                  </label>
                  <input
                    type="text"
                    value={bizCtx.pain}
                    onChange={(e) => setBizCtx({ ...bizCtx, pain: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-900"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-black text-slate-900">
                  {isAr ? `2. خزنة الـ 18 أداة (${filteredMethods.length})` : `2. 18-Method Templates (${filteredMethods.length})`}
                </h3>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute top-2.5 start-3" />
                <input
                  type="text"
                  value={methodSearch}
                  onChange={(e) => setMethodSearch(e.target.value)}
                  placeholder={isAr ? 'ابحث في الـ 18 إطار...' : 'Filter all 18 frameworks...'}
                  className="w-full ps-9 pe-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900"
                />
              </div>
              <div className="max-h-96 overflow-y-auto space-y-1.5 pe-1">
                {filteredMethods.map((m) => {
                  const selected = m.id === activeMethod.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMethodId(m.id)}
                      className={`w-full text-start p-3 rounded-xl border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-blue-50 border-blue-300 text-slate-900'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="text-[11px] font-semibold text-amber-700">
                        {isAr ? m.partAr : m.partEn}
                      </div>
                      <div className="text-xs font-black mt-0.5">
                        {isAr ? m.titleAr : m.titleEn}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Prompt Compiler + Scratchpad + Saved Strategy Vault */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-blue-700">
                    {isAr ? activeMethod.partAr : activeMethod.partEn}
                  </div>
                  <h3 className="text-lg font-black text-slate-900">
                    {isAr ? activeMethod.titleAr : activeMethod.titleEn}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const copy = { ...customMethodPrompts };
                    delete copy[activeMethod.id];
                    setCustomMethodPrompts(copy);
                    showToast(isAr ? 'تمت استعادة النص الافتراضي' : 'Reset method input');
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'استعادة' : 'Reset'}</span>
                </button>
              </div>

              <p className="text-xs text-slate-600">
                {isAr ? activeMethod.descAr : activeMethod.descEn}
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isAr ? 'تخصيص مدخلات هذه الأداة:' : 'Customize Scenario Input for This Method:'}
                </label>
                <textarea
                  rows={2}
                  value={activeMethodTask}
                  onChange={(e) =>
                    setCustomMethodPrompts({
                      ...customMethodPrompts,
                      [activeMethod.id]: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900"
                />
              </div>

              <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-slate-900">
                    {isAr ? 'الأمر التنفيذي المجمّع الجاهز للنسخ (Compiled Prompt):' : 'Compiled Meta-Prompt (Ready to Copy):'}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(compiledMetaPrompt)}
                    className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isAr ? activeMethod.btnAr : activeMethod.btnEn}</span>
                  </button>
                </div>
                <pre className="whitespace-pre-wrap text-xs text-slate-800 font-sans leading-relaxed bg-white border border-slate-200 rounded-lg p-3 max-h-56 overflow-y-auto">
                  {compiledMetaPrompt}
                </pre>
              </div>

              {/* Personal Strategy Scratchpad & Persistent Vault */}
              <div className="border-t border-slate-200 pt-4 space-y-2.5">
                <h4 className="text-xs font-black text-slate-900">
                  {isAr ? 'مسودة المخرجات وحفظها في خزنتك الشخصية:' : 'Personal Output Draft & Saved Strategy Vault:'}
                </h4>
                <input
                  type="text"
                  value={strategyDraftTitle}
                  onChange={(e) => setStrategyDraftTitle(e.target.value)}
                  placeholder={isAr ? 'عنوان الخطة (مثلاً: عرض عيادات المهندسين)...' : 'Draft title (e.g., Clinic Q4 Grand Slam Offer)...'}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900"
                />
                <textarea
                  rows={4}
                  value={strategyDraftBody}
                  onChange={(e) => setStrategyDraftBody(e.target.value)}
                  placeholder={isAr ? 'الصق أو اكتب مسودتك النهائية هنا لحفظها محلياً...' : 'Draft or paste your strategy output here to save persistently...'}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900"
                />
                <button
                  type="button"
                  onClick={handleSaveToVault}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isAr ? 'حفظ في خزنة الاستراتيجيات' : 'Save to Strategy Vault'}</span>
                </button>
              </div>
            </div>

            {savedVault.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h4 className="text-sm font-black text-slate-900">
                  {isAr ? `الاستراتيجيات المحفوظة (${savedVault.length})` : `Saved Strategy Vault (${savedVault.length})`}
                </h4>
                <div className="space-y-2.5">
                  {savedVault.map((entry) => (
                    <div key={entry.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-xs text-slate-900">{entry.title}</strong>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-slate-500 font-mono tabular-nums">{entry.createdAt}</span>
                          <button
                            type="button"
                            onClick={() => copyText(entry.notes)}
                            className="p-1 text-slate-500 hover:text-blue-600 cursor-pointer"
                            aria-label="Copy"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSavedVault((prev) => prev.filter((x) => x.id !== entry.id))}
                            className="p-1 text-slate-500 hover:text-rose-600 cursor-pointer"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-slate-700 whitespace-pre-wrap">{entry.notes}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          VIEW 3: LIVE ROLEPLAY ARENA (4 BRANCHING SCENARIOS)
          ===================================================================== */}
      {activeTool === 'roleplay' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {roleplayArenaScenarios.map((sc) => (
                <button
                  key={sc.key}
                  type="button"
                  onClick={() => resetRoleplay(sc.key)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    rpScenarioKey === sc.key
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {isAr ? sc.labelAr : sc.labelEn}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => resetRoleplay()}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'إعادة السيناريو' : 'Reset Call'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Live Meters & Brief */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <div>
                  <div className="text-xs font-semibold text-blue-700">
                    {isAr ? 'ملف العميل الحي' : 'Active Buyer Profile'}
                  </div>
                  <h3 className="text-base font-black text-slate-900 mt-1">
                    {isAr ? currentRpScenario.clientNameAr : currentRpScenario.clientNameEn}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {isAr ? currentRpScenario.roleAr : currentRpScenario.roleEn}
                  </p>
                </div>

                {/* Trust Meter */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700">{isAr ? 'ثقة العميل (Certainty)' : 'Buyer Trust / Certainty'}</span>
                    <span className="font-mono tabular-nums text-emerald-700">{rpTrust}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${rpTrust}%` }}
                    />
                  </div>
                </div>

                {/* Pain Meter */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700">{isAr ? 'وضوح الألم (Pain / Heat)' : 'Discovered Pain Heat'}</span>
                    <span className="font-mono tabular-nums text-amber-700">{rpPain}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 transition-all duration-300"
                      style={{ width: `${rpPain}%` }}
                    />
                  </div>
                </div>

                {rpFinished && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center space-y-1">
                    <div className="text-xs text-slate-500">{isAr ? 'النتيجة النهائية' : 'Final Simulation Grade'}</div>
                    <div className={`text-3xl font-black font-mono tabular-nums ${rpGrade.color}`}>
                      {rpGrade.grade}
                    </div>
                    <div className="text-xs font-bold text-slate-900">
                      {isAr ? rpGrade.labelAr : rpGrade.labelEn}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Conversation Feed & Choice Controls */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3 max-h-[440px] overflow-y-auto pe-1">
                {rpHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl p-3.5 text-xs leading-relaxed border ${
                      item.speaker === 'client'
                        ? 'bg-slate-50 border-slate-200 text-slate-900'
                        : item.speaker === 'rep'
                        ? 'bg-blue-50/70 border-blue-200 text-slate-900'
                        : 'bg-amber-50/60 border-amber-200 text-amber-950'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-bold mb-1">
                      <span>
                        {item.speaker === 'client'
                          ? isAr
                            ? 'العميل:'
                            : 'Prospect:'
                          : item.speaker === 'rep'
                          ? isAr
                            ? 'ردك أنت:'
                            : 'Your Response:'
                          : isAr
                          ? 'تقييم مدرب هورموزي:'
                          : 'Hormozi Coach Feedback:'}
                      </span>
                      {item.deltaText && (
                        <span className="font-mono text-[11px] tabular-nums text-slate-600">
                          {item.deltaText}
                        </span>
                      )}
                    </div>
                    <p>{isAr ? item.textAr : item.textEn}</p>
                  </div>
                ))}
              </div>

              {!rpFinished && currentRpScenario.steps[rpStepKey] ? (
                <div className="border-t border-slate-200 pt-4 space-y-2">
                  <div className="text-xs font-bold text-slate-700">
                    {isAr ? 'اختر ردك التالي بعناية:' : 'Select Your Next Closing Line:'}
                  </div>
                  {currentRpScenario.steps[rpStepKey].opts.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleRpChoice(idx)}
                      className="w-full text-start p-3 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
                    >
                      {isAr ? opt.labelAr : opt.labelEn}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="border-t border-slate-200 pt-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-600">
                    {isAr ? 'انتهى السيناريو — أعد التدريب لتجربة مسارات مختلفة.' : 'Call concluded — reset to practice another branch.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => resetRoleplay()}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
                  >
                    {isAr ? 'تدريب جديد' : 'Start Fresh Call'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          VIEW 4: LIVE PITCH DECK (PREP FORM + 5-SLIDE THEATER PRESENTATION)
          ===================================================================== */}
      {activeTool === 'pitch-deck' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setDeckMode('prep')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  deckMode === 'prep' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {isAr ? '1. تجهيز العرض (Prep Form)' : '1. Prep Builder'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeckMode('present');
                  setDeckSlide(1);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  deckMode === 'present' ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {isAr ? '2. وضع العرض المباشر للعميل (5 Slides)' : '2. Live Client Theater (5 Slides)'}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => applyDeckPreset('clinic')}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
              >
                {isAr ? 'نموذج عيادة أسنان' : 'Load Clinic Preset'}
              </button>
              <button
                type="button"
                onClick={() => applyDeckPreset('ecom')}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
              >
                {isAr ? 'نموذج متجر ملابس' : 'Load E-Com Preset'}
              </button>
            </div>
          </div>

          {deckMode === 'prep' ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'اسم العميل / البراند' : 'Client / Prospect Name'}
                </label>
                <input
                  type="text"
                  value={deckData.clientName}
                  onChange={(e) => setDeckData({ ...deckData, clientName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'اسم العرض المغري (Grand Slam Dream)' : 'Dream Outcome Headline'}
                </label>
                <input
                  type="text"
                  value={deckData.dream}
                  onChange={(e) => setDeckData({ ...deckData, dream: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'النزيف الـ 3 نقاط (Pain Points)' : 'Top 3 Pains'}
                </label>
                <textarea
                  rows={2}
                  value={deckData.pain}
                  onChange={(e) => setDeckData({ ...deckData, pain: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'آلية التنفيذ من 3 خطوات (3 Pillars)' : '3-Pillar Mechanism'}
                </label>
                <textarea
                  rows={2}
                  value={deckData.mechanism}
                  onChange={(e) => setDeckData({ ...deckData, mechanism: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">{isAr ? 'سعرك الفعلي' : 'Real Price'}</label>
                  <input
                    type="number"
                    value={deckData.price}
                    onChange={(e) => setDeckData({ ...deckData, price: Number(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">{isAr ? 'قيمة التكديس' : 'Stack Value'}</label>
                  <input
                    type="number"
                    value={deckData.totalValue}
                    onChange={(e) => setDeckData({ ...deckData, totalValue: Number(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">{isAr ? 'نزيف التأخير/شهر' : 'Monthly Bleed'}</label>
                  <input
                    type="number"
                    value={deckData.monthlyBleed}
                    onChange={(e) => setDeckData({ ...deckData, monthlyBleed: Number(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'نص الضمان المكتوب' : 'Written Conditional Guarantee'}
                </label>
                <input
                  type="text"
                  value={deckData.guarantee}
                  onChange={(e) => setDeckData({ ...deckData, guarantee: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50"
                />
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="text-xs font-mono font-bold text-slate-500 tabular-nums">
                  Slide {deckSlide} / 5 · {deckData.clientName}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDeckSlide((s) => Math.max(1, s - 1))}
                    disabled={deckSlide <= 1}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-40 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>{isAr ? 'السابق' : 'Prev'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeckSlide((s) => Math.min(5, s + 1))}
                    disabled={deckSlide >= 5}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-white disabled:opacity-40 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isAr ? 'التالي' : 'Next'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {deckSlide === 1 && (
                <div className="py-8 text-center space-y-4">
                  <div className="text-xs font-semibold text-amber-700">
                    {isAr ? 'خطة تنفيذ مخصصة 100%' : 'Tailored Strategic Roadmap'}
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-900 max-w-3xl mx-auto text-balance">
                    {deckData.dream}
                  </h2>
                  <p className="text-sm text-slate-600">{deckData.clientName}</p>
                </div>
              )}

              {deckSlide === 2 && (
                <div className="space-y-4 py-4">
                  <h2 className="text-2xl font-black text-rose-700">
                    {isAr ? '1. تشخيص النزيف الحالي (Why Now?)' : '1. Current Revenue Leak Diagnosis'}
                  </h2>
                  <p className="text-base text-slate-800 bg-rose-50/70 border border-rose-200 rounded-xl p-5 leading-relaxed">
                    {deckData.pain}
                  </p>
                  <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 text-sm font-bold text-slate-900 tabular-nums">
                    {isAr ? 'تكلفة التأخير الحالية:' : 'Estimated Monthly Cost of Inaction:'}{' '}
                    {deckData.monthlyBleed.toLocaleString()} EGP / mo ({(deckData.monthlyBleed * 12).toLocaleString()} / yr)
                  </div>
                </div>
              )}

              {deckSlide === 3 && (
                <div className="space-y-4 py-4">
                  <h2 className="text-2xl font-black text-blue-700">
                    {isAr ? '2. خارطة الحل من 3 ركائز (The Mechanism)' : '2. The 3-Pillar Execution Mechanism'}
                  </h2>
                  <div className="bg-sky-50/60 border border-sky-200 rounded-xl p-6 text-base text-slate-900 leading-relaxed">
                    {deckData.mechanism}
                  </div>
                </div>
              )}

              {deckSlide === 4 && (
                <div className="space-y-4 py-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-black text-slate-900">
                      {isAr ? '3. كل ما تستلمه (اضغط لكشف البنود بالترتيب)' : '3. Everything Included (Click Row by Row to Reveal)'}
                    </h2>
                    <span className="text-sm font-mono font-black text-amber-700 tabular-nums">
                      {isAr ? 'القيمة الإجمالية:' : 'Total Stack:'} {deckData.totalValue.toLocaleString()} EGP
                    </span>
                  </div>
                  <div className="space-y-2">
                    {deckData.stackItems.map((item, idx) => {
                      const shown = !!revealedStack[idx];
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setRevealedStack({ ...revealedStack, [idx]: true })}
                          className={`w-full text-start p-4 rounded-xl border transition-all cursor-pointer ${
                            shown
                              ? 'bg-emerald-50/60 border-emerald-200 text-slate-900 font-bold'
                              : 'bg-slate-50 border-slate-200 text-slate-400'
                          }`}
                        >
                          {shown ? `✓ ${item}` : isAr ? `اضغط لكشف البند #${idx + 1}` : `Click to reveal Value Item #${idx + 1}`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {deckSlide === 5 && (
                <div className="space-y-5 py-4 text-center">
                  <div className="text-sm text-slate-500 line-through font-mono tabular-nums">
                    {isAr ? 'القيمة المستقلة:' : 'Normal Standalone Value:'} {deckData.totalValue.toLocaleString()} EGP
                  </div>
                  <div className="text-4xl font-black text-emerald-700 font-mono tabular-nums">
                    {deckData.price.toLocaleString()} EGP
                  </div>
                  <div className="text-xs font-bold text-blue-700">
                    {deckAnchorRatio}x {isAr ? 'مضاعف القيمة مقابل السعر' : 'Value-to-Price Anchor Ratio'}
                  </div>
                  <div className="max-w-2xl mx-auto bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 text-sm font-bold text-emerald-900">
                    {deckData.guarantee}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          VIEW 5: FUNNEL WAR ROOM (KPI CALCULATOR + BOTTLENECK + BOM CSV)
          ===================================================================== */}
      {activeTool === 'war-room' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isAr ? 'التاريخ' : 'Period'}</label>
                <input
                  type="date"
                  value={warInputs.date}
                  onChange={(e) => setWarInputs({ ...warInputs, date: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isAr ? 'صرف الإعلانات' : 'Ad Spend'}</label>
                <input
                  type="number"
                  value={warInputs.spend}
                  onChange={(e) => setWarInputs({ ...warInputs, spend: Math.max(0, Number(e.target.value)) })}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isAr ? 'الليدز (Leads)' : 'Leads'}</label>
                <input
                  type="number"
                  value={warInputs.leads}
                  onChange={(e) => setWarInputs({ ...warInputs, leads: Math.max(0, Number(e.target.value)) })}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isAr ? 'حجوزات (Booked)' : 'Booked'}</label>
                <input
                  type="number"
                  value={warInputs.booked}
                  onChange={(e) => setWarInputs({ ...warInputs, booked: Math.max(0, Number(e.target.value)) })}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isAr ? 'حضور (Shows)' : 'Shows'}</label>
                <input
                  type="number"
                  value={warInputs.shows}
                  onChange={(e) => setWarInputs({ ...warInputs, shows: Math.max(0, Number(e.target.value)) })}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isAr ? 'صفقات (Closed)' : 'Closed'}</label>
                <input
                  type="number"
                  value={warInputs.closed}
                  onChange={(e) => setWarInputs({ ...warInputs, closed: Math.max(0, Number(e.target.value)) })}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">{isAr ? 'الكاش (Cash)' : 'Cash Collected'}</label>
                <input
                  type="number"
                  value={warInputs.cash}
                  onChange={(e) => setWarInputs({ ...warInputs, cash: Math.max(0, Number(e.target.value)) })}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono tabular-nums"
                />
              </div>
            </div>

            {/* 4 Key Unit Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
                <div className="text-xs text-slate-600">ROAS</div>
                <div className="text-2xl font-black font-mono tabular-nums text-emerald-700">
                  {warMetrics.roas.toFixed(2)}x
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="text-xs text-slate-600">CPL ({isAr ? 'تكلفة الليد' : 'Cost/Lead'})</div>
                <div className="text-2xl font-black font-mono tabular-nums text-slate-900">
                  {Math.round(warMetrics.cpl).toLocaleString()}
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="text-xs text-slate-600">CAC ({isAr ? 'تكلفة العميل' : 'Cost/Sale'})</div>
                <div className="text-2xl font-black font-mono tabular-nums text-slate-900">
                  {Math.round(warMetrics.cac).toLocaleString()}
                </div>
              </div>
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4">
                <div className="text-xs text-slate-600">AOV ({isAr ? 'متوسط الفاتورة' : 'Cash/Sale'})</div>
                <div className="text-2xl font-black font-mono tabular-nums text-amber-800">
                  {Math.round(warMetrics.aov).toLocaleString()}
                </div>
              </div>
            </div>

            {/* 3 Benchmark Bars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {[
                { name: isAr ? 'Book Rate (الهدف ≥ 25%)' : 'Book Rate (Target ≥ 25%)', val: warMetrics.bookRate, target: 25 },
                { name: isAr ? 'Show Rate (الهدف ≥ 65%)' : 'Show Rate (Target ≥ 65%)', val: warMetrics.showRate, target: 65 },
                { name: isAr ? 'Close Rate (الهدف ≥ 25%)' : 'Close Rate (Target ≥ 25%)', val: warMetrics.closeRate, target: 25 },
              ].map((b, i) => {
                const healthy = b.val >= b.target;
                return (
                  <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1.5">
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-700">{b.name}</span>
                      <span className={`font-mono tabular-nums ${healthy ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {b.val.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full ${healthy ? 'bg-emerald-600' : 'bg-rose-500'}`}
                        style={{ width: `${Math.min(100, b.val)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Primary Bottleneck Callout */}
            <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 text-xs">
                <div className="font-black text-rose-800">
                  {isAr ? 'العُقدة #1 في القمع الآن:' : '#1 Funnel Bottleneck Detected:'}{' '}
                  {isAr ? warMetrics.primaryBottleneck.labelAr : warMetrics.primaryBottleneck.labelEn}
                </div>
                <p className="text-slate-700">
                  {isAr ? warMetrics.primaryBottleneck.fixAr : warMetrics.primaryBottleneck.fixEn}
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleLogWarRoom}
                  className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  {isAr ? 'حفظ في السجل' : 'Log Period'}
                </button>
                <button
                  type="button"
                  onClick={handleExportWarCsv}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isAr ? 'تصدير CSV' : 'Export CSV'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* History Table */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 overflow-x-auto">
            <h3 className="text-sm font-black text-slate-900 mb-3">
              {isAr ? 'سجل الأداء التاريخي (LocalStorage)' : 'Logged Funnel Periods'}
            </h3>
            <table className="w-full text-xs text-start">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 text-start">{isAr ? 'التاريخ' : 'Date'}</th>
                  <th className="py-2 text-end">{isAr ? 'الصرف' : 'Spend'}</th>
                  <th className="py-2 text-end">{isAr ? 'ليدز' : 'Leads'}</th>
                  <th className="py-2 text-end">{isAr ? 'حضور' : 'Shows'}</th>
                  <th className="py-2 text-end">{isAr ? 'مغلق' : 'Closed'}</th>
                  <th className="py-2 text-end">{isAr ? 'الكاش' : 'Cash'}</th>
                  <th className="py-2 text-end">ROAS</th>
                  <th className="py-2 text-start ps-4">{isAr ? 'العُقدة' : 'Bottleneck'}</th>
                </tr>
              </thead>
              <tbody>
                {warLogs.map((row) => (
                  <tr key={row.id} className="border-b border-slate-100">
                    <td className="py-2 font-mono tabular-nums">{row.date}</td>
                    <td className="py-2 text-end font-mono tabular-nums">{row.spend.toLocaleString()}</td>
                    <td className="py-2 text-end font-mono tabular-nums">{row.leads}</td>
                    <td className="py-2 text-end font-mono tabular-nums">{row.shows}</td>
                    <td className="py-2 text-end font-mono tabular-nums">{row.closed}</td>
                    <td className="py-2 text-end font-mono tabular-nums font-bold text-emerald-700">{row.cash.toLocaleString()}</td>
                    <td className="py-2 text-end font-mono tabular-nums font-bold text-blue-700">{row.roas}</td>
                    <td className="py-2 ps-4 text-slate-700">{row.bottleneck}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* =====================================================================
          VIEW 6: 100M CEO TYCOON 12-MONTH SIMULATION
          ===================================================================== */}
      {activeTool === 'tycoon' && (
        <div className="space-y-6">
          {/* HUD Bar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 grid grid-cols-2 sm:grid-cols-5 gap-3 items-center">
            <div>
              <div className="text-xs text-slate-500">{isAr ? 'الشهر' : 'Month'}</div>
              <div className="text-2xl font-black font-mono tabular-nums text-blue-700">
                {Math.min(tycoonState.month, 12)} / 12
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">{isAr ? 'الكاش البنكي' : 'Bank Cash'}</div>
              <div className={`text-xl font-black font-mono tabular-nums ${tycoonState.cash < 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
                {tycoonState.cash.toLocaleString()} EGP
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">{isAr ? 'الدخل المتكرر MRR' : 'Monthly MRR'}</div>
              <div className="text-xl font-black font-mono tabular-nums text-slate-900">
                {tycoonState.mrr.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">{isAr ? 'العملاء والتسرّب' : 'Clients · Churn'}</div>
              <div className="text-lg font-black font-mono tabular-nums text-slate-900">
                {tycoonState.clients} · {tycoonState.churn.toFixed(1)}%
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={resetTycoon}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'ابدأ من الشهر 1' : 'Restart Sim'}</span>
              </button>
            </div>
          </div>

          {!isTycoonGameOver && !isTycoonComplete ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-3 text-xs font-semibold text-amber-950">
                {isAr ? tycoonState.lastFeedbackAr : tycoonState.lastFeedbackEn}
              </div>

              <div className="space-y-1">
                <div className="text-xs font-bold text-blue-700">
                  {isAr ? `حدث الشهر #${currentTycoonEvent.id}` : `Month ${currentTycoonEvent.id} Executive Crisis`}
                </div>
                <h3 className="text-xl font-black text-slate-900">
                  {isAr ? currentTycoonEvent.titleAr : currentTycoonEvent.titleEn}
                </h3>
                <p className="text-sm text-slate-600">
                  {isAr ? currentTycoonEvent.storyAr : currentTycoonEvent.storyEn}
                </p>
              </div>

              <div className="space-y-2.5">
                {currentTycoonEvent.choices.map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleTycoonChoice(idx as 0 | 1 | 2)}
                    className="w-full text-start p-4 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 text-xs sm:text-sm font-bold text-slate-800 transition-colors cursor-pointer"
                  >
                    {isAr ? c.labelAr : c.labelEn}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-4">
              {isTycoonGameOver ? (
                <>
                  <Flame className="w-10 h-10 text-rose-600 mx-auto" />
                  <h3 className="text-2xl font-black text-rose-700">
                    {isAr ? 'انتهى الكاش — إفلاس تشغيلي!' : 'Cash Exhausted — Operational Bankruptcy'}
                  </h3>
                  <p className="text-sm text-slate-600 max-w-lg mx-auto">
                    {isAr ? tycoonState.lastFeedbackAr : tycoonState.lastFeedbackEn}
                  </p>
                </>
              ) : (
                <>
                  <Award className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="text-2xl font-black text-slate-900">
                    {isAr ? 'تقييم التخارج بعد 12 شهراً (EBITDA Exit)' : '12-Month Acquisition & Exit Valuation'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                      <div className="text-xs text-slate-500">{isAr ? 'صافي EBITDA السنوي' : 'Annual EBITDA'}</div>
                      <div className="text-lg font-black font-mono tabular-nums text-slate-900">
                        {tycoonExitSummary.annualProfit.toLocaleString()} EGP
                      </div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                      <div className="text-xs text-slate-500">{isAr ? 'معامل البيع Multiple' : 'Exit Multiple'}</div>
                      <div className="text-lg font-black font-mono tabular-nums text-blue-700">
                        {tycoonExitSummary.multiple}x
                      </div>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                      <div className="text-xs text-emerald-800">{isAr ? 'قيمة التخارج الكلية' : 'Total Exit Valuation'}</div>
                      <div className="text-lg font-black font-mono tabular-nums text-emerald-700">
                        {tycoonExitSummary.valuation.toLocaleString()} EGP
                      </div>
                    </div>
                  </div>
                </>
              )}
              <button
                type="button"
                onClick={resetTycoon}
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
              >
                {isAr ? 'العب جولة جديدة' : 'Play Another 12-Month Run'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          VIEW 7: COMPETITOR TEARDOWN 6-DIMENSION RADAR
          ===================================================================== */}
      {activeTool === 'radar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-black text-slate-900">
              {isAr ? 'تعديل أطراف المقارنة والـ 6 محاور (1–10)' : 'Configure Competing Offers (1–10)'}
            </h3>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <label className="block font-bold text-emerald-700 mb-1">{isAr ? 'أنت' : 'You'}</label>
                <input
                  type="text"
                  value={radarNames.you}
                  onChange={(e) => setRadarNames({ ...radarNames, you: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50/40 font-bold"
                />
              </div>
              <div>
                <label className="block font-bold text-rose-700 mb-1">{isAr ? 'منافس 1' : 'Comp 1'}</label>
                <input
                  type="text"
                  value={radarNames.comp1}
                  onChange={(e) => setRadarNames({ ...radarNames, comp1: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-rose-300 bg-rose-50/40 font-bold"
                />
              </div>
              <div>
                <label className="block font-bold text-sky-700 mb-1">{isAr ? 'منافس 2' : 'Comp 2'}</label>
                <input
                  type="text"
                  value={radarNames.comp2}
                  onChange={(e) => setRadarNames({ ...radarNames, comp2: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-sky-300 bg-sky-50/40 font-bold"
                />
              </div>
            </div>

            <div className="space-y-3">
              {competitorRadarAxes.map((ax) => {
                const s = radarScores[ax.key];
                return (
                  <div key={ax.key} className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between font-bold text-slate-900">
                      <span>{isAr ? ax.labelAr : ax.labelEn}</span>
                      <span className="font-mono tabular-nums text-[11px] text-slate-600">
                        {s.you} vs {s.comp1} vs {s.comp2}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={s.you}
                        onChange={(e) =>
                          setRadarScores({
                            ...radarScores,
                            [ax.key]: { ...s, you: Number(e.target.value) },
                          })
                        }
                        className="accent-emerald-600"
                      />
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={s.comp1}
                        onChange={(e) =>
                          setRadarScores({
                            ...radarScores,
                            [ax.key]: { ...s, comp1: Number(e.target.value) },
                          })
                        }
                        className="accent-rose-600"
                      />
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={s.comp2}
                        onChange={(e) =>
                          setRadarScores({
                            ...radarScores,
                            [ax.key]: { ...s, comp2: Number(e.target.value) },
                          })
                        }
                        className="accent-sky-600"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Clean SVG Hexagonal Radar + Widest Gap Script */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
              <svg viewBox="0 0 300 300" className="w-64 h-64 shrink-0" role="img" aria-label="Competitor Radar">
                {[0.25, 0.5, 0.75, 1].map((r, i) => {
                  const pts = competitorRadarAxes
                    .map((_, idx) => {
                      const angle = (Math.PI * 2 * idx) / 6 - Math.PI / 2;
                      return `${(150 + Math.cos(angle) * 112 * r).toFixed(1)},${(150 + Math.sin(angle) * 112 * r).toFixed(1)}`;
                    })
                    .join(' ');
                  return (
                    <polygon key={i} points={pts} fill="none" stroke="#e2e8f0" strokeWidth="1" />
                  );
                })}
                {competitorRadarAxes.map((ax, idx) => {
                  const angle = (Math.PI * 2 * idx) / 6 - Math.PI / 2;
                  const x2 = 150 + Math.cos(angle) * 112;
                  const y2 = 150 + Math.sin(angle) * 112;
                  const lx = 150 + Math.cos(angle) * 130;
                  const ly = 150 + Math.sin(angle) * 130;
                  return (
                    <g key={ax.key}>
                      <line x1={150} y1={150} x2={x2} y2={y2} stroke="#cbd5e1" strokeWidth="1" />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="8.5"
                        fontWeight="700"
                        fill="#334155"
                      >
                        {isAr ? ax.labelAr.split(' ')[0] : ax.labelEn.split(' ')[0]}
                      </text>
                    </g>
                  );
                })}
                <polygon points={getPolygonPoints('comp2')} fill="#0284c7" fillOpacity="0.14" stroke="#0284c7" strokeWidth="1.5" />
                <polygon points={getPolygonPoints('comp1')} fill="#e11d48" fillOpacity="0.16" stroke="#e11d48" strokeWidth="1.8" />
                <polygon points={getPolygonPoints('you')} fill="#059669" fillOpacity="0.26" stroke="#059669" strokeWidth="2.5" />
              </svg>

              <div className="flex-1 w-full space-y-3 text-xs">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                    <div className="font-bold text-emerald-800 truncate">{radarNames.you}</div>
                    <div className="text-lg font-black font-mono tabular-nums text-emerald-700">{radarTotals.you}/60</div>
                  </div>
                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-2.5">
                    <div className="font-bold text-rose-800 truncate">{radarNames.comp1}</div>
                    <div className="text-lg font-black font-mono tabular-nums text-rose-700">{radarTotals.comp1}/60</div>
                  </div>
                  <div className="bg-sky-50 border border-sky-200 rounded-xl p-2.5">
                    <div className="font-bold text-sky-800 truncate">{radarNames.comp2}</div>
                    <div className="text-lg font-black font-mono tabular-nums text-sky-700">{radarTotals.comp2}/60</div>
                  </div>
                </div>

                <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-slate-900">
                      {isAr ? 'رسالة الواتساب لأوسع فجوة ضد المنافس:' : 'Widest-Gap WhatsApp Positioning Script:'}
                    </strong>
                    <button
                      type="button"
                      onClick={() => copyText(radarWhatsAppPitch)}
                      className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{isAr ? 'نسخ' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="text-slate-800 leading-relaxed">{radarWhatsAppPitch}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <LessonMentalDrillStudio unitKey={`protool-${activeTool}`} lang={lang} />
    </div>
  );
};
