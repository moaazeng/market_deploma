import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  CheckCircle2,
  Copy,
  Check,
  ChevronDown,
  Sparkles,
  Wand2,
  ShieldCheck,
  Layers,
  RotateCcw,
  BookmarkPlus,
  Trash2,
} from 'lucide-react';
import { Language } from '../types';
import {
  ADS_LEGENDARY_PILLARS,
  PIPELINE_12_STAGES,
  AD_QC_8_GATES,
  DISTILLED_40_BOOKS,
  TOP_20_MASTERS,
  DISSECTED_10_LEGENDARY_ADS,
  LOCALIZED_6_FAST_CASH_BLUEPRINTS,
  SCHWARTZ_AWARENESS_OPTIONS,
  VIRAL_FLYWHEEL_LAWS,
  VIRAL_HOOK_ARCHETYPES,
  AD_FACTORY_PRESETS,
} from '../data/adsLegendaryData';
import { useAdsLegendaryStudio } from '../hooks/useAdsLegendaryStudio';

interface AdsLegendaryVaultViewProps {
  lang: Language;
  onAwardPoints?: (
    delta: number,
    actionKey: string,
    reasonEn: string,
    reasonAr: string,
    allowRepeat?: boolean
  ) => void;
  onAskAiCoachWithText?: (contextText: string) => void;
}

export const AdsLegendaryVaultView: React.FC<AdsLegendaryVaultViewProps> = ({
  lang,
  onAwardPoints,
  onAskAiCoachWithText,
}) => {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<string>('ad-factory');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bookFilter, setBookFilter] = useState<
    'all' | 'advertising' | 'marketing' | 'sales' | 'visual-engagement'
  >('all');
  const [marketFilter, setMarketFilter] = useState<'all' | 'Egypt' | 'Gulf' | 'Both'>('all');
  const [hookCategoryFilter, setHookCategoryFilter] = useState<
    'all' | 'shock' | 'contrarian' | 'cash' | 'proof' | 'story' | 'debate'
  >('all');
  const [pipelineFilter, setPipelineFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Interactive Ad & Viral Hook Factory state
  const initialPreset = AD_FACTORY_PRESETS[0];
  const [presetId, setPresetId] = useState<string>(initialPreset.id);
  const [factoryMarket, setFactoryMarket] = useState<'Egypt' | 'Gulf' | 'Both'>(
    initialPreset.defaultMarket
  );
  const [awarenessTier, setAwarenessTier] = useState<1 | 2 | 3 | 4 | 5>(2);
  const [productInput, setProductInput] = useState<string>(initialPreset.defaultProductAr);
  const [painInput, setPainInput] = useState<string>(initialPreset.defaultPainAr);
  const [proofInput, setProofInput] = useState<string>(initialPreset.defaultProofAr);
  const [offerInput, setOfferInput] = useState<string>(initialPreset.defaultOfferAr);
  const [guaranteeInput, setGuaranteeInput] = useState<string>(initialPreset.defaultGuaranteeAr);
  const [ctaInput, setCtaInput] = useState<string>(initialPreset.defaultCtaAr);
  const [customTriggerWord, setCustomTriggerWord] = useState<string>('التفاصيل');

  const studio = useAdsLegendaryStudio(onAwardPoints);

  const activePillar = useMemo(
    () => ADS_LEGENDARY_PILLARS.find((p) => p.id === activeTab) || ADS_LEGENDARY_PILLARS[0],
    [activeTab]
  );

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const toggleExpand = (id: string) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  const applyPreset = (id: string) => {
    const found = AD_FACTORY_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(found.id);
    setFactoryMarket(found.defaultMarket);
    setProductInput(isAr ? found.defaultProductAr : found.defaultProductEn);
    setPainInput(isAr ? found.defaultPainAr : found.defaultPainEn);
    setProofInput(isAr ? found.defaultProofAr : found.defaultProofEn);
    setOfferInput(isAr ? found.defaultOfferAr : found.defaultOfferEn);
    setGuaranteeInput(isAr ? found.defaultGuaranteeAr : found.defaultGuaranteeEn);
    setCtaInput(isAr ? found.defaultCtaAr : found.defaultCtaEn);
  };

  const selectedAwareness = useMemo(
    () =>
      SCHWARTZ_AWARENESS_OPTIONS.find((a) => a.tier === awarenessTier) ||
      SCHWARTZ_AWARENESS_OPTIONS[1],
    [awarenessTier]
  );

  // Live synthesized ad output
  const generatedCreative = useMemo(() => {
    const p = productInput.trim() || (isAr ? 'المنتج / الخدمة' : 'Product / Offer');
    const pain = painInput.trim() || (isAr ? 'الخسارة المتكررة' : 'Costly recurring friction');
    const proof = proofInput.trim() || (isAr ? 'إثبات عملي بالأرقام' : 'Verified metric proof');
    const offer = offerInput.trim() || (isAr ? 'عرض متكامل' : 'Complete Grand Slam stack');
    const guar = guaranteeInput.trim() || (isAr ? 'ضمان تصفير المخاطرة' : 'Zero-risk guarantee');
    const cta = ctaInput.trim() || (isAr ? 'اضغط للطلب الآن' : 'Tap to claim now');
    const trigger = customTriggerWord.trim() || (isAr ? 'التفاصيل' : 'DETAILS');

    const isEgypt = factoryMarket === 'Egypt';
    const isGulf = factoryMarket === 'Gulf';

    const hooksAr = [
      {
        tag: isEgypt ? 'خطاف كسر النمط الصادم 🇪🇬' : isGulf ? 'خطاف القرار التنفيذي 🇸🇦🇦🇪' : 'خطاف الصدمة والألم 🇪🇬🇸🇦',
        caption: isEgypt ? 'وقف حرق فلوسك فوراً' : 'أوقف هذا الهدر اليوم',
        line: isEgypt
          ? `لو لسه بتعاني من (${pain})، فالمشكلة مش فيك — المشكلة إنك مجربتش (${p}) بالضمان المكتوب!`
          : isGulf
          ? `توقف لحظة قبل أن تخسر أكثر بسبب (${pain}) — شاهد ما أثبتناه عملياً: ${proof}.`
          : `لو (${pain}) مسببلك نزيف وقت أو فلوس، شوف البرهان ده خلال 15 ثانية قبل ما تقرر أي حاجة.`,
      },
      {
        tag: 'خطاف البرهان الفيزيائي (بصوت مكتوم)',
        caption: 'النتيجة بالأرقام قدام عينك',
        line: isEgypt
          ? `بص بعينك على الدليل: (${proof}) — ومن غير أي كلام نظري مكرر!`
          : `شاهد الدليل الموثق بالأرقام: (${proof}) قبل الالتزام بأي خطوة.`,
      },
      {
        tag: 'خطاف تصفير المخاطرة والندرة',
        caption: 'صفر مخاطرة قبل الدفع',
        line: isEgypt
          ? `علشان تطمن 100%: (${guar}).. ولو مش مقتنع بعد المعاينة ماتدفعش ولا مليم!`
          : `لأن ثقتنا في النتيجة مطلقة: (${guar}) — الدفعة الحالية محدودة لضمان الجودة.`,
      },
    ];

    const hooksEn = [
      {
        tag: 'Pattern-Interrupt Pain Hook',
        caption: 'Stop wasting budget today',
        line: `Still stuck fighting (${pain})? Watch why (${p}) flips the equation with zero guesswork.`,
      },
      {
        tag: 'Muted Physical Proof Hook',
        caption: 'Proof in 15 seconds',
        line: `Look closely at the verified proof: (${proof}) — real demonstration, zero hype.`,
      },
      {
        tag: 'Zero-Risk Fast-Cash Hook',
        caption: 'Zero risk upfront',
        line: `Before paying anything: (${guar}). Here is exact pricing and next step.`,
      },
    ];

    const scriptAr = [
      `[0:00–0:03 | الخطاف البصري والصوتي — وعي شوارتز مستوى ${awarenessTier}]`,
      `الكادر: لقطة قريبة مباشرة للكاميرا أو إثبات فيزيائي صامت · النص على الشاشة: "${hooksAr[0].caption}"`,
      `الصوت: "${hooksAr[0].line}"`,
      ``,
      `[0:03–0:15 | التشخيص وكشف الآلية الفريدة]`,
      `التركيز: "${selectedAwareness.openerDirectiveAr}"`,
      `الصوت: "أغلب الناس بيقعوا في نفس الفخ بسبب (${pain}). عشان كده في (${p}) اعتمدنا على آلية واضحة نتائجها متقاسة: ${proof}."`,
      ``,
      `[0:15–0:24 | هندسة العرض وتصفير المخاطرة]`,
      `الصوت: "لما تطلب/تحجز النهاردة مش بس بتاخد الحل، بتاخد الباكدج الكامل: ${offer}. والأهم؟ ${guar}."`,
      ``,
      `[0:24–0:30 | النداء المزدوج للفيروسية والكاش السريع]`,
      `الصوت: "${cta} — أو اكتب كلمة (${trigger}) في التعليقات وهنبعتلك كل التفاصيل على الواتساب فوراً."`,
    ].join('\n');

    const scriptEn = [
      `[0:00–0:03 | Scroll-Stop Frame 0 — Schwartz Tier ${awarenessTier}]`,
      `Screen Caption: "${hooksEn[0].caption}"`,
      `Audio: "${hooksEn[0].line}"`,
      ``,
      `[0:03–0:15 | Friction Diagnosis & Concrete Mechanism]`,
      `Directive: ${selectedAwareness.openerDirectiveEn}`,
      `Audio: "Most buyers keep bleeding capital due to (${pain}). With (${p}), here is the verified proof: ${proof}."`,
      ``,
      `[0:15–0:24 | Offer Stack & Complete Risk Reversal]`,
      `Audio: "When you move today, you unlock: ${offer}. Better yet: ${guar}."`,
      ``,
      `[0:24–0:30 | Dual Viral Comment + Fast-Cash CTA]`,
      `Audio: "${cta} — or comment '${trigger}' below and receive the instant WhatsApp breakdown."`,
    ].join('\n');

    const primaryCopyAr = [
      `⚡ ${hooksAr[0].line}`,
      ``,
      `✅ الدليل الملموس: ${proof}`,
      `🎁 العرض الكامل: ${offer}`,
      `🛡️ الضمان الموثق: ${guar}`,
      ``,
      `👇 ${cta}`,
      `💬 أو اكتب كلمة "${trigger}" في تعليق ليصلك العرض كاملاً على الواتساب خلال دقائق.`,
    ].join('\n');

    const primaryCopyEn = [
      `⚡ ${hooksEn[0].line}`,
      ``,
      `✅ Proof: ${proof}`,
      `🎁 Offer Stack: ${offer}`,
      `🛡️ Guarantee: ${guar}`,
      ``,
      `👇 ${cta}`,
      `💬 Or comment "${trigger}" to unlock the WhatsApp instant breakdown.`,
    ].join('\n');

    const fullPack = isAr
      ? `${primaryCopyAr}\n\n---\n🎬 سكريبت الفيديو (30 ثانية):\n${scriptAr}`
      : `${primaryCopyEn}\n\n---\n🎬 30s Video Script:\n${scriptEn}`;

    return {
      hooks: isAr ? hooksAr : hooksEn,
      script: isAr ? scriptAr : scriptEn,
      primaryCopy: isAr ? primaryCopyAr : primaryCopyEn,
      fullPack,
    };
  }, [
    productInput,
    painInput,
    proofInput,
    offerInput,
    guaranteeInput,
    ctaInput,
    customTriggerWord,
    factoryMarket,
    awarenessTier,
    selectedAwareness,
    isAr,
  ]);

  const sendCreativeToQc = (draftText: string) => {
    studio.setQcDraftCopy(draftText);
    setActiveTab('qc-gates');
  };

  const askCoachAboutCreative = (label: string, payload: string) => {
    if (!onAskAiCoachWithText) return;
    onAskAiCoachWithText(
      isAr
        ? `${label}:\n\n${payload}\n\nالمطلوب: راجع النص بعقلية معاذ رشدي وأوجيلفي وهورموزي للسوق المصري والخليجي، استخرج أي كلام إنشائي ضعيف، واقترح 3 خطافات أقوى لأول 1.5 ثانية مع تحسين تصفير المخاطرة لزيادة الكاش السريع.`
        : `${label}:\n\n${payload}\n\nAudit this via the 8 QC Gates, strip subjective fluff, and propose 3 stronger 1.5s scroll-stopping hooks tailored for rapid cash conversion.`
    );
  };

  const sendHookArchetypeToFactory = (templateText: string) => {
    setPainInput(templateText);
    setActiveTab('ad-factory');
  };

  // Filtered collections
  const filteredStages = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return PIPELINE_12_STAGES.filter((s) => {
      const checks = studio.state.stageChecks[s.stage] || [];
      const isDone = checks.length > 0 && checks.every(Boolean);
      if (pipelineFilter === 'completed' && !isDone) return false;
      if (pipelineFilter === 'pending' && isDone) return false;
      if (!q) return true;
      return (
        s.nameAr.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.objectiveAr.toLowerCase().includes(q) ||
        s.objectiveEn.toLowerCase().includes(q) ||
        s.keyArtifact.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, pipelineFilter, studio.state.stageChecks]);

  const filteredGates = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return AD_QC_8_GATES;
    return AD_QC_8_GATES.filter(
      (g) =>
        g.nameAr.toLowerCase().includes(q) ||
        g.nameEn.toLowerCase().includes(q) ||
        g.summaryAr.toLowerCase().includes(q) ||
        g.summaryEn.toLowerCase().includes(q) ||
        g.egyptGulfPitfallAr.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredViralHooks = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return VIRAL_HOOK_ARCHETYPES.filter((h) => {
      if (hookCategoryFilter !== 'all' && h.category !== hookCategoryFilter) return false;
      if (!q) return true;
      return (
        h.nameAr.toLowerCase().includes(q) ||
        h.nameEn.toLowerCase().includes(q) ||
        h.egyptTemplateAr.toLowerCase().includes(q) ||
        h.gulfTemplateAr.toLowerCase().includes(q) ||
        h.mechanismAr.toLowerCase().includes(q)
      );
    });
  }, [hookCategoryFilter, searchQuery]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return DISTILLED_40_BOOKS.filter((b) => {
      const matchesCategory = bookFilter === 'all' || b.category === bookFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        b.titleAr.toLowerCase().includes(q) ||
        b.titleEn.toLowerCase().includes(q) ||
        b.authorAr.toLowerCase().includes(q) ||
        b.authorEn.toLowerCase().includes(q) ||
        b.essenceSummaryAr.toLowerCase().includes(q) ||
        b.essenceSummaryEn.toLowerCase().includes(q)
      );
    });
  }, [bookFilter, searchQuery]);

  const filteredMasters = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return TOP_20_MASTERS;
    return TOP_20_MASTERS.filter(
      (m) =>
        m.nameAr.toLowerCase().includes(q) ||
        m.nameEn.toLowerCase().includes(q) ||
        m.signatureDoctrineAr.toLowerCase().includes(q) ||
        m.signatureDoctrineEn.toLowerCase().includes(q) ||
        m.transferableFormulaAr.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredDissections = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return DISSECTED_10_LEGENDARY_ADS;
    return DISSECTED_10_LEGENDARY_ADS.filter(
      (d) =>
        d.campaignAr.toLowerCase().includes(q) ||
        d.campaignEn.toLowerCase().includes(q) ||
        d.brand.toLowerCase().includes(q) ||
        d.coreMechanismAr.toLowerCase().includes(q) ||
        d.dissectionAr.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredBlueprints = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return LOCALIZED_6_FAST_CASH_BLUEPRINTS.filter((bp) => {
      const matchesMarket =
        marketFilter === 'all' || bp.marketScope === marketFilter || bp.marketScope === 'Both';
      if (!matchesMarket) return false;
      if (!q) return true;
      return (
        bp.nicheAr.toLowerCase().includes(q) ||
        bp.nicheEn.toLowerCase().includes(q) ||
        bp.targetAudienceAr.toLowerCase().includes(q) ||
        bp.colloquialScriptAr.toLowerCase().includes(q) ||
        bp.theOfferStackAr.toLowerCase().includes(q)
      );
    });
  }, [marketFilter, searchQuery]);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Executive Header & Interactive Command Strip */}
      <section
        className="rounded-3xl border p-6 sm:p-8 space-y-5"
        style={{
          background: 'var(--sc-hero-bg)',
          borderColor: 'var(--sc-border)',
          boxShadow: 'var(--sc-card-shadow)',
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div
              className="flex flex-wrap items-center gap-2 text-xs font-bold"
              style={{ color: 'var(--sc-accent)' }}
            >
              <span>{isAr ? 'الفصل 19' : 'Module 19'}</span>
              <span aria-hidden="true">·</span>
              <span>
                {isAr
                  ? 'التسويق والدعاية الفيروسية والكاش السريع'
                  : 'Viral Marketing & Direct-Response Advertising OS'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{isAr ? 'السوق المصري والخليجي' : 'Egypt & GCC Playbook'}</span>
            </div>

            <h1
              className="text-2xl sm:text-3xl font-black tracking-tight text-balance"
              style={{ color: 'var(--sc-ink)' }}
            >
              {isAr
                ? 'استوديو الإعلانات الأسطورية والمحتوى الفيروسي: من الخطاف للكاش'
                : 'Ads Legendary & Viral Content Studio: Hook-to-Cash Execution OS'}
            </h1>

            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--sc-ink-muted)' }}>
              {isAr
                ? 'منظومة تنفيذية تفاعلية تدمج Ads Legendary مع ترسانة المحتوى الفيروسي: مصنع إعلانات وخطافات للسوق المصري والخليجي، فاحص تفاعلي لبوابات الـ 8 QC قبل الصرف، متتبع خطة الـ 12 مرحلة، مع 40 كتاباً و20 خبيراً و10 إعلانات خالدة.'
                : 'Interactive execution studio merging Ads Legendary with viral retention loops: Egypt & Gulf hook factory, interactive 8/8 pre-spend QC inspector, 12-stage checklist tracker, 40 distilled books, 20 masters, and 10 dissected campaigns.'}
            </p>
          </div>

          {/* 3 Primary Studio Quick-Launch Actions */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('ad-factory')}
              className="px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-xs transition-transform active:scale-95"
              style={{
                backgroundColor: activeTab === 'ad-factory' ? 'var(--sc-accent)' : 'var(--sc-surface)',
                color: activeTab === 'ad-factory' ? '#FFFFFF' : 'var(--sc-ink)',
                border: '1px solid var(--sc-border)',
              }}
            >
              <Wand2 className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'مصنع الإعلانات والخطافات' : 'Ad & Hook Factory'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('qc-gates')}
              className="px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-xs transition-transform active:scale-95"
              style={{
                backgroundColor: activeTab === 'qc-gates' ? 'var(--sc-accent)' : 'var(--sc-surface)',
                color: activeTab === 'qc-gates' ? '#FFFFFF' : 'var(--sc-ink)',
                border: '1px solid var(--sc-border)',
              }}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? `فاحص QC (${studio.qcMetrics.gatesPassed}/8)`
                  : `QC Audit (${studio.qcMetrics.gatesPassed}/8)`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('pipeline')}
              className="px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-xs transition-transform active:scale-95"
              style={{
                backgroundColor: activeTab === 'pipeline' ? 'var(--sc-accent)' : 'var(--sc-surface)',
                color: activeTab === 'pipeline' ? '#FFFFFF' : 'var(--sc-ink)',
                border: '1px solid var(--sc-border)',
              }}
            >
              <Layers className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? `خطة 12 مرحلة (${studio.pipelineMetrics.completedStages}/12)`
                  : `12-Stage (${studio.pipelineMetrics.completedStages}/12)`}
              </span>
            </button>
          </div>
        </div>

        {/* Live Studio Telemetry Strip */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-4 border-t"
          style={{ borderColor: 'var(--sc-border)' }}
        >
          {[
            {
              val: `${studio.pipelineMetrics.completedStages}/12`,
              ar: 'مراحل مكتملة بالحملة',
              en: 'Pipeline Cleared',
            },
            {
              val: `${studio.qcMetrics.gatesPassed}/8`,
              ar: studio.qcMetrics.readyToSpend ? 'جاهز للصرف 100%' : 'بوابات QC مجتازة',
              en: studio.qcMetrics.readyToSpend ? 'Ready to Spend' : 'QC Gates Passed',
            },
            { val: '12 + 6', ar: 'خطاف وقانون فيروسية', en: 'Viral Hooks & Laws' },
            { val: '6', ar: 'خطط كاش مصر والخليج', en: 'Egypt & Gulf Vault' },
            { val: '40', ar: 'كتاباً (الزتونة)', en: 'Distilled Bibles' },
            { val: '20 + 10', ar: 'خبيراً وإعلاناً خالداً', en: 'Masters & Ads' },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-2.5 rounded-xl border text-center space-y-0.5"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <div
                className="font-mono text-base font-black tabular-nums"
                style={{ color: 'var(--sc-accent)' }}
              >
                {stat.val}
              </div>
              <div className="text-[11px] font-bold" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr ? stat.ar : stat.en}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8 Structured Module Pillars Bar */}
      <div
        className="flex items-center gap-1.5 p-1.5 rounded-2xl border overflow-x-auto no-scrollbar"
        style={{
          backgroundColor: 'var(--sc-surface-muted)',
          borderColor: 'var(--sc-border)',
        }}
      >
        {ADS_LEGENDARY_PILLARS.map((pillar) => {
          const active = activeTab === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => {
                setActiveTab(pillar.id);
                setSearchQuery('');
                setExpandedCardId(null);
              }}
              className="shrink-0 px-3.5 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: active ? 'var(--sc-accent)' : 'transparent',
                color: active ? '#FFFFFF' : 'var(--sc-ink)',
              }}
            >
              <span className="font-mono tabular-nums opacity-75">{pillar.orderNum}</span>
              <span>{isAr ? pillar.tabLabelAr : pillar.tabLabelEn}</span>
              <span className="font-mono tabular-nums text-[11px] opacity-75">
                ({pillar.itemCount})
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Pillar Purpose Banner & Live Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div
            className="flex items-center gap-2 text-xs font-bold"
            style={{ color: 'var(--sc-accent)' }}
          >
            <span className="font-mono tabular-nums">{activePillar.orderNum}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? activePillar.tabLabelAr : activePillar.tabLabelEn}</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--sc-ink)' }}>
            {isAr ? activePillar.northStarAr : activePillar.northStarEn}
          </p>
        </div>

        {activeTab !== 'ad-factory' && (
          <div className="relative w-full sm:w-72 shrink-0">
            <Search className="w-4 h-4 absolute start-3 top-2.5 opacity-50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'ابحث في هذا القسم...' : 'Search this section...'}
              className="w-full ps-9 pe-3 py-2 text-xs font-bold rounded-xl border"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
                color: 'var(--sc-ink)',
              }}
            />
          </div>
        )}
      </div>

      {/* ==================================================================== */}
      {/* TAB 00: INTERACTIVE AD & VIRAL HOOK FACTORY (EGYPT & GULF)           */}
      {/* ==================================================================== */}
      {activeTab === 'ad-factory' && (
        <div className="space-y-6">
          {/* Quick Preset Selector */}
          <div
            className="rounded-2xl border p-4 space-y-2.5"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-border)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-black" style={{ color: 'var(--sc-ink)' }}>
                {isAr
                  ? '1. اختر قطاع نشاطك الجاهز لتعبئة الزوايا فوراً (أو خصص مشروعك):'
                  : '1. Select Industry Blueprint (auto-fills angles & local proof):'}
              </span>
              <div className="flex items-center gap-1 p-1 rounded-xl border" style={{ borderColor: 'var(--sc-border)', backgroundColor: 'var(--sc-surface-muted)' }}>
                {(['Egypt', 'Gulf', 'Both'] as const).map((mk) => (
                  <button
                    key={mk}
                    type="button"
                    onClick={() => setFactoryMarket(mk)}
                    className="px-3 py-1 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap"
                    style={{
                      backgroundColor: factoryMarket === mk ? 'var(--sc-accent)' : 'transparent',
                      color: factoryMarket === mk ? '#FFFFFF' : 'var(--sc-ink)',
                    }}
                  >
                    {mk === 'Egypt'
                      ? isAr ? 'مصر 🇪🇬' : 'Egypt'
                      : mk === 'Gulf'
                      ? isAr ? 'الخليج 🇸🇦🇦🇪' : 'Gulf'
                      : isAr ? 'مصر + الخليج' : 'Both'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {AD_FACTORY_PRESETS.map((pr) => {
                const selected = presetId === pr.id;
                return (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => applyPreset(pr.id)}
                    className="px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer whitespace-nowrap transition-colors"
                    style={{
                      backgroundColor: selected ? 'var(--sc-accent-soft)' : 'var(--sc-surface-muted)',
                      borderColor: selected ? 'var(--sc-accent)' : 'var(--sc-border)',
                      color: selected ? 'var(--sc-accent)' : 'var(--sc-ink)',
                    }}
                  >
                    {isAr ? pr.labelAr : pr.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Two-Zone Studio: Left Inputs / Right Generated Creative Output */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Control Deck (5 cols) */}
            <div
              className="lg:col-span-5 rounded-2xl border p-5 space-y-4"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <div className="space-y-1.5">
                <label className="text-xs font-black block" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? 'مستوى وعي الجمهور (Eugene Schwartz 1–5):' : 'Schwartz Awareness Tier (1–5):'}
                </label>
                <div className="grid grid-cols-5 gap-1">
                  {SCHWARTZ_AWARENESS_OPTIONS.map((opt) => (
                    <button
                      key={opt.tier}
                      type="button"
                      onClick={() => setAwarenessTier(opt.tier)}
                      className="py-2 rounded-lg border text-xs font-mono font-black cursor-pointer"
                      style={{
                        backgroundColor:
                          awarenessTier === opt.tier ? 'var(--sc-accent)' : 'var(--sc-surface-muted)',
                        borderColor:
                          awarenessTier === opt.tier ? 'var(--sc-accent)' : 'var(--sc-border)',
                        color: awarenessTier === opt.tier ? '#FFFFFF' : 'var(--sc-ink)',
                      }}
                    >
                      {opt.tier}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] font-semibold" style={{ color: 'var(--sc-accent)' }}>
                  {isAr ? selectedAwareness.labelAr : selectedAwareness.labelEn} —{' '}
                  <span style={{ color: 'var(--sc-ink-muted)' }}>
                    {isAr
                      ? selectedAwareness.openerDirectiveAr
                      : selectedAwareness.openerDirectiveEn}
                  </span>
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold block mb-1" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'المنتج أو الخدمة:' : 'Product / Offer:'}
                  </label>
                  <input
                    type="text"
                    value={productInput}
                    onChange={(e) => setProductInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'الألم أو المشكلة اليومية (بلغتهم الحرفية):' : 'Daily Buyer Friction / Pain:'}
                  </label>
                  <textarea
                    rows={2}
                    value={painInput}
                    onChange={(e) => setPainInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'البرهان الفيزيائي أو الرقم الموثق (بوابة 3):' : 'Concrete Physical / Metric Proof:'}
                  </label>
                  <input
                    type="text"
                    value={proofInput}
                    onChange={(e) => setProofInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'هيكل العرض والبونص السريع:' : 'Grand Slam Offer Stack:'}
                  </label>
                  <input
                    type="text"
                    value={offerInput}
                    onChange={(e) => setOfferInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'تصفير المخاطرة (معاينة / ضمان مكتوب):' : 'Risk Reversal / Guarantee:'}
                  </label>
                  <input
                    type="text"
                    value={guaranteeInput}
                    onChange={(e) => setGuaranteeInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="font-bold block mb-1" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? 'الخطوة التالية (CTA):' : 'Direct CTA:'}
                    </label>
                    <input
                      type="text"
                      value={ctaInput}
                      onChange={(e) => setCtaInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                        color: 'var(--sc-ink)',
                      }}
                    />
                  </div>
                  <div>
                    <label className="font-bold block mb-1" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? 'كلمة التعليق الفيروسية:' : 'Viral Comment Word:'}
                    </label>
                    <input
                      type="text"
                      value={customTriggerWord}
                      onChange={(e) => setCustomTriggerWord(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                        color: 'var(--sc-ink)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Live Generated Stage (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              {/* 3 Scroll-Stopping 1.5s Hooks */}
              <div
                className="rounded-2xl border p-5 space-y-3"
                style={{
                  backgroundColor: 'var(--sc-surface)',
                  borderColor: 'var(--sc-border)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--sc-border)' }}>
                  <h2 className="text-sm sm:text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? '3 خطافات جاهزة لإيقاف التمرير خلال 1.5 ثانية' : '3 Ready-to-Shoot 1.5s Scroll-Stop Hooks'}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'all-hooks',
                        generatedCreative.hooks.map((h, i) => `${i + 1}. ${h.line}`).join('\n')
                      )
                    }
                    className="px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    {copiedKey === 'all-hooks' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedKey === 'all-hooks' ? (isAr ? 'نُسخت' : 'Copied') : isAr ? 'نسخ الخطافات' : 'Copy Hooks'}</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {generatedCreative.hooks.map((hk, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border p-3.5 space-y-1.5"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold" style={{ color: 'var(--sc-accent)' }}>
                        <span>{hk.tag} · {isAr ? 'نص الشاشة:' : 'Screen:'} &ldquo;{hk.caption}&rdquo;</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(`hk-${idx}`, hk.line)}
                          className="text-xs underline cursor-pointer"
                          style={{ color: 'var(--sc-ink-muted)' }}
                        >
                          {copiedKey === `hk-${idx}` ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ' : 'Copy'}
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm font-bold leading-relaxed" style={{ color: 'var(--sc-ink)' }}>
                        &ldquo;{hk.line}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 30s Video Script + Social Copy */}
              <div
                className="rounded-2xl border p-5 space-y-4"
                style={{
                  backgroundColor: 'var(--sc-surface)',
                  borderColor: 'var(--sc-border)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--sc-border)' }}>
                  <h2 className="text-sm sm:text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'السكريبت الكامل (30 ثانية) + نص الإعلان للمزاد' : 'Complete 30s Video Script + Paid Ad Primary Copy'}
                  </h2>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy('full-pack', generatedCreative.fullPack)}
                      className="px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                        color: 'var(--sc-ink)',
                      }}
                    >
                      {copiedKey === 'full-pack' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedKey === 'full-pack' ? (isAr ? 'نُسخ بالكامل' : 'Copied All') : isAr ? 'نسخ الكل' : 'Copy All'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        studio.saveFactoryCreative({
                          title: productInput.slice(0, 60) || 'Fast-Cash Ad',
                          market: factoryMarket,
                          hookLine: generatedCreative.hooks[0].line,
                          fullScript: generatedCreative.fullPack,
                        })
                      }
                      className="px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                        color: 'var(--sc-ink)',
                      }}
                    >
                      <BookmarkPlus className="w-3.5 h-3.5 text-amber-600" />
                      <span>{isAr ? 'حفظ بالخزينة (+12 XP)' : 'Save (+12 XP)'}</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-black block" style={{ color: 'var(--sc-accent)' }}>
                    {isAr ? 'نص الإعلان المكتوب (Primary Ad Copy):' : 'Primary Ad Copy:'}
                  </span>
                  <pre
                    className="text-xs font-sans whitespace-pre-wrap leading-relaxed p-3.5 rounded-xl border"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    {generatedCreative.primaryCopy}
                  </pre>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-black block" style={{ color: 'var(--sc-accent)' }}>
                    {isAr ? 'تقطيع التصوير بالثانية (Reels / TikTok / Snap):' : 'Time-Coded Shooting Script:'}
                  </span>
                  <pre
                    className="text-xs font-sans whitespace-pre-wrap leading-relaxed p-3.5 rounded-xl border"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    {generatedCreative.script}
                  </pre>
                </div>

                {/* Action Bridge to QC Inspector & AI Coach */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => sendCreativeToQc(generatedCreative.fullPack)}
                    className="px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    style={{
                      backgroundColor: 'var(--sc-accent-2)',
                      color: '#FFFFFF',
                    }}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{isAr ? 'فحص الإعلان في بوابات الـ 8 QC' : 'Audit in 8/8 QC Inspector'}</span>
                  </button>

                  {onAskAiCoachWithText && (
                    <button
                      type="button"
                      onClick={() =>
                        askCoachAboutCreative(
                          isAr ? 'تدقيق ومضاعفة زوايا هذا الإعلان' : 'Audit & multiply hooks for this creative',
                          generatedCreative.fullPack
                        )
                      }
                      className="px-4 py-2.5 rounded-xl text-xs font-extrabold text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      style={{ backgroundColor: 'var(--sc-accent)' }}
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>{isAr ? 'تطوير وتدقيق بالشارح الذكي' : 'Upgrade with AI Coach'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Saved Swipe Vault Creatives */}
              {studio.state.savedCreatives.length > 0 && (
                <div
                  className="rounded-2xl border p-5 space-y-3"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <h3 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr
                      ? `خزينة إعلاناتك المحفوظة (${studio.state.savedCreatives.length})`
                      : `Your Saved Creatives (${studio.state.savedCreatives.length})`}
                  </h3>
                  <div className="space-y-2.5">
                    {studio.state.savedCreatives.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        style={{
                          backgroundColor: 'var(--sc-surface-muted)',
                          borderColor: 'var(--sc-border)',
                        }}
                      >
                        <div className="space-y-0.5 min-w-0">
                          <div className="text-[11px] font-bold" style={{ color: 'var(--sc-ink-muted)' }}>
                            {item.market} · <span className="font-mono">{item.createdAt}</span>
                          </div>
                          <p className="text-xs font-black truncate" style={{ color: 'var(--sc-ink)' }}>
                            {item.title}
                          </p>
                          <p className="text-[11px] truncate" style={{ color: 'var(--sc-ink-body)' }}>
                            &ldquo;{item.hookLine}&rdquo;
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopy(item.id, item.fullScript)}
                            className="px-2.5 py-1.5 rounded-lg border text-xs font-bold cursor-pointer"
                            style={{
                              backgroundColor: 'var(--sc-surface)',
                              borderColor: 'var(--sc-border)',
                              color: 'var(--sc-ink)',
                            }}
                          >
                            {copiedKey === item.id ? (isAr ? 'نُسخ' : 'Copied') : isAr ? 'نسخ' : 'Copy'}
                          </button>
                          <button
                            type="button"
                            onClick={() => sendCreativeToQc(item.fullScript)}
                            className="px-2.5 py-1.5 rounded-lg border text-xs font-bold cursor-pointer"
                            style={{
                              backgroundColor: 'var(--sc-surface)',
                              borderColor: 'var(--sc-border)',
                              color: 'var(--sc-accent)',
                            }}
                          >
                            {isAr ? 'فحص QC' : 'QC Audit'}
                          </button>
                          <button
                            type="button"
                            onClick={() => studio.deleteSavedCreative(item.id)}
                            className="p-1.5 rounded-lg border text-rose-600 cursor-pointer"
                            style={{
                              backgroundColor: 'var(--sc-surface)',
                              borderColor: 'var(--sc-border)',
                            }}
                            aria-label={isAr ? 'حذف' : 'Delete'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 01: INTERACTIVE 12-STAGE PRODUCTION PIPELINE TRACKER             */}
      {/* ==================================================================== */}
      {activeTab === 'pipeline' && (
        <div className="space-y-5">
          {/* Interactive Campaign Progress Console */}
          <div
            className="rounded-2xl border p-5 space-y-4"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-border)',
            }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold" style={{ color: 'var(--sc-accent)' }}>
                  <span>{isAr ? 'متتبع جاهزية الحملة التفاعلي' : 'Live Campaign Readiness Tracker'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {studio.pipelineMetrics.completedStages} / {studio.pipelineMetrics.totalStages}{' '}
                    {isAr ? 'مرحلة مكتملة' : 'Stages Cleared'} ({studio.pipelineMetrics.pct}%)
                  </span>
                </div>
                <input
                  type="text"
                  value={studio.state.campaignName}
                  onChange={(e) => studio.setCampaignName(e.target.value)}
                  placeholder={
                    isAr
                      ? 'اكتب اسم حملتك الحالية هنا لمتابعة تنفيذ الـ 12 مرحلة (مثلاً: حملة رمضان للعقارات)...'
                      : 'Name your active campaign (e.g., Q2 Riyadh B2B Lead Sprint)...'
                  }
                  className="w-full px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                    color: 'var(--sc-ink)',
                  }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div
                  className="flex items-center gap-1 p-1 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  {(
                    [
                      { id: 'all', ar: 'كل الـ 12', en: 'All 12' },
                      { id: 'pending', ar: 'قيد العمل', en: 'Pending' },
                      { id: 'completed', ar: 'مكتملة', en: 'Cleared' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setPipelineFilter(f.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap"
                      style={{
                        backgroundColor: pipelineFilter === f.id ? 'var(--sc-ink)' : 'transparent',
                        color: pipelineFilter === f.id ? '#FFFFFF' : 'var(--sc-ink)',
                      }}
                    >
                      {isAr ? f.ar : f.en}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={studio.resetPipeline}
                  className="px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                    color: 'var(--sc-ink)',
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تصفير الحملة' : 'Reset'}</span>
                </button>
              </div>
            </div>

            <div className="h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--sc-surface-muted)' }}>
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${studio.pipelineMetrics.pct}%`,
                  backgroundColor: 'var(--sc-accent)',
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredStages.map((st) => {
              const checks = studio.state.stageChecks[st.stage] || [];
              const doneCount = checks.filter(Boolean).length;
              const totalCount = st.exitGateCriteriaAr.length;
              const isStageCleared = totalCount > 0 && doneCount === totalCount;

              return (
                <div
                  key={st.stage}
                  className="rounded-2xl border p-5 space-y-3 transition-all"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: isStageCleared ? 'var(--sc-accent-2)' : 'var(--sc-border)',
                    boxShadow: '0 2px 8px -2px rgba(11,31,51,0.04)',
                  }}
                >
                  <div
                    className="flex items-start justify-between gap-3 border-b pb-2.5"
                    style={{ borderColor: 'var(--sc-border)' }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center font-mono font-black text-xs text-white shrink-0 tabular-nums"
                        style={{
                          backgroundColor: isStageCleared ? 'var(--sc-accent-2)' : 'var(--sc-accent)',
                        }}
                      >
                        {st.stage}
                      </span>
                      <div>
                        <h3 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                          {isAr ? st.nameAr : st.nameEn}
                        </h3>
                        <p className="text-[11px] font-mono" style={{ color: 'var(--sc-ink-muted)' }}>
                          {st.primarySkills.join(' · ')} · {st.timeBox} ·{' '}
                          <span className="tabular-nums font-bold">
                            {doneCount}/{totalCount}
                          </span>
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-[11px] font-bold shrink-0" style={{ color: 'var(--sc-accent-2)' }}>
                      {st.keyArtifact}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                    <strong className="me-1" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? 'الهدف:' : 'Objective:'}
                    </strong>
                    {isAr ? st.objectiveAr : st.objectiveEn}
                  </p>

                  {/* Interactive Checkable Exit Gate Criteria */}
                  <div
                    className="rounded-xl p-3 space-y-2 border"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-black" style={{ color: 'var(--sc-accent)' }}>
                        {isAr ? 'شروط اجتياز البوابة (اضغط للتأكيد):' : 'Interactive Exit Gate Criteria:'}
                      </span>
                      {isStageCleared && (
                        <span className="text-[11px] font-black text-emerald-700">
                          {isAr ? 'مكتملة ✅' : 'Cleared ✅'}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5 text-xs">
                      {(isAr ? st.exitGateCriteriaAr : st.exitGateCriteriaEn).map((crit, idx) => {
                        const checked = Boolean(checks[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => studio.toggleStageCriterion(st.stage, idx)}
                            className="w-full flex items-start gap-2 text-start p-2 rounded-lg border transition-colors cursor-pointer"
                            style={{
                              backgroundColor: checked ? 'var(--sc-accent-soft)' : 'var(--sc-surface)',
                              borderColor: checked ? 'var(--sc-accent)' : 'var(--sc-border)',
                            }}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                checked ? 'text-emerald-600' : 'opacity-35'
                              }`}
                            />
                            <span
                              className={checked ? 'line-through opacity-80' : ''}
                              style={{ color: 'var(--sc-ink)' }}
                            >
                              {crit}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div
                    className="rounded-xl p-2.5 text-xs border"
                    style={{
                      backgroundColor: 'var(--sc-accent-soft)',
                      borderColor: 'var(--sc-accent)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    <span className="font-bold text-amber-800 me-1">
                      {isAr ? 'قاعدة مصر والخليج 🇪🇬🇸🇦:' : 'Egypt/Gulf Rule:'}
                    </span>
                    <span>{st.egyptianGulfRuleAr}</span>
                  </div>

                  {onAskAiCoachWithText && (
                    <button
                      type="button"
                      onClick={() =>
                        askCoachAboutCreative(
                          isAr
                            ? `مراجعة المرحلة ${st.stage}: ${st.nameAr} لحملة "${studio.state.campaignName || 'حملة جديدة'}"`
                            : `Audit Pipeline Stage ${st.stage}: ${st.nameEn}`,
                          `${isAr ? st.objectiveAr : st.objectiveEn}\nExit Criteria:\n${(isAr
                            ? st.exitGateCriteriaAr
                            : st.exitGateCriteriaEn
                          ).join('\n')}`
                        )
                      }
                      className="w-full py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                        color: 'var(--sc-accent)',
                      }}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تدقيق هذه المرحلة بالشارح الذكي' : 'Audit Stage with AI Coach'}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 02: INTERACTIVE 8/8 PRE-SPEND QC GATE INSPECTOR                  */}
      {/* ==================================================================== */}
      {activeTab === 'qc-gates' && (
        <div className="space-y-5">
          {/* Interactive Pre-Spend Audit Verdict Console */}
          <div
            className="rounded-2xl border p-5 space-y-4"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: studio.qcMetrics.readyToSpend ? '#059669' : 'var(--sc-border)',
            }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-black">
                  <span
                    className={
                      studio.qcMetrics.readyToSpend ? 'text-emerald-700' : 'text-rose-700'
                    }
                  >
                    {studio.qcMetrics.readyToSpend
                      ? isAr
                        ? 'الحكم: معتمد للإطلاق 8/8 PASS ✅ (+35 XP)'
                        : 'VERDICT: 8/8 APPROVED FOR SPEND ✅'
                      : isAr
                      ? `الحكم: ممنوع الصرف حالياً ❌ (${studio.qcMetrics.gatesPassed} / 8 بوابات ناجحة)`
                      : `VERDICT: DO NOT SPEND ❌ (${studio.qcMetrics.gatesPassed}/8 Gates Passed)`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                    {studio.qcMetrics.itemsPassed}/{studio.qcMetrics.itemsTotal}{' '}
                    {isAr ? 'بنود فحص' : 'Checks'}
                  </span>
                </div>
                <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                  {isAr
                    ? 'ضع نص الإعلان أو فكرة الفيديو هنا، ثم افحصه بنداً بنداً عبر البوابات الثمانية على موبايلك بصوت مكتوم.'
                    : 'Paste your ad script or video hook below, then verify every single item across all 8 gates before spending.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {onAskAiCoachWithText && (
                  <button
                    type="button"
                    onClick={() => {
                      const failingGates = AD_QC_8_GATES.filter(
                        (g) => !studio.qcMetrics.gateStatus[g.gateNum]?.passed
                      )
                        .map((g) => `Gate ${g.gateNum}: ${isAr ? g.nameAr : g.nameEn}`)
                        .join('\n');
                      askCoachAboutCreative(
                        isAr
                          ? 'فحص وإصلاح البوابات الساقطة في فحص الجودة 8/8'
                          : 'Fix failing 8/8 QC gates for this ad creative',
                        `${isAr ? 'نص الإعلان قيد الفحص:' : 'Draft Creative:'}\n${
                          studio.state.qcDraftCopy || (isAr ? '(لم يتم إدخال نص — اكتب مسودة أو اقترح إعلاناً جديداً)' : '(No draft pasted)')
                        }\n\n${isAr ? 'البوابات التي لم تُجتَز بعد:' : 'Failing Gates:'}\n${
                          failingGates || 'All passed'
                        }`
                      );
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs font-extrabold text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: 'var(--sc-accent)' }}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>
                      {isAr
                        ? 'إصلاح البوابات الساقطة بالشارح الذكي'
                        : 'Fix Failing Gates with AI'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={studio.resetQcAudit}
                  className="px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                    color: 'var(--sc-ink)',
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تصفير الفحص' : 'Reset Audit'}</span>
                </button>
              </div>
            </div>

            <textarea
              rows={4}
              value={studio.state.qcDraftCopy}
              onChange={(e) => studio.setQcDraftCopy(e.target.value)}
              placeholder={
                isAr
                  ? 'الصق هنا سكريبت الإعلان أو اكتب أول 3 ثوانٍ والوعد والسعر والضمان لفحصه...'
                  : 'Paste your ad copy, first 3-second hook, price, and CTA here to audit...'
              }
              className="w-full p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
                color: 'var(--sc-ink)',
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGates.map((gate) => {
              const checks = studio.state.qcItemChecks[gate.gateNum] || [];
              const stat = studio.qcMetrics.gateStatus[gate.gateNum];
              const isGatePassed = Boolean(stat?.passed);

              return (
                <div
                  key={gate.gateNum}
                  className="rounded-2xl border p-5 space-y-3"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: isGatePassed ? '#059669' : 'var(--sc-border)',
                  }}
                >
                  <div
                    className="flex items-start justify-between gap-3 border-b pb-2.5"
                    style={{ borderColor: 'var(--sc-border)' }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center font-mono font-black text-xs text-white shrink-0"
                        style={{
                          backgroundColor: isGatePassed ? '#059669' : 'var(--sc-accent-2)',
                        }}
                      >
                        G{gate.gateNum}
                      </span>
                      <div>
                        <h3 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                          {isAr ? gate.nameAr : gate.nameEn}
                        </h3>
                        <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                          {isAr ? gate.summaryAr : gate.summaryEn}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => studio.setWholeQcGate(gate.gateNum, !isGatePassed)}
                      className="px-2.5 py-1 rounded-lg border text-[11px] font-black cursor-pointer whitespace-nowrap shrink-0"
                      style={{
                        backgroundColor: isGatePassed ? '#ECFDF5' : 'var(--sc-surface-muted)',
                        borderColor: isGatePassed ? '#059669' : 'var(--sc-border)',
                        color: isGatePassed ? '#065F46' : 'var(--sc-ink)',
                      }}
                    >
                      {isGatePassed
                        ? isAr
                          ? 'PASS ✅'
                          : 'PASS ✅'
                        : `${stat?.done ?? 0}/${stat?.total ?? 4}`}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950 space-y-1">
                      <span className="font-black text-[10px] block uppercase text-emerald-800">
                        {isAr ? 'شرط النجاح (PASS ✅):' : 'Pass Condition:'}
                      </span>
                      <p className="text-[11px] leading-snug">
                        {isAr ? gate.passConditionAr : gate.passConditionEn}
                      </p>
                    </div>

                    <div className="p-2.5 rounded-xl border bg-rose-50/70 border-rose-200 text-rose-950 space-y-1">
                      <span className="font-black text-[10px] block uppercase text-rose-800">
                        {isAr ? 'شرط الرسوب (FAIL ❌):' : 'Fail Condition:'}
                      </span>
                      <p className="text-[11px] leading-snug">
                        {isAr ? gate.failConditionAr : gate.failConditionEn}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Checkable Sub-Items */}
                  <div
                    className="rounded-xl p-3 space-y-1.5 border"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                    }}
                  >
                    <span
                      className="text-[11px] font-black block"
                      style={{ color: 'var(--sc-ink-muted)' }}
                    >
                      {isAr ? 'فحص الموبايل التفاعلي (اضغط بعد التأكد):' : 'Interactive Phone Audit:'}
                    </span>
                    <div className="space-y-1.5 text-xs">
                      {(isAr ? gate.checklistItemsAr : gate.checklistItemsEn).map((item, idx) => {
                        const checked = Boolean(checks[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => studio.toggleQcItem(gate.gateNum, idx)}
                            className="w-full flex items-start gap-2 text-start p-2 rounded-lg border transition-colors cursor-pointer"
                            style={{
                              backgroundColor: checked ? '#ECFDF5' : 'var(--sc-surface)',
                              borderColor: checked ? '#10B981' : 'var(--sc-border)',
                            }}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                checked ? 'text-emerald-600' : 'opacity-35'
                              }`}
                            />
                            <span style={{ color: checked ? '#064E3B' : 'var(--sc-ink)' }}>
                              {item}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl border text-xs bg-amber-50/80 border-amber-200 text-amber-950">
                    <span className="font-black me-1">
                      {isAr ? 'فخ شائع في مصر والخليج ⚠️:' : 'Local Pitfall:'}
                    </span>
                    <span>{gate.egyptGulfPitfallAr}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 03: VIRAL CONTENT & 12 HOOK ARCHETYPES ENGINE                    */}
      {/* ==================================================================== */}
      {activeTab === 'viral-engine' && (
        <div className="space-y-7">
          {/* Section A: 6 Organic-to-Paid Viral Flywheel Laws */}
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
              {isAr
                ? '6 قوانين هندسة الفيروسية وتحويل الانتباه المجاني لكاش'
                : '6 Viral Contagion & Organic-to-Paid Flywheel Laws'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {VIRAL_FLYWHEEL_LAWS.map((law) => (
                <div
                  key={law.id}
                  className="rounded-2xl border p-5 space-y-3"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div
                    className="flex items-start justify-between gap-2 border-b pb-2.5"
                    style={{ borderColor: 'var(--sc-border)' }}
                  >
                    <div>
                      <div className="text-[11px] font-bold" style={{ color: 'var(--sc-accent)' }}>
                        <span className="font-mono">{law.number}</span> ·{' '}
                        {isAr ? law.sourceFrameworkAr : law.sourceFrameworkEn}
                      </div>
                      <h3 className="text-sm sm:text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                        {isAr ? law.titleAr : law.titleEn}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                    {isAr ? law.ruleAr : law.ruleEn}
                  </p>

                  <div
                    className="p-3 rounded-xl border text-xs space-y-1"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                    }}
                  >
                    <span className="font-mono text-[11px] font-black block" style={{ color: 'var(--sc-accent)' }}>
                      {isAr ? law.formulaAr : law.formulaEn}
                    </span>
                    <span className="text-[11px] block" style={{ color: 'var(--sc-ink-muted)' }}>
                      {law.targetMetricAr}
                    </span>
                  </div>

                  <div
                    className="p-2.5 rounded-xl border text-xs"
                    style={{
                      backgroundColor: 'var(--sc-accent-soft)',
                      borderColor: 'var(--sc-accent)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    <strong className="me-1">{isAr ? 'تطبيق مصر والخليج:' : 'MENA Execution:'}</strong>
                    {law.egyptGulfExecutionAr}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section B: 12 Viral Hook Archetypes */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                {isAr
                  ? '12 قالباً لخطافات السوشيال الفيروسية (مصر والخليج)'
                  : '12 Battle-Tested Viral Hook Archetypes'}
              </h2>

              <div
                className="flex items-center gap-1 p-1 rounded-xl border overflow-x-auto"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                }}
              >
                {[
                  { id: 'all', ar: 'كل القوالب (12)', en: 'All 12' },
                  { id: 'contrarian', ar: 'معاكس', en: 'Contrarian' },
                  { id: 'proof', ar: 'برهان ملموس', en: 'Proof' },
                  { id: 'cash', ar: 'كاش سريع', en: 'Fast Cash' },
                  { id: 'shock', ar: 'صدمة/حفظ', en: 'High-Save' },
                  { id: 'story', ar: 'قصة/كواليس', en: 'Story' },
                  { id: 'debate', ar: 'جدل/مقارنة', en: 'Comparison' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setHookCategoryFilter(cat.id as typeof hookCategoryFilter)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap"
                    style={{
                      backgroundColor:
                        hookCategoryFilter === cat.id ? 'var(--sc-ink)' : 'transparent',
                      color: hookCategoryFilter === cat.id ? '#FFFFFF' : 'var(--sc-ink)',
                    }}
                  >
                    {isAr ? cat.ar : cat.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredViralHooks.map((hk) => (
                <div
                  key={hk.id}
                  className="rounded-2xl border p-5 space-y-3"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div
                    className="flex items-start justify-between gap-2 border-b pb-2.5"
                    style={{ borderColor: 'var(--sc-border)' }}
                  >
                    <div>
                      <div className="text-[11px] font-bold" style={{ color: 'var(--sc-accent)' }}>
                        <span className="font-mono">#{hk.number}</span> · {hk.bestForAr}
                      </div>
                      <h3 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                        {isAr ? hk.nameAr : hk.nameEn}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                    <strong>{isAr ? 'الكادر البصري 0:' : 'Visual Frame 0:'}</strong>{' '}
                    {isAr ? hk.visualFrame0Ar : hk.visualFrame0En}
                  </p>

                  <div className="space-y-2 text-xs">
                    <div
                      className="p-3 rounded-xl border space-y-1"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-[11px]" style={{ color: 'var(--sc-accent)' }}>
                          {isAr ? 'قالب مصر 🇪🇬:' : 'Egypt Template:'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(`vh-eg-${hk.id}`, hk.egyptTemplateAr)}
                          className="text-[11px] font-bold underline cursor-pointer"
                          style={{ color: 'var(--sc-ink-muted)' }}
                        >
                          {copiedKey === `vh-eg-${hk.id}` ? (isAr ? 'نُسخ!' : 'Copied') : isAr ? 'نسخ' : 'Copy'}
                        </button>
                      </div>
                      <p className="font-semibold leading-relaxed" style={{ color: 'var(--sc-ink)' }}>
                        &ldquo;{hk.egyptTemplateAr}&rdquo;
                      </p>
                    </div>

                    <div
                      className="p-3 rounded-xl border space-y-1"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-[11px]" style={{ color: 'var(--sc-accent-2)' }}>
                          {isAr ? 'قالب الخليج 🇸🇦🇦🇪:' : 'Gulf Template:'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(`vh-gcc-${hk.id}`, hk.gulfTemplateAr)}
                          className="text-[11px] font-bold underline cursor-pointer"
                          style={{ color: 'var(--sc-ink-muted)' }}
                        >
                          {copiedKey === `vh-gcc-${hk.id}` ? (isAr ? 'نُسخ!' : 'Copied') : isAr ? 'نسخ' : 'Copy'}
                        </button>
                      </div>
                      <p className="font-semibold leading-relaxed" style={{ color: 'var(--sc-ink)' }}>
                        &ldquo;{hk.gulfTemplateAr}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => sendHookArchetypeToFactory(hk.egyptTemplateAr)}
                      className="px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                        color: 'var(--sc-ink)',
                      }}
                    >
                      <Wand2 className="w-3.5 h-3.5" />
                      <span>{isAr ? 'ركّبه في المصنع' : 'Send to Factory'}</span>
                    </button>

                    {onAskAiCoachWithText && (
                      <button
                        type="button"
                        onClick={() =>
                          askCoachAboutCreative(
                            isAr ? `تخصيص قالب الخطاف: ${hk.nameAr}` : `Customize hook: ${hk.nameEn}`,
                            `${hk.egyptTemplateAr}\n${hk.gulfTemplateAr}`
                          )
                        }
                        className="px-3 py-1.5 rounded-xl text-xs font-bold text-white flex items-center gap-1 cursor-pointer"
                        style={{ backgroundColor: 'var(--sc-accent)' }}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        <span>{isAr ? 'فصّله على مشروعي' : 'Tailor via AI'}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 04: EGYPT & GULF FAST-CASH BLUEPRINTS (6)                        */}
      {/* ==================================================================== */}
      {activeTab === 'fast-cash' && (
        <div className="space-y-5">
          <div
            className="flex items-center gap-1 p-1 rounded-xl border overflow-x-auto w-fit"
            style={{
              backgroundColor: 'var(--sc-surface-muted)',
              borderColor: 'var(--sc-border)',
            }}
          >
            {[
              { id: 'all', en: 'All Markets', ar: 'كل الأسواق' },
              { id: 'Egypt', en: 'Egypt Focus 🇪🇬', ar: 'السوق المصري فقط 🇪🇬' },
              { id: 'Gulf', en: 'Gulf Focus 🇸🇦🇦🇪', ar: 'السوق الخليجي فقط 🇸🇦🇦🇪' },
            ].map((m) => {
              const active = marketFilter === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMarketFilter(m.id as 'all' | 'Egypt' | 'Gulf' | 'Both')}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: active ? 'var(--sc-ink)' : 'transparent',
                    color: active ? '#FFFFFF' : 'var(--sc-ink)',
                  }}
                >
                  {isAr ? m.ar : m.en}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-5">
            {filteredBlueprints.map((bp) => (
              <div
                key={bp.id}
                className="rounded-2xl border p-5 sm:p-6 space-y-4"
                style={{
                  backgroundColor: 'var(--sc-surface)',
                  borderColor: 'var(--sc-border)',
                }}
              >
                <div
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3"
                  style={{ borderColor: 'var(--sc-border)' }}
                >
                  <div>
                    <span className="text-xs font-mono font-bold text-emerald-700 block">
                      {bp.marketScope === 'Egypt'
                        ? '🇪🇬 مصر'
                        : bp.marketScope === 'Gulf'
                        ? '🇸🇦🇦🇪 الخليج'
                        : '🇪🇬🇸🇦 مصر والخليج'}
                    </span>
                    <h3 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? bp.nicheAr : bp.nicheEn}
                    </h3>
                  </div>

                  <span
                    className="text-xs font-mono font-bold self-start sm:self-auto"
                    style={{ color: 'var(--sc-accent)' }}
                  >
                    {bp.cashThresholdAr}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div
                    className="p-3 rounded-xl border space-y-1"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                    }}
                  >
                    <span className="font-black text-[10px] uppercase opacity-70 block">
                      {isAr ? 'الجمهور المستهدف:' : 'Target Audience:'}
                    </span>
                    <p style={{ color: 'var(--sc-ink)' }}>{bp.targetAudienceAr}</p>
                  </div>

                  <div className="p-3 rounded-xl border bg-amber-50/70 border-amber-200 text-amber-950 space-y-1">
                    <span className="font-black text-[10px] uppercase text-amber-800 block">
                      {isAr ? 'سيكولوجيا التاجر والمشتري المحلي:' : 'Local Psychology:'}
                    </span>
                    <p>{bp.merchantPsychologyAr}</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase opacity-60">
                    {isAr ? 'زاوية الخطاف الميداني (Hook Angle):' : 'Field Hook Angle:'}
                  </span>
                  <p className="text-xs sm:text-sm font-bold" style={{ color: 'var(--sc-ink)' }}>
                    {bp.hookAngleAr}
                  </p>
                </div>

                <div
                  className="p-3 rounded-xl border text-xs space-y-1"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <span className="text-[10px] font-black uppercase text-emerald-800 block">
                    {isAr ? 'هيكل العرض وتصفير المخاطرة (Offer Stack):' : 'Offer Stack:'}
                  </span>
                  <p className="font-semibold" style={{ color: 'var(--sc-ink)' }}>
                    {bp.theOfferStackAr}
                  </p>
                </div>

                <div
                  className="rounded-xl border p-4 space-y-2"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-black uppercase tracking-wider opacity-70">
                      {isAr
                        ? 'السكريبت الكامل باللهجة الدارجة الجاهز للتسجيل:'
                        : 'Colloquial Recording Script:'}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(`script-${bp.id}`, bp.colloquialScriptAr)}
                        className="px-3 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--sc-surface)',
                          borderColor: 'var(--sc-border)',
                          color: 'var(--sc-ink)',
                        }}
                      >
                        {copiedKey === `script-${bp.id}` ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {copiedKey === `script-${bp.id}`
                            ? isAr
                              ? 'تم النسخ!'
                              : 'Copied!'
                            : isAr
                            ? 'نسخ السكريبت'
                            : 'Copy Script'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => sendCreativeToQc(bp.colloquialScriptAr)}
                        className="px-3 py-1 rounded-lg border text-xs font-bold cursor-pointer"
                        style={{
                          backgroundColor: 'var(--sc-surface)',
                          borderColor: 'var(--sc-border)',
                          color: 'var(--sc-accent)',
                        }}
                      >
                        {isAr ? 'فحص في QC' : 'Audit in QC'}
                      </button>
                    </div>
                  </div>
                  <p
                    className="text-xs sm:text-sm p-3.5 rounded-lg border leading-relaxed font-sans italic"
                    style={{
                      backgroundColor: 'var(--sc-surface)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    {bp.colloquialScriptAr}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border text-xs bg-emerald-50/70 border-emerald-200 text-emerald-950">
                  <div>
                    <span className="font-black me-1">
                      {isAr ? 'سلاح نسف الاعتراض الأكبر 🛡️:' : 'Objection Buster:'}
                    </span>
                    <span>{bp.objectionBusterAr}</span>
                  </div>
                  {onAskAiCoachWithText && (
                    <button
                      type="button"
                      onClick={() =>
                        askCoachAboutCreative(
                          bp.nicheAr,
                          `${bp.hookAngleAr}\n${bp.colloquialScriptAr}`
                        )
                      }
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-white shrink-0 cursor-pointer"
                      style={{ backgroundColor: 'var(--sc-accent)' }}
                    >
                      {isAr ? 'طور السكريبت بالشارح الذكي' : 'Upgrade with AI'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 05: 10 DISSECTED LEGENDARY ADS                                   */}
      {/* ==================================================================== */}
      {activeTab === 'dissected-ads' && (
        <div className="grid grid-cols-1 gap-5">
          {filteredDissections.map((ad) => (
            <div
              key={ad.id}
              className="rounded-2xl border p-5 sm:p-6 space-y-4"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3"
                style={{ borderColor: 'var(--sc-border)' }}
              >
                <div>
                  <span className="text-xs font-mono font-bold text-amber-700 block">
                    #{ad.number} · {ad.brand} ({ad.year})
                  </span>
                  <h3 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? ad.campaignAr : ad.campaignEn}
                  </h3>
                </div>

                <span
                  className="text-xs font-mono font-bold self-start sm:self-auto"
                  style={{ color: 'var(--sc-accent)' }}
                >
                  {isAr ? ad.coreMechanismAr : ad.coreMechanismEn}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase opacity-60">
                  {isAr ? 'المعادلة في سطر واحد:' : 'One-Line Formula:'}
                </span>
                <p className="text-xs sm:text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? ad.oneLineFormulaAr : ad.oneLineFormulaEn}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase opacity-60">
                  {isAr ? 'تشريح الحملة بالتفصيل:' : 'Dissection Details:'}
                </span>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                  {isAr ? ad.dissectionAr : ad.dissectionEn}
                </p>
              </div>

              <div
                className="rounded-xl border p-3.5 space-y-2"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-black uppercase tracking-wider opacity-70">
                    {isAr
                      ? 'هيكل البرومبت القابل لإعادة الاستخدام:'
                      : 'Reusable AI Prompt Skeleton:'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(`prompt-${ad.id}`, ad.reusablePromptSkeleton)}
                      className="px-3 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--sc-surface)',
                        borderColor: 'var(--sc-border)',
                        color: 'var(--sc-ink)',
                      }}
                    >
                      {copiedKey === `prompt-${ad.id}` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {copiedKey === `prompt-${ad.id}`
                          ? isAr
                            ? 'تم النسخ!'
                            : 'Copied!'
                          : isAr
                          ? 'نسخ البرومبت'
                          : 'Copy Prompt'}
                      </span>
                    </button>

                    {onAskAiCoachWithText && (
                      <button
                        type="button"
                        onClick={() =>
                          askCoachAboutCreative(
                            isAr ? ad.campaignAr : ad.campaignEn,
                            `${ad.reusablePromptSkeleton}\n${ad.egyptGulfAdaptationAr}`
                          )
                        }
                        className="px-3 py-1 rounded-lg text-xs font-bold text-white cursor-pointer"
                        style={{ backgroundColor: 'var(--sc-accent)' }}
                      >
                        {isAr ? 'تطبيق بالشارح الذكي' : 'Apply with AI'}
                      </button>
                    )}
                  </div>
                </div>
                <pre
                  className="text-xs font-mono p-3 rounded-lg border overflow-x-auto whitespace-pre-wrap select-all leading-relaxed"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: 'var(--sc-border)',
                    color: 'var(--sc-ink)',
                  }}
                >
                  {ad.reusablePromptSkeleton}
                </pre>
              </div>

              <div
                className="p-3 rounded-xl border text-xs"
                style={{
                  backgroundColor: 'var(--sc-accent-soft)',
                  borderColor: 'var(--sc-accent)',
                  color: 'var(--sc-ink)',
                }}
              >
                <span className="font-black text-amber-800 me-1">
                  {isAr ? 'تطبيق الفكرة في السوق المصري والخليجي 🇪🇬🇸🇦:' : 'Egypt/Gulf Application:'}
                </span>
                <span>{ad.egyptGulfAdaptationAr}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 06: 40 BOOKS DISTILLED (فهرس الزتونة)                           */}
      {/* ==================================================================== */}
      {activeTab === 'distilled-books' && (
        <div className="space-y-5">
          <div
            className="flex items-center gap-1 p-1 rounded-xl border overflow-x-auto"
            style={{
              backgroundColor: 'var(--sc-surface-muted)',
              borderColor: 'var(--sc-border)',
            }}
          >
            {[
              { id: 'all', en: 'All 40 Books', ar: 'كل الـ 40 كتاباً' },
              { id: 'advertising', en: '10 Advertising Classics', ar: '10 كتب الإعلانات' },
              { id: 'marketing', en: '10 Marketing Bibles', ar: '10 كتب التسويق' },
              { id: 'sales', en: '10 Sales & Closing Bibles', ar: '10 كتب المبيعات والإغلاق' },
              {
                id: 'visual-engagement',
                en: '10 Visual & Engagement Books',
                ar: '10 كتب الإبهار البصري',
              },
            ].map((cat) => {
              const active = bookFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setBookFilter(cat.id as typeof bookFilter)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: active ? 'var(--sc-ink)' : 'transparent',
                    color: active ? '#FFFFFF' : 'var(--sc-ink)',
                  }}
                >
                  {isAr ? cat.ar : cat.en}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredBooks.map((book) => {
              const isExpanded = expandedCardId === book.id;
              return (
                <div
                  key={book.id}
                  className="rounded-2xl border p-5 space-y-3 transition-all"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3"
                    style={{ borderColor: 'var(--sc-border)' }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center font-mono font-black text-xs text-white shrink-0"
                        style={{ backgroundColor: 'var(--sc-accent)' }}
                      >
                        #{book.number}
                      </span>
                      <div>
                        <h3 className="text-sm sm:text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                          {isAr ? book.titleAr : book.titleEn}
                        </h3>
                        <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                          {isAr ? book.authorAr : book.authorEn} ·{' '}
                          <span className="font-mono tabular-nums">{book.year}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-bold" style={{ color: 'var(--sc-accent)' }}>
                        {isAr ? `يعالج: ${book.bottleneckFixedAr}` : `Fixes: ${book.bottleneckFixedEn}`}
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleExpand(book.id)}
                        className="p-1.5 rounded-lg border cursor-pointer"
                        style={{
                          borderColor: 'var(--sc-border)',
                          color: 'var(--sc-ink-muted)',
                        }}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider">
                      {isAr ? 'الزتونة وخلاصة الكتاب الأساسية:' : 'The Core Essence:'}
                    </span>
                    <p
                      className="text-xs sm:text-sm font-semibold leading-relaxed"
                      style={{ color: 'var(--sc-ink)' }}
                    >
                      {isAr ? book.essenceSummaryAr : book.essenceSummaryEn}
                    </p>
                  </div>

                  <div
                    className="p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                    }}
                  >
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono font-bold uppercase opacity-60">
                        {isAr ? 'المعادلة التنفيذية:' : 'The Formula:'}
                      </span>
                      <p className="font-mono text-xs font-black" style={{ color: 'var(--sc-accent)' }}>
                        {isAr ? book.coreFormulaAr : book.coreFormulaEn}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `formula-${book.id}`,
                            isAr ? book.coreFormulaAr : book.coreFormulaEn
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--sc-surface)',
                          borderColor: 'var(--sc-border)',
                          color: 'var(--sc-ink)',
                        }}
                      >
                        {copiedKey === `formula-${book.id}` ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {copiedKey === `formula-${book.id}`
                            ? isAr
                              ? 'نُسخ!'
                              : 'Copied'
                            : isAr
                            ? 'نسخ المعادلة'
                            : 'Copy'}
                        </span>
                      </button>

                      {onAskAiCoachWithText && (
                        <button
                          type="button"
                          onClick={() =>
                            askCoachAboutCreative(
                              isAr ? book.titleAr : book.titleEn,
                              `${isAr ? book.essenceSummaryAr : book.essenceSummaryEn}\n${
                                isAr ? book.coreFormulaAr : book.coreFormulaEn
                              }`
                            )
                          }
                          className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-white cursor-pointer"
                          style={{ backgroundColor: 'var(--sc-accent)' }}
                        >
                          {isAr ? 'طبق بالشارح الذكي' : 'Apply via AI'}
                        </button>
                      )}
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3 pt-2 border-t"
                        style={{ borderColor: 'var(--sc-border)' }}
                      >
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-black uppercase tracking-wide opacity-70">
                            {isAr
                              ? 'قواعد التطبيق العملي اليوم:'
                              : 'Actionable Rules:'}
                          </span>
                          <ul className="space-y-1 text-xs">
                            {(isAr ? book.actionableRulesAr : book.actionableRulesEn).map(
                              (rule, idx) => (
                                <li key={idx} className="flex items-start gap-1.5">
                                  <span className="text-emerald-600 font-bold">✓</span>
                                  <span style={{ color: 'var(--sc-ink-body)' }}>{rule}</span>
                                </li>
                              )
                            )}
                          </ul>
                        </div>

                        <div
                          className="p-3 rounded-xl border text-xs"
                          style={{
                            backgroundColor: 'var(--sc-accent-soft)',
                            borderColor: 'var(--sc-accent)',
                            color: 'var(--sc-ink)',
                          }}
                        >
                          <span className="font-black text-amber-800 me-1">
                            {isAr ? 'مثال عملي حي 💡:' : 'Practical Real Example:'}
                          </span>
                          <span>
                            {isAr ? book.practicalExampleAr : book.practicalExampleEn}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 07: TOP 20 MASTERS & VIDEOS                                      */}
      {/* ==================================================================== */}
      {activeTab === 'masters' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMasters.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border p-5 space-y-3"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <div
                className="flex items-start justify-between gap-2 border-b pb-2.5"
                style={{ borderColor: 'var(--sc-border)' }}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-amber-700 block">
                    #{m.number} · {m.era}
                  </span>
                  <h3 className="text-sm sm:text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? m.nameAr : m.nameEn}
                  </h3>
                </div>

                <span className="text-[11px] font-mono font-bold shrink-0" style={{ color: 'var(--sc-accent)' }}>
                  {m.bestVideosCount} {isAr ? 'محاضرات' : 'Videos'}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase opacity-60">
                  {isAr ? 'العقيدة الإعلانية المميزة:' : 'Signature Doctrine:'}
                </span>
                <p className="text-xs italic leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                  &ldquo;{isAr ? m.signatureDoctrineAr : m.signatureDoctrineEn}&rdquo;
                </p>
              </div>

              <div
                className="p-3 rounded-xl border text-xs space-y-1"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                }}
              >
                <span className="text-[10px] font-black uppercase text-blue-700 block">
                  {isAr ? 'المعادلة المستفادة:' : 'Transferable Formula:'}
                </span>
                <p className="font-mono text-[11px] font-bold" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? m.transferableFormulaAr : m.transferableFormulaEn}
                </p>
              </div>

              <div
                className="p-2.5 rounded-xl border text-xs"
                style={{
                  backgroundColor: 'var(--sc-accent-soft)',
                  borderColor: 'var(--sc-accent)',
                  color: 'var(--sc-ink)',
                }}
              >
                <span className="font-black text-amber-800 me-1">
                  {isAr ? 'قاعدة التطبيق السريع:' : 'Execution Rule:'}
                </span>
                <span>{m.aiEraPromptRuleAr}</span>
              </div>

              {onAskAiCoachWithText && (
                <button
                  type="button"
                  onClick={() =>
                    askCoachAboutCreative(
                      isAr ? m.nameAr : m.nameEn,
                      `${isAr ? m.signatureDoctrineAr : m.signatureDoctrineEn}\n${
                        isAr ? m.transferableFormulaAr : m.transferableFormulaEn
                      }`
                    )
                  }
                  className="w-full py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                    color: 'var(--sc-accent)',
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isAr ? 'اكتب إعلاناً بأسلوب هذا الخبير' : 'Write Ad in This Master Style'}</span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
