import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Scissors, Calendar, CheckCircle, Clock, Navigation } from 'lucide-react';
import { BUSINESS_INFO, getShopCurrentStatus } from '../data/barberData';

interface ContactBookingProps {
  onOpenBookingModal: () => void;
}

export const ContactBooking: React.FC<ContactBookingProps> = ({ onOpenBookingModal }) => {
  const status = getShopCurrentStatus();

  return (
    <section id="contact" className="py-24 bg-[#08080a] border-t border-[rgba(197,160,89,0.15)] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-b from-[#181920] to-[#121318] border border-amber-500/30 rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden gold-glow"
        >
          {/* Top Decorative Banner */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-400 uppercase tracking-widest mb-6">
            <Scissors className="w-4 h-4" /> A1 CUTZ Barber Shop
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-white tracking-wide uppercase">
            Ready for a <span className="gold-text-gradient">Fresh Cut?</span>
          </h2>

          <p className="mt-4 text-lg sm:text-xl text-zinc-300 max-w-2xl mx-auto font-medium">
            Book your next haircut or give us a call. Walk-ins are always welcome at Central Shopping Centre in Belmont.
          </p>

          {/* Today's Status Banner */}
          <div className="mt-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-300">
            <span className={`w-2.5 h-2.5 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-500'}`} />
            <span className="font-bold text-white">{status.text}</span>
            <span className="text-zinc-400">• {status.details}</span>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
            <a
              href={BUSINESS_INFO.phoneTel}
              className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 py-4 px-8 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-black font-extrabold text-base uppercase tracking-wider rounded-xl shadow-2xl hover:brightness-110 active:scale-98 transition-all gold-glow"
            >
              <Phone className="w-5 h-5 fill-current" />
              <span>CALL {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2.5 py-4 px-8 bg-zinc-900 hover:bg-zinc-800 text-white font-extrabold text-base uppercase tracking-wider rounded-xl border border-zinc-700 transition-all shadow-xl"
            >
              <Navigation className="w-5 h-5 text-amber-400" />
              <span>GET DIRECTIONS</span>
            </a>
          </div>

          {/* Convenience checklist */}
          <div className="mt-10 pt-8 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-zinc-400 text-center">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Open 7 Days A Week</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Shop 12/1 Central Shopping Centre</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Men & Kids Haircuts</span>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
