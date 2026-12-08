import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

/**
 * Efek X-Ray 2D deterministik: menyingkap lapisan internal (anatomi/mekanisme) di balik
 * lapisan luar dengan garis pemindai (scan-line) halus yang dihitung dari `frame`.
 * Tidak memakai CSS transition/animation.
 */

type Props = {
  /** Lapisan luar (tampilan normal/permukaan) */
  outer: React.ReactNode;
  /** Lapisan dalam (struktur internal, rangka, mesin, diagram X-Ray) */
  inner: React.ReactNode;
  /** Frame mulai dan selesai gerak pemindai */
  startFrame: number;
  endFrame: number;
  /**
   * 'reveal' = menyingkap lapisan dalam dari atas/kiri sampai penuh;
   * 'scanner-band' = jendela pemindai selebar `bandSize` (%) yang menyapu layar.
   */
  mode?: 'reveal' | 'scanner-band';
  direction?: 'vertical' | 'horizontal';
  /** Lebar jendela pemindai dalam persen (hanya untuk mode 'scanner-band') */
  bandSize?: number;
  /** Warna garis pemindai dan aksen cahaya */
  scanColor?: string;
  /** Tampilkan grid halus di lapisan X-Ray */
  showGrid?: boolean;
};

const ease = Easing.bezier(0.45, 0, 0.15, 1);

export const XRayScan: React.FC<Props> = ({
  outer,
  inner,
  startFrame,
  endFrame,
  mode = 'scanner-band',
  direction = 'vertical',
  bandSize = 28,
  scanColor = '#38BDF8',
  showGrid = true,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });

  const isVertical = direction === 'vertical';

  let clipPath: string;
  let linePosPct: number;

  if (mode === 'reveal') {
    const cut = progress * 100;
    clipPath = isVertical
      ? `inset(0% 0% ${100 - cut}% 0%)`
      : `inset(0% ${100 - cut}% 0% 0%)`;
    linePosPct = cut;
  } else {
    const startPct = progress * (100 - bandSize);
    const endPct = startPct + bandSize;
    clipPath = isVertical
      ? `inset(${startPct}% 0% ${100 - endPct}% 0%)`
      : `inset(0% ${100 - endPct}% 0% ${startPct}%)`;
    linePosPct = endPct;
  }

  const lineVisible = frame >= startFrame && frame <= endFrame;

  return (
    <AbsoluteFill>
      {/* Lapisan luar */}
      <AbsoluteFill>{outer}</AbsoluteFill>

      {/* Lapisan dalam (X-Ray) yang disingkap melalui clipPath */}
      <AbsoluteFill style={{clipPath, backgroundColor: '#06131F'}}>
        {showGrid && (
          <AbsoluteFill
            style={{
              opacity: 0.18,
              backgroundImage: `linear-gradient(${scanColor} 1px, transparent 1px), linear-gradient(90deg, ${scanColor} 1px, transparent 1px)`,
              backgroundSize: '48px 48px',
            }}
          />
        )}
        {inner}
      </AbsoluteFill>

      {/* Garis pemindai */}
      {lineVisible && (
        <div
          style={{
            position: 'absolute',
            ...(isVertical
              ? {
                  left: 0,
                  right: 0,
                  top: `${linePosPct}%`,
                  height: 6,
                }
              : {
                  top: 0,
                  bottom: 0,
                  left: `${linePosPct}%`,
                  width: 6,
                }),
            backgroundColor: scanColor,
            boxShadow: `0 0 24px ${scanColor}, 0 0 8px #FFFFFF`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/* Contoh pemakaian:

<XRayScan
  startFrame={15}
  endFrame={95}
  mode="scanner-band"
  bandSize={32}
  scanColor="#38BDF8"
  outer={<NormalMachineSVG />}
  inner={<InternalGearsXRaySVG />}
/>
*/
