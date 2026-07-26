import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Calendar as CalendarIcon, MapPin, Shirt, Clock, Download, CheckCircle2, UserCheck, ChevronRight, ShieldCheck } from 'lucide-react';
import { MOCK_7_DAYS_SCHEDULE, DetailedAgendaItem } from '../data/schedule7DaysData';

interface Schedule7DaysModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Schedule7DaysModal: React.FC<Schedule7DaysModalProps> = ({ isOpen, onClose }) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | 'all'>('all');
  const [selectedOfficial, setSelectedOfficial] = useState<'all' | 'gubernur' | 'wagub' | 'sekda'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const dayTabs = [
    { index: 'all' as const, label: 'Semua 7 Hari' },
    { index: 0, dayShort: 'Senin', dateNum: '24 Okt' },
    { index: 1, dayShort: 'Selasa', dateNum: '25 Okt' },
    { index: 2, dayShort: 'Rabu', dateNum: '26 Okt' },
    { index: 3, dayShort: 'Kamis', dateNum: '27 Okt' },
    { index: 4, dayShort: 'Jumat', dateNum: '28 Okt' },
    { index: 5, dayShort: 'Sabtu', dateNum: '29 Okt' },
    { index: 6, dayShort: 'Minggu', dateNum: '30 Okt' },
  ];

  const officialTabs: { key: 'all' | 'gubernur' | 'wagub' | 'sekda'; label: string }[] = [
    { key: 'all', label: 'Semua Pimpinan' },
    { key: 'gubernur', label: 'Gubernur' },
    { key: 'wagub', label: 'Wakil Gubernur' },
    { key: 'sekda', label: 'Sekretaris Daerah' },
  ];

  const filteredSchedule = MOCK_7_DAYS_SCHEDULE.filter((item) => {
    const matchesDay = selectedDayIndex === 'all' || item.dayIndex === selectedDayIndex;
    const matchesOfficial = selectedOfficial === 'all' || item.official === selectedOfficial;
    const matchesQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.dressCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDay && matchesOfficial && matchesQuery;
  });

  const handleDownloadPdf = () => {
    setToastMessage('Dokumen Rekap_Agenda_Pimpinan_7Hari.pdf berhasil diunduh!');
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 my-8 overflow-hidden"
        >
          {/* Toast Notification */}
          <AnimatePresence>
            {toastMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-4 right-16 z-50 bg-emerald-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-semibold"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{toastMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Modal Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-adpim-primary/10 flex items-center justify-center text-adpim-primary">
                <CalendarIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-gray-900">
                  Agenda Pimpinan 7 Hari Ke Depan
                </h3>
                <p className="text-xs text-gray-500 font-medium">
                  Periode: Senin 24 Okt – Minggu 30 Okt 2024 (WITA)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-adpim-primary hover:bg-adpim-primary-hover text-white text-xs font-bold shadow-sm transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh Rekap (.pdf)</span>
              </motion.button>

              <button
                onClick={onClose}
                className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Controls: Day selector pills & official filter */}
          <div className="py-6 space-y-5">
            {/* 7 Days Horizontal Selector Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {dayTabs.map((day) => {
                const isActive = selectedDayIndex === day.index;
                return (
                  <button
                    key={day.index === 'all' ? 'all' : day.index}
                    onClick={() => setSelectedDayIndex(day.index)}
                    className={`px-4 py-2 rounded-2xl text-xs font-bold shrink-0 transition-all duration-200 flex flex-col items-center justify-center min-w-[80px] ${
                      isActive
                        ? 'bg-[#1E2530] text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {day.index === 'all' ? (
                      <span>Semua 7 Hari</span>
                    ) : (
                      <>
                        <span className="text-[10px] opacity-75 font-semibold uppercase">{day.dayShort}</span>
                        <span className="text-xs font-extrabold">{day.dateNum}</span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Official Filter & Search Bar Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2 border-t border-gray-100">
              {/* Leader Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {officialTabs.map((tab) => {
                  const isActive = selectedOfficial === tab.key;
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setSelectedOfficial(tab.key)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-adpim-primary text-white shadow-sm'
                          : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Instant Search Bar */}
              <div className="relative min-w-[240px]">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari acara, lokasi, atau pakaian..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:border-adpim-primary"
                />
              </div>
            </div>
          </div>

          {/* Schedule Detailed Cards List */}
          <div className="max-h-[50vh] overflow-y-auto space-y-4 pr-1">
            {filteredSchedule.length === 0 ? (
              <div className="text-center py-12 text-gray-500 text-xs font-medium">
                Tidak ada agenda pimpinan yang sesuai dengan filter pencarian.
              </div>
            ) : (
              filteredSchedule.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 rounded-2xl bg-white border border-gray-200/90 shadow-sm hover:border-adpim-primary/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-gray-900 text-white font-extrabold text-[10px] tracking-wider uppercase">
                        {item.time}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-adpim-primary/10 text-adpim-primary font-bold text-[10px] tracking-wider uppercase">
                        {item.officialTitle}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">• {item.dateLabel}</span>
                    </div>

                    <h4 className="text-base font-bold text-gray-900 group-hover:text-adpim-primary transition-colors">
                      {item.title}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-gray-600 pt-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-adpim-primary shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Shirt className="w-3.5 h-3.5 text-adpim-primary shrink-0" />
                        <span className="truncate">{item.dressCode}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-adpim-primary shrink-0" />
                        <span className="truncate">{item.protocolOfficer}</span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                        item.status === 'Berlangsung'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : item.status === 'Akan Datang'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-between pt-5 mt-4 border-t border-gray-100">
            <span className="text-xs text-gray-500 font-medium">
              Menampilkan {filteredSchedule.length} dari {MOCK_7_DAYS_SCHEDULE.length} agenda resmi
            </span>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-gray-900 text-white text-xs font-bold hover:bg-gray-800 transition-colors"
            >
              Tutup Rekapitulasi
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
