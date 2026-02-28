/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CartProvider } from './store/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyUs } from './components/WhyUs';
import { FarmStory } from './components/FarmStory';
import { ProductSection } from './components/ProductSection';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { useCart } from './store/CartContext';

const AppContent = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen premium-gradient">
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      
      <main>
        <Hero />
        <WhyUs />
        <FarmStory />
        <ProductSection />
        
        {/* Trust Section (Mini) */}
        <section className="py-12 border-y border-white/5 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 md:gap-24">
            {['Farm to Bowl', '100% Organic', 'No Preservatives', 'Quality Tested'].map((text) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span className="text-sm font-black uppercase tracking-[0.2em] text-white/60">{text}</span>
              </div>
            ))}
          </div>
        </section>

        <Testimonials />
      </main>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
