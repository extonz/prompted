'use client'

import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './workspace.css'

type ProjectStatus = 'active' | 'submitted' | 'in_review' | 'changes_requested' | 'approved'
type Devlog = { id: string; title: string; body: string; date: string }
type Project = {
  id: string
  name: string
  description: string
  repo: string
  demo: string
  tracker: string
  hours: number
  status: ProjectStatus
  devlogs: Devlog[]
  createdAt: string
}

const statusLabels: Record<ProjectStatus, string> = {
  active: 'In progress',
  submitted: 'Shipped',
  in_review: 'In review',
  changes_requested: 'Changes requested',
  approved: 'Approved',
}

const initialProjects: Project[] = []

export default function WorkspacePage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [ready, setReady] = useState(false)
  const [view, setView] = useState<'home' | 'reviews'>('home')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [devlogOpen, setDevlogOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [form, setForm] = useState({ name: '', description: '', repo: '', demo: '', tracker: '' })
  const [log, setLog] = useState({ title: '', body: '' })

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('prompted-workspace-projects')
      if (saved) setProjects(JSON.parse(saved) as Project[])
    } catch {
      // Ignore invalid local demo data and start with an empty workspace.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) window.localStorage.setItem('prompted-workspace-projects', JSON.stringify(projects))
  }, [projects, ready])

  const selected = useMemo(() => projects.find(project => project.id === selectedId) ?? null, [projects, selectedId])
  const reviewProjects = projects.filter(project => project.status === 'submitted' || project.status === 'in_review')
  const totalHours = projects.reduce((sum, project) => sum + project.hours, 0)

  function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const project: Project = {
      ...form,
      id: crypto.randomUUID(),
      hours: 0,
      status: 'active',
      devlogs: [],
      createdAt: new Date().toISOString(),
    }
    setProjects(current => [project, ...current])
    setSelectedId(project.id)
    setCreating(false)
    setForm({ name: '', description: '', repo: '', demo: '', tracker: '' })
    setNotice('Project created. Your workspace is ready.')
  }

  function addDevlog(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selected) return
    const entry: Devlog = { id: crypto.randomUUID(), ...log, date: new Date().toISOString() }
    setProjects(current => current.map(project => project.id === selected.id ? { ...project, devlogs: [entry, ...project.devlogs] } : project))
    setLog({ title: '', body: '' })
    setDevlogOpen(false)
    setNotice('Devlog added.')
  }

  function shipProject() {
    if (!selected) return
    setProjects(current => current.map(project => project.id === selected.id ? { ...project, status: 'submitted' } : project))
    setNotice('Project marked as shipped in this preview.')
  }

  return (
    <main className="workspace">
      <hc-nav sticky logo-href="/">
        <a slot="logo" className="workspace-wordmark" href="/app">Prompted<span>.</span></a>
        <a href="/">Website</a>
        <a href="/learn">How it works</a>
        <a href="/admin">Admin preview</a>
      </hc-nav>

      <div className="workspace-frame">
        <aside className="workspace-sidebar">
          <div className="sidebar-kicker">YOUR WORKSPACE</div>
          <button className={view === 'home' && !selected ? 'side-link active' : 'side-link'} onClick={() => { setView('home'); setSelectedId(null) }}>
            <span className="side-symbol">⌂</span> Overview
          </button>
          <button className={view === 'reviews' ? 'side-link active' : 'side-link'} onClick={() => { setView('reviews'); setSelectedId(null) }}>
            <span className="side-symbol">▤</span> Review queue <span className="side-count">{reviewProjects.length}</span>
          </button>
          <div className="sidebar-bottom">
            <div className="preview-label"><span /> Preview environment</div>
            <p>This workspace is a frontend preview. Your projects are saved in this browser only.</p>
          </div>
        </aside>

        <section className="workspace-content">
          {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}

          {selected ? (
            <div className="project-view">
              <button className="back-button" onClick={() => setSelectedId(null)}>← All projects</button>
              <div className="project-heading">
                <div>
                  <div className="eyebrow">PROJECT WORKSPACE</div>
                  <h1>{selected.name}</h1>
                  <p>{selected.description}</p>
                </div>
                <span className={`status-pill status-${selected.status}`}>{statusLabels[selected.status]}</span>
              </div>

              <div className="project-stats">
                <div className="stat-card"><span>Tracked time</span><strong>{selected.hours.toFixed(1)} <small>hrs</small></strong><p>Synced from your tracker</p></div>
                <div className="stat-card"><span>Devlogs</span><strong>{selected.devlogs.length}</strong><p>Updates shared with reviewers</p></div>
                <div className="stat-card"><span>Project status</span><strong className="stat-status">{statusLabels[selected.status]}</strong><p>Keep building and documenting</p></div>
              </div>

              <div className="section-heading">
                <div><div className="eyebrow">KEEP THE MOMENTUM</div><h2>Project updates</h2></div>
                <button className="button button-secondary" onClick={() => setDevlogOpen(true)}>＋ Add devlog</button>
              </div>
              <div className="devlog-list">
                {selected.devlogs.length === 0 ? (
                  <div className="small-empty"><strong>No devlogs yet.</strong><p>Share what you’ve been working on, what changed, or what you learned.</p></div>
                ) : selected.devlogs.map(entry => (
                  <article className="devlog-card" key={entry.id}>
                    <div className="devlog-date">{new Date(entry.date).toLocaleDateString()}</div>
                    <h3>{entry.title}</h3><p>{entry.body}</p>
                  </article>
                ))}
              </div>

              <div className="project-links">
                <div><span>Repository</span><a href={selected.repo || '#'} target="_blank" rel="noreferrer">{selected.repo || 'Not added yet'}</a></div>
                <div><span>Live demo</span><a href={selected.demo || '#'} target="_blank" rel="noreferrer">{selected.demo || 'Not added yet'}</a></div>
                <div><span>Time tracking</span><strong>{selected.tracker || 'Not connected'}</strong></div>
              </div>

              <div className="ship-panel">
                <div><div className="eyebrow">READY TO SHOW THE WORLD?</div><h2>Ship your project</h2><p>When you ship, Prompted captures a snapshot of your project and tracked time for review.</p></div>
                <button className="button button-primary" disabled={selected.status !== 'active'} onClick={shipProject}>{selected.status === 'active' ? 'Ship project →' : 'Already shipped'}</button>
              </div>
            </div>
          ) : view === 'reviews' ? (
            <div>
              <div className="page-topline"><div><div className="eyebrow">PROMPTED TEAM</div><h1>Review queue</h1><p>Projects waiting for a first look.</p></div><span className="queue-count">{reviewProjects.length} waiting</span></div>
              {reviewProjects.length === 0 ? <div className="empty-panel compact-empty"><div className="empty-mark">✓</div><h2>All caught up.</h2><p>There are no projects waiting for review right now.</p></div> :
                <div className="project-list">{reviewProjects.map(project => <button className="project-row" key={project.id} onClick={() => { setView('home'); setSelectedId(project.id) }}><div className="project-avatar">{project.name.slice(0, 1).toUpperCase()}</div><div className="project-row-copy"><strong>{project.name}</strong><span>{project.description}</span></div><span className={`status-pill status-${project.status}`}>{statusLabels[project.status]}</span><span className="row-arrow">→</span></button>)}</div>
              }
            </div>
          ) : (
            <div>
              <div className="page-topline">
                <div><div className="eyebrow">A HACK CLUB YSWS</div><h1>Your projects</h1><p>A little progress every day adds up to something great.</p></div>
                <button className="button button-primary create-top" onClick={() => setCreating(true)}>＋ Create project</button>
              </div>
              <div className="overview-stats">
                <div><span>Projects</span><strong>{projects.length}</strong></div>
                <div><span>Hours tracked</span><strong>{totalHours.toFixed(1)}</strong></div>
                <div><span>Shipped</span><strong>{projects.filter(project => project.status !== 'active').length}</strong></div>
              </div>
              {projects.length === 0 ? (
                <div className="empty-panel">
                  <div className="empty-art"><span className="art-spark">✳</span><span className="art-window"><i /><i /><i /><b>your next big idea</b><em>•••</em></span><span className="art-star">✳</span></div>
                  <div className="eyebrow">NOTHING ON THE BENCH. YET.</div>
                  <h2>Hey! Parece que no estas cocinando nada...</h2>
                  <p>Every good project starts somewhere. Create one, connect your time tracker, and get building.</p>
                  <button className="button button-primary" onClick={() => setCreating(true)}>Create Project <span>→</span></button>
                </div>
              ) : (
                <div className="project-list">{projects.map(project => <button className="project-row" key={project.id} onClick={() => setSelectedId(project.id)}><div className="project-avatar">{project.name.slice(0, 1).toUpperCase()}</div><div className="project-row-copy"><strong>{project.name}</strong><span>{project.description}</span></div><span className="project-hours">{project.hours.toFixed(1)} hrs</span><span className={`status-pill status-${project.status}`}>{statusLabels[project.status]}</span><span className="row-arrow">→</span></button>)}</div>
              )}
            </div>
          )}
        </section>
      </div>

      <hc-footer logo-href="/">
        <a slot="logo" className="workspace-wordmark" href="/app">Prompted<span>.</span></a>
        <span slot="about">A Hack Club YSWS for building small AI models.</span>
        <span slot="legal">Made with Hack Club.</span>
        <hc-footer-column heading="Explore"><a href="/">Website</a><a href="/learn">How it works</a></hc-footer-column>
      </hc-footer>

      {creating && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setCreating(false) }}>
        <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="create-title">
          <button className="modal-close" onClick={() => setCreating(false)} aria-label="Close">×</button>
          <div className="eyebrow">LET'S GET BUILDING</div><h2 id="create-title">Create a project</h2><p className="modal-intro">Give your idea a home. You can fill in the details as you go.</p>
          <form onSubmit={createProject} className="project-form">
            <label>Project name<input required maxLength={70} placeholder="e.g. Tiny Translator" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></label>
            <label>What are you making?<textarea required rows={3} maxLength={500} placeholder="Tell us what your project does and why you're building it." value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} /></label>
            <div className="form-two"><label>GitHub repository<input type="url" placeholder="https://github.com/..." value={form.repo} onChange={event => setForm({ ...form, repo: event.target.value })} /></label><label>Demo link<input type="url" placeholder="https://..." value={form.demo} onChange={event => setForm({ ...form, demo: event.target.value })} /></label></div>
            <div className="tracker-box"><div className="tracker-icon">⌁</div><div><strong>Link Hackatime project</strong><p>Connect a project to bring your build time into Prompted. Kairos sync will be enabled once your account is connected.</p><select value={form.tracker} onChange={event => setForm({ ...form, tracker: event.target.value })}><option value="">Choose later</option><option value="Hackatime · pending connection">Hackatime (connection pending)</option><option value="Kairos · pending connection">Kairos (connection pending)</option></select></div></div>
            <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setCreating(false)}>Cancel</button><button type="submit" className="button button-primary">Create project →</button></div>
          </form>
        </section>
      </div>}

      {devlogOpen && selected && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setDevlogOpen(false) }}>
        <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="devlog-title">
          <button className="modal-close" onClick={() => setDevlogOpen(false)} aria-label="Close">×</button>
          <div className="eyebrow">SHOW YOUR PROCESS</div><h2 id="devlog-title">New devlog</h2><p className="modal-intro">A quick update on what happened since last time.</p>
          <form onSubmit={addDevlog} className="project-form">
            <label>Title<input required maxLength={100} placeholder="What did you work on?" value={log.title} onChange={event => setLog({ ...log, title: event.target.value })} /></label>
            <label>Update<textarea required rows={5} maxLength={2000} placeholder="What changed? What did you learn? What's next?" value={log.body} onChange={event => setLog({ ...log, body: event.target.value })} /></label>
            <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setDevlogOpen(false)}>Cancel</button><button type="submit" className="button button-primary">Publish devlog →</button></div>
          </form>
        </section>
      </div>}
    </main>
  )
}
