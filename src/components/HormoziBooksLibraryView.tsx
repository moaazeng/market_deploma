import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../types';
import { HORMOZI_BOOKS_LIBRARY, HormoziBookId, HormoziBookSection } from '../data/hormoziBooksData';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import { useMasteryContext } from '../context/MasteryContext';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  ClipboardCopy,
  Flame,
  ListChecks,
  MessageSquareQuote,
  RotateCcw,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';

interface HormoziBooksLibraryViewProps {
  lang: Language;
}

const BOOKS_CHECKLIST_STORAGE_KEY = 'sc_hormozi_books_checks_v1';

interface SearchHit {
  bookId: HormoziBookId;
  bookLabel: string;
  sectionType: 'pillar' | 'story' | 'script' | 'checklist';
  title: string;
  snippet: string;
}

export const HormoziBooksLibraryView: React.FC<HormoziBooksLibraryViewProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const { awardPoints } = useMasteryContext();

  const [activeBookId, setActiveBookId] = useState<HormoziBookId>('offers');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(BOOKS_CHECKLIST_STORAGE_KEY);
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

  const activeBook: HormoziBookSection =
    HORMOZI_BOOKS_LIBRARY.find((b) => b.id === activeBookId) || HORMOZI_BOOKS_LIBRARY[0];

  const totalChecklistCount = useMemo(
    () => HORMOZI_BOOKS_LIBRARY.reduce((sum, b) => sum + b.checklist.length, 0),
    []
  );

  const totalCheckedCount = useMemo(
    () =>
      HORMOZI_BOOKS_LIBRARY.reduce(
        (sum, b) => sum + b.checklist.filter((item) => Boolean(checkedMap[item.id])).length,
        0
      ),
    [checkedMap]
  );

  const activeBookCheckedCount = useMemo(
    () => activeBook.checklist.filter((item) => Boolean(checkedMap[item.id])).length,
    [activeBook, checkedMap]
  );

  const toggleChecklistItem = (book: HormoziBookSection, itemId: string) => {
    const nextVal = !checkedMap[itemId];
    const nextMap = { ...checkedMap, [itemId]: nextVal };
    setCheckedMap(nextMap);
    try {
      localStorage.setItem(BOOKS_CHECKLIST_STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // Ignore storage quota errors safely
    }

    const doneInBook = book.checklist.filter((c) => Boolean(nextMap[c.id])).length;
    if (nextVal && doneInBook === book.checklist.length) {
      awardPoints(
        15,
        `hb-checklist-${book.id}`,
        `Completed ${book.tabLabelEn} Field Checklist`,
        `إتمام قائمة تنفيذ ${book.tabLabelAr}`,
        false
      );
      setToastMsg(
        isAr
          ? `أحسنت! أتممت قائمة تنفيذ ${book.tabLabelAr} (+15 XP)`
          : `Completed ${book.tabLabelEn} Checklist (+15 XP)`
      );
    }
  };

  const resetActiveBookChecklist = () => {
    const nextMap = { ...checkedMap };
    activeBook.checklist.forEach((item) => {
      delete nextMap[item.id];
    });
    setCheckedMap(nextMap);
    try {
      localStorage.setItem(BOOKS_CHECKLIST_STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // Ignore storage quota errors safely
    }
    setToastMsg(isAr ? 'تمت إعادة ضبط قائمة الكتاب الحالي' : 'Active book checklist reset');
  };

  const handleCopyScript = async (scriptId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(scriptId);
      setToastMsg(isAr ? 'تم نسخ السكربت بنجاح للتطبيق الفوري' : 'Script copied to clipboard');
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

    for (const book of HORMOZI_BOOKS_LIBRARY) {
      const bookLabel = isAr ? book.tabLabelAr : book.tabLabelEn;

      for (const p of book.pillars) {
        const hay = `${p.titleAr} ${p.titleEn} ${p.taglineAr} ${p.taglineEn} ${p.essenceAr} ${p.essenceEn} ${p.bulletsAr.join(' ')} ${p.bulletsEn.join(' ')}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            bookId: book.id,
            bookLabel,
            sectionType: 'pillar',
            title: isAr ? p.titleAr : p.titleEn,
            snippet: isAr ? p.essenceAr : p.essenceEn,
          });
        }
      }

      for (const s of book.stories) {
        const hay = `${s.titleAr} ${s.titleEn} ${s.storyAr} ${s.storyEn} ${s.takeawayAr} ${s.takeawayEn}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            bookId: book.id,
            bookLabel,
            sectionType: 'story',
            title: isAr ? s.titleAr : s.titleEn,
            snippet: isAr ? s.takeawayAr : s.takeawayEn,
          });
        }
      }

      for (const sc of book.scripts) {
        const hay = `${sc.contextAr} ${sc.contextEn} ${sc.scriptAr} ${sc.scriptEn}`.toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            bookId: book.id,
            bookLabel,
            sectionType: 'script',
            title: isAr ? sc.contextAr : sc.contextEn,
            snippet: isAr ? sc.scriptAr : sc.scriptEn,
          });
        }
      }
    }

    return hits.slice(0, 8);
  }, [searchQuery, isAr]);

  const activeBookChecklistPct =
    activeBook.checklist.length > 0
      ? Math.round((activeBookCheckedCount / activeBook.checklist.length) * 100)
      : 0;

  return (
    <div className="space-y-7">
      {/* Subtle Non-Intrusive Toast Feedback */}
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

      {/* Editorial Command Header (Zero Static Pills, Clean Unboxed Metadata) */}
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
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'مكتبة أليكس هورموزي الكاملة' : 'ALEX HORMOZI CANONICAL LIBRARY'}</span>
              <span aria-hidden="true">·</span>
              <span>{isAr ? '6 كتب وأدلة شاملة' : '6 VOLUMES'}</span>
              <span aria-hidden="true">·</span>
              <span>{isAr ? '30 تدريباً ذهنياً و6 مواقف معركة' : '30 MENTAL DRILLS & 6 BATTLE CASES'}</span>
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
                ? 'موسوعة كتب أليكس هورموزي — الزتونة التطبيقية والقصص والسكربتات'
                : 'Complete Alex Hormozi Library — Operational Essence, Stories, Checklists & Scripts'}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
              {isAr
                ? 'ملخص تنفيذي مستفيض لكتب هورموزي الستة من $100M Offers حتى الـ 12 دليلاً وخارطة Stages 0–9، مصاغ بعقلية عملية مع القصص الموثقة، وقوائم التنفيذ التفاعلية، والسكربتات الجاهزة، وتمارين التخيل والتدبر القرآني تحت كل كتاب.'
                : 'Deep practitioner breakdown across all six Hormozi works—from $100M Offers to the 12 Playbooks and Scaling Stages 0–9—complete with verified case stories, persistent execution checklists, copy-ready scripts, and 5 mental drills + Quranic reflection per book.'}
            </p>
          </div>

          {/* Search Across All 6 Books */}
          <div className="w-full lg:w-80 shrink-0">
            <label htmlFor="hb-library-search" className="sr-only">
              {isAr ? 'ابحث في كتب هورموزي الستة' : 'Search across all 6 Hormozi books'}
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
                id="hb-library-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAr
                    ? 'ابحث عن مفهوم، قصة، أو مصطلح (مثال: Churn، Gasp، Vista)...'
                    : 'Search concept, story, or term (e.g. Gasp, Vista, Churn)...'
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

        {/* Instant Cross-Book Search Results Drawer */}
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
                  ? `نتائج البحث الفوري في الكتب الستة (${searchHits.length})`
                  : `Cross-Library Matches (${searchHits.length})`}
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
                  ? 'لا توجد مطابقة مباشرة لهذا البحث. جرّب كلمات مثل: Value Equation، Core Four، Gasp، Vista، Pie، Activation، 72.'
                  : 'No matches found. Try terms like: Value Equation, Core Four, Gasp, Vista, Pie, Activation, 72.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {searchHits.map((hit, idx) => (
                  <button
                    key={`${hit.bookId}-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveBookId(hit.bookId);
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
                      <span>{hit.bookLabel} · {hit.sectionType}</span>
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

        {/* 6-Book Horizontal Editorial Stepper */}
        <div
          role="tablist"
          aria-label={isAr ? 'كتب أليكس هورموزي الستة' : 'Six Alex Hormozi Books'}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
        >
          {HORMOZI_BOOKS_LIBRARY.map((book) => {
            const isSelected = book.id === activeBook.id;
            const doneCount = book.checklist.filter((item) => Boolean(checkedMap[item.id])).length;
            const allDone = doneCount === book.checklist.length && book.checklist.length > 0;
            return (
              <button
                key={book.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveBookId(book.id)}
                className="min-h-[68px] p-3 rounded-2xl border text-start transition-all cursor-pointer flex flex-col justify-between gap-1.5"
                style={{
                  backgroundColor: isSelected ? 'var(--sc-accent)' : 'var(--sc-surface-muted)',
                  borderColor: isSelected ? 'var(--sc-accent)' : 'var(--sc-border)',
                  color: isSelected ? '#FFFFFF' : 'var(--sc-ink)',
                }}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className="text-[11px] font-mono font-extrabold tabular-nums"
                    style={{ opacity: isSelected ? 0.9 : 0.7 }}
                  >
                    {book.orderNum} · {book.yearLabel.split(' · ')[0]}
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
                    {doneCount}/{book.checklist.length}
                  </span>
                </div>
                <span className="text-xs sm:text-[13px] font-black leading-tight line-clamp-2">
                  {isAr ? book.tabLabelAr : book.tabLabelEn}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Book Deep Reading Workspace */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeBook.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          {/* 1. Book Thesis & 4-Metric Proof Strip */}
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
                  {isAr ? `الكتاب رقم ${activeBook.orderNum}` : `VOLUME ${activeBook.orderNum}`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeBook.yearLabel}</span>
              </div>

              <h3
                className="text-xl sm:text-2xl font-black tracking-tight leading-snug"
                style={{ color: 'var(--sc-ink)', textWrap: 'balance' as const }}
              >
                {isAr ? activeBook.titleAr : activeBook.titleEn}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                {isAr ? activeBook.subtitleAr : activeBook.subtitleEn}
              </p>
            </div>

            {/* North Star Callout (Clean Surface Highlight, Zero Border-Left Accent Slop) */}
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
                <span>{isAr ? 'بوصلة الكتاب الذهبية (North Star)' : 'Book North Star Law'}</span>
              </div>
              <p className="text-sm leading-relaxed font-semibold" style={{ color: 'var(--sc-ink)' }}>
                {isAr ? activeBook.northStarAr : activeBook.northStarEn}
              </p>
            </div>

            {/* 4 Empirical Proof Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {activeBook.proofMetrics.map((m, idx) => (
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

          {/* 2. Structured Essence Pillars ("الزتونة" التنفيذية المستفيضة) */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 shrink-0" style={{ color: 'var(--sc-accent)' }} />
                <h4 className="text-lg sm:text-xl font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr
                    ? `الزتونة التطبيقية (${activeBook.pillars.length} ركائز أساسية)`
                    : `Operational Essence (${activeBook.pillars.length} Core Pillars)`}
                </h4>
              </div>
              <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr ? 'اقرأ بتركيز وطبق في شغلك فوراً' : 'Deep Practitioner Breakdown'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeBook.pillars.map((pillar, idx) => {
                const isOddFullSpan =
                  activeBook.pillars.length % 2 === 1 && idx === activeBook.pillars.length - 1;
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

          {/* 3. Authentic Stories & Empirical Proof */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 shrink-0" style={{ color: 'var(--sc-accent)' }} />
                <h4 className="text-lg sm:text-xl font-black" style={{ color: 'var(--sc-ink)' }}>
                  {isAr
                    ? 'قصص حقيقية وأرقام موثقة من الكتاب'
                    : 'Verified Stories & Real-World Economics'}
                </h4>
              </div>
              <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr ? `${activeBook.stories.length} قصص عملية` : `${activeBook.stories.length} Case Stories`}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {activeBook.stories.map((story) => (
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
                      {isAr ? 'الدرس العملي: ' : 'Key Takeaway: '}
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
                    {activeBookCheckedCount}/{activeBook.checklist.length} ({activeBookChecklistPct}%)
                  </span>
                </div>

                {/* Clean Thin Progress Bar */}
                <div
                  className="h-2 rounded-full overflow-hidden"
                  style={{ backgroundColor: 'var(--sc-surface-muted)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${activeBookChecklistPct}%`,
                      backgroundColor: activeBookChecklistPct === 100 ? '#10B981' : 'var(--sc-accent)',
                    }}
                  />
                </div>

                <div className="space-y-2 pt-1">
                  {activeBook.checklist.map((item) => {
                    const checked = Boolean(checkedMap[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleChecklistItem(activeBook, item.id)}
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

              {activeBookCheckedCount > 0 && (
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={resetActiveBookChecklist}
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

            {/* Word-for-Word Field Scripts (7 cols) */}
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
                  {isAr ? `${activeBook.scripts.length} نصوص عملية` : `${activeBook.scripts.length} Scripts`}
                </span>
              </div>

              <div className="space-y-4">
                {activeBook.scripts.map((sc) => {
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

          {/* 5. Per-Book 5 Mental Rehearsal Drills + 4-Part Quranic & Sahaba Anchor */}
          <LessonMentalDrillStudio unitKey={activeBook.unitKey} lang={lang} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
