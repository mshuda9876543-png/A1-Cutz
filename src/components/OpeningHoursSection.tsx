import React from 'react';
import { motion } from 'motion/react';
import { Clock, Calendar, CheckCircle, Sparkles, MapPin, Phone } from 'lucide-react';
import { OPENING_HOURS, getShopCurrentStatus, BUSINESS_INFO } from '../data/barberData';

export const OpeningHoursSection: React.FC = () => {
  const status = getShopCurrentStatus();

  // Get current day index in Sydney time
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = { timeZone: 'Australia/Sydney', weekday: 'short' };
  const weekdayStr = new Intl.DateTimeFormat('en-US', options).format(now);
  const dayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const currentDayIndex = dayMap[weekdayStr] ?? now.getDay();

  return (
    <section id="hours" className="py-24 bg-[#08080a] border-t border-b border-[rgba(197,160,89,0.15)] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Open 7 Days A Week
          </span>
          <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-wide uppercase mt-4">
            Opening <span className="gold-text-gradient">Hours</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-base">
            Drop in during operating hours or call ahead. Walk-ins are always welcome.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-[#14151a] border border-zinc-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Top Live Badge */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-900 border border-zinc-800 mb-8">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3.5 w-3.5">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${status.isOpen ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
              </span>
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Current Shop Status</p>
                <p className="text-base font-bold text-white flex items-center gap-2">
                  <span className={status.isOpen ? 'text-emerald-400' : 'text-amber-400'}>{status.text}</span>
                  <span className="text-zinc-400 font-normal">({status.details})</span>
                </p>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.phoneTel}
              className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              <span>CALL NOW</span>
            </a>
          </div>

          {/* Opening Hours Table */}
          <div className="space-y-3">
            {OPENING_HOURS.map((dayItem) => {
              const isToday = dayItem.dayIndex === currentDayIndex;

              return (
                <div
                  key={dayItem.day}
                  className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                    isToday
                      ? 'bg-amber-500/10 border-2 border-amber-500/60 shadow-lg'
                      : 'bg-zinc-900/60 border border-zinc-800/80 hover:bg-zinc-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${
                        isToday
                          ? 'bg-amber-400 ring-4 ring-amber-500/20'
                          : 'bg-zinc-700'
                      }`}
                    />
                    <span className={`font-heading text-lg tracking-wide uppercase ${isToday ? 'text-amber-300 font-bold' : 'text-white'}`}>
                      {dayItem.day}
                    </span>
                    {isToday && (
                      <span className="text-[10px] uppercase font-bold text-black bg-amber-400 px-2 py-0.5 rounded-md">
                        Today
                      </span>
                    )}
                    {dayItem.isLateNight && (
                      <span className="text-[10px] uppercase font-semibold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-md border border-amber-500/30 hidden sm:inline-block">
                        Late Night Trading
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className={`w-4 h-4 ${isToday ? 'text-amber-400' : 'text-zinc-500'}`} />
                    <span className={`text-sm sm:text-base font-semibold ${isToday ? 'text-white font-bold' : 'text-zinc-300'}`}>
                      {dayItem.hours}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer note */}
          <div className="mt-8 pt-6 border-t border-zinc-800 text-center text-xs text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-400" />
              Central Shopping Centre, Shop 12/1 Singleton St, Belmont NSW 2280
            </span>
            <span className="text-amber-400 font-semibold">
              Walk-Ins Welcome • Open 7 Days
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
