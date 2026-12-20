import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { FontComfortScale, MasteryProgressState } from '../hooks/useMasteryProgress';
import { AwardThemeId, AwardThemeMeta } from '../hooks/useThemePalette';
import { BrandCrestLogo } from './BrandCrestLogo';
import { BRAND_CORE } from '../data/brandIdentityData';
import {
  Shield,
  Sparkles,
  Languages,
  Printer,
  BookOpen,
  Headphones,
  Globe2,
  BrainCircuit,
  Layers,
  GraduationCap,
  TrendingUp,
  FileText,
  BarChart3,
  Award,
  Crown,
  Cpu,
  Briefcase,
  Flame,
  Mic,
  Gamepad2,
  Type as TypeIcon,
  Palette,
  ChevronDown,
  Check,
  LayoutGrid,
  Star,
  Bookmark,
  Timer,
  PlayCircle,
  Megaphone,
  X,
  Compass,
  Target,
} from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  onPrint: () => void;
  focusMode: boolean;
  setFocusMode: (val: boolean) => void;
  progress: MasteryProgressState;
  rank: { titleEn: string; titleAr: string; nextThreshold: number };
  fontScale: FontComfortScale;
  setFontScale: (scale: FontComfortScale) => void;
  onOpenAiCoach: () => void;
  themeId: AwardThemeId;
  setThemeId: (id: AwardThemeId) => void;
  activeTheme: AwardThemeMeta;
  themes: AwardThemeMeta[];
  favoritesCount?: number;
  isCurrentFavorite?: boolean;
  onToggleCurrentFavorite?: () => void;
  onOpenFavorites?: () => void;
  onOpenTimer?: () => void;
  onToggleAudio?: () => void;
  isAudioPlaying?: boolean;
  showModulesGrid?: boolean;
  setShowModulesGrid?: (val: boolean | ((v: boolean) => boolean)) => void;
  onOpenDiploma?: () => void;
  onOpenVault?: () => void;
  onOpenBrandKit?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  lang,
  setLang,
  onPrint,
  focusMode,
  setFocusMode,
  progress,
  rank,
  fontScale,
  setFontScale,
  onOpenAiCoach,
  themeId,
  setThemeId,
  activeTheme,
  themes,
  favoritesCount = 0,
  isCurrentFavorite = false,
  onToggleCurrentFavorite,
  onOpenFavorites,
  onOpenTimer,
  onToggleAudio,
  isAudioPlaying = false,
  showModulesGrid: externalShowModulesGrid,
  setShowModulesGrid: externalSetShowModulesGrid,
  onOpenDiploma,
  onOpenVault,
  onOpenBrandKit,
}) => {
  const isAr = lang === 'ar';
  const [showScienceHud, setShowScienceHud] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [internalShowModulesGrid, setInternalShowModulesGrid] = useState(false);

  const isGridOpen =
    externalShowModulesGrid !== undefined ? externalShowModulesGrid : internalShowModulesGrid;
  const setGridOpen = (val: boolean | ((v: boolean) => boolean)) => {
    if (externalSetShowModulesGrid) {
      externalSetShowModulesGrid(val);
    } else {
      setInternalShowModulesGrid(val);
    }
  };

  const dailyPct = Math.min(100, Math.round((progress.todayPoints / progress.dailyGoal) * 100));
  const rankPct = Math.min(100, Math.round((progress.points / rank.nextThreshold) * 100));

  const topNavLinks = [
    { id: 'master-overview', labelEn: 'Overview', labelAr: 'الملخص' },
    { id: 'smart-study-os', labelEn: 'Study OS', labelAr: 'المذاكرة الذكية' },
    { id: 'curriculum', labelEn: 'Curriculum', labelAr: 'المنهج' },
    { id: 'ads-legendary', labelEn: 'Marketing & Ads', labelAr: 'التسويق والإعلانات' },
    { id: 'hormozi-academy', labelEn: 'Hormozi $100M', labelAr: 'موسوعة هورموزي' },
    { id: 'hormozi-books', labelEn: 'Books (6)', labelAr: 'مكتبة الكتب (6)' },
    { id: 'hormozi-videos-playbooks', labelEn: 'Videos (4)', labelAr: 'فيديوهات هورموزي (4)' },
    { id: 'hormozi-pro-tools', labelEn: 'Hormozi 7 Tools', labelAr: 'أدوات هورموزي' },
    { id: 'moaaz-ventures', labelEn: 'Moaaz 403M', labelAr: 'سبورة الـ 403M' },
    { id: 'exam', labelEn: 'Mastery Exam', labelAr: 'الامتحان' },
  ];

  const moduleGroups = [
    {
      groupEn: '01. Overview, Study OS & Core Line',
      groupAr: '01. الملخص والمذاكرة الذكية والخط المستقيم',
      items: [
        { id: 'master-overview', labelEn: 'Master Overview (Start Here)', labelAr: 'الملخص الشامل (ابدأ هنا)', icon: Compass },
        { id: 'smart-study-os', labelEn: 'Smart Study OS (Daily)', labelAr: 'مركز المذاكرة الذكية', icon: Target },
        { id: 'curriculum', labelEn: 'Straight Line & 3 Masters', labelAr: 'الخط المستقيم والعمالقة', icon: BookOpen },
        { id: 'transcript', labelEn: 'London Keynote (100%)', labelAr: 'محاضرة لندن كاملة (100%)', icon: FileText },
        { id: 'live-pitch', labelEn: 'LMK Live Pitch', labelAr: 'تحليل صفقة LMK', icon: TrendingUp },
        { id: 'tonalities', labelEn: '10 Tonalities & 5 Tens', labelAr: 'النبرات الـ 10 والخزنة', icon: Headphones },
        { id: 'mindset', labelEn: 'Mindset Sanctuary', labelAr: 'محراب الهوية', icon: BrainCircuit },
      ],
    },
    {
      groupEn: '02. Global, Egypt & Practice',
      groupAr: '02. المبيعات العالمية والمصرية',
      items: [
        { id: 'global-playbook', labelEn: 'Global Sales & Marketing', labelAr: 'المبيعات والتسويق العالمية', icon: BarChart3 },
        { id: 'cultural', labelEn: 'Global vs. Egyptian', labelAr: 'العالمي ضد المصري', icon: Globe2 },
        { id: 'training-lab', labelEn: 'Training & Roleplay Lab', labelAr: 'مختبر التدريب والمحاكاة', icon: Award },
        { id: 'cards', labelEn: 'Revision Cards (20)', labelAr: 'كروت المراجعة (20)', icon: Layers },
        { id: 'exam', labelEn: 'Mastery Exam (20)', labelAr: 'الامتحان الشامل (20)', icon: GraduationCap },
      ],
    },
    {
      groupEn: '03. Hormozi $100M & Moaaz 403M',
      groupAr: '03. هورموزي ومعاذ 403M',
      items: [
        { id: 'hormozi-academy', labelEn: 'Hormozi 12-Part Academy', labelAr: 'موسوعة هورموزي (12 جزءاً)', icon: Crown },
        { id: 'hormozi-books', labelEn: 'Hormozi Books Library (6)', labelAr: 'مكتبة كتب هورموزي الكاملة (6)', icon: BookOpen },
        { id: 'hormozi-videos-playbooks', labelEn: 'Video Vault & Scaling (4)', labelAr: 'فيديوهات هورموزي وخطط التوسع (4)', icon: PlayCircle },
        { id: 'hormozi-pro-tools', labelEn: 'Hormozi 7 Pro Tools', labelAr: 'أدوات هورموزي الـ 7', icon: Cpu },
        { id: 'moaaz-ventures', labelEn: 'Moaaz 403M & 4 Ventures', labelAr: 'سبورة معاذ والمشاريع الـ 4', icon: Briefcase },
        { id: 'simulator', labelEn: 'Deal Forecast Simulator', labelAr: 'محاكي توقع الصفقات', icon: Sparkles },
      ],
    },
    {
      groupEn: '04. Viral Marketing, Ads & Real-Time Arena',
      groupAr: '04. التسويق والإعلانات الفيروسية وحلبة التدريب',
      items: [
        { id: 'ads-legendary', labelEn: 'Marketing & Ads Studio (12+8+Viral)', labelAr: 'استوديو التسويق والإعلانات الفيروسية', icon: Megaphone },
        { id: 'live-voice-studio', labelEn: 'Live Voice & Transcribe', labelAr: 'التدريب الصوتي والتفريغ', icon: Mic },
        { id: 'closer-game', labelEn: 'Closer Blitz Arena', labelAr: 'لعبة حلبة الإغلاق', icon: Gamepad2 },
      ],
    },
  ];

  const activeModuleItem =
    moduleGroups.flatMap((g) => g.items).find((item) => item.id === currentTab) ||
    moduleGroups[0].items[0];
  const ActiveModuleIcon = activeModuleItem.icon;

  return (
    <>
      {/* Strictly Enforced 3-Zone Sticky Top Bar */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b no-print"
        style={{
          backgroundColor: 'var(--sc-header-bg)',
          borderColor: 'var(--sc-border)',
        }}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-8 lg:px-12 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          {/* Zone 1: Clean Single-Line Brand Crest & Wordmark */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setCurrentTab('master-overview');
              setGridOpen(false);
            }}
            className="flex items-center gap-2 sm:gap-2.5 font-black text-sm sm:text-base tracking-tight whitespace-nowrap shrink-0 cursor-pointer min-w-0"
            style={{ color: 'var(--sc-ink)' }}
          >
            <BrandCrestLogo variant="emblem" surface="royal" size={28} lang={lang} />
            <span className="truncate">{isAr ? BRAND_CORE.brandAr : BRAND_CORE.brandEn}</span>
          </motion.button>

          {/* Zone 2: Concise Single-Line Text Nav Links */}
          <nav className="hidden md:flex items-center gap-3 lg:gap-4 text-[13px] lg:text-sm font-semibold overflow-x-auto no-scrollbar">
            {topNavLinks.map((link) => {
              const active = currentTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    setCurrentTab(link.id);
                    setGridOpen(false);
                  }}
                  className="relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    color: active ? 'var(--sc-accent)' : 'var(--sc-ink-muted)',
                    fontWeight: active ? 800 : 600,
                  }}
                >
                  <span>{isAr ? link.labelAr : link.labelEn}</span>
                  {active && (
                    <motion.span
                      layoutId="top-nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-[2px] h-[2.5px] rounded-full"
                      style={{ backgroundColor: 'var(--sc-accent)' }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: High-Ticket Diploma, Vault & PDF Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {onOpenDiploma && (
              <motion.button
                type="button"
                whileHover={{ y: -1, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenDiploma}
                className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-black transition-all flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 shadow-xs cursor-pointer border"
                style={{
                  backgroundColor: 'var(--sc-accent-soft)',
                  borderColor: 'var(--sc-accent)',
                  color: 'var(--sc-accent)',
                }}
                title={isAr ? 'الشهادة المعتمدة ($1,000)' : 'Official Executive Diploma ($1,000)'}
              >
                <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="sm:hidden">{isAr ? 'الشهادة' : 'Diploma'}</span>
                <span className="hidden sm:inline">{isAr ? 'الشهادة المعتمدة' : 'Diploma'}</span>
              </motion.button>
            )}

            {onOpenVault && (
              <motion.button
                type="button"
                whileHover={{ y: -1, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenVault}
                className="hidden sm:flex px-3 py-2 rounded-xl text-xs font-bold transition-all items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer border"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
                title={isAr ? 'خزينة العقود ونماذج الـ 100M' : 'Contract & Deal Vault'}
              >
                <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                <span>{isAr ? 'خزينة العقود' : 'Vault'}</span>
              </motion.button>
            )}

            <motion.button
              type="button"
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onPrint}
              className="px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
              style={{
                backgroundColor: 'var(--sc-cta-bg)',
                color: 'var(--sc-cta-ink)',
              }}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isAr ? 'PDF' : 'PDF'}</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Calm, High-Contrast Workspace Control Bar (Zero Clutter) */}
      <div
        className="relative z-30 border-b no-print"
        style={{
          backgroundColor: 'var(--sc-surface)',
          borderColor: 'var(--sc-border)',
        }}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-8 lg:px-12 py-2 sm:py-3 flex flex-nowrap md:flex-wrap items-center justify-between gap-2 sm:gap-3 overflow-x-auto md:overflow-visible no-scrollbar">
          {/* Left Cluster: Clean Module Directory Switcher + Star + Favorites + Audio + Timer + Science Streak HUD */}
          <div className="relative flex flex-nowrap md:flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Active Module Selector -> Expands 19-Module Categorized Index */}
            <button
              type="button"
              onClick={() => {
                setGridOpen((v) => !v);
                setShowThemePicker(false);
                setShowScienceHud(false);
              }}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              style={{
                backgroundColor: isGridOpen ? 'var(--sc-accent)' : 'var(--sc-surface-muted)',
                borderColor: isGridOpen ? 'var(--sc-accent)' : 'var(--sc-border)',
                color: isGridOpen ? '#FFFFFF' : 'var(--sc-ink)',
              }}
            >
              <LayoutGrid className="w-4 h-4 shrink-0" />
              <ActiveModuleIcon className="w-4 h-4 shrink-0 opacity-85" />
              <span className="max-w-[130px] sm:max-w-none truncate">
                {isAr ? activeModuleItem.labelAr : activeModuleItem.labelEn}
              </span>
              <span className="opacity-70 text-xs font-bold">
                ({isAr ? '21' : '21'})
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${isGridOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Bookmark Current Chapter Quick Star */}
            {onToggleCurrentFavorite && (
              <button
                type="button"
                onClick={onToggleCurrentFavorite}
                className="p-2 rounded-xl border transition-colors cursor-pointer flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: isCurrentFavorite ? 'var(--sc-accent-soft)' : 'var(--sc-surface-muted)',
                  borderColor: isCurrentFavorite ? 'var(--sc-accent)' : 'var(--sc-border)',
                  color: isCurrentFavorite ? '#D97706' : 'var(--sc-ink-muted)',
                }}
                title={
                  isCurrentFavorite
                    ? isAr
                      ? 'الفصل في المفضلة (انقر للإزالة)'
                      : 'Bookmarked (Click to remove)'
                    : isAr
                    ? 'إضافة الفصل الحالي للمفضلة'
                    : 'Bookmark current chapter'
                }
              >
                <Star
                  className={`w-4 h-4 transition-transform ${
                    isCurrentFavorite ? 'fill-amber-400 text-amber-500 scale-110' : ''
                  }`}
                />
              </button>
            )}

            {/* Saved Bookmarks & Last Stop Drawer Button */}
            {onOpenFavorites && (
              <button
                type="button"
                onClick={onOpenFavorites}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
                title={isAr ? 'المفضلة وآخر مكان توقفت عنده' : 'Bookmarks & Last Read Location'}
              >
                <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden sm:inline">{isAr ? 'المفضلة' : 'Saved'}</span>
                {favoritesCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-black bg-amber-500 text-white">
                    {favoritesCount}
                  </span>
                )}
              </button>
            )}

            {/* Smart Web Speech Audio Narration */}
            {onToggleAudio && (
              <button
                type="button"
                onClick={onToggleAudio}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: isAudioPlaying ? 'var(--sc-accent)' : 'var(--sc-surface-muted)',
                  borderColor: isAudioPlaying ? 'var(--sc-accent)' : 'var(--sc-border)',
                  color: isAudioPlaying ? '#FFFFFF' : 'var(--sc-ink)',
                }}
                title={isAr ? 'القارئ الصوتي الذكي' : 'Audio reader'}
              >
                <Headphones className={`w-3.5 h-3.5 ${isAudioPlaying ? 'animate-pulse' : ''}`} />
                <span className="hidden sm:inline">
                  {isAr ? (isAudioPlaying ? 'يقرأ...' : 'استماع') : isAudioPlaying ? 'Reading...' : 'Listen'}
                </span>
              </button>
            )}

            {/* Pomodoro Focus Study Timer */}
            {onOpenTimer && (
              <button
                type="button"
                onClick={onOpenTimer}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
                title={isAr ? 'مؤقت التركيز ودراسة بومودورو (+25 XP)' : 'Focus Timer (+25 XP)'}
              >
                <Timer className="w-3.5 h-3.5 text-emerald-600" />
                <span className="hidden sm:inline">{isAr ? 'مؤقت' : 'Timer'}</span>
              </button>
            )}

            {/* Daily Streak & Mastery XP HUD */}
            <button
              type="button"
              onClick={() => {
                setShowScienceHud((s) => !s);
                setShowThemePicker(false);
                setGridOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-2 rounded-xl border transition-colors cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <span className="flex items-center gap-1 text-xs font-black text-amber-700 tabular-nums">
                <Flame className="w-4 h-4 text-amber-600 fill-amber-400" />
                <span>
                  {progress.streak} {isAr ? 'أيام' : 'd'}
                </span>
              </span>
              <span className="h-3.5 w-px bg-slate-300" />
              <span className="flex items-center gap-1 text-xs font-black tabular-nums" style={{ color: 'var(--sc-accent)' }}>
                <Award className="w-4 h-4" />
                <span>{progress.points} XP</span>
              </span>
              <span className="hidden sm:inline text-xs font-bold tabular-nums" style={{ color: 'var(--sc-accent-2)' }}>
                · {dailyPct}%
              </span>
            </button>

            {/* Science Retention Popover */}
            <AnimatePresence>
              {showScienceHud && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="fixed inset-x-4 top-20 md:inset-x-auto md:absolute md:top-13 md:start-0 z-50 md:w-96 rounded-2xl border shadow-xl p-5 space-y-3"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-black uppercase tracking-wide" style={{ color: 'var(--sc-accent)' }}>
                        {isAr ? 'بروتوكول التثبيت العصبي اليومي' : 'NEURO-RETENTION HABIT ENGINE'}
                      </p>
                      <p className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                        {isAr ? rank.titleAr : rank.titleEn}
                      </p>
                    </div>
                    <span className="text-xs font-black text-amber-700 tabular-nums">
                      {progress.points} / {rank.nextThreshold} XP
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                      <span>{isAr ? 'إنجاز اليوم (الهدف 100 نقطة)' : 'Today’s Goal (100 XP)'}</span>
                      <span>
                        {progress.todayPoints} / {progress.dailyGoal}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-200/80 overflow-hidden">
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${dailyPct}%`,
                          backgroundColor: 'var(--sc-accent-2)',
                        }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-bold tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                      <span>{isAr ? 'تقدم الرتبة' : 'Rank Trajectory'}</span>
                      <span>{rankPct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200/80 overflow-hidden">
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${rankPct}%`,
                          backgroundColor: 'var(--sc-accent)',
                        }}
                      />
                    </div>
                  </div>

                  <p
                    className="text-xs leading-relaxed rounded-xl p-3 border"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                      color: 'var(--sc-ink-body)',
                    }}
                  >
                    {isAr
                      ? 'الاستدعاء النشط (اختبارات + تدريب صوتي + شرح AI + لعبة حلبة الإغلاق) يرسّخ المعلومة في الهوية العصبية بنسبة أعلى بـ 3 مرات من القراءة السلبية.'
                      : 'Active recall across quizzes, voice roleplay, AI explanations, and Closer Blitz drives 3x deeper neural retention than passive reading.'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Cluster: Instant 1-Click 5-Theme Orbs + Gallery + Font Comfort + AI Coach + Zen + Language */}
          <div className="relative flex flex-nowrap md:flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Direct 1-Click 5 Theme Palette Orbs + Gallery Trigger */}
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: showThemePicker ? 'var(--sc-accent)' : 'var(--sc-border)',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setShowThemePicker((v) => !v);
                  setGridOpen(false);
                  setShowScienceHud(false);
                }}
                className="flex items-center gap-1.5 text-xs font-extrabold cursor-pointer whitespace-nowrap px-1"
                style={{ color: 'var(--sc-ink)' }}
                title={isAr ? `اختر من ${themes.length} ثيمات عالمية` : `Open ${themes.length} Themes Gallery`}
              >
                <Palette className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--sc-accent)' }} />
                <span className="hidden lg:inline">{isAr ? activeTheme.nameAr : activeTheme.nameEn}</span>
              </button>

              <span className="h-3.5 w-px bg-slate-300/80" />

              <div className="flex items-center gap-1" role="group" aria-label={isAr ? 'تبديل سريع للثيم' : 'Quick theme switch'}>
                {themes.map((t) => {
                  const selected = t.id === themeId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setThemeId(t.id);
                        setShowThemePicker(false);
                      }}
                      title={isAr ? t.nameAr : t.nameEn}
                      aria-label={isAr ? t.nameAr : t.nameEn}
                      aria-pressed={selected}
                      className={`w-5 h-5 rounded-full transition-transform cursor-pointer flex items-center justify-center border ${
                        selected ? 'scale-115 ring-2 ring-offset-1 shadow-xs' : 'opacity-85 hover:opacity-100 hover:scale-110'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${t.swatches[0]} 0%, ${t.swatches[1]} 65%, ${t.swatches[2]} 100%)`,
                        borderColor: selected ? 'var(--sc-ink)' : 'rgba(0,0,0,0.2)',
                      }}
                    >
                      {selected && <span className="w-1.5 h-1.5 rounded-full bg-white shadow-2xs" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5 Award Themes Gallery Popover */}
            <AnimatePresence>
              {showThemePicker && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="fixed inset-x-4 top-20 md:inset-x-auto md:absolute md:top-12 md:end-0 z-50 md:w-96 rounded-2xl border shadow-2xl p-4 space-y-2.5 max-h-[75vh] overflow-y-auto"
                  style={{
                    backgroundColor: 'var(--sc-surface)',
                    borderColor: 'var(--sc-border)',
                  }}
                >
                  <div className="pb-2 border-b" style={{ borderColor: 'var(--sc-border)' }}>
                    <p className="text-xs font-black uppercase tracking-wide" style={{ color: 'var(--sc-accent)' }}>
                      {isAr
                        ? `اختر من أفضل ${themes.length} ثيمات عالمية فائزة بجوائز`
                        : `${themes.length} AWARD-WINNING EDITORIAL THEMES`}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--sc-ink-muted)' }}>
                      {isAr
                        ? 'مصممة بأعلى تباين (Contrast) ومساحة بيضاء مريحة للتركيز'
                        : 'Calibrated for zero glare, crisp contrast & calm study whitespace'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {themes.map((t) => {
                      const selected = t.id === themeId;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setThemeId(t.id);
                            setShowThemePicker(false);
                          }}
                          className="w-full rounded-xl border p-3 text-start transition-all cursor-pointer flex items-center justify-between gap-3"
                          style={{
                            backgroundColor: selected ? 'var(--sc-accent-soft)' : 'var(--sc-surface-muted)',
                            borderColor: selected ? 'var(--sc-accent)' : 'var(--sc-border)',
                          }}
                        >
                          <div className="space-y-0.5 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black truncate" style={{ color: 'var(--sc-ink)' }}>
                                {isAr ? t.nameAr : t.nameEn}
                              </span>
                              {selected && <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--sc-accent)' }} />}
                            </div>
                            <p className="text-[11px] leading-snug" style={{ color: 'var(--sc-ink-muted)' }}>
                              {isAr ? t.pedigreeAr : t.pedigreeEn}
                            </p>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            {t.swatches.map((hex, i) => (
                              <span
                                key={i}
                                className="w-4 h-4 rounded-full border border-black/15 shadow-2xs"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Comfortable Font Size Switcher */}
            <div
              className="flex items-center rounded-xl border p-0.5"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
              }}
              title={isAr ? 'تغيير حجم الخط لراحة العين' : 'Adjust reading font comfort'}
            >
              <TypeIcon className="w-3.5 h-3.5 mx-1.5 shrink-0" style={{ color: 'var(--sc-ink-muted)' }} />
              {(['standard', 'comfort', 'large'] as FontComfortScale[]).map((scale, idx) => {
                const active = fontScale === scale;
                return (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => setFontScale(scale)}
                    className="px-2 py-1 rounded-lg text-xs font-extrabold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--sc-accent)' : 'transparent',
                      color: active ? '#FFFFFF' : 'var(--sc-ink)',
                    }}
                  >
                    {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
                  </button>
                );
              })}
            </div>

            {onOpenBrandKit && (
              <button
                type="button"
                onClick={onOpenBrandKit}
                className="px-3 py-2 rounded-xl text-xs font-extrabold border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
                title={isAr ? 'دليل الهوية واللوجو وأصول السوشيال' : 'Brand Identity Kit & Social Assets'}
              >
                <Shield className="w-3.5 h-3.5 text-amber-600" />
                <span>{isAr ? 'هوية البراند' : 'Brand Kit'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenAiCoach}
              className="px-3.5 py-2 rounded-xl text-xs font-extrabold text-white transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
              style={{ backgroundColor: 'var(--sc-accent)' }}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{isAr ? 'الشارح الذكي' : 'Self-Learn AI'}</span>
            </button>

            <button
              type="button"
              onClick={() => setFocusMode(!focusMode)}
              className="px-3 py-2 rounded-xl text-xs font-extrabold border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: focusMode ? 'var(--sc-accent-2)' : 'var(--sc-surface-muted)',
                borderColor: focusMode ? 'var(--sc-accent-2)' : 'var(--sc-border)',
                color: focusMode ? '#FFFFFF' : 'var(--sc-ink)',
              }}
            >
              <BrainCircuit className="w-3.5 h-3.5" />
              <span>{isAr ? (focusMode ? 'هدوء تام: نشط' : 'منع التشتت') : focusMode ? 'Zen: On' : 'Zen Focus'}</span>
            </button>

            <button
              type="button"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="px-3 py-2 rounded-xl text-xs font-extrabold border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
                color: 'var(--sc-ink)',
              }}
            >
              <Languages className="w-3.5 h-3.5" style={{ color: 'var(--sc-accent)' }} />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>
          </div>
        </div>

        {/* Desktop Collapsible 4-Pillar Categorized Directory */}
        <AnimatePresence>
          {isGridOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="hidden md:block overflow-hidden border-t"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {moduleGroups.map((group) => (
                  <div key={group.groupEn} className="space-y-2.5">
                    <h3 className="text-xs font-black uppercase tracking-wide" style={{ color: 'var(--sc-accent)' }}>
                      {isAr ? group.groupAr : group.groupEn}
                    </h3>
                    <div className="space-y-1.5">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active = currentTab === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setCurrentTab(item.id);
                              setGridOpen(false);
                            }}
                            className="w-full px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 text-start transition-all cursor-pointer"
                            style={{
                              backgroundColor: active ? 'var(--sc-accent)' : 'var(--sc-surface)',
                              borderColor: active ? 'var(--sc-accent)' : 'var(--sc-border)',
                              color: active ? '#FFFFFF' : 'var(--sc-ink)',
                            }}
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{isAr ? item.labelAr : item.labelEn}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Fixed Bottom-Sheet Module Directory (Accessible from ANY scroll depth) */}
      <AnimatePresence>
        {isGridOpen && (
          <div className="md:hidden fixed inset-0 z-50 no-print">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setGridOpen(false)}
              className="absolute inset-0 bg-slate-900/45"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 max-h-[78vh] rounded-t-3xl border-t shadow-2xl flex flex-col"
              style={{
                backgroundColor: 'var(--sc-surface)',
                borderColor: 'var(--sc-border)',
                paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
              }}
            >
              <div
                className="flex items-center justify-between px-5 py-4 border-b shrink-0"
                style={{ borderColor: 'var(--sc-border)' }}
              >
                <div className="flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4" style={{ color: 'var(--sc-accent)' }} />
                  <h2 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr
                      ? 'دليل الأقسام الكامل (الملخص + المذاكرة + 19 قسماً)'
                      : 'All Modules Directory (Overview + Study OS + 19)'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setGridOpen(false)}
                  className="p-2 rounded-xl border cursor-pointer"
                  style={{
                    backgroundColor: 'var(--sc-surface-muted)',
                    borderColor: 'var(--sc-border)',
                    color: 'var(--sc-ink)',
                  }}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-y-auto px-5 py-4 space-y-5">
                {moduleGroups.map((group) => (
                  <div key={`mob-${group.groupEn}`} className="space-y-2">
                    <h3
                      className="text-xs font-black uppercase tracking-wide"
                      style={{ color: 'var(--sc-accent)' }}
                    >
                      {isAr ? group.groupAr : group.groupEn}
                    </h3>
                    <div className="grid grid-cols-1 gap-2">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active = currentTab === item.id;
                        return (
                          <button
                            key={`mob-${item.id}`}
                            type="button"
                            onClick={() => {
                              setCurrentTab(item.id);
                              setGridOpen(false);
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2.5 text-start cursor-pointer"
                            style={{
                              backgroundColor: active
                                ? 'var(--sc-accent)'
                                : 'var(--sc-surface-muted)',
                              borderColor: active ? 'var(--sc-accent)' : 'var(--sc-border)',
                              color: active ? '#FFFFFF' : 'var(--sc-ink)',
                            }}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="truncate">
                              {isAr ? item.labelAr : item.labelEn}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
