import React from 'react';
import Hero from '../components/Hero';
import TrustSection from '../components/TrustSection';
import FeaturedProducts from '../components/FeaturedProducts';
import ProductHighlight from '../components/ProductHighlight';
import BrandStory from '../components/BrandStory';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import { motion } from 'motion/react';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      <Hero />
      <TrustSection />
      <FeaturedProducts />
      <ProductHighlight />
      <BrandStory />
      <Testimonials />
      <CTASection />
    </motion.div>
  );
};

export default Home;
