import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Star, Plus, Minus } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../store/CartContext';

export const ProductSection = () => {
  const product = PRODUCTS[0];
  const { addToCart } = useCart();

  return (
    <section id="shop" className="py-24 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden bg-brand-green/10 border border-white/5">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-8 left-8 bg-brand-gold text-brand-black font-black px-6 py-2 rounded-full text-sm uppercase tracking-tighter">
              Best Seller
            </div>
          </motion.div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
              ))}
              <span className="text-xs font-bold text-brand-cream/50 ml-2 uppercase tracking-widest">500+ Happy Dogs</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-black mb-6 uppercase tracking-tighter">{product.name}</h2>
            <p className="text-xl text-brand-cream/70 mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="glass-card p-6 rounded-3xl">
                <p className="text-brand-gold font-black text-2xl mb-1">75%</p>
                <p className="text-xs uppercase font-bold tracking-widest text-brand-cream/60">Kadaknath Meat</p>
              </div>
              <div className="glass-card p-6 rounded-3xl">
                <p className="text-brand-gold font-black text-2xl mb-1">25%</p>
                <p className="text-xs uppercase font-bold tracking-widest text-brand-cream/60">Organic Veggies</p>
              </div>
            </div>

            <div className="space-y-6 mb-12">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold">Key Benefits</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl">
                    <div className="w-2 h-2 rounded-full bg-brand-green-light" />
                    <span className="text-sm font-semibold">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 mt-auto">
              <div className="text-4xl font-black text-brand-cream">
                ${product.price}
              </div>
              <button
                onClick={() => addToCart(product)}
                className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 px-10 py-5 bg-brand-green-light text-white font-black uppercase tracking-widest rounded-full hover:bg-brand-gold transition-all active:scale-95"
              >
                <ShoppingCart className="w-6 h-6" />
                Add to Cart
              </button>
            </div>

            <div className="mt-8 flex items-center justify-center sm:justify-start gap-8 opacity-50">
              <div className="flex flex-col items-center sm:items-start">
                <span className="text-[10px] font-bold uppercase tracking-widest">Free Shipping</span>
                <span className="text-xs font-medium">Orders over $100</span>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div className="flex flex-col items-center sm:items-start">
                <span className="text-[10px] font-bold uppercase tracking-widest">Secure Payment</span>
                <span className="text-xs font-medium">SSL Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
