import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * Starter layout Video Podcast deterministik yang adaptif untuk:
 * - Landscape (1920x1080, 16:9) dan Portrait (1080x1920, 9:16)
 * - Mode single-cam, split-screen 2 pembicara (kiri-kanan di landscape, atas-bawah di portrait),
 *   dan audio-only
 * - Punch-in zoom halus deterministik untuk penekanan poin penting
 * - Lower-Third profesional dan Topic/Chapter Bar dalam safe zone.
 */

export type PodcastOrientation = 'landscape' | 'portrait';

type LayoutProps = {
  orientation?: PodcastOrientation;
  /** 'single' = 1 frame penuh; 'split' = 2 pembicara (host + guest) */
  mode?: 'single' | 'split';
  /** Slot video/konten utama (Host atau Wide) */
  primary: React.ReactNode;
  /** Slot video kedua (Guest), dipakai saat mode='split' */
  secondary?: React.ReactNode;
  /** Zoom halus saat poin penting (mis. 1 -> 1.05) */
  punchInFrom?: number;
  punchInTo?: number;
  /** Warna bingkai pemisah pada mode split */
  dividerColor?: string;
  background?: string;
  children?: React.ReactNode;
};

const smoothEase = Easing.bezier(0.25, 0.1, 0.25, 1);

export const PodcastLayout: React.FC<LayoutProps> = ({
  orientation,
  mode = 'single',
  primary,
  secondary,
  punchInFrom = 1,
  punchInTo = 1,
  dividerColor = 'rgba(255, 255, 255, 0.12)',
  background = '#0F1218',
  children,
}) => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();

  const resolvedOrientation: PodcastOrientation =
    orientation ?? (width >= height ? 'landscape' : 'portrait');

  const zoom =
    punchInFrom === punchInTo
      ? punchInFrom
      : interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [punchInFrom, punchInTo], {
          easing: smoothEase,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  const isLandscape = resolvedOrientation === 'landscape';

  return (
    <AbsoluteFill style={{backgroundColor: background, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: 'center center',
        }}
      >
        {mode === 'split' && secondary ? (
          <div
            style={{
              display: 'flex',
              flexDirection: isLandscape ? 'row' : 'column',
              width: '100%',
              height: '100%',
            }}
          >
            <div
              style={{
                flex: 1,
                position: 'relative',
                overflow: 'hidden',
                borderRight: isLandscape ? `3px solid ${dividerColor}` : 'none',
                borderBottom: !isLandscape ? `3px solid ${dividerColor}` : 'none',
              }}
            >
              {primary}
            </div>
            <div style={{flex: 1, position: 'relative', overflow: 'hidden'}}>{secondary}</div>
          </div>
        ) : (
          <AbsoluteFill>{primary}</AbsoluteFill>
        )}
      </AbsoluteFill>

      {/* Lapisan overlay (TopicVisualCard, LowerThird, TopicBar, Subtitle) */}
      {children}
    </AbsoluteFill>
  );
};

type LowerThirdProps = {
  name: string;
  role: string;
  startFrame?: number;
  endFrame?: number;
  accentColor?: string;
  orientation?: PodcastOrientation;
};

export const PodcastLowerThird: React.FC<LowerThirdProps> = ({
  name,
  role,
  startFrame = 10,
  endFrame = 120,
  accentColor = '#38BDF8',
  orientation,
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const isLandscape = (orientation ?? (width >= height ? 'landscape' : 'portrait')) === 'landscape';

  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: {damping: 24, stiffness: 150, mass: 1},
  });

  const exit = interpolate(frame, [Math.max(startFrame, endFrame - 12), endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothEase,
  });

  const opacity = Math.min(enter, exit);
  const translateX = (1 - enter) * -32;

  return (
    <div
      style={{
        position: 'absolute',
        left: isLandscape ? 88 : 64,
        bottom: isLandscape ? 92 : 460,
        opacity,
        transform: `translateX(${translateX}px)`,
        display: 'flex',
        alignItems: 'stretch',
        backgroundColor: 'rgba(15, 18, 24, 0.86)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 14,
        overflow: 'hidden',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <div style={{width: 6, backgroundColor: accentColor}} />
      <div style={{padding: isLandscape ? '16px 26px' : '14px 22px'}}>
        <div
          style={{
            color: '#F8FAFC',
            fontSize: isLandscape ? 30 : 32,
            fontWeight: 800,
            lineHeight: 1.15,
          }}
        >
          {name}
        </div>
        <div
          style={{
            color: '#CBD5E1',
            fontSize: isLandscape ? 20 : 22,
            fontWeight: 500,
            marginTop: 4,
          }}
        >
          {role}
        </div>
      </div>
    </div>
  );
};

type TopicBarProps = {
  label: string;
  accentColor?: string;
  orientation?: PodcastOrientation;
};

export const PodcastTopicBar: React.FC<TopicBarProps> = ({
  label,
  accentColor = '#38BDF8',
  orientation,
}) => {
  const {width, height} = useVideoConfig();
  const isLandscape = (orientation ?? (width >= height ? 'landscape' : 'portrait')) === 'landscape';

  return (
    <div
      style={{
        position: 'absolute',
        top: isLandscape ? 54 : 150,
        left: isLandscape ? 88 : 64,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 20px',
        backgroundColor: 'rgba(15, 18, 24, 0.78)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 999,
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: accentColor,
        }}
      />
      <span
        style={{
          color: '#E2E8F0',
          fontSize: isLandscape ? 20 : 22,
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
    </div>
  );
};
