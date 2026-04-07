import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import BookingSection from '@/components/BookingSection';
import Footer from '@/components/Footer';
import QueryFormPopup from '@/components/QueryFormPopup';
import WhatsAppButton from '@/components/WhatsAppButton';

const HomePage = () => {
  const [isQueryPopupOpen, setIsQueryPopupOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const openQueryPopup = (service = '') => {
    setSelectedService(service);
    setIsQueryPopupOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Meternica - Expert Mother & Baby Care at Home</title>
        <meta name="description" content="Professional, personalized, and compassionate mother & baby care from pregnancy to parenthood. Certified caregivers, 24x7 assistance, and customized care plans." />
      </Helmet>
      
      <main>
        <Navbar />
        <HeroSection onKnowMore={() => openQueryPopup()} />
        <AboutSection />
        <ServicesSection onKnowMore={openQueryPopup} />
        <WhyChooseSection />
        <TestimonialsSection />
        <BookingSection />
        <Footer />
        <QueryFormPopup 
          isOpen={isQueryPopupOpen} 
          onClose={() => setIsQueryPopupOpen(false)}
          selectedService={selectedService}
        />
        <WhatsAppButton />
      </main>
    </>
  );
};

export default HomePage;