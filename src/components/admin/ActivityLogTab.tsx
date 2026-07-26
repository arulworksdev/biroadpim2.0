import React, { useState } from 'react';
import { Activity, Search } from 'lucide-react';
import { CmsActivityLog } from '../../data/adminMockData';

interface ActivityLogTabProps {
  logs: CmsActivityLog[];
}

export const ActivityLogTab: React.FC<ActivityLogTabProps> = ({ logs }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');

  const filteredLogs = logs.filter((log) => {
    const matchesMod = selectedModule === 'all' || log.module === selectedModule;
    const matchesSearch = 
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.ipAddress.includes(searchQuery);
    return matchesMod && matchesSearch;
  });

  const modules = ['all', 'Agenda', 'Berita & Press Kit', 'Dokumen PPID', 'Permohonan PPID', 'Pengguna & RBAC'];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#A75D42] font-extrabold mb-1">
            Audit Trail PostgreSQL System Log
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">Catatan Aktivitas Sistem (Activity Log)</h2>
          <p className="text-xs text-gray-500 mt-1 font-normal">
            Rekaman audit keamanan otomatis: mencatat siapa pengubah konten, tanggal/waktu WITA, tindakan, dan alamat IP.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#1A3628] text-white px-4 py-2.5 rounded-full text-xs font-bold shadow-md">
          <Activity className="w-4 h-4 text-[#A75D42]" />
          <span>PostgreSQL Audit Table Active</span>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 p-1 bg-gray-100/80 rounded-full overflow-x-auto">
          {modules.map((mod) => (
            <button
              key={mod}
              onClick={() => setSelectedModule(mod)}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
                selectedModule === mod
                  ? 'bg-[#1A3628] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {mod === 'all' ? 'Semua Modul' : mod}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari user, deskripsi, IP address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50/80 border border-gray-200 text-xs text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1A3628]/10 focus:border-[#1A3628] focus:bg-white transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#1A3628] text-white uppercase tracking-wider font-extrabold text-[11px]">
            <tr>
              <th className="py-4 px-5">Waktu (WITA)</th>
              <th className="py-4 px-5">Pengguna & Role</th>
              <th className="py-4 px-5">Modul Target</th>
              <th className="py-4 px-5">Tindakan / Aktivitas</th>
              <th className="py-4 px-5">Alamat IP</th>
              <th className="py-4 px-5 text-right">Status Audit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium">
            {filteredLogs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-5 text-gray-500 font-mono text-[11px] font-semibold whitespace-nowrap">
                  {log.timestamp}
                </td>
                <td className="py-4 px-5">
                  <div className="font-extrabold text-gray-900">{log.userName}</div>
                  <span className="text-[10px] text-[#A75D42] font-extrabold uppercase">{log.userRole}</span>
                </td>
                <td className="py-4 px-5">
                  <span className="px-3 py-1 bg-gray-100 text-gray-800 text-[10px] font-mono font-bold rounded-full border border-gray-200">
                    {log.module}
                  </span>
                </td>
                <td className="py-4 px-5 text-gray-800 font-semibold max-w-md leading-relaxed">
                  {log.description}
                </td>
                <td className="py-4 px-5 font-mono text-[11px] text-gray-500 font-semibold">
                  {log.ipAddress}
                </td>
                <td className="py-4 px-5 text-right">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold rounded-full">
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
