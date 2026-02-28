import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Leaf, Award, ChevronDown } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-brand-black overflow-hidden">
      {/* Background Image with Majestic Mountains */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.15, filter: 'blur(4px)' }}
          animate={{ scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 12, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=2000"
          alt="Majestic Green Mountains"
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        {/* Layered Overlays for Depth and Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/90 via-brand-black/20 to-brand-black" />
        <div className="absolute inset-0 bg-brand-black/40" />
      </div>

      {/* Leafy Accents - Enhanced Opacity and Blur */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <motion.img
          initial={{ opacity: 0, rotate: -25, x: -50 }}
          animate={{ opacity: 0.25, rotate: -15, x: 0 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=600"
          className="absolute top-[-8%] left-[-8%] w-[35%] max-w-[500px] grayscale brightness-50 contrast-125 mix-blend-screen blur-[3px]"
          referrerPolicy="no-referrer"
        />
        <motion.img
          initial={{ opacity: 0, rotate: 25, x: 50 }}
          animate={{ opacity: 0.2, rotate: 15, x: 0 }}
          transition={{ duration: 2.5, delay: 0.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=600"
          className="absolute bottom-[-8%] right-[-8%] w-[30%] max-w-[450px] grayscale brightness-50 contrast-125 mix-blend-screen blur-[2px]"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-4 mb-10">
                <div className="w-16 h-px bg-brand-gold/50" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-gold">
                  The Kadaknath Standard
                </span>
              </div>

              <h1 className="text-6xl md:text-8xl xl:text-9xl font-black tracking-tighter uppercase leading-[0.82] mb-12 text-brand-cream">
                Feed <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-cream to-brand-gold italic font-serif lowercase pr-4">Loyalty</span> <br />
                With Pure <br />
                Nutrition.
              </h1>

              <p className="max-w-xl text-xl md:text-2xl text-brand-cream/60 mb-14 font-medium leading-relaxed">
                75% Farm-Grown Kadaknath Black Chicken. <br />
                25% Organic Vegetables. <span className="text-brand-gold">Zero Compromise.</span>
              </p>

              <div className="flex flex-wrap items-center gap-8">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#shop"
                  className="px-14 py-7 bg-brand-green-light text-white font-black uppercase tracking-[0.25em] rounded-full hover:bg-brand-gold transition-all duration-500 text-xs shadow-[0_20px_50px_rgba(45,90,39,0.3)]"
                >
                  Shop Signature Blend
                </motion.a>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#farm"
                  className="px-14 py-7 border border-white/10 text-white font-black uppercase tracking-[0.25em] rounded-full hover:bg-white/5 transition-all duration-500 text-xs flex items-center gap-4"
                >
                  Our Farm Story <ArrowRight className="w-5 h-5 text-brand-gold" />
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Right: Floating Stats/Visuals */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
              className="relative"
            >
              {/* Main Visual: Dog in focus */}
              <div className="relative rounded-[80px] overflow-hidden aspect-[4/5] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.5)] group">
                <img
                  src="https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=1200"
                  alt="Premium Dog"
                  className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
                
                {/* Floating Label */}
                <div className="absolute bottom-10 left-10 right-10 glass-card p-6 rounded-3xl border border-white/10 backdrop-blur-2xl">
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-gold mb-1">Featured Breed</p>
                  <p className="text-sm font-bold text-brand-cream">Golden Retriever • 4 Years Old</p>
                </div>
              </div>

              {/* Floating Stat Cards with Parallax-like Motion */}
              <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 -right-8 glass-card p-8 rounded-[32px] border border-white/20 shadow-2xl backdrop-blur-xl"
              >
                <Zap className="w-8 h-8 text-brand-gold mb-3" />
                <p className="text-4xl font-black text-brand-cream tracking-tighter">75%</p>
                <p className="text-[9px] font-black uppercase tracking-widest text-brand-cream/40">Pure Kadaknath</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0], rotate: [0, -2, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-12 -left-8 glass-card p-8 rounded-[32px] border border-white/20 shadow-2xl backdrop-blur-xl"
              >
                <Leaf className="w-8 h-8 text-brand-green-light mb-3" />
                <p className="text-4xl font-black text-brand-cream tracking-tighter">25%</p>
                <p className="text-[9px] font-black uppercase tracking-widest text-brand-cream/40">Organic Greens</p>
              </motion.div>
            </motion.div>
          </div>

        </div>

        {/* Trust Badges - Refined */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-32 pt-10 border-t border-white/5 flex flex-wrap justify-center lg:justify-between items-center gap-12"
        >
          {[
            { icon: ShieldCheck, text: "Certified Organic" },
            { icon: Award, text: "Human Grade" },
            { icon: Zap, text: "High Protein" },
            { icon: Leaf, text: "Eco-Friendly" }
          ].map((badge, i) => (
            <div key={i} className="flex items-center gap-3 opacity-30 hover:opacity-100 transition-opacity duration-500 cursor-default group">
              <badge.icon className="w-5 h-5 text-brand-gold group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-cream">{badge.text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-20"
      >
        <span className="text-[8px] font-black uppercase tracking-[0.5em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};
