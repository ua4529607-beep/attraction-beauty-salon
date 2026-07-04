import { motion } from 'motion/react';
import { Award, Shield, Smile, Sparkles, Sliders, Users } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export default function WhyChooseUs() {
  const icons = [
    <Users className="w-5 h-5 text-luxury-gold" />,
    <Sparkles className="w-5 h-5 text-luxury-gold" />,
    <Award className="w-5 h-5 text-luxury-gold" />,
    <Shield className="w-5 h-5 text-luxury-gold" />,
    <Sliders className="w-5 h-5 text-luxury-gold" />,
    <Smile className="w-5 h-5 text-luxury-gold" />
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
            <span className="text-luxury-gold text-xs uppercase tracking-[0.3em] font-bold italic">
              DELIVERING ABSOLUTE PERFECTION
            </span>
            <div className="w-8 h-[1px] bg-luxury-gold"></div>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-charcoal font-normal tracking-tight">
            The Golden Standard of Care
          </h2>
        </div>

        {/* Why Choose Us Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-white border border-charcoal/5 shadow-md flex flex-col justify-between hover:shadow-xl hover:border-luxury-gold/30 transition-all duration-300 group"
            >
              <div className="space-y-4">
                {/* Floating Round Luxury Icon Container */}
                <div className="w-11 h-11 rounded-full bg-charcoal flex items-center justify-center shadow-md border border-luxury-gold/30 group-hover:bg-luxury-gold transition-colors">
                  <div className="group-hover:text-charcoal transition-colors">
                    {icons[idx]}
                  </div>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-charcoal font-medium group-hover:text-luxury-gold-dark transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-charcoal/60 leading-relaxed font-sans font-light">
                  {item.description}
                </p>
              </div>

              <div className="border-t border-charcoal/5 pt-4 mt-6">
                <span className="font-mono text-[10px] uppercase tracking-widest text-luxury-gold-dark font-semibold">
                  * CERTIFIED GOLD SEAL
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
