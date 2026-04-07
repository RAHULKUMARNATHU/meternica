import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const HeroSection = ({
  onKnowMore
}) => {
  const openWhatsApp = () => {
    window.open('https://wa.me/919990908410', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-pink-50 via-white to-amber-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }}>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Expert Mother & Baby Care — <span className="text-gradient">Right at Your Home</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Professional, personalized, and compassionate care from pregnancy to parenthood.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={openWhatsApp} className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                Book Now
              </Button>
              <Button onClick={onKnowMore} variant="outline" className="border-2 border-pink-300 text-pink-600 hover:bg-pink-50 px-8 py-6 text-lg rounded-full">
                Know More
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img className="w-full h-auto" alt="Smiling young mother holding her baby in a softly lit, pastel-colored room" src="https://ik.imagekit.io/meternica/Hero.jpg" />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-100/30 to-transparent"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;