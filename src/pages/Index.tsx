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

  // JSON-LD Schema for Organization (SEO)
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Al-Joudia Sweets",
    "alternateName": "الجودية للحلويات",
    "url": "https://aljodia.com",
    "logo": "https://aljodia.com/logo.png",
    "description": language === 'ar' 
      ? "أفضل حلويات في المملكة العربية السعودية - كيك، حلويات شرقية، شوكولاتة، ومعجنات"
      : "Best sweets in Saudi Arabia - Cakes, Oriental sweets, Chocolate, and Pastries",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "SA",
      "addressRegion": "Riyadh"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+966920000000",
      "contactType": "customer service",
      "availableLanguage": ["Arabic", "English"]
    },
    "sameAs": [
      "https://twitter.com/aljodia",
      "https://instagram.com/aljodia",
      "https://facebook.com/aljodia"
    ]
  };

  // JSON-LD Schema for Local Business
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "name": "Al-Joudia Sweets",
    "image": "https://aljodia.com/store-image.jpg",
    "priceRange": "$$",
    "servesCuisine": ["Arabic", "Middle Eastern", "Western Desserts"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Olaya Street",
      "addressLocality": "Riyadh",
      "addressCountry": "SA"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "24.7136",
      "longitude": "46.6753"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "08:00",
      "closes": "00:00"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "5000"
    }
  };
  
  return (
    <>
      <Helmet>
        <title>{language === 'ar' ? 'الجودية للحلويات | أفضل حلويات في المملكة العربية السعودية' : 'Al-Joudia Sweets | Best Sweets in Saudi Arabia'}</title>
        <meta name="description" content={language === 'ar' ? 
          'اكتشف أجود أنواع الحلويات العربية والغربية من الجودية. توصيل لجميع مناطق المملكة. كيك مخصص، حلويات مناسبات، وأكثر.' :
          'Discover the finest Arabic and Western sweets from Al-Joudia. Delivery to all regions of the Kingdom. Custom cakes, occasion sweets, and more.'
        } />
        <meta name="keywords" content={language === 'ar' ?
          'حلويات، كيك، الجودية، حلويات سعودية، كيك زفاف، حلويات مناسبات، توصيل حلويات، مخبز الجودية، شوكولاتة الجودية، حلويات شرقية، بقلاوة، كنافة' :
          'sweets, cake, Al-Joudia, Saudi sweets, wedding cake, occasion sweets, sweets delivery, Al-Joudia bakery, Al-Joudia chocolate, oriental sweets, baklava, kunafa'
        } />
        <link rel="canonical" href="https://aljodia.com" />
        <meta property="og:title" content={language === 'ar' ? 'الجودية للحلويات' : 'Al-Joudia Sweets'} />
        <meta property="og:description" content={language === 'ar' ? 'أفضل حلويات في السعودية' : 'Best Sweets in Saudi Arabia'} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aljodia.com" />
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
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