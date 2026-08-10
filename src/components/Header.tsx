import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Menu, X, Scissors, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO, getShopCurrentStatus } from '../data/barberData';

interface HeaderProps {
  onOpenBookingModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBookingModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const status = getShopCurrentStatus();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Why A1', href: '#why-us' },
    { name: 'Hours', href: '#hours' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0d0e12]/95 backdrop-blur-md py-3 border-b border-zinc-800/80 shadow-xl'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-black border border-amber-500/50 p-1 group-hover:border-amber-400 transition-all shadow-lg flex items-center justify-center overflow-hidden gold-glow">
              <img
                src="/src/assets/images/a1cutz_main_logo_1786334921454.jpg"
                alt="A1 CUTZ BARBERSHOP Main Logo"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-heading font-extrabold tracking-wider text-white group-hover:text-amber-400 transition-colors">
                A1 <span className="gold-text-gradient">CUTZ</span>
              </span>
              <p className="text-[10px] uppercase tracking-widest text-amber-400/90 font-bold -mt-1 hidden sm:block">
                BARBERSHOP • EST MMXXIII
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-wider font-semibold text-zinc-300 hover:text-amber-400 transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Header Actions */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Live Status Badge */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-xs">
              <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-500'}`} />
              <span className="font-semibold text-zinc-200">{status.text}</span>
            </div>

            {/* Call Button */}
            <a
              href={BUSINESS_INFO.phoneTel}
              className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-amber-400 font-bold text-xs uppercase tracking-wider rounded-lg border border-amber-500/40 hover:border-amber-400 transition-all"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            {/* Book Now Button */}
            <button
              onClick={onOpenBookingModal}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold text-xs uppercase tracking-wider rounded-lg hover:brightness-110 transition-all gold-glow"
            >
              <span>Book Now</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenBookingModal}
              className="sm:hidden px-3 py-1.5 bg-amber-500 text-black font-bold text-xs uppercase rounded-md"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 rounded-lg"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#111216] border-b border-zinc-800 px-4 pt-4 pb-6 mt-3 space-y-3 animate-fadeIn">
          {/* Status Indicator */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900 border border-zinc-800 mb-4">
            <div className="flex items-center gap-2 text-xs">
              <span className={`w-2.5 h-2.5 rounded-full ${status.isOpen ? 'bg-emerald-400' : 'bg-amber-500'}`} />
              <span className="font-bold text-white">{status.text}</span>
              <span className="text-zinc-400">• {status.details}</span>
            </div>
          </div>

          {/* Nav List */}
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/60 hover:bg-zinc-800 text-sm font-semibold text-zinc-200 hover:text-amber-400 transition-colors"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-zinc-500" />
              </a>
            ))}
          </div>

          {/* Mobile Action Buttons */}
          <div className="pt-3 space-y-2">
            <a
              href={BUSINESS_INFO.phoneTel}
              className="w-full flex items-center justify-center gap-2.5 py-3 px-4 bg-amber-500 text-black font-bold text-sm uppercase rounded-xl"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>CALL {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-zinc-900 text-zinc-300 font-semibold text-xs uppercase rounded-xl border border-zinc-800"
            >
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
