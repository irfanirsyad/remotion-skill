import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  startFrame: number;
  endFrame: number;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  visual: React.ReactNode;
  landscapeSide?: 'left' | 'right' | 'center';
  cardBg?: string;
  textColor?: string;
  mutedColor?: string;
  accentColor?: string;
  borderColor?: string;
};

const smoothEase = Easing.bezier(0.25, 0.1, 0.25, 1);

export const TopicVisualCard: React.FC<Props> = ({
  startFrame,
  endFrame,
  eyebrow = 'REFLEKSI TEMA',
  title,
  subtitle,
  visual,
  landscapeSide = 'right',
  cardBg = 'rgba(18, 22, 29, 0.90)',
  textColor = '#F8FAFC',
  mutedColor = '#CBD5E1',
  accentColor = '#E8A855',
  borderColor = 'rgba(232, 168, 85, 0.28)',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: {damping: 24, stiffness: 140, mass: 1},
  });

  const fadeOutFrames = Math.min(14, Math.max(1, Math.floor((endFrame - startFrame) / 4)));
  const exit = interpolate(frame, [endFrame - fadeOutFrames, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothEase,
  });

  const opacity = Math.min(enter, exit);
  const floatY = Math.sin((frame - startFrame) / 28) * 3;

  const offsetX =
    landscapeSide === 'right' ? (1 - enter) * 34 : landscapeSide === 'left' ? (1 - enter) * -34 : 0;
  const offsetY = landscapeSide === 'center' ? (1 - enter) * -22 + floatY : floatY;

  const positionStyle: React.CSSProperties =
    landscapeSide === 'center'
      ? {
          position: 'absolute',
          top: 96,
          left: '50%',
          marginLeft: -250,
          width: 500,
        }
      : {
          position: 'absolute',
          top: 132,
          ...(landscapeSide === 'right' ? {right: 84} : {left: 84}),
          width: 460,
        };

  return (
    <div
      style={{
        ...positionStyle,
        opacity,
        transform: `translate(${offsetX}px, ${offsetY}px)`,
        backgroundColor: cardBg,
        border: `1.5px solid ${borderColor}`,
        borderRadius: 22,
        padding: 24,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
        fontFamily: 'Inter, system-ui, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div
        style={{
          width: '100%',
          height: 210,
          borderRadius: 16,
          overflow: 'hidden',
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {visual}
      </div>

      <div>
        <div
          style={{
            color: accentColor,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          {eyebrow}
        </div>
        <div style={{color: textColor, fontSize: 28, fontWeight: 800, lineHeight: 1.2}}>
          {title}
        </div>
        {subtitle && (
          <div style={{color: mutedColor, fontSize: 19, fontWeight: 500, lineHeight: 1.38, marginTop: 6}}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
