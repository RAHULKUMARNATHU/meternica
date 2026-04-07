import React from 'react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              {/* Reduced height from h-10 to h-7 (approx 30% reduction) */}
              <img src="https://ik.imagekit.io/meternica/Meternica%20Logo.svg" alt="Meternica Logo" className="h-7 w-auto" />
            </div>
            <p className="text-gray-400">Your Care Companion for Motherhood</p>
          </div>

          <div>
            <p className="font-semibold mb-4 text-lg">Quick Links</p>
            <ul className="space-y-2">
              <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="text-gray-400 hover:text-pink-400 transition-colors">About Us</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="text-gray-400 hover:text-pink-400 transition-colors">Services</a></li>
              <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }} className="text-gray-400 hover:text-pink-400 transition-colors">Testimonials</a></li>
              <li><a href="#booking" onClick={(e) => { e.preventDefault(); scrollToSection('booking'); }} className="text-gray-400 hover:text-pink-400 transition-colors">Book Now</a></li>
            </ul>
          </div>

          <div>
            <p className="font-semibold mb-4 text-lg">Legal</p>
            <ul className="space-y-2">
              <li><Link to="/privacy-policy" className="text-gray-400 hover:text-pink-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions" className="text-gray-400 hover:text-pink-400 transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-semibold mb-4 text-lg">Connect With Us</p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/profile.php?id=61581721112020" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook" className="w-10 h-10 rounded-full bg-pink-400/20 flex items-center justify-center hover:bg-pink-400/30 transition-colors">
                <Facebook className="w-5 h-5 text-pink-400" />
              </a>
              <a href="https://www.instagram.com/meternica/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Instagram" className="w-10 h-10 rounded-full bg-pink-400/20 flex items-center justify-center hover:bg-pink-400/30 transition-colors">
                <Instagram className="w-5 h-5 text-pink-400" />
              </a>
              <a href="https://x.com/meternica" target="_blank" rel="noopener noreferrer" aria-label="Follow us on X (Twitter)" className="w-10 h-10 rounded-full bg-pink-400/20 flex items-center justify-center hover:bg-pink-400/30 transition-colors">
                <svg className="w-5 h-5 text-pink-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/meternica/" target="_blank" rel="noopener noreferrer" aria-label="Follow us on LinkedIn" className="w-10 h-10 rounded-full bg-pink-400/20 flex items-center justify-center hover:bg-pink-400/30 transition-colors">
                <Linkedin className="w-5 h-5 text-pink-400" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Meternica. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;