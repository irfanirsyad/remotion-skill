import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import captionsData from '../public/captions/words.json';
import {
  CinematicOverlay,
  ComparisonCardsOverlay,
  CutawayGearsOverload,
  CutawayReleasing,
  CutawayTitipanDoc,
  KineticCallout,
} from './components/BrandStyleScenes';
import {PodcastLayout, PodcastLowerThird, PodcastTopicBar} from './components/PodcastLayout';
import {PodcastSubtitle} from './components/PodcastSubtitle';

export const PodcastVideo: React.FC = () => {
  return (
    <PodcastLayout
      orientation="landscape"
      punchInFrom={1}
      punchInTo={1.03}
      primary={
        <AbsoluteFill style={{backgroundColor: '#070B14'}}>
          <OffthreadVideo
            src={staticFile('media/raw/podcast-bahagia.mp4')}
            volume={1}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </AbsoluteFill>
      }
    >
      {/* 1. Pembuka di speaker + Kinetic Callout di ruang gelap kanan (00:00 - 00:05.5) */}
      <PodcastTopicBar label="PODCAST • BAHAGIA BUKAN TENTANG MEMILIKI" accentColor="#FF6B3D" />
      <PodcastLowerThird
        name="Refleksi Ketenangan Hati"
        role="Melepaskan Keterikatan Dunia"
        startFrame={12}
        endFrame={140}
        accentColor="#FF6B3D"
      />
      <KineticCallout
        startFrame={36}
        endFrame={165}
        x={1060}
        y={260}
        lines={[
          {text: 'MAKIN DIPENUHI', startOffset: 0, size: 46},
          {text: 'MAKIN MENDERITA.', startOffset: 38, accent: true, size: 70},
        ]}
      />

      {/* 2. Cutaway Panggung Gelap #1 (00:05.5 - 00:14.5): Blok beban jatuh, hati terangkat */}
      <CutawayReleasing startFrame={165} endFrame={435} />

      {/* 3. Kembali ke Wide Shot + Kartu Perbandingan RIGHT/WRONG (00:15.5 - 00:21.5) */}
      <ComparisonCardsOverlay startFrame={465} endFrame={645} />

      {/* 4. Cutaway Panggung Gelap #2 (00:22.0 - 00:31.5): Roda gigi berputar "CAPEK." */}
      <CutawayGearsOverload startFrame={660} endFrame={945} />

      {/* 5. Kembali ke Speaker + Kinetic Callout Perspektif Anak Kecil (00:32.0 - 00:41.5) */}
      <KineticCallout
        startFrame={960}
        endFrame={1245}
        x={1060}
        y={250}
        lines={[
          {text: 'ANAK KECIL', startOffset: 0, size: 48},
          {text: 'LEBIH BAHAGIA.', startOffset: 18, accent: true, size: 68},
          {text: '0 BEBAN HATI.', startOffset: 65, size: 44},
        ]}
      />

      {/* 6. Cutaway Dokumen UI #3 (00:41.8 - 00:48.0): "CATATAN HATI — TITIPAN" */}
      <CutawayTitipanDoc startFrame={1254} endFrame={1440} />

      {/* 7. Penutup kembali ke Speaker + Kinetic Punchline (00:48.2 - 00:51.1) */}
      <KineticCallout
        startFrame={1446}
        endFrame={1530}
        x={1080}
        y={280}
        lines={[
          {text: 'PANTESAN ENGAP,', startOffset: 0, size: 48},
          {text: 'SEMPIT.', startOffset: 16, accent: true, size: 92},
        ]}
      />

      {/* Subtitle minimalis + bottom gradient scrim */}
      <PodcastSubtitle segments={captionsData} accentColor="#FF6B3D" />

      {/* Lapisan film grain & vignette sinematik */}
      <CinematicOverlay />
    </PodcastLayout>
  );
};
