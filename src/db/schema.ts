import { pgTable, uuid, varchar, text, timestamp, date, time, boolean, jsonb, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ==========================================
// ENUMS DEFINITIONS
// ==========================================
export const roleEnum = pgEnum('rbac_role', ['Super_admin', 'Admin_protokol', 'Admin_MKP', 'Admin_ppid']);
export const userStatusEnum = pgEnum('user_status', ['Aktif', 'Nonaktif']);
export const officialEnum = pgEnum('official_type', ['gubernur', 'wagub', 'sekda']);
export const agendaStatusEnum = pgEnum('agenda_status', ['Akan Datang', 'Berlangsung', 'Selesai']);
export const newsStatusEnum = pgEnum('news_status', ['Draft', 'Terjadwal', 'Published']);
export const aspectEnum = pgEnum('gallery_aspect', ['tall', 'wide', 'square']);
export const ppidCategoryEnum = pgEnum('ppid_category', ['Renstra', 'Renja', 'Maklumat Pelayanan', 'SOP']);
export const ppidReqCategoryEnum = pgEnum('ppid_req_category', ['Laporan Kinerja', 'Anggaran & Keuangan', 'Regulasi Birokrasi', 'Lainnya']);
export const ppidReqStatusEnum = pgEnum('ppid_req_status', ['Menunggu', 'Diproses', 'Disetujui', 'Ditolak']);
export const actionEnum = pgEnum('log_action', ['CREATE', 'UPDATE', 'DELETE', 'PUBLISH', 'RESPONSE']);
export const moduleEnum = pgEnum('log_module', ['Agenda', 'Berita & Press Kit', 'Galeri & Dokumentasi', 'Dokumen PPID', 'Permohonan PPID', 'Pengguna & RBAC']);
export const logStatusEnum = pgEnum('log_status', ['Berhasil', 'Gagal']);

// ==========================================
// 1. USERS & RBAC TABLE
// ==========================================
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: roleEnum('role').notNull().default('Admin_MKP'),
  avatar: text('avatar_url'),
  status: userStatusEnum('status').notNull().default('Aktif'),
  lastLogin: timestamp('last_login_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 2. AGENDAS TABLE (KEPROTOKOLAN)
// ==========================================
export const agendas = pgTable('agendas', {
  id: uuid('id').defaultRandom().primaryKey(),
  official: officialEnum('official').notNull(),
  title: varchar('title', { length: 500 }).notNull(),
  eventDate: date('event_date').notNull(),
  startTime: time('start_time').notNull(),
  endTime: time('end_time'),
  location: varchar('location', { length: 255 }).notNull(),
  dressCode: varchar('dress_code', { length: 255 }).notNull(),
  status: agendaStatusEnum('status').notNull().default('Akan Datang'),
  createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 3. NEWS & PRESS KIT TABLE (KEHUMASAN)
// ==========================================
export const news = pgTable('news', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: varchar('title', { length: 500 }).notNull(),
  slug: varchar('slug', { length: 500 }).notNull().unique(),
  category: varchar('category', { length: 100 }).notNull(),
  summary: text('summary').notNull(),
  contentHtml: text('content_html'),
  paragraphs: jsonb('paragraphs').$type<string[]>(),
  authorName: varchar('author_name', { length: 255 }).notNull(),
  image: text('image_url').notNull(),
  imageCaption: text('image_caption'),
  status: newsStatusEnum('status').notNull().default('Published'),
  scheduledPublishAt: timestamp('scheduled_publish_at', { withTimezone: true }),
  publishedAt: timestamp('published_at', { withTimezone: true }).defaultNow(),
  pressKitAvailable: boolean('press_kit_available').default(false).notNull(),
  pressReleaseDoc: text('press_release_doc_url'),
  highResPhotosZip: text('high_res_photos_zip_url'),
  googleDriveLink: text('google_drive_link'),
  tags: jsonb('tags').$type<string[]>(),
  createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 4. GALLERIES TABLE (DOKUMENTASI VISUAL)
// ==========================================
export const galleries = pgTable('galleries', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: varchar('title', { length: 500 }).notNull(),
  category: varchar('category', { length: 100 }).notNull(),
  image: text('image_url').notNull(),
  isVideo: boolean('is_video').default(false).notNull(),
  aspect: aspectEnum('aspect').default('wide').notNull(),
  newsId: uuid('news_id').references(() => news.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 5. PPID DOCUMENTS TABLE
// ==========================================
export const ppidDocuments = pgTable('ppid_documents', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: varchar('title', { length: 500 }).notNull(),
  category: ppidCategoryEnum('category').notNull(),
  year: varchar('year', { length: 4 }).notNull(),
  fileSize: varchar('file_size', { length: 50 }).notNull(),
  downloadUrl: text('download_url').notNull(),
  createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 6. PPID REQUESTS TABLE (PERMOHONAN WARGA)
// ==========================================
export const ppidRequests = pgTable('ppid_requests', {
  id: uuid('id').defaultRandom().primaryKey(),
  ticketNumber: varchar('ticket_number', { length: 50 }).notNull().unique(),
  applicantName: varchar('applicant_name', { length: 255 }).notNull(),
  applicantEmail: varchar('applicant_email', { length: 255 }).notNull(),
  applicantPhone: varchar('applicant_phone', { length: 50 }).notNull(),
  nik: varchar('nik', { length: 20 }).notNull(),
  category: ppidReqCategoryEnum('category').notNull(),
  requestDetails: text('request_details').notNull(),
  requestedDocName: varchar('requested_doc_name', { length: 255 }).notNull(),
  status: ppidReqStatusEnum('status').default('Menunggu').notNull(),
  responseNote: text('response_note'),
  responseDate: timestamp('response_date', { withTimezone: true }),
  respondedBy: uuid('responded_by').references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 7. ACTIVITY AUDIT LOGS TABLE
// ==========================================
export const activityLogs = pgTable('activity_logs', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
  userName: varchar('user_name', { length: 255 }).notNull(),
  userRole: roleEnum('user_role').notNull(),
  action: actionEnum('action').notNull(),
  module: moduleEnum('module').notNull(),
  description: text('description').notNull(),
  ipAddress: varchar('ip_address', { length: 45 }).notNull(),
  status: logStatusEnum('status').default('Berhasil').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 8. TENTANG KAMI TABLE
// ==========================================
export const tentangKami = pgTable('tentang_kami', {
  id: varchar('id', { length: 50 }).primaryKey().default('default'),
  deskripsi: text('deskripsi').notNull(),
  visi: text('visi').notNull(),
  misi: jsonb('misi').$type<string[]>().notNull(),
  tupoksi: jsonb('tupoksi').$type<{ no: string; nama: string; deskripsi: string }[]>().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 9. PROFIL PIMPINAN TABLE
// ==========================================
export const profilPimpinan = pgTable('profil_pimpinan', {
  id: varchar('id', { length: 100 }).primaryKey(),
  nama: varchar('nama', { length: 255 }).notNull(),
  jabatan: varchar('jabatan', { length: 255 }).notNull(),
  role: varchar('role', { length: 50 }).notNull(),
  foto: text('foto_url'),
  masaJabatan: varchar('masa_jabatan', { length: 255 }).notNull(),
  deskripsi: text('deskripsi').notNull(),
  orderIndex: text('order_index').default('0'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 10. KEPEGAWAIAN TABLE
// ==========================================
export const kepegawaian = pgTable('kepegawaian', {
  id: varchar('id', { length: 50 }).primaryKey().default('default'),
  unitKerja: varchar('unit_kerja', { length: 255 }).notNull(),
  statusPegawai: jsonb('status_pegawai').notNull(),
  golongan: jsonb('golongan').notNull(),
  pendidikan: jsonb('pendidikan').notNull(),
  layananList: jsonb('layanan_list').$type<string[]>().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 11. FOTO RESMI TABLE
// ==========================================
export const fotoResmi = pgTable('foto_resmi', {
  id: varchar('id', { length: 100 }).primaryKey(),
  nama: varchar('nama', { length: 255 }).notNull(),
  jabatan: varchar('jabatan', { length: 255 }).notNull(),
  busana: varchar('busana', { length: 255 }).notNull(),
  fotoUrl: text('foto_url').notNull(),
  resolusi: varchar('resolusi', { length: 50 }).notNull(),
  status: varchar('status', { length: 20 }).notNull().default('Aktif'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// 12. PIDATO TABLE
// ==========================================
export const pidato = pgTable('pidato', {
  id: varchar('id', { length: 100 }).primaryKey(),
  title: varchar('title', { length: 500 }).notNull(),
  speaker: varchar('speaker', { length: 255 }).notNull(),
  date: varchar('date', { length: 100 }).notNull(),
  event: varchar('event', { length: 255 }).notNull(),
  fileSize: varchar('file_size', { length: 50 }).notNull(),
  summary: text('summary').notNull(),
  naskahLengkap: text('naskah_lengkap'),
  status: varchar('status', { length: 20 }).notNull().default('Published'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

// ==========================================
// DRIZZLE RELATIONS DEFINITIONS
// ==========================================
export const usersRelations = relations(users, ({ many }) => ({
  agendas: many(agendas),
  news: many(news),
  ppidDocuments: many(ppidDocuments),
  ppidRequestsResponded: many(ppidRequests),
  activityLogs: many(activityLogs),
}));

export const newsRelations = relations(news, ({ one, many }) => ({
  creator: one(users, { fields: [news.createdBy], references: [users.id] }),
  galleries: many(galleries),
}));

export const galleriesRelations = relations(galleries, ({ one }) => ({
  news: one(news, { fields: [galleries.newsId], references: [news.id] }),
}));

export const agendasRelations = relations(agendas, ({ one }) => ({
  creator: one(users, { fields: [agendas.createdBy], references: [users.id] }),
}));

export const ppidDocumentsRelations = relations(ppidDocuments, ({ one }) => ({
  creator: one(users, { fields: [ppidDocuments.createdBy], references: [users.id] }),
}));

export const ppidRequestsRelations = relations(ppidRequests, ({ one }) => ({
  responder: one(users, { fields: [ppidRequests.respondedBy], references: [users.id] }),
}));

export const activityLogsRelations = relations(activityLogs, ({ one }) => ({
  user: one(users, { fields: [activityLogs.userId], references: [users.id] }),
}));

// ==========================================
// TYPE EXPORTS
// ==========================================
export type UserSelect = typeof users.$inferSelect;
export type UserInsert = typeof users.$inferInsert;
export type AgendaSelect = typeof agendas.$inferSelect;
export type AgendaInsert = typeof agendas.$inferInsert;
export type NewsSelect = typeof news.$inferSelect;
export type NewsInsert = typeof news.$inferInsert;
export type GallerySelect = typeof galleries.$inferSelect;
export type GalleryInsert = typeof galleries.$inferInsert;
export type PpidDocumentSelect = typeof ppidDocuments.$inferSelect;
export type PpidDocumentInsert = typeof ppidDocuments.$inferInsert;
export type PpidRequestSelect = typeof ppidRequests.$inferSelect;
export type PpidRequestInsert = typeof ppidRequests.$inferInsert;
export type ActivityLogSelect = typeof activityLogs.$inferSelect;
export type ActivityLogInsert = typeof activityLogs.$inferInsert;
