export interface AgendaItem {
  id: string;
  time: string;
  date: string;
  title: string;
  location: string;
  dressCode: string;
  official: 'gubernur' | 'wagub' | 'sekda';
  status: 'Akan Datang' | 'Berlangsung' | 'Selesai';
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  time: string;
  author: string;
  image: string;
  summary: string;
  pressKitAvailable: boolean;
  pressReleaseDoc?: string;
  highResPhotosZip?: string;
  googleDriveLink?: string;
  paragraphs: string[];
  status?: 'Draft' | 'Terjadwal' | 'Published';
  scheduledDate?: string;
  tags?: string[];
  imageCaption?: string;
  contentHtml?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  isVideo?: boolean;
  aspect?: 'tall' | 'wide' | 'square';
}

export interface PpidDocument {
  id: string;
  title: string;
  category: 'Renstra' | 'Renja' | 'Maklumat Pelayanan' | 'SOP' | 'Lainnya' | string;
  year: string;
  fileSize: string;
  downloadUrl: string;
  uploadDate?: string;
}

export const MOCK_AGENDAS: AgendaItem[] = [
  {
    id: 'ag-1',
    time: '09:00 WITA',
    date: 'Senin, 24 Okt 2024',
    title: 'Rapat Koordinasi Pembangunan Daerah',
    location: 'Ruang Polambu Kantor Gubernur',
    dressCode: 'Pakaian Dinas Harian (PDH)',
    official: 'gubernur',
    status: 'Berlangsung',
  },
  {
    id: 'ag-2',
    time: '13:30 WITA',
    date: 'Senin, 24 Okt 2024',
    title: 'Penyerahan Bantuan Sosial Tunai',
    location: 'Lapangan Sintuwu Maroso',
    dressCode: 'Batik Lengan Panjang',
    official: 'gubernur',
    status: 'Akan Datang',
  },
  {
    id: 'ag-3',
    time: '10:00 WITA',
    date: 'Senin, 24 Okt 2024',
    title: 'Monitoring & Evaluasi Program Penanganan Stunting',
    location: 'Aula Dinas Kesehatan Provinsi Sulteng',
    dressCode: 'Batik Daerah',
    official: 'wagub',
    status: 'Berlangsung',
  },
  {
    id: 'ag-4',
    time: '15:00 WITA',
    date: 'Senin, 24 Okt 2024',
    title: 'Rapat Persiapan Peringatan Hari Jadi Sulteng',
    location: 'Ruang Rapat Wakil Gubernur',
    dressCode: 'Pakaian Bebas Rapi',
    official: 'wagub',
    status: 'Akan Datang',
  },
  {
    id: 'ag-5',
    time: '08:30 WITA',
    date: 'Senin, 24 Okt 2024',
    title: 'Pengarahan Reformasi Birokrasi ASN Pemprov',
    location: 'Gedung Olah Rasa Kantor Gubernur',
    dressCode: 'Pakaian PDH Korpri',
    official: 'sekda',
    status: 'Selesai',
  },
  {
    id: 'ag-6',
    time: '14:00 WITA',
    date: 'Senin, 24 Okt 2024',
    title: 'Terima Audiensi Tim Pemeriksa Badan Pemeriksa Keuangan (BPK)',
    location: 'Ruang Kerja Sekda',
    dressCode: 'Pakaian PDH',
    official: 'sekda',
    status: 'Akan Datang',
  },
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Pemerintah Provinsi Percepat Digitalisasi Layanan Publik di Seluruh Kabupaten',
    category: 'Rilis Pers',
    time: '2 Jam yang lalu',
    author: 'Tim Humas Biro Adpim Sulteng',
    image: '/assets/gubernur.jpeg',
    summary: 'Langkah strategis diambil guna memastikan seluruh layanan administrasi kependudukan dan perizinan dapat diakses secara digital...',
    pressKitAvailable: true,
    pressReleaseDoc: 'Rilis_Pers_Digitalisasi_Layanan_Sulteng.docx',
    highResPhotosZip: 'Foto_HD_Digitalisasi_Sulteng.zip',
    paragraphs: [
      'Pemerintah Provinsi Sulawesi Tengah secara resmi meluncurkan inisiatif percepatan transformasi digital terpadu di seluruh wilayah kabupaten/kota.',
      'Gubernur menegaskan bahwa integrasi sistem informasi layanan publik akan memberikan kemudahan akses bagi seluruh warga, sekaligus memastikan transparansi dan akuntabilitas tata kelola pemerintahan.',
      'Melalui peluncuran portal ini, masyarakat dapat mengurus perizinan usaha, surat keterangan administrasi, hingga menyampaikan aspirasi publik secara langsung melalui sistem digital terintegrasi.'
    ]
  },
  {
    id: 'news-2',
    title: 'Evaluasi Kinerja Pembangunan Triwulan III Tunjukkan Tren Positif',
    category: 'Liputan Khusus',
    time: 'Kemarin',
    author: 'Redaksi Berita Biro Adpim',
    image: '/assets/hero.jpeg',
    summary: 'Rapat evaluasi yang dipimpin langsung oleh pimpinan menyoroti peningkatan signifikan pada sektor investasi dan kesehatan...',
    pressKitAvailable: false,
    paragraphs: [
      'Dalam rapat evaluasi kinerja pembangunan triwulan III, capaian realisasi investasi Sulawesi Tengah mencatatkan kenaikan signifikan melebihi target tahunan yang ditetapkan.',
      'Pimpinan daerah menyampaikan apresiasi mendalam atas dedikasi dan kerja keras seluruh jajaran Organisasi Perangkat Daerah (OPD) dalam mendorong pertumbuhan ekonomi daerah.',
      'Fokus pemprov selanjutnya adalah memastikan bahwa pertumbuhan ekonomi berdampak nyata pada pembukaan lapangan kerja baru dan penurunan tingkat kemiskinan di daerah pedesaan.'
    ]
  },
  {
    id: 'news-3',
    title: 'Kunjungan Kerja ke Lokasi Proyek Strategis Nasional',
    category: 'Agenda',
    time: '22 Okt 2024',
    author: 'Staf Keprotokolan Biro Adpim',
    image: '/assets/wagub.jpeg',
    summary: 'Peninjauan kesiapan konektivitas infrastruktur kunci yang diharapkan dapat memicu pertumbuhan ekonomi kawasan...',
    pressKitAvailable: true,
    pressReleaseDoc: 'Rilis_Pers_Kunker_Proyek_Strategis.docx',
    highResPhotosZip: 'Foto_HD_Kunker_Sulteng.zip',
    paragraphs: [
      'Wakil Gubernur melakukan kunjungan kerja lapangan untuk meninjau secara langsung progres pembangunan infrastruktur sarana pendukung pelabuhan dan jalan logistik utama.',
      'Proyek strategis nasional ini ditargetkan selesai akhir tahun guna memperlancar arus barang dan komoditas unggulan daerah ke pasar domestik dan internasional.'
    ]
  }
];

export const MOCK_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sambutan Pimpinan Daerah pada Pembukaan Musrenbangbang',
    category: 'Kegiatan Resmi',
    image: '/assets/gubernur.jpeg',
    aspect: 'tall'
  },
  {
    id: 'gal-2',
    title: 'Rapat Koordinasi Tingkat Tinggi Forkopimda Sulawesi Tengah',
    category: 'Rapat Terbatas',
    image: '/assets/hero.jpeg',
    isVideo: true,
    aspect: 'wide'
  },
  {
    id: 'gal-3',
    title: 'Kunjungan Kerja dan Peresmian Fasilitas Gedung Pemerintahan',
    category: 'Infrastruktur',
    image: '/assets/sekda.jpg',
    aspect: 'wide'
  },
  {
    id: 'gal-4',
    title: 'Dialog Interaktif dan Penyerahan Bantuan Sosial Kepada Warga',
    category: 'Kemasyarakatan',
    image: '/assets/wagub.jpeg',
    aspect: 'wide'
  }
];

export function syncNewsToGallery(newsItem: NewsItem) {
  if (!newsItem.image) return;
  const existingIndex = MOCK_GALLERY.findIndex(
    (g) => g.id === `gal-${newsItem.id}` || g.image === newsItem.image
  );
  const newGalleryEntry: GalleryItem = {
    id: `gal-${newsItem.id || Date.now()}`,
    title: newsItem.imageCaption || newsItem.title,
    category: newsItem.category || 'Rilis Pers',
    image: newsItem.image,
    aspect: 'wide',
  };

  if (existingIndex >= 0) {
    MOCK_GALLERY[existingIndex] = newGalleryEntry;
  } else {
    MOCK_GALLERY.unshift(newGalleryEntry);
  }
}

export const MOCK_PPID_DOCS: PpidDocument[] = [
  {
    id: 'ppid-1',
    title: 'Rencana Strategis (Renstra) Biro Adpim 2021-2026',
    category: 'Renstra',
    year: '2024',
    fileSize: '4.2 MB',
    downloadUrl: '#',
    uploadDate: '15 Jan 2024, 09:30 WITA'
  },
  {
    id: 'ppid-2',
    title: 'Rencana Kerja (Renja) Operasional Tahun Anggaran 2024',
    category: 'Renja',
    year: '2024',
    fileSize: '2.8 MB',
    downloadUrl: '#',
    uploadDate: '20 Feb 2024, 11:15 WITA'
  },
  {
    id: 'ppid-3',
    title: 'Maklumat Pelayanan Informasi Publik Adpim Sulteng',
    category: 'Maklumat Pelayanan',
    year: '2024',
    fileSize: '1.5 MB',
    downloadUrl: '#',
    uploadDate: '10 Mei 2024, 14:00 WITA'
  },
  {
    id: 'ppid-4',
    title: 'Standard Operating Procedure (SOP) Pengelolaan Media & Liputan',
    category: 'SOP',
    year: '2024',
    fileSize: '3.1 MB',
    downloadUrl: '#',
    uploadDate: '18 Jun 2024, 10:45 WITA'
  }
];
