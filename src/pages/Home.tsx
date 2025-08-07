import React from 'react';
import HeroSection from '../components/HeroSection';
import TechnologySection from '../components/TechnologySection';
import PropertyCatalog from '../components/PropertyCatalog';
import PaymentSection from '../components/PaymentSection';
import ProcessSection from '../components/ProcessSection';
import BuildingVideoSection from '../components/BuildingVideoSection';
import TeamSection from '../components/TeamSection';
import SolutionsSection from '../components/SolutionsSection';
import GallerySection from '../components/GallerySection';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <BuildingVideoSection />
      <PropertyCatalog />
      <TeamSection />
      <SolutionsSection />
      <GallerySection />
      <TechnologySection />
      <PaymentSection />
    </div>
  );
};

export default Home;