import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowDown } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] md:min-h-screen flex items-center justify-start pt-24 pb-16 overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero1.jpeg"
          alt="Kantor Gubernur Sulawesi Tengah"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.85] contrast-[1.05]"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/assets/hero.jpeg';
          }}
        />
        {/* Dark subtle gradient overlay to match reference image */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
      </div>

      {/* Content Container - Left Aligned Layout */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-left text-white flex flex-col items-start w-full">
        {/* Top Tag Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-white mb-6 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Portal Resmi Biro Adpim</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15] max-w-4xl drop-shadow-sm text-left"
        >
          Transformasi & Transparansi Sulawesi Tengah
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-gray-200 font-normal max-w-2xl leading-relaxed drop-shadow text-left"
        >
          Pusat informasi strategis kebijakan dan agenda pimpinan daerah. Menghadirkan layanan publik yang cepat, akurat, dan terbuka untuk publik.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 flex flex-col sm:flex-row items-start gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href="#agenda"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-adpim-primary hover:bg-adpim-primary-hover shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <Calendar className="w-4 h-4" />
            <span>Lihat Jadwal Hari Ini</span>
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/70 text-xs font-medium"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-white/80" />
        </motion.div>
      </motion.div>
    </section>
  );
};
