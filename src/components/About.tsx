import React from 'react';
import { motion } from 'motion/react';
import { Scissors, ShieldCheck, HeartHandshake, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/barberData';

interface AboutProps {
  onOpenBookingModal: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBookingModal }) => {
  return (
    <section id="about" className="py-20 bg-[#08080a] relative overflow-hidden border-t border-b border-[rgba(197,160,89,0.15)]">
      {/* Background Accent Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#1f2026_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Barber Card Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl group">
              <img
                src="/src/assets/images/barber_fade_1786333651980.jpg"
                alt="A1 CUTZ Precision Barbering Belmont"
                className="w-full h-[420px] object-cover object-center group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-zinc-900/90 border border-amber-500/30 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                    <Scissors className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-heading font-bold text-white uppercase">A1 CUTZ Belmont</p>
                    <p className="text-xs text-zinc-400">Shop 12/1 Central Shopping Centre</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Gold Border Accent */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-amber-500/20 rounded-2xl -z-10 hidden sm:block" />
          </motion.div>

          {/* Copy Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                About The Barber Shop
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-wide uppercase mt-3">
                Your Local Barber in <span className="gold-text-gradient">Belmont</span>
              </h2>
            </div>

            <blockquote className="text-lg sm:text-xl text-zinc-200 leading-relaxed font-serif-heading italic pl-4 border-l-2 border-amber-500/80 bg-zinc-900/50 py-3 rounded-r-xl">
              "At A1 CUTZ, we keep things simple — quality cuts, sharp fades, clean finishes and professional grooming. Whether you need a fresh fade, classic scissor cut, beard trim or a hot towel shave, our goal is to make every visit a great one."
            </blockquote>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Conveniently located inside Central Shopping Centre in Belmont, NSW, A1 CUTZ provides top-notch barbering services for men and kids of all ages. Drop in for your routine trim or treat yourself to a traditional straight razor hot towel shave.
            </p>

            {/* Feature Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase">Precision Grooming</h4>
                  <p className="text-xs text-zinc-400">Attention to detail on every hairline and blend.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                <HeartHandshake className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white uppercase">Friendly Local Service</h4>
                  <p className="text-xs text-zinc-400">Welcoming atmosphere for men and kids.</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBookingModal}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg gold-glow"
              >
                Book Your Visit
              </button>

              <a
                href={BUSINESS_INFO.phoneTel}
                className="flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-zinc-700 transition-all"
              >
                <Phone className="w-4 h-4 text-amber-400 fill-current" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
