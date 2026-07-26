export interface PressKitArticle {
  id: string;
  date: string;
  author: string;
  title: string;
  summary: string;
  official: 'gubernur' | 'wagub' | 'sekda';
  image: string;
  hasDocx: boolean;
  hasZip: boolean;
  docxFileName?: string;
  zipFileName?: string;
  paragraphs: string[];
}

export const FEATURED_PRESS_KIT: PressKitArticle = {
  id: 'pk-feat-1',
  date: 'SENIN, 24 OKT 2024',
  author: 'Tim Humas & Keprotokolan Biro Adpim Sulteng',
  title: 'Provinsi Sulawesi Tengah Percepat Digitalisasi Layanan Publik',
  summary: 'Dalam upaya mewujudkan tata kelola pemerintahan yang transparan dan efisien, Pemerintah Provinsi Sulawesi Tengah meluncurkan inisiatif digitalisasi terpadu untuk 50 layanan publik utama.',
  official: 'gubernur',
  image: '/assets/gubernur.jpeg',
  hasDocx: true,
  hasZip: true,
  docxFileName: 'Rilis_Pers_Digitalisasi_Sulteng_24Okt.docx',
  zipFileName: 'Foto_HD_Digitalisasi_Layanan_Public.zip',
  paragraphs: [
    'Pemerintah Provinsi Sulawesi Tengah secara resmi mempercepat integrasi transformasi digital secara menyeluruh di seluruh Organisasi Perangkat Daerah (OPD) dan 13 Pemerintah Kabupaten/Kota.',
    'Gubernur Sulawesi Tengah menegaskan bahwa digitalisasi layanan publik bukan sekadar mengikuti tren teknologi, melainkan komitmen nyata birokrasi dalam memangkas alur perizinan yang rumit, menjamin akuntabilitas data, serta memberikan akses pelayanan 24 jam bagi seluruh lapisan warga Sulawesi Tengah.',
    'Inisiatif ini mencakup integrasi Sistem Informasi Administrasi Kependudukan (SIAK), portal perizinan satu pintu (PTSP), serta sistem respon pengaduan warga yang terkoneksi langsung ke meja pimpinan daerah.'
  ]
};

export const MOCK_PRESS_KITS: PressKitArticle[] = [
  {
    id: 'pk-1',
    date: 'JUMAT, 20 OKT 2024',
    author: 'Staf Kehumasan Biro Adpim',
    title: 'Penandatanganan MoU Pengembangan Sektor Pertanian',
    summary: 'Kerja sama strategis guna meningkatkan ketahanan pangan daerah dan kesejahteraan petani lokal.',
    official: 'gubernur',
    image: '/assets/gubernur.jpeg',
    hasDocx: true,
    hasZip: true,
    docxFileName: 'Rilis_MoU_Pertanian.docx',
    zipFileName: 'Foto_MoU_Pertanian.zip',
    paragraphs: [
      'Pemerintah Provinsi Sulawesi Tengah menandatangani Nota Kesepahaman (MoU) dengan Kementerian Pertanian dan konsorsium perbankan daerah guna mendorong modernisasi alat pertanian serta bantuan bibit unggul.',
      'Melalui kerja sama ini, target produksi beras dan komoditas unggulan daerah seperti kakao dan kelapa sawit diproyeksikan meningkat hingga 25% pada musim tanam mendatang.'
    ]
  },
  {
    id: 'pk-2',
    date: 'RABU, 18 OKT 2024',
    author: 'Staf Keprotokolan Lapangan',
    title: 'Gubernur Tinjau Langsung Progres Pembangunan Infrastruktur Desa',
    summary: 'Kunjungan kerja ke daerah terpencil untuk memastikan proyek konektivitas infrastruktur berjalan sesuai target.',
    official: 'gubernur',
    image: '/assets/hero.jpeg',
    hasDocx: true,
    hasZip: false,
    docxFileName: 'Rilis_Infrastruktur_Desa.docx',
    paragraphs: [
      'Kunjungan kerja lapangan dilaksanakan pimpinan daerah untuk meninjau proyek pembukaan akses jalan dan jembatan penghubung desa terisolir di wilayah pedalaman.',
      'Gubernur menginstruksikan Dinas Bina Marga dan Cipta Karya untuk mengawal kualitas fisik bangunan dan memastikan jembatan dapat diresmikan tepat waktu sebelum akhir tahun anggaran.'
    ]
  },
  {
    id: 'pk-3',
    date: 'SENIN, 16 OKT 2024',
    author: 'Redaksi Media Biro Adpim',
    title: 'Pemaparan RAPBD 2025: Fokus Pendidikan dan Kesehatan',
    summary: 'Rancangan Anggaran Pendapatan dan Belanja Daerah memprioritaskan alokasi belanja untuk layanan dasar warga.',
    official: 'wagub',
    image: '/assets/wagub.jpeg',
    hasDocx: true,
    hasZip: true,
    docxFileName: 'Rilis_RAPBD_2025.docx',
    zipFileName: 'Foto_Pemaparan_RAPBD.zip',
    paragraphs: [
      'Wakil Gubernur menyampaikan pengantar nota keuangan Rancangan APBD Provinsi Sulawesi Tengah Tahun Anggaran 2025 dalam Rapat Paripurna DPRD Sulteng.',
      'Alokasi belanja daerah diprioritaskan pada penguatan mutu pendidikan, beasiswa mahasiswa berprestasi dari keluarga prasejahtera, serta jaminan kesehatan masyarakat secara menyeluruh.'
    ]
  },
  {
    id: 'pk-4',
    date: 'JUMAT, 13 OKT 2024',
    author: 'Staf Kehumasan Pemprov Sulteng',
    title: 'Peresmian Ruang Terbuka Hijau Baru di Pusat Kota',
    summary: 'Penyediaan fasilitas publik ramah keluarga dan area terbuka hijau pendukung ekosistem kota Palu.',
    official: 'sekda',
    image: '/assets/sekda.jpg',
    hasDocx: true,
    hasZip: false,
    docxFileName: 'Rilis_Peresmian_RTH.docx',
    paragraphs: [
      'Sekretaris Daerah Provinsi Sulawesi Tengah meresmikan kawasan Ruang Terbuka Hijau (RTH) ramah anak dan lansia yang dilengkapi dengan sarana olahraga outdoor dan panggung ekspresi seni.',
      'Fasilitas ini diharapkan menjadi pusat interaksi sosial warga sekaligus paru-paru kota yang mempercantik estetika ruang publik daerah.'
    ]
  },
  {
    id: 'pk-5',
    date: 'RABU, 11 OKT 2024',
    author: 'Tim Komunikasi Publik Biro Adpim',
    title: 'Rapat Koordinasi Penanganan Stunting Terpadu',
    summary: 'Langkah terintegrasi menurunkan angka prevalensi stunting di seluruh wilayah kabupaten/kota.',
    official: 'wagub',
    image: '/assets/gubernur.jpeg',
    hasDocx: true,
    hasZip: true,
    docxFileName: 'Rilis_Rakor_Stunting.docx',
    zipFileName: 'Foto_Rakor_Stunting.zip',
    paragraphs: [
      'Rapat koordinasi lintas dinas digelar untuk mengintegrasikan bantuan gizi, sanitasi air bersih, dan pendampingan keluarga berrisiko stunting.',
      'Target penurunan angka stunting nasional sebesar 14% dapat dicapai melalui gotong royong dan pemantauan aktif Posyandu hingga tingkat desa.'
    ]
  },
  {
    id: 'pk-6',
    date: 'SENIN, 09 OKT 2024',
    author: 'Staf Publikasi Biro Adpim',
    title: 'Pameran UMKM Daerah Tingkatkan Ekonomi Lokal',
    summary: 'Ajang promosi produk unggulan lokal binaan pemerintah provinsi menarik ribuan pengunjung.',
    official: 'sekda',
    image: '/assets/wagub.jpeg',
    hasDocx: true,
    hasZip: false,
    docxFileName: 'Rilis_Pameran_UMKM.docx',
    paragraphs: [
      'Pameran UMKM Provinsi Sulawesi Tengah secara resmi dibuka, menampilkan ratusan produk kreatif lokal mulai dari olahan pangan khas, kerajinan tangan, hingga motif tenun Donggala.',
      'Pemerintah daerah memberikan pendampingan sertifikasi halal, pendaftaran Hak Kekayaan Intelektual (HKI), dan digital onboarding ke marketplace nasional.'
    ]
  }
];
