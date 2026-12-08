import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * 4 Ilustrasi SVG Minimalis & Smooth yang disesuaikan langsung dengan tema podcast:
 * "Bahagia Bukan Tentang Memiliki, Tapi Melepaskan".
 * Deterministik 100% berbasis `frame`.
 */

const ease = Easing.bezier(0.25, 0.1, 0.25, 1);

/** Visual 1: Melepaskan Beban — lingkaran hati melepaskan beban ke atas agar menjadi ringan */
export const LettingGoSVG: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [startFrame, startFrame + 90], [0, 1], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const lift = t * 28;
  const weightFade = 1 - t * 0.72;
  const glowR = 46 + t * 14;

  return (
    <svg width={360} height={190} viewBox="0 0 360 190" fill="none">
      {/* Lingkaran tenang di tengah */}
      <circle cx={180} cy={108 - lift * 0.4} r={glowR} fill="rgba(232, 168, 85, 0.12)" />
      <circle
        cx={180}
        cy={108 - lift * 0.4}
        r={34}
        stroke="#E8A855"
        strokeWidth={3}
        fill="rgba(232, 168, 85, 0.18)"
      />
      {/* Titik cahaya inti */}
      <circle cx={180} cy={108 - lift * 0.4} r={8} fill="#F8FAFC" />

      {/* Beban-beban yang dilepaskan melayang menjauh & memudar */}
      <g opacity={weightFade}>
        <rect
          x={96 - t * 18}
          y={122 + t * 16}
          width={32}
          height={22}
          rx={6}
          stroke="#94A3B8"
          strokeWidth={2}
        />
        <rect
          x={232 + t * 18}
          y={122 + t * 16}
          width={32}
          height={22}
          rx={6}
          stroke="#94A3B8"
          strokeWidth={2}
        />
      </g>

      {/* Garis naik halus */}
      <path
        d={`M 180 ${64 - lift * 0.3} L 180 ${42 - lift * 0.5}`}
        stroke="#E8A855"
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={0.4 + t * 0.6}
      />
      <path
        d={`M 172 ${50 - lift * 0.5} L 180 ${40 - lift * 0.5} L 188 ${50 - lift * 0.5}`}
        stroke="#E8A855"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.4 + t * 0.6}
      />
    </svg>
  );
};

/** Visual 2: Hati Sempit vs Lapang — membandingkan ruang sesak penuh obsesi vs ruang lapang satu fokus */
export const NarrowVsSpaciousSVG: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [startFrame, startFrame + 100], [0, 1], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulse = 1 + 0.06 * Math.sin((frame - startFrame) / 14);

  return (
    <svg width={360} height={190} viewBox="0 0 360 190" fill="none">
      {/* Kiri: Penuh & sesak */}
      <rect x={34} y={38} width={116} height={116} rx={16} stroke="#64748B" strokeWidth={2} />
      <rect x={50} y={54} width={36} height={36} rx={7} fill="rgba(148, 163, 184, 0.35)" />
      <rect x={96} y={54} width={36} height={36} rx={7} fill="rgba(148, 163, 184, 0.35)" />
      <rect x={50} y={100} width={36} height={36} rx={7} fill="rgba(148, 163, 184, 0.35)" />
      <rect x={96} y={100} width={36} height={36} rx={7} fill="rgba(148, 163, 184, 0.35)" />
      <text x={92} y={174} textAnchor="middle" fill="#94A3B8" fontSize={13} fontWeight={600}>
        TERLALU PENUH
      </text>

      {/* Panah transisi */}
      <path
        d="M 164 96 L 196 96"
        stroke="#E8A855"
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={0.4 + t * 0.6}
      />

      {/* Kanan: Lapang dengan 1 titik fokus */}
      <rect
        x={210}
        y={38}
        width={116}
        height={116}
        rx={16}
        stroke="#E8A855"
        strokeWidth={2.5}
        fill="rgba(232, 168, 85, 0.06)"
      />
      <circle
        cx={268}
        cy={96}
        r={24 * pulse * (0.7 + 0.3 * t)}
        fill="rgba(232, 168, 85, 0.22)"
      />
      <circle cx={268} cy={96} r={10} fill="#E8A855" />
      <text x={268} y={174} textAnchor="middle" fill="#E8A855" fontSize={13} fontWeight={700}>
        LAPANG &amp; TENANG
      </text>
    </svg>
  );
};

/** Visual 3: Bebas Seperti Anak Kecil — pesawat kertas ringan meluncur di horizon tenang */
export const ChildlikePeaceSVG: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [startFrame, startFrame + 95], [0, 1], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const glideX = -26 + t * 52;
  const glideY = 10 - t * 20 + Math.sin((frame - startFrame) / 16) * 4;

  return (
    <svg width={360} height={190} viewBox="0 0 360 190" fill="none">
      {/* Horizon garis lembut */}
      <path d="M 48 140 Q 180 128 312 140" stroke="rgba(148, 163, 184, 0.3)" strokeWidth={2} />
      {/* Jejak putus-putus */}
      <path
        d="M 76 118 Q 126 112 158 96"
        stroke="#E8A855"
        strokeWidth={2}
        strokeDasharray="6 6"
        opacity={0.35 + t * 0.5}
      />
      {/* Pesawat kertas minimalis */}
      <g transform={`translate(${180 + glideX} ${92 + glideY}) rotate(-8)`}>
        <path
          d="M -28 8 L 28 -10 L -6 18 Z"
          fill="rgba(232, 168, 85, 0.24)"
          stroke="#E8A855"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <path
          d="M -6 18 L 28 -10 L -14 2"
          stroke="#F8FAFC"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

/** Visual 4: Semua Hanya Titipan — tangan terbuka melepaskan genggaman dengan cahaya hangat */
export const TrustDepositSVG: React.FC<{startFrame: number}> = ({startFrame}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [startFrame, startFrame + 95], [0, 1], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const floatOrb = -t * 14;

  return (
    <svg width={360} height={190} viewBox="0 0 360 190" fill="none">
      {/* Cahaya titipan di atas telapak tangan terbuka */}
      <circle cx={180} cy={78 + floatOrb} r={28} fill="rgba(232, 168, 85, 0.16)" />
      <circle
        cx={180}
        cy={78 + floatOrb}
        r={14}
        stroke="#E8A855"
        strokeWidth={2.5}
        fill="#F8FAFC"
      />

      {/* Garis dua tangan terbuka minimalis */}
      <path
        d="M 104 128 Q 138 146 176 138"
        stroke="#CBD5E1"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path
        d="M 256 128 Q 222 146 184 138"
        stroke="#CBD5E1"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <text x={180} y={168} textAnchor="middle" fill="#E8A855" fontSize={13} fontWeight={700}>
        TITIPAN — BUKAN MILIK MUTLAK
      </text>
    </svg>
  );
};
