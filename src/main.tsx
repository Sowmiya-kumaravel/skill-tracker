import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, ChevronDown, Compass, ExternalLink, Moon, NotebookPen, Search, Sun } from 'lucide-react'
import { lessonFor } from './lessons.ts'
import { days, firstSession, stack, type Study } from './javascript.ts'
import { tracks, steps, projects, goals } from './catalog.ts'
import { guideFor } from './guides.ts'
import { professional } from './professional.ts'
import { stages, weeks, type Note, type Progress } from './course.ts'
import './style.css'

type Archive = { notes: Note[]; progress: Record<number, Progress> }
const tabs = ['Syllabus', '7-day plan', 'Notes'] as const
const icons = [BookOpen, CalendarDays, NotebookPen] as const
const percent = (n: number, total: number) => Math.round(n * 100 / total)
const number = (i: number) => String(i + 1).padStart(2, '0')
const fields = ['understood', 'practised'] as const

// A private link looks like /#access=<password>. Read it once and remove it from the address bar.
const accessKey = location.hash.startsWith('#access=')
  ? new URLSearchParams(location.hash.slice(1)).get('access') : null
if (accessKey !== null) history.replaceState(history.state, '', location.pathname + location.search)

async function openSession() {
  const response = await fetch('/api/session', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: accessKey }),
  })
  if (!response.ok) throw new Error('This private link is no longer valid. Open your current Buddy link.')
}

async function request<T>(path: string, data?: object): Promise<T> {
  const response = await fetch('/api/' + path, data ? {
    method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  } : {})
  if (!response.ok) throw new Error((await response.json()).error || response.statusText)
  return response.json()
}

function App() {
  const [study, setStudy] = useState<Study>()
  const [archive, setArchive] = useState<Archive>()
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  const [tab, setTab] = useState<typeof tabs[number]>('Syllabus')
  const [open, setOpen] = useState(-1)
  const [drafts, setDrafts] = useState<Record<number, string>>({})
  const [topicDrafts, setTopicDrafts] = useState<Record<string, string>>({})
  const [hash, setHash] = useState(location.hash)
  const route = /^#([^/]+)(?:\/(\d+)\/(\d+)(\/notes)?)?$/.exec(hash)
  const skill = Object.keys(tracks).find(name => tracks[name]!.slug === route?.[1])
    ?? [...Object.values(stack).flat(), 'Archive', 'Final projects'].find(name => encodeURIComponent(name) === route?.[1]) ?? 'JavaScript'
  const track = tracks[skill]
  const workplace = track && professional[track.slug]
  const studySteps = workplace ? [
    'Read the scenario and identify the people affected and the outcome they need.',
    'Write your first response in topic notes before revealing the sample answer.',
    'Practise aloud with a partner or record a one-minute response.',
    'Compare your response with the example, request feedback and revise it.',
    'Mark Practised after applying the skill to a second scenario of your own.',
  ] : steps
  const modules = track?.modules ?? []
  const id = (i: number) => (track?.base ?? 0)+i+1
  const link = (i: number, j: number) => `#${track?.slug}/${i+1}/${j+1}`
  const moduleIndex = Number(route?.[2]) - 1
  const topicIndex = Number(route?.[3]) - 1
  const hasDraft = !!(Object.keys(drafts).length || Object.keys(topicDrafts).length)
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setError('')
    try { await action() }
    catch (err) { setError(err instanceof Error && !(err instanceof TypeError) ? err.message : 'Unable to connect to Buddy. Check your connection and try again.') }
    finally { setBusy(false) }
  }

  useEffect(() => {
    void run(async () => {
      if (accessKey !== null) await openSession()
      const [data, old] = await Promise.all([request<Study>('javascript'), request<Archive>('lab')])
      setStudy(data)
      setArchive(old)
    })
  }, [])
  useEffect(() => {
    const onChange = () => setHash(location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  const loaded = !!study
  useEffect(() => {
    if (!loaded || !modules[moduleIndex]?.topics[topicIndex]) return
    setOpen(moduleIndex)
    if (hash.endsWith('/notes')) {
      document.getElementById('topic-note')?.focus()
    } else {
      window.scrollTo(0, 0)
    }
  }, [loaded, hash, moduleIndex, topicIndex])
  useEffect(() => {
    if (!hasDraft) return
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault()
      event.returnValue = true
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [hasDraft])

  const warning = error && <p role="alert">{error}</p>
  if (!study || !archive) return <main>{warning || 'Opening Buddy…'}{error && <button onClick={() => location.reload()}>Retry</button>}</main>

  const results = modules.map((item, i) => {
    const checks = study.checks.filter(c => c.module === id(i))
    const done = item.topics.filter(topic => checks.some(c => c.topic === topic && c.understood && c.practised)).length
    const body = study.notes.find(n => n.module === id(i))?.body ?? ''
    return { ...item, checks, done, complete: done === item.topics.length, body }
  })
  const complete = results.filter(r => r.complete).length
  const next = results.findIndex(r => !r.complete)
  const count = results.reduce((n, r) => n + r.done, 0)
  const total = results.reduce((n, r) => n + r.topics.length, 0)
  const visible = results.map((r, i) => ({ ...r, i })).filter(r =>
    `${r.title} ${drafts[id(r.i)] ?? r.body}`.toLowerCase().includes(query.trim().toLowerCase()))
  const topicBody = (i: number, j: number) => topicDrafts[link(i,j)] ??
    study.topicNotes.find(n => n.module === id(i) && n.topic === results[i]!.topics[j])?.body ?? ''
  const matchingNotes = results.flatMap((r, i) => r.topics.map((topic, j) =>
    ({ i, j, topic, body: topicBody(i,j), title: r.title }))).filter(n =>
    n.body && `${n.title} ${n.topic} ${n.body}`.toLowerCase().includes(query.trim().toLowerCase()))

  const checkbox = (i: number, topic: string, field: typeof fields[number]) => {
    const c = results[i]!.checks.find(check => check.topic === topic)
    const flags = { understood: !!c?.understood, practised: !!c?.practised }
    return <input type="checkbox" aria-label={`${topic}: ${field}`} checked={flags[field]} disabled={busy}
      onChange={() => void run(async () => {
        const saved = await request<Study['checks'][number]>(`javascript/${id(i)}`, { topic, ...flags, [field]: !flags[field] })
        setStudy({ ...study, checks: [...study.checks.filter(entry => entry !== c), saved] })
      })}/>
  }

  function goTo(i: number, notes = false) {
    setTab('Syllabus')
    setOpen(i)
    requestAnimationFrame(() => {
      document.getElementById(`${notes ? 'notes' : 'module'}-${i}`)?.scrollIntoView({ block: 'start' })
    })
  }
  function choose(name: string) {
    location.hash = tracks[name]?.slug ?? encodeURIComponent(name)
    setOpen(-1)
    setQuery('')
    setTab('Syllabus')
    window.scrollTo(0, 0)
  }

  const current = results[moduleIndex]
  let page
  if (track && current?.topics[topicIndex]) {
    const guide = guideFor(track.slug, moduleIndex, topicIndex, current.topics[topicIndex]!, track.flow)
    const reference = guide.title === 'Root cause analysis (5 Whys)' ? 'https://www.lean.org/lexicon-terms/5-whys/'
      : skill === 'React.js' && /^use[A-Z]\w+$/.test(guide.title)
      ? `https://react.dev/reference/react/${guide.title}` : track.reference
    const lesson = skill === 'JavaScript' ? lessonFor(moduleIndex+1, topicIndex) : { ...guide, reference }
    const key = link(moduleIndex, topicIndex)
    const draft = topicDrafts[key]
    const body = topicBody(moduleIndex, topicIndex)
    page = <main className="lesson">
      <button className="link" onClick={() => {
        history.replaceState(null, '', '#' + track.slug)
        setHash(location.hash)
        goTo(moduleIndex)
      }}><ArrowLeft />{current.title}</button>
      <small>MODULE {number(moduleIndex)} &nbsp; / &nbsp; TOPIC {number(topicIndex)} OF {current.topics.length}</small>
      <h1>{lesson.title}</h1>
      <div className="row">
        {fields.map(field => <label key={field}>{checkbox(moduleIndex, lesson.title, field)} {field === 'understood' ? 'Understood' : 'Practised'}</label>)}
        <a href={`${key}/notes`} onClick={() => document.getElementById('topic-note')?.focus()}><NotebookPen />My notes</a>
      </div>
      <section>
        <h2>Key idea</h2><p>{lesson.explanation}</p>
        <h2>How it works · {current.title}</h2>
        <p>{guide.context}</p>
        <figure aria-label={guide.flow.join(' then ')}>{guide.flow.map((node,i) =>
          <div key={i}>{i > 0 && <ArrowRight/>}<span>{node}</span></div>)}</figure>
        <h2>{workplace ? 'Workplace example' : skill === 'JavaScript' ? 'Worked example' : 'Module example'}</h2>
        {workplace ? <blockquote>{lesson.example}</blockquote> : <pre><code>{lesson.example}</code></pre>}
        <h2>Try it yourself</h2><p>{guide.practice}</p>
        <details><summary>Check your reasoning</summary><p>{guide.answer}</p></details>
        <a href={lesson.reference} target="_blank" rel="noopener noreferrer">Read more on {new URL(lesson.reference).hostname}<ExternalLink /></a>
      </section>
      <section>
        <h2><label htmlFor="topic-note">My topic notes</label></h2>
        <textarea id="topic-note" value={body} maxLength={50000} rows={7} disabled={busy}
          placeholder={workplace ? 'Draft your response, feedback and revised answer…' : 'Explain this topic in your own words, add code or record a question…'}
          onChange={e => setTopicDrafts({ ...topicDrafts, [key]: e.target.value })}/>
        <div className="row">
          <button className="primary" disabled={busy || draft === undefined} onClick={() => void run(async () => {
            const saved = await request<Study['topicNotes'][number]>(`javascript/${id(moduleIndex)}/notes`, { topic: lesson.title, body })
            const others = study.topicNotes.filter(n => n.module !== saved.module || n.topic !== saved.topic)
            setStudy({ ...study, topicNotes: [...others, saved] })
            const rest = { ...topicDrafts }
            delete rest[key]
            setTopicDrafts(rest)
          })}>Save topic notes</button>
          <span role="status">{draft !== undefined ? 'Unsaved changes' : body ? 'Saved locally' : ''}</span>
        </div>
        {warning}
      </section>
      <div className="row">
        {topicIndex > 0 && <a href={link(moduleIndex,topicIndex-1)}><ArrowLeft />Previous topic</a>}
        {topicIndex+1 < current.topics.length && <a href={link(moduleIndex,topicIndex+1)}>Next topic<ArrowRight /></a>}
      </div>
    </main>
  }

  return <div className="app">
    <aside>
      <div className="brand"><Compass /> Buddy
        <button className="theme" aria-label={dark ? 'Light mode' : 'Dark mode'} title={dark ? 'Light mode' : 'Dark mode'} onClick={() => setDark(!dark)}>
          {dark ? <Sun/> : <Moon/>}
        </button>
      </div>
      <label className="mobile">Tech stack
        <select value={skill} onChange={e => choose(e.target.value)}>
          {Object.entries(stack).map(([group, names]) => <optgroup label={group} key={group}>
            {names.map(name => <option key={name}>{name}</option>)}
          </optgroup>)}
          <option>Final projects</option><option>Archive</option>
        </select>
      </label>
      <nav aria-label="Tech stack">
        {Object.entries(stack).map(([group, names]) => <div key={group}>
          <h3>{group}</h3>
          {names.map(name => <button key={name} aria-current={skill === name ? 'page' : undefined} onClick={() => choose(name)}>
            {name}{name === skill && track && <b>{percent(complete, modules.length)}%</b>}
          </button>)}
        </div>)}
        <hr/><button onClick={() => choose('Final projects')}>Final projects</button>
        <button onClick={() => choose('Archive')}>Archive</button>
      </nav>
    </aside>
    {page ?? <main>
      <small>FDE LEARNING PATH &nbsp; / &nbsp; {skill === 'Archive' ? 'ARCHIVE' : 'TECH STACK'}</small>
      {warning}
      {skill === 'Archive' ? <>
        <h1>Previous weekly tracker</h1>
        <h2>Notes</h2>
        {archive.notes.map(n => <section key={n.id}><small>Week {n.week}</small><h2>{n.title}</h2><pre>{n.body}</pre></section>)}
        <h2>Progress</h2>
        {Object.entries(archive.progress).map(([week, p]) => <section key={week}>
          <h2>{weeks[Number(week)-1]?.title}</h2>
          <p>{stages[p.stage]} · Completed: {p.done.join(', ') || 'None'}</p><pre>{p.evidence}</pre>
        </section>)}
      </> : skill === 'Final projects' ? <>
        <h1>Final projects</h1>
        {projects.map(p => <section key={p.title}><h2>{p.title}</h2><p>{p.stack}</p></section>)}
        <section><h2>Full-stack goals</h2><ul>{goals.map(g => <li key={g}>{g}</li>)}</ul></section>
      </> : !track ? <>
        <h1>{skill}</h1><section><h2>Syllabus not added yet</h2>
          <p>This track is reserved for your {skill} modules.</p>
          <button className="primary" onClick={() => choose('JavaScript')}>Back to JavaScript <ArrowRight /></button>
        </section>
      </> : <>
        <h1>{skill === 'JavaScript' && <span className="badge">JS</span>}{skill}</h1>
        <section className="hero">
          <div className="row"><h2>{skill} progress</h2><strong>{percent(complete, modules.length)}%</strong></div>
          <progress aria-label={`${skill} progress`} max={modules.length} value={complete}/>
          <div className="row"><span>{complete} of {modules.length} modules completed</span><span>{count} of {total} topics mastered</span></div>
          {next !== -1 && <button onClick={() => goTo(next)}>{count ? 'Continue' : 'Start'} · {results[next]!.title}<ArrowRight /></button>}
        </section>
        <div className="tabs">{tabs.map((name, i) => {
          const Icon = icons[i]!
          return <button key={name} aria-current={name === tab ? 'page' : undefined} onClick={() => setTab(name)}>
            <Icon />{name === '7-day plan' && skill !== 'JavaScript' ? 'Study plan' : name}{name === 'Notes' && hasDraft && ' *'}
          </button>
        })}</div>
        {tab === 'Syllabus' && <>
          <p>Mark each topic as understood and practised. Both checks are required to complete a topic, and every topic counts toward its module.</p>
          {results.map((r, i) => <section className="module" key={r.title} id={`module-${i}`}>
            <button className="summary" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="index">{number(i)}</span>
              <span className="title">{r.title}<small>{r.day && `Day ${r.day} · `}{r.done}/{r.topics.length} topics {r.complete && ' · Complete'}{drafts[id(i)] !== undefined ? ' · Unsaved notes' : r.body && ' · Notes'}</small></span>
              <span className="meter">{percent(r.done, r.topics.length)}%<progress aria-label={r.title} max={r.topics.length} value={r.done}/></span>
              <ChevronDown />
            </button>
            {open === i && <div className="inside">
              <div className="row"><b>Module {i+1}{r.day && ` · Day ${r.day}`}</b><button className="link" onClick={() => goTo(i, true)}><NotebookPen />Module notes</button></div>
              {r.hint && <p>{r.hint}</p>}
              <details><summary>How to study this module</summary><ol>{studySteps.map(step => <li key={step}>{step}</li>)}</ol></details>
              <table>
                <thead><tr><th>Topic</th><th>Understood</th><th>Practised</th><th>Notes</th></tr></thead>
                <tbody>{r.topics.map((topic, j) => {
                  const c = r.checks.find(check => check.topic === topic)
                  const url = link(i,j)
                  const status = topicDrafts[url] !== undefined ? 'Unsaved' : topicBody(i,j) ? 'Edit' : 'Add'
                  return <tr key={topic} className={c?.understood && c.practised ? 'done' : ''}>
                    <td><a href={url}>{topic}</a></td>
                    {fields.map(field => <td key={field}>{checkbox(i, topic, field)}</td>)}
                    <td><a href={`${url}/notes`} className="note-icon" data-status={status}
                      aria-label={`${status} notes: ${topic}`} title={`${status} notes`}><NotebookPen /></a></td>
                  </tr>
                })}</tbody>
              </table>
              <div id={`notes-${i}`}>
                <h2>Module notes</h2>
                <textarea aria-label={`Notes for ${r.title}`} rows={8} maxLength={50000} value={drafts[id(i)] ?? r.body} disabled={busy}
                  placeholder={workplace ? 'Record scenarios, feedback and improvements…' : 'Write your explanations, code, predicted outputs and questions here…'}
                  onChange={e => setDrafts({ ...drafts, [id(i)]: e.target.value })}/>
                <div className="row">
                  <button className="primary" disabled={busy || drafts[id(i)] === undefined} onClick={() => void run(async () => {
                    const saved = await request<Study['notes'][number]>(`javascript/${id(i)}`, { body: drafts[id(i)] })
                    setStudy({ ...study, notes: [...study.notes.filter(n => n.module !== saved.module), saved] })
                    const rest = { ...drafts }
                    delete rest[id(i)]
                    setDrafts(rest)
                  })}>Save notes</button>
                  <span role="status">{drafts[id(i)] !== undefined ? 'Unsaved changes' : r.body ? 'Saved locally' : ''}</span>
                </div>
              </div>
              {warning}
            </div>}
          </section>)}
        </>}
        {tab === '7-day plan' && <>
          <section><h2>{workplace ? 'Practise a workplace scenario' : '3 hours a day'}</h2>
            {!workplace && <p>60 min · Concepts and internal working<br/>45 min · Hands-on coding<br/>45 min · Interview questions and scenarios<br/>30 min · Revision and assessment</p>}
            <details open><summary>Steps for every module</summary><ol>{studySteps.map(step => <li key={step}>{step}</li>)}</ol></details>
          </section>
          {skill !== 'JavaScript' ? results.map((r,i) => <button key={r.title} className="link" onClick={() => goTo(i)}>{number(i)} · {r.title} ({r.done}/{r.topics.length}) <ArrowRight/></button>) : days.map(([focus, topics], d) => <section key={focus}>
            <h2>Day {d+1} · {focus}</h2><p>{topics}</p>
            {d === 0 && <details open><summary>First session</summary><ol>{firstSession.map(s => <li key={s}>{s}</li>)}</ol></details>}
            {results.map((r, i) => r.day === d+1 && <button key={r.title} className="link" onClick={() => goTo(i)}>
              {number(i)} · {r.title} ({r.done}/{r.topics.length}) <ArrowRight />
            </button>)}
          </section>)}
        </>}
        {tab === 'Notes' && <>
          <label className="search"><Search/><input type="search" placeholder="Search modules and notes" aria-label="Search modules and notes" value={query} onChange={e => setQuery(e.target.value)}/></label>
          {!visible.length && !matchingNotes.length && <p>No matching notes or modules.</p>}
          {matchingNotes.map(({ i, j, title, topic, body }) => <section key={link(i,j)}>
            <small>{title} · TOPIC {number(j)} {topicDrafts[link(i,j)] !== undefined && ' · UNSAVED'}</small>
            <h2>{topic}</h2><pre>{body}</pre>
            <a href={`${link(i,j)}/notes`}><NotebookPen />Edit topic notes</a>
          </section>)}
          {visible.map(r => <section key={r.title}>
            <small>MODULE {number(r.i)} {drafts[id(r.i)] !== undefined && ' · UNSAVED'}</small>
            <h2>{r.title}</h2><pre>{drafts[id(r.i)] ?? r.body}</pre>
            <button className="link" onClick={() => goTo(r.i, true)}><NotebookPen />{drafts[id(r.i)] || r.body ? 'Edit notes' : 'Add notes'}</button>
          </section>)}
        </>}
      </>}
    </main>}
  </div>
}

createRoot(document.getElementById('root')!).render(<App />)
