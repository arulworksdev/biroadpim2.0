CREATE TYPE "public"."log_action" AS ENUM('CREATE', 'UPDATE', 'DELETE', 'PUBLISH', 'RESPONSE');--> statement-breakpoint
CREATE TYPE "public"."agenda_status" AS ENUM('Akan Datang', 'Berlangsung', 'Selesai');--> statement-breakpoint
CREATE TYPE "public"."gallery_aspect" AS ENUM('tall', 'wide', 'square');--> statement-breakpoint
CREATE TYPE "public"."log_status" AS ENUM('Berhasil', 'Gagal');--> statement-breakpoint
CREATE TYPE "public"."log_module" AS ENUM('Agenda', 'Berita & Press Kit', 'Galeri & Dokumentasi', 'Dokumen PPID', 'Permohonan PPID', 'Pengguna & RBAC');--> statement-breakpoint
CREATE TYPE "public"."news_status" AS ENUM('Draft', 'Terjadwal', 'Published');--> statement-breakpoint
CREATE TYPE "public"."official_type" AS ENUM('gubernur', 'wagub', 'sekda');--> statement-breakpoint
CREATE TYPE "public"."ppid_category" AS ENUM('Renstra', 'Renja', 'Maklumat Pelayanan', 'SOP');--> statement-breakpoint
CREATE TYPE "public"."ppid_req_category" AS ENUM('Laporan Kinerja', 'Anggaran & Keuangan', 'Regulasi Birokrasi', 'Lainnya');--> statement-breakpoint
CREATE TYPE "public"."ppid_req_status" AS ENUM('Menunggu', 'Diproses', 'Disetujui', 'Ditolak');--> statement-breakpoint
CREATE TYPE "public"."rbac_role" AS ENUM('Super_admin', 'Admin_protokol', 'Admin_MKP', 'Admin_ppid');--> statement-breakpoint
CREATE TYPE "public"."user_status" AS ENUM('Aktif', 'Nonaktif');--> statement-breakpoint
CREATE TABLE "activity_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"user_name" varchar(255) NOT NULL,
	"user_role" "rbac_role" NOT NULL,
	"action" "log_action" NOT NULL,
	"module" "log_module" NOT NULL,
	"description" text NOT NULL,
	"ip_address" varchar(45) NOT NULL,
	"status" "log_status" DEFAULT 'Berhasil' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "agendas" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"official" "official_type" NOT NULL,
	"title" varchar(500) NOT NULL,
	"event_date" date NOT NULL,
	"start_time" time NOT NULL,
	"end_time" time,
	"location" varchar(255) NOT NULL,
	"dress_code" varchar(255) NOT NULL,
	"status" "agenda_status" DEFAULT 'Akan Datang' NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "galleries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(500) NOT NULL,
	"category" varchar(100) NOT NULL,
	"image_url" text NOT NULL,
	"is_video" boolean DEFAULT false NOT NULL,
	"aspect" "gallery_aspect" DEFAULT 'wide' NOT NULL,
	"news_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "news" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(500) NOT NULL,
	"slug" varchar(500) NOT NULL,
	"category" varchar(100) NOT NULL,
	"summary" text NOT NULL,
	"content_html" text,
	"paragraphs" jsonb,
	"author_name" varchar(255) NOT NULL,
	"image_url" text NOT NULL,
	"image_caption" text,
	"status" "news_status" DEFAULT 'Published' NOT NULL,
	"scheduled_publish_at" timestamp with time zone,
	"published_at" timestamp with time zone DEFAULT now(),
	"press_kit_available" boolean DEFAULT false NOT NULL,
	"press_release_doc_url" text,
	"high_res_photos_zip_url" text,
	"google_drive_link" text,
	"tags" jsonb,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "news_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "ppid_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(500) NOT NULL,
	"category" "ppid_category" NOT NULL,
	"year" varchar(4) NOT NULL,
	"file_size" varchar(50) NOT NULL,
	"download_url" text NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ppid_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"ticket_number" varchar(50) NOT NULL,
	"applicant_name" varchar(255) NOT NULL,
	"applicant_email" varchar(255) NOT NULL,
	"applicant_phone" varchar(50) NOT NULL,
	"nik" varchar(20) NOT NULL,
	"category" "ppid_req_category" NOT NULL,
	"request_details" text NOT NULL,
	"requested_doc_name" varchar(255) NOT NULL,
	"status" "ppid_req_status" DEFAULT 'Menunggu' NOT NULL,
	"response_note" text,
	"response_date" timestamp with time zone,
	"responded_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "ppid_requests_ticket_number_unique" UNIQUE("ticket_number")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"email" varchar(255) NOT NULL,
	"password_hash" text NOT NULL,
	"role" "rbac_role" DEFAULT 'Admin_MKP' NOT NULL,
	"avatar_url" text,
	"status" "user_status" DEFAULT 'Aktif' NOT NULL,
	"last_login_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "activity_logs" ADD CONSTRAINT "activity_logs_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "agendas" ADD CONSTRAINT "agendas_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "galleries" ADD CONSTRAINT "galleries_news_id_news_id_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "news" ADD CONSTRAINT "news_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ppid_documents" ADD CONSTRAINT "ppid_documents_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ppid_requests" ADD CONSTRAINT "ppid_requests_responded_by_users_id_fk" FOREIGN KEY ("responded_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;