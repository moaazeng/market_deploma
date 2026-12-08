import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Download,
  Copy,
  Check,
  Palette,
  Type,
  Megaphone,
  Share2,
  Shield,
  Mail,
  Sparkles,
} from 'lucide-react';
import { Language } from '../types';
import {
  BRAND_COLOR_TOKENS,
  BRAND_COMMERCIAL_HOOKS,
  BRAND_CORE,
  BRAND_LOGO_SPECS,
  BRAND_TYPOGRAPHY_SPECIMENS,
} from '../data/brandIdentityData';
import {
  BrandCrestLogo,
  CrestSurface,
  CrestVariant,
  buildBrandCrestSvgMarkup,
  triggerPngDownloadFromSvg,
  triggerSvgDownload,
} from './BrandCrestLogo';

interface BrandKitModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onApplyRoyalTheme?: () => void;
}

type StudioTab = 'logos' | 'palette' | 'messaging' | 'social';
type CoverPreset = 'linkedin' | 'youtube' | 'og' | 'avatar';

const COVER_DIMENSIONS: Record<CoverPreset, { w: number; h: number; labelEn: string; labelAr: string }> = {
  linkedin: { w: 1500, h: 500, labelEn: 'LinkedIn Banner (1500×500)', labelAr: 'غلاف لينكدإن (1500×500)' },
  youtube: { w: 1920, h: 1080, labelEn: 'YouTube / Slide Cover (16:9)', labelAr: 'غلاف يوتيوب وعرض (1920×1080)' },
  og: { w: 1200, h: 630, labelEn: 'X / Social Share Card (1200×630)', labelAr: 'بطاقة مشاركة إكس (1200×630)' },
  avatar: { w: 1024, h: 1024, labelEn: 'Profile Emblem (1024×1024)', labelAr: 'أيقونة بروفايل مربعة (1024×1024)' },
};

function drawCrestOnCanvas(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number
) {
  ctx.save();
  ctx.translate(cx - 32 * scale, cy - 32 * scale);
  ctx.scale(scale, scale);

  // Shield Gradient
  const shieldGrad = ctx.createLinearGradient(8, 6, 56, 58);
  shieldGrad.addColorStop(0, '#091829');
  shieldGrad.addColorStop(1, '#064E3B');

  const goldGrad = ctx.createLinearGradient(16, 8, 48, 52);
  goldGrad.addColorStop(0, '#FEF08A');
  goldGrad.addColorStop(0.5, '#C89B3C');
  goldGrad.addColorStop(1, '#9A6E18');

  // Sovereign Shield Path
  ctx.beginPath();
  ctx.moveTo(32, 5);
  ctx.lineTo(54, 12.5);
  ctx.lineTo(54, 30.5);
  ctx.bezierCurveTo(54, 44.5, 44.6, 54.4, 32, 59.5);
  ctx.bezierCurveTo(19.4, 54.4, 10, 44.5, 10, 30.5);
  ctx.lineTo(10, 12.5);
  ctx.closePath();
  ctx.fillStyle = shieldGrad;
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#C89B3C';
  ctx.stroke();

  // Inner Chamfer
  ctx.beginPath();
  ctx.moveTo(32, 9.5);
  ctx.lineTo(49.5, 15.5);
  ctx.lineTo(49.5, 30.2);
  ctx.bezierCurveTo(49.5, 41.6, 41.9, 49.8, 32, 54.2);
  ctx.bezierCurveTo(22.1, 49.8, 14.5, 41.6, 14.5, 30.2);
  ctx.lineTo(14.5, 15.5);
  ctx.closePath();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(200, 155, 60, 0.48)';
  ctx.stroke();

  // 3-Point Royal Crown
  ctx.beginPath();
  ctx.moveTo(23.5, 22.5);
  ctx.lineTo(25.5, 16);
  ctx.lineTo(29.5, 19.5);
  ctx.lineTo(32, 14);
  ctx.lineTo(34.5, 19.5);
  ctx.lineTo(38.5, 16);
  ctx.lineTo(40.5, 22.5);
  ctx.closePath();
  ctx.fillStyle = goldGrad;
  ctx.fill();

  // Falcon Wings & Spear
  ctx.beginPath();
  ctx.moveTo(19, 28.5);
  ctx.bezierCurveTo(23, 26.8, 26.8, 29.2, 29.6, 34.4);
  ctx.lineTo(32, 25.5);
  ctx.lineTo(34.4, 34.4);
  ctx.bezierCurveTo(37.2, 29.2, 41, 26.8, 45, 28.5);
  ctx.bezierCurveTo(41.8, 35.8, 37.8, 40.4, 32, 47.5);
  ctx.bezierCurveTo(26.2, 40.4, 22.2, 35.8, 19, 28.5);
  ctx.closePath();
  ctx.fillStyle = goldGrad;
  ctx.fill();

  // Emerald Prism Core
  ctx.beginPath();
  ctx.moveTo(32, 34.5);
  ctx.lineTo(35, 38.8);
  ctx.lineTo(32, 43);
  ctx.lineTo(29, 38.8);
  ctx.closePath();
  ctx.fillStyle = '#047857';
  ctx.fill();
  ctx.lineWidth = 0.9;
  ctx.strokeStyle = '#FAF8F3';
  ctx.stroke();

  ctx.restore();
}

export const BrandKitModal: React.FC<BrandKitModalProps> = ({
  isOpen,
  onClose,
  lang,
  onApplyRoyalTheme,
}) => {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<StudioTab>('logos');
  const [logoVariant, setLogoVariant] = useState<CrestVariant>('horizontal');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exportingKey, setExportingKey] = useState<string | null>(null);

  // Social Cover & Signature State
  const [fullName, setFullName] = useState<string>(isAr ? 'معاذ رشدي' : 'Moaaz Roushdy');
  const [roleTitle, setRoleTitle] = useState<string>(
    isAr ? 'مهندس العروض الكبرى ومفاوض B2B معتمد' : 'Grand Slam Offer Architect & Sovereign Closer'
  );
  const [orgHandle, setOrgHandle] = useState<string>('apexcloser.global · @apexcloser');
  const [coverPreset, setCoverPreset] = useState<CoverPreset>('linkedin');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  const handleDownloadSvg = (surface: CrestSurface) => {
    const markup = buildBrandCrestSvgMarkup({
      surface,
      variant: logoVariant,
      lang,
      pixelSize: 512,
    });
    triggerSvgDownload(`apexcloser-${logoVariant}-${surface}.svg`, markup);
  };

  const handleDownloadPng = async (surface: CrestSurface) => {
    const key = `${surface}-png`;
    setExportingKey(key);
    try {
      const markup = buildBrandCrestSvgMarkup({
        surface,
        variant: logoVariant,
        lang,
        pixelSize: 512,
      });
      const width = logoVariant === 'horizontal' ? 2048 : 2048;
      const height =
        logoVariant === 'horizontal' ? 524 : logoVariant === 'stacked' ? 2355 : 2048;
      await triggerPngDownloadFromSvg(
        `apexcloser-${logoVariant}-${surface}-2048px.png`,
        markup,
        width,
        height
      );
    } finally {
      setExportingKey(null);
    }
  };

  // Live Canvas Renderer for Social Banner & Avatar
  useEffect(() => {
    if (!isOpen || activeTab !== 'social') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { w, h } = COVER_DIMENSIONS[coverPreset];
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Luxury Sovereign Navy -> Deep Emerald Backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#071524');
    bgGrad.addColorStop(0.58, '#0B1F33');
    bgGrad.addColorStop(1, '#064E3B');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Subtle Gold Spotlight Aura
    const radial = ctx.createRadialGradient(w * 0.82, h * 0.25, 20, w * 0.82, h * 0.25, w * 0.55);
    radial.addColorStop(0, 'rgba(200, 155, 60, 0.24)');
    radial.addColorStop(1, 'rgba(200, 155, 60, 0)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, w, h);

    // 3. Architectural Hairline Grid
    ctx.strokeStyle = 'rgba(200, 155, 60, 0.09)';
    ctx.lineWidth = 1;
    const step = 90;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // 4. Outer Champagne Gold Frame
    ctx.strokeStyle = 'rgba(200, 155, 60, 0.45)';
    ctx.lineWidth = Math.max(2, w * 0.0022);
    ctx.strokeRect(24, 24, w - 48, h - 48);

    if (coverPreset === 'avatar') {
      drawCrestOnCanvas(ctx, w / 2, h * 0.44, 9.2);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FAF8F3';
      ctx.font = '800 68px "DM Sans", "IBM Plex Sans Arabic", sans-serif';
      ctx.fillText(isAr ? BRAND_CORE.brandAr : BRAND_CORE.brandEn, w / 2, h * 0.80);
      ctx.fillStyle = '#F6D57A';
      ctx.font = '700 28px "DM Sans", "IBM Plex Sans Arabic", sans-serif';
      ctx.fillText(
        isAr ? BRAND_CORE.shortTagAr : BRAND_CORE.shortTagEn.toUpperCase(),
        w / 2,
        h * 0.87
      );
      return;
    }

    // Landscape Social Cover Layout
    const crestScale = h >= 900 ? 4.4 : 2.9;
    const crestX = w * 0.14;
    const crestY = h * 0.5;
    drawCrestOnCanvas(ctx, crestX, crestY, crestScale);

    const textX = w * 0.24;
    ctx.textAlign = 'left';

    // Brand Kicker
    ctx.fillStyle = '#F6D57A';
    ctx.font = `700 ${Math.round(h * 0.044)}px "JetBrains Mono", monospace`;
    ctx.fillText(`${BRAND_CORE.instituteEn} · ${BRAND_CORE.serialPrefix}`, textX, h * 0.30);

    // Executive Name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 ${Math.round(h * 0.125)}px "DM Sans", "IBM Plex Sans Arabic", sans-serif`;
    ctx.fillText(fullName || (isAr ? 'معاذ رشدي' : 'Moaaz Roushdy'), textX, h * 0.50);

    // Role / Value Proposition
    ctx.fillStyle = '#D1FAE5';
    ctx.font = `600 ${Math.round(h * 0.062)}px "DM Sans", "IBM Plex Sans Arabic", sans-serif`;
    ctx.fillText(
      roleTitle || (isAr ? BRAND_CORE.taglineAr : BRAND_CORE.taglineEn),
      textX,
      h * 0.65
    );

    // Footer Handle & Tagline
    ctx.fillStyle = 'rgba(250, 248, 243, 0.72)';
    ctx.font = `500 ${Math.round(h * 0.04)}px "JetBrains Mono", monospace`;
    ctx.fillText(orgHandle || BRAND_CORE.domainHandle, textX, h * 0.80);
  }, [isOpen, activeTab, coverPreset, fullName, roleTitle, orgHandle, isAr]);

  const handleDownloadCoverPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `apexcloser-${coverPreset}-banner.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  };

  const buildHtmlSignature = () => {
    const safeName = fullName || (isAr ? 'معاذ رشدي' : 'Moaaz Roushdy');
    const safeRole = roleTitle || BRAND_CORE.shortTagEn;
    const safeHandle = orgHandle || BRAND_CORE.domainHandle;
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:'DM Sans','IBM Plex Sans Arabic',Arial,sans-serif;border-collapse:collapse;background:#FAF8F3;border:1px solid #DFD5BE;border-radius:12px;">
  <tr>
    <td style="padding:16px 20px;vertical-align:middle;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="padding-right:16px;vertical-align:middle;">
            <div style="width:48px;height:48px;border-radius:10px;background:#0B1F33;border:2px solid #C89B3C;color:#F6D57A;font-weight:800;font-size:18px;line-height:44px;text-align:center;">AC</div>
          </td>
          <td style="vertical-align:middle;">
            <div style="font-size:16px;font-weight:800;color:#0B1F33;line-height:1.25;">${safeName}</div>
            <div style="font-size:12px;font-weight:600;color:#047857;margin-top:2px;">${safeRole}</div>
            <div style="font-size:11px;color:#4B5563;margin-top:6px;letter-spacing:0.3px;">
              <strong style="color:#0B1F33;">ApexCloser™</strong> &middot; ${BRAND_CORE.taglineEn} &middot; <span style="color:#B45309;">${safeHandle}</span>
            </div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
  };

  const buildPlainSignature = () => {
    const safeName = fullName || (isAr ? 'معاذ رشدي' : 'Moaaz Roushdy');
    const safeRole = roleTitle || BRAND_CORE.shortTagEn;
    const safeHandle = orgHandle || BRAND_CORE.domainHandle;
    return `${safeName}\n${safeRole}\nApexCloser™ | ${BRAND_CORE.taglineEn}\n${safeHandle}`;
  };

  if (!isOpen) return null;

  const tabs: { id: StudioTab; labelEn: string; labelAr: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'logos', labelEn: 'Logos & Exports', labelAr: 'الشعار والتصدير (SVG/PNG)', icon: Shield },
    { id: 'palette', labelEn: 'Colors & Typography', labelAr: 'الألوان والخطوط', icon: Palette },
    { id: 'messaging', labelEn: 'Sales Hooks & Voice', labelAr: 'نبرة البراند والإقناع', icon: Megaphone },
    { id: 'social', labelEn: 'Covers & Email Signature', labelAr: 'أغلفة السوشيال والتوقيع', icon: Share2 },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto no-print bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="relative w-full max-w-6xl rounded-3xl border shadow-2xl p-6 sm:p-8 space-y-6 overflow-hidden flex flex-col max-h-[92vh]"
          style={{
            backgroundColor: 'var(--sc-surface)',
            borderColor: 'var(--sc-border)',
            color: 'var(--sc-ink)',
          }}
        >
          {/* Studio Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--sc-border)' }}>
            <div className="flex items-center gap-3.5">
              <BrandCrestLogo variant="emblem" surface="royal" size={44} lang={lang} />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--sc-accent)' }}>
                  {isAr ? 'دليل الهوية التجارية والأصول الجاهزة' : 'BRAND IDENTITY & COMMERCIAL ASSET STUDIO'}
                </p>
                <h2 className="text-lg sm:text-xl font-black tracking-tight" style={{ color: 'var(--sc-ink)' }}>
                  {isAr ? `${BRAND_CORE.brandAr} (${BRAND_CORE.brandEn}) — مركز البراند الرسمي` : `${BRAND_CORE.brandEn} — Official Brand Kit`}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {onApplyRoyalTheme && (
                <button
                  type="button"
                  onClick={onApplyRoyalTheme}
                  className="px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-95 whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--sc-cta-bg)',
                    color: 'var(--sc-cta-ink)',
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تفعيل ثيم ذروة الملكية' : 'Activate Apex Royal Theme'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="p-2.5 rounded-xl border cursor-pointer transition-colors"
                style={{
                  borderColor: 'var(--sc-border)',
                  backgroundColor: 'var(--sc-surface-muted)',
                  color: 'var(--sc-ink)',
                }}
                aria-label={isAr ? 'إغلاق استوديو البراند' : 'Close Brand Kit'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Interactive Tab Switcher */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border"
            style={{
              backgroundColor: 'var(--sc-surface-muted)',
              borderColor: 'var(--sc-border)',
            }}
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="flex-1 min-w-[150px] px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: active ? 'var(--sc-accent)' : 'transparent',
                    color: active ? '#FFFFFF' : 'var(--sc-ink)',
                  }}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{isAr ? tab.labelAr : tab.labelEn}</span>
                </button>
              );
            })}
          </div>

          {/* Scrollable Studio Canvas */}
          <div className="flex-1 overflow-y-auto space-y-6 pe-1">
            {activeTab === 'logos' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? '1. درع السيادة والصقر والتاج (أصول المتجهات والدقة الفائقة)' : '01. Sovereign Shield, Falcon & Crown Vector Vault'}
                    </h3>
                    <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                      {isAr
                        ? 'حمّل أي نسخة كملف SVG متجه مفتوح للتصميم والطباعة، أو بصيغة PNG شفافة بدقة 2048px للسوشيال والعروض.'
                        : 'Download crisp vector SVG masters for print/Figma or high-resolution 2048px transparent PNGs ready for pitch decks.'}
                    </p>
                  </div>

                  {/* Lockup Geometry Toggle */}
                  <div
                    className="flex items-center gap-1 p-1 rounded-xl border"
                    style={{
                      backgroundColor: 'var(--sc-surface-muted)',
                      borderColor: 'var(--sc-border)',
                    }}
                  >
                    {(
                      [
                        { id: 'emblem', en: 'Crest Only', ar: 'الأيقونة فقط' },
                        { id: 'horizontal', en: 'Horizontal', ar: 'أفقي + الاسم' },
                        { id: 'stacked', en: 'Stacked Seal', ar: 'عمودي للختم' },
                      ] as { id: CrestVariant; en: string; ar: string }[]
                    ).map((opt) => {
                      const active = logoVariant === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setLogoVariant(opt.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer transition-colors whitespace-nowrap"
                          style={{
                            backgroundColor: active ? 'var(--sc-ink)' : 'transparent',
                            color: active ? '#FFFFFF' : 'var(--sc-ink)',
                          }}
                        >
                          {isAr ? opt.ar : opt.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {BRAND_LOGO_SPECS.map((spec) => (
                    <div
                      key={spec.surface}
                      className="rounded-2xl border overflow-hidden flex flex-col"
                      style={{
                        borderColor: 'var(--sc-border)',
                        backgroundColor: 'var(--sc-surface)',
                      }}
                    >
                      {/* Authentic Contrast Plate */}
                      <div
                        className="h-44 flex items-center justify-center p-6 border-b"
                        style={{
                          backgroundColor: spec.plateBg,
                          borderColor: spec.plateBorder,
                        }}
                      >
                        <BrandCrestLogo
                          variant={logoVariant}
                          surface={spec.surface}
                          size={logoVariant === 'horizontal' ? 56 : 74}
                          lang={lang}
                        />
                      </div>

                      {/* Metadata & Download Actions */}
                      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                            {isAr ? spec.titleAr : spec.titleEn}
                          </h4>
                          <p className="text-xs mt-0.5" style={{ color: 'var(--sc-ink-muted)' }}>
                            {isAr ? spec.subtitleAr : spec.subtitleEn}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleDownloadSvg(spec.surface)}
                            className="flex-1 px-3.5 py-2.5 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                            style={{
                              backgroundColor: 'var(--sc-surface-muted)',
                              borderColor: 'var(--sc-border)',
                              color: 'var(--sc-ink)',
                            }}
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>SVG</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDownloadPng(spec.surface)}
                            disabled={exportingKey === `${spec.surface}-png`}
                            className="flex-1 px-3.5 py-2.5 rounded-xl text-xs font-extrabold text-white flex items-center justify-center gap-1.5 cursor-pointer transition-opacity hover:opacity-95 whitespace-nowrap"
                            style={{ backgroundColor: 'var(--sc-accent)' }}
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>
                              {exportingKey === `${spec.surface}-png`
                                ? isAr
                                  ? 'جاري التصدير...'
                                  : 'Exporting...'
                                : 'PNG 2048px'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'palette' && (
              <div className="space-y-8">
                {/* Color System */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? 'نظام الألوان السيادي (توازن 60-30-10)' : '01. Sovereign Color Architecture (60-30-10 Rule)'}
                    </h3>
                    <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                      {isAr
                        ? 'انقر لنسخ كود Hex أو متغير CSS مباشرة لاستخدامه في التصميمات والعروض التقديمية.'
                        : 'Click any swatch to copy the official Hex value or CSS token for decks and marketing materials.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {BRAND_COLOR_TOKENS.map((token) => (
                      <div
                        key={token.id}
                        className="rounded-2xl border overflow-hidden"
                        style={{
                          borderColor: 'var(--sc-border)',
                          backgroundColor: 'var(--sc-surface)',
                        }}
                      >
                        <div
                          className="h-24 p-4 flex items-end justify-between border-b"
                          style={{
                            backgroundColor: token.hex,
                            borderColor: 'var(--sc-border)',
                            color: token.onTextHex,
                          }}
                        >
                          <span className="font-mono text-sm font-black tracking-wide tabular-nums">
                            {token.hex}
                          </span>
                          <span className="font-mono text-[11px] font-bold opacity-85">
                            {token.cssVar}
                          </span>
                        </div>

                        <div className="p-4 space-y-2.5">
                          <div>
                            <h4 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                              {isAr ? token.nameAr : token.nameEn}
                            </h4>
                            <p className="text-[11px] font-bold" style={{ color: 'var(--sc-accent)' }}>
                              {isAr ? token.roleAr : token.roleEn}
                            </p>
                            <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--sc-ink-muted)' }}>
                              {isAr ? token.usageAr : token.usageEn}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopy(`hex-${token.id}`, token.hex)}
                              className="flex-1 px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                              style={{
                                backgroundColor: 'var(--sc-surface-muted)',
                                borderColor: 'var(--sc-border)',
                                color: 'var(--sc-ink)',
                              }}
                            >
                              {copiedId === `hex-${token.id}` ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                              <span className="font-mono">{copiedId === `hex-${token.id}` ? (isAr ? 'نُسخ!' : 'Copied') : token.hex}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleCopy(`var-${token.id}`, `var(${token.cssVar})`)}
                              className="px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                              style={{
                                backgroundColor: 'var(--sc-surface-muted)',
                                borderColor: 'var(--sc-border)',
                                color: 'var(--sc-ink)',
                              }}
                            >
                              {copiedId === `var-${token.id}` ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                              <span>CSS</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Typography Specimens */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Type className="w-4 h-4" style={{ color: 'var(--sc-accent)' }} />
                    <h3 className="text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? 'النظام الطباعي الثنائي (عربي + إنجليزي + أرقام مجدولة)' : '02. Bilingual Editorial Typography Scale'}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {BRAND_TYPOGRAPHY_SPECIMENS.map((spec, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border p-5 space-y-2"
                        style={{
                          borderColor: 'var(--sc-border)',
                          backgroundColor: 'var(--sc-surface-muted)',
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-black" style={{ color: 'var(--sc-ink)' }}>
                            {isAr ? spec.roleAr : spec.roleEn}
                          </span>
                          <span className="font-mono font-bold tabular-nums" style={{ color: 'var(--sc-accent)' }}>
                            {spec.family} · {spec.weight}
                          </span>
                        </div>
                        <p
                          className={`text-base sm:text-lg font-bold ${
                            spec.family.includes('JetBrains') ? 'font-mono tabular-nums' : ''
                          }`}
                          style={{ color: 'var(--sc-ink)' }}
                        >
                          {isAr ? spec.sampleAr : spec.sampleEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'messaging' && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h3 className="text-base font-black" style={{ color: 'var(--sc-ink)' }}>
                    {isAr ? 'النبرة التجارية، الشعار اللفظي، وخطافات البيع الجاهزة' : '01. Brand Positioning, Taglines & High-Converting Hooks'}
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--sc-ink-muted)' }}>
                    {isAr
                      ? 'صياغات تسويقية مصممة للتحويل وإبراز السلطة المهنية في عروض الأسعار، لينكدإن، والاجتماعات الأولى.'
                      : 'Authority-tested bilingual messaging hooks engineered for client proposals, profiles, and intro calls.'}
                  </p>
                </div>

                {/* Official Tagline Hero Plate */}
                <div
                  className="rounded-2xl border p-6 space-y-2"
                  style={{
                    background: 'linear-gradient(135deg, #0B1F33 0%, #064E3B 100%)',
                    borderColor: '#C89B3C',
                    color: '#FAF8F3',
                  }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
                    {isAr ? 'الشعار اللفظي الرسمي' : 'OFFICIAL BRAND TAGLINE'}
                  </p>
                  <p className="text-xl sm:text-2xl font-black tracking-tight">
                    {isAr ? BRAND_CORE.taglineAr : BRAND_CORE.taglineEn}
                  </p>
                  <p className="text-xs text-emerald-100/90">
                    {isAr ? BRAND_CORE.taglineEn : BRAND_CORE.taglineAr}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {BRAND_COMMERCIAL_HOOKS.map((hook) => (
                    <div
                      key={hook.id}
                      className="rounded-2xl border p-5 flex flex-col justify-between gap-4"
                      style={{
                        borderColor: 'var(--sc-border)',
                        backgroundColor: 'var(--sc-surface-muted)',
                      }}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-extrabold" style={{ color: 'var(--sc-accent)' }}>
                            {isAr ? hook.categoryAr : hook.categoryEn}
                          </span>
                        </div>
                        <h4 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                          {isAr ? hook.labelAr : hook.labelEn}
                        </h4>
                        <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--sc-ink-body)' }}>
                          {isAr ? hook.textAr : hook.textEn}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t" style={{ borderColor: 'var(--sc-border)' }}>
                        <button
                          type="button"
                          onClick={() => handleCopy(`${hook.id}-ar`, hook.textAr)}
                          className="flex-1 px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                          style={{
                            backgroundColor: 'var(--sc-surface)',
                            borderColor: 'var(--sc-border)',
                            color: 'var(--sc-ink)',
                          }}
                        >
                          {copiedId === `${hook.id}-ar` ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{isAr ? 'نسخ العربي' : 'Copy AR'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopy(`${hook.id}-en`, hook.textEn)}
                          className="flex-1 px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                          style={{
                            backgroundColor: 'var(--sc-surface)',
                            borderColor: 'var(--sc-border)',
                            color: 'var(--sc-ink)',
                          }}
                        >
                          {copiedId === `${hook.id}-en` ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{isAr ? 'نسخ الإنجليزي' : 'Copy EN'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'social' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  {/* Personalization Inputs */}
                  <div
                    className="rounded-2xl border p-5 space-y-4"
                    style={{
                      borderColor: 'var(--sc-border)',
                      backgroundColor: 'var(--sc-surface-muted)',
                    }}
                  >
                    <h3 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                      {isAr ? 'تخصيص الأغلفة والتوقيع باسمك' : 'Customize With Your Identity'}
                    </h3>

                    <div className="space-y-3">
                      <label className="block space-y-1">
                        <span className="text-xs font-bold" style={{ color: 'var(--sc-ink-muted)' }}>
                          {isAr ? 'الاسم الكامل' : 'Full Name'}
                        </span>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border text-xs font-bold"
                          style={{
                            backgroundColor: 'var(--sc-surface)',
                            borderColor: 'var(--sc-border)',
                            color: 'var(--sc-ink)',
                          }}
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-bold" style={{ color: 'var(--sc-ink-muted)' }}>
                          {isAr ? 'المسمى والوعد التجاري' : 'Role / Value Proposition'}
                        </span>
                        <input
                          type="text"
                          value={roleTitle}
                          onChange={(e) => setRoleTitle(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border text-xs font-bold"
                          style={{
                            backgroundColor: 'var(--sc-surface)',
                            borderColor: 'var(--sc-border)',
                            color: 'var(--sc-ink)',
                          }}
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-bold" style={{ color: 'var(--sc-ink-muted)' }}>
                          {isAr ? 'الموقع أو حساب التواصل' : 'Website / Social Handle'}
                        </span>
                        <input
                          type="text"
                          value={orgHandle}
                          onChange={(e) => setOrgHandle(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border text-xs font-mono font-bold"
                          style={{
                            backgroundColor: 'var(--sc-surface)',
                            borderColor: 'var(--sc-border)',
                            color: 'var(--sc-ink)',
                          }}
                        />
                      </label>

                      <div className="space-y-1.5">
                        <span className="text-xs font-bold block" style={{ color: 'var(--sc-ink-muted)' }}>
                          {isAr ? 'مقاس التصميم المطلوب' : 'Export Dimensions'}
                        </span>
                        <div className="grid grid-cols-1 gap-1.5">
                          {(Object.keys(COVER_DIMENSIONS) as CoverPreset[]).map((key) => {
                            const active = coverPreset === key;
                            return (
                              <button
                                key={key}
                                type="button"
                                onClick={() => setCoverPreset(key)}
                                className="px-3 py-2 rounded-xl border text-xs font-bold text-start cursor-pointer transition-colors"
                                style={{
                                  backgroundColor: active ? 'var(--sc-accent)' : 'var(--sc-surface)',
                                  borderColor: active ? 'var(--sc-accent)' : 'var(--sc-border)',
                                  color: active ? '#FFFFFF' : 'var(--sc-ink)',
                                }}
                              >
                                {isAr ? COVER_DIMENSIONS[key].labelAr : COVER_DIMENSIONS[key].labelEn}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Live Canvas Cover Exporter */}
                  <div className="lg:col-span-2 space-y-4">
                    <div
                      className="rounded-2xl border p-4 space-y-3"
                      style={{
                        borderColor: 'var(--sc-border)',
                        backgroundColor: 'var(--sc-surface)',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                            {isAr ? 'معاينة الغلاف الرسمي الجاهز للتحميل' : 'Live Branded Banner Preview'}
                          </h4>
                          <p className="text-xs font-mono tabular-nums" style={{ color: 'var(--sc-ink-muted)' }}>
                            {COVER_DIMENSIONS[coverPreset].w} × {COVER_DIMENSIONS[coverPreset].h} px · PNG High-DPI
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={handleDownloadCoverPng}
                          className="px-4 py-2.5 rounded-xl text-xs font-extrabold text-white flex items-center gap-1.5 cursor-pointer shadow-xs hover:opacity-95 whitespace-nowrap"
                          style={{ backgroundColor: 'var(--sc-accent)' }}
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{isAr ? 'تحميل الغلاف PNG' : 'Download PNG Cover'}</span>
                        </button>
                      </div>

                      <div className="rounded-xl overflow-hidden border bg-[#0B1F33] flex items-center justify-center p-2" style={{ borderColor: 'var(--sc-border)' }}>
                        <canvas
                          ref={canvasRef}
                          className="max-w-full max-h-72 h-auto w-auto rounded-lg"
                        />
                      </div>
                    </div>

                    {/* Email Signature Card & Exporter */}
                    <div
                      className="rounded-2xl border p-5 space-y-4"
                      style={{
                        borderColor: 'var(--sc-border)',
                        backgroundColor: 'var(--sc-surface-muted)',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" style={{ color: 'var(--sc-accent)' }} />
                          <h4 className="text-sm font-black" style={{ color: 'var(--sc-ink)' }}>
                            {isAr ? 'توقيع البريد الإلكتروني الرسمي (HTML & نص)' : 'Executive Email Signature Builder'}
                          </h4>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleCopy('sig-html', buildHtmlSignature())}
                            className="px-3.5 py-2 rounded-xl text-xs font-extrabold text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                            style={{ backgroundColor: 'var(--sc-cta-bg)', color: 'var(--sc-cta-ink)' }}
                          >
                            {copiedId === 'sig-html' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedId === 'sig-html' ? (isAr ? 'نُسخ HTML!' : 'HTML Copied') : isAr ? 'نسخ كود HTML' : 'Copy HTML'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopy('sig-txt', buildPlainSignature())}
                            className="px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                            style={{
                              backgroundColor: 'var(--sc-surface)',
                              borderColor: 'var(--sc-border)',
                              color: 'var(--sc-ink)',
                            }}
                          >
                            {copiedId === 'sig-txt' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedId === 'sig-txt' ? (isAr ? 'نُسخ!' : 'Copied') : isAr ? 'نسخ نص' : 'Plain Text'}</span>
                          </button>
                        </div>
                      </div>

                      {/* Rendered Signature Preview */}
                      <div className="rounded-2xl border p-4 bg-[#FAF8F3] text-[#0B1F33]" style={{ borderColor: '#DFD5BE' }}>
                        <div className="flex items-center gap-4">
                          <BrandCrestLogo variant="emblem" surface="royal" size={48} lang={lang} />
                          <div className="space-y-0.5 min-w-0">
                            <p className="text-sm font-black text-[#0B1F33] truncate">
                              {fullName || (isAr ? 'معاذ رشدي' : 'Moaaz Roushdy')}
                            </p>
                            <p className="text-xs font-bold text-[#047857] truncate">
                              {roleTitle || BRAND_CORE.shortTagEn}
                            </p>
                            <p className="text-[11px] text-[#4B5563] truncate">
                              <strong className="text-[#0B1F33]">{BRAND_CORE.brandEn}</strong> · {BRAND_CORE.taglineEn} ·{' '}
                              <span className="text-[#B45309] font-mono">{orgHandle || BRAND_CORE.domainHandle}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
