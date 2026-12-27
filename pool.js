export async function createOptionalPool() {
  if (!process.env.DATABASE_URL) {
    console.info('[OMEGA] DATABASE_URL not set; running without PostgreSQL persistence.');
    return null;
  }
  try {
    const { Pool } = await import('pg');
    const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5, idleTimeoutMillis: 10_000 });
    await pool.query('SELECT 1');
    console.info('[OMEGA] PostgreSQL connection verified.');
    return pool;
  } catch (error) {
    console.error('[OMEGA] PostgreSQL unavailable:', error.message);
    return null;
  }
}
