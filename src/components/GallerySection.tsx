import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Maximize2, X, Image as ImageIcon } from 'lucide-react';
import { MOCK_GALLERY, GalleryItem } from '../data/mockData';
import api from '../api';

export const GallerySection: React.FC = () => {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(MOCK_GALLERY);
  const [activeMedia, setActiveMedia] = useState<GalleryItem | null>(null);

  useEffect(() => {
    async function loadGallery() {
      const res = await api.gallery.getPublicGallery();
      if (res.success && res.data && res.data.length > 0) {
        setGalleryItems(res.data);
      }
    }
    loadGallery();
  }, []);

  // Group items to match the exact visual layout from reference image
  const tallItem = galleryItems[0] || MOCK_GALLERY[0];
  const rightItems = galleryItems.slice(1);

  return (
    <section id="galeri" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            Dokumentasi Aksi
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-sm sm:text-base text-gray-600 font-normal"
          >
            Galeri visual kegiatan dan program kerja pimpinan daerah.
          </motion.p>
        </div>

        {/* Asymmetric Frameless Grid Matching Design Reference */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Left Column - Large Tall Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 h-[480px] md:h-full relative group rounded-2xl overflow-hidden cursor-pointer shadow-sm border border-gray-100"
            onClick={() => setActiveMedia(tallItem)}
          >
            <img
              src={tallItem.image}
              alt={tallItem.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <span className="text-[10px] font-extrabold tracking-wider uppercase bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-white border border-white/20 mb-2 inline-block">
                {tallItem.category}
              </span>
              <h3 className="text-lg font-bold leading-snug line-clamp-2">{tallItem.title}</h3>
            </div>
            <div className="absolute top-4 right-4 p-2.5 rounded-full bg-black/40 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Right Column - Stack of 3 Cards */}
          <div className="md:col-span-7 flex flex-col gap-5">
            {rightItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                onClick={() => setActiveMedia(item)}
                className="relative h-44 sm:h-48 rounded-2xl overflow-hidden cursor-pointer shadow-sm border border-gray-100 group"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* If video item show Play Button Overlay */}
                {item.isVideo && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-md border border-white/50 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold tracking-wider uppercase bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-white border border-white/20 mb-1.5 inline-block">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold leading-snug line-clamp-1">{item.title}</h3>
                  </div>
                  <div className="p-2 rounded-full bg-black/40 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-14 text-center">
          <button
            onClick={() => setActiveMedia(MOCK_GALLERY[0])}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-gray-300 bg-white text-xs font-bold text-gray-800 hover:text-adpim-primary hover:border-adpim-primary shadow-sm hover:shadow transition-all duration-200"
          >
            <span>Lihat Galeri Lebih Banyak</span>
          </button>
        </div>
      </div>

      {/* Lightbox / Media Viewer Modal */}
      <AnimatePresence>
        {activeMedia && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl w-full flex flex-col items-center"
            >
              <button
                onClick={() => setActiveMedia(null)}
                className="absolute -top-12 right-0 p-2 rounded-full text-white/80 hover:text-white bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="w-full h-[60vh] sm:h-[75vh] rounded-2xl overflow-hidden bg-black flex items-center justify-center relative shadow-2xl border border-white/10">
                <img
                  src={activeMedia.image}
                  alt={activeMedia.title}
                  className="max-w-full max-h-full object-contain"
                />
                {activeMedia.isVideo && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="w-16 h-16 rounded-full bg-adpim-primary text-white flex items-center justify-center shadow-2xl">
                      <Play className="w-8 h-8 fill-white ml-1" />
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 text-center text-white">
                <span className="text-xs font-bold text-adpim-primary uppercase tracking-widest block mb-1">
                  {activeMedia.category}
                </span>
                <h3 className="text-lg font-bold">{activeMedia.title}</h3>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
