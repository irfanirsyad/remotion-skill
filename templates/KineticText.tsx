import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Starter Kinetic Typography deterministik: kata-kata muncul mengikuti frame pemicu
 * (sinkron dengan waktu VO atau stagger), dengan penekanan ukuran & warna pada kata kunci.
 */

export type KineticWord = {
  text: string;
  startFrame: number;
  emphasis?: boolean;
};

type Props = {
  words: KineticWord[];
  textColor?: string;
  accentColor?: string;
  fontFamily?: string;
  baseSize?: number;
  emphasisScale?: number;
  align?: 'center' | 'left';
};

export const KineticText: React.FC<Props> = ({
  words,
  textColor = '#F5F5F5',
  accentColor = '#FFC93C',
  fontFamily = 'Inter, sans-serif',
  baseSize = 84,
  emphasisScale = 1.28,
  align = 'center',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        padding: '220px 90px 380px 90px',
        fontFamily,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: align === 'center' ? 'center' : 'flex-start',
          gap: '18px 22px',
          width: '100%',
        }}
      >
        {words.map((w, idx) => {
          const local = frame - w.startFrame;
          if (local < 0) return null;

          const p = spring({
            frame: local,
            fps,
            config: {damping: 14, stiffness: 220, mass: 0.85},
          });

          const yOffset = (1 - p) * 42;
          const size = w.emphasis ? Math.round(baseSize * emphasisScale) : baseSize;

          return (
            <span
              key={`${w.text}-${idx}`}
              style={{
                display: 'inline-block',
                fontSize: size,
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: w.emphasis ? accentColor : textColor,
                opacity: Math.min(1, p * 1.4),
                transform: `translateY(${yOffset}px) scale(${0.86 + 0.14 * p})`,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* Contoh pemakaian:

<KineticText
  words={[
    {text: 'BUKAN', startFrame: 0},
    {text: 'KURANG', startFrame: 8},
    {text: 'TENAGA,', startFrame: 16},
    {text: 'TAPI', startFrame: 28},
    {text: 'KEBIASAAN', startFrame: 34, emphasis: true},
    {text: 'KECIL.', startFrame: 46, emphasis: true},
  ]}
/>
*/
