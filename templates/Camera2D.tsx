import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Kamera virtual 2D: membungkus scene SVG/2D lalu menerapkan zoom, geser, dan rotasi halus
 * dari keyframe. Deterministik (hanya bergantung pada frame).
 *
 * x, y   = titik pada kanvas (px) yang ingin diletakkan di TENGAH layar.
 * scale  = zoom (1 = normal).
 * rotate = derajat, pakai sangat kecil (0-3) untuk kesan hidup.
 */

export type Cam2DKey = {
  frame: number;
  x: number;
  y: number;
  scale: number;
  rotate?: number;
};

type Props = {
  keys: Cam2DKey[]; // urut naik berdasarkan frame, minimal 2
  children: React.ReactNode;
  breathe?: number; // 0 = mati; saran 0.004-0.008 (perubahan skala kecil)
};

const ease = Easing.bezier(0.45, 0, 0.15, 1);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const sample = (frame: number, keys: Cam2DKey[]) => {
  const last = keys.length - 1;
  if (frame <= keys[0].frame) return keys[0];
  if (frame >= keys[last].frame) return keys[last];
  let i = 0;
  while (i < last - 1 && frame >= keys[i + 1].frame) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const t = ease((frame - a.frame) / (b.frame - a.frame));
  return {
    frame,
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    scale: lerp(a.scale, b.scale, t),
    rotate: lerp(a.rotate ?? 0, b.rotate ?? 0, t),
  };
};

export const Camera2D: React.FC<Props> = ({keys, children, breathe = 0.005}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const c = sample(frame, keys);
  const s = c.scale * (1 + breathe * Math.sin(frame / 40));

  // geser agar titik (x,y) berada di tengah layar, lalu skala dan rotasi dari tengah layar
  const tx = width / 2 - c.x;
  const ty = height / 2 - c.y;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          transformOrigin: `${width / 2}px ${height / 2}px`,
          transform: `scale(${s}) rotate(${c.rotate ?? 0}deg) translate(${tx}px, ${ty}px)`,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* Contoh pemakaian:

<Camera2D
  keys={[
    {frame: 0,  x: 540, y: 960,  scale: 1},                 // pandangan lebar
    {frame: 45, x: 420, y: 1250, scale: 1.7},               // zoom ke tokoh
    {frame: 60, x: 420, y: 1250, scale: 1.7},               // tahan
    {frame: 110, x: 700, y: 1100, scale: 1.2, rotate: 1}    // geser ke properti
  ]}
>
  <svg width={1080} height={1920}> ... scene 2D ... </svg>
</Camera2D>

Catatan: urutan transform CSS dibaca dari kanan ke kiri (translate dulu, lalu rotate, lalu scale),
sehingga titik (x, y) benar-benar menjadi pusat zoom. */
