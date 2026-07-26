import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  Plus, 
  Search, 
  Calendar, 
  MapPin, 
  Shirt, 
  Edit3, 
  Trash2, 
  X,
  Clock,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { AgendaItem } from '../../data/mockData';

interface AgendaManagerTabProps {
  agendas: AgendaItem[];
  onAddAgenda: (newAgenda: Omit<AgendaItem, 'id'>) => void;
  onUpdateAgenda: (updated: AgendaItem) => void;
  onDeleteAgenda: (id: string) => void;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
}

function formatIndonesianDate(isoDateString: string): string {
  if (!isoDateString) return '';
  const dateObj = new Date(isoDateString);
  if (isNaN(dateObj.getTime())) return isoDateString;
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const dayName = days[dateObj.getDay()];
  const dayNum = dateObj.getDate();
  const monthName = months[dateObj.getMonth()];
  const year = dateObj.getFullYear();
  return `${dayName}, ${dayNum} ${monthName} ${year}`;
}

export const AgendaManagerTab: React.FC<AgendaManagerTabProps> = ({
  agendas,
  onAddAgenda,
  onUpdateAgenda,
  onDeleteAgenda,
  isAddModalOpen,
  setIsAddModalOpen,
}) => {
  const [selectedOfficial, setSelectedOfficial] = useState<'all' | 'gubernur' | 'wagub' | 'sekda'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingAgenda, setEditingAgenda] = useState<AgendaItem | null>(null);

  // Date & Time Picker States
  const [rawDate, setRawDate] = useState<string>('2024-10-28');
  const [rawTime, setRawTime] = useState<string>('09:00');

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5);

  // Modal Form State
  const [formData, setFormData] = useState({
    title: '',
    time: '09:00 WITA',
    date: 'Senin, 28 Okt 2024',
    location: '',
    dressCode: 'Pakaian Dinas Harian (PDH)',
    official: 'gubernur' as 'gubernur' | 'wagub' | 'sekda',
    status: 'Akan Datang' as 'Akan Datang' | 'Berlangsung' | 'Selesai',
  });

  // Filter agendas
  const filteredAgendas = agendas.filter((item) => {
    const matchesOfficial = selectedOfficial === 'all' || item.official === selectedOfficial;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.dressCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesOfficial && matchesSearch;
  });

  // Reset page to 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedOfficial]);

  // Paginated Slicing
  const totalAgendas = filteredAgendas.length;
  const totalPages = Math.max(1, Math.ceil(totalAgendas / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalAgendas);
  const paginatedAgendas = filteredAgendas.slice(startIndex, startIndex + itemsPerPage);

  const handleOpenAddModal = () => {
    setEditingAgenda(null);
    const defaultIso = '2024-10-28';
    const defaultTime = '09:00';
    setRawDate(defaultIso);
    setRawTime(defaultTime);
    setFormData({
      title: '',
      time: `${defaultTime} WITA`,
      date: formatIndonesianDate(defaultIso),
      location: 'Ruang Polambu Kantor Gubernur',
      dressCode: 'Pakaian Dinas Harian (PDH)',
      official: 'gubernur',
      status: 'Akan Datang',
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (item: AgendaItem) => {
    setEditingAgenda(item);
    setFormData({
      title: item.title,
      time: item.time,
      date: item.date,
      location: item.location,
      dressCode: item.dressCode,
      official: item.official,
      status: item.status,
    });
    const timeMatch = item.time.match(/(\d{2}:\d{2})/);
    if (timeMatch) {
      setRawTime(timeMatch[1]);
    }
    setIsAddModalOpen(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAgenda) {
      onUpdateAgenda({
        ...editingAgenda,
        ...formData,
      });
    } else {
      onAddAgenda(formData);
    }
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#A75D42] font-extrabold mb-1">
            Modul Staf Keprotokolan
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">Manajemen Agenda Pimpinan</h2>
          <p className="text-xs text-gray-500 mt-1 font-normal">
            Kelola jadwal kegiatan resmi Gubernur, Wakil Gubernur, dan Sekretaris Daerah Sulawesi Tengah.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#1A3628] text-white rounded-full hover:bg-[#234534] transition-all hover:scale-[1.02] text-xs font-bold uppercase tracking-wider shadow-md shrink-0"
        >
          <Plus className="w-4 h-4 text-[#A75D42]" />
          <span>Tambah Agenda Baru</span>
        </button>
      </div>

      {/* Filter & Search Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Official Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-gray-100/80 rounded-full w-full md:w-auto overflow-x-auto">
          {(['all', 'gubernur', 'wagub', 'sekda'] as const).map((off) => (
            <button
              key={off}
              onClick={() => setSelectedOfficial(off)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
                selectedOfficial === off
                  ? 'bg-[#1A3628] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {off === 'all' ? 'Semua Pejabat' : off}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari kata kunci agenda, lokasi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50/80 border border-gray-200 text-xs text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1A3628]/10 focus:border-[#1A3628] focus:bg-white transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Agenda Table List Container */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#1A3628] text-white uppercase tracking-wider font-extrabold text-[11px]">
            <tr>
              <th className="py-4 px-5">Pejabat</th>
              <th className="py-4 px-5">Waktu & Tanggal (WITA)</th>
              <th className="py-4 px-5">Judul Agenda</th>
              <th className="py-4 px-5">Lokasi Acara</th>
              <th className="py-4 px-5">Pakaian Dinas</th>
              <th className="py-4 px-5">Status</th>
              <th className="py-4 px-5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium">
            {paginatedAgendas.length > 0 ? (
              paginatedAgendas.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="py-4 px-5 font-bold uppercase text-[#1A3628]">
                    <span className={`px-3 py-1 text-[10px] rounded-full font-extrabold ${
                      item.official === 'gubernur'
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : item.official === 'wagub'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-blue-100 text-blue-800 border border-blue-200'
                    }`}>
                      {item.official}
                    </span>
                  </td>
                  <td className="py-4 px-5">
                    <div className="font-bold text-gray-900">{item.time}</div>
                    <div className="text-[11px] text-gray-500">{item.date}</div>
                  </td>
                  <td className="py-4 px-5 font-bold text-gray-900 max-w-xs leading-snug">
                    {item.title}
                  </td>
                  <td className="py-4 px-5 text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#A75D42] shrink-0" />
                      <span>{item.location}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <Shirt className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span>{item.dressCode}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5">
                    <div className="relative inline-block">
                      <select
                        value={item.status}
                        onChange={(e) => {
                          onUpdateAgenda({
                            ...item,
                            status: e.target.value as any,
                          });
                        }}
                        className={`appearance-none cursor-pointer px-3 py-1 pr-6 text-[10px] font-extrabold rounded-full border transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1A3628]/20 ${
                          item.status === 'Berlangsung'
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-300 hover:bg-emerald-200'
                            : item.status === 'Akan Datang'
                            ? 'bg-blue-100 text-blue-900 border-blue-300 hover:bg-blue-200'
                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                        }`}
                        title="Klik untuk mengubah status agenda"
                      >
                        <option value="Akan Datang">🔵 Akan Datang</option>
                        <option value="Berlangsung">🟢 Berlangsung</option>
                        <option value="Selesai">⚪ Selesai</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                        <span className="text-[8px] text-gray-500">▼</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEditModal(item)}
                        className="p-2 text-gray-600 hover:text-[#1A3628] hover:bg-gray-100 rounded-full transition-colors"
                        title="Edit Agenda"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteAgenda(item.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                        title="Hapus Agenda"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="py-10 text-center text-gray-500 text-xs">
                  Tidak ada agenda yang cocok dengan filter atau kata kunci pencarian.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Dynamic Pagination Bar */}
        <div className="p-4 bg-gray-50/80 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-gray-500 font-medium">
              Menampilkan <strong className="text-gray-900">{totalAgendas > 0 ? startIndex + 1 : 0}</strong> - <strong className="text-gray-900">{endIndex}</strong> dari <strong className="text-gray-900">{totalAgendas}</strong> agenda
            </span>

            <div className="flex items-center gap-1.5 ml-2 border-l border-gray-200 pl-3">
              <span className="text-[11px] text-gray-400 font-semibold">Tampilkan:</span>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="p-1.5 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-800 focus:outline-none focus:border-[#1A3628]"
              >
                <option value={5}>5 per halaman</option>
                <option value={10}>10 per halaman</option>
                <option value={20}>20 per halaman</option>
              </select>
            </div>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
              title="Halaman Sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                <button
                  key={pg}
                  onClick={() => setCurrentPage(pg)}
                  className={`w-8 h-8 rounded-full text-xs font-bold transition-all ${
                    currentPage === pg
                      ? 'bg-[#1A3628] text-white shadow-md'
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {pg}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
              title="Halaman Selanjutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Agenda Modal (Rendered via Portal to avoid CSS transform stacking context bugs) */}
      {isAddModalOpen && createPortal(
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Dedicated Backdrop Overlay */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsAddModalOpen(false)}
          />

          {/* Solid Floating Modal Box */}
          <div className="bg-white max-w-xl w-full p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-2xl relative z-10 my-auto animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
              <h3 className="font-extrabold text-xl text-[#111827] tracking-tight">
                {editingAgenda ? 'Edit Agenda Pimpinan' : 'Tambah Agenda Pimpinan Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="space-y-5 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Pimpinan / Official</label>
                  <select
                    value={formData.official}
                    onChange={(e) => setFormData({ ...formData, official: e.target.value as any })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold uppercase text-xs focus:bg-white focus:outline-none focus:border-[#1A3628]"
                  >
                    <option value="gubernur">Gubernur</option>
                    <option value="wagub">Wakil Gubernur</option>
                    <option value="sekda">Sekretaris Daerah (Sekda)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">Status Agenda</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs focus:bg-white focus:outline-none focus:border-[#1A3628]"
                  >
                    <option value="Akan Datang">Akan Datang</option>
                    <option value="Berlangsung">Berlangsung</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Judul Agenda Kegiatan</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Rapat Koordinasi Pembangunan Daerah..."
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#1A3628]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Date Picker Input */}
                <div>
                  <label className="block text-gray-700 font-bold mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#A75D42]" /> Tanggal Kegiatan
                  </label>
                  <input
                    type="date"
                    required
                    value={rawDate}
                    onChange={(e) => {
                      setRawDate(e.target.value);
                      const formatted = formatIndonesianDate(e.target.value);
                      setFormData({ ...formData, date: formatted });
                    }}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-900 focus:bg-white focus:outline-none focus:border-[#1A3628]"
                  />
                  {formData.date && (
                    <div className="text-[10px] text-emerald-700 font-bold mt-1">
                      {formData.date}
                    </div>
                  )}
                </div>

                {/* Time Picker Input */}
                <div>
                  <label className="block text-gray-700 font-bold mb-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#A75D42]" /> Waktu (Zona WITA)
                  </label>
                  <input
                    type="time"
                    required
                    value={rawTime}
                    onChange={(e) => {
                      setRawTime(e.target.value);
                      setFormData({ ...formData, time: `${e.target.value} WITA` });
                    }}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-900 focus:bg-white focus:outline-none focus:border-[#1A3628]"
                  />
                  {formData.time && (
                    <div className="text-[10px] text-emerald-700 font-bold mt-1">
                      Format WITA: {formData.time}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Lokasi Tempat Kegiatan</label>
                <input
                  type="text"
                  required
                  placeholder="Ruang Polambu Kantor Gubernur Sulteng..."
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#1A3628]"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Ketentuan Pakaian Dinas</label>
                <input
                  type="text"
                  required
                  placeholder="Pakaian Dinas Harian (PDH) / Batik Lengan Panjang..."
                  value={formData.dressCode}
                  onChange={(e) => setFormData({ ...formData, dressCode: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-[#1A3628]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-full font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 bg-[#1A3628] text-white rounded-full font-bold uppercase tracking-wider hover:bg-[#234534] shadow-md transition-colors"
                >
                  {editingAgenda ? 'Simpan Perubahan' : 'Terbitkan Agenda'}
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
