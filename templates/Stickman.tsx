import React from 'react';

/**
 * Tokoh Stickman SVG berbasis sudut sendi. Deterministik: pose adalah fungsi dari frame.
 * Tidak memakai CSS transition/animation. Pakai di dalam <svg> atau <AbsoluteFill>.
 *
 * Konvensi sudut (derajat): 0 = lurus ke bawah. Tokoh menghadap KANAN layar.
 *   - ayunan ke depan (kanan layar) = sudut NEGATIF, ke belakang = POSITIF.
 *   - siku/lutut: sudut relatif terhadap segmen di atasnya (positif = menekuk ke belakang).
 * Titik asal (0,0) = pinggul. Satuan px pada kanvas 1080 lebar.
 */

export type Pose = {
  lean: number; // condong badan (negatif = condong ke depan)
  head: number; // miring kepala
  lArm: [number, number]; // [bahu, siku]
  rArm: [number, number];
  lLeg: [number, number]; // [pinggul, lutut]
  rLeg: [number, number];
  bob?: number; // geser vertikal badan (px), negatif = naik
};

export const idlePose: Pose = {
  lean: 0,
  head: 0,
  lArm: [8, -6],
  rArm: [-8, -6],
  lLeg: [4, 2],
  rLeg: [-4, 2],
  bob: 0,
};

/** Siklus jalan. cyclesPerSec ~ 1 (santai) sampai 1.6 (cepat). */
export const walkPose = (frame: number, fps: number, cyclesPerSec = 1.1): Pose => {
  const p = 2 * Math.PI * (frame / fps) * cyclesPerSec;
  const s = Math.sin(p);
  const c = Math.cos(p);
  return {
    lean: -4,
    head: 2 * Math.sin(p * 2),
    lLeg: [-32 * s, 8 + 24 * Math.max(0, c)],
    rLeg: [32 * s, 8 + 24 * Math.max(0, -c)],
    lArm: [26 * s, -18],
    rArm: [-26 * s, -18],
    bob: -Math.abs(s) * 7,
  };
};

/** Melambai: lengan kanan terangkat dan bergoyang. t = frame lokal sejak mulai melambai. */
export const wavePose = (t: number, fps: number): Pose => {
  const w = Math.sin((t / fps) * Math.PI * 2 * 2.2);
  return {
    ...idlePose,
    rArm: [-150 + 14 * w, -35 + 20 * w],
    head: 4,
  };
};

/** Menunjuk ke depan (mis. ke teks atau objek). */
export const pointPose: Pose = {
  ...idlePose,
  lean: -3,
  rArm: [-82, -4],
  lArm: [10, -10],
};

/** Angkat bahu / bingung. */
export const shrugPose = (t: number, fps: number): Pose => {
  const k = Math.min(1, t / (fps * 0.25));
  return {
    ...idlePose,
    lArm: [-35 * k, -70 * k],
    rArm: [35 * k, 70 * k],
    head: 6 * k,
  };
};

/** Campur dua pose (a -> b) dengan t 0..1 untuk transisi halus antar pose. */
export const mixPose = (a: Pose, b: Pose, t: number): Pose => {
  const l = (x: number, y: number) => x + (y - x) * t;
  const l2 = (x: [number, number], y: [number, number]): [number, number] => [
    l(x[0], y[0]),
    l(x[1], y[1]),
  ];
  return {
    lean: l(a.lean, b.lean),
    head: l(a.head, b.head),
    lArm: l2(a.lArm, b.lArm),
    rArm: l2(a.rArm, b.rArm),
    lLeg: l2(a.lLeg, b.lLeg),
    rLeg: l2(a.rLeg, b.rLeg),
    bob: l(a.bob ?? 0, b.bob ?? 0),
  };
};

type Props = {
  x: number; // posisi pinggul pada kanvas
  y: number;
  pose?: Pose;
  scale?: number;
  color?: string;
  strokeWidth?: number;
  flip?: boolean; // true = menghadap kiri
  /** Isi tambahan di kepala (mis. wajah) */
  face?: 'none' | 'simple';
  mouthOpen?: number; // 0..1, untuk "bicara" (hitung dari frame/VO)
};

const L = {torso: 92, neck: 8, head: 28, upperArm: 56, foreArm: 52, thigh: 62, shin: 62};

const Limb: React.FC<{
  angle: [number, number];
  l1: number;
  l2: number;
  origin: [number, number];
}> = ({angle, l1, l2, origin}) => (
  <g transform={`translate(${origin[0]} ${origin[1]}) rotate(${angle[0]})`}>
    <line x1={0} y1={0} x2={0} y2={l1} />
    <g transform={`translate(0 ${l1}) rotate(${angle[1]})`}>
      <line x1={0} y1={0} x2={0} y2={l2} />
    </g>
  </g>
);

export const Stickman: React.FC<Props> = ({
  x,
  y,
  pose = idlePose,
  scale = 1,
  color = '#111111',
  strokeWidth = 9,
  flip = false,
  face = 'simple',
  mouthOpen = 0,
}) => {
  const bob = pose.bob ?? 0;
  const sx = flip ? -scale : scale;
  const neckY = -(L.torso + L.neck);
  const headR = L.head;

  return (
    <g
      transform={`translate(${x} ${y + bob * scale}) scale(${sx} ${scale})`}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {/* kaki: menempel di pinggul (0,0) */}
      <Limb angle={pose.lLeg} l1={L.thigh} l2={L.shin} origin={[0, 0]} />
      <Limb angle={pose.rLeg} l1={L.thigh} l2={L.shin} origin={[0, 0]} />

      {/* badan + lengan + kepala ikut condong dari pinggul */}
      <g transform={`rotate(${pose.lean})`}>
        <line x1={0} y1={0} x2={0} y2={-L.torso} />
        <Limb angle={pose.lArm} l1={L.upperArm} l2={L.foreArm} origin={[0, -L.torso + 10]} />
        <Limb angle={pose.rArm} l1={L.upperArm} l2={L.foreArm} origin={[0, -L.torso + 10]} />

        <g transform={`translate(0 ${neckY}) rotate(${pose.head})`}>
          <circle cx={0} cy={-headR} r={headR} fill="#FFFFFF" />
          {face === 'simple' && (
            <g strokeWidth={Math.max(4, strokeWidth * 0.55)}>
              <circle cx={-9} cy={-headR - 4} r={1.5} fill={color} />
              <circle cx={9} cy={-headR - 4} r={1.5} fill={color} />
              {mouthOpen > 0.05 ? (
                <ellipse cx={0} cy={-headR + 12} rx={7} ry={3 + 7 * mouthOpen} fill={color} />
              ) : (
                <path d={`M -8 ${-headR + 11} Q 0 ${-headR + 17} 8 ${-headR + 11}`} />
              )}
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

/* Contoh pemakaian:

const frame = useCurrentFrame();
const {fps, width, height} = useVideoConfig();
// "bicara": buka-tutup mulut dari sinus cepat selama VO berjalan (ganti kondisi dengan waktu kata nyata)
const talking = frame >= 30 && frame < 150 ? 0.5 + 0.5 * Math.sin(frame * 0.9) : 0;

<svg width={width} height={height}>
  <Stickman x={400 + frame * 3} y={1300} pose={walkPose(frame, fps)} scale={1.6} />
  <Stickman x={800} y={1300} pose={mixPose(idlePose, pointPose, Math.min(1, frame / 12))} mouthOpen={talking} flip />
</svg>
*/
