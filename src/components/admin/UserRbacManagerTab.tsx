import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  UserPlus, 
  Search, 
  X
} from 'lucide-react';
import { CmsUser, RbacRole, RBAC_ROLES } from '../../data/adminMockData';

interface UserRbacManagerTabProps {
  users: CmsUser[];
  onAddUser: (newUser: Omit<CmsUser, 'id' | 'lastLogin'>) => void;
  onUpdateUserRole: (userId: string, newRole: RbacRole) => void;
  onToggleUserStatus: (userId: string) => void;
}

export const UserRbacManagerTab: React.FC<UserRbacManagerTabProps> = ({
  users,
  onAddUser,
  onUpdateUserRole,
  onToggleUserStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'keprotokolan' as RbacRole,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    status: 'Aktif' as 'Aktif' | 'Nonaktif',
  });

  const filteredUsers = users.filter((u) => {
    const matchesRole = selectedRoleFilter === 'all' || u.role === selectedRoleFilter;
    const matchesSearch = 
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddUser(formData);
    setIsAddModalOpen(false);
    setFormData({
      name: '',
      email: '',
      role: 'keprotokolan',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      status: 'Aktif',
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div>
          <div className="text-xs uppercase tracking-widest text-red-700 font-extrabold mb-1">
            Modul Khusus Super Admin
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">Manajemen Pengguna & Hak Akses (RBAC)</h2>
          <p className="text-xs text-gray-500 mt-1 font-normal">
            Atur akun internal staf Biro Adpim, alokasi peran (Super Admin, Keprotokolan, Kehumasan, PPID), dan otorisasi.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#1A3628] text-white rounded-full hover:bg-[#234534] transition-all hover:scale-[1.02] text-xs font-bold uppercase tracking-wider shadow-md shrink-0"
        >
          <UserPlus className="w-4 h-4 text-[#A75D42]" />
          <span>Tambah Pengguna Staf Baru</span>
        </button>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 p-1 bg-gray-100/80 rounded-full overflow-x-auto">
          <button
            onClick={() => setSelectedRoleFilter('all')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
              selectedRoleFilter === 'all'
                ? 'bg-[#1A3628] text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Semua Peran
          </button>
          {(Object.keys(RBAC_ROLES) as RbacRole[]).map((rKey) => (
            <button
              key={rKey}
              onClick={() => setSelectedRoleFilter(rKey)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
                selectedRoleFilter === rKey
                  ? 'bg-[#1A3628] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {RBAC_ROLES[rKey].name}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama atau email staf..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50/80 border border-gray-200 text-xs text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1A3628]/10 focus:border-[#1A3628] focus:bg-white transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#1A3628] text-white uppercase tracking-wider font-extrabold text-[11px]">
            <tr>
              <th className="py-4 px-5">Pengguna Staf</th>
              <th className="py-4 px-5">Peran (RBAC Role)</th>
              <th className="py-4 px-5">Wewenang Modul</th>
              <th className="py-4 px-5">Login Terakhir</th>
              <th className="py-4 px-5">Status Akun</th>
              <th className="py-4 px-5 text-right">Ubah Peran / Akses</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium">
            {filteredUsers.map((u) => {
              const roleDetails = RBAC_ROLES[u.role];
              return (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <img
                        src={u.avatar}
                        alt={u.name}
                        className="w-9 h-9 object-cover rounded-full border border-gray-200 shadow-sm shrink-0"
                      />
                      <div>
                        <div className="font-extrabold text-gray-900">{u.name}</div>
                        <div className="text-[11px] text-gray-500">{u.email}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-5">
                    <span className={`px-3 py-1 text-[10px] font-extrabold rounded-full border ${roleDetails.badgeColor}`}>
                      {roleDetails.name}
                    </span>
                  </td>

                  <td className="py-4 px-5 text-gray-600 max-w-xs">
                    <p className="line-clamp-2 text-[11px] font-normal">{roleDetails.description}</p>
                  </td>

                  <td className="py-4 px-5 text-gray-500 text-[11px] font-mono font-semibold">
                    {u.lastLogin}
                  </td>

                  <td className="py-4 px-5">
                    <button
                      onClick={() => onToggleUserStatus(u.id)}
                      className={`px-3 py-1 text-[10px] font-extrabold rounded-full transition-all ${
                        u.status === 'Aktif'
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {u.status}
                    </button>
                  </td>

                  <td className="py-4 px-5 text-right">
                    <select
                      value={u.role}
                      onChange={(e) => onUpdateUserRole(u.id, e.target.value as RbacRole)}
                      className="p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 focus:bg-white"
                    >
                      {(Object.keys(RBAC_ROLES) as RbacRole[]).map((rKey) => (
                        <option key={rKey} value={rKey}>
                          Set: {RBAC_ROLES[rKey].name}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add User Modal (Portal Render) */}
      {isAddModalOpen && createPortal(
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsAddModalOpen(false)}
          />

          <div className="bg-white max-w-lg w-full p-8 rounded-3xl border border-gray-100 shadow-2xl relative z-10 my-auto animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
              <h3 className="font-extrabold text-xl text-[#111827]">Tambah Pengguna Internal Staf Baru</h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Nama Lengkap & Gelar Staf</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Andi Wijaya, S.STP"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Email Resmi Pemprov Sulteng</label>
                <input
                  type="email"
                  required
                  placeholder="andi.adpim@sultengprov.go.id"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Peran Otorisasi (RBAC Role)</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as RbacRole })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs"
                >
                  <option value="super_admin">Super Admin (Akses Penuh Seluruh Modul)</option>
                  <option value="keprotokolan">Staf Keprotokolan (Agenda Pimpinan)</option>
                  <option value="kehumasan">Staf Kehumasan (Berita & Press Kit)</option>
                  <option value="ppid">Staf PPID (Dokumen & Permohonan Informasi)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-5 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-full uppercase tracking-wider hover:bg-gray-200 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1A3628] text-white font-bold rounded-full uppercase tracking-wider hover:bg-[#234534] shadow-md transition-colors"
                >
                  Daftarkan Staf Baru
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
