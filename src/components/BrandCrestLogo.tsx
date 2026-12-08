import React, { useId } from 'react';
import { Language } from '../types';
import { BRAND_CORE } from '../data/brandIdentityData';

export type CrestSurface = 'royal' | 'gold-foil' | 'mono-dark' | 'mono-light';
export type CrestVariant = 'emblem' | 'horizontal' | 'stacked';

interface BrandCrestLogoProps {
  variant?: CrestVariant;
  surface?: CrestSurface;
  size?: number;
  lang?: Language;
  className?: string;
}

interface CrestPalette {
  shieldFill: string;
  shieldFillEnd: string;
  shieldStroke: string;
  innerStroke: string;
  innerOpacity: number;
  goldLight: string;
  goldMid: string;
  goldDark: string;
  emeraldFill: string;
  emeraldStroke: string;
  wordmarkInk: string;
  subInk: string;
}

export function getCrestPalette(surface: CrestSurface): CrestPalette {
  switch (surface) {
    case 'gold-foil':
      return {
        shieldFill: '#091829',
        shieldFillEnd: '#102A45',
        shieldStroke: '#EAB308',
        innerStroke: '#FDE68A',
        innerOpacity: 0.45,
        goldLight: '#FEF08A',
        goldMid: '#EAB308',
        goldDark: '#A16207',
        emeraldFill: '#047857',
        emeraldStroke: '#FEF9C3',
        wordmarkInk: '#FAF8F3',
        subInk: '#FDE68A',
      };
    case 'mono-light':
      return {
        shieldFill: 'rgba(255,255,255,0.12)',
        shieldFillEnd: 'rgba(255,255,255,0.04)',
        shieldStroke: '#FFFFFF',
        innerStroke: '#FFFFFF',
        innerOpacity: 0.35,
        goldLight: '#FFFFFF',
        goldMid: '#F8FAFC',
        goldDark: '#E2E8F0',
        emeraldFill: '#FFFFFF',
        emeraldStroke: '#047857',
        wordmarkInk: '#FFFFFF',
        subInk: 'rgba(255,255,255,0.82)',
      };
    case 'mono-dark':
      return {
        shieldFill: '#0B1F33',
        shieldFillEnd: '#0B1F33',
        shieldStroke: '#0B1F33',
        innerStroke: '#FFFFFF',
        innerOpacity: 0.25,
        goldLight: '#FFFFFF',
        goldMid: '#F1F5F9',
        goldDark: '#CBD5E1',
        emeraldFill: '#0B1F33',
        emeraldStroke: '#FFFFFF',
        wordmarkInk: '#0B1F33',
        subInk: '#475569',
      };
    case 'royal':
    default:
      return {
        shieldFill: '#0B1F33',
        shieldFillEnd: '#064E3B',
        shieldStroke: '#C89B3C',
        innerStroke: '#C89B3C',
        innerOpacity: 0.42,
        goldLight: '#F6D57A',
        goldMid: '#C89B3C',
        goldDark: '#9A6E18',
        emeraldFill: '#047857',
        emeraldStroke: '#FAF8F3',
        wordmarkInk: '#0B1F33',
        subInk: '#047857',
      };
  }
}

export const BrandCrestLogo: React.FC<BrandCrestLogoProps> = ({
  variant = 'emblem',
  surface = 'royal',
  size = 36,
  lang = 'en',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const pal = getCrestPalette(surface);
  const isAr = lang === 'ar';

  const shieldGradId = `apx-shield-${uid}`;
  const goldGradId = `apx-gold-${uid}`;

  const renderEmblem = (px: number) => (
    <svg
      width={px}
      height={px}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={shieldGradId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={pal.shieldFill} />
          <stop offset="100%" stopColor={pal.shieldFillEnd} />
        </linearGradient>
        <linearGradient id={goldGradId} x1="16" y1="8" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={pal.goldLight} />
          <stop offset="50%" stopColor={pal.goldMid} />
          <stop offset="100%" stopColor={pal.goldDark} />
        </linearGradient>
      </defs>

      {/* Sovereign Faceted Shield */}
      <path
        d="M32 5L54 12.5V30.5C54 44.5 44.6 54.4 32 59.5C19.4 54.4 10 44.5 10 30.5V12.5L32 5Z"
        fill={`url(#${shieldGradId})`}
        stroke={pal.shieldStroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Inner Architectural Chamfer */}
      <path
        d="M32 9.5L49.5 15.5V30.2C49.5 41.6 41.9 49.8 32 54.2C22.1 49.8 14.5 41.6 14.5 30.2V15.5L32 9.5Z"
        stroke={pal.innerStroke}
        strokeOpacity={pal.innerOpacity}
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* 3-Point Royal Crown */}
      <path
        d="M23.5 22.5L25.5 16L29.5 19.5L32 14L34.5 19.5L38.5 16L40.5 22.5H23.5Z"
        fill={`url(#${goldGradId})`}
      />

      {/* Ascending Peregrine Falcon Wings & Apex Spear */}
      <path
        d="M19 28.5C23 26.8 26.8 29.2 29.6 34.4L32 25.5L34.4 34.4C37.2 29.2 41 26.8 45 28.5C41.8 35.8 37.8 40.4 32 47.5C26.2 40.4 22.2 35.8 19 28.5Z"
        fill={`url(#${goldGradId})`}
      />

      {/* Emerald Sovereignty Prism */}
      <path
        d="M32 34.5L35 38.8L32 43L29 38.8L32 34.5Z"
        fill={pal.emeraldFill}
        stroke={pal.emeraldStroke}
        strokeWidth="0.9"
      />
    </svg>
  );

  if (variant === 'emblem') {
    return <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>{renderEmblem(size)}</span>;
  }

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center gap-2 ${className}`}>
        {renderEmblem(size)}
        <div className="space-y-0.5">
          <p className="font-black tracking-tight text-base leading-none" style={{ color: pal.wordmarkInk }}>
            {isAr ? BRAND_CORE.brandAr : BRAND_CORE.brandEn}
          </p>
          <p className="text-[10px] font-bold tracking-wider uppercase" style={{ color: pal.subInk }}>
            {isAr ? BRAND_CORE.shortTagAr : BRAND_CORE.shortTagEn}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {renderEmblem(size)}
      <div className="flex flex-col leading-none">
        <span className="font-black tracking-tight text-base whitespace-nowrap" style={{ color: pal.wordmarkInk }}>
          {isAr ? BRAND_CORE.brandAr : BRAND_CORE.brandEn}
        </span>
        <span className="text-[10px] font-bold tracking-wider uppercase whitespace-nowrap mt-0.5" style={{ color: pal.subInk }}>
          {isAr ? BRAND_CORE.shortTagAr : BRAND_CORE.shortTagEn}
        </span>
      </div>
    </div>
  );
};

/**
 * Pure standalone SVG markup builder for crisp `.svg` and high-DPI `.png` downloads
 * as well as live browser SVG Data-URI favicons.
 */
export function buildBrandCrestSvgMarkup(options?: {
  surface?: CrestSurface;
  variant?: CrestVariant;
  lang?: Language;
  pixelSize?: number;
}): string {
  const surface = options?.surface ?? 'royal';
  const variant = options?.variant ?? 'emblem';
  const lang = options?.lang ?? 'en';
  const pixelSize = options?.pixelSize ?? 512;
  const pal = getCrestPalette(surface);
  const isAr = lang === 'ar';

  const emblemShapes = `
    <defs>
      <linearGradient id="shieldG" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="${pal.shieldFill}" />
        <stop offset="100%" stop-color="${pal.shieldFillEnd}" />
      </linearGradient>
      <linearGradient id="goldG" x1="16" y1="8" x2="48" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="${pal.goldLight}" />
        <stop offset="50%" stop-color="${pal.goldMid}" />
        <stop offset="100%" stop-color="${pal.goldDark}" />
      </linearGradient>
    </defs>
    <path d="M32 5L54 12.5V30.5C54 44.5 44.6 54.4 32 59.5C19.4 54.4 10 44.5 10 30.5V12.5L32 5Z" fill="url(#shieldG)" stroke="${pal.shieldStroke}" stroke-width="2.5" stroke-linejoin="round" />
    <path d="M32 9.5L49.5 15.5V30.2C49.5 41.6 41.9 49.8 32 54.2C22.1 49.8 14.5 41.6 14.5 30.2V15.5L32 9.5Z" stroke="${pal.innerStroke}" stroke-opacity="${pal.innerOpacity}" stroke-width="1" stroke-linejoin="round" />
    <path d="M23.5 22.5L25.5 16L29.5 19.5L32 14L34.5 19.5L38.5 16L40.5 22.5H23.5Z" fill="url(#goldG)" />
    <path d="M19 28.5C23 26.8 26.8 29.2 29.6 34.4L32 25.5L34.4 34.4C37.2 29.2 41 26.8 45 28.5C41.8 35.8 37.8 40.4 32 47.5C26.2 40.4 22.2 35.8 19 28.5Z" fill="url(#goldG)" />
    <path d="M32 34.5L35 38.8L32 43L29 38.8L32 34.5Z" fill="${pal.emeraldFill}" stroke="${pal.emeraldStroke}" stroke-width="0.9" />
  `;

  if (variant === 'emblem') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${pixelSize}" height="${pixelSize}" viewBox="0 0 64 64" fill="none">${emblemShapes}</svg>`;
  }

  const brandName = isAr ? BRAND_CORE.brandAr : BRAND_CORE.brandEn;
  const subLabel = isAr ? BRAND_CORE.shortTagAr : BRAND_CORE.shortTagEn;

  if (variant === 'stacked') {
    const height = Math.round(pixelSize * 1.15);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${pixelSize}" height="${height}" viewBox="0 0 240 276" fill="none">
      <g transform="translate(56, 16) scale(2)">
        ${emblemShapes}
      </g>
      <text x="120" y="190" text-anchor="middle" font-family="'DM Sans', 'IBM Plex Sans Arabic', system-ui, sans-serif" font-size="28" font-weight="800" fill="${pal.wordmarkInk}">${brandName}</text>
      <text x="120" y="220" text-anchor="middle" font-family="'DM Sans', 'IBM Plex Sans Arabic', system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="1.2" fill="${pal.subInk}">${subLabel}</text>
    </svg>`;
  }

  // Horizontal lockup
  const width = Math.round(pixelSize * 2.8);
  const height = Math.round(pixelSize * 0.72);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 360 92" fill="none">
    <g transform="translate(10, 14) scale(1)">
      ${emblemShapes}
    </g>
    <text x="86" y="45" font-family="'DM Sans', 'IBM Plex Sans Arabic', system-ui, sans-serif" font-size="26" font-weight="800" fill="${pal.wordmarkInk}">${brandName}</text>
    <text x="86" y="68" font-family="'DM Sans', 'IBM Plex Sans Arabic', system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="1" fill="${pal.subInk}">${subLabel}</text>
  </svg>`;
}

export function triggerSvgDownload(filename: string, svgMarkup: string): void {
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function triggerPngDownloadFromSvg(
  filename: string,
  svgMarkup: string,
  outWidth = 2048,
  outHeight = 2048,
  backgroundFill?: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = outWidth;
      canvas.height = outHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error('Canvas 2D context unavailable'));
        return;
      }
      if (backgroundFill) {
        ctx.fillStyle = backgroundFill;
        ctx.fillRect(0, 0, outWidth, outHeight);
      }
      ctx.drawImage(img, 0, 0, outWidth, outHeight);
      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) {
          reject(new Error('Failed to render PNG blob'));
          return;
        }
        const pngUrl = URL.createObjectURL(pngBlob);
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
        resolve();
      }, 'image/png');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to decode SVG for PNG export'));
    };
    img.src = url;
  });
}

export function updateDynamicFavicon(surface: CrestSurface = 'royal'): void {
  if (typeof document === 'undefined') return;
  const svg = buildBrandCrestSvgMarkup({ surface, variant: 'emblem', pixelSize: 64 });
  const encoded = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = 'image/svg+xml';
  link.href = encoded;
}
