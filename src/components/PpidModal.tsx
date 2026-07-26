import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, FileText, Download, Eye, CheckCircle2, ShieldCheck, Send, Clock, ExternalLink } from 'lucide-react';
import { MOCK_PPID_DOCS, PpidDocument } from '../data/mockData';

import api from '../api';
import { showSuccessAlert } from '../utils/sweetalert';

interface PpidModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PpidModal: React.FC<PpidModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'dokumen' | 'form'>('dokumen');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewDoc, setPreviewDoc] = useState<PpidDocument | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [ticketNum, setTicketNum] = useState('');

  const [ppidDocs, setPpidDocs] = useState<PpidDocument[]>(MOCK_PPID_DOCS);

  // Form states
  const [formData, setFormData] = useState({
    fullName: '',
    nik: '',
    email: '',
    phone: '',
    requestPurpose: '',
  });

  useEffect(() => {
    async function loadDocs() {
      const res = await api.ppid.getPublicDocuments();
      if (res.success && res.data && res.data.length > 0) {
        setPpidDocs(res.data);
      }
    }
    if (isOpen) {
      loadDocs();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredDocs = ppidDocs.filter(
    (doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await api.ppid.submitRequest({
      applicantName: formData.fullName,
      applicantEmail: formData.email,
      applicantPhone: formData.phone,
      nik: formData.nik,
      category: 'Regulasi Birokrasi',
      requestDetails: formData.requestPurpose,
      requestedDocName: 'Dokumen Permohonan Warga',
    });

    if (res.success && res.data) {
      const generatedTicket = res.data.ticketNumber || res.data.id;
      setTicketNum(generatedTicket);
      setFormSubmitted(true);
      showSuccessAlert(
        `Permohonan informasi publik Anda berhasil terdaftar dengan nomor tiket: ${generatedTicket}. Tim PPID Biro Adpim akan memproses permohonan Anda.`,
        'Permohonan Berhasil Dikirim!'
      );
      setTimeout(() => {
        setFormSubmitted(false);
        onClose();
      }, 3000);
    }
  };

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 my-8 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-gray-900">
                  Layanan PPID & Transparansi Publik
                </h3>
                <p className="text-xs text-gray-500 font-medium">
                  PPID Biro Administrasi Pimpinan Provinsi Sulawesi Tengah
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex border-b border-gray-200 mt-4">
            <button
              onClick={() => setActiveTab('dokumen')}
              className={`pb-3 px-4 text-xs font-bold transition-all relative ${
                activeTab === 'dokumen' ? 'text-adpim-primary' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Pusat Dokumen Publik (Renstra/Renja/SOP)
              {activeTab === 'dokumen' && (
                <motion.div
                  layoutId="ppidTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-adpim-primary"
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab('form')}
              className={`pb-3 px-4 text-xs font-bold transition-all relative ${
                activeTab === 'form' ? 'text-adpim-primary' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              Formulir Permohonan Informasi
              {activeTab === 'form' && (
                <motion.div
                  layoutId="ppidTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-adpim-primary"
                />
              )}
            </button>
          </div>

          {/* Content Area */}
          <div className="py-6">
            {activeTab === 'dokumen' ? (
              <div className="space-y-4">
                {/* Search input */}
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama dokumen, Renstra, atau SOP..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-adpim-primary focus:ring-1 focus:ring-adpim-primary"
                  />
                </div>

                {/* Table list */}
                <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-700 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-3">Nama Dokumen</th>
                        <th className="px-4 py-3">Kategori</th>
                        <th className="px-4 py-3">Tahun</th>
                        <th className="px-4 py-3">Waktu Upload</th>
                        <th className="px-4 py-3 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredDocs.map((doc) => (
                        <tr key={doc.id} className="hover:bg-gray-50/80 transition-colors">
                          <td className="px-4 py-3 font-semibold text-gray-900 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-adpim-primary shrink-0" />
                            <span>{doc.title}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-0.5 rounded bg-gray-100 font-medium text-gray-600">
                              {doc.category}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-gray-500 font-medium">{doc.year}</td>
                          <td className="px-4 py-3 text-gray-500 font-mono text-[11px] whitespace-nowrap">
                            <span className="inline-flex items-center gap-1.5 text-gray-600 bg-gray-50 px-2 py-0.5 rounded border border-gray-200/60">
                              <Clock className="w-3 h-3 text-[#A75D42]" />
                              {doc.uploadDate || '24 Okt 2024'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right space-x-2">
                            <button
                              onClick={() => setPreviewDoc(doc)}
                              className="px-2.5 py-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 font-bold transition-colors inline-flex items-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Pratinjau</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              /* PPID Request Form */
              <div>
                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-200"
                  >
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                    <h4 className="text-lg font-bold text-emerald-900">
                      Permohonan Informasi Berhasil Dikirim!
                    </h4>
                    <p className="text-xs text-emerald-700 mt-1">
                      Nomor Tiket Anda: <span className="font-mono font-bold">{ticketNum || 'PPID-2024-8891'}</span>.
                      Tim PPID Biro Adpim akan memproses dalam maksimal 3 hari kerja.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmitForm} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Nama Lengkap Pemohon *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Masukkan nama lengkap Anda"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-adpim-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          No. NIK / Identitas KTP *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.nik}
                          onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                          placeholder="NIK 16 digit"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-adpim-primary"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Alamat Email Aktif *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="contoh@email.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-adpim-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Nomor Telepon / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="0812xxxxxxxx"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-adpim-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Rincian & Tujuan Penggunaan Informasi *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={formData.requestPurpose}
                        onChange={(e) =>
                          setFormData({ ...formData, requestPurpose: e.target.value })
                        }
                        placeholder="Jelaskan secara singkat informasi publik yang Anda butuhkan..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-adpim-primary resize-none"
                      />
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-adpim-primary text-white text-xs font-bold hover:bg-adpim-primary-hover shadow transition-all"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Kirim Permohonan PPID</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* PDF In-App Preview Sub-modal (Root Level Overlay for Vercel & Production) */}
        {previewDoc && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn">
            <div className="bg-white max-w-4xl w-full h-[92vh] p-5 sm:p-8 rounded-3xl border border-gray-100 shadow-2xl relative z-10 flex flex-col overflow-hidden">
              {/* Preview Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-200 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-2xl shrink-0">
                    <FileText className="w-6 h-6 text-adpim-primary" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-gray-900 leading-snug">{previewDoc.title}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px]">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px]">
                        {previewDoc.category}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="text-gray-600 font-bold">Tahun {previewDoc.year}</span>
                      <span className="text-gray-300">•</span>
                      <span className="text-gray-500 font-mono font-bold">{previewDoc.fileSize}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                  {previewDoc.downloadUrl && previewDoc.downloadUrl !== '#' && (
                    <>
                      <a
                        href={previewDoc.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 bg-gray-100 text-gray-700 rounded-full text-xs font-bold hover:bg-gray-200 transition-all inline-flex items-center gap-1.5"
                        title="Buka Dokumen di Tab Baru"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Tab Baru</span>
                      </a>
                      <a
                        href={previewDoc.downloadUrl}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-adpim-primary text-white rounded-full text-xs font-bold hover:bg-adpim-primary-hover transition-all inline-flex items-center gap-1.5 shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Unduh PDF</span>
                      </a>
                    </>
                  )}
                  <button
                    onClick={() => setPreviewDoc(null)}
                    className="p-2 rounded-full text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                    title="Tutup Pratinjau"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Preview Content Area */}
              <div className="flex-1 my-3 bg-gray-100/90 rounded-2xl border border-gray-200 overflow-hidden relative flex flex-col">
                {previewDoc.downloadUrl && (previewDoc.downloadUrl.startsWith('blob:') || previewDoc.downloadUrl.startsWith('http') || previewDoc.downloadUrl.endsWith('.pdf')) ? (
                  <iframe
                    src={previewDoc.downloadUrl}
                    className="w-full h-full border-0 min-h-[460px]"
                    title={previewDoc.title}
                  />
                ) : (
                  /* Realistic Digital PDF Document Viewer Fallback */
                  <div className="w-full h-full overflow-y-auto p-4 sm:p-8 flex flex-col items-center bg-gray-200/80">
                    <div className="bg-white max-w-2xl w-full p-6 sm:p-10 rounded-2xl shadow-xl border border-gray-200 relative font-serif text-gray-800 space-y-6">
                      {/* Government Letterhead Header */}
                      <div className="text-center border-b-2 border-double border-gray-900 pb-4 space-y-1">
                        <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-900">
                          Pemerintah Provinsi Sulawesi Tengah
                        </h2>
                        <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-widest text-[#1A3628]">
                          Biro Administrasi Pimpinan
                        </h3>
                        <p className="text-[10px] font-sans text-gray-500">
                          Jl. Sam Ratulangi No. 101 Palu, Sulawesi Tengah • Email: biroadpim@sultengprov.go.id
                        </p>
                      </div>

                      {/* Document Title Header */}
                      <div className="text-center space-y-2 font-sans">
                        <span className="inline-block text-[10px] font-mono uppercase tracking-widest bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full font-bold">
                          DOKUMEN PUBLIK TERVERIFIKASI • KATEGORI: {previewDoc.category.toUpperCase()}
                        </span>
                        <h4 className="text-base sm:text-lg font-extrabold text-gray-900 pt-1 leading-snug">
                          {previewDoc.title}
                        </h4>
                        <div className="text-[11px] font-mono text-gray-500">
                          Nomor Registrasi: PPID-SULTENG/{previewDoc.year}/{previewDoc.id.toUpperCase()}
                        </div>
                      </div>

                      {/* Metadata Table */}
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-xs font-sans space-y-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div><span className="text-gray-500 font-semibold">Tahun Anggaran:</span> <span className="font-bold text-gray-900">{previewDoc.year}</span></div>
                          <div><span className="text-gray-500 font-semibold">Ukuran File:</span> <span className="font-mono font-bold text-gray-900">{previewDoc.fileSize}</span></div>
                          <div><span className="text-gray-500 font-semibold">Waktu Upload:</span> <span className="font-bold text-gray-900">{previewDoc.uploadDate || '26 Jul 2026, 16:50 WITA'}</span></div>
                          <div><span className="text-gray-500 font-semibold">Status Akses:</span> <span className="font-extrabold text-emerald-700">Terbuka Untuk Warga</span></div>
                        </div>
                      </div>

                      {/* Document Content Abstract */}
                      <div className="space-y-3 text-xs leading-relaxed text-gray-700 font-sans pt-1">
                        <p className="font-serif italic text-gray-600 bg-emerald-50/50 p-3 rounded-lg border border-emerald-100">
                          "Pratinjau resmi dokumen publik Biro Administrasi Pimpinan Provinsi Sulawesi Tengah sesuai UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik."
                        </p>
                        <p>
                          Berkas <strong>{previewDoc.title}</strong> telah terverifikasi secara digital oleh Tim PPID Utama Pemprov Sulteng dan tersedia untuk diunduh oleh masyarakat umum.
                        </p>
                      </div>

                      {/* Digital Watermark Stamp */}
                      <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
                        <div className="text-[10px] text-gray-400 font-mono text-center sm:text-left">
                          Waktu Unggah: {previewDoc.uploadDate || '26 Jul 2026'}
                          <br />
                          Digital Hash: {previewDoc.id}
                        </div>
                        <div className="border-2 border-emerald-700/80 rounded-xl px-4 py-2 text-center rotate-[-2deg] bg-emerald-50/60 shadow-sm">
                          <span className="block text-[9px] font-bold text-emerald-800 tracking-widest uppercase">PPID PROVINSI SULTENG</span>
                          <span className="block text-[11px] font-extrabold text-emerald-900">PRATINJAU RESMI VERIFIKASI</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </AnimatePresence>,
    document.body
  );
};
