import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * Wrapper video mentahan (`public/media/raw/*.mp4`) deterministik untuk Remotion.
 * - Menggunakan `<OffthreadVideo>` agar frame-accurate dan anti-flicker saat render
 * - Mendukung trim (`startFromSec`, `endAtSec`), `playbackRate`, dan mute default (`volume = 0`)
 * - Mendukung 3 mode fit untuk kanvas vertikal 9:16:
 *   - 'cover': isi penuh layar 1080x1920 (crop sisi kiri/kanan)
 *   - 'contain': tampil utuh di tengah dengan latar solid
 *   - 'contain-blur': tampil utuh di tengah dengan latar duplikat video yang di-blur (cocok untuk footage 16:9)
 * - Optional zoom halus (Ken Burns) deterministik berbasis `frame`.
 */

type Props = {
  /** Path relatif di dalam folder `public/`, mis. 'media/raw/video.mp4' */
  src: string;
  /** Mulai potong video pada detik ke- (default 0) */
  startFromSec?: number;
  /** Berhenti pada detik ke- (opsional) */
  endAtSec?: number;
  /** Volume audio asli video mentahan (default 0 = mute agar tidak bentrok dengan VO) */
  volume?: number;
  playbackRate?: number;
  fit?: 'cover' | 'contain' | 'contain-blur';
  /** Warna latar belakang untuk mode 'contain' */
  background?: string;
  /** Zoom halus dari awal ke akhir durasi clip (mis. zoomFrom=1, zoomTo=1.06) */
  zoomFrom?: number;
  zoomTo?: number;
  /** Radius sudut untuk frame utama pada mode 'contain-blur' */
  borderRadius?: number;
};

const ease = Easing.bezier(0.45, 0, 0.15, 1);

export const RawClip: React.FC<Props> = ({
  src,
  startFromSec = 0,
  endAtSec,
  volume = 0,
  playbackRate = 1,
  fit = 'cover',
  background = '#0E1015',
  zoomFrom = 1,
  zoomTo = 1,
  borderRadius = 24,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  const mediaUrl = staticFile(src);
  const startFrom = Math.max(0, Math.round(startFromSec * fps));
  const endAt = endAtSec !== undefined ? Math.max(startFrom + 1, Math.round(endAtSec * fps)) : undefined;

  const scale =
    zoomFrom === zoomTo
      ? zoomFrom
      : interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [zoomFrom, zoomTo], {
          easing: ease,
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  if (fit === 'contain-blur') {
    return (
      <AbsoluteFill style={{backgroundColor: background, overflow: 'hidden'}}>
        {/* Latar blur dari video yang sama */}
        <AbsoluteFill style={{transform: 'scale(1.15)', filter: 'blur(28px) brightness(0.55)'}}>
          <OffthreadVideo
            src={mediaUrl}
            startFrom={startFrom}
            endAt={endAt}
            volume={0}
            playbackRate={playbackRate}
            style={{width: '100%', height: '100%', objectFit: 'cover'}}
          />
        </AbsoluteFill>

        {/* Video utama utuh di tengah */}
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '0 40px'}}>
          <div
            style={{
              width: '100%',
              transform: `scale(${scale})`,
              borderRadius,
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
            }}
          >
            <OffthreadVideo
              src={mediaUrl}
              startFrom={startFrom}
              endAt={endAt}
              volume={volume}
              playbackRate={playbackRate}
              style={{width: '100%', height: 'auto', display: 'block'}}
            />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{backgroundColor: background, overflow: 'hidden'}}>
      <OffthreadVideo
        src={mediaUrl}
        startFrom={startFrom}
        endAt={endAt}
        volume={volume}
        playbackRate={playbackRate}
        style={{
          width: '100%',
          height: '100%',
          objectFit: fit,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      />
    </AbsoluteFill>
  );
};

/* Contoh pemakaian:

<RawClip
  src="media/raw/broll-kopi.mp4"
  startFromSec={2.5}
  endAtSec={6.5}
  fit="cover"
  volume={0}
  zoomFrom={1}
  zoomTo={1.06}
/>
*/
