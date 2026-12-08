import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export type CaptionSegment = {
  text: string;
  startMs: number;
  endMs: number;
  key?: boolean;
};

type Props = {
  segments: CaptionSegment[];
  accentColor?: string;
};

const ease = Easing.bezier(0.25, 0.1, 0.25, 1);

/**
 * Subtitle editorial minimalis + bottom gradient scrim halus (tanpa kotak pill berat)
 * agar selalu terbaca 100% bahkan di atas meja putih / baju terang.
 */
export const PodcastSubtitle: React.FC<Props> = ({segments, accentColor = '#FF6B3D'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const active = segments.find((s) => currentMs >= s.startMs && currentMs <= s.endMs);
  if (!active) return null;

  const segDurationMs = Math.max(1, active.endMs - active.startMs);
  const progress = (currentMs - active.startMs) / segDurationMs;
  const fadeIn = interpolate(progress, [0, 0.12], [0, 1], {
    extrapolateRight: 'clamp',
    easing: ease,
  });
  const fadeOut = interpolate(progress, [0.88, 1], [1, 0], {
    extrapolateLeft: 'clamp',
    easing: ease,
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const lift = interpolate(progress, [0, 0.12], [8, 0], {
    extrapolateRight: 'clamp',
    easing: ease,
  });

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* Bottom gradient scrim halus agar kontras teks selalu tinggi */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 170,
          background:
            'linear-gradient(180deg, rgba(5, 7, 13, 0) 0%, rgba(5, 7, 13, 0.72) 65%, rgba(5, 7, 13, 0.90) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 180,
          right: 180,
          bottom: 42,
          display: 'flex',
          justifyContent: 'center',
          opacity,
          transform: `translateY(${lift}px)`,
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        <span
          style={{
            color: active.key ? accentColor : '#F8FAFC',
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: '0.025em',
            textTransform: 'uppercase',
            textAlign: 'center',
            lineHeight: 1.25,
            textShadow: '0 4px 18px rgba(0, 0, 0, 0.95)',
          }}
        >
          {active.text}
        </span>
      </div>
    </AbsoluteFill>
  );
};
