import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2 text-white">
              <Leaf className="h-8 w-8 text-ayur-green" />
              <span className="text-2xl font-serif font-bold tracking-tight">CHANCHAL AYURVEDIC</span>
            </Link>
            <p className="text-sm leading-relaxed text-stone-400">
              Rooted in ancient Ayurvedic wisdom, we bring you pure and natural solutions for modern life. Our mission is to promote holistic wellness through the power of nature.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-ayur-green transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-ayur-green transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-ayur-green transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/shop" className="hover:text-ayur-green transition-colors">Shop All</Link></li>
              <li><Link to="/about" className="hover:text-ayur-green transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-ayur-green transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-ayur-green transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-ayur-green shrink-0" />
                <span>123 Wellness Way, Kerala, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-ayur-green shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-ayur-green shrink-0" />
                <span>hello@ayurveda.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-sm text-stone-400 mb-4">Subscribe to receive wellness tips and exclusive offers.</p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-stone-800 border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-ayur-green transition-all"
              />
              <button className="w-full bg-ayur-green hover:bg-ayur-dark text-white font-bold py-3 rounded-lg transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800 text-center text-xs text-stone-500">
          <p>&copy; {new Date().getFullYear()} CHANCHAL AYURVEDIC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
