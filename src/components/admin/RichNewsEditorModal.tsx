import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  Bold, 
  Italic, 
  Underline, 
  Quote, 
  List, 
  ImageIcon, 
  Upload, 
  Eye, 
  Edit3, 
  Sparkles, 
  FileText, 
  Download, 
  Clock, 
  Tag, 
  CheckCircle2, 
  Plus, 
  Trash2,
  Globe,
  ExternalLink
} from 'lucide-react';
import { NewsItem, syncNewsToGallery } from '../../data/mockData';

interface RichNewsEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newsData: Omit<NewsItem, 'id'> | NewsItem) => void;
  initialData?: NewsItem | null;
}

export const RichNewsEditorModal: React.FC<RichNewsEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const docFileInputRef = useRef<HTMLInputElement>(null);
  const zipFileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [title, setTitle] = useState(initialData?.title || '');
  const [category, setCategory] = useState(initialData?.category || 'Rilis Pers');
  const [author, setAuthor] = useState(initialData?.author || 'Tim Humas Biro Adpim Sulteng');
  const [summary, setSummary] = useState(initialData?.summary || '');
  const [image, setImage] = useState(initialData?.image || '');
  const [imageCaption, setImageCaption] = useState(initialData?.imageCaption || '');
  const [status, setStatus] = useState<'Published' | 'Terjadwal' | 'Draft'>(initialData?.status || 'Published');
  const [scheduledDate, setScheduledDate] = useState(initialData?.scheduledDate || '26 Okt 2024, 09:00 WITA');
  const [tagsInput, setTagsInput] = useState(initialData?.tags ? initialData.tags.join(', ') : 'Gubernur, Digitalisasi, Sulteng');
  
  // Paragraphs & Rich Content
  const [paragraphs, setParagraphs] = useState<string[]>(
    initialData?.paragraphs && initialData.paragraphs.length > 0 
      ? initialData.paragraphs 
      : [
          'Pemerintah Provinsi Sulawesi Tengah secara resmi meluncurkan inisiatif percepatan transformasi digital terpadu di seluruh wilayah kabupaten/kota.',
          'Gubernur menegaskan bahwa integrasi sistem informasi layanan publik akan memberikan kemudahan akses bagi seluruh warga, sekaligus memastikan transparansi dan akuntabilitas tata kelola pemerintahan.'
        ]
  );
  const [quoteText, setQuoteText] = useState('Transformasi digital birokrasi bukan sekadar modernisasi perangkat, melainkan komitmen pelayanan yang transparan dan tepat sasaran untuk masyarakat Sulawesi Tengah.');

  // Press Kit Attachments State
  const [pressKitAvailable, setPressKitAvailable] = useState(initialData?.pressKitAvailable ?? true);
  const [pressReleaseDoc, setPressReleaseDoc] = useState(initialData?.pressReleaseDoc || 'Rilis_Pers_Resmi_Adpim.docx');
  const [highResPhotosZip, setHighResPhotosZip] = useState(initialData?.highResPhotosZip || 'Koleksi_Foto_HD_Adpim.zip');
  const [googleDriveLink, setGoogleDriveLink] = useState(
    initialData?.googleDriveLink || 'https://drive.google.com/drive/folders/1abc123_sulteng_adpim'
  );

  // Helper formatting insert text
  const applyFormat = (prefix: string, suffix: string = '') => {
    if (paragraphs.length === 0) return;
    const updated = [...paragraphs];
    const lastIndex = updated.length - 1;
    updated[lastIndex] = `${prefix}${updated[lastIndex]}${suffix}`;
    setParagraphs(updated);
  };

  const handleAddParagraph = () => {
    setParagraphs([...paragraphs, '']);
  };

  const handleUpdateParagraph = (index: number, val: string) => {
    const updated = [...paragraphs];
    updated[index] = val;
    setParagraphs(updated);
  };

  const handleRemoveParagraph = (index: number) => {
    if (paragraphs.length <= 1) return;
    setParagraphs(paragraphs.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent, forceStatus?: 'Draft' | 'Terjadwal' | 'Published') => {
    e.preventDefault();
    const finalStatus = forceStatus || status;
    const tagsArray = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);

    const payload: Omit<NewsItem, 'id'> | NewsItem = {
      ...(initialData ? { id: initialData.id } : {}),
      title,
      category,
      time: finalStatus === 'Draft' ? 'Draft (Belum Tayang)' : finalStatus === 'Terjadwal' ? `Terjadwal (${scheduledDate})` : 'Baru saja',
      author,
      image,
      summary,
      pressKitAvailable,
      pressReleaseDoc,
      highResPhotosZip,
      googleDriveLink,
      paragraphs: paragraphs.filter((p) => p.trim() !== ''),
      status: finalStatus,
      scheduledDate,
      tags: tagsArray,
      imageCaption,
    };

    // Sinkronkan foto yang diunggah ke galeri visual publik
    syncNewsToGallery(payload as NewsItem);

    onSave(payload);
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-2 sm:p-4">
      {/* Dedicated Backdrop Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Solid Floating Modal Box */}
      <div className="bg-white max-w-5xl w-full my-auto rounded-3xl border border-gray-100 shadow-2xl relative z-10 animate-fadeIn flex flex-col max-h-[92vh] overflow-hidden">
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-[#142B1F] via-[#1A3628] to-[#12241B] text-white p-6 flex items-center justify-between shrink-0 border-b border-[#244734]">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-[#E0A899] font-extrabold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#A75D42]" /> Rich Press Release Editor
            </div>
            <h2 className="text-xl font-extrabold tracking-tight text-white mt-0.5">
              {initialData ? 'Edit Berita & Siaran Pers' : 'Tulis Berita / Siaran Pers Baru'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Mode Tab Switcher: Edit vs Live Preview */}
            <div className="bg-[#12251B] p-1 border border-[#274B37] rounded-full flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('edit')}
                className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5 transition-all ${
                  activeTab === 'edit'
                    ? 'bg-[#A75D42] text-white shadow-md'
                    : 'text-emerald-200/70 hover:text-white'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" /> Editor Mode
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5 transition-all ${
                  activeTab === 'preview'
                    ? 'bg-[#A75D42] text-white shadow-md'
                    : 'text-emerald-200/70 hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" /> Pratinjau Berita
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-emerald-200 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {activeTab === 'edit' ? (
            /* ================= EDIT MODE FORM ================= */
            <form id="news-form" onSubmit={(e) => handleSubmit(e)} className="space-y-6 text-xs">
              {/* 1. Metadata Utama Berita */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50/80 p-5 rounded-2xl border border-gray-100">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Kategori Berita</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl font-bold text-xs text-gray-900 focus:outline-none focus:border-[#1A3628]"
                  >
                    <option value="Rilis Pers">Rilis Pers</option>
                    <option value="Liputan Khusus">Liputan Khusus</option>
                    <option value="Agenda">Agenda</option>
                    <option value="Siaran Kebijakan">Siaran Kebijakan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">Penulis / Sumber Berita</label>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#1A3628]"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">Status Publikasi</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl font-extrabold text-xs text-[#1A3628] focus:outline-none focus:border-[#1A3628]"
                  >
                    <option value="Published">Publikasikan Langsung</option>
                    <option value="Terjadwal">Terjadwal (Scheduled)</option>
                    <option value="Draft">Simpan Konsep (Draft)</option>
                  </select>
                </div>
              </div>

              {/* Scheduled Date Picker */}
              {status === 'Terjadwal' && (
                <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#1A3628] shrink-0" />
                  <div className="flex-1">
                    <label className="block text-xs font-extrabold text-emerald-950">Waktu & Tanggal Tayang Otomatis (WITA)</label>
                    <input
                      type="text"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      placeholder="26 Okt 2024, 09:00 WITA"
                      className="w-full p-2.5 mt-1 bg-white border border-emerald-300 rounded-xl text-xs font-mono font-bold"
                    />
                  </div>
                </div>
              )}

              {/* 2. Judul Berita Utama & Sub-Judul */}
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-800 font-extrabold mb-1">
                    Judul Berita Utama (H1) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Misal: Pemerintah Provinsi Percepat Digitalisasi Layanan Publik di Seluruh Kabupaten..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-3.5 bg-white border border-gray-200 rounded-xl font-extrabold text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1A3628]/10 focus:border-[#1A3628]"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Sub-Judul / Excerpt Ringkasan (Menampil di kartu berita)
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Ringkasan 2-3 kalimat mengenai inti siaran pers..."
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1A3628]/10 focus:border-[#1A3628]"
                  />
                </div>
              </div>

              {/* 3. Unggah Foto Utama Berita & Caption */}
              <div className="p-5 border border-gray-200 rounded-2xl bg-white space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <h4 className="font-extrabold text-xs text-gray-900 uppercase tracking-wider flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-[#A75D42]" /> Unggah Foto Utama Berita & Caption
                  </h4>
                  <span className="text-[10px] text-[#A75D42] font-bold bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                    Otomatis Masuk Galeri Publik
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Photo Preview & Interactive File Upload Zone */}
                  <div className="space-y-2">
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
                              setImage(reader.result);
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="hidden"
                    />

                    <div
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const file = e.dataTransfer.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            if (typeof reader.result === 'string') {
                              setImage(reader.result);
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="relative h-52 border-2 border-dashed border-emerald-600/30 bg-emerald-50/40 hover:bg-emerald-50 rounded-2xl transition-all flex flex-col items-center justify-center cursor-pointer group p-2 text-center overflow-hidden"
                    >
                      {image ? (
                        <>
                          <img
                            src={image}
                            alt="Preview Foto Berita"
                            className="w-full h-full object-cover rounded-xl"
                          />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-xs font-semibold gap-1.5 p-4 rounded-xl">
                            <Upload className="w-6 h-6 text-[#A75D42]" />
                            <span>Klik atau Lepaskan File Foto Baru Di Sini</span>
                            <span className="text-[10px] text-gray-300 font-normal">Format JPG, PNG, WEBP (Max 10MB)</span>
                          </div>
                        </>
                      ) : (
                        <div className="space-y-2 p-4">
                          <Upload className="w-8 h-8 text-[#1A3628] mx-auto" />
                          <p className="font-extrabold text-xs text-gray-800">Klik untuk Unggah Berkas Foto Berita</p>
                          <p className="text-[10px] text-gray-500">Atau seret dan lepas berkas foto ke area ini</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Caption & Metadata Info */}
                  <div className="space-y-3 flex flex-col justify-between">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-800 mb-1">
                        Keterangan Foto Resmi (*Caption*) <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={imageCaption}
                        onChange={(e) => setImageCaption(e.target.value)}
                        placeholder="Tuliskan keterangan detail foto dokumentasi yang akan tampil di bawah foto berita dan galeri publik..."
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:border-[#1A3628]"
                      />
                    </div>

                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-2xl text-[11px] text-gray-600 space-y-1">
                      <div className="font-bold text-gray-900 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Sinkronisasi Galeri Otomatis
                      </div>
                      <p className="text-[10px] leading-relaxed">
                        Foto rilis berita yang Anda unggah akan secara otomatis ditampilkan di seksi **Dokumentasi Aksi (Galeri Visual Utama)** publik lengkap dengan keterangan foto dan kategori berita.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Rich Text Paragraph Editor */}
              <div className="p-5 border border-gray-200 rounded-2xl bg-white space-y-4 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                  <h4 className="font-extrabold text-xs text-gray-900 uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#A75D42]" /> Editor Teks Artikel & Kutipan Pimpinan
                  </h4>

                  {/* Formatting Toolbar */}
                  <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl border border-gray-200">
                    <button
                      type="button"
                      onClick={() => applyFormat('**', '**')}
                      className="p-1.5 rounded-lg text-gray-700 hover:bg-white hover:text-[#1A3628] transition-colors"
                      title="Cetak Tebal (Bold)"
                    >
                      <Bold className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormat('*', '*')}
                      className="p-1.5 rounded-lg text-gray-700 hover:bg-white hover:text-[#1A3628] transition-colors"
                      title="Cetak Miring (Italic)"
                    >
                      <Italic className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormat('<u>', '</u>')}
                      className="p-1.5 rounded-lg text-gray-700 hover:bg-white hover:text-[#1A3628] transition-colors"
                      title="Garis Bawah (Underline)"
                    >
                      <Underline className="w-3.5 h-3.5" />
                    </button>
                    <div className="h-4 w-px bg-gray-300" />
                    <button
                      type="button"
                      onClick={() => applyFormat('## ')}
                      className="px-2 py-1 rounded-lg text-gray-700 hover:bg-white hover:text-[#1A3628] transition-colors font-bold text-xs"
                      title="Judul Seksi H2"
                    >
                      H2
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormat('### ')}
                      className="px-2 py-1 rounded-lg text-gray-700 hover:bg-white hover:text-[#1A3628] transition-colors font-bold text-xs"
                      title="Sub-judul H3"
                    >
                      H3
                    </button>
                    <div className="h-4 w-px bg-gray-300" />
                    <button
                      type="button"
                      onClick={() => applyFormat('> ')}
                      className="p-1.5 rounded-lg text-gray-700 hover:bg-white hover:text-[#1A3628] transition-colors"
                      title="Kutipan Resmi Pimpinan"
                    >
                      <Quote className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => applyFormat('- ')}
                      className="p-1.5 rounded-lg text-gray-700 hover:bg-white hover:text-[#1A3628] transition-colors"
                      title="Daftar Poin"
                    >
                      <List className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Paragraph Blocks */}
                <div className="space-y-3">
                  {paragraphs.map((p, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-[10px] font-mono font-bold text-gray-400 mt-3 shrink-0 w-6">
                        P{idx + 1}
                      </span>
                      <textarea
                        rows={3}
                        value={p}
                        onChange={(e) => handleUpdateParagraph(idx, e.target.value)}
                        placeholder={`Tuliskan isi paragraf ke-${idx + 1}...`}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:border-[#1A3628]"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveParagraph(idx)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors mt-2"
                        title="Hapus Paragraf"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={handleAddParagraph}
                    className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs rounded-full transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#A75D42]" /> Tambah Paragraf Baru
                  </button>
                </div>

                {/* Official Quote Highlight Block */}
                <div className="p-4 bg-[#1A3628]/5 border-l-4 border-[#A75D42] rounded-r-2xl space-y-1">
                  <label className="block text-[11px] font-extrabold text-[#1A3628] uppercase tracking-wider">
                    Highlight Kutipan Resmi Pimpinan (Featured Blockquote)
                  </label>
                  <textarea
                    rows={2}
                    value={quoteText}
                    onChange={(e) => setQuoteText(e.target.value)}
                    placeholder="Kutipan langsung pernyataan Gubernur / Wagub..."
                    className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-xs italic font-serif"
                  />
                </div>
              </div>

              {/* 5. Press Kit Attachment Manager with File Upload & Google Drive Link */}
              <div className="p-5 bg-emerald-50/60 border border-emerald-200 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <label className="font-extrabold text-gray-900 flex items-center gap-2 text-xs">
                    <Sparkles className="w-4 h-4 text-[#A75D42]" />
                    Sediakan Paket Press Kit Jurnalis (Docx & Zip Foto)
                  </label>
                  <input
                    type="checkbox"
                    checked={pressKitAvailable}
                    onChange={(e) => setPressKitAvailable(e.target.checked)}
                    className="w-4 h-4 text-[#A75D42] rounded"
                  />
                </div>

                {pressKitAvailable && (
                  <div className="space-y-4 pt-3 border-t border-emerald-200/60">
                    {/* Interactive File Upload Dropzones for .docx & .zip */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* 1. Upload .docx */}
                      <div className="space-y-1.5">
                        <label className="block text-[11px] text-gray-700 font-extrabold flex items-center justify-between">
                          <span className="flex items-center gap-1">
                            <FileText className="w-3.5 h-3.5 text-[#A75D42]" /> Unggah Berkas Rilis Pers (.docx)
                          </span>
                          {pressReleaseDoc && (
                            <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-full">
                              Terlampir
                            </span>
                          )}
                        </label>

                        <input
                          type="file"
                          ref={docFileInputRef}
                          accept=".docx,.doc"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setPressReleaseDoc(file.name);
                            }
                          }}
                          className="hidden"
                        />

                        <div
                          onClick={() => docFileInputRef.current?.click()}
                          className="p-3 border border-dashed border-emerald-600/40 bg-white rounded-xl hover:bg-emerald-50/50 transition-colors cursor-pointer flex items-center justify-between gap-2 shadow-sm"
                        >
                          <div className="flex items-center gap-2 overflow-hidden">
                            <FileText className="w-4 h-4 text-[#1A3628] shrink-0" />
                            <span className="text-xs font-bold text-gray-800 truncate">
                              {pressReleaseDoc || 'Pilih berkas .docx dari komputer...'}
                            </span>
                          </div>
                          <button
                            type="button"
                            className="px-3 py-1 bg-[#1A3628] text-white text-[10px] font-bold rounded-lg shrink-0 hover:bg-[#234534]"
                          >
                            Pilih .docx
                          </button>
                        </div>
                      </div>

                      {/* 2. Upload .zip */}
                      <div className="space-y-1.5">
                        <label className="block text-[11px] text-gray-700 font-extrabold flex items-center justify-between">
                          <span className="flex items-center gap-1">
                            <Download className="w-3.5 h-3.5 text-[#A75D42]" /> Unggah Album Foto High-Res (.zip)
                          </span>
                          {highResPhotosZip && (
                            <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-full">
                              Terlampir
                            </span>
                          )}
                        </label>

                        <input
                          type="file"
                          ref={zipFileInputRef}
                          accept=".zip,.rar"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setHighResPhotosZip(file.name);
                            }
                          }}
                          className="hidden"
                        />

                        <div
                          onClick={() => zipFileInputRef.current?.click()}
                          className="p-3 border border-dashed border-emerald-600/40 bg-white rounded-xl hover:bg-emerald-50/50 transition-colors cursor-pointer flex items-center justify-between gap-2 shadow-sm"
                        >
                          <div className="flex items-center gap-2 overflow-hidden">
                            <Download className="w-4 h-4 text-[#A75D42] shrink-0" />
                            <span className="text-xs font-bold text-gray-800 truncate">
                              {highResPhotosZip || 'Pilih berkas .zip dari komputer...'}
                            </span>
                          </div>
                          <button
                            type="button"
                            className="px-3 py-1 bg-[#A75D42] text-white text-[10px] font-bold rounded-lg shrink-0 hover:bg-[#B86E53]"
                          >
                            Pilih .zip
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* 3. Input Tautan Google Drive (Terletak Di Bawahnya) */}
                    <div className="pt-2">
                      <label className="block text-[11px] text-gray-800 font-extrabold mb-1 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-[#A75D42]" /> Tautan Google Drive Aset Media (Koleksi Foto & Dokumentasi Lengkap)
                      </label>
                      <input
                        type="url"
                        value={googleDriveLink}
                        onChange={(e) => setGoogleDriveLink(e.target.value)}
                        placeholder="https://drive.google.com/drive/folders/..."
                        className="w-full p-3 bg-white border border-gray-200 rounded-xl text-xs text-gray-900 font-mono focus:outline-none focus:border-[#1A3628]"
                      />
                      <p className="text-[10px] text-gray-500 mt-1 font-medium">
                        Masukkan tautan Google Drive publik agar jurnalis dapat langsung mengunduh dokumentasi resolusi penuh secara daring.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* 6. Tags Input */}
              <div>
                <label className="block text-gray-700 font-bold mb-1 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#A75D42]" /> Tags / Kata Kunci (Dipisahkan Koma)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="Gubernur, Digitalisasi, Palu, Infrastruktur..."
                  className="w-full p-3 bg-white border border-gray-200 rounded-xl text-xs"
                />
              </div>
            </form>
          ) : (
            /* ================= LIVE ARTICLE PREVIEW MODE ================= */
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-sm space-y-6 max-w-4xl mx-auto">
              <div className="border-b border-gray-200 pb-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-[#1A3628] text-white text-xs uppercase font-bold px-3 py-1 rounded-full tracking-wider">
                    {category}
                  </span>
                  {pressKitAvailable && (
                    <span className="bg-[#A75D42] text-white text-xs uppercase font-bold px-3 py-1 rounded-full tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Media Kit Jurnalis
                    </span>
                  )}
                  <span className="text-xs text-gray-500 ml-auto font-semibold">
                    {status === 'Terjadwal' ? `Tayang: ${scheduledDate}` : 'Tayang: Sekarang'}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] leading-tight tracking-tight mb-3">
                  {title || 'Judul Utama Berita Rilis Pers'}
                </h1>

                <p className="text-sm text-gray-600 font-medium leading-relaxed italic border-l-2 border-[#A75D42] pl-3">
                  {summary || 'Ringkasan singkat berita akan ditampilkan di sini.'}
                </p>

                <div className="flex items-center justify-between text-xs text-gray-500 mt-4 pt-3 border-t border-gray-100">
                  <span>Oleh: <strong className="text-gray-900">{author}</strong></span>
                  <span>Diperbarui: {new Date().toLocaleDateString('id-ID')}</span>
                </div>
              </div>

              {/* Main Feature Image Preview */}
              {image ? (
                <div className="space-y-2">
                  <div className="h-80 overflow-hidden bg-gray-100 rounded-2xl border border-gray-200">
                    <img src={image} alt={title} className="w-full h-full object-cover" />
                  </div>
                  {imageCaption && (
                    <p className="text-[11px] text-gray-500 italic text-center">
                      Foto: {imageCaption}
                    </p>
                  )}
                </div>
              ) : (
                <div className="p-8 rounded-2xl border border-dashed border-gray-300 bg-gray-50 text-center text-xs text-gray-500">
                  <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="font-bold text-gray-700">Foto Berita Belum Diunggah</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">Beralih ke tab Editor Mode untuk mengunggah berkas foto utama berita.</p>
                </div>
              )}

              {/* Article Content Paragraphs */}
              <div className="prose max-w-none text-sm text-gray-800 leading-relaxed space-y-4 font-serif">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}

                {/* Featured Quote Block */}
                {quoteText && (
                  <blockquote className="my-6 p-5 bg-[#1A3628]/5 border-l-4 border-[#A75D42] rounded-r-2xl text-[#1A3628] font-bold italic text-base">
                    "{quoteText}"
                  </blockquote>
                )}
              </div>

              {/* Press Kit Download Section Preview */}
              {pressKitAvailable && (
                <div className="p-6 bg-gray-50/80 rounded-2xl border border-gray-200 space-y-3 mt-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-extrabold text-xs text-gray-900 uppercase tracking-wider flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#A75D42]" /> Paket Media Kit Khusus Jurnalis
                      </h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">Unduh siaran pers resmi format .docx, foto resolusi tinggi, atau buka tautan Google Drive</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {pressReleaseDoc && (
                      <div className="px-4 py-2.5 bg-[#1A3628] text-white text-xs font-bold rounded-full flex items-center gap-2 shadow-sm">
                        <FileText className="w-4 h-4 text-[#A75D42]" /> {pressReleaseDoc}
                      </div>
                    )}
                    {highResPhotosZip && (
                      <div className="px-4 py-2.5 bg-[#A75D42] text-white text-xs font-bold rounded-full flex items-center gap-2 shadow-sm">
                        <Download className="w-4 h-4" /> {highResPhotosZip}
                      </div>
                    )}
                    {googleDriveLink && (
                      <a
                        href={googleDriveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-full flex items-center gap-2 shadow-sm transition-colors"
                      >
                        <Globe className="w-4 h-4" /> Folder Google Drive Aset <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Bottom Footer Actions */}
        <div className="p-4 sm:p-5 bg-gray-50 border-t border-gray-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-500 font-medium">Status Terpilih:</span>
            <span className={`font-extrabold px-3 py-1 rounded-full text-[11px] ${
              status === 'Published'
                ? 'bg-emerald-100 text-emerald-800'
                : status === 'Terjadwal'
                ? 'bg-blue-100 text-blue-800'
                : 'bg-gray-200 text-gray-700'
            }`}>
              {status}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-gray-200 text-gray-800 font-bold text-xs rounded-full uppercase tracking-wider hover:bg-gray-300 transition-colors"
            >
              Batal
            </button>

            <button
              type="button"
              onClick={(e) => handleSubmit(e, 'Draft')}
              className="px-5 py-2.5 bg-white border border-gray-300 text-gray-800 font-bold text-xs rounded-full uppercase tracking-wider hover:border-[#1A3628] transition-colors"
            >
              Simpan Konsep (Draft)
            </button>

            <button
              type="submit"
              form="news-form"
              className="px-7 py-2.5 bg-[#1A3628] text-white font-extrabold text-xs rounded-full uppercase tracking-wider hover:bg-[#234534] shadow-md transition-all flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4 text-[#A75D42]" />
              <span>{initialData ? 'Simpan Perubahan' : 'Terbitkan Berita'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
