import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Scissors, 
  Sparkles, 
  Zap, 
  UserCheck, 
  Waves, 
  Eye, 
  Sliders, 
  TrendingUp, 
  Maximize2, 
  Disc, 
  Flame, 
  ScissorsLineDashed, 
  Slice, 
  Smile, 
  Shield, 
  Palette,
  Phone,
  Search,
  Calendar,
  Star
} from 'lucide-react';
import { SERVICES, ServiceItem, BUSINESS_INFO, MENU_PRICING_BOARD, MENU_FOOTNOTE } from '../data/barberData';

interface ServicesProps {
  onOpenBookingModal: (serviceName?: string) => void;
}

// Icon mapping helper
const getServiceIcon = (iconName: string) => {
  const iconProps = { className: "w-6 h-6 text-amber-400" };
  switch (iconName) {
    case 'Palette': return <Palette {...iconProps} />;
    case 'Sparkles': return <Sparkles {...iconProps} />;
    case 'Scissors': return <Scissors {...iconProps} />;
    case 'Zap': return <Zap {...iconProps} />;
    case 'UserCheck': return <UserCheck {...iconProps} />;
    case 'Waves': return <Waves {...iconProps} />;
    case 'Eye': return <Eye {...iconProps} />;
    case 'Sliders': return <Sliders {...iconProps} />;
    case 'TrendingUp': return <TrendingUp {...iconProps} />;
    case 'Maximize2': return <Maximize2 {...iconProps} />;
    case 'Disc': return <Disc {...iconProps} />;
    case 'Flame': return <Flame {...iconProps} />;
    case 'ScissorsLineDashed': return <ScissorsLineDashed {...iconProps} />;
    case 'Slice': return <Slice {...iconProps} />;
    case 'Smile': return <Smile {...iconProps} />;
    case 'Shield': return <Shield {...iconProps} />;
    default: return <Scissors {...iconProps} />;
  }
};

export const Services: React.FC<ServicesProps> = ({ onOpenBookingModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Haircuts & Fades', 'Beard & Shaving', 'Kids & Seniors', 'Styling & Grooming'];

  const filteredServices = SERVICES.filter(service => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-24 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Transparent Pricing & Quality Grooming
          </span>
          <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-wide uppercase mt-4">
            Services & <span className="gold-text-gradient">Price Menu</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-base sm:text-lg">
            Fair prices, master craftsmanship. Check our official in-shop menu board below or browse individual services.
          </p>
        </div>

        {/* Official Shop Price Board Replicated from In-Store Display Photo */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 max-w-2xl mx-auto relative group"
        >
          {/* Subtle Outer Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 via-yellow-600/30 to-amber-500/20 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />
          
          <div className="relative bg-[#0d0d10] border-2 border-amber-500/40 rounded-3xl p-6 sm:p-10 text-zinc-100 shadow-2xl overflow-hidden">
            
            {/* Header Badge & Crest */}
            <div className="text-center pb-6 border-b border-zinc-800">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-black/80 border border-amber-500/50 flex items-center justify-center p-2 shadow-inner">
                <div className="w-full h-full rounded-full border border-amber-500/30 flex items-center justify-center bg-gradient-to-b from-amber-500/20 to-transparent">
                  <Scissors className="w-6 h-6 text-amber-400" />
                </div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white tracking-wider uppercase">
                A1 CUTZ <span className="text-amber-400">PRICE MENU</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-1 uppercase tracking-widest font-semibold">
                Central Shopping Centre • Belmont NSW
              </p>
            </div>

            {/* Menu Items List */}
            <div className="py-6 space-y-3">
              {MENU_PRICING_BOARD.map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-zinc-800/50 transition-colors border-b border-zinc-800/40 last:border-0"
                >
                  <span className="text-base sm:text-lg font-heading font-bold text-zinc-100 tracking-wide">
                    {item.name}
                  </span>
                  <span className="text-xl sm:text-2xl font-heading font-extrabold text-amber-400">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>

            {/* Footnote */}
            <div className="pt-4 border-t border-zinc-800 text-center">
              <span className="inline-block px-4 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs font-extrabold text-amber-300 tracking-wider uppercase">
                {MENU_FOOTNOTE}
              </span>
            </div>

          </div>
        </motion.div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 max-w-5xl mx-auto bg-zinc-900/70 p-3 rounded-2xl border border-zinc-800">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 w-full md:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold tracking-wider transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-black shadow-md font-extrabold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/60"
            />
          </div>
        </div>

        {/* Count Indicator */}
        <div className="text-xs text-zinc-500 text-right mb-4 max-w-5xl mx-auto px-1">
          Showing <span className="text-amber-400 font-bold">{filteredServices.length}</span> of {SERVICES.length} Services
        </div>

        {/* Services Grid displaying all services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl mx-auto">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (index % 6) * 0.05 }}
              className="group relative bg-[#14151a] border border-zinc-800 hover:border-amber-500/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-amber-500/5 hover:-translate-y-1"
            >
              {service.popular && (
                <div className="absolute -top-3 right-4 bg-amber-500 text-black text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  <span>Popular</span>
                </div>
              )}

              {/* Card top */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-amber-500/40 flex items-center justify-center transition-colors shadow-inner">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-heading font-extrabold text-amber-400 block">
                      {service.price}
                    </span>
                    <span className="text-[10px] uppercase font-semibold text-zinc-500">
                      {service.category}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wide group-hover:text-amber-300 transition-colors">
                  {service.name}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed min-h-[40px]">
                  "{service.description}"
                </p>

                {service.note && (
                  <p className="mt-2 text-[11px] font-semibold text-amber-400/90 italic">
                    {service.note}
                  </p>
                )}
              </div>

              {/* Card bottom buttons */}
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                <span className="text-xs text-zinc-400 font-medium">
                  Walk-in or Book
                </span>

                <button
                  onClick={() => onOpenBookingModal(service.name)}
                  className="px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-amber-500 text-amber-400 hover:text-black font-bold text-xs uppercase tracking-wider border border-amber-500/30 hover:border-amber-500 transition-all flex items-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Now</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty state if search yields no results */}
        {filteredServices.length === 0 && (
          <div className="text-center py-12 bg-zinc-900/50 rounded-2xl border border-zinc-800 max-w-md mx-auto">
            <p className="text-zinc-400 text-sm">No service matching "{searchQuery}"</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-3 px-4 py-2 text-xs font-bold text-amber-400 underline"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="mt-16 text-center bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-zinc-900 border border-amber-500/20 rounded-2xl p-8 max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
          
          <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white uppercase tracking-wide">
            Ready for a Fresh Fade or Crisp Shave?
          </h3>
          <p className="text-zinc-400 text-sm mt-2 max-w-xl mx-auto">
            Give us a call or drop by Shop 12/1 in Central Shopping Centre, Belmont NSW. Walk-ins are always welcome!
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenBookingModal()}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-sm uppercase rounded-xl shadow-lg hover:brightness-110 transition-all gold-glow"
            >
              BOOK YOUR CUT
            </button>

            <a
              href={BUSINESS_INFO.phoneTel}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-sm uppercase rounded-xl border border-zinc-700 transition-all"
            >
              <Phone className="w-4 h-4 text-amber-400 fill-current" />
              <span>CALL {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
