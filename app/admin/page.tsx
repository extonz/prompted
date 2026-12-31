'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import '../app/workspace.css'
import './admin.css'

type Reviewer = { id: string; display_name: string }
type Log = { id: string; title: string; body: string; created_at: string }
type Activity = { id: string; kind: string; details: Record<string, unknown>; created_at: string }
type Submission = {
  id: string; title: string; description: string; repo_url: string | null; demo_url: string | null
  status: string; shipped_at: string | null; devlog_count: number; devlogs: Log[]; events: Activity[]
  owner: { display_name: string } | null; reviewers: Reviewer[]
}
const labels: Record<string, string> = {
  submitted: 'Shipped', in_review: 'Under review', changes_requested: 'Needs changes',
  approved: 'Approved', rejected: 'Not approved'
}
const filters = ['submitted', 'in_review', 'changes_requested', 'approved', 'rejected', 'all']

async function readJson(response: Response) {
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Could not finish that action.')
  return data
}

export default function AdminPage() {
  const [items, setItems] = useState<Submission[]>([])
  const [reviewers, setReviewers] = useState<Reviewer[]>([])
  const [canAssign, setCanAssign] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [filter, setFilter] = useState('submitted')
  const [reviewerId, setReviewerId] = useState('')
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const selected = useMemo(() => items.find(project => project.id === selectedId) || null, [items, selectedId])
  const filtered = useMemo(() => items.filter(project => filter === 'all' ? project.status !== 'draft' : project.status === filter), [items, filter])
  const waiting = items.filter(project => ['submitted', 'in_review', 'changes_requested'].includes(project.status)).length

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await readJson(await fetch('/api/admin/submissions', { cache: 'no-store' }))
      setItems(data.submissions || [])
      setReviewers(data.reviewers || [])
      setCanAssign(Boolean(data.can_assign))
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load the review queue.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { void load() }, [load])

  useEffect(() => {
    if (!selected) {
      setReviewerId('')
      setNote('')
      return
    }
    setReviewerId(selected.reviewers[0]?.id || '')
    setNote('')
  }, [selectedId])

  async function assign() {
    if (!selected) return
    setBusy(true)
    setError('')
    try {
      await readJson(await fetch('/api/admin/submissions/' + selected.id + '/assignment', {
        method: 'PUT', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ reviewer_id: reviewerId || null })
      }))
      setNotice('Reviewer assignment saved.')
      await load()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save that assignment.')
    } finally {
      setBusy(false)
    }
  }

  async function decide(verdict: 'approved' | 'changes_requested' | 'rejected') {
    if (!selected) return
    setBusy(true)
    setError('')
    try {
      await readJson(await fetch('/api/admin/submissions/' + selected.id + '/review', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ verdict, note })
      }))
      setNotice(verdict === 'approved' ? 'Approved. That decision is saved.' : verdict === 'changes_requested' ? 'Changes requested. The maker will see your note.' : 'Decision saved.')
      setNote('')
      await load()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not save the review.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="workspace admin-workspace">
      <hc-nav sticky logo-href="/">
        <a slot="logo" className="workspace-wordmark" href="/app">Prompted<span>.</span></a>
        <a href="/app">Maker workspace</a><a href="/">Website</a>
        <form action="/auth/signout" method="post"><button className="nav-signout">Sign out</button></form>
      </hc-nav>

      <div className="admin-frame">
        <aside className="admin-sidebar">
          <div className="sidebar-kicker">PROMPTED TEAM</div>
          <div className="admin-profile"><div className="admin-avatar">P</div><div><strong>Review desk</strong><span>Submissions & feedback</span></div></div>
          <div className="admin-nav-label">THE QUEUE</div>
          {filters.map(key => (
            <button key={key} className={filter === key ? 'admin-nav active' : 'admin-nav'} onClick={() => { setFilter(key); setSelectedId(null) }}>
              {key === 'all' ? 'Everything shipped' : labels[key]}
              <span>{key === 'all' ? items.filter(project => project.status !== 'draft').length : items.filter(project => project.status === key).length}</span>
            </button>
          ))}
          <div className="admin-sidebar-note"><span className="preview-label"><span /> Live records</span><p>This queue reads real Prompted projects. Reviews and assignments are saved to Supabase.</p></div>
        </aside>

        <section className="admin-main">
          <header className="admin-header">
            <div><p className="eyebrow">THE PEOPLE BEHIND THE PROJECTS</p><h1>Review desk</h1><p>Take a look at what people have been building. Leave useful notes, ask for another pass, or give it the green light.</p></div>
            <div className="admin-header-actions"><div className="admin-live">{waiting} waiting on the team</div><button className="button button-secondary" onClick={() => void load()} disabled={loading}>Refresh</button></div>
          </header>

          {error ? <div className="notice notice-error" role="alert">{error}<button onClick={() => setError('')} aria-label="Dismiss">×</button></div> : null}
          {notice ? <div className="notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div> : null}

          {loading ? <div className="loading-panel">Getting the queue…</div> : (
            <div className="admin-columns">
              <div className="admin-list-column">
                <div className="admin-list-head"><strong>{filter === 'all' ? 'Everything shipped' : labels[filter]}</strong><span>{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</span></div>
                <div className="admin-project-list">
                  {filtered.map(project => (
                    <button key={project.id} className={selectedId === project.id ? 'admin-project selected' : 'admin-project'} onClick={() => setSelectedId(project.id)}>
                      <div className="admin-project-top"><span className="admin-project-id">/{project.id.slice(0, 8)}</span><span className={'status-pill status-' + project.status}>{labels[project.status] || project.status}</span></div>
                      <strong>{project.title}</strong>
                      <span className="admin-owner">by {project.owner?.display_name || 'A Prompted maker'}</span>
                      <p>{project.description || 'No description added.'}</p>
                      <div className="admin-project-meta"><span>{project.devlog_count} {project.devlog_count === 1 ? 'update' : 'updates'}</span><span>{project.shipped_at ? new Date(project.shipped_at).toLocaleDateString('en-US') : 'Not shipped yet'}</span></div>
                    </button>
                  ))}
                  {!filtered.length ? <div className="admin-no-results">{items.length ? 'Nothing in this part of the queue. All caught up?' : 'No submissions yet. When someone ships a project, it’ll show up here.'}</div> : null}
                </div>
              </div>

              {selected ? (
                <div className="admin-detail">
                  <div className="admin-detail-top">
                    <div><span className="admin-project-id">PROJECT / {selected.id.slice(0, 8)}</span><h2>{selected.title}</h2><p>Made by <strong>{selected.owner?.display_name || 'A Prompted maker'}</strong> · {selected.shipped_at ? new Date(selected.shipped_at).toLocaleString('en-US') : 'Ship date unavailable'}</p></div>
                    <span className={'status-pill status-' + selected.status}>{labels[selected.status] || selected.status}</span>
                  </div>

                  <section className="admin-evidence">
                    <div className="admin-evidence-heading"><strong>What they made</strong><span>From the maker</span></div>
                    <p>{selected.description || 'No project description yet.'}</p>
                    <div className="evidence-links">
                      <div><span>Repository</span>{selected.repo_url ? <a href={selected.repo_url} target="_blank" rel="noreferrer"><strong>Open GitHub ↗</strong></a> : <strong>Not added</strong>}</div>
                      <div><span>Live demo</span>{selected.demo_url ? <a href={selected.demo_url} target="_blank" rel="noreferrer"><strong>Open demo ↗</strong></a> : <strong>Not added</strong>}</div>
                      <div><span>Build updates</span><strong>{selected.devlog_count}</strong></div>
                    </div>
                  </section>

                  <section className="admin-devlogs">
                    <div className="admin-evidence-heading"><strong>Along the way</strong><span>{selected.devlogs?.length || 0} updates</span></div>
                    {selected.devlogs?.length ? selected.devlogs.map(entry => (
                      <article className="devlog-card" key={entry.id}><span className="devlog-date">{new Date(entry.created_at).toLocaleDateString('en-US')}</span><h3>{entry.title}</h3><p>{entry.body}</p></article>
                    )) : <div className="small-empty">No build updates from this maker yet.</div>}
                  </section>

                  {selected.events?.length ? (
                    <section className="admin-event-list">
                      <h3>Project history</h3>
                      {selected.events.map(event => (
                        <article className="admin-event" key={event.id}>
                          <span>{event.kind.replace(/_/g, ' ')} · {new Date(event.created_at).toLocaleString('en-US')}</span>
                          {typeof event.details.note === 'string' ? <p>{event.details.note}</p> : null}
                        </article>
                      ))}
                    </section>
                  ) : null}

                  {canAssign ? (
                    <section className="admin-assignment">
                      <div><strong>Who’s taking a look?</strong><p>Assign a reviewer. This is saved to the project.</p></div>
                      <div className="assignment-controls">
                        <select value={reviewerId} onChange={event => setReviewerId(event.target.value)} aria-label="Assign reviewer">
                          <option value="">No reviewer assigned</option>
                          {reviewers.map(person => <option key={person.id} value={person.id}>{person.display_name}</option>)}
                        </select>
                        <button className="button button-secondary" disabled={busy} onClick={assign}>Save</button>
                      </div>
                    </section>
                  ) : null}

                  {['submitted', 'in_review', 'changes_requested'].includes(selected.status) ? (
                    <section className="admin-decision">
                      <label>Your note for the maker<textarea rows={4} minLength={8} maxLength={3000} value={note} onChange={event => setNote(event.target.value)} placeholder="What’s working? What should they try next? Be specific and kind." /></label>
                      <div className="admin-decision-buttons">
                        <button className="button button-secondary" disabled={busy || note.trim().length < 8} onClick={() => void decide('rejected')}>Not approved</button>
                        <button className="button button-secondary" disabled={busy || note.trim().length < 8} onClick={() => void decide('changes_requested')}>Ask for changes</button>
                        <button className="button button-primary" disabled={busy || note.trim().length < 8} onClick={() => void decide('approved')}>{busy ? 'Saving…' : 'Approve →'}</button>
                      </div>
                      <p>Your decision and note are saved together. Rewards are not calculated here; the program’s reward rules still need to be finalized.</p>
                    </section>
                  ) : <div className="admin-readonly-note">This project already has a review decision.</div>}
                </div>
              ) : <div className="admin-detail admin-select-prompt">{filtered.length ? 'Pick a project to see what the maker has been working on.' : 'The queue is quiet. Nothing to review right now.'}</div>}
            </div>
          )}
        </section>
      </div>

      <hc-footer logo-href="/"><a slot="logo" className="workspace-wordmark" href="/app">Prompted<span>.</span></a><span slot="about">A tiny place to build something clever.</span><span slot="legal">Made with Hack Club.</span></hc-footer>
    </main>
  )
}
