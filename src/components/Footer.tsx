import React from 'react';
import { Phone, MapPin, Scissors, ArrowUp, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, OPENING_HOURS } from '../data/barberData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-[rgba(197,160,89,0.15)] text-zinc-400 py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-black border border-amber-500/50 p-1 shadow-lg flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src="/src/assets/images/a1cutz_main_logo_1786334921454.jpg"
                  alt="A1 CUTZ BARBERSHOP Main Logo"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div>
                <span className="text-3xl font-heading font-extrabold tracking-wider text-white block">
                  A1 <span className="gold-text-gradient">CUTZ</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-amber-400/90 font-bold block -mt-1">
                  BARBERSHOP • EST MMXXIII
                </span>
              </div>
            </div>

            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Professional barbering for men and kids in Belmont, NSW. Fresh fades, scissor cuts, beard trims, and traditional shaves.
            </p>

            <div className="space-y-2 text-sm pt-2">
              <p className="flex items-start gap-2.5 text-zinc-300">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <span>Central Shopping Centre, Shop 12/1 Singleton St, Belmont NSW 2280</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={BUSINESS_INFO.phoneTel} className="text-white font-bold hover:text-amber-400 transition-colors">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider border-b border-zinc-800 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-semibold uppercase tracking-wider">
              <li>
                <a href="#hero" className="hover:text-amber-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">About A1 CUTZ</a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">Services</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-amber-400 transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-amber-400 transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#hours" className="hover:text-amber-400 transition-colors">Opening Hours</a>
              </li>
              <li>
                <a href="#location" className="hover:text-amber-400 transition-colors">Location & Map</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Opening Hours Summary */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider border-b border-zinc-800 pb-2">
              Opening Hours
            </h4>
            <div className="space-y-1.5 text-xs text-zinc-300">
              {OPENING_HOURS.map((oh) => (
                <div key={oh.day} className="flex justify-between items-center py-0.5">
                  <span className={oh.isLateNight ? 'text-amber-400 font-bold' : ''}>
                    {oh.day} {oh.isLateNight ? '(Late)' : ''}
                  </span>
                  <span className="text-zinc-400 font-mono">{oh.hours}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 A1 CUTZ. All rights reserved.</p>

          <p className="flex items-center gap-1 text-zinc-500">
            <span>Shop 12/1 Singleton St, Belmont NSW</span>
          </p>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-amber-500/40 transition-colors flex items-center gap-1"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="hidden sm:inline text-[10px] uppercase font-bold">Top</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
