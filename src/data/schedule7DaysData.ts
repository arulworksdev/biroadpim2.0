export interface DetailedAgendaItem {
  id: string;
  dayIndex: number; // 0 to 6
  dateLabel: string; // e.g. "Senin, 24 Okt 2024"
  dayShort: string; // e.g. "Senin"
  dateNum: string; // e.g. "24 Okt"
  time: string;
  official: 'gubernur' | 'wagub' | 'sekda';
  officialTitle: string;
  title: string;
  location: string;
  dressCode: string;
  status: 'Berlangsung' | 'Akan Datang' | 'Selesai';
  protocolOfficer: string;
}

export const MOCK_7_DAYS_SCHEDULE: DetailedAgendaItem[] = [
  // HARI 1: Senin, 24 Okt 2024
  {
    id: 'd1-1',
    dayIndex: 0,
    dateLabel: 'Senin, 24 Okt 2024',
    dayShort: 'Senin',
    dateNum: '24 Okt',
    time: '09:00 WITA',
    official: 'gubernur',
    officialTitle: 'Gubernur Sulawesi Tengah',
    title: 'Rapat Koordinasi Pembangunan Daerah',
    location: 'Ruang Polambu Kantor Gubernur',
    dressCode: 'Pakaian Dinas Harian (PDH)',
    status: 'Berlangsung',
    protocolOfficer: 'Subbagian Acara Biro Adpim'
  },
  {
    id: 'd1-2',
    dayIndex: 0,
    dateLabel: 'Senin, 24 Okt 2024',
    dayShort: 'Senin',
    dateNum: '24 Okt',
    time: '10:00 WITA',
    official: 'wagub',
    officialTitle: 'Wakil Gubernur Sulawesi Tengah',
    title: 'Monitoring & Evaluasi Program Penanganan Stunting',
    location: 'Aula Dinas Kesehatan Provinsi Sulteng',
    dressCode: 'Batik Daerah',
    status: 'Berlangsung',
    protocolOfficer: 'Subbagian Keprotokolan Wagub'
  },
  {
    id: 'd1-3',
    dayIndex: 0,
    dateLabel: 'Senin, 24 Okt 2024',
    dayShort: 'Senin',
    dateNum: '24 Okt',
    time: '13:30 WITA',
    official: 'gubernur',
    officialTitle: 'Gubernur Sulawesi Tengah',
    title: 'Penyerahan Bantuan Sosial Tunai Kepada Masyakat',
    location: 'Lapangan Sintuwu Maroso',
    dressCode: 'Batik Lengan Panjang',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Tamu & Komunikasi'
  },
  {
    id: 'd1-4',
    dayIndex: 0,
    dateLabel: 'Senin, 24 Okt 2024',
    dayShort: 'Senin',
    dateNum: '24 Okt',
    time: '14:00 WITA',
    official: 'sekda',
    officialTitle: 'Sekretaris Daerah Prov. Sulteng',
    title: 'Audiensi Bersama Tim BPK RI Perwakilan Sulteng',
    location: 'Ruang Kerja Sekda',
    dressCode: 'Pakaian PDH',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Administrasi Pimpinan'
  },

  // HARI 2: Selasa, 25 Okt 2024
  {
    id: 'd2-1',
    dayIndex: 1,
    dateLabel: 'Selasa, 25 Okt 2024',
    dayShort: 'Selasa',
    dateNum: '25 Okt',
    time: '08:30 WITA',
    official: 'gubernur',
    officialTitle: 'Gubernur Sulawesi Tengah',
    title: 'Pembukaan Musrenbang Peningkatan Ekonomi Mikro',
    location: 'Gedung Sriti Convention Hall Palu',
    dressCode: 'Batik Lengan Panjang',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Acara Biro Adpim'
  },
  {
    id: 'd2-2',
    dayIndex: 1,
    dateLabel: 'Selasa, 25 Okt 2024',
    dayShort: 'Selasa',
    dateNum: '25 Okt',
    time: '11:00 WITA',
    official: 'wagub',
    officialTitle: 'Wakil Gubernur Sulawesi Tengah',
    title: 'Tinjau Kesiapan Pelabuhan Logistik & Konektivitas',
    location: 'Pelabuhan Pantoloan Kota Palu',
    dressCode: 'Pakaian Lapangan / PDH',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Keprotokolan Wagub'
  },
  {
    id: 'd2-3',
    dayIndex: 1,
    dateLabel: 'Selasa, 25 Okt 2024',
    dayShort: 'Selasa',
    dateNum: '25 Okt',
    time: '14:00 WITA',
    official: 'sekda',
    officialTitle: 'Sekretaris Daerah Prov. Sulteng',
    title: 'Rapat Sinkronisasi Anggaran OPD Sektor Pendidikan',
    location: 'Ruang Rapat Bappeda Sulteng',
    dressCode: 'Pakaian PDH Korpri',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Administrasi Pimpinan'
  },

  // HARI 3: Rabu, 26 Okt 2024
  {
    id: 'd3-1',
    dayIndex: 2,
    dateLabel: 'Rabu, 26 Okt 2024',
    dayShort: 'Rabu',
    dateNum: '26 Okt',
    time: '09:00 WITA',
    official: 'gubernur',
    officialTitle: 'Gubernur Sulawesi Tengah',
    title: 'Penandatanganan Nota Kesepahaman Investasi EBT',
    location: 'Hotel Santika Palu',
    dressCode: 'Pakaian Sipil Lengkap (PSL)',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Acara Biro Adpim'
  },
  {
    id: 'd3-2',
    dayIndex: 2,
    dateLabel: 'Rabu, 26 Okt 2024',
    dayShort: 'Rabu',
    dateNum: '26 Okt',
    time: '13:00 WITA',
    official: 'wagub',
    officialTitle: 'Wakil Gubernur Sulawesi Tengah',
    title: 'Dialog Terbuka Kepemudaan & Kewirausahaan Digital',
    location: 'Gedung Olahraga Siranindi',
    dressCode: 'Batik Bebas Rapi',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Komunikasi Publik'
  },

  // HARI 4: Kamis, 27 Okt 2024
  {
    id: 'd4-1',
    dayIndex: 3,
    dateLabel: 'Kamis, 27 Okt 2024',
    dayShort: 'Kamis',
    dateNum: '27 Okt',
    time: '08:00 WITA',
    official: 'sekda',
    officialTitle: 'Sekretaris Daerah Prov. Sulteng',
    title: 'Upacara Apel Gabungan ASN Pemprov Sulawesi Tengah',
    location: 'Halaman Kantor Gubernur Sulteng',
    dressCode: 'Pakaian PDH Olahraga / Batik',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Acara Biro Adpim'
  },
  {
    id: 'd4-2',
    dayIndex: 3,
    dateLabel: 'Kamis, 27 Okt 2024',
    dayShort: 'Kamis',
    dateNum: '27 Okt',
    time: '10:30 WITA',
    official: 'gubernur',
    officialTitle: 'Gubernur Sulawesi Tengah',
    title: 'Papar Program Strategis Nasional Di Hadapan Kemenko',
    location: 'Ruang Video Conference Kantor Gubernur',
    dressCode: 'Pakaian Batik Lengan Panjang',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Keprotokolan Gubernur'
  },

  // HARI 5: Jumat, 28 Okt 2024
  {
    id: 'd5-1',
    dayIndex: 4,
    dateLabel: 'Jumat, 28 Okt 2024',
    dayShort: 'Jumat',
    dateNum: '28 Okt',
    time: '07:30 WITA',
    official: 'gubernur',
    officialTitle: 'Gubernur Sulawesi Tengah',
    title: 'Upacara Peringatan Hari Sumpah Pemuda Ke-96',
    location: 'Halaman Kantor Gubernur Sulteng',
    dressCode: 'Pakaian Adat Daerah / PSL',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Acara Biro Adpim'
  },
  {
    id: 'd5-2',
    dayIndex: 4,
    dateLabel: 'Jumat, 28 Okt 2024',
    dayShort: 'Jumat',
    dateNum: '28 Okt',
    time: '13:30 WITA',
    official: 'wagub',
    officialTitle: 'Wakil Gubernur Sulawesi Tengah',
    title: 'Penyerahan Bantuan Alat Pertanian Kepada Kelompok Tani',
    location: 'Kabupaten Sigi',
    dressCode: 'Batik Lengan Panjang',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Tamu & Komunikasi'
  },

  // HARI 6: Sabtu, 29 Okt 2024
  {
    id: 'd6-1',
    dayIndex: 5,
    dateLabel: 'Sabtu, 29 Okt 2024',
    dayShort: 'Sabtu',
    dateNum: '29 Okt',
    time: '09:30 WITA',
    official: 'wagub',
    officialTitle: 'Wakil Gubernur Sulawesi Tengah',
    title: 'Peresmian Wisata Bahari & Festival Budaya Lokal',
    location: 'Kawasan Wisata Tanjung Karang Donggala',
    dressCode: 'Batik Bebas Rapi',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Keprotokolan Wagub'
  },

  // HARI 7: Minggu, 30 Okt 2024
  {
    id: 'd7-1',
    dayIndex: 6,
    dateLabel: 'Minggu, 30 Okt 2024',
    dayShort: 'Minggu',
    dateNum: '30 Okt',
    time: '06:00 WITA',
    official: 'gubernur',
    officialTitle: 'Gubernur Sulawesi Tengah',
    title: 'Pelepasan Peserta Sulteng Marathon Festival 2024',
    location: 'Taman Praja Kantor Gubernur',
    dressCode: 'Pakaian Kaos Olahraga Resmi',
    status: 'Akan Datang',
    protocolOfficer: 'Subbagian Acara Biro Adpim'
  }
];
