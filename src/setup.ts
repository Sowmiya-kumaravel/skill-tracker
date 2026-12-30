import pg from 'pg'
import { initialize } from './db.ts'

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required.')
  process.exit(1)
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
try {
  await initialize(pool)
  console.log('Database is ready.')
} finally {
  await pool.end()
}
