import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  User, 
  Users, 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  Check, 
  X, 
  ShieldCheck, 
  Award, 
  FileText,
  RefreshCw,
  Briefcase,
  Upload,
  Image as ImageIcon,
  Table
} from 'lucide-react';
import { api, TentangKamiData, ProfilPimpinanItem, KepegawaianData } from '../../api';
import { showSuccessToast } from '../../utils/sweetalert';

interface ProfilManagerTabProps {
  currentUserActor: string;
}

export const ProfilManagerTab: React.FC<ProfilManagerTabProps> = ({ currentUserActor }) => {
  const [activeSubTab, setActiveSubTab] = useState<'tentang-kami' | 'profil-pimpinan' | 'informasi-kepegawaian'>('tentang-kami');

  // Datasets
  const [tentangKami, setTentangKami] = useState<TentangKamiData | null>(null);
  const [pimpinanList, setPimpinanList] = useState<ProfilPimpinanItem[]>([]);
  const [kepegawaian, setKepegawaian] = useState<KepegawaianData | null>(null);

  // States for Edit / Modals
  const [loading, setLoading] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // File Upload Ref
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Pimpinan Edit / Create State
  const [editingPimpinan, setEditingPimpinan] = useState<ProfilPimpinanItem | null>(null);
  const [isPimpinanModalOpen, setIsPimpinanModalOpen] = useState(false);
  const [pimpinanForm, setPimpinanForm] = useState<Omit<ProfilPimpinanItem, 'id'>>({
    nama: '',
    jabatan: '',
    role: 'lainnya',
    foto: '',
    masaJabatan: '',
    deskripsi: '',
  });

  // Load Data
  const loadAllData = async () => {
    setLoading(true);
    const [tkRes, pimpRes, kepRes] = await Promise.all([
      api.profil.getTentangKami(),
      api.profil.getPimpinan(),
      api.profil.getKepegawaian(),
    ]);

    if (tkRes.success && tkRes.data) setTentangKami(tkRes.data);
    if (pimpRes.success && pimpRes.data) setPimpinanList(pimpRes.data);
    if (kepRes.success && kepRes.data) setKepegawaian(kepRes.data);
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

  // Save Tentang Kami
  const handleSaveTentangKami = async () => {
    if (!tentangKami) return;
    setLoading(true);
    const res = await api.profil.updateTentangKami(tentangKami, currentUserActor);
    if (res.success) {
      triggerSuccessAlert('Data Tentang Kami berhasil diperbarui!');
    }
    setLoading(false);
  };

  // Save Kepegawaian
  const handleSaveKepegawaian = async () => {
    if (!kepegawaian) return;
    setLoading(true);
    const res = await api.profil.updateKepegawaian(kepegawaian, currentUserActor);
    if (res.success) {
      triggerSuccessAlert('Data Kepegawaian & Matriks Rekapitulasi berhasil diperbarui!');
    }
    setLoading(false);
  };

  // Pimpinan Create / Update
  const handleOpenCreatePimpinan = () => {
    setEditingPimpinan(null);
    setPimpinanForm({
      nama: '',
      jabatan: '',
      role: 'lainnya',
      foto: '',
      masaJabatan: '',
      deskripsi: '',
    });
    setIsPimpinanModalOpen(true);
  };

  const handleOpenEditPimpinan = (item: ProfilPimpinanItem) => {
    setEditingPimpinan(item);
    setPimpinanForm({
      nama: item.nama,
      jabatan: item.jabatan,
      role: item.role,
      foto: item.foto,
      masaJabatan: item.masaJabatan,
      deskripsi: item.deskripsi,
    });
    setIsPimpinanModalOpen(true);
  };

  const handleSavePimpinanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (editingPimpinan) {
      const res = await api.profil.updatePimpinan(
        { ...pimpinanForm, id: editingPimpinan.id },
        currentUserActor
      );
      if (res.success) {
        triggerSuccessAlert(`Profil pimpinan ${pimpinanForm.nama} berhasil diperbarui!`);
      }
    } else {
      const res = await api.profil.createPimpinan(pimpinanForm, currentUserActor);
      if (res.success) {
        triggerSuccessAlert(`Profil pimpinan ${pimpinanForm.nama} berhasil ditambahkan!`);
      }
    }
    setIsPimpinanModalOpen(false);
    await loadAllData();
    setLoading(false);
  };

  const handleDeletePimpinan = async (id: string, nama: string) => {
    if (!window.confirm(`Yakin ingin menghapus profil pimpinan "${nama}"?`)) return;
    setLoading(true);
    const res = await api.profil.deletePimpinan(id, currentUserActor);
    if (res.success) {
      triggerSuccessAlert(`Profil pimpinan "${nama}" berhasil dihapus.`);
      await loadAllData();
    }
    setLoading(false);
  };

  // Calculate Subtotals for Kepegawaian CMS Edit
  const sp = kepegawaian?.statusPegawai || { pnsL: 16, pnsP: 18, cpnsL: 0, cpnsP: 0, pppkL: 21, pppkP: 23, pppkPwL: 5, pppkPwP: 2 };
  const gol = kepegawaian?.golongan || { ivD: 0, ivC: 0, ivB: 2, ivA: 2, iiiD: 3, iiiC: 3, iiiB: 5, iiiA: 6, iiD: 1, iiC: 0, iiB: 0, iiA: 0, iD: 0, iC: 0, iB: 0, iA: 0, golIX: 50, golV: 0, golVII: 13, golPW: 0 };
  const pend = kepegawaian?.pendidikan || { s3: 0, s2: 10, s1: 70, d4: 4, d3: 1, sma: 0, smp: 0, sd: 0 };

  const totalPns = sp.pnsL + sp.pnsP;
  const totalPppk = sp.pppkL + sp.pppkP;
  const totalPppkPw = sp.pppkPwL + sp.pppkPwP;
  const totalL = sp.pnsL + sp.cpnsL + sp.pppkL + sp.pppkPwL;
  const totalP = sp.pnsP + sp.cpnsP + sp.pppkP + sp.pppkPwP;
  const totalPegawaiAll = totalL + totalP;

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#1A3628] font-bold text-xs uppercase tracking-wider mb-1">
            <Building2 className="w-4 h-4 text-[#A75D42]" />
            <span>Manajemen Konten CMS • Menu Profil</span>
          </div>
          <h2 className="text-xl font-extrabold text-[#111827]">Kelola Informasi Profil Biro & Pimpinan</h2>
          <p className="text-xs text-gray-500 mt-1">
            Ubah data Visi Misi (Tentang Kami), Jajaran Pimpinan Daerah, dan Data Kepegawaian yang tampil di publik.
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

      {/* Success Notification Alert */}
      {saveSuccessMsg && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-[#1A3628] text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-[#A75D42]" />
            <span>{saveSuccessMsg}</span>
          </div>
        </motion.div>
      )}

      {/* Navigation Sub-Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-gray-200 shadow-sm flex flex-wrap gap-2">
        <button
          onClick={() => setActiveSubTab('tentang-kami')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'tentang-kami'
              ? 'bg-[#1A3628] text-white shadow-md'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Building2 className="w-4 h-4 text-[#A75D42]" />
          <span>Tentang Kami</span>
        </button>

        <button
          onClick={() => setActiveSubTab('profil-pimpinan')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'profil-pimpinan'
              ? 'bg-[#1A3628] text-white shadow-md'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <User className="w-4 h-4 text-[#A75D42]" />
          <span>Profil Pimpinan Daerah</span>
        </button>

        <button
          onClick={() => setActiveSubTab('informasi-kepegawaian')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSubTab === 'informasi-kepegawaian'
              ? 'bg-[#1A3628] text-white shadow-md'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Users className="w-4 h-4 text-[#A75D42]" />
          <span>Informasi Kepegawaian (Matriks Data)</span>
        </button>
      </div>

      {/* SUB-TAB 1: TENTANG KAMI */}
      {activeSubTab === 'tentang-kami' && tentangKami && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h3 className="font-bold text-base text-[#111827]">Ubah Visi, Misi & Gambaran Umum</h3>
                <p className="text-xs text-gray-500">Perubahan pada form ini akan langsung diperbarui pada website publik.</p>
              </div>
              <button
                onClick={handleSaveTentangKami}
                disabled={loading}
                className="px-5 py-2.5 bg-[#1A3628] hover:bg-[#2D5A44] text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4 text-[#A75D42]" />
                <span>Simpan Perubahan</span>
              </button>
            </div>

            {/* Deskripsi Umum */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-700">Gambaran Umum Biro Adpim</label>
              <textarea
                rows={3}
                value={tentangKami.deskripsi}
                onChange={(e) => setTentangKami({ ...tentangKami, deskripsi: e.target.value })}
                className="w-full p-3 bg-[#F9FAFB] border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-[#1A3628]/30 outline-none"
              />
            </div>

            {/* Visi */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#A75D42]" />
                Visi Biro Administrasi Pimpinan
              </label>
              <textarea
                rows={2}
                value={tentangKami.visi}
                onChange={(e) => setTentangKami({ ...tentangKami, visi: e.target.value })}
                className="w-full p-3 bg-[#F9FAFB] border border-gray-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-[#1A3628]/30 outline-none"
              />
            </div>

            {/* Misi List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-gray-700">Daftar Misi Utama</label>
                <button
                  onClick={() =>
                    setTentangKami({ ...tentangKami, misi: [...tentangKami.misi, ''] })
                  }
                  className="text-xs text-[#1A3628] font-bold hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5 text-[#A75D42]" /> Tambah Misi
                </button>
              </div>

              {tentangKami.misi.map((m, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-6 text-center text-xs font-bold text-gray-400">{idx + 1}.</span>
                  <input
                    type="text"
                    value={m}
                    onChange={(e) => {
                      const newMisi = [...tentangKami.misi];
                      newMisi[idx] = e.target.value;
                      setTentangKami({ ...tentangKami, misi: newMisi });
                    }}
                    className="flex-1 p-2.5 bg-[#F9FAFB] border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-[#1A3628]/30 outline-none"
                  />
                  <button
                    onClick={() => {
                      const newMisi = tentangKami.misi.filter((_, i) => i !== idx);
                      setTentangKami({ ...tentangKami, misi: newMisi });
                    }}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Tupoksi Sub-Bagian */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#1A3628]" />
                Tugas Pokok Sub-Bagian (Tupoksi)
              </label>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tentangKami.tupoksi.map((t, idx) => (
                  <div key={idx} className="p-4 bg-[#F9FAFB] border border-gray-200 rounded-xl space-y-2">
                    <div className="text-xs font-bold text-[#1A3628]">Bagian {t.no}</div>
                    <input
                      type="text"
                      value={t.nama}
                      onChange={(e) => {
                        const newTup = [...tentangKami.tupoksi];
                        newTup[idx].nama = e.target.value;
                        setTentangKami({ ...tentangKami, tupoksi: newTup });
                      }}
                      className="w-full p-2 bg-white border border-gray-200 rounded-lg text-xs font-bold"
                    />
                    <textarea
                      rows={2}
                      value={t.deskripsi}
                      onChange={(e) => {
                        const newTup = [...tentangKami.tupoksi];
                        newTup[idx].deskripsi = e.target.value;
                        setTentangKami({ ...tentangKami, tupoksi: newTup });
                      }}
                      className="w-full p-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: PROFIL PIMPINAN DAERAH */}
      {activeSubTab === 'profil-pimpinan' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-[#111827]">Kelola Jajaran Pimpinan Daerah</h3>
              <p className="text-xs text-gray-500">Tambah, ubah, atau hapus data Gubernur, Wagub, Sekda, dan Pejabat Biro.</p>
            </div>

            <button
              onClick={handleOpenCreatePimpinan}
              className="px-4 py-2.5 bg-[#1A3628] hover:bg-[#2D5A44] text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4 text-[#A75D42]" />
              <span>Tambah Profil Pimpinan</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pimpinanList.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-32 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
                    {item.foto ? (
                      <img src={item.foto} alt={item.nama} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#1A3628] text-white font-bold">
                        <User className="w-10 h-10 text-[#A75D42]" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#1A3628] text-[10px] font-extrabold uppercase">
                      {item.jabatan}
                    </span>
                    <h4 className="font-bold text-base text-[#111827]">{item.nama}</h4>
                    <p className="text-xs text-[#A75D42] italic font-semibold">{item.masaJabatan}</p>
                    <p className="text-xs text-gray-600 line-clamp-3">{item.deskripsi}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleOpenEditPimpinan(item)}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleDeletePimpinan(item.id, item.nama)}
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

      {/* SUB-TAB 3: INFORMASI KEPEGAWAIAN (MATRIKS EXCEL INPUT FORM - BRAND COLORING) */}
      {activeSubTab === 'informasi-kepegawaian' && kepegawaian && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h3 className="font-bold text-base text-[#111827]">Ubah Data Kepegawaian (Desain Brand Palette)</h3>
                <p className="text-xs text-gray-500">Edit setiap angka pada Status Pegawai, Golongan, dan Jenjang Pendidikan.</p>
              </div>
              <button
                onClick={handleSaveKepegawaian}
                disabled={loading}
                className="px-5 py-2.5 bg-[#1A3628] hover:bg-[#2D5A44] text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4 text-[#A75D42]" />
                <span>Simpan Perubahan</span>
              </button>
            </div>

            {/* Live Subtotal Summary Badges */}
            <div className="p-4 bg-[#F9FAFB] border border-gray-200 rounded-xl flex flex-wrap items-center justify-between gap-4 text-xs font-bold text-gray-800">
              <div>
                Unit Kerja: <span className="text-[#1A3628] font-black uppercase">{kepegawaian.unitKerja}</span>
              </div>
              <div className="flex items-center gap-4">
                <span>Total PNS: <span className="text-[#A75D42] font-extrabold">{totalPns}</span></span>
                <span>Total PPPK: <span className="text-[#1A3628] font-extrabold">{totalPppk}</span></span>
                <span>Total PPPK PW: <span className="text-gray-700 font-extrabold">{totalPppkPw}</span></span>
                <span className="px-3 py-1 bg-[#1A3628] text-white rounded-lg font-black text-sm">
                  TOTAL PEGAWAI: {totalPegawaiAll}
                </span>
              </div>
            </div>

            {/* 1. STATUS PEGAWAI INPUT MATRIX */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#1A3628] flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#A75D42]" /> 1. Status Pegawai (Gender Breakdown)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F9FAFB] p-4 rounded-2xl border border-gray-200">
                {/* PNS */}
                <div className="space-y-2 p-3 bg-white border border-gray-200 rounded-xl">
                  <div className="text-xs font-extrabold text-[#A75D42]">PNS (Subtotal: {sp.pnsL + sp.pnsP})</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="text-[10px] font-bold text-gray-500">Laki-Laki (L)</label>
                      <input
                        type="number"
                        value={sp.pnsL}
                        onChange={(e) => setKepegawaian({
                          ...kepegawaian,
                          statusPegawai: { ...sp, pnsL: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-1.5 bg-[#F9FAFB] border rounded font-bold text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-500">Perempuan (P)</label>
                      <input
                        type="number"
                        value={sp.pnsP}
                        onChange={(e) => setKepegawaian({
                          ...kepegawaian,
                          statusPegawai: { ...sp, pnsP: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-1.5 bg-[#F9FAFB] border rounded font-bold text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* CPNS */}
                <div className="space-y-2 p-3 bg-white border border-gray-200 rounded-xl">
                  <div className="text-xs font-extrabold text-gray-600">CPNS (Subtotal: {sp.cpnsL + sp.cpnsP})</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="text-[10px] font-bold text-gray-500">L</label>
                      <input
                        type="number"
                        value={sp.cpnsL}
                        onChange={(e) => setKepegawaian({
                          ...kepegawaian,
                          statusPegawai: { ...sp, cpnsL: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-1.5 bg-[#F9FAFB] border rounded font-bold text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-500">P</label>
                      <input
                        type="number"
                        value={sp.cpnsP}
                        onChange={(e) => setKepegawaian({
                          ...kepegawaian,
                          statusPegawai: { ...sp, cpnsP: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-1.5 bg-[#F9FAFB] border rounded font-bold text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* PPPK */}
                <div className="space-y-2 p-3 bg-white border border-gray-200 rounded-xl">
                  <div className="text-xs font-extrabold text-[#1A3628]">PPPK (Subtotal: {sp.pppkL + sp.pppkP})</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="text-[10px] font-bold text-gray-500">L</label>
                      <input
                        type="number"
                        value={sp.pppkL}
                        onChange={(e) => setKepegawaian({
                          ...kepegawaian,
                          statusPegawai: { ...sp, pppkL: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-1.5 bg-[#F9FAFB] border rounded font-bold text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-500">P</label>
                      <input
                        type="number"
                        value={sp.pppkP}
                        onChange={(e) => setKepegawaian({
                          ...kepegawaian,
                          statusPegawai: { ...sp, pppkP: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-1.5 bg-[#F9FAFB] border rounded font-bold text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* PPPK PW */}
                <div className="space-y-2 p-3 bg-white border border-gray-200 rounded-xl">
                  <div className="text-xs font-extrabold text-gray-700">PPPK PW (Subtotal: {sp.pppkPwL + sp.pppkPwP})</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="text-[10px] font-bold text-gray-500">L</label>
                      <input
                        type="number"
                        value={sp.pppkPwL}
                        onChange={(e) => setKepegawaian({
                          ...kepegawaian,
                          statusPegawai: { ...sp, pppkPwL: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-1.5 bg-[#F9FAFB] border rounded font-bold text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-500">P</label>
                      <input
                        type="number"
                        value={sp.pppkPwP}
                        onChange={(e) => setKepegawaian({
                          ...kepegawaian,
                          statusPegawai: { ...sp, pppkPwP: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-1.5 bg-[#F9FAFB] border rounded font-bold text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. GOLONGAN MATRIX */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#1A3628] flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#A75D42]" /> 2. Rincian Golongan Pegawai (PNS / PPPK)
              </h4>
              <div className="grid grid-cols-3 sm:grid-cols-7 gap-2 bg-[#F9FAFB] p-4 rounded-2xl border border-gray-200 text-xs font-bold">
                {[
                  { key: 'ivB', label: 'IV/b' },
                  { key: 'ivA', label: 'IV/a' },
                  { key: 'iiiD', label: 'III/d' },
                  { key: 'iiiC', label: 'III/c' },
                  { key: 'iiiB', label: 'III/b' },
                  { key: 'iiiA', label: 'III/a' },
                  { key: 'iiD', label: 'II/d' },
                  { key: 'golIX', label: 'Gol IX (PPPK)' },
                  { key: 'golVII', label: 'Gol VII (PPPK)' },
                  { key: 'golV', label: 'Gol V' },
                  { key: 'golPW', label: 'Paruh Waktu (PW)' },
                ].map((g) => (
                  <div key={g.key} className="p-2 bg-white border border-gray-200 rounded-lg">
                    <label className="text-[10px] text-gray-600 block mb-0.5">{g.label}</label>
                    <input
                      type="number"
                      value={(gol as any)[g.key]}
                      onChange={(e) => setKepegawaian({
                        ...kepegawaian,
                        golongan: { ...gol, [g.key]: parseInt(e.target.value) || 0 }
                      })}
                      className="w-full p-1 bg-[#F9FAFB] border rounded text-xs text-[#111827] font-extrabold"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 3. PENDIDIKAN MATRIX */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#1A3628] flex items-center gap-1.5">
                <Table className="w-4 h-4 text-[#A75D42]" /> 3. Rincian Jenjang Pendidikan Pegawai
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 bg-[#F9FAFB] p-4 rounded-2xl border border-gray-200 text-xs font-bold">
                {[
                  { key: 's2', label: 'Magister (S2)' },
                  { key: 's1', label: 'Sarjana (S1)' },
                  { key: 'd4', label: 'Diploma (D4)' },
                  { key: 'd3', label: 'Diploma (D3)' },
                  { key: 'sma', label: 'SMA / SLTA' },
                ].map((p) => (
                  <div key={p.key} className="p-2.5 bg-white border border-gray-200 rounded-xl">
                    <label className="text-[11px] text-gray-700 block mb-1">{p.label}</label>
                    <input
                      type="number"
                      value={(pend as any)[p.key]}
                      onChange={(e) => setKepegawaian({
                        ...kepegawaian,
                        pendidikan: { ...pend, [p.key]: parseInt(e.target.value) || 0 }
                      })}
                      className="w-full p-1.5 bg-[#F9FAFB] border rounded text-xs text-[#111827] font-extrabold"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PIMPINAN CREATE / EDIT MODAL */}
      {isPimpinanModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden border border-gray-100 my-8">
            <div className="bg-[#1A3628] text-white p-4 flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editingPimpinan ? 'Edit Profil Pimpinan' : 'Tambah Profil Pimpinan Baru'}
              </h3>
              <button onClick={() => setIsPimpinanModalOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePimpinanSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  value={pimpinanForm.nama}
                  onChange={(e) => setPimpinanForm({ ...pimpinanForm, nama: e.target.value })}
                  placeholder="e.g. H. Rusdy Mastura"
                  className="w-full p-2.5 bg-[#F9FAFB] border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-[#1A3628]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Jabatan Resmi</label>
                <input
                  type="text"
                  required
                  value={pimpinanForm.jabatan}
                  onChange={(e) => setPimpinanForm({ ...pimpinanForm, jabatan: e.target.value })}
                  placeholder="e.g. Gubernur Sulawesi Tengah"
                  className="w-full p-2.5 bg-[#F9FAFB] border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-[#1A3628]/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Kategori Role</label>
                  <select
                    value={pimpinanForm.role}
                    onChange={(e) => setPimpinanForm({ ...pimpinanForm, role: e.target.value as any })}
                    className="w-full p-2.5 bg-[#F9FAFB] border border-gray-200 rounded-xl text-xs outline-none"
                  >
                    <option value="gubernur">Gubernur</option>
                    <option value="wagub">Wakil Gubernur</option>
                    <option value="sekda">Sekretaris Daerah</option>
                    <option value="kabiro">Kepala Biro</option>
                    <option value="lainnya">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Masa Jabatan</label>
                  <input
                    type="text"
                    value={pimpinanForm.masaJabatan}
                    onChange={(e) => setPimpinanForm({ ...pimpinanForm, masaJabatan: e.target.value })}
                    placeholder="e.g. 2021 - Present"
                    className="w-full p-2.5 bg-[#F9FAFB] border border-gray-200 rounded-xl text-xs outline-none"
                  />
                </div>
              </div>

              {/* UPLOAD FOTO PIMPINAN */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Foto Pimpinan (Unggah Berkas / URL)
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
                          setPimpinanForm({ ...pimpinanForm, foto: reader.result });
                        }
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="hidden"
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="h-36 border-2 border-dashed border-[#1A3628]/30 bg-emerald-50/30 hover:bg-emerald-50/60 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all p-3 text-center overflow-hidden relative group"
                >
                  {pimpinanForm.foto ? (
                    <div className="w-full h-full relative flex items-center justify-center">
                      <img
                        src={pimpinanForm.foto}
                        alt="Preview Foto Pimpinan"
                        className="h-full object-contain rounded-xl shadow-sm"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center gap-2 text-white text-xs font-bold">
                        <Upload className="w-4 h-4 text-[#A75D42]" />
                        <span>Ganti Foto</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <Upload className="w-7 h-7 text-[#1A3628] mx-auto" />
                      <p className="font-extrabold text-xs text-gray-800">Klik untuk Unggah Foto dari Komputer</p>
                      <span className="text-[10px] text-gray-500">Format JPG, PNG, WEBP (Maks. 5MB)</span>
                    </div>
                  )}
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={pimpinanForm.foto}
                    onChange={(e) => setPimpinanForm({ ...pimpinanForm, foto: e.target.value })}
                    placeholder="Atau masukkan URL / path foto: /assets/gubernur.jpeg"
                    className="flex-1 p-2 bg-[#F9FAFB] border border-gray-200 rounded-xl text-xs outline-none"
                  />
                  {pimpinanForm.foto && (
                    <button
                      type="button"
                      onClick={() => setPimpinanForm({ ...pimpinanForm, foto: '' })}
                      className="px-2.5 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-bold hover:bg-red-100"
                      title="Hapus Foto"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Deskripsi Singkat Profil</label>
                <textarea
                  rows={3}
                  value={pimpinanForm.deskripsi}
                  onChange={(e) => setPimpinanForm({ ...pimpinanForm, deskripsi: e.target.value })}
                  className="w-full p-2.5 bg-[#F9FAFB] border border-gray-200 rounded-xl text-xs outline-none"
                />
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsPimpinanModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-[#1A3628] text-white text-xs font-bold rounded-xl shadow"
                >
                  Simpan Profil
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
