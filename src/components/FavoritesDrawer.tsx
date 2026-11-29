import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LastReadLocation, FavoriteItem } from '../hooks/useReadingTracker';
import {
  Bookmark,
  Star,
  Trash2,
  X,
  ExternalLink,
  Clock,
  Sparkles,
  BookmarkCheck,
  Check,
} from 'lucide-react';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'ar';
  favorites: FavoriteItem[];
  lastRead: LastReadLocation | null;
  onSelectModule: (moduleId: string, scrollY?: number) => void;
  onRemoveFavorite: (id: string) => void;
  onClearAll: () => void;
  onSaveCurrentLocation: () => void;
  currentModuleName: string;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  favorites,
  lastRead,
  onSelectModule,
  onRemoveFavorite,
  onClearAll,
  onSaveCurrentLocation,
  currentModuleName,
}) => {
  const isAr = lang === 'ar';
  const [filter, setFilter] = useState<'all' | 'recent'>('all');
  const [justSavedNotice, setJustSavedNotice] = useState(false);

  const handleSaveHere = () => {
    onSaveCurrentLocation();
    setJustSavedNotice(true);
    setTimeout(() => setJustSavedNotice(false), 2400);
  };

  const displayedFavorites = filter === 'recent' ? favorites.slice(0, 5) : favorites;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden no-print">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
          />

          {/* Drawer Slide-Over */}
          <motion.div
            initial={{ x: isAr ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isAr ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className={`absolute top-0 bottom-0 ${
              isAr ? 'left-0' : 'right-0'
            } w-full max-w-md border-s flex flex-col shadow-2xl`}
            style={{
              backgroundColor: 'var(--sc-surface)',
              borderColor: 'var(--sc-border)',
              color: 'var(--sc-ink)',
            }}
          >
            {/* Header */}
            <div
              className="px-6 py-5 border-b flex items-center justify-between gap-4"
              style={{ borderColor: 'var(--sc-border)' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-bold"
                  style={{
                    backgroundColor: 'var(--sc-accent-soft)',
                    color: 'var(--sc-accent)',
                  }}
                >
                  <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                </div>
                <div>
                  <h2 className="text-base font-black tracking-tight" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'المفضلة وعلامات القراءة' : 'Favorites & Bookmarks'}
                  </h2>
                  <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                    {isAr
                      ? `${favorites.length} عناصر محفوظة في ذاكرة جهازك`
                      : `${favorites.length} saved items stored in local device`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl border transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                  color: 'var(--sc-ink)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Card 1: Last Read Position (Where User Stopped) */}
              <div
                className="rounded-2xl border p-4.5 space-y-3 relative overflow-hidden"
                style={{
                  backgroundColor: 'var(--sc-surface-muted)',
                  borderColor: 'var(--sc-border)',
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wide" style={{ color: 'var(--sc-accent)' }}>
                    <BookmarkCheck className="w-4 h-4" />
                    <span>{isAr ? 'آخر مكان توقفت عنده في القراءة' : 'LAST STOPPED READING POSITION'}</span>
                  </div>
                  {lastRead && (
                    <span className="text-[11px] font-bold text-amber-600 tabular-nums">
                      {lastRead.scrollPercent}% {isAr ? 'مُنجز' : 'read'}
                    </span>
                  )}
                </div>

                {lastRead ? (
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                        {isAr ? lastRead.titleAr : lastRead.titleEn}
                      </h3>
                      <p className="text-xs flex items-center gap-1 mt-0.5" style={{ color: 'var(--sc-ink-muted)' }}>
                        <Clock className="w-3.5 h-3.5" />
                        <span>
                          {new Date(lastRead.timestamp).toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
                            weekday: 'short',
                            hour: 'numeric',
                            minute: 'numeric',
                          })}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectModule(lastRead.moduleId, lastRead.scrollY);
                          onClose();
                        }}
                        className="flex-1 py-2.5 px-4 rounded-xl text-xs font-extrabold text-white flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-transform hover:scale-[1.02]"
                        style={{ backgroundColor: 'var(--sc-accent)' }}
                      >
                        <span>{isAr ? 'استكمل القراءة من هنا فوراً' : 'Resume Reading From Here'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={handleSaveHere}
                        title={isAr ? 'تحديث مكان القراءة الآن' : 'Bookmark current view'}
                        className="py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer transition-colors"
                        style={{
                          backgroundColor: 'var(--sc-surface)',
                          borderColor: 'var(--sc-border)',
                          color: 'var(--sc-ink)',
                        }}
                      >
                        {justSavedNotice ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                      {isAr
                        ? `أنت الآن في فصل "${currentModuleName}". احفظ مكانك للرجوع إليه بضغطة زر.`
                        : `You are currently in "${currentModuleName}". Bookmark your position now to resume easily.`}
                    </p>
                    <button
                      type="button"
                      onClick={handleSaveHere}
                      className="w-full py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--sc-surface)',
                        borderColor: 'var(--sc-border)',
                        color: 'var(--sc-ink)',
                      }}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>{isAr ? 'احفظ مكاني الحالي الآن' : 'Bookmark Current Place'}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Favorites Filter & Actions */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 p-1 rounded-xl border text-xs" style={{ borderColor: 'var(--sc-border)' }}>
                    <button
                      type="button"
                      onClick={() => setFilter('all')}
                      className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                        filter === 'all' ? 'text-white' : ''
                      }`}
                      style={{
                        backgroundColor: filter === 'all' ? 'var(--sc-accent)' : 'transparent',
                        color: filter === 'all' ? '#FFFFFF' : 'var(--sc-ink-muted)',
                      }}
                    >
                      {isAr ? `الكل (${favorites.length})` : `All (${favorites.length})`}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFilter('recent')}
                      className={`px-3 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                        filter === 'recent' ? 'text-white' : ''
                      }`}
                      style={{
                        backgroundColor: filter === 'recent' ? 'var(--sc-accent)' : 'transparent',
                        color: filter === 'recent' ? '#FFFFFF' : 'var(--sc-ink-muted)',
                      }}
                    >
                      {isAr ? 'الأحدث' : 'Recent'}
                    </button>
                  </div>

                  {favorites.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(isAr ? 'هل تريد مسح كل المفضلة المحفوظة؟' : 'Clear all saved favorites?')) {
                          onClearAll();
                        }
                      }}
                      className="text-[11px] font-bold text-rose-600 hover:text-rose-700 cursor-pointer flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{isAr ? 'مسح الكل' : 'Clear all'}</span>
                    </button>
                  )}
                </div>

                {/* Favorites List */}
                {displayedFavorites.length === 0 ? (
                  <div
                    className="rounded-2xl border border-dashed p-8 text-center space-y-2.5"
                    style={{
                      borderColor: 'var(--sc-border)',
                      backgroundColor: 'var(--sc-surface-muted)',
                    }}
                  >
                    <div
                      className="w-10 h-10 mx-auto rounded-full flex items-center justify-center font-bold"
                      style={{
                        backgroundColor: 'var(--sc-accent-soft)',
                        color: 'var(--sc-accent)',
                      }}
                    >
                      <Sparkles className="w-5 h-5 text-amber-500" />
                    </div>
                    <p className="text-xs font-bold" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? 'لم تضف أجزاء إلى المفضلة بعد' : 'No favorites added yet'}
                    </p>
                    <p className="text-[11px] leading-relaxed max-w-xs mx-auto" style={{ color: 'var(--sc-ink-muted)' }}>
                      {isAr
                        ? 'اضغط على زر النجمة ⭐ في بطاقة أي فصل أو قسم لحفظه هنا والرجوع إليه بسرعة فائقة في أي وقت.'
                        : 'Tap the star icon ⭐ on any chapter or card to bookmark it here for instant one-tap review.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {displayedFavorites.map((fav) => (
                      <div
                        key={fav.id}
                        className="rounded-xl border p-3.5 flex items-start justify-between gap-3 transition-colors hover:shadow-xs"
                        style={{
                          backgroundColor: 'var(--sc-surface)',
                          borderColor: 'var(--sc-border)',
                        }}
                      >
                        <div
                          className="flex-1 cursor-pointer min-w-0"
                          onClick={() => {
                            onSelectModule(fav.moduleId);
                            onClose();
                          }}
                        >
                          <div className="flex items-center gap-1.5 text-[11px] font-bold" style={{ color: 'var(--sc-accent)' }}>
                            <Star className="w-3 h-3 fill-amber-400 text-amber-500 shrink-0" />
                            <span className="truncate">{isAr ? fav.categoryAr || 'فصل محفوظ' : fav.categoryEn || 'Saved Chapter'}</span>
                          </div>

                          <h4 className="text-xs font-black mt-1 leading-snug truncate" style={{ color: 'var(--sc-ink)' }}>
                            {isAr ? fav.titleAr : fav.titleEn}
                          </h4>

                          {fav.snippet && (
                            <p className="text-[11px] mt-1 line-clamp-2" style={{ color: 'var(--sc-ink-muted)' }}>
                              {fav.snippet}
                            </p>
                          )}

                          <span className="text-[10px] block mt-1.5" style={{ color: 'var(--sc-ink-muted)' }}>
                            {new Date(fav.timestamp).toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: 'numeric',
                              minute: 'numeric',
                            })}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0 pt-0.5">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectModule(fav.moduleId);
                              onClose();
                            }}
                            className="p-1.5 rounded-lg border cursor-pointer hover:bg-slate-100 transition-colors"
                            style={{ borderColor: 'var(--sc-border)' }}
                            title={isAr ? 'فتح' : 'Open'}
                          >
                            <ExternalLink className="w-3.5 h-3.5" style={{ color: 'var(--sc-accent)' }} />
                          </button>

                          <button
                            type="button"
                            onClick={() => onRemoveFavorite(fav.id)}
                            className="p-1.5 rounded-lg border text-rose-500 hover:bg-rose-50 hover:border-rose-200 cursor-pointer transition-colors"
                            style={{ borderColor: 'var(--sc-border)' }}
                            title={isAr ? 'حذف من المفضلة' : 'Remove'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer Quick Action */}
            <div
              className="p-4 border-t flex items-center justify-between text-xs"
              style={{
                backgroundColor: 'var(--sc-surface-muted)',
                borderColor: 'var(--sc-border)',
              }}
            >
              <span style={{ color: 'var(--sc-ink-muted)' }}>
                {isAr ? 'الحفظ تلقائي في متصفحك' : 'Auto-saved in your local browser'}
              </span>
              <button
                type="button"
                onClick={handleSaveHere}
                className="px-3 py-1.5 rounded-lg font-black text-white flex items-center gap-1 cursor-pointer shadow-xs"
                style={{ backgroundColor: 'var(--sc-accent)' }}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{isAr ? 'احفظ صفحة اليوم' : 'Bookmark Page'}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
