import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Dog } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../store/CartContext';
import { cn } from '../lib/utils';

export const Navbar = ({ onCartClick }: { onCartClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-brand-black/80 backdrop-blur-lg border-b border-white/5 py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Dog className="w-8 h-8 text-brand-green-light" />
          <span className="text-xl font-black tracking-tighter uppercase">Loyal Daddy</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em]">
          <a href="#why" className="hover:text-brand-gold transition-colors">Why Us</a>
          <a href="#farm" className="hover:text-brand-gold transition-colors">Our Farm</a>
          <a href="#shop" className="hover:text-brand-gold transition-colors">Shop</a>
          <a href="#testimonials" className="hover:text-brand-gold transition-colors">Reviews</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onCartClick}
            className="relative p-2 hover:bg-white/5 rounded-full transition-colors group"
          >
            <ShoppingBag className="w-6 h-6 group-hover:text-brand-gold transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-black text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>
          <button 
            className="md:hidden p-2 hover:bg-white/5 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-black border-t border-white/5 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center text-sm font-bold uppercase tracking-[0.2em]">
              <a href="#why" onClick={() => setIsMobileMenuOpen(false)}>Why Us</a>
              <a href="#farm" onClick={() => setIsMobileMenuOpen(false)}>Our Farm</a>
              <a href="#shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</a>
              <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
