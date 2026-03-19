import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto ayur-gradient rounded-[3rem] overflow-hidden relative"
      >
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 py-20 px-8 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">
            Start Your Natural <br />Wellness Journey Today 🌿
          </h2>
          <p className="text-white/80 text-lg mb-12 leading-relaxed">
            Join thousands of others who have discovered the power of pure Ayurvedic healing. Experience the difference of 100% natural wellness.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/shop"
              className="px-12 py-5 bg-white text-ayur-green hover:bg-stone-100 font-bold rounded-full transition-all shadow-xl hover:shadow-2xl flex items-center group"
            >
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="px-12 py-5 bg-transparent border-2 border-white/30 hover:bg-white/10 text-white font-bold rounded-full transition-all"
            >
              Contact Specialist
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
