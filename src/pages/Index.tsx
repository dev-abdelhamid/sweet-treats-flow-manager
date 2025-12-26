import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Stats from '@/components/Stats';
import Footer from '@/components/Footer';
import FeaturedProducts from '@/components/FeaturedProducts';
import BranchesPreview from '@/components/BranchesPreview';
import CustomOrderCTA from '@/components/CustomOrderCTA';
import Testimonials from '@/components/Testimonials';
import WhyChooseUs from '@/components/WhyChooseUs';
import Newsletter from '@/components/Newsletter';
import ProcessSection from '@/components/home/ProcessSection';
import PartnersSection from '@/components/home/PartnersSection';
import GallerySection from '@/components/home/GallerySection';
import SpecialOffersSection from '@/components/home/SpecialOffersSection';
import AppDownloadSection from '@/components/home/AppDownloadSection';
import { useLanguage } from '@/contexts/LanguageContext';

const Index = () => {
  const { dir } = useLanguage();
  
  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <SpecialOffersSection />
      <CustomOrderCTA />
      <ProcessSection />
      <Features />
      <WhyChooseUs />
      <GallerySection />
      <BranchesPreview />
      <Testimonials />
      <PartnersSection />
      <Stats />
      <AppDownloadSection />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;