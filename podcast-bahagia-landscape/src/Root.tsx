import React from 'react';
import {Composition} from 'remotion';
import {PodcastVideo} from './PodcastVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PodcastBahagiaLandscape"
      component={PodcastVideo}
      durationInFrames={1535}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
