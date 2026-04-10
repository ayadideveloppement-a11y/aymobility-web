import { Hero } from '../components/Hero';
import { MissionStatement } from '../components/MissionStatement';
import { SolutionsShowcase } from '../components/SolutionsShowcase';
import { TechnologyShowcase } from '../components/TechnologyShowcase';
import { ImpactMetrics } from '../components/ImpactMetrics';
import { ImageGallery } from '../components/ImageGallery';
import { FinalCTA } from '../components/FinalCTA';
import { Reviews } from '../components/Reviews';
import React from 'react';

export default function Home() {
  return (
    <>
      <Hero />
      <MissionStatement />
      <SolutionsShowcase />
      <TechnologyShowcase />
      <ImpactMetrics />
      <Reviews />
      <ImageGallery />
      <FinalCTA />
    </>
  );
}
