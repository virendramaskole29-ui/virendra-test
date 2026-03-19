import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-ayur-green font-bold text-xs uppercase tracking-widest mb-4 block">Get in Touch</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 mb-6">We're Here to Help</h1>
          <p className="text-stone-500 max-w-2xl mx-auto">
            Have questions about our products or need personalized wellness advice? Our Ayurvedic specialists are ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-ayur-green text-white p-10 rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              
              <h3 className="text-2xl font-serif font-bold mb-8">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 shrink-0" />
                  <span>123 Wellness Way, Kerala, India - 682001</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="h-6 w-6 shrink-0" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="h-6 w-6 shrink-0" />
                  <span>hello@ayurveda.com</span>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-white/20">
                <p className="text-sm opacity-80">Response time: Within 24 hours</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form className="bg-white p-10 rounded-3xl border border-stone-100 shadow-sm space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-ayur-green transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-ayur-green transition-all"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Subject</label>
                <input
                  type="text"
                  placeholder="How can we help?"
                  className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-ayur-green transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700">Message</label>
                <textarea
                  rows={6}
                  placeholder="Your message here..."
                  className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl focus:ring-2 focus:ring-ayur-green transition-all resize-none"
                ></textarea>
              </div>

              <button className="w-full sm:w-auto px-12 py-4 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-full transition-all flex items-center justify-center space-x-3 shadow-lg">
                <span>Send Message</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
