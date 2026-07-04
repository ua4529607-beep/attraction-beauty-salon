import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Eye, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { GALLERY } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Hair' | 'Makeup' | 'Facial' | 'Bridal'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: ('All' | 'Hair' | 'Makeup' | 'Facial' | 'Bridal')[] = ['All', 'Hair', 'Makeup', 'Facial', 'Bridal'];

  const filteredItems = activeCategory === 'All'
    ? GALLERY
    : GALLERY.filter(item => item.category === activeCategory);

  const openLightbox = (id: string) => {
    // Find index of item in current filtered collection
    const idx = filteredItems.findIndex(item => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => 
        prev !== null ? (prev === 0 ? filteredItems.length - 1 : prev - 1) : null
      );
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => 
        prev !== null ? (prev === filteredItems.length - 1 ? 0 : prev + 1) : null
      );
    }
  };

  return (
    <section id="gallery-page" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
            <span className="text-luxury-gold text-xs uppercase tracking-[0.3em] font-bold italic">
              VISUAL MASTERPIECES
            </span>
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-charcoal font-normal tracking-tight">
            Our Luxury Portfolio
          </h2>
          <p className="text-sm text-charcoal/50 mt-4 max-w-md mx-auto font-sans font-light">
            Real clients, flawless results. High-definition highlights of our signature bridal transformations, facial glow updates, and specialized hairstyling.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-sm font-sans text-xs uppercase tracking-widest font-semibold border transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-charcoal text-luxury-gold border-charcoal'
                  : 'bg-white text-charcoal/70 border-charcoal/10 hover:border-luxury-gold hover:text-charcoal'
              }`}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Masonry-like dynamic grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                onClick={() => openLightbox(item.id)}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-charcoal/10 cursor-pointer border border-charcoal/5 shadow-md hover:shadow-xl transition-all duration-300"
              >
                {/* Visual Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Hover overlay detail block */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-mono font-semibold">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg text-white font-medium leading-snug">
                      {item.title}
                    </h3>
                    
                    <div className="flex items-center gap-1.5 text-xs text-white/70 font-sans pt-1">
                      <Eye className="w-3.5 h-3.5 text-luxury-gold" />
                      <span>View Full Image</span>
                    </div>
                  </div>
                </div>

                {/* Constant category identifier flag */}
                <div className="absolute top-4 right-4 bg-charcoal/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[8px] uppercase font-mono tracking-widest text-luxury-gold-light font-bold border border-luxury-gold/20 group-hover:opacity-0 transition-opacity">
                  {item.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal Box */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-10"
            >
              
              {/* Close Button top-right */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white hover:text-luxury-gold transition-colors focus:outline-none"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev Slide button */}
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white hover:text-luxury-gold transition-colors focus:outline-none"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Central Lightbox Image layout */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl max-h-[80vh] w-full flex flex-col items-center justify-center"
              >
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-xl border border-white/10 shadow-2xl"
                  referrerPolicy="no-referrer"
                />

                {/* Metadata details panel below image */}
                <div className="mt-4 text-center max-w-lg">
                  <span className="text-xs uppercase tracking-widest text-luxury-gold font-mono font-semibold">
                    {filteredItems[lightboxIndex].category} Treatment
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-white mt-1">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                </div>
              </motion.div>

              {/* Next Slide button */}
              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white hover:text-luxury-gold transition-colors focus:outline-none"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
