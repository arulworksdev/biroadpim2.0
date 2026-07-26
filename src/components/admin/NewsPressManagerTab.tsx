import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  FileText, 
  Image as ImageIcon, 
  Edit3, 
  Trash2, 
  Sparkles
} from 'lucide-react';
import { NewsItem } from '../../data/mockData';
import { RichNewsEditorModal } from './RichNewsEditorModal';

interface NewsPressManagerTabProps {
  news: NewsItem[];
  onAddNews: (newNews: Omit<NewsItem, 'id'>) => void;
  onUpdateNews: (updated: NewsItem) => void;
  onDeleteNews: (id: string) => void;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
}

export const NewsPressManagerTab: React.FC<NewsPressManagerTabProps> = ({
  news,
  onAddNews,
  onUpdateNews,
  onDeleteNews,
  isAddModalOpen,
  setIsAddModalOpen,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);

  const categories = ['all', 'Rilis Pers', 'Liputan Khusus', 'Agenda', 'Siaran Kebijakan'];
  const statuses = ['all', 'Published', 'Terjadwal', 'Draft'];

  const filteredNews = news.filter((item) => {
    const itemStatus = item.status || 'Published';
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesStatus = selectedStatusFilter === 'all' || itemStatus === selectedStatusFilter;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.tags && item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCat && matchesStatus && matchesSearch;
  });

  const handleOpenAddModal = () => {
    setEditingNews(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (item: NewsItem) => {
    setEditingNews(item);
    setIsAddModalOpen(true);
  };

  const handleSaveModal = (newsData: Omit<NewsItem, 'id'> | NewsItem) => {
    if ('id' in newsData && newsData.id) {
      onUpdateNews(newsData as NewsItem);
    } else {
      onAddNews(newsData as Omit<NewsItem, 'id'>);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#A75D42] font-extrabold mb-1 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Modul Staf Kehumasan
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">Manajemen Berita & Press Kit Jurnalis</h2>
          <p className="text-xs text-gray-500 mt-1 font-normal">
            Publikasikan siaran pers resmi, kelola aset media kit (.docx & .zip), dan atur jadwal penayangan otomatis.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#1A3628] text-white rounded-full hover:bg-[#234534] transition-all hover:scale-[1.02] text-xs font-bold uppercase tracking-wider shadow-md shrink-0"
        >
          <Plus className="w-4 h-4 text-[#A75D42]" />
          <span>Tulis Rilis Pers Baru</span>
        </button>
      </div>

      {/* Filter & Search Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Category Filter */}
          <div className="flex items-center gap-1.5 p-1 bg-gray-100/80 rounded-full overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#1A3628] text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {cat === 'all' ? 'Semua Kategori' : cat}
              </button>
            ))}
          </div>

          <div className="hidden lg:block h-6 w-px bg-gray-200" />

          {/* Status Filter */}
          <div className="flex items-center gap-1">
            {statuses.map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatusFilter(st)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
                  selectedStatusFilter === st
                    ? 'bg-[#A75D42] text-white shadow-sm'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-[#A75D42]'
                }`}
              >
                {st === 'all' ? 'Semua Status' : st}
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari judul berita, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50/80 border border-gray-200 text-xs text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1A3628]/10 focus:border-[#1A3628] focus:bg-white transition-all shadow-inner"
          />
        </div>
      </div>

      {/* News Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.length > 0 ? (
          filteredNews.map((item) => {
            const itemStatus = item.status || 'Published';
            return (
              <div key={item.id} className="bg-white rounded-2xl border border-gray-100 flex flex-col justify-between hover:border-[#1A3628] hover:shadow-xl transition-all duration-300 group shadow-sm overflow-hidden hover:-translate-y-1">
                <div>
                  {/* Image Banner */}
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={item.image || '/assets/gubernur.jpeg'}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="bg-[#1A3628]/90 backdrop-blur-md text-white text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-full tracking-wider shadow-sm">
                        {item.category}
                      </span>
                      {item.pressKitAvailable && (
                        <span className="bg-[#A75D42]/90 backdrop-blur-md text-white text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-full tracking-wider flex items-center gap-1 shadow-sm">
                          <Sparkles className="w-3 h-3" /> Press Kit
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 right-3">
                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-md backdrop-blur-md ${
                        itemStatus === 'Published'
                          ? 'bg-emerald-600/90 text-white'
                          : itemStatus === 'Terjadwal'
                          ? 'bg-blue-600/90 text-white'
                          : 'bg-gray-800/90 text-white'
                      }`}>
                        {itemStatus}
                      </span>
                    </div>
                  </div>

                  {/* Text Info */}
                  <div className="p-6">
                    <div className="text-[10px] text-gray-400 font-bold mb-1 flex items-center justify-between">
                      <span>{item.author}</span>
                      <span>{item.time}</span>
                    </div>
                    <h3 className="font-extrabold text-base text-gray-900 line-clamp-2 leading-snug mb-2 group-hover:text-[#1A3628] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed font-normal">
                      {item.summary}
                    </p>

                    {/* Tags */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {item.tags.map((tg, idx) => (
                          <span key={idx} className="text-[9px] bg-gray-100 text-gray-600 font-bold px-2 py-0.5 rounded-full">
                            #{tg}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Press Kit Attachment Badges */}
                    {item.pressKitAvailable && (
                      <div className="mt-4 p-3 bg-gray-50/80 border border-gray-100 rounded-xl space-y-1.5">
                        <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                          Aset Jurnalis Terlampir:
                        </div>
                        {item.pressReleaseDoc && (
                          <div className="text-[11px] text-[#1A3628] font-bold flex items-center gap-1.5 truncate">
                            <FileText className="w-3.5 h-3.5 text-[#A75D42]" />
                            <span className="truncate">{item.pressReleaseDoc}</span>
                          </div>
                        )}
                        {item.highResPhotosZip && (
                          <div className="text-[11px] text-[#1A3628] font-bold flex items-center gap-1.5 truncate">
                            <ImageIcon className="w-3.5 h-3.5 text-[#A75D42]" />
                            <span className="truncate">{item.highResPhotosZip}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Bar Bottom */}
                <div className="p-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[10px] text-gray-500 font-semibold">
                    {item.paragraphs ? `${item.paragraphs.length} Paragraf` : 'Ringkasan Rilis'}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenEditModal(item)}
                      className="px-3.5 py-1.5 bg-white border border-gray-200 text-gray-700 text-xs font-bold rounded-full hover:border-[#1A3628] hover:text-[#1A3628] transition-all shadow-sm flex items-center gap-1"
                    >
                      <Edit3 className="w-3 h-3" /> Edit
                    </button>
                    <button
                      onClick={() => onDeleteNews(item.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                      title="Hapus Berita"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-12 bg-white rounded-3xl border border-gray-100 text-center text-gray-500 text-xs shadow-sm">
            Tidak ada rilis pers yang cocok dengan kriteria pencarian dan filter status.
          </div>
        )}
      </div>

      {/* Rich News Editor Modal */}
      <RichNewsEditorModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveModal}
        initialData={editingNews}
      />
    </div>
  );
};
