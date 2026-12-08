import React, {useLayoutEffect} from 'react';
import {useThree} from '@react-three/fiber';
import {Easing, useCurrentFrame} from 'remotion';
import * as THREE from 'three';

/**
 * Kamera keyframe deterministik (hanya bergantung pada frame).
 * Pakai DI DALAM <ThreeCanvas>. Jangan pakai useFrame.
 *
 * mode "settle": berhenti halus di tiap keyframe (ease masuk-keluar per segmen).
 * mode "flow"  : melengkung kontinu melewati keyframe (Catmull-Rom), tanpa berhenti.
 */

export type Vec3 = [number, number, number];

export type CamKey = {
  frame: number; // frame absolut di dalam komposisi/sequence
  pos: Vec3; // posisi kamera
  look: Vec3; // titik yang dipandang
  fov?: number; // opsional, default 40
};

type Props = {
  keys: CamKey[]; // urut naik berdasarkan frame, minimal 2
  mode?: 'settle' | 'flow';
  breathe?: number; // amplitudo "napas" (0 = mati), saran 0.01-0.02
};

const ease = Easing.bezier(0.45, 0, 0.15, 1);

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

// Catmull-Rom seragam untuk satu komponen
const cr = (p0: number, p1: number, p2: number, p3: number, t: number) => {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
};
const cr3 = (a: Vec3, b: Vec3, c: Vec3, d: Vec3, t: number): Vec3 => [
  cr(a[0], b[0], c[0], d[0], t),
  cr(a[1], b[1], c[1], d[1], t),
  cr(a[2], b[2], c[2], d[2], t),
];

export const sampleCamera = (
  frame: number,
  keys: CamKey[],
  mode: 'settle' | 'flow',
) => {
  const last = keys.length - 1;
  if (frame <= keys[0].frame) {
    return {pos: keys[0].pos, look: keys[0].look, fov: keys[0].fov ?? 40};
  }
  if (frame >= keys[last].frame) {
    return {
      pos: keys[last].pos,
      look: keys[last].look,
      fov: keys[last].fov ?? 40,
    };
  }

  let i = 0;
  while (i < last - 1 && frame >= keys[i + 1].frame) i++;

  const k1 = keys[i];
  const k2 = keys[i + 1];
  const u = (frame - k1.frame) / (k2.frame - k1.frame); // 0..1 linear

  if (mode === 'settle') {
    const t = ease(u);
    return {
      pos: lerp3(k1.pos, k2.pos, t),
      look: lerp3(k1.look, k2.look, t),
      fov: lerp(k1.fov ?? 40, k2.fov ?? 40, t),
    };
  }

  // flow: Catmull-Rom, titik ujung diduplikasi
  const k0 = keys[Math.max(i - 1, 0)];
  const k3 = keys[Math.min(i + 2, last)];
  return {
    pos: cr3(k0.pos, k1.pos, k2.pos, k3.pos, u),
    look: cr3(k0.look, k1.look, k2.look, k3.look, u),
    fov: lerp(k1.fov ?? 40, k2.fov ?? 40, u),
  };
};

export const CameraRig: React.FC<Props> = ({keys, mode = 'settle', breathe = 0.01}) => {
  const frame = useCurrentFrame();
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;

  const {pos, look, fov} = sampleCamera(frame, keys, mode);

  // "napas" kecil dari sinus lambat, tetap fungsi dari frame
  const b = breathe * Math.sin(frame / 38);
  const px = pos[0] + b;
  const py = pos[1] + b * 0.6;

  useLayoutEffect(() => {
    camera.position.set(px, py, pos[2]);
    camera.fov = fov;
    camera.lookAt(look[0], look[1], look[2]);
    camera.updateProjectionMatrix();
  });

  return null;
};

/* Contoh pemakaian di dalam scene:

<ThreeCanvas width={1080} height={1920} camera={{fov: 40, position: [0, 0, 8]}}>
  <ambientLight intensity={0.6} />
  <directionalLight position={[4, 6, 5]} intensity={1.4} />
  <CameraRig
    mode="settle"
    keys={[
      {frame: 0,  pos: [0, 0.5, 9], look: [0, 0, 0], fov: 42},
      {frame: 60, pos: [0, 0.2, 6], look: [0, 0, 0], fov: 38},   // push-in
      {frame: 75, pos: [0, 0.2, 6], look: [0, 0, 0], fov: 38},   // tahan
      {frame: 120, pos: [3, 0.8, 7], look: [0.5, 0, 0], fov: 40} // geser ke aksi
    ]}
  />
  {...objek 3D...}
</ThreeCanvas>
*/
