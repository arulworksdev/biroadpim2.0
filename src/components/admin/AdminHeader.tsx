import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  UserCheck, 
  ChevronDown, 
  CheckCircle2, 
  Info,
  LogOut
} from 'lucide-react';
import { RbacRole, RBAC_ROLES, CmsUser } from '../../data/adminMockData';

interface AdminHeaderProps {
  currentUser: CmsUser;
  activeRole: RbacRole;
  onChangeRole: (role: RbacRole) => void;
  pendingPpidCount: number;
  onExitToPublic: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  currentUser,
  activeRole,
  onChangeRole,
  pendingPpidCount,
  onExitToPublic,
}) => {
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const activeRoleDetails = RBAC_ROLES[activeRole];

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      {/* Search Input */}
      <div className="flex items-center gap-3 w-80">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari agenda, berita, dokumen PPID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50/80 border border-gray-200/80 text-xs text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1A3628]/10 focus:border-[#1A3628] focus:bg-white transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Right Action Bar */}
      <div className="flex items-center gap-5">
        {/* DEMO TOOL: RBAC Role Switcher */}
        <div className="relative">
          <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold text-right mb-0.5">
            Simulasi Role RBAC:
          </div>
          <button
            onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
            className="flex items-center gap-2 px-3.5 py-1.5 bg-[#1A3628]/5 border border-[#1A3628]/20 rounded-full hover:bg-[#1A3628]/10 transition-colors text-xs font-bold text-[#1A3628] shadow-sm"
          >
            <UserCheck className="w-3.5 h-3.5 text-[#A75D42]" />
            <span>{activeRoleDetails.name}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-gray-500 transition-transform ${roleDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Role Dropdown Menu */}
          {roleDropdownOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-100 shadow-2xl rounded-2xl z-50 p-2.5 animate-fadeIn">
              <div className="p-2 border-b border-gray-100 mb-1">
                <div className="text-[11px] font-extrabold text-gray-800 uppercase tracking-wider">
                  Pilih Hak Akses Pengguna
                </div>
                <p className="text-[10px] text-gray-500 mt-0.5">
                  Ganti peran di bawah untuk menguji pembatasan fitur CMS secara langsung.
                </p>
              </div>

              <div className="space-y-1">
                {(Object.keys(RBAC_ROLES) as RbacRole[]).map((rKey) => {
                  const r = RBAC_ROLES[rKey];
                  const isSelected = activeRole === rKey;
                  return (
                    <button
                      key={rKey}
                      onClick={() => {
                        onChangeRole(rKey);
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left p-2.5 text-xs rounded-xl transition-all flex items-start justify-between ${
                        isSelected ? 'bg-[#1A3628] text-white shadow-md' : 'hover:bg-gray-50 text-gray-800'
                      }`}
                    >
                      <div>
                        <div className="font-bold flex items-center gap-1.5">
                          {r.name}
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-[#A75D42]" />}
                        </div>
                        <p className={`text-[10px] mt-0.5 ${isSelected ? 'text-emerald-100/80' : 'text-gray-500'}`}>
                          {r.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Notifications Icon Button */}
        <div className="relative">
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            className="relative p-2 rounded-full text-gray-600 hover:text-[#1A3628] hover:bg-gray-100 transition-colors"
            title="Notifikasi Masuk"
          >
            <Bell className="w-5 h-5" />
            {pendingPpidCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#A75D42] text-white text-[9px] font-bold flex items-center justify-center rounded-full animate-pulse shadow-sm">
                {pendingPpidCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {notifDropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-100 shadow-2xl rounded-2xl z-50 p-3.5 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-2">
                <h4 className="font-bold text-xs text-gray-900 uppercase tracking-wider">Notifikasi Masuk</h4>
                <span className="text-[10px] bg-[#A75D42] text-white font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                  {pendingPpidCount} Baru
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {pendingPpidCount > 0 ? (
                  <div className="p-3 bg-amber-50/80 border-l-4 border-[#A75D42] rounded-xl flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#A75D42] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-gray-900 text-xs">Permohonan PPID Menunggu Balasan</div>
                      <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">
                        Terdapat {pendingPpidCount} berkas permohonan informasi publik dari warga yang butuh verifikasi Staf PPID.
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 py-3 text-center text-xs">Tidak ada notifikasi pending saat ini.</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-gray-200" />

        {/* Logged in User Profile Info */}
        <div className="flex items-center gap-3">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-9 h-9 object-cover rounded-full border border-gray-200 shadow-sm"
          />
          <div className="hidden md:block">
            <div className="text-xs font-bold text-gray-900 leading-tight">{currentUser.name}</div>
            <div className="text-[10px] text-gray-500">{currentUser.email}</div>
          </div>

          <button
            onClick={onExitToPublic}
            className="p-2 text-gray-400 hover:text-[#A75D42] rounded-full hover:bg-gray-100 transition-colors ml-1"
            title="Keluar / Kembali ke Publik"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
