import React from 'react';
import { 
  Calendar, 
  Newspaper, 
  FileText, 
  Plus, 
  ArrowUpRight, 
  AlertCircle,
  Zap,
  Activity
} from 'lucide-react';
import { AgendaItem, NewsItem, PpidDocument } from '../../data/mockData';
import { CmsPpidRequest, CmsActivityLog, RbacRole } from '../../data/adminMockData';

interface OverviewTabProps {
  agendas: AgendaItem[];
  news: NewsItem[];
  ppidDocs: PpidDocument[];
  ppidRequests: CmsPpidRequest[];
  activityLogs: CmsActivityLog[];
  activeRole: RbacRole;
  onNavigateTab: (tab: 'agenda' | 'news' | 'ppid' | 'users' | 'logs') => void;
  onOpenAddAgendaModal: () => void;
  onOpenAddNewsModal: () => void;
  onOpenAddPpidModal: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  agendas,
  news,
  ppidDocs,
  ppidRequests,
  activityLogs,
  activeRole,
  onNavigateTab,
  onOpenAddAgendaModal,
  onOpenAddNewsModal,
  onOpenAddPpidModal,
}) => {
  const pendingRequests = ppidRequests.filter((r) => r.status === 'Menunggu' || r.status === 'Diproses').length;
  const upcomingAgendasCount = agendas.filter((a) => a.status === 'Akan Datang' || a.status === 'Berlangsung').length;

  const canManageAgenda = activeRole === 'Super_admin' || activeRole === 'Admin_protokol';
  const canManageNews = activeRole === 'Super_admin' || activeRole === 'Admin_MKP';
  const canManagePpid = activeRole === 'Super_admin' || activeRole === 'Admin_ppid';

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Banner Welcome */}
      <div className="bg-gradient-to-r from-[#142B1F] via-[#1A3628] to-[#12241B] text-white p-8 sm:p-10 relative overflow-hidden rounded-3xl border-l-8 border-[#A75D42] shadow-xl">
        <div className="max-w-3xl relative z-10">
          <div className="text-xs uppercase tracking-widest text-[#E0A899] font-extrabold mb-2 flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#A75D42]" /> Dynamic Admin Dashboard & Control Center
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2 leading-tight">
            Selamat Datang di Portal CMS Biro Adpim Sulteng
          </h2>
          <p className="text-emerald-100/80 text-xs sm:text-sm leading-relaxed mt-2 font-normal">
            Kelola agenda resmi pimpinan (Gubernur, Wagub, Sekda), publikasikan rilis pers dan media kit jurnalis, serta proses permohonan informasi publik (PPID) dengan transparan dan responsif.
          </p>
        </div>

        {/* Decorative Watermark */}
        <div className="absolute right-6 -bottom-8 font-extrabold text-9xl text-[#234534]/30 select-none pointer-events-none tracking-tighter">
          ADPIM
        </div>
      </div>

      {/* Impact Stats Grid (Using DESIGN.md 56px Terracotta Big Numbers with rounded-2xl smooth cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stat 1: Agenda Pimpinan */}
        <div 
          onClick={() => canManageAgenda && onNavigateTab('agenda')}
          className={`bg-white p-6 rounded-2xl border border-gray-100 transition-all duration-300 shadow-sm ${
            canManageAgenda ? 'hover:border-[#1A3628] hover:shadow-xl cursor-pointer group hover:-translate-y-1' : 'opacity-70 cursor-not-allowed'
          }`}
        >
          <div className="flex items-center justify-between text-gray-500 mb-3">
            <span className="text-xs uppercase tracking-wider font-extrabold text-gray-400">Agenda Aktif</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#1A3628] flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="text-5xl font-extrabold text-[#A75D42] tracking-tight leading-none mb-2">
            {upcomingAgendasCount}
          </div>
          <div className="flex items-center justify-between text-xs text-gray-600 border-t border-gray-100 pt-3 mt-3 font-semibold">
            <span>Dari Total {agendas.length} Agenda</span>
            {canManageAgenda ? <ArrowUpRight className="w-4 h-4 text-[#A75D42]" /> : <span className="text-[10px] text-gray-400">Khusus Protokol</span>}
          </div>
        </div>

        {/* Stat 2: Berita & Press Kit */}
        <div 
          onClick={() => canManageNews && onNavigateTab('news')}
          className={`bg-white p-6 rounded-2xl border border-gray-100 transition-all duration-300 shadow-sm ${
            canManageNews ? 'hover:border-[#1A3628] hover:shadow-xl cursor-pointer group hover:-translate-y-1' : 'opacity-70 cursor-not-allowed'
          }`}
        >
          <div className="flex items-center justify-between text-gray-500 mb-3">
            <span className="text-xs uppercase tracking-wider font-extrabold text-gray-400">Berita & Press Kit</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#1A3628] flex items-center justify-center">
              <Newspaper className="w-5 h-5" />
            </div>
          </div>
          <div className="text-5xl font-extrabold text-[#A75D42] tracking-tight leading-none mb-2">
            {news.length}
          </div>
          <div className="flex items-center justify-between text-xs text-gray-600 border-t border-gray-100 pt-3 mt-3 font-semibold">
            <span>Siaran Pers & Dokumen .docx</span>
            {canManageNews ? <ArrowUpRight className="w-4 h-4 text-[#A75D42]" /> : <span className="text-[10px] text-gray-400">Khusus MKP</span>}
          </div>
        </div>

        {/* Stat 3: Dokumen PPID */}
        <div 
          onClick={() => canManagePpid && onNavigateTab('ppid')}
          className={`bg-white p-6 rounded-2xl border border-gray-100 transition-all duration-300 shadow-sm ${
            canManagePpid ? 'hover:border-[#1A3628] hover:shadow-xl cursor-pointer group hover:-translate-y-1' : 'opacity-70 cursor-not-allowed'
          }`}
        >
          <div className="flex items-center justify-between text-gray-500 mb-3">
            <span className="text-xs uppercase tracking-wider font-extrabold text-gray-400">Dokumen PPID</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#1A3628] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="text-5xl font-extrabold text-[#A75D42] tracking-tight leading-none mb-2">
            {ppidDocs.length}
          </div>
          <div className="flex items-center justify-between text-xs text-gray-600 border-t border-gray-100 pt-3 mt-3 font-semibold">
            <span>Renstra, Renja & SOP</span>
            {canManagePpid ? <ArrowUpRight className="w-4 h-4 text-[#A75D42]" /> : <span className="text-[10px] text-gray-400">Khusus PPID</span>}
          </div>
        </div>

        {/* Stat 4: Permohonan PPID Pending */}
        <div 
          onClick={() => canManagePpid && onNavigateTab('ppid')}
          className={`bg-white p-6 rounded-2xl border border-gray-100 transition-all duration-300 shadow-sm ${
            canManagePpid ? 'hover:border-[#1A3628] hover:shadow-xl cursor-pointer group hover:-translate-y-1' : 'opacity-70 cursor-not-allowed'
          }`}
        >
          <div className="flex items-center justify-between text-gray-500 mb-3">
            <span className="text-xs uppercase tracking-wider font-extrabold text-gray-400">Permohonan Warga</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-[#A75D42] flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-5xl font-extrabold text-[#A75D42] tracking-tight leading-none mb-2">
            {pendingRequests}
          </div>
          <div className="flex items-center justify-between text-xs text-gray-600 border-t border-gray-100 pt-3 mt-3 font-semibold">
            <span>Butuh Verifikasi Staf</span>
            <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">Pending</span>
          </div>
        </div>
      </div>

      {/* Quick Action Shortcuts */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
          <div>
            <h3 className="font-extrabold text-lg text-[#111827] tracking-tight">Aksi Cepat Manajemen Konten</h3>
            <p className="text-xs text-gray-500 mt-0.5">Pintas pembuatan konten sesuai wewenang peran Anda</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={onOpenAddAgendaModal}
            disabled={!canManageAgenda}
            className={`flex items-center justify-center gap-2 p-4 rounded-2xl text-xs font-bold uppercase tracking-wider shadow-md transition-all ${
              canManageAgenda
                ? 'bg-[#1A3628] text-white hover:bg-[#234534] hover:scale-[1.02]'
                : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed opacity-60'
            }`}
          >
            <Plus className="w-4 h-4 text-[#A75D42]" />
            <span>Tambah Agenda Pimpinan</span>
            {!canManageAgenda && <span className="text-[10px] bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">Terkunci</span>}
          </button>

          <button
            onClick={onOpenAddNewsModal}
            disabled={!canManageNews}
            className={`flex items-center justify-center gap-2 p-4 rounded-2xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all ${
              canManageNews
                ? 'bg-white border border-gray-200 text-gray-800 hover:border-[#1A3628] hover:text-[#1A3628] hover:scale-[1.02]'
                : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed opacity-60'
            }`}
          >
            <Plus className="w-4 h-4 text-[#A75D42]" />
            <span>Tulis Berita & Press Kit</span>
            {!canManageNews && <span className="text-[10px] bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">Terkunci</span>}
          </button>

          <button
            onClick={onOpenAddPpidModal}
            disabled={!canManagePpid}
            className={`flex items-center justify-center gap-2 p-4 rounded-2xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all ${
              canManagePpid
                ? 'bg-white border border-gray-200 text-gray-800 hover:border-[#1A3628] hover:text-[#1A3628] hover:scale-[1.02]'
                : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed opacity-60'
            }`}
          >
            <Plus className="w-4 h-4 text-[#A75D42]" />
            <span>Unggah Dokumen PPID</span>
            {!canManagePpid && <span className="text-[10px] bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">Terkunci</span>}
          </button>
        </div>
      </div>

      {/* Main Grid: Agenda Hari Ini vs Live Activity Audit Log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Agenda Pimpinan Hari Ini */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#1A3628] flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">Agenda Pimpinan Hari Ini</h3>
            </div>
            <button
              onClick={() => onNavigateTab('agenda')}
              className="text-xs text-[#A75D42] font-bold hover:underline flex items-center gap-1"
            >
              Lihat Semua <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {agendas.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl border border-gray-100 hover:border-gray-300 transition-all flex items-start justify-between bg-gray-50/50 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                      item.official === 'gubernur' 
                        ? 'bg-amber-100 text-amber-800' 
                        : item.official === 'wagub'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {item.official}
                    </span>
                    <span className="text-xs text-gray-500 font-semibold">{item.time}</span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-900 line-clamp-1 mt-1">{item.title}</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 font-medium">{item.location}</p>
                </div>

                <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full shrink-0 ${
                  item.status === 'Berlangsung'
                    ? 'bg-emerald-600 text-white'
                    : item.status === 'Akan Datang'
                    ? 'bg-[#1A3628] text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Audit Activity Log Stream */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-[#A75D42] flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900">Aktivitas Sistem Terakhir (Audit Log)</h3>
            </div>
            <button
              onClick={() => onNavigateTab('logs')}
              className="text-xs text-[#A75D42] font-bold hover:underline flex items-center gap-1"
            >
              Log Lengkap <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {activityLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="p-4 rounded-2xl border-l-4 border-[#1A3628] bg-gray-50/80 text-xs hover:bg-white hover:shadow-md transition-all">
                <div className="flex items-center justify-between text-gray-500 text-[10px] mb-1">
                  <span className="font-bold text-gray-800">{log.userName} ({log.userRole})</span>
                  <span>{log.timestamp}</span>
                </div>
                <p className="text-gray-900 font-medium text-xs leading-relaxed">{log.description}</p>
                <div className="mt-2 flex items-center gap-2 text-[10px]">
                  <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full font-mono font-semibold">{log.module}</span>
                  <span className="text-emerald-700 font-bold">Status: {log.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
