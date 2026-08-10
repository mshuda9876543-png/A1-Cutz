import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Scissors, Eye } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/barberData';

export const Gallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Shop Vibe'];

  const filteredItems = GALLERY_ITEMS.filter(item => 
    activeTab === 'All' || item.category === activeTab
  );

  return (
    <section id="gallery" className="py-24 bg-[#08080a] border-t border-b border-[rgba(197,160,89,0.15)] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Craftsmanship & Atmosphere
          </span>
          <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-wide uppercase mt-4">
            A1 CUTZ <span className="gold-text-gradient">Gallery</span>
          </h2>
          <p className="mt-3 text-zinc-400 text-base">
            Take a look at our fresh fades, beard sculpting, straight razor shaving and barber shop atmosphere in Belmont.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase font-extrabold tracking-wider transition-all ${
                activeTab === category
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid / Showcase */}
        <div className="flex justify-center max-w-2xl mx-auto">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              onClick={() => setSelectedImage(item)}
              className="group relative rounded-3xl overflow-hidden bg-zinc-900 border-2 border-amber-500/40 cursor-pointer shadow-2xl max-w-xl w-full"
            >
              <div className="aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={item.imageUrl}
                  alt={item.altText}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95 group-hover:brightness-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold bg-amber-500/20 px-2.5 py-1 rounded-md self-start mb-2 border border-amber-500/30">
                  {item.category}
                </span>
                <h4 className="text-xl font-heading font-bold text-white uppercase tracking-wide">
                  {item.title}
                </h4>
                <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold mt-1">
                  <Maximize2 className="w-4 h-4 text-amber-400" />
                  <span>Click to expand high-res photo</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note regarding shop photos */}
        <p className="mt-8 text-center text-xs text-zinc-500">
          Official photos of A1 CUTZ Barbershop • Shop 12/1 Central Shopping Centre, Belmont NSW.
        </p>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl w-full bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-2.5 bg-black/70 text-white rounded-full hover:bg-amber-500 hover:text-black transition-colors"
                aria-label="Close image preview"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-h-[80vh] overflow-hidden flex items-center justify-center bg-black">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.altText}
                  className="w-full h-full max-h-[75vh] object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 bg-[#14151a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-zinc-800">
                <div>
                  <span className="text-xs uppercase font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
                    {selectedImage.category}
                  </span>
                  <h3 className="text-xl font-heading font-bold text-white uppercase mt-2">
                    {selectedImage.title}
                  </h3>
                </div>

                <a
                  href="tel:0423655030"
                  className="px-5 py-2.5 bg-amber-500 text-black font-bold text-xs uppercase tracking-wider rounded-xl hover:brightness-110"
                >
                  Book This Cut
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
