import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Clock, Tag, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { SERVICES, OTHER_SERVICES } from '../data';
import { Service } from '../types';

interface ServicesProps {
  setCurrentPage: (page: string) => void;
  setPreselectedService: (service: string) => void;
}

export default function Services({ setCurrentPage, setPreselectedService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Makeup' | 'Hair' | 'Facial' | 'Other'>('All');

  const categories: ('All' | 'Makeup' | 'Hair' | 'Facial' | 'Other')[] = ['All', 'Makeup', 'Hair', 'Facial', 'Other'];

  const filteredServices = activeCategory === 'All'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  const handleBookService = (serviceTitle: string) => {
    const text = encodeURIComponent(`Hello Attraction Saloon, I want to book an appointment for "${serviceTitle}". Please let me know your available slots!`);
    window.open(`https://wa.me/923323332790?text=${text}`, '_blank');
  };

  return (
    <section id="services-page" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
            <span className="text-luxury-gold text-xs uppercase tracking-[0.3em] font-bold italic">
              EXPERIENCE THE EXTRAORDINARY
            </span>
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-charcoal font-normal tracking-tight">
            Our Elite Beauty Menu
          </h2>
          <p className="text-sm text-charcoal/50 mt-4 max-w-lg mx-auto font-sans font-light">
            Every service is meticulously tailored to amplify your natural aesthetics using licensed premium products and custom application patterns.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-6 py-3 rounded-sm font-sans text-xs uppercase tracking-widest font-semibold border transition-all duration-300 cursor-pointer ${
                activeCategory === category
                  ? 'bg-charcoal text-luxury-gold border-charcoal'
                  : 'bg-white text-charcoal/70 border-charcoal/10 hover:border-luxury-gold hover:text-charcoal'
              }`}
            >
              <span>{category} {category === 'Other' ? '& Spa' : ''}</span>
            </button>
          ))}
        </div>

        {/* Services Grid with layout animation */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group rounded-3xl bg-white border border-charcoal/5 shadow-md overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-luxury-gold/30 hover:-translate-y-1"
              >
                {/* Card Image Cover */}
                <div className="relative overflow-hidden aspect-[4/3] w-full bg-charcoal/10">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category overlay label */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-charcoal/95 text-luxury-gold rounded-full font-mono text-[9px] uppercase tracking-widest border border-luxury-gold/30 backdrop-blur-sm">
                    {service.category}
                  </span>
                  {/* Glass price tag */}
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-charcoal/85 border border-luxury-gold/30 text-white font-serif text-sm tracking-wider backdrop-blur-sm shadow-md">
                    {service.price}
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium group-hover:text-luxury-gold-dark transition-colors">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-charcoal/60 leading-relaxed font-sans font-light">
                      {service.description}
                    </p>

                    {/* Service features bullet-checks */}
                    <div className="space-y-2 pt-2">
                      {service.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-charcoal/70">
                          <CheckCircle2 className="w-3.5 h-3.5 text-luxury-gold flex-shrink-0" />
                          <span className="font-sans">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="border-t border-charcoal/5 pt-6 mt-6 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-charcoal/50 font-mono">
                      <Clock className="w-3.5 h-3.5 text-luxury-gold" />
                      <span>{service.duration}</span>
                    </div>

                    <button
                      onClick={() => handleBookService(service.title)}
                      className="group/btn relative overflow-hidden flex items-center gap-2 px-5 py-2.5 rounded-sm bg-luxury-gold text-charcoal hover:text-white font-sans text-xs uppercase tracking-wider font-bold transition-all duration-300 cursor-pointer shadow-sm"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        <span>Book Now</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                      </span>
                      <div className="absolute inset-0 bg-charcoal translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 z-0"></div>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Complete Custom Price Index Menu below */}
        <div className="bg-charcoal text-white rounded-3xl p-8 sm:p-12 border border-luxury-gold/20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/5 rounded-full blur-[100px]" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12 border-b border-white/10 pb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-luxury-gold animate-bounce" />
                <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold">FULL TREATMENTS LIST</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-4xl">Specialty Fast Services</h3>
              <p className="text-xs text-white/50 font-sans mt-2 max-w-md">
                Quick, elegant, and essential beauty solutions. Experience premium care with convenient durations.
              </p>
            </div>
            
            <button
              onClick={() => handleBookService("Custom Express Combo")}
              className="px-6 py-3 bg-luxury-gold hover:bg-luxury-gold-dark text-charcoal rounded-full font-sans text-xs uppercase tracking-widest font-bold transition-colors"
            >
              Book Quick Service
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-6">
            {OTHER_SERVICES.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-3.5 border-b border-white/5 hover:border-luxury-gold/20 transition-all group/item"
              >
                <div className="flex flex-col">
                  <span className="text-xs text-white/50 uppercase tracking-widest font-mono mb-1">
                    {item.category}
                  </span>
                  <span className="text-sm font-sans font-medium text-white group-hover/item:text-luxury-gold transition-colors">
                    {item.title}
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="font-serif text-sm text-luxury-gold font-semibold">
                    {item.price}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover/item:text-luxury-gold transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
