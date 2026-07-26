import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Shirt, Clock, ChevronRight, X, UserCheck } from 'lucide-react';
import { MOCK_AGENDAS, AgendaItem } from '../data/mockData';
import { Schedule7DaysModal } from './Schedule7DaysModal';
import api from '../api';

export const AgendaSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'gubernur' | 'wagub' | 'sekda'>('gubernur');
  const [agendas, setAgendas] = useState<AgendaItem[]>(MOCK_AGENDAS);
  const [selectedAgenda, setSelectedAgenda] = useState<AgendaItem | null>(null);
  const [schedule7DaysOpen, setSchedule7DaysOpen] = useState(false);

  useEffect(() => {
    async function loadAgendas() {
      const res = await api.agendas.getPublicAgendas(activeTab);
      if (res.success && res.data) {
        setAgendas(res.data);
      }
    }
    loadAgendas();
  }, [activeTab]);

  const tabs: { key: 'gubernur' | 'wagub' | 'sekda'; label: string }[] = [
    { key: 'gubernur', label: 'Gubernur' },
    { key: 'wagub', label: 'Wakil Gubernur' },
    { key: 'sekda', label: 'Sekretaris Daerah' },
  ];

  const filteredAgendas = agendas.filter((ag) => ag.official === activeTab);

  return (
    <section id="agenda" className="py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            Agenda Pimpinan
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-sm sm:text-base text-gray-600 font-normal"
          >
            Pantau jadwal harian dan kegiatan resmi pimpinan daerah secara real-time.
          </motion.p>
        </div>

        {/* Tab Selector Container - Proportional Equal-Width 3-Column Grid */}
        <div className="flex justify-center mb-16">
          <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-full bg-gray-100/90 border border-gray-200/80 shadow-inner w-full max-w-2xl">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative py-3 px-3 sm:px-6 text-center rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${isActive ? 'text-white' : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBadge"
                      className="absolute inset-0 bg-[#1E2530] rounded-full shadow-sm"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 block truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline Content */}
        <div className="max-w-4xl mx-auto">
          {/* Timeline Cards Container - Central Line Is Strictly Scoped Here */}
          <div className="relative pb-6">
            {/* Central Vertical Line for Desktop - Stops cleanly at last item */}
            <div className="hidden md:block absolute left-1/2 top-4 bottom-8 w-0.5 bg-gray-200 -translate-x-1/2" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-10 md:space-y-14"
              >
                {filteredAgendas.map((item, idx) => {
                  const isEven = idx % 2 === 0;

                  return (
                    <div
                      key={item.id}
                      className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-8"
                    >
                      {/* LEFT SLOT */}
                      <div
                        className={`order-1 md:order-1 ${isEven
                            ? 'text-left md:text-right pr-0 md:pr-4'
                            : 'text-left pl-0 md:pl-0'
                          }`}
                      >
                        {isEven ? (
                          /* Even Item: Time on the Left */
                          <div className="inline-block">
                            <span className="text-xl sm:text-2xl font-extrabold text-gray-900 block">
                              {item.time}
                            </span>
                            <span className="text-xs text-gray-500 font-medium block mt-0.5">
                              {item.date}
                            </span>
                          </div>
                        ) : (
                          /* Odd Item: Card on the Left */
                          <motion.div
                            whileHover={{ y: -3, boxShadow: '0 12px 30px -5px rgba(0, 0, 0, 0.06)' }}
                            onClick={() => setSelectedAgenda(item)}
                            className="bg-white border border-gray-200/90 rounded-2xl p-6 cursor-pointer shadow-sm hover:border-adpim-primary/50 transition-all duration-300 group text-left"
                          >
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span
                                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${item.status === 'Berlangsung'
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : item.status === 'Akan Datang'
                                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                      : 'bg-gray-100 text-gray-600'
                                  }`}
                              >
                                {item.status}
                              </span>
                              <span className="text-xs font-semibold text-adpim-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                                Detail <ChevronRight className="w-3.5 h-3.5" />
                              </span>
                            </div>

                            <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug group-hover:text-adpim-primary transition-colors">
                              {item.title}
                            </h3>

                            <div className="mt-4 space-y-2 text-xs text-gray-600">
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-adpim-primary shrink-0" />
                                <span className="truncate">{item.location}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Shirt className="w-4 h-4 text-adpim-primary shrink-0" />
                                <span className="truncate">{item.dressCode}</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {/* CENTER NODE (Connector Dot / Square on Timeline) */}
                      <div className="hidden md:flex order-2 items-center justify-center z-10">
                        <div className="w-3.5 h-3.5 rounded-sm bg-adpim-primary ring-4 ring-white shadow-sm" />
                      </div>

                      {/* RIGHT SLOT */}
                      <div
                        className={`order-2 md:order-3 ${isEven
                            ? 'text-left pl-0 md:pl-0'
                            : 'text-left md:text-left pl-0 md:pl-4'
                          }`}
                      >
                        {isEven ? (
                          /* Even Item: Card on the Right */
                          <motion.div
                            whileHover={{ y: -3, boxShadow: '0 12px 30px -5px rgba(0, 0, 0, 0.06)' }}
                            onClick={() => setSelectedAgenda(item)}
                            className="bg-white border border-gray-200/90 rounded-2xl p-6 cursor-pointer shadow-sm hover:border-adpim-primary/50 transition-all duration-300 group text-left"
                          >
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span
                                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${item.status === 'Berlangsung'
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : item.status === 'Akan Datang'
                                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                      : 'bg-gray-100 text-gray-600'
                                  }`}
                              >
                                {item.status}
                              </span>
                              <span className="text-xs font-semibold text-adpim-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                                Detail <ChevronRight className="w-3.5 h-3.5" />
                              </span>
                            </div>

                            <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug group-hover:text-adpim-primary transition-colors">
                              {item.title}
                            </h3>

                            <div className="mt-4 space-y-2 text-xs text-gray-600">
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-adpim-primary shrink-0" />
                                <span className="truncate">{item.location}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Shirt className="w-4 h-4 text-adpim-primary shrink-0" />
                                <span className="truncate">{item.dressCode}</span>
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          /* Odd Item: Time on the Right */
                          <div className="inline-block">
                            <span className="text-xl sm:text-2xl font-extrabold text-gray-900 block">
                              {item.time}
                            </span>
                            <span className="text-xs text-gray-500 font-medium block mt-0.5">
                              {item.date}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer note button to open 7 Days Modal */}
          <div className="mt-16 text-center pt-8 border-t border-gray-100">
            <button
              onClick={() => setSchedule7DaysOpen(true)}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gray-50 hover:bg-white border border-gray-200/90 text-xs sm:text-sm font-bold text-gray-600 hover:text-adpim-primary hover:border-adpim-primary shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <span>Untuk jadwal 7 hari ke depan</span>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-adpim-primary group-hover:translate-x-1 transition-all" />
            </button>
          </div>
        </div>
      </div>

      {/* Agenda Single Detail Modal */}
      <AnimatePresence>
        {selectedAgenda && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100"
            >
              <button
                onClick={() => setSelectedAgenda(null)}
                className="absolute top-5 right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-adpim-primary/10 text-adpim-primary font-bold text-xs rounded-full uppercase">
                  {selectedAgenda.official}
                </span>
                <span className="text-xs text-gray-500 font-medium">{selectedAgenda.date}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 leading-snug mb-4">
                {selectedAgenda.title}
              </h3>

              <div className="space-y-3 bg-gray-50 p-4 rounded-xl text-xs sm:text-sm text-gray-700 border border-gray-100 mb-6">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-adpim-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">Waktu Acara</span>
                    <span>{selectedAgenda.time}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-adpim-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">Lokasi Pelaksanaan</span>
                    <span>{selectedAgenda.location}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shirt className="w-4 h-4 text-adpim-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">Pakaian / Protokol</span>
                    <span>{selectedAgenda.dressCode}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <UserCheck className="w-4 h-4 text-adpim-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">Status Acara</span>
                    <span>{selectedAgenda.status}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedAgenda(null)}
                  className="px-5 py-2.5 rounded-full bg-gray-900 text-white font-semibold text-xs hover:bg-gray-800 transition-colors"
                >
                  Tutup Agenda
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7 Days Schedule Full Rekap Modal */}
      <Schedule7DaysModal
        isOpen={schedule7DaysOpen}
        onClose={() => setSchedule7DaysOpen(false)}
      />
    </section>
  );
};
