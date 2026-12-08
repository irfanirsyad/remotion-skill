import React from 'react';
import {Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

type SfxCue = {
  frame: number;
  file: string;
  volume: number;
  durationInFrames?: number;
};

const SFX_CUES: SfxCue[] = [
  // Intro Micro-Label Callout
  {frame: 24, file: 'media/audio/sfx-digital-pop.wav', volume: 0.34, durationInFrames: 18},

  // Konsep 1: Friction vs. Zero Friction
  {frame: 266, file: 'media/audio/sfx-whoosh-in.wav', volume: 0.44, durationInFrames: 26},
  {frame: 285, file: 'media/audio/sfx-heavy-thud.wav', volume: 0.50, durationInFrames: 22}, // Tarik tunai
  {frame: 306, file: 'media/audio/sfx-heavy-thud.wav', volume: 0.38, durationInFrames: 22}, // ATM hardware
  {frame: 380, file: 'media/audio/sfx-whoosh-in.wav', volume: 0.30, durationInFrames: 24}, // Smartphone glides in
  {frame: 394, file: 'media/audio/sfx-digital-pop.wav', volume: 0.28, durationInFrames: 16}, // QRIS badge
  {frame: 396, file: 'media/audio/sfx-heavy-thud.wav', volume: 0.42, durationInFrames: 22}, // Debit
  {frame: 402, file: 'media/audio/sfx-digital-pop.wav', volume: 0.28, durationInFrames: 16}, // E-Wallet badge
  {frame: 410, file: 'media/audio/sfx-digital-pop.wav', volume: 0.28, durationInFrames: 16}, // Paylater badge
  {frame: 456, file: 'media/audio/sfx-heavy-thud.wav', volume: 0.45, durationInFrames: 22}, // Credit card

  // Konsep 3: Wallet Vanishing Trick
  {frame: 536, file: 'media/audio/sfx-whoosh-in.wav', volume: 0.44, durationInFrames: 26},
  {frame: 620, file: 'media/audio/sfx-vanish-sweep.wav', volume: 0.56, durationInFrames: 32}, // Dompet menghilang
  {frame: 656, file: 'media/audio/sfx-whoosh-out.wav', volume: 0.36, durationInFrames: 24}, // Smartphone naik
  {frame: 736, file: 'media/audio/sfx-digital-pop.wav', volume: 0.34, durationInFrames: 16}, // Stagger QRIS
  {frame: 739, file: 'media/audio/sfx-digital-pop.wav', volume: 0.34, durationInFrames: 16}, // Stagger E-Wallet
  {frame: 742, file: 'media/audio/sfx-digital-pop.wav', volume: 0.36, durationInFrames: 16}, // Stagger Paylater

  // Konsep 4: Kembali ke Talking Head + Micro-Label Transformasi
  {frame: 798, file: 'media/audio/sfx-whoosh-out.wav', volume: 0.38, durationInFrames: 22},
  {frame: 810, file: 'media/audio/sfx-digital-pop.wav', volume: 0.32, durationInFrames: 16},
  {frame: 870, file: 'media/audio/sfx-tick-cascade.wav', volume: 0.32, durationInFrames: 14}, // Paylater zoom beat
  {frame: 1106, file: 'media/audio/sfx-tick-cascade.wav', volume: 0.32, durationInFrames: 14}, // Kartu kredit zoom beat

  // Konsep 2: The One-Tap Domino
  {frame: 1160, file: 'media/audio/sfx-whoosh-in.wav', volume: 0.46, durationInFrames: 26},
  {frame: 1180, file: 'media/audio/sfx-tap-click.wav', volume: 0.62, durationInFrames: 20}, // Single finger tap + chime
  {frame: 1200, file: 'media/audio/sfx-tick-cascade.wav', volume: 0.42, durationInFrames: 14}, // Domino card 1 (QRIS)
  {frame: 1230, file: 'media/audio/sfx-tick-cascade.wav', volume: 0.42, durationInFrames: 14}, // Domino card 2 (Paylater)
  {frame: 1258, file: 'media/audio/sfx-tick-cascade.wav', volume: 0.42, durationInFrames: 14}, // Domino card 3 (Paylater)
  {frame: 1286, file: 'media/audio/sfx-tick-cascade.wav', volume: 0.45, durationInFrames: 14}, // Domino card 4 (E-Wallet)
];

/**
 * Layer Sound Design lengkap: BGM atmosferik keuangan (volume rendah di bawah suara Melvin)
 * + 26 SFX cues ter-sinkronisasi ke setiap transisi, kemunculan visual, dan kata kunci.
 */
export const PodcastAudioMix: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic ducking: sedikit lebih hadir saat cutaway motion graphic, lembut saat talking head
  const isCutaway =
    (frame >= 270 && frame <= 540) ||
    (frame >= 540 && frame <= 804) ||
    (frame >= 1164 && frame <= 1350);

  const bgmVolume = (f: number) => {
    const fadeIn = interpolate(f, [0, 35], [0, 1], {extrapolateRight: 'clamp'});
    const fadeOut = interpolate(f, [1305, 1350], [1, 0], {extrapolateLeft: 'clamp'});
    const base = isCutaway ? 0.145 : 0.105;
    return base * fadeIn * fadeOut;
  };

  return (
    <>
      {/* Editorial Ambient Finance BGM */}
      <Audio src={staticFile('media/audio/bgm-finance-ambient.wav')} volume={bgmVolume} />

      {/* Synchronized Contextual SFX Layer */}
      {SFX_CUES.map((cue, idx) => (
        <Sequence key={idx} from={cue.frame} durationInFrames={cue.durationInFrames ?? 30}>
          <Audio src={staticFile(cue.file)} volume={cue.volume} />
        </Sequence>
      ))}
    </>
  );
};
