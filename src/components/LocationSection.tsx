import React from 'react';
import { MapPin, Phone, Navigation, Clock, Building, Compass, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/barberData';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-24 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Find Us Easily
          </span>
          <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-wide uppercase mt-4">
            Shop <span className="gold-text-gradient">Location</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-base">
            Located conveniently inside Central Shopping Centre in Belmont, NSW. Ample parking available.
          </p>
        </div>

        {/* Location Card & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Address Details & Actions */}
          <div className="lg:col-span-5 bg-[#14151a] border border-zinc-800 rounded-3xl p-7 sm:p-9 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-400 mb-6">
                <Building className="w-3.5 h-3.5" /> Central Shopping Centre
              </div>

              <h3 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-wide uppercase">
                {BUSINESS_INFO.name}
              </h3>

              <div className="mt-6 space-y-4 text-zinc-300 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase">Address</p>
                    <p className="text-zinc-300 mt-0.5">Central Shopping Centre</p>
                    <p className="text-zinc-400">Shop 12/1 Singleton St</p>
                    <p className="text-zinc-400">Belmont NSW 2280, Australia</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase">Phone / Bookings</p>
                    <a href={BUSINESS_INFO.phoneTel} className="text-amber-400 font-bold hover:underline text-base block mt-0.5">
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase">Operating Days</p>
                    <p className="text-zinc-400 mt-0.5">Open 7 Days • Late trading Thursday 'til 7:30pm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-zinc-800/80 space-y-3">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-lg hover:brightness-110 transition-all gold-glow"
              >
                <Navigation className="w-4 h-4 fill-current" />
                <span>GET DIRECTIONS</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <a
                href={BUSINESS_INFO.phoneTel}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-sm uppercase tracking-wider rounded-xl border border-zinc-700 transition-all"
              >
                <Phone className="w-4 h-4 text-amber-400 fill-current" />
                <span>CALL NOW ({BUSINESS_INFO.phoneDisplay})</span>
              </a>
            </div>
          </div>

          {/* Map Frame Container */}
          <div className="lg:col-span-7 bg-[#14151a] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative min-h-[380px] flex flex-col">
            <div className="p-4 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-400" /> Interactive Location Map
              </span>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="relative flex-1 w-full h-full min-h-[340px]">
              <iframe
                title="A1 CUTZ Barber Shop Location Belmont NSW"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                className="w-full h-full border-0 filter grayscale brightness-90 contrast-125"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
