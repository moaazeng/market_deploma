import { useEffect, useState } from 'react';

export type AwardThemeId =
  | 'apex-royal'
  | 'lumen-dawn'
  | 'krung-sunset'
  | 'mossline-oasis'
  | 'melli-lilac'
  | 'lauberhorn-gold';

export interface WebGLFogPalette {
  fogA: [number, number, number];
  fogB: [number, number, number];
  glow: [number, number, number];
  rayStrength: number;
}

export interface AwardThemeMeta {
  id: AwardThemeId;
  nameEn: string;
  nameAr: string;
  pedigreeEn: string;
  pedigreeAr: string;
  swatches: [string, string, string];
  webgl: WebGLFogPalette;
}

export const AWARD_THEMES: AwardThemeMeta[] = [
  {
    id: 'apex-royal',
    nameEn: 'Apex Royal Sovereignty',
    nameAr: 'ذروة الملكية السيادية',
    pedigreeEn: 'ApexCloser™ Signature · Sovereign Navy, Deep Emerald & 24K Gold over Ivory',
    pedigreeAr: 'هوية أبكس كلوزر الرسمية · كحلي السيادة والزمرد والذهب الملكي فوق العاجي',
    swatches: ['#0B1F33', '#047857', '#C89B3C'],
    webgl: {
      fogA: [0.98, 0.96, 0.90],
      fogB: [0.85, 0.92, 0.89],
      glow: [0.85, 0.68, 0.28],
      rayStrength: 0.21,
    },
  },
  {
    id: 'lumen-dawn',
    nameEn: 'Lumen Dawn Sky',
    nameAr: 'شروق لومين السماوي',
    pedigreeEn: 'Lumen Roof × Swiss Daylight · Crisp sky azure & sunlit gold clarity',
    pedigreeAr: 'لومين السماوي · سماء صافية وأشعة ذهبية دافئة تفتح النفس للمذاكرة',
    swatches: ['#EAF2FB', '#0284C7', '#F59E0B'],
    webgl: {
      fogA: [0.97, 0.94, 0.87],
      fogB: [0.80, 0.88, 0.96],
      glow: [0.98, 0.78, 0.38],
      rayStrength: 0.22,
    },
  },
  {
    id: 'krung-sunset',
    nameEn: 'Krung Bangkok Sunset',
    nameAr: 'شفق بانكوك الدافئ',
    pedigreeEn: 'Krung Travel × Sunset Peach · Warm rose-gold clouds & espresso ink',
    pedigreeAr: 'كرونج ترافل · خوخ الشفق الدافئ مع سحب وردية وراحة كاملة للعين',
    swatches: ['#FCE2D2', '#EA580C', '#E11D48'],
    webgl: {
      fogA: [0.99, 0.90, 0.84],
      fogB: [0.95, 0.78, 0.72],
      glow: [0.98, 0.54, 0.34],
      rayStrength: 0.20,
    },
  },
  {
    id: 'mossline-oasis',
    nameEn: 'Mossline Botanical',
    nameAr: 'واحة موسلاين الخضراء',
    pedigreeEn: 'Mossline Island × Botanical Mist · Living emerald & bright lime energy',
    pedigreeAr: 'موسلاين · ضباب عشبي ناعم مع أخضر زمردي يرفع التركيز العصبي',
    swatches: ['#E2EFE6', '#059669', '#84CC16'],
    webgl: {
      fogA: [0.93, 0.97, 0.93],
      fogB: [0.77, 0.87, 0.81],
      glow: [0.68, 0.90, 0.36],
      rayStrength: 0.19,
    },
  },
  {
    id: 'melli-lilac',
    nameEn: 'Melli 3D Lavender',
    nameAr: 'ليلاك ميلي الإبداعي',
    pedigreeEn: 'Melli 3D Studio × Luminous Bokeh · Soft electric lavender & royal violet',
    pedigreeAr: 'ميلي ثلاثي الأبعاد · ليلاك مشرق وبنفسجي ملكي يحفز الإبداع والحفظ',
    swatches: ['#EAE3FC', '#6D28D9', '#C026D3'],
    webgl: {
      fogA: [0.95, 0.93, 0.99],
      fogB: [0.83, 0.79, 0.96],
      glow: [0.76, 0.56, 0.98],
      rayStrength: 0.21,
    },
  },
  {
    id: 'lauberhorn-gold',
    nameEn: 'Lauberhorn Alpine Gold',
    nameAr: 'ذهب جبال الألب الدافئ',
    pedigreeEn: 'Lauberhorn Ridge × Monocle · Warm Swiss cream, amber & glacier teal',
    pedigreeAr: 'لاوبرهورن السويسري · كريمي دافئ وذهب الألب وتيل جليدي فخم',
    swatches: ['#F4ECE0', '#D97706', '#0F766E'],
    webgl: {
      fogA: [0.98, 0.95, 0.88],
      fogB: [0.88, 0.84, 0.76],
      glow: [0.96, 0.72, 0.25],
      rayStrength: 0.22,
    },
  },
];

const THEME_STORAGE_KEY = 'sc_award_theme_v2';

export function useThemePalette() {
  const [themeId, setThemeId] = useState<AwardThemeId>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as AwardThemeId | null;
      if (saved && AWARD_THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // ignore cleanly
    }
    return 'apex-royal';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeId);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch {
      // ignore
    }
  }, [themeId]);

  const activeTheme = AWARD_THEMES.find((t) => t.id === themeId) || AWARD_THEMES[0];

  return {
    themeId,
    setThemeId,
    activeTheme,
    themes: AWARD_THEMES,
  };
}
