import { motion } from 'motion/react';
import { Tag, Percent, Gift, Check, Flame, ArrowUpRight } from 'lucide-react';
import { OFFERS, BUSINESS_INFO } from '../data';

interface SpecialOffersProps {
  setCurrentPage: (page: string) => void;
  setPreselectedService: (service: string) => void;
}

export default function SpecialOffers({ setCurrentPage, setPreselectedService }: SpecialOffersProps) {
  const handleClaimOffer = (offerTitle: string) => {
    const text = encodeURIComponent(`Hello Attraction Saloon, I want to claim the Special Offer: "${offerTitle}". Please confirm slot booking!`);
    window.open(`https://wa.me/923323332790?text=${text}`, '_blank');
  };

  return (
    <section id="offers-page" className="py-24 bg-charcoal text-white relative overflow-hidden">
      {/* Background radial shine effects */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-luxury-gold/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-luxury-gold/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
            <span className="text-luxury-gold text-xs uppercase tracking-[0.3em] font-bold italic">
              EXCLUSIVE SPECIAL OFFERS
            </span>
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight">
            Our Premium Redesigned Deals
          </h2>
          <p className="text-xs sm:text-sm text-white/50 font-sans mt-3 max-w-lg mx-auto font-light">
            Inspired by our traditional posters, updated to a world-class luxury format. Limited slots daily!
          </p>
          
          {/* Custom WhatsApp Deals & Inquiries Alert Banner */}
          <div className="mt-6 inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-5 py-2.5 rounded-full text-emerald-400 text-xs sm:text-sm font-medium font-sans shadow-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>For more deals and inquiries, contact on WhatsApp: <a href="https://wa.me/923323332790" target="_blank" rel="noreferrer" className="underline font-mono text-white hover:text-luxury-gold transition-colors font-bold">+92 332 3332790</a></span>
          </div>
        </div>

        {/* Offers Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {OFFERS.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group rounded-3xl bg-charcoal-light border border-white/5 shadow-2xl overflow-hidden flex flex-col md:flex-row relative hover:border-luxury-gold/30 transition-all duration-300"
            >
              
              {/* Campaign Side Cover Image */}
              <div className="relative md:w-2/5 aspect-video md:aspect-auto min-h-[220px] bg-charcoal/50 flex-shrink-0">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-charcoal-light via-transparent to-transparent" />
                
                {/* Floating offer ribbon badge */}
                <span className="absolute top-4 left-4 px-3 py-1 bg-luxury-gold text-charcoal rounded-md font-mono text-[9px] uppercase tracking-widest font-bold shadow-md">
                  {offer.tag}
                </span>
              </div>

              {/* Offer Details Area */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  
                  {/* Pricing Badge Block */}
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="font-serif text-3xl text-luxury-gold font-bold">
                      {offer.offerPrice}
                    </span>
                    {offer.originalPrice && (
                      <span className="font-sans text-xs line-through text-white/40">
                        {offer.originalPrice}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-white font-medium group-hover:text-luxury-gold transition-colors">
                    {offer.title}
                  </h3>
                  
                  <p className="text-xs text-white/60 font-sans mt-2 leading-relaxed">
                    {offer.description}
                  </p>

                  {/* Included features checklist */}
                  <div className="space-y-2 mt-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white/40">Includes:</span>
                    <div className="space-y-1">
                      {offer.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs text-white/80 font-sans">
                          <Check className="w-3.5 h-3.5 text-luxury-gold flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Freebies high-value ribbon (inspired by reference image freebies) */}
                  {offer.freebies && offer.freebies.length > 0 && (
                    <div className="mt-5 p-3 rounded-xl bg-luxury-gold/5 border border-luxury-gold/20 relative">
                      <div className="absolute -top-2.5 -left-1 px-2 py-0.5 bg-luxury-gold text-charcoal rounded text-[8px] font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                        <Gift className="w-2.5 h-2.5" />
                        <span>FREE ADD-ONS</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1.5">
                        {offer.freebies.map((free, frIdx) => (
                          <div key={frIdx} className="flex items-center gap-1.5 text-[10px] sm:text-xs text-luxury-gold font-semibold font-sans">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-luxury-gold" />
                            <span>{free}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {/* Offer CTA Trigger */}
                <div className="border-t border-white/5 pt-5 mt-6 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/30">
                    *T&C Apply. Prior booking required.
                  </span>
                  
                  <button
                    onClick={() => handleClaimOffer(offer.title)}
                    className="group/btn relative overflow-hidden flex items-center gap-2 px-5 py-2.5 rounded-sm bg-luxury-gold text-charcoal hover:text-white font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 cursor-pointer shadow-sm"
                  >
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>Claim Offer</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </span>
                    <div className="absolute inset-0 bg-charcoal translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 z-0"></div>
                  </button>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

        {/* Traditional campaign inspiration details section */}
        <div className="mt-20 p-8 rounded-2xl bg-charcoal-light/40 border border-white/5 text-center max-w-3xl mx-auto">
          <p className="text-xs text-white/50 leading-relaxed font-sans">
            Our promotions are crafted with double safety measures. Attraction Beauty Saloon uses skin-friendly organic honey bleach, premium Olaplex structural bindings, and deep active Hydra serums to ensure zero irritation. Reach out to our specialist team at <a href={`tel:${BUSINESS_INFO.phone}`} className="text-luxury-gold underline font-mono">{BUSINESS_INFO.phone}</a>.
          </p>
        </div>

      </div>
    </section>
  );
}
