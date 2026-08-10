import React from 'react';
import { Phone, Calendar, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/barberData';

interface StickyMobileBarProps {
  onOpenBookingModal: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onOpenBookingModal }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#101116]/95 backdrop-blur-md border-t border-amber-500/30 p-3 shadow-2xl">
      <div className="max-w-md mx-auto grid grid-cols-2 gap-2.5">
        
        {/* Call Button */}
        <a
          href={BUSINESS_INFO.phoneTel}
          className="flex items-center justify-center gap-2 py-3 px-4 bg-zinc-900 hover:bg-zinc-800 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl border border-amber-500/40 active:scale-98 transition-all"
        >
          <Phone className="w-4 h-4 text-amber-400 fill-current" />
          <span>CALL</span>
        </a>

        {/* Book Now Button */}
        <button
          onClick={onOpenBookingModal}
          className="flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg gold-glow active:scale-98 transition-all"
        >
          <Calendar className="w-4 h-4 fill-current" />
          <span>BOOK NOW</span>
        </button>

      </div>
    </div>
  );
};
