import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, X, Clock, Calendar, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, OPENING_HOURS, getShopCurrentStatus } from '../data/barberData';

interface CallBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceName?: string;
}

export const CallBookingModal: React.FC<CallBookingModalProps> = ({
  isOpen,
  onClose,
  selectedServiceName
}) => {
  if (!isOpen) return null;

  const status = getShopCurrentStatus();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-lg bg-[#14151a] border border-amber-500/20 rounded-2xl shadow-2xl p-6 sm:p-8 text-zinc-100 z-10 overflow-hidden"
        >
          {/* Subtle gold gradient header glow */}
          <div className="absolute top-0 left-0 right-0 h-1 gold-bg-gradient" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-zinc-800/60 rounded-full transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-6 pt-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
              <Calendar className="w-3.5 h-3.5" /> Walk-Ins & Direct Phone Bookings
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading tracking-wide uppercase text-white">
              Book Your Visit at <span className="gold-text-gradient">{BUSINESS_INFO.name}</span>
            </h3>
            {selectedServiceName ? (
              <p className="mt-2 text-sm text-amber-300 font-medium bg-zinc-900/80 px-3 py-1.5 rounded-lg border border-zinc-800 inline-block">
                Selected Service: <span className="text-white font-bold">{selectedServiceName}</span>
              </p>
            ) : (
              <p className="mt-2 text-sm text-zinc-400">
                Quality cuts, sharp fades, beard trims and classic shaves.
              </p>
            )}
          </div>

          {/* Status Badge */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${status.isOpen ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
              </span>
              <div>
                <p className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Today's Status</p>
                <p className="text-sm font-bold text-white flex items-center gap-1.5">
                  {status.text} <span className="text-zinc-400 font-normal">({status.details})</span>
                </p>
              </div>
            </div>
            <Clock className="w-5 h-5 text-zinc-500 hidden sm:block" />
          </div>

          {/* Primary Action Buttons */}
          <div className="space-y-3 mb-6">
            <a
              href={BUSINESS_INFO.phoneTel}
              className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-black font-bold text-lg rounded-xl shadow-lg hover:brightness-110 active:scale-[0.99] transition-all gold-glow"
            >
              <Phone className="w-5 h-5 fill-current" />
              <span>CALL {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-3 py-3.5 px-6 bg-zinc-800/80 hover:bg-zinc-800 text-white font-semibold text-base rounded-xl border border-zinc-700/80 transition-colors"
            >
              <MapPin className="w-5 h-5 text-amber-400" />
              <span>GET DIRECTIONS (SHOP 12/1)</span>
            </a>
          </div>

          {/* Quick Info Checklist */}
          <div className="space-y-2 pt-4 border-t border-zinc-800 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>No online app required — call directly or drop in anytime.</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Central Shopping Centre, Shop 12/1 Singleton St, Belmont NSW</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Open 7 Days a week • Late trading Thursdays until 7:30 PM</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
