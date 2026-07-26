import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  FileText, 
  Upload, 
  MessageSquare, 
  Search, 
  Download, 
  Plus, 
  Trash2, 
  X,
  Send
} from 'lucide-react';
import { PpidDocument } from '../../data/mockData';
import { CmsPpidRequest } from '../../data/adminMockData';

interface PpidManagerTabProps {
  ppidDocs: PpidDocument[];
  ppidRequests: CmsPpidRequest[];
  onAddDocument: (newDoc: Omit<PpidDocument, 'id'>) => void;
  onDeleteDocument: (id: string) => void;
  onUpdatePpidRequestStatus: (requestId: string, status: 'Menunggu' | 'Diproses' | 'Disetujui' | 'Ditolak', responseNote?: string) => void;
  isAddDocModalOpen: boolean;
  setIsAddDocModalOpen: (open: boolean) => void;
}

export const PpidManagerTab: React.FC<PpidManagerTabProps> = ({
  ppidDocs,
  ppidRequests,
  onAddDocument,
  onDeleteDocument,
  onUpdatePpidRequestStatus,
  isAddDocModalOpen,
  setIsAddDocModalOpen,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'requests' | 'docs'>('requests');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  
  // Reply Modal State
  const [selectedRequest, setSelectedRequest] = useState<CmsPpidRequest | null>(null);
  const [replyStatus, setReplyStatus] = useState<'Diproses' | 'Disetujui' | 'Ditolak'>('Disetujui');
  const [replyNote, setReplyNote] = useState('');

  // Add Document Modal State
  const [docFormData, setDocFormData] = useState({
    title: '',
    category: 'Renstra' as 'Renstra' | 'Renja' | 'Maklumat Pelayanan' | 'SOP',
    year: '2024',
    fileSize: '3.4 MB',
    downloadUrl: '#',
  });

  const filteredRequests = ppidRequests.filter((req) => {
    const matchesStatus = selectedStatus === 'all' || req.status === selectedStatus;
    const matchesSearch = 
      req.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.requestedDocName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.nik.includes(searchQuery);
    return matchesStatus && matchesSearch;
  });

  const filteredDocs = ppidDocs.filter((doc) => 
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenReplyModal = (req: CmsPpidRequest) => {
    setSelectedRequest(req);
    setReplyStatus(req.status === 'Menunggu' ? 'Disetujui' : (req.status as any));
    setReplyNote(req.responseNote || '');
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRequest) {
      onUpdatePpidRequestStatus(selectedRequest.id, replyStatus, replyNote);
      setSelectedRequest(null);
    }
  };

  const handleAddDocSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddDocument(docFormData);
    setIsAddDocModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#A75D42] font-extrabold mb-1">
            Modul Staf PPID
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">Pusat Transparansi & Permohonan PPID</h2>
          <p className="text-xs text-gray-500 mt-1 font-normal">
            Kelola dokumen publik (Renstra, Renja, SOP) dan tindak lanjuti permohonan informasi resmi dari masyarakat.
          </p>
        </div>

        <button
          onClick={() => setIsAddDocModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#1A3628] text-white rounded-full hover:bg-[#234534] transition-all hover:scale-[1.02] text-xs font-bold uppercase tracking-wider shadow-md shrink-0"
        >
          <Plus className="w-4 h-4 text-[#A75D42]" />
          <span>Unggah Dokumen Publik Baru</span>
        </button>
      </div>

      {/* Sub-Tab Switcher & Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Toggle Sub Tab */}
        <div className="flex items-center gap-1.5 p-1 bg-gray-100/80 rounded-full">
          <button
            onClick={() => setActiveSubTab('requests')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-2 transition-all ${
              activeSubTab === 'requests'
                ? 'bg-[#1A3628] text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-[#A75D42]" />
            <span>Permohonan Informasi Warga ({ppidRequests.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('docs')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-2 transition-all ${
              activeSubTab === 'docs'
                ? 'bg-[#1A3628] text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <FileText className="w-4 h-4 text-[#A75D42]" />
            <span>Dokumen Publik ({ppidDocs.length})</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={activeSubTab === 'requests' ? "Cari pemohon, NIK, judul berkas..." : "Cari nama dokumen..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50/80 border border-gray-200 text-xs text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1A3628]/10 focus:border-[#1A3628] focus:bg-white transition-all shadow-inner"
          />
        </div>
      </div>

      {/* SUB TAB 1: PERMOHONAN PPID WARGA */}
      {activeSubTab === 'requests' && (
        <div className="space-y-4">
          {/* Status Filter buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(['all', 'Menunggu', 'Diproses', 'Disetujui', 'Ditolak'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
                  selectedStatus === st
                    ? 'bg-[#A75D42] text-white shadow-sm'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-[#A75D42]'
                }`}
              >
                {st === 'all' ? 'Semua Status' : st}
              </button>
            ))}
          </div>

          {/* Requests Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#1A3628] text-white uppercase tracking-wider font-extrabold text-[11px]">
                <tr>
                  <th className="py-4 px-5">ID & Pemohon</th>
                  <th className="py-4 px-5">NIK & Kontak</th>
                  <th className="py-4 px-5">Dokumen yang Diminta</th>
                  <th className="py-4 px-5">Tanggal Pengajuan</th>
                  <th className="py-4 px-5">Status Workflow</th>
                  <th className="py-4 px-5 text-right">Verifikasi & Respon</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {filteredRequests.length > 0 ? (
                  filteredRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="py-4 px-5">
                        <span className="text-[10px] font-mono text-gray-400 block font-bold">{req.id}</span>
                        <div className="font-extrabold text-gray-900">{req.applicantName}</div>
                      </td>
                      <td className="py-4 px-5">
                        <div className="font-mono text-gray-700 font-bold">{req.nik}</div>
                        <div className="text-[11px] text-gray-500">{req.applicantEmail}</div>
                      </td>
                      <td className="py-4 px-5 font-bold text-gray-900 max-w-xs leading-snug">
                        {req.requestedDocName}
                        <p className="text-[11px] font-normal text-gray-500 line-clamp-1 mt-0.5">
                          {req.requestDetails}
                        </p>
                      </td>
                      <td className="py-4 px-5 text-gray-600">{req.dateSubmitted}</td>
                      <td className="py-4 px-5">
                        <span className={`px-3 py-1 text-[10px] font-extrabold rounded-full ${
                          req.status === 'Disetujui'
                            ? 'bg-emerald-100 text-emerald-800'
                            : req.status === 'Diproses'
                            ? 'bg-blue-100 text-blue-800'
                            : req.status === 'Ditolak'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800 animate-pulse'
                        }`}>
                          {req.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          onClick={() => handleOpenReplyModal(req)}
                          className="px-3.5 py-1.5 bg-[#1A3628] text-white font-bold text-xs rounded-full hover:bg-[#A75D42] transition-colors shadow-sm inline-flex items-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" /> Respon Permohonan
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-gray-500 text-xs">
                      Tidak ada permohonan informasi publik yang cocok dengan kriteria filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB TAB 2: DOKUMEN PUBLIK (RENSTRA/RENJA/SOP) */}
      {activeSubTab === 'docs' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#1A3628] text-white uppercase tracking-wider font-extrabold text-[11px]">
              <tr>
                <th className="py-4 px-5">Kategori</th>
                <th className="py-4 px-5">Judul Dokumen Publik</th>
                <th className="py-4 px-5">Tahun Anggaran</th>
                <th className="py-4 px-5">Ukuran File</th>
                <th className="py-4 px-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {filteredDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-5 font-bold text-[#1A3628]">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] rounded-full font-extrabold">
                      {doc.category}
                    </span>
                  </td>
                  <td className="py-4 px-5 font-extrabold text-gray-900">{doc.title}</td>
                  <td className="py-4 px-5 text-gray-600 font-bold">{doc.year}</td>
                  <td className="py-4 px-5 text-gray-500 font-mono font-bold">{doc.fileSize}</td>
                  <td className="py-4 px-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <a
                        href={doc.downloadUrl}
                        className="p-2 text-gray-600 hover:text-[#1A3628] hover:bg-gray-100 rounded-full transition-colors"
                        title="Unduh Dokumen"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => onDeleteDocument(doc.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                        title="Hapus Dokumen"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Reply Permohonan PPID Modal (Portal Render) */}
      {selectedRequest && createPortal(
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedRequest(null)}
          />

          <div className="bg-white max-w-xl w-full p-8 rounded-3xl border border-gray-100 shadow-2xl relative z-10 my-auto animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
              <div>
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">
                  Verifikasi Staf PPID ({selectedRequest.id})
                </span>
                <h3 className="font-extrabold text-lg text-[#111827]">Tindak Lanjut Permohonan Informasi</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl mb-5 text-xs space-y-1">
              <div className="font-extrabold text-gray-900">{selectedRequest.applicantName} (NIK: {selectedRequest.nik})</div>
              <div className="text-gray-600">Dokumen: <span className="font-bold text-gray-900">{selectedRequest.requestedDocName}</span></div>
              <div className="text-gray-500 italic mt-1 font-serif">"{selectedRequest.requestDetails}"</div>
            </div>

            <form onSubmit={handleSendReply} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Keputusan Status Workflow</label>
                <select
                  value={replyStatus}
                  onChange={(e) => setReplyStatus(e.target.value as any)}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs focus:bg-white"
                >
                  <option value="Diproses">Diproses (Verifikasi Kelengkapan Berkas)</option>
                  <option value="Disetujui">Disetujui (Kirimkan Berkas Jawaban Resmi)</option>
                  <option value="Ditolak">Ditolak (Informasi Dikecualikan / Tidak Memenuhi Syarat)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Catatan Balasan / Alasan Resmi Ke Warga</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tuliskan catatan verifikasi, tautan file balasan, atau pasal pengecualian..."
                  value={replyNote}
                  onChange={(e) => setReplyNote(e.target.value)}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-5 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setSelectedRequest(null)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-full uppercase tracking-wider hover:bg-gray-200 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1A3628] text-white font-bold rounded-full uppercase tracking-wider hover:bg-[#A75D42] shadow-md transition-colors"
                >
                  Simpan & Kirimkan Tanggapan
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Add Document Modal (Portal Render) */}
      {isAddDocModalOpen && createPortal(
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsAddDocModalOpen(false)}
          />

          <div className="bg-white max-w-lg w-full p-8 rounded-3xl border border-gray-100 shadow-2xl relative z-10 my-auto animate-fadeIn">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
              <h3 className="font-extrabold text-xl text-[#111827]">Unggah Dokumen Publik PPID Baru</h3>
              <button
                type="button"
                onClick={() => setIsAddDocModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDocSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Kategori Dokumen</label>
                <select
                  value={docFormData.category}
                  onChange={(e) => setDocFormData({ ...docFormData, category: e.target.value as any })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs"
                >
                  <option value="Renstra">Renstra (Rencana Strategis)</option>
                  <option value="Renja">Renja (Rencana Kerja)</option>
                  <option value="Maklumat Pelayanan">Maklumat Pelayanan</option>
                  <option value="SOP">Standard Operating Procedure (SOP)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Judul Dokumen Publik</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Rencana Strategis (Renstra) Biro Adpim 2021-2026..."
                  value={docFormData.title}
                  onChange={(e) => setDocFormData({ ...docFormData, title: e.target.value })}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Tahun Anggaran</label>
                  <input
                    type="text"
                    required
                    value={docFormData.year}
                    onChange={(e) => setDocFormData({ ...docFormData, year: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">Ukuran File</label>
                  <input
                    type="text"
                    required
                    value={docFormData.fileSize}
                    onChange={(e) => setDocFormData({ ...docFormData, fileSize: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="p-5 border-2 border-dashed border-gray-300 rounded-2xl text-center bg-gray-50/80 hover:bg-gray-50 cursor-pointer transition-colors">
                <Upload className="w-7 h-7 text-[#1A3628] mx-auto mb-1" />
                <p className="font-extrabold text-gray-800">Pilih Berkas PDF Dokumen Resmi</p>
                <span className="text-[10px] text-gray-400">Format PDF Maksimal 15 MB</span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-5 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddDocModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-full uppercase tracking-wider hover:bg-gray-200 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1A3628] text-white font-bold rounded-full uppercase tracking-wider hover:bg-[#234534] shadow-md transition-colors"
                >
                  Unggah Dokumen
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
