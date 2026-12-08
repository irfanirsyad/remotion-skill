import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  CardChipIcon,
  CashIcon,
  EWalletIcon,
  NfcWaveIcon,
  PaylaterIcon,
  QrisIcon,
} from './FinanceIcons';

const smoothGlide = Easing.bezier(0.22, 1, 0.36, 1);
const heavyFriction = Easing.bezier(0.65, 0, 0.35, 1);
const smoothEase = Easing.bezier(0.25, 0.1, 0.25, 1);

const formatRupiah = (amount: number) => {
  const rounded = Math.round(amount);
  return 'Rp ' + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

/**
 * Lapisan sinematik halus (film grain deterministik + vignette tepi).
 */
export const CinematicOverlay: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 48%, transparent 56%, rgba(4, 6, 11, 0.56) 100%)',
      }}
    />
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.032}}>
      <filter id="finance-pro-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#finance-pro-grain)" />
    </svg>
  </AbsoluteFill>
);

/**
 * Stage gelap editorial tema keuangan (Navy Gelap #060911 -> #101C33) dengan transisi smooth 14 frame.
 */
const FinanceDarkStage: React.FC<{
  startFrame: number;
  endFrame: number;
  glowLeft?: string;
  glowRight?: string;
  camScale?: number;
  camX?: number;
  camY?: number;
  children: React.ReactNode;
}> = ({
  startFrame,
  endFrame,
  glowLeft = 'rgba(245, 158, 11, 0.14)',
  glowRight = 'rgba(56, 189, 248, 0.16)',
  camScale = 1,
  camX = 0,
  camY = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > endFrame) return null;

  const enterOpacity = interpolate(frame, [startFrame, startFrame + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });
  const exitOpacity = interpolate(frame, [endFrame - 14, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothEase,
  });
  const enterScale = interpolate(frame, [startFrame, startFrame + 16], [1.032, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  const local = frame - startFrame;
  const driftX = interpolate(local, [0, Math.max(1, endFrame - startFrame)], [-12, 12]);
  const lightSweepX = interpolate((local * 2.2) % 2400, [0, 2400], [-600, 2200]);

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        background: 'linear-gradient(180deg, #060911 0%, #0A1222 52%, #05080F 100%)',
        fontFamily: 'Inter, system-ui, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Subtle financial grid lines */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          opacity: 0.065,
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.35) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          transform: `translate3d(${driftX * 0.4 + camX * 0.25}px, ${camY * 0.25}px, 0) scale(${1 + (camScale - 1) * 0.35})`,
        }}
      />
      {/* Diagonal ambient studio light sweep */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: lightSweepX,
          width: 420,
          height: 1500,
          background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.055), transparent)',
          transform: 'rotate(22deg)',
          pointerEvents: 'none',
        }}
      />
      {/* Left warm ambient glow */}
      <div
        style={{
          position: 'absolute',
          left: '12%',
          top: '18%',
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glowLeft} 0%, transparent 68%)`,
          transform: `translateX(${driftX}px)`,
        }}
      />
      {/* Right cyan/fintech ambient glow */}
      <div
        style={{
          position: 'absolute',
          right: '10%',
          top: '16%',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glowRight} 0%, transparent 68%)`,
          transform: `translateX(${-driftX}px)`,
        }}
      />
      {/* Deterministic floating ambient bokeh particles */}
      {Array.from({length: 18}).map((_, i) => {
        const px = random(`fin-x-${i}`) * 1920;
        const baseY = random(`fin-y-${i}`) * 1080;
        const speed = 0.25 + random(`fin-s-${i}`) * 0.55;
        const size = 2.5 + random(`fin-r-${i}`) * 4.5;
        const y = (baseY - local * speed + 1080) % 1080;
        const alpha = 0.14 + 0.18 * Math.sin(local * 0.06 + i);
        const col = i % 3 === 0 ? '#F59E0B' : i % 3 === 1 ? '#38BDF8' : '#10B981';
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: px,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              background: col,
              opacity: alpha,
              boxShadow: `0 0 ${size * 3}px ${col}`,
              pointerEvents: 'none',
            }}
          />
        );
      })}
      {/* Subtle reflective studio floor horizon */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 220,
          background:
            'linear-gradient(180deg, rgba(15,23,42,0) 0%, rgba(15,23,42,0.55) 40%, rgba(4,7,13,0.92) 100%)',
          borderTop: '1px solid rgba(148, 163, 184, 0.08)',
        }}
      />
      {/* Camera rig wrapper for scene content */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${camX}px, ${camY}px, 0) scale(${enterScale * camScale})`,
          transformOrigin: '50% 50%',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * KONSEP 1: "FRICTION VS. ZERO FRICTION" (00:09.0 - 00:18.0 | f270 - f540)
 * Kiri: Dompet kulit HD + ATM HD + kartu fisik masuk berat/lambat dengan jeda langkah (tarik tunai -> debit -> credit card).
 * Kanan: Smartphone HD meluncur ringan (spring overshoot halus) dengan QRIS, E-Wallet, Paylater beruntun.
 */
export const FrictionVsZeroScene: React.FC<{
  startFrame: number;
  endFrame: number;
}> = ({startFrame, endFrame}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;

  // Heavy sluggish easing on the left (feels like drag & physical effort)
  const leftWalletProgress = interpolate(local, [8, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: heavyFriction,
  });
  const leftAtmProgress = interpolate(local, [34, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: heavyFriction,
  });

  // Light snappy spring with subtle overshoot on the right (Zero Friction)
  const rightStart = 110; // enters as comparison builds
  const rightPhoneSpring = spring({
    frame: Math.max(0, local - rightStart),
    fps,
    config: {damping: 14, stiffness: 185, mass: 0.72},
  });

  // Audio-synced step milestones (relative to composition frame: 285, 396, 456)
  const steps = [
    {label: '01  TARIK TUNAI ATM', sub: 'Keluar rumah • Antre mesin', triggerFrame: 285, icon: <CashIcon />},
    {label: '02  KARTU DEBIT', sub: 'Bawa fisik • Gesek & PIN', triggerFrame: 396, icon: <CardChipIcon />},
    {label: '03  CREDIT CARD', sub: 'Opsi terakhir zaman dulu', triggerFrame: 456, icon: <CardChipIcon color="#FB923C" />},
  ];

  const digitalBadges = [
    {label: 'QRIS', color: '#38BDF8', delay: rightStart + 14, icon: <QrisIcon size={20} color="#38BDF8" />},
    {label: 'E-WALLET', color: '#10B981', delay: rightStart + 22, icon: <EWalletIcon size={20} color="#10B981" />},
    {label: 'PAYLATER', color: '#FF6B3D', delay: rightStart + 30, icon: <PaylaterIcon size={20} color="#FF6B3D" />},
  ];

  // Dynamic camera choreography: focus left (High Friction) -> glide right (Zero Friction) -> wide reveal
  const camScale = interpolate(local, [0, 28, 102, 148, 200, 270], [1.02, 1.09, 1.09, 1.07, 1.0, 1.02], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });
  const camX = interpolate(local, [0, 28, 102, 148, 200, 270], [0, 78, 72, -62, 0, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  return (
    <FinanceDarkStage startFrame={startFrame} endFrame={endFrame} camScale={camScale} camX={camX}>
      {/* Top comparison header */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 110,
          right: 110,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{color: '#F59E0B', fontSize: 15, fontWeight: 700, letterSpacing: '0.2em'}}>
            HIGH FRICTION • ZAMAN DULU
          </div>
          <div style={{color: '#F8FAFC', fontSize: 38, fontWeight: 900, letterSpacing: '-0.03em', marginTop: 4}}>
            HAMBATAN FISIK TERASA BERAT
          </div>
        </div>
        <div
          style={{
            textAlign: 'right',
            opacity: interpolate(local, [rightStart - 10, rightStart + 10], [0.22, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div style={{color: '#38BDF8', fontSize: 15, fontWeight: 700, letterSpacing: '0.2em'}}>
            ZERO FRICTION • ERA SEKARANG
          </div>
          <div style={{color: '#F8FAFC', fontSize: 38, fontWeight: 900, letterSpacing: '-0.03em', marginTop: 4}}>
            SEKALI TAP DI TANGAN
          </div>
        </div>
      </div>

      {/* Center vertical divider */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 195,
          bottom: 165,
          width: 1,
          background: 'linear-gradient(180deg, transparent, rgba(148,163,184,0.32) 20%, rgba(148,163,184,0.32) 80%, transparent)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '48%',
          transform: 'translate(-50%, -50%)',
          padding: '8px 16px',
          borderRadius: 999,
          background: '#0C1425',
          border: '1px solid rgba(148, 163, 184, 0.28)',
          color: '#CBD5E1',
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: '0.16em',
        }}
      >
        VS
      </div>

      {/* LEFT SIDE: Heavy physical wallet + ATM hardware + 3 slow steps */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 215,
          width: 790,
          height: 680,
        }}
      >
        {/* HD Assets row */}
        <div style={{display: 'flex', gap: 26, alignItems: 'center', marginBottom: 28}}>
          <div
            style={{
              width: 365,
              height: 295,
              borderRadius: 22,
              overflow: 'hidden',
              position: 'relative',
              background: '#060911',
              border: '1px solid rgba(245, 158, 11, 0.26)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16), 0 24px 50px rgba(0,0,0,0.65)',
              opacity: leftWalletProgress,
              transform: `translateY(${(1 - leftWalletProgress) * 44}px) perspective(1000px) rotateY(4deg)`,
            }}
          >
            <Img
              src={staticFile('media/images/leather-wallet-hd.jpg')}
              style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.08)'}}
            />
            <div
              style={{
                position: 'absolute',
                left: 16,
                bottom: 14,
                padding: '6px 12px',
                borderRadius: 8,
                background: 'rgba(6,9,17,0.82)',
                border: '1px solid rgba(245,158,11,0.35)',
                color: '#FCD34D',
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.12em',
              }}
            >
              DOMPET FISIK & TUNAI
            </div>
          </div>

          <div
            style={{
              width: 365,
              height: 295,
              borderRadius: 22,
              overflow: 'hidden',
              position: 'relative',
              background: '#060911',
              border: '1px solid rgba(148, 163, 184, 0.24)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.14), 0 24px 50px rgba(0,0,0,0.65)',
              opacity: leftAtmProgress,
              transform: `translateY(${(1 - leftAtmProgress) * 52}px) perspective(1000px) rotateY(-4deg)`,
            }}
          >
            <Img
              src={staticFile('media/images/atm-terminal-hd.jpg')}
              style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.06)'}}
            />
            <div
              style={{
                position: 'absolute',
                left: 16,
                bottom: 14,
                padding: '6px 12px',
                borderRadius: 8,
                background: 'rgba(6,9,17,0.82)',
                border: '1px solid rgba(148,163,184,0.32)',
                color: '#E2E8F0',
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.12em',
              }}
            >
              MESIN ATM & GESEK KARTU
            </div>
          </div>
        </div>

        {/* 3 Physical friction steps triggered on Melvin's exact voice onset */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, width: 756}}>
          {steps.map((step, idx) => {
            const p = interpolate(frame, [step.triggerFrame, step.triggerFrame + 22], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: heavyFriction,
            });
            const isActive = frame >= step.triggerFrame;
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 22px',
                  borderRadius: 14,
                  background: isActive ? 'rgba(245, 158, 11, 0.10)' : 'rgba(15, 23, 42, 0.45)',
                  border: `1px solid ${isActive ? 'rgba(245, 158, 11, 0.45)' : 'rgba(148, 163, 184, 0.14)'}`,
                  opacity: 0.35 + p * 0.65,
                  transform: `translateX(${(1 - p) * -18}px)`,
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                  {step.icon}
                  <div>
                    <div style={{color: '#F8FAFC', fontSize: 19, fontWeight: 800, letterSpacing: '0.02em'}}>
                      {step.label}
                    </div>
                    <div style={{color: '#94A3B8', fontSize: 14, marginTop: 2}}>{step.sub}</div>
                  </div>
                </div>
                <div
                  style={{
                    color: isActive ? '#FBBF24' : '#475569',
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                  }}
                >
                  {isActive ? 'LANGKAH WAJIB' : 'MENUNGGU'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT SIDE: Light, effortless smartphone with spring overshoot + instant badges */}
      <div
        style={{
          position: 'absolute',
          right: 110,
          top: 215,
          width: 790,
          height: 680,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
        }}
      >
        {/* Smartphone HD Container */}
        <div
          style={{
            width: 340,
            height: 580,
            position: 'relative',
            borderRadius: 42,
            overflow: 'hidden',
            WebkitMaskImage: 'radial-gradient(ellipse 88% 94% at 50% 50%, #000 76%, transparent 100%)',
            maskImage: 'radial-gradient(ellipse 88% 94% at 50% 50%, #000 76%, transparent 100%)',
            opacity: interpolate(rightPhoneSpring, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'}),
            transform: `translateX(${(1 - rightPhoneSpring) * 140}px) scale(${0.92 + rightPhoneSpring * 0.08})`,
          }}
        >
          <Img
            src={staticFile('media/images/smartphone-hd.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.26)',
            }}
          />
          {/* Clean UI inside OLED screen */}
          <div
            style={{
              position: 'absolute',
              inset: '64px 58px 68px 58px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 22,
                background: 'rgba(56, 189, 248, 0.14)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <NfcWaveIcon size={40} color="#38BDF8" />
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{color: '#38BDF8', fontSize: 13, fontWeight: 700, letterSpacing: '0.18em'}}>
                ZERO FRICTION
              </div>
              <div style={{color: '#F8FAFC', fontSize: 28, fontWeight: 900, marginTop: 4}}>
                1 TAP INSTAN
              </div>
            </div>
            <div
              style={{
                width: '100%',
                height: 6,
                borderRadius: 99,
                background: 'rgba(148,163,184,0.18)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${Math.min(100, rightPhoneSpring * 100)}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #38BDF8, #10B981)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Rapid light fintech badges */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, width: 320}}>
          {digitalBadges.map((b, i) => {
            const sp = spring({
              frame: Math.max(0, local - b.delay),
              fps,
              config: {damping: 13, stiffness: 210, mass: 0.7},
            });
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '20px 24px',
                  borderRadius: 16,
                  background: 'rgba(13, 24, 44, 0.85)',
                  border: `1px solid ${b.color}55`,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.18), 0 14px 30px rgba(0,0,0,0.45)`,
                  opacity: interpolate(sp, [0, 0.3], [0, 1], {extrapolateRight: 'clamp'}),
                  transform: `translateX(${(1 - sp) * 60}px) scale(${0.92 + sp * 0.08})`,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: `${b.color}1E`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {b.icon}
                </div>
                <div>
                  <div style={{color: '#F8FAFC', fontSize: 22, fontWeight: 800, letterSpacing: '0.02em'}}>
                    {b.label}
                  </div>
                  <div style={{color: b.color, fontSize: 13, fontWeight: 600, letterSpacing: '0.1em'}}>
                    AKTIF • TANPA JEDA
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </FinanceDarkStage>
  );
};

/**
 * KONSEP 3: "WALLET VANISHING TRICK" (00:18.0 - 00:26.8 | f540 - f804)
 * Siluet & foto HD dompet fisik memudar (fade + scale down halus) saat Melvin menyebut "dompet" (f624),
 * sementara smartphone HD menempati pusat frame saat "handphone" (f672),
 * diikuti teks QRIS, E-Wallet, Paylater stagger cepat ~100ms (3 frame per elemen) saat "QRIS" (f738).
 */
export const WalletVanishingScene: React.FC<{
  startFrame: number;
  endFrame: number;
}> = ({startFrame, endFrame}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < startFrame || frame > endFrame) return null;

  // Wallet vanishes smoothly right at "dompet" onset (f624 -> f668)
  const walletFade = interpolate(frame, [620, 668], [1, 0.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });
  const walletScale = interpolate(frame, [620, 668], [1, 0.72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });
  const walletBlur = interpolate(frame, [620, 668], [0, 10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const walletShiftX = interpolate(frame, [620, 672], [0, -260], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  // Smartphone smoothly glides into center frame at "handphone" (f656 -> f700)
  const phoneSpring = spring({
    frame: Math.max(0, frame - 654),
    fps,
    config: {damping: 20, stiffness: 150, mass: 0.9},
  });
  const phoneShiftX = interpolate(frame, [726, 756], [0, -170], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  // Fast stagger: 3 frames = 100ms per element right at "QRIS" onset (f738)
  const staggerItems = [
    {label: 'QRIS', desc: 'Scan 1 detik di kasir', color: '#38BDF8', onset: 736, icon: <QrisIcon size={26} color="#38BDF8" />},
    {label: 'E-WALLET', desc: 'Saldo langsung terpotong', color: '#10B981', onset: 739, icon: <EWalletIcon size={26} color="#10B981" />},
    {label: 'PAYLATER', desc: 'Beli dulu, tagihan menumpuk', color: '#FF6B3D', onset: 742, icon: <PaylaterIcon size={26} color="#FF6B3D" />},
  ];

  // Scan line inside phone UI
  const scanY = interpolate((frame - startFrame) % 70, [0, 35, 70], [10, 150, 10]);

  // Dynamic camera: push-in on wallet -> zoom-in on smartphone -> pull-out for stagger badges
  const camScale = interpolate(frame, [540, 620, 685, 755, 804], [1.0, 1.07, 1.11, 1.0, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });
  const camX = interpolate(frame, [540, 685, 755, 804], [0, 0, -18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  return (
    <FinanceDarkStage
      startFrame={startFrame}
      endFrame={endFrame}
      camScale={camScale}
      camX={camX}
      glowLeft="rgba(245, 158, 11, 0.11)"
      glowRight="rgba(16, 185, 129, 0.16)"
    >
      {/* Top editorial eyebrow */}
      <div
        style={{
          position: 'absolute',
          top: 94,
          left: 0,
          right: 0,
          textAlign: 'center',
        }}
      >
        <div style={{color: '#38BDF8', fontSize: 15, fontWeight: 700, letterSpacing: '0.24em'}}>
          PERGESERAN PUSAT TRANSAKSI
        </div>
        <div style={{color: '#F8FAFC', fontSize: 44, fontWeight: 900, letterSpacing: '-0.03em', marginTop: 6}}>
          {frame < 658 ? 'DOMPET FISIK MULAI MENGHILANG' : 'CUKUP BAWA HANDPHONE'}
        </div>
      </div>

      {/* Vanishing Leather Wallet HD */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '54%',
          width: 520,
          height: 440,
          marginLeft: -260,
          marginTop: -220,
          borderRadius: 28,
          overflow: 'hidden',
          opacity: walletFade,
          filter: walletBlur > 0.2 ? `blur(${walletBlur}px)` : undefined,
          transform: `translateX(${walletShiftX}px) scale(${walletScale})`,
          boxShadow: '0 30px 70px rgba(0,0,0,0.68)',
          border: '1px solid rgba(245, 158, 11, 0.22)',
        }}
      >
        <Img
          src={staticFile('media/images/leather-wallet-hd.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
        {/* Cross-out / vanishing tag */}
        {frame >= 612 && (
          <div
            style={{
              position: 'absolute',
              top: 22,
              right: 22,
              padding: '8px 16px',
              borderRadius: 999,
              background: 'rgba(239, 68, 68, 0.22)',
              border: '1px solid rgba(239, 68, 68, 0.6)',
              color: '#FCA5A5',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.14em',
            }}
          >
            TINGGAL DI RUMAH
          </div>
        )}
      </div>

      {/* Center Smartphone HD with clean fintech UI */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '54%',
          width: 340,
          height: 590,
          marginLeft: -170,
          marginTop: -295,
          borderRadius: 42,
          overflow: 'hidden',
          WebkitMaskImage: 'radial-gradient(ellipse 88% 94% at 50% 50%, #000 76%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 88% 94% at 50% 50%, #000 76%, transparent 100%)',
          opacity: interpolate(phoneSpring, [0, 0.25], [0, 1], {extrapolateRight: 'clamp'}),
          transform: `translateX(${phoneShiftX}px) translateY(${(1 - phoneSpring) * 90}px) scale(${0.86 + phoneSpring * 0.14})`,
        }}
      >
        <Img
          src={staticFile('media/images/smartphone-hd.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.26)'}}
        />
        {/* Clean OLED Scanner UI */}
        <div
          style={{
            position: 'absolute',
            inset: '66px 56px 68px 56px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{color: '#94A3B8', fontSize: 12, fontWeight: 700, letterSpacing: '0.18em'}}>
            CASHLESS HUB
          </div>

          {/* QR Scanner frame */}
          <div
            style={{
              width: 174,
              height: 174,
              borderRadius: 20,
              border: '2px solid rgba(56, 189, 248, 0.55)',
              background: 'rgba(15, 23, 42, 0.55)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <QrisIcon size={92} color="#E2E8F0" />
            <div
              style={{
                position: 'absolute',
                left: 10,
                right: 10,
                top: scanY,
                height: 2.5,
                background: 'linear-gradient(90deg, transparent, #38BDF8, transparent)',
                boxShadow: '0 0 14px #38BDF8',
              }}
            />
          </div>

          <div
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: 14,
              background: 'rgba(16, 185, 129, 0.16)',
              border: '1px solid rgba(16, 185, 129, 0.45)',
              textAlign: 'center',
              color: '#6EE7B7',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.12em',
            }}
          >
            SIAP BAYAR • 0.3 DETIK
          </div>
        </div>
      </div>

      {/* Fast stagger labels beside the phone (100ms / 3 frames per element) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '54%',
          marginLeft: 62,
          marginTop: -175,
          width: 440,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
        }}
      >
        {staggerItems.map((item, idx) => {
          const sp = spring({
            frame: Math.max(0, frame - item.onset),
            fps,
            config: {damping: 18, stiffness: 240, mass: 0.75},
          });
          if (frame < item.onset) return null;
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                padding: '22px 26px',
                borderRadius: 18,
                background: 'rgba(11, 20, 38, 0.86)',
                border: `1px solid ${item.color}66`,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.2), 0 18px 40px rgba(0,0,0,0.5)`,
                opacity: interpolate(sp, [0, 0.3], [0, 1], {extrapolateRight: 'clamp'}),
                transform: `translateX(${(1 - sp) * 44}px)`,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: `${item.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={{color: '#F8FAFC', fontSize: 28, fontWeight: 900, letterSpacing: '-0.02em'}}>
                  {item.label}
                </div>
                <div style={{color: '#94A3B8', fontSize: 15, marginTop: 2}}>{item.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </FinanceDarkStage>
  );
};

/**
 * KONSEP 4: "MICRO-LABEL CALLOUT" (Layer pelengkap talking head Melvin)
 * Card kaca semi-transparan di sisi kanan gelap dengan leader line tipis agar wajah Melvin tetap dominan.
 */
export const MicroLabelCallout: React.FC<{
  startFrame: number;
  endFrame: number;
  mode: 'intro' | 'transform';
}> = ({startFrame, endFrame, mode}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const enter = spring({
    frame: local,
    fps,
    config: {damping: 24, stiffness: 150, mass: 1},
  });
  const exit = interpolate(frame, [endFrame - 14, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothEase,
  });

  // Leader line draw progress
  const lineDraw = interpolate(local, [4, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  // Dynamic highlight for transform mode based on Melvin's speech
  const paylaterMention = frame >= 870 && frame < 1105;
  const creditCardMention = frame >= 1105;

  return (
    <div
      style={{
        position: 'absolute',
        left: 1095,
        top: 240,
        opacity: enter * exit,
        transform: `translateY(${(1 - enter) * 18}px)`,
        fontFamily: 'Inter, system-ui, sans-serif',
        pointerEvents: 'none',
      }}
    >
      {/* Thin SVG Leader Line pointing subtly toward Melvin's context */}
      <svg
        width="120"
        height="80"
        viewBox="0 0 120 80"
        style={{position: 'absolute', left: -112, top: 36, overflow: 'visible'}}
      >
        <circle cx="8" cy="64" r="4.5" fill="#38BDF8" opacity={lineDraw} />
        <circle cx="8" cy="64" r="10" fill="none" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" opacity={lineDraw} />
        <path
          d="M 12 60 L 52 20 L 116 20"
          fill="none"
          stroke="rgba(56, 189, 248, 0.72)"
          strokeWidth="1.8"
          strokeDasharray="130"
          strokeDashoffset={(1 - lineDraw) * 130}
        />
      </svg>

      {/* Glass editorial card */}
      <div
        style={{
          width: 680,
          padding: '28px 32px',
          borderRadius: 20,
          background: 'rgba(8, 14, 26, 0.78)',
          border: '1px solid rgba(148, 163, 184, 0.24)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 24px 60px rgba(0,0,0,0.55)',
        }}
      >
        {mode === 'intro' ? (
          <>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14}}>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#38BDF8',
                  boxShadow: '0 0 12px #38BDF8',
                }}
              />
              <span style={{color: '#38BDF8', fontSize: 14, fontWeight: 700, letterSpacing: '0.18em'}}>
                PERUBAHAN PERILAKU KEUANGAN
              </span>
            </div>
            <div
              style={{
                color: '#F8FAFC',
                fontSize: 36,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
              }}
            >
              BELANJA MAKIN MUDAH,
              <br />
              <span style={{color: '#FF6B3D'}}>HAMBATAN HILANG.</span>
            </div>
            <div
              style={{
                marginTop: 18,
                paddingTop: 16,
                borderTop: '1px solid rgba(148, 163, 184, 0.16)',
                display: 'flex',
                justifyContent: 'space-between',
                color: '#94A3B8',
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              <span>Dulu: 3 Opsi Fisik</span>
              <span style={{color: '#38BDF8'}}>Sekarang: 1 Tap Cashless</span>
            </div>
          </>
        ) : (
          <>
            <div style={{color: '#94A3B8', fontSize: 13, fontWeight: 700, letterSpacing: '0.18em', marginBottom: 14}}>
              EVOLUSI ALAT TRANSAKSI
            </div>

            {/* Old row: Tunai / Debit / Kredit */}
            <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
              {['TUNAI', 'DEBIT', 'KREDIT'].map((t, i) => {
                const highlightCredit = creditCardMention && t === 'KREDIT';
                return (
                  <div
                    key={i}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 10,
                      background: highlightCredit ? 'rgba(245, 158, 11, 0.18)' : 'rgba(30, 41, 59, 0.55)',
                      border: `1px solid ${highlightCredit ? 'rgba(245, 158, 11, 0.65)' : 'rgba(148, 163, 184, 0.16)'}`,
                      color: highlightCredit ? '#FCD34D' : '#64748B',
                      fontSize: 16,
                      fontWeight: 800,
                      textDecoration: highlightCredit ? 'none' : 'line-through',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {t}
                  </div>
                );
              })}
            </div>

            {/* Transformation arrow */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                margin: '14px 0',
                color: '#38BDF8',
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.16em',
              }}
            >
              <span>↓</span>
              <span>BERTRANSFORMASI MENJADI</span>
            </div>

            {/* New row: QRIS / Paylater / E-Wallet */}
            <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
              {[
                {label: 'QRIS', color: '#38BDF8', active: true},
                {label: 'PAYLATER', color: '#FF6B3D', active: paylaterMention || true},
                {label: 'E-WALLET', color: '#10B981', active: true},
              ].map((item, idx) => {
                const pulse = paylaterMention && item.label === 'PAYLATER';
                return (
                  <div
                    key={idx}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 12,
                      background: pulse ? 'rgba(255, 107, 61, 0.24)' : `${item.color}18`,
                      border: `1px solid ${pulse ? '#FF6B3D' : `${item.color}66`}`,
                      color: '#F8FAFC',
                      fontSize: 18,
                      fontWeight: 900,
                      letterSpacing: '0.04em',
                      boxShadow: pulse ? '0 0 24px rgba(255,107,61,0.35)' : undefined,
                    }}
                  >
                    {item.label}
                  </div>
                );
              })}
            </div>

            {/* Contextual micro-note synchronized with Melvin */}
            <div
              style={{
                marginTop: 18,
                paddingTop: 14,
                borderTop: '1px solid rgba(148, 163, 184, 0.16)',
                color: creditCardMention ? '#FCD34D' : '#CBD5E1',
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              {creditCardMention
                ? 'Preferensi Melvin: Kartu Kredit (terukur & terkontrol)'
                : 'Tren Gen Z: Paylater & QRIS — cepat tapi rawan konsumtif'}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/**
 * KONSEP 2: "THE ONE-TAP DOMINO" (00:38.8 - 00:45.0 | f1164 - f1350)
 * Satu tap jari pada layar ponsel -> ripple konsentris + garis tipis vertikal
 * memicu mini-card transaksi kecil berderet rapi ke bawah + angka saldo bergeser cepat.
 */
export const OneTapDominoScene: React.FC<{
  startFrame: number;
  endFrame: number;
}> = ({startFrame, endFrame}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < startFrame || frame > endFrame) return null;

  const tapFrame = startFrame + 16; // f1180

  const transactions = [
    {title: 'Kopi & Snack Harian', method: 'QRIS', amount: 38000, color: '#38BDF8', trigger: 1200, icon: <QrisIcon size={20} color="#38BDF8" />},
    {title: 'Checkout Flash Sale', method: 'PAYLATER', amount: 149000, color: '#FF6B3D', trigger: 1230, icon: <PaylaterIcon size={20} color="#FF6B3D" />},
    {title: 'Biaya Layanan & Ongkir', method: 'PAYLATER', amount: 24500, color: '#FF6B3D', trigger: 1258, icon: <PaylaterIcon size={20} color="#FF6B3D" />},
    {title: 'Top-Up & Langganan', method: 'E-WALLET', amount: 75000, color: '#10B981', trigger: 1286, icon: <EWalletIcon size={20} color="#10B981" />},
  ];

  // Smooth deterministic balance drop synchronized with each transaction card
  const initialBalance = 4500000;
  let deducted = 0;
  for (const tx of transactions) {
    const prog = interpolate(frame, [tx.trigger, tx.trigger + 14], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: smoothGlide,
    });
    deducted += tx.amount * prog;
  }
  const currentBalance = initialBalance - deducted;
  const balanceRatio = currentBalance / initialBalance;

  // Ripple progress from single tap
  const rippleProgress = interpolate(frame, [tapFrame, tapFrame + 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  // Connecting thin line from phone tap to domino spine
  const connectorProgress = interpolate(frame, [tapFrame + 8, tapFrame + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  // Vertical domino spine height
  const spineProgress = interpolate(frame, [1198, 1298], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  // Dynamic camera: zoom-in on phone TAP button -> dramatic pull-out & pan reveal domino cards
  const camScale = interpolate(frame, [1164, 1192, 1236, 1350], [1.14, 1.2, 1.0, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });
  const camX = interpolate(frame, [1164, 1192, 1236, 1350], [210, 240, 0, -10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothGlide,
  });

  return (
    <FinanceDarkStage
      startFrame={startFrame}
      endFrame={endFrame}
      camScale={camScale}
      camX={camX}
      glowLeft="rgba(56, 189, 248, 0.15)"
      glowRight="rgba(255, 107, 61, 0.16)"
    >
      {/* Header */}
      <div style={{position: 'absolute', top: 88, left: 130}}>
        <div style={{color: '#FF6B3D', fontSize: 15, fontWeight: 700, letterSpacing: '0.2em'}}>
          THE ONE-TAP DOMINO EFFECT
        </div>
        <div style={{color: '#F8FAFC', fontSize: 42, fontWeight: 900, letterSpacing: '-0.03em', marginTop: 4}}>
          SATU TAP RINGAN, TAGIHAN BERDERET
        </div>
      </div>

      {/* Left: Smartphone HD with single tap ripple */}
      <div
        style={{
          position: 'absolute',
          left: 165,
          top: 230,
          width: 350,
          height: 600,
          borderRadius: 42,
          overflow: 'hidden',
          WebkitMaskImage: 'radial-gradient(ellipse 88% 94% at 50% 50%, #000 76%, transparent 100%)',
          maskImage: 'radial-gradient(ellipse 88% 94% at 50% 50%, #000 76%, transparent 100%)',
        }}
      >
        <Img
          src={staticFile('media/images/smartphone-hd.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.26)'}}
        />
        {/* Tap point & concentric ripples on screen */}
        <div
          style={{
            position: 'absolute',
            inset: '66px 56px 68px 56px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{position: 'relative', width: 160, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {/* Ripple 1 */}
            <div
              style={{
                position: 'absolute',
                width: 44 + rippleProgress * 150,
                height: 44 + rippleProgress * 150,
                borderRadius: '50%',
                border: '2px solid rgba(56, 189, 248, 0.85)',
                opacity: 1 - rippleProgress,
              }}
            />
            {/* Ripple 2 */}
            <div
              style={{
                position: 'absolute',
                width: 24 + rippleProgress * 100,
                height: 24 + rippleProgress * 100,
                borderRadius: '50%',
                border: '2px solid rgba(255, 107, 61, 0.8)',
                opacity: Math.max(0, 1 - rippleProgress * 1.15),
              }}
            />
            {/* Tap Button */}
            <div
              style={{
                width: 74,
                height: 74,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #38BDF8, #0EA5E9)',
                boxShadow: '0 0 32px rgba(56,189,248,0.55)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#060911',
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: '0.08em',
                transform: `scale(${frame >= tapFrame && frame < tapFrame + 6 ? 0.9 : 1})`,
              }}
            >
              TAP
            </div>
          </div>
          <div style={{color: '#E2E8F0', fontSize: 16, fontWeight: 700, marginTop: 18, letterSpacing: '0.06em'}}>
            BAYAR INSTAN
          </div>
          <div style={{color: '#94A3B8', fontSize: 13, marginTop: 4}}>
            QRIS • Paylater • Wallet
          </div>
        </div>
      </div>

      {/* Thin horizontal connector line from phone tap to domino list */}
      <svg
        width="160"
        height="40"
        style={{position: 'absolute', left: 515, top: 510, overflow: 'visible'}}
      >
        <line
          x1="0"
          y1="20"
          x2={155 * connectorProgress}
          y2="20"
          stroke="rgba(56, 189, 248, 0.65)"
          strokeWidth="2"
        />
        <circle cx={155 * connectorProgress} cy="20" r="4.5" fill="#38BDF8" opacity={connectorProgress} />
      </svg>

      {/* Right: Live Balance Header + Vertical Domino Mini-Cards */}
      <div style={{position: 'absolute', left: 685, top: 220, width: 1080}}>
        {/* Live Balance Indicator */}
        <div
          style={{
            padding: '24px 32px',
            borderRadius: 20,
            background: 'rgba(10, 18, 34, 0.88)',
            border: '1px solid rgba(148, 163, 184, 0.22)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.16), 0 18px 45px rgba(0,0,0,0.45)',
            marginBottom: 26,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <div>
              <div style={{color: '#94A3B8', fontSize: 13, fontWeight: 700, letterSpacing: '0.18em'}}>
                ESTIMASI SALDO AKTIF
              </div>
              <div
                style={{
                  color: '#F8FAFC',
                  fontSize: 48,
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  fontVariantNumeric: 'tabular-nums',
                  marginTop: 4,
                }}
              >
                {formatRupiah(currentBalance)}
              </div>
            </div>
            <div style={{textAlign: 'right'}}>
              <div style={{color: '#FF6B3D', fontSize: 24, fontWeight: 800, fontVariantNumeric: 'tabular-nums'}}>
                -{formatRupiah(deducted)}
              </div>
              <div style={{color: '#94A3B8', fontSize: 13, fontWeight: 600, marginTop: 2}}>
                Akumulasi transaksi kecil
              </div>
            </div>
          </div>

          {/* Clean balance meter */}
          <div
            style={{
              marginTop: 16,
              height: 8,
              borderRadius: 99,
              background: 'rgba(148, 163, 184, 0.14)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${Math.max(12, balanceRatio * 100)}%`,
                height: '100%',
                borderRadius: 99,
                background: 'linear-gradient(90deg, #38BDF8 0%, #FF6B3D 100%)',
              }}
            />
          </div>
        </div>

        {/* Domino vertical spine + mini-cards */}
        <div style={{position: 'relative', paddingLeft: 34, display: 'flex', flexDirection: 'column', gap: 16}}>
          {/* Vertical spine line */}
          <div
            style={{
              position: 'absolute',
              left: 8,
              top: 16,
              width: 2,
              height: `${spineProgress * 370}px`,
              background: 'linear-gradient(180deg, #38BDF8, #FF6B3D, #10B981)',
              opacity: 0.75,
            }}
          />

          {transactions.map((tx, idx) => {
            const sp = spring({
              frame: Math.max(0, frame - tx.trigger),
              fps,
              config: {damping: 20, stiffness: 210, mass: 0.8},
            });
            const visible = frame >= tx.trigger;
            return (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '18px 26px',
                  borderRadius: 16,
                  background: 'rgba(13, 23, 42, 0.86)',
                  border: `1px solid ${tx.color}44`,
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.14), 0 14px 32px rgba(0,0,0,0.42)',
                  opacity: visible ? interpolate(sp, [0, 0.35], [0, 1], {extrapolateRight: 'clamp'}) : 0,
                  transform: `translateY(${visible ? (1 - sp) * 24 : 24}px)`,
                }}
              >
                {/* Spine node dot */}
                <div
                  style={{
                    position: 'absolute',
                    left: -31,
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: tx.color,
                    boxShadow: `0 0 14px ${tx.color}`,
                  }}
                />
                <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      background: `${tx.color}1C`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {tx.icon}
                  </div>
                  <div>
                    <div style={{color: '#F8FAFC', fontSize: 20, fontWeight: 800}}>{tx.title}</div>
                    <div style={{color: tx.color, fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', marginTop: 2}}>
                      {tx.method}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    color: '#FCA5A5',
                    fontSize: 22,
                    fontWeight: 800,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  -{formatRupiah(tx.amount)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </FinanceDarkStage>
  );
};
