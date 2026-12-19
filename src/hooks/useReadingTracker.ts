import { useCallback, useEffect, useRef, useState } from 'react';

export interface LastReadLocation {
  moduleId: string;
  scrollY: number;
  scrollPercent: number;
  titleEn: string;
  titleAr: string;
  timestamp: number;
}

export interface FavoriteItem {
  id: string;
  moduleId: string;
  titleEn: string;
  titleAr: string;
  categoryEn?: string;
  categoryAr?: string;
  snippet?: string;
  timestamp: number;
}

const LAST_READ_KEY = 'sc_last_read_location_v2';
const FAVORITES_KEY = 'sc_favorites_list_v2';

export function useReadingTracker(currentTab: string, currentTitle: { en: string; ar: string }) {
  // Last read location loaded from localStorage
  const [lastRead, setLastRead] = useState<LastReadLocation | null>(() => {
    try {
      const raw = localStorage.getItem(LAST_READ_KEY);
      return raw ? (JSON.parse(raw) as LastReadLocation) : null;
    } catch {
      return null;
    }
  });

  const lastCommittedRef = useRef<{ moduleId: string; scrollPercent: number }>({
    moduleId: lastRead?.moduleId || '',
    scrollPercent: lastRead?.scrollPercent || 0,
  });

  // Track if we should show the "Resume Reading" prompt on initial visit
  const [showResumeBanner, setShowResumeBanner] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(LAST_READ_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw) as LastReadLocation;
      // Show only if saved previously and not more than 30 days old
      const ageHours = (Date.now() - parsed.timestamp) / (1000 * 60 * 60);
      return ageHours < 24 * 30 && parsed.scrollPercent > 2;
    } catch {
      return false;
    }
  });

  // Favorites list
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      return raw ? (JSON.parse(raw) as FavoriteItem[]) : [];
    } catch {
      return [];
    }
  });

  // Save current position quietly via rAF + debounce without triggering App re-renders on every scroll tick
  useEffect(() => {
    let timeoutId = 0;
    let rafId = 0;

    const persistPosition = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent =
        docHeight > 0 ? Math.min(100, Math.round((scrollY / docHeight) * 100)) : 0;

      const loc: LastReadLocation = {
        moduleId: currentTab,
        scrollY,
        scrollPercent,
        titleEn: currentTitle.en,
        titleAr: currentTitle.ar,
        timestamp: Date.now(),
      };

      try {
        localStorage.setItem(LAST_READ_KEY, JSON.stringify(loc));
      } catch {
        // ignore storage quota errors
      }

      // Only trigger React state update when module changes or progress moves >= 5%
      const prev = lastCommittedRef.current;
      if (prev.moduleId !== currentTab || Math.abs(prev.scrollPercent - scrollPercent) >= 5) {
        lastCommittedRef.current = { moduleId: currentTab, scrollPercent };
        setLastRead(loc);
      }
    };

    const handleScroll = () => {
      if (timeoutId) window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(persistPosition);
      }, 650);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [currentTab, currentTitle.en, currentTitle.ar]);

  // Save explicit bookmark right now
  const saveCurrentBookmark = useCallback(() => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? Math.min(100, Math.round((scrollY / docHeight) * 100)) : 0;

    const loc: LastReadLocation = {
      moduleId: currentTab,
      scrollY,
      scrollPercent,
      titleEn: currentTitle.en,
      titleAr: currentTitle.ar,
      timestamp: Date.now(),
    };

    setLastRead(loc);
    try {
      localStorage.setItem(LAST_READ_KEY, JSON.stringify(loc));
    } catch {
      // ignore
    }
    return loc;
  }, [currentTab, currentTitle]);

  // Check if an item is favorited
  const isFavorite = useCallback(
    (id: string) => {
      return favorites.some((f) => f.id === id);
    },
    [favorites]
  );

  // Toggle favorite on/off
  const toggleFavorite = useCallback(
    (item: Omit<FavoriteItem, 'timestamp'>) => {
      setFavorites((prev) => {
        const exists = prev.some((f) => f.id === item.id);
        let next: FavoriteItem[];
        if (exists) {
          next = prev.filter((f) => f.id !== item.id);
        } else {
          next = [{ ...item, timestamp: Date.now() }, ...prev];
        }
        try {
          localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const removeFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.filter((f) => f.id !== id);
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const clearAllFavorites = useCallback(() => {
    setFavorites([]);
    try {
      localStorage.removeItem(FAVORITES_KEY);
    } catch {
      // ignore
    }
  }, []);

  return {
    lastRead,
    showResumeBanner,
    dismissResumeBanner: () => setShowResumeBanner(false),
    saveCurrentBookmark,
    favorites,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    clearAllFavorites,
  };
}
