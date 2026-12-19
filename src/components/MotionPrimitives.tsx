import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { WebGLFogPalette } from '../hooks/useThemePalette';

/* ============================================================================
 * 1. AmbientDaylightBackdrop (Live WebGL2 Solar Fog & Sunbeams + CSS Aurora Fallback)
 * Directly inspired by Lumen Roof & Solar Fog in awsome_prompts_cd35a090.md:
 * - Fullscreen-triangle 5-octave rotated FBM volumetric fog & diagonal sunbeams
 * - Smooth exponential color interpolation when switching any of the 5 themes
 * - Subtle pointer parallax, capped 720px buffer, auto-pauses on hidden tab, Focus Mode, or reduced motion
 * ============================================================================ */
interface AmbientDaylightBackdropProps {
  focusMode?: boolean;
  webglPalette?: WebGLFogPalette;
}

const DEFAULT_WEBGL_PALETTE: WebGLFogPalette = {
  fogA: [0.97, 0.94, 0.87],
  fogB: [0.80, 0.88, 0.96],
  glow: [0.98, 0.78, 0.38],
  rayStrength: 0.22,
};

const MOTES = [
  { left: '8%', top: '76%', size: 5, dur: '11s', delay: '0s', token: 'var(--sc-accent)' },
  { left: '16%', top: '34%', size: 4, dur: '13s', delay: '1.2s', token: 'var(--sc-cta-bg)' },
  { left: '25%', top: '62%', size: 6, dur: '12s', delay: '2.1s', token: 'var(--sc-accent-2)' },
  { left: '36%', top: '24%', size: 4, dur: '10.5s', delay: '0.6s', token: 'var(--sc-accent)' },
  { left: '46%', top: '82%', size: 5, dur: '13.5s', delay: '3.0s', token: 'var(--sc-cta-bg)' },
  { left: '58%', top: '42%', size: 4, dur: '11.4s', delay: '1.8s', token: 'var(--sc-accent-2)' },
  { left: '68%', top: '70%', size: 6, dur: '14s', delay: '0.4s', token: 'var(--sc-accent)' },
  { left: '78%', top: '28%', size: 5, dur: '11.8s', delay: '2.6s', token: 'var(--sc-cta-bg)' },
  { left: '88%', top: '56%', size: 4, dur: '10.8s', delay: '1.5s', token: 'var(--sc-accent-2)' },
  { left: '93%', top: '36%', size: 6, dur: '12.6s', delay: '0.9s', token: 'var(--sc-accent)' },
];

export const AmbientDaylightBackdrop: React.FC<AmbientDaylightBackdropProps> = ({
  focusMode = false,
  webglPalette = DEFAULT_WEBGL_PALETTE,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetPaletteRef = useRef<WebGLFogPalette>(webglPalette);
  const [webglActive, setWebglActive] = useState(false);

  useEffect(() => {
    targetPaletteRef.current = webglPalette;
  }, [webglPalette]);

  useEffect(() => {
    if (focusMode || typeof window === 'undefined') {
      setWebglActive(false);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileOrCoarse =
      window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || isMobileOrCoarse) {
      setWebglActive(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });

    if (!gl) {
      setWebglActive(false);
      return;
    }

    const vsSource = `#version 300 es
      void main() {
        vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
        gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
      }`;

    const fsSource = `#version 300 es
      precision highp float;
      uniform vec2 R;
      uniform float T;
      uniform vec2 M;
      uniform vec3 uFogA;
      uniform vec3 uFogB;
      uniform vec3 uGlow;
      uniform float uRay;
      out vec4 O;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float a = 0.5, s = 0.0;
        mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
        p = mat2(0.8, 0.6, -0.6, 0.8) * p + 5.3;
        for (int i = 0; i < 5; i++) {
          s += a * noise(p);
          p = m * p;
          a *= 0.5;
        }
        return s;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / R;
        uv.y = 1.0 - uv.y;
        float asp = R.x / max(R.y, 1.0);
        vec2 p = vec2(uv.x * asp, uv.y) + (M - 0.5) * 0.035;

        float t = T * 0.038;
        vec2 w = vec2(
          fbm(p * 1.25 + vec2(t, -t * 0.6)),
          fbm(p * 1.25 + vec2(-t * 0.8, t) + 7.0)
        );
        float d = fbm(p * 1.85 + w * 1.65 + vec2(t * 1.4, -t * 0.9));
        float e = fbm(p * 0.85 - w + vec2(-t, t * 0.45) + 3.0);

        // Resting volumetric bottom silk mist + soft side air + wisps
        float low = smoothstep(0.64, 1.04, uv.y + (d - 0.5) * 0.34);
        float side = smoothstep(0.24, 0.0, uv.x + (e - 0.5) * 0.25)
                   + smoothstep(0.76, 1.0, uv.x + (e - 0.5) * 0.25);
        side *= smoothstep(0.18, 0.58, uv.y) * 0.24;
        float wisps = smoothstep(0.46, 0.80, d)
                    * smoothstep(0.10, 0.52, uv.y)
                    * smoothstep(0.92, 0.52, uv.y) * 0.22;

        // Gentle diagonal sunbeam caustics from upper corner
        float ray = pow(
          max(0.0, 1.0 - abs((uv.x - 0.55) * 1.05 - (uv.y - 0.08) * 0.48 + (d - 0.5) * 0.16)),
          2.8
        );

        float a = clamp(low * 0.58 + side + wisps + ray * 0.18, 0.0, 0.68);
        vec3 col = mix(uFogB, uFogA, clamp(d * 1.12, 0.0, 1.0));

        // Warm mouse-reactive atmospheric solar spot
        vec2 beamOrigin = vec2(0.76, 0.18) + (M - 0.5) * 0.10;
        vec2 delta = (uv - beamOrigin) * vec2(1.2, 1.9);
        float spot = exp(-dot(delta, delta) * 2.4);
        col = mix(col, uGlow, clamp(spot * 0.48 + ray * uRay, 0.0, 0.65));

        O = vec4(col * a, a);
      }`;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) {
      setWebglActive(false);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      setWebglActive(false);
      return;
    }

    gl.useProgram(prog);
    const uR = gl.getUniformLocation(prog, 'R');
    const uT = gl.getUniformLocation(prog, 'T');
    const uM = gl.getUniformLocation(prog, 'M');
    const uFogA = gl.getUniformLocation(prog, 'uFogA');
    const uFogB = gl.getUniformLocation(prog, 'uFogB');
    const uGlow = gl.getUniformLocation(prog, 'uGlow');
    const uRay = gl.getUniformLocation(prog, 'uRay');

    const resize = () => {
      const w = Math.max(320, Math.round(Math.min(window.innerWidth, 720)));
      const h = Math.max(240, Math.round((w * window.innerHeight) / Math.max(window.innerWidth, 1)));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    resize();

    let mx = 0.5;
    let my = 0.35;
    let smx = 0.5;
    let smy = 0.35;

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / Math.max(window.innerWidth, 1);
      my = e.clientY / Math.max(window.innerHeight, 1);
    };

    let isScrolling = false;
    let scrollEndTimer = 0;

    const onScroll = () => {
      isScrolling = true;
      if (scrollEndTimer) window.clearTimeout(scrollEndTimer);
      scrollEndTimer = window.setTimeout(() => {
        isScrolling = false;
      }, 180);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const cur: WebGLFogPalette = {
      fogA: [...targetPaletteRef.current.fogA] as [number, number, number],
      fogB: [...targetPaletteRef.current.fogB] as [number, number, number],
      glow: [...targetPaletteRef.current.glow] as [number, number, number],
      rayStrength: targetPaletteRef.current.rayStrength,
    };

    let rafId = 0;
    let lastNow = performance.now();
    const startNow = lastNow;
    setWebglActive(true);

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;

      if (!document.hidden && !isScrolling) {
        const k = 1 - Math.exp(-dt * 3.5);
        const tgt = targetPaletteRef.current;

        smx += (mx - smx) * (1 - Math.exp(-dt * 2.2));
        smy += (my - smy) * (1 - Math.exp(-dt * 2.2));

        for (let i = 0; i < 3; i++) {
          cur.fogA[i] += (tgt.fogA[i] - cur.fogA[i]) * k;
          cur.fogB[i] += (tgt.fogB[i] - cur.fogB[i]) * k;
          cur.glow[i] += (tgt.glow[i] - cur.glow[i]) * k;
        }
        cur.rayStrength += (tgt.rayStrength - cur.rayStrength) * k;

        gl.uniform2f(uR, canvas.width, canvas.height);
        gl.uniform1f(uT, (now - startNow) / 1000);
        gl.uniform2f(uM, smx, smy);
        gl.uniform3f(uFogA, cur.fogA[0], cur.fogA[1], cur.fogA[2]);
        gl.uniform3f(uFogB, cur.fogB[0], cur.fogB[1], cur.fogB[2]);
        gl.uniform3f(uGlow, cur.glow[0], cur.glow[1], cur.glow[2]);
        gl.uniform1f(uRay, cur.rayStrength);

        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      if (scrollEndTimer) window.clearTimeout(scrollEndTimer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [focusMode]);

  if (focusMode) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none no-print select-none"
    >
      {/* Ambient Radial Aurora Orbs (Smoothly backs WebGL & stays crisp if WebGL off) */}
      <div
        className="absolute -top-36 -right-24 w-[560px] h-[560px] rounded-full animate-aurora-slow opacity-85"
        style={{
          background:
            'radial-gradient(circle, var(--sc-orb-1, rgba(2,132,199,0.16)) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -top-20 -left-24 w-[500px] h-[500px] rounded-full animate-aurora-reverse opacity-80"
        style={{
          background:
            'radial-gradient(circle, var(--sc-orb-2, rgba(245,158,11,0.16)) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-36 left-1/3 w-[560px] h-[420px] rounded-full animate-aurora-slow opacity-70"
        style={{
          background:
            'radial-gradient(circle, var(--sc-orb-3, rgba(101,163,13,0.12)) 0%, transparent 74%)',
        }}
      />

      {/* Live WebGL2 Solar Fog & Sunbeams Layer */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
          webglActive ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Gentle Floating Light Motes (desktop only to keep mobile scroll at 60fps) */}
      <div className="hidden md:block">
        {MOTES.map((m, idx) => (
          <span
            key={idx}
            className="absolute rounded-full animate-mote opacity-55"
            style={
              {
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                backgroundColor: m.token,
                '--mote-dur': m.dur,
                '--mote-delay': m.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. ScrollProgressBar
 * Theme-synced reading progress hairline at top edge.
 * ============================================================================ */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-50 origin-left rtl:origin-right pointer-events-none no-print"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--sc-accent, #0284C7), var(--sc-accent-2, #65A30D))',
      }}
    />
  );
};

/* ============================================================================
 * 3. WordReveal
 * Word-by-word masked rising entrance (Lumen / Noa / Krung style).
 * Strictly splits on whitespace so Arabic ligatures & tashkeel stay 100% intact.
 * ============================================================================ */
interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  className = '',
  delay = 0,
}) => {
  const tokens = text.split(/(\s+)/);
  let wordCounter = 0;

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (/^\s+$/.test(token)) {
          return <React.Fragment key={idx}>{token}</React.Fragment>;
        }
        const currentWordIdx = wordCounter++;
        return (
          <span key={idx} className="word-mask">
            <motion.span
              className="inline-block"
              initial={{ y: '112%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.48,
                delay: delay + Math.min(currentWordIdx * 0.032, 0.38),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {token}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};

/* ============================================================================
 * 4. TiltGlassCard
 * Tactile 3D tilt + radial pointer sheen + optional liquid glass hairline rim.
 * Inspired by Facet Glass, Mossline & Asme. Auto-disables on touch/reduced motion.
 * ============================================================================ */
interface TiltGlassCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
  glowColor?: string;
  liquidRim?: boolean;
  onClick?: () => void;
}

export const TiltGlassCard: React.FC<TiltGlassCardProps> = ({
  children,
  className = '',
  style,
  maxTilt = 4,
  glowColor = 'var(--sc-orb-1, rgba(2, 132, 199, 0.16))',
  liquidRim = true,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
  );
  const [sheen, setSheen] = useState({ x: 50, y: 50, opacity: 0 });
  const [interactiveEnabled, setInteractiveEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setInteractiveEnabled(finePointer && !reduced);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactiveEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * (maxTilt * 2);
    const rotX = (0.5 - py) * (maxTilt * 2);

    setTransformStyle(
      `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(
        2
      )}deg) scale3d(1.01,1.01,1.01)`
    );
    setSheen({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setSheen((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform: interactiveEnabled ? transformStyle : undefined,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative overflow-hidden ${liquidRim ? 'liquid-glass-light' : ''} ${className}`}
    >
      {interactiveEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: sheen.opacity,
            background: `radial-gradient(360px circle at ${sheen.x}% ${sheen.y}%, ${glowColor}, transparent 68%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

/* ============================================================================
 * 5. AnimatedCounter
 * Smooth cubic ease-out number count-up (Mossline / Lauberhorn style).
 * ============================================================================ */
interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  localeFormat?: boolean;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 750,
  localeFormat = false,
  className = '',
}) => {
  const [displayValue, setDisplayValue] = useState<number>(value);
  const prevValueRef = useRef<number>(0);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayValue(value);
      prevValueRef.current = value;
      return;
    }

    const startVal = prevValueRef.current;
    const endVal = value;
    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (endVal - startVal) * eased;
      setDisplayValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(endVal);
        prevValueRef.current = endVal;
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, durationMs]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : localeFormat
      ? Math.round(displayValue).toLocaleString()
      : Math.round(displayValue).toString();

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

/* ============================================================================
 * 6. StaggerItem
 * Smooth entrance stagger for cards & feature grids.
 * ============================================================================ */
interface StaggerItemProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  index = 0,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.34,
        delay: Math.min(index * 0.055, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
