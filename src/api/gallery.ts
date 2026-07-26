import { ApiResponse, PaginationParams } from './types';
import { GalleryItem } from '../data/mockData';
import { supabase } from '../db/supabaseClient';
import { logsApi } from './logs';

export const galleryApi = {
  /**
   * GET /api/gallery/public
   * Fetches real gallery items from Supabase galleries table
   */
  async getPublicGallery(params?: PaginationParams): Promise<ApiResponse<GalleryItem[]>> {
    let query = supabase.from('galleries').select('*').order('created_at', { ascending: false });

    if (params?.category && params.category !== 'Semua') {
      query = query.eq('category', params.category);
    }

    const { data, error } = await query;

    if (error || !data) {
      console.error('Error fetching public gallery from Supabase:', error);
      return { success: false, data: [] };
    }

    const gallery: GalleryItem[] = data.map((g: any) => ({
      id: g.id,
      title: g.title,
      category: g.category,
      image: g.image_url,
      isVideo: Boolean(g.is_video),
      aspect: g.aspect || 'wide',
    }));

    return { success: true, data: gallery };
  },

  /**
   * GET /api/admin/gallery
   */
  async getAdminGallery(params?: PaginationParams): Promise<ApiResponse<GalleryItem[]>> {
    let query = supabase.from('galleries').select('*').order('created_at', { ascending: false });

    if (params?.search) {
      query = query.or(`title.ilike.%${params.search}%,category.ilike.%${params.search}%`);
    }

    const { data, error } = await query;

    if (error || !data) {
      console.error('Error fetching admin gallery from Supabase:', error);
      return { success: false, data: [] };
    }

    const gallery: GalleryItem[] = data.map((g: any) => ({
      id: g.id,
      title: g.title,
      category: g.category,
      image: g.image_url,
      isVideo: Boolean(g.is_video),
      aspect: g.aspect || 'wide',
    }));

    return { success: true, data: gallery };
  },

  /**
   * POST /api/admin/gallery
   * Inserts new gallery item into Supabase galleries table
   */
  async createGalleryItem(item: Omit<GalleryItem, 'id'>, userName = 'Staf Kehumasan'): Promise<ApiResponse<GalleryItem>> {
    const payload = {
      title: item.title,
      category: item.category || 'Kegiatan Resmi',
      image_url: item.image,
      is_video: Boolean(item.isVideo),
      aspect: item.aspect || 'wide',
    };

    const { data, error } = await supabase.from('galleries').insert([payload]).select().single();

    if (error || !data) {
      console.error('Error creating gallery item in Supabase:', error);
      return { success: false, data: null as any, message: error?.message || 'Gagal menambah galeri' };
    }

    const newItem: GalleryItem = {
      id: data.id,
      title: data.title,
      category: data.category,
      image: data.image_url,
      isVideo: data.is_video,
      aspect: data.aspect,
    };

    await logsApi.createLog({
      userName,
      userRole: 'Admin_MKP',
      action: 'CREATE',
      module: 'Galeri & Dokumentasi',
      description: `Menambahkan foto/video baru ke Supabase galeri: ${newItem.title}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });

    return { success: true, data: newItem, message: 'Media galeri berhasil disimpan di Supabase' };
  },

  /**
   * DELETE /api/admin/gallery/:id
   */
  async deleteGalleryItem(id: string, userName = 'Staf Kehumasan'): Promise<ApiResponse<null>> {
    const { data: target } = await supabase.from('galleries').select('title').eq('id', id).single();

    const { error } = await supabase.from('galleries').delete().eq('id', id);

    if (error) {
      console.error('Error deleting gallery item in Supabase:', error);
      return { success: false, data: null, message: error.message };
    }

    if (target) {
      await logsApi.createLog({
        userName,
        userRole: 'Admin_MKP',
        action: 'DELETE',
        module: 'Galeri & Dokumentasi',
        description: `Menghapus media galeri dari Supabase: ${target.title}`,
        ipAddress: '180.252.12.89',
        status: 'Berhasil',
      });
    }

    return { success: true, data: null, message: 'Media galeri berhasil dihapus dari Supabase' };
  },

  /**
   * PUT /api/admin/gallery/:id
   */
  async updateGalleryItem(id: string, updates: Partial<GalleryItem>, userName = 'Staf Kehumasan'): Promise<ApiResponse<GalleryItem>> {
    const payload: any = {};
    if (updates.title) payload.title = updates.title;
    if (updates.category) payload.category = updates.category;
    if (updates.image) payload.image_url = updates.image;
    if (updates.isVideo !== undefined) payload.is_video = updates.isVideo;
    if (updates.aspect) payload.aspect = updates.aspect;

    const { data, error } = await supabase.from('galleries').update(payload).eq('id', id).select().single();

    if (error || !data) {
      return { success: false, data: null as any, message: error?.message || 'Gagal memperbarui galeri' };
    }

    const updatedItem: GalleryItem = {
      id: data.id,
      title: data.title,
      category: data.category,
      image: data.image_url,
      isVideo: data.is_video,
      aspect: data.aspect,
    };

    return { success: true, data: updatedItem, message: 'Galeri berhasil diperbarui' };
  },
};
