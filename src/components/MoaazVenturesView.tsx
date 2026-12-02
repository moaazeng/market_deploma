import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  BookOpen,
  Briefcase,
  Check,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  Eraser,
  Layers,
  PenTool,
  Pill,
  Rocket,
  RotateCcw,
  Square,
  TrendingUp,
} from 'lucide-react';
import { Language } from '../types';
import type { VentureChecklistDayGroup } from '../types/hormozi';
import {
  basaer60DayPlan,
  basaerArticleCampaigns,
  basaerBottlenecks,
  basaerTenObjections,
  empireEightPrivateRules,
  empireFourProjects,
  empireWeeklySchedule,
  erp10Objections,
  erpDataEntryPipelines,
  erpDecisionCockpits,
  erpPersonaPitches,
  erpValueStackItems,
  iron12Objections,
  iron90DayPlan,
  ironFieldRoleplays,
  ironFieldScripts,
  ironFourDoctorSegments,
  ironLinkedinSuite,
  ironMoneyModelPillars,
  ironSixLeadChannels,
  moaazSixUnfairReasons,
  moaazValueStackItems,
  moaazWhiteboardTimeline,
  tawfiq60DayPlan,
  tawfiqAiCoachPrompt,
  tawfiqFiveKillers,
  tawfiqFourObjections,
  tawfiqFourScripts,
  tawfiqThreePivots,
} from '../data/hormoziToolsAndVenturesData';

interface Props {
  lang: Language;
}

type VentureHubId = 'whiteboard' | 'empire' | 'basaer' | 'tawfiq' | 'iron' | 'erpnext';

const STORAGE_VENTURE_CHECKS_KEY = 'sc_moaaz_venture_checks_v1';

export const MoaazVenturesView: React.FC<Props> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [activeHub, setActiveHub] = useState<VentureHubId>('whiteboard');
  const [toastMsg, setToastMsg] = useState<string>('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 2400);
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(isAr ? 'تم النسخ للحافظة بنجاح' : 'Copied to clipboard');
    } catch {
      showToast(isAr ? 'تعذر النسخ التلقائي' : 'Copy unavailable');
    }
  };

  /* Persistent Checklists for Basaer, Tawfiq, Iron */
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_VENTURE_CHECKS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_VENTURE_CHECKS_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore
    }
  }, [checkedMap]);

  const toggleTask = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  /* Interactive Live Whiteboard Drawing Overlay */
  const [drawEnabled, setDrawEnabled] = useState<boolean>(false);
  const [penColor, setPenColor] = useState<string>('#e11d48');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef<boolean>(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    showToast(isAr ? 'تم مسح لوحة الرسم' : 'Cleared whiteboard ink');
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawEnabled || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / Math.max(1, rect.width);
    const scaleY = canvasRef.current.height / Math.max(1, rect.height);
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawEnabled || !drawingRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / Math.max(1, rect.width);
    const scaleY = canvasRef.current.height / Math.max(1, rect.height);
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    ctx.lineTo((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
    ctx.stroke();
  };

  const handleCanvasPointerUp = () => {
    drawingRef.current = false;
  };

  /* =========================================================================
     HUB 1: MOAAZ 403M WHITEBOARD STATE
     ========================================================================= */
  const [coiLossPerMonth, setCoiLossPerMonth] = useState<number>(35000);
  const [selectedTier, setSelectedTier] = useState<'self' | 'vip'>('self');
  const [selectedTimelineIdx, setSelectedTimelineIdx] = useState<number>(4);
  const [qualDrawerOpen, setQualDrawerOpen] = useState<boolean>(false);
  const [qualForm, setQualForm] = useState({
    name: '',
    biz: '',
    monthlyRev: '100K–300K EGP',
    bottleneck: '',
  });

  const moaazApplicationText = useMemo(() => {
    return isAr
      ? `طلب انضمام (${selectedTier === 'vip' ? 'الباقة التنفيذية 1-on-1 — 35,000ج' : 'باقة النظام الكامل — 6,000ج'})\n• الاسم: ${qualForm.name || 'غير محدد'}\n• المشروع/المجال: ${qualForm.biz || 'غير محدد'}\n• الدخل الشهري الحالي: ${qualForm.monthlyRev}\n• أكبر عقبة: ${qualForm.bottleneck || 'تقفيل الصفقات وتنظيم القمع'}`
      : `Moaaz Roushdy OS Application (${selectedTier === 'vip' ? '1-on-1 Advisory — 35,000 EGP' : 'Full Self-OS — 6,000 EGP'})\n• Name: ${qualForm.name || 'N/A'}\n• Business: ${qualForm.biz || 'N/A'}\n• Current Monthly Revenue: ${qualForm.monthlyRev}\n• Core Bottleneck: ${qualForm.bottleneck || 'Closing & Conversion'}`;
  }, [isAr, qualForm, selectedTier]);

  /* =========================================================================
     HUB 2: 4-PROJECT EMPIRE MASTERPLAN STATE
     ========================================================================= */
  const [empireStrategy, setEmpireStrategy] = useState<'cash' | 'steady' | 'impact'>('cash');
  const [simErpDeals, setSimErpDeals] = useState<number>(2);
  const [simIronBoxes, setSimIronBoxes] = useState<number>(600);
  const [simAppEgp, setSimAppEgp] = useState<number>(46000);

  const empireSimTotals = useMemo(() => {
    const erpRev = simErpDeals * 70000;
    const ironRev = simIronBoxes * 45;
    const monthlyTotal = erpRev + ironRev + simAppEgp;
    const annualProfit = monthlyTotal * 12 * 0.55;
    const exit45x = Math.round(annualProfit * 4.5);
    return { erpRev, ironRev, monthlyTotal, annualProfit, exit45x };
  }, [simErpDeals, simIronBoxes, simAppEgp]);

  /* =========================================================================
     HUB 3: BASAER GROWTH OS STATE
     ========================================================================= */
  const [basaerMonetizeTab, setBasaerMonetizeTab] = useState<'tawfiq' | 'print' | 'b2b'>('tawfiq');
  const [basaerVisitors, setBasaerVisitors] = useState<number>(25000);
  const [basaerBooks, setBasaerBooks] = useState<number>(120);
  const [basaerTawfiqSubs, setBasaerTawfiqSubs] = useState<number>(45);
  const [basaerCampaignIdx, setBasaerCampaignIdx] = useState<number>(0);
  const [basaerObjIdx, setBasaerObjIdx] = useState<number>(0);

  const basaerSimTotal = basaerBooks * 200 + basaerTawfiqSubs * 499;

  /* =========================================================================
     HUB 4: TAWFIQ APP OS STATE
     ========================================================================= */
  const [tawfiqPivotKey, setTawfiqPivotKey] = useState<string>(tawfiqThreePivots[0].key);
  const [tawfiqDownloads, setTawfiqDownloads] = useState<number>(2000);
  const [tawfiqConvPct, setTawfiqConvPct] = useState<number>(3);
  const [tawfiqBulkPacks, setTawfiqBulkPacks] = useState<number>(2);
  const [tawfiqObjIdx, setTawfiqObjIdx] = useState<number>(0);

  const tawfiqSimRevenue = useMemo(() => {
    const vipBuyers = Math.round((tawfiqDownloads * tawfiqConvPct) / 100);
    return vipBuyers * 499 + tawfiqBulkPacks * 12000;
  }, [tawfiqDownloads, tawfiqConvPct, tawfiqBulkPacks]);

  /* =========================================================================
     HUB 5: IRON PHARMA + LINKEDIN REP OS STATE
     ========================================================================= */
  const [ironProfitPerBox, setIronProfitPerBox] = useState<number>(70);
  const [ironBribeCost, setIronBribeCost] = useState<number>(4000);
  const [ironTrojanBudget, setIronTrojanBudget] = useState<number>(850);
  const [ironHrTab, setIronHrTab] = useState<'bool' | 'job' | 'dm' | 'pay' | 'boot'>('bool');
  const [repVisitsPerDay, setRepVisitsPerDay] = useState<number>(15);
  const [repBasePay, setRepBasePay] = useState<number>(4000);
  const [repBoxesSold, setRepBoxesSold] = useState<number>(350);
  const [ironObjFilter, setIronObjFilter] = useState<'all' | 'doc' | 'pharm' | 'pat'>('all');
  const [ironObjIdx, setIronObjIdx] = useState<number>(0);
  const [ironRpScenario, setIronRpScenario] = useState<'doc' | 'pharm'>('doc');
  const [ironRpStep, setIronRpStep] = useState<number>(0);
  const [ironRpTrust, setIronRpTrust] = useState<number>(40);
  const [ironRpReply, setIronRpReply] = useState<{ reply: string; coach: string } | null>(null);

  const ironTrojanBreakEven = Math.ceil(
    ironTrojanBudget / Math.max(1, ironProfitPerBox)
  );
  const ironBribeBreakEven = Math.ceil(
    ironBribeCost / Math.max(1, ironProfitPerBox)
  );
  const repTotalComp = repBasePay + repBoxesSold * 15;
  const repRevenueGenerated = repBoxesSold * 180;

  const filteredIronObjections = useMemo(() => {
    if (ironObjFilter === 'all') return iron12Objections;
    return iron12Objections.filter((o) => o.category === ironObjFilter);
  }, [ironObjFilter]);

  /* =========================================================================
     HUB 6: AI-ERPNEXT PITCH & BD WARBOOK STATE
     ========================================================================= */
  const [erpMode, setErpMode] = useState<'deck' | 'warbook'>('deck');
  const [erpSlide, setErpSlide] = useState<number>(1);
  const [erpPipelineIdx, setErpPipelineIdx] = useState<number>(0);
  const [erpCockpitIdx, setErpCockpitIdx] = useState<number>(0);
  const [erpDeadStock, setErpDeadStock] = useState<number>(35000);
  const [erpManualCost, setErpManualCost] = useState<number>(20000);
  const [erpStackRevealed, setErpStackRevealed] = useState<Record<number, boolean>>({ 0: true });
  const [erpPersonaIdx, setErpPersonaIdx] = useState<number>(0);
  const [erpObjIdx, setErpObjIdx] = useState<number>(0);

  const erpAnnualWaste = (erpDeadStock + erpManualCost) * 12;

  const renderChecklistSection = (groups: VentureChecklistDayGroup[]) => {
    const allIds = groups.flatMap((g) => g.tasks.map((t) => t.id));
    const doneCount = allIds.filter((id) => checkedMap[id]).length;
    const pct = Math.round((doneCount / Math.max(1, allIds.length)) * 100);
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <h4 className="text-sm font-black text-slate-900">
            {isAr ? 'خطة التنفيذ الميدانية (محفوظة تلقائياً)' : 'Persistent Action Plan Checklist'}
          </h4>
          <span className="text-xs font-mono font-bold text-emerald-700 tabular-nums">
            {doneCount}/{allIds.length} ({pct}%)
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {groups.map((grp, gi) => (
            <div key={gi} className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-black text-blue-800">
                {isAr ? grp.phaseTitleAr : grp.phaseTitleEn}
              </div>
              <div className="space-y-2">
                {grp.tasks.map((t) => {
                  const checked = !!checkedMap[t.id];
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTask(t.id)}
                      className={`w-full text-start flex items-start gap-2 text-xs p-2 rounded-lg transition-colors cursor-pointer ${
                        checked ? 'bg-emerald-50 text-emerald-900 line-through opacity-80' : 'bg-white text-slate-800 border border-slate-200'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span>{isAr ? t.textAr : t.textEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const hubs: { id: VentureHubId; labelEn: string; labelAr: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'whiteboard', labelEn: '403M Exit Whiteboard', labelAr: 'سبورة رؤية الـ 403M', icon: TrendingUp },
    { id: 'empire', labelEn: '4-Project Empire OS', labelAr: 'دستور المشاريع الـ 4', icon: Layers },
    { id: 'basaer', labelEn: 'Basaer Growth OS', labelAr: 'منظومة بصائر', icon: BookOpen },
    { id: 'tawfiq', labelEn: 'Tawfiq App OS', labelAr: 'تطبيق توفيق', icon: Rocket },
    { id: 'iron', labelEn: 'Iron + LinkedIn Reps', labelAr: 'الحديد + مناديب لينكدإن', icon: Pill },
    { id: 'erpnext', labelEn: 'AI-ERPNext Pitch & BD', labelAr: 'AI-ERPNext وكتاب المبيعات', icon: Cpu },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Whiteboard Marker Toggle */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <span>{isAr ? 'مركز معاذ رشدي والتنفيذ العملي' : 'Moaaz Roushdy Blueprint & Venture Command'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? '6 أنظمة متكاملة بنسبة 100%' : 'All 6 Executive Playbooks Native'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight text-balance">
            {isAr
              ? 'رؤية الـ 403 مليون جنيه + أنظمة تشغيل المشاريع الأربعة'
              : '403M EGP Exit Whiteboard & 4 Venture Operating Systems'}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            {isAr
              ? 'كل كلمة وأداة ومحاكي من سبورة معاذ رشدي، الدستور الموحد للمشاريع الأربعة، بصائر، تطبيق توفيق، شركة الحديد ومناديب LinkedIn، وعرض AI-ERPNext.'
              : 'Complete interactive execution OS across Moaaz Roushdy 2026–2031 Exit Vision, 4-Project Unified Masterplan, Basaer, Tawfiq, Iron Pharma + LinkedIn Reps, and AI-ERPNext Pitch & Warbook.'}
          </p>
        </div>

        {/* Whiteboard Marker Overlay Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0 bg-slate-50 border border-slate-200 rounded-xl p-2.5">
          <button
            type="button"
            onClick={() => setDrawEnabled(!drawEnabled)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              drawEnabled ? 'bg-rose-600 text-white' : 'bg-white border border-slate-200 text-slate-800'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>{isAr ? (drawEnabled ? 'قلم السبورة: شغال' : 'قلم السبورة الحي') : drawEnabled ? 'Marker: Active' : 'Whiteboard Marker'}</span>
          </button>
          {drawEnabled && (
            <>
              {[
                { color: '#e11d48', label: 'Rose' },
                { color: '#d97706', label: 'Amber' },
                { color: '#0f172a', label: 'Ink' },
              ].map((p) => (
                <button
                  key={p.color}
                  type="button"
                  onClick={() => setPenColor(p.color)}
                  aria-label={p.label}
                  className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                    penColor === p.color ? 'border-blue-600 scale-110' : 'border-white'
                  }`}
                  style={{ backgroundColor: p.color }}
                />
              ))}
              <button
                type="button"
                onClick={clearCanvas}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>{isAr ? 'مسح' : 'Clear'}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-6 end-6 z-50 bg-white border border-emerald-300 shadow-lg rounded-xl px-4 py-2.5 flex items-center gap-2 text-xs font-bold text-emerald-800"
        >
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 6-Hub Segmented Rail */}
      <div className="bg-white border border-slate-200 rounded-2xl p-2 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 min-w-max">
          {hubs.map((h) => {
            const Icon = h.icon;
            const active = activeHub === h.id;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => setActiveHub(h.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-slate-950' : 'text-slate-500'}`} />
                <span>{isAr ? h.labelAr : h.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Drawing Canvas Wrapper */}
      <div className="relative">
        {drawEnabled && (
          <canvas
            ref={canvasRef}
            width={1200}
            height={780}
            onPointerDown={handleCanvasPointerDown}
            onPointerMove={handleCanvasPointerMove}
            onPointerUp={handleCanvasPointerUp}
            onPointerLeave={handleCanvasPointerUp}
            className="absolute inset-0 w-full h-full z-30 cursor-crosshair rounded-2xl border-2 border-dashed border-rose-400 bg-white/10"
          />
        )}

        {/* ===================================================================
            HUB 1: MOAAZ ROUSHDY 403M WHITEBOARD & TIMELINE
            =================================================================== */}
        {activeHub === 'whiteboard' && (
          <div className="space-y-6">
            {/* Whiteboard Mechanism & Value Eq */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <div className="text-xs font-semibold text-amber-700">
                    {isAr ? 'السبورة الحية · معاذ رشدي' : 'Live Strategy Whiteboard · Moaaz Roushdy'}
                  </div>
                  <h2 className="text-xl font-black text-slate-900">
                    {isAr
                      ? 'لماذا تفشل الشركات المصرية رغم المنتج الممتاز؟ وكيف تحولت لـ 403 مليون جنيه؟'
                      : 'Why Great Founders Plateau & The 403M EGP 5-Year Trajectory'}
                  </h2>
                </div>
                <div className="text-end font-mono tabular-nums">
                  <div className="text-xs text-slate-500">{isAr ? 'تقييم التخارج 2031' : '2031 Exit Valuation'}</div>
                  <div className="text-2xl font-black text-emerald-700">403,000,000 EGP</div>
                </div>
              </div>

              {/* 4-Step Sales System Diagram */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {[
                  {
                    step: '01',
                    tEn: 'Starving Market & Grand Slam Offer',
                    tAr: '01. العرض المغري والمجال الجعان',
                    dEn: 'Sell the Vacation & Risk-Reversed Outcome, not raw hours.',
                    dAr: 'بيع المصيف والنتيجة مضمونة المخاطرة، مش ساعات ومجهود.',
                  },
                  {
                    step: '02',
                    tEn: 'Speed < 60s + DM Qualification',
                    tAr: '02. الرد تحت 60 ثانية وتأهيل الشات',
                    dEn: 'Rapport → Qualify → Pain → Book without dropping price early.',
                    dAr: 'ترحيب → تأهيل → ألم → حجز بدون رمي السعر في الفراغ.',
                  },
                  {
                    step: '03',
                    tEn: 'C.L.O.S.E.R. + COI Anchoring',
                    tAr: '03. مكالمة 80% أسئلة + حسبة الخسارة',
                    dEn: 'Contrast your investment against monthly Cost of Inaction bleed.',
                    dAr: 'قارن سعرك بثمن عدم التحرك ونزيف كل شهر.',
                  },
                  {
                    step: '04',
                    tEn: '28-Day Recurring + 6.5x Exit',
                    tAr: '04. نظام 28 يوم وبيع الشركة بدونك',
                    dEn: '78% recurring cashflow + clean SOPs + 10-File Data Room.',
                    dAr: '78% دخل متكرر + SOPs بدون اعتماد على المؤسس.',
                  },
                ].map((b) => (
                  <div key={b.step} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
                    <div className="font-mono font-black text-blue-700">{b.step}</div>
                    <div className="font-black text-slate-900">{isAr ? b.tAr : b.tEn}</div>
                    <p className="text-slate-600 leading-relaxed">{isAr ? b.dAr : b.dEn}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* COI Slider + Value Stack */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black text-slate-900">
                    {isAr ? 'مكدّس القيمة (Value Stack — 240,000ج)' : '7-Item Sovereign Value Stack (240,000 EGP)'}
                  </h3>
                </div>
                <div className="space-y-2">
                  {moaazValueStackItems.map((item) => (
                    <div
                      key={item.num}
                      className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs"
                    >
                      <span className="font-bold text-slate-800">{isAr ? item.ar : item.en}</span>
                      <span className="font-mono font-black text-emerald-700 tabular-nums shrink-0">
                        {item.val.toLocaleString()} EGP
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-black text-slate-900">
                  {isAr ? 'حاسبة ثمن التأخير (Cost of Inaction)' : 'Live Cost of Inaction Calculator'}
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span className="text-slate-700">{isAr ? 'نزيف عدم الإغلاق الشهري:' : 'Monthly Missed Deal Bleed:'}</span>
                    <span className="font-mono tabular-nums text-rose-700">{coiLossPerMonth.toLocaleString()} EGP/mo</span>
                  </div>
                  <input
                    type="range"
                    min={5000}
                    max={250000}
                    step={5000}
                    value={coiLossPerMonth}
                    onChange={(e) => setCoiLossPerMonth(Number(e.target.value))}
                    className="w-full accent-rose-600"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-3">
                    <div className="text-[11px] text-rose-800">{isAr ? 'خسارة 12 شهراً' : '12-Month Bleed'}</div>
                    <div className="text-lg font-black font-mono tabular-nums text-rose-700">
                      {(coiLossPerMonth * 12).toLocaleString()} EGP
                    </div>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                    <div className="text-[11px] text-emerald-800">{isAr ? 'سعر الباقة' : 'Selected Offer'}</div>
                    <div className="text-lg font-black font-mono tabular-nums text-emerald-700">
                      {selectedTier === 'vip' ? '35,000' : '6,000'} EGP
                    </div>
                  </div>
                </div>

                {/* Tier Switcher */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedTier('self')}
                    className={`p-3 rounded-xl border text-start text-xs transition-colors cursor-pointer ${
                      selectedTier === 'self'
                        ? 'bg-blue-50 border-blue-400 text-slate-900'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="font-black">6,000 EGP</div>
                    <div>{isAr ? 'النظام الذاتي الكامل' : 'Full Self-OS Suite'}</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTier('vip')}
                    className={`p-3 rounded-xl border text-start text-xs transition-colors cursor-pointer ${
                      selectedTier === 'vip'
                        ? 'bg-amber-50 border-amber-400 text-slate-900'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="font-black">35,000 EGP</div>
                    <div>{isAr ? 'تنفيذ 1-on-1 مع معاذ' : '1-on-1 Advisory Tier'}</div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setQualDrawerOpen(!qualDrawerOpen)}
                  className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer"
                >
                  {isAr ? 'تعبئة طلب الانضمام (Pre-Suasion)' : 'Open Qualification Application'}
                </button>

                {qualDrawerOpen && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 text-xs">
                    <input
                      type="text"
                      value={qualForm.name}
                      onChange={(e) => setQualForm({ ...qualForm, name: e.target.value })}
                      placeholder={isAr ? 'الاسم الكامل' : 'Full Name'}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                    />
                    <input
                      type="text"
                      value={qualForm.biz}
                      onChange={(e) => setQualForm({ ...qualForm, biz: e.target.value })}
                      placeholder={isAr ? 'اسم الشركة / المجال' : 'Company / Niche'}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                    />
                    <input
                      type="text"
                      value={qualForm.bottleneck}
                      onChange={(e) => setQualForm({ ...qualForm, bottleneck: e.target.value })}
                      placeholder={isAr ? 'أكبر عقبة تريد حلها خلال 30 يوماً' : 'Primary 30-day bottleneck'}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => copyText(moaazApplicationText)}
                      className="w-full py-2 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isAr ? 'نسخ الطلب لإرساله على واتساب' : 'Copy Formatted WhatsApp Application'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Interactive 5-Stage Trajectory Timeline (2026 -> 2031 EXIT) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-black text-slate-900">
                  {isAr ? 'مسار الصعود 2026 → 2031 ومذكرات المشاعر الداخلية' : '5-Stage Trajectory (2026 → 2031 Exit) & Inner Journal'}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {moaazWhiteboardTimeline.map((st, idx) => (
                    <button
                      key={st.year}
                      type="button"
                      onClick={() => setSelectedTimelineIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                        selectedTimelineIdx === idx
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {st.year}
                    </button>
                  ))}
                </div>
              </div>

              {(() => {
                const st = moaazWhiteboardTimeline[selectedTimelineIdx];
                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                    <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                      <div className="flex flex-wrap gap-3 text-xs font-mono font-bold">
                        <span className="text-emerald-700 tabular-nums">{st.rev}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-blue-700 tabular-nums">{st.ebitda}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-600">{st.clients}</span>
                      </div>
                      <h4 className="text-base font-black text-slate-900">
                        {isAr ? st.headlineAr : st.headlineEn}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {isAr ? st.eventAr : st.eventEn}
                      </p>
                    </div>
                    <div className="lg:col-span-5 bg-amber-50/60 border border-amber-200 rounded-xl p-5 space-y-2">
                      <div className="text-xs font-black text-amber-800">
                        {isAr ? st.feelingTitleAr : st.feelingTitleEn}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed italic">
                        {isAr ? st.feelingBodyAr : st.feelingBodyEn}
                      </p>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* 6 Unfair Reasons */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {moaazSixUnfairReasons.map((r) => (
                <div key={r.num} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
                  <div className="text-xs font-mono font-bold text-blue-700">
                    {r.num} · {r.tag}
                  </div>
                  <h4 className="text-sm font-black text-slate-900">{isAr ? r.titleAr : r.titleEn}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{isAr ? r.bodyAr : r.bodyEn}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================
            HUB 2: 4-PROJECT UNIFIED EMPIRE MASTERPLAN
            =================================================================== */}
        {activeHub === 'empire' && (
          <div className="space-y-6">
            {/* 4 Projects Dual Engine Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {empireFourProjects.map((p) => (
                <div key={p.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={p.engineType === 'cash' ? 'text-emerald-700' : 'text-blue-700'}>
                      {isAr ? p.roleAr : p.roleEn}
                    </span>
                    <span className="font-mono text-slate-500">{isAr ? p.cashHorizonAr : p.cashHorizonEn}</span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900">{isAr ? p.nameAr : p.nameEn}</h3>
                  <div className="text-xs font-mono font-bold text-amber-700">{isAr ? p.ticketAr : p.ticketEn}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{isAr ? p.summaryAr : p.summaryEn}</p>
                </div>
              ))}
            </div>

            {/* Priority Allocator + Combined Monthly & 4.5x Exit Simulator */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-black text-slate-900">
                  {isAr ? 'موزع الأولويات + محاكي الإمبراطورية الموحدة (تخارج 4.5x)' : 'Priority Allocator & Combined 4.5x Empire Simulator'}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { k: 'cash' as const, en: '70% Cash Engine (ERP+Iron)', ar: '70% كاش سريع (ERP+الحديد)' },
                    { k: 'steady' as const, en: 'Balanced 50/50', ar: 'توزيع متوازن 50/50' },
                    { k: 'impact' as const, en: 'Scale Basaer/Tawfiq', ar: 'دفع بصائر وتوفيق' },
                  ].map((s) => (
                    <button
                      key={s.k}
                      type="button"
                      onClick={() => setEmpireStrategy(s.k)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        empireStrategy === s.k ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isAr ? s.ar : s.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between font-bold">
                    <span>{isAr ? 'صفقات AI-ERPNext شهرياً' : 'ERPNext Deals / Mo'}</span>
                    <span className="font-mono tabular-nums text-blue-700">{simErpDeals}</span>
                  </div>
                  <input type="range" min={0} max={8} value={simErpDeals} onChange={(e) => setSimErpDeals(Number(e.target.value))} className="w-full accent-blue-600" />
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between font-bold">
                    <span>{isAr ? 'علب الحديد المباعة/شهر' : 'Iron Boxes Sold / Mo'}</span>
                    <span className="font-mono tabular-nums text-emerald-700">{simIronBoxes}</span>
                  </div>
                  <input type="range" min={0} max={5000} step={100} value={simIronBoxes} onChange={(e) => setSimIronBoxes(Number(e.target.value))} className="w-full accent-emerald-600" />
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between font-bold">
                    <span>{isAr ? 'عائد توفيق + دفاتر بصائر/شهر' : 'Tawfiq + Basaer Print/Mo'}</span>
                    <span className="font-mono tabular-nums text-amber-700">{simAppEgp.toLocaleString()}</span>
                  </div>
                  <input type="range" min={0} max={300000} step={5000} value={simAppEgp} onChange={(e) => setSimAppEgp(Number(e.target.value))} className="w-full accent-amber-600" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="text-xs text-slate-500">{isAr ? 'الدخل الشهري المجمع' : 'Combined Monthly Cash'}</div>
                  <div className="text-2xl font-black font-mono tabular-nums text-slate-900">
                    {empireSimTotals.monthlyTotal.toLocaleString()} EGP
                  </div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="text-xs text-blue-800">{isAr ? 'صافي EBITDA السنوي (55%)' : 'Annual EBITDA (55%)'}</div>
                  <div className="text-2xl font-black font-mono tabular-nums text-blue-700">
                    {Math.round(empireSimTotals.annualProfit).toLocaleString()} EGP
                  </div>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                  <div className="text-xs text-emerald-800">{isAr ? 'تقييم التخارج 4.5x' : '4.5x Empire Exit Value'}</div>
                  <div className="text-2xl font-black font-mono tabular-nums text-emerald-700">
                    {empireSimTotals.exit45x.toLocaleString()} EGP
                  </div>
                </div>
              </div>
            </div>

            {/* 8 Private Rules */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {empireEightPrivateRules.map((rule) => (
                <div key={rule.num} className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                  <h4 className="text-xs font-black text-slate-900">{isAr ? rule.titleAr : rule.titleEn}</h4>
                  <p className="text-xs text-slate-600">{isAr ? rule.bodyAr : rule.bodyEn}</p>
                </div>
              ))}
            </div>

            {/* Weekly Sat-Thu Operating Schedule */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 overflow-x-auto">
              <h3 className="text-base font-black text-slate-900 mb-3">
                {isAr ? 'الجدول الأسبوعي التنفيذي الموحد (السبت ← الخميس)' : 'Unified Weekly Executive Cadence (Sat–Thu)'}
              </h3>
              <table className="w-full text-xs text-start">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 text-start">{isAr ? 'اليوم' : 'Day'}</th>
                    <th className="py-2 text-start">{isAr ? 'فترة الصباح (Maker / Money)' : 'Morning Block'}</th>
                    <th className="py-2 text-start">{isAr ? 'فترة العصر (Distribution / Ops)' : 'Afternoon Block'}</th>
                  </tr>
                </thead>
                <tbody>
                  {empireWeeklySchedule.map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-100">
                      <td className="py-2.5 font-black text-blue-700 whitespace-nowrap pe-4">
                        {isAr ? row.dayAr : row.dayEn}
                      </td>
                      <td className="py-2.5 text-slate-800 pe-4">{isAr ? row.morningAr : row.morningEn}</td>
                      <td className="py-2.5 text-slate-700">{isAr ? row.afternoonAr : row.afternoonEn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===================================================================
            HUB 3: BASAER GROWTH OS
            =================================================================== */}
        {activeHub === 'basaer' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {basaerBottlenecks.map((b) => (
                <div key={b.num} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
                  <div className="text-xs font-semibold text-rose-700">{isAr ? b.tagAr : b.tagEn}</div>
                  <h3 className="text-base font-black text-slate-900">{isAr ? b.titleAr : b.titleEn}</h3>
                  <p className="text-xs text-slate-600">{isAr ? b.problemAr : b.problemEn}</p>
                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 text-xs font-bold text-emerald-900">
                    {isAr ? b.fixAr : b.fixEn}
                  </div>
                </div>
              ))}
            </div>

            {/* Ethical Monetization + Simulator */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-black text-slate-900">
                  {isAr ? 'نموذج الدخل الحلال دون المساس بمجانية التدبر' : '100% Ethical Sustainability & Print/App Simulator'}
                </h3>
                <div className="flex gap-1.5">
                  {[
                    { k: 'tawfiq' as const, en: 'Tawfiq Bridge', ar: 'جسر توفيق' },
                    { k: 'print' as const, en: 'Print Mizan Decks', ar: 'الدفاتر والبطاقات' },
                    { k: 'b2b' as const, en: 'School Workshops', ar: 'ورش المدارس' },
                  ].map((tab) => (
                    <button
                      key={tab.k}
                      type="button"
                      onClick={() => setBasaerMonetizeTab(tab.k)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        basaerMonetizeTab === tab.k ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isAr ? tab.ar : tab.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs items-center">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>{isAr ? 'زوار/شهر' : 'Visitors/mo'}</span>
                    <span className="font-mono tabular-nums">{basaerVisitors.toLocaleString()}</span>
                  </div>
                  <input type="range" min={1000} max={200000} step={1000} value={basaerVisitors} onChange={(e) => setBasaerVisitors(Number(e.target.value))} className="w-full accent-blue-600" />
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>{isAr ? 'دفاتر/بطاقات (200ج)' : 'Print Decks (200)'}</span>
                    <span className="font-mono tabular-nums">{basaerBooks}</span>
                  </div>
                  <input type="range" min={0} max={1000} step={10} value={basaerBooks} onChange={(e) => setBasaerBooks(Number(e.target.value))} className="w-full accent-amber-600" />
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>{isAr ? 'محوّلين لتوفيق VIP (499ج)' : 'Tawfiq VIPs (499)'}</span>
                    <span className="font-mono tabular-nums">{basaerTawfiqSubs}</span>
                  </div>
                  <input type="range" min={0} max={500} step={5} value={basaerTawfiqSubs} onChange={(e) => setBasaerTawfiqSubs(Number(e.target.value))} className="w-full accent-emerald-600" />
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                  <div className="text-slate-600">{isAr ? 'العائد الشهري الحلال' : 'Monthly Ethical Rev'}</div>
                  <div className="text-xl font-black font-mono tabular-nums text-emerald-700">
                    {basaerSimTotal.toLocaleString()} EGP
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Ready Article Campaigns + 10 Objections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-slate-900">
                    {isAr ? '6 حملات جاهزة من مقالاتك الحالية' : '6 Ready Social Campaigns from Existing Articles'}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        isAr
                          ? basaerArticleCampaigns[basaerCampaignIdx].copyAr
                          : basaerArticleCampaigns[basaerCampaignIdx].copyEn
                      )
                    }
                    className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{isAr ? 'نسخ' : 'Copy'}</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {basaerArticleCampaigns.map((c, idx) => (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setBasaerCampaignIdx(idx)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        basaerCampaignIdx === idx ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isAr ? c.labelAr : c.labelEn}
                    </button>
                  ))}
                </div>
                <pre className="whitespace-pre-wrap text-xs bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-800 font-sans leading-relaxed">
                  {isAr
                    ? basaerArticleCampaigns[basaerCampaignIdx].copyAr
                    : basaerArticleCampaigns[basaerCampaignIdx].copyEn}
                </pre>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-black text-slate-900">
                  {isAr ? 'مفكك اعتراضات بصائر الـ 10' : 'Basaer 10-Objection Rebuttal Library'}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {basaerTenObjections.map((o, idx) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setBasaerObjIdx(idx)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        basaerObjIdx === idx ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      #{idx + 1}
                    </button>
                  ))}
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                  <div className="font-black text-rose-700">
                    {isAr ? basaerTenObjections[basaerObjIdx].quoteAr : basaerTenObjections[basaerObjIdx].quoteEn}
                  </div>
                  <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">
                    {isAr ? basaerTenObjections[basaerObjIdx].rebuttalAr : basaerTenObjections[basaerObjIdx].rebuttalEn}
                  </p>
                </div>
              </div>
            </div>

            {renderChecklistSection(basaer60DayPlan)}
          </div>
        )}

        {/* ===================================================================
            HUB 4: TAWFIQ APP OS
            =================================================================== */}
        {activeHub === 'tawfiq' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tawfiqFiveKillers.map((k) => (
                <div key={k.num} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
                  <div className="text-xs font-semibold text-rose-700">{isAr ? k.tagAr : k.tagEn}</div>
                  <h4 className="text-sm font-black text-slate-900">{isAr ? k.titleAr : k.titleEn}</h4>
                  <p className="text-xs text-slate-600">{isAr ? k.problemAr : k.problemEn}</p>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 text-xs font-bold text-emerald-900">
                    {isAr ? k.fixAr : k.fixEn}
                  </div>
                </div>
              ))}
            </div>

            {/* 3 Niche Pivots + Revenue Simulator */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <h3 className="text-base font-black text-slate-900">
                  {isAr ? 'الـ 3 أسواق المربحة لتطبيق توفيق (اختر نقطة البداية)' : '3 Profitable Niche Pivots for Tawfiq'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tawfiqThreePivots.map((p) => (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => setTawfiqPivotKey(p.key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        tawfiqPivotKey === p.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isAr ? p.labelAr : p.labelEn}
                    </button>
                  ))}
                </div>
                {(() => {
                  const activePivot = tawfiqThreePivots.find((p) => p.key === tawfiqPivotKey) || tawfiqThreePivots[0];
                  return (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                      <div className="font-black text-blue-800">{isAr ? activePivot.offerAr : activePivot.offerEn}</div>
                      <p className="text-slate-700"><strong>{isAr ? 'الوجع: ' : 'Pain: '}</strong>{isAr ? activePivot.painAr : activePivot.painEn}</p>
                      <p className="text-slate-700"><strong>{isAr ? 'القوالب: ' : 'Templates: '}</strong>{isAr ? activePivot.routinesAr : activePivot.routinesEn}</p>
                      <p className="text-emerald-800 font-bold">{isAr ? activePivot.priceNoteAr : activePivot.priceNoteEn}</p>
                    </div>
                  );
                })()}
              </div>

              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-3 text-xs">
                <h3 className="text-base font-black text-slate-900">
                  {isAr ? 'محاكي عائد توفيق (499ج + جملة 12K)' : 'Tawfiq 499 EGP + Bulk Revenue Sim'}
                </h3>
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>{isAr ? 'تحميلات/شهر' : 'Monthly Installs'}</span>
                    <span className="font-mono tabular-nums">{tawfiqDownloads.toLocaleString()}</span>
                  </div>
                  <input type="range" min={200} max={20000} step={200} value={tawfiqDownloads} onChange={(e) => setTawfiqDownloads(Number(e.target.value))} className="w-full accent-blue-600" />
                </div>
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>{isAr ? 'نسبة التحويل لـ VIP (%)' : 'VIP Conversion (%)'}</span>
                    <span className="font-mono tabular-nums">{tawfiqConvPct}%</span>
                  </div>
                  <input type="range" min={1} max={12} step={0.5} value={tawfiqConvPct} onChange={(e) => setTawfiqConvPct(Number(e.target.value))} className="w-full accent-emerald-600" />
                </div>
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>{isAr ? 'باقات جملة B2B2C (200 مقعد)' : 'B2B2C Bulk Packs (200 seats)'}</span>
                    <span className="font-mono tabular-nums">{tawfiqBulkPacks}</span>
                  </div>
                  <input type="range" min={0} max={25} value={tawfiqBulkPacks} onChange={(e) => setTawfiqBulkPacks(Number(e.target.value))} className="w-full accent-amber-600" />
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                  <div className="text-slate-600">{isAr ? 'إجمالي الكاش الشهري' : 'Projected Monthly Revenue'}</div>
                  <div className="text-2xl font-black font-mono tabular-nums text-emerald-700">
                    {tawfiqSimRevenue.toLocaleString()} EGP
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Objections + 4 Copyable Scripts + 5-Min Slicer Prompt */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-black text-slate-900">
                  {isAr ? 'تفكيك اعتراضات توفيق الـ 4 (Triple A)' : 'Tawfiq 4 Core Objection Rebuttals'}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {tawfiqFourObjections.map((o, i) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setTawfiqObjIdx(i)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        tawfiqObjIdx === i ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      #{i + 1}
                    </button>
                  ))}
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                  <div className="font-black text-rose-700">
                    {isAr ? tawfiqFourObjections[tawfiqObjIdx].quoteAr : tawfiqFourObjections[tawfiqObjIdx].quoteEn}
                  </div>
                  <p className="whitespace-pre-wrap text-slate-800 leading-relaxed">
                    {isAr ? tawfiqFourObjections[tawfiqObjIdx].rebuttalAr : tawfiqFourObjections[tawfiqObjIdx].rebuttalEn}
                  </p>
                </div>

                <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900">
                      {isAr ? 'برومبت الـ AI Coach (مفتت المهام لـ 5 دقايق):' : '5-Minute Task Slicer AI Coach System Prompt:'}
                    </strong>
                    <button
                      type="button"
                      onClick={() => copyText(isAr ? tawfiqAiCoachPrompt.ar : tawfiqAiCoachPrompt.en)}
                      className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{isAr ? 'نسخ' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap text-slate-800 font-sans leading-relaxed">
                    {isAr ? tawfiqAiCoachPrompt.ar : tawfiqAiCoachPrompt.en}
                  </pre>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-black text-slate-900">
                  {isAr ? '4 سكريبتات جاهزة للنمو الفوري' : '4 Ready Outreach & Growth Scripts'}
                </h3>
                <div className="space-y-3 max-h-[420px] overflow-y-auto pe-1">
                  {tawfiqFourScripts.map((sc) => (
                    <div key={sc.key} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-blue-800">{isAr ? sc.labelAr : sc.labelEn}</strong>
                        <button
                          type="button"
                          onClick={() => copyText(isAr ? sc.ar : sc.en)}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-slate-700 font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          <span>{isAr ? 'نسخ' : 'Copy'}</span>
                        </button>
                      </div>
                      <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">{isAr ? sc.ar : sc.en}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {renderChecklistSection(tawfiq60DayPlan)}
          </div>
        )}

        {/* ===================================================================
            HUB 5: IRON PHARMA + LINKEDIN REP OS
            =================================================================== */}
        {activeHub === 'iron' && (
          <div className="space-y-6">
            {/* Asymmetric Warfare ROI Calculator */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-black text-slate-900">
                {isAr ? 'مقارنة العائد: الرشوة والتلاجات vs حصان طروادة (فيديو + 5 علب)' : 'Asymmetric ROI: Traditional Bribe vs Trojan Horse Video + 5 Boxes'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>{isAr ? 'صافي ربح العلبة (ج)' : 'Net Margin / Box'}</span>
                    <span className="font-mono tabular-nums">{ironProfitPerBox} EGP</span>
                  </div>
                  <input type="range" min={30} max={150} step={5} value={ironProfitPerBox} onChange={(e) => setIronProfitPerBox(Number(e.target.value))} className="w-full accent-emerald-600" />
                </div>
                <div className="bg-rose-50/50 border border-rose-200 rounded-xl p-3 space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>{isAr ? 'تكلفة الغدا/التلاجة التقليدية' : 'Old Clinic Bribe/Dinner'}</span>
                    <span className="font-mono tabular-nums text-rose-700">{ironBribeCost.toLocaleString()} EGP</span>
                  </div>
                  <input type="range" min={1000} max={15000} step={500} value={ironBribeCost} onChange={(e) => setIronBribeCost(Number(e.target.value))} className="w-full accent-rose-600" />
                </div>
                <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-3 space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>{isAr ? 'تكلفة حصان طروادة (فيديو + 5 علب)' : 'Trojan Ad + 5 Sample Cost'}</span>
                    <span className="font-mono tabular-nums text-emerald-700">{ironTrojanBudget.toLocaleString()} EGP</span>
                  </div>
                  <input type="range" min={400} max={3000} step={50} value={ironTrojanBudget} onChange={(e) => setIronTrojanBudget(Number(e.target.value))} className="w-full accent-emerald-600" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-center">
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-3">
                  <span className="text-rose-800">{isAr ? 'نقطة التعادل بأسلوب الرشوة:' : 'Old Bribe Break-Even:'} </span>
                  <strong className="font-mono tabular-nums text-rose-700">{ironBribeBreakEven} {isAr ? 'علبة (غير مضمونة)' : 'boxes'}</strong>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                  <span className="text-emerald-800">{isAr ? 'نقطة التعادل بحصان طروادة:' : 'Trojan Video Break-Even:'} </span>
                  <strong className="font-mono tabular-nums text-emerald-700">{ironTrojanBreakEven} {isAr ? 'علبة فقط + ولاء دائم!' : 'boxes + patient flow!'}</strong>
                </div>
              </div>
            </div>

            {/* Doctor Segments + Money Model + Lead Channels */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-black text-slate-900">
                  {isAr ? 'الشرائح الـ 4 للأطباء + الـ 3 ركائز المالية' : '4 Target Doctor Segments & 3 Money Pillars'}
                </h3>
                <div className="space-y-2">
                  {ironFourDoctorSegments.map((s) => (
                    <div key={s.num} className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
                      <div className="font-black text-blue-800">{isAr ? s.titleAr : s.titleEn}</div>
                      <p className="text-slate-700 mt-0.5">{isAr ? s.bodyAr : s.bodyEn}</p>
                    </div>
                  ))}
                  {ironMoneyModelPillars.map((m) => (
                    <div key={m.num} className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-3 text-xs">
                      <div className="font-black text-emerald-800">{isAr ? m.titleAr : m.titleEn}</div>
                      <p className="text-slate-700 mt-0.5">{isAr ? m.bodyAr : m.bodyEn}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* LinkedIn Rep Hiring Suite */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-black text-slate-900">
                  {isAr ? 'منظومة توظيف مناديب Medical Reps على LinkedIn' : 'LinkedIn Medical Rep Hiring & Safe Pay OS'}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { k: 'bool' as const, en: 'Boolean Search', ar: 'معادلة البحث' },
                    { k: 'job' as const, en: 'Voice-Filtered Ad', ar: 'إعلان الفلتر الصوتي' },
                    { k: 'dm' as const, en: 'DM Outreach', ar: 'رسالة الـ DM' },
                    { k: 'pay' as const, en: 'Safe Pay Calc', ar: 'حاسبة العمولة' },
                    { k: 'boot' as const, en: '14-Day Bootcamp', ar: 'معسكر 14 يوم' },
                  ].map((tab) => (
                    <button
                      key={tab.k}
                      type="button"
                      onClick={() => setIronHrTab(tab.k)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        ironHrTab === tab.k ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isAr ? tab.ar : tab.en}
                    </button>
                  ))}
                </div>

                {ironHrTab === 'bool' && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <strong>LinkedIn Boolean Query:</strong>
                      <button type="button" onClick={() => copyText(ironLinkedinSuite.boolQuery)} className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold cursor-pointer">
                        {isAr ? 'نسخ' : 'Copy'}
                      </button>
                    </div>
                    <code className="block bg-white border border-slate-200 rounded-lg p-3 font-mono text-[11px] text-slate-800 break-words">
                      {ironLinkedinSuite.boolQuery}
                    </code>
                  </div>
                )}

                {ironHrTab === 'job' && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                    <div className="flex justify-end">
                      <button type="button" onClick={() => copyText(isAr ? ironLinkedinSuite.jobAdAr : ironLinkedinSuite.jobAdEn)} className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold cursor-pointer">
                        {isAr ? 'نسخ الإعلان' : 'Copy Job Ad'}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap text-slate-800 font-sans leading-relaxed">
                      {isAr ? ironLinkedinSuite.jobAdAr : ironLinkedinSuite.jobAdEn}
                    </pre>
                  </div>
                )}

                {ironHrTab === 'dm' && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                    <div className="flex justify-end">
                      <button type="button" onClick={() => copyText(isAr ? ironLinkedinSuite.dmScriptAr : ironLinkedinSuite.dmScriptEn)} className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold cursor-pointer">
                        {isAr ? 'نسخ الرسالة' : 'Copy DM'}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap text-slate-800 font-sans leading-relaxed">
                      {isAr ? ironLinkedinSuite.dmScriptAr : ironLinkedinSuite.dmScriptEn}
                    </pre>
                  </div>
                )}

                {ironHrTab === 'pay' && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="font-bold block mb-1">{isAr ? 'زيارات/يوم' : 'Visits/Day'}</label>
                        <input type="number" value={repVisitsPerDay} onChange={(e) => setRepVisitsPerDay(Number(e.target.value) || 0)} className="w-full px-2 py-1.5 rounded border border-slate-200 bg-white font-mono tabular-nums" />
                      </div>
                      <div>
                        <label className="font-bold block mb-1">{isAr ? 'ثابت/شهر' : 'Base Pay'}</label>
                        <input type="number" value={repBasePay} onChange={(e) => setRepBasePay(Number(e.target.value) || 0)} className="w-full px-2 py-1.5 rounded border border-slate-200 bg-white font-mono tabular-nums" />
                      </div>
                      <div>
                        <label className="font-bold block mb-1">{isAr ? 'علب مسحوبة' : 'Sold Boxes'}</label>
                        <input type="number" value={repBoxesSold} onChange={(e) => setRepBoxesSold(Number(e.target.value) || 0)} className="w-full px-2 py-1.5 rounded border border-slate-200 bg-white font-mono tabular-nums" />
                      </div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg p-3 flex justify-between font-mono tabular-nums">
                      <span>{isAr ? 'دخل المندوب:' : 'Rep Pay:'} <strong>{repTotalComp.toLocaleString()} EGP</strong></span>
                      <span>{isAr ? 'إيراد الشركة:' : 'Company Rev:'} <strong className="text-emerald-700">{repRevenueGenerated.toLocaleString()} EGP</strong></span>
                      <span>{isAr ? 'الهدف اليومي:' : 'Visits:'} <strong>{repVisitsPerDay}/day</strong></span>
                    </div>
                  </div>
                )}

                {ironHrTab === 'boot' && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                    {(isAr ? ironLinkedinSuite.bootcampStepsAr : ironLinkedinSuite.bootcampStepsEn).map((st, i) => (
                      <div key={i} className="bg-white border border-slate-200 rounded-lg p-2.5 text-slate-800">
                        {st}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 6 Lead Channels */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ironSixLeadChannels.map((c) => (
                <div key={c.num} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1 text-xs">
                  <div className="font-black text-blue-800">{isAr ? c.titleAr : c.titleEn}</div>
                  <p className="text-slate-600 leading-relaxed">{isAr ? c.bodyAr : c.bodyEn}</p>
                </div>
              ))}
            </div>

            {/* 12 Objections Lab + Live Field Roleplay */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900">
                    {isAr ? 'بنك الـ 12 اعتراض (دكاترة / صيدليات / مرضى)' : '12-Objection Field Lab (Doctor / Pharm / Patient)'}
                  </h3>
                  <div className="flex gap-1">
                    {(['all', 'doc', 'pharm', 'pat'] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setIronObjFilter(cat);
                          setIronObjIdx(0);
                        }}
                        className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                          ironObjFilter === cat ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {cat.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {filteredIronObjections.map((o, idx) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setIronObjIdx(idx)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        ironObjIdx === idx ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {o.id.toUpperCase()}
                    </button>
                  ))}
                </div>
                {filteredIronObjections[ironObjIdx] && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                    <div className="font-black text-rose-700">
                      {isAr
                        ? filteredIronObjections[ironObjIdx].quoteAr
                        : filteredIronObjections[ironObjIdx].quoteEn}
                    </div>
                    <p className="whitespace-pre-wrap text-slate-800 leading-relaxed">
                      {isAr
                        ? filteredIronObjections[ironObjIdx].rebuttalAr
                        : filteredIronObjections[ironObjIdx].rebuttalEn}
                    </p>
                  </div>
                )}
              </div>

              {/* Field Clinic & Pharmacy Simulator */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900">
                    {isAr ? 'محاكاة النزول للعيادة والصيدلية' : 'Live Clinic & Pharmacy Field Simulator'}
                  </h3>
                  <div className="flex gap-1.5">
                    {(['doc', 'pharm'] as const).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => {
                          setIronRpScenario(k);
                          setIronRpStep(0);
                          setIronRpTrust(40);
                          setIronRpReply(null);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                          ironRpScenario === k ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {k === 'doc' ? (isAr ? 'دكتور' : 'Doctor') : isAr ? 'صيدلي' : 'Pharmacist'}
                      </button>
                    ))}
                  </div>
                </div>

                {(() => {
                  const sc = ironFieldRoleplays[ironRpScenario];
                  const stepObj = sc.steps[ironRpStep];
                  return (
                    <div className="space-y-3 text-xs">
                      <div className="flex justify-between font-bold text-emerald-700">
                        <span>{isAr ? sc.labelAr : sc.labelEn}</span>
                        <span className="font-mono tabular-nums">Trust: {ironRpTrust}%</span>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900">
                        {ironRpStep === 0
                          ? isAr
                            ? sc.initAr
                            : sc.initEn
                          : ironRpReply?.reply}
                      </div>
                      {ironRpReply && (
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-amber-950 font-semibold">
                          {ironRpReply.coach}
                        </div>
                      )}
                      {stepObj ? (
                        <div className="space-y-2">
                          {stepObj.opts.map((o, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setIronRpTrust((t) => Math.max(0, Math.min(100, t + o.tDelta)));
                                setIronRpReply({
                                  reply: isAr ? o.replyAr : o.replyEn,
                                  coach: isAr ? o.coachAr : o.coachEn,
                                });
                                setIronRpStep((s) => s + 1);
                              }}
                              className="w-full text-start p-3 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 font-bold text-slate-800 cursor-pointer"
                            >
                              {isAr ? o.labelAr : o.labelEn}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setIronRpStep(0);
                            setIronRpTrust(40);
                            setIronRpReply(null);
                          }}
                          className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{isAr ? 'إعادة الجولة' : 'Replay Clinic Visit'}</span>
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* 4 Copyable Field Scripts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ironFieldScripts.map((sc, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-blue-800">{isAr ? sc.titleAr : sc.titleEn}</strong>
                    <button
                      type="button"
                      onClick={() => copyText(isAr ? sc.bodyAr : sc.bodyEn)}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 font-bold cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">
                    {isAr ? sc.bodyAr : sc.bodyEn}
                  </p>
                </div>
              ))}
            </div>

            {renderChecklistSection(iron90DayPlan)}
          </div>
        )}

        {/* ===================================================================
            HUB 6: AI-ERPNEXT PITCH & BD WARBOOK
            =================================================================== */}
        {activeHub === 'erpnext' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setErpMode('deck')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                    erpMode === 'deck' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {isAr ? '1. عرض العميل المباشر (7 Slides)' : '1. Client Live Pitch Deck (7 Slides)'}
                </button>
                <button
                  type="button"
                  onClick={() => setErpMode('warbook')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                    erpMode === 'warbook' ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {isAr ? '2. كتاب المبيعات الخاص بك (BD Warbook)' : '2. Internal BD Warbook & Scripts'}
                </button>
              </div>
              {erpMode === 'deck' && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setErpSlide((s) => Math.max(1, s - 1))}
                    disabled={erpSlide <= 1}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 disabled:opacity-40 text-xs font-bold cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono font-bold tabular-nums text-slate-700">
                    {erpSlide} / 7
                  </span>
                  <button
                    type="button"
                    onClick={() => setErpSlide((s) => Math.min(7, s + 1))}
                    disabled={erpSlide >= 7}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-white disabled:opacity-40 text-xs font-bold cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {erpMode === 'deck' ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                {erpSlide === 1 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-black text-rose-700">
                      {isAr ? 'الشريحة 1: لماذا يفشل 70% من أنظمة الـ ERP في مصر؟' : 'Slide 1: Why 70% of Traditional ERP Projects Fail'}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      {[
                        {
                          tEn: '1. Staff Reject Heavy Forms',
                          tAr: '1. هروب الموظفين من الشاشات',
                          dEn: 'Reps & storekeepers skip entering 20 desktop fields—leaving reports empty.',
                          dAr: 'المندوب وأمين المخزن مش فاضيين يملوا 20 خانة فتبقى التقارير فاضية.',
                        },
                        {
                          tEn: '2. Delayed Day-15 Closing',
                          tAr: '2. أرباح عمياء وتقفيل متأخر',
                          dEn: 'Owners wait weeks to discover a supplier margin hike or cash shortfall.',
                          dAr: 'صاحب الشركة بيستنى 15 يوم بعد الشهر عشان يكتشف إن الهامش اتأكل.',
                        },
                        {
                          tEn: '3. Trapped Cash in Dead SKUs',
                          tAr: '3. مئات الآلاف مجمدة في الراكد',
                          dEn: 'Slow inventory piles up next to sudden stockouts on fast movers.',
                          dAr: 'بضاعة راكدة بتاكل السيولة بينما الأصناف الشغالة بتخلص.',
                        },
                      ].map((card, i) => (
                        <div key={i} className="bg-rose-50/60 border border-rose-200 rounded-xl p-4 space-y-1.5">
                          <div className="font-black text-slate-900">{isAr ? card.tAr : card.tEn}</div>
                          <p className="text-slate-700">{isAr ? card.dAr : card.dEn}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {erpSlide === 2 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-black text-blue-700">
                      {isAr ? 'الشريحة 2: معادلة القيمة لمشروع AI-ERPNext' : 'Slide 2: Autonomous AI-ERPNext Value Equation'}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 space-y-1.5">
                        <strong className="text-emerald-800">{isAr ? 'تعظيم الحلم والضمان ⬆️' : 'Maximize Outcome & Certainty ⬆️'}</strong>
                        <p className="text-slate-800">
                          {isAr
                            ? 'سيطرة كاملة على المخازن والحسابات وضرائب الفاتورة الإلكترونية بدقة 100% بعد موافقة المحاسب.'
                            : 'Complete warehouse, financial & tax control staged cleanly into Draft mode for 1-click accountant sign-off.'}
                        </p>
                      </div>
                      <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-4 space-y-1.5">
                        <strong className="text-blue-800">{isAr ? 'تقليص الوقت والمجهود ⬇️' : 'Crush Time Delay & Effort ⬇️'}</strong>
                        <p className="text-slate-800">
                          {isAr
                            ? 'إطلاق أهم 3 إدارات في 14 يوم بدون تعقيد — وإدخال البيانات بصورة أو فويس واتساب 5 ثواني.'
                            : '14-day Go-Live from messy Excel sheets + 5-second WhatsApp photo & voice entry.'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {erpSlide === 3 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-black text-slate-900">
                      {isAr ? 'الشريحة 3: وكيل إدخال البيانات بالذكاء الاصطناعي (Zero Effort)' : 'Slide 3: Zero-Effort AI Data Entry Pipelines'}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {erpDataEntryPipelines.map((p, idx) => (
                        <button
                          key={p.key}
                          type="button"
                          onClick={() => setErpPipelineIdx(idx)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            erpPipelineIdx === idx ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {isAr ? p.labelAr : p.labelEn}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                      {(isAr
                        ? erpDataEntryPipelines[erpPipelineIdx].stepsAr
                        : erpDataEntryPipelines[erpPipelineIdx].stepsEn
                      ).map((st, i) => (
                        <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
                          <div className="font-black text-blue-700">{st.t}</div>
                          <p className="text-slate-700 leading-relaxed">{st.d}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {erpSlide === 4 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-black text-slate-900">
                      {isAr ? 'الشريحة 4: قمرة قيادة الـ CEO ومحلل القرارات بالذكاء الاصطناعي' : 'Slide 4: Executive AI Decision Optimization Cockpit'}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {erpDecisionCockpits.map((c, idx) => (
                        <button
                          key={c.key}
                          type="button"
                          onClick={() => setErpCockpitIdx(idx)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            erpCockpitIdx === idx ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {isAr ? c.labelAr : c.labelEn}
                        </button>
                      ))}
                    </div>
                    {(() => {
                      const ck = erpDecisionCockpits[erpCockpitIdx];
                      return (
                        <div className="space-y-3 text-xs">
                          <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3 font-black text-blue-900">
                            {isAr ? ck.qAr : ck.qEn}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {ck.kpis.map((k, i) => (
                              <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                                <div className="text-lg font-black font-mono tabular-nums text-slate-900">{k.v}</div>
                                <div className="text-slate-600 mt-1">{isAr ? k.lAr : k.lEn}</div>
                              </div>
                            ))}
                          </div>
                          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 font-bold text-emerald-950">
                            {isAr ? ck.decAr : ck.decEn}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {erpSlide === 5 && (
                  <div className="space-y-4 text-xs">
                    <h2 className="text-xl font-black text-rose-700">
                      {isAr ? 'الشريحة 5: حاسبة ثمن التأخير الشهرية في شركتك (COI)' : 'Slide 5: Interactive Company Cost-of-Inaction Calculator'}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                        <div className="flex justify-between font-bold">
                          <span>{isAr ? 'خسارة مخزون راكد + أخطاء/شهر' : 'Dead Stock & Margin Leak/Mo'}</span>
                          <span className="font-mono tabular-nums">{erpDeadStock.toLocaleString()} EGP</span>
                        </div>
                        <input type="range" min={5000} max={250000} step={5000} value={erpDeadStock} onChange={(e) => setErpDeadStock(Number(e.target.value))} className="w-full accent-rose-600" />
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                        <div className="flex justify-between font-bold">
                          <span>{isAr ? 'تكلفة وقت الإدخال اليدوي/شهر' : 'Manual Re-Entry Hours/Mo'}</span>
                          <span className="font-mono tabular-nums">{erpManualCost.toLocaleString()} EGP</span>
                        </div>
                        <input type="range" min={5000} max={150000} step={5000} value={erpManualCost} onChange={(e) => setErpManualCost(Number(e.target.value))} className="w-full accent-amber-600" />
                      </div>
                    </div>
                    <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 text-center">
                      <div className="text-rose-800 font-bold">{isAr ? 'النزيف السنوي الصامت دون نظام ذكي:' : 'Total Annual Silent Bleed:'}</div>
                      <div className="text-3xl font-black font-mono tabular-nums text-rose-700 mt-1">
                        {erpAnnualWaste.toLocaleString()} EGP / yr
                      </div>
                    </div>
                  </div>
                )}

                {erpSlide === 6 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-black text-slate-900">
                        {isAr ? 'الشريحة 6: مكدّس القيمة (اضغط لكشف المكونات — 340,000ج)' : 'Slide 6: Complete 340,000 EGP Value Stack'}
                      </h2>
                    </div>
                    <div className="space-y-2 text-xs">
                      {erpValueStackItems.map((it, idx) => {
                        const open = !!erpStackRevealed[idx];
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setErpStackRevealed({ ...erpStackRevealed, [idx]: true })}
                            className={`w-full flex items-center justify-between p-4 rounded-xl border cursor-pointer ${
                              open ? 'bg-emerald-50 border-emerald-200 text-slate-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'
                            }`}
                          >
                            <span>{open ? `✓ ${isAr ? it.tAr : it.tEn}` : isAr ? `اضغط لكشف البند #${idx + 1}` : `Click to reveal Item #${idx + 1}`}</span>
                            {open && <span className="font-mono tabular-nums text-emerald-700">{it.v.toLocaleString()} EGP</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {erpSlide === 7 && (
                  <div className="space-y-4 text-center py-2">
                    <h2 className="text-2xl font-black text-slate-900">
                      {isAr ? 'الشريحة 7: Anchor Above Target + الضمان المزدوج' : 'Slide 7: Anchor Above Target & Double Risk Reversal'}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto text-xs">
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-1">
                        <div className="font-bold text-slate-500">{isAr ? 'خطة التقسيط (Anchor Plan)' : '3-Month Installment Plan'}</div>
                        <div className="text-2xl font-black font-mono tabular-nums text-slate-900">160,000 EGP</div>
                      </div>
                      <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-5 space-y-1">
                        <div className="font-bold text-emerald-800">{isAr ? 'باقة الحسم الكاش (Save 40,000 EGP)' : 'Full Go-Live Upfront (Save 40,000 EGP)'}</div>
                        <div className="text-3xl font-black font-mono tabular-nums text-emerald-700">120,000 EGP</div>
                      </div>
                    </div>
                    <div className="max-w-2xl mx-auto bg-amber-50/70 border border-amber-200 rounded-xl p-4 text-xs font-bold text-slate-900">
                      {isAr
                        ? 'الضمان المزدوج: (1) 15,000ج لفحص الربحية 48h Profit Audit تُخصم بالكامل من العقد، و(2) لو موفرناش 50% من وقت الإدخال في 30 يوم بنكمل تعديل مجاناً 100%.'
                        : 'Double Guarantee: (1) Start with a 15,000 EGP 48h Profit Audit (100% credited to full launch), + (2) If AI fails to cut data-entry time 50%, we work free until it does.'}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-slate-900">
                      {isAr ? 'خطابات الـ 4 شخصيات الحاسمة في B2B' : '4 B2B Buyer Persona Pitches'}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          isAr
                            ? erpPersonaPitches[erpPersonaIdx].ar
                            : erpPersonaPitches[erpPersonaIdx].en
                        )
                      }
                      className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{isAr ? 'نسخ' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {erpPersonaPitches.map((p, idx) => (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => setErpPersonaIdx(idx)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                          erpPersonaIdx === idx ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {isAr ? p.labelAr : p.labelEn}
                      </button>
                    ))}
                  </div>
                  <pre className="whitespace-pre-wrap text-xs bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-800 font-sans leading-relaxed">
                    {isAr ? erpPersonaPitches[erpPersonaIdx].ar : erpPersonaPitches[erpPersonaIdx].en}
                  </pre>

                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 text-xs space-y-1">
                    <strong className="text-emerald-900">
                      {isAr ? 'تسلسل C.L.O.S.E.R. و Money Model للـ ERPNext:' : 'B2B ERPNext Money Model Funnel:'}
                    </strong>
                    <p className="text-slate-700">
                      {isAr
                        ? '1) Attraction: 48h Profit Audit (15K EGP تُخصم من العقد) → 2) Core: 14-Day AI-ERPNext Launch (120K–160K) → 3) Continuity: دعم ووكلاء AI شهرياً → 4) Downsell: 45K Pilot مبيعات/مخازن فقط.'
                        : '1) 48h Profit Audit (15K EGP credited) → 2) Core 14-Day Launch (120K/160K) → 3) AI Agent Care Retainer → 4) Downsell: 45K Sales & Inventory Pilot.'}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                  <h3 className="text-sm font-black text-slate-900">
                    {isAr ? 'تفكيك اعتراضات الـ ERP والـ AI الـ 10' : 'Interactive 10 ERP + AI Objections'}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {erp10Objections.map((o, idx) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => setErpObjIdx(idx)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                          erpObjIdx === idx ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        #{idx + 1}
                      </button>
                    ))}
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                    <div className="font-black text-rose-700">
                      {isAr ? erp10Objections[erpObjIdx].quoteAr : erp10Objections[erpObjIdx].quoteEn}
                    </div>
                    <p className="whitespace-pre-wrap text-slate-800 leading-relaxed">
                      {isAr ? erp10Objections[erpObjIdx].rebuttalAr : erp10Objections[erpObjIdx].rebuttalEn}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <LessonMentalDrillStudio unitKey={`moaaz-${activeHub}`} lang={lang} />
    </div>
  );
};
