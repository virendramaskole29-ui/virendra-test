import React from 'react';
import { Leaf, ShieldCheck, Zap, Truck } from 'lucide-react';
import { motion } from 'motion/react';

const TrustSection = () => {
  const features = [
    {
      icon: <Leaf className="h-8 w-8 text-ayur-green" />,
      title: '100% Natural',
      desc: 'Pure herbal ingredients'
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-ayur-green" />,
      title: 'No Chemicals',
      desc: 'Safe and organic process'
    },
    {
      icon: <Zap className="h-8 w-8 text-ayur-green" />,
      title: 'Safe & Effective',
      desc: 'Proven ancient formulas'
    },
    {
      icon: <Truck className="h-8 w-8 text-ayur-green" />,
      title: 'Free Delivery',
      desc: 'On orders over $50'
    }
  ];

  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-white shadow-sm border border-stone-100"
            >
              <div className="mb-4 p-3 bg-ayur-green/10 rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-lg font-serif font-bold text-stone-900 mb-1">{feature.title}</h3>
              <p className="text-sm text-stone-500">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
