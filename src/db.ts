import type pg from 'pg'

export async function initialize(pool: pg.Pool) {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    // Serialize setup when two processes start at once.
    await client.query('SELECT pg_advisory_xact_lock(4317)')
    await client.query(`
      CREATE TABLE IF NOT EXISTS notes (
        id SERIAL PRIMARY KEY, title TEXT NOT NULL,
        body TEXT NOT NULL, week INTEGER NOT NULL, updated TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS progress (
        week INTEGER PRIMARY KEY, state TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS js_topics (
        module INTEGER NOT NULL, topic TEXT NOT NULL,
        understood INTEGER NOT NULL, practised INTEGER NOT NULL,
        PRIMARY KEY(module, topic)
      );
      CREATE TABLE IF NOT EXISTS js_notes (
        module INTEGER PRIMARY KEY, body TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS js_topic_notes (
        module INTEGER NOT NULL, topic TEXT NOT NULL, body TEXT NOT NULL,
        PRIMARY KEY(module, topic)
      );
    `)
    await client.query('COMMIT')
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}
