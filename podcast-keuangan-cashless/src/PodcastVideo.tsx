import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captionsData from '../public/captions/words.json';
import {PodcastAudioMix} from './components/AudioMix';
import {
  CinematicOverlay,
  FrictionVsZeroScene,
  MicroLabelCallout,
  OneTapDominoScene,
  WalletVanishingScene,
} from './components/CashlessScenes';
import {DynamicPodcastCamera} from './components/DynamicCamera';
import {PodcastLowerThird, PodcastTopicBar} from './components/PodcastLayout';
import {PodcastSubtitle} from './components/PodcastSubtitle';

export const PodcastVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progressPct = Math.min(100, (frame / Math.max(1, durationInFrames)) * 100);

  return (
    <AbsoluteFill style={{backgroundColor: '#060911'}}>
      {/* Talking Head dengan Dynamic Camera Choreography (Zoom In/Out, Pan/Reframe, Subtle Breathing) */}
      <DynamicPodcastCamera>
        <OffthreadVideo
          src={staticFile('media/raw/podcast-keuangan-segmen.mp4')}
          volume={1}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </DynamicPodcastCamera>

      {/* Sound Design Lengkap: Editorial Finance BGM + 26 SFX Cues ter-sinkronisasi */}
      <PodcastAudioMix />

      {/* Header & Identitas Pembicara */}
      <PodcastTopicBar label="MINDSET KEUANGAN • ERA CASHLESS & PEMICU KONSUMTIF" accentColor="#38BDF8" />
      <PodcastLowerThird
        name="Melvin Mumpuni"
        role="Financial Planner • Cashless Mindset"
        startFrame={14}
        endFrame={155}
        accentColor="#38BDF8"
      />

      {/* 00:00.8 - 00:08.8 (f24 - f264): Konsep 4 (Micro-Label Callout Intro di sisi kanan gelap) */}
      <MicroLabelCallout startFrame={24} endFrame={264} mode="intro" />

      {/* 00:09.0 - 00:18.0 (f270 - f540): Konsep 1 (Friction vs. Zero Friction + Focus Pan Camera) */}
      <FrictionVsZeroScene startFrame={270} endFrame={540} />

      {/* 00:18.0 - 00:26.8 (f540 - f804): Konsep 3 (Wallet Vanishing Trick + Push-In Camera) */}
      <WalletVanishingScene startFrame={540} endFrame={804} />

      {/* 00:26.9 - 00:38.7 (f808 - f1160): Konsep 4 (Micro-Label Callout Transformasi + Emphasis Zoom) */}
      <MicroLabelCallout startFrame={808} endFrame={1160} mode="transform" />

      {/* 00:38.8 - 00:45.0 (f1164 - f1350): Konsep 2 (The One-Tap Domino + Tap Zoom & Pull-Out Reveal) */}
      <OneTapDominoScene startFrame={1164} endFrame={1350} />

      {/* Top subtle timeline progress bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: 'rgba(148, 163, 184, 0.14)',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #38BDF8 0%, #10B981 55%, #FF6B3D 100%)',
            boxShadow: '0 0 12px rgba(56, 189, 248, 0.65)',
          }}
        />
      </div>

      {/* Subtitle kontras tinggi + bottom gradient scrim */}
      <PodcastSubtitle segments={captionsData} accentColor="#38BDF8" />

      {/* Lapisan film grain & vignette sinematik */}
      <CinematicOverlay />
    </AbsoluteFill>
  );
};
