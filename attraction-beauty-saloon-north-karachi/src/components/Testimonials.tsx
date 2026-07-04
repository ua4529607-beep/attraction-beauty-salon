import { motion } from 'motion/react';
import { Star, Quote, Heart } from 'lucide-react';
import { TESTIMONIALS, BUSINESS_INFO } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials-page" className="py-24 bg-charcoal text-white relative overflow-hidden">
      {/* Background glow node */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
            <span className="text-luxury-gold text-xs uppercase tracking-[0.3em] font-bold italic">
              CLIENT LOVE & TRUST
            </span>
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal tracking-tight">
            Verified Glowing Reviews
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4">
            <span className="text-luxury-gold text-sm font-serif italic">5.0 Out of 5.0 Rated on Google</span>
            <div className="flex text-luxury-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
              ))}
            </div>
            <span className="text-white/40 text-xs font-sans">({BUSINESS_INFO.reviewsCount})</span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {TESTIMONIALS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="p-8 sm:p-10 rounded-3xl bg-charcoal-light border border-white/5 shadow-2xl flex flex-col justify-between relative hover:border-luxury-gold/20 transition-colors group"
            >
              
              {/* Top Quotation Mark overlay */}
              <div className="absolute top-8 right-8 text-white/5 group-hover:text-luxury-gold/5 transition-colors">
                <Quote className="w-16 h-16 transform rotate-180" />
              </div>

              <div className="space-y-6 relative z-10">
                {/* 5-Star Row */}
                <div className="flex items-center gap-1 text-luxury-gold">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                  ))}
                </div>

                {/* Review Message */}
                <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans font-light italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Reviewer Details Footer */}
              <div className="border-t border-white/5 pt-6 mt-8 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  {/* Avatar Letter Badge */}
                  <div className="w-10 h-10 rounded-full bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-gold flex items-center justify-center font-serif text-sm font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-white font-medium">{review.name}</h4>
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-mono">
                      {review.treatment}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-white/40 font-mono">{review.date}</span>
                  <div className="flex items-center gap-1 text-luxury-gold/60 mt-0.5">
                    <Heart className="w-3 h-3 fill-luxury-gold/40 text-luxury-gold/60" />
                    <span className="text-[9px] font-mono">Verified Guest</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Call to action card */}
        <div className="mt-16 text-center">
          <p className="text-xs text-white/50 font-sans">
            Want to share your personal Attraction beauty experience? Contact our frontdesk to send us your feedback!
          </p>
        </div>

      </div>
    </section>
  );
}
