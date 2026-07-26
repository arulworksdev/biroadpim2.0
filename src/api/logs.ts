import { ApiResponse, PaginationParams } from './types';
import { CmsActivityLog, RbacRole } from '../data/adminMockData';
import { supabase } from '../db/supabaseClient';

export const logsApi = {
  /**
   * GET /api/admin/logs
   * Fetches real activity logs from Supabase activity_logs table
   */
  async getLogs(params?: PaginationParams & { module?: string; action?: string }): Promise<ApiResponse<CmsActivityLog[]>> {
    let query = supabase.from('activity_logs').select('*').order('created_at', { ascending: false });

    if (params?.search) {
      query = query.or(`user_name.ilike.%${params.search}%,description.ilike.%${params.search}%`);
    }
    if (params?.module && params.module !== 'all') {
      query = query.eq('module', params.module);
    }
    if (params?.action && params.action !== 'all') {
      query = query.eq('action', params.action);
    }

    const { data, error } = await query;

    if (error || !data) {
      console.error('Error fetching activity logs from Supabase:', error);
      return { success: false, data: [] };
    }

    const logs: CmsActivityLog[] = data.map((item: any) => ({
      id: item.id,
      timestamp: item.created_at
        ? new Date(item.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + new Date(item.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WITA'
        : 'Baru saja',
      userName: item.user_name,
      userRole: item.user_role as RbacRole,
      action: item.action,
      module: item.module,
      description: item.description,
      ipAddress: item.ip_address || '180.252.12.01',
      status: item.status || 'Berhasil',
    }));

    return { success: true, data: logs };
  },

  /**
   * Internal helper to record activity logs directly in Supabase
   */
  async createLog(entry: Omit<CmsActivityLog, 'id' | 'timestamp'>): Promise<CmsActivityLog> {
    const payload = {
      user_name: entry.userName,
      user_role: entry.userRole,
      action: entry.action,
      module: entry.module,
      description: entry.description,
      ip_address: entry.ipAddress || '180.252.12.01',
      status: entry.status || 'Berhasil',
    };

    const { data, error } = await supabase.from('activity_logs').insert([payload]).select().single();

    if (error || !data) {
      console.error('Error creating activity log in Supabase:', error);
      return {
        id: `log-${Date.now()}`,
        timestamp: 'Baru saja',
        ...entry,
      };
    }

    return {
      id: data.id,
      timestamp: new Date(data.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + new Date(data.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WITA',
      userName: data.user_name,
      userRole: data.user_role,
      action: data.action,
      module: data.module,
      description: data.description,
      ipAddress: data.ip_address,
      status: data.status,
    };
  },
};
