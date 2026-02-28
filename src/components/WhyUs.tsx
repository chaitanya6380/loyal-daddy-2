import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Leaf, Home, Ban, Trophy } from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: "75% Real Black Chicken",
    description: "Authentic Kadaknath meat, known for high protein and low fat content. The ultimate fuel for muscle strength.",
    label: "PROTEIN DENSITY"
  },
  {
    icon: Leaf,
    title: "25% Organic Vegetables",
    description: "Hand-picked organic greens and roots for essential vitamins and minerals. No pesticides, ever.",
    label: "PURE NUTRIENTS"
  },
  {
    icon: Home,
    title: "Farm Raised by Us",
    description: "We control the entire process, from hatching to the final bowl. Total traceability for your peace of mind.",
    label: "FARM TO BOWL"
  },
  {
    icon: Ban,
    title: "No Chemicals or Fillers",
    description: "Zero artificial preservatives, colors, or cheap grain fillers. Only what your dog truly needs.",
    label: "CLEAN LABEL"
  },
  {
    icon: Trophy,
    title: "Premium Formula",
    description: "Scientifically balanced for optimal health and longevity. Crafted with care for loyal companions.",
    label: "EXCELLENCE"
  }
];

export const WhyUs = () => {
  return (
    <section id="why" className="py-32 bg-brand-black relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-green/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <div className="w-12 h-px bg-brand-gold" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-gold">
                The Loyal Daddy Philosophy
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-serif font-black tracking-tighter leading-none text-brand-cream"
            >
              Crafted for <br />
              <span className="italic font-normal text-brand-gold">Excellence.</span>
            </motion.h2>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-brand-cream/50 max-w-sm leading-relaxed"
          >
            We believe in transparency, purity, and the power of real nutrition. Every ingredient has a purpose.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-[40px] overflow-hidden">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-brand-black p-12 relative group hover:bg-brand-green/10 transition-all duration-700"
            >
              {/* Oversized Number */}
              <span className="absolute top-8 right-12 text-8xl font-serif font-black text-white/[0.03] group-hover:text-brand-gold/5 transition-colors pointer-events-none">
                0{index + 1}
              </span>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-12">
                  <div className="w-12 h-12 rounded-xl bg-brand-green-light/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <feature.icon className="w-6 h-6 text-brand-gold" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-cream/30 group-hover:text-brand-gold transition-colors">
                    {feature.label}
                  </span>
                </div>

                <h3 className="text-2xl font-black uppercase tracking-tight mb-4 group-hover:text-brand-gold transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-brand-cream/60 leading-relaxed text-sm mb-8">
                  {feature.description}
                </p>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <ShieldCheck className="w-4 h-4 text-brand-gold" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-gold">Verified Quality</span>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-0 right-0 w-12 h-12 border-r border-b border-white/5 group-hover:border-brand-gold/20 transition-colors" />
            </motion.div>
          ))}
          
          {/* Final Call to Action Block */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-brand-green-light p-12 flex flex-col justify-center items-start relative overflow-hidden group"
          >
            <div className="relative z-10">
              <h3 className="text-3xl font-black uppercase tracking-tighter text-white mb-6 leading-none">
                Ready to <br />
                Switch?
              </h3>
              <p className="text-white/70 text-sm mb-8 max-w-[200px]">
                Join thousands of owners who trust Loyal Daddy for their dog's health.
              </p>
              <a
                href="#shop"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-brand-black font-black uppercase tracking-widest text-[10px] rounded-full hover:bg-brand-gold hover:text-white transition-all"
              >
                Shop Now <Zap className="w-4 h-4 fill-current" />
              </a>
            </div>
            
            {/* Background Decorative Element */}
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
