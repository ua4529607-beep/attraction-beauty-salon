import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.012 2c-5.506 0-9.985 4.479-9.985 9.985 0 1.758.459 3.469 1.332 4.981L2 22l5.161-1.353c1.464.798 3.11 1.218 4.842 1.218 5.509 0 9.988-4.479 9.988-9.985C22 6.479 17.519 2 12.012 2zm4.7 13.921c-.242.684-1.21 1.25-1.656 1.311-.421.057-.968.102-2.991-.734-2.585-1.07-4.22-3.702-4.349-3.874-.127-.172-1.047-1.39-1.047-2.651 0-1.261.648-1.881.881-2.12.23-.24.506-.301.674-.301.168 0 .338.001.485.008.15.007.352-.058.55.426.2.493.684 1.666.744 1.789.06.121.098.263.019.421-.079.158-.119.256-.237.394-.119.137-.251.306-.358.411-.121.118-.248.248-.107.491.141.242.628 1.033 1.35 1.677.928.827 1.71 1.082 1.953 1.205.242.121.383.102.525-.06.141-.162.607-.705.77-1.025.162-.321.325-.263.55-.178.225.085 1.427.674 1.671.797.244.121.406.182.466.284.06.102.06.586-.182 1.272z"/>
  </svg>
);

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'offers', label: 'Special Offers' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'book') {
      const text = encodeURIComponent(`Hello Attraction Saloon, I want to book a luxury consultation slot. Please contact me!`);
      window.open(`https://wa.me/923323332790?text=${text}`, '_blank');
      setIsOpen(false);
      return;
    }
    setCurrentPage(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-charcoal/95 backdrop-blur-md shadow-lg border-b border-luxury-gold/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand area */}
          <div 
            id="logo-container" 
            className="flex flex-col cursor-pointer"
            onClick={() => handleNavClick('home')}
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.2em] text-white font-bold transition-colors hover:text-luxury-gold">
              ATTRACTION
            </span>
            <div className="flex items-center gap-1.5 -mt-1">
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-sans font-medium">
                Beauty Saloon
              </span>
              <div className="flex items-center text-luxury-gold gap-0.5">
                <Star className="w-2.5 h-2.5 fill-luxury-gold" />
                <span className="text-[9px] font-mono font-bold">5.0</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 font-sans text-xs uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                  currentPage === item.id
                    ? 'text-luxury-gold'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-luxury-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Direct CTA Area */}
          <div id="header-cta" className="hidden sm:flex items-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center gap-2 text-white/90 hover:text-luxury-gold transition-colors font-mono text-xs tracking-wider"
            >
              <Phone className="w-3.5 h-3.5 text-luxury-gold animate-pulse" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            
            <button
              onClick={() => handleNavClick('book')}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-luxury-gold hover:bg-charcoal text-charcoal hover:text-luxury-gold border border-transparent hover:border-luxury-gold font-sans text-xs uppercase tracking-[0.15em] font-bold transition-all duration-300 cursor-pointer shadow-[0_4px_14px_rgba(212,175,55,0.2)]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Book via WhatsApp</span>
            </button>
          </div>

          {/* Mobile Hamburguer trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => handleNavClick('book')}
              className="p-2.5 bg-[#25D366] text-white rounded-full hover:bg-opacity-90 transition-colors cursor-pointer shadow"
              aria-label="Quick Book"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white hover:text-luxury-gold transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full bg-charcoal border-b border-luxury-gold/20 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-lg font-sans text-xs uppercase tracking-[0.15em] font-medium transition-all ${
                    currentPage === item.id
                      ? 'bg-luxury-gold/10 text-luxury-gold pl-6 border-l-2 border-luxury-gold'
                      : 'text-white/80 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center gap-3 px-4 py-2 text-white/80 hover:text-luxury-gold transition-colors font-mono text-xs"
                >
                  <Phone className="w-4 h-4 text-luxury-gold" />
                  <span>Call: {BUSINESS_INFO.phone}</span>
                </a>
                <button
                  onClick={() => handleNavClick('book')}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white rounded-full font-sans text-xs uppercase tracking-wider font-bold hover:bg-opacity-90 transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4.5 h-4.5" />
                  <span>Book via WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
