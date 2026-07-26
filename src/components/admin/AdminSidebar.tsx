import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Newspaper, 
  FileText, 
  Users, 
  ShieldCheck, 
  Activity, 
  Globe, 
  ChevronRight,
  Sparkles,
  Camera,
  LogOut,
  Building2,
  UserCheck
} from 'lucide-react';
import { RbacRole, RBAC_ROLES } from '../../data/adminMockData';

export type AdminTab = 'overview' | 'agenda' | 'news' | 'gallery' | 'ppid' | 'users' | 'logs' | 'profil-cms' | 'layanan-cms';

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  activeRole: RbacRole;
  pendingPpidCount: number;
  onExitToPublic: () => void;
  onLogout?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  setActiveTab,
  activeRole,
  pendingPpidCount,
  onExitToPublic,
  onLogout,
}) => {
  const roleInfo = RBAC_ROLES[activeRole];

  // Helper check if current role can view a specific tab
  const canAccessTab = (tab: AdminTab): boolean => {
    if (activeRole === 'Super_admin') return true;
    switch (tab) {
      case 'overview':
      case 'logs':
        return true;
      case 'agenda':
        return activeRole === 'Admin_protokol';
      case 'news':
      case 'gallery':
      case 'profil-cms':
      case 'layanan-cms':
        return activeRole === 'Admin_MKP';
      case 'ppid':
        return activeRole === 'Admin_ppid';
      case 'users':
        return false;
      default:
        return false;
    }
  };

  const navGroups: {
    title: string;
    items: {
      id: AdminTab;
      label: string;
      icon: React.FC<{ className?: string }>;
      badge?: number;
      roleLabel: string;
    }[];
  }[] = [
    {
      title: 'UTAMA',
      items: [
        { id: 'overview', label: 'Ringkasan CMS', icon: LayoutDashboard, roleLabel: 'Semua Peran' },
      ],
    },
    {
      title: 'MANAJEMEN NAVBAR & PROFIL',
      items: [
        { id: 'profil-cms', label: 'Kelola Menu Profil', icon: Building2, roleLabel: 'Kehumasan' },
        { id: 'layanan-cms', label: 'Kelola Menu Layanan', icon: UserCheck, roleLabel: 'Kehumasan' },
      ],
    },
    {
      title: 'MODUL KONTEN & PPID',
      items: [
        { id: 'agenda', label: 'Agenda Pimpinan', icon: Calendar, roleLabel: 'Keprotokolan' },
        { id: 'news', label: 'Berita & Press Kit', icon: Newspaper, roleLabel: 'Kehumasan' },
        { id: 'gallery', label: 'Galeri & Dokumentasi', icon: Camera, roleLabel: 'Kehumasan' },
        { id: 'ppid', label: 'Dokumen & Permohonan PPID', icon: FileText, badge: pendingPpidCount > 0 ? pendingPpidCount : undefined, roleLabel: 'PPID' },
      ],
    },
    {
      title: 'SISTEM & AKSES',
      items: [
        { id: 'users', label: 'Pengguna & RBAC', icon: Users, roleLabel: 'Super Admin' },
        { id: 'logs', label: 'Audit Trail Activity', icon: Activity, roleLabel: 'Audit Log' },
      ],
    },
  ];

  return (
    <aside className="w-72 bg-gradient-to-b from-[#12261B] via-[#1A3628] to-[#0E1B13] text-white flex flex-col justify-between h-screen sticky top-0 border-r border-[#244734] shadow-2xl shrink-0 z-30 overflow-y-auto custom-scrollbar select-none">
      {/* Top Header & User Role Badge */}
      <div className="flex-1 flex flex-col">
        {/* Brand Header */}
        <div className="p-5 border-b border-[#244734]/80 bg-[#0F2218]/50 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 border border-white/20 p-1.5 flex items-center justify-center rounded-2xl shrink-0 shadow-lg backdrop-blur-md">
              <img
                src="/assets/logosulteng.png"
                alt="Logo Sulawesi Tengah"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-white text-base tracking-tight leading-none">ADPIM SULTENG</h1>
                <span className="bg-[#A75D42] text-white text-[9px] uppercase tracking-widest font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                  CMS v2.0
                </span>
              </div>
              <p className="text-[11px] text-emerald-300/70 mt-1 font-medium">Biro Administrasi Pimpinan</p>
            </div>
          </div>

          {/* Current Active Role Card */}
          <div className="mt-4 p-3 bg-[#132A1E] border border-[#274B37] rounded-2xl text-xs shadow-inner">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-extrabold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A75D42]" /> Otorisasi Akses:
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Sistem Aktif" />
            </div>
            <div className="font-extrabold text-white text-sm">
              {roleInfo.name}
            </div>
            <p className="text-[10px] text-emerald-200/70 mt-0.5 line-clamp-2 leading-relaxed">
              {roleInfo.description}
            </p>
          </div>
        </div>

        {/* Grouped Navigation Links */}
        <nav className="p-4 space-y-5 flex-1">
          {navGroups.map((group, idx) => (
            <div key={idx} className="space-y-1">
              <div className="px-3 text-[10px] font-extrabold tracking-widest text-emerald-300/50 uppercase">
                {group.title}
              </div>

              {group.items.map((item) => {
                const isAccessible = canAccessTab(item.id);
                const isActive = activeTab === item.id;
                const Icon = item.icon;

                return (
                  <button
                    key={item.id}
                    onClick={() => isAccessible && setActiveTab(item.id)}
                    disabled={!isAccessible}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all duration-200 group relative ${
                      isActive
                        ? 'bg-[#A75D42] text-white shadow-lg shadow-[#A75D42]/30 translate-x-1'
                        : isAccessible
                        ? 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
                        : 'text-emerald-100/30 cursor-not-allowed opacity-40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                        isActive ? 'text-white' : isAccessible ? 'text-emerald-300' : 'text-emerald-100/30'
                      }`} />
                      <span>{item.label}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="bg-[#A75D42] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-sm animate-pulse">
                          {item.badge}
                        </span>
                      )}
                      {!isAccessible && (
                        <span className="text-[9px] bg-[#0E1B13] text-emerald-300/40 px-1.5 py-0.5 rounded-full font-mono">
                          Kunci
                        </span>
                      )}
                      {isActive && <ChevronRight className="w-3.5 h-3.5 text-white/80" />}
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Footer Navigation Bar */}
      <div className="p-4 border-t border-[#244734]/80 bg-[#0E1B13]/90 space-y-2 shrink-0">
        <div className="px-3 py-2 bg-[#173223] border border-[#274B37] rounded-xl flex items-center justify-between text-[11px]">
          <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#A75D42]" /> Zona WITA
          </span>
          <span className="font-mono text-white font-bold">{new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WITA</span>
        </div>

        <button
          onClick={onExitToPublic}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 border border-emerald-400/20 text-emerald-100 rounded-full hover:bg-[#A75D42] hover:border-[#A75D42] hover:text-white transition-all text-xs font-bold uppercase tracking-wider shadow-sm"
        >
          <Globe className="w-4 h-4" />
          <span>Ke Website Utama</span>
        </button>

        {onLogout && (
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-transparent text-gray-400 hover:text-red-300 transition-colors text-xs font-semibold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar Akun (Logout)</span>
          </button>
        )}
      </div>
    </aside>
  );
};
