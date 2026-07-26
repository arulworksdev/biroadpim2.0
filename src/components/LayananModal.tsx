import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, Image, FileText, Download, Eye, ExternalLink, Calendar, Search, Sparkles, UserCheck } from 'lucide-react';
import api, { FotoResmiItem, PidatoItem } from '../api';
import { MOCK_GALLERY } from '../data/mockData';

export type LayananTab = 'foto-resmi' | 'foto-kegiatan' | 'pidato-pimpinan';

interface LayananModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LayananTab;
}

export const LayananModal: React.FC<LayananModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'foto-resmi',
}) => {
  const [activeTab, setActiveTab] = useState<LayananTab>(initialTab);
  const [selectedPidato, setSelectedPidato] = useState<PidatoItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Dynamic Data
  const [fotoResmiList, setFotoResmiList] = useState<FotoResmiItem[]>([]);
  const [pidatoList, setPidatoList] = useState<PidatoItem[]>([]);

  useEffect(() => {
    async function loadData() {
      const [fotoRes, pidRes] = await Promise.all([
        api.layanan.getFotoResmi(),
        api.layanan.getPidato(),
      ]);

      if (fotoRes.success && fotoRes.data) setFotoResmiList(fotoRes.data);
      if (pidRes.success && pidRes.data) setPidatoList(pidRes.data);
    }

    if (isOpen) {
      setActiveTab(initialTab);
      setSelectedPidato(null);
      loadData();
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const filteredPidato = pidatoList.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.event.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]"
        >
          {/* Modal Header */}
          <div className="bg-gradient-to-r from-[#1A3628] to-[#2D5A44] text-white px-6 py-5 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20">
                <Camera className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight">Layanan Komunikasi & Dokumentasi Pimpinan</h2>
                <p className="text-xs text-emerald-100/80">
                  Layanan Resmi Foto Pimpinan, Liputan Kegiatan & Naskah Pidato
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Tutup Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="bg-gray-50/80 border-b border-gray-200 px-6 pt-3 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('foto-resmi')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl transition-all flex items-center gap-2 border-b-2 -mb-[1px] ${
                activeTab === 'foto-resmi'
                  ? 'bg-white text-adpim-primary border-adpim-primary shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 border-transparent'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Foto Resmi Pimpinan</span>
            </button>

            <button
              onClick={() => setActiveTab('foto-kegiatan')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl transition-all flex items-center gap-2 border-b-2 -mb-[1px] ${
                activeTab === 'foto-kegiatan'
                  ? 'bg-white text-adpim-primary border-adpim-primary shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 border-transparent'
              }`}
            >
              <Image className="w-4 h-4" />
              <span>Foto Kegiatan Pimpinan</span>
            </button>

            <button
              onClick={() => setActiveTab('pidato-pimpinan')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl transition-all flex items-center gap-2 border-b-2 -mb-[1px] ${
                activeTab === 'pidato-pimpinan'
                  ? 'bg-white text-adpim-primary border-adpim-primary shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 border-transparent'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Pidato Pimpinan</span>
            </button>
          </div>

          {/* Modal Content Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            {/* 1. FOTO RESMI PIMPINAN */}
            {activeTab === 'foto-resmi' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Ketentuan Penggunaan Foto Resmi:</span> Foto resmi ini ditujukan bagi instansi pemerintah, media massa, dan masyarakat umum untuk keperluan publikasi resmi, tata tempat, dan bingkai baliho pimpinan.
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {fotoResmiList.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div className="h-64 bg-gray-100 relative overflow-hidden group">
                        <img
                          src={item.fotoUrl}
                          alt={item.nama}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2 right-2 bg-emerald-700/80 text-white text-[10px] px-2 py-0.5 rounded font-bold backdrop-blur-sm">
                          {item.resolusi}
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <span className="text-[10px] font-bold text-adpim-primary uppercase tracking-wider">
                            {item.jabatan}
                          </span>
                          <h4 className="font-bold text-sm text-gray-900 mt-0.5">
                            {item.nama}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">{item.busana}</p>
                        </div>

                        <div className="pt-2 space-y-1.5 border-t border-gray-100">
                          <a
                            href={item.fotoUrl}
                            download={`Foto_Resmi_${item.nama.replace(/\s+/g, '_')}.jpeg`}
                            className="w-full py-2 bg-adpim-primary hover:bg-adpim-primary-hover text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Unduh High-Res (JPG)</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 2. FOTO KEGIATAN PIMPINAN */}
            {activeTab === 'foto-kegiatan' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-base text-gray-900">Dokumentasi Liputan Kegiatan Pimpinan</h3>
                    <p className="text-xs text-gray-500">
                      Koleksi album foto liputan acara, kunjungan kerja, dan audiensi pimpinan daerah.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {MOCK_GALLERY.map((item) => (
                    <div
                      key={item.id}
                      className="group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                    >
                      <div className="h-44 bg-gray-100 relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-2.5 py-0.5 rounded-full font-semibold backdrop-blur-sm">
                          {item.category}
                        </div>
                      </div>
                      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
                        <h4 className="font-bold text-xs text-gray-800 line-clamp-2 leading-snug">
                          {item.title}
                        </h4>
                        <div className="pt-2 flex items-center justify-between text-xs border-t border-gray-100">
                          <span className="text-gray-400 text-[10px]">Liputan Adpim</span>
                          <a
                            href={item.image}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-adpim-primary font-bold hover:underline flex items-center gap-1 text-[11px]"
                          >
                            <span>Lihat HD</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 3. PIDATO PIMPINAN */}
            {activeTab === 'pidato-pimpinan' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Search Bar */}
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Cari naskah pidato / sambutan..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-adpim-primary/30 focus:border-adpim-primary outline-none transition-all"
                    />
                  </div>
                  <span className="text-xs text-gray-500">
                    Menampilkan {filteredPidato.length} Naskah Pidato Resmi
                  </span>
                </div>

                {/* Pidato List */}
                <div className="space-y-3">
                  {filteredPidato.map((pidato) => (
                    <div
                      key={pidato.id}
                      className="p-4 bg-white border border-gray-200 rounded-xl hover:border-emerald-300 hover:shadow-sm transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-adpim-primary text-[10px] font-bold">
                            {pidato.event}
                          </span>
                          <span className="text-xs text-gray-400 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {pidato.date}
                          </span>
                        </div>
                        <h4 className="font-bold text-sm text-gray-900">{pidato.title}</h4>
                        <p className="text-xs text-gray-500 line-clamp-2">{pidato.summary}</p>
                        <div className="text-[11px] font-medium text-emerald-800">
                          Disampaikan oleh: {pidato.speaker}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0">
                        <button
                          onClick={() => setSelectedPidato(pidato)}
                          className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Baca Naskah</span>
                        </button>
                        <button
                          onClick={() => alert(`Mengunduh berkas: ${pidato.title}.pdf (${pidato.fileSize})`)}
                          className="px-3.5 py-2 bg-adpim-primary hover:bg-adpim-primary-hover text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>PDF ({pidato.fileSize})</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Selected Pidato Preview Modal Sub-dialog */}
                {selectedPidato && (
                  <div className="mt-6 p-5 bg-emerald-50/60 border border-emerald-200 rounded-2xl space-y-4">
                    <div className="flex items-center justify-between border-b border-emerald-200/80 pb-3">
                      <div>
                        <span className="text-xs font-bold text-adpim-primary uppercase">
                          Pratinjau Naskah Pidato
                        </span>
                        <h4 className="font-bold text-base text-gray-900">{selectedPidato.title}</h4>
                      </div>
                      <button
                        onClick={() => setSelectedPidato(null)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="text-xs text-gray-700 leading-relaxed space-y-3 bg-white p-4 rounded-xl border border-gray-200 font-serif whitespace-pre-line">
                      {selectedPidato.naskahLengkap ? (
                        selectedPidato.naskahLengkap
                      ) : (
                        <>
                          <p className="font-bold text-gray-900 text-center uppercase tracking-wide">
                            BISMILLAHIRRAHMANIRRAHIM, ASSALAMU&apos;ALAIKUM WR. WB.
                          </p>
                          <p>
                            Yang Saya Hormati Para Unsur Forum Koordinasi Pimpinan Daerah Provinsi Sulawesi Tengah, Para Kepala OPD, Tokoh Agama, Tokoh Masyarakat, serta Seluruh Hadirin yang Berbahagia.
                          </p>
                          <p>{selectedPidato.summary}</p>
                          <p>
                            Melalui momentum strategis ini, mari bersama-sama memperkuat sinergitas demi terwujudnya Sulawesi Tengah yang lebih maju, sejahtera, dan berkelanjutan. Semoga Allah SWT senantiasa memberikan bimbingan dan perlindungan kepada kita sekalian.
                          </p>
                          <p className="font-bold text-right pt-4">
                            Palu, {selectedPidato.date}<br />
                            {selectedPidato.speaker}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-between text-xs text-gray-500">
            <span>Biro Administrasi Pimpinan • Layanan Digital Sulteng</span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold transition-colors"
            >
              Tutup
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
