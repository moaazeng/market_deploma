import React from 'react';
import {
  LayoutGrid,
  Star,
  Headphones,
  Timer,
  Sparkles,
  Pause,
  Play,
  Square,
  Volume2,
  Crown,
  Briefcase,
  Megaphone,
  BookOpen,
  PlayCircle,
  Shield,
  Compass,
  Target,
} from 'lucide-react';

interface MobileQuickBarProps {
  lang: 'en' | 'ar';
  currentTab?: string;
  onSelectTab?: (tab: string) => void;
  favoritesCount: number;
  onOpenDirectory: () => void;
  onOpenFavorites: () => void;
  onOpenTimer: () => void;
  onOpenAiCoach: () => void;
  onOpenDiploma?: () => void;
  onOpenVault?: () => void;
  onOpenBrandKit?: () => void;
  onToggleAudio: () => void;
  isAudioPlaying: boolean;
  isAudioPaused: boolean;
  audioProgress: number;
  audioCurrentText: string;
  onPauseAudio: () => void;
  onResumeAudio: () => void;
  onStopAudio: () => void;
  audioSpeed: number;
  onChangeAudioSpeed: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({
  lang,
  currentTab,
  onSelectTab,
  favoritesCount,
  onOpenDirectory,
  onOpenFavorites,
  onOpenTimer,
  onOpenAiCoach,
  onOpenDiploma,
  onOpenVault,
  onOpenBrandKit,
  onToggleAudio,
  isAudioPlaying,
  isAudioPaused,
  audioProgress,
  audioCurrentText,
  onPauseAudio,
  onResumeAudio,
  onStopAudio,
  audioSpeed,
  onChangeAudioSpeed,
}) => {
  const isAr = lang === 'ar';

  const baseBtnClass =
    'snap-start shrink-0 min-w-[64px] flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl text-[10px] font-bold cursor-pointer transition-colors whitespace-nowrap active:scale-95';

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 no-print select-none">
      {/* Floating Audio Player Strip (Active while speaking) */}
      {(isAudioPlaying || isAudioPaused) && (
        <div
          className="mobile-dock-surface mx-3 mb-2 px-3.5 py-2.5 rounded-2xl border shadow-xl flex items-center justify-between gap-3 text-xs"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-accent)',
          }}
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <Volume2 className="w-4 h-4 text-emerald-600 animate-pulse shrink-0" />
            <div className="min-w-0">
              <p className="font-bold truncate text-[11px]" style={{ color: 'var(--sc-ink)' }}>
                {audioCurrentText || (isAr ? 'جاري القراءة الصوتية...' : 'Reading aloud...')}
              </p>
              <div className="w-24 h-1 rounded-full bg-slate-200 mt-1 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-200"
                  style={{ width: `${audioProgress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onChangeAudioSpeed}
              className="px-2 py-1 rounded-lg border font-mono font-bold text-[10px]"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
                color: 'var(--sc-ink)',
              }}
            >
              {audioSpeed}x
            </button>

            {isAudioPaused ? (
              <button
                type="button"
                onClick={onResumeAudio}
                className="p-1.5 rounded-lg bg-emerald-600 text-white"
                title={isAr ? 'استئناف' : 'Resume'}
              >
                <Play className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onPauseAudio}
                className="p-1.5 rounded-lg bg-amber-600 text-white"
                title={isAr ? 'إيقاف مؤقت' : 'Pause'}
              >
                <Pause className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={onStopAudio}
              className="p-1.5 rounded-lg bg-rose-600 text-white"
              title={isAr ? 'إيقاف' : 'Stop'}
            >
              <Square className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Sleek Horizontal Scrollable Bottom Quick Bar */}
      <nav
        className="mobile-dock-surface border-t shadow-2xl px-2 pt-1.5 flex items-center gap-1 overflow-x-auto no-scrollbar snap-x"
        style={{
          backgroundColor: 'var(--sc-header-bg)',
          borderColor: 'var(--sc-border)',
          paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))',
        }}
        aria-label={isAr ? 'الشريط الأفقي السريع للهاتف' : 'Mobile Quick Horizontal Bar'}
      >
        {/* 0. Master Overview Home Shortcut */}
        {onSelectTab && (
          <button
            type="button"
            onClick={() => onSelectTab('master-overview')}
            className={baseBtnClass}
            style={{
              backgroundColor:
                currentTab === 'master-overview' ? 'var(--sc-accent-soft)' : 'transparent',
              color: currentTab === 'master-overview' ? 'var(--sc-accent)' : 'var(--sc-ink)',
            }}
          >
            <Compass
              className="w-4 h-4 mb-0.5 shrink-0"
              style={{ color: currentTab === 'master-overview' ? 'var(--sc-accent)' : 'var(--sc-accent-2)' }}
            />
            <span>{isAr ? 'الملخص' : 'Home'}</span>
          </button>
        )}

        {/* 0.5 Smart Study OS Shortcut */}
        {onSelectTab && (
          <button
            type="button"
            onClick={() => onSelectTab('smart-study-os')}
            className={baseBtnClass}
            style={{
              backgroundColor:
                currentTab === 'smart-study-os' ? 'var(--sc-accent-soft)' : 'transparent',
              color: currentTab === 'smart-study-os' ? 'var(--sc-accent)' : 'var(--sc-ink)',
            }}
          >
            <Target
              className="w-4 h-4 mb-0.5 shrink-0"
              style={{ color: currentTab === 'smart-study-os' ? 'var(--sc-accent)' : 'var(--sc-accent-2)' }}
            />
            <span>{isAr ? 'المذاكرة' : 'Study OS'}</span>
          </button>
        )}

        {/* 1. All 21 Modules Directory Sheet */}
        <button
          type="button"
          onClick={onOpenDirectory}
          className={baseBtnClass}
          style={{
            backgroundColor: 'var(--sc-surface-muted)',
            color: 'var(--sc-ink)',
            border: '1px solid var(--sc-border)',
          }}
        >
          <LayoutGrid className="w-4 h-4 mb-0.5 shrink-0" style={{ color: 'var(--sc-accent)' }} />
          <span>{isAr ? 'الفصول (21)' : 'All (21)'}</span>
        </button>

        {/* 2. AI Coach */}
        <button
          type="button"
          onClick={onOpenAiCoach}
          className={`${baseBtnClass} text-white shadow-xs`}
          style={{
            backgroundColor: 'var(--sc-accent)',
          }}
        >
          <Sparkles className="w-4 h-4 mb-0.5 shrink-0 text-amber-300" />
          <span>{isAr ? 'الشارح' : 'Coach'}</span>
        </button>

        {/* 3. Ads Legendary Direct Shortcut */}
        {onSelectTab && (
          <button
            type="button"
            onClick={() => onSelectTab('ads-legendary')}
            className={baseBtnClass}
            style={{
              backgroundColor:
                currentTab === 'ads-legendary' ? 'var(--sc-accent-soft)' : 'transparent',
              color: currentTab === 'ads-legendary' ? 'var(--sc-accent)' : 'var(--sc-ink)',
            }}
          >
            <Megaphone
              className="w-4 h-4 mb-0.5 shrink-0"
              style={{ color: currentTab === 'ads-legendary' ? 'var(--sc-accent)' : 'var(--sc-accent-2)' }}
            />
            <span>{isAr ? 'التسويق' : 'Ads Lab'}</span>
          </button>
        )}

        {/* 4. Hormozi Academy */}
        {onSelectTab && (
          <button
            type="button"
            onClick={() => onSelectTab('hormozi-academy')}
            className={baseBtnClass}
            style={{
              backgroundColor:
                currentTab === 'hormozi-academy' ? 'var(--sc-accent-soft)' : 'transparent',
              color: currentTab === 'hormozi-academy' ? 'var(--sc-accent)' : 'var(--sc-ink)',
            }}
          >
            <Crown className="w-4 h-4 mb-0.5 shrink-0 text-amber-500" />
            <span>{isAr ? 'هورموزي' : 'Hormozi'}</span>
          </button>
        )}

        {/* 5. Hormozi Videos (4) */}
        {onSelectTab && (
          <button
            type="button"
            onClick={() => onSelectTab('hormozi-videos-playbooks')}
            className={baseBtnClass}
            style={{
              backgroundColor:
                currentTab === 'hormozi-videos-playbooks' ? 'var(--sc-accent-soft)' : 'transparent',
              color:
                currentTab === 'hormozi-videos-playbooks' ? 'var(--sc-accent)' : 'var(--sc-ink)',
            }}
          >
            <PlayCircle
              className="w-4 h-4 mb-0.5 shrink-0"
              style={{ color: 'var(--sc-accent)' }}
            />
            <span>{isAr ? 'فيديوهات (4)' : 'Videos (4)'}</span>
          </button>
        )}

        {/* 6. Hormozi Books (6) */}
        {onSelectTab && (
          <button
            type="button"
            onClick={() => onSelectTab('hormozi-books')}
            className={baseBtnClass}
            style={{
              backgroundColor:
                currentTab === 'hormozi-books' ? 'var(--sc-accent-soft)' : 'transparent',
              color: currentTab === 'hormozi-books' ? 'var(--sc-accent)' : 'var(--sc-ink)',
            }}
          >
            <BookOpen className="w-4 h-4 mb-0.5 shrink-0 text-emerald-600" />
            <span>{isAr ? 'الكتب (6)' : 'Books (6)'}</span>
          </button>
        )}

        {/* 7. Favorites */}
        <button
          type="button"
          onClick={onOpenFavorites}
          className={`${baseBtnClass} relative`}
          style={{ color: 'var(--sc-ink)' }}
        >
          <Star className="w-4 h-4 mb-0.5 shrink-0 text-amber-500 fill-amber-400" />
          <span>{isAr ? 'المفضلة' : 'Saved'}</span>
          {favoritesCount > 0 && (
            <span
              className="absolute top-0.5 end-2 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-black text-white flex items-center justify-center shadow-xs"
              style={{ backgroundColor: 'var(--sc-accent)' }}
            >
              {favoritesCount}
            </span>
          )}
        </button>

        {/* 8. Audio Narration */}
        <button
          type="button"
          onClick={onToggleAudio}
          className={baseBtnClass}
          style={{ color: isAudioPlaying ? '#059669' : 'var(--sc-ink)' }}
        >
          <Headphones
            className={`w-4 h-4 mb-0.5 shrink-0 ${
              isAudioPlaying ? 'animate-bounce text-emerald-600' : ''
            }`}
          />
          <span>
            {isAr ? (isAudioPlaying ? 'يقرأ' : 'استمع') : isAudioPlaying ? 'Playing' : 'Audio'}
          </span>
        </button>

        {/* 9. Study Timer */}
        <button
          type="button"
          onClick={onOpenTimer}
          className={baseBtnClass}
          style={{ color: 'var(--sc-ink)' }}
        >
          <Timer className="w-4 h-4 mb-0.5 shrink-0" style={{ color: 'var(--sc-accent-2)' }} />
          <span>{isAr ? 'المؤقت' : 'Timer'}</span>
        </button>

        {/* 10. Executive Diploma */}
        {onOpenDiploma && (
          <button
            type="button"
            onClick={onOpenDiploma}
            className={baseBtnClass}
            style={{ color: 'var(--sc-accent)' }}
          >
            <Crown className="w-4 h-4 mb-0.5 shrink-0 text-amber-500" />
            <span>{isAr ? 'الشهادة' : 'Diploma'}</span>
          </button>
        )}

        {/* 11. High-Ticket Vault */}
        {onOpenVault && (
          <button
            type="button"
            onClick={onOpenVault}
            className={baseBtnClass}
            style={{ color: 'var(--sc-ink)' }}
          >
            <Briefcase className="w-4 h-4 mb-0.5 shrink-0 text-slate-500" />
            <span>{isAr ? 'العقود' : 'Vault'}</span>
          </button>
        )}

        {/* 12. Brand Kit */}
        {onOpenBrandKit && (
          <button
            type="button"
            onClick={onOpenBrandKit}
            className={baseBtnClass}
            style={{ color: 'var(--sc-ink)' }}
          >
            <Shield className="w-4 h-4 mb-0.5 shrink-0 text-amber-600" />
            <span>{isAr ? 'البراند' : 'Brand'}</span>
          </button>
        )}
      </nav>
    </div>
  );
};
