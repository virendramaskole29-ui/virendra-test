import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const BrandStory = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <span className="text-ayur-green font-bold text-xs uppercase tracking-widest mb-4 block">Our Roots</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8 leading-tight">
              Rooted in Ancient Wisdom, <br />Crafted for Modern Life.
            </h2>
            <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
              <p>
                Ayurveda is not just a system of medicine; it is a way of life. For over 5,000 years, these ancient Indian traditions have guided people toward holistic health and inner balance.
              </p>
              <p>
                At CHANCHAL AYURVEDIC, we bridge the gap between this timeless wisdom and the demands of the modern world. We source the purest herbs from organic farms in Kerala to ensure that every product we deliver is as potent as nature intended.
              </p>
            </div>
            <div className="pt-10">
              <Link
                to="/about"
                className="inline-block px-10 py-4 border-2 border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white font-bold rounded-full transition-all"
              >
                Read Our Full Story
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/ayurveda-story/800/1000"
                alt="Ayurvedic Herbs Preparation"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Overlay */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-ayur-green/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-ayur-gold/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
