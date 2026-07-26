import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Download, FileText, Image as ImageIcon, CheckCircle2, ChevronLeft, ChevronRight, X, ArrowRight, UserCheck, Calendar as CalendarIcon } from 'lucide-react';
import { FEATURED_PRESS_KIT, MOCK_PRESS_KITS, PressKitArticle } from '../data/pressKitData';

export const RuangPersPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'gubernur' | 'wagub' | 'sekda'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<PressKitArticle | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const tabs: { key: 'all' | 'gubernur' | 'wagub' | 'sekda'; label: string }[] = [
    { key: 'all', label: 'Semua' },
    { key: 'gubernur', label: 'Gubernur' },
    { key: 'wagub', label: 'Wagub' },
    { key: 'sekda', label: 'Sekda' },
  ];

  // Filter press kits based on tab and search query
  const filteredPressKits = MOCK_PRESS_KITS.filter((item) => {
    const matchesTab = activeTab === 'all' || item.official === activeTab;
    const matchesQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesQuery;
  });

  const handleDownload = (fileName: string) => {
    setToastMessage(`Berkas ${fileName} berhasil diunduh!`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <div className="pt-28 pb-20 bg-[#F9FAFB] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Animated Download Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-24 right-4 z-50 bg-emerald-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-700/60"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span className="text-xs font-semibold">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight"
          >
            Ruang Pers & Media Kit
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-xs sm:text-sm text-gray-600 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Akses rilis pers resmi, berita kebijakan lengkap tulisan Admin Biro Adpim, dan unduhan aset media resolusi tinggi.
          </motion.p>

          {/* Search Bar Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 max-w-lg mx-auto relative"
          >
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari rilis pers atau topik..."
              className="w-full pl-11 pr-5 py-3 rounded-full bg-white border border-gray-200/90 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-adpim-primary focus:ring-2 focus:ring-adpim-primary/20 shadow-sm transition-all"
            />
          </motion.div>

          {/* Filter Tab Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-center gap-2 mt-6 flex-wrap"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-adpim-primary text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Featured Headline Press Kit Hero Card */}
        {searchQuery === '' && activeTab === 'all' && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-16 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Photo */}
            <div className="lg:col-span-6 h-64 sm:h-80 rounded-2xl overflow-hidden bg-gray-100 relative group">
              <img
                src={FEATURED_PRESS_KIT.image}
                alt={FEATURED_PRESS_KIT.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Right Details */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-widest text-adpim-primary">
                <span>{FEATURED_PRESS_KIT.date}</span>
                <span>•</span>
                <span className="text-gray-400 font-medium lowercase">oleh {FEATURED_PRESS_KIT.author}</span>
              </div>

              <h2
                onClick={() => setSelectedArticle(FEATURED_PRESS_KIT)}
                className="text-xl sm:text-3xl font-extrabold text-gray-900 leading-tight hover:text-adpim-primary transition-colors cursor-pointer"
              >
                {FEATURED_PRESS_KIT.title}
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {FEATURED_PRESS_KIT.summary}
              </p>

              {/* Action Buttons at Bottom of Featured Article */}
              <div className="pt-3 flex flex-wrap items-center gap-3 border-t border-gray-100">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleDownload(FEATURED_PRESS_KIT.docxFileName || 'Rilis_Pers.docx')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-adpim-primary hover:bg-adpim-primary-hover text-white text-xs font-bold shadow-sm transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>Unduh Rilis (.docx)</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleDownload(FEATURED_PRESS_KIT.zipFileName || 'Foto_HD.zip')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-adpim-primary text-adpim-primary hover:bg-adpim-primary/5 text-xs font-bold transition-all"
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>Unduh Foto (.zip)</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* 3x2 Grid Press Release Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {filteredPressKits.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail Photo */}
                <div
                  onClick={() => setSelectedArticle(item)}
                  className="h-48 overflow-hidden bg-gray-100 cursor-pointer relative"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 block mb-2">
                    {item.date}
                  </span>

                  <h3
                    onClick={() => setSelectedArticle(item)}
                    className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-adpim-primary transition-colors cursor-pointer"
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              {/* Action Circle Icon Buttons at Bottom */}
              <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedArticle(item)}
                  className="text-xs font-bold text-adpim-primary hover:text-adpim-primary-hover inline-flex items-center gap-1"
                >
                  <span>Baca Berita Lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  {item.hasDocx && (
                    <button
                      onClick={() => handleDownload(item.docxFileName || `${item.title}.docx`)}
                      className="w-7 h-7 rounded-full bg-gray-100 hover:bg-adpim-primary hover:text-white text-gray-600 flex items-center justify-center transition-colors"
                      title="Unduh Naskah Rilis (.docx)"
                    >
                      <FileText className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {item.hasZip && (
                    <button
                      onClick={() => handleDownload(item.zipFileName || `${item.title}_Foto.zip`)}
                      className="w-7 h-7 rounded-full bg-gray-100 hover:bg-adpim-primary hover:text-white text-gray-600 flex items-center justify-center transition-colors"
                      title="Unduh Paket Foto (.zip)"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-200 text-xs font-semibold text-gray-600">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="flex items-center gap-1.5 hover:text-adpim-primary transition-colors disabled:opacity-40"
            disabled={currentPage === 1}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(1)}
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                currentPage === 1
                  ? 'bg-adpim-primary text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              1
            </button>
            <button
              onClick={() => setCurrentPage(2)}
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                currentPage === 2
                  ? 'bg-adpim-primary text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              2
            </button>
            <button
              onClick={() => setCurrentPage(3)}
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                currentPage === 3
                  ? 'bg-adpim-primary text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              3
            </button>
            <span className="text-gray-400 px-1">...</span>
          </div>

          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="flex items-center gap-1.5 hover:text-adpim-primary transition-colors"
          >
            <span>Selanjutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Full Article Reader Modal with Download Buttons at Bottom */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-10 shadow-2xl relative border border-gray-100 my-8"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-6 right-6 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-adpim-primary uppercase tracking-widest mb-2">
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span className="text-gray-500 font-medium">Ditulis oleh {selectedArticle.author}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight mb-6">
                {selectedArticle.title}
              </h2>

              <div className="h-64 sm:h-96 rounded-2xl overflow-hidden mb-8 bg-gray-100 shadow-sm">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Complete Multi-Paragraph News Content Written By Admin */}
              <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed border-b border-gray-200 pb-8 mb-8">
                {selectedArticle.paragraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              {/* Download Buttons Section AT THE BOTTOM OF THE ARTICLE */}
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                    Unduh Materi Rilis Pers Resmi
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Dokumen naskah siaran pers (.docx) & paket foto resolusi tinggi (.zip)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {selectedArticle.hasDocx && (
                    <button
                      onClick={() => handleDownload(selectedArticle.docxFileName || `${selectedArticle.title}.docx`)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-adpim-primary text-white text-xs font-bold hover:bg-adpim-primary-hover shadow transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh Rilis (.docx)</span>
                    </button>
                  )}

                  {selectedArticle.hasZip && (
                    <button
                      onClick={() => handleDownload(selectedArticle.zipFileName || `${selectedArticle.title}_Foto.zip`)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gray-900 text-white text-xs font-bold hover:bg-black transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh Foto (.zip)</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
