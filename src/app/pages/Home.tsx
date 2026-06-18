import React from 'react';
import { HeroBanner } from '../components/HeroBanner';
import { BenefitsBar } from '../components/BenefitsBar';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { StoryBanner } from '../components/StoryBanner';
import { CollectionCarousels } from '../components/CollectionCarousels';
import { BulkOrderCTA } from '../components/BulkOrderCTA';
import { MapSection } from '../components/MapSection';

export const Home: React.FC = () => {
  return (
    <>
      <HeroBanner />
      <BenefitsBar />
      <FeaturedProducts />
      <StoryBanner />
      <CollectionCarousels />
      <BulkOrderCTA />
      <MapSection />
    </>
  );
};
