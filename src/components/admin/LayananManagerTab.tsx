import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, 
  UserCheck, 
  FileText, 
  Plus, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Download, 
  Eye, 
  Search, 
  RefreshCw,
  Image as ImageIcon,
  ArrowUpRight,
  Upload
} from 'lucide-react';
import { api, FotoResmiItem, PidatoItem } from '../../api';
import { showSuccessToast } from '../../utils/sweetalert';

interface LayananManagerTabProps {
  currentUserActor: string;
  onNavigateToGallery?: () => void;
}

export const LayananManagerTab: React.FC<LayananManagerTabProps> = ({
  currentUserActor,
  onNavigateToGallery,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'foto-resmi' | 'foto-kegiatan' | 'pidato-pimpinan'>('foto-resmi');

  // Datasets
  const [fotoResmiList, setFotoResmiList] = useState<FotoResmiItem[]>([]);
  const [pidatoList, setPidatoList] = useState<PidatoItem[]>([]);

  // Loading & Alerts
  const [loading, setLoading] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // File Upload Ref
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Modals & Form State for Foto Resmi
  const [isFotoModalOpen, setIsFotoModalOpen] = useState(false);
  const [editingFoto, setEditingFoto] = useState<FotoResmiItem | null>(null);
  const [fotoForm, setFotoForm] = useState<Omit<FotoResmiItem, 'id'>>({
    nama: '',
    jabatan: '',
    busana: '',
    fotoUrl: '',
    resolusi: 'HD 300 DPI',
    status: 'Aktif',
  });

  // Modals & Form State for Pidato
  const [isPidatoModalOpen, setIsPidatoModalOpen] = useState(false);
  const [editingPidato, setEditingPidato] = useState<PidatoItem | null>(null);
  const [pidatoForm, setPidatoForm] = useState<Omit<PidatoItem, 'id'>>({
    title: '',
    speaker: '',
    date: '',
    event: '',
    fileSize: '1.5 MB',
    summary: '',
    naskahLengkap: '',
    status: 'Published',
  });

  const loadAllData = async () => {
    setLoading(true);
    const [fotoRes, pidRes] = await Promise.all([
      api.layanan.getFotoResmi(),
      api.layanan.getPidato(),
    ]);

    if (fotoRes.success && fotoRes.data) setFotoResmiList(fotoRes.data);
    if (pidRes.success && pidRes.data) setPidatoList(pidRes.data);
    setLoading(false);
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const triggerSuccessAlert = (msg: string) => {
    setSaveSuccessMsg(msg);
    showSuccessToast(msg);
    setTimeout(() => setSaveSuccessMsg(''), 3500);
  };

  // --- FOTO RESMI HANDLERS ---
  const handleOpenCreateFoto = () => {
    setEditingFoto(null);
    setFotoForm({
      nama: '',
      jabatan: '',
      busana: 'Pakaian Dinas Upacara (PDU)',
      fotoUrl: '',
      resolusi: 'HD 300 DPI',
      status: 'Aktif',
    });
    setIsFotoModalOpen(true);
  };

  const handleOpenEditFoto = (item: FotoResmiItem) => {
    setEditingFoto(item);
    setFotoForm({
      nama: item.nama,
      jabatan: item.jabatan,
      busana: item.busana,
      fotoUrl: item.fotoUrl,
      resolusi: item.resolusi,
      status: item.status,
    });
    setIsFotoModalOpen(true);
  };

  const handleSaveFotoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (editingFoto) {
      const res = await api.layanan.updateFotoResmi(
        { ...fotoForm, id: editingFoto.id },
        currentUserActor
      );
      if (res.success) {
        triggerSuccessAlert(`Foto resmi ${fotoForm.nama} berhasil diperbarui!`);
      }
    } else {
      const res = await api.layanan.createFotoResmi(fotoForm, currentUserActor);
      if (res.success) {
        triggerSuccessAlert(`Foto resmi ${fotoForm.nama} berhasil ditambahkan!`);
      }
    }
    setIsFotoModalOpen(false);
    await loadAllData();
    setLoading(false);
  };

  const handleDeleteFoto = async (id: string, nama: string) => {
    if (!window.confirm(`Yakin ingin menghapus foto resmi "${nama}"?`)) return;
    setLoading(true);
    const res = await api.layanan.deleteFotoResmi(id, currentUserActor);
    if (res.success) {
      triggerSuccessAlert(`Foto resmi "${nama}" berhasil dihapus.`);
      await loadAllData();
    }
    setLoading(false);
  };

  // --- PIDATO HANDLERS ---
  const handleOpenCreatePidato = () => {
    setEditingPidato(null);
    setPidatoForm({
      title: '',
      speaker: 'H. Rusdy Mastura (Gubernur Sulteng)',
      date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
      event: '',
      fileSize: '1.5 MB',
      summary: '',
      naskahLengkap: '',
      status: 'Published',
    });
    setIsPidatoModalOpen(true);
  };

  const handleOpenEditPidato = (item: PidatoItem) => {
    setEditingPidato(item);
    setPidatoForm({
      title: item.title,
      speaker: item.speaker,
      date: item.date,
      event: item.event,
      fileSize: item.fileSize,
      summary: item.summary,
      naskahLengkap: item.naskahLengkap || '',
      status: item.status || 'Published',
    });
    setIsPidatoModalOpen(true);
  };

  const handleSavePidatoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (editingPidato) {
      const res = await api.layanan.updatePidato(
        { ...pidatoForm, id: editingPidato.id },
        currentUserActor
      );
      if (res.success) {
        triggerSuccessAlert(`Naskah pidato "${pidatoForm.title}" berhasil diperbarui!`);
      }
    } else {
      const res = await api.layanan.createPidato(pidatoForm, currentUserActor);
      if (res.success) {
        triggerSuccessAlert(`Naskah pidato "${pidatoForm.title}" berhasil ditambahkan!`);
      }
    }
    setIsPidatoModalOpen(false);
    await loadAllData();
    setLoading(false);
  };

  const handleDeletePidato = async (id: string, title: string) => {
    if (!window.confirm(`Yakin ingin menghapus naskah pidato "${title}"?`)) return;
    setLoading(true);
    const res = await api.layanan.deletePidato(id, currentUserActor);
    if (res.success) {
      triggerSuccessAlert(`Naskah pidato berhasil dihapus.`);
      await loadAllData();
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-adpim-primary font-bold text-xs uppercase tracking-wider mb-1">
            <Camera className="w-4 h-4" />
            <span>Manajemen Konten CMS • Menu Layanan</span>
          </div>
          <h2 className="text-xl font-extrabold text-gray-900">Kelola Layanan Foto & Pidato Pimpinan</h2>
          <p className="text-xs text-gray-500 mt-1">
            Kelola Koleksi Foto Resmi HD Cetak Pimpinan, Album Kegiatan Liputan, dan Naskah Pidato Gubernur/Wagub.
          </p>
        </div>

        <button
          onClick={loadAllData}
          disabled={loading}
          className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-all flex items-center gap-2 shrink-0 self-start md:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Muat Ulang Data</span>
        </button>
      </div>

      {/* Success Alert */}
      {saveSuccessMsg && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5" />
            <span>{saveSuccessMsg}</span>
          </div>
        </motion.div>
      )}

      {/* Navigation Sub-Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-gray-200 shadow-sm flex flex-wrap gap-2">
        <button
          onClick={() => setActiveSubTab('foto-resmi')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'foto-resmi'
              ? 'bg-adpim-primary text-white shadow-md'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>Foto Resmi Pimpinan</span>
        </button>

        <button
          onClick={() => setActiveSubTab('foto-kegiatan')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'foto-kegiatan'
              ? 'bg-adpim-primary text-white shadow-md'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Foto Kegiatan Pimpinan</span>
        </button>

        <button
          onClick={() => setActiveSubTab('pidato-pimpinan')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'pidato-pimpinan'
              ? 'bg-adpim-primary text-white shadow-md'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Pidato Pimpinan</span>
        </button>
      </div>

      {/* SUB-TAB 1: FOTO RESMI PIMPINAN */}
      {activeSubTab === 'foto-resmi' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-gray-900">Foto Resmi Portrait HD Cetak Pimpinan</h3>
              <p className="text-xs text-gray-500">Kelola berkas foto portrait resmi Gubernur, Wagub, Sekda untuk publik.</p>
            </div>

            <button
              onClick={handleOpenCreateFoto}
              className="px-4 py-2.5 bg-adpim-primary hover:bg-adpim-primary-hover text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Foto Resmi</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {fotoResmiList.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="h-64 bg-gray-100 relative overflow-hidden">
                  <img
                    src={item.fotoUrl}
                    alt={item.nama}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute top-2 right-2 bg-emerald-700 text-white text-[10px] px-2 py-0.5 rounded font-bold">
                    {item.resolusi}
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <span className="text-[10px] font-bold text-adpim-primary uppercase tracking-wider">
                    {item.jabatan}
                  </span>
                  <h4 className="font-bold text-sm text-gray-900">{item.nama}</h4>
                  <p className="text-xs text-gray-500">{item.busana}</p>
                </div>

                <div className="p-4 pt-0 border-t border-gray-100 flex items-center justify-end gap-2 mt-2">
                  <button
                    onClick={() => handleOpenEditFoto(item)}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleDeleteFoto(item.id, item.nama)}
                    className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: FOTO KEGIATAN PIMPINAN */}
      {activeSubTab === 'foto-kegiatan' && (
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-adpim-primary mx-auto flex items-center justify-center">
            <ImageIcon className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto">
            <h3 className="font-bold text-lg text-gray-900">Manajemen Album Foto Liputan & Kegiatan</h3>
            <p className="text-xs text-gray-500 mt-1">
              Foto kegiatan pimpinan terintegrasi secara langsung dengan Modul Galeri & Dokumen Visual CMS. Anda dapat mengunggah foto liputan kunker, peresmian, dan audiensi pimpinan dari Modul Galeri.
            </p>
          </div>
          {onNavigateToGallery && (
            <button
              onClick={onNavigateToGallery}
              className="px-5 py-2.5 bg-adpim-primary hover:bg-adpim-primary-hover text-white text-xs font-bold rounded-xl shadow-md transition-all inline-flex items-center gap-2"
            >
              <span>Buka Modul Kelola Galeri</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* SUB-TAB 3: PIDATO PIMPINAN */}
      {activeSubTab === 'pidato-pimpinan' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-gray-900">Naskah Sambutan & Pidato Pimpinan</h3>
              <p className="text-xs text-gray-500">Kelola arsip naskah pidato pimpinan daerah yang dapat diunduh publik.</p>
            </div>

            <button
              onClick={handleOpenCreatePidato}
              className="px-4 py-2.5 bg-adpim-primary hover:bg-adpim-primary-hover text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Naskah Pidato</span>
            </button>
          </div>

          <div className="space-y-3">
            {pidatoList.map((item) => (
              <div
                key={item.id}
                className="p-5 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-emerald-100 text-adpim-primary text-[10px] font-bold rounded-full">
                      {item.event}
                    </span>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                  <h4 className="font-bold text-base text-gray-900">{item.title}</h4>
                  <p className="text-xs text-gray-500">{item.summary}</p>
                  <div className="text-xs font-medium text-emerald-800">
                    Oleh: {item.speaker} • Berkas: {item.fileSize}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0">
                  <button
                    onClick={() => handleOpenEditPidato(item)}
                    className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit Naskah
                  </button>
                  <button
                    onClick={() => handleDeletePidato(item.id, item.title)}
                    className="px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FOTO RESMI MODAL */}
      {isFotoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden border border-gray-100 my-8">
            <div className="bg-gradient-to-r from-[#1A3628] to-[#2D5A44] text-white p-4 flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingFoto ? 'Edit Foto Resmi Pimpinan' : 'Tambah Foto Resmi Pimpinan'}
              </h3>
              <button onClick={() => setIsFotoModalOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFotoSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Nama Pimpinan</label>
                <input
                  type="text"
                  required
                  value={fotoForm.nama}
                  onChange={(e) => setFotoForm({ ...fotoForm, nama: e.target.value })}
                  placeholder="e.g. H. Rusdy Mastura"
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-adpim-primary/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Jabatan Pimpinan</label>
                <input
                  type="text"
                  required
                  value={fotoForm.jabatan}
                  onChange={(e) => setFotoForm({ ...fotoForm, jabatan: e.target.value })}
                  placeholder="e.g. Gubernur Sulawesi Tengah"
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-adpim-primary/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Jenis Busana Kedinasan</label>
                <input
                  type="text"
                  required
                  value={fotoForm.busana}
                  onChange={(e) => setFotoForm({ ...fotoForm, busana: e.target.value })}
                  placeholder="e.g. Pakaian Dinas Upacara (PDU) & Jas Resmi"
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-adpim-primary/30"
                />
              </div>

              {/* UPLOAD FOTO RESMI */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  File Foto Resmi (Unggah Berkas / URL)
                </label>

                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        if (typeof reader.result === 'string') {
                          setFotoForm({ ...fotoForm, fotoUrl: reader.result });
                        }
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="hidden"
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="h-36 border-2 border-dashed border-emerald-600/30 bg-emerald-50/40 hover:bg-emerald-50 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all p-3 text-center overflow-hidden relative group"
                >
                  {fotoForm.fotoUrl ? (
                    <div className="w-full h-full relative flex items-center justify-center">
                      <img
                        src={fotoForm.fotoUrl}
                        alt="Preview Foto Resmi"
                        className="h-full object-contain rounded-xl shadow-sm"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-2 text-white text-xs font-bold">
                        <Upload className="w-4 h-4" />
                        <span>Ganti Foto Resmi</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <Upload className="w-7 h-7 text-adpim-primary mx-auto" />
                      <p className="font-extrabold text-xs text-gray-800">Klik untuk Unggah Foto dari Komputer</p>
                      <span className="text-[10px] text-gray-500">Format JPG, PNG, WEBP HD (Maks. 10MB)</span>
                    </div>
                  )}
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={fotoForm.fotoUrl}
                    onChange={(e) => setFotoForm({ ...fotoForm, fotoUrl: e.target.value })}
                    placeholder="Atau masukkan URL / path foto: /assets/gubernur.jpeg"
                    className="flex-1 p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                  />
                  {fotoForm.fotoUrl && (
                    <button
                      type="button"
                      onClick={() => setFotoForm({ ...fotoForm, fotoUrl: '' })}
                      className="px-2.5 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-bold hover:bg-red-100"
                      title="Hapus Foto"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Resolusi Foto</label>
                  <input
                    type="text"
                    value={fotoForm.resolusi}
                    onChange={(e) => setFotoForm({ ...fotoForm, resolusi: e.target.value })}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Status Publikasi</label>
                  <select
                    value={fotoForm.status}
                    onChange={(e) => setFotoForm({ ...fotoForm, status: e.target.value as any })}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Arsip">Arsip</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsFotoModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-adpim-primary text-white text-xs font-bold rounded-xl shadow"
                >
                  Simpan Foto Resmi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PIDATO MODAL */}
      {isPidatoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden border border-gray-100 my-8">
            <div className="bg-gradient-to-r from-[#1A3628] to-[#2D5A44] text-white p-4 flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingPidato ? 'Edit Naskah Pidato' : 'Tambah Naskah Pidato Baru'}
              </h3>
              <button onClick={() => setIsPidatoModalOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePidatoSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Judul Sambutan / Pidato</label>
                <input
                  type="text"
                  required
                  value={pidatoForm.title}
                  onChange={(e) => setPidatoForm({ ...pidatoForm, title: e.target.value })}
                  placeholder="e.g. Sambutan Governor Pada Musrenbang RKPD 2025"
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-adpim-primary/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Nama Pembicara / Pimpinan</label>
                  <input
                    type="text"
                    required
                    value={pidatoForm.speaker}
                    onChange={(e) => setPidatoForm({ ...pidatoForm, speaker: e.target.value })}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Tanggal Acara</label>
                  <input
                    type="text"
                    required
                    value={pidatoForm.date}
                    onChange={(e) => setPidatoForm({ ...pidatoForm, date: e.target.value })}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Nama Acara / Kegiatan</label>
                  <input
                    type="text"
                    required
                    value={pidatoForm.event}
                    onChange={(e) => setPidatoForm({ ...pidatoForm, event: e.target.value })}
                    placeholder="e.g. Musrenbang Provinsi"
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Ukuran File Attachment</label>
                  <input
                    type="text"
                    value={pidatoForm.fileSize}
                    onChange={(e) => setPidatoForm({ ...pidatoForm, fileSize: e.target.value })}
                    placeholder="e.g. 1.8 MB"
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Ringkasan / Poin Utama Sambutan</label>
                <textarea
                  rows={2}
                  required
                  value={pidatoForm.summary}
                  onChange={(e) => setPidatoForm({ ...pidatoForm, summary: e.target.value })}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Transkrip Lengkap Naskah Pidato</label>
                <textarea
                  rows={5}
                  value={pidatoForm.naskahLengkap}
                  onChange={(e) => setPidatoForm({ ...pidatoForm, naskahLengkap: e.target.value })}
                  placeholder="BISMILLAHIRRAHMANIRRAHIM, ASSALAMU'ALAIKUM WR. WB..."
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-serif outline-none"
                />
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsPidatoModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-adpim-primary text-white text-xs font-bold rounded-xl shadow"
                >
                  Simpan Naskah Pidato
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
