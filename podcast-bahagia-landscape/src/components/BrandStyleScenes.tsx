import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const smoothGlide = Easing.bezier(0.22, 1, 0.36, 1);
const smoothEase = Easing.bezier(0.25, 0.1, 0.25, 1);

/**
 * Lapisan sinematik halus (film grain statis + vignette tepi) agar footage kamera
 * dan motion graphics menyatu seperti hasil grade editor profesional.
 */
export const CinematicOverlay: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {/* Subtle edge vignette */}
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 48%, transparent 56%, rgba(4, 6, 11, 0.58) 100%)',
      }}
    />
    {/* Subtle static SVG film grain (100% deterministik) */}
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.035}}>
      <filter id="pro-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#pro-grain)" />
    </svg>
  </AbsoluteFill>
);

/**
 * 1. KineticCallout: Tipografi editorial tajam di samping pembicara
 * dengan tracking rapat (-0.04em), eyebrow tipis, dan layered depth shadow.
 */
export const KineticCallout: React.FC<{
  eyebrow?: string;
  lines: {text: string; accent?: boolean; startOffset: number; size?: number}[];
  startFrame: number;
  endFrame: number;
  x?: number;
  y?: number;
}> = ({eyebrow, lines, startFrame, endFrame, x = 1040, y = 240}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const exit = interpolate(frame, [Math.max(startFrame, endFrame - 14), endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothEase,
  });
  const exitLift = interpolate(frame, [Math.max(startFrame, endFrame - 14), endFrame], [0, -10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothEase,
  });
  const driftY = interpolate(local, [0, Math.max(1, endFrame - startFrame)], [0, -8], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        opacity: exit,
        transform: `translateY(${driftY + exitLift}px)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 6,
        fontFamily: 'Inter, system-ui, sans-serif',
        pointerEvents: 'none',
      }}
    >
      {eyebrow && (
        <div
          style={{
            color: '#94A3B8',
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            marginBottom: 4,
          }}
        >
          {eyebrow}
        </div>
      )}
      {lines.map((line, i) => {
        const lineLocal = local - line.startOffset;
        if (lineLocal < 0) return null;
        const p = spring({
          frame: lineLocal,
          fps,
          config: {damping: 24, stiffness: 150, mass: 1},
        });
        const blur = interpolate(lineLocal, [0, 10], [3.5, 0], {extrapolateRight: 'clamp'});
        return (
          <div
            key={i}
            style={{
              color: line.accent ? '#FF6B3D' : '#F8FAFC',
              fontSize: line.size ?? (line.accent ? 84 : 50),
              fontWeight: 900,
              lineHeight: 0.94,
              letterSpacing: '-0.04em',
              textTransform: 'uppercase',
              opacity: Math.min(1, p * 1.25),
              filter: blur > 0.1 ? `blur(${blur}px)` : undefined,
              transform: `translateY(${(1 - p) * 20}px) scale(${0.96 + 0.04 * p})`,
              textShadow: line.accent
                ? '0 4px 0 rgba(124, 34, 12, 0.65), 0 18px 36px rgba(0, 0, 0, 0.72)'
                : '0 10px 28px rgba(0, 0, 0, 0.78)',
            }}
          >
            {line.text}
          </div>
        );
      })}
    </div>
  );
};

/**
 * 2. DarkStage: Panggung studio gelap ber-spotlight volumetrik + lantai reflektif +
 * transisi whip-zoom 7 frame (bukan fade lambat ala PowerPoint).
 */
const DarkStage: React.FC<{
  startFrame: number;
  endFrame: number;
  children: React.ReactNode;
}> = ({startFrame, endFrame, children}) => {
  const frame = useCurrentFrame();

  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const total = Math.max(1, endFrame - startFrame);

  const enterP = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });
  const exitP = interpolate(frame, [endFrame - 14, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothEase,
  });

  const opacity = Math.min(enterP, exitP);
  const glideScale =
    local < 14
      ? interpolate(enterP, [0, 1], [1.035, 1])
      : interpolate(exitP, [0, 1], [0.985, 1]);
  const glideBlur =
    local < 10
      ? interpolate(local, [0, 10], [3.5, 0])
      : frame > endFrame - 10
        ? interpolate(frame, [endFrame - 10, endFrame], [0, 3])
        : 0;

  // Micro-drift kamera agar panggung terasa hidup
  const ambientDrift = interpolate(local, [0, total], [1, 1.024]);

  return (
    <AbsoluteFill
      style={{
        opacity,
        background: '#05070D',
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <AbsoluteFill
        style={{
          transform: `scale(${glideScale * ambientDrift})`,
          filter: glideBlur > 0.1 ? `blur(${glideBlur}px)` : undefined,
          background:
            'radial-gradient(ellipse 68% 58% at 50% 34%, rgba(28, 49, 88, 0.58) 0%, rgba(10, 15, 28, 0.92) 58%, #05070D 100%)',
        }}
      >
        {/* Volumetric top spotlight beam */}
        <div
          style={{
            position: 'absolute',
            left: '20%',
            top: -120,
            width: '60%',
            height: 760,
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(148, 197, 255, 0.14) 0%, transparent 72%)',
            pointerEvents: 'none',
          }}
        />

        {/* Subtle horizon line & reflective studio floor */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 225,
            height: 1,
            background:
              'linear-gradient(90deg, transparent 8%, rgba(255,255,255,0.16) 50%, transparent 92%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 225,
            background:
              'linear-gradient(180deg, rgba(22, 35, 62, 0.28) 0%, rgba(5, 7, 13, 0.96) 78%)',
          }}
        />

        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * 3. Cutaway #1 (00:05.5 - 00:14.5): "Bahagia Itu Melepaskan"
 * 3D luminous glass/gold sphere dengan specular highlight & refleksi lantai nyata,
 * sementara 3 blok monolit 3D (HARTA, OBSESI, EGO) jatuh menjauh dengan depth blur.
 */
export const CutawayReleasing: React.FC<{startFrame: number; endFrame: number}> = ({
  startFrame,
  endFrame,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - startFrame;

  const t = interpolate(local, [18, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  const blocks = [
    {label: 'HARTA', x: -175, delay: 8, rotDir: -1},
    {label: 'OBSESI', x: 0, delay: 20, rotDir: 0.4},
    {label: 'EGO', x: 175, delay: 32, rotDir: 1},
  ];

  const orbEnter = spring({
    frame: Math.max(0, local - 4),
    fps,
    config: {damping: 26, stiffness: 130},
  });
  const orbY = -t * 95 + Math.sin(local / 22) * 5;

  return (
    <DarkStage startFrame={startFrame} endFrame={endFrame}>
      {/* Sisi Kiri: 3D Luminous Core + Monolith Weight Blocks */}
      <div
        style={{
          position: 'absolute',
          left: 170,
          top: 150,
          width: 700,
          height: 700,
          perspective: '1000px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Refleksi cahaya di lantai studio */}
        <div
          style={{
            position: 'absolute',
            bottom: 42,
            width: 300 - t * 60,
            height: 32,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(245, 166, 35, 0.36) 0%, transparent 72%)',
            filter: 'blur(8px)',
          }}
        />

        {/* Outer halo ring tipis */}
        <div
          style={{
            position: 'absolute',
            transform: `translateY(${orbY}px) scale(${orbEnter * (1 + t * 0.12)})`,
            width: 270,
            height: 270,
            borderRadius: '50%',
            border: '1px solid rgba(245, 166, 35, 0.25)',
            boxShadow: '0 0 110px rgba(245, 166, 35, 0.24)',
          }}
        />

        {/* 3D Shaded Glass-Gold Sphere */}
        <div
          style={{
            position: 'relative',
            transform: `translateY(${orbY}px) scale(${orbEnter})`,
            width: 206,
            height: 206,
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 34% 28%, #FFFBEB 0%, #FCD34D 22%, #D97706 62%, #451A03 100%)',
            boxShadow:
              'inset -14px -18px 34px rgba(15, 7, 2, 0.65), inset 10px 10px 24px rgba(255, 255, 255, 0.55), 0 28px 70px rgba(245, 158, 11, 0.42)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              color: '#1C0F04',
              fontWeight: 900,
              fontSize: 22,
              letterSpacing: '0.18em',
              opacity: 0.85,
            }}
          >
            HATI
          </span>
        </div>

        {/* 3 Blok beban ber-bevel 3D jatuh & memudar ke kedalaman */}
        {blocks.map((b, idx) => {
          const drop = interpolate(local, [b.delay, b.delay + 72], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: smoothGlide,
          });
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                transform: `translate(${b.x}px, ${78 + drop * 195}px) rotateX(${18 + drop * 22}deg) rotateZ(${b.rotDir * drop * 11}deg) scale(${1 - drop * 0.08})`,
                opacity: 1 - drop * 0.62,
                filter: drop > 0.35 ? `blur(${(drop - 0.35) * 3.5}px)` : undefined,
                width: 144,
                height: 74,
                borderRadius: 14,
                background: 'linear-gradient(165deg, #253045 0%, #0E1422 100%)',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                boxShadow:
                  'inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 22px 42px rgba(0, 0, 0, 0.72)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#94A3B8',
                fontWeight: 800,
                fontSize: 18,
                letterSpacing: '0.12em',
              }}
            >
              {b.label}
            </div>
          );
        })}
      </div>

      {/* Sisi Kanan: Tipografi Editorial */}
      <KineticCallout
        eyebrow="INTI REFLEKSI"
        startFrame={startFrame + 8}
        endFrame={endFrame}
        x={940}
        y={290}
        lines={[
          {text: 'BUKAN PUNYA', startOffset: 0, size: 46},
          {text: 'SEGALA-GALANYA.', startOffset: 8, size: 54},
          {text: 'MELEPASKAN.', startOffset: 58, accent: true, size: 88},
        ]}
      />
    </DarkStage>
  );
};

/**
 * 4. ComparisonCardsOverlay (00:15.5 - 00:21.5):
 * Kartu perbandingan 3D perspective-tilted dengan specular rim & ikon SVG presisi
 * (mengadaptasi kartu "RIGHT / WRONG" referensi dengan sentuhan editorial premium).
 */
export const ComparisonCardsOverlay: React.FC<{startFrame: number; endFrame: number}> = ({
  startFrame,
  endFrame,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const exit = interpolate(frame, [Math.max(startFrame, endFrame - 14), endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothEase,
  });

  const c1 = spring({frame: local, fps, config: {damping: 25, stiffness: 145}});
  const c2 = spring({frame: Math.max(0, local - 52), fps, config: {damping: 25, stiffness: 145}});
  const float1 = Math.sin(local / 22) * 3;
  const float2 = Math.sin((local + 20) / 22) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        top: 96,
        left: '50%',
        marginLeft: -330,
        width: 660,
        opacity: exit,
        perspective: '1100px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <div
        style={{
          color: '#CBD5E1',
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          textShadow: '0 4px 16px rgba(0,0,0,0.8)',
        }}
      >
        RUANG DI DALAM HATI
      </div>

      <div style={{display: 'flex', gap: 28}}>
        {/* Kartu 1: Sempit (Dark Matte 3D Tilt) */}
        <div
          style={{
            width: 284,
            padding: '28px 24px',
            borderRadius: 20,
            background: 'linear-gradient(160deg, rgba(24, 32, 48, 0.96), rgba(10, 14, 24, 0.98))',
            border: '1px solid rgba(255, 107, 61, 0.35)',
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.18), 0 30px 60px rgba(0, 0, 0, 0.65)',
            transform: `rotateY(6deg) translateY(${(1 - c1) * 26 + float1}px) scale(${0.92 + 0.08 * c1})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <svg width={58} height={58} viewBox="0 0 58 58">
            <circle cx={29} cy={29} r={27} fill="rgba(239, 68, 68, 0.18)" stroke="#EF4444" strokeWidth={2} />
            <path d="M20 20 L38 38 M38 20 L20 38" stroke="#EF4444" strokeWidth={3.5} strokeLinecap="round" />
          </svg>
          <div style={{color: '#F8FAFC', fontSize: 26, fontWeight: 900, letterSpacing: '-0.02em'}}>
            SEMPIT
          </div>
          <div style={{color: '#94A3B8', fontSize: 16, textAlign: 'center', lineHeight: 1.4}}>
            Harta &amp; jabatan masuk semua ke hati
          </div>
        </div>

        {/* Kartu 2: Lapang (Ivory Paper 3D Tilt) */}
        {local >= 52 && (
          <div
            style={{
              width: 284,
              padding: '28px 24px',
              borderRadius: 20,
              background: 'linear-gradient(160deg, #FFFFFF 0%, #E8ECEF 100%)',
              border: '1px solid rgba(255,255,255,0.9)',
              boxShadow:
                'inset 0 2px 0 #FFFFFF, 0 30px 60px rgba(0, 0, 0, 0.65)',
              transform: `rotateY(-6deg) translateY(${(1 - c2) * 26 + float2}px) scale(${0.92 + 0.08 * c2})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <svg width={58} height={58} viewBox="0 0 58 58">
              <circle cx={29} cy={29} r={27} fill="rgba(16, 185, 129, 0.14)" stroke="#10B981" strokeWidth={2} />
              <path
                d="M18 30 L26 38 L41 21"
                fill="none"
                stroke="#10B981"
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div style={{color: '#0F172A', fontSize: 26, fontWeight: 900, letterSpacing: '-0.02em'}}>
              LAPANG
            </div>
            <div style={{color: '#475569', fontSize: 16, textAlign: 'center', lineHeight: 1.4}}>
              Hanya Pemilik segalanya di hati
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * 5. CutawayGearsOverload (00:22.0 - 00:31.5):
 * Roda gigi metalik ber-gradien bevel + inner machined ring + bayangan lantai studio.
 */
const MetallicGearSVG: React.FC<{
  id: string;
  size: number;
  stops: [string, string, string];
  angle: number;
  teeth?: number;
}> = ({id, size, stops, angle, teeth = 10}) => {
  const rOuter = size * 0.46;
  const rInner = size * 0.37;
  const cx = size / 2;
  const cy = size / 2;
  const pts: string[] = [];

  for (let i = 0; i < teeth * 2; i++) {
    const a1 = (i * Math.PI) / teeth;
    const a2 = ((i + 0.48) * Math.PI) / teeth;
    const r = i % 2 === 0 ? rOuter : rInner;
    pts.push(`${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)}`);
    pts.push(`${cx + r * Math.cos(a2)},${cy + r * Math.sin(a2)}`);
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        transform: `rotate(${angle}deg)`,
        filter: 'drop-shadow(0 24px 36px rgba(0, 0, 0, 0.72))',
      }}
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={stops[0]} />
          <stop offset="50%" stopColor={stops[1]} />
          <stop offset="100%" stopColor={stops[2]} />
        </linearGradient>
      </defs>
      <polygon points={pts.join(' ')} fill={`url(#${id})`} stroke="rgba(255,255,255,0.28)" strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={size * 0.27} fill="none" stroke="rgba(0,0,0,0.32)" strokeWidth={4} />
      <circle cx={cx} cy={cy} r={size * 0.25} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={size * 0.14} fill="#060912" stroke="rgba(255,255,255,0.18)" strokeWidth={2} />
    </svg>
  );
};

export const CutawayGearsOverload: React.FC<{startFrame: number; endFrame: number}> = ({
  startFrame,
  endFrame,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  const rot = local * 1.25;

  return (
    <DarkStage startFrame={startFrame} endFrame={endFrame}>
      <KineticCallout
        eyebrow="BEBAN DUNIAWI"
        startFrame={startFrame + 6}
        endFrame={endFrame}
        x={150}
        y={270}
        lines={[
          {text: 'JIKA JADI PESAING', startOffset: 0, size: 46},
          {text: 'ALLAH DI HATI...', startOffset: 10, size: 54},
          {text: 'CAPEK.', startOffset: 54, accent: true, size: 118},
        ]}
      />

      {/* 3 Roda gigi metalik dengan refleksi bayangan lantai */}
      <div
        style={{
          position: 'absolute',
          right: 160,
          top: 215,
          width: 660,
          height: 540,
          perspective: '1000px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 70,
            right: 60,
            bottom: 32,
            height: 30,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(0,0,0,0.75) 0%, transparent 72%)',
            filter: 'blur(8px)',
          }}
        />
        <div style={{position: 'absolute', left: 10, top: 145}}>
          <MetallicGearSVG
            id="gear-steel"
            size={250}
            stops={['#94A3B8', '#475569', '#1E293B']}
            angle={rot}
            teeth={12}
          />
        </div>
        <div style={{position: 'absolute', left: 222, top: 68}}>
          <MetallicGearSVG
            id="gear-gold"
            size={232}
            stops={['#FDE68A', '#E8A855', '#92400E']}
            angle={-rot * 1.08}
            teeth={10}
          />
        </div>
        <div style={{position: 'absolute', left: 410, top: 185}}>
          <MetallicGearSVG
            id="gear-silver"
            size={196}
            stops={['#FFFFFF', '#CBD5E1', '#64748B']}
            angle={rot * 1.25}
            teeth={9}
          />
        </div>
      </div>
    </DarkStage>
  );
};

/**
 * 6. CutawayTitipanDoc (00:41.8 - 00:48.0):
 * Lembar kertas editorial 3D miring melayang (anti tampilan dashboard SaaS!),
 * lengkap dengan animasi sapuan stabilo (highlighter sweep) dan stempel "TITIPAN".
 */
export const CutawayTitipanDoc: React.FC<{startFrame: number; endFrame: number}> = ({
  startFrame,
  endFrame,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - startFrame;

  const enter = spring({frame: local, fps, config: {damping: 26, stiffness: 135}});
  const floatY = Math.sin(local / 24) * 5;
  const highlightSweep = interpolate(local, [58, 98], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });
  const stampPop = spring({
    frame: Math.max(0, local - 82),
    fps,
    config: {damping: 22, stiffness: 180},
  });

  return (
    <DarkStage startFrame={startFrame} endFrame={endFrame}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: '1300px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 60,
        }}
      >
        {/* Bayangan lembar kertas di lantai */}
        <div
          style={{
            position: 'absolute',
            bottom: 188,
            width: 560,
            height: 36,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(0, 0, 0, 0.8) 0%, transparent 72%)',
            filter: 'blur(10px)',
          }}
        />

        {/* Lembar kertas editorial 3D miring */}
        <div
          style={{
            width: 680,
            padding: '54px 58px',
            borderRadius: 12,
            background: 'linear-gradient(155deg, #FAF8F5 0%, #EAE5DC 100%)',
            boxShadow:
              'inset 0 2px 0 #FFFFFF, -18px 34px 74px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255,255,255,0.4)',
            transform: `rotateY(-8deg) rotateX(6deg) rotateZ(-1.2deg) translateY(${(1 - enter) * 44 + floatY}px) scale(${0.92 + 0.08 * enter})`,
            position: 'relative',
            color: '#18181B',
          }}
        >
          {/* Header editorial */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              borderBottom: '1.5px solid rgba(24, 24, 27, 0.16)',
              paddingBottom: 18,
              marginBottom: 28,
            }}
          >
            <span style={{fontSize: 15, fontWeight: 800, letterSpacing: '0.2em', color: '#71717A'}}>
              CATATAN PRIBADI // 01
            </span>
            <span style={{fontSize: 14, fontWeight: 700, color: '#A1A1AA'}}>REFLEKSI</span>
          </div>

          {/* Isi paragraf editorial */}
          <div style={{fontSize: 30, fontWeight: 700, lineHeight: 1.55, letterSpacing: '-0.02em'}}>
            <div style={{color: '#52525B', marginBottom: 14}}>
              Harta yang dirintis puluhan tahun,
            </div>
            <div style={{color: '#52525B', marginBottom: 22}}>
              jabatan yang dibanggakan —
            </div>

            {/* Baris utama dengan sapuan stabilo (highlighter sweep) */}
            <div style={{position: 'relative', display: 'inline-block', padding: '4px 10px'}}>
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 4,
                  bottom: 4,
                  width: `${highlightSweep}%`,
                  backgroundColor: 'rgba(255, 107, 61, 0.24)',
                  borderRadius: 6,
                }}
              />
              <span style={{position: 'relative', color: '#09090B', fontWeight: 900, fontSize: 36}}>
                semuanya hanya titipan.
              </span>
            </div>
          </div>

          {/* Stempel editorial minimalis di pojok kanan bawah */}
          {local >= 82 && (
            <div
              style={{
                position: 'absolute',
                right: 44,
                bottom: 36,
                transform: `rotate(-8deg) scale(${1.35 - 0.35 * stampPop})`,
                opacity: stampPop,
                border: '3px solid #FF6B3D',
                color: '#FF6B3D',
                padding: '6px 18px',
                borderRadius: 8,
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: '0.16em',
              }}
            >
              JANGAN DIAKU
            </div>
          )}
        </div>
      </div>
    </DarkStage>
  );
};
