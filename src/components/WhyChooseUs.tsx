import React from 'react';
import { motion } from 'motion/react';
import { Scissors, Users, MapPin, Clock } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/barberData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scissors': return <Scissors className="w-8 h-8 text-amber-400" />;
      case 'Users': return <Users className="w-8 h-8 text-amber-400" />;
      case 'MapPin': return <MapPin className="w-8 h-8 text-amber-400" />;
      case 'Clock': return <Clock className="w-8 h-8 text-amber-400" />;
      default: return <Scissors className="w-8 h-8 text-amber-400" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Why Visit Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-wide uppercase mt-4">
            Why Choose <span className="gold-text-gradient">A1 CUTZ</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-base">
            Simple, reliable, and high-quality barbering for the Belmont community.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-[#14151a] border border-zinc-800 hover:border-amber-500/40 rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 group-hover:border-amber-500/30 flex items-center justify-center mb-6 transition-colors shadow-lg">
                  {getIcon(item.iconName)}
                </div>

                <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wide group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-[11px] uppercase font-semibold text-zinc-500">
                <span>A1 CUTZ BELMONT</span>
                <span className="text-amber-400">✓</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
