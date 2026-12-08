import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type PodcastOrientation = 'landscape' | 'portrait';

type LayoutProps = {
  orientation?: PodcastOrientation;
  primary: React.ReactNode;
  punchInFrom?: number;
  punchInTo?: number;
  background?: string;
  children?: React.ReactNode;
};

const smoothEase = Easing.bezier(0.25, 0.1, 0.25, 1);

export const PodcastLayout: React.FC<LayoutProps> = ({
  orientation = 'landscape',
  primary,
  punchInFrom = 1,
  punchInTo = 1.035,
  background = '#0F1218',
  children,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const zoom =
    punchInFrom === punchInTo
      ? punchInFrom
      : interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [punchInFrom, punchInTo], {
          easing: smoothEase,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  return (
    <AbsoluteFill style={{backgroundColor: background, overflow: 'hidden'}} data-orientation={orientation}>
      <AbsoluteFill
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: 'center center',
        }}
      >
        <AbsoluteFill>{primary}</AbsoluteFill>
      </AbsoluteFill>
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
};

export const PodcastLowerThird: React.FC<LowerThirdProps> = ({
  name,
  role,
  startFrame = 15,
  endFrame = 150,
  accentColor = '#E8A855',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: {damping: 24, stiffness: 140, mass: 1},
  });

  const exit = interpolate(frame, [Math.max(startFrame, endFrame - 14), endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothEase,
  });

  const opacity = Math.min(enter, exit);
  const translateX = (1 - enter) * -30;

  return (
    <div
      style={{
        position: 'absolute',
        left: 84,
        bottom: 148,
        opacity,
        transform: `translateX(${translateX}px)`,
        display: 'flex',
        alignItems: 'stretch',
        backgroundColor: 'rgba(15, 18, 24, 0.88)',
        border: '1px solid rgba(232, 168, 85, 0.28)',
        borderRadius: 14,
        overflow: 'hidden',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.42)',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <div style={{width: 6, backgroundColor: accentColor}} />
      <div style={{padding: '14px 26px'}}>
        <div style={{color: '#F8FAFC', fontSize: 28, fontWeight: 800, lineHeight: 1.15}}>
          {name}
        </div>
        <div style={{color: '#CBD5E1', fontSize: 19, fontWeight: 500, marginTop: 4}}>
          {role}
        </div>
      </div>
    </div>
  );
};

type TopicBarProps = {
  label: string;
  accentColor?: string;
};

export const PodcastTopicBar: React.FC<TopicBarProps> = ({label, accentColor = '#E8A855'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: {damping: 24, stiffness: 140, mass: 1},
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 48,
        left: 84,
        opacity: enter,
        transform: `translateY(${(1 - enter) * -14}px)`,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 22px',
        backgroundColor: 'rgba(15, 18, 24, 0.82)',
        border: '1px solid rgba(232, 168, 85, 0.28)',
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
          color: '#F1F5F9',
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
    </div>
  );
};
