'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './workspace.css'

type Project = {
  id: string; title: string; description: string; repo_url: string | null
  demo_url: string | null; status: string; created_at: string; updated_at?: string
}
type Log = { id: string; title: string; body: string; created_at: string }
type Feedback = { id: string; verdict: string; note: string; created_at: string }
type User = { display_name: string; role: string }
type ProjectForm = { title: string; description: string; repo_url: string; demo_url: string }

const labels: Record<string, string> = {
  draft: 'In progress', submitted: 'Shipped', in_review: 'Under review',
  changes_requested: 'Needs a little work', approved: 'Approved', rejected: 'Not approved'
}
const emptyForm: ProjectForm = { title: '', description: '', repo_url: '', demo_url: '' }

async function readJson(response: Response) {
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Something went wrong. Try again?')
  return data
}

export default function WorkspacePage() {
  const [user, setUser] = useState<User | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [logs, setLogs] = useState<Log[]>([])
  const [feedback, setFeedback] = useState<Feedback[]>([])
  const [loading, setLoading] = useState(true)
  const [detailLoading, setDetailLoading] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [modal, setModal] = useState<'create' | 'edit' | null>(null)
  const [writing, setWriting] = useState(false)
  const [form, setForm] = useState<ProjectForm>(emptyForm)
  const [log, setLog] = useState({ title: '', body: '' })

  const selected = useMemo(() => projects.find(project => project.id === selectedId) || null, [projects, selectedId])
  const editable = selected ? ['draft', 'changes_requested'].includes(selected.status) : false

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const me = await readJson(await fetch('/api/me', { cache: 'no-store' }))
      if (!me.user) {
        setUser(null)
        setProjects([])
        return
      }
      setUser(me.user)
      const result = await readJson(await fetch('/api/projects', { cache: 'no-store' }))
      setProjects(result.projects || [])
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load your workspace.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { void load() }, [load])

  useEffect(() => {
    if (!selectedId) {
      setLogs([])
      setFeedback([])
      return
    }
    let cancelled = false
    setDetailLoading(true)
    Promise.all([
      fetch('/api/projects/' + selectedId + '/devlogs', { cache: 'no-store' }),
      fetch('/api/projects/' + selectedId + '/feedback', { cache: 'no-store' })
    ]).then(async ([logsResponse, feedbackResponse]) => {
      const [logsData, feedbackData] = await Promise.all([readJson(logsResponse), readJson(feedbackResponse)])
      if (cancelled) return
      setLogs(logsData.devlogs || [])
      setFeedback(feedbackData.feedback || [])
    }).catch(cause => {
      if (!cancelled) setError(cause instanceof Error ? cause.message : 'Could not load the project details.')
    }).finally(() => {
      if (!cancelled) setDetailLoading(false)
    })
    return () => { cancelled = true }
  }, [selectedId])

  function openCreate() {
    setForm(emptyForm)
    setModal('create')
  }

  function openEdit() {
    if (!selected) return
    setForm({
      title: selected.title,
      description: selected.description || '',
      repo_url: selected.repo_url || '',
      demo_url: selected.demo_url || ''
    })
    setModal('edit')
  }

  async function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (modal === 'edit' && selected) {
        const data = await readJson(await fetch('/api/projects/' + selected.id, {
          method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form)
        }))
        setProjects(current => current.map(project => project.id === selected.id ? { ...project, ...data.project } : project))
        setNotice('Saved. Your project is up to date.')
      } else {
        const data = await readJson(await fetch('/api/projects', {
          method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form)
        }))
        setProjects(current => [data.project, ...current])
        setSelectedId(data.project.id)
        setNotice('New project. Let’s go.')
      }
      setModal(null)
      setForm(emptyForm)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save your project.')
    } finally {
      setBusy(false)
    }
  }

  async function shipProject() {
    if (!selected) return
    setBusy(true)
    setError('')
    try {
      await readJson(await fetch('/api/projects/' + selected.id + '/ship', { method: 'POST' }))
      setProjects(current => current.map(project => project.id === selected.id ? { ...project, status: 'submitted' } : project))
      setNotice('YOOO. Your project is in the review queue.')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not ship your project.')
    } finally {
      setBusy(false)
    }
  }

  async function createLog(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selected) return
    setBusy(true)
    setError('')
    try {
      const data = await readJson(await fetch('/api/projects/' + selected.id + '/devlogs', {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(log)
      }))
      setLogs(current => [data.devlog, ...current])
      setWriting(false)
      setLog({ title: '', body: '' })
      setNotice('Devlog posted. Nice.')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not post that devlog.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="workspace">
      <hc-nav sticky logo-href="/">
        <a slot="logo" className="workspace-wordmark" href="/app">Prompted<span>.</span></a>
        <a href="/learn">How it works</a>
        {user && ['admin', 'reviewer'].includes(user.role) ? <a href="/admin">Review queue</a> : null}
        {user ? <form action="/auth/signout" method="post"><button className="nav-signout">Sign out</button></form> : <a href="/">Home</a>}
      </hc-nav>

      <div className="workspace-frame">
        <aside className="workspace-sidebar">
          <div className="sidebar-kicker">YOUR WORKSPACE</div>
          <div className="member-card">
            <div className="member-avatar">{user?.display_name?.[0]?.toUpperCase() || 'P'}</div>
            <div><strong>{user?.display_name || 'Prompted maker'}</strong><span>Making things, one experiment at a time.</span></div>
          </div>
          <div className="sidebar-kicker">YOUR PROJECTS <span className="side-count">{projects.length}</span></div>
          <button className={!selected ? 'side-link active' : 'side-link'} onClick={() => setSelectedId(null)}>
            <span className="side-link-title">All projects</span><span className="side-count">{projects.length}</span>
          </button>
          {projects.map(project => (
            <button key={project.id} className={selectedId === project.id ? 'side-link active' : 'side-link'} onClick={() => setSelectedId(project.id)}>
              <span className="side-link-title">{project.title}</span>
            </button>
          ))}
          <div className="sidebar-bottom">
            <span className="preview-label"><span /> Your data, for real</span>
            <p>Projects, devlogs and review notes are saved to your Prompted account.</p>
          </div>
        </aside>

        <section className="workspace-content">
          {error ? <div className="notice notice-error" role="alert">{error}<button onClick={() => setError('')} aria-label="Dismiss">×</button></div> : null}
          {notice ? <div className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div> : null}

          {loading ? <div className="loading-panel">Getting your stuff…</div> : !user ? (
            <div className="auth-panel">
              <p className="eyebrow">HEY, MAKER</p>
              <h1>Your next project starts here.</h1>
              <p>Sign in with Hack Club to start a project, post little updates as you build, and ship it when you’re ready.</p>
              <a className="button button-primary" href="/auth/hackclub">Sign in with Hack Club <span aria-hidden="true">→</span></a>
              <p className="auth-footnote">If sign-in isn’t working yet, Hack Club Auth still needs to be connected by the Prompted team.</p>
            </div>
          ) : selected ? (
            <>
              <button className="back-button" onClick={() => setSelectedId(null)}>← All projects</button>
              <div className="project-heading">
                <div>
                  <p className="eyebrow">YOUR PROJECT</p>
                  <h1>{selected.title}</h1>
                  <p>{selected.description || 'No description yet. Add a few words about what you’re making.'}</p>
                </div>
                <span className={'status-pill status-' + selected.status}>{labels[selected.status] || selected.status}</span>
              </div>

              <div className="project-links">
                <div><span>Repository</span>{selected.repo_url ? <a href={selected.repo_url} target="_blank" rel="noreferrer">Open GitHub ↗</a> : <strong>Not added yet</strong>}</div>
                <div><span>Live demo</span>{selected.demo_url ? <a href={selected.demo_url} target="_blank" rel="noreferrer">Open demo ↗</a> : <strong>Not added yet</strong>}</div>
                <div><span>Started</span><strong>{new Date(selected.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</strong></div>
              </div>
              <p className="tracker-note">Time tracking isn’t connected yet, so we won’t show made-up hours. Your project and build updates are saved for real.</p>

              {editable ? (
                <div className="project-actions">
                  <button className="button button-secondary" onClick={openEdit}>Edit project</button>
                  <button className="button button-secondary" onClick={() => setWriting(value => !value)}>{writing ? 'Close devlog' : 'Write a devlog'}</button>
                </div>
              ) : null}

              {['draft', 'changes_requested'].includes(selected.status) ? (
                <div className="ship-panel">
                  <div><p className="eyebrow">WHEN YOU’RE READY</p><h2>Think it’s ship shape?</h2><p>Add your GitHub repo, give the team a peek at what you’ve built, and send it in. You can keep tinkering until then.</p></div>
                  <button className="button button-primary" disabled={busy || !selected.repo_url} onClick={shipProject}>Ship this project →</button>
                </div>
              ) : null}

              {feedback.length ? (
                <section className="feedback-panel">
                  <p className="eyebrow">FROM THE REVIEW TEAM</p><h2>Some notes for you</h2>
                  {feedback.map(item => (
                    <article className="feedback-entry" key={item.id}>
                      <span>{labels[item.verdict] || item.verdict} · {new Date(item.created_at).toLocaleDateString('en-US')}</span>
                      <p>{item.note}</p>
                    </article>
                  ))}
                </section>
              ) : null}

              <div className="section-heading">
                <div><p className="eyebrow">THE PROCESS</p><h2>Build log</h2></div>
                {editable ? <button className="button button-secondary" onClick={() => setWriting(value => !value)}>{writing ? 'Never mind' : 'Add an update +'}</button> : null}
              </div>

              {writing ? (
                <form className="inline-form" onSubmit={createLog}>
                  <h3>What have you been up to?</h3>
                  <label>Give this update a title<input required minLength={3} maxLength={120} value={log.title} onChange={event => setLog({ ...log, title: event.target.value })} placeholder="Got the training loop working" /></label>
                  <label>Tell us a little more<textarea required minLength={10} maxLength={4000} rows={4} value={log.body} onChange={event => setLog({ ...log, body: event.target.value })} placeholder="What did you try? What worked? What was weird?" /></label>
                  <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setWriting(false)}>Cancel</button><button className="button button-primary" disabled={busy}>Post update →</button></div>
                </form>
              ) : null}

              <div className="devlog-list">
                {detailLoading ? <div className="small-empty">Loading the latest updates…</div> : logs.length ? logs.map(item => (
                  <article className="devlog-card" key={item.id}>
                    <span className="devlog-date">{new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <h3>{item.title}</h3><p>{item.body}</p>
                  </article>
                )) : <div className="small-empty"><strong>No updates yet.</strong><p>Share what you’ve tried, what changed, or what you learned. Tiny updates count.</p></div>}
              </div>
            </>
          ) : (
            <>
              <div className="page-topline">
                <div><p className="eyebrow">HEY, {user.display_name.toUpperCase()}</p><h1>What are you making?</h1><p>Your little corner of Prompted. Keep track of your projects, share the messy middle, and ship when it’s ready.</p></div>
                <button className="button button-primary create-top" onClick={openCreate}>New project +</button>
              </div>
              <div className="overview-stats">
                <div><span>Projects</span><strong>{projects.length}</strong></div>
                <div><span>In progress</span><strong>{projects.filter(project => ['draft', 'changes_requested'].includes(project.status)).length}</strong></div>
                <div><span>Shipped</span><strong>{projects.filter(project => project.status !== 'draft').length}</strong></div>
              </div>
              <p className="tracker-note overview-tracker-note">Time tracking isn’t connected yet. We’ll show hours here once there’s a real source to verify them.</p>
              {projects.length ? (
                <div className="project-list">
                  {projects.map(project => (
                    <button className="project-row" key={project.id} onClick={() => setSelectedId(project.id)}>
                      <span className="project-avatar">{project.title[0]?.toUpperCase()}</span>
                      <span className="project-row-copy"><strong>{project.title}</strong><span>{project.description || 'A work in progress.'}</span></span>
                      <span className={'status-pill status-' + project.status}>{labels[project.status] || project.status}</span>
                      <span className="row-arrow">→</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="empty-panel">
                  <p className="eyebrow">NOTHING HERE. YET.</p>
                  <h2>Uh oh. No projects on the board.</h2>
                  <p>Got a tiny model idea? A weird experiment? Something you want to teach a computer? Start there. It doesn’t need to be perfect.</p>
                  <button className="button button-primary" onClick={openCreate}>Start your first project →</button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {modal ? (
        <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget && !busy) setModal(null) }}>
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="project-form-title">
            <button className="modal-close" onClick={() => setModal(null)} aria-label="Close" disabled={busy}>×</button>
            <p className="eyebrow">{modal === 'edit' ? 'MAKE A CHANGE' : 'NEW PROJECT'}</p>
            <h2 id="project-form-title">{modal === 'edit' ? 'Tweak the details.' : 'Let’s get this thing started.'}</h2>
            <p className="modal-intro">{modal === 'edit' ? 'Update the details the team sees when they review your work.' : 'You can change these details later. Just get the idea out of your head and onto the page.'}</p>
            <form className="project-form" onSubmit={saveProject}>
              <label>Project name<input required minLength={2} maxLength={100} value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} placeholder="A name people will remember" /></label>
              <label>What are you building?<textarea rows={4} maxLength={3000} value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} placeholder="A couple of sentences is plenty." /></label>
              <label>GitHub repository<input type="url" value={form.repo_url} onChange={event => setForm({ ...form, repo_url: event.target.value })} placeholder="https://github.com/you/project" /><span className="form-hint">Add a repository before you ship. You can start with an idea and add the link later.</span></label>
              <label>Live demo <span className="form-hint">Optional</span><input type="url" value={form.demo_url} onChange={event => setForm({ ...form, demo_url: event.target.value })} placeholder="https://your-project.com" /></label>
              <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setModal(null)} disabled={busy}>Cancel</button><button className="button button-primary" disabled={busy}>{busy ? 'Saving…' : modal === 'edit' ? 'Save changes →' : 'Create project →'}</button></div>
            </form>
          </section>
        </div>
      ) : null}

      <hc-footer logo-href="/"><a slot="logo" className="workspace-wordmark" href="/app">Prompted<span>.</span></a><span slot="about">A tiny place to build something clever.</span><span slot="legal">Made with Hack Club.</span></hc-footer>
    </main>
  )
}
