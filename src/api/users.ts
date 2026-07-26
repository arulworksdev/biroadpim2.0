import { ApiResponse } from './types';
import { CmsUser, RbacRole } from '../data/adminMockData';
import { supabase } from '../db/supabaseClient';
import { logsApi } from './logs';

export const usersApi = {
  /**
   * GET /api/admin/users
   * Fetches real users list from Supabase users table
   */
  async getUsers(params?: { search?: string; role?: string }): Promise<ApiResponse<CmsUser[]>> {
    let query = supabase.from('users').select('*').order('created_at', { ascending: false });

    if (params?.search) {
      query = query.or(`name.ilike.%${params.search}%,email.ilike.%${params.search}%`);
    }
    if (params?.role && params.role !== 'all') {
      query = query.eq('role', params.role);
    }

    const { data, error } = await query;

    if (error || !data) {
      console.error('Error fetching users from Supabase:', error);
      return { success: false, data: [] };
    }

    const users: CmsUser[] = data.map((u: any) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role as RbacRole,
      avatar: u.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      status: u.status || 'Aktif',
      lastLogin: u.last_login_at
        ? new Date(u.last_login_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + new Date(u.last_login_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WITA'
        : 'Belum pernah login',
    }));

    return { success: true, data: users };
  },

  /**
   * POST /api/admin/users
   * Inserts new user into Supabase users table
   */
  async createUser(user: Omit<CmsUser, 'id' | 'lastLogin'>, currentAdminName = 'Super Admin'): Promise<ApiResponse<CmsUser>> {
    const payload = {
      name: user.name,
      email: user.email,
      password_hash: '$2a$10$e8w.x.ZJz7...', // default hash for admin123
      role: user.role,
      avatar_url: user.avatar,
      status: user.status || 'Aktif',
    };

    const { data, error } = await supabase.from('users').insert([payload]).select().single();

    if (error || !data) {
      console.error('Error creating user in Supabase:', error);
      return { success: false, data: null as any, message: error?.message || 'Gagal membuat pengguna' };
    }

    const newUser: CmsUser = {
      id: data.id,
      name: data.name,
      email: data.email,
      role: data.role as RbacRole,
      avatar: data.avatar_url,
      status: data.status,
      lastLogin: 'Belum pernah login',
    };

    await logsApi.createLog({
      userName: currentAdminName,
      userRole: 'Super_admin',
      action: 'CREATE',
      module: 'Pengguna & RBAC',
      description: `Menambahkan pengguna baru ke database Supabase: ${newUser.name} (${newUser.role})`,
      ipAddress: '180.252.10.01',
      status: 'Berhasil',
    });

    return { success: true, data: newUser, message: 'Pengguna berhasil ditambahkan ke Supabase database' };
  },

  /**
   * PUT /api/admin/users/:id
   * Updates user role or status in Supabase users table
   */
  async updateUser(id: string, updates: Partial<CmsUser>, currentAdminName = 'Super Admin'): Promise<ApiResponse<CmsUser>> {
    const payload: any = {};
    if (updates.name) payload.name = updates.name;
    if (updates.email) payload.email = updates.email;
    if (updates.role) payload.role = updates.role;
    if (updates.avatar) payload.avatar_url = updates.avatar;
    if (updates.status) payload.status = updates.status;
    payload.updated_at = new Date().toISOString();

    const { data, error } = await supabase.from('users').update(payload).eq('id', id).select().single();

    if (error || !data) {
      console.error('Error updating user in Supabase:', error);
      return { success: false, data: null as any, message: error?.message || 'Gagal memperbarui pengguna' };
    }

    const updatedUser: CmsUser = {
      id: data.id,
      name: data.name,
      email: data.email,
      role: data.role as RbacRole,
      avatar: data.avatar_url,
      status: data.status,
      lastLogin: data.last_login_at ? new Date(data.last_login_at).toLocaleString('id-ID') : 'Belum pernah login',
    };

    await logsApi.createLog({
      userName: currentAdminName,
      userRole: 'Super_admin',
      action: 'UPDATE',
      module: 'Pengguna & RBAC',
      description: `Memperbarui hak akses pengguna ${data.name} menjadi ${data.role} (${data.status})`,
      ipAddress: '180.252.10.01',
      status: 'Berhasil',
    });

    return { success: true, data: updatedUser, message: 'Data pengguna berhasil diperbarui di Supabase' };
  },

  /**
   * DELETE /api/admin/users/:id
   * Deletes user from Supabase users table
   */
  async deleteUser(id: string, currentAdminName = 'Super Admin'): Promise<ApiResponse<null>> {
    const { data: target } = await supabase.from('users').select('name').eq('id', id).single();

    const { error } = await supabase.from('users').delete().eq('id', id);

    if (error) {
      console.error('Error deleting user in Supabase:', error);
      return { success: false, data: null, message: error.message };
    }

    if (target) {
      await logsApi.createLog({
        userName: currentAdminName,
        userRole: 'Super_admin',
        action: 'DELETE',
        module: 'Pengguna & RBAC',
        description: `Menghapus pengguna: ${target.name}`,
        ipAddress: '180.252.10.01',
        status: 'Berhasil',
      });
    }

    return { success: true, data: null, message: 'Pengguna berhasil dihapus dari Supabase' };
  },
};
