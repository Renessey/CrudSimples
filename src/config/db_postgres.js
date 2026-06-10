const { Pool } = require('pg');
const bcrypt = require('bcrypt');

const useMemory = process.env.NODE_ENV === 'test' || process.env.USE_PG_MEM === '1';
let pool;

const createPool = () => {
  if (useMemory) {
    const { newDb } = require('pg-mem');
    const pgmem = newDb();
    const adapter = pgmem.adapters.createPg();
    const memoryPool = new adapter.Pool();
    pool = memoryPool;
  } else {
    pool = new Pool({
      user: process.env.PGUSER,
      host: process.env.PGHOST,
      database: process.env.PGFIRST,
      password: process.env.PGPASSWORD,
      port: process.env.PGPORT || 5432,
    });
  }
};

const getPool = () => {
  if (!pool) createPool();
  return pool;
};

const query = async (text, params) => {
  const client = getPool();
  return client.query(text, params);
};

const closePostgres = async () => {
  if (!pool) return;
  if (pool.end) await pool.end();
};

const initPostgres = async () => {
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user'
    );
  `;
  await query(createTableSQL);

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  await query(
    'INSERT INTO users (email, password, role) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING',
    [adminEmail, hashedPassword, 'admin']
  );
};

module.exports = {
  query,
  pool: getPool(),
  initPostgres,
  closePostgres,
};
