import { motion } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, ArrowUpRight, ShieldAlert, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Contact() {
  const mapUrl = "https://maps.google.com/maps?q=Plot%20R-261,%20Sector%2011-C,%20North%20Karachi,%20Karachi&t=&z=16&ie=UTF8&iwloc=&output=embed";

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(`Hello Attraction Saloon, I want to book a luxury consultation slot. Please contact me!`);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <section id="contact-page" className="py-24 bg-warm-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
            <span className="text-luxury-gold text-xs uppercase tracking-[0.3em] font-bold italic">
              PLAN YOUR VISIT TODAY
            </span>
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-charcoal font-normal tracking-tight">
            Attraction Beauty Saloon - North Karachi
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-white border border-charcoal/5 shadow-xl space-y-8 relative">
              
              <h3 className="font-serif text-2xl text-charcoal mb-4">Lounge Location</h3>

              {/* Address card */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-luxury-gold/10 rounded-2xl text-luxury-gold-dark mt-1 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-wider text-charcoal/40 font-mono font-semibold">
                    STREET ADDRESS
                  </span>
                  <p className="text-sm font-sans font-medium text-charcoal leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              {/* Phone card */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-luxury-gold/10 rounded-2xl text-luxury-gold-dark mt-1 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-wider text-charcoal/40 font-mono font-semibold">
                    CELLULAR PHONE
                  </span>
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="text-lg font-mono font-bold text-luxury-gold-dark hover:underline block"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                  <span className="text-[10px] text-charcoal/40 block">Click directly to dial from your device</span>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-600 mt-1 flex-shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-wider text-charcoal/40 font-mono font-semibold">
                    INSTANT WHATSAPP
                  </span>
                  <button
                    onClick={handleWhatsAppClick}
                    className="flex items-center gap-1 text-sm font-sans font-semibold text-emerald-600 hover:underline cursor-pointer"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <span className="text-[10px] text-charcoal/40 block">Get replies within 10 minutes</span>
                </div>
              </div>

              {/* Opening hours block */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-luxury-gold/10 rounded-2xl text-luxury-gold-dark mt-1 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-wider text-charcoal/40 font-mono font-semibold">
                    OPERATING HOURS
                  </span>
                  <p className="text-sm font-sans font-semibold text-charcoal">
                    {BUSINESS_INFO.openingHours}
                  </p>
                  <p className="text-xs text-charcoal/50 leading-relaxed">
                    Prior online or cellular reservations are requested to secure customized specialist time.
                  </p>
                </div>
              </div>

            </div>

            {/* Local credentials block */}
            <div className="p-6 rounded-3xl bg-charcoal text-white border border-luxury-gold/20 flex gap-4 items-center">
              <div className="p-3 bg-luxury-gold/10 rounded-full text-luxury-gold flex-shrink-0">
                <Star className="w-6 h-6 fill-luxury-gold" />
              </div>
              <div>
                <h4 className="text-sm font-serif text-white">5.0 Star Premium Lounge</h4>
                <p className="text-[11px] text-white/60 leading-relaxed font-sans mt-0.5">
                  Widely praised by North Karachi residents for signature party finishes, Hydra dermabrasion, and bride fittings.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Live Embedded Google Map */}
          <div className="lg:col-span-7 h-full w-full">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-charcoal/5 bg-charcoal/10 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] relative">
              <iframe
                title="Attraction Beauty Saloon Map"
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
          </div>

        </div>

      </div>

      {/* Persistent Floating WhatsApp help badge */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleWhatsAppClick}
          className="flex items-center justify-center p-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.4)] cursor-pointer border border-white/10"
          aria-label="Direct WhatsApp help"
        >
          <svg viewBox="0 0 24 24" className="w-6.5 h-6.5 fill-current" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.76.459 3.475 1.332 4.992L2 22l5.163-1.355a9.946 9.946 0 004.843 1.252h.005c5.506 0 9.988-4.481 9.988-9.988C22 6.482 17.518 2 12.012 2zm6.059 14.152c-.249.702-1.442 1.333-1.996 1.411-.502.072-1.161.127-3.411-.806-2.88-1.194-4.693-4.133-4.836-4.325-.143-.191-1.157-1.54-1.157-2.93 0-1.39.716-2.071 1.002-2.357.286-.286.623-.357.83-.357.208 0 .416.002.597.01.186.008.435-.072.68.513.253.604.863 2.101.938 2.254.075.153.125.332.023.535-.101.203-.152.33-.3.504-.149.173-.312.385-.447.518-.15.148-.306.309-.13.61.176.301.782 1.29 1.677 2.086.915.815 1.685 1.066 1.992 1.218.307.152.487.128.61-.01.122-.138.523-.61.663-.817.14-.207.28-.173.472-.102.193.072 1.222.576 1.43.68.208.104.346.152.397.239.051.087.051.503-.198 1.205z"/>
          </svg>
        </motion.button>
      </div>

    </section>
  );
}
