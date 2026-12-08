import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../types';
import {
  HORMOZI_VIDEOS_VAULT,
  HormoziVideoSection,
  HormoziVideoSectionId,
  VERIFIED_LATEST_VIDEOS_CATALOG,
} from '../data/hormoziVideosData';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import { useMasteryContext } from '../context/MasteryContext';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ClipboardCopy,
  Film,
  Flame,
  Info,
  ListChecks,
  MessageSquareQuote,
  PlayCircle,
  RotateCcw,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';

interface HormoziVideosVaultViewProps {
  lang: Language;
}

const VIDEOS_CHECKLIST_STORAGE_KEY = 'sc_hormozi_videos_checks_v1';

interface SearchHit {
  sectionId: HormoziVideoSectionId;
  sectionLabel: string;
  itemType: string;
  title: string;
  snippet: string;
}

export const HormoziVideosVaultView: React.FC<HormoziVideosVaultViewProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const { awardPoints } = useMasteryContext();

  const [activeSectionId, setActiveSectionId] = useState<HormoziVideoSectionId>('latest-videos');
  const [searchQuery, setSearchQuery] = useState('');
  const [catalogExpanded, setCatalogExpanded] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(VIDEOS_CHECKLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const activeSection: HormoziVideoSection =
    HORMOZI_VIDEOS_VAULT.find((s) => s.id === activeSectionId) || HORMOZI_VIDEOS_VAULT[0];

  const totalChecklistCount = useMemo(
    () => HORMOZI_VIDEOS_VAULT.reduce((sum, s) => sum + s.checklist.length, 0),
    []
  );

  const totalCheckedCount = useMemo(
    () =>
      HORMOZI_VIDEOS_VAULT.reduce(
        (sum, s) => sum + s.checklist.filter((item) => Boolean(checkedMap[item.id])).length,
        0
      ),
    [checkedMap]
  );

  const activeCheckedCount = useMemo(
    () => activeSection.checklist.filter((item) => Boolean(checkedMap[item.id])).length,
    [activeSection, checkedMap]
  );

  const activeChecklistPct =
    activeSection.checklist.length > 0
      ? Math.round((activeCheckedCount / activeSection.checklist.length) * 100)
      : 0;

  const toggleChecklistItem = (section: HormoziVideoSection, itemId: string) => {
    const nextVal = !checkedMap[itemId];
    const nextMap = { ...checkedMap, [itemId]: nextVal };
    setCheckedMap(nextMap);
    try {
      localStorage.setItem(VIDEOS_CHECKLIST_STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // Ignore storage quota errors safely
    }

    const doneInSection = section.checklist.filter((c) => Boolean(nextMap[c.id])).length;
    if (nextVal && doneInSection === section.checklist.length) {
      awardPoints(
        15,
        `hv-checklist-${section.id}`,
        `Completed ${section.tabLabelEn} Checklist`,
        `إتمام قائمة تنفيذ ${section.tabLabelAr}`,
        false
      );
      setToastMsg(
        isAr
          ? `أحسنت! أتممت قائمة تنفيذ ${section.tabLabelAr} (+15 XP)`
          : `Completed ${section.tabLabelEn} Checklist (+15 XP)`
      );
    }
  };

  const resetActiveChecklist = () => {
    const nextMap = { ...checkedMap };
    activeSection.checklist.forEach((item) => {
      delete nextMap[item.id];
    });
    setCheckedMap(nextMap);
    try {
      localStorage.setItem(VIDEOS_CHECKLIST_STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // Ignore storage quota errors safely
    }
    setToastMsg(isAr ? 'تمت إعادة ضبط قائمة القسم الحالي' : 'Active section checklist reset');
  };

  const handleCopyScript = async (scriptId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(scriptId);
      setToastMsg(isAr ? 'تم نسخ السكربت للتطبيق الميداني الفوري' : 'Script copied to clipboard');
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === scriptId ? null : prev));
      }, 1800);
    } catch {
      setToastMsg(isAr ? 'انسخ النص يدوياً من البطاقة' : 'Please copy the script manually');
    }
  };

  const searchHits: SearchHit[] = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const hits: SearchHit[] = [];

    for (const vid of VERIFIED_LATEST_VIDEOS_CATALOG) {
      const hay = `${vid.titleEn} ${vid.titleAr} ${vid.coreTakeawayAr} ${vid.coreTakeawayEn} ${vid.durationOrFormat}`.toLowerCase();
      if (hay.includes(q)) {
        hits.push({
          sectionId: 'latest-videos',
          sectionLabel: isAr ? 'فهرس الفيديوهات الموثقة' : 'Verified Video Catalog',
          itemType: vid.durationOrFormat,
          title: isAr ? vid.titleAr : vid.titleEn,
          snippet: isAr ? vid.coreTakeawayAr : vid.coreTakeawayEn,
        });
      }
    }

    for (const sec of HORMOZI_VIDEOS_VAULT) {
      const sectionLabel = isAr ? sec.tabLabelAr : sec.tabLabelEn;

      for (const p of sec.pillars) {
        const hay = `${p.titleAr} ${p.titleEn} ${p.taglineAr} ${p.taglineEn} ${p.essenceAr} ${p.essenceEn} ${p.bulletsAr.join(' ')} ${p.bulletsEn.join(' ')}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            sectionId: sec.id,
            sectionLabel,
            itemType: isAr ? 'ركيزة' : 'Pillar',
            title: isAr ? p.titleAr : p.titleEn,
            snippet: isAr ? p.essenceAr : p.essenceEn,
          });
        }
      }

      for (const s of sec.stories) {
        const hay = `${s.titleAr} ${s.titleEn} ${s.storyAr} ${s.storyEn} ${s.takeawayAr} ${s.takeawayEn}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            sectionId: sec.id,
            sectionLabel,
            itemType: isAr ? 'قصة موثقة' : 'Case Story',
            title: isAr ? s.titleAr : s.titleEn,
            snippet: isAr ? s.takeawayAr : s.takeawayEn,
          });
        }
      }

      for (const sc of sec.scripts) {
        const hay = `${sc.contextAr} ${sc.contextEn} ${sc.scriptAr} ${sc.scriptEn}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            sectionId: sec.id,
            sectionLabel,
            itemType: isAr ? 'سكربت' : 'Script',
            title: isAr ? sc.contextAr : sc.contextEn,
            snippet: isAr ? sc.scriptAr : sc.scriptEn,
          });
        }
      }
    }

    return hits.slice(0, 8);
  }, [searchQuery, isAr]);

  return (
    <div className="space-y-7">
      {/* Transient Feedback Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl border shadow-lg text-xs font-extrabold flex items-center gap-2"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-accent)',
              color: 'var(--sc-ink)',
            }}
          >
            <Check className="w-4 h-4 shrink-0" style={{ color: 'var(--sc-accent)' }} />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vault Command Header */}
      <section
        className="rounded-3xl border p-6 sm:p-8 shadow-sm space-y-6"
        style={{
          backgroundColor: 'var(--sc-surface)',
          borderColor: 'var(--sc-border)',
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div
              className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider tabular-nums"
              style={{ color: 'var(--sc-accent)' }}
            >
              <PlayCircle className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'موسوعة فيديوهات أليكس هورموزي (2026–2027)' : 'ALEX HORMOZI VIDEO & SCALING VAULT'}</span>
              <span aria-hidden="true">·</span>
              <span>{isAr ? '4 محاور كبرى' : '4 PLAYBOOK PILLARS'}</span>
              <span aria-hidden="true">·</span>
              <span>{isAr ? '20 تمرين تخيل و6 مواقف معركة' : '20 MENTAL DRILLS & 6 BATTLE CASES'}</span>
              <span aria-hidden="true">·</span>
              <span>
                {isAr
                  ? `التنفيذ: ${totalCheckedCount}/${totalChecklistCount}`
                  : `EXECUTION: ${totalCheckedCount}/${totalChecklistCount}`}
              </span>
            </div>

            <h2
              className="text-2xl sm:text-3xl font-black tracking-tight leading-snug"
              style={{ color: 'var(--sc-ink)', textWrap: 'balance' as const }}
            >
              {isAr
                ? 'فيديوهات هورموزي وخطط البداية من الصفر والتوسعة ودليل الـ Rainmaker'
                : 'Hormozi Video Frameworks, Zero-to-One Startup Plans, Constraint Scaling & Rainmaker'}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
              {isAr
                ? 'خلاصة أحدث 15 فيديو موثقاً وتدريب مبيعات الـ $100M، مع مؤشر المركبات (Idiot Index) وخطط البداية من الصفر، وخطة فك الاختناق ودورة الـ 28 يوماً، وبروتوكول الـ Rainmaker بـ 3 أدوات، مدعومة بقصص الأرقام والسكربتات والتدبر القرآني.'
                : 'Complete operational synthesis across Hormozi’s 15 verified latest long-form videos, $100M Sales Team training, Idiot Index vehicle rankings, Zero-to-One launch blueprints, 4-step Bottleneck Scaling + 28-day billing math, and the ultra-lean Rainmaker Playbook.'}
            </p>
          </div>

          {/* Search Across Videos, Startup Plans, Scaling & Rainmaker */}
          <div className="w-full lg:w-80 shrink-0">
            <label htmlFor="hv-vault-search" className="sr-only">
              {isAr ? 'ابحث في موسوعة الفيديوهات وخطط التوسع' : 'Search across video vault and playbooks'}
            </label>
            <div
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--sc-ink-muted)' }} />
              <input
                id="hv-vault-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAr
                    ? 'ابحث (مثال: Idiot، 28، Barbell، Rainmaker، 60)...'
                    : 'Search (e.g. Idiot, 28-day, Barbell, Rainmaker, 60s)...'
                }
                className="w-full bg-transparent text-xs sm:text-sm focus:outline-none"
                style={{ color: 'var(--sc-ink)' }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isAr ? 'مسح البحث' : 'Clear search'}
                  className="p-1 rounded-lg hover:opacity-75 cursor-pointer"
                  style={{ color: 'var(--sc-ink-muted)' }}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Instant Cross-Vault Search Results Drawer */}
        {searchQuery.trim().length >= 2 && (
          <div
            className="rounded-2xl border p-4 space-y-3"
            style={{
              backgroundColor: 'var(--sc-surface-muted)',
              borderColor: 'var(--sc-border)',
            }}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
              <span style={{ color: 'var(--sc-ink)' }}>
                {isAr
                  ? `نتائج البحث الفوري في الفيديوهات والخطط (${searchHits.length})`
                  : `Cross-Vault Matches (${searchHits.length})`}
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold underline cursor-pointer"
                style={{ color: 'var(--sc-accent)' }}
              >
                {isAr ? 'إغلاق النتائج' : 'Close'}
              </button>
            </div>

            {searchHits.length === 0 ? (
              <p className="text-xs py-2" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr
                  ? 'لا توجد مطابقة مباشرة. جرّب كلمات مثل: Idiot، Barbell، Roadster، 28، Inversion، Rainmaker، Zapier.'
                  : 'No matches found. Try terms like: Idiot, Barbell, Roadster, 28, Inversion, Rainmaker, Zapier.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {searchHits.map((hit, idx) => (
                  <button
                    key={`${hit.sectionId}-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveSectionId(hit.sectionId);
                      setSearchQuery('');
                    }}
                    className="text-start p-3 rounded-xl border transition-colors cursor-pointer hover:opacity-95"
                    style={{
                      backgroundColor: 'var(--sc-surface)',
                      borderColor: 'var(--sc-border)',
                    }}
                  >
                    <div
                      className="text-[11px] font-bold uppercase tracking-wider mb-1 flex items-center justify-between gap-2"
                      style={{ color: 'var(--sc-accent)' }}
                    >
                      <span>{hit.sectionLabel} · {hit.itemType}</span>
                      <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${isAr ? 'rotate-180' : ''}`} />
                    </div>
                    <div className="text-xs font-extrabold mb-1" style={{ color: 'var(--sc-ink)' }}>
                      {hit.title}
                    </div>
                    <p className="text-[11px] line-clamp-2" style={{ color: 'var(--sc-ink-muted)' }}>
                      {hit.snippet}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4-Section Horizontal Editorial Stepper */}
        <div
          role="tablist"
          aria-label={isAr ? 'محاور فيديوهات وخطط هورموزي الأربعة' : 'Four Hormozi Video & Playbook Sections'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
        >
          {HORMOZI_VIDEOS_VAULT.map((sec) => {
            const isSelected = sec.id === activeSection.id;
            const doneCount = sec.checklist.filter((item) => Boolean(checkedMap[item.id])).length;
            const allDone = doneCount === sec.checklist.length && sec.checklist.length > 0;
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSectionId(sec.id)}
                className="min-h-[72px] p-3.5 rounded-2xl border text-start transition-all cursor-pointer flex flex-col justify-between gap-1.5"
                style={{
                  backgroundColor: isSelected ? 'var(--sc-accent)' : 'var(--sc-surface-muted)',
                  borderColor: isSelected ? 'var(--sc-accent)' : 'var(--sc-border)',
                  color: isSelected ? '#FFFFFF' : 'var(--sc-ink)',
                }}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className="text-[11px] font-mono font-extrabold tabular-nums"
                    style={{ opacity: isSelected ? 0.92 : 0.7 }}
                  >
                    {sec.orderNum} · {isAr ? 'محور' : 'PILLAR'}
                  </span>
                  <span
                    className="text-[11px] font-mono font-bold tabular-nums flex items-center gap-1"
                    style={{
                      color: isSelected
                        ? '#FFFFFF'
                        : allDone
                          ? '#059669'
                          : 'var(--sc-ink-muted)',
                    }}
                  >
                    {allDone && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                    {doneCount}/{sec.checklist.length}
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-black leading-tight line-clamp-2">
                  {isAr ? sec.tabLabelAr : sec.tabLabelEn}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Section Workspace */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          {/* 1. Section Thesis, North Star & Proof Metrics */}
          <section
            className="rounded-3xl border p-6 sm:p-8 shadow-sm space-y-6"
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-border)',
            }}
          >
            <div className="space-y-3">
              <div
                className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider tabular-nums"
                style={{ color: 'var(--sc-accent)' }}
              >
                <span>
                  {isAr ? `المحور رقم ${activeSection.orderNum}` : `SECTION ${activeSection.orderNum}`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{isAr ? activeSection.scopeLabelAr : activeSection.scopeLabelEn}</span>
              </div>

              <h3
                className="text-xl sm:text-2xl font-black tracking-tight leading-snug"
                style={{ color: 'var(--sc-ink)', textWrap: 'balance' as const }}
              >
                {isAr ? activeSection.titleAr : activeSection.titleEn}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                {isAr ? activeSection.subtitleAr : activeSection.subtitleEn}
              </p>
            </div>

            {/* Honest Scope Transparency Notice where applicable */}
            {(activeSection.transparencyNoteAr || activeSection.transparencyNoteEn) && (
              <div
                className="rounded-2xl border p-4 flex items-start gap-3 text-xs sm:text-sm leading-relaxed"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink-body)',
                }}
              >
                <Info className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--sc-accent)' }} />
                <span>
                  {isAr ? activeSection.transparencyNoteAr : activeSection.transparencyNoteEn}
                </span>
              </div>
            )}

            {/* North Star Callout */}
            <div
              className="rounded-2xl border p-4 sm:p-5 space-y-1.5"
              style={{
                backgroundColor: 'var(--sc-accent-soft)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <div
                className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: 'var(--sc-accent)' }}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'البوصلة الذهبية للمحور (North Star)' : 'Section North Star Rule'}</span>
              </div>
              <p className="text-sm leading-relaxed font-semibold" style={{ color: 'var(--sc-ink)' }}>
                {isAr ? activeSection.northStarAr : activeSection.northStarEn}
              </p>
            </div>

            {/* 4 Empirical Proof Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {activeSection.proofMetrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border p-4 space-y-1"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div
                    className="text-lg sm:text-xl font-black font-mono tabular-nums"
                    style={{ color: 'var(--sc-accent)' }}
                  >
                    {m.value}
                  </div>
                  <div className="text-xs font-semibold leading-snug" style={{ color: 'var(--sc-ink-body)' }}>
                    {isAr ? m.labelAr : m.labelEn}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Verified 15 Long-Form Videos Catalog (Displayed in Section 01) */}
          {activeSection.id === 'latest-videos' && (
            <section
              className="rounded-3xl border p-5 sm:p-6 shadow-xs space-y-4"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Film className="w-4 h-4 shrink-0" style={{ color: 'var(--sc-accent)' }} />
                  <h4 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr
                      ? 'فهرس أحدث 15 فيديو طويل موثق على قناة @AlexHormozi (حتى ديسمبر 2026)'
                      : 'Verified Latest 15 Long-Form Videos on @AlexHormozi (Through Dec 2026)'}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setCatalogExpanded((prev) => !prev)}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                    color: 'var(--sc-ink)',
                  }}
                >
                  <span>
                    {catalogExpanded
                      ? isAr
                        ? 'طي الفهرس'
                        : 'Collapse Index'
                      : isAr
                        ? 'عرض الفهرس (15)'
                        : 'Expand Index (15)'}
                  </span>
                  {catalogExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {catalogExpanded && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {VERIFIED_LATEST_VIDEOS_CATALOG.map((vid) => (
                    <article
                      key={vid.id}
                      className="rounded-2xl border p-4 space-y-2"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                      }}
                    >
                      <div
                        className="flex items-center justify-between gap-2 text-[11px] font-mono font-bold tabular-nums"
                        style={{ color: 'var(--sc-accent)' }}
                      >
                        <span>#{vid.orderNum}</span>
                        <span>{vid.durationOrFormat}</span>
                      </div>
                      <h5 className="text-xs sm:text-sm font-black leading-snug" style={{ color: 'var(--sc-ink)' }}>
                        {isAr ? vid.titleAr : vid.titleEn}
                      </h5>
                      {isAr && (
                        <div className="text-[11px] font-mono opacity-75 leading-snug" style={{ color: 'var(--sc-ink-muted)' }}>
                          {vid.titleEn}
                        </div>
                      )}
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                        {isAr ? vid.coreTakeawayAr : vid.coreTakeawayEn}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* 2. Structured Essence Pillars */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 shrink-0" style={{ color: 'var(--sc-accent)' }} />
                <h4 className="text-lg sm:text-xl font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr
                    ? `الزتونة التطبيقية (${activeSection.pillars.length} أطر عملية)`
                    : `Operational Essence (${activeSection.pillars.length} Core Playbooks)`}
                </h4>
              </div>
              <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr ? 'مادة تطبيقية مركزة للعمل الميداني' : 'Deep Practitioner Breakdown'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeSection.pillars.map((pillar, idx) => {
                const isOddFullSpan =
                  activeSection.pillars.length % 2 === 1 && idx === activeSection.pillars.length - 1;
                return (
                  <article
                    key={pillar.id}
                    className={`rounded-2xl border p-5 sm:p-6 shadow-xs space-y-3.5 flex flex-col justify-between ${
                      isOddFullSpan ? 'md:col-span-2' : ''
                    }`}
                    style={{
                      backgroundColor: 'var(--sc-surface)',
                      borderColor: 'var(--sc-border)',
                    }}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className="text-xs font-mono font-black px-2.5 py-1 rounded-lg tabular-nums shrink-0"
                          style={{
                            backgroundColor: 'var(--sc-accent-soft)',
                            color: 'var(--sc-accent)',
                          }}
                        >
                          {pillar.numberLabel}
                        </span>
                        <span
                          className="text-[11px] font-bold text-end leading-snug"
                          style={{ color: 'var(--sc-ink-muted)' }}
                        >
                          {isAr ? pillar.taglineAr : pillar.taglineEn}
                        </span>
                      </div>

                      <h5
                        className="text-base sm:text-lg font-black leading-snug"
                        style={{ color: 'var(--sc-ink)' }}
                      >
                        {isAr ? pillar.titleAr : pillar.titleEn}
                      </h5>

                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--sc-ink-body)' }}
                      >
                        {isAr ? pillar.essenceAr : pillar.essenceEn}
                      </p>
                    </div>

                    <ul
                      className="space-y-2 pt-3 border-t text-xs sm:text-sm leading-relaxed"
                      style={{ borderColor: 'var(--sc-border)', color: 'var(--sc-ink)' }}
                    >
                      {(isAr ? pillar.bulletsAr : pillar.bulletsEn).map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: 'var(--sc-accent)' }}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 3. Verified Stories & Empirical Proof */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 shrink-0" style={{ color: 'var(--sc-accent)' }} />
                <h4 className="text-lg sm:text-xl font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr
                    ? 'حالات واقعية وأرقام موثقة من الفيديوهات والتطبيقات'
                    : 'Verified Case Studies & Field Economics'}
                </h4>
              </div>
              <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr ? `${activeSection.stories.length} قصص موثقة` : `${activeSection.stories.length} Case Studies`}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {activeSection.stories.map((story) => (
                <article
                  key={story.id}
                  className="rounded-2xl border p-5 shadow-xs flex flex-col justify-between gap-4"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div className="space-y-2.5">
                    <div
                      className="text-[11px] font-mono font-extrabold tabular-nums"
                      style={{ color: 'var(--sc-accent)' }}
                    >
                      {isAr ? story.metricAr : story.metricEn}
                    </div>
                    <h5 className="text-base font-black leading-snug" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? story.titleAr : story.titleEn}
                    </h5>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                      {isAr ? story.storyAr : story.storyEn}
                    </p>
                  </div>

                  <div
                    className="pt-3 border-t text-xs font-bold leading-relaxed"
                    style={{ borderColor: 'var(--sc-border)', color: 'var(--sc-ink)' }}
                  >
                    <span className="font-black" style={{ color: 'var(--sc-accent)' }}>
                      {isAr ? 'الخلاصة العملية: ' : 'Key Takeaway: '}
                    </span>
                    {isAr ? story.takeawayAr : story.takeawayEn}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 4. Applied Work Zone: Persistent Field Checklist + Copy-Ready Scripts */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Persistent Checklist (5 cols) */}
            <div
              className="lg:col-span-5 rounded-3xl border p-5 sm:p-6 shadow-xs space-y-4 flex flex-col justify-between"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ListChecks className="w-4 h-4 shrink-0" style={{ color: 'var(--sc-accent)' }} />
                    <h4 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? 'قائمة التنفيذ الميدانية' : 'Field Execution Checklist'}
                    </h4>
                  </div>
                  <span
                    className="text-xs font-mono font-black tabular-nums"
                    style={{ color: 'var(--sc-accent)' }}
                  >
                    {activeCheckedCount}/{activeSection.checklist.length} ({activeChecklistPct}%)
                  </span>
                </div>

                {/* Progress Bar */}
                <div
                  className="h-2 rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--sc-surface-muted)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${activeChecklistPct}%`,
                      backgroundColor: activeChecklistPct === 100 ? '#10B981' : 'var(--sc-accent)',
                    }}
                  />
                </div>

                <div className="space-y-2 pt-1">
                  {activeSection.checklist.map((item) => {
                    const checked = Boolean(checkedMap[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleChecklistItem(activeSection, item.id)}
                        className="w-full text-start p-3 rounded-xl border transition-colors cursor-pointer flex items-start gap-2.5"
                        style={{
                          backgroundColor: checked ? 'var(--sc-accent-soft)' : 'var(--sc-surface-muted)',
                          borderColor: checked ? 'var(--sc-accent)' : 'var(--sc-border)',
                        }}
                      >
                        {checked ? (
                          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" />
                        ) : (
                          <Circle
                            className="w-4 h-4 mt-0.5 shrink-0"
                            style={{ color: 'var(--sc-ink-muted)' }}
                          />
                        )}
                        <span
                          className={`text-xs sm:text-sm leading-relaxed ${
                            checked ? 'line-through opacity-75 font-semibold' : 'font-medium'
                          }`}
                          style={{ color: 'var(--sc-ink)' }}
                        >
                          {isAr ? item.stepAr : item.stepEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeCheckedCount > 0 && (
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={resetActiveChecklist}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 hover:opacity-80"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink-muted)',
                    }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إعادة ضبط القائمة' : 'Reset Checklist'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Word-for-Word Scripts (7 cols) */}
            <div
              className="lg:col-span-7 rounded-3xl border p-5 sm:p-6 shadow-xs space-y-4"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquareQuote className="w-4 h-4 shrink-0" style={{ color: 'var(--sc-accent)' }} />
                  <h4 className="text-base sm:text-lg font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'سكربتات جاهزة للتطبيق المباشر' : 'Copy-Ready Field Scripts'}
                  </h4>
                </div>
                <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                  {isAr ? `${activeSection.scripts.length} نصوص عملية` : `${activeSection.scripts.length} Scripts`}
                </span>
              </div>

              <div className="space-y-4">
                {activeSection.scripts.map((sc) => {
                  const scriptText = isAr ? sc.scriptAr : sc.scriptEn;
                  const isCopied = copiedId === sc.id;
                  return (
                    <div
                      key={sc.id}
                      className="rounded-2xl border p-4 sm:p-5 space-y-3"
                      style={{
                        backgroundColor: 'var(--sc-surface-muted)',
                        borderColor: 'var(--sc-border)',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h5 className="text-xs sm:text-sm font-black" style={{ color: 'var(--sc-accent)' }}>
                          {isAr ? sc.contextAr : sc.contextEn}
                        </h5>

                        <button
                          type="button"
                          onClick={() => handleCopyScript(sc.id, scriptText)}
                          className="min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                          style={{
                            backgroundColor: isCopied ? '#10B981' : 'var(--sc-cta-bg)',
                            color: isCopied ? '#FFFFFF' : 'var(--sc-cta-ink)',
                          }}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>{isAr ? 'تم النسخ' : 'Copied'}</span>
                            </>
                          ) : (
                            <>
                              <ClipboardCopy className="w-3.5 h-3.5" />
                              <span>{isAr ? 'نسخ السكربت' : 'Copy Script'}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p
                        className="text-xs sm:text-sm leading-relaxed whitespace-pre-line font-medium"
                        style={{ color: 'var(--sc-ink)' }}
                      >
                        {scriptText}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 5. Per-Section 5 Mental Rehearsal Drills + 4-Part Quranic & Sahaba Anchor */}
          <LessonMentalDrillStudio unitKey={activeSection.unitKey} lang={lang} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
