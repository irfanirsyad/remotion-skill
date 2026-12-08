import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Starter gaya Comic Book / Pop-art deterministik: panel bergaris tinta tebal,
 * bayangan keras, pola halftone statis, dan balon kata ber-spring.
 */

type PanelProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  enterFrame?: number;
  background?: string;
  halftoneColor?: string;
  rotate?: number;
  borderColor?: string;
  borderWidth?: number;
  children: React.ReactNode;
};

export const ComicPanel: React.FC<PanelProps> = ({
  x,
  y,
  width,
  height,
  enterFrame = 0,
  background = '#FFF7D6',
  halftoneColor = 'rgba(17, 17, 17, 0.08)',
  rotate = 0,
  borderColor = '#111111',
  borderWidth = 8,
  children,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: {damping: 12, stiffness: 220, mass: 0.9},
  });

  if (frame < enterFrame) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        transform: `scale(${pop}) rotate(${rotate}deg)`,
        transformOrigin: 'center center',
        backgroundColor: background,
        border: `${borderWidth}px solid ${borderColor}`,
        boxShadow: `14px 14px 0px ${borderColor}`,
        overflow: 'hidden',
        backgroundImage: `radial-gradient(${halftoneColor} 2px, transparent 2px)`,
        backgroundSize: '14px 14px',
      }}
    >
      {children}
    </div>
  );
};

type BubbleProps = {
  text: string;
  x: number;
  y: number;
  enterFrame?: number;
  maxWidth?: number;
  accent?: boolean;
  tailSide?: 'left' | 'right';
};

export const SpeechBubble: React.FC<BubbleProps> = ({
  text,
  x,
  y,
  enterFrame = 0,
  maxWidth = 460,
  accent = false,
  tailSide = 'left',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: {damping: 11, stiffness: 250, mass: 0.8},
  });

  if (frame < enterFrame) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        maxWidth,
        transform: `scale(${pop})`,
        transformOrigin: tailSide === 'left' ? 'bottom left' : 'bottom right',
        backgroundColor: accent ? '#FFDE21' : '#FFFFFF',
        color: '#111111',
        border: '6px solid #111111',
        borderRadius: 28,
        padding: '20px 28px',
        fontWeight: 900,
        fontSize: 42,
        lineHeight: 1.15,
        textTransform: 'uppercase',
        boxShadow: '8px 8px 0px #111111',
      }}
    >
      {text}
    </div>
  );
};

/* Contoh pemakaian:

<ComicPanel x={90} y={240} width={900} height={680} enterFrame={0} rotate={-1.5}>
  <MyComicSceneSVG />
</ComicPanel>
<SpeechBubble text="TUNGGU DULU!" x={140} y={170} enterFrame={12} accent />
*/
