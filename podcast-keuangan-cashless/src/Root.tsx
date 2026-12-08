import React from 'react';
import {Composition} from 'remotion';
import {PodcastVideo} from './PodcastVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PodcastKeuanganCashless"
      component={PodcastVideo}
      durationInFrames={1350}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
