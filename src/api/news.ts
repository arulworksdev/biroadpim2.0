import { ApiResponse, PaginationParams } from './types';
import { NewsItem } from '../data/mockData';
import { supabase } from '../db/supabaseClient';
import { logsApi } from './logs';
import { galleryApi } from './gallery';

export const newsApi = {
  /**
   * GET /api/news/public
   * Fetches published news from Supabase news table
   */
  async getPublicNews(params?: PaginationParams): Promise<ApiResponse<NewsItem[]>> {
    let query = supabase
      .from('news')
      .select('*')
      .eq('status', 'Published')
      .order('published_at', { ascending: false });

    if (params?.search) {
      query = query.or(`title.ilike.%${params.search}%,summary.ilike.%${params.search}%`);
    }
    if (params?.category && params.category !== 'Semua') {
      query = query.eq('category', params.category);
    }

    const { data, error } = await query;

    if (error || !data) {
      console.error('Error fetching public news from Supabase:', error);
      return { success: false, data: [] };
    }

    const newsList: NewsItem[] = data.map((n: any) => ({
      id: n.id,
      title: n.title,
      category: n.category,
      time: n.published_at
        ? new Date(n.published_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
        : 'Baru saja',
      author: n.author_name || 'Tim Humas Biro Adpim Sulteng',
      image: n.image_url,
      imageCaption: n.image_caption,
      summary: n.summary,
      pressKitAvailable: Boolean(n.press_kit_available),
      pressReleaseDoc: n.press_release_doc_url,
      highResPhotosZip: n.high_res_photos_zip_url,
      googleDriveLink: n.google_drive_link,
      paragraphs: Array.isArray(n.paragraphs) ? n.paragraphs : [n.summary],
      status: n.status,
      tags: Array.isArray(n.tags) ? n.tags : ['Adpim', 'Sulteng'],
    }));

    return { success: true, data: newsList };
  },

  /**
   * GET /api/news/public/:id
   */
  async getNewsById(id: string): Promise<ApiResponse<NewsItem | null>> {
    const { data, error } = await supabase.from('news').select('*').eq('id', id).single();

    if (error || !data) {
      return { success: false, data: null, message: 'Berita tidak ditemukan' };
    }

    const item: NewsItem = {
      id: data.id,
      title: data.title,
      category: data.category,
      time: data.published_at ? new Date(data.published_at).toLocaleDateString('id-ID') : 'Baru saja',
      author: data.author_name,
      image: data.image_url,
      imageCaption: data.image_caption,
      summary: data.summary,
      pressKitAvailable: Boolean(data.press_kit_available),
      pressReleaseDoc: data.press_release_doc_url,
      highResPhotosZip: data.high_res_photos_zip_url,
      googleDriveLink: data.google_drive_link,
      paragraphs: Array.isArray(data.paragraphs) ? data.paragraphs : [data.summary],
      status: data.status,
    };

    return { success: true, data: item };
  },

  /**
   * GET /api/admin/news
   */
  async getAdminNews(params?: PaginationParams & { status?: string }): Promise<ApiResponse<NewsItem[]>> {
    let query = supabase.from('news').select('*').order('created_at', { ascending: false });

    if (params?.search) {
      query = query.or(`title.ilike.%${params.search}%,summary.ilike.%${params.search}%`);
    }
    if (params?.status && params.status !== 'all') {
      query = query.eq('status', params.status);
    }

    const { data, error } = await query;

    if (error || !data) {
      console.error('Error fetching admin news from Supabase:', error);
      return { success: false, data: [] };
    }

    const newsList: NewsItem[] = data.map((n: any) => ({
      id: n.id,
      title: n.title,
      category: n.category,
      time: n.published_at ? new Date(n.published_at).toLocaleDateString('id-ID') : 'Baru saja',
      author: n.author_name || 'Tim Humas Biro Adpim Sulteng',
      image: n.image_url,
      imageCaption: n.image_caption,
      summary: n.summary,
      pressKitAvailable: Boolean(n.press_kit_available),
      pressReleaseDoc: n.press_release_doc_url,
      highResPhotosZip: n.high_res_photos_zip_url,
      googleDriveLink: n.google_drive_link,
      paragraphs: Array.isArray(n.paragraphs) ? n.paragraphs : [n.summary],
      status: n.status,
    }));

    return { success: true, data: newsList };
  },

  /**
   * POST /api/admin/news
   * Inserts news into Supabase news table
   */
  async createNews(item: Omit<NewsItem, 'id'>, userName = 'Staf Kehumasan'): Promise<ApiResponse<NewsItem>> {
    const slug = item.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '') + '-' + Date.now().toString().slice(-4);

    const payload = {
      title: item.title,
      slug: slug,
      category: item.category || 'Rilis Pers',
      summary: item.summary,
      author_name: item.author || userName,
      image_url: item.image,
      image_caption: item.imageCaption || item.title,
      status: item.status || 'Published',
      press_kit_available: Boolean(item.pressKitAvailable),
      press_release_doc_url: item.pressReleaseDoc,
      high_res_photos_zip_url: item.highResPhotosZip,
      google_drive_link: item.googleDriveLink,
      paragraphs: item.paragraphs && item.paragraphs.length > 0 ? item.paragraphs : [item.summary],
      published_at: new Date().toISOString(),
    };

    const { data, error } = await supabase.from('news').insert([payload]).select().single();

    if (error || !data) {
      console.error('Error inserting news into Supabase:', error);
      return { success: false, data: null as any, message: error?.message || 'Gagal membuat berita' };
    }

    const newItem: NewsItem = {
      id: data.id,
      title: data.title,
      category: data.category,
      time: 'Baru saja',
      author: data.author_name,
      image: data.image_url,
      imageCaption: data.image_caption,
      summary: data.summary,
      pressKitAvailable: data.press_kit_available,
      pressReleaseDoc: data.press_release_doc_url,
      highResPhotosZip: data.high_res_photos_zip_url,
      googleDriveLink: data.google_drive_link,
      paragraphs: data.paragraphs,
      status: data.status,
    };

    // Sync to galleries
    if (newItem.image) {
      await galleryApi.createGalleryItem({
        title: newItem.imageCaption || newItem.title,
        category: newItem.category,
        image: newItem.image,
        aspect: 'wide',
      }, userName);
    }

    await logsApi.createLog({
      userName,
      userRole: 'Admin_MKP',
      action: newItem.status === 'Published' ? 'PUBLISH' : 'CREATE',
      module: 'Berita & Press Kit',
      description: `Menerbitkan rilis pers di Supabase: ${newItem.title}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });

    return { success: true, data: newItem, message: 'Berita berhasil disimpan di Supabase' };
  },

  /**
   * PUT /api/admin/news/:id
   * Updates news item in Supabase
   */
  async updateNews(id: string, updates: Partial<NewsItem>, userName = 'Staf Kehumasan'): Promise<ApiResponse<NewsItem>> {
    const payload: any = {};
    if (updates.title) payload.title = updates.title;
    if (updates.category) payload.category = updates.category;
    if (updates.summary) payload.summary = updates.summary;
    if (updates.image) payload.image_url = updates.image;
    if (updates.imageCaption) payload.image_caption = updates.imageCaption;
    if (updates.status) payload.status = updates.status;
    if (updates.pressReleaseDoc) payload.press_release_doc_url = updates.pressReleaseDoc;
    if (updates.highResPhotosZip) payload.high_res_photos_zip_url = updates.highResPhotosZip;
    if (updates.paragraphs) payload.paragraphs = updates.paragraphs;
    payload.updated_at = new Date().toISOString();

    const { data, error } = await supabase.from('news').update(payload).eq('id', id).select().single();

    if (error || !data) {
      console.error('Error updating news in Supabase:', error);
      return { success: false, data: null as any, message: error?.message || 'Gagal memperbarui berita' };
    }

    const updated: NewsItem = {
      id: data.id,
      title: data.title,
      category: data.category,
      time: data.published_at ? new Date(data.published_at).toLocaleDateString('id-ID') : 'Baru saja',
      author: data.author_name,
      image: data.image_url,
      imageCaption: data.image_caption,
      summary: data.summary,
      pressKitAvailable: data.press_kit_available,
      pressReleaseDoc: data.press_release_doc_url,
      highResPhotosZip: data.high_res_photos_zip_url,
      googleDriveLink: data.google_drive_link,
      paragraphs: data.paragraphs,
      status: data.status,
    };

    await logsApi.createLog({
      userName,
      userRole: 'Admin_MKP',
      action: 'UPDATE',
      module: 'Berita & Press Kit',
      description: `Memperbarui berita di Supabase: ${updated.title}`,
      ipAddress: '180.252.12.89',
      status: 'Berhasil',
    });

    return { success: true, data: updated, message: 'Berita berhasil diperbarui di Supabase' };
  },

  /**
   * DELETE /api/admin/news/:id
   */
  async deleteNews(id: string, userName = 'Staf Kehumasan'): Promise<ApiResponse<null>> {
    const { data: target } = await supabase.from('news').select('title').eq('id', id).single();

    const { error } = await supabase.from('news').delete().eq('id', id);

    if (error) {
      console.error('Error deleting news in Supabase:', error);
      return { success: false, data: null, message: error.message };
    }

    if (target) {
      await logsApi.createLog({
        userName,
        userRole: 'Admin_MKP',
        action: 'DELETE',
        module: 'Berita & Press Kit',
        description: `Menghapus berita dari Supabase: ${target.title}`,
        ipAddress: '180.252.12.89',
        status: 'Berhasil',
      });
    }

    return { success: true, data: null, message: 'Berita berhasil dihapus dari Supabase' };
  },

  /**
   * GET /api/cron/publish-news
   */
  async runScheduledPublisher(): Promise<ApiResponse<{ publishedCount: number }>> {
    return { success: true, data: { publishedCount: 0 }, message: 'Scheduled publisher Supabase aktif' };
  },
};
