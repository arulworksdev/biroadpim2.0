import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, FileArchive, X, Clock, UserCheck } from 'lucide-react';
import { MOCK_NEWS, NewsItem } from '../data/mockData';
import api from '../api';

interface NewsSectionProps {
  onOpenPressKit: (news: NewsItem) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ onOpenPressKit }) => {
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadNews() {
      setIsLoading(true);
      try {
        const res = await api.news.getPublicNews();
        if (isMounted) {
          if (res.success && res.data && res.data.length > 0) {
            setNewsList(res.data);
          } else {
            setNewsList(MOCK_NEWS);
          }
        }
      } catch (err) {
        if (isMounted) {
          setNewsList(MOCK_NEWS);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }
    loadNews();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="berita" className="py-24 bg-[#F9FAFB] relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
            >
              Berita & Rilis Kebijakan
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-2 text-sm sm:text-base text-gray-600 font-normal"
            >
              Pemberitaan terkini seputar aktivitas dan kebijakan pemerintah provinsi.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <a
              href="#berita"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300/80 bg-white text-xs font-semibold text-gray-700 hover:text-adpim-primary hover:border-adpim-primary shadow-sm hover:shadow transition-all duration-200"
            >
              <span>Lihat Semua Berita</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>

        {/* News Grid (3 Columns matching design reference) */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl border border-gray-200/80 animate-pulse overflow-hidden h-[380px]">
                <div className="h-56 bg-gray-200" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-24 bg-gray-200 rounded" />
                  <div className="h-5 w-full bg-gray-200 rounded" />
                  <div className="h-10 w-full bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsList.map((news, idx) => (
            <motion.article
              key={news.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => setSelectedNews(news)}
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden bg-gray-100">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Press Kit Badge if available */}
                {news.pressKitAvailable && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenPressKit(news);
                    }}
                    className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#17202A] text-white text-[10px] font-extrabold tracking-wider uppercase backdrop-blur-md shadow-md hover:bg-adpim-primary transition-colors"
                  >
                    PRESS KIT AVAILABLE
                  </button>
                )}
              </div>

              {/* Body Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Category & Time */}
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-3">
                    <span className="text-adpim-primary font-bold">{news.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {news.time}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-adpim-primary transition-colors line-clamp-2">
                    {news.title}
                  </h3>

                  {/* Summary */}
                  <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {news.summary}
                  </p>
                </div>

                {/* Action Footer Link for Citizens */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-adpim-primary hover:text-adpim-primary-hover inline-flex items-center gap-1 group/btn">
                    <span>Baca Berita Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </span>

                  {news.pressKitAvailable && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenPressKit(news);
                      }}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-adpim-primary hover:bg-gray-50 transition-colors"
                      title="Unduh Press Kit Media"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
      </div>

      {/* Full Article Reader Modal for Citizens */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl relative border border-gray-100 overflow-hidden my-auto"
            >
              {/* Sticky Header Bar */}
              <div className="flex items-center justify-between p-4 sm:px-8 sm:py-5 border-b border-gray-100 bg-white shrink-0 z-10">
                <div className="flex items-center gap-2 text-xs font-bold text-adpim-primary uppercase tracking-wider min-w-0 pr-4">
                  <span className="shrink-0">{selectedNews.category}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-500 font-medium shrink-0">{selectedNews.time}</span>
                  <span className="text-gray-300 hidden sm:inline">•</span>
                  <span className="text-gray-500 font-medium lowercase truncate hidden sm:inline">oleh {selectedNews.author}</span>
                </div>
                <button
                  onClick={() => setSelectedNews(null)}
                  className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors shrink-0"
                  title="Tutup Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content Body */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">
                {/* Title */}
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                  {selectedNews.title}
                </h2>

                {/* Full Article Main Image */}
                <div className="rounded-2xl overflow-hidden bg-gray-100 shadow-sm max-h-[380px]">
                  <img
                    src={selectedNews.image}
                    alt={selectedNews.title}
                    className="w-full h-full max-h-[380px] object-cover"
                  />
                </div>

                {/* Complete Multi-Paragraph Article Content */}
                <div className="space-y-4 text-gray-700 leading-relaxed font-normal whitespace-pre-line border-b border-gray-100 pb-6">
                  {selectedNews.paragraphs.map((para, index) => {
                    const lines = para.split('\n').filter((l) => l.trim().length > 0);
                    if (lines.length > 1) {
                      return (
                        <div key={index} className="space-y-4">
                          {lines.map((line, lIdx) => (
                            <p key={lIdx} className="leading-relaxed text-gray-700 text-justify">{line}</p>
                          ))}
                        </div>
                      );
                    }
                    return (
                      <p key={index} className="leading-relaxed text-gray-700 text-justify">{para}</p>
                    );
                  })}
                </div>
              </div>

              {/* Reader Action Footer */}
              <div className="flex items-center justify-between p-4 sm:px-8 sm:py-5 border-t border-gray-100 bg-gray-50 shrink-0 z-10">
                <button
                  onClick={() => setSelectedNews(null)}
                  className="px-6 py-2.5 rounded-full bg-gray-900 text-white text-xs font-bold hover:bg-gray-800 transition-colors shadow-sm"
                >
                  Tutup Bacaan
                </button>

                {selectedNews.pressKitAvailable && (
                  <button
                    onClick={() => {
                      const newsToPass = selectedNews;
                      setSelectedNews(null);
                      onOpenPressKit(newsToPass);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-adpim-primary text-white text-xs font-bold hover:bg-adpim-primary-hover transition-colors shadow"
                  >
                    <FileArchive className="w-4 h-4" />
                    <span>Akses Ruang Pers & Paket Media</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
