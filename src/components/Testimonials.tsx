import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-brand-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-[0.3em] text-brand-gold uppercase mb-4">Testimonials</h2>
          <p className="text-4xl md:text-5xl font-bold tracking-tight">Loved by Dogs & Owners</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-10 rounded-[40px] relative group hover:bg-brand-green/10 transition-all duration-500"
            >
              <Quote className="absolute top-8 right-10 w-12 h-12 text-white/5 group-hover:text-brand-gold/10 transition-colors" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <p className="text-xl text-brand-cream/90 mb-8 italic leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full border-2 border-brand-green-light"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-lg uppercase tracking-tight">{testimonial.name}</h4>
                  <p className="text-sm text-brand-cream/50 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
