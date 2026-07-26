import { ApiResponse } from './types';
import { logsApi } from './logs';

export interface TentangKamiData {
  deskripsi: string;
  visi: string;
  misi: string[];
  tupoksi: {
    no: string;
    nama: string;
    deskripsi: string;
  }[];
}

export interface ProfilPimpinanItem {
  id: string;
  nama: string;
  jabatan: string;
  role: 'gubernur' | 'wagub' | 'sekda' | 'kabiro' | 'lainnya';
  foto: string;
  masaJabatan: string;
  deskripsi: string;
}

export interface StatusPegawaiDetail {
  pnsL: number;
  pnsP: number;
  cpnsL: number;
  cpnsP: number;
  pppkL: number;
  pppkP: number;
  pppkPwL: number;
  pppkPwP: number;
}

export interface GolonganDetail {
  ivD: number;
  ivC: number;
  ivB: number;
  ivA: number;
  iiiD: number;
  iiiC: number;
  iiiB: number;
  iiiA: number;
  iiD: number;
  iiC: number;
  iiB: number;
  iiA: number;
  iD: number;
  iC: number;
  iB: number;
  iA: number;
  golIX: number;
  golV: number;
  golVII: number;
  golPW: number;
}

export interface PendidikanDetail {
  s3: number;
  s2: number;
  s1: number;
  d4: number;
  d3: number;
  sma: number;
  smp: number;
  sd: number;
}

export interface KepegawaianData {
  unitKerja: string;
  statusPegawai: StatusPegawaiDetail;
  golongan: GolonganDetail;
  pendidikan: PendidikanDetail;
  layananList: string[];
}

const DEFAULT_TENTANG_KAMI: TentangKamiData = {
  deskripsi: 'Biro Administrasi Pimpinan Setda Provinsi Sulawesi Tengah mempunyai tugas menyelenggarakan pengolahan bahan materi pimpinan, pelaksanaan keprotokolan pimpinan, serta komunikasi dan dokumentasi pimpinan daerah secara proaktif, akuntabel, dan transparan.',
  visi: '"Terwujudnya Pelayanan Administrasi, Keprotokolan, dan Komunikasi Pimpinan Daerah Sulawesi Tengah yang Profesional, Responsif, dan Berintegritas Menuju Sulawesi Tengah Lebih Sejahtera dan Lebih Maju."',
  misi: [
    'Menyediakan bahan materi dan penyusunan naskah pidato pimpinan yang rasional dan terstruktur.',
    'Menyelenggarakan standar layanan keprotokolan pimpinan yang prima dan responsif.',
    'Mengembangkan penyebarluasan informasi & publisitas agenda pimpinan berbasis media digital.',
  ],
  tupoksi: [
    {
      no: '01',
      nama: 'Bagian Perencanaan & Keuangan',
      deskripsi: 'Pengelolaan anggaran, perencanaan kerja internal, dan administrasi operasional biro.',
    },
    {
      no: '02',
      nama: 'Bagian Materi & Komunikasi',
      deskripsi: 'Penyusunan naskah sambutan, rilis media resmi, dan pengelolaan kanal komunikasi pimpinan.',
    },
    {
      no: '03',
      nama: 'Bagian Keprotokolan',
      deskripsi: 'Pengaturan tata tempat, acara, penghormatan, dan pengawalan kunker pimpinan daerah.',
    },
  ],
};

const DEFAULT_PIMPINAN: ProfilPimpinanItem[] = [
  {
    id: 'pimp-1',
    nama: 'H. Rusdy Mastura',
    jabatan: 'Gubernur Sulawesi Tengah',
    role: 'gubernur',
    foto: '/assets/gubernur.jpeg',
    masaJabatan: 'Periode Masa Jabatan 2021 - Present',
    deskripsi: 'Mewujudkan Sulawesi Tengah yang maju, mandiri, dan berdaya saing melalui penguatan infrastruktur dan ekonomi daerah.',
  },
  {
    id: 'pimp-2',
    nama: "Drs. H. Ma'mun Amir",
    jabatan: 'Wakil Gubernur Sulawesi Tengah',
    role: 'wagub',
    foto: '/assets/wagub.jpeg',
    masaJabatan: 'Periode Masa Jabatan 2021 - Present',
    deskripsi: 'Fokus pada pengawasan reformasi birokrasi, penanganan stunting, serta pemberdayaan ekonomi kemasyarakatan.',
  },
  {
    id: 'pimp-3',
    nama: 'Dra. Novalina, M.M.',
    jabatan: 'Sekretaris Daerah Sulawesi Tengah',
    role: 'sekda',
    foto: '/assets/sekda.jpg',
    masaJabatan: 'Sekretaris Daerah Prov. Sulteng',
    deskripsi: 'Mengendalikan administrasi pemerintahan daerah, koordinasi lintas OPD, dan percepatan program prioritas provinsi.',
  },
  {
    id: 'pimp-4',
    nama: 'Eddy Nicolas Lesnusa, S.Sos.',
    jabatan: 'Kepala Biro Administrasi Pimpinan',
    role: 'kabiro',
    foto: '/assets/Logo-05.png',
    masaJabatan: 'Kepala Biro Administrasi Pimpinan',
    deskripsi: 'Memimpin pengelolaan keprotokolan, materi komunikasi pimpinan, dan administrasi operasional internal biro.',
  },
];

const DEFAULT_KEPEGAWAIAN: KepegawaianData = {
  unitKerja: 'BIRO ADMINISTRASI PIMPINAN',
  statusPegawai: {
    pnsL: 16,
    pnsP: 18,
    cpnsL: 0,
    cpnsP: 0,
    pppkL: 21,
    pppkP: 23,
    pppkPwL: 5,
    pppkPwP: 2,
  },
  golongan: {
    ivD: 0,
    ivC: 0,
    ivB: 2,
    ivA: 2,
    iiiD: 3,
    iiiC: 3,
    iiiB: 5,
    iiiA: 6,
    iiD: 1,
    iiC: 0,
    iiB: 0,
    iiA: 0,
    iD: 0,
    iC: 0,
    iB: 0,
    iA: 0,
    golIX: 50,
    golV: 0,
    golVII: 13,
    golPW: 0,
  },
  pendidikan: {
    s3: 0,
    s2: 10,
    s1: 70,
    d4: 4,
    d3: 1,
    sma: 0,
    smp: 0,
    sd: 0,
  },
  layananList: [
    'Usul Kenaikan Pangkat & Gaji Berkala',
    'Pengajuan Cuti & Izin Dinas',
    'Pencatatan Presensi Digital SKP',
    'Layanan Diklat & Pengembangan Kompetensi',
  ],
};

const STORAGE_KEYS = {
  TENTANG_KAMI: 'adpim_cms_tentang_kami',
  PIMPINAN: 'adpim_cms_pimpinan',
  KEPEGAWAIAN: 'adpim_cms_kepegawaian_v2',
};

export const profilApi = {
  // --- TENTANG KAMI ---
  async getTentangKami(): Promise<ApiResponse<TentangKamiData>> {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TENTANG_KAMI);
      if (saved) {
        return { success: true, data: JSON.parse(saved) };
      }
    } catch (e) {
      console.error(e);
    }
    return { success: true, data: DEFAULT_TENTANG_KAMI };
  },

  async updateTentangKami(data: TentangKamiData, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<TentangKamiData>> {
    localStorage.setItem(STORAGE_KEYS.TENTANG_KAMI, JSON.stringify(data));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'UPDATE',
      module: 'Profil',
      description: 'Memperbarui data Visi, Misi & Tupoksi Biro Adpim (Tentang Kami)',
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data };
  },

  // --- PROFIL PIMPINAN ---
  async getPimpinan(): Promise<ApiResponse<ProfilPimpinanItem[]>> {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PIMPINAN);
      if (saved) {
        return { success: true, data: JSON.parse(saved) };
      }
    } catch (e) {
      console.error(e);
    }
    return { success: true, data: DEFAULT_PIMPINAN };
  },

  async createPimpinan(item: Omit<ProfilPimpinanItem, 'id'>, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<ProfilPimpinanItem>> {
    const pimpinanList = (await this.getPimpinan()).data || [];
    const newItem: ProfilPimpinanItem = {
      ...item,
      id: `pimp-${Date.now()}`,
    };
    const updated = [newItem, ...pimpinanList];
    localStorage.setItem(STORAGE_KEYS.PIMPINAN, JSON.stringify(updated));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'CREATE',
      module: 'Profil',
      description: `Menambahkan profil pimpinan daerah: ${newItem.nama}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data: newItem };
  },

  async updatePimpinan(updatedItem: ProfilPimpinanItem, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<ProfilPimpinanItem>> {
    const pimpinanList = (await this.getPimpinan()).data || [];
    const updated = pimpinanList.map((p) => (p.id === updatedItem.id ? updatedItem : p));
    localStorage.setItem(STORAGE_KEYS.PIMPINAN, JSON.stringify(updated));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'UPDATE',
      module: 'Profil',
      description: `Memperbarui profil pimpinan daerah: ${updatedItem.nama}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data: updatedItem };
  },

  async deletePimpinan(id: string, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<boolean>> {
    const pimpinanList = (await this.getPimpinan()).data || [];
    const updated = pimpinanList.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PIMPINAN, JSON.stringify(updated));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'DELETE',
      module: 'Profil',
      description: `Menghapus profil pimpinan dengan ID: ${id}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data: true };
  },

  // --- INFORMASI KEPEGAWAIAN ---
  async getKepegawaian(): Promise<ApiResponse<KepegawaianData>> {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.KEPEGAWAIAN);
      if (saved) {
        return { success: true, data: JSON.parse(saved) };
      }
    } catch (e) {
      console.error(e);
    }
    return { success: true, data: DEFAULT_KEPEGAWAIAN };
  },

  async updateKepegawaian(data: KepegawaianData, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<KepegawaianData>> {
    localStorage.setItem(STORAGE_KEYS.KEPEGAWAIAN, JSON.stringify(data));
    await logsApi.createLog({
      userName: actor,
      userRole: 'Admin_MKP',
      action: 'UPDATE',
      module: 'Profil',
      description: 'Memperbarui data rekapitulasi kepegawaian Biro Adpim berdasarkan matriks resmi',
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });
    return { success: true, data };
  },
};
