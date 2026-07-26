import { ApiResponse } from './types';
import { logsApi } from './logs';
import { supabase } from '../db/supabaseClient';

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

export const layananApi = {
  // --- FOTO RESMI ---
  async getFotoResmi(): Promise<ApiResponse<FotoResmiItem[]>> {
    try {
      // 1. Check local storage if user edited locally
      const savedLocal = localStorage.getItem('adpim_cms_foto_resmi');
      if (savedLocal) {
        const parsedList: FotoResmiItem[] = JSON.parse(savedLocal);
        if (parsedList && parsedList.length > 0) {
          for (const item of parsedList) {
            await supabase.from('foto_resmi').upsert({
              id: item.id,
              nama: item.nama,
              jabatan: item.jabatan,
              busana: item.busana,
              foto_url: item.fotoUrl,
              resolusi: item.resolusi,
              status: item.status,
              updated_at: new Date().toISOString(),
            });
          }
          return { success: true, data: parsedList };
        }
      }

      // 2. Fetch from Supabase
      const { data } = await supabase
        .from('foto_resmi')
        .select('*')
        .order('created_at', { ascending: true });

      if (data && data.length > 0) {
        const list: FotoResmiItem[] = data.map((f: any) => ({
          id: f.id,
          nama: f.nama,
          jabatan: f.jabatan,
          busana: f.busana,
          fotoUrl: f.foto_url,
          resolusi: f.resolusi,
          status: f.status as any,
        }));
        return { success: true, data: list };
      }

      // 3. Fallback auto-seed
      for (const item of DEFAULT_FOTO_RESMI) {
        await supabase.from('foto_resmi').upsert({
          id: item.id,
          nama: item.nama,
          jabatan: item.jabatan,
          busana: item.busana,
          foto_url: item.fotoUrl,
          resolusi: item.resolusi,
          status: item.status,
        });
      }
    } catch (e) {
      console.error('Error in getFotoResmi:', e);
    }
    return { success: true, data: DEFAULT_FOTO_RESMI };
  },

  async createFotoResmi(item: Omit<FotoResmiItem, 'id'>, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<FotoResmiItem>> {
    const newItem: FotoResmiItem = {
      ...item,
      id: `fresmi-${Date.now()}`,
    };

    try {
      const currentList = (await this.getFotoResmi()).data || [];
      const updatedList = [newItem, ...currentList];
      localStorage.setItem('adpim_cms_foto_resmi', JSON.stringify(updatedList));

      await supabase.from('foto_resmi').insert({
        id: newItem.id,
        nama: newItem.nama,
        jabatan: newItem.jabatan,
        busana: newItem.busana,
        foto_url: newItem.fotoUrl,
        resolusi: newItem.resolusi,
        status: newItem.status,
      });
    } catch (e) {
      console.error('Error creating foto_resmi on Supabase:', e);
    }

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
    try {
      const currentList = (await this.getFotoResmi()).data || [];
      const updatedList = currentList.map((f) => (f.id === updatedItem.id ? updatedItem : f));
      localStorage.setItem('adpim_cms_foto_resmi', JSON.stringify(updatedList));

      await supabase.from('foto_resmi').update({
        nama: updatedItem.nama,
        jabatan: updatedItem.jabatan,
        busana: updatedItem.busana,
        foto_url: updatedItem.fotoUrl,
        resolusi: updatedItem.resolusi,
        status: updatedItem.status,
        updated_at: new Date().toISOString(),
      }).eq('id', updatedItem.id);
    } catch (e) {
      console.error('Error updating foto_resmi on Supabase:', e);
    }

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
    try {
      const currentList = (await this.getFotoResmi()).data || [];
      const updatedList = currentList.filter((f) => f.id !== id);
      localStorage.setItem('adpim_cms_foto_resmi', JSON.stringify(updatedList));

      await supabase.from('foto_resmi').delete().eq('id', id);
    } catch (e) {
      console.error('Error deleting foto_resmi on Supabase:', e);
    }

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
      // 1. Check local storage if user edited locally
      const savedLocal = localStorage.getItem('adpim_cms_pidato');
      if (savedLocal) {
        const parsedList: PidatoItem[] = JSON.parse(savedLocal);
        if (parsedList && parsedList.length > 0) {
          for (const item of parsedList) {
            await supabase.from('pidato').upsert({
              id: item.id,
              title: item.title,
              speaker: item.speaker,
              date: item.date,
              event: item.event,
              file_size: item.fileSize,
              summary: item.summary,
              naskah_lengkap: item.naskahLengkap,
              status: item.status || 'Published',
              updated_at: new Date().toISOString(),
            });
          }
          return { success: true, data: parsedList };
        }
      }

      // 2. Fetch from Supabase
      const { data } = await supabase
        .from('pidato')
        .select('*')
        .order('created_at', { ascending: false });

      if (data && data.length > 0) {
        const list: PidatoItem[] = data.map((p: any) => ({
          id: p.id,
          title: p.title,
          speaker: p.speaker,
          date: p.date,
          event: p.event,
          fileSize: p.file_size,
          summary: p.summary,
          naskahLengkap: p.naskah_lengkap || '',
          status: p.status as any,
        }));
        return { success: true, data: list };
      }

      // 3. Fallback auto-seed
      for (const item of DEFAULT_PIDATO) {
        await supabase.from('pidato').upsert({
          id: item.id,
          title: item.title,
          speaker: item.speaker,
          date: item.date,
          event: item.event,
          file_size: item.fileSize,
          summary: item.summary,
          naskah_lengkap: item.naskahLengkap,
          status: item.status || 'Published',
        });
      }
    } catch (e) {
      console.error('Error in getPidato:', e);
    }
    return { success: true, data: DEFAULT_PIDATO };
  },

  async createPidato(item: Omit<PidatoItem, 'id'>, actor: string = 'Admin Kehumasan'): Promise<ApiResponse<PidatoItem>> {
    const newItem: PidatoItem = {
      ...item,
      id: `pid-${Date.now()}`,
    };

    try {
      const currentList = (await this.getPidato()).data || [];
      const updatedList = [newItem, ...currentList];
      localStorage.setItem('adpim_cms_pidato', JSON.stringify(updatedList));

      await supabase.from('pidato').insert({
        id: newItem.id,
        title: newItem.title,
        speaker: newItem.speaker,
        date: newItem.date,
        event: newItem.event,
        file_size: newItem.fileSize,
        summary: newItem.summary,
        naskah_lengkap: newItem.naskahLengkap,
        status: newItem.status || 'Published',
      });
    } catch (e) {
      console.error('Error creating pidato on Supabase:', e);
    }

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
    try {
      const currentList = (await this.getPidato()).data || [];
      const updatedList = currentList.map((p) => (p.id === updatedItem.id ? updatedItem : p));
      localStorage.setItem('adpim_cms_pidato', JSON.stringify(updatedList));

      await supabase.from('pidato').update({
        title: updatedItem.title,
        speaker: updatedItem.speaker,
        date: updatedItem.date,
        event: updatedItem.event,
        file_size: updatedItem.fileSize,
        summary: updatedItem.summary,
        naskah_lengkap: updatedItem.naskahLengkap,
        status: updatedItem.status,
        updated_at: new Date().toISOString(),
      }).eq('id', updatedItem.id);
    } catch (e) {
      console.error('Error updating pidato on Supabase:', e);
    }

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
    try {
      const currentList = (await this.getPidato()).data || [];
      const updatedList = currentList.filter((p) => p.id !== id);
      localStorage.setItem('adpim_cms_pidato', JSON.stringify(updatedList));

      await supabase.from('pidato').delete().eq('id', id);
    } catch (e) {
      console.error('Error deleting pidato on Supabase:', e);
    }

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
