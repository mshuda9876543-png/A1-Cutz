import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Scissors, Calendar, Clock, Star, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, getShopCurrentStatus } from '../data/barberData';

interface HeroProps {
  onOpenBookingModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBookingModal }) => {
  const status = getShopCurrentStatus();

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Hero Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_bg_1786333630769.jpg"
          alt="A1 CUTZ Luxury Barber Shop Interior Belmont NSW"
          className="w-full h-full object-cover object-center scale-105 transform filter brightness-90"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to ensure text visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/60 to-transparent" />
      </div>

      {/* Decorative Gold Accent Radial Ambient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-8">
        
        {/* Decorative Gold Accent Line */}
        <div className="w-16 h-1 gold-bg mx-auto mb-6 rounded-full" />

        {/* Location Indicator & Live Status */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 py-2 rounded-full bg-black/80 border border-amber-500/30 text-xs font-semibold text-zinc-300 backdrop-blur-md mb-6 shadow-lg"
        >
          <span className="flex items-center gap-1.5 text-amber-400">
            <MapPin className="w-3.5 h-3.5" />
            <span className="text-white font-bold">Central Shopping Centre</span>
            <span className="text-zinc-400">• Belmont NSW</span>
          </span>
          <span className="hidden sm:inline text-zinc-600">|</span>
          <span className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-500'}`} />
            <span className={status.isOpen ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
              {status.text}
            </span>
          </span>
        </motion.div>

        {/* Main Official Logo Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex justify-center"
        >
          <div className="relative group">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500/30 via-yellow-400/40 to-amber-500/30 rounded-3xl blur-md group-hover:opacity-100 transition duration-500" />
            <div className="relative w-36 sm:w-44 md:w-52 h-36 sm:h-44 md:h-52 bg-black border-2 border-amber-500/60 rounded-2xl p-2 shadow-2xl flex items-center justify-center overflow-hidden">
              <img
                src="/src/assets/images/a1cutz_main_logo_1786334921454.jpg"
                alt="A1 CUTZ BARBERSHOP Official Crest Logo EST MMXXIII"
                className="w-full h-full object-contain rounded-xl transform group-hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-extrabold tracking-tight text-white uppercase drop-shadow-2xl">
            A1 <span className="gold-text-gradient">CUTZ</span> <span className="text-2xl sm:text-4xl md:text-5xl block text-amber-400 mt-1 font-semibold tracking-widest">BARBERSHOP</span>
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-2xl sm:text-3xl md:text-4xl font-heading tracking-wide uppercase text-amber-200/90 font-bold max-w-3xl mx-auto"
        >
          Sharp Cuts. Clean Fades. Fresh Every Time.
        </motion.p>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-3 text-base sm:text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          {BUSINESS_INFO.supportingText}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <button
            onClick={onOpenBookingModal}
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2.5 py-4 px-8 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-black font-extrabold text-base uppercase tracking-wider rounded-xl shadow-2xl hover:brightness-110 active:scale-98 transition-all gold-glow"
          >
            <Calendar className="w-5 h-5 fill-current" />
            <span>BOOK NOW</span>
          </button>

          <a
            href={BUSINESS_INFO.phoneTel}
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2.5 py-4 px-8 bg-zinc-900/90 hover:bg-zinc-800 text-white font-extrabold text-base uppercase tracking-wider rounded-xl border border-amber-500/40 hover:border-amber-400 transition-all shadow-xl"
          >
            <Phone className="w-5 h-5 text-amber-400 fill-current" />
            <span>CALL {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </motion.div>

        {/* Quick Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto text-left"
        >
          <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Scissors className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase">Walk-Ins Welcome</p>
              <p className="text-[11px] text-zinc-400">No appointment needed</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase">Open 7 Days</p>
              <p className="text-[11px] text-zinc-400">Thu open late 'til 7:30pm</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase">Central Location</p>
              <p className="text-[11px] text-zinc-400">Shop 12/1 Singleton St</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase">Men & Kids</p>
              <p className="text-[11px] text-zinc-400">All ages & hair styles</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
