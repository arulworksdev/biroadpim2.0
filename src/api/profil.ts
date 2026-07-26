import { ApiResponse } from './types';
import { logsApi } from './logs';
import { supabase } from '../db/supabaseClient';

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
    s1: 45,
    d4: 2,
    d3: 5,
    sma: 23,
    smp: 0,
    sd: 0,
  },
  layananList: [
    'Subbagian Administrasi Pimpinan',
    'Subbagian Materi & Komunikasi Pimpinan',
    'Subbagian Protokol',
  ],
};

export const profilApi = {
  // --- TENTANG KAMI ---
  async getTentangKami(): Promise<ApiResponse<TentangKamiData>> {
    try {
      // 1. Prioritaskan jika user baru saja update secara lokal di browser
      const savedLocal = localStorage.getItem('adpim_cms_tentang_kami');
      if (savedLocal) {
        const parsed: TentangKamiData = JSON.parse(savedLocal);
        // Otomatis sinkronkan data lokal tersebut ke Supabase database
        await supabase.from('tentang_kami').upsert({
          id: 'default',
          deskripsi: parsed.deskripsi,
          visi: parsed.visi,
          misi: parsed.misi,
          tupoksi: parsed.tupoksi,
          updated_at: new Date().toISOString(),
        });
        return { success: true, data: parsed };
      }

      // 2. Ambil langsung dari Supabase Cloud PostgreSQL
      const { data } = await supabase
        .from('tentang_kami')
        .select('*')
        .eq('id', 'default')
        .maybeSingle();

      if (data) {
        return {
          success: true,
          data: {
            deskripsi: data.deskripsi,
            visi: data.visi,
            misi: data.misi || [],
            tupoksi: data.tupoksi || [],
          },
        };
      }

      // 3. Fallback auto-seed ke Supabase jika kosong
      await supabase.from('tentang_kami').upsert({
        id: 'default',
        deskripsi: DEFAULT_TENTANG_KAMI.deskripsi,
        visi: DEFAULT_TENTANG_KAMI.visi,
        misi: DEFAULT_TENTANG_KAMI.misi,
        tupoksi: DEFAULT_TENTANG_KAMI.tupoksi,
      });
    } catch (e) {
      console.error('Error in getTentangKami:', e);
    }
    return { success: true, data: DEFAULT_TENTANG_KAMI };
  },

  async updateTentangKami(data: TentangKamiData, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<TentangKamiData>> {
    try {
      localStorage.setItem('adpim_cms_tentang_kami', JSON.stringify(data));
      await supabase.from('tentang_kami').upsert({
        id: 'default',
        deskripsi: data.deskripsi,
        visi: data.visi,
        misi: data.misi,
        tupoksi: data.tupoksi,
        updated_at: new Date().toISOString(),
      });
    } catch (e) {
      console.error('Error updating tentang_kami on Supabase:', e);
    }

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
      // 1. Prioritaskan jika user baru saja update secara lokal di browser
      const savedLocal = localStorage.getItem('adpim_cms_pimpinan');
      if (savedLocal) {
        const parsedList: ProfilPimpinanItem[] = JSON.parse(savedLocal);
        if (parsedList && parsedList.length > 0) {
          for (const item of parsedList) {
            await supabase.from('profil_pimpinan').upsert({
              id: item.id,
              nama: item.nama,
              jabatan: item.jabatan,
              role: item.role,
              foto_url: item.foto,
              masa_jabatan: item.masaJabatan,
              deskripsi: item.deskripsi,
              updated_at: new Date().toISOString(),
            });
          }
          return { success: true, data: parsedList };
        }
      }

      // 2. Ambil dari Supabase Cloud PostgreSQL
      const { data } = await supabase
        .from('profil_pimpinan')
        .select('*')
        .order('created_at', { ascending: true });

      if (data && data.length > 0) {
        const pimpinanList: ProfilPimpinanItem[] = data.map((p: any) => ({
          id: p.id,
          nama: p.nama,
          jabatan: p.jabatan,
          role: p.role,
          foto: p.foto_url || '',
          masaJabatan: p.masa_jabatan,
          deskripsi: p.deskripsi,
        }));
        return { success: true, data: pimpinanList };
      }

      // 3. Fallback auto-seed ke Supabase jika kosong
      for (const item of DEFAULT_PIMPINAN) {
        await supabase.from('profil_pimpinan').upsert({
          id: item.id,
          nama: item.nama,
          jabatan: item.jabatan,
          role: item.role,
          foto_url: item.foto,
          masa_jabatan: item.masaJabatan,
          deskripsi: item.deskripsi,
        });
      }
    } catch (e) {
      console.error('Error in getPimpinan:', e);
    }
    return { success: true, data: DEFAULT_PIMPINAN };
  },

  async createPimpinan(item: Omit<ProfilPimpinanItem, 'id'>, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<ProfilPimpinanItem>> {
    const newItem: ProfilPimpinanItem = {
      ...item,
      id: `pimp-${Date.now()}`,
    };

    try {
      const currentList = (await this.getPimpinan()).data || [];
      const updatedList = [newItem, ...currentList];
      localStorage.setItem('adpim_cms_pimpinan', JSON.stringify(updatedList));

      await supabase.from('profil_pimpinan').insert({
        id: newItem.id,
        nama: newItem.nama,
        jabatan: newItem.jabatan,
        role: newItem.role,
        foto_url: newItem.foto,
        masa_jabatan: newItem.masaJabatan,
        deskripsi: newItem.deskripsi,
      });
    } catch (e) {
      console.error('Error creating profil_pimpinan on Supabase:', e);
    }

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
    try {
      const currentList = (await this.getPimpinan()).data || [];
      const updatedList = currentList.map((p) => (p.id === updatedItem.id ? updatedItem : p));
      localStorage.setItem('adpim_cms_pimpinan', JSON.stringify(updatedList));

      await supabase.from('profil_pimpinan').update({
        nama: updatedItem.nama,
        jabatan: updatedItem.jabatan,
        role: updatedItem.role,
        foto_url: updatedItem.foto,
        masa_jabatan: updatedItem.masaJabatan,
        deskripsi: updatedItem.deskripsi,
        updated_at: new Date().toISOString(),
      }).eq('id', updatedItem.id);
    } catch (e) {
      console.error('Error updating profil_pimpinan on Supabase:', e);
    }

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
    try {
      const currentList = (await this.getPimpinan()).data || [];
      const updatedList = currentList.filter((p) => p.id !== id);
      localStorage.setItem('adpim_cms_pimpinan', JSON.stringify(updatedList));

      await supabase.from('profil_pimpinan').delete().eq('id', id);
    } catch (e) {
      console.error('Error deleting profil_pimpinan on Supabase:', e);
    }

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
      // 1. Prioritaskan jika user baru saja update secara lokal di browser
      const savedLocal = localStorage.getItem('adpim_cms_kepegawaian_v2');
      if (savedLocal) {
        const parsed: KepegawaianData = JSON.parse(savedLocal);
        await supabase.from('kepegawaian').upsert({
          id: 'default',
          unit_kerja: parsed.unitKerja,
          status_pegawai: parsed.statusPegawai,
          golongan: parsed.golongan,
          pendidikan: parsed.pendidikan,
          layanan_list: parsed.layananList,
          updated_at: new Date().toISOString(),
        });
        return { success: true, data: parsed };
      }

      // 2. Ambil dari Supabase
      const { data } = await supabase
        .from('kepegawaian')
        .select('*')
        .eq('id', 'default')
        .maybeSingle();

      if (data) {
        return {
          success: true,
          data: {
            unitKerja: data.unit_kerja,
            statusPegawai: data.status_pegawai,
            golongan: data.golongan,
            pendidikan: data.pendidikan,
            layananList: data.layanan_list || [],
          },
        };
      }

      // 3. Fallback auto-seed ke Supabase jika kosong
      await supabase.from('kepegawaian').upsert({
        id: 'default',
        unit_kerja: DEFAULT_KEPEGAWAIAN.unitKerja,
        status_pegawai: DEFAULT_KEPEGAWAIAN.statusPegawai,
        golongan: DEFAULT_KEPEGAWAIAN.golongan,
        pendidikan: DEFAULT_KEPEGAWAIAN.pendidikan,
        layanan_list: DEFAULT_KEPEGAWAIAN.layananList,
      });
    } catch (e) {
      console.error('Error in getKepegawaian:', e);
    }
    return { success: true, data: DEFAULT_KEPEGAWAIAN };
  },

  async updateKepegawaian(data: KepegawaianData, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<KepegawaianData>> {
    try {
      localStorage.setItem('adpim_cms_kepegawaian_v2', JSON.stringify(data));
      await supabase.from('kepegawaian').upsert({
        id: 'default',
        unit_kerja: data.unitKerja,
        status_pegawai: data.statusPegawai,
        golongan: data.golongan,
        pendidikan: data.pendidikan,
        layanan_list: data.layananList,
        updated_at: new Date().toISOString(),
      });
    } catch (e) {
      console.error('Error updating kepegawaian on Supabase:', e);
    }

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
