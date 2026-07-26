import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AdminSidebar, AdminTab } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { OverviewTab } from './OverviewTab';
import { AgendaManagerTab } from './AgendaManagerTab';
import { NewsPressManagerTab } from './NewsPressManagerTab';
import { GalleryManagerTab } from './GalleryManagerTab';
import { PpidManagerTab } from './PpidManagerTab';
import { UserRbacManagerTab } from './UserRbacManagerTab';
import { ActivityLogTab } from './ActivityLogTab';
import { ProfilManagerTab } from './ProfilManagerTab';
import { LayananManagerTab } from './LayananManagerTab';

import { 
  AgendaItem, 
  NewsItem, 
  PpidDocument, 
  GalleryItem,
  MOCK_AGENDAS, 
  MOCK_NEWS, 
  MOCK_PPID_DOCS,
  MOCK_GALLERY
} from '../../data/mockData';

import { ShieldAlert, Lock, ArrowLeft } from 'lucide-react';
import { 
  RbacRole, 
  RBAC_ROLES,
  CmsUser, 
  CmsPpidRequest, 
  CmsActivityLog, 
  INITIAL_CMS_USERS, 
  INITIAL_PPID_REQUESTS, 
  INITIAL_ACTIVITY_LOGS 
} from '../../data/adminMockData';

import api from '../../api';
import { showSuccessToast, showErrorToast } from '../../utils/sweetalert';

function isTabAllowed(role: RbacRole, tab: AdminTab): boolean {
  if (role === 'Super_admin') return true;
  if (tab === 'overview' || tab === 'logs') return true;
  if (tab === 'agenda') return role === 'Admin_protokol';
  if (tab === 'news' || tab === 'gallery' || tab === 'profil-cms' || tab === 'layanan-cms') return role === 'Admin_MKP';
  if (tab === 'ppid') return role === 'Admin_ppid';
  return false;
}

interface AdminDashboardPageProps {
  onExitToPublic: () => void;
  onLogout?: () => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onExitToPublic, onLogout }) => {
  // Navigation & Role State
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [activeRole, setActiveRole] = useState<RbacRole>('Super_admin');

  // Datasets State
  const [agendas, setAgendas] = useState<AgendaItem[]>(MOCK_AGENDAS);
  const [newsList, setNewsList] = useState<NewsItem[]>(MOCK_NEWS);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(MOCK_GALLERY);
  const [ppidDocs, setPpidDocs] = useState<PpidDocument[]>(MOCK_PPID_DOCS);
  const [ppidRequests, setPpidRequests] = useState<CmsPpidRequest[]>(INITIAL_PPID_REQUESTS);
  const [users, setUsers] = useState<CmsUser[]>(INITIAL_CMS_USERS);
  const [activityLogs, setActivityLogs] = useState<CmsActivityLog[]>(INITIAL_ACTIVITY_LOGS);

  // Modal Trigger States
  const [isAddAgendaModalOpen, setIsAddAgendaModalOpen] = useState(false);
  const [isAddNewsModalOpen, setIsAddNewsModalOpen] = useState(false);
  const [isAddPpidDocModalOpen, setIsAddPpidDocModalOpen] = useState(false);

  // Load initial data from API Layer
  useEffect(() => {
    async function loadData() {
      // Run agenda scheduler WITA
      await api.agendas.runAgendaScheduler();

      const [agRes, newsRes, galRes, ppidDocRes, ppidReqRes, usersRes, logsRes] = await Promise.all([
        api.agendas.getAdminAgendas(),
        api.news.getAdminNews(),
        api.gallery.getAdminGallery(),
        api.ppid.getPublicDocuments(),
        api.ppid.getAdminRequests(),
        api.users.getUsers(),
        api.logs.getLogs(),
      ]);

      if (agRes.success && agRes.data.length > 0) setAgendas(agRes.data);
      if (newsRes.success && newsRes.data.length > 0) setNewsList(newsRes.data);
      if (galRes.success && galRes.data.length > 0) setGalleryItems(galRes.data);
      if (ppidDocRes.success && ppidDocRes.data.length > 0) setPpidDocs(ppidDocRes.data);
      if (ppidReqRes.success && ppidReqRes.data.length > 0) setPpidRequests(ppidReqRes.data);
      if (usersRes.success && usersRes.data.length > 0) setUsers(usersRes.data);
      if (logsRes.success && logsRes.data.length > 0) setActivityLogs(logsRes.data);
    }
    loadData();
  }, []);

  // Active Current User mock based on activeRole
  const currentUser: CmsUser = users.find((u) => u.role === activeRole) || users[0];

  const pendingPpidCount = ppidRequests.filter((r) => r.status === 'Menunggu' || r.status === 'Diproses').length;

  // Refresh Logs Helper
  const refreshLogs = async () => {
    const res = await api.logs.getLogs();
    if (res.success) setActivityLogs(res.data);
  };

  // Agenda Handlers via API
  const handleAddAgenda = async (newAgenda: Omit<AgendaItem, 'id'>) => {
    const res = await api.agendas.createAgenda(newAgenda, currentUser.name);
    if (res.success) {
      setAgendas((prev) => [res.data, ...prev]);
      showSuccessToast('Agenda pimpinan baru berhasil ditambahkan!');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal menambahkan agenda');
    }
  };

  const handleUpdateAgenda = async (updated: AgendaItem) => {
    const res = await api.agendas.updateAgenda(updated.id, updated, currentUser.name);
    if (res.success) {
      setAgendas((prev) => prev.map((a) => (a.id === updated.id ? res.data : a)));
      showSuccessToast('Data agenda pimpinan berhasil diperbarui!');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal memperbarui agenda');
    }
  };

  const handleDeleteAgenda = async (id: string) => {
    const res = await api.agendas.deleteAgenda(id, currentUser.name);
    if (res.success) {
      setAgendas((prev) => prev.filter((a) => a.id !== id));
      showSuccessToast('Agenda pimpinan berhasil dihapus.');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal menghapus agenda');
    }
  };

  // News Handlers via API
  const handleAddNews = async (newNews: Omit<NewsItem, 'id'>) => {
    const res = await api.news.createNews(newNews, currentUser.name);
    if (res.success) {
      setNewsList((prev) => [res.data, ...prev]);
      // Also update gallery
      const galRes = await api.gallery.getAdminGallery();
      if (galRes.success) setGalleryItems(galRes.data);
      showSuccessToast('Berita & rilis pers berhasil dipublikasikan!');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal membuat berita');
    }
  };

  const handleUpdateNews = async (updated: NewsItem) => {
    const res = await api.news.updateNews(updated.id, updated, currentUser.name);
    if (res.success) {
      setNewsList((prev) => prev.map((n) => (n.id === updated.id ? res.data : n)));
      showSuccessToast('Berita berhasil diperbarui!');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal memperbarui berita');
    }
  };

  const handleDeleteNews = async (id: string) => {
    const res = await api.news.deleteNews(id, currentUser.name);
    if (res.success) {
      setNewsList((prev) => prev.filter((n) => n.id !== id));
      showSuccessToast('Berita berhasil dihapus dari database.');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal menghapus berita');
    }
  };

  // Gallery Handlers via API
  const handleAddGalleryItem = async (newItem: Omit<GalleryItem, 'id'>) => {
    const res = await api.gallery.createGalleryItem(newItem, currentUser.name);
    if (res.success) {
      setGalleryItems((prev) => [res.data, ...prev]);
      showSuccessToast('Item galeri baru berhasil diunggah!');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal mengunggah galeri');
    }
  };

  const handleUpdateGalleryItem = async (updated: GalleryItem) => {
    const res = await api.gallery.updateGalleryItem(updated.id, updated, currentUser.name);
    if (res.success) {
      setGalleryItems((prev) => prev.map((g) => (g.id === updated.id ? res.data : g)));
      showSuccessToast('Item galeri berhasil diperbarui!');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal memperbarui galeri');
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    const res = await api.gallery.deleteGalleryItem(id, currentUser.name);
    if (res.success) {
      setGalleryItems((prev) => prev.filter((g) => g.id !== id));
      showSuccessToast('Item galeri berhasil dihapus.');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal menghapus galeri');
    }
  };

  // PPID Handlers via API
  const handleAddDocument = async (newDoc: Omit<PpidDocument, 'id'>) => {
    const res = await api.ppid.createDocument(newDoc, currentUser.name);
    if (res.success) {
      setPpidDocs((prev) => [res.data, ...prev]);
      showSuccessToast('Dokumen publik PPID berhasil diunggah!');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal mengunggah dokumen PPID');
    }
  };

  const handleDeleteDocument = async (id: string) => {
    const res = await api.ppid.deleteDocument(id, currentUser.name);
    if (res.success) {
      setPpidDocs((prev) => prev.filter((d) => d.id !== id));
      showSuccessToast('Dokumen PPID berhasil dihapus.');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal menghapus dokumen PPID');
    }
  };

  const handleUpdatePpidRequestStatus = async (id: string, status: CmsPpidRequest['status'], note?: string) => {
    const res = await api.ppid.respondRequest(id, status, note, currentUser.name);
    if (res.success) {
      setPpidRequests((prev) => prev.map((r) => (r.id === id ? res.data : r)));
      showSuccessToast(`Status permohonan informasi berhasil diubah menjadi ${status}!`);
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal memperbarui permohonan');
    }
  };

  // User RBAC Handlers via API
  const handleAddUser = async (user: Omit<CmsUser, 'id' | 'lastLogin'>) => {
    const res = await api.users.createUser(user, currentUser.name);
    if (res.success) {
      setUsers((prev) => [res.data, ...prev]);
      showSuccessToast('Pengguna staf baru berhasil didaftarkan!');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal menambahkan pengguna');
    }
  };

  const handleUpdateUserRole = async (userId: string, newRole: RbacRole) => {
    const res = await api.users.updateUser(userId, { role: newRole }, currentUser.name);
    if (res.success) {
      setUsers((prev) => prev.map((u) => (u.id === userId ? res.data : u)));
      showSuccessToast('Hak akses peran pengguna berhasil diperbarui!');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal memperbarui peran');
    }
  };

  const handleToggleUserStatus = async (userId: string) => {
    const target = users.find((u) => u.id === userId);
    if (!target) return;
    const newStatus = target.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
    const res = await api.users.updateUser(userId, { status: newStatus }, currentUser.name);
    if (res.success) {
      setUsers((prev) => prev.map((u) => (u.id === userId ? res.data : u)));
      showSuccessToast(`Status keaktifan pengguna berhasil diubah menjadi ${newStatus}!`);
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal menguraikan status pengguna');
    }
  };

  const handleEditUser = async (userId: string, updates: Partial<CmsUser>) => {
    const res = await api.users.updateUser(userId, updates, currentUser.name);
    if (res.success) {
      setUsers((prev) => prev.map((u) => (u.id === userId ? res.data : u)));
      showSuccessToast('Data & otorisasi pengguna berhasil diperbarui!');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal memperbarui pengguna');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    const res = await api.users.deleteUser(userId, currentUser.name);
    if (res.success) {
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      showSuccessToast('Pengguna staf berhasil dihapus dari sistem.');
      await refreshLogs();
    } else {
      showErrorToast(res.message || 'Gagal menghapus pengguna');
    }
  };


  // Check RBAC permission for currently selected tab
  const isAllowed = isTabAllowed(activeRole, activeTab);

  return (
    <div className="min-h-screen bg-[#F4F6F5] flex text-gray-900 selection:bg-[#A75D42] selection:text-white font-sans">
      {/* Sidebar Navigation */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeRole={activeRole}
        pendingPpidCount={pendingPpidCount}
        onExitToPublic={onExitToPublic}
        onLogout={onLogout}
      />

      {/* Main Right Content Panel */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Top Header Bar */}
        <AdminHeader
          currentUser={currentUser}
          activeRole={activeRole}
          onChangeRole={setActiveRole}
          pendingPpidCount={pendingPpidCount}
          onExitToPublic={onExitToPublic}
        />

        {/* Content Area Body */}
        <main className="p-6 md:p-8 flex-1">
          <AnimatePresence mode="wait">
            {!isAllowed ? (
              <motion.div
                key="access-denied"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-xl mx-auto my-12 p-8 bg-white border border-red-200 rounded-3xl shadow-xl text-center space-y-4"
              >
                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-gray-900">Akses Ditolak (RBAC Restriction)</h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Peran pengguna saat ini <span className="font-bold text-red-600">[{RBAC_ROLES[activeRole].name}]</span> tidak memiliki otorisasi untuk membuka modul tab ini.
                  </p>
                </div>
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl text-xs text-left space-y-2">
                  <div className="font-bold text-gray-700 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-red-500" /> Aturan Otorisasi Modul Tab Ini:
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Silakan ubah Peran Pengguna pada selector header kanan atas ke peranan yang sesuai (misal: Kehumasan / Super Admin) untuk mengakses.
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-center gap-4">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A3628] hover:bg-[#234534] text-white font-extrabold text-xs rounded-full uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 text-[#A75D42]" />
                    <span>Kembali ke Ringkasan CMS</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                {activeTab === 'overview' && (
                  <motion.div
                    key="tab-overview"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <OverviewTab
                      agendas={agendas}
                      news={newsList}
                      ppidDocs={ppidDocs}
                      ppidRequests={ppidRequests}
                      activityLogs={activityLogs}
                      activeRole={activeRole}
                      onNavigateTab={(t) => setActiveTab(t)}
                      onOpenAddAgendaModal={() => {
                        setActiveTab('agenda');
                        requestAnimationFrame(() => {
                          setIsAddAgendaModalOpen(true);
                        });
                      }}
                      onOpenAddNewsModal={() => {
                        setActiveTab('news');
                        requestAnimationFrame(() => {
                          setIsAddNewsModalOpen(true);
                        });
                      }}
                      onOpenAddPpidModal={() => {
                        setActiveTab('ppid');
                        requestAnimationFrame(() => {
                          setIsAddPpidDocModalOpen(true);
                        });
                      }}
                    />
                  </motion.div>
                )}

                {activeTab === 'profil-cms' && (
                  <motion.div
                    key="tab-profil-cms"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <ProfilManagerTab currentUserActor={currentUser.name} />
                  </motion.div>
                )}

                {activeTab === 'layanan-cms' && (
                  <motion.div
                    key="tab-layanan-cms"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <LayananManagerTab
                      currentUserActor={currentUser.name}
                      onNavigateToGallery={() => setActiveTab('gallery')}
                    />
                  </motion.div>
                )}

                {activeTab === 'agenda' && (
                  <motion.div
                    key="tab-agenda"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <AgendaManagerTab
                      agendas={agendas}
                      onAddAgenda={handleAddAgenda}
                      onUpdateAgenda={handleUpdateAgenda}
                      onDeleteAgenda={handleDeleteAgenda}
                      isAddModalOpen={isAddAgendaModalOpen}
                      setIsAddModalOpen={setIsAddAgendaModalOpen}
                    />
                  </motion.div>
                )}

                {activeTab === 'news' && (
                  <motion.div
                    key="tab-news"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <NewsPressManagerTab
                      news={newsList}
                      onAddNews={handleAddNews}
                      onUpdateNews={handleUpdateNews}
                      onDeleteNews={handleDeleteNews}
                      isAddModalOpen={isAddNewsModalOpen}
                      setIsAddModalOpen={setIsAddNewsModalOpen}
                    />
                  </motion.div>
                )}

                {activeTab === 'gallery' && (
                  <motion.div
                    key="tab-gallery"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <GalleryManagerTab
                      galleryItems={galleryItems}
                      onAddGalleryItem={handleAddGalleryItem}
                      onUpdateGalleryItem={handleUpdateGalleryItem}
                      onDeleteGalleryItem={handleDeleteGalleryItem}
                    />
                  </motion.div>
                )}

                {activeTab === 'ppid' && (
                  <motion.div
                    key="tab-ppid"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <PpidManagerTab
                      ppidDocs={ppidDocs}
                      ppidRequests={ppidRequests}
                      onAddDocument={handleAddDocument}
                      onDeleteDocument={handleDeleteDocument}
                      onUpdatePpidRequestStatus={handleUpdatePpidRequestStatus}
                      isAddDocModalOpen={isAddPpidDocModalOpen}
                      setIsAddDocModalOpen={setIsAddPpidDocModalOpen}
                    />
                  </motion.div>
                )}

                {activeTab === 'users' && (
                  <motion.div
                    key="tab-users"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <UserRbacManagerTab
                      users={users}
                      onAddUser={handleAddUser}
                      onUpdateUserRole={handleUpdateUserRole}
                      onToggleUserStatus={handleToggleUserStatus}
                      onEditUser={handleEditUser}
                      onDeleteUser={handleDeleteUser}
                    />
                  </motion.div>
                )}

                {activeTab === 'logs' && (
                  <motion.div
                    key="tab-logs"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    <ActivityLogTab logs={activityLogs} />
                  </motion.div>
                )}
              </>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
