import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Download, FileText, Image as ImageIcon, CheckCircle2, ChevronLeft, ChevronRight, X, ArrowRight, UserCheck, Calendar as CalendarIcon } from 'lucide-react';
import { FEATURED_PRESS_KIT, MOCK_PRESS_KITS, PressKitArticle } from '../data/pressKitData';
import api from '../api';

export const RuangPersPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'gubernur' | 'wagub' | 'sekda'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<PressKitArticle | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pressKits, setPressKits] = useState<PressKitArticle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    async function loadPressKits() {
      setIsLoading(true);
      try {
        const res = await api.news.getPublicNews();
        if (isMounted) {
          if (res.success && res.data && res.data.length > 0) {
            const mapped: PressKitArticle[] = res.data.map((n) => ({
              id: n.id,
              title: n.title,
              author: n.author || 'Tim Humas Biro Adpim Sulteng',
              date: n.time || 'Baru saja',
              official: (n.category?.toLowerCase().includes('wagub')
                ? 'wagub'
                : n.category?.toLowerCase().includes('sekda')
                ? 'sekda'
                : 'gubernur') as any,
              summary: n.summary,
              image: n.image,
              hasDocx: Boolean(n.pressReleaseDoc || n.pressKitAvailable),
              hasZip: Boolean(n.highResPhotosZip || n.pressKitAvailable),
              docxFileName: n.pressReleaseDoc || `${n.title.slice(0, 30).replace(/[^a-zA-Z0-9]/g, '_')}_Rilis.docx`,
              zipFileName: n.highResPhotosZip || `${n.title.slice(0, 30).replace(/[^a-zA-Z0-9]/g, '_')}_Foto_HD.zip`,
              paragraphs: n.paragraphs || [n.summary],
            }));
            setPressKits(mapped);
          } else {
            setPressKits([FEATURED_PRESS_KIT, ...MOCK_PRESS_KITS]);
          }
        }
      } catch (err) {
        if (isMounted) {
          setPressKits([FEATURED_PRESS_KIT, ...MOCK_PRESS_KITS]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }
    loadPressKits();
    return () => {
      isMounted = false;
    };
  }, []);

  const tabs: { key: 'all' | 'gubernur' | 'wagub' | 'sekda'; label: string }[] = [
    { key: 'all', label: 'Semua' },
    { key: 'gubernur', label: 'Gubernur' },
    { key: 'wagub', label: 'Wagub' },
    { key: 'sekda', label: 'Sekda' },
  ];

  // Filter press kits based on tab and search query
  const filteredPressKits = pressKits.filter((item) => {
    const matchesTab = activeTab === 'all' || item.official === activeTab;
    const matchesQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesQuery;
  });

  // Latest matching news item is automatically set as the featured hero highlight
  const featuredArticle = filteredPressKits.length > 0 ? filteredPressKits[0] : null;
  const gridArticles = filteredPressKits.length > 0 ? filteredPressKits.slice(1) : [];

  const handleDownload = (fileName: string, article?: PressKitArticle | null, fileType: 'docx' | 'zip' = 'docx') => {
    try {
      if (fileType === 'docx') {
        const title = article?.title || fileName.replace(/\.docx$/i, '');
        const date = article?.date || new Date().toLocaleDateString('id-ID');
        const author = article?.author || 'Tim Humas Biro Adpim Sulteng';
        const summary = article?.summary || '';
        const paragraphsHtml = article?.paragraphs && article.paragraphs.length > 0
          ? article.paragraphs.map((p) => `<p style="margin-bottom: 14px; text-align: justify; text-indent: 30px; line-height: 1.6;">${p}</p>`).join('')
          : `<p style="margin-bottom: 14px; text-align: justify; text-indent: 30px; line-height: 1.6;">${summary}</p>`;

        const docxContent = `
          <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
          <head>
            <meta charset='utf-8'>
            <title>${title}</title>
            <style>
              body { font-family: 'Calibri', 'Arial', sans-serif; font-size: 11pt; color: #111827; margin: 40px; }
              h1 { font-size: 18pt; color: #142B1F; margin-bottom: 8px; font-weight: bold; }
              .meta { font-size: 9pt; color: #6B7280; font-weight: bold; text-transform: uppercase; margin-bottom: 20px; border-bottom: 2px solid #142B1F; padding-bottom: 8px; }
              .summary-box { font-style: italic; font-weight: bold; background-color: #F3F4F6; padding: 12px 16px; border-left: 4px solid #A75D42; margin-bottom: 24px; }
            </style>
          </head>
          <body>
            <h1>${title}</h1>
            <div class="meta">RILIS PERS RESMI BIRO ADPIM SULTENG &bull; ${date} &bull; OLEH: ${author}</div>
            ${summary ? `<div class="summary-box">${summary}</div>` : ''}
            <div>${paragraphsHtml}</div>
          </body>
          </html>
        `;

        const blob = new Blob(['\ufeff' + docxContent], { type: 'application/msword' });
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = fileName.toLowerCase().endsWith('.docx') || fileName.toLowerCase().endsWith('.doc')
          ? fileName
          : `${fileName}.docx`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);
      } else {
        if (article?.image && (article.image.startsWith('data:') || article.image.startsWith('http') || article.image.startsWith('/assets'))) {
          const link = document.createElement('a');
          link.href = article.image;
          const cleanName = fileName.replace(/\.zip$/i, '');
          link.download = `${cleanName}_Foto.jpg`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          const zipMetadata = `PEMERINTAH PROVINSI SULAWESI TENGAH\nBIRO ADMINISTRASI PIMPINAN\n\n` +
            `PAKET FOTO DOKUMENTASI MEDIA KIT (.ZIP)\n` +
            `Judul: ${article?.title || fileName}\n` +
            `Tanggal: ${article?.date || ''}\n` +
            `Penulis: ${article?.author || ''}\n\n` +
            `Seluruh aset foto dalam berkas ini merupakan hak cipta Biro Adpim Prov. Sulteng.`;
          const blob = new Blob([zipMetadata], { type: 'application/zip' });
          const downloadUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = downloadUrl;
          link.download = fileName.toLowerCase().endsWith('.zip') ? fileName : `${fileName}.zip`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(downloadUrl);
        }
      }

      setToastMessage(`Berkas ${fileName} berhasil diunduh!`);
    } catch (err) {
      console.error('Gagal mengunduh file:', err);
      setToastMessage(`Gagal mengunduh berkas ${fileName}`);
    }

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

        {/* Loading Skeleton state while fetching published press kits */}
        {isLoading ? (
          <div className="space-y-12 mb-16">
            {/* Featured Hero Skeleton */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-pulse">
              <div className="lg:col-span-6 h-64 sm:h-80 rounded-2xl bg-gray-200" />
              <div className="lg:col-span-6 space-y-4">
                <div className="h-4 w-32 bg-gray-200 rounded-full" />
                <div className="h-8 w-full bg-gray-200 rounded-xl" />
                <div className="h-8 w-3/4 bg-gray-200 rounded-xl" />
                <div className="h-16 w-full bg-gray-200 rounded-xl" />
                <div className="flex gap-3 pt-4">
                  <div className="h-10 w-36 bg-gray-200 rounded-full" />
                  <div className="h-10 w-36 bg-gray-200 rounded-full" />
                </div>
              </div>
            </div>

            {/* Grid Cards Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white rounded-2xl border border-gray-200/80 animate-pulse overflow-hidden">
                  <div className="h-48 bg-gray-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-20 bg-gray-200 rounded" />
                    <div className="h-5 w-full bg-gray-200 rounded" />
                    <div className="h-10 w-full bg-gray-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Featured Headline Press Kit Hero Card - Berita Terbaru Otomatis Highlight */}
            {featuredArticle && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-16 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden"
          >
            {/* Badge Highlight Berita Terbaru */}
            <div className="absolute top-4 right-4 z-10 bg-adpim-primary text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md">
              Highlight Berita Terbaru
            </div>

            {/* Left Photo */}
            <div
              onClick={() => setSelectedArticle(featuredArticle)}
              className="lg:col-span-6 h-64 sm:h-80 rounded-2xl overflow-hidden bg-gray-100 relative group cursor-pointer"
            >
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Right Details */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-widest text-adpim-primary">
                <span>{featuredArticle.date}</span>
                <span>•</span>
                <span className="text-gray-400 font-medium lowercase">oleh {featuredArticle.author}</span>
              </div>

              <h2
                onClick={() => setSelectedArticle(featuredArticle)}
                className="text-xl sm:text-3xl font-extrabold text-gray-900 leading-tight hover:text-adpim-primary transition-colors cursor-pointer"
              >
                {featuredArticle.title}
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {featuredArticle.summary}
              </p>

              {/* Action Buttons at Bottom of Featured Article */}
              <div className="pt-3 flex flex-wrap items-center gap-3 border-t border-gray-100">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleDownload(featuredArticle.docxFileName || 'Rilis_Pers.docx', featuredArticle, 'docx')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-adpim-primary hover:bg-adpim-primary-hover text-white text-xs font-bold shadow-sm transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>Unduh Rilis (.docx)</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleDownload(featuredArticle.zipFileName || 'Foto_HD.zip', featuredArticle, 'zip')}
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
        {gridArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {gridArticles.map((item, idx) => (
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
                        onClick={() => handleDownload(item.docxFileName || `${item.title}.docx`, item, 'docx')}
                        className="w-7 h-7 rounded-full bg-gray-100 hover:bg-adpim-primary hover:text-white text-gray-600 flex items-center justify-center transition-colors"
                        title="Unduh Naskah Rilis (.docx)"
                      >
                        <FileText className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {item.hasZip && (
                      <button
                        onClick={() => handleDownload(item.zipFileName || `${item.title}_Foto.zip`, item, 'zip')}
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
        ) : !featuredArticle ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200/80 mb-16">
            <p className="text-sm font-semibold text-gray-500">Tidak ada rilis pers yang cocok dengan pencarian Anda.</p>
          </div>
        ) : null}
          </>
        )}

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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl relative border border-gray-100 overflow-hidden my-auto"
            >
              {/* Sticky Header Bar */}
              <div className="flex items-center justify-between p-4 sm:px-8 sm:py-5 border-b border-gray-100 bg-white shrink-0 z-10">
                <div className="flex items-center gap-2 text-xs font-bold text-adpim-primary uppercase tracking-widest min-w-0 pr-4">
                  <span className="shrink-0">{selectedArticle.date}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-500 font-medium truncate">Ditulis oleh {selectedArticle.author}</span>
                </div>
                <button
                  onClick={() => setSelectedArticle(null)}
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
                  {selectedArticle.title}
                </h2>

                {/* Full Article Main Image */}
                <div className="rounded-2xl overflow-hidden bg-gray-100 shadow-sm max-h-[380px]">
                  <img
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    className="w-full h-full max-h-[380px] object-cover"
                  />
                </div>

                {/* Complete Multi-Paragraph News Content */}
                <div className="space-y-4 text-gray-700 leading-relaxed font-normal whitespace-pre-line border-b border-gray-100 pb-6">
                  {selectedArticle.paragraphs.map((para, index) => {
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

              {/* Sticky Footer Bar with Download Action Buttons */}
              <div className="p-4 sm:px-8 sm:py-5 border-t border-gray-100 bg-gray-50 shrink-0 z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                    Unduh Materi Rilis Pers Resmi
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Dokumen naskah siaran pers (.docx) & paket foto resolusi tinggi (.zip)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {selectedArticle.hasDocx && (
                    <button
                      onClick={() => handleDownload(selectedArticle.docxFileName || `${selectedArticle.title}.docx`, selectedArticle, 'docx')}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-adpim-primary text-white text-xs font-bold hover:bg-adpim-primary-hover shadow transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh Rilis (.docx)</span>
                    </button>
                  )}

                  {selectedArticle.hasZip && (
                    <button
                      onClick={() => handleDownload(selectedArticle.zipFileName || `${selectedArticle.title}_Foto.zip`, selectedArticle, 'zip')}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 text-white text-xs font-bold hover:bg-black transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh Foto (.zip)</span>
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="px-4 py-2 rounded-full bg-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-300 transition-colors"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

