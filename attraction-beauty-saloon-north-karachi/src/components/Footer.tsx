import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Facebook, Instagram, MessageSquare, Heart, Sparkles, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [email, setEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services Menu' },
    { id: 'gallery', label: 'Gallery Portfolio' },
    { id: 'offers', label: 'Special Offers' },
    { id: 'testimonials', label: 'Client Reviews' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setNewsletterSubscribed(true);
    setEmail('');
  };

  const handleLinkClick = (id: string) => {
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-section" className="bg-charcoal text-white pt-20 pb-10 border-t border-luxury-gold/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-luxury-gold/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/10">
          
          {/* Logo Brand information */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex flex-col cursor-pointer" onClick={() => handleLinkClick('home')}>
              <span className="font-serif text-3xl tracking-[0.25em] text-white font-bold">
                ATTRACTION
              </span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-luxury-gold font-sans font-medium">
                Beauty Saloon North Karachi
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white/60 font-sans font-light leading-relaxed">
              Experience preeminent beauty transformations, flawless bridal configurations, and skin rehydration under certified master clinicians. Serving you with dedicated privacy and premium luxury.
            </p>

            <div className="flex items-center gap-4">
              <a href={BUSINESS_INFO.socials.facebook} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-luxury-gold text-white hover:text-charcoal transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={BUSINESS_INFO.socials.instagram} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-luxury-gold text-white hover:text-charcoal transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={BUSINESS_INFO.socials.whatsapp} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-luxury-gold text-white hover:text-charcoal transition-all">
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Menu list */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="font-serif text-lg text-white font-medium tracking-wider">Quick Navigation</h4>
            <ul className="space-y-3 text-xs sm:text-sm font-sans font-light text-white/70">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="hover:text-luxury-gold transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Salon operating Hours */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-serif text-lg text-white font-medium tracking-wider">Salon Hours & Info</h4>
            <div className="space-y-4 text-xs sm:text-sm font-sans font-light text-white/70">
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-luxury-gold">WORKING SCHEDULE</span>
                <span className="block font-medium text-white">{BUSINESS_INFO.openingHours}</span>
                <span className="text-[11px] text-white/40 font-light mt-0.5 block">Every day including public holidays</span>
              </div>

              <div>
                <span className="block text-[10px] uppercase tracking-wider text-luxury-gold">PREVALENT SERVICES</span>
                <span className="block">Bridal Makeup, Highlights, Hair Colors, Hydra Facials</span>
              </div>

              <div>
                <span className="block text-[10px] uppercase tracking-wider text-luxury-gold">PHONE INQUIRIES</span>
                <a href={`tel:${BUSINESS_INFO.phone}`} className="font-mono text-white hover:text-luxury-gold">{BUSINESS_INFO.phone}</a>
              </div>
            </div>
          </div>

          {/* VIP Newsletter block */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-serif text-lg text-white font-medium tracking-wider">VIP Membership</h4>
            <p className="text-xs text-white/60 font-sans leading-relaxed">
              Register your email below to unlock early access to our seasonal offers and luxury skin consultation webinars.
            </p>

            <AnimatePresence mode="wait">
              {newsletterSubscribed ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-4 rounded-xl bg-luxury-gold/10 border border-luxury-gold/30 text-center"
                >
                  <Sparkles className="w-5 h-5 text-luxury-gold mx-auto mb-2 animate-bounce" />
                  <p className="text-xs text-luxury-gold font-sans font-semibold">Welcome to the Privilege Circle!</p>
                  <p className="text-[10px] text-white/50 mt-1 font-sans">You are now on our premium schedule.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="flex-1 px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-xs sm:text-sm focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold text-white font-sans"
                  />
                  <button
                    type="submit"
                    className="px-5 bg-luxury-gold hover:bg-luxury-gold-dark text-charcoal rounded-sm transition-colors flex items-center justify-center cursor-pointer font-bold font-sans text-xs uppercase tracking-widest"
                    aria-label="Subscribe"
                  >
                    Join
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* WhatsApp Inquiry Row */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-white/75">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>For more deals and inquiries, contact on WhatsApp:</span>
          </div>
          <a
            href="https://wa.me/923323332790"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-sm font-mono font-bold tracking-wider hover:shadow-md transition-all flex items-center gap-2"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-white text-emerald-500" />
            <span>+92 332 3332790</span>
          </a>
        </div>

        {/* Copy area */}
        <div className="pt-8 mt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} Attraction Beauty Saloon North Karachi. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-1 text-[11px]">
            <span>Designed with</span>
            <Heart className="w-3 h-3 fill-red-500 text-red-500 animate-pulse" />
            <span>for our guests in Karachi, Pakistan</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
