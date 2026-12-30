import express from 'express'
import type pg from 'pg'
import { stages, tasks, weeks } from './course.ts'
import { units } from './catalog.ts'
import { SESSION_COOKIE, SESSION_DAYS, createAuth, readCookie } from './auth.ts'

type Options = { password?: string | undefined; localHost?: string; staticDir?: string }

export function createApp(pool: pg.Pool, { password, localHost = '127.0.0.1:4317', staticDir }: Options = {}) {
  const auth = createAuth(password)
  const app = express()
  app.disable('x-powered-by')
  // Hosted copies sit behind an HTTPS proxy and are protected by the password instead of the loopback check.
  if (auth) app.set('trust proxy', true)
  app.use((req, res, next) => {
    if (!auth && (req.headers.host !== localHost || (req.headers.origin && req.headers.origin !== `http://${localHost}`))) {
      return res.sendStatus(403)
    }
    res.set('Cache-Control', 'no-store')
    next()
  })
  app.use(express.json({ limit: '1mb' }))
  if (staticDir) app.use(express.static(staticDir))

  const setSession = (req: express.Request, res: express.Response, value: string, maxAge: number) =>
    res.append('Set-Cookie', [
      `${SESSION_COOKIE}=${value}`, 'Path=/', 'HttpOnly', 'SameSite=Strict', `Max-Age=${maxAge}`,
      ...(req.secure ? ['Secure'] : []),
    ].join('; '))

  app.post('/api/session', async (req, res) => {
    if (!auth) return res.json({ ok: true })
    if (!auth.checkPassword(req.body?.password)) {
      // Slow down repeated guesses.
      await new Promise(resolve => setTimeout(resolve, 1000))
      return res.status(401).json({ error: 'This private link is not valid.' })
    }
    setSession(req, res, auth.issue(new Date()), SESSION_DAYS * 24 * 60 * 60)
    res.json({ ok: true })
  })

  app.use('/api', (req, res, next) => {
    if (auth && !auth.isValid(readCookie(req.headers.cookie, SESSION_COOKIE), new Date())) {
      return res.status(401).json({ error: 'Open your private Buddy link to continue.' })
    }
    next()
  })

  app.get('/api/javascript', async (_, res) => {
    const [checks, notes, topicNotes] = await Promise.all([
      pool.query('SELECT * FROM js_topics'),
      pool.query('SELECT * FROM js_notes'),
      pool.query('SELECT * FROM js_topic_notes'),
    ])
    res.json({ checks: checks.rows, notes: notes.rows, topicNotes: topicNotes.rows })
  })

  app.put('/api/javascript/:module/notes', async (req, res) => {
    const id = Number(req.params.module)
    const { topic, body } = req.body ?? {}
    if (!units.get(id)?.topics.includes(topic) || typeof body !== 'string' || body.length > 50000) {
      return res.status(400).json({ error: 'Select a valid topic and enter at most 50,000 characters.' })
    }
    await pool.query(
      `INSERT INTO js_topic_notes (module, topic, body) VALUES ($1, $2, $3)
       ON CONFLICT (module, topic) DO UPDATE SET body = EXCLUDED.body`, [id, topic, body])
    res.json({ module: id, topic, body })
  })

  app.put('/api/javascript/:module', async (req, res) => {
    const id = Number(req.params.module)
    const item = units.get(id)
    if (!item) return res.status(400).json({ error: 'Unknown JavaScript module.' })
    const { body, topic, understood, practised } = req.body ?? {}
    if (typeof body === 'string' && body.length <= 50000 && topic === undefined) {
      await pool.query(
        'INSERT INTO js_notes (module, body) VALUES ($1, $2) ON CONFLICT (module) DO UPDATE SET body = EXCLUDED.body',
        [id, body])
      return res.json({ module: id, body })
    }
    if (!item.topics.includes(topic) || typeof understood !== 'boolean' || typeof practised !== 'boolean') {
      return res.status(400).json({ error: 'Invalid topic, progress or note.' })
    }
    await pool.query(
      `INSERT INTO js_topics (module, topic, understood, practised) VALUES ($1, $2, $3, $4)
       ON CONFLICT (module, topic) DO UPDATE SET understood = EXCLUDED.understood, practised = EXCLUDED.practised`,
      [id, topic, Number(understood), Number(practised)])
    res.json({ module: id, topic, understood: Number(understood), practised: Number(practised) })
  })

  const validWeek = (value: number) => Number.isInteger(value) && value >= 1 && value <= weeks.length

  app.get('/api/lab', async (_, res) => {
    const [notes, progress] = await Promise.all([
      pool.query('SELECT * FROM notes ORDER BY updated DESC, id DESC'),
      pool.query('SELECT * FROM progress'),
    ])
    res.json({
      notes: notes.rows,
      progress: Object.fromEntries(progress.rows.map(row => [row.week, JSON.parse(String(row.state))])),
    })
  })

  const save: express.RequestHandler = async (req, res) => {
    const { title, body, week } = req.body ?? {}
    if (!validWeek(week) || typeof title !== 'string' || !title.trim() || title.length > 150 ||
        typeof body !== 'string' || !body.trim() || body.length > 50000) {
      return void res.status(400).json({ error: 'Enter a title and note within the length limits and choose a valid week.' })
    }
    const values = [title.trim(), body, week, new Date().toISOString()]
    const { rows: [note] } = req.method === 'POST'
      ? await pool.query('INSERT INTO notes (title, body, week, updated) VALUES ($1, $2, $3, $4) RETURNING *', values)
      : await pool.query('UPDATE notes SET title=$1, body=$2, week=$3, updated=$4 WHERE id=$5 RETURNING *',
          [...values, Number(req.params.id)])
    if (!note) return void res.status(404).json({ error: 'Note not found.' })
    res.status(req.method === 'POST' ? 201 : 200).json(note)
  }
  app.post('/api/notes', save)
  app.put('/api/notes/:id', save)
  app.delete('/api/notes/:id', async (req, res) => {
    const result = await pool.query('DELETE FROM notes WHERE id=$1', [Number(req.params.id)])
    if (!result.rowCount) return res.status(404).json({ error: 'Note not found.' })
    res.json({ deleted: true })
  })
  app.put('/api/progress/:week', async (req, res) => {
    const week = Number(req.params.week)
    const { done, stage, evidence } = req.body ?? {}
    if (!validWeek(week) || !Array.isArray(done) || !done.every(t => tasks.includes(t)) ||
        new Set(done).size !== done.length || !Number.isInteger(stage) || !stages[stage] ||
        typeof evidence !== 'string' || evidence.length > 2000) {
      return res.status(400).json({ error: 'Invalid progress entry.' })
    }
    const state = { done, stage, evidence }
    await pool.query(
      'INSERT INTO progress (week, state) VALUES ($1, $2) ON CONFLICT (week) DO UPDATE SET state = EXCLUDED.state',
      [week, JSON.stringify(state)])
    res.json(state)
  })

  const onError: express.ErrorRequestHandler = (err, _, res, _next) => {
    if (err.status === 400 || err.status === 413) {
      return res.status(err.status).json({ error: 'Invalid or oversized request.' })
    }
    console.error(err)
    res.status(500).json({ error: 'Database error. Try again in a moment.' })
  }
  app.use(onError)
  return app
}
