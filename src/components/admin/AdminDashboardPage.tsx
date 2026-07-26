import React, { useState } from 'react';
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

import { 
  RbacRole, 
  CmsUser, 
  CmsPpidRequest, 
  CmsActivityLog, 
  INITIAL_CMS_USERS, 
  INITIAL_PPID_REQUESTS, 
  INITIAL_ACTIVITY_LOGS 
} from '../../data/adminMockData';

interface AdminDashboardPageProps {
  onExitToPublic: () => void;
  onLogout?: () => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onExitToPublic, onLogout }) => {
  // Navigation & Role State
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [activeRole, setActiveRole] = useState<RbacRole>('super_admin');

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

  // Active Current User mock based on activeRole
  const currentUser: CmsUser = users.find((u) => u.role === activeRole) || users[0];

  const pendingPpidCount = ppidRequests.filter((r) => r.status === 'Menunggu' || r.status === 'Diproses').length;

  // Audit Log Helper
  const addAuditLog = (actionDescription: string, moduleName: 'Agenda' | 'Berita & Press Kit' | 'Galeri & Dokumentasi' | 'Dokumen PPID' | 'Permohonan PPID' | 'Pengguna & RBAC' | 'Sistem RBAC') => {
    const newLog: CmsActivityLog = {
      id: `log-${Date.now()}`,
      userName: currentUser.name,
      userRole: activeRole,
      action: 'UPDATE',
      module: moduleName,
      description: actionDescription,
      timestamp: `${new Date().toLocaleDateString('id-ID')} ${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WITA`,
      ipAddress: '180.252.19.42',
      status: 'Berhasil',
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  // Agenda Handlers
  const handleAddAgenda = (newAgenda: Omit<AgendaItem, 'id'>) => {
    const item: AgendaItem = { ...newAgenda, id: `ag-${Date.now()}` };
    setAgendas((prev) => [item, ...prev]);
    addAuditLog(`Menambahkan agenda pimpinan baru: "${item.title}"`, 'Agenda');
  };

  const handleUpdateAgenda = (updated: AgendaItem) => {
    setAgendas((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    addAuditLog(`Perbarui agenda pimpinan: "${updated.title}"`, 'Agenda');
  };

  const handleDeleteAgenda = (id: string) => {
    const target = agendas.find((a) => a.id === id);
    setAgendas((prev) => prev.filter((a) => a.id !== id));
    addAuditLog(`Menghapus agenda pimpinan: "${target?.title || id}"`, 'Agenda');
  };

  // News Handlers
  const handleAddNews = (newNews: Omit<NewsItem, 'id'>) => {
    const item: NewsItem = { ...newNews, id: `news-${Date.now()}` };
    setNewsList((prev) => [item, ...prev]);
    addAuditLog(`Menerbitkan rilis pers/berita baru: "${item.title}"`, 'Berita & Press Kit');
  };

  const handleUpdateNews = (updated: NewsItem) => {
    setNewsList((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
    addAuditLog(`Memperbarui rilis pers/berita: "${updated.title}"`, 'Berita & Press Kit');
  };

  const handleDeleteNews = (id: string) => {
    const target = newsList.find((n) => n.id === id);
    setNewsList((prev) => prev.filter((n) => n.id !== id));
    addAuditLog(`Menghapus rilis pers/berita: "${target?.title || id}"`, 'Berita & Press Kit');
  };

  // Gallery Handlers
  const handleAddGalleryItem = (newItem: Omit<GalleryItem, 'id'>) => {
    const item: GalleryItem = { ...newItem, id: `gal-${Date.now()}` };
    setGalleryItems((prev) => [item, ...prev]);
    // Synchronize to global MOCK_GALLERY for public page
    MOCK_GALLERY.unshift(item);
    addAuditLog(`Menambahkan dokumentasi visual galeri baru: "${item.title}"`, 'Galeri & Dokumentasi');
  };

  const handleUpdateGalleryItem = (updated: GalleryItem) => {
    setGalleryItems((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
    const mockIdx = MOCK_GALLERY.findIndex((g) => g.id === updated.id);
    if (mockIdx >= 0) {
      MOCK_GALLERY[mockIdx] = updated;
    }
    addAuditLog(`Memperbarui dokumentasi visual galeri: "${updated.title}"`, 'Galeri & Dokumentasi');
  };

  const handleDeleteGalleryItem = (id: string) => {
    const target = galleryItems.find((g) => g.id === id);
    setGalleryItems((prev) => prev.filter((g) => g.id !== id));
    const mockIdx = MOCK_GALLERY.findIndex((g) => g.id === id);
    if (mockIdx >= 0) {
      MOCK_GALLERY.splice(mockIdx, 1);
    }
    addAuditLog(`Menghapus dokumentasi visual galeri: "${target?.title || id}"`, 'Galeri & Dokumentasi');
  };

  // PPID Document Handlers
  const handleAddDocument = (newDoc: Omit<PpidDocument, 'id'>) => {
    const item: PpidDocument = { ...newDoc, id: `doc-${Date.now()}` };
    setPpidDocs((prev) => [item, ...prev]);
    addAuditLog(`Mengunggah dokumen publik PPID baru: "${item.title}"`, 'Dokumen PPID');
  };

  const handleDeleteDocument = (id: string) => {
    const target = ppidDocs.find((d) => d.id === id);
    setPpidDocs((prev) => prev.filter((d) => d.id !== id));
    addAuditLog(`Menghapus dokumen PPID: "${target?.title || id}"`, 'Dokumen PPID');
  };

  // PPID Request Status Handler
  const handleUpdatePpidRequestStatus = (requestId: string, status: 'Menunggu' | 'Diproses' | 'Disetujui' | 'Ditolak', responseNote?: string) => {
    setPpidRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status, responseNote } : r))
    );
    addAuditLog(`Merubah status permohonan PPID ${requestId} menjadi "${status}"`, 'Permohonan PPID');
  };

  // User RBAC Handlers
  const handleAddUser = (newUser: Omit<CmsUser, 'id' | 'lastLogin'>) => {
    const user: CmsUser = { ...newUser, id: `usr-${Date.now()}`, lastLogin: 'Belum Pernah' };
    setUsers((prev) => [...prev, user]);
    addAuditLog(`Menambahkan staf internal pengguna baru: "${user.name}" (${user.role})`, 'Pengguna & RBAC');
  };

  const handleUpdateUserRole = (userId: string, newRole: RbacRole) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)));
    addAuditLog(`Memperbarui otorisasi peran pengguna ID ${userId} menjadi "${newRole}"`, 'Pengguna & RBAC');
  };

  const handleToggleUserStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: u.status === 'Aktif' ? 'Nonaktif' : 'Aktif' } : u))
    );
    addAuditLog(`Ubah status keaktifan pengguna ID ${userId}`, 'Pengguna & RBAC');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-gray-900 font-sans selection:bg-[#1A3628] selection:text-white">
      {/* Sidebar Navigation */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeRole={activeRole}
        pendingPpidCount={pendingPpidCount}
        onExitToPublic={onExitToPublic}
        onLogout={onLogout}
      />

      {/* Right Column Layout */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <AdminHeader
          currentUser={currentUser}
          activeRole={activeRole}
          onChangeRole={(role) => {
            setActiveRole(role);
            addAuditLog(`Beralih simulasi peran RBAC menjadi "${role}"`, 'Sistem RBAC');
          }}
          pendingPpidCount={pendingPpidCount}
          onExitToPublic={onExitToPublic}
        />

        {/* Tab Content Display */}
        <main className="p-8 flex-1 max-w-7xl w-full mx-auto relative overflow-hidden">
          <AnimatePresence mode="popLayout">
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
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
