import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MapPin, ShieldCheck, Wind, Sun } from 'lucide-react';

const FARM_PILLARS = [
  {
    icon: Wind,
    title: "Stress-Free Environment",
    description: "Our black hens are raised in open-air, natural habitats with zero confinement."
  },
  {
    icon: Sun,
    title: "100% Organic Feed",
    description: "We grow our own organic grains to ensure the highest nutrient density."
  },
  {
    icon: ShieldCheck,
    title: "Ethical Farming",
    description: "Humane practices that respect the animal and the environment."
  }
];

export const FarmStory = () => {
  return (
    <section id="farm" className="py-32 bg-brand-black relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-brand-green/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Immersive Visuals */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-[40px] overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[700px]"
            >
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200"
                alt="Our Organic Farm"
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 via-transparent to-transparent" />
              
              {/* Vertical Rail Text inside image */}
              <div className="absolute left-8 bottom-12 hidden md:flex flex-col items-center gap-8">
                <span className="writing-vertical text-[10px] font-black uppercase tracking-[0.5em] text-white/40">
                  EST. 2024
                </span>
                <div className="w-px h-16 bg-white/20" />
              </div>
              
              {/* Location Badge */}
              <div className="absolute top-8 right-8 glass-card px-4 py-2 rounded-full flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-gold" />
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-cream">Green Valley, CA</span>
              </div>
            </motion.div>

            {/* Overlapping Floating Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-10 -right-6 lg:-right-12 glass-card p-8 rounded-[32px] max-w-xs hidden md:block"
            >
              <p className="text-brand-gold font-serif italic text-2xl mb-3">"Traceability is our promise."</p>
              <p className="text-sm text-brand-cream/60 leading-relaxed">
                Every batch of Loyal Daddy can be traced back to the specific farm plot where the ingredients were raised.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Editorial Content */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-3 mb-8">
                <div className="w-12 h-px bg-brand-gold" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-gold">
                  Our Farm Story
                </span>
              </div>

              <h2 className="text-5xl md:text-7xl font-serif font-black tracking-tighter leading-[0.9] mb-10 text-brand-cream">
                From Our Farm <br />
                <span className="italic font-normal text-brand-gold">To Your Bowl.</span>
              </h2>

              <p className="text-lg text-brand-cream/60 mb-12 leading-relaxed max-w-xl">
                We don't just source ingredients; we raise them. Our Kadaknath black hens are farm-grown using 100% organic methods, ensuring the highest quality protein for your dog.
              </p>

              {/* Farm Pillars Sub-Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
                {FARM_PILLARS.map((pillar, i) => (
                  <div key={i} className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-green-light/10 flex items-center justify-center">
                      <pillar.icon className="w-5 h-5 text-brand-gold" />
                    </div>
                    <h4 className="text-sm font-black uppercase tracking-tight text-brand-cream">{pillar.title}</h4>
                    <p className="text-xs text-brand-cream/40 leading-relaxed">{pillar.description}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-8">
                <button className="w-full sm:w-auto px-10 py-5 bg-brand-green-light text-white font-black uppercase tracking-[0.2em] rounded-full hover:bg-brand-gold transition-all duration-300 text-xs">
                  Explore Our Process
                </button>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <img
                        key={i}
                        src={`https://i.pravatar.cc/150?u=farmer${i}`}
                        alt="Farmer"
                        className="w-10 h-10 rounded-full border-2 border-brand-black"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-cream/40">
                    Meet Our Farmers
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
