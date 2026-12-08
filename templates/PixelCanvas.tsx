import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * Starter Pixel Art 8-bit deterministik berbasis SVG grid tajam (tanpa blur) dan
 * pembulatan frame (`fpsStep`) agar ritme animasi terasa seperti game retro 8-bit.
 */

export const useSteppedFrame = (fpsStep = 3): number => {
  const frame = useCurrentFrame();
  return Math.floor(frame / Math.max(1, fpsStep)) * Math.max(1, fpsStep);
};

type SpriteProps = {
  /** Posisi pada grid piksel (bukan px layar 1080x1920) */
  x: number;
  y: number;
  /** Matriks karakter per baris; '.' atau spasi = transparan */
  pixels: string[];
  /** Peta karakter -> kode warna hex */
  palette: Record<string, string>;
  /** Ukuran 1 blok piksel dalam satuan grid (default 1) */
  scale?: number;
};

export const PixelSprite: React.FC<SpriteProps> = ({
  x,
  y,
  pixels,
  palette,
  scale = 1,
}) => {
  return (
    <g transform={`translate(${Math.round(x)} ${Math.round(y)})`}>
      {pixels.map((row, rowIdx) =>
        row.split('').map((ch, colIdx) => {
          const fill = palette[ch];
          if (!fill || ch === '.' || ch === ' ') return null;
          return (
            <rect
              key={`${rowIdx}-${colIdx}`}
              x={colIdx * scale}
              y={rowIdx * scale}
              width={scale}
              height={scale}
              fill={fill}
              shapeRendering="crispEdges"
            />
          );
        }),
      )}
    </g>
  );
};

type CanvasProps = {
  /** Resolusi grid virtual 9:16 (default 135x240 = skala tepat 8x ke 1080x1920) */
  gridWidth?: number;
  gridHeight?: number;
  background?: string;
  /** Tampilkan scanline CRT tipis */
  scanlines?: boolean;
  children: React.ReactNode;
};

export const PixelCanvas: React.FC<CanvasProps> = ({
  gridWidth = 135,
  gridHeight = 240,
  background = '#181425',
  scanlines = true,
  children,
}) => {
  return (
    <AbsoluteFill style={{backgroundColor: background}}>
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${gridWidth} ${gridHeight}`}
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
        style={{imageRendering: 'pixelated'}}
      >
        {children}
      </svg>
      {scanlines && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: 0.12,
            backgroundImage:
              'repeating-linear-gradient(0deg, #000000 0px, #000000 2px, transparent 2px, transparent 6px)',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/* Contoh pemakaian:

const step = useSteppedFrame(3); // gerak 10 fps pada komposisi 30 fps
const bobY = Math.sin(step * 0.25) > 0 ? 0 : -2;

const HEART = [
  '.rr.rr.',
  'rrrrrrr',
  'rrrrrrr',
  '.rrrrr.',
  '..rrr..',
  '...r...',
];

<PixelCanvas background="#181425">
  <PixelSprite x={54} y={100 + bobY} pixels={HEART} palette={{r: '#E43B44'}} scale={4} />
</PixelCanvas>
*/
