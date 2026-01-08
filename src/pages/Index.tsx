import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Stats from '@/components/Stats';
import Footer from '@/components/Footer';
import FeaturedProducts from '@/components/FeaturedProducts';
import CustomOrderCTA from '@/components/CustomOrderCTA';
import Testimonials from '@/components/Testimonials';
import WhyChooseUs from '@/components/WhyChooseUs';
import Newsletter from '@/components/Newsletter';
import ProcessSection from '@/components/home/ProcessSection';
import PartnersSection from '@/components/home/PartnersSection';
import GallerySection from '@/components/home/GallerySection';
import SpecialOffersSection from '@/components/home/SpecialOffersSection';
import AppDownloadSection from '@/components/home/AppDownloadSection';
import TestimonialsCarouselSection from '@/components/home/TestimonialsCarouselSection';
import SaudiCitiesSection from '@/components/home/SaudiCitiesSection';
import TrendingProductsSection from '@/components/home/TrendingProductsSection';
import ChefSpecialSection from '@/components/home/ChefSpecialSection';
import BranchesShowcaseSection from '@/components/home/BranchesShowcaseSection';
import QuickOrderSection from '@/components/home/QuickOrderSection';
import FAQSection from '@/components/home/FAQSection';
import { useLanguage } from '@/contexts/LanguageContext';

const Index = () => {
  const { dir, language } = useLanguage();
  
  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'الجودية للحلويات | أفضل حلويات في المملكة العربية السعودية' : 'Al-Joudia Sweets | Best Sweets in Saudi Arabia'}</title>
        <meta name="description" content={language === 'ar' ? 
          'اكتشف أجود أنواع الحلويات العربية والغربية من الجودية. توصيل لجميع مناطق المملكة. كيك مخصص، حلويات مناسبات، وأكثر.' :
          'Discover the finest Arabic and Western sweets from Al-Joudia. Delivery to all regions of the Kingdom. Custom cakes, occasion sweets, and more.'
        } />
        <meta name="keywords" content={language === 'ar' ?
          'حلويات، كيك، الجودية، حلويات سعودية، كيك زفاف، حلويات مناسبات، توصيل حلويات' :
          'sweets, cake, Al-Joudia, Saudi sweets, wedding cake, occasion sweets, sweets delivery'
        } />
        <link rel="canonical" href="https://aljodia.com" />
      </Helmet>
      <div className="min-h-screen bg-background" dir={dir}>
        <Navbar />
        <Hero />
        <FeaturedProducts />
        <TrendingProductsSection />
        <SpecialOffersSection />
        <QuickOrderSection />
        <CustomOrderCTA />
        <ProcessSection />
        <ChefSpecialSection />
        <Features />
        <WhyChooseUs />
        <GallerySection />
        <TestimonialsCarouselSection />
        <BranchesShowcaseSection />
        <SaudiCitiesSection />
        <FAQSection />
        <Testimonials />
        <PartnersSection />
        <Stats />
        <AppDownloadSection />
        <Newsletter />
        <Footer />
      </div>
    </>
  );
};

export default Index;