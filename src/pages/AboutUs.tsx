import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Heart, Users, ShieldCheck } from 'lucide-react';

const AboutUs = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <span className="text-ayur-green font-bold text-xs uppercase tracking-widest mb-4 block">Our Journey</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 mb-8">Ancient Wisdom for <br />Modern Wellness</h1>
          <p className="text-stone-500 max-w-3xl mx-auto text-lg leading-relaxed">
            Founded in the heart of Kerala, CHANCHAL AYURVEDIC was born from a simple desire: to make the profound healing power of Ayurveda accessible to everyone, without compromising on purity or tradition.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="aspect-video rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://picsum.photos/seed/ayur-about/800/600"
              alt="Ayurvedic Herbs"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-stone-900">Our Mission</h2>
            <p className="text-stone-600 leading-relaxed">
              We believe that true health is a state of balance between the body, mind, and spirit. Our mission is to provide high-quality, organic Ayurvedic products that support this balance, helping you live a more vibrant and harmonious life.
            </p>
            <p className="text-stone-600 leading-relaxed">
              Every herb we use is ethically sourced and processed using traditional methods that preserve its natural potency. We combine these ancient techniques with modern quality standards to ensure safety and efficacy.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-32">
          {[
            { icon: <Leaf className="h-8 w-8" />, title: 'Purity', desc: '100% organic and natural ingredients.' },
            { icon: <ShieldCheck className="h-8 w-8" />, title: 'Quality', desc: 'Rigorous testing for safety and potency.' },
            { icon: <Heart className="h-8 w-8" />, title: 'Compassion', desc: 'Ethical sourcing and fair trade practices.' },
            { icon: <Users className="h-8 w-8" />, title: 'Community', desc: 'Empowering local farmers and practitioners.' }
          ].map((value, i) => (
            <div key={i} className="text-center p-8 rounded-3xl bg-stone-50 border border-stone-100">
              <div className="inline-flex p-3 bg-ayur-green/10 text-ayur-green rounded-2xl mb-4">
                {value.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">{value.title}</h3>
              <p className="text-sm text-stone-500">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default AboutUs;
