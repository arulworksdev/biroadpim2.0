import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Building2, 
  User, 
  Users, 
  Shield, 
  Award, 
  CheckCircle2, 
  FileText, 
  ChevronRight, 
  Briefcase, 
  BarChart3, 
  PieChart as PieChartIcon, 
  GraduationCap, 
  Table 
} from 'lucide-react';
import api, { TentangKamiData, ProfilPimpinanItem, KepegawaianData } from '../api';

export type ProfilTab = 'tentang-kami' | 'profil-pimpinan' | 'informasi-kepegawaian';

interface ProfilModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: ProfilTab;
}

export const ProfilModal: React.FC<ProfilModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'tentang-kami',
}) => {
  const [activeTab, setActiveTab] = useState<ProfilTab>(initialTab);
  const [viewMode, setViewMode] = useState<'grafik' | 'tabel'>('grafik');

  // Dynamic States from API
  const [tentangKami, setTentangKami] = useState<TentangKamiData | null>(null);
  const [pimpinanList, setPimpinanList] = useState<ProfilPimpinanItem[]>([]);
  const [kepegawaian, setKepegawaian] = useState<KepegawaianData | null>(null);

  useEffect(() => {
    async function loadData() {
      const [tkRes, pimpRes, kepRes] = await Promise.all([
        api.profil.getTentangKami(),
        api.profil.getPimpinan(),
        api.profil.getKepegawaian(),
      ]);

      if (tkRes.success && tkRes.data) setTentangKami(tkRes.data);
      if (pimpRes.success && pimpRes.data) setPimpinanList(pimpRes.data);
      if (kepRes.success && kepRes.data) setKepegawaian(kepRes.data);
    }

    if (isOpen) {
      setActiveTab(initialTab);
      loadData();
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  // Calculate totals for charts & tables
  const sp = kepegawaian?.statusPegawai || { pnsL: 16, pnsP: 18, cpnsL: 0, cpnsP: 0, pppkL: 21, pppkP: 23, pppkPwL: 5, pppkPwP: 2 };
  const gol = kepegawaian?.golongan || { ivD: 0, ivC: 0, ivB: 2, ivA: 2, iiiD: 3, iiiC: 3, iiiB: 5, iiiA: 6, iiD: 1, iiC: 0, iiB: 0, iiA: 0, iD: 0, iC: 0, iB: 0, iA: 0, golIX: 50, golV: 0, golVII: 13, golPW: 0 };
  const pend = kepegawaian?.pendidikan || { s3: 0, s2: 10, s1: 70, d4: 4, d3: 1, sma: 0, smp: 0, sd: 0 };

  const totalPns = sp.pnsL + sp.pnsP;
  const totalPppk = sp.pppkL + sp.pppkP;
  const totalPppkPw = sp.pppkPwL + sp.pppkPwP;
  const totalL = sp.pnsL + sp.cpnsL + sp.pppkL + sp.pppkPwL;
  const totalP = sp.pnsP + sp.cpnsP + sp.pppkP + sp.pppkPwP;
  const totalPegawaiAll = totalL + totalP || 85;

  const totalPendidikanAll = pend.s3 + pend.s2 + pend.s1 + pend.d4 + pend.d3 + pend.sma + pend.smp + pend.sd || 85;

  // Percentages
  const pnsPercent = Math.round((totalPns / totalPegawaiAll) * 100);
  const pppkPercent = Math.round((totalPppk / totalPegawaiAll) * 100);
  const pppkPwPercent = Math.round((totalPppkPw / totalPegawaiAll) * 100);

  const lPercent = Math.round((totalL / totalPegawaiAll) * 100);
  const pPercent = 100 - lPercent;

  // Golongan Subtotals for Chart
  const golIVTotal = gol.ivA + gol.ivB + gol.ivC + gol.ivD;
  const golIIITotal = gol.iiiA + gol.iiiB + gol.iiiC + gol.iiiD;
  const golIITotal = gol.iiA + gol.iiB + gol.iiC + gol.iiD;
  const golPppkIX = gol.golIX;
  const golPppkVII = gol.golVII;

  // DYNAMIC FILTERING: Omit zero columns for super simple & compact table view
  const statusPegawaiCols = [
    { label: 'PNS (L)', val: sp.pnsL },
    { label: 'PNS (P)', val: sp.pnsP },
    { label: 'CPNS (L)', val: sp.cpnsL },
    { label: 'CPNS (P)', val: sp.cpnsP },
    { label: 'PPPK (L)', val: sp.pppkL },
    { label: 'PPPK (P)', val: sp.pppkP },
    { label: 'PPPK PW (L)', val: sp.pppkPwL },
    { label: 'PPPK PW (P)', val: sp.pppkPwP },
  ].filter((c) => c.val > 0);

  const golonganCols = [
    { label: 'IV/d', val: gol.ivD },
    { label: 'IV/c', val: gol.ivC },
    { label: 'IV/b', val: gol.ivB },
    { label: 'IV/a', val: gol.ivA },
    { label: 'III/d', val: gol.iiiD },
    { label: 'III/c', val: gol.iiiC },
    { label: 'III/b', val: gol.iiiB },
    { label: 'III/a', val: gol.iiiA },
    { label: 'II/d', val: gol.iiD },
    { label: 'II/c', val: gol.iiC },
    { label: 'II/b', val: gol.iiB },
    { label: 'II/a', val: gol.iiA },
    { label: 'I/d', val: gol.iD },
    { label: 'I/c', val: gol.iC },
    { label: 'I/b', val: gol.iB },
    { label: 'I/a', val: gol.iA },
    { label: 'Gol IX (PPPK)', val: gol.golIX },
    { label: 'Gol V', val: gol.golV },
    { label: 'Gol VII (PPPK)', val: gol.golVII },
    { label: 'PW', val: gol.golPW },
  ].filter((c) => c.val > 0);

  const pendidikanCols = [
    { label: 'S3', val: pend.s3 },
    { label: 'S2', val: pend.s2 },
    { label: 'S1', val: pend.s1 },
    { label: 'D4', val: pend.d4 },
    { label: 'D3', val: pend.d3 },
    { label: 'SMA', val: pend.sma },
    { label: 'SMP', val: pend.smp },
    { label: 'SD', val: pend.sd },
  ].filter((c) => c.val > 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[92vh]"
        >
          {/* Modal Header */}
          <div className="bg-[#1A3628] text-white px-6 py-5 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20">
                <Building2 className="w-5 h-5 text-[#A75D42]" />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight">Profil Biro Administrasi Pimpinan</h2>
                <p className="text-xs text-emerald-100/80">
                  Pemerintah Daerah Provinsi Sulawesi Tengah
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
          <div className="bg-[#F9FAFB] border-b border-gray-200 px-6 pt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('tentang-kami')}
                className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl transition-all flex items-center gap-2 border-b-2 -mb-[1px] ${
                  activeTab === 'tentang-kami'
                    ? 'bg-white text-[#1A3628] border-[#1A3628] shadow-sm font-bold'
                    : 'text-gray-600 hover:text-gray-900 border-transparent'
                }`}
              >
                <Building2 className="w-4 h-4 text-[#A75D42]" />
                <span>Tentang Kami</span>
              </button>

              <button
                onClick={() => setActiveTab('profil-pimpinan')}
                className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl transition-all flex items-center gap-2 border-b-2 -mb-[1px] ${
                  activeTab === 'profil-pimpinan'
                    ? 'bg-white text-[#1A3628] border-[#1A3628] shadow-sm font-bold'
                    : 'text-gray-600 hover:text-gray-900 border-transparent'
                }`}
              >
                <User className="w-4 h-4 text-[#A75D42]" />
                <span>Profil Pimpinan Daerah</span>
              </button>

              <button
                onClick={() => setActiveTab('informasi-kepegawaian')}
                className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl transition-all flex items-center gap-2 border-b-2 -mb-[1px] ${
                  activeTab === 'informasi-kepegawaian'
                    ? 'bg-white text-[#1A3628] border-[#1A3628] shadow-sm font-bold'
                    : 'text-gray-600 hover:text-gray-900 border-transparent'
                }`}
              >
                <Users className="w-4 h-4 text-[#A75D42]" />
                <span>Informasi Kepegawaian</span>
              </button>
            </div>

            {/* Toggle View Mode (Grafik vs Tabel) */}
            {activeTab === 'informasi-kepegawaian' && (
              <div className="flex items-center gap-1 bg-gray-200/80 p-1 rounded-xl mb-2">
                <button
                  onClick={() => setViewMode('grafik')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    viewMode === 'grafik'
                      ? 'bg-[#1A3628] text-white shadow-sm'
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5 text-[#A75D42]" />
                  <span>Grafik Visual</span>
                </button>
                <button
                  onClick={() => setViewMode('tabel')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    viewMode === 'tabel'
                      ? 'bg-[#1A3628] text-white shadow-sm'
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                >
                  <Table className="w-3.5 h-3.5 text-[#A75D42]" />
                  <span>Tabel Ringkas</span>
                </button>
              </div>
            )}
          </div>

          {/* Modal Content Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            {/* 1. TENTANG KAMI */}
            {activeTab === 'tentang-kami' && tentangKami && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Profile Overview */}
                <div className="bg-[#F9FAFB] border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
                  <div className="w-24 h-24 rounded-2xl bg-white shadow-sm p-3 flex items-center justify-center shrink-0 border border-gray-200">
                    <img
                      src="/assets/logosulteng.png"
                      alt="Logo Sulteng"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#1A3628] border border-emerald-200 text-xs font-bold mb-2">
                      <Shield className="w-3.5 h-3.5 text-[#A75D42]" />
                      Sekretariat Daerah Prov. Sulteng
                    </div>
                    <h3 className="text-lg font-bold text-[#111827] mb-2">
                      Biro Administrasi Pimpinan (Adpim)
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {tentangKami.deskripsi}
                    </p>
                  </div>
                </div>

                {/* Visi & Misi */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden">
                    <h4 className="text-base font-bold text-[#111827] mb-3 flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#A75D42]" />
                      Visi Biro Adpim
                    </h4>
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      {tentangKami.visi}
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm relative overflow-hidden">
                    <h4 className="text-base font-bold text-[#111827] mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#1A3628]" />
                      Misi Utama
                    </h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      {tentangKami.misi.map((m, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#A75D42] mt-2 shrink-0" />
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Structure / Sub Bagian (Tupoksi) */}
                <div>
                  <h4 className="text-base font-bold text-[#111827] mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#1A3628]" />
                    Struktur Bagian & Tugas Pokok
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {tentangKami.tupoksi.map((t, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-[#F9FAFB] border border-gray-200">
                        <div className="w-8 h-8 rounded-lg bg-[#1A3628] text-white flex items-center justify-center font-bold mb-3 text-sm">
                          {t.no}
                        </div>
                        <h5 className="font-bold text-sm text-[#111827] mb-1">{t.nama}</h5>
                        <p className="text-xs text-gray-600">{t.deskripsi}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. PROFIL PIMPINAN DAERAH */}
            {activeTab === 'profil-pimpinan' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="text-center max-w-xl mx-auto mb-6">
                  <h3 className="text-lg font-bold text-[#111827]">Jajaran Pimpinan Daerah Provinsi Sulawesi Tengah</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Profil Gubernur, Wakil Gubernur, Sekretaris Daerah, dan Pejabat Biro Adpim Sulawesi Tengah.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {pimpinanList.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-4 items-center sm:items-start"
                    >
                      <div className="w-28 h-36 rounded-xl overflow-hidden shrink-0 border border-gray-200 bg-gray-100 shadow-inner">
                        {item.foto ? (
                          <img
                            src={item.foto}
                            alt={item.nama}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#1A3628] text-white font-bold">
                            <User className="w-12 h-12 text-[#A75D42]" />
                          </div>
                        )}
                      </div>
                      <div className="space-y-2 text-center sm:text-left flex-1">
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#1A3628] text-[11px] font-extrabold uppercase tracking-wider">
                          {item.jabatan}
                        </span>
                        <h4 className="font-bold text-base text-[#111827] leading-tight">
                          {item.nama}
                        </h4>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {item.deskripsi}
                        </p>
                        <div className="pt-2 text-xs font-bold text-[#A75D42] flex items-center justify-center sm:justify-start gap-1">
                          <span>{item.masaJabatan}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 3. INFORMASI KEPEGAWAIAN */}
            {activeTab === 'informasi-kepegawaian' && kepegawaian && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Executive Summary Metrics Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  <div className="p-4 rounded-2xl bg-[#1A3628] text-white text-center shadow-md">
                    <div className="text-3xl font-black">{totalPegawaiAll}</div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-100/90 mt-1">Total Pegawai</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-gray-200 text-center">
                    <div className="text-3xl font-black text-[#1A3628]">{totalPns}</div>
                    <div className="text-[11px] font-bold text-gray-700 mt-1">PNS / ASN ({pnsPercent}%)</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-gray-200 text-center">
                    <div className="text-3xl font-black text-[#A75D42]">{totalPppk}</div>
                    <div className="text-[11px] font-bold text-gray-700 mt-1">PPPK / ASN ({pppkPercent}%)</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-gray-200 text-center">
                    <div className="text-3xl font-black text-[#1A3628]">{totalPppkPw}</div>
                    <div className="text-[11px] font-bold text-gray-700 mt-1">PPPK PW / ASN ({pppkPwPercent}%)</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F9FAFB] border border-gray-200 text-center col-span-2 sm:col-span-1">
                    <div className="text-3xl font-black text-[#111827]">{totalL} / {totalP}</div>
                    <div className="text-[11px] font-bold text-gray-700 mt-1">Pria ({lPercent}%) / Wanita ({pPercent}%)</div>
                  </div>
                </div>

                {/* GRAPHIC VIEW MODE */}
                {viewMode === 'grafik' && (
                  <div className="space-y-6">
                    {/* ROW 1: DONUT CHART STATUS PEGAWAI & GENDER RATIO BAR */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* GRAFIK 1A: DONUT CHART STATUS PEGAWAI */}
                      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-bold text-sm text-[#111827] flex items-center gap-2">
                            <PieChartIcon className="w-4 h-4 text-[#A75D42]" />
                            Komposisi Status Pegawai
                          </h4>
                          <span className="text-[10px] bg-emerald-50 text-[#1A3628] border border-emerald-200 px-2 py-0.5 rounded font-extrabold">
                            {totalPegawaiAll} Pegawai
                          </span>
                        </div>

                        {/* Interactive SVG Donut Visual */}
                        <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
                          <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
                            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
                              <path
                                className="text-gray-100"
                                strokeWidth="4.5"
                                stroke="currentColor"
                                fill="none"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                              <path
                                className="text-[#1A3628] transition-all duration-700"
                                strokeDasharray={`${pppkPercent}, 100`}
                                strokeWidth="4.5"
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="none"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                              <path
                                className="text-[#A75D42] transition-all duration-700"
                                strokeDasharray={`${pnsPercent}, 100`}
                                strokeDashoffset={`-${pppkPercent}`}
                                strokeWidth="4.5"
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="none"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                              <path
                                className="text-gray-400 transition-all duration-700"
                                strokeDasharray={`${pppkPwPercent}, 100`}
                                strokeDashoffset={`-${pppkPercent + pnsPercent}`}
                                strokeWidth="4.5"
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="none"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                            </svg>
                            <div className="absolute text-center">
                              <span className="text-2xl font-black text-[#111827]">{totalPegawaiAll}</span>
                              <span className="block text-[9px] font-bold text-gray-500 uppercase">Total</span>
                            </div>
                          </div>

                          <div className="space-y-2.5 w-full sm:w-auto">
                            <div className="flex items-center justify-between gap-4 p-2.5 bg-[#F9FAFB] rounded-xl border border-gray-200">
                              <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-[#1A3628] shrink-0" />
                                <span className="text-xs font-bold text-[#111827]">PPPK Full Time</span>
                              </div>
                              <span className="text-xs font-extrabold text-[#1A3628]">{totalPppk} ({pppkPercent}%)</span>
                            </div>

                            <div className="flex items-center justify-between gap-4 p-2.5 bg-[#F9FAFB] rounded-xl border border-gray-200">
                              <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-[#A75D42] shrink-0" />
                                <span className="text-xs font-bold text-[#111827]">PNS / CPNS</span>
                              </div>
                              <span className="text-xs font-extrabold text-[#A75D42]">{totalPns} ({pnsPercent}%)</span>
                            </div>

                            <div className="flex items-center justify-between gap-4 p-2.5 bg-[#F9FAFB] rounded-xl border border-gray-200">
                              <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-gray-400 shrink-0" />
                                <span className="text-xs font-bold text-[#111827]">PPPK Paruh Waktu</span>
                              </div>
                              <span className="text-xs font-extrabold text-gray-700">{totalPppkPw} ({pppkPwPercent}%)</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* GRAFIK 1B: DEMOGRAFI GENDER */}
                      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-bold text-sm text-[#111827] flex items-center gap-2">
                              <Users className="w-4 h-4 text-[#1A3628]" />
                              Rasio Gender Pegawai
                            </h4>
                            <span className="text-[10px] bg-gray-100 text-gray-700 border border-gray-200 px-2 py-0.5 rounded font-extrabold">
                              Seimbang (1 : 1)
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mb-6">
                            Perbandingan komposisi pegawai Pria dan Wanita di lingkungan Biro Adpim.
                          </p>

                          <div className="space-y-4">
                            <div className="flex items-center justify-between text-xs font-extrabold">
                              <span className="text-[#1A3628] flex items-center gap-1.5">
                                👨 Laki-Laki: {totalL} Orang ({lPercent}%)
                              </span>
                              <span className="text-[#A75D42] flex items-center gap-1.5">
                                👩 Perempuan: {totalP} Orang ({pPercent}%)
                              </span>
                            </div>

                            <div className="h-4 bg-gray-100 rounded-full overflow-hidden flex shadow-inner">
                              <div
                                className="h-full bg-[#1A3628] transition-all duration-700"
                                style={{ width: `${lPercent}%` }}
                                title={`Laki-Laki: ${totalL} (${lPercent}%)`}
                              />
                              <div
                                className="h-full bg-[#A75D42] transition-all duration-700"
                                style={{ width: `${pPercent}%` }}
                                title={`Perempuan: ${totalP} (${pPercent}%)`}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-gray-100">
                          <div className="p-3 bg-[#F9FAFB] border border-gray-200 rounded-xl text-center">
                            <span className="text-[10px] text-gray-500 font-bold uppercase block">PNS Pria / Wanita</span>
                            <span className="text-xs font-black text-[#1A3628]">{sp.pnsL} Pria / {sp.pnsP} Wanita</span>
                          </div>
                          <div className="p-3 bg-[#F9FAFB] border border-gray-200 rounded-xl text-center">
                            <span className="text-[10px] text-gray-500 font-bold uppercase block">PPPK Pria / Wanita</span>
                            <span className="text-xs font-black text-[#A75D42]">{sp.pppkL + sp.pppkPwL} Pria / {sp.pppkP + sp.pppkPwP} Wanita</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ROW 2: BAR CHART DISTRIBUSI GOLONGAN */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-base text-[#111827] flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-[#1A3628]" />
                            Grafik Distribusi Golongan & Jabatan Pegawai
                          </h4>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Visualisasi distribusi kepangkatan ASN (PNS Gol IV-II) dan PPPK (Gol IX & VII).
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-4">
                        <div className="bg-[#F9FAFB] border border-gray-200 p-4 rounded-2xl flex flex-col justify-between space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-[#111827]">PPPK Gol IX</span>
                            <span className="px-2 py-0.5 bg-[#1A3628] text-white text-[10px] font-black rounded">
                              {golPppkIX} Pegawai
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                            <div
                              className="bg-[#1A3628] h-full rounded-full transition-all duration-700"
                              style={{ width: `${Math.min(100, (golPppkIX / totalPegawaiAll) * 100 * 1.5)}%` }}
                            />
                          </div>
                          <span className="text-[10px] text-gray-500">Jabatan Ahli / S1 (Dominan)</span>
                        </div>

                        <div className="bg-[#F9FAFB] border border-gray-200 p-4 rounded-2xl flex flex-col justify-between space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-[#111827]">PPPK Gol VII</span>
                            <span className="px-2 py-0.5 bg-[#A75D42] text-white text-[10px] font-black rounded">
                              {golPppkVII} Pegawai
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                            <div
                              className="bg-[#A75D42] h-full rounded-full transition-all duration-700"
                              style={{ width: `${Math.min(100, (golPppkVII / totalPegawaiAll) * 100 * 2.5)}%` }}
                            />
                          </div>
                          <span className="text-[10px] text-gray-500">Jabatan Terampil / D3</span>
                        </div>

                        <div className="bg-[#F9FAFB] border border-gray-200 p-4 rounded-2xl flex flex-col justify-between space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-[#111827]">Golongan III</span>
                            <span className="px-2 py-0.5 bg-gray-800 text-white text-[10px] font-black rounded">
                              {golIIITotal} Pegawai
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                            <div
                              className="bg-gray-800 h-full rounded-full transition-all duration-700"
                              style={{ width: `${Math.min(100, (golIIITotal / totalPegawaiAll) * 100 * 2.5)}%` }}
                            />
                          </div>
                          <span className="text-[10px] text-gray-500">PNS Penata (III/a - III/d)</span>
                        </div>

                        <div className="bg-[#F9FAFB] border border-gray-200 p-4 rounded-2xl flex flex-col justify-between space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-[#111827]">Golongan IV</span>
                            <span className="px-2 py-0.5 bg-[#1A3628] text-white text-[10px] font-black rounded">
                              {golIVTotal} Pegawai
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                            <div
                              className="bg-[#1A3628] h-full rounded-full transition-all duration-700"
                              style={{ width: `${Math.min(100, (golIVTotal / totalPegawaiAll) * 100 * 4)}%` }}
                            />
                          </div>
                          <span className="text-[10px] text-gray-500">PNS Pembina (IV/a & IV/b)</span>
                        </div>

                        <div className="bg-[#F9FAFB] border border-gray-200 p-4 rounded-2xl flex flex-col justify-between space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-[#111827]">Golongan II</span>
                            <span className="px-2 py-0.5 bg-gray-400 text-white text-[10px] font-black rounded">
                              {golIITotal} Pegawai
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                            <div
                              className="bg-gray-400 h-full rounded-full transition-all duration-700"
                              style={{ width: `${Math.min(100, (golIITotal / totalPegawaiAll) * 100 * 5)}%` }}
                            />
                          </div>
                          <span className="text-[10px] text-gray-500">PNS Pengatur (II/d)</span>
                        </div>
                      </div>
                    </div>

                    {/* ROW 3: HORIZONTAL PROGRESS BAR - JENJANG PENDIDIKAN */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-base text-[#111827] flex items-center gap-2">
                            <GraduationCap className="w-5 h-5 text-[#A75D42]" />
                            Grafik Jenjang Pendidikan Pegawai
                          </h4>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Kualifikasi tingkat pendidikan aparatur Biro Administrasi Pimpinan.
                          </p>
                        </div>
                        <span className="text-xs font-extrabold text-[#1A3628] bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200">
                          {Math.round(((pend.s1 + pend.s2 + pend.d4) / totalPendidikanAll) * 100)}% Berpendidikan Tinggi
                        </span>
                      </div>

                      <div className="space-y-3 pt-2">
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-[#111827]">Sarjana (S1)</span>
                            <span className="text-[#1A3628]">{pend.s1} Pegawai ({Math.round((pend.s1 / totalPendidikanAll) * 100)}%)</span>
                          </div>
                          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#1A3628] rounded-full transition-all duration-700"
                              style={{ width: `${(pend.s1 / totalPendidikanAll) * 100}%` }}
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-[#111827]">Magister / Pascasarjana (S2)</span>
                            <span className="text-[#A75D42]">{pend.s2} Pegawai ({Math.round((pend.s2 / totalPendidikanAll) * 100)}%)</span>
                          </div>
                          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#A75D42] rounded-full transition-all duration-700"
                              style={{ width: `${(pend.s2 / totalPendidikanAll) * 100}%` }}
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-[#111827]">Diploma IV (D4)</span>
                            <span className="text-[#1A3628]">{pend.d4} Pegawai ({Math.round((pend.d4 / totalPendidikanAll) * 100)}%)</span>
                          </div>
                          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-700 rounded-full transition-all duration-700"
                              style={{ width: `${(pend.d4 / totalPendidikanAll) * 100}%` }}
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-[#111827]">Diploma III (D3)</span>
                            <span className="text-gray-600">{pend.d3} Pegawai ({Math.round((pend.d3 / totalPendidikanAll) * 100)}%)</span>
                          </div>
                          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gray-500 rounded-full transition-all duration-700"
                              style={{ width: `${(pend.d3 / totalPendidikanAll) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TABEL VIEW MODE (COMPACT & SIMPLE: ONLY SHOW COLUMNS WITH DATA > 0) */}
                {viewMode === 'tabel' && (
                  <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
                    <div className="p-4 bg-[#1A3628] text-white flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Table className="w-5 h-5 text-[#A75D42]" />
                        <h4 className="font-bold text-sm tracking-wide uppercase">
                          Tabel Ringkas Data Kepegawaian (Hanya Kolom Terisi)
                        </h4>
                      </div>
                      <span className="text-[10px] bg-white/10 px-2.5 py-1 rounded-md font-mono border border-white/20">
                        Unit Kerja: {kepegawaian.unitKerja}
                      </span>
                    </div>

                    <div className="overflow-x-auto custom-scrollbar">
                      <table className="w-full text-center border-collapse text-xs">
                        <thead>
                          {/* Header Group */}
                          <tr className="bg-gray-100 text-gray-800 font-bold border-b border-gray-300 text-[11px]">
                            <th rowSpan={2} className="px-3 py-2 border-r border-gray-300 w-10">No</th>
                            <th rowSpan={2} className="px-4 py-2 border-r border-gray-300 text-left min-w-[180px]">Unit Kerja</th>
                            <th colSpan={statusPegawaiCols.length + 1} className="px-3 py-1.5 border-r border-gray-300 bg-emerald-50 text-[#1A3628]">
                              STATUS PEGAWAI
                            </th>
                            <th colSpan={3} className="px-3 py-1.5 border-r border-gray-300 bg-gray-100 text-gray-900">
                              JENIS KELAMIN
                            </th>
                            <th colSpan={golonganCols.length + 1} className="px-3 py-1.5 border-r border-gray-300 bg-emerald-50 text-[#1A3628]">
                              RINCIAN GOLONGAN
                            </th>
                            <th colSpan={pendidikanCols.length + 1} className="px-3 py-1.5 bg-orange-50 text-[#A75D42]">
                              JENJANG PENDIDIKAN
                            </th>
                          </tr>

                          {/* Sub-Header Columns */}
                          <tr className="bg-gray-50 text-gray-700 font-bold border-b border-gray-300 text-[10px]">
                            {/* Status Pegawai Active Columns */}
                            {statusPegawaiCols.map((c, i) => (
                              <th key={i} className="px-2 py-1.5 border-r border-gray-200">{c.label}</th>
                            ))}
                            <th className="px-2.5 py-1.5 border-r border-gray-300 bg-emerald-100 text-[#1A3628] font-black">TOTAL</th>

                            {/* Jenis Kelamin */}
                            <th className="px-2 py-1.5 border-r border-gray-200">L</th>
                            <th className="px-2 py-1.5 border-r border-gray-200">P</th>
                            <th className="px-2.5 py-1.5 border-r border-gray-300 bg-gray-200 text-gray-900 font-black">TOTAL</th>

                            {/* Golongan Active Columns */}
                            {golonganCols.map((c, i) => (
                              <th key={i} className="px-2 py-1.5 border-r border-gray-200">{c.label}</th>
                            ))}
                            <th className="px-2.5 py-1.5 border-r border-gray-300 bg-emerald-100 text-[#1A3628] font-black">TOTAL</th>

                            {/* Pendidikan Active Columns */}
                            {pendidikanCols.map((c, i) => (
                              <th key={i} className="px-2.5 py-1.5 border-r border-gray-200">{c.label}</th>
                            ))}
                            <th className="px-3 py-1.5 bg-orange-100 text-[#A75D42] font-black">TOTAL</th>
                          </tr>
                        </thead>

                        <tbody>
                          <tr className="bg-white hover:bg-gray-50 text-gray-900 font-bold border-b border-gray-200 text-xs">
                            <td className="px-3 py-3 border-r border-gray-300 font-normal text-gray-500">1</td>
                            <td className="px-4 py-3 border-r border-gray-300 text-left font-extrabold text-[#1A3628]">
                              {kepegawaian.unitKerja}
                            </td>

                            {/* Status Pegawai Values */}
                            {statusPegawaiCols.map((c, i) => (
                              <td key={i} className="px-2 py-3 border-r border-gray-200">{c.val}</td>
                            ))}
                            <td className="px-2.5 py-3 border-r border-gray-300 bg-emerald-50 text-[#1A3628] font-black text-sm">
                              {totalPegawaiAll}
                            </td>

                            {/* Gender Values */}
                            <td className="px-2.5 py-3 border-r border-gray-200">{totalL}</td>
                            <td className="px-2.5 py-3 border-r border-gray-200">{totalP}</td>
                            <td className="px-2.5 py-3 border-r border-gray-300 bg-gray-100 font-black text-sm">
                              {totalPegawaiAll}
                            </td>

                            {/* Golongan Values */}
                            {golonganCols.map((c, i) => (
                              <td key={i} className="px-2 py-3 border-r border-gray-200 font-bold">{c.val}</td>
                            ))}
                            <td className="px-2.5 py-3 border-r border-gray-300 bg-emerald-50 text-[#1A3628] font-black text-sm">
                              {totalPegawaiAll}
                            </td>

                            {/* Pendidikan Values */}
                            {pendidikanCols.map((c, i) => (
                              <td key={i} className="px-2.5 py-3 border-r border-gray-200 font-bold">{c.val}</td>
                            ))}
                            <td className="px-3 py-3 bg-orange-50 text-[#A75D42] font-black text-sm">
                              {totalPendidikanAll}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="bg-[#F9FAFB] border-t border-gray-200 px-6 py-4 flex items-center justify-between text-xs text-gray-500">
            <span>Biro Administrasi Pimpinan • Setda Prov. Sulteng</span>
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
