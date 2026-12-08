import React from 'react';
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type {PodcastOrientation} from './PodcastLayout';

/**
 * Kartu Visual Tema Kontekstual (smooth & minimalis) untuk Video Podcast.
 * Contoh: saat pembicara membahas "cashless", muncul kartu visual cashless (gambar/SVG/stat)
 * yang meluncur halus tanpa menutupi wajah pembicara atau subtitle:
 * - Landscape (1920x1080): floating side-panel di sisi kanan atau kiri
 * - Portrait (1080x1920): floating top-card bersih di area atas dalam safe zone
 * 100% deterministik (berbasis `frame` dan `fps`, tanpa CSS transition/animation).
 */

type Props = {
  /** Frame mulai dan selesai tampilnya kartu visual */
  startFrame: number;
  endFrame: number;
  /** Label kategori kecil di atas kartu, mis. 'TOPIK' atau 'KONSEP' */
  eyebrow?: string;
  /** Judul ringkas 2-4 kata, mis. 'Transaksi Cashless' */
  title: string;
  /** Keterangan singkat 1 baris (opsional) */
  subtitle?: string;
  /** Path gambar/ilustrasi relatif di `public/`, mis. 'media/images/cashless-card.png' */
  imageSrc?: string;
  /** Atau kirim elemen SVG/ilustrasi kustom minimalis secara langsung */
  visual?: React.ReactNode;
  /** Sisi penempatan khusus mode Landscape (default 'right') */
  landscapeSide?: 'left' | 'right';
  orientation?: PodcastOrientation;
  /** Tema warna agar menyatu dengan style-card.json podcast */
  cardBg?: string;
  textColor?: string;
  mutedColor?: string;
  accentColor?: string;
  borderColor?: string;
};

const smoothEase = Easing.bezier(0.25, 0.1, 0.25, 1);

export const TopicVisualCard: React.FC<Props> = ({
  startFrame,
  endFrame,
  eyebrow = 'VISUAL KONSEP',
  title,
  subtitle,
  imageSrc,
  visual,
  landscapeSide = 'right',
  orientation,
  cardBg = 'rgba(15, 18, 24, 0.88)',
  textColor = '#F8FAFC',
  mutedColor = '#CBD5E1',
  accentColor = '#38BDF8',
  borderColor = 'rgba(255, 255, 255, 0.14)',
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  if (frame < startFrame || frame > endFrame) return null;

  const isLandscape = (orientation ?? (width >= height ? 'landscape' : 'portrait')) === 'landscape';

  const enter = spring({
    frame: frame - startFrame,
    fps,
    config: {damping: 24, stiffness: 140, mass: 1},
  });

  const fadeOutFrames = Math.min(12, Math.max(1, Math.floor((endFrame - startFrame) / 4)));
  const exit = interpolate(frame, [endFrame - fadeOutFrames, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: smoothEase,
  });

  const opacity = Math.min(enter, exit);
  const floatY = Math.sin((frame - startFrame) / 28) * 3;

  const slideTransform = isLandscape
    ? `translateX(${(1 - enter) * (landscapeSide === 'right' ? 36 : -36)}px) translateY(${floatY}px)`
    : `translateY(${(1 - enter) * -28 + floatY}px)`;

  const positionStyle: React.CSSProperties = isLandscape
    ? {
        position: 'absolute',
        top: 140,
        ...(landscapeSide === 'right' ? {right: 84} : {left: 84}),
        width: 480,
      }
    : {
        position: 'absolute',
        top: 230,
        left: 72,
        right: 72,
      };

  return (
    <div
      style={{
        ...positionStyle,
        opacity,
        transform: slideTransform,
        backgroundColor: cardBg,
        border: `1.5px solid ${borderColor}`,
        borderRadius: 24,
        padding: isLandscape ? 26 : 24,
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.38)',
        fontFamily: 'Inter, system-ui, sans-serif',
        display: 'flex',
        flexDirection: isLandscape ? 'column' : 'row',
        alignItems: isLandscape ? 'stretch' : 'center',
        gap: 20,
      }}
    >
      {/* Area media/ilustrasi minimalis */}
      {(imageSrc || visual) && (
        <div
          style={{
            width: isLandscape ? '100%' : 190,
            height: isLandscape ? 240 : 190,
            flexShrink: 0,
            borderRadius: 16,
            overflow: 'hidden',
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: `1px solid ${borderColor}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {imageSrc ? (
            <Img
              src={staticFile(imageSrc)}
              style={{width: '100%', height: '100%', objectFit: 'cover'}}
            />
          ) : (
            visual
          )}
        </div>
      )}

      {/* Area teks ringkas & profesional */}
      <div style={{flex: 1, minWidth: 0}}>
        <div
          style={{
            display: 'inline-block',
            color: accentColor,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            color: textColor,
            fontSize: isLandscape ? 32 : 34,
            fontWeight: 800,
            lineHeight: 1.15,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              color: mutedColor,
              fontSize: isLandscape ? 21 : 23,
              fontWeight: 500,
              lineHeight: 1.35,
              marginTop: 8,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

/* Contoh pemakaian (mis. tema podcast "Cashless"):

<TopicVisualCard
  startFrame={90}
  endFrame={210}
  eyebrow="TREN PEMBAYARAN"
  title="Transaksi Cashless"
  subtitle="Tap-to-pay & QRIS menggantikan uang tunai harian."
  imageSrc="media/images/cashless-minimal.png"
  landscapeSide="right"
/>
*/
