import pg from 'pg'
import { createApp } from './app.ts'
import { initialize } from './db.ts'

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is missing. Copy .env.example to .env and add your database connection string.')
  process.exit(1)
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5 })
await initialize(pool)
const host = '127.0.0.1:4317'
createApp(pool, { localHost: host, staticDir: 'dist' })
  .listen(4317, '127.0.0.1', () => console.log(`Buddy: http://${host}`))
