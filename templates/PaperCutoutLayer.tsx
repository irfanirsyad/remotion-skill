import React from 'react';
import {random, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Lapisan Paper Cutout / Kolase Kertas deterministik:
 * - Gerak stop-motion memakai pembulatan frame (`fpsStep`, default 3 = 10 fps pada 30 fps)
 * - Goyang mikro memakai `random(seed)` dari Remotion (deterministik, tidak berkedip acak)
 * - Bayangan kertas bertingkat untuk efek kedalaman antar lapisan.
 */

type Props = {
  seed: string;
  enterFrame?: number;
  /** Kelipatan frame untuk ritme stop-motion (default 3) */
  fpsStep?: number;
  /** Kedalaman lapisan (1 = dekat latar, 3 = paling depan) */
  depth?: 1 | 2 | 3;
  /** Posisi dasar pada kanvas */
  x?: number;
  y?: number;
  /** Amplitudo goyang mikro stop-motion (derajat & px) */
  wiggleDeg?: number;
  wigglePx?: number;
  /** Bingkai putih ala stiker/guntingan kertas */
  paperBorder?: boolean;
  children: React.ReactNode;
};

export const PaperCutoutLayer: React.FC<Props> = ({
  seed,
  enterFrame = 0,
  fpsStep = 3,
  depth = 2,
  x = 0,
  y = 0,
  wiggleDeg = 1.4,
  wigglePx = 3,
  paperBorder = false,
  children,
}) => {
  const rawFrame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const step = Math.floor(rawFrame / Math.max(1, fpsStep));
  const steppedFrame = step * Math.max(1, fpsStep);

  if (rawFrame < enterFrame) return null;

  const enter = spring({
    frame: Math.max(0, steppedFrame - enterFrame),
    fps,
    config: {damping: 14, stiffness: 180, mass: 1},
  });

  const dx = (random(`${seed}-x-${step}`) - 0.5) * 2 * wigglePx;
  const dy = (random(`${seed}-y-${step}`) - 0.5) * 2 * wigglePx;
  const rot = (random(`${seed}-r-${step}`) - 0.5) * 2 * wiggleDeg;

  const shadowOffset = depth * 6;
  const shadowBlur = depth * 10;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${enter})`,
        transformOrigin: 'center center',
        filter: `drop-shadow(${shadowOffset}px ${shadowOffset + 4}px ${shadowBlur}px rgba(0, 0, 0, 0.28))`,
        ...(paperBorder
          ? {
              padding: 14,
              backgroundColor: '#FAF6EE',
              borderRadius: 10,
            }
          : {}),
      }}
    >
      {children}
    </div>
  );
};

/* Contoh pemakaian:

<PaperCutoutLayer seed="gunung" x={120} y={620} depth={1} enterFrame={0}>
  <MountainSVG />
</PaperCutoutLayer>
<PaperCutoutLayer seed="produk" x={300} y={760} depth={3} enterFrame={12} paperBorder>
  <Img src={staticFile('images/product-cutout.png')} style={{width: 480}} />
</PaperCutoutLayer>
*/
