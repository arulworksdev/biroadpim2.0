-- ==========================================
-- INITIAL SEED DATA FOR ADBIM SULTENG (VALID UUID HEX)
-- ==========================================

-- 1. SEED INITIAL USERS
INSERT INTO "users" ("id", "name", "email", "password_hash", "role", "avatar_url", "status") VALUES
('11111111-1111-1111-1111-111111111111', 'H. Moh. Rizal, S.STP, M.Si', 'rizal.admin@sultengprov.go.id', '$2a$10$e8w.x.ZJz7...', 'Super_admin', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200', 'Aktif'),
('22222222-2222-2222-2222-222222222222', 'Ahmad Farhan, S.IP', 'farhan.protokol@sultengprov.go.id', '$2a$10$e8w.x.ZJz7...', 'Admin_protokol', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', 'Aktif'),
('33333333-3333-3333-3333-333333333333', 'Dina Kusuma, S.I.Kom', 'dina.humas@sultengprov.go.id', '$2a$10$e8w.x.ZJz7...', 'Admin_MKP', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', 'Aktif'),
('44444444-4444-4444-4444-444444444444', 'Budi Santoso, S.H.', 'budi.ppid@sultengprov.go.id', '$2a$10$e8w.x.ZJz7...', 'Admin_ppid', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200', 'Aktif')
ON CONFLICT ("email") DO NOTHING;

-- 2. SEED AGENDAS
INSERT INTO "agendas" ("id", "official", "title", "event_date", "start_time", "location", "dress_code", "status", "created_by") VALUES
('a1111111-1111-1111-1111-111111111111', 'gubernur', 'Rapat Koordinasi Pembangunan Daerah', CURRENT_DATE, '09:00:00', 'Ruang Polambu Kantor Gubernur', 'Pakaian Dinas Harian (PDH)', 'Berlangsung', '22222222-2222-2222-2222-222222222222'),
('a2222222-2222-2222-2222-222222222222', 'gubernur', 'Penyerahan Bantuan Sosial Tunai', CURRENT_DATE, '13:30:00', 'Lapangan Sintuwu Maroso', 'Batik Lengan Panjang', 'Akan Datang', '22222222-2222-2222-2222-222222222222'),
('a3333333-3333-3333-3333-333333333333', 'wagub', 'Monitoring & Evaluasi Program Penanganan Stunting', CURRENT_DATE, '10:00:00', 'Aula Dinas Kesehatan Provinsi Sulteng', 'Batik Daerah', 'Berlangsung', '22222222-2222-2222-2222-222222222222'),
('a4444444-4444-4444-4444-444444444444', 'sekda', 'Pengarahan Reformasi Birokrasi ASN Pemprov', CURRENT_DATE, '08:30:00', 'Gedung Olah Rasa Kantor Gubernur', 'Pakaian PDH Korpri', 'Selesai', '22222222-2222-2222-2222-222222222222')
ON CONFLICT ("id") DO NOTHING;

-- 3. SEED NEWS
INSERT INTO "news" ("id", "title", "slug", "category", "summary", "author_name", "image_url", "status", "press_kit_available", "press_release_doc_url", "high_res_photos_zip_url", "created_by") VALUES
('b1111111-1111-1111-1111-111111111111', 'Pemerintah Provinsi Percepat Digitalisasi Layanan Publik di Seluruh Kabupaten', 'pemprov-percepat-digitalisasi-layanan-publik', 'Rilis Pers', 'Langkah strategis diambil guna memastikan seluruh layanan administrasi kependudukan dan perizinan dapat diakses secara digital.', 'Tim Humas Biro Adpim Sulteng', '/assets/gubernur.jpeg', 'Published', true, 'Rilis_Pers_Digitalisasi_Layanan_Sulteng.docx', 'Foto_HD_Digitalisasi_Sulteng.zip', '33333333-3333-3333-3333-333333333333'),
('b2222222-2222-2222-2222-222222222222', 'Evaluasi Kinerja Pembangunan Triwulan III Tunjukkan Tren Positif', 'evaluasi-kinerja-pembangunan-triwulan-iii', 'Liputan Khusus', 'Rapat evaluasi yang dipimpin langsung oleh pimpinan menyoroti peningkatan signifikan pada sektor investasi dan kesehatan.', 'Redaksi Berita Biro Adpim', '/assets/hero.jpeg', 'Published', false, null, null, '33333333-3333-3333-3333-333333333333')
ON CONFLICT ("slug") DO NOTHING;

-- 4. SEED PPID DOCUMENTS
INSERT INTO "ppid_documents" ("id", "title", "category", "year", "file_size", "download_url", "created_by") VALUES
('c1111111-1111-1111-1111-111111111111', 'Rencana Strategis (Renstra) Biro Adpim 2021-2026', 'Renstra', '2024', '4.2 MB', '#', '44444444-4444-4444-4444-444444444444'),
('c2222222-2222-2222-2222-222222222222', 'Rencana Kerja (Renja) Operasional Tahun Anggaran 2024', 'Renja', '2024', '2.8 MB', '#', '44444444-4444-4444-4444-444444444444'),
('c3333333-3333-3333-3333-333333333333', 'Maklumat Pelayanan Informasi Publik Adpim Sulteng', 'Maklumat Pelayanan', '2024', '1.5 MB', '#', '44444444-4444-4444-4444-444444444444'),
('c4444444-4444-4444-4444-444444444444', 'Standard Operating Procedure (SOP) Pengelolaan Media & Liputan', 'SOP', '2024', '3.1 MB', '#', '44444444-4444-4444-4444-444444444444')
ON CONFLICT ("id") DO NOTHING;
