import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { 
  UserPlus, 
  Search, 
  X,
  Edit3,
  Trash2,
  Power,
  Shield,
  AlertTriangle,
  CheckCircle2,
  UserCheck,
  UserX,
  Camera,
  Upload,
  Link,
  Image as ImageIcon
} from 'lucide-react';
import { CmsUser, RbacRole, RBAC_ROLES } from '../../data/adminMockData';

interface UserRbacManagerTabProps {
  users: CmsUser[];
  onAddUser: (newUser: Omit<CmsUser, 'id' | 'lastLogin'>) => void;
  onUpdateUserRole: (userId: string, newRole: RbacRole) => void;
  onToggleUserStatus: (userId: string) => void;
  onEditUser?: (userId: string, updates: Partial<CmsUser>) => void;
  onDeleteUser?: (userId: string) => void;
}

export const UserRbacManagerTab: React.FC<UserRbacManagerTabProps> = ({
  users,
  onAddUser,
  onUpdateUserRole,
  onToggleUserStatus,
  onEditUser,
  onDeleteUser,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // File input refs for avatar uploading
  const addFileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  // Edit modal state
  const [editingUser, setEditingUser] = useState<CmsUser | null>(null);
  const [editFormData, setEditFormData] = useState<{
    name: string;
    email: string;
    role: RbacRole;
    status: 'Aktif' | 'Nonaktif';
    avatar: string;
  }>({
    name: '',
    email: '',
    role: 'Admin_protokol',
    status: 'Aktif',
    avatar: '',
  });

  // Delete modal state
  const [deletingUser, setDeletingUser] = useState<CmsUser | null>(null);

  // Add user form state
  const [addFormData, setAddFormData] = useState({
    name: '',
    email: '',
    role: 'Admin_protokol' as RbacRole,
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
    onAddUser(addFormData);
    setIsAddModalOpen(false);
    setAddFormData({
      name: '',
      email: '',
      role: 'Admin_protokol',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      status: 'Aktif',
    });
  };

  const handleOpenEditModal = (user: CmsUser) => {
    setEditingUser(user);
    setEditFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      avatar: user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    });
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    if (onEditUser) {
      onEditUser(editingUser.id, editFormData);
    } else {
      // Fallback if onEditUser is not provided
      onUpdateUserRole(editingUser.id, editFormData.role);
    }
    setEditingUser(null);
  };

  const ConfirmDelete = () => {
    if (!deletingUser) return;
    if (onDeleteUser) {
      onDeleteUser(deletingUser.id);
    }
    setDeletingUser(null);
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
              <th className="py-4 px-5 text-center">Aksi Manajemen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium">
            {filteredUsers.map((u) => {
              const roleDetails = RBAC_ROLES[u.role];
              const isUserActive = u.status === 'Aktif';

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
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-extrabold rounded-full border ${
                      isUserActive
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${isUserActive ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                      {u.status}
                    </span>
                  </td>

                  <td className="py-4 px-5">
                    <div className="flex items-center justify-center gap-2">
                      {/* Toggle Status (Nonaktifkan / Aktifkan) */}
                      <button
                        onClick={() => onToggleUserStatus(u.id)}
                        title={isUserActive ? 'Menonaktifkan Akun Pengguna' : 'Mengaktifkan Akun Pengguna'}
                        className={`p-2 rounded-xl border transition-all flex items-center gap-1 text-[11px] font-bold ${
                          isUserActive
                            ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        <Power className="w-3.5 h-3.5" />
                        <span className="hidden xl:inline">
                          {isUserActive ? 'Nonaktifkan' : 'Aktifkan'}
                        </span>
                      </button>

                      {/* Edit Button */}
                      <button
                        onClick={() => handleOpenEditModal(u)}
                        title="Edit Data Pengguna & Role"
                        className="p-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-xl hover:bg-blue-100 transition-all flex items-center gap-1 text-[11px] font-bold"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span className="hidden xl:inline">Edit</span>
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => setDeletingUser(u)}
                        title="Hapus Akun Pengguna"
                        className="p-2 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl hover:bg-rose-100 transition-all flex items-center gap-1 text-[11px] font-bold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span className="hidden xl:inline">Hapus</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={6} className="py-12 text-center text-gray-500">
                  Tidak ada data pengguna yang ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      {isAddModalOpen && createPortal(
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsAddModalOpen(false)}
          />

          <div className="bg-white max-w-lg w-full p-8 rounded-3xl border border-gray-100 shadow-2xl relative z-10 my-auto animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-[#1A3628]/10 text-[#1A3628] rounded-xl">
                  <UserPlus className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-xl text-[#111827]">Tambah Pengguna Internal Staf Baru</h3>
              </div>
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
                <label className="block text-gray-700 font-bold mb-1">Nama Lengkap & Gelar Staf *</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Andi Wijaya, S.STP"
                  value={addFormData.name}
                  onChange={(e) => setAddFormData({ ...addFormData, name: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A3628]/20 focus:border-[#1A3628]"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Email Resmi Pemprov Sulteng *</label>
                <input
                  type="email"
                  required
                  placeholder="andi.adpim@sultengprov.go.id"
                  value={addFormData.email}
                  onChange={(e) => setAddFormData({ ...addFormData, email: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A3628]/20 focus:border-[#1A3628]"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Peran Otorisasi (RBAC Role) *</label>
                <select
                  value={addFormData.role}
                  onChange={(e) => setAddFormData({ ...addFormData, role: e.target.value as RbacRole })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1A3628]/20 focus:border-[#1A3628]"
                >
                  <option value="Super_admin">Super Admin (Akses Penuh Seluruh Modul)</option>
                  <option value="Admin_protokol">Admin Protokol (Agenda Pimpinan)</option>
                  <option value="Admin_MKP">Admin MKP (Berita, Media & Press Kit)</option>
                  <option value="Admin_ppid">Admin PPID (Dokumen & Permohonan Informasi)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Status Akun</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="add_status"
                      checked={addFormData.status === 'Aktif'}
                      onChange={() => setAddFormData({ ...addFormData, status: 'Aktif' })}
                      className="accent-[#1A3628]"
                    />
                    <span className="font-semibold text-gray-800">Aktif</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="add_status"
                      checked={addFormData.status === 'Nonaktif'}
                      onChange={() => setAddFormData({ ...addFormData, status: 'Nonaktif' })}
                      className="accent-[#1A3628]"
                    />
                    <span className="font-semibold text-gray-800">Nonaktif</span>
                  </label>
                </div>
              </div>

              {/* Unggah Foto Profil (Avatar) */}
              <div>
                <label className="block text-gray-700 font-bold mb-2">Unggah Foto Profil Staf (Avatar)</label>
                
                <input
                  type="file"
                  ref={addFileInputRef}
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        if (typeof reader.result === 'string') {
                          setAddFormData({ ...addFormData, avatar: reader.result });
                        }
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="hidden"
                />

                <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-gray-50/80 rounded-2xl border border-gray-200">
                  <div className="relative group shrink-0">
                    <img
                      src={addFormData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                      alt="Avatar Preview"
                      className="w-16 h-16 object-cover rounded-full border-2 border-white shadow-md"
                    />
                    <button
                      type="button"
                      onClick={() => addFileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white"
                      title="Unggah Foto"
                    >
                      <Camera className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex-1 w-full space-y-2">
                    <button
                      type="button"
                      onClick={() => addFileInputRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-white border border-gray-300 hover:border-[#1A3628] text-gray-700 hover:text-[#1A3628] font-bold rounded-xl text-xs shadow-sm transition-all"
                    >
                      <Upload className="w-4 h-4 text-[#A75D42]" />
                      <span>Unggah File Foto Staf (JPG, PNG, WebP)</span>
                    </button>

                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Atau tempelkan URL foto di sini..."
                        value={addFormData.avatar}
                        onChange={(e) => setAddFormData({ ...addFormData, avatar: e.target.value })}
                        className="w-full pl-8 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[11px] text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#1A3628]"
                      />
                      <Link className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                </div>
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

      {/* Edit User Modal */}
      {editingUser && createPortal(
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setEditingUser(null)}
          />

          <div className="bg-white max-w-lg w-full p-8 rounded-3xl border border-gray-100 shadow-2xl relative z-10 my-auto animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-xl text-[#111827]">Edit Data & Hak Akses Pengguna</h3>
                  <p className="text-xs text-gray-500">Ubah profil staf, foto profil, dan otorisasi peran RBAC</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4 text-xs">
              {/* Photo Upload / Avatar Section */}
              <div>
                <label className="block text-gray-700 font-bold mb-2">Foto Profil Staf (Avatar)</label>
                
                <input
                  type="file"
                  ref={editFileInputRef}
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        if (typeof reader.result === 'string') {
                          setEditFormData({ ...editFormData, avatar: reader.result });
                        }
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="hidden"
                />

                <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <div className="relative group shrink-0">
                    <img
                      src={editFormData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                      alt="Avatar Staf"
                      className="w-16 h-16 object-cover rounded-full border-2 border-white shadow-md"
                    />
                    <button
                      type="button"
                      onClick={() => editFileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white"
                      title="Ganti Foto"
                    >
                      <Camera className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex-1 w-full space-y-2">
                    <button
                      type="button"
                      onClick={() => editFileInputRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-white border border-blue-300 hover:border-blue-500 text-blue-700 font-bold rounded-xl text-xs shadow-sm transition-all"
                    >
                      <Upload className="w-4 h-4 text-blue-600" />
                      <span>Pilih Foto Baru dari Komputer</span>
                    </button>

                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Atau tempelkan URL foto di sini..."
                        value={editFormData.avatar}
                        onChange={(e) => setEditFormData({ ...editFormData, avatar: e.target.value })}
                        className="w-full pl-8 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[11px] text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      <Link className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Nama Lengkap & Gelar Staf *</label>
                <input
                  type="text"
                  required
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Email Resmi *</label>
                <input
                  type="email"
                  required
                  value={editFormData.email}
                  onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Peran Otorisasi (RBAC Role) *</label>
                <select
                  value={editFormData.role}
                  onChange={(e) => setEditFormData({ ...editFormData, role: e.target.value as RbacRole })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                >
                  <option value="Super_admin">Super Admin (Akses Penuh Seluruh Modul)</option>
                  <option value="Admin_protokol">Admin Protokol (Agenda Pimpinan)</option>
                  <option value="Admin_MKP">Admin MKP (Berita, Media & Press Kit)</option>
                  <option value="Admin_ppid">Admin PPID (Dokumen & Permohonan Informasi)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Status Keaktifan Akun *</label>
                <div className="flex gap-4 p-3 bg-gray-50 rounded-xl border border-gray-200">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="edit_status"
                      checked={editFormData.status === 'Aktif'}
                      onChange={() => setEditFormData({ ...editFormData, status: 'Aktif' })}
                      className="accent-[#1A3628]"
                    />
                    <span className="font-bold text-emerald-700">Aktif (Dapat Login)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="edit_status"
                      checked={editFormData.status === 'Nonaktif'}
                      onChange={() => setEditFormData({ ...editFormData, status: 'Nonaktif' })}
                      className="accent-rose-600"
                    />
                    <span className="font-bold text-rose-700">Nonaktif (Akses Dikunci)</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-5 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-full uppercase tracking-wider hover:bg-gray-200 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1A3628] text-white font-bold rounded-full uppercase tracking-wider hover:bg-[#234534] shadow-md transition-colors"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Delete User Confirmation Modal */}
      {deletingUser && createPortal(
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setDeletingUser(null)}
          />

          <div className="bg-white max-w-md w-full p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-2xl relative z-10 my-auto animate-fadeIn">
            <div className="flex items-center gap-3 text-rose-600 mb-4">
              <div className="p-3 bg-rose-100 rounded-2xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-gray-900">Konfirmasi Hapus Pengguna</h3>
                <p className="text-xs text-rose-600 font-semibold">Tindakan ini permanen</p>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl mb-5 flex items-center gap-3">
              <img
                src={deletingUser.avatar}
                alt={deletingUser.name}
                className="w-11 h-11 object-cover rounded-full border border-gray-300 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-extrabold text-sm text-gray-900 truncate">{deletingUser.name}</div>
                <div className="text-xs text-gray-500 truncate">{deletingUser.email}</div>
                <span className={`inline-block mt-1 px-2.5 py-0.5 text-[9px] font-extrabold rounded-full border ${RBAC_ROLES[deletingUser.role].badgeColor}`}>
                  {RBAC_ROLES[deletingUser.role].name}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed mb-6">
              Apakah Anda yakin ingin menghapus akun staf <span className="font-bold text-gray-900">{deletingUser.name}</span>? Pengguna ini tidak lagi dapat mengakses portal CMS Biro Adpim dan data riwayat aksi akan tetap tersimpan di audit log.
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingUser(null)}
                className="px-5 py-2.5 bg-gray-100 text-gray-700 text-xs font-bold rounded-full uppercase tracking-wider hover:bg-gray-200 transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={ConfirmDelete}
                className="px-6 py-2.5 bg-rose-600 text-white text-xs font-bold rounded-full uppercase tracking-wider hover:bg-rose-700 shadow-md transition-colors flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>Ya, Hapus Pengguna</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
