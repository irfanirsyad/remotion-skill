import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * Starter Code-Driven Lyric & Terminal Visualizer deterministik:
 * - Menampilkan lirik atau narasi bergaya editor kode / terminal dengan nomor baris
 * - Efek ketik bertahap per karakter berbasis `frame` (bukan CSS animation)
 * - Denyut beat deterministik (`bpm`) pada aksen border & equalizer bar
 * - Kursor berkedip deterministik berbasis `Math.floor(frame / 12) % 2`.
 */

export type CodeLyricLine = {
  /** Teks lirik atau baris pseudo-code */
  text: string;
  /** Frame mulai munculnya baris ini */
  startFrame: number;
  /** Durasi ketik dalam frame (default 18) */
  typeFrames?: number;
  /** Warna/peran sintaks */
  tone?: 'normal' | 'keyword' | 'accent' | 'comment';
};

type Props = {
  title?: string;
  lines: CodeLyricLine[];
  bpm?: number;
  background?: string;
  windowBg?: string;
  accentColor?: string;
  keywordColor?: string;
  commentColor?: string;
  fontFamily?: string;
};

const TONE_DEFAULT = {
  normal: '#E6EDF3',
  keyword: '#79C0FF',
  accent: '#FFA657',
  comment: '#8B949E',
};

export const CodeLyric: React.FC<Props> = ({
  title = 'lyric-sync.ts — remotion',
  lines,
  bpm = 120,
  background = '#0D1117',
  windowBg = '#161B22',
  accentColor = TONE_DEFAULT.accent,
  keywordColor = TONE_DEFAULT.keyword,
  commentColor = TONE_DEFAULT.comment,
  fontFamily = '"JetBrains Mono", "Fira Code", monospace',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const framesPerBeat = Math.max(1, (fps * 60) / bpm);
  const beatPhase = (frame % framesPerBeat) / framesPerBeat;
  const beatPulse = interpolate(beatPhase, [0, 0.25, 1], [1, 0.2, 0], {
    easing: Easing.out(Easing.quad),
  });

  const cursorVisible = Math.floor(frame / 12) % 2 === 0;

  const activeLineIndex = lines.reduce(
    (acc, line, idx) => (frame >= line.startFrame ? idx : acc),
    -1,
  );

  const toneColor = (tone: CodeLyricLine['tone']) => {
    if (tone === 'accent') return accentColor;
    if (tone === 'keyword') return keywordColor;
    if (tone === 'comment') return commentColor;
    return TONE_DEFAULT.normal;
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: background,
        justifyContent: 'center',
        alignItems: 'center',
        padding: '220px 64px 360px 64px',
        fontFamily,
      }}
    >
      <div
        style={{
          width: '100%',
          backgroundColor: windowBg,
          borderRadius: 24,
          border: `3px solid rgba(121, 192, 255, ${0.25 + beatPulse * 0.55})`,
          boxShadow: `0 24px 70px rgba(0, 0, 0, 0.55), 0 0 ${16 + beatPulse * 28}px rgba(121, 192, 255, ${0.18 * beatPulse})`,
          overflow: 'hidden',
        }}
      >
        {/* Header terminal */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '22px 28px',
            backgroundColor: '#0B0F14',
            borderBottom: '2px solid #21262D',
          }}
        >
          <span style={{width: 18, height: 18, borderRadius: '50%', backgroundColor: '#FF5F56'}} />
          <span style={{width: 18, height: 18, borderRadius: '50%', backgroundColor: '#FFBD2E'}} />
          <span style={{width: 18, height: 18, borderRadius: '50%', backgroundColor: '#27C93F'}} />
          <span style={{marginLeft: 14, color: '#8B949E', fontSize: 26, fontWeight: 600}}>
            {title}
          </span>
        </div>

        {/* Isi baris kode / lirik */}
        <div style={{padding: '38px 32px', display: 'flex', flexDirection: 'column', gap: 22}}>
          {lines.map((line, idx) => {
            const local = frame - line.startFrame;
            if (local < 0) return null;

            const typeDur = Math.max(1, line.typeFrames ?? 18);
            const chars = Math.min(
              line.text.length,
              Math.floor(interpolate(local, [0, typeDur], [0, line.text.length], {extrapolateRight: 'clamp'})),
            );
            const visibleText = line.text.slice(0, chars);
            const enter = spring({
              frame: local,
              fps,
              config: {damping: 16, stiffness: 200, mass: 0.8},
            });

            const isCurrent = idx === activeLineIndex;

            return (
              <div
                key={`${idx}-${line.startFrame}`}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 22,
                  opacity: isCurrent ? 1 : 0.72,
                  transform: `translateY(${(1 - enter) * 18}px)`,
                }}
              >
                <span style={{color: '#484F58', fontSize: 32, minWidth: 44, textAlign: 'right'}}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span
                  style={{
                    color: toneColor(line.tone),
                    fontSize: isCurrent ? 44 : 38,
                    fontWeight: line.tone === 'accent' ? 800 : 600,
                    lineHeight: 1.25,
                    wordBreak: 'break-word',
                  }}
                >
                  {visibleText}
                  {isCurrent && cursorVisible && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: 16,
                        height: 40,
                        marginLeft: 6,
                        verticalAlign: 'middle',
                        backgroundColor: accentColor,
                      }}
                    />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* Contoh pemakaian:

<CodeLyric
  title="night-drive.ts"
  bpm={124}
  lines={[
    {text: '// 02:14 AM', startFrame: 0, tone: 'comment'},
    {text: 'const focus = true;', startFrame: 20, tone: 'keyword'},
    {text: 'jalan pelan asal konsisten.', startFrame: 45, tone: 'accent'},
  ]}
/>
*/
