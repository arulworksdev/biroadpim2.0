import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, FileText, Download, Eye, CheckCircle2, ShieldCheck, Send } from 'lucide-react';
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

  return (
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
                      Nomor Tiket Anda: <span className="font-mono font-bold">PPID-2024-8891</span>.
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

          {/* PDF In-App Preview Sub-modal */}
          {previewDoc && (
            <div className="absolute inset-0 bg-white z-20 p-6 flex flex-col">
              <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-adpim-primary" />
                  <span className="font-bold text-sm text-gray-900">{previewDoc.title}</span>
                </div>
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 bg-gray-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 my-4 bg-gray-100 rounded-xl p-8 flex flex-col items-center justify-center border border-dashed border-gray-300">
                <FileText className="w-16 h-16 text-gray-400 mb-3" />
                <h4 className="text-base font-bold text-gray-800">
                  Pratinjau Dokumen PDF Digital
                </h4>
                <p className="text-xs text-gray-500 max-w-md text-center mt-1">
                  Menampilkan pratinjau langsung untuk dokumen {previewDoc.title} (Ukuran:{' '}
                  {previewDoc.fileSize}).
                </p>
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="mt-4 px-5 py-2 rounded-full bg-adpim-primary text-white text-xs font-bold"
                >
                  Tutup Pratinjau
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
