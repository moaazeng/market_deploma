import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Compass,
  Copy,
  Expand,
  Maximize2,
  Minimize2,
  Network,
  Plus,
  Minus,
  RotateCcw,
  Search,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { Language } from '../types';
import {
  ALL_GALAXY_NODES,
  GALAXY_CORE_NODE,
  GALAXY_MODULE_NODES,
  GALAXY_PILLAR_NODES,
  GALAXY_WORLD,
  GalaxyKnowledgeItem,
  NEURAL_SYNERGY_LINKS,
} from '../data/neuralMindMapData';

interface NeuralGalaxyMindMapProps {
  lang: Language;
  onNavigate: (moduleId: string) => void;
  onAwardPoints: (
    delta: number,
    actionKey: string,
    reasonEn: string,
    reasonAr: string,
    silent?: boolean
  ) => void;
  onAskAiAboutNode: (contextText: string) => void;
}

interface CameraState {
  x: number;
  y: number;
  scale: number;
}

const MIN_SCALE = 0.42;
const MAX_SCALE = 1.85;

// Static decorative starfield coordinates (deterministic — zero random jitter or JS animation cost)
const GALAXY_STARS = [
  { x: 95, y: 80, r: 1.4, o: 0.45 },
  { x: 260, y: 65, r: 1.1, o: 0.35 },
  { x: 460, y: 120, r: 1.6, o: 0.4 },
  { x: 690, y: 78, r: 1.2, o: 0.5 },
  { x: 980, y: 92, r: 1.5, o: 0.38 },
  { x: 1240, y: 68, r: 1.3, o: 0.42 },
  { x: 1520, y: 112, r: 1.8, o: 0.36 },
  { x: 1610, y: 310, r: 1.2, o: 0.4 },
  { x: 1580, y: 580, r: 1.6, o: 0.35 },
  { x: 1490, y: 820, r: 1.4, o: 0.44 },
  { x: 1280, y: 940, r: 1.5, o: 0.32 },
  { x: 1020, y: 1010, r: 1.1, o: 0.38 },
  { x: 620, y: 1005, r: 1.4, o: 0.34 },
  { x: 350, y: 955, r: 1.7, o: 0.42 },
  { x: 110, y: 860, r: 1.3, o: 0.4 },
  { x: 75, y: 580, r: 1.5, o: 0.36 },
  { x: 88, y: 330, r: 1.1, o: 0.46 },
  { x: 760, y: 205, r: 1.2, o: 0.3 },
  { x: 920, y: 215, r: 1.3, o: 0.32 },
  { x: 660, y: 575, r: 1.1, o: 0.28 },
  { x: 1010, y: 470, r: 1.3, o: 0.34 },
  { x: 645, y: 385, r: 1.2, o: 0.3 },
  { x: 1320, y: 430, r: 1.4, o: 0.35 },
  { x: 370, y: 410, r: 1.1, o: 0.32 },
];

const EmblemAvatar: React.FC<{
  src: string;
  alt: string;
  accentHex: string;
  sizeClass: string;
  roundedClass?: string;
}> = ({ src, alt, accentHex, sizeClass, roundedClass = 'rounded-xl' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${sizeClass} ${roundedClass} flex items-center justify-center shrink-0 border border-white/15`}
        style={{
          background: `radial-gradient(circle at 30% 30%, ${accentHex}44, #08121E 82%)`,
        }}
      >
        <Compass className="w-1/2 h-1/2" style={{ color: accentHex }} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="eager"
      decoding="async"
      onError={() => setFailed(true)}
      className={`${sizeClass} ${roundedClass} object-cover shrink-0 border border-white/15 bg-[#08121E]`}
    />
  );
};

function buildCurvePath(x1: number, y1: number, x2: number, y2: number): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const c1x = x1 + dx * 0.42;
  const c1y = y1 + dy * 0.08;
  const c2x = x2 - dx * 0.38;
  const c2y = y2 - dy * 0.08;
  return `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`;
}

export const NeuralGalaxyMindMap: React.FC<NeuralGalaxyMindMapProps> = ({
  lang,
  onNavigate,
  onAwardPoints,
  onAskAiAboutNode,
}) => {
  const isAr = lang === 'ar';
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    moved: false,
  });

  const [viewportSize, setViewportSize] = useState({ width: 960, height: 580 });
  const [camera, setCamera] = useState<CameraState>({ x: 0, y: 0, scale: 0.62 });
  const [isDragging, setIsDragging] = useState(false);

  const [viewMode, setViewMode] = useState<'smart' | 'all'>('smart');
  const [expandedPillarIds, setExpandedPillarIds] = useState<string[]>(['offers', 'demand']);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('apex-core');
  const [inspectorOpen, setInspectorOpen] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchDropdownOpen, setSearchDropdownOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [copiedField, setCopiedField] = useState<'script' | 'brief' | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const nodeMap = useMemo(() => {
    const map = new Map<string, GalaxyKnowledgeItem>();
    for (const item of ALL_GALAXY_NODES) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const selectedNode = nodeMap.get(selectedNodeId) || GALAXY_CORE_NODE;

  // Measure viewport cleanly so initial fit and focus flights stay dead-center
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewportSize({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isFullscreen]);

  const computeFitCamera = useCallback(
    (mode: 'smart' | 'all' = viewMode): CameraState => {
      const padX = viewportSize.width < 640 ? 28 : 56;
      const padY = viewportSize.height < 520 ? 28 : 48;
      // Show tighter core framing in smart mode when fewer outer leaves are visible
      const contentW = mode === 'all' ? 1560 : 1480;
      const contentH = mode === 'all' ? 980 : 900;
      const scaleX = (viewportSize.width - padX) / contentW;
      const scaleY = (viewportSize.height - padY) / contentH;
      const nextScale = Math.max(MIN_SCALE, Math.min(1.02, Math.min(scaleX, scaleY)));
      return {
        scale: nextScale,
        x: viewportSize.width / 2 - GALAXY_WORLD.cx * nextScale,
        y: viewportSize.height / 2 - (mode === 'all' ? 545 : 495) * nextScale,
      };
    },
    [viewportSize.width, viewportSize.height, viewMode]
  );

  // Fit on first viewport measurement and fullscreen transitions
  const hasInitialFittedRef = useRef(false);
  useEffect(() => {
    if (viewportSize.width <= 0 || viewportSize.height <= 0) return;
    if (!hasInitialFittedRef.current) {
      hasInitialFittedRef.current = true;
      setCamera(computeFitCamera('smart'));
    }
  }, [viewportSize, computeFitCamera]);

  const flyToNode = useCallback(
    (node: GalaxyKnowledgeItem, desiredScale?: number) => {
      const isCompact = viewportSize.width < 640;
      const targetScale =
        desiredScale ??
        (node.level === 0
          ? computeFitCamera().scale
          : node.level === 1
          ? Math.max(isCompact ? 0.56 : 0.78, Math.min(1.05, computeFitCamera().scale * 1.26))
          : Math.max(isCompact ? 0.68 : 0.92, Math.min(1.22, computeFitCamera().scale * 1.48)));

      // Offset slightly when docked side panel is visible on desktop
      const panelOffsetX =
        !isCompact && inspectorOpen && viewportSize.width >= 1024 ? (isAr ? 170 : -170) : 0;

      setCamera({
        scale: targetScale,
        x: viewportSize.width / 2 + panelOffsetX - node.x * targetScale,
        y: viewportSize.height / 2 - node.y * targetScale,
      });
    },
    [viewportSize.width, viewportSize.height, inspectorOpen, isAr, computeFitCamera]
  );

  // Stop speech cleanly on unmount or node change
  const stopSpeech = useCallback(() => {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore speech synthesis errors on restricted browsers
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  useEffect(() => {
    stopSpeech();
    setCopiedField(null);
  }, [selectedNodeId, lang, stopSpeech]);

  // Keyboard Escape handler for fullscreen & inspector
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else if (searchDropdownOpen) {
          setSearchDropdownOpen(false);
        } else if (inspectorOpen) {
          setInspectorOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen, searchDropdownOpen, inspectorOpen]);

  // Lock body scroll in fullscreen focus mode
  useEffect(() => {
    if (!isFullscreen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      setCamera(computeFitCamera(viewMode));
    }, 80);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(timer);
    };
  }, [isFullscreen, computeFitCamera, viewMode]);

  // Search filtering across all 25 nodes (titles, golden rules, facts, scripts, keywords)
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return ALL_GALAXY_NODES.filter((item) => {
      const hay = [
        item.titleAr,
        item.titleEn,
        item.shortTitleAr,
        item.shortTitleEn,
        item.subtitleAr,
        item.subtitleEn,
        item.goldenRuleAr,
        item.goldenRuleEn,
        item.fieldScriptAr,
        item.fieldScriptEn,
        ...item.factsAr,
        ...item.factsEn,
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(trimmedQuery);
    });
  }, [trimmedQuery]);

  const searchMatchIds = useMemo(() => new Set(searchResults.map((r) => r.id)), [searchResults]);

  // Compute visible module nodes based on viewMode, expanded pillars, or active search
  const visibleModules = useMemo(() => {
    if (viewMode === 'all') return GALAXY_MODULE_NODES;
    const activeSet = new Set(expandedPillarIds);
    return GALAXY_MODULE_NODES.filter(
      (mod) => (mod.pillarId && activeSet.has(mod.pillarId)) || searchMatchIds.has(mod.id)
    );
  }, [viewMode, expandedPillarIds, searchMatchIds]);

  // Active neural lineage highlighting (core -> pillar -> selected module)
  const activeLineageIds = useMemo(() => {
    const set = new Set<string>(['apex-core']);
    if (!selectedNode) return set;
    set.add(selectedNode.id);
    if (selectedNode.parentId) set.add(selectedNode.parentId);
    if (selectedNode.level === 1 && selectedNode.pillarId) {
      for (const m of GALAXY_MODULE_NODES) {
        if (m.pillarId === selectedNode.pillarId) set.add(m.id);
      }
    }
    return set;
  }, [selectedNode]);

  const handleSelectNode = useCallback(
    (node: GalaxyKnowledgeItem) => {
      setSelectedNodeId(node.id);
      setInspectorOpen(true);
      setSearchDropdownOpen(false);

      if (node.level === 1 && node.pillarId) {
        setExpandedPillarIds((prev) =>
          prev.includes(node.pillarId!) ? prev : [...prev, node.pillarId!]
        );
        onAwardPoints(
          10,
          `galaxy-pillar-${node.pillarId}`,
          `Explored Mind Map Pillar: ${node.shortTitleEn}`,
          `استكشاف ركيزة في الخريطة الذهنية: ${node.shortTitleAr}`,
          true
        );
      } else if (node.level === 2 && node.pillarId) {
        setExpandedPillarIds((prev) =>
          prev.includes(node.pillarId!) ? prev : [...prev, node.pillarId!]
        );
      }

      flyToNode(node);
    },
    [flyToNode, onAwardPoints]
  );

  const handleSelectMode = (mode: 'smart' | 'all') => {
    setViewMode(mode);
    const nextCam = computeFitCamera(mode);
    setCamera(nextCam);
  };

  const handleZoomBy = (factor: number) => {
    setCamera((prev) => {
      const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, prev.scale * factor));
      const cx = viewportSize.width / 2;
      const cy = viewportSize.height / 2;
      const ratio = nextScale / prev.scale;
      return {
        scale: nextScale,
        x: cx - (cx - prev.x) * ratio,
        y: cy - (cy - prev.y) * ratio,
      };
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore drag start on interactive buttons inside nodes
    if ((e.target as HTMLElement).closest('button')) return;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: camera.x,
      originY: camera.y,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      setIsDragging(true);
    }
    setCamera((prev) => ({
      ...prev,
      x: drag.originX + dx,
      y: drag.originY + dy,
    }));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    drag.active = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Never hijack vertical page scroll unless Ctrl/Cmd is held or fullscreen focus is active
    if (!e.ctrlKey && !e.metaKey && !isFullscreen) return;
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const cursorX = e.clientX - rect.left;
    const cursorY = e.clientY - rect.top;
    const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
    setCamera((prev) => {
      const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, prev.scale * zoomFactor));
      const ratio = nextScale / prev.scale;
      return {
        scale: nextScale,
        x: cursorX - (cursorX - prev.x) * ratio,
        y: cursorY - (cursorY - prev.y) * ratio,
      };
    });
  };

  const handleCopyText = async (text: string, field: 'script' | 'brief') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 1800);
    } catch {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1500);
    }
  };

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const text = isAr
      ? `${selectedNode.titleAr}. القاعدة الذهبية: ${selectedNode.goldenRuleAr}. ${selectedNode.factsAr.join('. ')}. التطبيق اليوم: ${selectedNode.todayActionAr}`
      : `${selectedNode.titleEn}. Golden rule: ${selectedNode.goldenRuleEn}. ${selectedNode.factsEn.join('. ')}. Today's action: ${selectedNode.todayActionEn}`;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = isAr ? 'ar-EG' : 'en-US';
      utter.rate = isAr ? 0.96 : 1.0;
      utter.onend = () => setIsSpeaking(false);
      utter.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utter);
    } catch {
      setIsSpeaking(false);
    }
  };

  const selectedParentPillar =
    selectedNode.level === 2 && selectedNode.pillarId
      ? nodeMap.get(`pillar-${selectedNode.pillarId}`) || null
      : null;

  const zoomPercent = Math.round(camera.scale * 100);

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 flex flex-col bg-[#040A13]'
          : 'relative rounded-3xl overflow-hidden border'
      }
      style={
        isFullscreen
          ? undefined
          : {
              backgroundColor: '#050D18',
              borderColor: 'rgba(200, 155, 60, 0.38)',
              boxShadow: '0 28px 80px -28px rgba(4, 10, 19, 0.72)',
            }
      }
    >
      {/* Top Command Ribbon */}
      <div
        className="relative z-30 border-b px-3.5 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2.5"
        style={{
          background: 'linear-gradient(180deg, rgba(11, 31, 51, 0.96) 0%, rgba(5, 13, 24, 0.92) 100%)',
          borderColor: 'rgba(255, 255, 255, 0.1)',
        }}
      >
        {/* Left/Start: Live Instant Search */}
        <div className="relative flex-1 min-w-[210px] max-w-sm">
          <div
            className="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              borderColor: searchDropdownOpen ? '#F6D57A' : 'rgba(255, 255, 255, 0.14)',
            }}
          >
            <Search className="w-3.5 h-3.5 text-[#F6D57A] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchDropdownOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchDropdownOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchResults.length > 0) {
                  handleSelectNode(searchResults[0]);
                }
              }}
              placeholder={
                isAr ? 'ابحث في القوانين والسكريبتات والأقسام...' : 'Search rules, scripts, modules...'
              }
              aria-label={isAr ? 'بحث لحظي في الخريطة الذهنية' : 'Search mind map nodes'}
              className="w-full bg-transparent text-white placeholder:text-slate-400 outline-none text-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSearchDropdownOpen(false);
                }}
                aria-label={isAr ? 'مسح البحث' : 'Clear search'}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {searchDropdownOpen && trimmedQuery && (
            <div
              className="absolute top-full mt-2 inset-x-0 z-40 rounded-2xl border shadow-2xl overflow-hidden max-h-72 overflow-y-auto"
              style={{
                backgroundColor: '#0A192C',
                borderColor: 'rgba(246, 213, 122, 0.28)',
              }}
            >
              {searchResults.length === 0 ? (
                <div className="p-4 text-center space-y-2">
                  <p className="text-xs text-slate-300">
                    {isAr ? 'لا توجد نتائج مطابقة لهذا البحث.' : 'No matching nodes found.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchDropdownOpen(false);
                    }}
                    className="text-xs font-bold text-[#F6D57A] cursor-pointer hover:underline"
                  >
                    {isAr ? 'مسح البحث' : 'Clear search'}
                  </button>
                </div>
              ) : (
                searchResults.slice(0, 10).map((item) => (
                  <button
                    key={`sr-${item.id}`}
                    type="button"
                    onClick={() => handleSelectNode(item)}
                    className="w-full px-3.5 py-2.5 flex items-center gap-3 text-start border-b border-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <EmblemAvatar
                      src={item.image}
                      alt={isAr ? item.titleAr : item.titleEn}
                      accentHex={item.accentHex}
                      sizeClass="w-8 h-8"
                      roundedClass="rounded-lg"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-extrabold text-white truncate">
                        {isAr ? item.titleAr : item.titleEn}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {isAr ? item.goldenRuleAr : item.goldenRuleEn}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold tabular-nums shrink-0" style={{ color: item.accentHex }}>
                      {item.number}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Center/Right: View Switcher + Camera Controls + Fullscreen */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex items-center p-0.5 rounded-xl border"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderColor: 'rgba(255, 255, 255, 0.12)',
            }}
          >
            <button
              type="button"
              onClick={() => handleSelectMode('smart')}
              className="px-3 py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer transition-colors whitespace-nowrap"
              style={{
                backgroundColor: viewMode === 'smart' ? '#F6D57A' : 'transparent',
                color: viewMode === 'smart' ? '#0B1F33' : '#CBD5E1',
              }}
            >
              {isAr ? 'هرمي ذكي' : 'Smart Focus'}
            </button>
            <button
              type="button"
              onClick={() => handleSelectMode('all')}
              className="px-3 py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer transition-colors whitespace-nowrap flex items-center gap-1"
              style={{
                backgroundColor: viewMode === 'all' ? '#10B981' : 'transparent',
                color: viewMode === 'all' ? '#04120E' : '#CBD5E1',
              }}
            >
              <Network className="w-3 h-3" />
              <span>{isAr ? 'الكل (25)' : 'All (25)'}</span>
            </button>
          </div>

          <div
            className="flex items-center rounded-xl border overflow-hidden"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderColor: 'rgba(255, 255, 255, 0.12)',
            }}
          >
            <button
              type="button"
              onClick={() => handleZoomBy(0.84)}
              aria-label={isAr ? 'تصغير' : 'Zoom out'}
              className="p-2 text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-[11px] font-bold text-[#F6D57A] tabular-nums select-none">
              {zoomPercent}%
            </span>
            <button
              type="button"
              onClick={() => handleZoomBy(1.18)}
              aria-label={isAr ? 'تكبير' : 'Zoom in'}
              className="p-2 text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setCamera(computeFitCamera(viewMode))}
              aria-label={isAr ? 'إعادة التوسيط' : 'Fit to view'}
              title={isAr ? 'إعادة التوسيط' : 'Fit to view'}
              className="p-2 text-slate-200 hover:bg-white/10 border-s border-white/10 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label={
              isFullscreen
                ? isAr
                  ? 'خروج من ملء الشاشة'
                  : 'Exit fullscreen'
                : isAr
                ? 'وضع ملء الشاشة'
                : 'Fullscreen command mode'
            }
            className="px-2.5 py-2 rounded-xl border text-[11px] font-extrabold text-[#F6D57A] flex items-center gap-1.5 hover:bg-white/10 cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: 'rgba(246, 213, 122, 0.08)',
              borderColor: 'rgba(246, 213, 122, 0.3)',
            }}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">
              {isFullscreen ? (isAr ? 'تصغير' : 'Exit') : isAr ? 'ملء الشاشة' : 'Focus'}
            </span>
          </button>
        </div>
      </div>

      {/* Subtle Breadcrumb Trail */}
      <div
        className="relative z-20 px-4 py-2 border-b flex items-center justify-between gap-2 text-[11px] overflow-x-auto no-scrollbar"
        style={{
          backgroundColor: 'rgba(5, 13, 24, 0.85)',
          borderColor: 'rgba(255, 255, 255, 0.08)',
        }}
      >
        <nav aria-label={isAr ? 'مسار التنقل داخل الخريطة' : 'Mind map breadcrumb'} className="flex items-center gap-2 whitespace-nowrap">
          <button
            type="button"
            onClick={() => handleSelectNode(GALAXY_CORE_NODE)}
            className={`cursor-pointer font-bold transition-colors ${
              selectedNode.id === 'apex-core' ? 'text-[#F6D57A]' : 'text-slate-400 hover:text-white'
            }`}
          >
            {isAr ? 'المجرة الرئيسية' : 'Core Galaxy'}
          </button>

          {selectedParentPillar && (
            <>
              <span className="text-slate-600">/</span>
              <button
                type="button"
                onClick={() => handleSelectNode(selectedParentPillar)}
                className="cursor-pointer font-bold text-slate-300 hover:text-white"
              >
                {isAr ? selectedParentPillar.shortTitleAr : selectedParentPillar.shortTitleEn}
              </button>
            </>
          )}

          {selectedNode.id !== 'apex-core' && (
            <>
              <span className="text-slate-600">/</span>
              <span className="font-extrabold" style={{ color: selectedNode.accentHex }}>
                {isAr ? selectedNode.shortTitleAr : selectedNode.shortTitleEn}
              </span>
            </>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setInspectorOpen((v) => !v)}
          className="text-[11px] font-bold text-emerald-300 hover:text-emerald-200 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1"
        >
          <Expand className="w-3 h-3" />
          <span>
            {inspectorOpen
              ? isAr
                ? 'إخفاء اللوحة'
                : 'Hide panel'
              : isAr
              ? 'إظهار لوحة المعرفة'
              : 'Show brief'}
          </span>
        </button>
      </div>

      {/* Main Split Stage: Free Pan/Zoom Canvas + Instant Knowledge Inspector */}
      <div
        className={`relative flex flex-col lg:flex-row ${
          isFullscreen ? 'flex-1 min-h-0' : 'min-h-[540px] lg:h-[650px]'
        }`}
      >
        {/* Interactive Galaxy Canvas */}
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          onClick={() => {
            if (searchDropdownOpen) setSearchDropdownOpen(false);
          }}
          className={`relative flex-1 overflow-hidden touch-none select-none ${
            isFullscreen ? 'min-h-[340px]' : 'h-[430px] sm:h-[520px] lg:h-full'
          } ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{
            background:
              'radial-gradient(circle at 50% 44%, #0E2942 0%, #071526 52%, #040A13 100%)',
          }}
        >
          {/* Architectural Subtle Grid Pattern (pure CSS, zero JS cost) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.28) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />

          {/* Transformed World Space (always dir=ltr so SVG Bezier coords & HTML cards align 1:1) */}
          <div
            dir="ltr"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: `${GALAXY_WORLD.width}px`,
              height: `${GALAXY_WORLD.height}px`,
              transformOrigin: '0 0',
              transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.scale})`,
              transition: isDragging
                ? 'none'
                : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
              willChange: 'transform',
            }}
          >
            {/* SVG Layer: Starfield + Orbit Rings + Neural Curves + Animated Pulses */}
            <svg
              width={GALAXY_WORLD.width}
              height={GALAXY_WORLD.height}
              viewBox={`0 0 ${GALAXY_WORLD.width} ${GALAXY_WORLD.height}`}
              className="absolute inset-0 pointer-events-none"
            >
              <defs>
                <radialGradient id="galaxyCoreHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(246, 213, 122, 0.34)" />
                  <stop offset="45%" stopColor="rgba(16, 185, 129, 0.14)" />
                  <stop offset="100%" stopColor="rgba(5, 13, 24, 0)" />
                </radialGradient>
              </defs>

              {/* Ambient Core Glow */}
              <circle cx={GALAXY_WORLD.cx} cy={GALAXY_WORLD.cy} r="280" fill="url(#galaxyCoreHalo)" />

              {/* Static Starfield */}
              {GALAXY_STARS.map((st, idx) => (
                <circle
                  key={`st-${idx}`}
                  cx={st.x}
                  cy={st.y}
                  r={st.r}
                  fill="#F8FAFC"
                  opacity={st.o}
                />
              ))}

              {/* Architectural Concentric Orbit Rings */}
              <circle
                cx={GALAXY_WORLD.cx}
                cy={GALAXY_WORLD.cy}
                r="190"
                fill="none"
                stroke="rgba(246, 213, 122, 0.2)"
                strokeWidth="1"
                strokeDasharray="6 10"
                className="neural-orbit-ring hidden md:block"
              />
              <circle
                cx={GALAXY_WORLD.cx}
                cy={GALAXY_WORLD.cy}
                r="345"
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="1"
              />
              <circle
                cx={GALAXY_WORLD.cx}
                cy={GALAXY_WORLD.cy}
                r="525"
                fill="none"
                stroke="rgba(255, 255, 255, 0.05)"
                strokeWidth="1"
                strokeDasharray="3 12"
              />

              {/* Cross-Pillar Synergy Arcs */}
              {NEURAL_SYNERGY_LINKS.map((link) => {
                const a = nodeMap.get(link.fromId);
                const b = nodeMap.get(link.toId);
                if (!a || !b) return null;
                const lit = activeLineageIds.has(a.id) && activeLineageIds.has(b.id);
                const mx = (a.x + b.x) / 2;
                const my = (a.y + b.y) / 2 - 36;
                const d = `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
                return (
                  <path
                    key={link.id}
                    d={d}
                    fill="none"
                    stroke={lit ? 'rgba(246, 213, 122, 0.52)' : 'rgba(255, 255, 255, 0.09)'}
                    strokeWidth={lit ? 1.8 : 1}
                    strokeDasharray="5 8"
                  />
                );
              })}

              {/* Core -> 5 Pillar Primary Pathways + Luminous Light Pulses */}
              {GALAXY_PILLAR_NODES.map((pillar) => {
                const d = buildCurvePath(GALAXY_CORE_NODE.x, GALAXY_CORE_NODE.y, pillar.x, pillar.y);
                const isLit =
                  activeLineageIds.has(pillar.id) ||
                  (trimmedQuery.length > 0 && searchMatchIds.has(pillar.id));
                const dim = selectedNode.id !== 'apex-core' && !isLit && !trimmedQuery;
                return (
                  <g key={`core-edge-${pillar.id}`} opacity={dim ? 0.25 : 1}>
                    <path
                      d={d}
                      fill="none"
                      stroke={pillar.accentHex}
                      strokeOpacity={isLit ? 0.72 : 0.34}
                      strokeWidth={isLit ? 3 : 2}
                      strokeLinecap="round"
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke={pillar.accentHex}
                      strokeWidth={isLit ? 4 : 2.5}
                      strokeLinecap="round"
                      className={isLit ? 'neural-pulse-stream' : 'neural-pulse-stream-slow'}
                      opacity={isLit ? 0.95 : 0.55}
                    />
                  </g>
                );
              })}

              {/* Pillar -> Visible Module Secondary Branches */}
              {visibleModules.map((mod) => {
                const parent = mod.parentId ? nodeMap.get(mod.parentId) : null;
                if (!parent) return null;
                const d = buildCurvePath(parent.x, parent.y, mod.x, mod.y);
                const isLit =
                  selectedNode.id === mod.id ||
                  (trimmedQuery.length > 0 && searchMatchIds.has(mod.id));
                const dim =
                  (selectedNode.id !== 'apex-core' && !activeLineageIds.has(mod.id) && !trimmedQuery) ||
                  (trimmedQuery.length > 0 && !searchMatchIds.has(mod.id));
                return (
                  <g key={`mod-edge-${mod.id}`} opacity={dim ? 0.2 : 1}>
                    <path
                      d={d}
                      fill="none"
                      stroke={mod.accentHex}
                      strokeOpacity={isLit ? 0.85 : 0.4}
                      strokeWidth={isLit ? 2.5 : 1.6}
                      strokeLinecap="round"
                    />
                    {isLit && (
                      <path
                        d={d}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        className="neural-pulse-stream"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Level 0: Center Sovereign Core Node */}
            <button
              type="button"
              dir={isAr ? 'rtl' : 'ltr'}
              onClick={() => handleSelectNode(GALAXY_CORE_NODE)}
              style={{
                position: 'absolute',
                left: `${GALAXY_CORE_NODE.x}px`,
                top: `${GALAXY_CORE_NODE.y}px`,
                transform: 'translate(-50%, -50%)',
                boxShadow:
                  selectedNode.id === 'apex-core'
                    ? '0 0 0 2px #F6D57A, 0 0 42px rgba(246, 213, 122, 0.36)'
                    : '0 14px 36px rgba(0, 0, 0, 0.55)',
              }}
              className="w-[168px] rounded-full border p-2.5 bg-[#081526]/95 border-[#C89B3C]/65 flex flex-col items-center gap-1.5 cursor-pointer transition-transform duration-200 hover:scale-[1.04]"
            >
              <EmblemAvatar
                src={GALAXY_CORE_NODE.image}
                alt={isAr ? GALAXY_CORE_NODE.titleAr : GALAXY_CORE_NODE.titleEn}
                accentHex="#F6D57A"
                sizeClass="w-20 h-20"
                roundedClass="rounded-full"
              />
              <span className="text-[13px] font-black text-[#F6D57A] leading-tight">
                {isAr ? GALAXY_CORE_NODE.shortTitleAr : GALAXY_CORE_NODE.shortTitleEn}
              </span>
              <span className="text-[10px] font-bold text-slate-300 tabular-nums pb-1">
                {isAr ? '5 ركائز · 19 قسماً' : '5 Pillars · 19 Modules'}
              </span>
            </button>

            {/* Level 1: 5 Pillar Glass Emblem Nodes */}
            {GALAXY_PILLAR_NODES.map((pillar) => {
              const isSelected = selectedNode.id === pillar.id;
              const isExpanded = viewMode === 'all' || expandedPillarIds.includes(pillar.pillarId || '');
              const isMatch = trimmedQuery.length > 0 && searchMatchIds.has(pillar.id);
              const isDim =
                (selectedNode.id !== 'apex-core' &&
                  !activeLineageIds.has(pillar.id) &&
                  selectedNode.pillarId !== pillar.pillarId &&
                  !trimmedQuery) ||
                (trimmedQuery.length > 0 &&
                  !isMatch &&
                  !visibleModules.some(
                    (m) => m.pillarId === pillar.pillarId && searchMatchIds.has(m.id)
                  ));

              const childCount = GALAXY_MODULE_NODES.filter(
                (m) => m.pillarId === pillar.pillarId
              ).length;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  dir={isAr ? 'rtl' : 'ltr'}
                  onClick={() => handleSelectNode(pillar)}
                  style={{
                    position: 'absolute',
                    left: `${pillar.x}px`,
                    top: `${pillar.y}px`,
                    transform: 'translate(-50%, -50%)',
                    opacity: isDim ? 0.34 : 1,
                    borderColor: isSelected || isMatch ? pillar.accentHex : 'rgba(255,255,255,0.18)',
                    boxShadow: isSelected
                      ? `0 0 0 1.5px ${pillar.accentHex}, 0 0 34px ${pillar.glowRgba}`
                      : isMatch
                      ? `0 0 24px ${pillar.glowRgba}`
                      : '0 14px 32px rgba(0, 0, 0, 0.45)',
                    background:
                      'linear-gradient(145deg, rgba(14, 34, 56, 0.94) 0%, rgba(7, 17, 30, 0.96) 100%)',
                  }}
                  className="w-[218px] rounded-2xl border p-3 flex items-center gap-3 text-start cursor-pointer transition-all duration-200 hover:scale-[1.03]"
                >
                  <EmblemAvatar
                    src={pillar.image}
                    alt={isAr ? pillar.titleAr : pillar.titleEn}
                    accentHex={pillar.accentHex}
                    sizeClass="w-14 h-14"
                    roundedClass="rounded-xl"
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p
                      className="text-[10px] font-black tabular-nums"
                      style={{ color: pillar.accentHex }}
                    >
                      {pillar.number} · {isAr ? `${childCount} أقسام` : `${childCount} modules`}
                    </p>
                    <p className="text-[13px] font-black text-white leading-snug truncate">
                      {isAr ? pillar.shortTitleAr : pillar.shortTitleEn}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {isExpanded
                        ? isAr
                          ? 'مفتوح على الخريطة'
                          : 'Expanded'
                        : isAr
                        ? 'اضغط للتوسيع'
                        : 'Tap to expand'}
                    </p>
                  </div>
                </button>
              );
            })}

            {/* Level 2: 19 Specialist Module Nodes */}
            {visibleModules.map((mod) => {
              const isSelected = selectedNode.id === mod.id;
              const isMatch = trimmedQuery.length > 0 && searchMatchIds.has(mod.id);
              const isDim =
                (selectedNode.id !== 'apex-core' &&
                  !activeLineageIds.has(mod.id) &&
                  selectedNode.pillarId !== mod.pillarId &&
                  !trimmedQuery) ||
                (trimmedQuery.length > 0 && !isMatch);

              return (
                <button
                  key={mod.id}
                  type="button"
                  dir={isAr ? 'rtl' : 'ltr'}
                  onClick={() => handleSelectNode(mod)}
                  style={{
                    position: 'absolute',
                    left: `${mod.x}px`,
                    top: `${mod.y}px`,
                    transform: 'translate(-50%, -50%)',
                    opacity: isDim ? 0.3 : 1,
                    borderColor: isSelected || isMatch ? mod.accentHex : 'rgba(255,255,255,0.16)',
                    boxShadow: isSelected
                      ? `0 0 0 1.5px ${mod.accentHex}, 0 0 24px ${mod.glowRgba}`
                      : '0 8px 20px rgba(0,0,0,0.38)',
                    backgroundColor: isSelected ? 'rgba(13, 35, 58, 0.98)' : 'rgba(8, 21, 38, 0.92)',
                  }}
                  className="w-[176px] rounded-xl border px-3 py-2 text-start cursor-pointer transition-all duration-200 hover:scale-[1.04]"
                >
                  <div className="flex items-center justify-between gap-1 text-[10px] font-bold tabular-nums">
                    <span style={{ color: mod.accentHex }}>{mod.number}</span>
                    <span className="text-slate-400">
                      {isAr ? `${mod.readMinutes} د` : `${mod.readMinutes}m`}
                    </span>
                  </div>
                  <p className="text-xs font-extrabold text-white truncate mt-0.5">
                    {isAr ? mod.shortTitleAr : mod.shortTitleEn}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Quiet Floating Interaction Hint */}
          <div className="pointer-events-none absolute bottom-3 start-3 z-10 rounded-lg px-2.5 py-1.5 bg-[#040A13]/80 border border-white/10 text-[10px] font-semibold text-slate-300">
            {isAr
              ? 'اسحب للتحريك · اضغط على أي عقدة للتفاصيل · Ctrl+Scroll للتكبير'
              : 'Drag to pan · Click any node to inspect · Ctrl+Scroll to zoom'}
          </div>
        </div>

        {/* Level 3: Instant Deep Knowledge Inspector Panel */}
        {inspectorOpen && (
          <aside
            aria-label={isAr ? 'لوحة المعرفة التفصيلية الفورية' : 'Instant Knowledge Briefing Panel'}
            className={`relative z-20 w-full lg:w-[375px] shrink-0 border-t lg:border-t-0 lg:border-s flex flex-col ${
              isFullscreen ? 'max-h-[45vh] lg:max-h-full' : ''
            }`}
            style={{
              background:
                'linear-gradient(180deg, rgba(10, 25, 44, 0.98) 0%, rgba(6, 15, 28, 0.99) 100%)',
              borderColor: 'rgba(255, 255, 255, 0.12)',
            }}
          >
            {/* Visual Architectural Header Banner */}
            <div className="relative h-36 sm:h-40 overflow-hidden shrink-0">
              <img
                src={selectedNode.image}
                alt={isAr ? selectedNode.titleAr : selectedNode.titleEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(5,13,24,0.22) 0%, rgba(5,13,24,0.68) 65%, rgba(10,25,44,1) 100%)',
                }}
              />
              <button
                type="button"
                onClick={() => setInspectorOpen(false)}
                aria-label={isAr ? 'إغلاق لوحة المعرفة' : 'Close knowledge panel'}
                className="absolute top-3 end-3 p-1.5 rounded-lg bg-[#040A13]/75 border border-white/15 text-slate-200 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-3 inset-x-4 space-y-1">
                <div className="flex items-center gap-2 text-[11px] font-bold tabular-nums">
                  <span style={{ color: selectedNode.accentHex }}>{selectedNode.number}</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-200 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {isAr ? `${selectedNode.readMinutes} د قراءة` : `${selectedNode.readMinutes} min`}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                  {isAr ? selectedNode.titleAr : selectedNode.titleEn}
                </h3>
              </div>
            </div>

            {/* Scrollable Deep Knowledge Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed">
                {isAr ? selectedNode.subtitleAr : selectedNode.subtitleEn}
              </p>

              {/* Golden Rule Highlight */}
              <div
                className="rounded-2xl border p-3.5 space-y-1.5"
                style={{
                  backgroundColor: selectedNode.softSurface,
                  borderColor: `${selectedNode.accentHex}55`,
                }}
              >
                <p
                  className="text-[11px] font-black"
                  style={{ color: selectedNode.accentHex }}
                >
                  {isAr ? 'القاعدة الذهبية الحاكمة' : 'Governing Golden Rule'}
                </p>
                <p className="text-xs sm:text-[13px] font-bold text-white leading-relaxed">
                  {isAr ? selectedNode.goldenRuleAr : selectedNode.goldenRuleEn}
                </p>
              </div>

              {/* 3 Executive Facts */}
              <div className="space-y-2">
                <p className="text-[11px] font-black text-slate-300">
                  {isAr ? 'أقوى 3 حقائق تنفيذية' : '3 High-Leverage Facts'}
                </p>
                <div className="space-y-2">
                  {(isAr ? selectedNode.factsAr : selectedNode.factsEn).map((fact, idx) => (
                    <div
                      key={`${selectedNode.id}-fact-${idx}`}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200"
                    >
                      <span
                        className="font-mono text-[10px] font-black tabular-nums pt-0.5 shrink-0"
                        style={{ color: selectedNode.accentHex }}
                      >
                        0{idx + 1}
                      </span>
                      <span>{fact}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Field Script / Formula with 1-Tap Copy */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-black text-[#F6D57A]">
                    {isAr ? 'الجملة / المعادلة الجاهزة للتطبيق' : 'Ready Field Script / Law'}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyText(
                        isAr ? selectedNode.fieldScriptAr : selectedNode.fieldScriptEn,
                        'script'
                      )
                    }
                    className="text-[11px] font-bold text-slate-300 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    {copiedField === 'script' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-300">{isAr ? 'تم النسخ' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{isAr ? 'نسخ' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs leading-relaxed text-white font-semibold">
                  {isAr ? selectedNode.fieldScriptAr : selectedNode.fieldScriptEn}
                </p>
              </div>

              {/* Today's Action */}
              <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.07] px-3.5 py-2.5 text-xs leading-relaxed text-emerald-100">
                <span className="font-black text-emerald-300">
                  {isAr ? 'تطبيق فوري اليوم: ' : 'Action Today: '}
                </span>
                <span>{isAr ? selectedNode.todayActionAr : selectedNode.todayActionEn}</span>
              </div>
            </div>

            {/* Sticky Action Footer inside Inspector */}
            <div className="p-4 border-t border-white/10 space-y-2.5 shrink-0 bg-[#060F1C]">
              {selectedNode.moduleId && (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setIsFullscreen(false);
                    onNavigate(selectedNode.moduleId!);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-2 cursor-pointer transition-transform hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(135deg, #F6D57A 0%, #C89B3C 100%)',
                    color: '#0B1F33',
                  }}
                >
                  <span>{isAr ? 'افتح القسم الكامل للتعمّق' : 'Open Full Module'}</span>
                  <DirArrow className="w-4 h-4" />
                </button>
              )}

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const prompt = isAr
                      ? `${selectedNode.titleAr}\nالقاعدة الذهبية: ${selectedNode.goldenRuleAr}\n${selectedNode.factsAr.join('\n')}`
                      : `${selectedNode.titleEn}\nGolden Rule: ${selectedNode.goldenRuleEn}\n${selectedNode.factsEn.join('\n')}`;
                    onAskAiAboutNode(prompt);
                  }}
                  className="py-2 px-2 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/10 text-[11px] font-bold text-white flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span className="truncate">{isAr ? 'الشارح' : 'AI Coach'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleSpeech}
                  className="py-2 px-2 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/10 text-[11px] font-bold text-white flex items-center justify-center gap-1 cursor-pointer"
                >
                  {isSpeaking ? (
                    <>
                      <Square className="w-3 h-3 text-rose-400 shrink-0" />
                      <span>{isAr ? 'إيقاف' : 'Stop'}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-[#F6D57A] shrink-0" />
                      <span>{isAr ? 'استمع' : 'Listen'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const fullBrief = isAr
                      ? `${selectedNode.titleAr}\n- القاعدة الذهبية: ${selectedNode.goldenRuleAr}\n- حقائق:\n${selectedNode.factsAr.map((f) => `  • ${f}`).join('\n')}\n- سكريبت: ${selectedNode.fieldScriptAr}\n- تطبيق اليوم: ${selectedNode.todayActionAr}`
                      : `${selectedNode.titleEn}\n- Golden Rule: ${selectedNode.goldenRuleEn}\n- Facts:\n${selectedNode.factsEn.map((f) => `  • ${f}`).join('\n')}\n- Script: ${selectedNode.fieldScriptEn}\n- Today's Action: ${selectedNode.todayActionEn}`;
                    handleCopyText(fullBrief, 'brief');
                  }}
                  className="py-2 px-2 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/10 text-[11px] font-bold text-white flex items-center justify-center gap-1 cursor-pointer"
                >
                  {copiedField === 'brief' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="text-emerald-300">{isAr ? 'نُسخ' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                      <span>{isAr ? 'الخلاصة' : 'Brief'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
