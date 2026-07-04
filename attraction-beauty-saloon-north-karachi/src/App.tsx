import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Heart, Phone, Star } from 'lucide-react';

// Data & Config
import { SERVICES } from './data';

// Components
import SEO from './components/SEO';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import SpecialOffers from './components/SpecialOffers';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [preselectedService, setPreselectedService] = useState<string>('');

  // Formulate page-specific SEO parameters
  const getSEOConfig = () => {
    switch (currentPage) {
      case 'about':
        return {
          title: "About Our Luxury Salon",
          description: "Discover our expert certified stylists, premium international products, and private feminine care environments at North Karachi's most prestigious salon."
        };
      case 'services':
        return {
          title: "Premium Beauty Services Menu",
          description: "Explore our expert catalog including signature bridal makeovers, balayage highlights, medical-grade Hydra Facials, and custom hair extensions."
        };
      case 'offers':
        return {
          title: "Seasonal Luxury Packages & Offers",
          description: "Exclusive EID special packages: Mega Hair Color Deals, Hydra Facial discount offers, and summer whitening bundles with free premium add-ons."
        };
      case 'gallery':
        return {
          title: "Exclusive Transformations Gallery",
          description: "Browse high-definition portfolio highlights of our actual clients: stunning hair dye results, glorious makeup art, and bridal aesthetics."
        };
      case 'testimonials':
        return {
          title: "Verified Client Reviews",
          description: "Read 5-star ratings and heart-warming feedback from our valued guests on their luxury beauty experience at Attraction Saloon."
        };
      case 'contact':
        return {
          title: "Visit Our Premium Salon",
          description: "Located at Plot R-261, Sector 11-C, North Karachi, Pakistan. Dial +92 332 3332790 or chat on WhatsApp to navigate directly."
        };
      case 'book':
        return {
          title: "Schedule Your VIP Treatment",
          description: "Secure your desired appointment slot online. Select your clinician, treatment, and receive instant cellular confirmation."
        };
      case 'home':
      default:
        return {
          title: "Attraction Beauty Saloon North Karachi | Luxury Salon Pakistan",
          description: "Award-winning luxury salon in North Karachi, Plot R-261, Sector 11-C. Specializing in high-fashion bridal makeup, advanced Hydra Facials, and professional highlights."
        };
    }
  };

  const seo = getSEOConfig();

  // Quick helper to jump pages or trigger WhatsApp booking
  const handlePageTransition = (page: string, serviceName?: string) => {
    if (page === 'book') {
      const message = serviceName 
        ? `Hello Attraction Saloon, I want to book an appointment for "${serviceName}". Please confirm available slots!`
        : `Hello Attraction Saloon, I want to book an appointment. Please confirm available slots!`;
      const encoded = encodeURIComponent(message);
      window.open(`https://wa.me/923323332790?text=${encoded}`, '_blank');
      return;
    }
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="luxury-app-root" className="min-h-screen flex flex-col justify-between bg-warm-white font-sans antialiased text-charcoal selection:bg-luxury-gold selection:text-charcoal selection:bg-opacity-50">
      
      {/* Real-time Search Engine Optimization & Structured Schema injection */}
      <SEO title={seo.title} description={seo.description} />

      {/* Sticky Premium Glassmorphic Header */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main interactive viewport with staggered Framer Motion layout transitions */}
      <main className="flex-grow pt-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            {currentPage === 'home' && (
              <div id="home-view">
                
                {/* 1. Epic Hero Section */}
                <Hero setCurrentPage={setCurrentPage} />

                {/* 2. Highlighted Featured Services */}
                <section className="py-24 bg-warm-white border-t border-charcoal/5">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4 text-left">
                      <div>
                        <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-bold block mb-2">
                          OUR SIGNATURE SELECTIONS
                        </span>
                        <h2 className="font-serif text-3xl sm:text-5xl text-charcoal font-normal tracking-wide">
                          Luxurious Highlights
                        </h2>
                      </div>
                      
                      <button
                        onClick={() => handlePageTransition('services')}
                        className="flex items-center gap-2 text-xs font-sans uppercase tracking-[0.15em] font-bold text-luxury-gold-dark hover:text-luxury-gold transition-colors"
                      >
                        <span>View All Services</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Show top 3 flagship services */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {SERVICES.slice(0, 3).map((service) => (
                        <div
                          key={service.id}
                          className="group rounded-3xl bg-white border border-charcoal/5 shadow-md overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-luxury-gold/30 transition-all duration-300"
                        >
                          <div className="relative aspect-[4/3] overflow-hidden bg-charcoal/10">
                            <img
                              src={service.image}
                              alt={service.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-4 left-4 px-3 py-1 bg-charcoal/90 text-luxury-gold rounded-full font-mono text-[9px] uppercase tracking-widest border border-luxury-gold/20">
                              {service.category}
                            </div>
                            <div className="absolute bottom-4 right-4 px-3 py-1 bg-charcoal/90 text-white rounded-lg font-serif text-sm tracking-wider">
                              {service.price}
                            </div>
                          </div>

                          <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                              <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium group-hover:text-luxury-gold-dark transition-colors">
                                {service.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-charcoal/60 leading-relaxed font-sans font-light">
                                {service.description}
                              </p>
                            </div>

                            <div className="pt-4 border-t border-charcoal/5 flex items-center justify-between">
                              <span className="text-xs text-charcoal/40 font-mono">Starts at {service.price}</span>
                              <button
                                onClick={() => handlePageTransition('book', service.title)}
                                className="text-xs uppercase font-sans tracking-widest font-bold text-charcoal hover:text-luxury-gold transition-colors flex items-center gap-1.5"
                              >
                                <span>Book Now</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>
                </section>

                {/* 3. High-Conversion Special Promo Teaser banner */}
                <section className="py-20 bg-charcoal text-white relative overflow-hidden border-y border-luxury-gold/20">
                  <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold/5 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="max-w-5xl mx-auto px-4 text-center space-y-8 relative z-10">
                    <div className="flex items-center justify-center gap-2">
                      <Sparkles className="text-luxury-gold w-5 h-5 animate-pulse" />
                      <span className="font-mono text-xs uppercase tracking-[0.3em] text-luxury-gold font-bold">EXCELLENT SAVINGS</span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-5xl tracking-wide max-w-3xl mx-auto leading-tight">
                      Experience the <span className="italic font-light text-luxury-gold">Mega Hair Color Deal</span> & More Seasonal Promos
                    </h3>

                    <p className="text-sm sm:text-base text-white/75 font-sans font-light max-w-xl mx-auto leading-relaxed">
                      Get premium custom highlights, baby lights, and full fashion dyes for only Rs. 4,500—including a complimentary revitalizing protein mask & straight cut!
                    </p>

                    <div className="pt-4 flex flex-wrap justify-center gap-4">
                      <button
                        onClick={() => handlePageTransition('offers')}
                        className="px-8 py-3.5 rounded-full bg-luxury-gold hover:bg-luxury-gold-dark text-charcoal font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 shadow-[0_4px_14px_rgba(212,175,55,0.3)]"
                      >
                        Explore Exclusive Offers
                      </button>

                      <button
                        onClick={() => handlePageTransition('book', "Mega Hair Color Deal")}
                        className="px-8 py-3.5 rounded-full border border-white/20 hover:border-luxury-gold text-white font-sans text-xs uppercase tracking-widest font-semibold transition-colors"
                      >
                        Claim Color Deal Instantly
                      </button>
                    </div>
                  </div>
                </section>

                {/* 4. Why Choose Us Credentials */}
                <WhyChooseUs />

                {/* 5. Luxury Mini-Teaser Portfolio Grid */}
                <section className="py-24 bg-warm-white border-t border-charcoal/5">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
                    <div className="max-w-2xl mx-auto">
                      <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-bold block mb-2">PORTFOLIO SNIPPETS</span>
                      <h2 className="font-serif text-3xl sm:text-5xl text-charcoal">Flawless Creations</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {[
                        "/src/assets/images/bride_royal_blue_grey_1783153856522.jpg",
                        "/src/assets/images/mehndi_traditional_gajras_1783153697005.jpg",
                        "/src/assets/images/makeup_gold_glitter_1783153795139.jpg",
                        "/src/assets/images/nails_maroon_gold_1783153775758.jpg"
                      ].map((imgUrl, idx) => (
                        <div key={idx} className="relative rounded-2xl overflow-hidden aspect-[4/5] group cursor-pointer shadow border border-charcoal/5 bg-charcoal/10" onClick={() => handlePageTransition('gallery')}>
                          <img src={imgUrl} alt="Transformation" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-white text-xs uppercase font-sans tracking-widest font-semibold border-b border-luxury-gold pb-1">View Portfolio</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* 6. High-impact client quotes */}
                <section className="py-24 bg-charcoal text-white relative overflow-hidden border-t border-luxury-gold/20">
                  <div className="max-w-5xl mx-auto px-4 text-center space-y-8 relative z-10">
                    <div className="flex justify-center text-luxury-gold gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-luxury-gold text-luxury-gold" />
                      ))}
                    </div>
                    <blockquote className="font-serif text-xl sm:text-3xl font-light italic text-white/90 leading-relaxed max-w-3xl mx-auto">
                      "I booked Attraction for my Bridal Makeup, and let me tell you, I looked exactly like a royal queen! Every single detail of my contouring, lashes, and hair settings was flawless."
                    </blockquote>
                    <div>
                      <cite className="block font-serif text-base text-luxury-gold font-semibold not-italic">— Sobia Khan</cite>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 block mt-1">Verified Google Guest Review</span>
                    </div>
                  </div>
                </section>

                {/* 7. Quick Location block */}
                <Contact />

              </div>
            )}

            {currentPage === 'about' && (
              <About setCurrentPage={setCurrentPage} />
            )}

            {currentPage === 'services' && (
              <Services setCurrentPage={setCurrentPage} setPreselectedService={setPreselectedService} />
            )}

            {currentPage === 'offers' && (
              <SpecialOffers setCurrentPage={setCurrentPage} setPreselectedService={setPreselectedService} />
            )}

            {currentPage === 'gallery' && (
              <Gallery />
            )}

            {currentPage === 'testimonials' && (
              <Testimonials />
            )}

            {currentPage === 'contact' && (
              <Contact />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Luxury Footer with integrated Newsletter registration */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
