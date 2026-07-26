import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { 
  Plus, 
  Search, 
  Image as ImageIcon, 
  Video, 
  Edit3, 
  Trash2, 
  X, 
  Upload, 
  Sparkles, 
  CheckCircle2, 
  Camera
} from 'lucide-react';
import { GalleryItem } from '../../data/mockData';

interface GalleryManagerTabProps {
  galleryItems: GalleryItem[];
  onAddGalleryItem: (newItem: Omit<GalleryItem, 'id'>) => void;
  onUpdateGalleryItem: (updated: GalleryItem) => void;
  onDeleteGalleryItem: (id: string) => void;
}

export const GalleryManagerTab: React.FC<GalleryManagerTabProps> = ({
  galleryItems,
  onAddGalleryItem,
  onUpdateGalleryItem,
  onDeleteGalleryItem,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMediaType, setSelectedMediaType] = useState<'all' | 'photo' | 'video'>('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);

  // File Upload Reference
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Modal Form State
  const [formData, setFormData] = useState<{
    title: string;
    category: string;
    image: string;
    isVideo: boolean;
    aspect: 'tall' | 'wide' | 'square';
  }>({
    title: '',
    category: 'Kegiatan Resmi',
    image: '',
    isVideo: false,
    aspect: 'wide',
  });

  const categories = [
    'all',
    'Kegiatan Resmi',
    'Rapat Terbatas',
    'Infrastruktur',
    'Kemasyarakatan',
    'Kunjungan Kerja',
    'Rilis Pers',
  ];

  const filteredItems = galleryItems.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesType = 
      selectedMediaType === 'all'
        ? true
        : selectedMediaType === 'video'
        ? !!item.isVideo
        : !item.isVideo;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesType && matchesSearch;
  });

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      category: 'Kegiatan Resmi',
      image: '',
      isVideo: false,
      aspect: 'wide',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: GalleryItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      category: item.category,
      image: item.image,
      isVideo: !!item.isVideo,
      aspect: item.aspect || 'wide',
    });
    setIsModalOpen(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      onUpdateGalleryItem({
        ...editingItem,
        ...formData,
      });
    } else {
      onAddGalleryItem(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#A75D42] font-extrabold mb-1 flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5" /> Modul Staf Kehumasan
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
            Manajemen Galeri & Dokumentasi Visual
          </h2>
          <p className="text-xs text-gray-500 mt-1 font-normal">
            Kelola koleksi foto dokumentasi aksi pimpinan dan video liputan resmi yang ditampilkan pada website publik.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#1A3628] text-white rounded-full hover:bg-[#234534] transition-all hover:scale-[1.02] text-xs font-bold uppercase tracking-wider shadow-md shrink-0"
        >
          <Plus className="w-4 h-4 text-[#A75D42]" />
          <span>Tambah Dokumentasi Visual</span>
        </button>
      </div>

      {/* Filter & Search Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Media Type Filter */}
          <div className="flex items-center gap-1 p-1 bg-gray-100/80 rounded-full">
            <button
              onClick={() => setSelectedMediaType('all')}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
                selectedMediaType === 'all'
                  ? 'bg-[#1A3628] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Semua Aset ({galleryItems.length})
            </button>
            <button
              onClick={() => setSelectedMediaType('photo')}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all flex items-center gap-1 ${
                selectedMediaType === 'photo'
                  ? 'bg-[#1A3628] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#A75D42]" /> Foto ({galleryItems.filter((g) => !g.isVideo).length})
            </button>
            <button
              onClick={() => setSelectedMediaType('video')}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all flex items-center gap-1 ${
                selectedMediaType === 'video'
                  ? 'bg-[#1A3628] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Video className="w-3.5 h-3.5 text-purple-400" /> Video ({galleryItems.filter((g) => g.isVideo).length})
            </button>
          </div>

          <div className="hidden lg:block h-6 w-px bg-gray-200" />

          {/* Category Filter */}
          <div className="flex items-center gap-1 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#A75D42] text-white shadow-sm'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-[#A75D42]'
                }`}
              >
                {cat === 'all' ? 'Semua Kategori' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari judul dokumentasi foto/video..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50/80 border border-gray-200 text-xs text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1A3628]/10 focus:border-[#1A3628] focus:bg-white transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Gallery Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between hover:border-[#1A3628] hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
            >
              <div>
                {/* Image Thumbnail Container */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={item.image || '/assets/gubernur.jpeg'}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#1A3628]/90 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      {item.category}
                    </span>
                  </div>

                  {/* Video Indicator Badge */}
                  {item.isVideo && (
                    <div className="absolute top-3 right-3 bg-purple-600/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                      <Video className="w-3 h-3" /> Video Liputan
                    </div>
                  )}

                  {/* Aspect Ratio Badge */}
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[9px] font-mono px-2 py-0.5 rounded-full uppercase">
                    Layout: {item.aspect || 'wide'}
                  </div>
                </div>

                {/* Info Text */}
                <div className="p-4">
                  <h3 className="font-extrabold text-xs text-gray-900 line-clamp-2 leading-snug group-hover:text-[#1A3628] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Action Bar */}
              <div className="p-3 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-mono font-semibold">ID: {item.id}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEditModal(item)}
                    className="px-3 py-1 bg-white border border-gray-200 text-gray-700 text-[11px] font-bold rounded-full hover:border-[#1A3628] hover:text-[#1A3628] transition-all shadow-sm flex items-center gap-1"
                  >
                    <Edit3 className="w-3 h-3" /> Edit
                  </button>
                  <button
                    onClick={() => onDeleteGalleryItem(item.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                    title="Hapus Dokumentasi"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 bg-white rounded-3xl border border-gray-100 text-center text-gray-500 text-xs shadow-sm">
            Tidak ada item dokumentasi galeri yang cocok dengan filter atau kata kunci pencarian.
          </div>
        )}
      </div>

      {/* Add / Edit Gallery Item Modal (Portal Render) */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsModalOpen(false)}
          />

          <div className="bg-white max-w-xl w-full p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-2xl relative z-10 my-auto animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#1A3628] flex items-center justify-center">
                  <Camera className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-xl text-[#111827]">
                  {editingItem ? 'Edit Dokumentasi Visual' : 'Tambah Dokumentasi Visual Baru'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Tipe Media Visual</label>
                  <select
                    value={formData.isVideo ? 'video' : 'photo'}
                    onChange={(e) => setFormData({ ...formData, isVideo: e.target.value === 'video' })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs focus:bg-white"
                  >
                    <option value="photo">Foto Dokumentasi</option>
                    <option value="video">Video Liputan Acara</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">Kategori Dokumentasi</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs focus:bg-white"
                  >
                    <option value="Kegiatan Resmi">Kegiatan Resmi</option>
                    <option value="Rapat Terbatas">Rapat Terbatas</option>
                    <option value="Infrastruktur">Infrastruktur</option>
                    <option value="Kemasyarakatan">Kemasyarakatan</option>
                    <option value="Kunjungan Kerja">Kunjungan Kerja</option>
                    <option value="Rilis Pers">Rilis Pers</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Judul / Teks Keterangan Dokumentasi <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Peninjauan Kesiapan Infrastruktur Pelabuhan oleh Wagub..."
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white"
                />
              </div>

              {/* Aspect Ratio Selector */}
              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Pilihan Proporsi Layout Kartu (Masonry Grid)
                </label>
                <select
                  value={formData.aspect}
                  onChange={(e) => setFormData({ ...formData, aspect: e.target.value as any })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs focus:bg-white"
                >
                  <option value="wide">Lebar (Wide 16:9 - Standar Kartu Horisontal)</option>
                  <option value="tall">Tinggi (Tall 4:5 - Foto Potret)</option>
                  <option value="square">Persegi (Square 1:1)</option>
                </select>
              </div>

              {/* Upload Foto / URL Gambar */}
              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Upload Gambar Dokumentasi <span className="text-red-500">*</span>
                </label>

                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        if (typeof reader.result === 'string') {
                          setFormData({ ...formData, image: reader.result });
                        }
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="hidden"
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="h-40 border-2 border-dashed border-emerald-600/30 bg-emerald-50/40 hover:bg-emerald-50 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all p-2 text-center overflow-hidden"
                >
                  {formData.image ? (
                    <img
                      src={formData.image}
                      alt="Preview Dokumentasi"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <div className="space-y-1.5 p-3">
                      <Upload className="w-7 h-7 text-[#1A3628] mx-auto" />
                      <p className="font-extrabold text-gray-800">Klik untuk Unggah Berkas Foto Dokumentasi</p>
                      <span className="text-[10px] text-gray-500">Format JPG, PNG, WEBP (Max 10MB)</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-5 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-full uppercase tracking-wider hover:bg-gray-200 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 bg-[#1A3628] text-white font-bold rounded-full uppercase tracking-wider hover:bg-[#234534] shadow-md transition-colors flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#A75D42]" />
                  <span>{editingItem ? 'Simpan Perubahan' : 'Terbitkan Dokumentasi'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
