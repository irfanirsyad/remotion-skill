import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

const smoothGlide = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * Kamera talking head dinamis dengan beat-synced zoom in/out,
 * horizontal pan/reframe saat Micro-Label Callout muncul, dan subtle breathing drift.
 */
export const DynamicPodcastCamera: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();

  // Keyframed zoom choreography synced to Melvin's emphasis beats
  const zoom = interpolate(
    frame,
    [0, 30, 120, 260, 804, 868, 905, 1080, 1118, 1164],
    [1.0, 1.05, 1.07, 1.09, 1.09, 1.04, 1.11, 1.07, 1.13, 1.08],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: smoothGlide,
    }
  );

  // Horizontal pan to give extra breathing room on the dark right side for callouts
  const panX = interpolate(
    frame,
    [0, 32, 250, 804, 835, 1100, 1164],
    [0, -46, -54, -40, -52, -38, -20],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: smoothGlide,
    }
  );

  // Subtle deterministic camera breathing (feels handheld/cinema-rig, never frozen)
  const breatheX = Math.sin(frame / 38) * 3.5;
  const breatheY = Math.cos(frame / 46) * 2.5;
  const microRot = Math.sin(frame / 65) * 0.22;

  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#060911'}}>
      <AbsoluteFill
        style={{
          transform: `translate3d(${panX + breatheX}px, ${breatheY}px, 0) scale(${zoom}) rotate(${microRot}deg)`,
          transformOrigin: '42% 45%',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
