import { motion } from 'motion/react';
import { Compass, Star, ChevronDown, Award } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface HeroProps {
  setCurrentPage: (page: string) => void;
}

const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.012 2c-5.506 0-9.985 4.479-9.985 9.985 0 1.758.459 3.469 1.332 4.981L2 22l5.161-1.353c1.464.798 3.11 1.218 4.842 1.218 5.509 0 9.988-4.479 9.988-9.985C22 6.479 17.519 2 12.012 2zm4.7 13.921c-.242.684-1.21 1.25-1.656 1.311-.421.057-.968.102-2.991-.734-2.585-1.07-4.22-3.702-4.349-3.874-.127-.172-1.047-1.39-1.047-2.651 0-1.261.648-1.881.881-2.12.23-.24.506-.301.674-.301.168 0 .338.001.485.008.15.007.352-.058.55.426.2.493.684 1.666.744 1.789.06.121.098.263.019.421-.079.158-.119.256-.237.394-.119.137-.251.306-.358.411-.121.118-.248.248-.107.491.141.242.628 1.033 1.35 1.677.928.827 1.71 1.082 1.953 1.205.242.121.383.102.525-.06.141-.162.607-.705.77-1.025.162-.321.325-.263.55-.178.225.085 1.427.674 1.671.797.244.121.406.182.466.284.06.102.06.586-.182 1.272z"/>
  </svg>
);

export default function Hero({ setCurrentPage }: HeroProps) {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center bg-charcoal overflow-hidden pt-20"
    >
      {/* Immersive background image with luxury parallax zoom */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.0, opacity: 0.45 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          className="w-full h-full"
        >
          <img
            src="/src/assets/images/bride_royal_blue_grey_1783153856522.jpg"
            alt="Luxury Pakistani Bridal Makeover"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        {/* Luxury vignetting and golden ambient spotlight gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/30" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-luxury-gold/10 blur-[120px] mix-blend-screen animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text reveal area */}
          <div className="lg:col-span-8 space-y-6 text-left">
            
            {/* Google review and local badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/5 border border-luxury-gold/20 backdrop-blur-md"
            >
              <div className="flex items-center text-luxury-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-luxury-gold" />
                ))}
              </div>
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-white/90">
                5.0 Rated ({BUSINESS_INFO.reviewsCount} Reviews)
              </span>
            </motion.div>

            {/* Main Editorial Headline */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex items-center space-x-2"
              >
                <div className="w-8 h-[1px] bg-luxury-gold"></div>
                <span className="text-luxury-gold text-xs uppercase tracking-[0.3em] font-bold italic">
                  North Karachi's Finest
                </span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 1.0 }}
                className="font-serif text-5xl sm:text-7xl lg:text-8xl text-white tracking-tight leading-[1.05]"
              >
                Luxury Beauty <br />
                <span className="italic text-luxury-gold">Begins Here.</span>
              </motion.h1>
            </div>

            {/* Custom Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="max-w-xl text-sm sm:text-base text-white/70 font-sans font-light leading-relaxed"
            >
              Experience premium beauty treatments, flawless makeup, expert hairstyling and advanced skincare in a relaxing salon environment tailored perfectly for you in North Karachi.
            </motion.p>

            {/* CTA action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <button
                onClick={() => {
                  const text = encodeURIComponent(`Hello Attraction Saloon, I want to book a luxury beauty session. Please let me know your available slots!`);
                  window.open(`https://wa.me/923323332790?text=${text}`, '_blank');
                }}
                className="group relative px-8 py-4 bg-[#25D366] text-white font-sans text-xs sm:text-sm uppercase tracking-[0.15em] font-bold rounded-sm transition-all duration-300 overflow-hidden active:scale-95 cursor-pointer shadow-[0_4px_20px_rgba(37,211,102,0.25)]"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <WhatsAppIcon className="w-4.5 h-4.5" />
                  <span>Book via WhatsApp</span>
                </span>
                <div className="absolute inset-0 bg-charcoal translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
              </button>

              <button
                onClick={() => {
                  setCurrentPage('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group relative px-8 py-4 border border-white/20 hover:border-luxury-gold bg-white/5 text-white hover:text-charcoal font-sans text-xs sm:text-sm uppercase tracking-[0.15em] font-semibold rounded-sm transition-all duration-300 overflow-hidden active:scale-95 cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <Compass className="w-4 h-4 text-luxury-gold group-hover:text-charcoal transition-colors duration-300" />
                  <span>Explore Services</span>
                </span>
                <div className="absolute inset-0 bg-luxury-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
              </button>
            </motion.div>

          </div>

          {/* Floating Luxury Banner / Counter Area */}
          <div className="lg:col-span-4 relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="p-8 rounded-2xl bg-charcoal-light/75 border border-luxury-gold/20 backdrop-blur-lg shadow-2xl relative"
            >
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center text-charcoal shadow-lg">
                <Award className="w-6 h-6" />
              </div>
              
              <h3 className="font-serif text-2xl text-white mb-4">Elite Lounge</h3>
              <p className="text-xs text-white/60 mb-6 leading-relaxed">
                Step into a luxurious sanctuary crafted with 100% privacy guidelines for our esteemed feminine clients. Opens daily at 1:00 PM.
              </p>
              
              <div className="space-y-4 border-t border-white/10 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-white/50 uppercase tracking-wider">Expert Team</span>
                  <span className="text-xs font-mono font-bold text-luxury-gold">100% Certified</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-white/50 uppercase tracking-wider">Makeup Standards</span>
                  <span className="text-xs font-mono font-bold text-luxury-gold">Premium Brands Only</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-white/50 uppercase tracking-wider">Address</span>
                  <span className="text-[10px] font-sans text-white/80 font-medium text-right max-w-[150px] truncate">
                    Plot R-261, Sec 11-C
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Elegant scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer opacity-85 hover:opacity-100 transition-opacity">
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="text-luxury-gold"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </div>
    </section>
  );
}
