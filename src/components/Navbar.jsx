import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'booking', label: 'Book Now' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/919990908410', '_blank', 'noopener,noreferrer');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2" aria-label="Meternica Home">
            {/* Reduced height from h-10 to h-7 (approx 30% reduction) */}
            <img src="https://ik.imagekit.io/meternica/Meternica%20Logo.svg" alt="Meternica Logo" className="h-7 w-auto" />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }} className="text-gray-700 hover:text-pink-400 transition-colors">{link.label}</a>
            ))}
            <Link to="/login">
              <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">Login</Button>
            </Link>
          </div>

          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 pb-4 flex flex-col gap-4"
          >
            {navLinks.map(link => (
              <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }} className="text-gray-700 hover:text-pink-400 transition-colors text-left">{link.label}</a>
            ))}
            <Link to="/login">
              <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50 w-full">Login</Button>
            </Link>
          </motion.div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;