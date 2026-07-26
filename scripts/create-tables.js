import postgres from 'postgres';

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:adpimsulteng@db.enzrgairdofabvjtzjqh.supabase.co:5432/postgres';

async function createTables() {
  console.log('🚀 Creating new tables in Supabase database...');
  const sql = postgres(connectionString, { prepare: false });

  try {
    // 1. TENTANG KAMI
    await sql.unsafe(`
      CREATE TABLE IF NOT EXISTS "tentang_kami" (
        "id" varchar(50) PRIMARY KEY DEFAULT 'default',
        "deskripsi" text NOT NULL,
        "visi" text NOT NULL,
        "misi" jsonb NOT NULL,
        "tupoksi" jsonb NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL
      );
    `);
    console.log('✅ Table tentang_kami ready');

    // 2. PROFIL PIMPINAN
    await sql.unsafe(`
      CREATE TABLE IF NOT EXISTS "profil_pimpinan" (
        "id" varchar(100) PRIMARY KEY,
        "nama" varchar(255) NOT NULL,
        "jabatan" varchar(255) NOT NULL,
        "role" varchar(50) NOT NULL,
        "foto_url" text,
        "masa_jabatan" varchar(255) NOT NULL,
        "deskripsi" text NOT NULL,
        "order_index" varchar(50) DEFAULT '0',
        "created_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL
      );
    `);
    console.log('✅ Table profil_pimpinan ready');

    // 3. KEPEGAWAIAN
    await sql.unsafe(`
      CREATE TABLE IF NOT EXISTS "kepegawaian" (
        "id" varchar(50) PRIMARY KEY DEFAULT 'default',
        "unit_kerja" varchar(255) NOT NULL,
        "status_pegawai" jsonb NOT NULL,
        "golongan" jsonb NOT NULL,
        "pendidikan" jsonb NOT NULL,
        "layanan_list" jsonb NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL
      );
    `);
    console.log('✅ Table kepegawaian ready');

    // 4. FOTO RESMI
    await sql.unsafe(`
      CREATE TABLE IF NOT EXISTS "foto_resmi" (
        "id" varchar(100) PRIMARY KEY,
        "nama" varchar(255) NOT NULL,
        "jabatan" varchar(255) NOT NULL,
        "busana" varchar(255) NOT NULL,
        "foto_url" text NOT NULL,
        "resolusi" varchar(50) NOT NULL,
        "status" varchar(20) DEFAULT 'Aktif' NOT NULL,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL
      );
    `);
    console.log('✅ Table foto_resmi ready');

    // 5. PIDATO
    await sql.unsafe(`
      CREATE TABLE IF NOT EXISTS "pidato" (
        "id" varchar(100) PRIMARY KEY,
        "title" varchar(500) NOT NULL,
        "speaker" varchar(255) NOT NULL,
        "date" varchar(100) NOT NULL,
        "event" varchar(255) NOT NULL,
        "file_size" varchar(50) NOT NULL,
        "summary" text NOT NULL,
        "naskah_lengkap" text,
        "status" varchar(20) DEFAULT 'Published' NOT NULL,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL
      );
    `);
    console.log('✅ Table pidato ready');

    console.log('🎉 All tables created successfully on Supabase database!');
  } catch (err) {
    console.error('❌ Table creation error:', err);
  } finally {
    await sql.end();
  }
}

createTables();
