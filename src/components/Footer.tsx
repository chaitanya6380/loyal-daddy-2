import React from 'react';
import { Dog, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-black border-t border-white/5 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <Dog className="w-8 h-8 text-brand-green-light" />
              <span className="text-2xl font-black tracking-tighter uppercase">Loyal Daddy</span>
            </div>
            <p className="text-brand-cream/60 leading-relaxed">
              Premium farm-to-bowl nutrition for your most loyal companions. 100% organic, 100% pure.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-gold hover:text-brand-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-gold hover:text-brand-black transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-gold hover:text-brand-black transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-brand-cream/70 font-medium">
              <li><a href="#why" className="hover:text-brand-gold transition-colors">Why Loyal Daddy</a></li>
              <li><a href="#farm" className="hover:text-brand-gold transition-colors">Our Farm Story</a></li>
              <li><a href="#shop" className="hover:text-brand-gold transition-colors">Shop Products</a></li>
              <li><a href="#testimonials" className="hover:text-brand-gold transition-colors">Customer Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-8">Support</h4>
            <ul className="space-y-4 text-brand-cream/70 font-medium">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold mb-8">Contact Info</h4>
            <ul className="space-y-6 text-brand-cream/70 font-medium">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-brand-green-light shrink-0" />
                <span>123 Organic Farm Road, <br />Green Valley, CA 90210</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-brand-green-light shrink-0" />
                <span>hello@loyaldaddy.com</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-brand-green-light shrink-0" />
                <span>+1 (800) LOYAL-DADDY</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-brand-cream/40 font-medium">
            © {new Date().getFullYear()} Loyal Daddy. All rights reserved.
          </p>
          <div className="flex items-center gap-8 opacity-40">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" referrerPolicy="no-referrer" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" referrerPolicy="no-referrer" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </footer>
  );
};
