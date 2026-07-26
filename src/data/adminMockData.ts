import { AgendaItem, NewsItem, PpidDocument, MOCK_AGENDAS, MOCK_NEWS, MOCK_PPID_DOCS } from './mockData';

export type RbacRole = 'Super_admin' | 'Admin_protokol' | 'Admin_MKP' | 'Admin_ppid';

export interface RbacRoleInfo {
  id: RbacRole;
  name: string;
  description: string;
  badgeColor: string;
}

export const RBAC_ROLES: Record<RbacRole, RbacRoleInfo> = {
  Super_admin: {
    id: 'Super_admin',
    name: 'Super Admin',
    description: 'Akses penuh seluruh modul, konfigurasi sistem, dan manajemen pengguna',
    badgeColor: 'bg-red-100 text-red-800 border-red-200',
  },
  Admin_protokol: {
    id: 'Admin_protokol',
    name: 'Admin Protokol',
    description: 'Pengelolaan Agenda Pimpinan (Gubernur, Wagub, Sekda) & jadwal resmi',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  Admin_MKP: {
    id: 'Admin_MKP',
    name: 'Admin MKP',
    description: 'Publikasi Berita, Press Release, Galeri Foto/Video & Press Kit Jurnalis',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  Admin_ppid: {
    id: 'Admin_ppid',
    name: 'Admin PPID',
    description: 'Unggah Dokumen Publik (Renstra/Renja/SOP) & Respon Permohonan Informasi Warga',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
  },
};

export interface CmsUser {
  id: string;
  name: string;
  email: string;
  role: RbacRole;
  avatar: string;
  status: 'Aktif' | 'Nonaktif';
  lastLogin: string;
}

export interface CmsActivityLog {
  id: string;
  timestamp: string;
  userName: string;
  userRole: RbacRole;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'PUBLISH' | 'RESPONSE';
  module: 'Agenda' | 'Berita & Press Kit' | 'Galeri & Dokumentasi' | 'Dokumen PPID' | 'Permohonan PPID' | 'Pengguna & RBAC' | 'Sistem RBAC' | 'Profil' | 'Layanan';
  description: string;
  ipAddress: string;
  status: 'Berhasil' | 'Gagal';
}

export interface CmsPpidRequest {
  id: string;
  ticketNumber?: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  nik: string;
  category: 'Laporan Kinerja' | 'Anggaran & Keuangan' | 'Regulasi Birokrasi' | 'Lainnya';
  requestDetails: string;
  requestedDocName: string;
  status: 'Menunggu' | 'Diproses' | 'Disetujui' | 'Ditolak';
  dateSubmitted: string;
  responseNote?: string;
  responseDate?: string;
}

export const INITIAL_CMS_USERS: CmsUser[] = [
  {
    id: 'usr-1',
    name: 'H. Moh. Rizal, S.STP, M.Si',
    email: 'rizal.admin@sultengprov.go.id',
    role: 'Super_admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    status: 'Aktif',
    lastLogin: 'Hari ini, 09:42 WITA',
  },
  {
    id: 'usr-2',
    name: 'Ahmad Farhan, S.IP',
    email: 'farhan.protokol@sultengprov.go.id',
    role: 'Admin_protokol',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    status: 'Aktif',
    lastLogin: 'Hari ini, 08:15 WITA',
  },
  {
    id: 'usr-3',
    name: 'Dina Kusuma, S.I.Kom',
    email: 'dina.humas@sultengprov.go.id',
    role: 'Admin_MKP',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    status: 'Aktif',
    lastLogin: 'Kemarin, 16:30 WITA',
  },
  {
    id: 'usr-4',
    name: 'Budi Santoso, S.H.',
    email: 'budi.ppid@sultengprov.go.id',
    role: 'Admin_ppid',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    status: 'Aktif',
    lastLogin: '24 Okt 2024, 11:20 WITA',
  },
];

export const INITIAL_PPID_REQUESTS: CmsPpidRequest[] = [
  {
    id: 'req-001',
    applicantName: 'Dr. Hendra Wijaya',
    applicantEmail: 'hendra.wijaya@journal-press.id',
    applicantPhone: '0812-4455-6677',
    nik: '7271012304890002',
    category: 'Laporan Kinerja',
    requestDetails: 'Mohon berkas Rencana Kinerja Tahunan (RKT) Biro Adpim 2024 dan laporan realisasi fisik triwulan III untuk keperluan riset kehumasan.',
    requestedDocName: 'Laporan Realisasi Kinerja Triwulan III Adpim 2024',
    status: 'Menunggu',
    dateSubmitted: '25 Okt 2024, 14:20 WITA',
  },
  {
    id: 'req-002',
    applicantName: 'Siti Rahmawati',
    applicantEmail: 'siti.rahma@gmail.com',
    applicantPhone: '0852-9988-1122',
    nik: '7271035512920005',
    category: 'Anggaran & Keuangan',
    requestDetails: 'Permohonan salinan Dokumen Pelaksanaan Anggaran (DPA) sub-kegiatan pelayanan protokol pimpinan tahun 2024.',
    requestedDocName: 'Salinan DPA Pelayanan Protokol Pimpinan 2024',
    status: 'Diproses',
    dateSubmitted: '24 Okt 2024, 10:15 WITA',
  },
  {
    id: 'req-003',
    applicantName: 'Alif Kurniawan',
    applicantEmail: 'alif.kurnia@untad.ac.id',
    applicantPhone: '0813-7788-9900',
    nik: '7203021105980001',
    category: 'Regulasi Birokrasi',
    requestDetails: 'Permohonan dokumen Standar Operasional Prosedur (SOP) pengajuan liputan wartawan di Kantor Gubernur.',
    requestedDocName: 'SOP Akreditasi & Liputan Wartawan',
    status: 'Disetujui',
    dateSubmitted: '22 Okt 2024, 09:00 WITA',
    responseNote: 'Dokumen SOP resmi telah diverifikasi dan dikirimkan ke email pemohon.',
    responseDate: '23 Okt 2024, 11:30 WITA',
  },
  {
    id: 'req-004',
    applicantName: 'Rudi Hartono',
    applicantEmail: 'rudi.h@yahoo.com',
    applicantPhone: '0821-3344-5566',
    nik: '7205011908850003',
    category: 'Lainnya',
    requestDetails: 'Permohonan data pribadi kontak nomor telepon langsung seluruh jajaran Kepala Bagian di Biro Adpim.',
    requestedDocName: 'Daftar Kontak Pribadi Pejabat Adpim',
    status: 'Ditolak',
    dateSubmitted: '20 Okt 2024, 16:45 WITA',
    responseNote: 'Permohonan ditolak berdasarkan UU KIP No. 14 Tahun 2008 Pasal 17 (Informasi Dikecualikan terkait Data Pribadi).',
    responseDate: '21 Okt 2024, 08:30 WITA',
  },
];

export const INITIAL_ACTIVITY_LOGS: CmsActivityLog[] = [
  {
    id: 'log-101',
    timestamp: '25 Okt 2024, 14:25 WITA',
    userName: 'Ahmad Farhan, S.IP',
    userRole: 'Admin_protokol',
    action: 'CREATE',
    module: 'Agenda',
    description: 'Menambahkan agenda baru Gubernur: Rapat Persiapan Peringatan Hari Jadi Sulteng',
    ipAddress: '180.252.12.44',
    status: 'Berhasil',
  },
  {
    id: 'log-102',
    timestamp: '25 Okt 2024, 11:10 WITA',
    userName: 'Dina Kusuma, S.I.Kom',
    userRole: 'Admin_MKP',
    action: 'PUBLISH',
    module: 'Berita & Press Kit',
    description: 'Menerbitkan berita "Pemerintah Provinsi Percepat Digitalisasi Layanan Publik" beserta Paket Press Kit (.docx & .zip)',
    ipAddress: '180.252.12.89',
    status: 'Berhasil',
  },
  {
    id: 'log-103',
    timestamp: '24 Okt 2024, 16:05 WITA',
    userName: 'Budi Santoso, S.H.',
    userRole: 'Admin_ppid',
    action: 'RESPONSE',
    module: 'Permohonan PPID',
    description: 'Memperbarui status permohonan REQ-003 menjadi Disetujui dan mengirimkan file tanggapan',
    ipAddress: '180.252.14.12',
    status: 'Berhasil',
  },
  {
    id: 'log-104',
    timestamp: '24 Okt 2024, 09:30 WITA',
    userName: 'H. Moh. Rizal, S.STP, M.Si',
    userRole: 'Super_admin',
    action: 'UPDATE',
    module: 'Pengguna & RBAC',
    description: 'Mengubah hak akses pengguna Dina Kusuma menjadi Admin MKP',
    ipAddress: '180.252.10.01',
    status: 'Berhasil',
  },
  {
    id: 'log-105',
    timestamp: '23 Okt 2024, 15:40 WITA',
    userName: 'Budi Santoso, S.H.',
    userRole: 'Admin_ppid',
    action: 'CREATE',
    module: 'Dokumen PPID',
    description: 'Mengunggah dokumen baru: SOP Pengelolaan Media & Liputan 2024.pdf',
    ipAddress: '180.252.14.12',
    status: 'Berhasil',
  },
];
