import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { fullTranscriptChapters, transcriptMetadata } from '../data/fullTranscriptData';
import { londonKeynoteStudyGuideData } from '../data/londonKeynoteStudyGuideData';
import { TiltGlassCard, WordReveal, AnimatedCounter, StaggerItem } from './MotionPrimitives';
import { LessonMentalDrillStudio } from './LessonMentalDrillStudio';
import {
  FileText,
  Search,
  Copy,
  Check,
  Bookmark,
  BookOpen,
  Clock,
  ChevronRight,
  ChevronLeft,
  Layers,
  X,
  Sparkles,
  Lightbulb,
  Target,
  CheckCircle2,
  XCircle,
  Compass,
  GraduationCap
} from 'lucide-react';

interface TranscriptVaultProps {
  lang: Language;
}

export const TranscriptVault: React.FC<TranscriptVaultProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  // Default to the interactive Educational Study Guide as requested
  const [studyMode, setStudyMode] = useState<'guided' | 'verbatim'>('guided');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChapterId, setActiveChapterId] = useState<string>(
    londonKeynoteStudyGuideData[0].chapterId
  );
  const [verbatimViewMode, setVerbatimViewMode] = useState<'chapter' | 'all'>('chapter');
  const [copiedTimestamp, setCopiedTimestamp] = useState<string | null>(null);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  // Persistent chapter completion state
  const [masteredChapters, setMasteredChapters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sovereign_closer_keynote_chapters_done');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persistent bookmarks for verbatim lines
  const [bookmarkedTimestamps, setBookmarkedTimestamps] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('sovereign_closer_transcript_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Mini-quiz selection state per chapter
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Filtered guides for Educational Study Guide mode
  const filteredGuides = useMemo(() => {
    if (!normalizedQuery) return londonKeynoteStudyGuideData;
    return londonKeynoteStudyGuideData.filter((g) => {
      const haystack = [
        g.title,
        g.titleAr,
        g.simpleSummary,
        g.simpleSummaryAr,
        g.storyAnalogyTitle,
        g.storyAnalogyTitleAr,
        g.storyAnalogyBody,
        g.storyAnalogyBodyAr,
        g.amateurMistake,
        g.amateurMistakeAr,
        g.sovereignFix,
        g.sovereignFixAr,
        ...g.coreLessons.flatMap((c) => [
          c.title,
          c.titleAr,
          c.explanation,
          c.explanationAr,
          c.practicalExample,
          c.practicalExampleAr
        ])
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const activeGuide = useMemo(() => {
    return (
      filteredGuides.find((g) => g.chapterId === activeChapterId) ||
      filteredGuides[0] ||
      londonKeynoteStudyGuideData[0]
    );
  }, [filteredGuides, activeChapterId]);

  const activeChapterIndex = useMemo(
    () => londonKeynoteStudyGuideData.findIndex((g) => g.chapterId === activeGuide.chapterId),
    [activeGuide]
  );

  // Filtered verbatim chapters for Raw Verbatim mode
  const filteredVerbatimChapters = useMemo(() => {
    const base =
      verbatimViewMode === 'all' || normalizedQuery.length > 0 || showBookmarksOnly
        ? fullTranscriptChapters
        : fullTranscriptChapters.filter((ch) => ch.id === activeChapterId);

    return base
      .map((ch) => {
        const lines = ch.lines.filter((line) => {
          const matchesQuery =
            normalizedQuery.length === 0 ||
            line.text.toLowerCase().includes(normalizedQuery) ||
            line.timestamp.includes(normalizedQuery);
          const matchesBookmark =
            !showBookmarksOnly || bookmarkedTimestamps.includes(`${ch.id}-${line.timestamp}`);
          return matchesQuery && matchesBookmark;
        });
        return { ...ch, lines };
      })
      .filter((ch) => ch.lines.length > 0 || (normalizedQuery.length === 0 && !showBookmarksOnly));
  }, [
    activeChapterId,
    verbatimViewMode,
    normalizedQuery,
    showBookmarksOnly,
    bookmarkedTimestamps
  ]);

  const totalVerbatimMatches = useMemo(
    () => filteredVerbatimChapters.reduce((sum, ch) => sum + ch.lines.length, 0),
    [filteredVerbatimChapters]
  );

  const toggleMasteredChapter = (chapterId: string) => {
    const next = masteredChapters.includes(chapterId)
      ? masteredChapters.filter((id) => id !== chapterId)
      : [...masteredChapters, chapterId];
    setMasteredChapters(next);
    try {
      localStorage.setItem('sovereign_closer_keynote_chapters_done', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const markChapterMasteredIfNotAlready = (chapterId: string) => {
    if (!masteredChapters.includes(chapterId)) {
      const next = [...masteredChapters, chapterId];
      setMasteredChapters(next);
      try {
        localStorage.setItem('sovereign_closer_keynote_chapters_done', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
    }
  };

  const toggleBookmark = (key: string) => {
    const next = bookmarkedTimestamps.includes(key)
      ? bookmarkedTimestamps.filter((item) => item !== key)
      : [...bookmarkedTimestamps, key];
    setBookmarkedTimestamps(next);
    try {
      localStorage.setItem('sovereign_closer_transcript_bookmarks', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleCopyLine = (ts: string, text: string) => {
    const snippet = `[${ts}] ${text}`;
    navigator.clipboard?.writeText(snippet).catch(() => {});
    setCopiedTimestamp(ts);
    setTimeout(() => setCopiedTimestamp(null), 1800);
  };

  const highlightText = (text: string) => {
    if (!normalizedQuery) return text;
    const escaped = normalizedQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, idx) =>
      part.toLowerCase() === normalizedQuery ? (
        <mark key={idx} className="bg-amber-200 text-slate-900 px-0.5 rounded font-semibold">
          {part}
        </mark>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  const handleSelectQuizOption = (chapterId: string, optionIdx: number, correctIndex: number) => {
    setQuizAnswers((prev) => ({ ...prev, [chapterId]: optionIdx }));
    if (optionIdx === correctIndex) {
      markChapterMasteredIfNotAlready(chapterId);
    }
  };

  const masteryPercentage = Math.round(
    (masteredChapters.length / londonKeynoteStudyGuideData.length) * 100
  );

  return (
    <div className="space-y-6">
      {/* Bright Uplifting Study Header */}
      <TiltGlassCard
        maxTilt={1.5}
        glowColor="rgba(14, 165, 233, 0.14)"
        className="bg-gradient-to-br from-white/95 via-sky-50/90 to-amber-50/80 border border-sky-200/80 rounded-2xl p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-semibold text-blue-700 uppercase tracking-wider">
              <GraduationCap className="w-4 h-4 text-blue-600" />
              <span>
                {isAr
                  ? 'أكاديمية شرح محاضرة لندن الكاملة · تعلم ذكي ومبسّط بنسبة 100%'
                  : 'LONDON KEYNOTE MASTERCLASS · INTERACTIVE EDUCATIONAL STUDY GUIDE'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              <WordReveal text={isAr ? transcriptMetadata.speakerAr : transcriptMetadata.speaker} />
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 max-w-3xl leading-relaxed">
              {isAr
                ? 'بفضل الله، بدل ما تقرأ نص تفريغ جاف، هنا بنشرح لك كل فكرة وقصة وتشبيه وقاعدة نفسية جوه الـ 11 فصلاً بأسلوب تعليمي ممتع وواضح وسهل الحفظ، مع احتفاظك بالوصول الكامل للنص الحرفي (1,314 مقطع) في أي لحظة.'
                : 'Instead of reading raw unedited speech captions, every story, psychology law, objection loop, and closing metaphor across all 11 chapters is taught clearly and memorably—while keeping 100% verbatim lines one click away.'}
            </p>
          </div>

          <div className="flex items-center gap-5 bg-white/95 border border-slate-200 rounded-xl px-5 py-3.5 shrink-0 shadow-xs">
            <div>
              <span className="block text-[11px] font-mono text-slate-500 uppercase">
                {isAr ? 'المدة' : 'Runtime'}
              </span>
              <span className="text-sm font-black text-blue-700 font-mono tabular-nums">
                {transcriptMetadata.durationLabel}
              </span>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <span className="block text-[11px] font-mono text-slate-500 uppercase">
                {isAr ? 'الفصول المتقنة' : 'Mastered'}
              </span>
              <span className="text-sm font-black text-emerald-700 font-mono tabular-nums">
                <AnimatedCounter value={masteredChapters.length} /> / {londonKeynoteStudyGuideData.length}
              </span>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <span className="block text-[11px] font-mono text-slate-500 uppercase">
                {isAr ? 'نسبة الإنجاز' : 'Progress'}
              </span>
              <span className="text-sm font-black text-amber-700 font-mono tabular-nums">
                <AnimatedCounter value={masteryPercentage} suffix="%" />
              </span>
            </div>
          </div>
        </div>

        {/* Mode Switcher + Search Toolbar */}
        <div className="mt-6 pt-5 border-t border-sky-200/70 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Segmented Study vs Verbatim Toggle */}
          <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/90 shrink-0">
            <button
              type="button"
              onClick={() => setStudyMode('guided')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                studyMode === 'guided'
                  ? 'bg-gradient-to-r from-blue-600 to-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isAr ? 'الشرح التعليمي المبسّط (11 فصلاً)' : 'Interactive Study Guide'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setStudyMode('verbatim')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                studyMode === 'verbatim'
                  ? 'bg-gradient-to-r from-slate-800 to-slate-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>
                {isAr ? 'النص الحرفي الكامل (1,314)' : 'Raw Verbatim (1,314 Lines)'}
              </span>
            </button>
          </div>

          {/* Search & Secondary Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  studyMode === 'guided'
                    ? isAr
                      ? 'ابحث في الشرح والقصص (مثل: القلم، الطبيب، الخزنة، 4 ثواني، 1%، فيلم الرعب)...'
                      : 'Search concepts & analogies (e.g. pen, doctor, safe, 4 seconds, 1% trust, pain)...'
                    : isAr
                    ? 'ابحث عن أي كلمة أو توقيت في التفريغ الحرفي (مثل: certainty, action threshold)...'
                    : 'Search any verbatim phrase or timestamp across 1,314 lines...'
                }
                className="w-full bg-white border border-slate-300 rounded-xl py-2 pl-10 pr-9 rtl:pl-9 rtl:pr-10 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 rtl:right-auto rtl:left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {studyMode === 'verbatim' && (
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setVerbatimViewMode(verbatimViewMode === 'chapter' ? 'all' : 'chapter')
                  }
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    verbatimViewMode === 'all'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>
                    {verbatimViewMode === 'all'
                      ? isAr
                        ? 'عرض فصل واحد'
                        : 'Single Chapter'
                      : isAr
                      ? 'عرض الـ 11 فصلاً'
                      : 'All 11 Chapters'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    showBookmarksOnly
                      ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span className="tabular-nums">
                    {isAr
                      ? `المحفوظات (${bookmarkedTimestamps.length})`
                      : `Bookmarks (${bookmarkedTimestamps.length})`}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </TiltGlassCard>

      {/* Main Layout Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Chapter Map Sidebar */}
        <aside className="lg:col-span-4 space-y-3">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                <span>
                  {isAr ? 'خريطة فصول المحاضرة (11 فصلاً)' : 'Keynote Learning Map (11 Chapters)'}
                </span>
              </h3>
              <span className="text-[11px] font-mono text-emerald-700 font-bold tabular-nums">
                {studyMode === 'guided'
                  ? `${masteredChapters.length}/${londonKeynoteStudyGuideData.length}`
                  : `${totalVerbatimMatches} ${isAr ? 'سطر' : 'lines'}`}
              </span>
            </div>

            {/* Clean Progress Bar */}
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 transition-all duration-500"
                style={{ width: `${masteryPercentage}%` }}
              />
            </div>

            <div className="space-y-1.5 max-h-[680px] overflow-y-auto pr-1">
              {(studyMode === 'guided' ? filteredGuides : londonKeynoteStudyGuideData).map(
                (ch) => {
                  const isSelected =
                    studyMode === 'guided'
                      ? activeGuide.chapterId === ch.chapterId
                      : verbatimViewMode === 'chapter' &&
                        activeChapterId === ch.chapterId &&
                        !normalizedQuery &&
                        !showBookmarksOnly;
                  const isDone = masteredChapters.includes(ch.chapterId);

                  return (
                    <button
                      key={ch.chapterId}
                      type="button"
                      onClick={() => {
                        setActiveChapterId(ch.chapterId);
                        if (studyMode === 'verbatim') {
                          setVerbatimViewMode('chapter');
                          setShowBookmarksOnly(false);
                        }
                      }}
                      className={`w-full p-3 rounded-xl border text-left rtl:text-right transition-all flex items-start justify-between gap-2.5 cursor-pointer ${
                        isSelected
                          ? 'bg-sky-50 border-blue-400 text-slate-900 shadow-xs'
                          : isDone
                          ? 'bg-emerald-50/45 border-emerald-200/80 text-slate-800 hover:bg-emerald-50'
                          : 'bg-slate-50/70 border-slate-200/80 text-slate-700 hover:bg-slate-100/80'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 tabular-nums">
                          <span
                            className={`font-black ${
                              isSelected
                                ? 'text-blue-700'
                                : isDone
                                ? 'text-emerald-700'
                                : 'text-slate-600'
                            }`}
                          >
                            #{ch.number}
                          </span>
                          <span>·</span>
                          <span>{ch.timeRange}</span>
                          {isDone && (
                            <span className="inline-flex items-center gap-0.5 text-emerald-700 font-bold">
                              <CheckCircle2 className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-slate-900 leading-snug line-clamp-2">
                          {isAr ? ch.titleAr : ch.title}
                        </p>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 mt-1 transition-transform rtl:rotate-180 ${
                          isSelected ? 'text-blue-600' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  );
                }
              )}

              {studyMode === 'guided' && filteredGuides.length === 0 && (
                <div className="p-4 text-center text-xs text-slate-500">
                  {isAr ? 'لا توجد فصول مطابقة لبحثك' : 'No matching chapters found'}
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Right Canvas: Educational Study Guide OR Verbatim Reader */}
        <section className="lg:col-span-8 space-y-6">
          {studyMode === 'guided' ? (
            filteredGuides.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3 shadow-sm">
                <Search className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-sm font-bold text-slate-800">
                  {isAr
                    ? 'لم نعثر على شرح مطابق لكلمة البحث'
                    : 'No matching educational guide matched your search'}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
                >
                  {isAr ? 'عرض جميع الفصول الـ 11' : 'Show All 11 Chapters'}
                </button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGuide.chapterId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  {/* 1. Chapter Header & Plain-Language Overview */}
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                    <div className="bg-gradient-to-r from-sky-50 via-white to-amber-50/75 border-b border-slate-200 p-5 sm:p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-mono">
                          <span className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold tabular-nums">
                            {isAr ? `الفصل ${activeGuide.number} من 11` : `CHAPTER ${activeGuide.number} OF 11`}
                          </span>
                          <span className="text-slate-600 font-semibold tabular-nums flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-blue-600" />
                            {activeGuide.timeRange}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleMasteredChapter(activeGuide.chapterId)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                              masteredChapters.includes(activeGuide.chapterId)
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-emerald-50 hover:border-emerald-300'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {masteredChapters.includes(activeGuide.chapterId)
                                ? isAr
                                  ? 'تم الإتقان ✓'
                                  : 'Mastered ✓'
                                : isAr
                                ? 'تحديد كمتقن'
                                : 'Mark Mastered'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setActiveChapterId(activeGuide.chapterId);
                              setStudyMode('verbatim');
                              setVerbatimViewMode('chapter');
                            }}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5 text-blue-600" />
                            <span>{isAr ? 'النص الحرفي للفصل' : 'Verbatim Lines'}</span>
                          </button>
                        </div>
                      </div>

                      <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                        {isAr ? activeGuide.titleAr : activeGuide.title}
                      </h3>

                      <p className="text-xs sm:text-sm font-bold text-blue-800 bg-sky-100/80 border border-sky-200 rounded-xl px-3.5 py-2.5 leading-relaxed">
                        {isAr ? activeGuide.headlineHookAr : activeGuide.headlineHook}
                      </p>
                    </div>

                    {/* Plain-Language Simple Explanation */}
                    <div className="p-5 sm:p-6 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <Compass className="w-4 h-4 text-blue-600" />
                        <span>
                          {isAr
                            ? 'الشرح السهل المبسّط: ماذا علمنا بلفورت في هذا الجزء؟'
                            : 'Simple Breakdown: What Happens in This Chapter?'}
                        </span>
                      </h4>
                      <p className="text-sm sm:text-[15px] text-slate-800 leading-loose">
                        {isAr ? activeGuide.simpleSummaryAr : activeGuide.simpleSummary}
                      </p>
                    </div>
                  </div>

                  {/* 2. Signature Story / Metaphor Spotlight */}
                  <TiltGlassCard
                    maxTilt={1.5}
                    glowColor="rgba(245, 158, 11, 0.16)"
                    className="bg-gradient-to-br from-amber-50/95 via-white to-sky-50/75 border border-amber-200/90 rounded-2xl p-5 sm:p-6 shadow-sm"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-wider">
                        <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>
                          {isAr
                            ? 'القصة والتشبيه الذهبي الذي يشرح الفكرة للأبد'
                            : 'Signature Story & Mental Metaphor'}
                        </span>
                      </div>
                      <h4 className="text-base sm:text-lg font-black text-slate-900">
                        {isAr ? activeGuide.storyAnalogyTitleAr : activeGuide.storyAnalogyTitle}
                      </h4>
                      <p className="text-sm text-slate-800 leading-loose">
                        {isAr ? activeGuide.storyAnalogyBodyAr : activeGuide.storyAnalogyBody}
                      </p>
                    </div>
                  </TiltGlassCard>

                  {/* 3. Step-by-Step Practical Lessons Grid */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5 px-1">
                      <Target className="w-4 h-4 text-emerald-600" />
                      <span>
                        {isAr
                          ? 'القواعد العملية التطبيقية المستخلصة من هذا الفصل'
                          : 'Actionable Mechanics You Can Use Immediately'}
                      </span>
                    </h4>
                    <div className="grid grid-cols-1 gap-4">
                      {activeGuide.coreLessons.map((lesson, idx) => (
                        <StaggerItem key={`${activeGuide.chapterId}-lesson-${idx}`} index={idx}>
                          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
                            <h5 className="text-sm sm:text-base font-black text-slate-900">
                              {isAr ? lesson.titleAr : lesson.title}
                            </h5>
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {isAr ? lesson.explanationAr : lesson.explanation}
                            </p>
                            <div className="bg-emerald-50/90 border border-emerald-200 rounded-xl p-3.5 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                              <span className="font-black text-emerald-800 block mb-1">
                                {isAr ? 'مثال وصيغة تطبيقية جاهزة:' : 'Practical Ready-to-Use Example:'}
                              </span>
                              {isAr ? lesson.practicalExampleAr : lesson.practicalExample}
                            </div>
                          </div>
                        </StaggerItem>
                      ))}
                    </div>
                  </div>

                  {/* 4. Side-by-Side Comparison: Amateur Mistake vs Sovereign Closer Fix */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-rose-50/85 border border-rose-200 rounded-2xl p-5 space-y-2 shadow-sm">
                      <div className="flex items-center gap-2 text-xs font-bold text-rose-800 uppercase">
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>{isAr ? 'خطأ البائع الهاوي ❌' : 'Amateur Mistake ❌'}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-rose-950 leading-relaxed font-medium">
                        {isAr ? activeGuide.amateurMistakeAr : activeGuide.amateurMistake}
                      </p>
                    </div>

                    <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-5 space-y-2 shadow-sm">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{isAr ? 'تصرف المفاوض السيادي ✅' : 'Sovereign Closer Standard ✅'}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed font-medium">
                        {isAr ? activeGuide.sovereignFixAr : activeGuide.sovereignFix}
                      </p>
                    </div>
                  </div>

                  {/* 5. Interview & Real-Deal Power Application */}
                  <div className="bg-gradient-to-r from-blue-50 via-sky-50 to-indigo-50 border border-blue-200 rounded-2xl p-5 space-y-2 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-800 uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>
                        {isAr
                          ? 'كيف تستثمر هذا الفصل في الإنترفيو والصفقة القادمة؟'
                          : 'How to Use This in Your Next Interview or Deal'}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                      {isAr ? activeGuide.interviewTakeawayAr : activeGuide.interviewTakeaway}
                    </p>
                  </div>

                  {/* 6. Chapter Quick Comprehension Check */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-blue-600" />
                        <span>
                          {isAr ? 'اختبار فهم سريع للفصل' : 'Quick Chapter Comprehension Check'}
                        </span>
                      </h4>
                      <span className="text-[11px] font-mono text-slate-500">
                        {isAr ? `سؤال #${activeGuide.number}` : `Check #${activeGuide.number}`}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {isAr ? activeGuide.quickCheck.questionAr : activeGuide.quickCheck.question}
                    </p>

                    <div className="space-y-2">
                      {(isAr
                        ? activeGuide.quickCheck.optionsAr
                        : activeGuide.quickCheck.options
                      ).map((opt, oIdx) => {
                        const chosen = quizAnswers[activeGuide.chapterId];
                        const hasAnswered = chosen !== undefined;
                        const isThisChosen = chosen === oIdx;
                        const isRightOption = oIdx === activeGuide.quickCheck.correctIndex;

                        let styleClass =
                          'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50 hover:border-blue-300';
                        if (hasAnswered) {
                          if (isRightOption) {
                            styleClass =
                              'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold';
                          } else if (isThisChosen) {
                            styleClass = 'bg-rose-50 border-rose-300 text-rose-900';
                          } else {
                            styleClass = 'bg-slate-50/60 border-slate-200 text-slate-500';
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() =>
                              handleSelectQuizOption(
                                activeGuide.chapterId,
                                oIdx,
                                activeGuide.quickCheck.correctIndex
                              )
                            }
                            className={`w-full p-3.5 rounded-xl border text-left rtl:text-right text-xs sm:text-sm transition-all flex items-center justify-between gap-3 cursor-pointer ${styleClass}`}
                          >
                            <span>{opt}</span>
                            {hasAnswered && isRightOption && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {hasAnswered && isThisChosen && !isRightOption && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quizAnswers[activeGuide.chapterId] !== undefined && (
                      <div className="bg-sky-50 border border-sky-200 rounded-xl p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                        <span className="font-bold text-blue-800 block mb-1">
                          {quizAnswers[activeGuide.chapterId] === activeGuide.quickCheck.correctIndex
                            ? isAr
                              ? 'إجابة صحيحة — ممتاز يا مفاوض!'
                              : 'Spot on — Mastered!'
                            : isAr
                            ? 'توضيح الفكرة:'
                            : 'Key Clarification:'}
                        </span>
                        {isAr ? activeGuide.quickCheck.whyCorrectAr : activeGuide.quickCheck.whyCorrect}
                      </div>
                    )}
                  </div>

                  {/* Prev / Next Chapter Bar */}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      disabled={activeChapterIndex <= 0}
                      onClick={() => {
                        if (activeChapterIndex > 0) {
                          setActiveChapterId(londonKeynoteStudyGuideData[activeChapterIndex - 1].chapterId);
                        }
                      }}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                      <span>{isAr ? 'الفصل السابق' : 'Previous Chapter'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={activeChapterIndex >= londonKeynoteStudyGuideData.length - 1}
                      onClick={() => {
                        markChapterMasteredIfNotAlready(activeGuide.chapterId);
                        if (activeChapterIndex < londonKeynoteStudyGuideData.length - 1) {
                          setActiveChapterId(londonKeynoteStudyGuideData[activeChapterIndex + 1].chapterId);
                        }
                      }}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-sky-600 text-white hover:from-blue-700 hover:to-sky-700 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <span>{isAr ? 'إتقان والانتقال للتالي' : 'Complete & Next Chapter'}</span>
                      <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )
          ) : (
            /* Raw Verbatim Transcript Reader (100% Preserved) */
            <div className="space-y-6">
              {filteredVerbatimChapters.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
                  <Search className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="text-sm font-bold text-slate-800">
                    {isAr
                      ? 'لا توجد نتائج مطابقة لبحثك أو المحفوظات'
                      : 'No matching verbatim lines or bookmarks found'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setShowBookmarksOnly(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
                  >
                    {isAr ? 'عرض جميع السطور' : 'Reset Filters'}
                  </button>
                </div>
              ) : (
                filteredVerbatimChapters.map((chapter) => (
                  <div
                    key={chapter.id}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
                  >
                    <div className="bg-gradient-to-r from-sky-50 via-white to-amber-50/70 border-b border-slate-200 p-5 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-600">
                        <span className="font-bold text-blue-700">
                          {isAr ? `الفصل #${chapter.number}` : `CHAPTER #${chapter.number}`} ·{' '}
                          {chapter.timeRange}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="tabular-nums text-slate-500">
                            {chapter.lines.length}{' '}
                            {isAr ? 'سطر موثق حرفياً' : 'verbatim segments'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveChapterId(chapter.id);
                              setStudyMode('guided');
                            }}
                            className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-sans font-bold text-[11px] hover:bg-blue-700 cursor-pointer"
                          >
                            {isAr ? 'العودة للشرح المبسّط' : 'Back to Explained Guide'}
                          </button>
                        </div>
                      </div>

                      <h3 className="text-base sm:text-lg font-black text-slate-900">
                        {isAr ? chapter.titleAr : chapter.title}
                      </h3>

                      <div className="bg-emerald-50/90 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-950 leading-relaxed">
                        <span className="font-bold text-emerald-800">
                          {isAr ? 'الخلاصة التنفيذية لهذا الفصل: ' : 'Chapter Core Takeaway: '}
                        </span>
                        {isAr ? chapter.keyTakeawayAr : chapter.keyTakeaway}
                      </div>
                    </div>

                    <div className="divide-y divide-slate-100 max-h-[620px] overflow-y-auto" dir="ltr">
                      {chapter.lines.map((line, lIdx) => {
                        const bookmarkKey = `${chapter.id}-${line.timestamp}`;
                        const isBookmarked = bookmarkedTimestamps.includes(bookmarkKey);
                        const isCopied = copiedTimestamp === line.timestamp;

                        return (
                          <div
                            key={`${chapter.id}-${line.timestamp}-${lIdx}`}
                            className={`px-5 py-2.5 flex items-start justify-between gap-4 hover:bg-sky-50/60 transition-colors ${
                              isBookmarked ? 'bg-amber-50/70' : ''
                            }`}
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <span className="text-[11px] font-mono font-semibold text-blue-700 tabular-nums shrink-0 pt-0.5 select-all flex items-center gap-1">
                                <Clock className="w-3 h-3 text-blue-500" />
                                {line.timestamp}
                              </span>
                              <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed">
                                {highlightText(line.text)}
                              </p>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => toggleBookmark(bookmarkKey)}
                                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                                  isBookmarked
                                    ? 'text-amber-600 bg-amber-100 hover:bg-amber-200'
                                    : 'text-slate-400 hover:text-amber-600 hover:bg-slate-100'
                                }`}
                                title={isAr ? 'حفظ المقطع' : 'Bookmark segment'}
                              >
                                <Bookmark className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleCopyLine(line.timestamp, line.text)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-100 transition-colors cursor-pointer"
                                title={isAr ? 'نسخ النص' : 'Copy verbatim line'}
                              >
                                {isCopied ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          <LessonMentalDrillStudio
            unitKey={studyMode === 'guided' ? activeGuide.chapterId : activeChapterId || 'ch-1'}
            lang={lang}
          />
        </section>
      </div>
    </div>
  );
};
