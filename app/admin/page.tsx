'use client'

import { useMemo, useState } from 'react'
import '../app/workspace.css'
import './admin.css'

type ReviewStatus = 'submitted' | 'in_review' | 'changes_requested' | 'approved' | 'rejected'
type ReviewProject = {
  id: string
  title: string
  owner: string
  description: string
  repo: string
  demo: string
  tracker: string
  hours: number
  status: ReviewStatus
  reviewer: string
  shippedAt: string
  devlogs: number
}
const seed: ReviewProject[] = [
  { id: 'P-1042', title: 'Tiny Translator', owner: 'noel.g', description: 'A compact translation model tuned for short messages and slang.', repo: 'https://github.com/example/tiny-translator', demo: 'https://example.com', tracker: 'tiny-translator', hours: 12.4, status: 'submitted', reviewer: '', shippedAt: '2026-12-30T18:24:00Z', devlogs: 5 },
  { id: 'P-1041', title: 'Study Buddy', owner: 'pixelmoss', description: 'A small model that turns class notes into quick practice questions.', repo: 'https://github.com/example/study-buddy', demo: 'https://example.com', tracker: 'study-buddy', hours: 8.2, status: 'in_review', reviewer: 'reviewer-2', shippedAt: '2026-12-29T14:10:00Z', devlogs: 3 },
  { id: 'P-1039', title: 'Local Lens', owner: 'bytecraft', description: 'An image classifier designed to run offline on a laptop.', repo: 'https://github.com/example/local-lens', demo: '', tracker: 'local-lens', hours: 6.7, status: 'changes_requested', reviewer: 'reviewer-1', shippedAt: '2026-12-27T09:30:00Z', devlogs: 2 },
]
const labels: Record<ReviewStatus, string> = { submitted: 'Waiting', in_review: 'In review', changes_requested: 'Changes requested', approved: 'Approved', rejected: 'Rejected' }

export default function AdminPage() {
  const [projects, setProjects] = useState(seed)
  const [filter, setFilter] = useState<'all' | 'submitted' | 'in_review' | 'changes_requested' | 'approved' | 'rejected'>('all')
  const [selectedId, setSelectedId] = useState(seed[0].id)
  const [reviewer, setReviewer] = useState('')
  const [reviewNote, setReviewNote] = useState('')
  const [notice, setNotice] = useState('Preview data only — actions are not connected to a production database.')
  const selected = projects.find(project => project.id === selectedId) ?? null
  const filtered = useMemo(() => filter === 'all' ? projects : projects.filter(project => project.status === filter), [projects, filter])
  const waiting = projects.filter(project => project.status === 'submitted' || project.status === 'in_review').length

  function updateSelected(status: ReviewStatus) {
    if (!selected) return
    if (status !== 'approved' && reviewNote.trim().length < 8) {
      setNotice('Add a short reviewer note before requesting changes or rejecting.')
      return
    }
    setProjects(current => current.map(project => project.id === selected.id ? { ...project, status, reviewer: reviewer || project.reviewer } : project))
    setNotice(`${selected.title}: marked “${labels[status]}” in the admin preview.`)
    setReviewNote('')
  }

  function assignReviewer() {
    if (!selected || !reviewer) return
    setProjects(current => current.map(project => project.id === selected.id ? { ...project, reviewer } : project))
    setNotice(`Review assignment for ${selected.title} transferred to ${reviewer} (preview).`)
  }

  return <main className="workspace admin-workspace">
    <hc-nav sticky logo-href="/">
      <a slot="logo" className="workspace-wordmark" href="/app">Prompted<span>.</span></a>
      <a href="/app">Participant dashboard</a>
      <a href="/">Website</a>
    </hc-nav>
    <div className="admin-frame">
      <aside className="admin-sidebar">
        <div className="sidebar-kicker">PROMPTED STAFF</div>
        <div className="admin-profile"><div className="admin-avatar">P</div><div><strong>Prompted Admin</strong><span>Review team</span></div></div>
        <div className="admin-nav-label">WORK QUEUE</div>
        <button className={filter === 'all' ? 'admin-nav active' : 'admin-nav'} onClick={() => setFilter('all')}>All submissions <span>{projects.length}</span></button>
        <button className={filter === 'submitted' ? 'admin-nav active' : 'admin-nav'} onClick={() => setFilter('submitted')}>Waiting <span>{projects.filter(p => p.status === 'submitted').length}</span></button>
        <button className={filter === 'in_review' ? 'admin-nav active' : 'admin-nav'} onClick={() => setFilter('in_review')}>In review <span>{projects.filter(p => p.status === 'in_review').length}</span></button>
        <button className={filter === 'changes_requested' ? 'admin-nav active' : 'admin-nav'} onClick={() => setFilter('changes_requested')}>Changes requested <span>{projects.filter(p => p.status === 'changes_requested').length}</span></button>
        <div className="admin-nav-label">HISTORY</div>
        <button className={filter === 'approved' ? 'admin-nav active' : 'admin-nav'} onClick={() => setFilter('approved')}>Approved <span>{projects.filter(p => p.status === 'approved').length}</span></button>
        <button className={filter === 'rejected' ? 'admin-nav active' : 'admin-nav'} onClick={() => setFilter('rejected')}>Rejected <span>{projects.filter(p => p.status === 'rejected').length}</span></button>
        <div className="admin-sidebar-note"><span className="preview-label"><span /> Admin preview</span><p>Role protection and review actions need a server-side implementation before launch.</p></div>
      </aside>

      <section className="admin-main">
        <div className="admin-header"><div><div className="eyebrow">STAFF DASHBOARD / REVIEW</div><h1>Submissions</h1><p>Review projects, check their evidence, and keep the queue moving.</p></div><div className="admin-live"><i /> {waiting} waiting</div></div>
        {notice && <div className="notice">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}
        <div className="admin-summary"><div><span>Waiting for review</span><strong>{waiting}</strong></div><div><span>In this queue</span><strong>{filtered.length}</strong></div><div><span>Hours submitted</span><strong>{filtered.reduce((sum, p) => sum + p.hours, 0).toFixed(1)}<small>h</small></strong></div></div>

        <div className="admin-columns">
          <div className="admin-list-column">
            <div className="admin-list-head"><strong>Project queue</strong><span>{filtered.length} projects</span></div>
            <div className="admin-project-list">
              {filtered.map(project => <button key={project.id} className={selectedId === project.id ? 'admin-project selected' : 'admin-project'} onClick={() => setSelectedId(project.id)}>
                <div className="admin-project-top"><span className="admin-project-id">{project.id}</span><span className={`status-pill status-${project.status}`}>{labels[project.status]}</span></div>
                <strong>{project.title}</strong><span className="admin-owner">by @{project.owner}</span><p>{project.description}</p>
                <div className="admin-project-meta"><span>⌁ {project.hours.toFixed(1)}h tracked</span><span>▤ {project.devlogs} devlogs</span></div>
              </button>)}
              {filtered.length === 0 && <div className="admin-no-results">Nothing in this filter.</div>}
            </div>
          </div>

          {selected ? <div className="admin-detail">
            <div className="admin-detail-top"><div><span className="admin-project-id">{selected.id} / SHIP REVIEW</span><h2>{selected.title}</h2><p>Submitted by <strong>@{selected.owner}</strong> · {new Date(selected.shippedAt).toLocaleDateString()}</p></div><span className={`status-pill status-${selected.status}`}>{labels[selected.status]}</span></div>
            <div className="admin-evidence"><div className="admin-evidence-heading"><strong>Project overview</strong><span>Submission evidence</span></div><p>{selected.description}</p><div className="evidence-links"><a href={selected.repo} target="_blank" rel="noreferrer"><span>Repository</span><strong>Open GitHub ↗</strong></a><a href={selected.demo || '#'} target="_blank" rel="noreferrer"><span>Playable demo</span><strong>{selected.demo ? 'Open demo ↗' : 'Not provided'}</strong></a><div><span>Tracker project</span><strong>{selected.tracker}</strong></div></div></div>
            <div className="admin-review-stats"><div><span>Reported hours</span><strong>{selected.hours.toFixed(1)} h</strong><p>Server-fetched snapshot should replace this demo value.</p></div><div><span>Devlogs</span><strong>{selected.devlogs}</strong><p>Check progress evidence and attachments.</p></div></div>
            <div className="admin-assignment"><div><strong>Reviewer assignment</strong><p>Assign or transfer this submission to a reviewer.</p></div><div className="assignment-controls"><select value={reviewer || selected.reviewer} onChange={event => setReviewer(event.target.value)}><option value="">Unassigned</option><option value="reviewer-1">Reviewer 1</option><option value="reviewer-2">Reviewer 2</option><option value="reviewer-3">Reviewer 3</option><option value="admin">Admin</option></select><button className="button button-secondary" onClick={assignReviewer} disabled={!reviewer}>Transfer</button></div></div>
            <div className="admin-decision"><label>Review note<textarea rows={3} value={reviewNote} onChange={event => setReviewNote(event.target.value)} placeholder="Write feedback for the participant. Required for changes requested or rejection." /></label><div className="admin-decision-buttons"><button className="button button-secondary" onClick={() => updateSelected('rejected')}>Reject</button><button className="button button-secondary" onClick={() => updateSelected('changes_requested')}>Request changes</button><button className="button button-primary" onClick={() => updateSelected('approved')}>Approve project →</button></div><p>Demo actions update only the local preview. Approval and credit ledger must run atomically on the server.</p></div>
          </div> : <div className="admin-detail admin-select-prompt">Select a project to inspect its submission.</div>}
        </div>
      </section>
    </div>
    <hc-footer logo-href="/"><a slot="logo" className="workspace-wordmark" href="/app">Prompted<span>.</span></a><span slot="about">A Hack Club YSWS for building small AI models.</span><span slot="legal">Made with Hack Club.</span><hc-footer-column heading="Explore"><a href="/app">Dashboard</a><a href="/">Website</a></hc-footer-column></hc-footer>
  </main>
}
