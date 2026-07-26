import { ApiResponse } from './types';
import { logsApi } from './logs';

export interface FotoResmiItem {
  id: string;
  nama: string;
  jabatan: string;
  busana: string;
  fotoUrl: string;
  resolusi: string;
  status: 'Aktif' | 'Arsip';
}

export interface PidatoItem {
  id: string;
  title: string;
  speaker: string;
  date: string;
  event: string;
  fileSize: string;
  summary: string;
  naskahLengkap?: string;
  status?: 'Published' | 'Draft';
}

const DEFAULT_FOTO_RESMI: FotoResmiItem[] = [
  {
    id: 'fresmi-1',
    nama: 'H. Rusdy Mastura',
    jabatan: 'Gubernur Sulawesi Tengah',
    busana: 'Pakaian Dinas Upacara (PDU) & Jas Resmi',
    fotoUrl: '/assets/gubernur.jpeg',
    resolusi: 'HD 300 DPI',
    status: 'Aktif',
  },
  {
    id: 'fresmi-2',
    nama: "Drs. H. Ma'mun Amir",
    jabatan: 'Wakil Gubernur Sulawesi Tengah',
    busana: 'Pakaian Dinas Upacara (PDU) & Jas Resmi',
    fotoUrl: '/assets/wagub.jpeg',
    resolusi: 'HD 300 DPI',
    status: 'Aktif',
  },
  {
    id: 'fresmi-3',
    nama: 'Dra. Novalina, M.M.',
    jabatan: 'Sekretaris Daerah Sulteng',
    busana: 'Pakaian PDH Korpri & Jas Kedinasan',
    fotoUrl: '/assets/sekda.jpg',
    resolusi: 'HD 300 DPI',
    status: 'Aktif',
  },
  {
    id: 'fresmi-4',
    nama: 'Eddy Nicolas Lesnusa, S.Sos.',
    jabatan: 'Kepala Biro Administrasi Pimpinan',
    busana: 'Pakaian PDH Korpri & Jas Kedinasan',
    fotoUrl: '/assets/Logo-05.png',
    resolusi: 'HD 300 DPI',
    status: 'Aktif',
  },
];

const DEFAULT_PIDATO: PidatoItem[] = [
  {
    id: 'pid-1',
    title: 'Sambutan Governor Pada Musrenbang RKPD Provinsi Sulawesi Tengah 2025',
    speaker: 'H. Rusdy Mastura (Gubernur Sulteng)',
    date: '18 Oktober 2024',
    event: 'Musrenbang Provinsi',
    fileSize: '1.8 MB',
    summary: 'Penegakan komitmen pembangunan berbasis daya saing daerah, hilirisasi industri, dan pengentasan kemiskinan ekstrem di Sulawesi Tengah.',
    naskahLengkap: 'BISMILLAHIRRAHMANIRRAHIM, ASSALAMU\'ALAIKUM WR. WB. Yang Saya Hormati Para Unsur Forum Koordinasi Pimpinan Daerah Provinsi Sulawesi Tengah...',
    status: 'Published',
  },
  {
    id: 'pid-2',
    title: 'Pidato Utama Rapat Paripurna DPRD HUT Ke-60 Provinsi Sulawesi Tengah',
    speaker: 'H. Rusdy Mastura (Gubernur Sulteng)',
    date: '13 April 2024',
    event: 'Rapat Paripurna Istimewa DPRD',
    fileSize: '2.4 MB',
    summary: 'Refleksi perjalanan 60 tahun Sulawesi Tengah serta capaian indikator pembangunan makro ekonomi daerah.',
    naskahLengkap: 'BISMILLAHIRRAHMANIRRAHIM, ASSALAMU\'ALAIKUM WR. WB. Puji dan syukur marilah kita panjatkan ke hadirat Allah SWT...',
    status: 'Published',
  },
  {
    id: 'pid-3',
    title: 'Sambutan Pengarahan Wakil Gubernur Pada Rapat Koordinasi Penanganan Stunting',
    speaker: 'Drs. H. Ma\'mun Amir (Wakil Gubernur Sulteng)',
    date: '05 September 2024',
    event: 'Rakor TPPS Provinsi',
    fileSize: '1.2 MB',
    summary: 'Instruksi percepatan intervensi spesifik dan sensitif penurunan angka stunting terpadu di 13 kabupaten/kota.',
    naskahLengkap: 'BISMILLAHIRRAHMANIRRAHIM, ASSALAMU\'ALAIKUM WR. WB. Para Kepala OPD dan Tim Percepatan Penanganan Stunting yang saya hormati...',
    status: 'Published',
  },
];

const STORAGE_KEYS = {
  FOTO_RESMI: 'adpim_cms_foto_resmi',
  PIDATO: 'adpim_cms_pidato',
};

export const layananApi = {
  // --- FOTO RESMI ---
  async getFotoResmi(): Promise<ApiResponse<FotoResmiItem[]>> {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FOTO_RESMI);
      if (saved) {
        return { success: true, data: JSON.parse(saved) };
      }
    } catch (e) {
      console.error(e);
    }
    return { success: true, data: DEFAULT_FOTO_RESMI };
  },

  async createFotoResmi(item: Omit<FotoResmiItem, 'id'>, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<FotoResmiItem>> {
    const list = (await this.getFotoResmi()).data || [];
    const newItem: FotoResmiItem = {
      ...item,
      id: `fresmi-${Date.now()}`,
    };
    const updated = [newItem, ...list];
    localStorage.setItem(STORAGE_KEYS.FOTO_RESMI, JSON.stringify(updated));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'CREATE',
      module: 'Layanan',
      description: `Menambahkan foto resmi pimpinan: ${newItem.nama}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data: newItem };
  },

  async updateFotoResmi(updatedItem: FotoResmiItem, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<FotoResmiItem>> {
    const list = (await this.getFotoResmi()).data || [];
    const updated = list.map((f) => (f.id === updatedItem.id ? updatedItem : f));
    localStorage.setItem(STORAGE_KEYS.FOTO_RESMI, JSON.stringify(updated));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'UPDATE',
      module: 'Layanan',
      description: `Memperbarui foto resmi pimpinan: ${updatedItem.nama}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data: updatedItem };
  },

  async deleteFotoResmi(id: string, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<boolean>> {
    const list = (await this.getFotoResmi()).data || [];
    const updated = list.filter((f) => f.id !== id);
    localStorage.setItem(STORAGE_KEYS.FOTO_RESMI, JSON.stringify(updated));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'DELETE',
      module: 'Layanan',
      description: `Menghapus foto resmi dengan ID: ${id}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data: true };
  },

  // --- PIDATO PIMPINAN ---
  async getPidato(): Promise<ApiResponse<PidatoItem[]>> {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PIDATO);
      if (saved) {
        return { success: true, data: JSON.parse(saved) };
      }
    } catch (e) {
      console.error(e);
    }
    return { success: true, data: DEFAULT_PIDATO };
  },

  async createPidato(item: Omit<PidatoItem, 'id'>, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<PidatoItem>> {
    const list = (await this.getPidato()).data || [];
    const newItem: PidatoItem = {
      ...item,
      id: `pid-${Date.now()}`,
    };
    const updated = [newItem, ...list];
    localStorage.setItem(STORAGE_KEYS.PIDATO, JSON.stringify(updated));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'CREATE',
      module: 'Layanan',
      description: `Menambahkan naskah pidato: ${newItem.title}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data: newItem };
  },

  async updatePidato(updatedItem: PidatoItem, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<PidatoItem>> {
    const list = (await this.getPidato()).data || [];
    const updated = list.map((p) => (p.id === updatedItem.id ? updatedItem : p));
    localStorage.setItem(STORAGE_KEYS.PIDATO, JSON.stringify(updated));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'UPDATE',
      module: 'Layanan',
      description: `Memperbarui naskah pidato: ${updatedItem.title}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data: updatedItem };
  },

  async deletePidato(id: string, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<boolean>> {
    const list = (await this.getPidato()).data || [];
    const updated = list.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PIDATO, JSON.stringify(updated));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'DELETE',
      module: 'Layanan',
      description: `Menghapus naskah pidato dengan ID: ${id}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data: true };
  },
};
