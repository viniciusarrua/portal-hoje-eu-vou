import React from 'react';
import { VideoHeroSlider } from './VideoHeroSlider';

// Re-export VideoHeroSlider for backwards compatibility
export const VideoHero = (props) => {
  return <VideoHeroSlider {...props} />;
};
