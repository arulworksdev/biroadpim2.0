import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, Image, Phone, Mail, CheckCircle2, ShieldAlert, Sparkles, Globe, ExternalLink } from 'lucide-react';
import { NewsItem } from '../data/mockData';

interface PressRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedNews?: NewsItem | null;
}

export const PressRoomModal: React.FC<PressRoomModalProps> = ({ isOpen, onClose, selectedNews }) => {
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDownload = (fileName: string, fileType: 'docx' | 'zip' = 'docx') => {
    try {
      if (fileType === 'docx') {
        const title = selectedNews?.title || fileName.replace(/\.docx$/i, '');
        const date = selectedNews?.time || new Date().toLocaleDateString('id-ID');
        const author = selectedNews?.author || 'Tim Humas Biro Adpim Sulteng';
        const summary = selectedNews?.summary || '';
        const paragraphsHtml = selectedNews?.paragraphs && selectedNews.paragraphs.length > 0
          ? selectedNews.paragraphs.map((p) => `<p style="margin-bottom: 14px; text-align: justify; text-indent: 30px; line-height: 1.6;">${p}</p>`).join('')
          : `<p style="margin-bottom: 14px; text-align: justify; text-indent: 30px; line-height: 1.6;">${summary}</p>`;

        const docxContent = `
          <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
          <head>
            <meta charset='utf-8'>
            <title>${title}</title>
            <style>
              body { font-family: 'Calibri', 'Arial', sans-serif; font-size: 11pt; color: #111827; margin: 40px; }
              h1 { font-size: 18pt; color: #142B1F; margin-bottom: 8px; font-weight: bold; }
              .meta { font-size: 9pt; color: #6B7280; font-weight: bold; text-transform: uppercase; margin-bottom: 20px; border-bottom: 2px solid #142B1F; padding-bottom: 8px; }
              .summary-box { font-style: italic; font-weight: bold; background-color: #F3F4F6; padding: 12px 16px; border-left: 4px solid #A75D42; margin-bottom: 24px; }
            </style>
          </head>
          <body>
            <h1>${title}</h1>
            <div class="meta">RILIS PERS RESMI BIRO ADPIM SULTENG &bull; ${date} &bull; OLEH: ${author}</div>
            ${summary ? `<div class="summary-box">${summary}</div>` : ''}
            <div>${paragraphsHtml}</div>
          </body>
          </html>
        `;

        const blob = new Blob(['\ufeff' + docxContent], { type: 'application/msword' });
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = fileName.toLowerCase().endsWith('.docx') || fileName.toLowerCase().endsWith('.doc')
          ? fileName
          : `${fileName}.docx`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);
      } else {
        if (selectedNews?.image && (selectedNews.image.startsWith('data:') || selectedNews.image.startsWith('http') || selectedNews.image.startsWith('/assets'))) {
          const link = document.createElement('a');
          link.href = selectedNews.image;
          const cleanName = fileName.replace(/\.zip$/i, '');
          link.download = `${cleanName}_Foto.jpg`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          const zipMetadata = `PEMERINTAH PROVINSI SULAWESI TENGAH\nBIRO ADMINISTRASI PIMPINAN\n\n` +
            `PAKET FOTO DOKUMENTASI MEDIA KIT (.ZIP)\n` +
            `Judul: ${selectedNews?.title || fileName}\n` +
            `Tanggal: ${selectedNews?.time || ''}\n` +
            `Penulis: ${selectedNews?.author || ''}\n\n` +
            `Seluruh aset foto dalam berkas ini merupakan hak cipta Biro Adpim Prov. Sulteng.`;
          const blob = new Blob([zipMetadata], { type: 'application/zip' });
          const downloadUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = downloadUrl;
          link.download = fileName.toLowerCase().endsWith('.zip') ? fileName : `${fileName}.zip`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(downloadUrl);
        }
      }

      setDownloadSuccess(fileName);
    } catch (err) {
      console.error('Download error:', err);
    }

    setTimeout(() => {
      setDownloadSuccess(null);
    }, 3000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-5 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-adpim-primary/10 flex items-center justify-center text-adpim-primary">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-gray-900">Ruang Pers & Layanan Media</h3>
                <p className="text-xs text-gray-500 font-medium">
                  Pusat unduhan paket siaran pers dan aset media resmi Biro Adpim
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Download Banner Success Toast */}
          <AnimatePresence>
            {downloadSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Berkas {downloadSuccess} berhasil diunduh ke perangkat Anda.</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Body */}
          <div className="py-6 space-y-6">
            {/* Selected News Context if provided */}
            {selectedNews && (
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-adpim-primary block mb-1">
                  Siaran Pers Terkait
                </span>
                <h4 className="text-sm font-bold text-gray-900">{selectedNews.title}</h4>
              </div>
            )}

            {/* Package Downloads Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Document Download Card */}
              <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-adpim-primary transition-all flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">Naskah Siaran Pers (.docx)</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Teks resmi, transkrip sambutan, dan kutipan pers terverifikasi.
                  </p>
                </div>
                <button
                  onClick={() => handleDownload(selectedNews?.pressReleaseDoc || 'Rilis_Pers_Resmi_Adpim.docx')}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold transition-all shadow"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh .DOCX</span>
                </button>
              </div>

              {/* Photos ZIP Download Card */}
              <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-adpim-primary transition-all flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
                    <Image className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">Galeri Foto HD (.zip)</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Koleksi dokumentasi foto resolusi tinggi siap cetak & publikasi media.
                  </p>
                </div>
                <button
                  onClick={() => handleDownload(selectedNews?.highResPhotosZip || 'Foto_Resmi_HD_Sulteng.zip')}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-adpim-primary hover:bg-adpim-primary-hover text-white text-xs font-bold transition-all shadow"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh Paket Foto (.ZIP)</span>
                </button>
              </div>

              {/* Google Drive Link Card */}
              <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm hover:border-blue-500 transition-all flex flex-col justify-between sm:col-span-2 lg:col-span-1">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                    <Globe className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">Folder Google Drive</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Akses online langsung ke seluruh album dokumentasi foto asli resolusi penuh.
                  </p>
                </div>
                <a
                  href={selectedNews?.googleDriveLink || 'https://drive.google.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Buka Google Drive</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Media Contact Hotline */}
            <div className="p-4 rounded-2xl bg-gray-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-adpim-primary uppercase tracking-widest">
                  Kontak Kemitraan Pers
                </h4>
                <p className="text-xs text-gray-300 mt-0.5">
                  Tim Humas & Keprotokolan Biro Adpim Prov. Sulteng
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <a
                  href="tel:+6281145000"
                  className="flex items-center gap-1.5 font-semibold text-white hover:text-adpim-primary transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>0811-4500-000</span>
                </a>
                <a
                  href="mailto:humas@sultengprov.go.id"
                  className="flex items-center gap-1.5 font-semibold text-white hover:text-adpim-primary transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>humas@sultengprov.go.id</span>
                </a>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end pt-4 border-t border-gray-100">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-gray-100 text-gray-700 text-xs font-bold hover:bg-gray-200 transition-colors"
            >
              Tutup Modal
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
