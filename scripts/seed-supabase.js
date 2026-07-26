import postgres from 'postgres';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:adpimsulteng@db.enzrgairdofabvjtzjqh.supabase.co:5432/postgres';

async function seed() {
  console.log('🌱 Starting Supabase database seeding...');
  const sql = postgres(connectionString, { prepare: false });

  try {
    const seedSqlPath = path.join(__dirname, '../drizzle/seed.sql');
    const seedSql = fs.readFileSync(seedSqlPath, 'utf8');

    await sql.unsafe(seedSql);
    console.log('✅ Supabase database seed completed successfully!');
  } catch (err) {
    console.error('❌ Seeding error:', err);
  } finally {
    await sql.end();
  }
}

seed();
