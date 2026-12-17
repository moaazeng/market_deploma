import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  ChevronDown,
  Layers,
  ShieldCheck,
  BookOpen,
  Users,
  Trophy,
  Flame,
  Sparkles,
  ExternalLink,
  Target,
  Eye,
  DollarSign,
  FileText,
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
} from '../data/adsLegendaryData';

interface AdsLegendaryVaultViewProps {
  lang: Language;
}

export const AdsLegendaryVaultView: React.FC<AdsLegendaryVaultViewProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<string>('pipeline');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bookFilter, setBookFilter] = useState<'all' | 'advertising' | 'marketing' | 'sales' | 'visual-engagement'>('all');
  const [marketFilter, setMarketFilter] = useState<'all' | 'Egypt' | 'Gulf' | 'Both'>('all');
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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

  // Filtered collections
  const filteredStages = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return PIPELINE_12_STAGES;
    return PIPELINE_12_STAGES.filter(
      (s) =>
        s.nameAr.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.objectiveAr.toLowerCase().includes(q) ||
        s.objectiveEn.toLowerCase().includes(q) ||
        s.keyArtifact.toLowerCase().includes(q)
    );
  }, [searchQuery]);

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
      const matchesMarket = marketFilter === 'all' || bp.marketScope === marketFilter || bp.marketScope === 'Both';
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
      {/* Editorial Header Banner */}
      <div
        className="rounded-3xl border p-6 sm:p-8 space-y-4"
        style={{
          background: 'var(--sc-hero-bg)',
          borderColor: 'var(--sc-border)',
          boxShadow: 'var(--sc-card-shadow)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-white text-base shadow-xs"
              style={{ backgroundColor: 'var(--sc-accent)' }}
            >
              19
            </span>
            <div>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider" style={{ color: 'var(--sc-accent)' }}>
                <span>{isAr ? 'موسوعة الإعلانات والتسويق الأسطورية' : 'ADS LEGENDARY ENCYCLOPEDIA'}</span>
                <span>·</span>
                <span>{isAr ? 'منهج موثق بالأدلة' : 'EVIDENCE-LABELLED OS'}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight" style={{ color: 'var(--sc-ink)' }}>
                {isAr
                  ? 'أسطورة الإعلانات والتسويق: من الفكرة للكاش (Ads Legendary)'
                  : 'Ads Legendary: The Scroll-Stopping, Brain-Holding, Cash-Closing OS'}
              </h1>
            </div>
          </div>

          <div
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-bold"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-border)',
              color: 'var(--sc-ink)',
            }}
          >
            <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{isAr ? 'مستوحى من مستودعات moaazroushdy' : 'Grounded in moaazroushdy repos'}</span>
          </div>
        </div>

        <p className="text-xs sm:text-sm leading-relaxed max-w-4xl" style={{ color: 'var(--sc-ink-muted)' }}>
          {isAr
            ? 'نظام تشغيل الإعلانات الكامل: 12 مرحلة تصنيع، 8 بوابات جودة قبل الصرف، 40 كتاباً عالمياً ملخصة في «الزتونة»، 20 خبيراً عالمياً مع أفضل محاضراتهم، تشريح 10 إعلانات خالدة، وخزينة كاش مصر والخليج الميدانية.'
            : 'The 360° direct-response advertising OS: 12-stage production pipeline, 8/8 pre-spend QC gates, 40 classic books distilled to operational formulas, top 20 masters, 10 dissected legendary ads, and localized Egyptian/Gulf fast-cash playbooks.'}
        </p>

        {/* 6 Metric Indicators */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2 border-t" style={{ borderColor: 'var(--sc-border)' }}>
          {[
            { num: '12', en: 'Pipeline Stages', ar: 'مرحلة إنتاج' },
            { num: '8/8', en: 'QC Gates', ar: 'بوابات جودة' },
            { num: '40', en: 'Books Distilled', ar: 'كتاباً (الزتونة)' },
            { num: '20', en: 'Ad Masters', ar: 'خبيراً عالمياً' },
            { num: '10', en: 'Dissected Ads', ar: 'إعلانات خالدة' },
            { num: '6', en: 'Fast-Cash Blueprints', ar: 'نماذج كاش محلي' },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-2.5 rounded-xl border text-center space-y-0.5"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <div className="font-mono text-base font-black tabular-nums" style={{ color: 'var(--sc-accent)' }}>
                {stat.num}
              </div>
              <div className="text-[11px] font-bold" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr ? stat.ar : stat.en}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6 Structured Master Pillars Navigation Bar */}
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
              className="flex-1 min-w-[155px] px-3.5 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: active ? 'var(--sc-accent)' : 'transparent',
                color: active ? '#FFFFFF' : 'var(--sc-ink)',
              }}
            >
              <span className="font-mono opacity-80">{pillar.orderNum}.</span>
              <span>{isAr ? pillar.tabLabelAr : pillar.tabLabelEn}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-700'
                }`}
              >
                {pillar.itemCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Pillar Purpose Banner & Live Search Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--sc-accent)' }}>
            {isAr ? `الركن ${activePillar.orderNum} · ${activePillar.tabLabelAr}` : `Pillar ${activePillar.orderNum} · ${activePillar.tabLabelEn}`}
          </p>
          <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--sc-ink)' }}>
            {isAr ? activePillar.northStarAr : activePillar.northStarEn}
          </p>
        </div>

        <div className="relative w-full sm:w-72 shrink-0">
          <Search className="w-4 h-4 absolute start-3 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAr ? 'ابحث في محتويات هذا القسم...' : 'Search within this section...'}
            className="w-full ps-9 pe-3 py-2 text-xs font-bold rounded-xl border bg-white dark:bg-slate-900"
            style={{
              borderColor: 'var(--sc-border)',
              color: 'var(--sc-ink)',
            }}
          />
        </div>
      </div>

      {/* ==================================================================== */}
      {/* PILLAR 1: 12-STAGE PIPELINE                                         */}
      {/* ==================================================================== */}
      {activeTab === 'pipeline' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredStages.map((st) => (
              <div
                key={st.stage}
                className="rounded-2xl border p-5 space-y-3 transition-all"
                style={{
                  backgroundColor: 'var(--sc-surface)',
                  borderColor: 'var(--sc-border)',
                  boxShadow: '0 2px 8px -2px rgba(11,31,51,0.04)',
                }}
              >
                <div className="flex items-start justify-between gap-3 border-b pb-2.5" style={{ borderColor: 'var(--sc-border)' }}>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center font-mono font-black text-xs text-white shrink-0"
                      style={{ backgroundColor: 'var(--sc-accent)' }}
                    >
                      {st.stage}
                    </span>
                    <div>
                      <h3 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                        {isAr ? st.nameAr : st.nameEn}
                      </h3>
                      <p className="text-[11px] font-mono text-slate-500">
                        {st.primarySkills.join(' · ')} · {st.timeBox}
                      </p>
                    </div>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-accent-2)',
                    }}
                  >
                    {st.keyArtifact}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400">
                    {isAr ? 'الهدف الملموس:' : 'Objective:'}
                  </span>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                    {isAr ? st.objectiveAr : st.objectiveEn}
                  </p>
                </div>

                <div
                  className="rounded-xl p-3 space-y-1.5 border"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <span className="text-[10px] font-black uppercase tracking-wide block" style={{ color: 'var(--sc-accent)' }}>
                    {isAr ? 'شروط الخروج وتمرير البوابة (Exit Gate):' : 'Exit Gate Criteria:'}
                  </span>
                  <ul className="space-y-1 text-xs">
                    {(isAr ? st.exitGateCriteriaAr : st.exitGateCriteriaEn).map((crit, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span style={{ color: 'var(--sc-ink)' }}>{crit}</span>
                      </li>
                    ))}
                  </ul>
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
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* PILLAR 2: 8/8 PRE-SPEND QC GATES                                    */}
      {/* ==================================================================== */}
      {activeTab === 'qc-gates' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGates.map((gate) => (
              <div
                key={gate.gateNum}
                className="rounded-2xl border p-5 space-y-3"
                style={{
                  backgroundColor: 'var(--sc-surface)',
                  borderColor: 'var(--sc-border)',
                }}
              >
                <div className="flex items-start justify-between gap-3 border-b pb-2.5" style={{ borderColor: 'var(--sc-border)' }}>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center font-mono font-black text-xs text-white shrink-0"
                      style={{ backgroundColor: 'var(--sc-accent-2)' }}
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
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl border bg-emerald-50/70 border-emerald-200 text-emerald-950 space-y-1">
                    <span className="font-black text-[10px] block uppercase text-emerald-800">
                      {isAr ? 'شرط النجاح (PASS ✅):' : 'Pass Condition:'}
                    </span>
                    <p className="text-[11px] leading-snug">{isAr ? gate.passConditionAr : gate.passConditionEn}</p>
                  </div>

                  <div className="p-2.5 rounded-xl border bg-rose-50/70 border-rose-200 text-rose-950 space-y-1">
                    <span className="font-black text-[10px] block uppercase text-rose-800">
                      {isAr ? 'شرط الرسوب (FAIL ❌):' : 'Fail Condition:'}
                    </span>
                    <p className="text-[11px] leading-snug">{isAr ? gate.failConditionAr : gate.failConditionEn}</p>
                  </div>
                </div>

                <div
                  className="rounded-xl p-3 space-y-1 border"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <span className="text-[10px] font-black uppercase text-slate-500 block">
                    {isAr ? 'قائمة الفحص على الموبايل (Checklist):' : 'Phone Checklist:'}
                  </span>
                  <ul className="space-y-1 text-xs">
                    {(isAr ? gate.checklistItemsAr : gate.checklistItemsEn).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-slate-400 font-mono text-[10px]">•</span>
                        <span style={{ color: 'var(--sc-ink)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-2.5 rounded-xl border text-xs bg-amber-50/80 border-amber-200 text-amber-950">
                  <span className="font-black me-1">{isAr ? 'فخ شائع في مصر والخليج ⚠️:' : 'Local Pitfall:'}</span>
                  <span>{gate.egyptGulfPitfallAr}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* PILLAR 3: 40 BOOKS DISTILLED (فهرس الزتونة)                         */}
      {/* ==================================================================== */}
      {activeTab === 'distilled-books' && (
        <div className="space-y-5">
          {/* Sub-Category Filter Tabs */}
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
              { id: 'visual-engagement', en: '10 Visual & Engagement Books', ar: '10 كتب الإبهار البصري' },
            ].map((cat) => {
              const active = bookFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setBookFilter(cat.id as any)}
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
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--sc-border)' }}>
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
                          {isAr ? book.authorAr : book.authorEn} · <span className="font-mono tabular-nums">{book.year}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="px-2.5 py-1 rounded-lg text-[10px] font-bold border"
                        style={{
                          backgroundColor: 'var(--sc-surface-muted)',
                          borderColor: 'var(--sc-border)',
                          color: 'var(--sc-accent)',
                        }}
                      >
                        {isAr ? `يعالج: ${book.bottleneckFixedAr}` : `Fixes: ${book.bottleneckFixedEn}`}
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleExpand(book.id)}
                        className="p-1.5 rounded-lg border text-slate-500 hover:text-slate-900 cursor-pointer"
                        style={{ borderColor: 'var(--sc-border)' }}
                      >
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Core Essence ("الزتونة") */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider">
                      {isAr ? 'الزتونة وخلاصة الكتاب الأساسية:' : 'The Core Essence:'}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold leading-relaxed" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? book.essenceSummaryAr : book.essenceSummaryEn}
                    </p>
                  </div>

                  {/* Mathematical / Operational Formula */}
                  <div
                    className="p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                    }}
                  >
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono font-bold uppercase text-slate-400">
                        {isAr ? 'المعادلة التنفيذية:' : 'The Formula:'}
                      </span>
                      <p className="font-mono text-xs font-black" style={{ color: 'var(--sc-accent)' }}>
                        {isAr ? book.coreFormulaAr : book.coreFormulaEn}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(`formula-${book.id}`, isAr ? book.coreFormulaAr : book.coreFormulaEn)}
                      className="px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0 self-start sm:self-auto"
                      style={{
                        backgroundColor: 'var(--sc-surface)',
                        borderColor: 'var(--sc-border)',
                        color: 'var(--sc-ink)',
                      }}
                    >
                      {copiedKey === `formula-${book.id}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === `formula-${book.id}` ? (isAr ? 'نُسخ!' : 'Copied') : isAr ? 'نسخ المعادلة' : 'Copy'}</span>
                    </button>
                  </div>

                  {/* Expandable Actionable Rules and Example */}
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
                          <span className="text-[10px] font-black uppercase tracking-wide text-slate-500">
                            {isAr ? 'قواعد التطبيق العملي اليوم (في عصر الذكاء الاصطناعي):' : 'Actionable Rules in the AI Era:'}
                          </span>
                          <ul className="space-y-1 text-xs">
                            {(isAr ? book.actionableRulesAr : book.actionableRulesEn).map((rule, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-emerald-600 font-bold">✓</span>
                                <span style={{ color: 'var(--sc-ink-body)' }}>{rule}</span>
                              </li>
                            ))}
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
                          <span>{isAr ? book.practicalExampleAr : book.practicalExampleEn}</span>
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
      {/* PILLAR 4: TOP 20 MASTERS & VIDEOS                                   */}
      {/* ==================================================================== */}
      {activeTab === 'masters' && (
        <div className="space-y-4">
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
                <div className="flex items-start justify-between gap-2 border-b pb-2.5" style={{ borderColor: 'var(--sc-border)' }}>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-amber-700 block">
                      #{m.number} · {m.era}
                    </span>
                    <h3 className="text-sm sm:text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? m.nameAr : m.nameEn}
                    </h3>
                  </div>

                  <span
                    className="px-2 py-1 rounded-md text-[10px] font-mono font-bold border shrink-0"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-accent)',
                    }}
                  >
                    {m.bestVideosCount} {isAr ? 'محاضرات موثقة' : 'Videos'}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400">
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
                    {isAr ? 'المعادلة المستفادة والموثقة:' : 'Transferable Formula:'}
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
                    {isAr ? 'قاعدة الذكاء الاصطناعي 🤖:' : 'AI Prompt Rule:'}
                  </span>
                  <span>{m.aiEraPromptRuleAr}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* PILLAR 5: 10 DISSECTED LEGENDARY ADS                                */}
      {/* ==================================================================== */}
      {activeTab === 'dissected-ads' && (
        <div className="space-y-4">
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
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--sc-border)' }}>
                  <div>
                    <span className="text-xs font-mono font-bold text-amber-700 block">
                      #{ad.number} · {ad.brand} ({ad.year})
                    </span>
                    <h3 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? ad.campaignAr : ad.campaignEn}
                    </h3>
                  </div>

                  <span
                    className="px-3 py-1 rounded-xl text-xs font-mono font-bold border self-start sm:self-auto"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-accent)',
                    }}
                  >
                    {isAr ? ad.coreMechanismAr : ad.coreMechanismEn}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400">
                    {isAr ? 'المعادلة في سطر واحد:' : 'One-Line Formula:'}
                  </span>
                  <p className="text-xs sm:text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? ad.oneLineFormulaAr : ad.oneLineFormulaEn}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400">
                    {isAr ? 'تشريح الحملة بالتفصيل:' : 'Dissection Details:'}
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                    {isAr ? ad.dissectionAr : ad.dissectionEn}
                  </p>
                </div>

                {/* Reusable Prompt Skeleton with 1-Click Copy */}
                <div
                  className="rounded-xl border p-3.5 space-y-2"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-500">
                      {isAr ? 'هيكل البرومبت القابل لإعادة الاستخدام (Prompt Skeleton):' : 'Reusable AI Prompt Skeleton:'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(`prompt-${ad.id}`, ad.reusablePromptSkeleton)}
                      className="px-3 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer bg-white dark:bg-slate-900"
                      style={{ borderColor: 'var(--sc-border)', color: 'var(--sc-ink)' }}
                    >
                      {copiedKey === `prompt-${ad.id}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === `prompt-${ad.id}` ? (isAr ? 'تم النسخ!' : 'Copied!') : isAr ? 'نسخ البرومبت' : 'Copy Prompt'}</span>
                    </button>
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

                {/* Local Egyptian & Gulf Adaptation */}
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
        </div>
      )}

      {/* ==================================================================== */}
      {/* PILLAR 6: EGYPT & GULF FAST-CASH BLUEPRINTS                         */}
      {/* ==================================================================== */}
      {activeTab === 'fast-cash' && (
        <div className="space-y-5">
          {/* Market Filter */}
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
                  onClick={() => setMarketFilter(m.id as any)}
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
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--sc-border)' }}>
                  <div>
                    <span className="text-xs font-mono font-bold text-emerald-700 block">
                      {bp.marketScope === 'Egypt' ? '🇪🇬 مصر' : bp.marketScope === 'Gulf' ? '🇸🇦🇦🇪 الخليج' : '🇪🇬🇸🇦 مصر والخليج'}
                    </span>
                    <h3 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? bp.nicheAr : bp.nicheEn}
                    </h3>
                  </div>

                  <span
                    className="px-3 py-1 rounded-xl text-xs font-mono font-bold border self-start sm:self-auto"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-accent)',
                    }}
                  >
                    {bp.cashThresholdAr}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl border bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 space-y-1">
                    <span className="font-black text-[10px] uppercase text-slate-500 block">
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
                  <span className="text-[10px] font-black uppercase text-slate-400">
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

                {/* Colloquial Script with 1-Click Copy */}
                <div
                  className="rounded-xl border p-4 space-y-2"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-500">
                      {isAr ? 'السكريبت الكامل باللهجة الدارجة الجاهز للتسجيل:' : 'Colloquial Recording Script:'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(`script-${bp.id}`, bp.colloquialScriptAr)}
                      className="px-3 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer bg-white dark:bg-slate-900"
                      style={{ borderColor: 'var(--sc-border)', color: 'var(--sc-ink)' }}
                    >
                      {copiedKey === `script-${bp.id}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === `script-${bp.id}` ? (isAr ? 'تم النسخ!' : 'Copied!') : isAr ? 'نسخ السكريبت' : 'Copy Script'}</span>
                    </button>
                  </div>
                  <p
                    className="text-xs sm:text-sm p-3.5 rounded-lg border leading-relaxed bg-white dark:bg-slate-900 font-sans italic"
                    style={{
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink)',
                    }}
                  >
                    {bp.colloquialScriptAr}
                  </p>
                </div>

                <div className="p-3 rounded-xl border text-xs bg-emerald-50/70 border-emerald-200 text-emerald-950">
                  <span className="font-black me-1">{isAr ? 'سلاح نسف الاعتراض الأكبر 🛡️:' : 'Objection Buster:'}</span>
                  <span>{bp.objectionBusterAr}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
