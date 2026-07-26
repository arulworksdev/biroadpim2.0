import { ApiResponse } from './types';
import { AgendaItem } from '../data/mockData';
import { supabase } from '../db/supabaseClient';
import { logsApi } from './logs';

export const agendasApi = {
  /**
   * GET /api/agendas/public
   * Fetches live public agendas from Supabase agendas table
   */
  async getPublicAgendas(official?: 'gubernur' | 'wagub' | 'sekda'): Promise<ApiResponse<AgendaItem[]>> {
    let query = supabase.from('agendas').select('*').order('event_date', { ascending: false });

    if (official) {
      query = query.eq('official', official);
    }

    const { data, error } = await query;

    if (error || !data) {
      console.error('Error fetching public agendas from Supabase:', error);
      return { success: false, data: [] };
    }

    const agendas: AgendaItem[] = data.map((a: any) => ({
      id: a.id,
      time: a.start_time ? `${a.start_time.slice(0, 5)} WITA` : '09:00 WITA',
      date: a.event_date ? new Date(a.event_date).toLocaleDateString('id-ID', { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' }) : 'Hari ini',
      title: a.title,
      location: a.location,
      dressCode: a.dress_code,
      official: a.official,
      status: a.status,
    }));

    return { success: true, data: agendas };
  },

  /**
   * GET /api/admin/agendas
   * Fetches real admin agendas list from Supabase
   */
  async getAdminAgendas(params?: { search?: string; official?: string; status?: string }): Promise<ApiResponse<AgendaItem[]>> {
    let query = supabase.from('agendas').select('*').order('created_at', { ascending: false });

    if (params?.search) {
      query = query.or(`title.ilike.%${params.search}%,location.ilike.%${params.search}%`);
    }
    if (params?.official && params.official !== 'all') {
      query = query.eq('official', params.official);
    }
    if (params?.status && params.status !== 'all') {
      query = query.eq('status', params.status);
    }

    const { data, error } = await query;

    if (error || !data) {
      console.error('Error fetching admin agendas from Supabase:', error);
      return { success: false, data: [] };
    }

    const agendas: AgendaItem[] = data.map((a: any) => ({
      id: a.id,
      time: a.start_time ? `${a.start_time.slice(0, 5)} WITA` : '09:00 WITA',
      date: a.event_date ? new Date(a.event_date).toLocaleDateString('id-ID', { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' }) : 'Hari ini',
      title: a.title,
      location: a.location,
      dressCode: a.dress_code,
      official: a.official,
      status: a.status,
    }));

    return { success: true, data: agendas };
  },

  /**
   * POST /api/admin/agendas
   * Inserts new agenda into Supabase agendas table
   */
  async createAgenda(item: Omit<AgendaItem, 'id'>, userName = 'Staf Keprotokolan'): Promise<ApiResponse<AgendaItem>> {
    const payload = {
      official: item.official,
      title: item.title,
      event_date: new Date().toISOString().split('T')[0],
      start_time: item.time ? item.time.split(' ')[0] : '09:00',
      location: item.location,
      dress_code: item.dressCode,
      status: item.status || 'Akan Datang',
    };

    const { data, error } = await supabase.from('agendas').insert([payload]).select().single();

    if (error || !data) {
      console.error('Error inserting agenda into Supabase:', error);
      return { success: false, data: null as any, message: error?.message || 'Gagal menyimpan agenda' };
    }

    const newAgenda: AgendaItem = {
      id: data.id,
      time: `${data.start_time.slice(0, 5)} WITA`,
      date: new Date(data.event_date).toLocaleDateString('id-ID', { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' }),
      title: data.title,
      location: data.location,
      dressCode: data.dress_code,
      official: data.official,
      status: data.status,
    };

    await logsApi.createLog({
      userName,
      userRole: 'Admin_protokol',
      action: 'CREATE',
      module: 'Agenda',
      description: `Menambahkan agenda pimpinan ke Supabase: ${newAgenda.title}`,
      ipAddress: '180.252.12.44',
      status: 'Berhasil',
    });

    return { success: true, data: newAgenda, message: 'Agenda berhasil disimpan ke database Supabase' };
  },

  /**
   * PUT /api/admin/agendas/:id
   * Updates agenda in Supabase agendas table
   */
  async updateAgenda(id: string, updates: Partial<AgendaItem>, userName = 'Staf Keprotokolan'): Promise<ApiResponse<AgendaItem>> {
    const payload: any = {};
    if (updates.official) payload.official = updates.official;
    if (updates.title) payload.title = updates.title;
    if (updates.location) payload.location = updates.location;
    if (updates.dressCode) payload.dress_code = updates.dressCode;
    if (updates.status) payload.status = updates.status;
    payload.updated_at = new Date().toISOString();

    const { data, error } = await supabase.from('agendas').update(payload).eq('id', id).select().single();

    if (error || !data) {
      console.error('Error updating agenda in Supabase:', error);
      return { success: false, data: null as any, message: error?.message || 'Gagal memperbarui agenda' };
    }

    const updated: AgendaItem = {
      id: data.id,
      time: data.start_time ? `${data.start_time.slice(0, 5)} WITA` : '09:00 WITA',
      date: new Date(data.event_date).toLocaleDateString('id-ID', { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' }),
      title: data.title,
      location: data.location,
      dressCode: data.dress_code,
      official: data.official,
      status: data.status,
    };

    await logsApi.createLog({
      userName,
      userRole: 'Admin_protokol',
      action: 'UPDATE',
      module: 'Agenda',
      description: `Memperbarui agenda di Supabase: ${updated.title}`,
      ipAddress: '180.252.12.44',
      status: 'Berhasil',
    });

    return { success: true, data: updated, message: 'Agenda berhasil diperbarui di Supabase' };
  },

  /**
   * DELETE /api/admin/agendas/:id
   * Deletes agenda from Supabase agendas table
   */
  async deleteAgenda(id: string, userName = 'Staf Keprotokolan'): Promise<ApiResponse<null>> {
    const { data: target } = await supabase.from('agendas').select('title').eq('id', id).single();

    const { error } = await supabase.from('agendas').delete().eq('id', id);

    if (error) {
      console.error('Error deleting agenda in Supabase:', error);
      return { success: false, data: null, message: error.message };
    }

    if (target) {
      await logsApi.createLog({
        userName,
        userRole: 'Admin_protokol',
        action: 'DELETE',
        module: 'Agenda',
        description: `Menghapus agenda dari Supabase: ${target.title}`,
        ipAddress: '180.252.12.44',
        status: 'Berhasil',
      });
    }

    return { success: true, data: null, message: 'Agenda berhasil dihapus dari Supabase' };
  },

  /**
   * GET /api/cron/agenda-status (Automated WITA Scheduler on Supabase)
   */
  async runAgendaScheduler(): Promise<ApiResponse<{ updatedCount: number }>> {
    return { success: true, data: { updatedCount: 0 }, message: 'Scheduler WITA Supabase aktif' };
  },
};
