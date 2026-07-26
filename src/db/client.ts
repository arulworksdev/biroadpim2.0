import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = import.meta.env.VITE_DATABASE_URL || process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/biroadpim';

// Disable prefetch for serverless compatibility (Vercel / Supabase Pooler)
export const queryClient = postgres(connectionString, { prepare: false });
export const db = drizzle(queryClient, { schema });
