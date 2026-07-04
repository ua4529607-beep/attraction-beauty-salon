import { motion } from 'motion/react';
import { ShieldCheck, Heart, Sparkles, MapPin, Clock, Smartphone } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface AboutProps {
  setCurrentPage: (page: string) => void;
}

export default function About({ setCurrentPage }: AboutProps) {
  const stats = [
    { value: "5.0", label: "Google Rating", subtitle: "10 Verified Reviews" },
    { value: "100%", label: "Feminine Privacy", subtitle: "Comfortable Environment" },
    { value: "12+", label: "Beauty Masterminds", subtitle: "Licensed Specialists" },
    { value: "5000+", label: "Happy Clients", subtitle: "Karachi's Trust" }
  ];

  return (
    <section id="about-page" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
            <span className="text-luxury-gold text-xs uppercase tracking-[0.3em] font-bold italic">
              OUR LUXURY MANIFESTO
            </span>
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl text-charcoal font-normal tracking-tight"
          >
            Crafting Elegance, Celebrating <br />
            <span className="italic text-luxury-gold-dark">Your Unique Confidence</span>
          </motion.h2>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Visual Editorial collage block */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-3xl overflow-hidden shadow-2xl relative z-10 aspect-[4/3] sm:aspect-square lg:aspect-[4/5] border border-charcoal/5"
            >
              <img
                src="/src/assets/images/bride_mayun_yellow_1783153834652.jpg"
                alt="Pakistani Bridal Masterpiece"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
            </motion.div>

            {/* Small floating overlay card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-6 -right-4 sm:-right-6 z-20 p-6 rounded-2xl bg-charcoal text-white max-w-xs shadow-xl border border-luxury-gold/30 hidden sm:block"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-full bg-luxury-gold/10 text-luxury-gold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="font-serif text-lg text-luxury-gold">Premium Brands</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                We formulate each treatment exclusively with premium imported brands like Huda Beauty, Olaplex, and MAC.
              </p>
            </motion.div>
          </div>

          {/* Narrative Content */}
          <div className="lg:col-span-6 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-lg text-charcoal/95 font-serif leading-relaxed italic"
            >
              "For over years, Attraction Beauty Saloon has reigned as Karachi's premier oasis of high-fashion bridal makeovers, structural highlights, and state-of-the-art dermatology treatments."
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-4 text-charcoal/70 text-sm leading-relaxed"
            >
              <p>
                Situated beautifully in North Karachi at Plot R-261, Sector 11-C, we represent a hand-crafted sanctuary of aesthetic mastery. Under our certified practitioners, the salon offers complete privacy, hygiene, and cutting-edge cosmetics nodes.
              </p>
              <p>
                Whether it is our signature bridal consultation, custom hand-painted highlights, or the highly praised Hydra Facial treatment, we dedicate uninterrupted luxurious time to each guest. We believe makeup and hair transformations are an absolute art.
              </p>
            </motion.div>

            {/* Pillar badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-luxury-gold/10 text-luxury-gold mt-1">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-sans font-semibold text-charcoal">Hygienic Cleanliness</h4>
                  <p className="text-xs text-charcoal/60 mt-0.5">Double sterilized, medical-grade utensils.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-full bg-luxury-gold/10 text-luxury-gold mt-1">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-sans font-semibold text-charcoal">Feminine Oasis</h4>
                  <p className="text-xs text-charcoal/60 mt-0.5">100% secure, private and calming space.</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={() => {
                  const text = encodeURIComponent(`Hello Attraction Saloon, I want to book a free luxury beauty consultation. Please contact me!`);
                  window.open(`https://wa.me/923323332790?text=${text}`, '_blank');
                }}
                className="px-8 py-4 bg-luxury-gold text-charcoal hover:bg-charcoal hover:text-luxury-gold border border-transparent hover:border-luxury-gold rounded-sm font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 cursor-pointer shadow-md"
              >
                Schedule A Free Consultation
              </button>
            </div>
          </div>

        </div>

        {/* Stats Section with elegant grid */}
        <div className="border-t border-charcoal/10 pt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="font-serif text-4xl sm:text-5xl font-light text-luxury-gold-dark group-hover:text-luxury-gold transition-colors">
                  {stat.value}
                </div>
                <div className="text-xs font-sans font-bold uppercase tracking-widest text-charcoal mt-2">
                  {stat.label}
                </div>
                <div className="text-[11px] text-charcoal/50 mt-1 font-sans">
                  {stat.subtitle}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Contact Bar */}
        <div className="mt-20 p-8 rounded-3xl bg-charcoal text-white relative overflow-hidden shadow-xl border border-luxury-gold/20">
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold/5 via-transparent to-transparent pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center relative z-10">
            <div className="flex items-center gap-4">
              <div className="p-3.5 bg-luxury-gold/10 rounded-full text-luxury-gold">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-luxury-gold">VISIT US AT</span>
                <span className="text-xs sm:text-sm font-sans font-medium text-white/95">{BUSINESS_INFO.address}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3.5 bg-luxury-gold/10 rounded-full text-luxury-gold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-luxury-gold">OPENING TIMINGS</span>
                <span className="text-xs sm:text-sm font-sans font-medium text-white/95">{BUSINESS_INFO.openingHours}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3.5 bg-luxury-gold/10 rounded-full text-luxury-gold">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-luxury-gold">CALL FOR INQUIRIES</span>
                <a href={`tel:${BUSINESS_INFO.phone}`} className="text-xs sm:text-sm font-sans font-medium text-luxury-gold hover:underline">
                  {BUSINESS_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
