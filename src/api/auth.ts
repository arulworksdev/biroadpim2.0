import { ApiResponse } from './types';
import { CmsUser, RbacRole } from '../data/adminMockData';
import { supabase } from '../db/supabaseClient';

const CURRENT_USER_KEY = 'adpim_current_user';

interface ValidAccountAlias {
  aliases: string[];
  password: string;
  role: RbacRole;
}

const DEMO_CREDENTIALS: ValidAccountAlias[] = [
  {
    aliases: ['rizal.admin@sultengprov.go.id', 'superadmin@sultengprov.go.id', '198501012010011001'],
    password: 'admin123',
    role: 'Super_admin',
  },
  {
    aliases: ['farhan.protokol@sultengprov.go.id', 'admin.agenda@sultengprov.go.id', '199002152015031002'],
    password: 'agenda123',
    role: 'Admin_protokol',
  },
  {
    aliases: ['dina.humas@sultengprov.go.id', 'editor.berita@sultengprov.go.id', '199208202018022003'],
    password: 'editor123',
    role: 'Admin_MKP',
  },
  {
    aliases: ['budi.ppid@sultengprov.go.id', 'admin.ppid@sultengprov.go.id', '198811102012011004'],
    password: 'ppid123',
    role: 'Admin_ppid',
  },
];

export const authApi = {
  /**
   * POST /api/auth/login
   * Validates user against real Supabase users table
   */
  async login(emailOrNip: string, password?: string): Promise<ApiResponse<CmsUser | null>> {
    const query = emailOrNip.trim().toLowerCase();

    // Check alias mapping if demo credential used
    const matchedDemo = DEMO_CREDENTIALS.find((acc) =>
      acc.aliases.some((alias) => alias.toLowerCase() === query)
    );

    if (matchedDemo && password && password !== matchedDemo.password) {
      return {
        success: false,
        data: null,
        message: 'Kata sandi salah. Silakan periksa kembali kata sandi Anda.',
      };
    }

    // Query live Supabase users table
    const { data: dbUsers, error } = await supabase.from('users').select('*');

    if (error || !dbUsers) {
      console.error('Error fetching user from Supabase:', error);
      return { success: false, data: null, message: 'Gagal menghubungkan ke pangkalan data Supabase' };
    }

    // Find matching record by email, id, or demo alias
    let userRecord = dbUsers.find((u: any) =>
      u.email.toLowerCase() === query ||
      u.id.toLowerCase() === query ||
      (matchedDemo && u.role === matchedDemo.role)
    );

    if (!userRecord) {
      return {
        success: false,
        data: null,
        message: 'Email atau NIP tidak terdaftar dalam pangkalan data Supabase.',
      };
    }

    if (userRecord.status === 'Nonaktif') {
      return {
        success: false,
        data: null,
        message: 'Akun Anda telah dinonaktifkan oleh Super Admin.',
      };
    }

    // Update last_login_at in Supabase
    const nowIso = new Date().toISOString();
    await supabase.from('users').update({ last_login_at: nowIso }).eq('id', userRecord.id);

    const cmsUser: CmsUser = {
      id: userRecord.id,
      name: userRecord.name,
      email: userRecord.email,
      role: userRecord.role as RbacRole,
      avatar: userRecord.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      status: userRecord.status || 'Aktif',
      lastLogin: 'Hari ini, ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WITA',
    };

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(cmsUser));

    return {
      success: true,
      data: cmsUser,
      message: 'Login berhasil (Terhubung ke Database Supabase Real)',
    };
  },

  /**
   * GET /api/auth/me
   */
  async getMe(): Promise<ApiResponse<CmsUser | null>> {
    const stored = localStorage.getItem(CURRENT_USER_KEY);
    if (!stored) {
      return { success: false, data: null, message: 'Belum terautentikasi' };
    }
    try {
      const user = JSON.parse(stored);
      return { success: true, data: user };
    } catch {
      return { success: false, data: null };
    }
  },

  /**
   * POST /api/auth/logout
   */
  async logout(): Promise<ApiResponse<null>> {
    localStorage.removeItem(CURRENT_USER_KEY);
    return { success: true, data: null, message: 'Berhasil keluar' };
  },
};
