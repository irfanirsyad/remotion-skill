import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Subtitle per kata, ber-highlight, deterministik.
 * words: waktu per kata dalam milidetik, relatif terhadap awal komposisi/sequence tempat komponen ini dipasang.
 * Ditempatkan di safe zone 1080x1920 (lihat references/render-spec.md).
 */

export type Word = {
  text: string;
  startMs: number;
  endMs: number;
  key?: boolean; // kata kunci -> warna aksen
};

type Props = {
  words: Word[];
  accent?: string;
  textColor?: string;
  fontFamily?: string;
  fontSize?: number; // px pada lebar 1080
  wordsPerChunk?: number; // 3-5 disarankan
  bottomPercent?: number; // posisi vertikal dari atas, 62-72 disarankan
};

const chunkWords = (words: Word[], size: number): Word[][] => {
  const out: Word[][] = [];
  for (let i = 0; i < words.length; i += size) out.push(words.slice(i, i + size));
  return out;
};

export const SubtitleHighlight: React.FC<Props> = ({
  words,
  accent = '#FFC93C',
  textColor = '#FFFFFF',
  fontFamily = 'Inter, "Helvetica Neue", Arial, sans-serif',
  fontSize = 76,
  wordsPerChunk = 4,
  bottomPercent = 66,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;

  const chunks = chunkWords(words, wordsPerChunk);

  // chunk aktif: yang kata pertamanya sudah mulai dan belum melewati kata terakhir + jeda singkat
  let active: Word[] | null = null;
  for (let i = 0; i < chunks.length; i++) {
    const c = chunks[i];
    const start = c[0].startMs;
    const next = chunks[i + 1];
    const end = next ? next[0].startMs : c[c.length - 1].endMs + 250;
    if (ms >= start && ms < end) {
      active = c;
      break;
    }
  }
  if (!active) return null;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 140, // sisakan area tombol platform di kanan
          top: `${bottomPercent}%`,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0 18px',
          fontFamily,
          fontSize,
          fontWeight: 800,
          lineHeight: 1.15,
          textAlign: 'center',
        }}
      >
        {active.map((w, idx) => {
          const startFrame = Math.round((w.startMs / 1000) * fps);
          const started = frame >= startFrame;
          const pop = spring({
            frame: frame - startFrame,
            fps,
            config: {damping: 14, stiffness: 180, mass: 0.8},
          });
          const scale = started ? 0.92 + 0.08 * pop : 0.92;
          const isActive = ms >= w.startMs && ms < w.endMs;
          const color = w.key ? accent : textColor;

          return (
            <span
              key={`${w.startMs}-${idx}`}
              style={{
                color,
                opacity: started ? 1 : 0.35,
                transform: `scale(${isActive ? scale * 1.06 : scale})`,
                // outline + bayangan lembut agar terbaca di visual 3D yang sibuk (bukan glow)
                textShadow:
                  '0 3px 0 rgba(0,0,0,0.55), 0 0 2px rgba(0,0,0,0.9), 0 6px 16px rgba(0,0,0,0.35)',
                WebkitTextStroke: '2px rgba(0,0,0,0.55)',
                paintOrder: 'stroke fill',
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
